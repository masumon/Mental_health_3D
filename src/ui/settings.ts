import { useSyncExternalStore } from 'react';

export interface Settings {
  quality: 'auto' | 'high' | 'lite' | 'off';
  motion: 'auto' | 'full' | 'reduced';
  textScale: 1 | 1.15 | 1.3 | 1.5;
  captions: boolean;
  speed: number;
  volume: number;
  muted: boolean;
}
const KEY = 'mind3d.settings.v1';
const defaults: Settings = { quality: 'auto', motion: 'auto', textScale: 1, captions: true, speed: 1, volume: 1, muted: false };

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
export function applyToDocument() {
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
