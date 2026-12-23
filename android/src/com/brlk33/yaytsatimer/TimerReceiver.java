package com.brlk33.yaytsatimer;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

import org.json.JSONObject;

/** End-of-phase alarm, notification buttons, and re-arming the alarm after a reboot. */
public class TimerReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent intent) {
        String a = intent.getAction();
        if (a == null) return;
        Host.createChannels(c);
        switch (a) {
            case CloudJob.ACTION_CLOUD: {
                PendingResult r = goAsync();
                CloudJob.lookNow(c, r::finish);
                break;
            }
            case Host.ACTION_ALARM:
                Host.phaseDue(c);
                JSONObject offer = Host.takeOffer(c);
                if (offer != null) { // a planned time: look in the cloud first, then ask without a sound
                    PendingResult r = goAsync();
                    Context app = c.getApplicationContext();
                    new Thread(() -> { try { Host.offer(app, offer); } catch (Exception ignored) {} r.finish(); }).start();
                }
                break;
            case Host.ACTION_TOGGLE: {
                JSONObject s = Host.toggle(c);
                MainActivity live = Host.live;
                if (live != null) live.emit("timer-state", s);
                break;
            }
            case Host.ACTION_ASK_YES:
            case Host.ACTION_ASK_NO: {
                String id = intent.getStringExtra("id");
                if (id == null || id.isEmpty()) break;
                boolean yes = Host.ACTION_ASK_YES.equals(a);
                JSONObject run = Host.answerAsk(c, id, yes);
                PendingResult r = goAsync();
                Context app = c.getApplicationContext();
                new Thread(() -> { CloudJob.answerPlan(app, id, yes, run); r.finish(); }).start();
                break;
            }
            case Host.ACTION_DISMISS: {
                Host.cancelAlert(c);
                MainActivity live = Host.live;
                if (live != null) live.emit("alert-action", "dismiss");
                break;
            }
            case Intent.ACTION_BOOT_COMPLETED:
            case Intent.ACTION_MY_PACKAGE_REPLACED: {
                JSONObject s = Host.timer(c);
                if (!s.optBoolean("running") && s.optJSONObject("series") == null && s.optJSONObject("plan") == null) {
                    Host.showTimer(c, s);
                } else if (s.optBoolean("running") && s.optLong("endAt") <= System.currentTimeMillis()) {
                    Host.phaseDue(c);
                } else {
                    Host.setTimer(c, s);
                }
                break;
            }
        }
    }
}
