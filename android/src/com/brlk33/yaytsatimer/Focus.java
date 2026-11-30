package com.brlk33.yaytsatimer;

import android.content.Context;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Calendar;

/**
 * Focus on the phone: closed now? The same rules as focusState() in app.js, read from the synced
 * settings.focus (the page's data.json, or a newer copy CloudJob fetched from the cloud) and the
 * timer state the host keeps (the page's, or the cloud's when a PC started the timer).
 */
final class Focus {
    private Focus() {}

    /** settings.focus as of the newest change: the page's copy or the cloud's. */
    static JSONObject cfg(Context c) {
        JSONObject local = null;
        try {
            JSONObject settings = new JSONObject(Host.readData(c)).optJSONObject("settings");
            if (settings != null) local = settings.optJSONObject("focus");
        } catch (Exception ignored) {}
        try {
            String raw = Host.prefs(c).getString("cloudFocus", "");
            JSONObject cloud = raw.isEmpty() ? null : new JSONObject(raw);
            if (cloud != null && (local == null || cloud.optLong("u") > local.optLong("u"))) return cloud;
        } catch (Exception ignored) {}
        return local;
    }

    /** End of the block running now (Long.MAX_VALUE = open-ended), or 0 when nothing is closed:
     *  the synced block (timer, schedule, by hand) or the phone's own switch (widget, tile). */
    static long until(Context c, JSONObject f, long now) {
        if (f == null) return 0;
        long ph = phoneUntil(c, now);
        return Math.max(ph, syncedUntil(c, f, now));
    }

    /* ---------- the phone's own switch: on from the widget or the quick tile, apart from the timer ---------- */

    /** End of the phone's own focus (Long.MAX_VALUE = until switched off), or 0. */
    static long phoneUntil(Context c, long now) {
        long u = Host.prefs(c).getLong("phoneFocusUntil", 0);
        return u > now ? u : 0;
    }

    /** Turns the phone's own focus on until the given time (Long.MAX_VALUE: until off) or off (0). */
    static void setPhone(Context c, long until) {
        Host.prefs(c).edit().putLong("phoneFocusUntil", until).putLong("phoneFocusAt", System.currentTimeMillis()).apply();
        changed(c);
    }

    /** Something about focus changed: the widget, the tile and hidden notifications follow. */
    static void changed(Context c) {
        try { FocusWidget.update(c); } catch (Exception ignored) {}
        try { android.service.quicksettings.TileService.requestListeningState(c, new android.content.ComponentName(c, FocusTile.class)); } catch (Exception ignored) {}
        try { FocusNotify.sweepNow(); } catch (Exception ignored) {}
    }

    /** Something to close is chosen (otherwise the switch has nothing to do). */
    static boolean hasList(JSONObject f) {
        if (f == null) return false;
        org.json.JSONArray a = f.optJSONArray("a"), d = f.optJSONArray("d");
        return (a != null && a.length() > 0) || (d != null && d.length() > 0);
    }

    static boolean ru(Context c) {
        try {
            JSONObject st = new JSONObject(Host.readData(c)).optJSONObject("settings");
            return st == null || !"en".equals(st.optString("lang"));
        } catch (Exception e) {
            return true;
        }
    }

    /** The synced block alone (the timer, the schedule, the page's "close now"). */
    static long syncedUntil(Context c, JSONObject f, long now) {
        if (f == null) return 0;
        long end = 0;
        if (f.optLong("until") > now) end = f.optLong("until");
        if (f.optBoolean("on")) {
            end = Math.max(end, timerBlock(Host.timer(c), f.optString("when", "work"), now));
            end = Math.max(end, schedBlock(f.optJSONArray("sched"), now));
        }
        long lock = f.optLong("lockUntil");
        if (lock > now) end = Math.max(end, lock);
        if (end == 0) return 0;
        if (f.optLong("release") > now && lock <= now) return 0;
        return end;
    }

