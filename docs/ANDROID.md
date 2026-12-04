# 筑家3D · Android 外壳与构建流水线

Web 端产物（`web/dist`）→ 一条命令打出可安装 APK。本文档面向 Web 端开发者与后续维护者。

## 1. 一键构建

```powershell
pwsh -File E:\Code\myCode\thoughts\workspace\house3d\tools\build_apk.ps1
```

脚本做四件事（可重复执行）：

1. 清空 `android\app\src\main\assets\web\`，把 `web\dist\*` 同步进去（`web\dist\index.html` 不存在则报错退出）；
2. `android\keystore\house3d.jks` 不存在时用 `keytool` 生成（固定口令，见下）；
3. 运行 `gradlew assembleDebug assembleRelease`；
4. 复制产物到 `out\house3d-debug.apk`、`out\house3d-release.apk`。

可选参数：`-SkipSync`（跳过第 1 步，assets 已有内容时用）、`-Task '<gradle 任务>'`（默认 `assembleDebug assembleRelease`）。

签名口令（演示用，写在脚本与 `android\gradle.properties`，**不要用于正式发布**）：

| 项 | 值 |
| --- | --- |
| keystore | `android\keystore\house3d.jks` |
| storePassword / keyPassword | `house3d2026` |
| keyAlias | `house3d` |

release 任务执行前若 keystore 缺失，Gradle 会直接报错（`gradle.taskGraph.whenReady` 校验），**不会**退回 debug 签名。

### 环境要求（已在本机实测通过）

- JDK 17（`JAVA_HOME=C:\Program Files\Java\jdk-17`）
- Android SDK `D:\Android\SDK`（脚本读取 `ANDROID_HOME`/`ANDROID_SDK_ROOT`，否则默认该路径；`android\local.properties` 会自动写入）
- Gradle 由 wrapper 提供（8.13），无需本机安装

## 2. 版本矩阵（最终实际使用）

| 项 | 版本 |
| --- | --- |
| AGP | 8.13.2 |
| Gradle (wrapper) | 8.13 |
| JDK | 17.0.12 |
| compileSdk / targetSdk | 36 |
| minSdk | 26 |
| 语言 | Java 17（不引入 Kotlin，减少依赖） |
| 依赖 | `androidx.webkit:webkit:1.14.0`（仅 `WebViewAssetLoader`） |

## 3. 页面侧必须知道的事

### 3.1 入口与资源加载

- 页面从 `https://appassets.androidplatform.net/assets/web/index.html` 加载（`androidx.webkit` 的 `WebViewAssetLoader` + `AssetsPathHandler("/assets/")`）。
- 因此 `web/dist` 的每个文件对应 URL `https://appassets.androidplatform.net/assets/web/<相对路径>`。
  例：`web/dist/assets/foo.png` → `https://appassets.androidplatform.net/assets/web/assets/foo.png`。
- **必须使用相对路径**引用资源（`<script src="app.js">`、`<link href="style.css">`、`assets/xxx`），不要写绝对路径或 `file://`。
- 允许：经典 `<script src>`（IIFE 打包）、CSS、图片、字体、`localStorage`、`canvas.toDataURL()`。
- 不允许：ES module 动态 `import()`（未验证）、`fetch`/`XHR` 访问任何外部 URL、CDN、外链字体。
  应用**没有 INTERNET 权限**，`shouldOverrideUrlLoading` 也会拦截非 `appassets.androidplatform.net` 域的导航。
- `file://` 访问被关闭（`setAllowFileAccess(false)`），`content://` 同理。

### 3.2 桥对象名是 `AndroidHost`

页面通过 **`window.AndroidHost`** 调用外壳，**不是** `window.Android`。
注入时机在 `loadUrl` 之前，页面脚本执行时已可用。

