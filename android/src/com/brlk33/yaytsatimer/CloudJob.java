package com.brlk33.yaytsatimer;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.PowerManager;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;

/**
 * Looks at the timer in the cloud now and then while the app is closed, so a timer started on
 * the PC shows up in the phone's notification (with its progress bar) without opening the app.
 * Android runs periodic jobs at most every 15 minutes; an instant push would need FCM.
 */
public class CloudJob extends JobService {
    static final int JOB_ID = 7301;
    private static final String KEY = "AIzaSyB5N_ynBpx9cD8cyy4da_HFMHVc-qZ_YyU";
    private static final String DB = "https://yaytsa-cloud-default-rtdb.europe-west1.firebasedatabase.app";

    /** Arms the periodic check (idempotent; survives reboots). */
    static void schedule(Context c) {
        JobScheduler js = (JobScheduler) c.getSystemService(Context.JOB_SCHEDULER_SERVICE);
        if (js == null) return;
        for (JobInfo j : js.getAllPendingJobs()) if (j.getId() == JOB_ID) return;
        JobInfo info = new JobInfo.Builder(JOB_ID, new ComponentName(c, CloudJob.class))
                .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                .setPeriodic(15 * 60 * 1000L)
                .setPersisted(true)
                .build();
        try { js.schedule(info); } catch (Exception ignored) {}
    }


    static final String ACTION_CLOUD = "com.brlk33.yaytsatimer.CLOUD";

