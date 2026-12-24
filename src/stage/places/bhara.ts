import * as THREE from 'three';
import { Kit, mix, placeMaterial, smooth, type P3 } from '../kit';
import { city } from './city';
import { sky } from './outside';
import type { PlaceMaker } from './types';

const X0 = -1.6,
  X1 = 2.15,
  Z0 = -1.22,
  Z1 = 2.4,
  H = 2.3,
  TOP = 2.75,
  BED = 0.41;
/** The door is in the wall behind her, past the foot of the bed; its hinge is at the far side. */
const D0 = 1.12,
  D1 = 1.84,
  DH = 1.88,
  DM = (D0 + D1) / 2,
  GAP = 0.036;
/** The landing outside, and how deep it is. */
const L0 = -1.0,
  LZ = Z0 - 1.32;
const WOOD = '#74543b',
  TABLE: P3 = [-0.74, 0.61, 0.3],
  TIN: P3 = [-0.86, 0.61, 0.17],
  EMPTY: P3 = [-0.62, 0.614, 0.37];
const wz0 = -0.12,
  wz1 = 0.58,
  wy0 = 1.2,
  wy1 = 1.92,
  zm = (wz0 + wz1) / 2;

/**
 * A rented room at the edge of a city: brick walls, a tin roof, a bed, a stove in the corner.
 * The door is bolted from outside. Whoever walks on the stair is only ever a shadow in the light under the door.
 */