| 方法（实际签名） | 返回 | 说明 |
| --- | --- | --- |
| `boolean saveImage(String dataUrl, String fileName)` | 成功 `true` | `data:image/png;base64,...` 写入系统相册 `Pictures/House3D`（MediaStore Images）。文件名会被清洗（去路径分隔符等）并强制补 `.png` 扩展名 |
| `boolean exportJson(String json, String fileName)` | 成功 `true` | 写入 `Download/House3D`（MediaStore Downloads），UTF-8，强制补 `.json` |
| `boolean importJson()` | 成功拉起 `true` | 拉起 SAF（`ACTION_OPEN_DOCUMENT`，`application/json` + `text/plain`）。**只表示拉起成功**；内容到达后由外壳回调页面 |
| `boolean appendLog(String text)` | 成功 `true` | 页面运行日志落盘：追加写入 `/sdcard/Android/data/com.thoughts.house3d/files/logs/house3d-YYYY-MM-DD.log`（应用专属外部目录，无需权限），自动保留最近 7 个文件。用 `adb pull` 取出 |
| `void haptic(String kind)` | — | `tap`（14ms）/ `select`（8ms）/ `success`（双脉冲）/ `error`（三段）；未识别值按 `tap`；设备无马达则静默 |
| `String getInfo()` | JSON 字符串 | `{"version":"1.0.0","sdkInt":36,"model":"…"}` |

外壳回调页面（页面需自行定义这两个函数，缺失时安全降级）：

| 回调 | 调用时机 |
| --- | --- |
| `window.House3D.onImportJson(text)` | SAF 选完文件并读到内容后，主线程 `evaluateJavascript` 调用；`text` 为 UTF-8 字符串（已 JSON 转义），上限 32MB |
| `window.House3D.onBackPressed()` | 按返回键时调用；返回 `true` 则外壳不退出，其它值（`false`/`undefined`/`null`）则 `finish()` |

桥方法运行在 WebView 的 JavaBridge 线程（非主线程），**不要在页面里假设它们在主线程**；外壳内部已把 UI 操作 post 回主线程。

### 3.3 页面侧注意

- 检测外壳：`typeof window.AndroidHost !== 'undefined'`（浏览器调试时为 `undefined`，需做降级）。
- 截图链路：`canvas.toDataURL()` 不会被污染（资源同源于 `appassets.androidplatform.net`）。
  若用 WebGL 画布，注意 `preserveDrawingBuffer: true` 或在渲染后同一帧内取 `toDataURL`。
- `localStorage` 跨重启持久化（`setDomStorageEnabled(true)`，origin 为上述 https 域）。
- 屏幕方向：`screenOrientation="unspecified"`，横竖屏都支持；Activity 声明了
  `configChanges="orientation|screenSize|screenLayout|smallestScreenSize|keyboardHidden|density|uiMode"`，
  旋转不会重建 Activity（WebView 状态保留），但页面仍应监听 `resize`/`orientationchange` 自适应布局。
- 窗口为全屏沉浸（状态栏/导航栏隐藏，异形屏 `SHORT_EDGES`）；`windowSoftInputMode="adjustResize"`。
- 缩放被禁用（`setSupportZoom(false)`、`setTextZoom(100)`），页面需自行处理视口与 DPR。
- 控制台日志会转发到 logcat（tag `House3D`），调试时用
  `adb logcat -s House3D`。

## 4. 权限

| 权限 | 用途 |
| --- | --- |
| `android.permission.VIBRATE` | `haptic()` |
| `android.permission.WRITE_EXTERNAL_STORAGE`（`maxSdkVersion=28`） | 仅 Android 8.x/9 写相册/下载目录；API 29+ 走 MediaStore 分区存储，无需权限 |

**没有 `INTERNET` 权限**（已用 `aapt2 dump badging` 验证）。`aapt2` 会额外报告
`uses-implied-permission: READ_EXTERNAL_STORAGE maxSdkVersion=28`——这是 WRITE_EXTERNAL_STORAGE 的隐含权限，非联网权限。

## 5. 工程结构

