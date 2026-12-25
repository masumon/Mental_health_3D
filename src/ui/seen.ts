import { forgetSettings } from './settings';

/** The welcome is for the first time only. Someone who already has settings has been here. */
const SEEN = 'mind3d.seen.v1';
/** Asked for again: kept only until the welcome is left. */
const AGAIN = 'mind3d.again';
export function isNew(): boolean {
  try {
    if (sessionStorage.getItem(AGAIN)) return true;
    return localStorage.getItem(SEEN) === null && localStorage.getItem('mind3d.settings.v2') === null;
  } catch {
    return false;
  }
}
export function markSeen() {
  try {
    localStorage.setItem(SEEN, '1');
    sessionStorage.removeItem(AGAIN);
  } catch {
    /* private mode: it will greet again next time */
  }
}
/** The three first words once more, from the start page. */
export function seeWelcomeAgain() {
  try {
    localStorage.removeItem(SEEN);
    sessionStorage.setItem(AGAIN, '1');
  } catch {
    return;
  }
  location.reload();
}
/** Removes what this app has put on the device: choices, the last scene, stored files. The browser's own history is not ours to clear. */
export async function clearTraces(): Promise<void> {
  try {
    for (const key of Object.keys(localStorage)) if (key.startsWith('mind3d.')) localStorage.removeItem(key);
  } catch {
    /* nothing could be stored either */
  }
  forgetSettings();
  if (!('caches' in window)) return;
  try {
    for (const name of await caches.keys()) if (name.startsWith('mind3d-')) await caches.delete(name);
  } catch (e) {
    console.warn('stored files could not be cleared', e);
  }
}
