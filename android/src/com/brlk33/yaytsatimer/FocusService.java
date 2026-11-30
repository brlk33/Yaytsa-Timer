package com.brlk33.yaytsatimer;

import android.accessibilityservice.AccessibilityService;
import android.accessibilityservice.AccessibilityServiceInfo;
import android.content.ComponentName;
import android.content.Context;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.PixelFormat;
import android.graphics.drawable.GradientDrawable;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.view.accessibility.AccessibilityEvent;
import android.view.accessibility.AccessibilityManager;
import android.view.accessibility.AccessibilityNodeInfo;
import android.widget.LinearLayout;
import android.widget.TextView;

import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/**
 * Focus on the phone: while a block runs, a blocked app (YouTube, Instagram...) or a blocked site
 * open in a browser is covered at once by an opaque screen (nothing of it shows, not even for a
 * moment) and you are sent to the home screen; the cover goes when another app is in front. Runs
 * as an accessibility
 * service (the only way an app may see which app is in front and what address a browser shows);
 * it reads nothing else and keeps nothing.
 */
public class FocusService extends AccessibilityService {
    /** Address bars of the common browsers: where the open site can be read. */
    private static final Map<String, String> URL_BARS = new HashMap<>();
    static {
        URL_BARS.put("com.android.chrome", "com.android.chrome:id/url_bar");
        URL_BARS.put("com.chrome.beta", "com.chrome.beta:id/url_bar");
        URL_BARS.put("com.microsoft.emmx", "com.microsoft.emmx:id/url_bar");
        URL_BARS.put("com.brave.browser", "com.brave.browser:id/url_bar");
        URL_BARS.put("com.vivaldi.browser", "com.vivaldi.browser:id/url_bar");
        URL_BARS.put("com.kiwibrowser.browser", "com.kiwibrowser.browser:id/url_bar");
        URL_BARS.put("org.mozilla.firefox", "org.mozilla.firefox:id/mozac_browser_toolbar_url_view");
        URL_BARS.put("org.mozilla.firefox_beta", "org.mozilla.firefox_beta:id/mozac_browser_toolbar_url_view");
        URL_BARS.put("com.sec.android.app.sbrowser", "com.sec.android.app.sbrowser:id/location_bar_edit_text");
        URL_BARS.put("com.yandex.browser", "com.yandex.browser:id/bro_omnibar_address_title_text");
        URL_BARS.put("com.opera.browser", "com.opera.browser:id/url_field");
        URL_BARS.put("com.opera.mini.native", "com.opera.mini.native:id/url_field");
        URL_BARS.put("com.duckduckgo.mobile.android", "com.duckduckgo.mobile.android:id/omnibarTextInput");
        URL_BARS.put("com.mi.globalbrowser", "com.mi.globalbrowser:id/url");
    }

    private JSONObject cfg;
    private long cfgAt, lastAct, lastLook;
    private boolean ru = true;

    /** On in the system settings? Asked two ways: the list Android keeps may name us in the short
     *  form (pkg/.FocusService) or the long one, and some phones (MIUI) only fill one of them. */
    static boolean enabled(Context c) {
        ComponentName me = new ComponentName(c, FocusService.class);
        try {
            AccessibilityManager am = (AccessibilityManager) c.getSystemService(Context.ACCESSIBILITY_SERVICE);
            if (am != null) {
                for (AccessibilityServiceInfo i : am.getEnabledAccessibilityServiceList(AccessibilityServiceInfo.FEEDBACK_ALL_MASK)) {
                    if (i.getResolveInfo() != null && i.getResolveInfo().serviceInfo != null
                            && c.getPackageName().equals(i.getResolveInfo().serviceInfo.packageName)
                            && FocusService.class.getName().equals(i.getResolveInfo().serviceInfo.name)) return true;
                }
            }
        } catch (Exception ignored) {}
        String list = Settings.Secure.getString(c.getContentResolver(), Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES);
        if (list == null) return false;
        for (String s : list.split(":")) {
            ComponentName cn = ComponentName.unflattenFromString(s.trim());
            if (cn != null && cn.equals(me)) return true;
        }
        return false;
    }