    private static long timerBlock(JSONObject s, String when, long now) {
        if (!"work".equals(when) && !"series".equals(when)) return 0;
        JSONObject sr = s.optJSONObject("series");
        try {
            if (sr != null && sr.optLong("work") > 0) {
                JSONObject at = new JSONObject(s.toString());
                String phase = Host.applySeries(at, sr, now);
                if ("wait".equals(phase) || "done".equals(phase)) return 0;
                boolean paused = sr.optLong("pausedAt") > 0;
                if ("series".equals(when)) {
                    int count = sr.optInt("count");
                    return paused || count <= 0 ? Long.MAX_VALUE : Host.workStart(sr, count - 1) + sr.optLong("work");
                }
                if (!"work".equals(phase)) return 0;
                return paused ? Long.MAX_VALUE : at.optLong("endAt");
            }
        } catch (Exception e) {
            return 0;
        }
        if (!"work".equals(s.optString("phase"))) return 0;
        if (s.optBoolean("running")) return s.optLong("endAt") > now ? s.optLong("endAt") : 0;
        // paused in the middle of work (the remaining time is less than the whole)
        return s.optLong("remaining") > 0 && s.optLong("remaining") < s.optLong("total") ? Long.MAX_VALUE : 0;
    }

    private static int minutes(String hm) {
        try {
            String[] p = hm.split(":");
            return Integer.parseInt(p[0]) * 60 + Integer.parseInt(p[1]);
        } catch (Exception e) {
            return -1;
        }
    }

    private static boolean has(JSONArray days, int d) {
        for (int i = 0; days != null && i < days.length(); i++) if (days.optInt(i, -1) == d) return true;
        return false;
    }

    private static long schedBlock(JSONArray sched, long now) {
        if (sched == null) return 0;
        Calendar cal = Calendar.getInstance();
        cal.setTimeInMillis(now);
        int m = cal.get(Calendar.HOUR_OF_DAY) * 60 + cal.get(Calendar.MINUTE);
        int dow = cal.get(Calendar.DAY_OF_WEEK) - 1; // 0 = Sunday, as in JS
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        long day0 = cal.getTimeInMillis();
        long best = 0;
        for (int i = 0; i < sched.length(); i++) {
            JSONObject w = sched.optJSONObject(i);
            if (w == null || !w.optBoolean("on", true)) continue;
            JSONArray days = w.optJSONArray("days");
            int a = minutes(w.optString("from")), b = minutes(w.optString("to"));
            if (a < 0 || b < 0 || a == b) continue;
            long end = 0;
            if (a < b && has(days, dow) && m >= a && m < b) end = day0 + b * 60000L;
            if (a > b && has(days, dow) && m >= a) end = day0 + 86400000L + b * 60000L;
            if (a > b && has(days, (dow + 6) % 7) && m < b) end = day0 + b * 60000L;
            best = Math.max(best, end);
        }
        return best;
    }

    static boolean listed(JSONObject f, String key, String value) {
        JSONArray a = f.optJSONArray(key);
        for (int i = 0; a != null && i < a.length(); i++) if (value.equals(a.optString(i))) return true;
        return false;
    }

    /** A blocked site in this address? (the host or any of its parents: m.youtube.com, youtube.com) */
    static String blockedSite(JSONObject f, String url) {
        if (url == null) return null;
        String u = url.trim().toLowerCase();
        int s = u.indexOf("://");
        if (s >= 0) u = u.substring(s + 3);
        int end = u.length();
        for (char ch : new char[]{'/', '?', '#', ':', ' '}) { int i = u.indexOf(ch); if (i >= 0 && i < end) end = i; }
        String host = u.substring(0, end);
        if (!host.contains(".")) return null;
        JSONArray d = f.optJSONArray("d");
        for (int i = 0; d != null && i < d.length(); i++) {
            String b = d.optString(i);
            if (host.equals(b) || host.endsWith("." + b)) return b;
        }
        return null;
    }
}
