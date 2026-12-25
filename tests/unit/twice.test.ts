import { describe, expect, it } from 'vitest';
import { steady, steadyPages, TWICE } from '../../src/ui/twice';

/** A clock moved by hand, so that no test waits. */
const at = () => {
  let t = 0;
  return {
    now: () => t,
    go: (ms: number) => {
      t += ms;
    },
  };
};

describe('a hand that shakes', () => {
  it('moves one step when a touch comes twice within 0.4 seconds', () => {
    const clock = at(),
      once = steady(TWICE, clock.now);
    let step = 0;
    expect(once(() => step++)).toBe(true);
    clock.go(120);
    expect(once(() => step++)).toBe(false);
    clock.go(TWICE - 121);
    expect(once(() => step++)).toBe(false);
    expect(step).toBe(1);
  });
  it('takes the next touch that is meant', () => {
    const clock = at(),
      once = steady(TWICE, clock.now);
    let step = 0;
    for (let i = 0; i < 4; i++) {
      once(() => step++);
      clock.go(TWICE);
    }
    expect(step).toBe(4);
  });
  it('is not held up by touches that were not taken', () => {
    // Trembling on and on must not lock the button: the time runs from the last touch that counted.
    const clock = at(),
      once = steady(TWICE, clock.now);
    let step = 0;
    for (let i = 0; i < 9; i++) {
      once(() => step++);
      clock.go(100);
    }
    expect(step).toBe(3);
  });
  it('guards next and previous together, so that a slip from one to the other does nothing', () => {
    const clock = at(),
      once = steady(TWICE, clock.now);
    let step = 5;
    once(() => step++);
    clock.go(200);
    once(() => step--);
    expect(step).toBe(6);
  });
});

describe('a double touch on the way to another page', () => {
  const world = () => {
    const root = new EventTarget();
    const stop = steadyPages(root as unknown as Window);
    const touch = (t: number, x = 100, y = 100, detail = 1, name = '') => {
      const e = new Event('click', { cancelable: true });
      Object.defineProperties(e, { timeStamp: { value: t }, clientX: { value: x }, clientY: { value: y }, detail: { value: detail } });
      const on = { getAttribute: () => null, textContent: name };
      if (name) Object.defineProperty(e, 'target', { value: { closest: () => on } });
      root.dispatchEvent(e);
      return !e.defaultPrevented;
    };
    return { touch, turn: () => root.dispatchEvent(new Event('hashchange')), stop };
  };
  it('drops the second touch on the same spot, and takes the next one that is meant', () => {
    const w = world();
    expect(w.touch(1000)).toBe(true);
    w.turn();
    expect(w.touch(1120, 106)).toBe(false);
    expect(w.touch(1000 + TWICE)).toBe(true);
  });
  it('takes a touch elsewhere, a keyboard or screen reader, and two touches on one page', () => {
    const w = world();
    expect(w.touch(1000)).toBe(true);
    expect(w.touch(1100)).toBe(true);
    w.turn();
    expect(w.touch(1200, 300)).toBe(true);
    expect(w.touch(1200, 100, 100, 0)).toBe(true);
  });
  it('takes a quick second press on "back", which stands in the same place, but not on what is new there', () => {
    const w = world();
    w.touch(1000, 20, 20, 1, 'পেছনে');
    w.turn();
    expect(w.touch(1150, 20, 20, 1, 'পেছনে')).toBe(true);
    w.turn();
    expect(w.touch(1300, 20, 20, 1, 'শুনুন')).toBe(false);
  });
  it('lets go when the app closes', () => {
    const w = world();
    w.touch(1000);
    w.turn();
    w.stop();
    expect(w.touch(1100)).toBe(true);
  });
});
