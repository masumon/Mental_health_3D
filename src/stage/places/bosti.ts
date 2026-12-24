import * as THREE from 'three';
import { Kit, crown, mix, palm, placeMaterial, seeded, smooth, type P3 } from '../kit';
import { city } from './city';
import { sky } from './outside';
import type { PlaceMaker } from './types';
import { drawn, halo } from './walls';

/** The two rows of rooms, and the seat her door step makes. */
const L = -0.62,
  R = 2.02,
  STEP = 0.405,
  TAP: P3 = [1.62, 0.72, -2.62],
  STOVE: P3 = [2.42, 0.78, -0.55],
  RACK: P3 = [L + 0.1, 1.05, -1.55];
const TIN = ['#8fa09f', '#7f9696', '#98a29a', '#86989c'],
  RUST = '#8f5f41';

/**
 * A lane in a city bosti in the morning: tin rooms in two rows, one tap for all of them, pots standing in line for the people they
 * belong to, one shared stove. Everything is small and mended, and everything is washed. Behind the last roof stand the tall flats.
 */
export const bosti: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(63),
    shell = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  const C = (hex: string) => new THREE.Color(hex);

  /* Corrugated tin along the lane, sheet beside sheet, each with its own age; rust comes up from the wet ground. */
  const tinPaint = (p: THREE.Vector3) => {
    const s = Math.floor((p.z + 40) / 0.82),
      c = C(TIN[s % 4]!),
      edge = Math.abs(((p.z + 40) % 0.82) - 0.41) > 0.39 ? 0.35 : 0;
    return c.lerp(
      C(RUST),
      Math.min(
        0.85,
        0.85 * smooth(0.62, 0.08, p.y - 0.16 * Math.sin(p.z * 5 + s)) +
          edge +
          (s % 3 === 2 ? 0.5 : 0.12) * (0.5 + 0.5 * Math.sin(p.y * 4 + p.z * 7)),
      ),
    );
  };
  const tin = (x: number, z0: number, z1: number, y0: number, y1: number, paint = tinPaint) => {
    const n = Math.round((z1 - z0) / 0.038),
      rows: P3[][] = [];
    for (let i = 0; i <= 8; i++)
      rows.push(Array.from({ length: n + 1 }, (_, j) => [x + (j % 2) * 0.018, y0 + (i * (y1 - y0)) / 8, z0 + (j * (z1 - z0)) / n] as P3));
    shell.sheet(rows, paint, { of: 'metal' });
  };
  const DOORS = { left: [-0.52, 0.2], far: [-4.2, -3.5], right: [1.15, 1.85], stove: [-1.25, 0.25] } as const;
  tin(L, 0.2, 2.6, 0.1, 2.25);
  tin(L, -3.5, -0.52, 0.1, 2.25);
  tin(L, -6.4, -4.2, 0.1, 2.25);
  tin(R, 1.85, 2.6, 0.1, 2.25);
  tin(R, 0.25, 1.15, 0.1, 2.25);
  tin(R, -6.4, -1.25, 0.1, 2.25);
  tin(R, -1.25, 0.25, 1.9, 2.25);
  for (const [x, [a, b]] of [
    [L, DOORS.left],
    [L, DOORS.far],
    [R, DOORS.right],
  ] as const) {
    tin(x, a, b, 1.95, 2.25);
    for (const z of [a, b]) k.rod([x, 0, z], [x, 2.25, z], 0.032, '#b99c62');
    k.rod([x, 1.95, a], [x, 1.95, b], 0.026, '#b99c62');
  }
  // Farther in, the left row has a second floor of tin on bamboo, with one small window.
  tin(L + 0.22, -6.4, -3.3, 2.45, 4.1, (p) =>
    Math.abs(p.z + 4.4) < 0.24 && Math.abs(p.y - 3.4) < 0.26 ? C('#35403f') : tinPaint(p).lerp(C('#5f8f97'), 0.35),
  );
  for (const z of [-3.3, -4.85, -6.4]) k.rod([L + 0.24, 0, z], [L + 0.24, 4.2, z], 0.034, '#a98d56');
  k.box([0.5, 0.05, 3.2], '#8a6a4a', { at: [L + 0.05, 2.42, -4.85] });
  // Roofs come out over the lane. Bricks hold them down, and blue polythene where one leaks.
  const roof = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
    const n = Math.round((z1 - z0) / 0.045),
      rows: P3[][] = [];
    for (let i = 0; i <= 3; i++)
      rows.push(
        Array.from(
          { length: n + 1 },
          (_, j) => [x0 + ((x1 - x0) * i) / 3, y0 + ((y1 - y0) * i) / 3 + (j % 2) * 0.02, z0 + (j * (z1 - z0)) / n] as P3,
        ),
      );
    k.sheet(
      rows,
      (p) => {
        const s = Math.floor((p.z + 40) / 0.9);
        return C(TIN[(s + 1) % 4]!).lerp(C(RUST), 0.25 + 0.3 * Math.sin(s * 2.3 + p.x * 3) ** 2);
      },
      { of: 'metal' },
    );
  };
  roof(-2.7, L + 0.36, 2.75, 2.24, -3.3, 2.7);
  roof(R - 0.36, 4.1, 2.24, 2.8, -6.5, 2.7);
  roof(-2.7, L + 0.55, 4.6, 4.12, -6.5, -3.15);
  const poly: P3[][] = [];
  for (let i = 0; i <= 6; i++)
    poly.push(
      Array.from(
        { length: 15 },
        (_, j) => [R - 0.4 + i * 0.24, 2.285 + i * 0.066 + 0.012 * Math.sin(j * 1.9 + i), -2.35 + j * 0.12 + 0.03 * Math.sin(i * 2)] as P3,
      ),
    );
  k.sheet(poly, (p) => mix('#3f78a8', '#5a93bd', 0.5 + 0.5 * Math.sin(p.z * 17 + p.x * 9)), { of: 'plain' });
  for (const [x, y, z] of [
    [1.85, 2.36, -2.2],
    [2.1, 2.42, -1.0],
    [1.8, 2.33, 0.8],
    [-0.5, 2.36, -1.9],
    [-0.55, 2.37, 0.95],
  ] as const)
    k.box([0.22, 0.07, 0.11], '#9f5a44', { at: [x, y, z], turn: [0, r() * 70, x > 0 ? 12 : -12], of: 'brick' });

  /* The lane: broken brick set in cement, wet by the tap, an open drain with slabs over it before each door. */
  shell.add(
    new THREE.PlaneGeometry(5, 11, 56, 120).rotateX(-Math.PI / 2),
    (p) => {
      const row = Math.floor((p.z + 20) / 0.125),
        brick = Math.abs(((p.x + 10 + (row % 2) * 0.13) % 0.26) / 0.26 - 0.5) > 0.45 || Math.abs(((p.z + 20) % 0.125) / 0.125 - 0.5) > 0.42;
      const c = mix('#a88672', '#97796a', 0.5 + 0.5 * Math.sin(row * 1.7 + p.x * 2)).lerp(
        C('#a59c8c'),
        smooth(-0.1, 0.5, Math.sin(p.x * 1.3 + p.z * 0.9 + 1)),
      );
      return c.lerp(C('#7c6d60'), brick ? 0.4 : 0).lerp(C('#5c5650'), 0.6 * smooth(1.35, 0.3, Math.hypot((p.x - 1.3) * 1.2, p.z + 2.5)));
    },
    { at: [0.7, 0, -1.9], of: 'floor' },
  );
  shell.box([0.17, 0.012, 9], '#4d4a44', { at: [R - 0.2, 0.004, -2] });
  for (const x of [R - 0.3, R - 0.1]) shell.box([0.035, 0.035, 9], '#aaa294', { at: [x, 0.012, -2], of: 'plaster' });
  for (const [z, w] of [
    [1.5, 0.8],
    [-0.5, 1.3],
    [-4.3, 0.6],
  ] as const)
    k.box([0.34, 0.045, w], '#b5ad9e', { at: [R - 0.2, 0.05, z], of: 'plaster' });
  // Her step, cemented and swept; a coloured edge someone took trouble over.
  k.soft([0.84, STEP + 0.02, 1.0], 0.025, (p) => mix('#b9ae9c', '#a99d8b', 0.5 + 0.5 * Math.sin(p.x * 9 + p.z * 13)), {
    at: [L + 0.4, STEP / 2 - 0.01, -0.13],
    of: 'plaster',
  });
  k.box([0.012, 0.06, 0.98], '#a5473c', { at: [0.2, STEP - 0.045, -0.13], of: 'plaster' }).box([0.8, 0.06, 0.012], '#a5473c', {
    at: [L + 0.41, STEP - 0.045, 0.372],
    of: 'plaster',
  });
  k.box([0.5, 0.2, 0.34], '#aca08e', { at: [0.02, 0.1, 0.57], of: 'plaster' });

  /* Inside her room: a high bed with quilts folded on it, a calendar, a shelf, light through a clear sheet in the roof. */
  shell
    .add(new THREE.PlaneGeometry(2.4, 2.4, 8, 8), (p) => mix('#cfc3a2', '#b7a987', 0.5 + 0.5 * Math.sin(p.z * 5 + p.y * 3)), {
      at: [L - 1.75, 1.3, -0.2],
      turn: [0, 90, 0],
      of: 'straw',
    })
    .add(new THREE.PlaneGeometry(1.8, 2.4, 4, 4), '#bfb291', { at: [L - 0.9, 1.3, -1.25], of: 'straw' })
    .add(new THREE.PlaneGeometry(1.8, 2.4, 4, 4), '#bfb291', { at: [L - 0.9, 1.3, 0.9], turn: [0, 180, 0], of: 'straw' });
  shell.box([1.8, 0.03, 2.2], '#a3988a', { at: [L - 0.9, STEP - 0.02, -0.2], of: 'floor' });
  k.box([0.95, 0.08, 1.9], '#7d5b40', { at: [L - 1.2, 0.95, -0.2] }).soft(
    [0.93, 0.08, 1.88],
    0.03,
    (p) => (Math.sin(p.z * 34) > 0.6 ? C('#c9735c') : C('#e3d4b4')),
    { at: [L - 1.2, 1.02, -0.2] },
  );
  for (const z of [-1.08, 0.68]) k.rod([L - 0.76, STEP, z], [L - 0.76, 0.95, z], 0.03, '#6d4f38');
  for (let i = 0; i < 3; i++)
    k.soft(
      [0.5, 0.09, 0.62],
      0.035,
      (p) => (Math.sin(p.z * 46 + i) * Math.sin(p.x * 40) > 0.45 ? C('#f0dfb8') : C(['#4f7f86', '#b9574c', '#d9b45f'][i]!)),
      { at: [L - 1.32, 1.12 + i * 0.09, -0.32], turn: [0, i * 3 - 3, 0] },
    );

  /* The rack by her door: steel plates on edge, glasses upside down, two pots. Nothing on it is new and all of it shines. */
  for (const y of [0, 0.32]) k.box([0.24, 0.022, 0.86], '#8a6a4a', { at: [RACK[0] + 0.02, RACK[1] + y, RACK[2]] });
  for (const z of [-0.42, 0.42]) k.box([0.03, 0.56, 0.03], '#7a5c40', { at: [RACK[0] + 0.12, RACK[1] + 0.13, RACK[2] + z] });
  k.rod([RACK[0] + 0.13, RACK[1] + 0.42, RACK[2] - 0.42], [RACK[0] + 0.13, RACK[1] + 0.42, RACK[2] + 0.42], 0.008, '#7a5c40');
  for (let i = 0; i < 6; i++)
    m.turned(
      [
        [0, 0],
        [0.085, 0.002],
        [0.112, 0.02],
        [0.116, 0.02],
        [0.086, -0.004],
        [0, -0.006],
      ],
      '#dfe4e1',
      { at: [RACK[0] + 0.02, RACK[1] + 0.445, RACK[2] - 0.34 + i * 0.075], turn: [82, 0, 0] },
    );
  for (let i = 0; i < 4; i++)
    m.turned(
      [
        [0.026, 0.1],
        [0.033, 0],
        [0.03, 0],
        [0.024, 0.097],
        [0, 0.1],
      ],
      '#d3dad8',
      { at: [RACK[0] + 0.04, RACK[1] + 0.012, RACK[2] - 0.34 + i * 0.09] },
    );
  const pot = (x: number, y: number, z: number, s: number, c = '#c9cfcc') =>
    m.turned(
      [
        [0, 0],
        [0.1, 0],
        [0.13, 0.05],
        [0.13, 0.12],
        [0.115, 0.14],
        [0.14, 0.15],
        [0.14, 0.155],
        [0.1, 0.16],
        [0.03, 0.18],
        [0.018, 0.2],
        [0, 0.2],
      ],
      c,
      { at: [x, y, z], scale: s },
    );
  pot(RACK[0] + 0.03, RACK[1] + 0.012, RACK[2] + 0.17, 0.85);
  pot(RACK[0] + 0.03, RACK[1] + 0.33, RACK[2] + 0.24, 0.8);
  // Under it things grow in paint tins: chilli, tulsi leaves for coughs, a money plant.
  for (const [i, z] of [-1.25, -1.55, -1.86].entries()) {
    m.turned(
      [
        [0, 0],
        [0.085, 0],
        [0.09, 0.19],
        [0.082, 0.19],
        [0.08, 0.17],
        [0, 0.17],
      ],
      ['#c9a24a', '#5f8fa0', '#b8574c'][i]!,
      { at: [L + 0.14, 0, z] },
    );
    crown(k, [L + 0.15, 0.32, z], [0.12, 0.15, 0.12], high ? 46 : 20, 0.05, r, ['#5f8f46', '#6f9f4f', '#4f8a4a'][i]!);
  }
  for (const [x, y, z] of [
    [L + 0.2, 0.33, -1.2],
    [L + 0.23, 0.38, -1.3],
    [L + 0.19, 0.28, -1.28],
  ] as const)
    k.rod([x, y, z], [x + 0.008, y - 0.055, z], 0.007, '#c8372d', 0.003);
  // A bottle gourd has climbed over the opposite roof.
  k.pipe(
    [
      [R - 0.06, 0.05, 0.72],
      [R - 0.05, 1.3, 0.66],
      [R - 0.12, 2.3, 0.6],
      [R - 0.05, 2.45, 0.1],
    ],
    0.014,
    '#7f8a4a',
    14,
  );
  for (const [x, y, z, s] of [
    [1.85, 2.42, 0.55, 0.3],
    [2.15, 2.52, 0.15, 0.36],
    [1.78, 2.34, 1.05, 0.24],
    [2.4, 2.58, 0.8, 0.34],
  ] as const)
    crown(k, [x, y, z], [s, 0.13, s], high ? 90 : 36, 0.13, r, '#6b9a4a', '#a9c46a');
  k.turned(
    [
      [0, 0],
      [0.05, 0.02],
      [0.062, 0.1],
      [0.045, 0.19],
      [0.03, 0.27],
      [0.008, 0.3],
      [0, 0.32],
    ],
    '#a9c77a',
    { at: [1.6, 1.92, 0.86], of: 'plain' },
  );

  /* One tap. The pots stand in line, and the line is the people's. */
  k.box([0.9, 0.09, 0.95], '#aaa294', { at: [1.34, 0.045, -2.62], of: 'plaster' });
  m.pipe(
    [
      [1.78, 0.05, -2.62],
      [1.78, 0.78, -2.62],
      [1.7, 0.8, -2.62],
    ],
    0.018,
    '#7f8a88',
    10,
  )
    .pipe(
      [
        [1.7, 0.8, -2.62],
        [TAP[0], 0.8, -2.62],
        [TAP[0] - 0.02, TAP[1], -2.62],
      ],
      0.014,
      '#c9a04a',
      8,
    )
    .rod([1.68, 0.8, -2.62], [1.68, 0.86, -2.62], 0.006, '#c9a04a')
    .rod([1.68, 0.86, -2.66], [1.68, 0.86, -2.58], 0.007, '#c9a04a');
  const kolshi = (x: number, z: number, y = 0) =>
    m.turned(
      [
        [0, 0],
        [0.09, 0.005],
        [0.165, 0.09],
        [0.17, 0.16],
        [0.12, 0.25],
        [0.055, 0.29],
        [0.055, 0.32],
        [0.09, 0.35],
        [0.082, 0.35],
        [0.045, 0.32],
        [0, 0.3],
      ],
      (p) => mix('#d9dedb', '#aeb6b3', 0.5 + 0.5 * Math.sin(p.y * 90)),
      { at: [x, y, z] },
    );
  const bucket = (x: number, z: number, c: string, y = 0, full = false) => {
    k.turned(
      [
        [0, 0],
        [0.115, 0],
        [0.152, 0.25],
        [0.162, 0.255],
        [0.148, 0.255],
        [0.112, 0.012],
        [0, 0.012],
      ],
      c,
      { at: [x, y, z], of: 'plain' },
    ).pipe(
      [
        [x - 0.15, y + 0.25, z],
        [x - 0.1, y + 0.21, z + 0.13],
        [x + 0.1, y + 0.21, z + 0.13],
        [x + 0.15, y + 0.25, z],
      ],
      0.005,
      '#c9cfcc',
      10,
    );
    if (full)
      k.turned(
        [
          [0, 0.2],
          [0.14, 0.2],
        ],
        '#b8d3d6',
        { at: [x, y, z], of: 'plain' },
      );
  };
  bucket(TAP[0] - 0.03, -2.62, '#3f7fbf', 0.09, true);
  kolshi(1.18, -2.3, 0.09);
  kolshi(1.2, -2.95, 0.09);
  bucket(1.38, -1.98, '#c2473d');
  kolshi(1.36, -1.62);
  bucket(1.4, -1.27, '#4f9a5f');
  k.turned(
    [
      [0, 0],
      [0.15, 0],
      [0.16, 0.02],
      [0.15, 0.4],
      [0.06, 0.46],
      [0.06, 0.5],
      [0, 0.5],
    ],
    '#4a86b5',
    { at: [1.36, 0, -0.9], of: 'plain' },
  );

  /* The shared stove, in an opening of the other row: two flames, and pots that wait their turn here too. */
  shell
    .add(
      new THREE.PlaneGeometry(1.5, 2.2, 10, 10),
      (p) => mix('#a99f8c', '#3f3a34', 0.75 * smooth(0.75, 0.1, Math.hypot(p.z + 0.55, (p.y - 1.35) * 0.8))),
      { at: [R + 0.9, 1.1, -0.5], turn: [0, -90, 0], of: 'plaster' },
    )
    .add(new THREE.PlaneGeometry(0.95, 2.2, 3, 3), '#978c79', { at: [R + 0.45, 1.1, -1.25], of: 'plaster' })
    .add(new THREE.PlaneGeometry(0.95, 2.2, 3, 3), '#978c79', { at: [R + 0.45, 1.1, 0.25], turn: [0, 180, 0], of: 'plaster' });
  k.box(
    [0.62, 0.68, 1.42],
    (p) => (Math.abs(((p.y + 5) % 0.09) / 0.09 - 0.5) > 0.4 ? C('#b3a694') : mix('#a4604a', '#8f5340', 0.5 + 0.5 * Math.sin(p.z * 40))),
    { at: [R + 0.44, 0.34, -0.5], of: 'brick' },
  ).box([0.66, 0.04, 1.46], '#9b9283', { at: [R + 0.43, 0.7, -0.5], of: 'plaster' });
  for (const z of [-0.85, -0.25]) {
    m.box([0.34, 0.05, 0.34], '#4c4f4e', { at: [STOVE[0], 0.745, z] });
    for (let i = 0; i < 4; i++)
      m.rod(
        [STOVE[0] + 0.05 * Math.cos(i * 1.57), 0.775, z + 0.05 * Math.sin(i * 1.57)],
        [STOVE[0] + 0.12 * Math.cos(i * 1.57), 0.8, z + 0.12 * Math.sin(i * 1.57)],
        0.007,
        '#2f3231',
      );
  }
  pot(STOVE[0], 0.805, -0.85, 1.15, '#b7bdb9');
  m.turned(
    [
      [0, 0],
      [0.1, 0],
      [0.15, 0.045],
      [0.155, 0.05],
      [0.1, 0.012],
      [0, 0.01],
    ],
    '#5a5f5e',
    { at: [STOVE[0], 0.8, -0.25] },
  );
  pot(R + 0.25, 0.72, 0.1, 0.8);

  /* Two lengths of bamboo with washing over them, up at the eaves; wires from house to house. */
  const cloth: { mesh: THREE.Mesh; at: number }[] = [];
  k.rod([L + 0.3, 2.2, -3.05], [R - 0.3, 2.25, -3.05], 0.018, '#b99c62');
  for (const [x, w, h, c, d] of [
    [0.05, 0.5, 0.62, '#c9735c', '#f1dfb8'],
    [0.66, 0.42, 0.5, '#4f7f9a', '#e9e2cf'],
    [1.2, 0.36, 0.46, '#e0b85a', '#b8574c'],
  ] as const) {
    const g = new Kit(high),
      rows: P3[][] = [];
    for (let i = 0; i <= 8; i++)
      rows.push(
        Array.from({ length: 13 }, (_, j) => [(j / 12 - 0.5) * w, (-i / 8) * h, 0.022 + 0.018 * Math.sin(j * 1.4 + x * 5) * (i / 8)] as P3),
      );
    g.sheet(rows, (p) => (p.y < -h + 0.07 || Math.sin(p.x * 60) > 0.93 ? C(d) : mix(c, '#ffffff', 0.07 + 0.05 * Math.sin(p.x * 31))), {
      of: 'cloth',
    });
    const mesh = new THREE.Mesh(g.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }));
    mesh.position.set(x, 2.21, -3.05);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    cloth.push({ mesh, at: x });
  }
  k.rod([R - 0.15, 0, -4.6], [R - 0.12, 4.3, -4.6], 0.05, '#8c8374', 0.04);
  for (const [a, b] of [
    [4.1, 4.35],
    [4.2, 3.9],
    [3.95, 4.3],
    [4.05, 4.15],
  ] as const)
    k.pipe(
      [
        [L + 0.2, a, -3.4 - (a - 4) * 3],
        [0.7, (a + b) / 2 - 0.12, -4.0],
        [R - 0.12, b - 0.2, -4.6],
      ],
      0.006,
      '#34383a',
      12,
    );
  for (const y of [3.8, 3.95, 4.1])
    k.pipe(
      [
        [R - 0.12, y, -4.6],
        [R + 0.2, y - 0.1, -1.5],
        [R + 0.5, y - 0.02, 2.7],
      ],
      0.006,
      '#34383a',
      14,
    );

  /* A plastic stool, sandals set side by side, a squash of flowers on a tin wall, a satellite dish; the lane ends in a fence. */
  const stool: P3 = [1.12, 0, 0.22];
  k.soft([0.31, 0.03, 0.31], 0.012, '#3f8f86', { at: [stool[0], STEP - 0.012, stool[2]], turn: [0, 20, 0], of: 'plain' });
  for (const [x, z] of [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ] as const)
    k.rod([stool[0] + x * 0.15, 0, stool[2] + z * 0.15], [stool[0] + x * 0.115, STEP - 0.02, stool[2] + z * 0.115], 0.015, '#3a857d');
  for (const [x, z, t, c] of [
    [0.06, 0.52, 84, '#7a3f52'],
    [0.06, 0.62, 92, '#7a3f52'],
    [-0.1, 0.66, 80, '#3f5a70'],
  ] as const)
    k.soft([0.08, 0.02, 0.21], 0.009, c, { at: [x, 0.212, z], turn: [0, t, 0], of: 'plain' }).pipe(
      [
        [x + 0.02, 0.22, z - 0.03],
        [x + 0.03, 0.25, z],
        [x + 0.02, 0.22, z + 0.03],
      ],
      0.006,
      c,
      6,
    );
  m.turned(
    [
      [0, 0.1],
      [0.2, 0.05],
      [0.34, -0.06],
      [0.33, -0.065],
      [0.19, 0.04],
      [0, 0.09],
    ],
    '#b9bfbb',
    { at: [L + 0.1, 4.75, -5.3], turn: [58, 25, 0] },
  ).rod([L + 0.05, 4.3, -5.3], [L + 0.08, 4.8, -5.3], 0.02, '#8d9692');
  {
    const n = 72,
      rows: P3[][] = [];
    for (let i = 0; i <= 6; i++)
      rows.push(Array.from({ length: n + 1 }, (_, j) => [L - 0.3 + (j * 3.2) / n, i * 0.33, -6.9 + (j % 2) * 0.018] as P3));
    shell.sheet(
      rows,
      (p) => {
        const s = Math.floor((p.x + 10) / 0.8);
        return C(['#8fa6a0', '#a89a7c', '#7f9aa3', '#99a49b'][s % 4]!).lerp(C(RUST), 0.6 * smooth(0.6, 0, p.y));
      },
      { of: 'metal' },
    );
  }

  const add = (g: THREE.BufferGeometry, mat: THREE.Material, cast = true) => {
    const x = new THREE.Mesh(g, mat);
    x.castShadow = cast;
    x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
    return x;
  };
  add(shell.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide }));
  add(k.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide }));
  add(m.merge(), placeMaterial(u, { roughness: 0.32, metalness: 0.5, grain: 0, side: THREE.DoubleSide }));

  // A calendar with a boat on it, and a child's drawing beside it.
  const papers = [
    drawn(0.4, 0.54, (g, w, h) => {
      g.fillStyle = '#fbf4e2';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#f2c58a';
      g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.3);
      g.fillStyle = '#6f9fa8';
      g.fillRect(w * 0.06, h * 0.35, w * 0.88, h * 0.17);
      g.fillStyle = '#5b4336';
      g.beginPath();
      g.moveTo(w * 0.25, h * 0.36);
      g.quadraticCurveTo(w * 0.5, h * 0.47, w * 0.75, h * 0.36);
      g.fill();
      g.fillStyle = '#b8574c';
      g.beginPath();
      g.moveTo(w * 0.48, h * 0.34);
      g.lineTo(w * 0.48, h * 0.12);
      g.quadraticCurveTo(w * 0.7, h * 0.24, w * 0.64, h * 0.34);
      g.fill();
      g.fillStyle = '#5b6468';
      for (let i = 0; i < 28; i++) g.fillRect(w * (0.1 + (i % 7) * 0.12), h * (0.6 + Math.floor(i / 7) * 0.09), w * 0.05, h * 0.03);
    }),
    drawn(0.3, 0.22, (g, w, h) => {
      g.fillStyle = '#fdf8ea';
      g.fillRect(0, 0, w, h);
      g.lineWidth = w * 0.02;
      g.strokeStyle = '#b8574c';
      g.strokeRect(w * 0.16, h * 0.45, w * 0.3, h * 0.35);
      g.beginPath();
      g.moveTo(w * 0.1, h * 0.46);
      g.lineTo(w * 0.31, h * 0.2);
      g.lineTo(w * 0.52, h * 0.46);
      g.stroke();
      g.strokeStyle = '#3f7f4f';
      g.beginPath();
      g.moveTo(w * 0.74, h * 0.82);
      g.lineTo(w * 0.74, h * 0.45);
      g.stroke();
      g.beginPath();
      g.arc(w * 0.74, h * 0.36, h * 0.16, 0, 7);
      g.stroke();
      g.strokeStyle = '#e0a23f';
      g.beginPath();
      g.arc(w * 0.88, h * 0.14, h * 0.08, 0, 7);
      g.stroke();
    }),
  ];
  papers[0]!.position.set(L - 1.7, 1.78, -0.3);
  papers[1]!.position.set(L - 1.7, 1.86, 0.15);
  for (const p of papers) {
    p.rotation.y = Math.PI / 2;
    group.add(p);
  }

  /* Behind the last roof: a palm, and the flats on the other side of the lake. */
  const far = new Kit(high);
  palm(far, [-2.6, -0.2, -10], 7.2, r);
  add(far.merge(), placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }), false);
  const town = city(u, {
    high,
    night: false,
    seed: 63,
    count: high ? 16 : 9,
    base: -1,
    at: (i, q) => ({ x: -17 + i * 2.4 + q(), z: -25 - q() * 14, turn: (q() - 0.5) * 0.25, w: 3.6 + q() * 2, h: 13 + q() * 13 }),
  });
  const dome = sky(u, { top: '#86b4cf', low: '#efe6cf', glow: '#ffe3ae', sun: new THREE.Vector3(0.6, 0.55, 0.6), cloud: 0.6 });
  group.add(town, dome);

  /* Water from the tap, the two flames, steam. */
  const water = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0055, 0.0085, 0.44, 8, 1, true).translate(0, -0.22, 0),
    new THREE.MeshBasicMaterial({ color: '#dcecee', transparent: true, opacity: 0.72 }),
  );
  water.position.set(TAP[0] - 0.02, TAP[1], TAP[2]);
  group.add(water);
  const flames = [-0.85, -0.25].map((z) => {
    const x = new THREE.Mesh(
      new THREE.TorusGeometry(0.052, 0.011, 6, 22).rotateX(Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: '#6fa8ea', transparent: true, opacity: 0.85 }),
    );
    x.position.set(STOVE[0], 0.786, z);
    group.add(x);
    return x;
  });
  const steam = [0, 1, 2].map(() => {
    const x = halo('#d8d2c4', 1, [0, 0, 0]);
    group.add(x);
    return x;
  });

  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'shiuli', at: [0, 0, 0], turn: 60, pose: 'sit' },
      { id: 'near', who: 'khala', at: [stool[0], 0, stool[2]], turn: -72, pose: 'hear' },
      { id: 'tap', who: 'rahima', at: [0.7, 0, -2.6], turn: 92, pose: 'stand' },
      { id: 'by', who: 'karim', at: [0.42, 0, -4.4], turn: 14, pose: 'stroll', extra: true },
      { id: 'cook', who: 'nazma', at: [1.62, 0, -0.56], turn: 96, pose: 'pour', extra: true },
    ],
    light: { sun: '#ffe9c4', sunAt: [2.1, 4.3, 2.9], sunPower: 3.0, sky: '#cfdcdf', ground: '#a08a74', fill: 1.0 },
    shots: {
      wide: { target: [0.65, 1.15, -1.1], dir: [0.02, 0.17, 1], radius: 1.75, fov: 54, tall: [0.55, 1.2, -1.0] },
      lane: { target: [0.7, 1.55, -3.2], dir: [0.02, 0.05, 1], radius: 2.1, fov: 56 },
      pair: { target: [0.55, 0.92, 0.1], dir: [0.12, 0.12, 1], radius: 0.86, fov: 46, tall: [0.55, 0.95, 0.1] },
      hero: { target: [0.06, 0.88, 0.02], dir: [0.9, 0.1, 0.75], radius: 0.62, fov: 42 },
      face: { target: [0.05, 1.12, 0.03], dir: [0.9, 0.03, 0.6], radius: 0.26, fov: 34 },
      tap: { target: [1.3, 0.72, -2.4], dir: [-0.5, 0.34, 1], radius: 0.86, fov: 46 },
      rack: { target: [L + 0.1, 1.0, -1.55], dir: [1, 0.12, 0.35], radius: 0.6, fov: 42 },
      stove: { target: [STOVE[0], 0.86, -0.5], dir: [-1, 0.42, 0.3], radius: 0.56, fov: 42 },
      home: { target: [L - 0.7, 1.35, -0.15], dir: [1, 0.12, 0.12], radius: 0.8, fov: 46 },
    },
    marks: {
      tap: [TAP[0], 0.8, TAP[2]],
      pots: [1.37, 0.35, -1.6],
      stove: [STOVE[0], 0.95, -0.85],
      rack: [RACK[0] + 0.05, RACK[1] + 0.3, RACK[2]],
      home: [L - 0.1, 1.4, -0.15],
      step: [0, 0.45, 0.3],
      near: [stool[0], 1.0, stool[2]],
    },
    update(t, _dt, moving) {
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      const clock = moving ? t : 1.3,
        dim = 1 - 0.85 * u.uDim.value;
      for (const { mesh, at } of cloth) {
        mesh.rotation.x = 0.05 * Math.sin(clock * 0.9 + at * 2);
        mesh.rotation.y = 0.03 * Math.sin(clock * 0.6 + at);
      }
      water.scale.x = water.scale.z = 1 + 0.08 * Math.sin(clock * 5.1);
      (water.material as THREE.MeshBasicMaterial).color.set('#dcecee').multiplyScalar(dim);
      for (const f of flames) (f.material as THREE.MeshBasicMaterial).color.set('#6fa8ea').multiplyScalar(dim);
      for (const p of papers) (p.material as THREE.MeshBasicMaterial).color.setScalar(0.72 * dim);
      steam.forEach((s, i) => {
        const q = (clock * 0.22 + i / 3) % 1;
        s.position.set(STOVE[0] + 0.03 * Math.sin(q * 5 + i), 1.05 + 0.42 * q, -0.85);
        s.scale.setScalar(0.12 + 0.24 * q);
        s.material.opacity = 0.2 * Math.sin(Math.PI * q) * dim;
      });
    },
  };
};
