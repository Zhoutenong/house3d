<#
.SYNOPSIS
    一键构建筑家3D 的 debug / release APK。

.DESCRIPTION
    1. 把 web\dist\* 同步到 android\app\src\main\assets\web\（先清空旧文件）
    2. 如缺少 android\keystore\house3d.jks 则用 keytool 生成（固定口令，演示用）
    3. 运行 gradlew assembleDebug assembleRelease
    4. 产物复制到 out\house3d-debug.apk / out\house3d-release.apk

.EXAMPLE
    pwsh -File tools\build_apk.ps1
    pwsh -File tools\build_apk.ps1 -SkipSync
#>
[CmdletBinding()]
param(
    [switch]$SkipSync,
    [string]$Task = 'assembleDebug assembleRelease'
)

$ErrorActionPreference = 'Stop'

$root      = Split-Path -Parent $PSScriptRoot          # ...\house3d
$androidDir = Join-Path $root 'android'
$distDir    = Join-Path $root 'web\dist'
$assetsDir  = Join-Path $androidDir 'app\src\main\assets\web'
$keystore   = Join-Path $androidDir 'keystore\house3d.jks'
$outDir     = Join-Path $root 'out'

# 与 android\gradle.properties 保持一致
$storePassword = 'house3d2026'
$keyAlias      = 'house3d'
$keyPassword   = 'house3d2026'

function Write-Step([string]$msg) {
    Write-Host ""
    Write-Host "==> $msg" -ForegroundColor Cyan
}

# ---------- 环境 ----------
Write-Step '检查环境'
if (-not $env:JAVA_HOME) {
    $jdk = 'C:\Program Files\Java\jdk-17'
    if (Test-Path $jdk) { $env:JAVA_HOME = $jdk }
}
if (-not $env:JAVA_HOME -or -not (Test-Path (Join-Path $env:JAVA_HOME 'bin\java.exe'))) {
    throw "JAVA_HOME 未设置或无效：$($env:JAVA_HOME)"
}
$sdk = $env:ANDROID_HOME
if (-not $sdk) { $sdk = $env:ANDROID_SDK_ROOT }
if (-not $sdk) { $sdk = 'D:\Android\SDK' }
if (-not (Test-Path (Join-Path $sdk 'platforms'))) {
    throw "Android SDK 未找到：$sdk（可设置 ANDROID_HOME）"
}
$env:ANDROID_HOME = $sdk
$env:ANDROID_SDK_ROOT = $sdk
Write-Host "JAVA_HOME    = $env:JAVA_HOME"
Write-Host "ANDROID_HOME = $sdk"

# local.properties（Gradle 读取 SDK 路径）
$localProps = Join-Path $androidDir 'local.properties'
$sdkProp = "sdk.dir=" + ($sdk -replace '\\', '/')
if (-not (Test-Path $localProps) -or ((Get-Content $localProps -Raw) -notmatch 'sdk\.dir=')) {
    Set-Content -Path $localProps -Value $sdkProp -Encoding ASCII
    Write-Host "已写入 $localProps"
}

# ---------- 同步 dist ----------
if (-not $SkipSync) {
    Write-Step '同步 web\dist -> android\app\src\main\assets\web'
    if (-not (Test-Path (Join-Path $distDir 'index.html'))) {
        throw "web\dist\index.html 不存在，请先生成 web 产物：$distDir"
    }
    if (Test-Path $assetsDir) {
        Remove-Item $assetsDir -Recurse -Force
    }
    New-Item -ItemType Directory -Force -Path $assetsDir | Out-Null
    Copy-Item -Path (Join-Path $distDir '*') -Destination $assetsDir -Recurse -Force
    $files = Get-ChildItem $assetsDir -Recurse -File
    Write-Host ("已同步 {0} 个文件" -f $files.Count)
    $files | ForEach-Object { Write-Host ("  " + $_.FullName.Substring($assetsDir.Length + 1)) }
} else {
    Write-Step '跳过 dist 同步（-SkipSync）'
}

# ---------- keystore ----------
Write-Step '检查 release keystore'
if (-not (Test-Path $keystore)) {
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $keystore) | Out-Null
    $keytool = Join-Path $env:JAVA_HOME 'bin\keytool.exe'
    & $keytool -genkeypair -v `
        -keystore $keystore `
        -storepass $storePassword `
        -keypass $keyPassword `
        -alias $keyAlias `
        -keyalg RSA -keysize 2048 -validity 10000 `
        -dname 'CN=House3D, OU=Demo, O=Thoughts, L=NA, ST=NA, C=CN'
    if ($LASTEXITCODE -ne 0) { throw "keytool 生成 keystore 失败（exit $LASTEXITCODE）" }
    Write-Host "已生成 $keystore"
} else {
    Write-Host "使用已有 $keystore"
}

# ---------- Gradle ----------
Write-Step "运行 gradlew $Task"
$gradlew = Join-Path $androidDir 'gradlew.bat'
$taskList = $Task.Split(' ', [System.StringSplitOptions]::RemoveEmptyEntries)
& $gradlew -p $androidDir --console=plain @taskList
if ($LASTEXITCODE -ne 0) { throw "Gradle 构建失败（exit $LASTEXITCODE）" }

# ---------- 复制产物 ----------
Write-Step '复制 APK 到 out'
New-Item -ItemType Directory -Force -Path $outDir | Out-Null
$pairs = @(
    @{ src = Join-Path $androidDir 'app\build\outputs\apk\debug\app-debug.apk';     dst = Join-Path $outDir 'house3d-debug.apk' },
    @{ src = Join-Path $androidDir 'app\build\outputs\apk\release\app-release.apk'; dst = Join-Path $outDir 'house3d-release.apk' }
)
foreach ($p in $pairs) {
    if (Test-Path $p.src) {
        Copy-Item $p.src $p.dst -Force
        $len = (Get-Item $p.dst).Length
        Write-Host ("{0}  ({1:N0} bytes)" -f $p.dst, $len)
    }
}

Write-Host ""
Write-Host "构建完成。" -ForegroundColor Green
