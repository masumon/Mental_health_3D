import * as THREE from 'three';
import { Kit, board, mix, palm, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { fields, sky } from './outside';
import { calendar, care, height, prints } from './prints';
import type { PlaceMaker } from './types';

const X0 = -1.7,
  X1 = 2.3,
  Z0 = -1.6,
  Z1 = 2.75,
  H = 2.7;

/** A doctor's room in an upazila hospital: plain, light, much used, nothing to be afraid of. Its door opens on the corridor where people wait. */
export const chamber: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(4),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  // Mosaic floor, painted walls.
  k.add(
    new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 40, 40).rotateX(-Math.PI / 2),
    (p) => mix('#b9b0a2', (Math.floor(p.x * 2.5) + Math.floor(p.z * 2.5)) % 2 ? '#aaa091' : '#c3bbae', 0.8),
    { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2] },
  );
  const paint = (p: THREE.Vector3) =>
    p.y < 1.02 ? new THREE.Color('#8fb0ab') : p.y < 1.05 ? new THREE.Color('#6f918d') : mix('#e9e3d3', '#d8d0bd', smooth(1.6, 2.7, p.y));
  const wall = (w: number, h: number, at: P3, turn: number) =>
    k.add(new THREE.PlaneGeometry(w, h, 8, Math.max(2, Math.round(h * 40))), paint, { at, turn: [0, turn, 0] });
  // Window side (right of the patient): two panes with a grille.
  const wz0 = 0.1,
    wz1 = 1.7,
    wy0 = 0.9,
    wy1 = 2.05;
  wall(wz0 - Z0, H, [X0, H / 2, (Z0 + wz0) / 2], 90);
  wall(Z1 - wz1, H, [X0, H / 2, (wz1 + Z1) / 2], 90);
  wall(wz1 - wz0, wy0, [X0, wy0 / 2, (wz0 + wz1) / 2], 90);
  wall(wz1 - wz0, H - wy1, [X0, (H + wy1) / 2, (wz0 + wz1) / 2], 90);
  k.box([0.1, 0.05, wz1 - wz0 + 0.1], '#cfc6b2', { at: [X0, wy0, (wz0 + wz1) / 2] })
    .box([0.05, wy1 - wy0, 0.05], '#7c5d42', { at: [X0, (wy0 + wy1) / 2, wz0] })
    .box([0.05, wy1 - wy0, 0.05], '#7c5d42', { at: [X0, (wy0 + wy1) / 2, wz1] })
    .box([0.05, wy1 - wy0, 0.05], '#7c5d42', { at: [X0, (wy0 + wy1) / 2, (wz0 + wz1) / 2] })
    .box([0.05, 0.05, wz1 - wz0], '#7c5d42', { at: [X0, wy1, (wz0 + wz1) / 2] });
  // A painted grille of squares and rings, as on most houses here; plain upright bars would look like a cell.
  const cream = '#efe8d6',
    gw = (wz1 - wz0) / 8,
    gh = (wy1 - wy0) / 5;
  for (let i = 1; i < 8; i++) if (i !== 4) m.rod([X0, wy0, wz0 + i * gw], [X0, wy1, wz0 + i * gw], 0.006, cream);
  for (let i = 1; i < 5; i++) m.rod([X0, wy0 + i * gh, wz0], [X0, wy0 + i * gh, wz1], 0.006, cream);
  for (let i = 0; i < 8; i++)
    for (const j of [0, 2, 4])
      if ((i + j / 2) % 2 === 0)
        m.ring(gw * 0.42, 0.0055, cream, { at: [X0, wy0 + (j + 0.5) * gh, wz0 + (i + 0.5) * gw], turn: [0, 90, 0] });
  // Curtain pushed aside.
  for (const [z, w] of [
    [wz0 - 0.02, 0.34],
    [wz1 + 0.02, -0.34],
  ] as const) {
    const rows: P3[][] = [];
    for (let i = 0; i <= 10; i++)
      rows.push(
        Array.from(
          { length: 25 },
          (_, j) =>
            [
              X0 + 0.07 + 0.025 * Math.sin(j * 1.35),
              wy1 + 0.12 - i * 0.145,
              z + ((w * j) / 24) * (1 - 0.12 * Math.sin((i / 10) * Math.PI)),
            ] as P3,
        ),
      );
    k.sheet(rows, '#d9a86a');
  }
  m.rod([X0 + 0.07, wy1 + 0.13, wz0 - 0.3], [X0 + 0.07, wy1 + 0.13, wz1 + 0.3], 0.012, '#9a8f7c');
  wall(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z1], 180);
  wall(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z0], 0);
  // Door on the other side, standing open.
  const dz0 = -0.95,
    dz1 = 0.0,
    dh = 2.05;
  wall(dz0 - Z0, H, [X1, H / 2, (Z0 + dz0) / 2], -90);
  wall(Z1 - dz1, H, [X1, H / 2, (dz1 + Z1) / 2], -90);
  wall(dz1 - dz0, H - dh, [X1, (H + dh) / 2, (dz0 + dz1) / 2], -90);
  for (const z of [dz0, dz1]) k.box([0.12, dh, 0.06], '#7c5d42', { at: [X1, dh / 2, z] });
  k.box([0.12, 0.06, dz1 - dz0], '#7c5d42', { at: [X1, dh, (dz0 + dz1) / 2] });
  // The leaf stands open into the room, painted long ago and worn where hands push it.
  const leaf = new Kit(high);
  leaf.box(
    [0.86, dh - 0.05, 0.038],
    (p) => new THREE.Color(Math.abs(Math.abs(p.y) - 0.48) < 0.38 && Math.abs(p.x) < 0.3 ? '#a9825b' : '#94704c'),
    { of: 'wood' },
  );
  for (const y of [-0.48, 0.48]) for (const s of [-1, 1]) leaf.box([0.6, 0.76, 0.006], '#a9825b', { at: [0, y, s * 0.021], of: 'wood' });
  k.add(leaf.merge(), null, { at: [X1 - 0.42, dh / 2, dz0 - 0.045], turn: [0, -6, 0] });
  m.box([0.11, 0.018, 0.02], '#b9bdb8', { at: [X1 - 0.76, 1.02, dz0 + 0.0] }).box([0.03, 0.16, 0.008], '#b9bdb8', {
    at: [X1 - 0.8, 1.02, dz0 - 0.012],
  });
  // The corridor outside: tiled floor, a bench for those who wait, a window at its far side.
  const cx = X1 + 2.1,
    c0 = -4.6,
    c1 = 2.6,
    vz0 = -1.32,
    vz1 = -0.5,
    vy0 = 1.0,
    vy1 = 2.0;
  k.add(
    new THREE.PlaneGeometry(cx - X1 + 0.1, c1 - c0, 29, 96).rotateX(-Math.PI / 2),
    (p) => mix('#cfc8ba', '#ded8cb', (Math.floor((p.x + 5) * 3.33) + Math.floor((p.z + 9) * 3.33)) % 2 ? 0.2 : 0.8),
    { at: [(X1 + cx) / 2, 0.001, (c0 + c1) / 2] },
  );
  k.add(new THREE.PlaneGeometry(cx - X1, c1 - c0).rotateX(Math.PI / 2), '#e9e3d4', { at: [(X1 + cx) / 2, H, (c0 + c1) / 2] });
  const tiled = (p: THREE.Vector3) =>
    p.y < 1.0
      ? mix('#c4d2cc', '#b7c8c2', (Math.floor((p.z + 9) * 5) + Math.floor(p.y * 5)) % 2)
      : p.y < 1.04
        ? new THREE.Color('#7fa09a')
        : mix('#f0e8d4', '#e2d9c3', smooth(1.8, 2.7, p.y));
  const far1 = (z0: number, z1: number, y0: number, y1: number) =>
    k.add(
      new THREE.PlaneGeometry(z1 - z0, y1 - y0, Math.max(1, Math.round((z1 - z0) * 20)), Math.max(1, Math.round((y1 - y0) * 40))),
      tiled,
      { at: [cx, (y0 + y1) / 2, (z0 + z1) / 2], turn: [0, -90, 0], of: 'plaster' },
    );
  far1(c0, vz0, 0, H);
  far1(vz1, c1, 0, H);
  far1(vz0, vz1, 0, vy0);
  far1(vz0, vz1, vy1, H);
  for (const z of [vz0, vz1]) k.box([0.1, vy1 - vy0, 0.05], '#7c5d42', { at: [cx, (vy0 + vy1) / 2, z] });
  for (const y of [vy0, vy1]) k.box([0.12, 0.05, vz1 - vz0 + 0.05], '#7c5d42', { at: [cx, y, (vz0 + vz1) / 2] });
  for (let i = 1; i < 4; i++)
    m.rod([cx, vy0 + i * 0.25, vz0], [cx, vy0 + i * 0.25, vz1], 0.006, cream).rod(
      [cx, vy0, vz0 + i * 0.205],
      [cx, vy1, vz0 + i * 0.205],
      0.006,
      cream,
    );
  const maroon = (p: THREE.Vector3) => mix('#7a3b2c', '#96503a', 0.5 + 0.5 * Math.sin(p.y * 40 + p.x * 34));
  for (let i = 0; i < 4; i++) k.soft([0.085, 0.025, 1.7], 0.008, maroon, { at: [cx - 0.44 + i * 0.1, 0.44, -2.3], of: 'wood' });
  for (let i = 0; i < 2; i++) k.soft([0.025, 0.11, 1.7], 0.008, maroon, { at: [cx - 0.08, 0.62 + i * 0.16, -2.3], of: 'wood' });
  for (const z of [-3.05, -1.55]) {
    k.box([0.05, 0.43, 0.05], '#6b3427', { at: [cx - 0.42, 0.215, z] })
      .box([0.05, 0.86, 0.05], '#6b3427', { at: [cx - 0.05, 0.43, z] })
      .box([0.4, 0.05, 0.05], '#6b3427', { at: [cx - 0.24, 0.41, z] });
  }
  // Someone has left a cloth bag and an umbrella there for a moment.
  k.soft([0.16, 0.22, 0.26], 0.05, '#c9803f', { at: [cx - 0.26, 0.565, -1.86], turn: [0, 8, 0] }).pipe(
    [
      [cx - 0.26, 0.66, -1.96],
      [cx - 0.27, 0.76, -1.92],
      [cx - 0.26, 0.76, -1.8],
      [cx - 0.26, 0.66, -1.76],
    ],
    0.008,
    '#a5642d',
    12,
  );
  k.rod([cx - 0.5, 0.02, -1.5], [cx - 0.2, 0.7, -1.47], 0.022, '#2f4a5c', 0.012);
  k.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(Math.PI / 2), '#e6e0d2', { at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2] });
  // Desk with a glass top, papers, a small plant and the blood pressure set.
  const wood = (p: THREE.Vector3) => mix('#8a6446', '#a67d58', 0.5 + 0.5 * Math.sin(p.z * 60 + Math.sin(p.x * 5) * 2));
  k.soft([1.5, 0.045, 0.72], 0.012, wood, { at: [0.3, 0.735, 0.86] }).box([1.36, 0.5, 0.03], wood, { at: [0.3, 0.46, 0.72] });
  for (const x of [-0.42, 1.02]) k.box([0.05, 0.72, 0.62], '#74533a', { at: [x, 0.36, 0.87] });
  k.box([0.21, 0.004, 0.29], '#f4efe3', { at: [0.02, 0.761, 0.98], turn: [0, 8, 0] })
    .box([0.2, 0.03, 0.27], '#4f7f8c', { at: [0.82, 0.775, 0.98], turn: [0, -12, 0] })
    .box([0.19, 0.025, 0.25], '#c98a58', { at: [0.83, 0.802, 0.98], turn: [0, -4, 0] });
  for (let i = 0; i < 9; i++)
    k.box([0.15 - (i === 8 ? 0.06 : 0), 0.0015, 0.004], '#7d8790', {
      at: [0.02 + (i === 8 ? -0.03 : 0), 0.764, 0.88 + i * 0.022],
      turn: [0, 8, 0],
    });
  k.turned(
    [
      [0, 0],
      [0.05, 0],
      [0.065, 0.09],
      [0.06, 0.09],
      [0.045, 0.06],
    ],
    '#b86f4c',
    { at: [0.95, 0.758, 0.68] },
  );
  for (let i = 0; i < 9; i++) {
    const a = i * 0.7,
      d = 0.05 + (i % 3) * 0.02;
    k.sheet(
      [
        [-1, 0, 1].map(
          (s) => [0.95 + Math.cos(a) * 0.01 - Math.sin(a) * s * 0.004, 0.83, 0.68 + Math.sin(a) * 0.01 + Math.cos(a) * s * 0.004] as P3,
        ),
        [-1, 0, 1].map(
          (s) =>
            [
              0.95 + Math.cos(a) * d - Math.sin(a) * s * 0.016,
              0.93 + (i % 3) * 0.03,
              0.68 + Math.sin(a) * d + Math.cos(a) * s * 0.016,
            ] as P3,
        ),
        [-1, 0, 1].map(() => [0.95 + Math.cos(a) * d * 1.9, 0.94 + (i % 3) * 0.03, 0.68 + Math.sin(a) * d * 1.9] as P3),
      ],
      i % 2 ? '#5f8f52' : '#79a55f',
    );
  }
  k.soft([0.1, 0.26, 0.06], 0.012, '#7f8b8d', { at: [-0.3, 0.89, 0.72], turn: [-14, 20, 0] }).box([0.05, 0.2, 0.004], '#e9e6da', {
    at: [-0.29, 0.89, 0.686],
    turn: [-14, 20, 0],
  });
  k.pipe(
    [
      [-0.27, 0.8, 0.72],
      [-0.2, 0.775, 0.78],
      [-0.24, 0.772, 0.9],
      [-0.33, 0.785, 0.96],
    ],
    0.007,
    '#2f3436',
  ).ball(0.03, '#2f3436', { at: [-0.34, 0.785, 0.98], scale: [1, 0.8, 1.4] });
  // What a working day leaves on a desk: a box of tissues in reach of whoever weeps, pens, a stethoscope, tea, water.
  k.soft([0.17, 0.05, 0.1], 0.006, '#7da3a4', { at: [-0.2, 0.783, 0.57], turn: [0, 7, 0], of: 'plain' }).sheet(
    [
      [-1, -0.4, 0.3, 1].map((s) => [-0.2 + s * 0.03, 0.806, 0.57 + 0.006 * s] as P3),
      [-1, -0.4, 0.3, 1].map((s, i) => [-0.2 + s * 0.036, 0.832 + (i % 2) * 0.012, 0.57 + (i % 2 ? 0.012 : -0.01)] as P3),
      [-1, -0.4, 0.3, 1].map((s, i) => [-0.195 + s * 0.026, 0.858 + (i % 3) * 0.008, 0.572 + (i % 2 ? 0.02 : -0.012)] as P3),
    ],
    '#fbf8ef',
  );
  k.turned(
    [
      [0, 0],
      [0.033, 0],
      [0.036, 0.095],
      [0.032, 0.095],
      [0.03, 0.01],
    ],
    '#c26a48',
    { at: [0.66, 0.758, 0.7] },
  );
  for (let i = 0; i < 4; i++)
    k.rod(
      [0.66 + (i - 1.5) * 0.008, 0.77, 0.7],
      [0.66 + (i - 1.5) * 0.02, 0.9 + (i % 2) * 0.015, 0.7 + ((i % 3) - 1) * 0.018],
      0.0042,
      ['#27506b', '#a3362c', '#2b2f33', '#d2a53f'][i]!,
    );
  k.pipe(
    [
      [0.36, 0.768, 0.86],
      [0.27, 0.768, 0.9],
      [0.24, 0.768, 0.99],
      [0.33, 0.768, 1.03],
      [0.43, 0.768, 0.98],
      [0.44, 0.768, 0.88],
      [0.52, 0.768, 0.82],
    ],
    0.0065,
    '#2c3a44',
    36,
  )
    .pipe(
      [
        [0.36, 0.768, 0.86],
        [0.31, 0.772, 0.8],
        [0.25, 0.776, 0.78],
      ],
      0.004,
      '#aab0b0',
      10,
    )
    .pipe(
      [
        [0.36, 0.768, 0.86],
        [0.37, 0.772, 0.79],
        [0.33, 0.776, 0.74],
      ],
      0.004,
      '#aab0b0',
      10,
    );
  m.add(new THREE.CylinderGeometry(0.022, 0.024, 0.014, 18), '#c3c7c4', { at: [0.53, 0.768, 0.815] });
  k.turned(
    [
      [0, 0],
      [0.062, 0.003],
      [0.066, 0.011],
      [0.03, 0.006],
      [0, 0.006],
    ],
    '#f3eee2',
    { at: [0.63, 0.758, 0.93] },
  )
    .turned(
      [
        [0.018, 0.007],
        [0.03, 0.02],
        [0.037, 0.06],
        [0.034, 0.06],
        [0.027, 0.045],
        [0, 0.045],
      ],
      '#f3eee2',
      { at: [0.63, 0.758, 0.93] },
    )
    .add(new THREE.CircleGeometry(0.031, 16).rotateX(-Math.PI / 2), '#9a5f38', { at: [0.63, 0.809, 0.93], of: 'plain' });
  m.turned(
    [
      [0, 0],
      [0.03, 0],
      [0.037, 0.12],
      [0.034, 0.12],
      [0.028, 0.01],
    ],
    '#c6cbc8',
    { at: [-0.36, 0.758, 1.12] },
  );
  // A steel cupboard for the registers, a bin, a tube light, the switches by the door.
  const steel = '#8d9f94';
  k.box([0.42, 1.72, 0.8], steel, { at: [X0 + 0.22, 0.88, Z0 + 0.43], of: 'plain' });
  for (const s of [-1, 1])
    k.box([0.008, 1.6, 0.375], '#98aa9f', { at: [X0 + 0.434, 0.89, Z0 + 0.43 + s * 0.194], of: 'plain' }).box(
      [0.014, 0.12, 0.014],
      '#d3d6d0',
      { at: [X0 + 0.442, 0.95, Z0 + 0.43 + s * 0.035], of: 'plain' },
    );
  for (let i = 0; i < 5; i++)
    k.box([0.27, 0.045, 0.2], ['#a34a3c', '#3f6f78', '#a34a3c', '#c9a45a', '#5f7f58'][i]!, {
      at: [X0 + 0.2 + (i % 2) * 0.015, 1.765 + i * 0.046, Z0 + 0.3],
      turn: [0, i * 5 - 9, 0],
      of: 'plain',
    });
  k.turned(
    [
      [0, 0],
      [0.11, 0],
      [0.14, 0.3],
      [0.135, 0.3],
      [0.1, 0.02],
    ],
    '#4d86a6',
    { at: [-0.74, 0, 1.02] },
  );
  k.box([1.0, 0.05, 0.035], '#e4e0d4', { at: [0.55, 2.36, Z0 + 0.02], of: 'plain' }).rod(
    [0.09, 2.36, Z0 + 0.06],
    [1.01, 2.36, Z0 + 0.06],
    0.014,
    '#fbfaf2',
  );
  k.box([0.014, 0.12, 0.2], '#efeadc', { at: [X1 - 0.008, 1.32, 0.22], of: 'plain' });
  for (let i = 0; i < 3; i++) k.box([0.012, 0.035, 0.02], '#4a4f50', { at: [X1 - 0.02, 1.32, 0.16 + i * 0.055], of: 'plain' });
  k.box([0.012, H - 1.38, 0.022], '#ded7c6', { at: [X1 - 0.006, (H + 1.38) / 2, 0.22], of: 'plain' });
  // Chairs: two for the visitors, one for the doctor.
  const chair = (x: number, z: number, turn: number, c: string) => {
    const g = new Kit(high);
    g.soft([0.44, 0.06, 0.42], 0.025, c, { at: [0, 0.375, 0] }).soft([0.42, 0.42, 0.05], 0.025, c, {
      at: [0, 0.76, -0.225],
      turn: [-7, 0, 0],
    });
    for (const s of [-0.19, 0.19]) {
      g.rod([s, 0, 0.18], [s, 0.36, 0.17], 0.015, '#6d5138');
      g.rod([s, 0, -0.2], [s, 0.6, -0.21], 0.015, '#6d5138');
    }
    k.add(g.merge(), null, { at: [x, 0, z], turn: [0, turn, 0] });
  };
  chair(0, 0, 0, '#5b8a86');
  chair(0.66, 0, 0, '#5b8a86');
  chair(0.3, 1.72, 180, '#4f6f80');
  // Examination bed behind a folding screen, a shelf, wall clock, calendar.
  k.soft([0.7, 0.1, 1.7], 0.03, '#4f7f8c', { at: [1.85, 0.62, 1.7] }).soft([0.6, 0.08, 0.3], 0.03, '#efe9da', { at: [1.85, 0.7, 2.35] });
  for (const x of [1.55, 2.15]) for (const z of [0.95, 2.45]) m.rod([x, 0, z], [x, 0.58, z], 0.018, '#c9ccc7');
  for (let p = 0; p < 1; p++) {
    const rows: P3[][] = [];
    for (let i = 0; i <= 1; i++)
      rows.push(
        Array.from(
          { length: 21 },
          (_, j) => [1.5 - p * 0.03 + 0.02 * Math.sin(j * 1.6), 1.62 - i * 1.35, 1.75 + p * 0.0 + j * 0.036] as P3,
        ),
      );
    k.sheet(rows, '#b9d1c9');
  }
  k.box([1.0, 0.03, 0.22], '#8a6446', { at: [-0.75, 1.62, Z1 - 0.12] });
  for (let i = 0; i < 13; i++)
    k.box([0.035 + (i % 3) * 0.008, 0.2 + (i % 4) * 0.022, 0.15], ['#8c4f45', '#3f6f78', '#c9a45a', '#5f7f58', '#d9cdb2'][i % 5]!, {
      at: [-1.18 + i * 0.053, 1.74 + (i % 4) * 0.011, Z1 - 0.12],
    });
  k.add(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 28).rotateX(Math.PI / 2), '#f2ecdc', { at: [0.95, 2.05, Z1 - 0.02] })
    .ring(0.15, 0.012, '#6d5138', { at: [0.95, 2.05, Z1 - 0.03] })
    .box([0.008, 0.1, 0.004], '#2f3436', { at: [0.95, 2.09, Z1 - 0.04] })
    .box([0.07, 0.008, 0.004], '#2f3436', { at: [0.92, 2.05, Z1 - 0.04] });
  const body = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.04 })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0 }));
  for (const x of [body, metal]) {
    x.castShadow = x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }
  const plate = board('মনের কথাও শরীরের কথা', 0.95, 0.24, '#33595f', '#f1e8d2', u);
  plate.position.set(0.15, 1.98, Z1 - 0.015);
  plate.rotation.y = Math.PI;
  group.add(plate);
  // What hangs on the walls: nothing right behind a head in the close views, and nothing that names a sickness.
  group.add(
    prints(
      [
        { size: [0.36, 0.52], at: [0.56, 1.66, Z0 + 0.012], draw: calendar },
        { size: [0.42, 0.58], at: [-0.42, 1.72, Z0 + 0.012], draw: care('একা নন, আমরা আছি') },
        { size: [0.13, 1.2], at: [1.24, 1.3, Z1 - 0.012], turn: 180, draw: height(70, 190) },
        { size: [0.6, 0.8], at: [cx - 0.012, 1.62, -2.05], turn: -90, draw: care('মনের কথাও ডাক্তারকে বলুন', '#f2e6cc', '#8a4a35') },
      ],
      u,
    ),
  );
  const far = new Kit(high);
  for (let i = 0; i < 9; i++) {
    const a = -0.6 + r() * 1.2,
      d = 7 + r() * 16;
    (i % 2 ? palm : tree)(far, [-Math.cos(a) * d, -0.4, 0.9 + Math.sin(a) * d], 4.5 + r() * 2.5, r);
  }
  for (let i = 0; i < 4; i++) tree(far, [7 + r() * 10, -0.2, -0.5 + (r() - 0.5) * 8], 4 + r() * 2, r);
  const trees = new THREE.Mesh(far.merge(), placeMaterial(u, { roughness: 1, side: THREE.DoubleSide }));
  trees.frustumCulled = false;
  const dome = sky(u, { top: '#7fb0c9', low: '#e6e2cd', glow: '#ffd9a0', sun: new THREE.Vector3(-1, 0.55, 0.3), cloud: 0.8 });
  group.add(trees, dome, fields(u, { from: -75, to: 75, y: -0.42, near: '#66893c', far: '#8d9a48', wet: '#c9c7a6', haze: '#d9d6bd' }));
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'mitu', at: [0, 0, 0], turn: 6, pose: 'sit' },
      { id: 'near', who: 'khala', at: [0.66, 0, 0], turn: -4, pose: 'toRight' },
      { id: 'doctor', who: 'daktar', at: [0.3, 0, 1.72], turn: 190, pose: 'listen' },
    ],
    light: { sun: '#ffe6c2', sunAt: [-4, 3.1, 1.5], sunPower: 4.6, sky: '#e6eded', ground: '#b9a88e', fill: 2.3 },
    shots: {
      // From the side a tall screen cut the patient or the doctor in half. From the corner by the window all three are whole.
      wide: {
        target: [0.3, 0.9, 0.85],
        dir: [1, 0.24, -0.62],
        radius: 1.1,
        fov: 46,
        onTall: { target: [0.3, 0.92, 0.75], dir: [-1.5, 0.75, 1.1], radius: 1.05 },
      },
      talk: {
        target: [0.2, 0.95, 0.88],
        dir: [1, 0.16, -0.12],
        radius: 0.92,
        fov: 60,
        onTall: { target: [0.25, 0.92, 0.75], dir: [-1.5, 0.62, 1.7], radius: 1.05 },
      },
      doctor: { target: [0.3, 1.08, 1.6], dir: [-0.42, 0.08, -1], radius: 0.4, fov: 38 },
      face: { target: [0.02, 1.13, 0.06], dir: [0.62, 0.04, 1], radius: 0.26, fov: 34 },
      pair: { target: [0.32, 0.95, 0.05], dir: [-0.14, 0.14, 1], radius: 0.58, fov: 42 },
      door: { target: [X1 + 0.1, 1.1, -0.42], dir: [-1, 0.04, 0.62], radius: 0.95, fov: 50 },
    },
    marks: { door: [X1, 1.1, -0.47], lap: [0, 0.62, 0.28], near: [0.66, 0.98, 0.1], pressure: [-0.3, 0.9, 0.7], paper: [0.02, 0.77, 0.98] },
    update(t) {
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
    },
  };
};
