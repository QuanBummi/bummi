#!/usr/bin/env python3
"""Builds the standalone Android WebView APK for Quán Bummi (Lẩu • Mỳ Cay • Ăn Vặt).

Outputs:
  - public/VVAnVat.apk
  - public/download/VVAnVat.apk
  - android/build/VVAnVat.apk
"""

from __future__ import annotations

import os
import shutil
import subprocess
import sys
import zipfile
from pathlib import Path
from PIL import Image

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

PROJECT_ROOT = Path(__file__).resolve().parent.parent
ANDROID_DIR = PROJECT_ROOT / "android"
PUBLIC_DIR = PROJECT_ROOT / "public"
OUTPUT_DIR = PUBLIC_DIR / "download"
APK_OUTPUT = PUBLIC_DIR / "VVAnVat.apk"

SDK_ROOT = Path(r"C:\Users\Admin\AppData\Local\Android\Sdk")
BUILD_TOOLS = SDK_ROOT / "build-tools" / "35.0.1"
PLATFORM_JAR = SDK_ROOT / "platforms" / "android-35" / "android.jar"

AAPT2 = BUILD_TOOLS / "aapt2.exe"
D8 = BUILD_TOOLS / "d8.bat"
ZIPALIGN = BUILD_TOOLS / "zipalign.exe"
APKSIGNER = BUILD_TOOLS / "apksigner.bat"

KEYSTORE_PATH = ANDROID_DIR / "bummi-release.jks"
KEY_ALIAS = "bummi"
KEY_PASS = "bummi2026"


