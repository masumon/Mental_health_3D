import * as THREE from 'three';
import { Kit, grass, mix, palm, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { softDot } from './ghor';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

/** Two homes cut open at the front like a doll's house. Hers runs to the left of the wall between them, his to the right. */
const BACK = -1.3,
  CUT = 0.86,
  LEFT = -1.62,
  WALL = 0.8,
  HALF = 0.06,
  RIGHT = 2.78,
  TOP = 2.5;
/** Front edge of that wall, the height of its window, and the window's half size along z and up. It runs out to the cut, so that from the front it is a gap between the two. */
const END = 0.64,
  MID = 1.16,
  OPEN = [0.42, 0.48] as const,
  SHUT = [0.05, 0.06] as const;
const TIMBER = '#4d3a2c',
  WOOD = '#8a6242',
  HIS: P3 = [1.52, 0, 0.0],
  DRESS: P3 = [2.03, 0, 0.02],
  TRAY: P3 = [-1.02, 0.46, 0.5];

/**
 * A tin-roofed house in a village in Sylhet on the day the other family comes, and the brick room of the young man.
 * `stretch` 1 is a closed wall between them; as it falls to nothing the window grows and light goes across.
 */
export const kone: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(71),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  const grain = (p: THREE.Vector3) => mix(WOOD, '#a97d55', 0.5 + 0.5 * Math.sin(p.z * 44 + Math.sin(p.x * 6) * 2));
  /* Hers: lime-washed panels in a dark timber frame, as houses there are built, on a raised earth floor. */
  const lime = (p: THREE.Vector3) =>
    mix('#e4dcc6', '#efe8d5', 0.5 + 0.5 * Math.sin(p.x * 2.1 + p.y * 2.9)).lerp(new THREE.Color('#b99f7c'), 0.7 * smooth(0.55, 0.02, p.y));
  const w0 = -0.36,
    w1 = 0.4,
    v0 = 1.02,
    v1 = 1.86,
    lx = (a: number, b: number, y0: number, y1: number) =>
      k.box([b - a, y1 - y0, 0.07], lime, { at: [(a + b) / 2, (y0 + y1) / 2, BACK], of: 'plaster' });
  lx(LEFT, w0, 0, TOP);
  lx(w1, WALL - HALF, 0, TOP);
  lx(w0, w1, 0, v0);
  lx(w0, w1, v1, TOP);
  const post = (x: number, z = BACK + 0.045, d = 0.03) => k.box([0.07, TOP, d], TIMBER, { at: [x, TOP / 2, z], of: 'wood' });
  for (const x of [LEFT + 0.03, -1.0, w0 - 0.03, w1 + 0.03]) post(x);
  for (const y of [0.06, 0.98, 1.9]) k.box([WALL - LEFT, 0.06, 0.03], TIMBER, { at: [(LEFT + WALL) / 2, y, BACK + 0.045], of: 'wood' });
  for (let i = 1; i < 7; i++) k.rod([w0 + (i * (w1 - w0)) / 7, v0, BACK], [w0 + (i * (w1 - w0)) / 7, v1, BACK], 0.008, '#59605c');
  for (const s of [-1, 1])
    k.box([0.36, v1 - v0, 0.025], (p) => (Math.floor(p.y * 26) % 2 ? new THREE.Color('#4a7f74') : new THREE.Color('#3f7068')), {
      at: [(w0 + w1) / 2 + s * 0.53, (v0 + v1) / 2, BACK - 0.2],
      turn: [0, s * 52, 0],
      of: 'wood',
    });
  // The side towards the veranda, with an open doorway and a curtain drawn back.
  const d0 = -0.42,
    d1 = 0.4,
    dh = 1.92;
  for (const [a, b, y0, y1] of [
    [BACK, d0, 0, TOP],
    [d1, CUT, 0, TOP],
    [d0, d1, dh, TOP],
  ] as const)
    k.box([0.07, y1 - y0, b - a], lime, { at: [LEFT, (y0 + y1) / 2, (a + b) / 2], of: 'plaster' });
  for (const z of [d0, d1]) k.box([0.1, dh, 0.07], TIMBER, { at: [LEFT, dh / 2, z], of: 'wood' });
  k.box([0.1, 0.07, d1 - d0 + 0.07], TIMBER, { at: [LEFT, dh, 0], of: 'wood' });
  const drape: P3[][] = [];
  for (let i = 0; i <= 12; i++) {
    const y = i / 12,
      w = 0.42 * (1 - 0.62 * Math.sin(Math.min(1, y * 1.35) * Math.PI));
    drape.push(
      Array.from({ length: 23 }, (_, j) => [LEFT + 0.08 + 0.02 * Math.sin(j * 1.5), dh - 0.03 - y * 1.78, d0 + 0.03 + (w * j) / 22] as P3),
    );
  }
  k.sheet(drape, (p) => (Math.floor(p.y * 9) % 3 ? new THREE.Color('#b9574a') : new THREE.Color('#e2b773')));
  k.rod([LEFT + 0.08, dh, d0 - 0.06], [LEFT + 0.08, dh, d1 + 0.06], 0.009, '#a98a57');
  // Floors, cut through: trodden earth on her side, a red cement floor over brick on his.
  k.box([WALL - LEFT + 0.1, 0.3, CUT - BACK], (p) => mix('#a5835f', '#8c6b4b', 0.5 + 0.4 * Math.sin(p.x * 2.6) * Math.sin(p.z * 3.3)), {
    at: [(LEFT + WALL) / 2, -0.15, (BACK + CUT) / 2],
    of: 'mud',
  });
  k.sheet(
    [0, 1].map((i) => Array.from({ length: 12 }, (_, j) => [-0.72 + j * 0.12, 0.007, 0.16 + i * 0.6] as P3)),
    (p) => (Math.floor((p.x + 5) * 17) % 2 ? new THREE.Color('#b8864f') : new THREE.Color('#d6b478')),
    { of: 'straw' },
  );
  k.box([RIGHT - WALL + 0.12, 0.06, CUT - BACK], (p) => mix('#8f4a3c', '#7c3f34', 0.5 + 0.5 * Math.sin(p.x * 2.3) * Math.sin(p.z * 2.9)), {
    at: [(RIGHT + WALL) / 2 + 0.06, -0.03, (BACK + CUT) / 2],
    of: 'floor',
  });
  k.box([RIGHT - WALL + 0.12, 0.24, CUT - BACK - 0.02], '#a25a43', {
    at: [(RIGHT + WALL) / 2 + 0.06, -0.18, (BACK + CUT) / 2],
    of: 'brick',
  });
  // The veranda: chairs from three houses set out for the guests.
  k.box([1.75, 0.26, CUT - BACK + 0.1], (p) => mix('#a88762', '#8f6f4e', 0.5 + 0.4 * Math.sin(p.x * 2.1) * Math.sin(p.z * 3.1)), {
    at: [LEFT - 0.9, -0.16, (BACK + CUT) / 2],
    of: 'mud',
  });
  for (const [x, z] of [
    [-3.3, BACK + 0.06],
    [-3.3, CUT - 0.05],
    [-2.45, BACK + 0.06],
  ] as const)
    k.rod([x, -0.03, z], [x, 2.24, z], 0.04, TIMBER);
  for (const y of [0.5, 0.78]) k.box([1.6, 0.05, 0.04], TIMBER, { at: [-2.5, y, BACK + 0.06], of: 'wood' });
  for (let i = 0; i < 13; i++) k.box([0.03, 0.62, 0.03], '#6b5138', { at: [-3.24 + i * 0.13, 0.45, BACK + 0.06], of: 'wood' });
  chair(k, [-2.86, -0.03, -0.72], 14, '#a8433a', 'plastic');
  chair(k, [-2.24, -0.03, -0.82], -6, '#a8433a', 'plastic');
  chair(k, [-2.98, -0.03, 0.12], 62, WOOD, 'wood');
  k.soft([0.5, 0.03, 0.36], 0.008, grain, { at: [-2.36, 0.4, -0.18] });
  for (const x of [-0.2, 0.2]) for (const z of [-0.13, 0.13]) k.box([0.035, 0.4, 0.035], WOOD, { at: [-2.36 + x, 0.19, -0.18 + z] });
  k.sheet(
    [0, 1, 2, 3, 4].map((i) =>
      Array.from({ length: 9 }, (_, j) => {
        const x = (j / 8 - 0.5) * 0.56,
          z = (i / 4 - 0.5) * 0.42,
          d = Math.max(0, Math.abs(x) - 0.25, Math.abs(z) - 0.18);
        return [-2.36 + x, 0.421 - d * 1.6, -0.18 + z] as P3;
      }),
    ),
    (p) => (Math.abs(p.z + 0.18) > 0.15 ? new THREE.Color('#c65a4a') : new THREE.Color('#f0e8d2')),
  );
  // A school bag and two exercise books that the girl next door has put down on the wooden chair.
  k.soft([0.3, 0.36, 0.13], 0.05, (p) => (p.y > 0.66 ? new THREE.Color('#3f6d8f') : new THREE.Color('#355a78')), {
    at: [-3.0, 0.61, 0.08],
    turn: [-10, 62, 0],
    of: 'cloth',
  })
    .soft([0.22, 0.17, 0.05], 0.022, '#4a7d9f', { at: [-2.93, 0.56, 0.12], turn: [-10, 62, 0], of: 'cloth' })
    .pipe(
      [
        [-3.03, 0.78, 0.02],
        [-3.02, 0.84, 0.05],
        [-2.99, 0.84, 0.1],
        [-2.97, 0.78, 0.13],
      ],
      0.009,
      '#2c4a62',
      10,
    );
  for (const [i, c] of ['#d9a24e', '#5f8f6a'].entries())
    k.box([0.17, 0.012, 0.23], c, { at: [-2.36, 0.432 + i * 0.013, -0.14], turn: [0, 18 + i * 16, 0] });
  // Tin over both, slanting to the back; rafters show where it is cut.
  const tin: P3[][] = [];
  for (let i = 0; i <= 3; i++)
    tin.push(
      Array.from({ length: 151 }, (_, j) => [-3.55 + j * 0.0291, 2.86 - i * 0.24 + (j % 4 < 2 ? 0.018 : -0.006), 0.42 - i * 0.78] as P3),
    );
  k.sheet(tin, (p) => mix('#a2aca9', '#a5653f', 0.62 * smooth(0.45, 0.85, 0.5 + 0.5 * Math.sin(p.x * 2.4 + 1) * Math.sin(p.z * 3.7))), {
    of: 'metal',
  });
  for (const x of [-3.3, -2.45, LEFT, -0.8, 0.02, WALL - 0.05]) k.rod([x, 2.8, 0.38], [x, 2.24, -1.45], 0.026, WOOD);
  for (const [y, z] of [
    [2.8, 0.36],
    [2.53, -0.5],
    [2.28, -1.3],
  ] as const)
    k.rod([-3.5, y - 0.02, z], [WALL - 0.02, y - 0.02, z], 0.026, '#7a573c');
  k.box([RIGHT - WALL + 0.24, 0.13, 1.7], (p) => mix('#b9b3a5', '#a39d90', 0.5 + 0.5 * Math.sin(p.x * 3 + p.z * 4)), {
    at: [(RIGHT + WALL) / 2 + 0.1, 2.68, BACK + 0.8],
    of: 'plaster',
  });
  /* His: plastered brick, washed a quiet blue. */
  const wash = (p: THREE.Vector3) =>
    mix('#9fbcc0', '#b2ccca', 0.5 + 0.5 * Math.sin(p.x * 1.9 + p.y * 2.3 + p.z))
      .lerp(new THREE.Color('#6f9396'), p.y < 0.92 ? 0.5 : 0)
      .lerp(new THREE.Color('#8b9a90'), 0.5 * smooth(0.5, 0, p.y));
  k.box([RIGHT - WALL + 0.12, 2.62, 0.12], wash, { at: [(RIGHT + WALL) / 2 + 0.06, 1.31, BACK - 0.03], of: 'plaster' });
  const g0 = -0.2,
    g1 = 0.52,
    h0 = 0.72,
    h1 = 1.72;
  for (const [a, b, y0, y1] of [
    [BACK, g0, 0, 2.62],
    [g1, CUT - 0.02, 0, 2.62],
    [g0, g1, 0, h0],
    [g0, g1, h1, 2.62],
  ] as const)
    k.box([0.12, y1 - y0, b - a], wash, { at: [RIGHT + 0.06, (y0 + y1) / 2, (a + b) / 2], of: 'plaster' });
  k.box([0.121, 2.62, 0.02], '#a25a43', { at: [RIGHT + 0.06, 1.31, CUT - 0.01], of: 'brick' });
  // The mirror hangs in a frame; behind the glass is the same room again, a little darker.
  for (const z of [g0, g1]) k.box([0.05, h1 - h0 + 0.06, 0.05], '#7a5238', { at: [RIGHT - 0.01, (h0 + h1) / 2, z], of: 'wood' });
  for (const y of [h0, h1]) k.box([0.05, 0.05, g1 - g0 + 0.05], '#7a5238', { at: [RIGHT - 0.01, y, (g0 + g1) / 2], of: 'wood' });
  const dim = (c: string) => `#${mix(c, '#2f4348', 0.2).getHexString()}`;
  k.box([0.04, 2.62, 3.4], dim('#a9c4c4'), { at: [RIGHT + 1.98, 1.31, -0.2], of: 'plaster' })
    .box([1.9, 2.62, 0.04], dim('#a9c4c4'), { at: [RIGHT + 1.07, 1.31, -1.6], of: 'plaster' })
    .box([1.9, 2.62, 0.04], dim('#a9c4c4'), { at: [RIGHT + 1.07, 1.31, 1.5], of: 'plaster' })
    .box([1.9, 0.04, 3.1], dim('#8f4a3c'), { at: [RIGHT + 1.07, -0.02, 0], of: 'floor' })
    .box([1.9, 0.04, 3.1], dim('#c5c3b8'), { at: [RIGHT + 1.07, 2.62, 0], of: 'plaster' });

  /* Her bed: carved wood, a flowered sheet, a bolster and a folded quilt. */
  const bx = -0.36,
    bz = -0.58,
    bl = 2.08;
  k.box([bl, 0.08, 1.2], grain, { at: [bx, 0.3, bz], of: 'wood' });
  for (const x of [-1, 1])
    for (const z of [-0.55, 0.55])
      k.turned(
        [
          [0, 0],
          [0.03, 0],
          [0.045, 0.06],
          [0.03, 0.12],
          [0.045, 0.2],
          [0.04, 0.36],
          [0, 0.36],
        ],
        TIMBER,
        { at: [bx + x * (bl / 2 - 0.06), 0, bz + z], of: 'wood' },
      );
  for (const [x, h] of [
    [bx - bl / 2 + 0.02, 0.86],
    [bx + bl / 2 - 0.02, 0.66],
  ] as const) {
    k.soft([0.05, h - 0.28, 1.18], 0.02, grain, { at: [x, (h + 0.28) / 2, bz], of: 'wood' });
    for (let i = 0; i < 4; i++)
      k.ring(0.075, 0.01, TIMBER, { at: [x + 0.03, h - 0.14, bz - 0.4 + i * 0.27], turn: [0, 90, 0], of: 'wood' });
  }
  const flowers = (p: THREE.Vector3) => {
    const s = 0.21,
      i = Math.floor(p.x / s),
      z = p.z + (i % 2 ? s / 2 : 0) - Math.max(0, 0.4 - p.y) * 1,
      j = Math.floor(z / s),
      a = p.x / s - i - 0.5,
      b = z / s - j - 0.5,
      d = Math.hypot(a, b),
      t = Math.atan2(b, a);
    return d < 0.07
      ? new THREE.Color('#e9b34e')
      : d < 0.2 + 0.09 * Math.cos(t * 5 + i)
        ? new THREE.Color((i + j) % 2 ? '#c9556a' : '#d98294')
        : Math.abs(a - b) < 0.045 && d < 0.46
          ? new THREE.Color('#6f9a6a')
          : mix('#f0e9d6', '#e7dfca', 0.5 + 0.5 * Math.sin(p.x * 7 + p.z * 5));
  };
  const nx = high ? 110 : 60,
    sheet: P3[][] = [];
  for (let i = 0; i <= 34; i++) {
    const q = i / 34,
      over = Math.max(0, q - 0.8) / 0.2;
    sheet.push(
      Array.from({ length: nx + 1 }, (_, j) => {
        const x = bx + (j / nx - 0.5) * (bl - 0.12);
        return [
          x,
          0.43 - over * 0.22 + 0.006 * Math.sin(x * 13 + q * 9) * (1 - over) - 0.02 * over * over,
          bz - 0.56 + Math.min(q, 0.8) * 1.45 + 0.02 * Math.min(1, over * 4) + 0.018 * over * Math.sin(x * 24),
        ] as P3;
      }),
    );
  }
  k.sheet(sheet, flowers);
  k.soft([bl - 0.14, 0.09, 1.1], 0.04, '#e9e2cf', { at: [bx, 0.38, bz] });
  k.turned(
    [
      [0, -0.36],
      [0.075, -0.36],
      [0.1, -0.31],
      [0.1, 0.31],
      [0.075, 0.36],
      [0, 0.36],
    ],
    (p) => (Math.abs(p.z - bz) > 0.24 ? new THREE.Color('#c9556a') : new THREE.Color('#f0e6cc')),
    { at: [bx - 0.78, 0.53, bz - 0.04], turn: [90, 0, 0], of: 'cloth' },
  );
  for (let i = 0; i < 3; i++)
    k.soft([0.5, 0.06, 0.4], 0.028, ['#c9604e', '#e9dfc6', '#3f7f78'][i]!, {
      at: [bx + 0.68, 0.46 + i * 0.056, bz - 0.24],
      turn: [0, 4 - i * 4, 0],
    });
  /* The tray that waits: tea, shemai, a folded gamcha. */
  k.soft([0.62, 0.035, 0.42], 0.01, grain, { at: [TRAY[0], TRAY[1] - 0.018, TRAY[2]], of: 'wood' });
  for (const x of [-0.26, 0.26])
    for (const z of [-0.16, 0.16])
      k.box([0.04, TRAY[1] - 0.03, 0.04], WOOD, { at: [TRAY[0] + x, (TRAY[1] - 0.03) / 2, TRAY[2] + z], of: 'wood' });
  m.turned(
    [
      [0, 0],
      [0.2, 0],
      [0.225, 0.012],
      [0.245, 0.034],
      [0.25, 0.034],
      [0.23, 0.008],
    ],
    '#c2c6bf',
    { at: TRAY, scale: [1, 1, 0.76] },
  );
  for (const [x, z] of [
    [-0.13, -0.05],
    [-0.05, -0.1],
    [-0.135, 0.055],
    [-0.055, 0.0],
  ] as const)
    cup(k, [TRAY[0] + x, TRAY[1] + 0.012, TRAY[2] + z]);
  k.turned(
    [
      [0, 0],
      [0.04, 0],
      [0.075, 0.035],
      [0.078, 0.038],
      [0.07, 0.036],
      [0, 0.03],
    ],
    '#f2efe4',
    { at: [TRAY[0] + 0.085, TRAY[1] + 0.012, TRAY[2] - 0.045] },
  );
  for (let i = 0; i < (high ? 46 : 20); i++) {
    const a = r() * 6.28,
      d = 0.045 * Math.sqrt(r()),
      q = r() * 3.14;
    k.pipe(
      [
        [-0.02, 0, 0],
        [0, 0.006, 0.006],
        [0.02, 0, 0],
      ].map(
        ([x, y, z]) =>
          [
            TRAY[0] + 0.085 + Math.cos(a) * d + Math.cos(q) * x! - Math.sin(q) * z!,
            TRAY[1] + 0.046 + (1 - d / 0.05) * 0.014 * r() + y!,
            TRAY[2] - 0.045 + Math.sin(a) * d + Math.sin(q) * x! + Math.cos(q) * z!,
          ] as P3,
      ),
      0.0021,
      r() < 0.12 ? '#9a5c2e' : '#e9cf9a',
      4,
    );
  }
  for (let i = 0; i < 3; i++) {
    const q = i * 0.013,
      rows: P3[][] = [];
    for (let a = 0; a <= 30; a++)
      rows.push(
        Array.from({ length: 49 }, (_, b) => {
          const e = Math.max(0, Math.abs(a / 15 - 1) - 0.86, Math.abs(b / 24 - 1) - 0.92) / 0.14;
          return [
            TRAY[0] + 0.07 + (b / 48 - 0.5) * (0.155 - i * 0.004),
            TRAY[1] + 0.03 + q - 0.011 * e * e + 0.0012 * Math.sin(b * 0.5 + i * 2),
            TRAY[2] + 0.085 + (a / 30 - 0.5) * (0.092 - i * 0.003),
          ] as P3;
        }),
      );
    const stripe = (v: number) => ((v % 8) + 8) % 8 < 2;
    k.sheet(rows, (p) => {
      const b = Math.round(((p.x - TRAY[0] - 0.07) / 0.155 + 0.5) * 48),
        a = Math.round(((p.z - TRAY[2] - 0.085) / 0.092 + 0.5) * 30),
        n = +stripe(a) + +stripe(b);
      return new THREE.Color(n === 2 ? '#8f2424' : n ? '#cf5a50' : '#f3e6d0');
    });
  }
  // On her wall: a calendar, bangles on a nail, a comb and a small mirror.
  k.box([0.3, 0.4, 0.008], (p) => (p.y > 1.55 ? mix('#4f8a5c', '#8fb46a', smooth(1.55, 1.72, p.y)) : new THREE.Color('#f1ead6')), {
    at: [-0.68, 1.5, BACK + 0.05],
  });
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 7; j++)
      k.box([0.02, 0.018, 0.003], j === 5 ? '#b9584a' : '#8a918f', { at: [-0.79 + j * 0.037, 1.5 - i * 0.042, BACK + 0.056] });

  /* His room: steel almirah, the ironed panjabi, a chair, an iron on a stool. */
  const ax = 2.1,
    az = BACK + 0.28,
    steel = (p: THREE.Vector3) => mix('#6f8a86', '#7f9a94', 0.5 + 0.5 * Math.sin(p.y * 1.4 + p.x * 3));
  m.soft([0.92, 1.86, 0.46], 0.012, steel, { at: [ax, 0.98, az] });
  for (const s of [-1, 1]) {
    m.soft([0.435, 1.72, 0.012], 0.005, steel, { at: [ax + s * 0.224, 0.98, az + 0.236] });
    m.box([0.3, 0.02, 0.006], '#5c7571', { at: [ax + s * 0.224, 1.68, az + 0.243] }).box([0.3, 0.02, 0.006], '#5c7571', {
      at: [ax + s * 0.224, 1.64, az + 0.243],
    });
    m.rod([ax + s * 0.05, 0.92, az + 0.262], [ax + s * 0.05, 1.08, az + 0.262], 0.009, '#d2d6d0');
    for (const z of [-0.18, 0.18]) m.box([0.06, 0.06, 0.06], '#4f6460', { at: [ax + s * 0.4, 0.03, az + z] });
  }
  k.soft([0.5, 0.17, 0.32], 0.02, '#8a4a3a', { at: [ax - 0.12, 2.0, az] });
  k.box([0.51, 0.012, 0.325], '#5f3228', { at: [ax - 0.12, 2.02, az] });
  panjabi(k, [1.36, 1.86, BACK + 0.1], high);
  chair(k, [HIS[0], 0, HIS[2] - 0.02], 0, WOOD, 'wood');
  k.turned(
    [
      [0, 0],
      [0.13, 0],
      [0.13, 0.03],
      [0.1, 0.05],
      [0.1, 0.4],
      [0.15, 0.43],
      [0.15, 0.45],
      [0, 0.45],
    ],
    '#a88458',
    { at: [2.5, 0, 0.6], of: 'wood' },
  );
  k.soft([0.1, 0.035, 0.19], 0.012, '#c5cac6', { at: [2.5, 0.468, 0.6], turn: [0, 34, 0], of: 'metal' })
    .soft([0.075, 0.03, 0.15], 0.012, '#2f3a40', { at: [2.5, 0.495, 0.6], turn: [0, 34, 0] })
    .pipe(
      [
        [2.47, 0.5, 0.555],
        [2.475, 0.565, 0.565],
        [2.525, 0.565, 0.64],
        [2.53, 0.5, 0.65],
      ],
      0.011,
      '#2f3a40',
      10,
    );

  /* The shelf that goes through the wall, with the five things there are to talk about. */
  const sy = 1.72,
    sz = -0.34;
  k.box([1.62, 0.028, 0.2], grain, { at: [0.83, sy, sz], of: 'wood' });
  for (const x of [0.12, 0.62, 1.0, 1.54]) k.box([0.025, 0.11, 0.16], TIMBER, { at: [x, sy - 0.065, sz - 0.01], of: 'wood' });
  const it = sy + 0.014,
    one: Record<string, P3> = {
      books: [0.24, it + 0.1, sz],
      money: [0.58, it + 0.08, sz],
      child: [1.02, it + 0.09, sz],
      home: [1.28, sy - 0.1, sz + 0.12],
      work: [1.6, sy - 0.16, sz + 0.12],
    };
  for (const [i, c] of ['#b5523f', '#3f7a86', '#d9a24e', '#6f8f5a', '#7a5f94'].entries())
    k.box(
      [0.03, 0.17 + (i % 3) * 0.016, 0.13],
      (p) => (p.z > sz + 0.055 && Math.abs(p.y - it - 0.12) < 0.012 ? new THREE.Color('#efe6cf') : new THREE.Color(c)),
      { at: [0.17 + i * 0.033, it + 0.087 + (i % 3) * 0.008, sz], turn: [0, 0, i === 4 ? -9 : 0] },
    );
  k.turned(
    [
      [0, 0],
      [0.05, 0],
      [0.078, 0.045],
      [0.082, 0.085],
      [0.06, 0.128],
      [0.022, 0.148],
      [0.018, 0.165],
      [0, 0.168],
    ],
    (p) => (Math.abs(p.y - it - 0.075) < 0.008 ? new THREE.Color('#f0dcb8') : mix('#b0603c', '#c47a4e', 0.5 + 0.5 * Math.sin(p.y * 90))),
    { at: [0.58, it, sz], of: 'mud' },
  );
  k.box([0.05, 0.007, 0.012], '#2f1a12', { at: [0.58, it + 0.112, sz + 0.066], turn: [-38, 0, 0] });
  horse(k, [1.02, it, sz]);
  // House keys on a nail, and the bag he takes to work.
  m.rod([1.28, sy - 0.025, sz + 0.09], [1.28, sy - 0.025, sz + 0.13], 0.004, '#7a7f7c').ring(0.024, 0.0035, '#d8b45c', {
    at: [1.28, sy - 0.052, sz + 0.122],
  });
  for (const [a, L] of [
    [-22, 0.085],
    [2, 0.1],
    [24, 0.08],
  ] as const) {
    const q = (a * Math.PI) / 180,
      x = 1.28 + Math.sin(q) * L,
      y = sy - 0.075 - Math.cos(q) * L;
    m.rod([1.28 + Math.sin(q) * 0.012, sy - 0.075, sz + 0.122], [x, y, sz + 0.122], 0.0045, '#c9a24a')
      .ring(0.012, 0.004, '#c9a24a', { at: [1.28 + Math.sin(q) * 0.012, sy - 0.08, sz + 0.122] })
      .box([0.016, 0.007, 0.004], '#c9a24a', { at: [x + 0.008, y + 0.008, sz + 0.122] });
  }
  k.soft([0.25, 0.19, 0.06], 0.022, '#5a4132', { at: [1.6, sy - 0.235, sz + 0.09] })
    .soft([0.255, 0.11, 0.07], 0.02, '#6d4f3b', { at: [1.6, sy - 0.19, sz + 0.09] })
    .box([0.03, 0.035, 0.08], '#d0a85a', { at: [1.6, sy - 0.24, sz + 0.09], of: 'metal' })
    .pipe(
      [
        [1.49, sy - 0.15, sz + 0.09],
        [1.53, sy - 0.02, sz + 0.09],
        [1.6, sy + 0.02, sz + 0.09],
        [1.67, sy - 0.02, sz + 0.09],
        [1.71, sy - 0.15, sz + 0.09],
      ],
      0.008,
      '#3f2d22',
      16,
    );

  const solid = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.38, metalness: 0.4, grain: 0, side: THREE.DoubleSide }));
  for (const x of [solid, metal]) {
    x.castShadow = x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }

  /* The wall between them: her panels on one side, his plaster on the other, brick at the cut. The window is cut out of it. */
  const hole = { uHole: { value: new THREE.Vector4(END, MID, ...SHUT) } },
    wall = new Kit(high);
  wall
    .box([HALF, 2.62, END - BACK], lime, { at: [WALL - HALF / 2, 1.31, (END + BACK) / 2], of: 'plaster' })
    .box([HALF, 2.62, END - BACK], wash, { at: [WALL + HALF / 2, 1.31, (END + BACK) / 2], of: 'plaster' });
  wall.box([HALF * 2 + 0.002, 2.62, 0.02], '#a25a43', { at: [WALL, 1.31, END], of: 'brick' });
  for (const y of [0.06, 0.62, 1.72])
    wall.box([0.03, 0.06, END - BACK], TIMBER, { at: [WALL - HALF - 0.012, y, (END + BACK) / 2], of: 'wood' });
  for (const z of [-0.95, 0.58]) wall.box([0.03, 2.62, 0.07], TIMBER, { at: [WALL - HALF - 0.012, 1.31, z], of: 'wood' });
  const stuff = placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide }),
    base = stuff.onBeforeCompile;
  stuff.onBeforeCompile = (s, x) => {
    base.call(stuff, s, x);
    Object.assign(s.uniforms, hole);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec4 uHole;')
      .replace(
        '#include <roughnessmap_fragment>',
        '#include <roughnessmap_fragment>\n if (abs(vAt.z - uHole.x) < uHole.z && abs(vAt.y - uHole.y) < uHole.w) discard;',
      );
  };
  stuff.customProgramCacheKey = () => 'place-kone-wall';
  const between = new THREE.Mesh(wall.merge(), stuff);
  between.receiveShadow = true;
  between.frustumCulled = false;
  group.add(between);
  const bar = (long: 'y' | 'z') => {
    const g = new Kit(high)
        .box(long === 'y' ? [HALF * 2 + 0.06, 1, 0.045] : [HALF * 2 + 0.06, 0.045, 1], '#9a6b45', { of: 'wood' })
        .merge(),
      q = new THREE.Mesh(g, solid.material);
    q.castShadow = q.receiveShadow = true;
    group.add(q);
    return q;
  };
  const jamb = bar('y'),
    sills = [bar('z'), bar('z')];
  const light = [beam('#ffd694', 1), beam('#d9ecff', -1)],
    pools = ['#ffd694', '#d9ecff'].map((c) => {
      const q = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
        new THREE.MeshBasicMaterial({ map: softDot(), color: c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      q.renderOrder = 5;
      return q;
    }),
    bloom = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: softDot(),
        color: '#fff0cf',
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
  group.add(...light, ...pools, bloom);
  // Dust that drifts across in the light.
  const motes = Array.from({ length: high ? 22 : 10 }, (_, i) => {
    const q = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: softDot(),
        color: i % 2 ? '#ffe2ae' : '#e6f1ff',
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    q.userData = { p: r(), y: r() - 0.5, z: r() - 0.5, w: r() * 6 };
    group.add(q);
    return q;
  });
  const steam = [0, 1, 2, 3].map(() => {
    const q = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: softDot(), color: '#ffffff', transparent: true, opacity: 0, depthWrite: false }),
    );
    group.add(q);
    return q;
  });
  // The glass of the mirror: a faint sheen over the room behind it. His phone, face up on the shelf of the chair arm.
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(g1 - g0, h1 - h0).rotateY(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: '#dcecec', transparent: true, opacity: 0.09, depthWrite: false }),
  );
  glass.position.set(RIGHT, (h0 + h1) / 2, (g0 + g1) / 2);
  glass.renderOrder = 4;
  group.add(glass);
  const phone = new THREE.Mesh(
    new Kit(high)
      .soft([0.075, 0.012, 0.15], 0.005, '#20282c')
      .box([0.066, 0.002, 0.135], '#cfe4ea', { at: [0, 0.0066, 0] })
      .merge(),
    placeMaterial(u, { grain: 0, roughness: 0.4 }),
  );
  phone.position.set(-0.8, TRAY[1] + 0.006, TRAY[2] + 0.12);
  phone.rotation.y = 0.3;
  group.add(phone);

  /* All round: the yard, betel palms and bamboo green, and low blue hills. */
  const far = new Kit(high),
    at = (a: number, d: number): P3 => [0.4 + Math.sin(a) * d, -0.3, -1 - Math.cos(a) * d];
  for (let i = 0; i < (high ? 11 : 6); i++) palm(far, at(-1.35 + i * 0.27 + (r() - 0.5) * 0.1, 8 + r() * 10), 5 + r() * 3, r);
  for (let i = 0; i < (high ? 18 : 10); i++) tree(far, at(-1.6 + (i / 17) * 3.3, 6.5 + r() * 15), 2.8 + r() * 2.8, r);
  for (let i = 0; i < (high ? 150 : 60); i++) {
    const x = -6 + r() * 13,
      z = r() < 0.75 ? -1.9 - r() * 4 : 1.2 + r() * 1.6;
    grass(far, [x, -0.3, z], 0.1 + r() * 0.16, r);
  }
  const soil: P3[][] = [];
  for (let i = 0; i <= 20; i++)
    soil.push(
      Array.from({ length: 31 }, (_, j) => {
        const x = -9 + j * 0.62,
          z = -7.5 + i * 0.75;
        return [x, -0.3 + 0.014 * Math.sin(x * 2.3) * Math.sin(z * 1.9), z] as P3;
      }).reverse(),
    );
  far.sheet(soil, (p) => mix('#a98a62', '#7a8a48', smooth(1.8, 4.2, Math.abs(p.z + 0.4) + 0.2 * Math.abs(p.x))), { of: 'earth' });
  for (let i = 0; i < 3; i++) {
    const rows: P3[][] = [];
    for (let q = 0; q <= 1; q++)
      rows.push(
        Array.from({ length: 41 }, (_, j) => {
          const a = -1.5 + (j / 40) * 3,
            d = 46 + i * 5;
          return [
            Math.sin(a) * d,
            q ? -1 : 2.2 + i * 1.5 + 1.1 * Math.sin(a * 5 + i * 2) + 0.7 * Math.sin(a * 11 + i),
            -Math.cos(a) * d,
          ] as P3;
        }),
      );
    far.sheet(rows, ['#7f9f8d', '#96b3ab', '#b0c8c6'][i]!, { of: 'plain' });
  }
  const mat = placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }),
    old = mat.onBeforeCompile;
  mat.onBeforeCompile = (s, x) => {
    old.call(mat, s, x);
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      'outgoingLight = mix(outgoingLight, vec3(.60,.70,.68), smoothstep(6., 60., vViewPosition.z) * .72);\n#include <opaque_fragment>',
    );
  };
  mat.customProgramCacheKey = () => 'place-far-kone';
  const green = new THREE.Mesh(far.merge(), mat);
  green.frustumCulled = false;
  green.receiveShadow = true;
  const dome = sky(u, { top: '#86b2c6', low: '#e6e2cb', glow: '#ffe0a0', sun: new THREE.Vector3(-0.8, 0.5, -0.4), cloud: 0.8 }),
    land = fields(u, { from: -75, to: 75, y: -0.36, near: '#6f9440', far: '#93a352', wet: '#a9c3c0', haze: '#cfdccb' });
  group.add(green, dome, land);

  let gap = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'tania', at: [0, 0, 0], turn: 0, pose: 'wipe' },
      { id: 'near', who: 'jamila', at: [-0.6, 0, 0], turn: 6, pose: 'toLeft' },
      { id: 'aunt', who: 'khala', at: [-1.26, 0, -0.02], turn: 64, pose: 'wonder' },
      { id: 'girl', who: 'mim', at: [-2.02, -0.03, 0.42], turn: 34, pose: 'free' },
      // He is here twice: dressing at the mirror, or on the chair by the wall. A lesson shows one of them.
      { id: 'dress', who: 'arif', at: DRESS, turn: 82, pose: 'ready' },
      { id: 'glass', who: 'arif', at: [2 * RIGHT - DRESS[0], 0, DRESS[2]], turn: -82, pose: 'ready', extra: true },
      { id: 'mate', who: 'arif', at: HIS, turn: -14, pose: 'wipe' },
    ],
    light: { sun: '#ffe2b4', sunAt: [-1.7, 3.3, 3.9], sunPower: 3.0, sky: '#d2e0df', ground: '#94785a', fill: 1.05, air: 0.85 },
    shots: {
      both: { target: [0.76, 0.98, 0.0], dir: [0.02, 0.12, 1], radius: 1.56, fov: 46 },
      house: { target: [-0.1, 1.15, -0.2], dir: [-0.16, 0.2, 1], radius: 2.2, fov: 46, tall: [0.6, 1.15, -0.2] },
      hers: { target: [-0.1, 0.92, 0.0], dir: [0.3, 0.14, 1], radius: 0.98, fov: 46, tall: [0.0, 0.9, 0.0] },
      face: { target: [0.0, 1.09, 0.08], dir: [-0.34, 0.02, 1], radius: 0.26, fov: 34 },
      body: { target: [0.0, 0.94, 0.08], dir: [-0.3, 0.06, 1], radius: 0.42, fov: 38 },
      palms: { target: [0.0, 0.72, 0.27], dir: [0.12, 0.62, 1], radius: 0.24, fov: 36 },
      his: { target: [2.05, 0.96, 0.0], dir: [-0.3, 0.1, 1], radius: 1.0, fov: 46, tall: [2.12, 1.0, 0] },
      mirror: { target: [2.5, 1.32, 0.02], dir: [-0.95, 0.05, 0.62], radius: 0.52, fov: 40 },
      mate: { target: [1.52, 1.16, 0.06], dir: [0.3, 0.03, 1], radius: 0.3, fov: 36 },
      window: { target: [0.76, 1.06, 0.1], dir: [-0.16, 0.08, 1], radius: 0.86, fov: 44 },
      touch: { target: [0.84, 1.3, 0.0], dir: [0.02, 0.05, 1], radius: 0.98, fov: 44 },
      mother: { target: [-0.3, 0.96, 0.05], dir: [0.16, 0.08, 1], radius: 0.6, fov: 42 },
      near: { target: [-0.6, 1.08, 0.06], dir: [0.42, 0.03, 1], radius: 0.28, fov: 36 },
      aunt: { target: [-0.62, 1.12, 0.02], dir: [0.34, 0.08, 1], radius: 0.92, fov: 46, tall: [-0.62, 1.1, 0.0] },
      tray: { target: [-1.0, 0.56, 0.5], dir: [0.24, 0.62, 1], radius: 0.36, fov: 40 },
      porch: { target: [-2.3, 0.85, 0.3], dir: [0.24, 0.2, 1], radius: 1.05, fov: 46, tall: [-2.1, 0.88, 0.3] },
      girl: { target: [-2.02, 1.2, 0.45], dir: [0.3, 0.02, 1], radius: 0.42, fov: 38 },
      green: { target: [0.02, 1.46, -1.25], dir: [0.16, 0.05, 1], radius: 0.4, fov: 42 },
    },
    marks: {
      'hot-throat': [0, 1.02, 0.09],
      'hot-belly': [0, 0.77, 0.21],
      'hot-palms': [0, 0.72, 0.31],
      books: one.books!,
      money: one.money!,
      child: one.child!,
      home: one.home!,
      work: one.work!,
      window: [WALL, MID, END],
      tray: [TRAY[0], TRAY[1] + 0.06, TRAY[2]],
      phone: [-0.8, TRAY[1] + 0.02, TRAY[2] + 0.12],
      lap: [0, 0.62, 0.28],
      door: [LEFT, 1.1, 0],
    },
    update(t, dt, moving, stretch, _s, still) {
      const want = 1 - stretch;
      gap = still ? want : THREE.MathUtils.damp(gap, want, 2, dt);
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      const hz = THREE.MathUtils.lerp(SHUT[0], OPEN[0], gap),
        hy = THREE.MathUtils.lerp(SHUT[1], OPEN[1], gap),
        on = 1 - 0.85 * u.uDim.value,
        lit = (0.25 + 0.75 * gap) * on,
        z = END - hz + 0.02,
        hot = smooth(0.5, 0.95, stretch); // the tea cools while they talk
      hole.uHole.value.set(z, MID, hz, hy);
      jamb.position.set(WALL, MID, z - hz - 0.018);
      jamb.scale.y = hy * 2 + 0.08;
      sills.forEach((q, i) => {
        q.position.set(WALL, MID + (i ? 1 : -1) * (hy + 0.018), z - 0.008);
        q.scale.z = hz * 2 + 0.05;
      });
      light.forEach((q, i) => {
        q.position.set(WALL + (i ? -1 : 1) * HALF, MID, z);
        q.scale.set(0.35 + 0.75 * gap, hy, hz);
        (q.material as THREE.ShaderMaterial).uniforms.uOn!.value = 0.4 * lit;
      });
      pools.forEach((q, i) => {
        q.position.set(WALL + (i ? -1 : 1) * (0.42 + 0.1 * gap), 0.012, z + 0.25);
        q.scale.set(0.5 + 0.7 * gap, 1, 0.3 + 0.9 * gap);
        q.material.opacity = 0.4 * gap * on;
      });
      bloom.position.set(WALL, MID, z);
      bloom.scale.setScalar(0.3 + 1.1 * gap);
      bloom.material.opacity = 0.32 * lit;
      motes.forEach((q, i) => {
        const d = q.userData as { p: number; y: number; z: number; w: number },
          c = (d.p + (moving ? t : 3) * 0.035) % 1,
          x = (i % 2 ? c : 1 - c) * 2 - 1;
        q.position.set(WALL + x * 0.95, MID + d.y * 1.6 * hy - 0.12 * Math.abs(x) + 0.02 * Math.sin(t * 0.7 + d.w), z + d.z * 1.7 * hz);
        q.scale.setScalar(0.014 + 0.012 * (d.w / 6));
        q.material.opacity = 0.8 * gap * on * (1 - x * x);
      });
      steam.forEach((q, i) => {
        const c = (t * 0.2 + i / 4) % 1;
        q.position.set(TRAY[0] - 0.09 + (i % 2) * 0.06 + 0.012 * Math.sin(t + i * 2), TRAY[1] + 0.08 + c * 0.2, TRAY[2] - 0.03);
        q.scale.setScalar(0.04 + 0.07 * c);
        q.material.opacity = 0.26 * Math.sin(Math.PI * c) * on * hot;
      });
    },
  };
};

