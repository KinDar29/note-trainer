package io.github.kindar29.noteadventure;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.content.res.AssetManager;
import android.graphics.Insets;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.util.Log;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.TextView;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Arrays;
import java.util.Collections;

/**
 * Shows the game, which is a web page inside the app. Every file comes from the
 * app's own assets. The app has no INTERNET permission, so nothing can be sent.
 */
public final class MainActivity extends Activity {
    private static final String TAG = "NoteAdventure";
    // A made-up https address. Browsers allow the microphone only on https pages.
    private static final String HOST = "appassets.androidplatform.net";
    private static final String HOME = "https://" + HOST + "/index.html";
    private static final int ASK_MIC = 1;
    private static final int PICK_FILE = 2;

    private FrameLayout frame;
    private WebView web;
    private PermissionRequest micRequest;
    private ValueCallback<Uri[]> fileRequest;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        setVolumeControlStream(AudioManager.STREAM_MUSIC);
        frame = new FrameLayout(this);
        frame.setBackgroundColor(getColor(R.color.ink));
        frame.setOnApplyWindowInsetsListener(MainActivity::keepClearOfBars);
        setContentView(frame);
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        }
        start();
    }

    /** Status bar, navigation bar, camera cut-out and keyboard never cover the game. */
    @SuppressWarnings("deprecation")
    private static WindowInsets keepClearOfBars(View v, WindowInsets in) {
        if (Build.VERSION.SDK_INT >= 30) {
            Insets i = in.getInsets(WindowInsets.Type.systemBars()
                    | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsets.CONSUMED;
        }
        v.setPadding(in.getSystemWindowInsetLeft(), in.getSystemWindowInsetTop(),
                in.getSystemWindowInsetRight(), in.getSystemWindowInsetBottom());
        return in.consumeSystemWindowInsets();
    }

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    private void start() {
        try {
            web = new WebView(this);
        } catch (RuntimeException e) {
            // WebView is missing, switched off, or being updated right now
            Log.w(TAG, "No WebView", e);
            TextView t = new TextView(this);
            t.setText(R.string.no_webview);
            t.setTextColor(0xffffffff);
            t.setTextSize(18);
            t.setGravity(Gravity.CENTER);
            int pad = Math.round(28 * getResources().getDisplayMetrics().density);
            t.setPadding(pad, pad, pad, pad);
            frame.addView(t);
            return;
        }
        WebView.setWebContentsDebuggingEnabled(
                (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setGeolocationEnabled(false);
        s.setSupportZoom(false);
        // very large system text would push buttons off small screens
        s.setTextZoom(Math.min(s.getTextZoom(), 130));
        web.setBackgroundColor(getColor(R.color.ink));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setWebViewClient(new Files());
        web.setWebChromeClient(new Requests());
        web.addJavascriptInterface(new Bridge(), "NoteApp");
        frame.addView(web, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        web.loadUrl(HOME);
    }

    // ------------------------------------------------------------ files
    private final class Files extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (HOST.equals(u.getHost()) && u.getPath() != null) {
                String path = u.getPath().equals("/") ? "/index.html" : u.getPath();
                try {
                    InputStream in = getAssets().open("www" + path, AssetManager.ACCESS_STREAMING);
                    WebResourceResponse ok = new WebResourceResponse(type(path), text(path) ? "utf-8" : null, in);
                    ok.setResponseHeaders(Collections.singletonMap("Cache-Control", "no-cache"));
                    return ok;
                } catch (IOException e) {
                    Log.w(TAG, "Not in the app: " + path);
                }
            }
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not found",
                    Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
        }

        /** The game has no links to other places. */
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest r) {
            return !HOST.equals(r.getUrl().getHost());
        }

        /** Android ended the page to free memory: start again, progress is saved. */
        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            frame.removeView(view);
            view.destroy();
            if (view == web) {
                web = null;
                micRequest = null;
                fileRequest = null;
                if (!isFinishing() && !isDestroyed()) start();
            }
            return true;
        }
    }

    private static boolean text(String p) {
        return p.endsWith(".html") || p.endsWith(".css") || p.endsWith(".js") || p.endsWith(".txt");
    }

    private static String type(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".svg")) return "image/svg+xml";
        return "text/plain";
    }

    // ------------------------------------------------------------ microphone, and a file to open
    private final class Requests extends WebChromeClient {
        @Override
        public void onPermissionRequest(PermissionRequest r) {
            boolean ours = HOST.equals(r.getOrigin().getHost())
                    && Arrays.equals(r.getResources(), new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
            if (!ours) {
                r.deny();
            } else if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                r.grant(r.getResources());
            } else {
                micRequest = r;
                requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, ASK_MIC);
            }
        }

        @Override
        public void onPermissionRequestCanceled(PermissionRequest r) {
            if (r == micRequest) micRequest = null;
        }

        /**
         * "Open a MIDI file" shows Android's own file picker. The app needs no permission for it
         * and can read only the one file that is chosen there.
         */
        @Override
        public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> done, FileChooserParams params) {
            if (fileRequest != null) fileRequest.onReceiveValue(null);
            fileRequest = done;
            // many phones do not know the type of .mid files, so every file can be picked
            Intent pick = new Intent(Intent.ACTION_GET_CONTENT)
                    .addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
            try {
                startActivityForResult(pick, PICK_FILE);
                return true;
            } catch (ActivityNotFoundException e) {
                Log.w(TAG, "No file picker", e);
                fileRequest = null;
                return false;
            }
        }
    }

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        ValueCallback<Uri[]> r = fileRequest;
        if (code != PICK_FILE || r == null) return;
        fileRequest = null;
        Uri u = result == RESULT_OK && data != null ? data.getData() : null;
        r.onReceiveValue(u != null && "content".equals(u.getScheme()) ? new Uri[]{u} : null);
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] names, int[] results) {
        super.onRequestPermissionsResult(code, names, results);
        PermissionRequest r = micRequest;
        if (code != ASK_MIC || r == null) return;
        micRequest = null;
        if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) r.grant(r.getResources());
        else r.deny();
    }

    // ------------------------------------------------------------ what the page may ask for
    private final class Bridge {
        /** Keep the screen on during a round. */
        @JavascriptInterface
        public void awake(boolean on) {
            runOnUiThread(() -> {
                if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }

        /** This app's page in Android settings, to allow the microphone later. */
        @JavascriptInterface
        public void openSettings() {
            runOnUiThread(() -> {
                try {
                    startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                            Uri.fromParts("package", getPackageName(), null)));
                } catch (ActivityNotFoundException e) {
                    Log.w(TAG, "No settings page", e);
                }
            });
        }

        /** Copy the backup code. */
        @JavascriptInterface
        public void copy(String text) {
            runOnUiThread(() -> {
                ClipboardManager c = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                if (c != null) c.setPrimaryClip(ClipData.newPlainText(getString(R.string.backup_label), text));
            });
        }
    }

    // ------------------------------------------------------------ back, leaving, coming back
    private void back() {
        if (web == null) {
            finish();
            return;
        }
        web.evaluateJavascript("!!(window.goBack&&window.goBack())", used -> {
            if (!"true".equals(used)) finish();
        });
    }

    // Android 12 and older. Newer versions use the callback registered in onCreate.
    @SuppressLint("GestureBackNavigation")
    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        back();
    }

    @Override
    protected void onPause() {
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            frame.removeView(web);
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}