def setup_project_structure() -> None:
    print("[*] Setting up Android project structure for Quán Bummi...")
    res_dir = ANDROID_DIR / "src" / "main" / "res"
    values_dir = res_dir / "values"
    values_dir.mkdir(parents=True, exist_ok=True)

    manifest_path = ANDROID_DIR / "src" / "main" / "AndroidManifest.xml"
    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest_content = """<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.vv.bummi.app"
    android:versionCode="1"
    android:versionName="1.0.0">

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />
    <uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />

    <queries>
        <intent>
            <action android:name="android.intent.action.VIEW" />
            <data android:scheme="https" />
        </intent>
        <intent>
            <action android:name="android.intent.action.DIAL" />
            <data android:scheme="tel" />
        </intent>
        <intent>
            <action android:name="android.intent.action.VIEW" />
            <data android:scheme="zalo" />
        </intent>
    </queries>

    <application
        android:label="@string/app_name"
        android:icon="@mipmap/ic_launcher"
        android:roundIcon="@mipmap/ic_launcher"
        android:theme="@style/AppTheme"
        android:hardwareAccelerated="true"
        android:usesCleartextTraffic="true"
        android:largeHeap="true"
        android:allowBackup="true"
        android:supportsRtl="true">

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:screenOrientation="portrait"
            android:configChanges="orientation|screenSize|keyboardHidden|smallestScreenSize|screenLayout"
            android:windowSoftInputMode="adjustResize">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
"""
    manifest_path.write_text(manifest_content, encoding="utf-8")

    (values_dir / "strings.xml").write_text("""<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">Bummi</string>
</resources>
""", encoding="utf-8")

    (values_dir / "styles.xml").write_text("""<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="AppTheme" parent="@android:style/Theme.DeviceDefault.Light.NoActionBar">
        <item name="android:statusBarColor">#C2410C</item>
        <item name="android:windowBackground">#FFF7ED</item>
    </style>
</resources>
""", encoding="utf-8")

    (values_dir / "colors.xml").write_text("""<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="primary">#EA580C</color>
    <color name="primary_dark">#C2410C</color>
    <color name="accent">#F59E0B</color>
    <color name="bg_light">#FFF7ED</color>
</resources>
""", encoding="utf-8")

    # Generate mipmap icons from pre-rendered 512x512 Bummi PNG icon
    icon_src = ANDROID_DIR / "src" / "main" / "assets" / "bummi-icon.png"
    if not icon_src.is_file():
        raise FileNotFoundError(f"Missing rendered Bummi icon PNG: {icon_src}")

    img = Image.open(icon_src).convert("RGBA")
    icon_sizes = {
        "mipmap-mdpi": (48, 48),
        "mipmap-hdpi": (72, 72),
        "mipmap-xhdpi": (96, 96),
        "mipmap-xxhdpi": (144, 144),
        "mipmap-xxxhdpi": (192, 192),
    }
    for folder, size in icon_sizes.items():
        folder_path = res_dir / folder
        folder_path.mkdir(parents=True, exist_ok=True)
        resized = img.resize(size, Image.Resampling.LANCZOS)
        resized.save(folder_path / "ic_launcher.png", format="PNG")
    print("  -> Generated Bummi launcher icons in mipmap folders.")

    java_dir = ANDROID_DIR / "src" / "main" / "java" / "com" / "vv" / "bummi" / "app"
    java_dir.mkdir(parents=True, exist_ok=True)
    main_activity = """package com.vv.bummi.app;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.net.http.SslError;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.webkit.PermissionRequest;
import android.webkit.SslErrorHandler;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

public class MainActivity extends Activity {
    private WebView webView;
    private ValueCallback<Uri[]> filePathCallback;
    private static final int FILECHOOSER_RESULTCODE = 1001;
    private static final int CAMERA_PERMISSION_CODE = 1002;

    private static final String ONLINE_URL = "https://bummi.pages.dev";
    private static final String OFFLINE_URL = "file:///android_asset/offline.html";

    private long lastBackPressTime = 0;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        webView = new WebView(this);
        setContentView(webView);
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            if (checkSelfPermission(Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) {
                requestPermissions(new String[]{Manifest.permission.CAMERA}, CAMERA_PERMISSION_CODE);
            }
        }

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);

        String defaultUA = settings.getUserAgentString();
        settings.setUserAgentString(defaultUA + " BummiApp/1.0.0 AndroidWebView");

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            settings.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        }

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (request != null && request.getUrl() != null) {
                    return handleUri(request.getUrl());
                }
                return false;
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                if (url != null) {
                    return handleUri(Uri.parse(url));
                }
                return false;
            }

            private boolean handleUri(Uri uri) {
                String scheme = uri.getScheme();
                if ("tel".equalsIgnoreCase(scheme)) {
                    Intent intent = new Intent(Intent.ACTION_DIAL, uri);
                    startActivity(intent);
                    return true;
                } else if ("zalo".equalsIgnoreCase(scheme) || uri.toString().contains("zalo.me")) {
                    try {
                        Intent intent = new Intent(Intent.ACTION_VIEW, uri);
                        startActivity(intent);
                        return true;
                    } catch (Exception e) {
                        return false;
                    }
                } else if ("mailto".equalsIgnoreCase(scheme)) {
                    Intent intent = new Intent(Intent.ACTION_SENDTO, uri);
                    startActivity(intent);
                    return true;
                }
                return false;
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request != null && request.isForMainFrame()) {
                    view.loadUrl(OFFLINE_URL);
                }
            }

            @Override
            public void onReceivedError(WebView view, int errorCode, String description, String failingUrl) {
                if (failingUrl != null && failingUrl.startsWith("https://bummi")) {
                    view.loadUrl(OFFLINE_URL);
                }
            }

            @Override
            public void onReceivedSslError(WebView view, SslErrorHandler handler, SslError error) {
                handler.proceed();
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                            request.grant(request.getResources());
                        }
                    }
                });
            }

            @Override
            public boolean onShowFileChooser(WebView webView, ValueCallback<Uri[]> filePathCallback,
                                             FileChooserParams fileChooserParams) {
                if (MainActivity.this.filePathCallback != null) {
                    MainActivity.this.filePathCallback.onReceiveValue(null);
                }
                MainActivity.this.filePathCallback = filePathCallback;

                Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("image/*");
                startActivityForResult(Intent.createChooser(intent, "Chọn hình ảnh món ăn hoặc biên lai chuyển khoản"), FILECHOOSER_RESULTCODE);
                return true;
            }
        });

        webView.loadUrl(ONLINE_URL);
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == FILECHOOSER_RESULTCODE) {
            if (filePathCallback != null) {
                Uri[] results = null;
                if (resultCode == RESULT_OK && data != null) {
                    Uri dataUri = data.getData();
                    if (dataUri != null) {
                        results = new Uri[]{dataUri};
                    }
                }
                filePathCallback.onReceiveValue(results);
                filePathCallback = null;
            }
        } else {
            super.onActivityResult(requestCode, resultCode, data);
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            if (System.currentTimeMillis() - lastBackPressTime < 2000) {
                super.onBackPressed();
            } else {
                lastBackPressTime = System.currentTimeMillis();
                Toast.makeText(this, "Bấm lần nữa để thoát Bummi", Toast.LENGTH_SHORT).show();
            }
        }
    }
}
"""
    (java_dir / "MainActivity.java").write_text(main_activity, encoding="utf-8")
    print("  -> Created Bummi MainActivity.java.")


