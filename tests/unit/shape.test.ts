import { describe, expect, it } from 'vitest';
import { shapeOf } from '../../src/body/picture.mjs';
import { BODY, VIEWS, viewOf } from '../../src/content';
import { bendOf, warp, wear, worn, type Shape } from '../../src/engine/shape';

const at = (y: number, s: Shape) => warp([0.1, y, 0.05], bendOf(s));
describe('other bodies', () => {
  it.each(Object.entries(BODY.shapes))('%s: the chin stays, nothing folds over, no limb is stretched', (_, shape) => {
    expect(shape.knots.length).toBeLessThanOrEqual(8);
    expect(shape.rises?.length ?? 0).toBeLessThanOrEqual(2);
    expect(at(1.5, shape)[1]).toBeCloseTo(1.5);
    let last = -Infinity;
    for (let y = 0.8; y <= 1.75; y += 0.005) {
      const [, high, , ...sizes] = at(y, shape);
      expect(high).toBeGreaterThan(last);
      last = high;
      for (const s of sizes) {
        expect(s).toBeGreaterThan(0.6);
        expect(s).toBeLessThan(1.15);
      }
    }
  });
  it('a child has a larger head for the body than a grown-up, and no child or teenager has a rise', () => {
    const { child, teen, girl } = BODY.shapes;
    expect(at(1.62, child)[3] / at(1.41, child)[3]).toBeGreaterThan(1.3);
    for (const s of [child, teen, girl]) expect(s.rises).toBeUndefined();
  });
  it('the camera follows every body', () => {
    for (const id of Object.keys(BODY.shapes) as (keyof typeof BODY.shapes)[])
      for (const v of ['person', 'heart', 'side']) {
        const name = viewOf(v, id);
        expect(name).toBe(`${v}@${id}`);
        expect(VIEWS[name]!.target.every(Number.isFinite)).toBe(true);
      }
    expect(viewOf('side')).toBe('side');
    expect(viewOf('inside-blood', 'child')).toBe('inside-blood');
  });
  it('is chosen by age and sex, and can be taken off', () => {
    expect([
      shapeOf('adult', 'man'),
      shapeOf('adult', 'woman'),
      shapeOf('teen', 'woman'),
      shapeOf('teen'),
      shapeOf('child', 'woman'),
    ]).toEqual([undefined, 'woman', 'girl', 'teen', 'child']);
    wear(BODY.shapes.child, true);
    expect(worn([0, 1.2, 0])[1]).toBeGreaterThan(1.25);
    wear(undefined, true);
    expect(
      worn([0.1, 1.2, 0.05])
        .slice(0, 3)
        .map((n) => +n.toFixed(6)),
    ).toEqual([0.1, 1.2, 0.05]);
  });
});
