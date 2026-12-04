package com.thoughts.house3d;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;
import android.provider.MediaStore;
import android.util.Base64;
import android.util.Log;
import android.webkit.JavascriptInterface;

import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

/**
 * 注入到页面的桥对象，页面通过 window.AndroidHost 调用。
 * 注意：@JavascriptInterface 方法运行在 WebView 的 JavaBridge 线程（非主线程），
 * 涉及 UI 的操作一律 post 到主线程。
 */
public class AndroidHost {

    private static final String TAG = "House3D";
    private static final String DATA_URL_PREFIX = "data:image/png;base64,";

    private final MainActivity activity;

    AndroidHost(MainActivity activity) {
        this.activity = activity;
    }

    // ---------- saveImage ----------

    @JavascriptInterface
    public boolean saveImage(String dataUrl, String fileName) {
        try {
            if (dataUrl == null) {
                return false;
            }
            String base64 = dataUrl.startsWith(DATA_URL_PREFIX)
                    ? dataUrl.substring(DATA_URL_PREFIX.length())
                    : dataUrl.substring(dataUrl.indexOf(',') + 1);
            byte[] png = Base64.decode(base64, Base64.DEFAULT);
            String name = sanitize(fileName, "house3d.png", ".png");

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                ContentValues values = new ContentValues();
                values.put(MediaStore.Images.Media.DISPLAY_NAME, name);
                values.put(MediaStore.Images.Media.MIME_TYPE, "image/png");
                values.put(MediaStore.Images.Media.RELATIVE_PATH,
                        Environment.DIRECTORY_PICTURES + "/House3D");
                values.put(MediaStore.Images.Media.IS_PENDING, 1);
                ContentResolver cr = activity.getContentResolver();
                Uri uri = cr.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values);
                if (uri == null) {
                    return false;
                }
                try (OutputStream os = cr.openOutputStream(uri)) {
                    if (os == null) {
                        return false;
                    }
                    os.write(png);
                }
                ContentValues done = new ContentValues();
                done.put(MediaStore.Images.Media.IS_PENDING, 0);
                cr.update(uri, done, null, null);
                return true;
            }