```
house3d/
├─ web/dist/                     # Web 产物（占位页面，正式页面会整体覆盖）
│   ├─ index.html  app.js  style.css
├─ android/
│   ├─ build.gradle  settings.gradle  gradle.properties  local.properties
│   ├─ gradlew(.bat)  gradle/wrapper/
│   ├─ keystore/house3d.jks      # 脚本自动生成
│   └─ app/
│       ├─ build.gradle
│       └─ src/main/
│           ├─ AndroidManifest.xml
│           ├─ assets/web/       # 由脚本从 web/dist 同步（勿手改）
│           ├─ java/com/thoughts/house3d/
│           │   ├─ MainActivity.java   # WebView / 沉浸 / 返回键 / SAF
│           │   └─ AndroidHost.java    # @JavascriptInterface 桥
│           └─ res/values/{strings,colors,themes}.xml, res/drawable/ic_launcher.xml
├─ tools/build_apk.ps1           # 一键构建
├─ out/                          # house3d-debug.apk / house3d-release.apk
└─ docs/ANDROID.md               # 本文档
```

## 6. 验证记录（2026-12-04）

### 6.1 已完成

- `assembleDebug` + `assembleRelease` 均 BUILD SUCCESSFUL。
- `aapt2 dump badging`（两个 APK 一致）：
  - `package: name='com.thoughts.house3d' versionCode='1' versionName='1.0.0' compileSdkVersion='36'`
  - `minSdkVersion:'26'`、`targetSdkVersion:'36'`
  - `application-label:'筑家3D'`、`launchable-activity: com.thoughts.house3d.MainActivity`
  - 权限仅 `VIBRATE` + `WRITE_EXTERNAL_STORAGE(maxSdkVersion=28)`（及其隐含 `READ_EXTERNAL_STORAGE`），**无 INTERNET**
- `apksigner verify --print-certs`：
  - release：`CN=House3D, OU=Demo, O=Thoughts, L=NA, ST=NA, C=CN`（SHA-256 `20c3a97e…9b9a0c`）
  - debug：`C=US, O=Android, CN=Android Debug`
- APK 内资源：`assets/web/{index.html,app.js,style.css}` 均已打包。
- dex 静态核对：`com.thoughts.house3d.AndroidHost` 的 5 个公开方法签名与需求一致
  （`saveImage(String,String)Z`、`exportJson(String,String)Z`、`importJson()Z`、`haptic(String)V`、`getInfo()String`），
  `MainActivity` 含 `handleBack`/`onBackPressed`/`startImportPicker`/`dispatchImportJson`。
- `node --check web/dist/app.js` 语法通过。

### 6.2 模拟器验证：已完成（Android 36 / `sdk_gphone64_x86_64`）

截图：`out\emulator_check.png`（1080×2340）。页面渲染出全部 5 行自检结果：

| 检查项 | 截图实际显示 |
| --- | --- |
| WebGL2 | `WebGL2: OK` |
| 桥注入 | `AndroidHost.getInfo(): {"version":"1.0.0","sdkInt":36,"model":"sdk_gphone64_x86_64"}` |
| 震动 | `AndroidHost.haptic('tap'): 已调用` |
| 截图链路 | `canvas.toDataURL(): data:image/png;base64,iVBORw0K`（未被污染，WebGL 画布直出） |
| 存储 | `localStorage: OK` |

补充验证：

- **返回键**：`KEYCODE_BACK` 后 Activity 结束、焦点回到 Launcher（页面 `onBackPressed()` 返回 `false` → `finish()`），
  logcat 可见 `CoreBackPreview: Setting back callback OnBackInvokedCallbackInfo`（API 33+ 预测式返回已注册）。
- **localStorage 持久化**：force-stop 后用 debug 包 `run-as` 检查
  `app_webview/Default/Local Storage/leveldb/`，`000005.ldb` / `000006.log` 中
  `grep -a` 命中 `house3d.shell.check`，确认已落盘（origin 为 `appassets.androidplatform.net`）。

### 6.3 模拟器环境踩坑记录（重要）

本机 AVD `QuickJS_Test` 的系统镜像**已损坏**：

```
D:\Android\SDK\system-images\android-36\google_apis_playstore\x86_64\image.zip
```

只有 1449 字节，内容是 Google 的 404 页面（`<title>Error 404 (Not Found)!!1</title>`），
缺 `kernel-ranchu`，导致 `emulator -avd QuickJS_Test` 直接报
`This AVD's configuration is missing a kernel file!`。
`emulator-check accel` 显示 `WHPX(10.0.19044) is installed and usable`——**虚拟化本身没问题**。