def setup_mobile_assets() -> None:
    print("[*] Preparing offline resilient HTML for Bummi...")
    assets_dir = ANDROID_DIR / "src" / "main" / "assets"
    assets_dir.mkdir(parents=True, exist_ok=True)

    offline_html = """<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>Bummi - Kết Nối Lại</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      width: 100vw; height: 100vh;
      background: radial-gradient(circle at 50% 20%, #fff7ed 0%, #ffedd5 65%, #fed7aa 100%);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #9a3412; text-align: center; padding: 24px;
    }
    .logo-box {
      width: 90px; height: 90px;
      border-radius: 24px;
      background: rgba(255, 255, 255, 0.96);
      box-shadow: 0 12px 30px rgba(234, 88, 12, 0.22);
      display: flex; align-items: center; justify-content: center;
      margin-bottom: 18px; padding: 8px;
    }
    .logo-box img { width: 100%; height: 100%; object-fit: contain; }
    h2 { font-size: 20px; font-weight: 800; color: #9a3412; margin-bottom: 8px; }
    p { font-size: 13.5px; color: #c2410c; max-width: 320px; line-height: 1.5; margin-bottom: 22px; }
    .status-badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: #ffffff; border: 1px solid #fed7aa;
      padding: 8px 16px; border-radius: 9999px; font-size: 12px; font-weight: 600; color: #ea580c;
      margin-bottom: 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.04);
    }
    .spinner {
      width: 14px; height: 14px; border: 2px solid #fed7aa;
      border-top-color: #ea580c; border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .btn-retry {
      background: linear-gradient(135deg, #f97316, #ea580c);
      color: #ffffff; border: none; padding: 12px 28px;
      font-size: 14px; font-weight: 700; border-radius: 9999px;
      cursor: pointer; box-shadow: 0 4px 14px rgba(234, 88, 12, 0.35);
    }
  </style>
</head>
<body>
  <div class="logo-box">
    <img src="bummi-icon.png" alt="Bummi">
  </div>
  <h2>Quán Bummi • Lẩu &amp; Mỳ Cay</h2>
  <p>Đang chờ kết nối Internet hoặc mạng chập chờn. Ứng dụng sẽ tự động kết nối lại ngay khi có Wi-Fi/4G nhé!</p>
  <div class="status-badge">
    <div class="spinner"></div>
    <span id="st">Đang kiểm tra kết nối...</span>
  </div>
  <div>
    <button class="btn-retry" onclick="reconnect()">Thử Kết Nối Lại</button>
  </div>
  <script>
    const TARGET = "https://bummi.pages.dev";
    function reconnect() {
      document.getElementById("st").innerText = "Đang thử tải lại...";
      window.location.href = TARGET;
    }
    setInterval(async () => {
      try {
        await fetch(TARGET, { mode: "no-cors", cache: "no-store" });
        window.location.href = TARGET;
      } catch (e) {}
    }, 4000);
  </script>
</body>
</html>
"""
    (assets_dir / "offline.html").write_text(offline_html, encoding="utf-8")


