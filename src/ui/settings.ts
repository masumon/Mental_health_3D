import { useSyncExternalStore } from 'react';
import type { SoundWish } from '../world/ambient';
import type { WorldName } from '../world/palettes';
import type { Nature } from '../world/sound';
import { STEPS } from '../engine/governor';
import { isTouch, savedSpeed } from '../engine/speed';

export interface Settings {
  world: 'auto' | WorldName;
  light: 1 | 0.85 | 0.7 | 0.55;
  /** Sound of the place. Auto follows the light of the scene. */
  sound: boolean;
  nature: 'auto' | Exclude<Nature, 'off'> | 'off';
  natureLevel: number;
  music: boolean;
  musicLevel: number;
  heart: boolean;
  pace: 4 | 5 | 0;
  quality: 'auto' | 'high' | 'lite' | 'off';
  motion: 'auto' | 'full' | 'reduced';
  textScale: 1 | 1.15 | 1.3 | 1.5;
  /** The words of a story: always, unless the person wants less. Auto shows them only while no voice can be heard. */
  captions: 'auto' | 'on' | 'off';
  speed: number;
  /** A story waits at the end of every step until it is told to go on. */
  stops: boolean;
  volume: number;
  muted: boolean;
  /** Large and simple: bigger words and buttons, no second lines, and pages that read themselves. */
  easy: boolean;
  /** The breathing rhythm can also be felt, for those who cannot hear or see it. */
  buzz: boolean;
  /** Whether the last scene is remembered. Off for a phone that others also open. */
  keep: boolean;
}
const KEY = 'mind3d.settings.v2';
/** The phone's letter size as the nearest of the app's own steps. */
export const scaleFrom = (phone = 1): Settings['textScale'] => (phone >= 1.4 ? 1.5 : phone >= 1.23 ? 1.3 : phone >= 1.08 ? 1.15 : 1);
const defaults: Settings = {
  world: 'auto',
  light: 1,
  sound: false,
  nature: 'auto',
  natureLevel: 0.5,
  music: true,
  musicLevel: 0.4,
  heart: true,
  pace: 4,
  quality: 'auto',
  motion: 'auto',
  // Only the Android app can ask the phone. A browser applies the phone's size to the page by itself.
  textScale: scaleFrom(typeof window === 'undefined' ? 1 : window.MindShell?.textScale?.()),
  captions: 'on',
  speed: 1,
  stops: false,
  volume: 1,
  muted: false,
  easy: false,
  buzz: false,
  keep: true,
};

const read = (): Settings => {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return defaults;
  }
};
let current = read();
const listeners = new Set<() => void>();

/** Preferences stay on this device. Nothing about the learner is stored or sent anywhere. */
export function updateSettings(patch: Partial<Settings>) {
  current = { ...current, ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    /* private mode: settings last for this visit */
  }
  applyToDocument();
  for (const fn of listeners) fn();
}
export const getSettings = () => current;
/** Back to how the app came. Nothing is written, so a cleared phone stays clear. */
export function forgetSettings() {
  current = defaults;
  applyToDocument();
  for (const fn of listeners) fn();
}
/** Left alone, the place follows the clock, and a phone set to dark gets the night. */
export function pickWorld(s: Settings, hour = new Date().getHours()): WorldName {
  if (s.world !== 'auto') return s.world;
  if (window.matchMedia('(prefers-color-scheme: dark)').matches || hour >= 19 || hour < 5) return 'night';
  return hour >= 17 ? 'dusk' : 'dawn';
}
/** What should be heard behind the voice, from the choices and the light of the scene. */
export function soundWish(s = current): SoundWish {
  const world = pickWorld(s);
  const own: Nature = s.nature !== 'auto' ? s.nature : world === 'night' ? 'night' : world === 'dusk' ? 'river' : 'morning';
  return {
    nature: s.sound ? own : 'off',
    music: s.sound && s.music,
    natureLevel: s.natureLevel,
    musicLevel: s.musicLevel,
    heart: s.sound && s.heart,
  };
}
declare global {
  interface Window {
    /** The Android shell. Only looks go through it: the bars' colour, and the phone's letter size. */
    MindShell?: { bars(colour: string): void; textScale?(): number };
  }
}
const BAR: Record<WorldName, string> = { dawn: '#eef2eb', dusk: '#2b2839', night: '#14232b' };

export function applyToDocument() {
  const world = pickWorld(current);
  document.documentElement.dataset.world = world;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', BAR[world]);
  // In the app the phone's own bars take the same colour. An older shell has no such door, and its bars stay dark.
  window.MindShell?.bars(BAR[world]);
  document.documentElement.style.setProperty('--scale', String(current.easy ? Math.max(1.3, current.textScale) : current.textScale));
  document.documentElement.toggleAttribute('data-easy', current.easy);
  document.documentElement.dataset.motion = isReduced(current) ? 'reduced' : 'full';
}
const query = () => window.matchMedia('(prefers-reduced-motion: reduce)');
export const isReduced = (s: Settings) => s.motion === 'reduced' || (s.motion === 'auto' && query().matches);
query().addEventListener('change', () => {
  applyToDocument();
  for (const fn of listeners) fn();
});

export const onSettings = (fn: () => void) => {
  listeners.add(fn);
};
export const useSettings = () =>
  useSyncExternalStore((fn) => {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }, getSettings);

export function pickTier(s: Settings): 'high' | 'lite' {
  if (s.quality === 'high' || s.quality === 'lite') return s.quality; // the person's own choice always wins
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return 'lite';
  // A phone starts light and earns more.
  if (isTouch()) return savedSpeed().at >= STEPS.length - 1 ? 'high' : 'lite';
  return (nav.deviceMemory ?? 4) >= 4 && navigator.hardwareConcurrency >= 6 ? 'high' : 'lite';
}
let webgl: boolean | null = null;
/** Asked once: making a context to find out costs a phone a fifth of a second, and pages ask at every turn. */
export function hasWebGL(): boolean {
  if (webgl !== null) return webgl;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return (webgl = gl !== null);
  } catch {
    return (webgl = false);
  }
}
export const bn = (v: number | string) => String(v).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[+d]!);
