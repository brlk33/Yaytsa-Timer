package com.brlk33.yaytsatimer;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.Insets;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/**
 * The page from web/ in a WebView, with window.focusApi provided by bridge.js and this class:
 * the same UI and logic as the desktop build, with Android doing notifications and alarms.
 */
public class MainActivity extends Activity {
    private static final String TAG = "Yaytsa";
    private static final int REQ_IMPORT = 1, REQ_EXPORT = 2, REQ_NOTIFY = 3, REQ_SOUND_SYS = 4, REQ_SOUND_FILE = 5;
    private static final long UPDATE_EVERY = 60_000L; // every launch, at most once a minute

    private final Handler ui = new Handler(Looper.getMainLooper());
    private FrameLayout root;
    private WebView web;
    private boolean pageReady;
    private String pendingAlertAction;
    private JSONObject pendingAuth;
    private ValueCallback<Uri[]> fileCallback;
    private int exportId;
    private String exportCsv;
    private String theme = "dark";
    private long lastUpdateCheck;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        Host.createChannels(this);
        pendingAlertAction = getIntent().getStringExtra(Host.EXTRA_ALERT_ACTION);
        pendingAuth = authFrom(getIntent());

        root = new FrameLayout(this);
        root.setBackgroundColor(0xFF0E0E0F);
        web = new WebView(this);
        web.setBackgroundColor(0xFF0E0E0F);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        setContentView(root);
        setupInsets();

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        s.setTextZoom(100);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setSupportZoom(false);

