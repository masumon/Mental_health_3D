import { useSyncExternalStore } from 'react';
import type { WorldName } from '../world/palettes';

export interface Settings {
  world: 'auto' | WorldName;
  light: 1 | 0.85 | 0.7 | 0.55;
  ambient: 'off' | 'water' | 'breeze';
  pace: 4 | 5 | 0;
  quality: 'auto' | 'high' | 'lite' | 'off';
  motion: 'auto' | 'full' | 'reduced';
  textScale: 1 | 1.15 | 1.3 | 1.5;
  captions: boolean;
  speed: number;
  volume: number;
  muted: boolean;
}
const KEY = 'mind3d.settings.v1';
const defaults: Settings = { world: 'auto', light: 1, ambient: 'off', pace: 4, quality: 'auto', motion: 'auto', textScale: 1, captions: true, speed: 1, volume: 1, muted: false };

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
  } catch { /* private mode: settings last for this visit */ }
  applyToDocument();
  for (const fn of listeners) fn();
}
export const getSettings = () => current;
/** Left alone, the place follows the clock, and a phone set to dark gets the night. */
export function pickWorld(s: Settings, hour = new Date().getHours()): WorldName {
  if (s.world !== 'auto') return s.world;
  if (window.matchMedia('(prefers-color-scheme: dark)').matches || hour >= 19 || hour < 5) return 'night';
  return hour >= 17 ? 'dusk' : 'dawn';
}
const BAR: Record<WorldName, string> = { dawn: '#eef2eb', dusk: '#2b2839', night: '#14232b' };

export function applyToDocument() {
  const world = pickWorld(current);
  document.documentElement.dataset.world = world;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', BAR[world]);
  document.documentElement.style.setProperty('--scale', String(current.textScale));
  document.documentElement.dataset.motion = isReduced(current) ? 'reduced' : 'full';
}
const query = () => window.matchMedia('(prefers-reduced-motion: reduce)');
export const isReduced = (s: Settings) => s.motion === 'reduced' || (s.motion === 'auto' && query().matches);
query().addEventListener('change', () => { applyToDocument(); for (const fn of listeners) fn(); });

export const useSettings = () =>
  useSyncExternalStore((fn) => { listeners.add(fn); return () => listeners.delete(fn); }, getSettings);

export function pickTier(s: Settings): 'high' | 'lite' {
  if (s.quality === 'high' || s.quality === 'lite') return s.quality;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return !nav.connection?.saveData && (nav.deviceMemory ?? 4) >= 4 && navigator.hardwareConcurrency >= 6 ? 'high' : 'lite';
}
export function hasWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}
export const bn = (v: number | string) => String(v).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[+d]!);