export const bhara: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    room = new THREE.Group();
  const shell = new Kit(high),
    w = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal'),
    wm = new Kit(high).of('metal'),
    far = new Kit(high),
    stairs = new Kit(high);
  const grain = (p: THREE.Vector3) => mix(WOOD, '#94704c', 0.5 + 0.5 * Math.sin(p.x * 44 + Math.sin(p.z * 6) * 2));

  /* The shell comes closer when fear rises. */
  shell.add(
    new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 24, 24).rotateX(-Math.PI / 2),
    (p) => mix('#857a6e', '#655d56', 0.4 + 0.35 * Math.sin(p.x * 2.3 + 2) * Math.sin(p.z * 2.9)),
    { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2] },
  );
  // Old lime wash, blue once. It has come off near the floor, where the damp rises.
  const wash = (p: THREE.Vector3) =>
    mix('#a9b9b2', '#8ea39f', 0.5 + 0.5 * Math.sin(p.x * 2.1 + p.y * 2.9) * Math.cos(p.z * 1.7 + p.y))
      .lerp(new THREE.Color('#7d7566'), 0.6 * smooth(0.42, 0.08, p.y + 0.09 * Math.sin(p.x * 7 + p.z * 5) + 0.05 * Math.sin(p.x * 17)))
      .lerp(new THREE.Color('#f3d9a2'), 0.26 * smooth(1.2, 0.1, Math.hypot(p.x - 0.3, p.y - 1.95, p.z - Z0)));
  const brick = (p: THREE.Vector3) =>
    mix('#a0664c', '#86523f', 0.5 + 0.5 * Math.sin(p.y * 3 + p.z * 2.2)).multiplyScalar(0.82 + 0.2 * smooth(0, 1.4, p.y));
  const wall = (W: number, h: number, at: P3, turn: number, paint = wash, of: 'plaster' | 'brick' = 'plaster') =>
    shell.add(new THREE.PlaneGeometry(W, h, Math.max(2, Math.round(W * 12)), Math.max(2, Math.round(h * 14))), paint, {
      at,
      turn: [0, turn, 0],
      of,
    });
  wall(D0 - X0, TOP, [(X0 + D0) / 2, TOP / 2, Z0], 0);
  wall(X1 - D1, TOP, [(D1 + X1) / 2, TOP / 2, Z0], 0);
  wall(D1 - D0, TOP - DH, [DM, (TOP + DH) / 2, Z0], 0);
  wall(wz0 - Z0, TOP, [X0, TOP / 2, (Z0 + wz0) / 2], 90, brick, 'brick');
  wall(Z1 - wz1, TOP, [X0, TOP / 2, (wz1 + Z1) / 2], 90, brick, 'brick');
  wall(wz1 - wz0, wy0, [X0, wy0 / 2, zm], 90, brick, 'brick');
  wall(wz1 - wz0, TOP - wy1, [X0, (TOP + wy1) / 2, zm], 90, brick, 'brick');
  wall(Z1 - Z0, TOP, [X1, TOP / 2, (Z0 + Z1) / 2], -90);
  wall(X1 - X0, TOP, [(X0 + X1) / 2, TOP / 2, Z1], 180);
  // The roof: tin on three beams, rising towards the front.
  const pitch = Math.atan2(TOP - H, Z1 - Z0),
    slope = Math.hypot(TOP - H, Z1 - Z0),
    roofAt = (z: number) => H + ((z - Z0) / (Z1 - Z0)) * (TOP - H);
  {
    const n = Math.round(((X1 - X0) / 0.085) * (high ? 6 : 4)),
      g = new THREE.PlaneGeometry(X1 - X0, slope, n, 4),
      p = g.attributes.position!;
    for (let i = 0; i < p.count; i++) p.setZ(i, 0.011 * Math.sin((p.getX(i) / 0.085) * Math.PI * 2));
    g.computeVertexNormals();
    g.rotateX(Math.PI / 2 - pitch);
    shell.add(
      g,
      (q) =>
        mix('#6f7f7d', '#97a39c', 0.5 + 0.5 * Math.sin(q.z * 2.2 + q.x * 1.3)).lerp(
          new THREE.Color('#8a5a40'),
          0.35 * smooth(0.4, 1, Math.sin(q.x * 2.7) * Math.sin(q.z * 1.9 + 1)),
        ),
      { at: [(X0 + X1) / 2, (H + TOP) / 2, (Z0 + Z1) / 2], of: 'metal' },
    );
  }
  for (const z of [Z0 + 0.35, 0.55, 1.75]) shell.box([X1 - X0, 0.075, 0.06], WOOD, { at: [(X0 + X1) / 2, roofAt(z) - 0.05, z] });

  /* Things that stand or hang on the walls and move with them. Window: rods, and one shutter closed. */
  for (const y of [wy0, wy1]) far.box([0.09, 0.05, wz1 - wz0 + 0.1], WOOD, { at: [X0 + 0.01, y, zm] });
  for (const z of [wz0, wz1]) far.box([0.09, wy1 - wy0, 0.05], WOOD, { at: [X0 + 0.01, (wy0 + wy1) / 2, z] });
  for (let i = 1; i < 6; i++) far.rod([X0, wy0, wz0 + (i * (wz1 - wz0)) / 6], [X0, wy1, wz0 + (i * (wz1 - wz0)) / 6], 0.008, '#5f6664');
  far.box(
    [0.03, wy1 - wy0, 0.34],
    (p) =>
      Math.abs(((p.z + 9) % 0.115) - 0.057) < 0.004 ? new THREE.Color('#33484a') : mix('#4f6f70', '#5f807e', 0.5 + 0.5 * Math.sin(p.y * 5)),
    { at: [X0 + 0.05, (wy0 + wy1) / 2, wz1 + 0.18], turn: [0, -4, 0] },
  );
  // Stove corner: a brick ledge with one gas burner, a pan, a kettle, spices; plates in a rack above.
  w.box([0.46, 0.44, 0.78], (p) => mix('#9a624a', '#7f4f3d', 0.5 + 0.5 * Math.sin(p.z * 6 + p.y * 9)), {
    at: [X0 + 0.24, 0.22, Z0 + 0.41],
    of: 'brick',
  });
  w.box([0.5, 0.04, 0.82], '#8d877b', { at: [X0 + 0.25, 0.46, Z0 + 0.42], of: 'floor' });
  wm.soft([0.32, 0.07, 0.34], 0.012, '#aeb4b0', { at: [X0 + 0.26, 0.515, Z0 + 0.36] });
  wm.ring(0.062, 0.009, '#2c2c2c', { at: [X0 + 0.26, 0.56, Z0 + 0.36], turn: [90, 0, 0] });
  for (let i = 0; i < 4; i++) {
    const a = i * 1.57 + 0.4;
    wm.rod(
      [X0 + 0.26 + Math.cos(a) * 0.04, 0.568, Z0 + 0.36 + Math.sin(a) * 0.04],
      [X0 + 0.26 + Math.cos(a) * 0.115, 0.568, Z0 + 0.36 + Math.sin(a) * 0.115],
      0.005,
      '#2c2c2c',
    );
  }
  wm.turned(
    [
      [0, 0.576],
      [0.075, 0.576],
      [0.112, 0.61],
      [0.116, 0.68],
      [0.124, 0.684],
      [0.11, 0.684],
      [0.106, 0.615],
      [0, 0.584],
    ],
    (p) => mix('#8f9591', '#4a4744', smooth(0.64, 0.58, p.y)),
    { at: [X0 + 0.26, 0, Z0 + 0.36] },
  );
  wm.turned(
    [
      [0, 0.688],
      [0.09, 0.688],
      [0.118, 0.682],
      [0.118, 0.688],
      [0.05, 0.706],
      [0.014, 0.71],
      [0.014, 0.73],
      [0, 0.734],
    ],
    '#a9b0ab',
    { at: [X0 + 0.26, 0, Z0 + 0.36] },
  );
  for (const [i, c] of ['#c9704a', '#d8b04c', '#7d6a4a'].entries())
    w.turned(
      [
        [0, 0],
        [0.034, 0],
        [0.035, 0.085],
        [0.028, 0.092],
        [0, 0.094],
      ],
      c,
      { at: [X0 + 0.1 + (i % 2) * 0.02, 0.48, Z0 + 0.62 + i * 0.08] },
    );
  w.turned(
    [
      [0, 0],
      [0.13, 0],
      [0.142, 0.05],
      [0.142, 0.5],
      [0.12, 0.56],
      [0.05, 0.6],
      [0.05, 0.64],
      [0, 0.64],
    ],
    (p) => mix('#a8463a', '#8d3a31', 0.5 + 0.5 * Math.sin(p.y * 9)),
    { at: [X0 + 0.2, 0, Z0 + 1.0], of: 'metal' },
  );
  for (const y of [1.2, 1.46]) far.box([0.18, 0.022, 0.74], grain, { at: [X0 + 0.1, y, Z0 + 0.42] });
  for (let i = 0; i < 5; i++)
    far.turned(
      [
        [0, 0],
        [0.09, 0.004],
        [0.105, 0.016],
        [0.1, 0.018],
        [0, 0.008],
      ],
      '#b9c0bb',
      { at: [X0 + 0.07, 1.325, Z0 + 0.16 + i * 0.085], turn: [0, 0, -80] },
    );
  far.turned(
    [
      [0, 0],
      [0.075, 0],
      [0.095, 0.06],
      [0.085, 0.11],
      [0.092, 0.115],
      [0, 0.11],
    ],
    '#b4bab4',
    { at: [X0 + 0.11, 1.472, Z0 + 0.2] },
  );
  far.turned(
    [
      [0, 0],
      [0.06, 0],
      [0.078, 0.05],
      [0.07, 0.09],
      [0, 0.088],
    ],
    '#a8b0ad',
    { at: [X0 + 0.11, 1.472, Z0 + 0.42] },
  );
  // On the right: a line with clothes, one of them a school dress. Beside the door, a child's bag on a nail.
  w.pipe(
    [
      [X1 - 0.03, 1.86, -0.95],
      [X1 - 0.12, 1.77, 0.1],
      [X1 - 0.03, 1.86, 1.5],
    ],
    0.004,
    '#d8d2c0',
    12,
  );
  const hang = (z: number, W: number, h: number, c: string, b?: string) => {
    const rows: P3[][] = [];
    for (let i = 0; i <= 8; i++)
      rows.push(
        Array.from(
          { length: 13 },
          (_, j) =>
            [X1 - 0.1 + 0.02 * Math.sin(j * 1.2 + i * 0.3 + z * 7), 1.8 - (i / 8) * h, z + (j / 12 - 0.5) * W * (1 - 0.1 * (i / 8))] as P3,
        ),
      );
    w.sheet(rows, (p) => new THREE.Color(b && p.y < 1.8 - h + 0.05 ? b : c));
  };
  hang(-0.5, 0.42, 0.92, '#b0685c', '#e3c58d');
  hang(-0.02, 0.3, 0.42, '#e6e6de');
  hang(0.33, 0.3, 0.5, '#3f5f8a', '#dfe3e6');
  hang(0.8, 0.5, 0.7, '#7a8f6d', '#d9cfae');
  const bag = new Kit(high);
  bag
    .soft([0.27, 0.34, 0.12], 0.05, (p) => (p.y > 0.06 ? new THREE.Color('#c5533f') : new THREE.Color('#2f6f93')), { of: 'cloth' })
    .soft([0.21, 0.15, 0.05], 0.024, '#e0a93f', { at: [0, -0.07, 0.07], of: 'cloth' })
    .box([0.2, 0.012, 0.012], '#f2e6c4', { at: [0, 0.03, 0.096] });
  bag.pipe(
    [
      [-0.05, 0.16, 0],
      [0, 0.24, -0.02],
      [0.05, 0.16, 0],
    ],
    0.009,
    '#2f6f93',
    10,
  );
  for (const s of [-1, 1])
    bag.pipe(
      [
        [s * 0.08, 0.15, -0.05],
        [s * 0.13, 0.0, -0.075],
        [s * 0.1, -0.15, -0.05],
      ],
      0.011,
      '#27566f',
      10,
    );
  w.add(bag.merge(), null, { at: [0.86, 1.32, Z0 + 0.09], turn: [0, 0, 4] });
  wm.rod([0.86, 1.57, Z0], [0.86, 1.565, Z0 + 0.06], 0.006, '#4f4b46');
  // A small mirror, a comb on its edge, and a calendar turned to the wall side of the bed.
  w.box([0.2, 0.27, 0.015], '#8a4a3c', { at: [-0.52, 1.52, Z0 + 0.012] });
  wm.box([0.165, 0.235, 0.004], '#a9bec4', { at: [-0.52, 1.52, Z0 + 0.021] });
  w.box([0.27, 0.36, 0.005], (p) => (p.y > 1.6 ? new THREE.Color('#5f8f7c') : new THREE.Color('#ece5d2')), { at: [-1.0, 1.58, Z0 + 0.01] });
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 7; j++)
      w.box([0.017, 0.017, 0.003], j === 5 ? '#b9584a' : '#8a918f', { at: [-1.1 + j * 0.034, 1.57 - i * 0.034, Z0 + 0.014] });
  // Electric line and switch beside the door.
  w.box([0.09, 0.12, 0.02], '#ddd6c2', { at: [D0 - 0.13, 1.22, Z0 + 0.012] });
  for (const x of [-0.018, 0.018]) w.box([0.018, 0.03, 0.012], '#f4efe0', { at: [D0 - 0.13 + x, 1.23, Z0 + 0.026] });
  w.box([0.012, 0.82, 0.008], '#d2cab4', { at: [D0 - 0.13, 1.69, Z0 + 0.005] });

  /* Door frame and the landing. */
  for (const x of [D0 - 0.03, D1 + 0.03]) far.box([0.07, DH, 0.12], WOOD, { at: [x, DH / 2, Z0 - 0.02] });
  far.box([D1 - D0 + 0.13, 0.07, 0.12], WOOD, { at: [DM, DH + 0.03, Z0 - 0.02] });
  const stairwell = (p: THREE.Vector3) =>
    mix('#d2bf9d', '#a8957a', 0.5 + 0.5 * Math.sin(p.x * 2.3 + p.y * 1.9))
      .lerp(new THREE.Color('#6b4f3e'), 0.55 * smooth(0.5, 0.05, p.y))
      .lerp(new THREE.Color('#ffd48a'), 0.62 * smooth(1.5, 0.1, Math.hypot(p.x - 0.75, p.y - 1.95, (p.z - LZ) * 0.8)));
  const out = (W: number, h: number, at: P3, turn: number) =>
    stairs.add(new THREE.PlaneGeometry(W, h, Math.max(2, Math.round(W * 10)), Math.max(2, Math.round(h * 12))), stairwell, {
      at,
      turn: [0, turn, 0],
      of: 'plaster',
    });
  out(D0 - L0 - 0.04, TOP, [(L0 + D0 - 0.04) / 2, TOP / 2, Z0 - 0.07], 180);
  out(4.5 - D1 - 0.04, TOP, [(D1 + 0.04 + 4.5) / 2, TOP / 2, Z0 - 0.07], 180);
  out(D1 - D0 + 0.1, TOP - DH - 0.04, [DM, (TOP + DH + 0.04) / 2, Z0 - 0.07], 180);
  out(6.2, 5, [L0 + 3.1, TOP - 2.5, LZ], 0);
  out(LZ * -1 + Z0, TOP, [L0, TOP / 2, (Z0 + LZ) / 2], 90);
  out(4, 6, [4.5, -0.3, (Z0 + LZ) / 2], -90);
  stairs.add(
    new THREE.PlaneGeometry(2.42 - L0, Z0 - LZ, 24, 10).rotateX(-Math.PI / 2),
    (p) =>
      mix('#8f8474', '#6f665b', 0.5 + 0.4 * Math.sin(p.x * 3.1) * Math.sin(p.z * 5)).lerp(
        new THREE.Color('#e0b06a'),
        0.3 * smooth(1.3, 0.1, Math.abs(p.x - 0.9)),
      ),
    { at: [(2.42 + L0) / 2, 0, (Z0 + LZ) / 2] },
  );
  stairs.add(new THREE.PlaneGeometry(4.6 - L0, Z0 - LZ).rotateX(Math.PI / 2), '#a3967f', {
    at: [(4.6 + L0) / 2, TOP - 0.02, (Z0 + LZ) / 2],
    of: 'plaster',
  });
  // Stairs going down past the door, a rail, someone's sandals by the wall, a gas pipe.
  for (let i = 0; i < 9; i++)
    stairs.box([0.27, 0.6, Z0 - LZ - 0.1], (p) => mix('#8f8474', '#5f574e', smooth(0.02, -0.12, p.y + i * 0.17)), {
      at: [2.42 + 0.135 + i * 0.26, -0.3 - (i + 1) * 0.17, (Z0 + LZ) / 2 - 0.02],
      of: 'floor',
    });
  for (let i = 0; i < 6; i++)
    far.rod([2.42 + i * 0.3, -i * 0.196, Z0 - 0.14], [2.42 + i * 0.3, 0.82 - i * 0.196, Z0 - 0.14], 0.01, '#5d4a40');
  far.rod([2.36, 0.86, Z0 - 0.14], [4.2, -0.34, Z0 - 0.14], 0.018, '#6b4a3a');
  for (const [z, a] of [
    [LZ + 0.16, 86],
    [LZ + 0.27, 97],
  ] as const)
    w.soft([0.085, 0.03, 0.23], 0.012, '#5d4032', { at: [-0.3, 0.016, z], turn: [0, a, 0] });
  w.rod([-0.62, 0, LZ + 0.05], [-0.62, TOP, LZ + 0.05], 0.018, '#8f7f68');
  w.rod([0.75, TOP - 0.02, LZ + 0.22], [0.75, 2.02, LZ + 0.22], 0.004, '#3f3a34');
  w.turned(
    [
      [0.022, 0],
      [0.022, 0.05],
      [0, 0.055],
    ],
    '#3f3d3a',
    { at: [0.75, 1.98, LZ + 0.22] },
  );

  /* The bed: a chowki, a thin mattress, a sheet, one big pillow and one small one. */
  k.box([1.76, 0.05, 0.86], grain, { at: [0.0, 0.29, -0.4] });
  for (const x of [-0.82, 0.82]) for (const z of [-0.78, -0.02]) k.box([0.065, 0.3, 0.065], WOOD, { at: [x, 0.15, z] });
  k.soft(
    [1.72, 0.09, 0.84],
    0.036,
    (p) => {
      const a = Math.abs(((p.x + 9.05) % 0.24) - 0.12),
        b = Math.abs(((p.z + 9.12) % 0.24) - 0.12),
        q = Math.hypot(a, b);
      return q < 0.03
        ? new THREE.Color('#a8564e')
        : q < 0.05
          ? new THREE.Color('#d9b98a')
          : mix('#c9c3b2', '#b9bdb0', 0.5 + 0.5 * Math.sin(p.x * 5 + p.z * 4));
    },
    { at: [0, BED - 0.045, -0.4] },
  );
  k.soft([0.32, 0.11, 0.5], 0.05, '#d8d2c0', { at: [-0.66, BED + 0.05, -0.5], turn: [0, 5, 0] });
  k.soft([0.24, 0.085, 0.32], 0.04, (p) => (Math.floor((p.z + 5) * 22) % 2 ? new THREE.Color('#e2b24e') : new THREE.Color('#e9dfc6')), {
    at: [-0.4, BED + 0.042, -0.62],
    turn: [0, 14, 0],
  });
  k.soft(
    [0.36, 0.075, 0.34],
    0.034,
    (p) => {
      const c = ['#8f5a52', '#d9cdb0', '#4f7772', '#c79a55'][Math.floor((p.x + 4) / 0.045) % 4]!;
      return new THREE.Color(c);
    },
    { at: [0.6, BED + 0.036, -0.62], turn: [0, -7, 0] },
  );
  k.soft([0.62, 0.2, 0.4], 0.01, (p) => (p.y > 0.18 ? new THREE.Color('#6d7f72') : new THREE.Color('#5a6c61')), {
    at: [-0.3, 0.11, -0.42],
  });
  // A small table at her right hand, under a cloth of oilskin that light has bleached.
  k.soft([0.54, 0.026, 0.48], 0.007, grain, { at: [TABLE[0], TABLE[1] - 0.02, TABLE[2]] });
  for (const x of [-0.23, 0.23])
    for (const z of [-0.2, 0.2]) k.box([0.036, TABLE[1] - 0.03, 0.036], WOOD, { at: [TABLE[0] + x, (TABLE[1] - 0.03) / 2, TABLE[2] + z] });
  k.box([0.55, 0.05, 0.003], '#aca892', { at: [TABLE[0], TABLE[1] - 0.028, TABLE[2] + 0.244], of: 'cloth' });
  k.box([0.003, 0.05, 0.49], '#aca892', { at: [TABLE[0] + 0.275, TABLE[1] - 0.028, TABLE[2]], of: 'cloth' });
  const oil = oilcloth(u, (EMPTY[0] - TABLE[0]) / 0.55 + 0.5, (EMPTY[2] - TABLE[2]) / 0.49 + 0.5);
  oil.position.set(TABLE[0], TABLE[1] - 0.003, TABLE[2]);
  oil.receiveShadow = true;
  group.add(oil);
  k.pipe(
    [
      [-0.96, 0.02, -0.02],
      [-1.03, 0.25, 0.06],
      [-1.02, 0.56, 0.2],
      [-0.97, TABLE[1] + 0.004, 0.4],
      [-0.83, TABLE[1] + 0.003, 0.49],
      [-0.7, TABLE[1] + 0.003, 0.5],
      [-0.605, TABLE[1] + 0.004, EMPTY[2] + 0.115],
    ],
    0.0032,
    '#e9e6dc',
    40,
  );
  k.box([0.013, 0.007, 0.03], '#f1eee4', { at: [EMPTY[0] + 0.022, TABLE[1] + 0.003, EMPTY[2] + 0.1], turn: [0, 14, 0] });
  k.box([0.07, 0.035, 0.2], '#e4dfd0', { at: [-0.96, 0.02, -0.06] });
  // The money tin: open, and nothing in it. Its lid lies beside it.
  const tinPaint = (p: THREE.Vector3) => {
    const a = Math.atan2(p.z - TIN[2], p.x - TIN[0]),
      y = p.y - TIN[1];
    return y > 0.083 || y < 0.012
      ? new THREE.Color('#c9a75c')
      : Math.hypot((((a * 1.27 + 9) % 1) - 0.5) * 0.3, y - 0.047) < 0.019
        ? new THREE.Color('#e9dab2')
        : Math.abs(y - 0.047) > 0.029
          ? new THREE.Color('#d9b468')
          : new THREE.Color('#9c463b');
  };
  const side = Array.from({ length: 22 }, (_, i) => [0.06, 0.004 + i * 0.0042] as [number, number]);
  k.turned([[0, 0.002], [0.058, 0.002], ...side, [0.062, 0.096]], tinPaint, { at: TIN, of: 'plain' }, high ? 64 : 32);
  k.turned(
    [
      [0.062, 0.096],
      [0.0575, 0.094],
      [0.0565, 0.05],
      [0.055, 0.009],
      [0.052, 0.007],
      [0.03, 0.008],
      [0, 0.008],
    ],
    (p) => mix('#a3a59b', '#d0d2c8', smooth(TIN[1] + 0.012, TIN[1] + 0.09, p.y)),
    { at: TIN, of: 'plain' },
    high ? 40 : 24,
  );
  k.turned(
    [
      [0, 0.008],
      [0.06, 0.008],
      [0.064, 0.002],
      [0.064, 0],
      [0.066, 0.002],
      [0.066, 0.01],
      [0, 0.012],
    ],
    '#c9a75c',
    { at: [TIN[0] + 0.16, TIN[1] + 0.001, TIN[2] - 0.03], of: 'plain' },
    40,
  );
  m.turned(
    [
      [0, 0],
      [0.028, 0],
      [0.033, 0.095],
      [0.03, 0.095],
      [0.025, 0.006],
    ],
    '#b9c6c6',
    { at: [TABLE[0] + 0.21, TABLE[1], TABLE[2] - 0.1] },
  );
  // On the floor: a mat, her sandals, a water pitcher by the wall.
  k.sheet(
    [0, 1].map((i) => Array.from({ length: 13 }, (_, j) => [-0.35 + j * 0.105, 0.006, 0.62 + i * 0.8] as P3)),
    (p) => (Math.floor((p.x + 5) * 19) % 2 ? new THREE.Color('#9a7a4c') : new THREE.Color('#b79a68')),
    { of: 'straw' },
  );
  w.turned(
    [
      [0, 0],
      [0.07, 0],
      [0.135, 0.12],
      [0.12, 0.2],
      [0.05, 0.26],
      [0.06, 0.31],
      [0.07, 0.33],
      [0.058, 0.33],
      [0.045, 0.27],
      [0, 0.26],
    ],
    '#a8a99b',
    { at: [X0 + 0.24, 0, 0.55], of: 'metal' },
  );

  const things = placeMaterial(u, { grain: 0.09, side: THREE.DoubleSide }),
    shine = placeMaterial(u, { roughness: 0.38, metalness: 0.4, grain: 0, side: THREE.DoubleSide });
  const mesh = (g: Kit, mat: THREE.Material, cast = true) => {
    const x = new THREE.Mesh(g.merge(), mat);
    x.castShadow = cast;
    x.receiveShadow = true;
    x.frustumCulled = false;
    return x;
  };
  room.add(mesh(shell, placeMaterial(u, { grain: 0.08 }), false), mesh(w, things), mesh(wm, shine), mesh(far, things, false));
  const landing = mesh(stairs, placeMaterial(u, { grain: 0.08 }), false);
  landing.receiveShadow = false;
  room.add(landing);
  group.add(room, mesh(k, things), mesh(m, shine));

  /* The door itself. Its bolt is on the other side. */
  const door = new THREE.Group(),
    dk = new Kit(high),
    dw = D1 - D0 - 0.012;
  for (let i = 0; i < 5; i++)
    dk.box(
      [dw / 5 - 0.004, DH - GAP - 0.01, 0.028],
      (p) =>
        mix('#4b6f6c', '#648a83', 0.5 + 0.5 * Math.sin(p.y * 4 + i * 2)).lerp(
          new THREE.Color('#7a6049'),
          0.5 * smooth(0.55, 1, Math.sin(p.y * 7 + i * 3.1) * Math.sin(i * 1.7 + p.y * 2.3)) + 0.45 * smooth(0.2, 0.02, p.y + DH / 2),
        ),
      { at: [-dw + (i + 0.5) * (dw / 5), GAP + (DH - GAP) / 2, 0], of: 'wood' },
    );
  for (const y of [0.32, 1.0, 1.62])
    for (const z of [0.022, -0.022]) dk.box([dw - 0.03, 0.09, 0.018], '#4a6a66', { at: [-dw / 2, y, z], of: 'wood' });
  const planks = mesh(dk, things, false);
  const bolt = new Kit(high).of('metal'),
    rod = new Kit(high).of('metal'),
    by = 1.12,
    bz = -0.045;
  bolt.box([0.2, 0.05, 0.006], '#6f655a', { at: [-dw + 0.13, by, bz + 0.012] });
  for (const x of [0.06, 0.18]) bolt.ring(0.017, 0.0048, '#8d857a', { at: [-dw + x, by, bz], turn: [0, 90, 0] });
  for (const x of [0.045, 0.215]) for (const y of [-0.017, 0.017]) bolt.ball(0.0045, '#3a3530', { at: [-dw + x, by + y, bz + 0.007] });
  bolt.box([0.05, 0.12, 0.012], '#4a4038', { at: [-dw + 0.11, by - 0.2, -0.036] });
  bolt.pipe(
    [
      [-dw + 0.11, by - 0.15, -0.04],
      [-dw + 0.11, by - 0.17, -0.085],
      [-dw + 0.11, by - 0.23, -0.085],
      [-dw + 0.11, by - 0.25, -0.04],
    ],
    0.007,
    '#8d857a',
    12,
  );
  rod.rod([-0.17, 0, 0], [0.15, 0, 0], 0.0105, '#b3aa9c');
  rod.rod([0.09, 0, 0], [0.09, 0.0, -0.05], 0.007, '#b3aa9c');
  rod.ball(0.014, '#c3b9a8', { at: [0.09, 0, -0.054] });
  const slide = mesh(rod, shine, false);
  slide.position.set(-dw + 0.1, by, bz);
  door.add(planks, mesh(bolt, shine, false), slide);
  door.position.set(D1 - 0.004, 0, Z0 - 0.02);
  room.add(door);
  const catchKit = new Kit(high).of('metal');
  catchKit
    .box([0.05, 0.07, 0.006], '#6f655a', { at: [D0 - 0.035, by, Z0 - 0.084] })
    .ring(0.017, 0.005, '#8d857a', { at: [D0 - 0.035, by, Z0 + bz - 0.022 - 0.02], turn: [0, 90, 0] });
  room.add(mesh(catchKit, shine, false));

  /* Light: a tube in the room, a bulb on the stair, and what comes in under the door. */
  const warm = (c: string) => new THREE.MeshBasicMaterial({ color: c, transparent: true });
  const tube = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.5, 4, 10).rotateZ(Math.PI / 2), warm('#fff2cf'));
  tube.position.set(0.3, 1.98, Z0 + 0.045);
  const holder = new Kit(high);
  holder.box([0.62, 0.035, 0.03], '#cfc8b4', { at: [0.3, 2.0, Z0 + 0.015] });
  room.add(tube, mesh(holder, things, false));
  const halo = (at: P3, size: number, color: string, power: number) => {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: dot(),
        color,
        transparent: true,
        opacity: power,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    s.position.set(...at);
    s.scale.set(size, size, 1);
    room.add(s);
    return s;
  };
  const tubeHalo = halo([0.3, 1.97, Z0 + 0.09], 0.9, '#ffe2a8', 0.32);
  tubeHalo.scale.x = 1.5;
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.03, 14, 10), warm('#ffeec2'));
  bulb.position.set(0.75, 1.95, LZ + 0.22);
  room.add(bulb);
  const bulbHalo = halo([0.75, 1.95, LZ + 0.27], 0.8, '#ffcf82', 0.5);
  const strip = lightMaterial(true),
    pool = lightMaterial(false);
  const slit = new THREE.Mesh(new THREE.PlaneGeometry(D1 - D0 - 0.01, GAP + 0.006), strip);
  slit.position.set(DM, (GAP + 0.006) / 2, Z0 - 0.034);
  const spill = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.35).rotateX(-Math.PI / 2), pool);
  spill.position.set(DM, 0.0045, Z0 - 0.03 + 0.675);
  spill.renderOrder = 3;
  room.add(slit, spill);

  /* A pouch with papers and a little money, only there when it is spoken of. */
  const pk = new Kit(high);
  pk.soft([0.2, 0.03, 0.15], 0.012, '#7d8f86', { of: 'cloth' })
    .box([0.165, 0.005, 0.12], '#efe9d8', { at: [0.02, 0.019, -0.012], turn: [0, 5, 0], of: 'plain' })
    .box([0.15, 0.004, 0.11], '#dfe6dc', { at: [0.03, 0.0235, -0.02], turn: [0, -4, 0], of: 'plain' });
  for (let i = 0; i < 3; i++)
    pk.box([0.1, 0.0025, 0.045], ['#c98d72', '#8fae8d', '#c98d72'][i]!, {
      at: [-0.02, 0.027 + i * 0.003, 0.035],
      turn: [0, 12 + i * 5, 0],
      of: 'plain',
    });
  for (let i = 0; i < 4; i++)
    pk.box([0.1 - (i % 2) * 0.03, 0.0008, 0.003], '#7f857f', { at: [0.03, 0.026, -0.055 + i * 0.014], turn: [0, -4, 0], of: 'plain' });
  const pouch = mesh(pk, things);
  pouch.position.set(0.335, BED + 0.018, 0.075);
  pouch.rotation.set(0.02, -0.25, 0);
  pouch.visible = false;
  group.add(pouch);

  /* Evening over the roofs. */
  const dome = sky(u, { top: '#2b3a5e', low: '#8a6f7c', glow: '#d98a5c', sun: new THREE.Vector3(-1, 0.05, 0.25), cloud: 0.5 });
  const town = city(u, {
    high,
    night: true,
    seed: 11,
    count: high ? 14 : 8,
    base: -5,
    at: (i, f) => {
      const row = i < 6 ? 0 : 1,
        a = -0.8 + ((i % 7) / 6) * 1.6 + f() * 0.1,
        d = row ? 24 + f() * 12 : 9 + f() * 4;
      return {
        x: -Math.cos(a) * d,
        z: 0.3 + Math.sin(a) * d,
        turn: a + (f() - 0.5) * 0.4,
        w: 4 + f() * 2.5,
        h: row ? 9 + f() * 7 : 5 + f() * 4,
      };
    },
  });
  group.add(dome, town);

  let ajar = 0,
    foot = -1,
    lit = 0,
    was = false;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'salma', at: [0, 0, 0], turn: 0, pose: 'tired' },
      // The neighbour twice: outside on the landing, and later beside her. A scene shows one of the two.
      { id: 'near', who: 'jamila', at: [0.64, 0, 0.04], turn: -14, pose: 'offerRight' },
      { id: 'out', who: 'jamila', at: [1.36, 0, Z0 - 0.62], turn: -34, pose: 'wonder' },
    ],
    light: { sun: '#ffe2b6', sunAt: [-1.9, 3.0, 2.7], sunPower: 1.9, sky: '#93a4c4', ground: '#5a4c48', fill: 1.0, air: 0.75 },
    shots: {
      wide: { target: [0.34, 0.95, -0.15], dir: [-0.1, 0.16, 1], radius: 1.1, fov: 58, tall: [0.42, 0.95, -0.2] },
      hear: { target: [0.36, 1.0, -0.06], dir: [-0.62, 0.1, 1], radius: 0.72, fov: 46, tall: [0.34, 0.98, -0.06] },
      steps: { target: [1.3, 0.3, -0.95], dir: [-0.12, 0.42, 1], radius: 0.56, fov: 42 },
      face: { target: [0, 1.15, 0.06], dir: [0.4, 0.02, 1], radius: 0.26, fov: 34 },
      chest: { target: [0, 0.94, 0.06], dir: [0.3, 0.06, 1], radius: 0.34, fov: 36 },
      touch: { target: [0.36, 0.82, -0.2], dir: [0.02, 0.3, 1], radius: 1.08, fov: 54, tall: [0.36, 0.6, -0.2] },
      table: { target: [-0.6, 0.72, 0.28], dir: [0.18, 0.62, 1], radius: 0.36, fov: 38 },
      tin: { target: [-0.84, 0.65, 0.18], dir: [0.12, 1.25, 1], radius: 0.13, fov: 34 },
      empty: { target: [-0.64, 0.62, 0.39], dir: [-0.12, 1.3, 1], radius: 0.16, fov: 34 },
      latch: { target: [D0 + 0.06, 1.1, Z0 - 0.06], dir: [-0.42, 0.14, -1], radius: 0.24, fov: 36 },
      landing: { target: [1.3, 1.02, Z0 - 0.55], dir: [-1, 0.08, -0.14], radius: 0.86, fov: 50, tall: [1.36, 1.0, Z0 - 0.5] },
      outside: { target: [1.34, 1.32, Z0 - 0.56], dir: [-0.95, 0.03, 0.12], radius: 0.36, fov: 36 },
      pair: { target: [0.32, 0.93, 0.05], dir: [-0.12, 0.1, 1], radius: 0.6, fov: 42 },
      near: { target: [0.62, 1.1, 0.08], dir: [-0.45, 0.04, 1], radius: 0.3, fov: 36 },
      door: { target: [0.6, 1.0, -0.16], dir: [-0.42, 0.12, 1], radius: 0.86, fov: 52, tall: [0.62, 1.0, -0.16] },
      lap: { target: [0.33, 0.52, 0.1], dir: [0, 1.25, 1], radius: 0.3, fov: 40 },
    },
    marks: {
      door: [D0 + 0.06, 1.12, Z0 + 0.02],
      tin: [TIN[0], TIN[1] + 0.09, TIN[2]],
      empty: [EMPTY[0], EMPTY[1] + 0.01, EMPTY[2]],
      steps: [DM, -4, Z0],
      packet: [0.34, -4, -0.03],
      near: [0.64, 1.0, 0.12],
      'hot-neck': [0, 1.2, -0.02],
      lap: [0, 0.66, 0.28],
    },
    // Every wall and the roof come closer together, as if the room itself held its breath.
    warp: (s) => [1 - 0.2 * s, 1 - 0.25 * s, 1 - 0.2 * s],
    update(t, dt, moving, stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.85 * u.uDim.value;
      room.scale.fromArray(this.warp!(stretch));
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      // It is open only while someone who believes her is with her.
      ajar = to(ajar, s.away.includes('near') ? 0 : 1, 1.3);
      door.rotation.y = -1.12 * smooth(0.25, 1, ajar);
      slide.position.x = -dw + 0.1 + 0.075 * smooth(0, 0.3, ajar);
      // Feet come from the stair, stop before the door, and go on.
      const here = s.glow.includes('steps');
      if (here && !was) foot = still ? 0 : 1;
      if (still) foot = here ? 0 : -1;
      else foot = here ? Math.max(0, foot - dt * 0.42) : Math.max(-1, foot - dt * 0.5);
      was = here;
      lit = to(lit, here ? 1 : 0.55, 3);
      const tread = moving && foot !== 0 ? Math.sin(t * 6.2) : 0;
      for (const q of [strip, pool]) {
        q.uniforms.uFoot!.value = foot * 0.8;
        q.uniforms.uTread!.value = tread;
        q.uniforms.uOn!.value = (0.45 + 0.55 * lit) * dim * (1 - 0.35 * u.uMood.value);
        q.uniforms.uOpen!.value = ajar;
        q.uniforms.uSeen!.value = foot > -1 ? 1 : 0;
      }
      for (const [q, o] of [
        [tubeHalo, 0.32],
        [bulbHalo, 0.5],
      ] as const)
        q.material.opacity = o * dim * (1 - 0.3 * u.uMood.value);
      (tube.material as THREE.MeshBasicMaterial).opacity = (bulb.material as THREE.MeshBasicMaterial).opacity = dim;
      pouch.visible = s.glow.includes('packet');
    },
  };
};

