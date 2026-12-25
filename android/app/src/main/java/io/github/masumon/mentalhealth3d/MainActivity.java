package io.github.masumon.mentalhealth3d;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.Collections;
import java.util.Locale;

/**
 * Shows the same web build that the website uses, from files inside the APK.
 * Nothing is loaded from the network: every request that is not one of those files is refused.
 */
public final class MainActivity extends Activity {
  private static final String HOST = "appassets.androidplatform.net";
  private static final String BASE = "https://" + HOST + "/";
  private static final int INK = Color.rgb(20, 35, 43);

  private FrameLayout root;
  private WebView web;
  private View cover;
  private Runnable bars;
  private Voice voice;

  @Override
  protected void onCreate(Bundle saved) {
    super.onCreate(saved);
    root = new FrameLayout(this);
    // Android 15 and later draw behind the system bars, so the content is moved in from them here.
    root.setFitsSystemWindows(true);
    root.setBackgroundColor(INK);
    setContentView(root);
    // The list of recent apps shows no picture of what was open, for people who share a phone.
    // Called by name, because the local debug build compiles against an older Android.
    if (Build.VERSION.SDK_INT >= 33) {
      try {
        android.app.Activity.class.getMethod("setRecentsScreenshotEnabled", boolean.class).invoke(this, false);
      } catch (ReflectiveOperationException e) {
        android.util.Log.w("mind3d", "Recents screenshot setting is missing", e);
      }
    }
    voice = new Voice(this);
    // Android 16 no longer calls onBackPressed for an app that targets it; without this the back button left the app from any page.
    if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
    open(saved);
  }

  private void open(Bundle saved) {
    try {
      web = new WebView(this);
    } catch (RuntimeException e) {
      // Android System WebView is missing, disabled or being updated.
      Toast.makeText(this, R.string.no_webview, Toast.LENGTH_LONG).show();
      finish();
      return;
    }
    web.setBackgroundColor(INK);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    s.setGeolocationEnabled(false);
    s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
    s.setMediaPlaybackRequiresUserGesture(false);
    // The app has its own text size setting, and text zoom would break the layout around the model.
    s.setTextZoom(100);
    WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0);
    web.setWebViewClient(new Client());
    web.addJavascriptInterface(voice, "MindVoice");
    voice.attach(web);
    web.addJavascriptInterface(new Shell(this, root), "MindShell");
    root.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    cover();
    if (saved == null || web.restoreState(saved) == null) web.loadUrl(BASE + "index.html");
  }

  @Override
  protected void onSaveInstanceState(Bundle out) {
    super.onSaveInstanceState(out);
    if (web != null) web.saveState(out);
  }

  @Override
  protected void onPause() {
    super.onPause();
    // Before Android 13 only a window marked secure leaves no picture in the list of recent apps.
    // It is marked just while the app is left, so that a screenshot of a page someone wants to show still works.
    if (Build.VERSION.SDK_INT < 33) getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
    voice.stop();
    if (web != null) web.onPause();
  }

  @Override
  protected void onResume() {
    super.onResume();
    if (Build.VERSION.SDK_INT < 33) getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SECURE);
    if (web != null) web.onResume();
  }

  @Override
  @SuppressWarnings("deprecation")
  public void onBackPressed() {
    back();
  }

  /** One page back inside the app; from the first page, out of it. */
  private void back() {
    if (web != null && web.canGoBack()) web.goBack();
    else finish();
  }

  @Override
  protected void onDestroy() {
    voice.close();
    close();
    super.onDestroy();
  }

  /** The opening picture stays over the page until the page is drawn, then fades, so that the night colour never jumps to the morning's. */
  private void cover() {
    if (cover != null) root.removeView(cover);
    cover = new View(this);
    cover.setBackgroundResource(R.drawable.opening);
    root.addView(cover, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    // A page that never says it is drawn is shown all the same.
    root.postDelayed(this::uncover, 6000);
  }

  /** The page has chosen its light. Once that is drawn, the opening picture goes, and only then do the phone's bars take the colour. */
  void whenOpen(Runnable paint) {
    if (cover == null || web == null) {
      paint.run();
      return;
    }
    bars = paint;
    final WebView now = web;
    now.postDelayed(() -> {
      if (now != web) return;
      now.postVisualStateCallback(1, new WebView.VisualStateCallback() {
        @Override
        public void onComplete(long id) {
          uncover();
        }
      });
    }, 300);
  }

  private void uncover() {
    final View old = cover;
    if (old == null) return;
    cover = null;
    if (bars != null) bars.run();
    bars = null;
    old.animate().alpha(0).setDuration(600).withEndAction(() -> root.removeView(old));
  }

  private void close() {
    if (web == null) return;
    root.removeView(web);
    web.destroy();
    web = null;
  }

  private final class Client extends WebViewClient {
    @Override
    public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
      Uri uri = request.getUrl();
      String path = uri.getPath();
      if (!HOST.equals(uri.getHost()) || !"https".equals(uri.getScheme()) || path == null || path.contains("..")) return refuse(403, "Forbidden");
      try {
        WebResourceResponse r = new WebResourceResponse(type(path), null, getAssets().open("www" + path));
        r.setResponseHeaders(Collections.singletonMap("Cache-Control", "no-cache"));
        return r;
      } catch (IOException e) {
        return refuse(404, "Not Found");
      }
    }

    private WebResourceResponse refuse(int code, String why) {
      return new WebResourceResponse("text/plain", "utf-8", code, why, Collections.<String, String>emptyMap(), new ByteArrayInputStream(new byte[0]));
    }

    // Phone numbers and source links open in the phone's own apps, never inside this one.
    @Override
    @SuppressWarnings("deprecation")
    public boolean shouldOverrideUrlLoading(WebView view, String url) {
      Uri uri = Uri.parse(url);
      if (HOST.equals(uri.getHost())) return false;
      String scheme = String.valueOf(uri.getScheme()).toLowerCase(Locale.ROOT);
      Intent intent = null;
      // ACTION_DIAL only fills in the number. The person presses call.
      if (scheme.equals("tel")) intent = new Intent(Intent.ACTION_DIAL, uri);
      else if (scheme.equals("https")) intent = new Intent(Intent.ACTION_VIEW, uri).addCategory(Intent.CATEGORY_BROWSABLE);
      if (intent != null) {
        try {
          startActivity(intent);
        } catch (ActivityNotFoundException e) {
          String text = scheme.equals("tel") ? getString(R.string.no_dialer, uri.getSchemeSpecificPart()) : getString(R.string.no_browser);
          Toast.makeText(MainActivity.this, text, Toast.LENGTH_LONG).show();
        }
      }
      return true;
    }

    // No @Override, because this method came with Android 8. If the page's process runs out of memory, start it again.
    @SuppressWarnings("unused")
    public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
      if (view != web) return true;
      voice.stop();
      close();
      open(null);
      return true;
    }
  }

  static String type(String path) {
    switch (path.substring(path.lastIndexOf('.') + 1)) {
      case "html": return "text/html";
      case "js": return "text/javascript";
      case "css": return "text/css";
      case "json": return "application/json";
      case "webmanifest": return "application/manifest+json";
      case "glb": return "model/gltf-binary";
      case "webp": return "image/webp";
      case "png": return "image/png";
      case "svg": return "image/svg+xml";
      case "woff2": return "font/woff2";
      case "woff": return "font/woff";
      case "mp3": return "audio/mpeg";
      case "m4a": return "audio/mp4";
      case "ogg":
      case "opus": return "audio/ogg";
      case "wasm": return "application/wasm";
      default: return "application/octet-stream";
    }
  }
}