            if (!activity.hasLegacyStoragePermission()) {
                activity.requestLegacyStoragePermission();
                return false;
            }
            File dir = new File(
                    Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_PICTURES),
                    "House3D");
            if (!dir.exists() && !dir.mkdirs()) {
                return false;
            }
            File out = new File(dir, name);
            try (FileOutputStream fos = new FileOutputStream(out)) {
                fos.write(png);
            }
            MainActivity.scanFile(activity, out.getAbsolutePath(), "image/png");
            return true;
        } catch (Throwable t) {
            Log.e(TAG, "saveImage failed", t);
            return false;
        }
    }

    // ---------- exportJson ----------

    @JavascriptInterface
    public boolean exportJson(String json, String fileName) {
        try {
            if (json == null) {
                return false;
            }
            byte[] bytes = json.getBytes(StandardCharsets.UTF_8);
            String name = sanitize(fileName, "house3d.json", ".json");

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                ContentValues values = new ContentValues();
                values.put(MediaStore.Downloads.DISPLAY_NAME, name);
                values.put(MediaStore.Downloads.MIME_TYPE, "application/json");
                values.put(MediaStore.Downloads.RELATIVE_PATH,
                        Environment.DIRECTORY_DOWNLOADS + "/House3D");
                values.put(MediaStore.Downloads.IS_PENDING, 1);
                ContentResolver cr = activity.getContentResolver();
                Uri uri = cr.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                if (uri == null) {
                    return false;
                }
                try (OutputStream os = cr.openOutputStream(uri)) {
                    if (os == null) {
                        return false;
                    }
                    os.write(bytes);
                }
                ContentValues done = new ContentValues();
                done.put(MediaStore.Downloads.IS_PENDING, 0);
                cr.update(uri, done, null, null);
                return true;
            }

            if (!activity.hasLegacyStoragePermission()) {
                activity.requestLegacyStoragePermission();
                return false;
            }
            File dir = new File(
                    Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS),
                    "House3D");
            if (!dir.exists() && !dir.mkdirs()) {
                return false;
            }
            File out = new File(dir, name);
            try (FileOutputStream fos = new FileOutputStream(out)) {
                fos.write(bytes);
            }
            MainActivity.scanFile(activity, out.getAbsolutePath(), "application/json");
            return true;
        } catch (Throwable t) {
            Log.e(TAG, "exportJson failed", t);
            return false;
        }
    }

    // ---------- importJson ----------

    @JavascriptInterface
    public boolean importJson() {
        try {
            if (!activity.canLaunchUi()) {
                return false;
            }
            activity.runOnUiThread(activity::startImportPicker);
            return true;
        } catch (Throwable t) {
            Log.e(TAG, "importJson failed", t);
            return false;
        }
    }

    // ---------- appendLog（页面日志落盘） ----------

    /**
     * 把页面日志追加到应用专属外部目录：
     * /sdcard/Android/data/com.thoughts.house3d/files/logs/house3d-YYYY-MM-DD.log
     * 无需存储权限；可用 "adb pull" 直接取出。text 为一批已格式化的行。
     */
    @JavascriptInterface
    public boolean appendLog(String text) {
        try {
            if (text == null || text.isEmpty()) {
                return false;
            }
            File dir = new File(activity.hostContext().getExternalFilesDir(null), "logs");
            if (!dir.exists() && !dir.mkdirs()) {
                return false;
            }
            // 只保留最近 7 个日志文件
            File[] files = dir.listFiles();
            if (files != null && files.length > 7) {
                long oldest = Long.MAX_VALUE;
                File oldestFile = null;
                for (File f : files) {
                    if (f.lastModified() < oldest) {
                        oldest = f.lastModified();
                        oldestFile = f;
                    }
                }
                if (oldestFile != null) {
                    oldestFile.delete();
                }
            }
            String day = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
            File out = new File(dir, "house3d-" + day + ".log");
            try (FileOutputStream fos = new FileOutputStream(out, true)) {
                fos.write(text.getBytes(StandardCharsets.UTF_8));
            }
            return true;
        } catch (Throwable t) {
            Log.e(TAG, "appendLog failed", t);
            return false;
        }
    }

    // ---------- haptic ----------

    @JavascriptInterface
    public void haptic(String kind) {
        try {
            Vibrator v;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                VibratorManager vm = activity.hostContext().getSystemService(VibratorManager.class);
                v = vm == null ? null : vm.getDefaultVibrator();
            } else {
                v = (Vibrator) activity.hostContext()
                        .getSystemService(Context.VIBRATOR_SERVICE);
            }
            if (v == null || !v.hasVibrator()) {
                return;
            }
            VibrationEffect effect;
            String k = kind == null ? "tap" : kind;
            switch (k) {
                case "select":
                    effect = VibrationEffect.createOneShot(8, VibrationEffect.DEFAULT_AMPLITUDE);
                    break;
                case "success":
                    effect = VibrationEffect.createWaveform(new long[]{0, 18, 60, 28}, -1);
                    break;
                case "error":
                    effect = VibrationEffect.createWaveform(new long[]{0, 40, 70, 40, 70, 60}, -1);
                    break;
                case "tap":
                default:
                    effect = VibrationEffect.createOneShot(14, VibrationEffect.DEFAULT_AMPLITUDE);
                    break;
            }
            v.vibrate(effect);
        } catch (Throwable t) {
            Log.w(TAG, "haptic failed", t);
        }
    }

    // ---------- getInfo ----------

    @JavascriptInterface
    public String getInfo() {
        JSONObject o = new JSONObject();
        try {
            o.put("version", versionName());
            o.put("sdkInt", Build.VERSION.SDK_INT);
            o.put("model", Build.MODEL);
        } catch (Throwable t) {
            Log.w(TAG, "getInfo failed", t);
        }
        return o.toString();
    }

    private String versionName() {
        try {
            return activity.getPackageManager()
                    .getPackageInfo(activity.getPackageName(), 0).versionName;
        } catch (Throwable t) {
            return "";
        }
    }

    // ---------- 工具 ----------

    /** 去掉路径分隔符等危险字符，并保证扩展名。 */
    private static String sanitize(String fileName, String fallback, String ext) {
        String name = fileName == null ? "" : fileName.trim();
        name = name.replace('\\', '_').replace('/', '_').replace(':', '_')
                .replace('*', '_').replace('?', '_').replace('"', '_')
                .replace('<', '_').replace('>', '_').replace('|', '_');
        if (name.isEmpty()) {
            name = fallback;
        }
        if (!name.toLowerCase().endsWith(ext)) {
            name = name + ext;
        }
        return name;
    }
}
