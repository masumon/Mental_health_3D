import { Paced, type Pace } from './pace';

/** Narration voices. The lesson player only knows this interface, so a new voice service is one new class. */
export interface SpeakOptions {
  text: string;
  audio: string | null;
  /** The speed the person chose, 1 as it is meant to be. Device voices are brought to the pace first. */
  rate: number;
  pace?: Pace;
  /** 1 is the voice as it is. Device voices use it to tell people in a story apart. */
  pitch: number;
  volume: number;
  onStart: () => void;
  onEnd: () => void;
  onError: () => void;
}

export interface VoiceProvider {
  readonly id: 'recorded' | 'android' | 'browser';
  canSpeak(o: Pick<SpeakOptions, 'audio'>): boolean;
  speak(o: SpeakOptions): void;
  stop(): void;
}

/** Plays a recorded and approved narration file when the lesson supplies one. */
class RecordedVoice implements VoiceProvider {
  readonly id = 'recorded';
  private el: HTMLAudioElement | null = null;
  canSpeak(o: Pick<SpeakOptions, 'audio'>) {
    return o.audio !== null;
  }
  speak(o: SpeakOptions) {
    this.stop();
    const el = new Audio(o.audio!);
    el.playbackRate = o.rate;
    el.volume = o.volume;
    el.onplaying = o.onStart;
    el.onended = o.onEnd;
    el.onerror = o.onError;
    this.el = el;
    el.play().catch(o.onError);
  }
  stop() {
    if (!this.el) return;
    this.el.onplaying = this.el.onended = this.el.onerror = null;
    this.el.pause();
    this.el = null;
  }
}

interface AndroidBridge {
  hasBengali(): boolean;
  speak(id: string, text: string, rate: number, volume: number, pitch: number): void;
  stop(): void;
}
declare global {
  interface Window {
    MindVoice?: AndroidBridge;
    __mindVoiceEvent?: (id: string, type: 'start' | 'done' | 'error') => void;
  }
}

/** Android's own text-to-speech through the APK shell, because WebView has no Web Speech API. */
/**
 * One count for every Android voice: a new one is made for each set of lines, and a late "done" from a line that was
 * stopped must never carry the same name as the line that follows it.
 */
let spoken = 0;
class AndroidVoice implements VoiceProvider {
  readonly id = 'android';
  canSpeak() {
    try {
      return window.MindVoice?.hasBengali() ?? false;
    } catch {
      return false;
    }
  }
  speak(o: SpeakOptions) {
    const id = `u${++spoken}`;
    window.__mindVoiceEvent = (from, type) => {
      if (from !== id) return;
      if (type === 'start') o.onStart();
      else if (type === 'done') o.onEnd();
      else o.onError();
    };
    window.MindVoice!.speak(id, o.text, o.rate, o.volume, o.pitch);
  }
  stop() {
    window.__mindVoiceEvent = undefined;
    window.MindVoice?.stop();
  }
}

class BrowserVoice implements VoiceProvider {
  readonly id = 'browser';
  private current: SpeechSynthesisUtterance | null = null;
  private voice(): SpeechSynthesisVoice | null {
    if (!('speechSynthesis' in window)) return null;
    const bn = speechSynthesis.getVoices().filter((v) => /^bn([-_]|$)/i.test(v.lang));
    return bn.find((v) => /bd/i.test(v.lang)) ?? bn[0] ?? null;
  }
  canSpeak() {
    return this.voice() !== null;
  }
  speak(o: SpeakOptions) {
    this.stop();
    const u = new SpeechSynthesisUtterance(o.text);
    const voice = this.voice()!;
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = o.rate;
    u.pitch = o.pitch;
    u.volume = o.volume;
    u.onstart = o.onStart;
    u.onend = o.onEnd;
    u.onerror = o.onError;
    this.current = u;
    speechSynthesis.speak(u);
  }
  stop() {
    if (!this.current) return;
    this.current.onstart = this.current.onend = this.current.onerror = null;
    this.current = null;
    speechSynthesis.cancel();
  }
}

export const createVoices = (): VoiceProvider[] => [new RecordedVoice(), new Paced(new AndroidVoice()), new Paced(new BrowserVoice())];

/** Browsers fill their voice list late; this fires when it changes. */
export function onVoicesChanged(fn: () => void): () => void {
  if (!('speechSynthesis' in window)) return () => {};
  speechSynthesis.addEventListener('voiceschanged', fn);
  return () => speechSynthesis.removeEventListener('voiceschanged', fn);
}