def compile_and_build_apk() -> None:
    build_dir = ANDROID_DIR / "build"
    build_dir.mkdir(parents=True, exist_ok=True)
    gen_dir = build_dir / "gen"
    gen_dir.mkdir(parents=True, exist_ok=True)
    bin_dir = build_dir / "bin"
    bin_dir.mkdir(parents=True, exist_ok=True)
    classes_dir = build_dir / "classes"
    classes_dir.mkdir(parents=True, exist_ok=True)
    dex_output = build_dir / "dex"
    dex_output.mkdir(parents=True, exist_ok=True)

    # Use relative paths inside cwd=ANDROID_DIR so Android C++ tools (aapt2/zipalign)
    # never stumble on accented directory names like "Quán Bummi".
    res_compiled_rel = "build/compiled_res.zip"
    unaligned_apk_rel = "build/bin/unaligned.apk"
    aligned_apk_rel = "build/bin/aligned.apk"
    signed_apk_rel = "build/bin/signed.apk"

    print("[Step 1] AAPT2 compile resources...")
    subprocess.check_call(
        [str(AAPT2), "compile", "--dir", "src/main/res", "-o", res_compiled_rel],
        cwd=ANDROID_DIR,
    )

    print("[Step 2] AAPT2 link...")
    subprocess.check_call(
        [
            str(AAPT2), "link", "-I", str(PLATFORM_JAR), "-A", "src/main/assets",
            "--manifest", "src/main/AndroidManifest.xml", "--java", "build/gen",
            "-o", unaligned_apk_rel, "--auto-add-overlay", res_compiled_rel,
        ],
        cwd=ANDROID_DIR,
    )

    print("[Step 3] Compiling Java classes with javac...")
    java_sources = [str(p.relative_to(ANDROID_DIR)) for p in (ANDROID_DIR / "src" / "main" / "java").rglob("*.java")] + [
        str(p.relative_to(ANDROID_DIR)) for p in gen_dir.rglob("*.java")
    ]
    subprocess.check_call(
        [
            "javac", "-encoding", "utf-8", "-source", "1.8", "-target", "1.8",
            "-cp", str(PLATFORM_JAR), "-d", "build/classes",
        ] + java_sources,
        cwd=ANDROID_DIR,
    )

    print("[Step 4] D8 dexing classes...")
    class_files = [str(p.relative_to(ANDROID_DIR)) for p in classes_dir.rglob("*.class")]
    classes_args = " ".join(f'"{c}"' for c in class_files)
    subprocess.check_call(f'"{D8}" --output "build/dex" --lib "{PLATFORM_JAR}" {classes_args}', shell=True, cwd=ANDROID_DIR)

    print("[Step 5] Adding classes.dex to APK...")
    with zipfile.ZipFile(bin_dir / "unaligned.apk", "a") as zf:
        zf.write(dex_output / "classes.dex", "classes.dex")

    print("[Step 6] Running zipalign...")
    aligned_apk = bin_dir / "aligned.apk"
    if aligned_apk.exists():
        aligned_apk.unlink()
    subprocess.check_call([str(ZIPALIGN), "-f", "4", unaligned_apk_rel, aligned_apk_rel], cwd=ANDROID_DIR)

    if not KEYSTORE_PATH.exists():
        print("[Step 7] Generating release keystore...")
        subprocess.check_call(
            [
                "keytool", "-genkeypair", "-v", "-keystore", "bummi-release.jks",
                "-alias", KEY_ALIAS, "-keyalg", "RSA", "-keysize", "2048",
                "-validity", "10000", "-storepass", KEY_PASS, "-keypass", KEY_PASS,
                "-dname", "CN=Bummi, OU=Kitchen, O=QuanBummi, L=Hanoi, ST=Hanoi, C=VN",
            ],
            cwd=ANDROID_DIR,
        )

    print("[Step 8] Signing APK with apksigner...")
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    signed_apk = bin_dir / "signed.apk"
    if signed_apk.exists():
        signed_apk.unlink()
    subprocess.check_call(
        f'"{APKSIGNER}" sign --ks "bummi-release.jks" --ks-key-alias {KEY_ALIAS} --ks-pass pass:{KEY_PASS} --key-pass pass:{KEY_PASS} --out "{signed_apk_rel}" "{aligned_apk_rel}"',
        shell=True,
        cwd=ANDROID_DIR,
    )

    shutil.copy2(signed_apk, APK_OUTPUT)
    shutil.copy2(signed_apk, OUTPUT_DIR / "VVAnVat.apk")
    shutil.copy2(signed_apk, build_dir / "VVAnVat.apk")

    dist_dir = PROJECT_ROOT / "dist"
    if dist_dir.exists():
        shutil.copy2(signed_apk, dist_dir / "VVAnVat.apk")
        (dist_dir / "download").mkdir(parents=True, exist_ok=True)
        shutil.copy2(signed_apk, dist_dir / "download" / "VVAnVat.apk")

    size_mb = APK_OUTPUT.stat().st_size / (1024 * 1024)
    print(f"\n[OK] Successfully built & signed Bummi APK: '{APK_OUTPUT.name}' ({size_mb:.2f} MB)")


if __name__ == "__main__":
    setup_project_structure()
    setup_mobile_assets()
    compile_and_build_apk()
