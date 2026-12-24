import * as THREE from 'three';
import { Kit, mix, smooth, type P3 } from '../kit';

/** Where a person lies: the middle of the bed across, the top of the mattress, and where the feet are along z. The head is towards -z. */
export interface Bed {
  x: number;
  top: number;
  feet: number;
  w: number;
}

/** A bed with a plain mattress sheet and one pillow. `leg` is the colour of its frame. */
export function bedFrame(k: Kit, { x, top, feet, w }: Bed, leg: string, sheet: string, line: string, pillow = '#efe6cf') {
  const mid = feet - 0.86,
    len = 2.02;
  k.box([w, 0.05, len], leg, { at: [x, top - 0.13, mid] });
  for (const a of [-1, 1])
    for (const b of [-1, 1])
      k.box([0.055, top - 0.14, 0.055], leg, { at: [x + a * (w / 2 - 0.05), (top - 0.14) / 2, mid + b * (len / 2 - 0.05)] });
  k.box([w, 0.34, 0.035], leg, { at: [x, top + 0.06, mid - len / 2 - 0.01] });
  k.soft(
    [w - 0.02, 0.1, len - 0.03],
    0.04,
    (p) =>
      Math.abs(((p.x + 9) % 0.24) - 0.12) < 0.012 ? new THREE.Color(line) : mix(sheet, '#ffffff', 0.12 + 0.1 * Math.sin(p.x * 7 + p.z * 5)),
    { at: [x, top - 0.052, mid], of: 'cloth' },
  );
  k.soft([0.5, 0.1, 0.32], 0.045, (p) => (Math.abs(p.x - x) > 0.21 ? new THREE.Color(line) : new THREE.Color(pillow)), {
    at: [x, top + 0.035, feet - 1.72],
    of: 'cloth',
  });
}

/** A stitched cotton quilt over the legs of someone lying there: one shape for lying on the back, one for lying on the side. */
export function quilt(high: boolean, { x, top, feet }: Bed, over: boolean, stripes: string[], edge: string) {
  const n = 34,
    rows: P3[][] = [],
    L = 1.0,
    z0 = feet + 0.17,
    w0 = 0.31;
  for (let i = 0; i <= 26; i++) {
    const t = i / 26,
      z = z0 - t * L,
      toe = Math.exp(-(((z - feet - 0.02) / 0.09) ** 2)),
      w = w0 + (over ? 0.07 : 0.02 * t);
    const hgt = smooth(0, 0.08, t) * (over ? 0.335 + 0.13 * smooth(0.05, 0.6, t) : 0.29 + 0.02 * t + 0.02 * toe);
    rows.push(
      Array.from({ length: n + 1 }, (_, j) => {
        const q = (j / n) * 2 - 1,
          a0 = q * (w + 0.13),
          a = Math.abs(a0) / w,
          dome = a < 1 ? Math.pow(Math.cos(a * Math.PI * 0.5), 0.5) : 0,
          dip = over ? 0 : 0.03 * Math.exp(-((a0 / 0.05) ** 2)) * (1 - t * 0.6);
        const fold =
          0.008 * Math.sin(a0 * 34 + z * 9) + 0.006 * Math.sin(z * 41 + a0 * 13) + 0.014 * Math.sin(z * 11 + a0 * 5) * (1 - dome);
        return [x + a0 + (over ? -0.04 : 0), top + 0.014 + Math.max(0, hgt * dome - dip) + Math.abs(fold), z] as P3;
      }),
    );
  }
  return new Kit(high)
    .sheet(
      rows,
      (p) =>
        Math.abs(p.x - x) > 0.4 || p.z > z0 - 0.05 || p.z < z0 - L + 0.05
          ? new THREE.Color(edge)
          : mix(stripes[Math.floor((p.z + 4) / 0.052) % stripes.length]!, '#fff6e0', 0.12 + 0.1 * Math.sin(p.x * 60)),
      { of: 'cloth' },
    )
    .merge();
}

/** A cane stool, waisted, 0.41 m high, for the one who sits beside the bed. */
export const mora = (k: Kit, x: number, z: number) =>
  k.turned(
    [
      [0, 0],
      [0.17, 0],
      [0.175, 0.03],
      [0.11, 0.19],
      [0.12, 0.22],
      [0.175, 0.37],
      [0.18, 0.4],
      [0, 0.41],
    ],
    (p) => (Math.floor(Math.atan2(p.z - z, p.x - x) * 7 + p.y * 9) % 2 ? new THREE.Color('#c29a5e') : new THREE.Color('#a67c48')),
    { at: [x, 0, z], of: 'straw' },
  );

/** A white cup on its saucer, empty; the tea is a disk of its own, so that it can cool. */
export function cup(high: boolean, line = '#3f7f93') {
  const k = new Kit(high);
  k.turned(
    [
      [0, 0],
      [0.034, 0],
      [0.066, 0.01],
      [0.068, 0.014],
      [0.034, 0.006],
      [0, 0.005],
    ],
    '#f7f1e4',
    { of: 'plain' },
  );
  k.turned(
    [
      [0, 0.008],
      [0.022, 0.008],
      [0.036, 0.03],
      [0.04, 0.064],
      [0.037, 0.064],
      [0.032, 0.03],
      [0, 0.016],
    ],
    (p) => (Math.abs(p.y - 0.056) < 0.004 ? new THREE.Color(line) : new THREE.Color('#fbf6ea')),
    { of: 'plain' },
  );
  k.pipe(
    [
      [0.038, 0.052, 0],
      [0.058, 0.05, 0],
      [0.058, 0.026, 0],
      [0.034, 0.024, 0],
    ],
    0.0045,
    '#fbf6ea',
    10,
  );
  return k.merge();
}
