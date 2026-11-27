package com.brlk33.yaytsatimer;

import android.accessibilityservice.AccessibilityService;
import android.content.ComponentName;
import android.content.Context;
import android.content.pm.PackageManager;
import android.provider.Settings;
import android.view.accessibility.AccessibilityEvent;
import android.view.accessibility.AccessibilityNodeInfo;
import android.widget.Toast;

import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/**
 * Focus on the phone: while a block runs, a blocked app (YouTube, Instagram...) or a blocked site
 * open in a browser sends you to the home screen with a short note. Runs as an accessibility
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

    static boolean enabled(Context c) {
        String list = Settings.Secure.getString(c.getContentResolver(), Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES);
        if (list == null) return false;
        String me = new ComponentName(c, FocusService.class).flattenToString();
        for (String s : list.split(":")) if (s.equalsIgnoreCase(me)) return true;
        return false;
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
        if (pkg.equals(getPackageName())) return;
        long now = System.currentTimeMillis();
        boolean browser = URL_BARS.containsKey(pkg);
        // content changes come in floods: a browser is looked at a few times a second at most
        if (e.getEventType() == AccessibilityEvent.TYPE_WINDOW_CONTENT_CHANGED && (!browser || now - lastLook < 700)) return;
        lastLook = now;
        JSONObject f = cfg(now);
        if (f == null) return;
        long until = Focus.until(this, f, now);
        if (until == 0) return;
        String hit = null;
        if (Focus.listed(f, "a", pkg)) hit = label(pkg);
        else if (browser) {
            String site = Focus.blockedSite(f, addressIn(URL_BARS.get(pkg)));
            if (site != null) hit = site;
        }
        if (hit == null || now - lastAct < 1500) return;
        lastAct = now;
        performGlobalAction(GLOBAL_ACTION_HOME);
        String when = until == Long.MAX_VALUE ? (ru ? "пока идёт работа" : "while the work lasts")
                : (ru ? "до " : "until ") + new SimpleDateFormat("HH:mm", Locale.getDefault()).format(new Date(until));
        String text = ru ? hit + " закрыт — вы в фокусе " + when : hit + " is closed: you are in focus " + when;
        Toast.makeText(this, text, Toast.LENGTH_LONG).show();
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
}
