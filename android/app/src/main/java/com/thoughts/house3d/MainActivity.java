package com.thoughts.house3d;

import android.Manifest;
import android.app.Activity;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.util.Log;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.window.OnBackInvokedDispatcher;

import androidx.webkit.WebViewAssetLoader;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

/**
 * 单 Activity 外壳：全屏沉浸 WebView + assets 本地资源（https://appassets.androidplatform.net）。
 * 运行时不联网（无 INTERNET 权限），页面只能访问打包进 assets/web 的内容。
 */
public class MainActivity extends Activity {

    private static final String TAG = "House3D";
    private static final String ASSET_HOST = "appassets.androidplatform.net";
    static final String START_URL = "https://" + ASSET_HOST + "/assets/web/index.html";
    static final int REQ_IMPORT_JSON = 1001;
    static final int REQ_STORAGE_PERM = 1002;

    private WebView webView;
    private WebViewAssetLoader assetLoader;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        webView = new WebView(this);
        webView.setBackgroundColor(0xFF101216);
        webView.setVerticalScrollBarEnabled(false);
        webView.setHorizontalScrollBarEnabled(false);

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // localStorage / sessionStorage 持久化
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);           // 资源全部走 WebViewAssetLoader，不需要 file:// 访问
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setTextZoom(100);
        s.setUseWideViewPort(true);            // 尊重页面 <meta viewport>
        // 每次都从 assets 重新读取（本地的，代价为零），杜绝 APK 升级后 WebView 缓存旧页面
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) {
            WebView.setWebContentsDebuggingEnabled(true);
        }

        assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return assetLoader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                // 只允许应用内资源域；其它一律拦截（本应用也没有联网权限）
                return url == null || !ASSET_HOST.equals(url.getHost());
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage cm) {
                Log.i(TAG, "[console] " + cm.message() + " @" + cm.sourceId() + ":" + cm.lineNumber());
                return true;
            }
        });

        webView.addJavascriptInterface(new AndroidHost(this), "AndroidHost");
        setContentView(webView);

        // 必须在 setContentView 之后：DecorView 就绪后 getInsetsController() 才非空
        applyImmersive();

        Api33.registerBackCallback(this);
        webView.loadUrl(START_URL);
    }

    // ---------- 全屏沉浸 ----------

    private void applyImmersive() {
        Window w = getWindow();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = w.getAttributes();
            lp.layoutInDisplayCutoutMode =
                    WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            w.setAttributes(lp);
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            w.setDecorFitsSystemWindows(false);
            // DecorView 尚未创建时 getInsetsController() 会抛 NPE，需先判空视图
            View decor = w.getDecorView();
            if (decor == null) {
                return;
            }
            WindowInsetsController c = decor.getWindowInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                c.setSystemBarsBehavior(
                        WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            View decor = w.getDecorView();
            if (decor == null) {
                return;
            }
            decor.setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            applyImmersive();
        }
    }

    // ---------- 返回键 ----------

    @Override
    public void onBackPressed() {
        handleBack();
    }

    void handleBack() {
        if (webView == null) {
            finish();
            return;
        }
        webView.evaluateJavascript(
                "window.House3D&&House3D.onBackPressed?House3D.onBackPressed():false",
                value -> {
                    // evaluateJavascript 的回调值是 JSON 字面量：true / false / null
                    if (!"true".equals(value)) {
                        finish();
                    }
                });
    }

    /** API 33+ 预测式返回：注册 OnBackInvokedCallback，行为与 onBackPressed 一致。 */
    private static final class Api33 {
        static void registerBackCallback(final MainActivity activity) {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) {
                return;
            }
            activity.getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, activity::handleBack);
        }
    }

    // ---------- importJson（SAF） ----------

    void startImportPicker() {
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("*/*");
        intent.putExtra(Intent.EXTRA_MIME_TYPES,
                new String[]{"application/json", "text/plain"});
        try {
            startActivityForResult(intent, REQ_IMPORT_JSON);
        } catch (Exception e) {
            Log.e(TAG, "startImportPicker failed", e);
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode != REQ_IMPORT_JSON
                || resultCode != Activity.RESULT_OK
                || data == null
                || data.getData() == null) {
            return;
        }
        final Uri uri = data.getData();
        new Thread(() -> {
            String text = readText(uri);
            runOnUiThread(() -> dispatchImportJson(text));
        }, "house3d-import").start();
    }

    private String readText(Uri uri) {
        ContentResolver cr = getContentResolver();
        try (InputStream in = cr.openInputStream(uri)) {
            if (in == null) {
                return null;
            }
            ByteArrayOutputStream bos = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            int n;
            int total = 0;
            while ((n = in.read(buf)) > 0) {
                total += n;
                if (total > 32 * 1024 * 1024) {
                    Log.e(TAG, "importJson: file too large");
                    return null;
                }
                bos.write(buf, 0, n);
            }
            return new String(bos.toByteArray(), StandardCharsets.UTF_8);
        } catch (Exception e) {
            Log.e(TAG, "readText failed", e);
            return null;
        }
    }

    private void dispatchImportJson(String text) {
        if (text == null || webView == null) {
            return;
        }
        String js = "window.House3D&&window.House3D.onImportJson"
                + "?window.House3D.onImportJson(" + JSONObject.quote(text) + "):null";
        webView.evaluateJavascript(js, null);
    }

    // ---------- 供桥使用 ----------

    Context hostContext() {
        return getApplicationContext();
    }

    boolean canLaunchUi() {
        return !isFinishing() && !isDestroyed();
    }

    boolean hasLegacyStoragePermission() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            return true;
        }
        return checkSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE)
                == PackageManager.PERMISSION_GRANTED;
    }

    void requestLegacyStoragePermission() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            return;
        }
        runOnUiThread(() -> requestPermissions(
                new String[]{Manifest.permission.WRITE_EXTERNAL_STORAGE}, REQ_STORAGE_PERM));
    }

    /** 兼容 API 26-28：写公共目录后通知媒体库。 */
    static void scanFile(Context ctx, String path, String mime) {
        MediaScannerConnection.scanFile(ctx, new String[]{path}, new String[]{mime}, null);
    }

    // ---------- 生命周期 ----------

    @Override
    protected void onPause() {
        if (webView != null) {
            webView.onPause();
        }
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            webView.onResume();
        }
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.loadUrl("about:blank");
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