/** A chair for a guest: moulded plastic from a hire shop, or the wooden one of the house. */
function chair(k: Kit, at: P3, turn: number, c: string, kind: 'plastic' | 'wood') {
  const a = (turn * Math.PI) / 180,
    p = (x: number, y: number, z: number): P3 => [
      at[0] + x * Math.cos(a) + z * Math.sin(a),
      at[1] + y,
      at[2] - x * Math.sin(a) + z * Math.cos(a),
    ],
    of = kind === 'wood' ? 'wood' : 'plain',
    dark = mix(c, '#20160f', 0.25).getHexString().replace(/^/, '#');
  k.soft([0.44, 0.03, 0.43], 0.012, c, { at: p(0, 0.44, 0), turn: [0, turn, 0], of });
  for (const x of [-0.19, 0.19]) {
    k.rod(p(x * 1.06, 0, 0.21), p(x, 0.44, 0.18), 0.018, dark);
    k.rod(p(x * 1.06, 0, -0.23), p(x, 0.92, -0.25), 0.018, dark);
    k.rod(p(x, 0.2, 0.19), p(x, 0.2, -0.2), 0.011, dark);
  }
  if (kind === 'wood') {
    for (const y of [0.88, 0.6]) k.soft([0.4, 0.06, 0.022], 0.008, c, { at: p(0, y, -0.248), turn: [0, turn, 0], of });
    for (let i = -2; i <= 2; i++) k.box([0.03, 0.24, 0.014], c, { at: p(i * 0.066, 0.74, -0.248), turn: [0, turn, 0], of });
    return;
  }
  k.soft([0.42, 0.1, 0.022], 0.01, c, { at: p(0, 0.88, -0.25), turn: [0, turn, 0], of });
  for (let i = -2; i <= 2; i++) k.soft([0.052, 0.36, 0.014], 0.006, c, { at: p(i * 0.078, 0.66, -0.246), turn: [0, turn, 0], of });
  for (const x of [-0.22, 0.22]) {
    k.soft([0.045, 0.022, 0.42], 0.01, c, { at: p(x, 0.65, -0.02), turn: [0, turn, 0], of });
    k.rod(p(x, 0.44, 0.17), p(x, 0.65, 0.16), 0.015, dark);
  }
}
function cup(k: Kit, at: P3) {
  const c = (p: THREE.Vector3) => (p.y > at[1] + 0.05 ? new THREE.Color('#c9556a') : new THREE.Color('#f6f3ea'));
  k.turned(
    [
      [0, 0.002],
      [0.03, 0.002],
      [0.047, 0.01],
      [0.048, 0.012],
      [0.03, 0.006],
    ],
    '#f6f3ea',
    { at },
  );
  k.turned(
    [
      [0, 0.008],
      [0.017, 0.008],
      [0.028, 0.03],
      [0.031, 0.056],
      [0.029, 0.056],
      [0.026, 0.03],
    ],
    c,
    { at },
  );
  k.turned(
    [
      [0, 0.048],
      [0.028, 0.048],
    ],
    '#a4602f',
    { at },
  );
  k.pipe(
    [
      [at[0] + 0.028, at[1] + 0.046, at[2]],
      [at[0] + 0.046, at[1] + 0.042, at[2]],
      [at[0] + 0.043, at[1] + 0.024, at[2]],
      [at[0] + 0.026, at[1] + 0.022, at[2]],
    ],
    0.003,
    '#f6f3ea',
    8,
  );
}
/** Ironed, on a wire hanger, waiting for its owner. */
function panjabi(k: Kit, [x, y, z]: P3, high: boolean) {
  const rows: P3[][] = [],
    n = high ? 40 : 22,
    H = 1.02;
  for (let i = 0; i <= 24; i++) {
    const v = i / 24,
      w = 0.2 + 0.05 * smooth(0, 0.12, v) + 0.055 * v;
    rows.push(
      Array.from({ length: n + 1 }, (_, j) => {
        const q = (j / n) * 2 - 1,
          slope = 0.075 * Math.abs(q) * (1 - smooth(0, 0.25, v));
        return [
          x + q * w * (v < 0.02 ? 0.92 : 1),
          y - v * H - slope,
          z + 0.045 * Math.sqrt(Math.max(0, 1 - q * q)) + 0.011 * Math.sin(q * 11 + v) * v,
        ] as P3;
      }),
    );
  }
  const front = (p: THREE.Vector3) => {
    const a = Math.abs(p.x - x);
    return a < 0.026 && p.y > y - 0.4
      ? Math.abs(((((p.y * 22) % 1) + 1) % 1) - 0.5) < 0.16 && a < 0.008
        ? new THREE.Color('#b08a4a')
        : new THREE.Color('#e3d6b4')
      : a < 0.032 && p.y > y - 0.41
        ? new THREE.Color('#b99f6c')
        : mix('#f2ecdc', '#e6dfcc', 0.5 + 0.5 * Math.sin(p.x * 60));
  };
  k.sheet(rows, front);
  for (const s of [-1, 1]) {
    const arm: P3[][] = [];
    for (let i = 0; i <= 12; i++) {
      const v = i / 12;
      arm.push(
        Array.from({ length: 9 }, (_, j) => {
          const q = (j / 8) * 2 - 1;
          return [
            x + s * (0.215 + 0.08 * v) + q * (0.07 - 0.012 * v),
            y - 0.075 - v * 0.62 - 0.03 * (s * q),
            z + 0.035 * Math.sqrt(Math.max(0, 1 - q * q)),
          ] as P3;
        }),
      );
    }
    k.sheet(arm, (p) => (p.y < y - 0.66 ? new THREE.Color('#d9c99f') : new THREE.Color('#ebe4d2')));
  }
  k.turned(
    [
      [0.058, 0],
      [0.06, 0.03],
      [0.056, 0.03],
    ],
    '#e3d6b4',
    { at: [x, y - 0.012, z + 0.02], of: 'cloth' },
  );
  k.pipe(
    [
      [x - 0.19, y - 0.06, z + 0.02],
      [x, y + 0.03, z + 0.02],
      [x + 0.19, y - 0.06, z + 0.02],
    ],
    0.004,
    '#8a8f8c',
    14,
  );
  k.pipe(
    [
      [x, y + 0.028, z + 0.02],
      [x, y + 0.075, z + 0.02],
      [x + 0.022, y + 0.1, z + 0.01],
      [x + 0.03, y + 0.075, z],
    ],
    0.0035,
    '#8a8f8c',
    10,
  );
  k.rod([x + 0.02, y + 0.09, BACK], [x + 0.02, y + 0.09, z + 0.03], 0.007, '#5c4433');
}
/** A small painted wooden horse on wheels, from a village fair. */
function horse(k: Kit, [x, y, z]: P3) {
  const red = '#c94f3c',
    gold = '#e6b64e';
  k.box([0.15, 0.012, 0.06], '#3f7f78', { at: [x, y + 0.03, z], of: 'wood' });
  for (const a of [-0.055, 0.055])
    for (const b of [-0.036, 0.036])
      k.add(new THREE.CylinderGeometry(0.02, 0.02, 0.01, 16).rotateX(Math.PI / 2), gold, { at: [x + a, y + 0.02, z + b], of: 'wood' });
  for (const a of [-0.045, 0.04])
    for (const b of [-0.016, 0.016]) k.rod([x + a, y + 0.034, z + b], [x + a * 0.9, y + 0.09, z + b], 0.009, red);
  k.soft([0.125, 0.052, 0.05], 0.022, (p) => (Math.abs(p.x - x) < 0.022 ? new THREE.Color(gold) : new THREE.Color(red)), {
    at: [x, y + 0.108, z],
    of: 'wood',
  });
  k.rod([x - 0.05, y + 0.115, z], [x - 0.082, y + 0.172, z], 0.021, red, 0.017);
  k.soft([0.066, 0.034, 0.032], 0.014, red, { at: [x - 0.1, y + 0.172, z], turn: [0, 0, 16], of: 'wood' });
  k.box([0.012, 0.07, 0.012], '#2f2320', { at: [x - 0.054, y + 0.158, z], turn: [0, 0, 28] });
  for (const s of [-1, 1]) k.rod([x - 0.082, y + 0.184, z + s * 0.01], [x - 0.08, y + 0.205, z + s * 0.012], 0.005, gold);
  k.pipe(
    [
      [x + 0.06, y + 0.12, z],
      [x + 0.08, y + 0.11, z],
      [x + 0.084, y + 0.07, z],
    ],
    0.006,
    '#2f2320',
    8,
  );
}
/** Light that leaves the window and spreads a little on its way into the other room. */
function beam(color: string, side: number) {
  const P: number[] = [],
    S: number[] = [],
    add = (a: P3, b: P3, c: P3, d: P3) => {
      for (const [q, e] of [
        [a, 0],
        [b, 0.0],
        [c, 1],
        [a, 0],
        [c, 1],
        [d, 1],
      ] as const) {
        P.push(...q);
        S.push(e, 0);
      }
    };
  // Sheets inside the block of light, so it has depth from every side.
  for (let i = 0; i < 6; i++) {
    const y = -0.9 + i * 0.36;
    add([0, y, -1], [0, y, 1], [side, y * 1.12 - 0.45, 1.25], [side, y * 1.12 - 0.45, -1.1]);
  }
  for (let i = 0; i < 6; i++) {
    const z = -0.9 + i * 0.36;
    add([0, -1, z], [0, 1, z], [side, 0.68, z * 1.15], [side, -1.55, z * 1.15]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(S, 2));
  const q = new THREE.Mesh(
    g,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { uOn: { value: 0 }, uC: { value: new THREE.Color(color) } },
      vertexShader:
        'varying float vF; varying vec3 vQ; void main(){ vF = uv.x; vQ = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader:
        'uniform float uOn; uniform vec3 uC; varying float vF; varying vec3 vQ; void main(){ float e = smoothstep(1.25, .55, abs(vQ.z)) * smoothstep(1.6, .5, abs(vQ.y + .45 * vF)); gl_FragColor = vec4(uC, .085 * uOn * e * pow(max(1. - vF, 0.), 1.3)); }',
    }),
  );
  q.renderOrder = 7;
  q.frustumCulled = false;
  return q;
}
