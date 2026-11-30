package com.brlk33.yaytsatimer;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

/**
 * Home screen widget: the focus switch on its own, apart from the timer. Off: a quiet "Фокус";
 * a tap asks for how long. On: "Фокус · до 15:30" on the gradient; a tap offers to switch it off
 * (as the strictness in the Focus tab allows). Redraws itself when the block ends.
 */
public class FocusWidget extends AppWidgetProvider {
    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        update(c);
    }

    @Override
    public void onReceive(Context c, Intent i) {
        super.onReceive(c, i);
        if ("com.brlk33.yaytsatimer.FOCUS_TICK".equals(i.getAction())) update(c);
    }

    static String timeText(Context c, long until, boolean ru) {
        if (until == Long.MAX_VALUE) return ru ? "пока не выключите" : "until you turn it off";
        return (ru ? "до " : "until ") + new SimpleDateFormat("HH:mm", Locale.getDefault()).format(new Date(until));
    }

    static void update(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        int[] ids = m.getAppWidgetIds(new ComponentName(c, FocusWidget.class));
        long now = System.currentTimeMillis();
        JSONObject f = Focus.cfg(c);
        long until = Focus.until(c, f, now);
        boolean ru = Focus.ru(c);
        if (ids != null && ids.length > 0) {
            RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_focus);
            v.setTextViewText(R.id.w_title, ru ? "Фокус" : "Focus");
            v.setTextViewText(R.id.w_sub, until > 0 ? timeText(c, until, ru) : (ru ? "выключен" : "off"));
            v.setInt(R.id.w_root, "setBackgroundResource", until > 0 ? R.drawable.widget_on : R.drawable.widget_off);
            v.setInt(R.id.w_icon, "setImageAlpha", until > 0 ? 255 : 150);
            Intent tap = new Intent(c, FocusToggle.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
            v.setOnClickPendingIntent(R.id.w_root, PendingIntent.getActivity(c, 7, tap, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
            m.updateAppWidget(ids, v);
        }
        // redraw when the block ends (a minute's slack is fine for a widget)
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        PendingIntent tick = PendingIntent.getBroadcast(c, 8, new Intent(c, FocusWidget.class).setAction("com.brlk33.yaytsatimer.FOCUS_TICK"),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        if (am == null) return;
        am.cancel(tick);
        if (until > 0 && until != Long.MAX_VALUE) am.set(AlarmManager.RTC, until + 1000, tick);
    }
}
