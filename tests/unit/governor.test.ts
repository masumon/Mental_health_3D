import { describe, expect, it } from 'vitest';
import { Governor, STEPS } from '../../src/engine/governor';

/** A make-believe phone: how long one picture takes at each step, in ms. */
function run(g: Governor, cost: number[], frames: number) {
  let changes = 0;
  for (let i = 0; i < frames; i++) if (g.frame(cost[g.at]!)) changes++;
  return changes;
}

describe('governor', () => {
  it('lets a fast phone climb to the richest step', () => {
    const g = new Governor(1);
    run(g, [16, 16, 16, 16, 16], 2000);
    expect(g.at).toBe(STEPS.length - 1);
  });
  it('brings a slow phone down to the lightest step', () => {
    const g = new Governor(3);
    run(g, [50, 50, 50, 50, 50], 2000);
    expect(g.at).toBe(0);
  });
  it('does not swing to and fro at the edge of what a phone can do', () => {
    const g = new Governor(1);
    const changes = run(g, [16, 16, 16, 45, 60], 20000);
    expect(g.at).toBe(2);
    expect(changes).toBeLessThanOrEqual(3);
  });
  it('stays where it is in between', () => {
    const g = new Governor(2);
    expect(run(g, [28, 28, 28, 28, 28], 2000)).toBe(0);
  });
  it('ignores one long stop', () => {
    const g = new Governor(3);
    run(g, [16, 16, 16, 28, 28], 40);
    g.frame(900);
    run(g, [16, 16, 16, 28, 28], 200);
    expect(g.at).toBe(3);
  });
  it('reads back what it saved, and mends a broken value', () => {
    expect(new Governor(9, 9).save()).toEqual({ at: 4, ceiling: 4 });
    expect(new Governor(3, 2).save()).toEqual({ at: 2, ceiling: 2 });
  });
});
