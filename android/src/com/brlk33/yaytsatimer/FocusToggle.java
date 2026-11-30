package com.brlk33.yaytsatimer;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Context;
import android.content.Intent;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.widget.Button;

import org.json.JSONObject;

/**
 * The question the widget and the quick tile ask: for how long to turn focus on, or whether to
 * turn it off. Off early follows the Focus tab: at once, after 10 seconds, or not at all (strict).
 */
public class FocusToggle extends Activity {
    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        AlertDialog d = dialog(this);
        d.setOnDismissListener(x -> finish());
        d.show();
    }

    private static final long[] MINUTES = {25, 60, 120, 0}; // 0 = until switched off

    static AlertDialog dialog(Context c) {
        boolean ru = Focus.ru(c);
        long now = System.currentTimeMillis();
        JSONObject f = Focus.cfg(c);
        AlertDialog.Builder b = new AlertDialog.Builder(c, android.R.style.Theme_DeviceDefault_Dialog_Alert);
        if (!Focus.hasList(f)) {
            return b.setTitle(ru ? "Нечего закрывать" : "Nothing to close")
                    .setMessage(ru ? "Сначала выберите во вкладке «Фокус», какие приложения и сайты закрывать." : "First pick the apps and sites to close in the Focus tab.")
                    .setPositiveButton(ru ? "Открыть" : "Open", (x, w) -> openApp(c))
                    .setNegativeButton(ru ? "Закрыть" : "Close", null).create();
        }
        long until = Focus.until(c, f, now);
        String strict = f.optString("strict", "wait");
        if (until == 0) {
            boolean lock = "lock".equals(strict);
            String[] items = ru ? new String[]{"25 минут", "1 час", "2 часа", "Пока не выключу"}
                    : new String[]{"25 minutes", "1 hour", "2 hours", "Until I turn it off"};
            if (lock) items = java.util.Arrays.copyOf(items, 3); // strict: always with an end
            return b.setTitle(ru ? "Включить фокус" : "Turn focus on")
                    .setItems(items, (x, w) -> {
                        long m = MINUTES[w];
                        Focus.setPhone(c, m == 0 ? Long.MAX_VALUE : System.currentTimeMillis() + m * 60000L);
                    })
                    .setNegativeButton(ru ? "Отмена" : "Cancel", null).create();
        }
        String when = FocusWidget.timeText(c, until, ru);
        long synced = Focus.syncedUntil(c, f, now);
        if (synced >= until || Focus.phoneUntil(c, now) == 0) {
            // the block comes from the timer, the schedule or the app: lifted there, not here
            return b.setTitle(ru ? "Фокус включён " + when : "Focus is on " + when)
                    .setMessage(ru ? "Его включили таймер, расписание или кнопка в приложении. Снять блок можно во вкладке «Фокус»." : "The timer, the schedule or the app turned it on. It can be lifted in the Focus tab.")
                    .setPositiveButton(ru ? "Открыть" : "Open", (x, w) -> openApp(c))
                    .setNegativeButton("OK", null).create();
        }
        if ("lock".equals(strict) || f.optLong("lockUntil") > now) {
            return b.setTitle(ru ? "Фокус включён " + when : "Focus is on " + when)
                    .setMessage(ru ? "Строгий режим: откроется само, когда время выйдет." : "Strict mode: it opens by itself when the time is up.")
                    .setPositiveButton("OK", null).create();
        }
        AlertDialog d = b.setTitle(ru ? "Фокус включён " + when : "Focus is on " + when)
                .setMessage(ru ? "Выключить и открыть закрытые приложения?" : "Turn it off and open the closed apps?")
                .setPositiveButton(ru ? "Выключить" : "Turn off", (x, w) -> Focus.setPhone(c, 0))
                .setNegativeButton(ru ? "Оставить" : "Keep it", null).create();
        if ("wait".equals(strict)) {
            // ten seconds to think it over, as in the app
            d.setOnShowListener(x -> {
                Button off = d.getButton(AlertDialog.BUTTON_POSITIVE);
                Handler h = new Handler(Looper.getMainLooper());
                long end = System.currentTimeMillis() + 10000;
                Runnable tick = new Runnable() {
                    @Override public void run() {
                        long left = (end - System.currentTimeMillis() + 999) / 1000;
                        if (left > 0) {
                            off.setEnabled(false);
                            off.setText((ru ? "Выключить через " : "Turn off in ") + left + (ru ? " с" : " s"));
                            h.postDelayed(this, 250);
                        } else {
                            off.setEnabled(true);
                            off.setText(ru ? "Выключить" : "Turn off");
                        }
                    }
                };
                tick.run();
            });
        }
        return d;
    }

    private static void openApp(Context c) {
        c.startActivity(new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
    }
}
