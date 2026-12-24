import { describe, expect, it } from 'vitest';
import { steady, TWICE } from '../../src/ui/twice';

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
