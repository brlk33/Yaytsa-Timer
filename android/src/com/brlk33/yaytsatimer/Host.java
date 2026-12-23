package com.brlk33.yaytsatimer;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.os.Build;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

/**
 * Everything that must work without the page: the data file, the timer state the page last
 * reported, the ongoing notification, the end-of-phase alarm and the alert notification.
 * The timer is wall-clock based (endAt), so the same state can be advanced here while the
 * page sleeps (pause/resume from the notification) and picked up by the page later.
 */
final class Host {
    static final String CH_TIMER = "timer";
    static final String CH_ALERT = "alert";
    static final String CH_ALERT_QUIET = "alert_quiet3";
    static final int ID_TIMER = 1;
    static final int ID_ALERT = 2;
    static final int ID_ASK = 3;
    static final String CH_ASK = "ask"; // silent: a planned time never makes a sound or a buzz
    static final String ACTION_ASK_YES = "com.brlk33.yaytsatimer.ASK_YES";
    static final String ACTION_ASK_NO = "com.brlk33.yaytsatimer.ASK_NO";

    static final String ACTION_ALARM = "com.brlk33.yaytsatimer.ALARM";
    static final String ACTION_TOGGLE = "com.brlk33.yaytsatimer.TOGGLE";
    static final String ACTION_DISMISS = "com.brlk33.yaytsatimer.DISMISS";
    static final String EXTRA_ALERT_ACTION = "alertAction";

    /** The live page, if any; receivers use it to tell the page about changes. */
    static volatile MainActivity live;

    private Host() {}

    /* ---------------- data file ---------------- */

    static File dataFile(Context c) { return new File(c.getFilesDir(), "data.json"); }

    static String readData(Context c) {
        File f = dataFile(c);
        if (!f.exists()) return "{}";
        try (InputStream in = new FileInputStream(f)) {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[16384];
            int n;
            while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
            return out.toString("UTF-8");
        } catch (Exception e) {
            return "{}";
        }
    }

    static synchronized boolean writeData(Context c, String json) {
        File f = dataFile(c);
        File tmp = new File(f.getPath() + ".tmp");
        try (FileOutputStream out = new FileOutputStream(tmp)) {
            out.write(json.getBytes(StandardCharsets.UTF_8));
            out.getFD().sync();
        } catch (Exception e) {
            return false;
        }
        return tmp.renameTo(f);
    }

