# The page calls these by name (Shell, Voice).
-keepclassmembers class io.github.masumon.mentalhealth3d.** {
    @android.webkit.JavascriptInterface <methods>;
}
# Android calls it; it has no @Override because it is newer than minSdk.
-keepclassmembers class * extends android.webkit.WebViewClient {
    public boolean onRenderProcessGone(android.webkit.WebView, android.webkit.RenderProcessGoneDetail);
}
