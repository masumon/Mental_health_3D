import { getSettings } from './settings';

/** Where the person stopped, so nothing has to be sought again. On this device only, and never for a sensitive lesson. */
const KEY = 'mind3d.place.v1';
export interface Place {
  lesson: string;
  scene: string;
}
export function getPlace(): Place | null {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return p && typeof p.lesson === 'string' && typeof p.scene === 'string' ? p : null;
  } catch {
    return null;
  }
}
export function keepPlace(p: Place | null) {
  try {
    if (p && getSettings().keep) localStorage.setItem(KEY, JSON.stringify(p));
    else localStorage.removeItem(KEY);
  } catch {
    /* private mode */
  }
}