    /* ---------------- timer state ---------------- */

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences("host", Context.MODE_PRIVATE);
    }

    static JSONObject timer(Context c) {
        try {
            return new JSONObject(prefs(c).getString("timer", "{}"));
        } catch (Exception e) {
            return new JSONObject();
        }
    }

    /** Stores the state, then brings the alarm and the ongoing notification in line with it. */
    static void setTimer(Context c, JSONObject s) {
        prefs(c).edit().putString("timer", s.toString()).apply();
        schedule(c, s);
        showTimer(c, s);
        tickBar(c);
    }

    /* The bar in the notification fills from left to right as the phase goes (work and break
       alike); it is redrawn every few seconds while this process is alive. */
    private static final android.os.Handler barHandler = new android.os.Handler(android.os.Looper.getMainLooper());
    private static Runnable barTick;
    static void tickBar(Context c) {
        Context app = c.getApplicationContext();
        if (barTick != null) barHandler.removeCallbacks(barTick);
        barTick = new Runnable() {
            @Override public void run() {
                JSONObject s = timer(app);
                if (!s.optBoolean("running") || s.optLong("endAt") <= System.currentTimeMillis()) return;
                showTimer(app, s);
                barHandler.postDelayed(this, 5000);
            }
        };
        barHandler.postDelayed(barTick, 5000);
    }

    /** Pause / resume without the page, with the same rules as start() and pause() in app.js. */
    static JSONObject toggle(Context c) {
        JSONObject s = timer(c);
        if (s.optLong("total") <= 0) return s;
        long now = System.currentTimeMillis();
        JSONObject sr = s.optJSONObject("series");
        if (sr != null && sr.optInt("count") > 0 && s.optBoolean("running")) return s; // a counted series has no pause
        if (sr != null) {
            try {
                if (s.optBoolean("running")) {
                    sr.put("pausedAt", now);
                    s.put("remaining", Math.max(0, s.optLong("endAt") - now));
                    s.put("running", false);
                    s.put("endAt", 0);
                } else {
                    long pausedAt = sr.optLong("pausedAt");
                    if (pausedAt > 0) sr.put("start", sr.optLong("start") + now - pausedAt);
                    else sr.put("start", now); // a planned series: start it now
                    sr.put("pausedAt", 0);
                    applySeries(s, sr, now);
                }
            } catch (Exception ignored) {}
            setTimer(c, s);
            return s;
        }
        try {
            if (s.optBoolean("running")) {
                s.put("remaining", Math.max(0, s.optLong("endAt") - now));
                s.put("running", false);
                s.put("endAt", 0);
            } else {
                if ("work".equals(s.optString("phase")) && s.optLong("startedAt") == 0) s.put("startedAt", now);
                s.put("endAt", now + s.optLong("remaining"));
                s.put("running", true);
                s.put("remaining", 0);
            }
        } catch (Exception ignored) {}
        setTimer(c, s);
        return s;
    }

    /* ---------------- alarm ---------------- */

    private static PendingIntent alarmIntent(Context c) {
        Intent i = new Intent(c, TimerReceiver.class).setAction(ACTION_ALARM);
        return PendingIntent.getBroadcast(c, 0, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static void schedule(Context c, JSONObject s) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        PendingIntent pi = alarmIntent(c);
        long at;
        JSONObject sr = s.optJSONObject("series");
        if (s.optBoolean("running")) at = s.optLong("endAt");
        else if (sr != null && sr.optLong("pausedAt") == 0 && sr.optLong("start") > 0) at = sr.optLong("start");
        else if (sr == null && nextOffer(s) != null) at = nextOffer(s).optLong("at"); // the next planned time
        else {
            am.cancel(pi);
            return;
        }
        try {
            if (Build.VERSION.SDK_INT >= 31 && !am.canScheduleExactAlarms()) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
            } else {
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
            }
        } catch (SecurityException e) {
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
        }
    }

    /** The alarm went off: the phase is over even if the page is not running. */
    static void phaseDue(Context c) {
        JSONObject s = timer(c);
        JSONObject sr = s.optJSONObject("series");
        if (sr != null) {
            seriesDue(c, s, sr);
            MainActivity a = live;
            if (a != null) a.emit("phase-due", null);
            return;
        }
        if (!s.optBoolean("running") && planDue(c, s)) return;
        if (!s.optBoolean("running")) return;
        long endAt = s.optLong("endAt");
        if (endAt > System.currentTimeMillis() + 2000) {
            schedule(c, s); // fired early (inexact alarm): wait for the real end
            return;
        }
        nm(c).cancel(ID_TIMER);
        if (prefs(c).getLong("alertedEndAt", 0) != endAt) {
            prefs(c).edit().putLong("alertedEndAt", endAt).putLong("alertedAt", System.currentTimeMillis()).apply();
            JSONObject t = s.optJSONObject("text");
            if (t == null) t = new JSONObject();
            boolean popup = s.optBoolean("popup", true);
            postAlert(c, t.optString("doneTitle", "Яйцетаймер"), t.optString("doneBody", ""),
                    popup ? t.optString("go") : "", popup ? t.optString("ok") : "", s.optBoolean("sound", true));
        }
        MainActivity a = live;
        if (a != null) a.emit("phase-due", null);
    }

    /** The next planned time the page left with us (plan.items, sorted), or null. */
    private static JSONObject nextOffer(JSONObject s) {
        JSONObject plan = s.optJSONObject("plan");
        org.json.JSONArray items = plan != null ? plan.optJSONArray("items") : null;
        return items != null && items.length() > 0 ? items.optJSONObject(0) : null;
    }

    /** A planned time came. Nothing starts here: the question is set aside for the receiver (offer),
     *  and the alarm moves on to the next planned time. */
    static boolean planDue(Context c, JSONObject s) {
        JSONObject it = nextOffer(s);
        if (it == null) return false;
        long now = System.currentTimeMillis();
        if (it.optLong("at") > now + 2000) {
            schedule(c, s); // fired early (inexact alarm): wait for the real time
            return true;
        }
        JSONObject plan = s.optJSONObject("plan");
        SharedPreferences p = prefs(c);
        try {
            org.json.JSONArray all = plan.optJSONArray("items"), rest = new org.json.JSONArray();
            for (int i = 0; i < all.length(); i++) {
                JSONObject x = all.optJSONObject(i);
                if (x == null) continue;
                if (x.optLong("at") > now + 2000) { rest.put(x); continue; }
                String id = x.optString("id");
                // not twice for one day, and not once its planned end has passed
                if (now >= x.optLong("until") || id.equals(p.getString("askId", "")) || id.equals(p.getString("askDone", ""))) continue;
                x.put("title", plan.optString("title")).put("yes", plan.optString("yes")).put("no", plan.optString("no"));
                p.edit().putString("offer", x.toString()).commit();
            }
            plan.put("items", rest);
        } catch (Exception e) {
            return false;
        }
        setTimer(c, s);
        MainActivity a = live;
        if (a != null) a.emit("phase-due", null);
        return true;
    }

    static JSONObject takeOffer(Context c) {
        String raw = prefs(c).getString("offer", "");
        if (raw.isEmpty()) return null;
        prefs(c).edit().remove("offer").apply();
        try { return new JSONObject(raw); } catch (Exception e) { return null; }
    }
    /** True when the alarm already announced the end of the phase the page is completing now. */
    static boolean alreadyAlerted(Context c) {
        if (System.currentTimeMillis() - prefs(c).getLong("alertedAt", 0) < 5000) return true;
        JSONObject s = timer(c);
        return s.optBoolean("running") && prefs(c).getLong("alertedEndAt", 0) == s.optLong("endAt");
    }

    /* ---------------- series (same schedule maths as app.js) ---------------- */

    /** Puts the phase the schedule says into s. Returns "wait", "work", "break" or "done". */
    /** Start of work k: with a long break every n-th time (sr.every, sr.lbrk), as in app.js. */
    static long workStart(JSONObject sr, long k) {
        long work = sr.optLong("work"), brk = sr.optLong("brk"), start = sr.optLong("start"), c = work + brk;
        int n = sr.optInt("every");
        long L = sr.optLong("lbrk");
        if (n < 2 || L <= 0) return start + k * c;
        long block = n * work + (n - 1) * brk + L;
        return start + (k / n) * block + (k % n) * c;
    }

    static long breakLen(JSONObject sr, long k) {
        int n = sr.optInt("every");
        long L = sr.optLong("lbrk");
        return n >= 2 && L > 0 && k % n == n - 1 ? L : sr.optLong("brk");
    }

    static String applySeries(JSONObject s, JSONObject sr, long now) throws Exception {
        long work = sr.optLong("work"), brk = sr.optLong("brk"), start = sr.optLong("start"), c = work + brk;
        int count = sr.optInt("count");
        long pausedAt = sr.optLong("pausedAt");
        long at = pausedAt > 0 ? pausedAt : now;
        if (c <= 0 || count < 0) return "done"; // count 0 = endless: work and break until stopped
        if (at < start) {
            s.put("phase", "work").put("total", work).put("running", false).put("endAt", 0).put("remaining", work).put("startedAt", 0);
            return "wait";
        }
        int n = sr.optInt("every");
        long L = sr.optLong("lbrk");
        long k;
        if (n < 2 || L <= 0) k = (at - start) / c;
        else {
            long block = n * work + (n - 1) * brk + L, b = (at - start) / block, rem = at - start - b * block;
            k = b * n + Math.min(n - 1, rem / c);
        }
        long base = workStart(sr, k), within = at - base;
        if (count > 0 && (k >= count || (k == count - 1 && within >= work))) return "done";
        boolean isWork = within < work;
        long pStart = isWork ? base : base + work, pEnd = isWork ? base + work : base + work + breakLen(sr, k);
        s.put("phase", isWork ? "work" : "break").put("total", pEnd - pStart);
        s.put("startedAt", isWork ? pStart : 0);
        if (pausedAt > 0) s.put("running", false).put("endAt", 0).put("remaining", Math.max(0, pEnd - at));
        else s.put("running", true).put("endAt", pEnd).put("remaining", 0);
        s.put("phaseStart", pStart);
        return isWork ? "work" : "break";
    }

    /** A series boundary passed while the page may be asleep: move on, ring, re-arm. */
    static void seriesDue(Context c, JSONObject s, JSONObject sr) {
        long now = System.currentTimeMillis();
        if (sr.optLong("pausedAt") > 0) return;
        JSONObject t = s.optJSONObject("text");
        if (t == null) t = new JSONObject();
        String before = s.optString("phase") + s.optLong("endAt") + s.optBoolean("running");
        String state;
        try {
            state = applySeries(s, sr, now);
            if ("done".equals(state)) {
                s.remove("series");
                s.put("phase", "work").put("running", false).put("endAt", 0).put("startedAt", 0);
                s.put("total", sr.optLong("work")).put("remaining", sr.optLong("work"));
            }
        } catch (Exception e) {
            return;
        }
        boolean changed = !before.equals(s.optString("phase") + s.optLong("endAt") + s.optBoolean("running"));
        boolean fresh = now - s.optLong("phaseStart", now) < 60000; // after a long sleep, no stale rings
        if (changed && ("done".equals(state) || fresh)) {
            prefs(c).edit().putLong("alertedAt", now).putLong("alertedEndAt", s.optLong("endAt")).apply();
            boolean sound = s.optBoolean("sound", true);
            if ("done".equals(state)) postAlert(c, t.optString("seriesDoneTitle"), t.optString("seriesDoneBody"), "", t.optString("gotIt"), sound);
            else if ("work".equals(state)) postAlert(c, t.optString("toWorkTitle"), t.optString("toWorkBody"), "", t.optString("gotIt"), sound);
            else if ("break".equals(state)) postAlert(c, t.optString("toBreakTitle"), t.optString("toBreakBody"), "", t.optString("gotIt"), sound);
        }
        try {
            JSONObject tx = s.optJSONObject("text");
            if (tx != null && !"done".equals(state)) tx.put("phase", "work".equals(s.optString("phase")) ? tx.optString("work") : tx.optString("brk"));
        } catch (Exception ignored) {}
        setTimer(c, s);
    }

    /* ---------------- notifications ---------------- */

    static NotificationManager nm(Context c) {
        return (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
    }

    /* A channel's sound cannot change after it is created, so a new sound means a new channel id. */
    static String alertChannel(Context c) { return prefs(c).getString("alertChannel", CH_ALERT + "2"); }

    static android.net.Uri soundUri(Context c) {
        String s = prefs(c).getString("soundUri", "");
        return s.isEmpty() ? RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION) : android.net.Uri.parse(s);
    }

    static String soundName(Context c) { return prefs(c).getString("soundName", ""); }

    static void setSound(Context c, android.net.Uri uri, String name) {
        String old = alertChannel(c);
        prefs(c).edit()
                .putString("soundUri", uri == null ? "" : uri.toString())
                .putString("soundName", name == null ? "" : name)
                .putString("alertChannel", "alert_" + System.currentTimeMillis())
                .apply();
        nm(c).deleteNotificationChannel(old);
        createChannels(c);
    }

    static void createChannels(Context c) {
        NotificationManager nm = nm(c);
        // v2: channels no longer vibrate on their own (one long buzz is made by hand in postAlert).
        // A channel cannot change after it exists, so the old ones are replaced once.
        // v3: the alarm sound plays without its built-in haptics (some ringtones carry a vibration track
        // as long as the sound itself: that was the odd 3–4 second buzz). New ids, since a deleted channel
        // that comes back under the same id brings its old settings with it.
        if (prefs(c).getInt("chVer", 1) < 3) {
            nm.deleteNotificationChannel(prefs(c).getString("alertChannel", CH_ALERT + "2"));
            nm.deleteNotificationChannel(CH_ALERT);
            nm.deleteNotificationChannel(CH_ALERT + "2");
            nm.deleteNotificationChannel("alert_quiet");
            nm.deleteNotificationChannel("alert_quiet2");
            prefs(c).edit().putInt("chVer", 3).putString("alertChannel", "alert_" + System.currentTimeMillis()).commit();
        }
        NotificationChannel timer = new NotificationChannel(CH_TIMER, "Таймер", NotificationManager.IMPORTANCE_LOW);
        timer.setDescription("Обратный отсчёт текущего захода");
        timer.setShowBadge(false);
        nm.createNotificationChannel(timer);

        NotificationChannel alert = new NotificationChannel(alertChannel(c), "Конец захода", NotificationManager.IMPORTANCE_HIGH);
        alert.setDescription("Сигнал, когда работа или перерыв закончились");
        alert.enableVibration(false);
        AudioAttributes.Builder ab = new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION);
        if (Build.VERSION.SDK_INT >= 29) ab.setHapticChannelsMuted(true);
        alert.setSound(soundUri(c), ab.build());
        nm.createNotificationChannel(alert);

        NotificationChannel quiet = new NotificationChannel(CH_ALERT_QUIET, "Конец захода без звука", NotificationManager.IMPORTANCE_HIGH);
        quiet.setDescription("Когда звук в настройках таймера выключен");
        quiet.enableVibration(false);
        quiet.setSound(null, null);
        nm.createNotificationChannel(quiet);

        NotificationChannel ask = new NotificationChannel(CH_ASK, "Готовы работать?", NotificationManager.IMPORTANCE_LOW);
        ask.setDescription("Вопрос в запланированное время, всегда без звука и вибрации");
        ask.enableVibration(false);
        ask.setSound(null, null);
        nm.createNotificationChannel(ask);
    }

    static PendingIntent openApp(Context c, String alertAction, int req) {
        Intent i = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        if (alertAction != null) i.putExtra(EXTRA_ALERT_ACTION, alertAction);
        return PendingIntent.getActivity(c, req, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static PendingIntent broadcast(Context c, String action, int req) {
        Intent i = new Intent(c, TimerReceiver.class).setAction(action);
        return PendingIntent.getBroadcast(c, req, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static String clock(long ms) {
        long s = (ms + 999) / 1000;
        long h = s / 3600, m = (s % 3600) / 60, sec = s % 60;
        return h > 0 ? String.format("%d:%02d:%02d", h, m, sec) : String.format("%02d:%02d", m, sec);
    }

    /** Ongoing notification: a live countdown while running, the frozen time while paused. */
    static void showTimer(Context c, JSONObject s) {
        long total = s.optLong("total");
        boolean running = s.optBoolean("running");
        long remaining = running ? Math.max(0, s.optLong("endAt") - System.currentTimeMillis()) : s.optLong("remaining", total);
        boolean touched = running || (total > 0 && remaining < total);
        JSONObject plan = s.optJSONObject("series");
        if (!running && plan != null && plan.optLong("pausedAt") == 0 && plan.optLong("start") > System.currentTimeMillis()) {
            JSONObject tx = s.optJSONObject("text");
            Notification.Builder w = new Notification.Builder(c, CH_TIMER)
                    .setSmallIcon(R.drawable.ic_stat).setColor(0xFFF2B13E).setOngoing(true).setOnlyAlertOnce(true)
                    .setContentTitle(tx != null ? tx.optString("waitTitle", "") : "")
                    .setWhen(plan.optLong("start")).setShowWhen(true).setUsesChronometer(true).setChronometerCountDown(true)
                    .setContentIntent(openApp(c, null, 10));
            nm(c).notify(ID_TIMER, w.build());
            return;
        }
        if (!touched || (running && remaining == 0)) {
            nm(c).cancel(ID_TIMER);
            return;
        }
        JSONObject t = s.optJSONObject("text");
        if (t == null) t = new JSONObject();
        String phase = t.optString("phase", "");
        String label = s.optString("label", "");
        Notification.Builder b = new Notification.Builder(c, CH_TIMER)
                .setSmallIcon(R.drawable.ic_stat)
                .setColor(0xFFF2B13E)
                .setOngoing(true)
                .setOnlyAlertOnce(true)
                .setShowWhen(true)
                .setCategory(Notification.CATEGORY_PROGRESS)
                .setVisibility(Notification.VISIBILITY_PUBLIC)
                .setContentIntent(openApp(c, null, 10));
        if (running) {
            b.setContentTitle(label.isEmpty() ? phase : phase + " · " + label)
                    .setWhen(s.optLong("endAt"))
                    .setUsesChronometer(true)
                    .setChronometerCountDown(true);
            // a plain timer and an endless run pause from here; a series with a set number of sessions does not
            JSONObject sr0 = s.optJSONObject("series");
            if (sr0 == null || sr0.optInt("count") <= 0) b.addAction(new Notification.Action.Builder(null, t.optString("pause", "Пауза"), broadcast(c, ACTION_TOGGLE, 11)).build());
        } else {
            b.setContentTitle(phase + " — " + t.optString("paused", "пауза") + " · " + clock(remaining))
                    .setUsesChronometer(false)
                    .setShowWhen(false)
                    .addAction(new Notification.Action.Builder(null, t.optString("resume", "Продолжить"), broadcast(c, ACTION_TOGGLE, 11)).build());
            if (!label.isEmpty()) b.setContentText(label);
        }
        if (total > 0) b.setProgress(1000, (int) Math.max(0, Math.min(1000, 1000 * (total - remaining) / total)), false); // filled = time gone
        nm(c).notify(ID_TIMER, b.build());
    }

    static void postAlert(Context c, String title, String body, String go, String ok, boolean sound) {
        Notification.Builder b = new Notification.Builder(c, sound ? alertChannel(c) : CH_ALERT_QUIET)
                .setSmallIcon(R.drawable.ic_stat)
                .setColor(0xFFF2B13E)
                .setContentTitle(title)
                .setContentText(body)
                .setStyle(new Notification.BigTextStyle().bigText(body))
                .setCategory(Notification.CATEGORY_ALARM)
                .setVisibility(Notification.VISIBILITY_PUBLIC)
                .setAutoCancel(true)
                .setContentIntent(openApp(c, null, 20));
        if (go != null && !go.isEmpty()) {
            b.addAction(new Notification.Action.Builder(null, go, openApp(c, "start", 21)).build());
        }
        if (ok != null && !ok.isEmpty()) {
            b.addAction(new Notification.Action.Builder(null, ok, broadcast(c, ACTION_DISMISS, 22)).build());
        }
        nm(c).notify(ID_ALERT, b.build());
        buzz(c);
    }

    /** One short, even buzz at the end of a phase; a second alert within a few seconds (the page and
     *  the alarm both noticing the same moment) does not add another. */
    private static long lastBuzz = 0;
    static void buzz(Context c) {
        long now = System.currentTimeMillis();
        if (now - lastBuzz < 5000) return;
        lastBuzz = now;
        try {
            android.os.Vibrator v;
            if (Build.VERSION.SDK_INT >= 31) {
                android.os.VibratorManager vm = (android.os.VibratorManager) c.getSystemService(Context.VIBRATOR_MANAGER_SERVICE);
                v = vm != null ? vm.getDefaultVibrator() : null;
            } else {
                v = (android.os.Vibrator) c.getSystemService(Context.VIBRATOR_SERVICE);
            }
            if (v == null || !v.hasVibrator()) return;
            android.media.AudioAttributes aa = new android.media.AudioAttributes.Builder()
                    .setUsage(android.media.AudioAttributes.USAGE_ALARM).build();
            v.vibrate(android.os.VibrationEffect.createOneShot(450, android.os.VibrationEffect.DEFAULT_AMPLITUDE), aa);
        } catch (Exception ignored) {}
    }

    static void cancelAlert(Context c) { nm(c).cancel(ID_ALERT); }

    /* ---------------- "Ready to work?" ----------------
       A planned time has come. Nothing starts and nothing sounds: a silent notification waits in the
       shade with Start / Not today until the planned end. The cloud is asked first: a day skipped or
       a run already started on another device (often with this app closed) needs no question here. */

    static void offer(Context c, JSONObject it) {
        String id = it.optString("id");
        if (id.isEmpty() || prefs(c).getString("askDone", "").equals(id)) return;
        if (CloudJob.planSettled(c, id)) return;
        MainActivity a = live;
        if (a != null && a.isVisible()) return; // the open page is asking already
        long left = it.optLong("until") - System.currentTimeMillis();
        if (left <= 0) return;
        prefs(c).edit().putString("askId", id).putString("askItem", it.toString()).apply();
        createChannels(c);
        Notification.Builder b = new Notification.Builder(c, CH_ASK)
                .setSmallIcon(R.drawable.ic_stat)
                .setColor(0xFFF2B13E)
                .setContentTitle(it.optString("title"))
                .setContentText(it.optString("body"))
                .setCategory(Notification.CATEGORY_REMINDER)
                .setVisibility(Notification.VISIBILITY_PUBLIC)
                .setOnlyAlertOnce(true)
                .setAutoCancel(false)
                .setTimeoutAfter(left)
                .setContentIntent(openApp(c, null, 32))
                .addAction(new Notification.Action.Builder(null, it.optString("yes", "OK"), askIntent(c, ACTION_ASK_YES, id, 33)).build())
                .addAction(new Notification.Action.Builder(null, it.optString("no", "×"), askIntent(c, ACTION_ASK_NO, id, 34)).build());
        nm(c).notify(ID_ASK, b.build());
    }
    private static PendingIntent askIntent(Context c, String action, String id, int req) {
        Intent i = new Intent(c, TimerReceiver.class).setAction(action).putExtra("id", id);
        return PendingIntent.getBroadcast(c, req, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /** Answered here, in the app or on another device: the question goes away for good. */
    static void cancelAsk(Context c, String id) {
        SharedPreferences p = prefs(c);
        if (id == null || id.isEmpty()) return;
        p.edit().putString("askDone", id).apply();
        if (id.equals(p.getString("askId", ""))) nm(c).cancel(ID_ASK);
    }

    /** The buttons. Start: the run begins now, here and (through CloudJob) on every device; the timer
     *  state is returned for the cloud. Not today: the day is off. The page hears of it now or when it opens. */
    static JSONObject answerAsk(Context c, String id, boolean yes) {
        JSONObject it = null, run = null, sr = null;
        try { it = new JSONObject(prefs(c).getString("askItem", "")); } catch (Exception ignored) {}
        cancelAsk(c, id);
        long now = System.currentTimeMillis();
        JSONObject s = timer(c);
        try {
            boolean free = !s.optBoolean("running") && s.optJSONObject("series") == null;
            if (yes && free && it != null && id.equals(it.optString("id")) && now < it.optLong("until")) {
                sr = it.optJSONObject("series");
                if (sr != null) {
                    sr.put("start", now).put("ack", 1);
                    applySeries(s, sr, now);
                    s.put("series", sr).put("label", sr.optString("label"));
                    JSONObject t = s.optJSONObject("text");
                    if (t != null) t.put("phase", t.optString("work"));
                    setTimer(c, s);
                    run = s;
                }
            }
        } catch (Exception ignored) {}
        JSONObject a = new JSONObject();
        try { a.put("id", id).put("yes", yes); if (run != null) a.put("series", sr); } catch (Exception ignored) {}
        MainActivity l = live;
        if (l != null) l.emit("auto-answer", a);
        else prefs(c).edit().putString("askAnswer", a.toString()).apply(); // the page takes it when it opens
        return run;
    }
}