        web.addJavascriptInterface(new Bridge(), "YTB");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("http".equals(u.getScheme()) || "https".equals(u.getScheme())) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) {}
                }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = cb;
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                try {
                    startActivityForResult(i, REQ_IMPORT);
                } catch (Exception e) {
                    fileCallback = null;
                    return false;
                }
                return true;
            }
        });
        web.loadDataWithBaseURL("file:///android_asset/", pageHtml(), "text/html", "utf-8", null);

        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        }
        Host.live = this;
        CloudJob.schedule(this);
        CloudJob.arm(this);
    }

    /** index.html with bridge.js loaded before app.js (and no CSP: the page is local). */
    private String pageHtml() {
        String html = asset("index.html");
        html = html.replaceAll("(?i)<meta http-equiv=\"Content-Security-Policy\"[^>]*>", "");
        return html.replace("<script src=\"sync.js\"></script>", "<script src=\"bridge.js\"></script><script src=\"sync.js\"></script>");
    }

    private String asset(String name) {
        try (InputStream in = getAssets().open(name)) {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[16384];
            int n;
            while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
            return out.toString("UTF-8");
        } catch (Exception e) {
            return "";
        }
    }

    /* ---------------- window ---------------- */

    private void setupInsets() {
        Window w = getWindow();
        if (Build.VERSION.SDK_INT >= 30) {
            w.setDecorFitsSystemWindows(false);
            w.setStatusBarColor(Color.TRANSPARENT);
            w.setNavigationBarColor(Color.TRANSPARENT);
            root.setOnApplyWindowInsetsListener((v, insets) -> {
                Insets i = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.ime() | WindowInsets.Type.displayCutout());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            });
        }
    }

    private boolean systemDark() {
        return (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
    }

    @SuppressWarnings("deprecation")
    private void applyTheme() {
        boolean dark = "dark".equals(theme) || ("system".equals(theme) && systemDark());
        int bg = dark ? 0xFF0E0E0F : 0xFFF5F5F7;
        root.setBackgroundColor(bg);
        web.setBackgroundColor(bg);
        Window w = getWindow();
        if (Build.VERSION.SDK_INT >= 30) {
            int light = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
            WindowInsetsController c = w.getInsetsController();
            if (c != null) c.setSystemBarsAppearance(dark ? 0 : light, light);
        } else {
            w.setStatusBarColor(bg);
            w.setNavigationBarColor(bg);
            int f = w.getDecorView().getSystemUiVisibility();
            int lightFlags = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            w.getDecorView().setSystemUiVisibility(dark ? (f & ~lightFlags) : (f | lightFlags));
        }
    }

    @Override
    public void onConfigurationChanged(Configuration c) {
        super.onConfigurationChanged(c);
        applyTheme();
        emit("system-theme-changed", systemDark());
    }

    private void back() {
        web.evaluateJavascript("window.__back ? window.__back() : false", v -> {
            if (!"true".equals(v)) moveTaskToBack(true);
        });
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        back();
    }

    /* ---------------- lifecycle ---------------- */

    @Override
    protected void onStart() {
        super.onStart();
        Host.live = this;
        web.onResume();
        web.resumeTimers();
        emit("window-visible", true);
        if (pageReady) checkUpdate();
    }

    @Override
    protected void onStop() {
        emit("window-visible", false);
        // Let the page save, then sleep: the alarm and the notification keep time meanwhile.
        ui.postDelayed(() -> {
            if (!isStartedNow()) {
                web.onPause();
                web.pauseTimers();
            }
        }, 400);
        super.onStop();
    }

    private boolean started;
    @Override protected void onResume() {
        super.onResume();
        started = true;
        if (bgStep == 1) { bgStep = 2; ui.postDelayed(this::fixBackground, 400); } // back from the battery screen: next stop
    }
    @Override protected void onPause() { started = false; super.onPause(); }
    private boolean isStartedNow() { return started; }
    boolean isVisible() { return started; }

    @Override
    protected void onDestroy() {
        if (Host.live == this) Host.live = null;
        web.destroy();
        super.onDestroy();
    }

    /** yaytsa://auth?state=…&rt=… from the site after Google sign-in (see sync.js). */
    private static JSONObject authFrom(Intent intent) {
        Uri u = intent != null ? intent.getData() : null;
        if (u == null || !"yaytsa".equals(u.getScheme()) || !"auth".equals(u.getHost())) return null;
        String state = u.getQueryParameter("state"), rt = u.getQueryParameter("rt");
        if (state == null || rt == null) return null;
        try {
            return new JSONObject().put("state", state).put("rt", rt);
        } catch (Exception e) {
            return null;
        }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        JSONObject auth = authFrom(intent);
        if (auth != null) {
            if (pageReady) emit("auth-result", auth); else pendingAuth = auth;
        }
        String a = intent.getStringExtra(Host.EXTRA_ALERT_ACTION);
        if (a != null) {
            Host.cancelAlert(this);
            if (pageReady) emit("alert-action", a); else pendingAlertAction = a;
        }
    }

    /* ---------------- page <-> host ---------------- */

    static String js(Object v) {
        if (v == null) return "null";
        if (v instanceof String) return JSONObject.quote((String) v);
        if (v instanceof Boolean || v instanceof Number) return String.valueOf(v);
        return v.toString(); // JSONObject / JSONArray
    }

    void emit(String name, Object v) {
        String code = "window.__emit && window.__emit(" + JSONObject.quote(name) + "," + js(v) + ")";
        ui.post(() -> { if (web != null) web.evaluateJavascript(code, null); });
    }

    void reply(int id, Object v) {
        if (id == 0) return;
        String code = "window.__reply && window.__reply(" + id + "," + js(v) + ")";
        ui.post(() -> { if (web != null) web.evaluateJavascript(code, null); });
    }

    private String version() {
        try {
            return getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
        } catch (Exception e) {
            return "0";
        }
    }

    private void checkUpdate() {
        long now = System.currentTimeMillis();
        if (now - lastUpdateCheck < UPDATE_EVERY) return;
        lastUpdateCheck = now;
        String local = version();
        new Thread(() -> {
            try { Thread.sleep(1500); } catch (InterruptedException ignored) {}
            Updater.check(getApplicationContext(), local, v -> emit("update-ready", v));
        }).start();
    }

    private void onReady() {
        pageReady = true;
        if (pendingAlertAction != null) {
            Host.cancelAlert(this);
            emit("alert-action", pendingAlertAction);
            pendingAlertAction = null;
        }
        if (pendingAuth != null) {
            emit("auth-result", pendingAuth);
            pendingAuth = null;
        }
        // answered in the notification while the app was closed
        String ans = Host.prefs(this).getString("askAnswer", "");
        if (!ans.isEmpty()) {
            Host.prefs(this).edit().remove("askAnswer").apply();
            try { emit("auto-answer", new JSONObject(ans)); } catch (Exception ignored) {}
        }
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, REQ_NOTIFY);
        }
        checkUpdate();
        ui.postDelayed(this::bgCheck, 3500); // after the launch animation
    }

    /* ---------------- background work ----------------
       Phones (Xiaomi especially) hold back alarms and kill apps they think are idle. When the
       app is still under battery optimisation, or on MIUI where autostart is off by default,
       the page explains why and one button walks through the right system screens. */
    private int bgStep; // 0 idle, 1 battery screen open, 2 next screen
    private static final long BG_ASK_EVERY = 3 * 24 * 3600_000L;

    private static boolean isMiui() {
        String m = Build.MANUFACTURER == null ? "" : Build.MANUFACTURER.toLowerCase();
        return m.contains("xiaomi") || m.contains("redmi") || m.contains("poco");
    }

    private boolean batteryRestricted() {
        android.os.PowerManager pm = (android.os.PowerManager) getSystemService(POWER_SERVICE);
        return pm != null && !pm.isIgnoringBatteryOptimizations(getPackageName());
    }

    private boolean exactAlarmsBlocked() {
        if (Build.VERSION.SDK_INT < 31) return false;
        android.app.AlarmManager am = (android.app.AlarmManager) getSystemService(ALARM_SERVICE);
        return am != null && !am.canScheduleExactAlarms();
    }

    private void bgCheck() {
        android.content.SharedPreferences p = Host.prefs(this);
        boolean miuiPending = isMiui() && !p.getBoolean("miuiAutostartShown", false);
        if (!batteryRestricted() && !miuiPending && !exactAlarmsBlocked()) return;
        if (System.currentTimeMillis() - p.getLong("bgAskedAt", 0) < BG_ASK_EVERY) return;
        p.edit().putLong("bgAskedAt", System.currentTimeMillis()).apply();
        emit("bg-help", null);
    }

    private boolean tryStart(Intent i) {
        try {
            startActivity(i);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    @android.annotation.SuppressLint("BatteryLife")
    private void fixBackground() {
        if (bgStep < 1 && batteryRestricted()) {
            bgStep = 1;
            if (tryStart(new Intent(android.provider.Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + getPackageName())))) return;
        }
        bgStep = 0;
        if (exactAlarmsBlocked() && tryStart(new Intent(android.provider.Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:" + getPackageName())))) return;
        if (isMiui() && !Host.prefs(this).getBoolean("miuiAutostartShown", false)) {
            Host.prefs(this).edit().putBoolean("miuiAutostartShown", true).apply();
            Intent auto = new Intent().setComponent(new android.content.ComponentName("com.miui.securitycenter", "com.miui.permcenter.autostart.AutoStartManagementActivity"));
            if (!tryStart(auto)) tryStart(new Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getPackageName())));
        }
    }

    /** Focus on the phone needs the accessibility service on (and, on Xiaomi, autostart, or MIUI
     *  turns the service off again when it clears memory). Each step opens the exact screen. */
    private void focusSetup(String step) {
        String pkg = getPackageName();
        if ("autostart".equals(step)) {
            Host.prefs(this).edit().putBoolean("focusAutostart", true).putBoolean("miuiAutostartShown", true).apply();
            Intent auto = new Intent().setComponent(new android.content.ComponentName("com.miui.securitycenter", "com.miui.permcenter.autostart.AutoStartManagementActivity"));
            if (!tryStart(auto)) tryStart(new Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + pkg)));
            return;
        }
        if ("phoneOff".equals(step)) { // the page lifted the block: the widget's switch goes off too
            Focus.setPhone(this, 0);
            return;
        }
        if ("notify".equals(step)) {
            String cn = new android.content.ComponentName(this, FocusNotify.class).flattenToString();
            if (Build.VERSION.SDK_INT >= 30 && tryStart(new Intent("android.settings.NOTIFICATION_LISTENER_DETAIL_SETTINGS")
                    .putExtra("android.provider.extra.NOTIFICATION_LISTENER_COMPONENT_NAME", cn).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))) return;
            if (!tryStart(new Intent("android.settings.ACTION_NOTIFICATION_LISTENER_SETTINGS").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)))
                tryStart(new Intent(android.provider.Settings.ACTION_SETTINGS));
            return;
        }
        if ("appinfo".equals(step)) {
            tryStart(new Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + pkg)));
            return;
        }
        String me = new android.content.ComponentName(this, FocusService.class).flattenToString();
        // the service's own page with its switch (Android 11+; refused on some phones, then the list)
        if (Build.VERSION.SDK_INT >= 30 && tryStart(new Intent("android.settings.ACCESSIBILITY_DETAILS_SETTINGS")
                .putExtra(Intent.EXTRA_COMPONENT_NAME, me).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))) return;
        // the list, with our row highlighted where the phone supports it
        Bundle hl = new Bundle();
        hl.putString(":settings:fragment_args_key", me);
        Intent list = new Intent(android.provider.Settings.ACTION_ACCESSIBILITY_SETTINGS)
                .putExtra(":settings:fragment_args_key", me).putExtra(":settings:show_fragment_args", hl)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        if (!tryStart(list)) tryStart(new Intent(android.provider.Settings.ACTION_SETTINGS));
    }

    /** Commands from bridge.js; run on the UI thread in the order the page sent them. */
    private void handle(int id, String cmd, JSONArray args) {
        switch (cmd) {
            case "ready":
                onReady();
                break;
            case "timerState": {
                JSONObject s = args.optJSONObject(0);
                if (s != null) { Host.setTimer(this, s); Focus.changed(this); }
                break;
            }
            case "showAlert": {
                JSONObject d = args.optJSONObject(0);
                if (d == null) break;
                if (!d.optBoolean("test") && Host.alreadyAlerted(this)) break; // the alarm already rang for it
                Host.postAlert(this, d.optString("title"), d.optString("body"),
                        d.optBoolean("hideGo") ? "" : d.optString("goLabel"), d.optString("okLabel"), d.optBoolean("sound", true));
                break;
            }
            case "notify":
                if (!Host.alreadyAlerted(this)) Host.postAlert(this, args.optString(0), args.optString(1), "", "", false);
                break;
            case "haptic":
                web.performHapticFeedback(android.view.HapticFeedbackConstants.LONG_PRESS);
                break;
            case "closeAlert":
                Host.cancelAlert(this);
                break;
            case "theme":
                theme = args.optString(0, "dark");
                applyTheme();
                break;
            case "exportCsv": {
                exportId = id;
                exportCsv = args.optString(0);
                Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                        .setType("text/csv").putExtra(Intent.EXTRA_TITLE, args.optString(1, "yaytsa-timer.csv"));
                try {
                    startActivityForResult(i, REQ_EXPORT);
                } catch (Exception e) {
                    reply(id, false);
                }
                break;
            }
            case "authBrowser": {
                String state = args.optString(0), site = args.optString(1);
                if (state.matches("[0-9a-f]{16,64}") && site.startsWith("https://")) openUrl(site + "#timer-login/a/" + state);
                break;
            }
            case "openUrl": {
                String u = args.optString(0);
                if (u.startsWith("https://")) openUrl(u);
                break;
            }
            case "soundInfo":
                reply(id, soundJson(Host.soundName(this)));
                break;
            case "pickSound":
                pickSound(id, args.optString(0));
                break;
            case "fixBackground":
                fixBackground();
                break;
            case "installUpdate":
                Updater.install(this);
                break;
            case "focusStatus":
                try {
                    reply(id, new JSONObject().put("a11y", FocusService.enabled(this)).put("running", FocusService.running)
                            .put("miui", isMiui()).put("sdk", Build.VERSION.SDK_INT)
                            .put("autostart", Host.prefs(this).getBoolean("focusAutostart", false))
                            .put("notify", FocusNotify.enabled(this))
                            .put("phoneUntil", Focus.phoneUntil(this, System.currentTimeMillis())));
                } catch (Exception e) { reply(id, null); }
                break;
            case "askAuto": { // the page saw a run start by itself: the host asks in a minute
                JSONObject q = args.optJSONObject(0);
                if (q != null) Host.scheduleAsk(this, q.optString("id"), q.optLong("start"), q.optLong("work"));
                break;
            }
            case "closeAsk":
                Host.cancelAsk(this, args.optString(0));
                break;
            case "focusSetup":
                focusSetup(args.optString(0, "a11y"));
                break;
            case "background":
                moveTaskToBack(true);
                break;
            case "log":
                Log.i(TAG, args.optString(0));
                break;
            default:
                reply(id, null);
        }
    }

    private void openUrl(String u) {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(u)));
        } catch (Exception e) {
            Log.w(TAG, "no browser", e);
        }
    }

    final class Bridge {
        @JavascriptInterface
        public void post(String json) {
            try {
                JSONObject m = new JSONObject(json);
                int id = m.optInt("id");
                String cmd = m.optString("cmd");
                JSONArray args = m.optJSONArray("args");
                JSONArray a = args != null ? args : new JSONArray();
                ui.post(() -> handle(id, cmd, a));
            } catch (Exception e) {
                Log.w(TAG, "bad message", e);
            }
        }

        /** Synchronous calls: load, save, systemDark. */
        @JavascriptInterface
        public String sync(String json) {
            try {
                JSONObject m = new JSONObject(json);
                JSONArray args = m.optJSONArray("args");
                switch (m.optString("cmd")) {
                    case "load": {
                        JSONObject data;
                        try { data = new JSONObject(Host.readData(MainActivity.this)); } catch (Exception e) { data = new JSONObject(); }
                        data.put("timer", Host.timer(MainActivity.this));
                        return data.toString();
                    }
                    case "save":
                        Object p = args != null ? args.opt(0) : null;
                        boolean ok = p != null && Host.writeData(MainActivity.this, p.toString());
                        if (ok) Focus.changed(MainActivity.this); // the widget, the tile and the shade follow the page
                        return String.valueOf(ok);
                    case "systemDark":
                        return String.valueOf(systemDark());
                }
            } catch (Exception e) {
                Log.w(TAG, "sync failed", e);
            }
            return "null";
        }
    }

    /* ---------------- alert sound ---------------- */

    private int soundId;
    private android.media.Ringtone playing;

    private JSONObject soundJson(String name) {
        try {
            return new JSONObject().put("name", name == null ? "" : name);
        } catch (Exception e) {
            return new JSONObject();
        }
    }

    private void pickSound(int id, String kind) {
        soundId = id;
        if ("default".equals(kind)) {
            Host.setSound(this, null, "");
            preview(Host.soundUri(this));
            reply(id, soundJson(""));
            return;
        }
        Intent i;
        int req;
        if ("system".equals(kind)) {
            i = new Intent(RingtoneManager.ACTION_RINGTONE_PICKER)
                    .putExtra(RingtoneManager.EXTRA_RINGTONE_TYPE, RingtoneManager.TYPE_NOTIFICATION | RingtoneManager.TYPE_ALARM)
                    .putExtra(RingtoneManager.EXTRA_RINGTONE_SHOW_SILENT, false)
                    .putExtra(RingtoneManager.EXTRA_RINGTONE_SHOW_DEFAULT, true)
                    .putExtra(RingtoneManager.EXTRA_RINGTONE_EXISTING_URI, Host.soundUri(this));
            req = REQ_SOUND_SYS;
        } else {
            i = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("audio/*");
            req = REQ_SOUND_FILE;
        }
        try {
            startActivityForResult(i, req);
        } catch (Exception e) {
            reply(id, null);
        }
    }

    private String ringtoneTitle(Uri u) {
        try {
            android.media.Ringtone r = RingtoneManager.getRingtone(this, u);
            return r != null ? r.getTitle(this) : "";
        } catch (Exception e) {
            return "";
        }
    }

    private String displayName(Uri u) {
        try (android.database.Cursor c = getContentResolver().query(u, new String[]{android.provider.OpenableColumns.DISPLAY_NAME}, null, null, null)) {
            if (c != null && c.moveToFirst()) return c.getString(0);
        } catch (Exception ignored) {}
        return "sound";
    }

    /**
     * The notification system plays the sound itself and cannot read files picked for this app,
     * so the chosen file is copied into the shared Notifications folder (Android 10+); on older
     * versions we keep a persistent grant and hand it to the system UI.
     */
    private Uri storeSound(Uri src, String name) {
        try {
            if (Build.VERSION.SDK_INT >= 29) {
                android.content.ContentValues v = new android.content.ContentValues();
                v.put(android.provider.MediaStore.Audio.Media.DISPLAY_NAME, "yaytsa-" + name);
                String type = getContentResolver().getType(src);
                v.put(android.provider.MediaStore.Audio.Media.MIME_TYPE, type != null ? type : "audio/mpeg");
                v.put(android.provider.MediaStore.Audio.Media.RELATIVE_PATH, "Notifications/Yaytsa");
                v.put(android.provider.MediaStore.Audio.Media.IS_NOTIFICATION, 1);
                v.put(android.provider.MediaStore.Audio.Media.IS_PENDING, 1);
                Uri dst = getContentResolver().insert(android.provider.MediaStore.Audio.Media.EXTERNAL_CONTENT_URI, v);
                if (dst == null) return null;
                try (InputStream in = getContentResolver().openInputStream(src); OutputStream out = getContentResolver().openOutputStream(dst)) {
                    byte[] buf = new byte[65536];
                    int n;
                    while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
                }
                v.clear();
                v.put(android.provider.MediaStore.Audio.Media.IS_PENDING, 0);
                getContentResolver().update(dst, v, null, null);
                return dst;
            }
            getContentResolver().takePersistableUriPermission(src, Intent.FLAG_GRANT_READ_URI_PERMISSION);
            grantUriPermission("com.android.systemui", src, Intent.FLAG_GRANT_READ_URI_PERMISSION);
            return src;
        } catch (Exception e) {
            Log.w(TAG, "sound copy failed", e);
            return null;
        }
    }

    private void preview(Uri u) {
        try {
            if (playing != null) playing.stop();
            playing = RingtoneManager.getRingtone(this, u);
            if (playing == null) return;
            playing.play();
            android.media.Ringtone r = playing;
            ui.postDelayed(() -> { if (r.isPlaying()) r.stop(); }, 4000);
        } catch (Exception ignored) {}
    }

    /* ---------------- file pickers ---------------- */

    @Override
    @SuppressWarnings("deprecation")
    protected void onActivityResult(int req, int result, Intent data) {
        super.onActivityResult(req, result, data);
        Uri uri = result == RESULT_OK && data != null ? data.getData() : null;
        if (req == REQ_IMPORT) {
            if (fileCallback != null) fileCallback.onReceiveValue(uri != null ? new Uri[]{uri} : null);
            fileCallback = null;
        } else if (req == REQ_SOUND_SYS) {
            Uri picked = result == RESULT_OK && data != null ? data.getParcelableExtra(RingtoneManager.EXTRA_RINGTONE_PICKED_URI) : null;
            if (picked == null) { reply(soundId, null); return; }
            String name = ringtoneTitle(picked);
            Host.setSound(this, picked, name);
            preview(picked);
            reply(soundId, soundJson(name));
        } else if (req == REQ_SOUND_FILE) {
            if (uri == null) { reply(soundId, null); return; }
            int id = soundId;
            new Thread(() -> {
                String name = displayName(uri);
                Uri stored = storeSound(uri, name);
                ui.post(() -> {
                    if (stored == null) { reply(id, null); return; }
                    String title = name.replaceFirst("\\.[A-Za-z0-9]{1,5}$", "");
                    Host.setSound(this, stored, title);
                    preview(stored);
                    reply(id, soundJson(title));
                });
            }).start();
        } else if (req == REQ_EXPORT) {
            boolean ok = false;
            if (uri != null && exportCsv != null) {
                try (OutputStream out = getContentResolver().openOutputStream(uri, "wt")) {
                    out.write(new byte[]{(byte) 0xEF, (byte) 0xBB, (byte) 0xBF});
                    out.write(exportCsv.getBytes(StandardCharsets.UTF_8));
                    ok = true;
                } catch (Exception e) {
                    Log.w(TAG, "export failed", e);
                }
            }
            exportCsv = null;
            reply(exportId, ok);
        }
    }
}
