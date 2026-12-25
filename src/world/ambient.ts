import { SoundWorld, type Nature } from './sound';

/** One sound world for the whole app. It starts with the first touch, because browsers hold sound until then. */
export interface SoundWish {
  nature: Nature;
  music: boolean;
  natureLevel: number;
  musicLevel: number;
  heart: boolean;
}
/** A scene can bring the sound of its own place, such as a quiet night. Null gives it back to the settings. */
export function setPlaceSound(n: Nature | null) {
  placeSound = n;
  refreshSound();
}
let placeSound: Nature | null = null;

const TONE_MINUTES = 10;
let ctx: AudioContext | null = null;
let world: SoundWorld | null = null;
let get: () => SoundWish = () => ({ nature: 'off', music: false, natureLevel: 0, musicLevel: 0, heart: false });
let timer = 0;
let hidden = false;
let ducks = 0;
let toneTimer = 0;
let toneHeard: ((on: boolean) => void) | null = null;

function begin(): SoundWorld | null {
  if (hidden) return null;
  if (!world) {
    if (typeof AudioContext === 'undefined') return null;
    // Nothing here answers a touch within a few hundredths of a second, so the phone may gather more at a time and not stutter.
    ctx = new AudioContext({ latencyHint: 'playback' });
    const w = get();
    world = new SoundWorld(ctx, { nature: w.natureLevel, music: w.musicLevel, heart: w.heart ? 1 : 0, tone: 1 });
    if (ducks) world.duck(true);
    timer = window.setInterval(() => {
      if (ctx!.state === 'running') world!.schedule(ctx!.currentTime + 2.6);
    }, 900);
  }
  if (!document.hidden) void ctx!.resume();
  return world;
}

/** Brings the sound in line with the settings. */
export function refreshSound() {
  const own = get(),
    w = { ...own, nature: own.nature === 'off' ? ('off' as const) : (placeSound ?? own.nature) };
  if (!world && w.nature === 'off' && !w.music) return;
  if (!armed) return;
  const s = begin();
  if (!s) return;
  s.setMix({ nature: w.natureLevel, music: w.musicLevel, heart: w.heart ? 1 : 0 });
  s.setNature(w.nature);
  s.setMusic(w.music);
}
let armed = false;
export function armAmbient(read: () => SoundWish) {
  get = read;
  const go = () => {
    armed = true;
    refreshSound();
    removeEventListener('pointerdown', go);
    removeEventListener('keydown', go);
  };
  addEventListener('pointerdown', go);
  addEventListener('keydown', go);
  document.addEventListener('visibilitychange', () => {
    if (ctx && !hidden) void (document.hidden ? ctx.suspend() : ctx.resume());
  });
}
/** Softer while someone is speaking. Calls are paired, so a lesson and an answer can overlap. */
export function duckAmbient(on: boolean) {
  ducks = Math.max(0, ducks + (on ? 1 : -1));
  world?.duck(ducks > 0);
}

/** The drawn heart, heard only when the picture is inside the body. */
export function heartBeat(seconds: number, inside: number) {
  if (armed && inside > 0.3 && !document.hidden && get().heart) begin()?.beat(seconds, Math.min(1, inside));
}

/** Experimental layer for headphones. It starts only from its own button and stops by itself. */
export function setTone(beat: number | null) {
  clearTimeout(toneTimer);
  const s = beat === null ? world : begin();
  s?.setTone(beat);
  toneHeard?.(beat !== null);
  if (beat !== null) toneTimer = window.setTimeout(() => setTone(null), TONE_MINUTES * 60000);
}
export const onTone = (fn: ((on: boolean) => void) | null) => {
  toneHeard = fn;
};

/** The quick way out: everything is silent at once and stays silent until the person comes back. */
export function hideSound(on: boolean) {
  hidden = on;
  if (on) {
    setTone(null);
    world?.silence(0.02);
    clearInterval(timer);
    const c = ctx;
    ctx = null;
    world = null;
    setTimeout(() => void c?.close(), 120);
  } else refreshSound();
}
