import { hush } from '../narration/say';
import { hideSound } from '../world/ambient';

/**
 * The quick way out. One tap turns the whole app into an ordinary calendar and stops every sound.
 * The back button and the address bar lead nowhere else until the person asks for the page again.
 */
let hidden = false;
let from = '';
const heard = new Set<() => void>();
const tell = () => {
  for (const fn of heard) fn();
};
const TITLE = document.title;
/** Kept so that the way back is written only the first time: a calendar that explains itself every time is no cover. */
const TOLD = 'mind3d.hid';
let tell_ = false;
export const firstHide = () => tell_;

export const isHidden = () => hidden;
export const onHide = (fn: () => void) => {
  heard.add(fn);
  return () => {
    heard.delete(fn);
  };
};
export function hide() {
  hush();
  hideSound(true);
  from = window.location.hash;
  try {
    tell_ = !localStorage.getItem(TOLD);
    localStorage.setItem(TOLD, '1');
  } catch {
    tell_ = true;
  }
  hidden = true;
  document.title = 'ক্যালেন্ডার';
  window.location.replace('#/calendar');
  tell();
}
export function show() {
  hidden = false;
  document.title = TITLE;
  hideSound(false);
  window.location.replace(from && from !== '#/calendar' ? from : '#/');
  tell();
}
