package io.github.masumon.mentalhealth3d;

import android.content.Context;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import java.util.Locale;

/** The phone's own Bengali voice, offered to the page as window.MindVoice. */
final class Voice extends UtteranceProgressListener implements TextToSpeech.OnInitListener {
  private static final Locale[] BENGALI = {new Locale("bn", "BD"), new Locale("bn", "IN")};

  private final Handler main = new Handler(Looper.getMainLooper());
  private final TextToSpeech tts;
  private WebView web;
  private volatile boolean bengali;
  private volatile boolean ready;

  Voice(Context context) {
    tts = new TextToSpeech(context.getApplicationContext(), this);
  }

  void attach(WebView view) {
    web = view;
  }

  @Override
  public void onInit(int status) {
    if (status != TextToSpeech.SUCCESS) return;
    tts.setOnUtteranceProgressListener(this);
    ready = true;
    choose();
  }

  private void choose() {
    for (Locale l : BENGALI) {
      if (tts.isLanguageAvailable(l) >= TextToSpeech.LANG_AVAILABLE && tts.setLanguage(l) >= TextToSpeech.LANG_AVAILABLE) {
        bengali = true;
        return;
      }
    }
    bengali = false;
  }

  @JavascriptInterface
  public boolean hasBengali() {
    // Asked again each time, so a voice installed while the app is open is found.
    if (ready && !bengali) choose();
    return bengali;
  }

  @JavascriptInterface
  public void speak(String id, String text, float rate, float volume, float pitch) {
    if (!bengali || text == null || text.length() > TextToSpeech.getMaxSpeechInputLength()) {
      tell(id, "error");
      return;
    }
    tts.setSpeechRate(Math.max(0.5f, Math.min(2f, rate)));
    tts.setPitch(Math.max(0.7f, Math.min(1.3f, pitch)));
    Bundle params = new Bundle();
    params.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, Math.max(0f, Math.min(1f, volume)));
    if (tts.speak(text, TextToSpeech.QUEUE_FLUSH, params, id) != TextToSpeech.SUCCESS) tell(id, "error");
  }

  @JavascriptInterface
  public void stop() {
    if (ready) tts.stop();
  }

  void close() {
    main.removeCallbacksAndMessages(null);
    web = null;
    tts.shutdown();
  }

  @Override
  public void onStart(String id) {
    tell(id, "start");
  }

  @Override
  public void onDone(String id) {
    tell(id, "done");
  }

  @Override
  @SuppressWarnings("deprecation")
  public void onError(String id) {
    tell(id, "error");
  }

  private void tell(String id, final String type) {
    // The page makes ids like u12. Anything else is not put into a script.
    if (id == null || !id.matches("[a-z0-9]{1,16}")) return;
    final String script = "window.__mindVoiceEvent&&window.__mindVoiceEvent('" + id + "','" + type + "')";
    main.post(new Runnable() {
      @Override
      public void run() {
        if (web != null) web.evaluateJavascript(script, null);
      }
    });
  }
}