    /**
     * A quicker look than the 15-minute job: an alarm that re-arms itself — every 2 minutes while
     * the screen is on (the phone is in the hand), every 10 while it is off (Doze lets an app wake
     * about that often anyway). The job stays as the fallback; both survive a reboot via BootReceiver.
     */
    static void arm(Context c) {
        try {
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            PowerManager pm = (PowerManager) c.getSystemService(Context.POWER_SERVICE);
            if (am == null) return;
            boolean on = pm == null || pm.isInteractive();
            long at = System.currentTimeMillis() + (on ? 2 : 10) * 60 * 1000L;
            PendingIntent pi = PendingIntent.getBroadcast(c, 7302, new Intent(c, TimerReceiver.class).setAction(ACTION_CLOUD),
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            if (Build.VERSION.SDK_INT >= 31 && !am.canScheduleExactAlarms()) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
            else am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
        } catch (Exception ignored) {}
    }

    /** Runs a look off the main thread, then arms the next one (from a receiver: goAsync). */
    static void lookNow(Context c, Runnable done) {
        Context app = c.getApplicationContext();
        new Thread(() -> {
            boolean again = true;
            try { again = check(app); } catch (Exception ignored) {}
            if (again) arm(app);
            if (done != null) done.run();
        }).start();
    }
    @Override
    public boolean onStartJob(JobParameters p) {
        Context app = getApplicationContext();
        new Thread(() -> {
            boolean again = true;
            try { again = check(app); } catch (Exception ignored) {}
            if (again) arm(app); // mends the quick chain if it ever broke
            jobFinished(p, false);
        }).start();
        return true;
    }

    @Override
    public boolean onStopJob(JobParameters p) { return true; }

    static boolean check(Context c) throws Exception {
        MainActivity live = Host.live;
        if (live != null && live.isVisible()) return true; // the open page keeps in sync by itself
        JSONObject data = new JSONObject(Host.readData(c));
        String[] at = session(c);
        if (at == null) return false;
        if (at.length == 0) return true;
        String base = at[0], auth = at[1];
        android.content.SharedPreferences pr = Host.prefs(c);

        // Focus settings changed on another device reach FocusService without opening the app
        try {
            String f = http(base + "/set/focus.json?auth=" + auth, null);
            if (f != null && f.trim().startsWith("{")) pr.edit().putString("cloudFocus", f).apply();
        } catch (Exception ignored) {}
        // a question still in the shade: answered on another device meanwhile?
        String asked = pr.getString("askId", "");
        if (!asked.isEmpty() && !asked.equals(pr.getString("askDone", "")) && planSettled(c, asked)) Host.cancelAsk(c, asked);
        String raw = http(base + "/t.json?auth=" + auth, null);
        if (raw == null) { pr.edit().remove("idExp").apply(); return true; } // a stale token: a fresh one next time
        if (raw.trim().equals("null")) return true;
        JSONObject v = new JSONObject(raw);
        long u = v.optLong("u");
        if (u <= Host.prefs(c).getLong("cloudU", 0)) return true; // nothing new since the last look
        String phase = v.optString("phase");
        if (!phase.equals("work") && !phase.equals("break")) return true;
        long now = System.currentTimeMillis();
        JSONObject plan = v.optJSONObject("series");
        if (plan != null && plan.optInt("auto") == 1 && plan.optInt("ack") != 1) return true; // an older version pressed Start with nobody there
        boolean running = v.optBoolean("running");
        if (running && v.optLong("endAt") < now - 60000 && plan == null) return true; // long over, not news

        JSONObject s = Host.timer(c); // keeps the texts and settings the page left there
        long total = v.optLong("total");
        s.put("phase", phase);
        s.put("total", total);
        s.put("running", running);
        s.put("endAt", running ? v.optLong("endAt") : 0);
        s.put("remaining", running ? 0 : v.optLong("remaining", total));
        s.put("startedAt", v.optLong("startedAt"));
        if (v.has("label")) s.put("label", v.optString("label"));
        if (plan != null && plan.optLong("work") > 0 && plan.optInt("count") >= 0) s.put("series", plan); else s.remove("series");
        JSONObject tx = s.optJSONObject("text");
        if (tx == null) { tx = new JSONObject(); s.put("text", tx); }
        boolean ru = !"en".equals(data.optJSONObject("settings") != null ? data.optJSONObject("settings").optString("lang") : "");
        String work = tx.optString("work", ru ? "Работа" : "Work"), brk = tx.optString("brk", ru ? "Перерыв" : "Break");
        tx.put("work", work);
        tx.put("brk", brk);
        tx.put("phase", phase.equals("work") ? work : brk);

        Host.prefs(c).edit().putLong("cloudU", u).apply();
        if (plan != null && plan.optInt("ack") == 1) Host.cancelAsk(c, plan.optString("id"));
        Host.createChannels(c);
        Host.setTimer(c, s);
        MainActivity l = Host.live;
        if (l != null) l.emit("timer-state", s);
        return true;
    }

    /** {base url, auth} of the signed-in account; null when nobody is signed in, empty when the token failed. */
    static String[] session(Context c) throws Exception {
        JSONObject data = new JSONObject(Host.readData(c));
        JSONObject sync = data.optJSONObject("sync");
        JSONObject acc = sync != null ? sync.optJSONObject("account") : null;
        if (acc == null || acc.optString("uid").isEmpty() || acc.optString("rt").isEmpty()) return null;
        // the id token lives an hour: keep it, so a look every few minutes is one small GET
        android.content.SharedPreferences pr = Host.prefs(c);
        String id = pr.getLong("idExp", 0) > System.currentTimeMillis() && pr.getString("idRt", "").equals(acc.optString("rt")) ? pr.getString("idTok", "") : "";
        if (id.isEmpty()) {
            String body = "grant_type=refresh_token&refresh_token=" + URLEncoder.encode(acc.optString("rt"), "UTF-8");
            JSONObject tok = new JSONObject(http("https://securetoken.googleapis.com/v1/token?key=" + KEY, body));
            id = tok.optString("id_token");
            if (id.isEmpty()) return new String[0];
            pr.edit().putString("idTok", id).putString("idRt", acc.optString("rt")).putLong("idExp", System.currentTimeMillis() + 50 * 60 * 1000L).apply();
        }
        return new String[]{DB + "/timer/" + acc.optString("uid"), URLEncoder.encode(id, "UTF-8")};
    }

    /* ---------- "Ready to work?" for a planned time ---------- */

    private static final java.util.regex.Pattern RUN = java.util.regex.Pattern.compile("^plan-([A-Za-z0-9_-]+)-([0-9]{4}-[0-9]{2}-[0-9]{2})$");

    /** Is there nothing to ask any more: the day skipped, the plan off or gone, or the run started
     *  elsewhere? False when that cannot be told (offline, signed out): the question is silent anyway. */
    static boolean planSettled(Context c, String id) {
        try {
            java.util.regex.Matcher m = RUN.matcher(id);
            String[] at = session(c);
            if (!m.matches() || at == null || at.length == 0) return false;
            String raw = http(at[0] + "/set/plans.json?auth=" + at[1], null);
            if (raw != null && raw.trim().startsWith("{")) {
                JSONObject plans = new JSONObject(raw), choices = plans.optJSONObject("choices"), p = plans.optJSONObject(m.group(1));
                JSONObject choice = choices != null ? choices.optJSONObject(id) : null;
                if (choice != null && choice.optBoolean("skip")) return true;
                if (p != null && (!p.optBoolean("on", true) || p.optString("last").compareTo(m.group(2)) >= 0)) return true;
            }
            raw = http(at[0] + "/t.json?auth=" + at[1], null);
            if (raw == null || !raw.trim().startsWith("{")) return false;
            JSONObject v = new JSONObject(raw), sr = v.optJSONObject("series");
            if (sr != null && sr.optInt("auto") == 1 && sr.optInt("ack") != 1) return false;
            return v.optBoolean("running") && (sr != null || v.optLong("endAt") > System.currentTimeMillis()); // at work already
        } catch (Exception e) {
            return false;
        }
    }

    /** The answer goes to every device: "Start" shares the run that just began here, "Not today"
     *  marks the day skipped (the same choice the page records). */
    static void answerPlan(Context c, String id, boolean yes, JSONObject run) {
        try {
            String[] at = session(c);
            if (at == null || at.length == 0) return;
            long now = System.currentTimeMillis();
            if (!yes) {
                if (RUN.matcher(id).matches()) send(at[0] + "/set/plans/choices/" + id + ".json?auth=" + at[1], "PUT", new JSONObject().put("skip", true).put("u", now).toString());
                return;
            }
            if (run == null) return;
            JSONObject v = new JSONObject().put("phase", run.optString("phase")).put("total", run.optLong("total")).put("running", true)
                    .put("endAt", run.optLong("endAt")).put("remaining", 0).put("startedAt", run.optLong("startedAt"))
                    .put("label", run.optString("label")).put("series", run.optJSONObject("series")).put("u", now);
            if (send(at[0] + "/t.json?auth=" + at[1], "PUT", v.toString())) Host.prefs(c).edit().putLong("cloudU", now).apply();
        } catch (Exception ignored) {}
    }
    private static boolean send(String url, String method, String json) throws Exception {
        HttpURLConnection h = (HttpURLConnection) new URL(url).openConnection();
        h.setConnectTimeout(15000);
        h.setReadTimeout(15000);
        h.setRequestMethod(method);
        h.setDoOutput(true);
        h.setRequestProperty("Content-Type", "application/json");
        try (OutputStream o = h.getOutputStream()) { o.write(json.getBytes(StandardCharsets.UTF_8)); }
        boolean ok = h.getResponseCode() / 100 == 2;
        h.disconnect();
        return ok;
    }

    private static String http(String url, String form) throws Exception {
        HttpURLConnection h = (HttpURLConnection) new URL(url).openConnection();
        h.setConnectTimeout(15000);
        h.setReadTimeout(15000);
        if (form != null) {
            h.setRequestMethod("POST");
            h.setDoOutput(true);
            h.setRequestProperty("Content-Type", "application/x-www-form-urlencoded");
            try (OutputStream o = h.getOutputStream()) { o.write(form.getBytes(StandardCharsets.UTF_8)); }
        }
        if (h.getResponseCode() / 100 != 2) return null;
        try (InputStream in = h.getInputStream()) {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            int n;
            while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
            return out.toString("UTF-8");
        } finally {
            h.disconnect();
        }
    }
}
