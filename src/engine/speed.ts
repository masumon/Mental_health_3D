/** Where the governor's step is kept on this device. "চিহ্ন মুছুন" removes it with every other mind3d.* key. */
import { STEPS } from './governor';

const SPEED = 'mind3d.speed.v1';
export const isTouch = () => typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;

/** The step of the picture this device kept up with last time. A phone starts light, a desk at the top. */
export function savedSpeed(): { at: number; ceiling: number } {
  try {
    const v = JSON.parse(localStorage.getItem(SPEED) ?? 'null');
    if (v && Number.isInteger(v.at) && Number.isInteger(v.ceiling)) return { at: v.at, ceiling: v.ceiling };
  } catch {
    /* broken or private mode: start afresh */
  }
  return { at: isTouch() ? 1 : STEPS.length - 1, ceiling: STEPS.length - 1 };
}
export function keepSpeed(v: { at: number; ceiling: number }) {
  try {
    localStorage.setItem(SPEED, JSON.stringify(v));
  } catch {
    /* private mode */
  }
}
