/** The pace the scene follows. It comes from the guide on screen or the person's own taps, never from a sensor. */
type Guide = { to: number; seconds: number } | null;
let now: Guide = null;
const heard = new Set<(g: Guide) => void>();
export const setGuide = (g: Guide) => {
  now = g;
  for (const fn of heard) fn(g);
};
export const onGuide = (fn: (g: Guide) => void) => {
  heard.add(fn);
  fn(now);
  return () => {
    heard.delete(fn);
  };
};