本次验证采用的绕行方式（不改共享 SDK）：

1. 下载 `x86_64-36_r07.zip`（1.92GB，SHA1 `16fa3c44…d68b4`）解压到 `out\.emu\sysdir\x86_64`；
2. 复制 AVD 到 `out\.emu\avdhome\`，把 `disk.dataPartition.size` 改为 `4G`（C 盘空间不足，原 6G 需 7.4GB）；
3. 用环境变量重定向后启动：

```powershell
$env:ANDROID_SDK_ROOT='D:\Android\SDK'
$env:ANDROID_AVD_HOME='<house3d>\out\.emu\avdhome'
D:\Android\SDK\emulator\emulator.exe -avd QuickJS_Test `
  -sysdir '<house3d>\out\.emu\sysdir\x86_64' `
  -no-window -gpu swiftshader_indirect -no-audio -no-boot-anim -no-snapshot-save -no-metrics
```

（`-datadir` 无效，必须用 `ANDROID_AVD_HOME`；`out\.emu` 验证完已删除。）

**彻底修复**请用 SDK Manager 重装镜像（需要 SDK 写权限）：

```powershell
sdkmanager "system-images;android-36;google_apis_playstore;x86_64"
```

### 6.4 复现验证的命令

```powershell
$adb='D:\Android\SDK\platform-tools\adb.exe'
& $adb -s emulator-5554 install -r E:\Code\myCode\thoughts\workspace\house3d\out\house3d-release.apk
& $adb -s emulator-5554 shell am start -n com.thoughts.house3d/.MainActivity
# 首次进入会弹系统 "Viewing full screen" 提示，点 "Got it"（或
# adb shell settings put secure immersive_mode_confirmations confirmed）
& $adb -s emulator-5554 exec-out screencap -p > E:\Code\myCode\thoughts\workspace\house3d\out\emulator_check.png
& $adb -s emulator-5554 logcat -d -s House3D     # 页面 console.log 转发
```

无头模拟器上 SystemUI 偶发 ANR 弹窗遮挡截图，属环境资源问题，与 App 无关。


## 7. 已知问题 / 遗留风险

1. **SDK 镜像损坏未修复**（见 6.3）：`D:\Android\SDK` 下的 android-36 系统镜像仍是坏的，
   下次在模拟器上验证需重复 6.3 的绕行步骤，或用 `sdkmanager` 重装（需 SDK 写权限，本次未做）。
2. `importJson()` / `saveImage()` / `exportJson()` 在 Android 8.x/9（API 26-28）上首次调用会返回 `false`
   并申请存储权限，授权后再次调用即可。API 29+ 无此问题。**本次只在 API 36 上验证，未覆盖 26-28。**
3. `saveImage`/`exportJson` 文件名会被清洗并强制补扩展名，页面传入的原始名可能与最终文件名不同。
4. **`saveImage`/`exportJson`/`importJson` 三个桥方法未做运行时调用验证**——占位页面只调用了 `getInfo()` 和 `haptic()`。
   MediaStore 写入与 SAF 选择器的实际行为待真实页面接入后验证。
5. `onBackPressed()` 返回 `true`（拦截返回键）的分支未验证，占位页面只返回 `false`。
6. release 未开启 R8（`minifyEnabled false`）——演示 App 保持简单；正式发布建议开启并补 keep 规则。
7. `usesCleartextTraffic="false"`：页面若尝试 `http://` 资源会被系统拒绝（本来也无联网权限）。
8. Gradle wrapper 首次运行需联网下载 8.13 发行版；本机已缓存到
   `C:\Users\Administrator\.gradle\wrapper\dists\gradle-8.13-bin\`。
9. 页面若使用 ES module（`type="module"`），`WebViewAssetLoader` 理论上支持，但**未验证**；建议保持 IIFE 打包。
10. 首次进入应用系统会弹 "Viewing full screen" 沉浸确认（Android 系统行为），用户点 "Got it" 后消失；
    自动化测试可用 `adb shell settings put secure immersive_mode_confirmations confirmed` 预先关闭。

