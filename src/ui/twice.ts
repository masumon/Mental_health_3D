/**
 * A shaking hand often touches twice. The second touch, when it comes this soon, is not a wish of its own:
 * on "next" it would pass over a step nobody has seen.
 */
export const TWICE = 400;

/** One guard for the buttons that belong together, such as next and previous. Answers whether the touch was taken. */
export function steady(gap = TWICE, now: () => number = () => performance.now()) {
  let last = -Infinity;
  return (act: () => void): boolean => {
    const t = now();
    if (t - last < gap) return false;
    last = t;
    act();
    return true;
  };
}

/** How far a trembling finger strays between its two touches, in CSS pixels. */
const STRAY = 40;

/**
 * The same double touch on the way to another page: the second one lands on whatever has just come up under the finger.
 * A touch that soon, on that same spot, is dropped. A keyboard or a screen reader clicks without a place (detail 0) and is never held back,
 * nor is a touch anywhere else on the new page.
 */
export function steadyPages(root: Window = window): () => void {
  let last: { x: number; y: number; t: number } | undefined;
  let left: typeof last;
  const click = (e: MouseEvent) => {
    if (!e.detail) return;
    if (left && e.timeStamp - left.t < TWICE && Math.hypot(e.clientX - left.x, e.clientY - left.y) < STRAY) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
  };
  const moved = () => {
    left = last;
    last = undefined;
  };
  root.addEventListener('click', click, { capture: true });
  root.addEventListener('hashchange', moved);
  return () => {
    root.removeEventListener('click', click, { capture: true });
    root.removeEventListener('hashchange', moved);
  };
}
