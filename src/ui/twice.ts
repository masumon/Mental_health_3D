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