    /** Running right now (the system bound us). */
    static volatile boolean running;

    private final Handler ui = new Handler(Looper.getMainLooper());
    private View cover;
    private String coverPkg;
    private final Runnable coverTimeout = this::hideCoverIfGone;

    @Override
    protected void onServiceConnected() {
        super.onServiceConnected();
        running = true;
    }

    @Override
    public boolean onUnbind(android.content.Intent intent) {
        running = false;
        hideCover();
        return super.onUnbind(intent);
    }

    private JSONObject cfg(long now) {
        if (cfg == null || now - cfgAt > 3000) {
            cfg = Focus.cfg(this);
            cfgAt = now;
            try {
                JSONObject st = new JSONObject(Host.readData(this)).optJSONObject("settings");
                ru = st == null || !"en".equals(st.optString("lang"));
            } catch (Exception ignored) {}
        }
        return cfg;
    }

    @Override
    public void onAccessibilityEvent(AccessibilityEvent e) {
        CharSequence p = e.getPackageName();
        if (p == null) return;
        String pkg = p.toString();
        boolean stateChange = e.getEventType() == AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED;
        // another app came to the front (the home screen, as a rule): the cover can go
        if (cover != null && stateChange && !pkg.equals(coverPkg) && !pkg.equals(getPackageName()) && !"com.android.systemui".equals(pkg)) {
            ui.postDelayed(this::hideCoverIfGone, 350); // the blocked app's closing animation passes under it
        }
        if (pkg.equals(getPackageName())) return;
        long now = System.currentTimeMillis();
        boolean browser = URL_BARS.containsKey(pkg);
        // content changes come in floods: a browser is looked at a few times a second at most
        if (!stateChange && (!browser || now - lastLook < 500)) return;
        if (!stateChange) lastLook = now;
        JSONObject f = cfg(now);
        if (f == null) return;
        long until = Focus.until(this, f, now);
        if (until == 0) { hideCover(); return; }
        String hit = null;
        if (Focus.listed(f, "a", pkg)) hit = label(pkg);
        else if (browser) {
            String site = Focus.blockedSite(f, addressIn(URL_BARS.get(pkg)));
            if (site != null) hit = site;
        }
        if (hit == null) return;
        String when = until == Long.MAX_VALUE ? (ru ? "пока идёт работа" : "while the work lasts")
                : (ru ? "до " : "until ") + new SimpleDateFormat("HH:mm", Locale.getDefault()).format(new Date(until));
        showCover(pkg, ru ? hit + " закрыт" : hit + " is closed", ru ? "Вы в фокусе " + when : "You are in focus " + when);
        if (now - lastAct < 600) return;
        lastAct = now;
        performGlobalAction(GLOBAL_ACTION_HOME);
    }

    /* ---------- the cover: an opaque screen over the blocked app ---------- */

