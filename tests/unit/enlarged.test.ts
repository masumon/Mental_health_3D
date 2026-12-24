import { describe, expect, it } from 'vitest';
import { BODY, PARTS, VIEWS, enlarged } from '../../src/content';
import { SPOT, buildForm } from '../../src/engine/forms';

const drawn = PARTS.filter((p) => p.form),
  small = drawn.filter((p) => p.group === 'small');
describe('parts drawn in code', () => {
  it.each(drawn)('$id is whole, light, and where its label says', (p) => {
    const high = buildForm(p.form!, 'high').geometry,
      low = buildForm(p.form!, 'lite').geometry;
    const pos = high.getAttribute('position').array as Float32Array;
    expect(pos.every(Number.isFinite)).toBe(true);
    expect(low.index!.count).toBeLessThan(high.index!.count);
    expect(high.index!.count / 3).toBeLessThan(26000);
    for (const [x, y, z] of p.anchors) {
      let best = Infinity;
      for (let i = 0; i < pos.length; i += 3) best = Math.min(best, Math.hypot(pos[i]! - x, pos[i + 1]! - y, pos[i + 2]! - z));
      expect(best, 'label far from the part').toBeLessThan(0.02);
    }
  });
  it('enlarged views show nothing of the real size, and stand where the camera looks', () => {
    const ids = new Set(small.map((p) => p.id));
    for (const look of ['blood', 'skin', 'synapse', 'night'])
      expect(
        [...BODY.looks[look]!.solid, ...BODY.looks[look]!.ghost].every((id) => ids.has(id)),
        look,
      ).toBe(true);
    for (const v of ['inside-blood', 'skin-slice', 'synapse', 'night-pool'])
      expect(Math.hypot(...VIEWS[v]!.target.map((n, i) => n - SPOT[i]!))).toBeLessThan(0.03);
  });
  it('can be taken off the list and put back', () => {
    const all = PARTS.length;
    enlarged.off();
    expect(PARTS.length).toBe(all - small.length);
    enlarged.on();
    enlarged.on();
    expect(PARTS.length).toBe(all);
  });
});