/** A printed table cloth, pale from years of light. Where the phone always lay the print is still as it was bought. */
function oilcloth(u: Parameters<typeof placeMaterial>[0], ex: number, ey: number) {
  const c = document.createElement('canvas');
  c.width = 1100;
  c.height = 980;
  const g = c.getContext('2d')!;
  const print = (paper: string, line: string, petal: string, heart: string) => {
    g.fillStyle = paper;
    g.fillRect(0, 0, 1100, 980);
    g.strokeStyle = line;
    g.lineWidth = 5;
    for (let i = -10; i < 22; i++) {
      g.beginPath();
      g.moveTo(i * 110, 0);
      g.lineTo(i * 110 + 980, 980);
      g.moveTo(i * 110, 0);
      g.lineTo(i * 110 - 980, 980);
      g.stroke();
    }
    for (let y = 0; y < 19; y++)
      for (let x = 0; x < 11; x++) {
        const px = x * 110 + (y % 2) * 55,
          py = y * 55;
        if ((x + y) % 2) continue;
        g.fillStyle = petal;
        for (let i = 0; i < 5; i++) {
          const a = i * 1.2566 - 1.57;
          g.beginPath();
          g.ellipse(px + Math.cos(a) * 11, py + Math.sin(a) * 11, 10, 7, a, 0, 7);
          g.fill();
        }
        g.fillStyle = heart;
        g.beginPath();
        g.arc(px, py, 6, 0, 7);
        g.fill();
      }
  };
  print('#c6c0a8', '#b3b09a', '#bb9d8c', '#b7a274');
  g.save();
  g.translate(ex * 1100, ey * 980);
  g.rotate(-0.244);
  g.beginPath();
  g.roundRect(-78, -156, 156, 312, 22);
  g.lineWidth = 7;
  g.strokeStyle = 'rgba(112,104,84,.55)';
  g.stroke();
  g.clip();
  g.rotate(0.244);
  g.translate(-ex * 1100, -ey * 980);
  print('#dcdcc0', '#86a598', '#c04a42', '#dfae40');
  g.restore();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  const geo = new THREE.PlaneGeometry(0.55, 0.49).rotateX(-Math.PI / 2);
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(12).fill(1), 3));
  geo.setAttribute('grain', new THREE.BufferAttribute(new Float32Array(16), 4));
  return new THREE.Mesh(geo, placeMaterial(u, { map: t, grain: 0, roughness: 0.6 }));
}
function dot() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!,
    q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  q.addColorStop(0, 'rgba(255,255,255,.9)');
  q.addColorStop(0.35, 'rgba(255,255,255,.34)');
  q.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = q;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
