package io.github.masumon.mentalhealth3d;

import android.graphics.Color;
import android.os.Build;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;

/** Lets the page colour the phone's own bars like the light it shows, and read how large the person likes their letters. */
final class Shell {
  private final MainActivity activity;
  private final View root;

  Shell(MainActivity activity, View root) {
    this.activity = activity;
    this.root = root;
  }

  /** "#rrggbb". Anything else is left alone. The page calls from another thread. */
  @JavascriptInterface
  public void bars(String colour) {
    if (colour == null || !colour.matches("#[0-9a-fA-F]{6}")) return;
    final int c = Color.parseColor(colour);
    activity.runOnUiThread(new Runnable() {
      @Override
      public void run() {
        activity.whenOpen(() -> paint(c));
      }
    });
  }

  /** The phone's own letter size. The page takes it once, as its first choice; after that its own setting decides. */
  @JavascriptInterface
  public float textScale() {
    return activity.getResources().getConfiguration().fontScale;
  }

  @SuppressWarnings("deprecation")
  private void paint(int c) {
    Window window = activity.getWindow();
    boolean light = Color.red(c) * 299 + Color.green(c) * 587 + Color.blue(c) * 114 > 128000;
    // Before Android 8 the signs on the lower bar are always white, so a light bar would hide them.
    boolean lower = !light || Build.VERSION.SDK_INT >= 26;
    // From Android 15 the bars are clear, and what is seen through them is this background.
    root.setBackgroundColor(c);
    window.setStatusBarColor(c);
    if (lower) window.setNavigationBarColor(c);
    int flags = root.getSystemUiVisibility() & ~(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | 0x10);
    // 0x10 is SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR, a name the local debug build does not know.
    if (light) flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | (Build.VERSION.SDK_INT >= 26 ? 0x10 : 0);
    root.setSystemUiVisibility(flags);
  }
}