    private int dp(float v) {
        return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()));
    }

    private void showCover(String pkg, String title, String sub) {
        coverPkg = pkg;
        ui.removeCallbacks(coverTimeout);
        ui.postDelayed(coverTimeout, 3000); // looks again: never stuck, never lifted while the app is in front
        if (cover != null) {
            TextView t = cover.findViewWithTag("title"), s = cover.findViewWithTag("sub");
            if (t != null) t.setText(title);
            if (s != null) s.setText(sub);
            return;
        }
        try {
            LinearLayout box = new LinearLayout(this);
            box.setOrientation(LinearLayout.VERTICAL);
            box.setGravity(Gravity.CENTER);
            box.setBackgroundColor(Color.rgb(17, 17, 19));
            box.setPadding(dp(32), dp(32), dp(32), dp(32));
            TextView badge = new TextView(this);
            badge.setText("\uD83D\uDEE1\uFE0F"); // a shield
            badge.setTextSize(40);
            badge.setGravity(Gravity.CENTER);
            GradientDrawable g = new GradientDrawable(GradientDrawable.Orientation.TL_BR, new int[]{Color.rgb(90, 141, 255), Color.rgb(139, 92, 255)});
            g.setShape(GradientDrawable.OVAL);
            badge.setBackground(g);
            LinearLayout.LayoutParams bl = new LinearLayout.LayoutParams(dp(96), dp(96));
            bl.bottomMargin = dp(24);
            box.addView(badge, bl);
            TextView t = new TextView(this);
            t.setTag("title");
            t.setText(title);
            t.setTextColor(Color.WHITE);
            t.setTextSize(24);
            t.setGravity(Gravity.CENTER);
            t.setTypeface(android.graphics.Typeface.DEFAULT_BOLD);
            box.addView(t);
            TextView s = new TextView(this);
            s.setTag("sub");
            s.setText(sub);
            s.setTextColor(Color.argb(180, 255, 255, 255));
            s.setTextSize(16);
            s.setGravity(Gravity.CENTER);
            s.setPadding(0, dp(8), 0, 0);
            box.addView(s);
            box.setOnClickListener(v -> { performGlobalAction(GLOBAL_ACTION_HOME); hideCover(); });
            WindowManager.LayoutParams lp = new WindowManager.LayoutParams(
                    WindowManager.LayoutParams.MATCH_PARENT, WindowManager.LayoutParams.MATCH_PARENT,
                    WindowManager.LayoutParams.TYPE_ACCESSIBILITY_OVERLAY,
                    WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN | WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
                    PixelFormat.OPAQUE);
            lp.gravity = Gravity.TOP | Gravity.START;
            ((WindowManager) getSystemService(WINDOW_SERVICE)).addView(box, lp);
            cover = box;
        } catch (Exception ignored) {
            cover = null;
        }
    }

    /** Takes the cover away once the blocked app is no longer in front. */
    private void hideCoverIfGone() {
        if (cover == null) return;
        try {
            AccessibilityNodeInfo root = getRootInActiveWindow();
            CharSequence top = root == null ? null : root.getPackageName();
            long now = System.currentTimeMillis();
            JSONObject f = cfg(now);
            if (top != null && top.toString().equals(coverPkg) && f != null && Focus.until(this, f, now) != 0) {
                // still in front: keep it covered and try the home screen again
                performGlobalAction(GLOBAL_ACTION_HOME);
                ui.removeCallbacks(coverTimeout);
                ui.postDelayed(coverTimeout, 1500);
                return;
            }
        } catch (Exception ignored) {}
        hideCover();
    }

    private void hideCover() {
        ui.removeCallbacks(coverTimeout);
        if (cover == null) return;
        try {
            ((WindowManager) getSystemService(WINDOW_SERVICE)).removeView(cover);
        } catch (Exception ignored) {}
        cover = null;
        coverPkg = null;
    }

    private String addressIn(String viewId) {
        AccessibilityNodeInfo root = getRootInActiveWindow();
        if (root == null) return null;
        try {
            List<AccessibilityNodeInfo> found = root.findAccessibilityNodeInfosByViewId(viewId);
            for (AccessibilityNodeInfo n : found) {
                CharSequence t = n.getText();
                if (t != null && t.length() > 0) return t.toString();
            }
        } catch (Exception ignored) {}
        return null;
    }

    private String label(String pkg) {
        try {
            PackageManager pm = getPackageManager();
            return pm.getApplicationLabel(pm.getApplicationInfo(pkg, 0)).toString();
        } catch (Exception e) {
            return pkg;
        }
    }

    @Override
    public void onInterrupt() {}

    @Override
    public void onDestroy() {
        running = false;
        hideCover();
        super.onDestroy();
    }
}