/** Light of the stair: as a thin line under the door, or spread on the floor. Two feet take some of it away. */
function lightMaterial(line: boolean) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: line ? THREE.NormalBlending : THREE.AdditiveBlending,
    uniforms: { uFoot: { value: -1 }, uTread: { value: 0 }, uOn: { value: 1 }, uOpen: { value: 0 }, uSeen: { value: 0 } },
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform float uFoot, uTread, uOn, uOpen, uSeen; varying vec3 vP;
      void main(){ float d = ${line ? '0.' : 'vP.z + .675'}, half_ = .35 + d * .14, soft = .012 + d * .13, x = vP.x;
        float feet = 0.; for (int i = 0; i < 2; i++) { float s = i == 0 ? -1. : 1., c = uFoot + s * .085 + .03 * s * uTread, w = .043 + d * .05; feet = max(feet, 1. - smoothstep(w - soft * .5, w + soft, abs(x - c * (1. + d * .1)))); }
        feet *= uSeen;
        ${
          line
            ? 'vec3 c = mix(vec3(1., .82, .5), vec3(.07, .05, .04), feet * .96); gl_FragColor = vec4(c * uOn, 1.);'
            : `float side = 1. - smoothstep(half_ - soft, half_ + soft, abs(x)); float a = side * (.95 * exp(-d * 3.4) + .1 * exp(-d * 1.1)) * (1. - feet * .93);
        // Ajar, a leaning band of light falls in through the opening.
        float lean = x + .36 - d * .28, band = smoothstep(-.03 - d * .1, .03 + d * .06, lean) * (1. - smoothstep(.24, .34 + d * .16, lean)); a = max(a, uOpen * band * .62 * exp(-d * .9)); a *= smoothstep(1.34, 1.0, d);
        gl_FragColor = vec4(vec3(1., .76, .42) * a * uOn * .75, a);`
        }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}
