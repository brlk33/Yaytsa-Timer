package com.brlk33.yaytsatimer;

import android.app.Notification;
import android.content.ComponentName;
import android.content.Context;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.service.notification.NotificationListenerService;
import android.service.notification.StatusBarNotification;

import org.json.JSONObject;

/**
 * While focus is on, notifications of the closed apps are put aside (snoozed) until it ends:
 * nothing in the shade, no pop-up, and no red count on the app's icon (launchers count the
 * notifications). They come back by themselves once the block is over. Needs "Notification
 * access"; it looks at nothing but the app a notification comes from.
 */
public class FocusNotify extends NotificationListenerService {
    private static final long MAX_SNOOZE = 3 * 3600_000L, OPEN_SNOOZE = 3600_000L;
    private static volatile FocusNotify live;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private final Runnable sweepLoop = new Runnable() {
        @Override public void run() {
            sweep();
            ui.postDelayed(this, 20_000);
        }
    };

    static boolean enabled(Context c) {
        ComponentName me = new ComponentName(c, FocusNotify.class);
        try {
            android.app.NotificationManager nm = (android.app.NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
            if (android.os.Build.VERSION.SDK_INT >= 27 && nm != null) return nm.isNotificationListenerAccessGranted(me);
        } catch (Exception ignored) {}
        String list = Settings.Secure.getString(c.getContentResolver(), "enabled_notification_listeners");
        if (list == null) return false;
        for (String s : list.split(":")) {
            ComponentName cn = ComponentName.unflattenFromString(s.trim());
            if (me.equals(cn)) return true;
        }
        return false;
    }

    /** Focus just started or its list changed: hide what is already in the shade. */
    static void sweepNow() {
        FocusNotify n = live;
        if (n != null) n.ui.post(n::sweep);
    }

    @Override
    public void onListenerConnected() {
        live = this;
        ui.removeCallbacks(sweepLoop);
        ui.post(sweepLoop);
    }

    @Override
    public void onListenerDisconnected() {
        if (live == this) live = null;
        ui.removeCallbacks(sweepLoop);
    }

    @Override
    public void onNotificationPosted(StatusBarNotification sbn) {
        long now = System.currentTimeMillis();
        JSONObject f = Focus.cfg(this);
        long until = Focus.until(this, f, now);
        if (until > 0) hide(sbn, f, until, now);
    }

    private void sweep() {
        long now = System.currentTimeMillis();
        JSONObject f = Focus.cfg(this);
        long until = Focus.until(this, f, now);
        if (until == 0) return;
        try {
            StatusBarNotification[] all = getActiveNotifications();
            if (all != null) for (StatusBarNotification s : all) hide(s, f, until, now);
        } catch (Exception ignored) {}
    }

    private void hide(StatusBarNotification sbn, JSONObject f, long until, long now) {
        if (sbn == null || f == null) return;
        String pkg = sbn.getPackageName();
        if (pkg == null || pkg.equals(getPackageName()) || !Focus.listed(f, "a", pkg)) return;
        Notification n = sbn.getNotification();
        if (n != null && (n.flags & Notification.FLAG_FOREGROUND_SERVICE) != 0) return; // a call or a player: left alone
        long dur = until == Long.MAX_VALUE ? OPEN_SNOOZE : Math.min(MAX_SNOOZE, until - now + 1500);
        if (dur <= 0) return;
        try {
            snoozeNotification(sbn.getKey(), dur);
        } catch (Exception e) {
            try { cancelNotification(sbn.getKey()); } catch (Exception ignored) {}
        }
    }
}
