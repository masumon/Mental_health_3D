import * as THREE from 'three';
import { Kit, grass, hut, mix, palm, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

/** House wall, front edge of the plinth he sits on, its height, and the ends of the house. The yard is at 0. */
const Z0 = -1.35,
  EDGE = 0.17,
  TOP = 0.43,
  X = 2.9,
  ROOF = 2.98,
  EAVE = 2.62;
/** Two doors: his mother's on the left of the picture, his and his wife's on the right. A window between them. */
const DOORS = [-1.16, 1.16],
  DW = 0.4,
  DH = TOP + 1.92,
  WX = 0.36,
  WY0 = TOP + 0.66,
  WY1 = TOP + 1.42;
/** The bamboo pole for the washing: half its length, its height and depth, and how far it bends under the full weight. */
const HALF = 1.97,
  LINE = 2.24,
  LZ = -0.3,
  BEND = 0.26;
const WOOD = '#6b4a34';
const COLD = new THREE.Color('#6d86a8'),
  LIT = new THREE.Color('#ffd592');

/**
 * Evening in the yard of a house where a whole family lives. One bamboo pole for the washing runs from the mother's side to the wife's side.
 * His own shirt hangs in the middle. The more each side asks of him, the closer the two saris press in, the more the shirt
 * is crushed between them, and the lower the pole bends. There is no line or cord in this yard, on purpose.
 */
export const bansh: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(41);
  const shell = new Kit(high),
    wall = new Kit(high),
    metal = new Kit(high).of('metal'),
    k = new Kit(high),
    shine = new Kit(high).of('metal');

  /* The house. Brick below, lime wash above, eaten by rain near the plinth. */
  const wash = (p: THREE.Vector3) =>
    mix('#c9c3a4', '#b3ab8c', 0.5 + 0.5 * Math.sin(p.x * 2.1 + p.y * 2.9))
      .lerp(new THREE.Color('#8a6f5c'), 0.62 * smooth(TOP + 0.42, TOP + 0.04, p.y + 0.06 * Math.sin(p.x * 7) + 0.04 * Math.sin(p.x * 21)))
      .lerp(new THREE.Color('#e4dcc0'), 0.32 * smooth(0.55, 1, Math.sin(p.x * 3.7 + 2) * Math.sin(p.y * 4.3)));
  const slab = (x0: number, x1: number, y0: number, y1: number) =>
    shell.add(
      new THREE.PlaneGeometry(x1 - x0, y1 - y0, Math.max(2, Math.round((x1 - x0) * 11)), Math.max(2, Math.round((y1 - y0) * 12))),
      wash,
      { at: [(x0 + x1) / 2, (y0 + y1) / 2, Z0], of: 'plaster' },
    );
  slab(-X, DOORS[0]! - DW, TOP, ROOF);
  slab(DOORS[0]! + DW, -WX, TOP, ROOF);
  slab(WX, DOORS[1]! - DW, TOP, ROOF);
  slab(DOORS[1]! + DW, X, TOP, ROOF);
  for (const d of DOORS) slab(d - DW, d + DW, DH, ROOF);
  slab(-WX, WX, TOP, WY0);
  slab(-WX, WX, WY1, ROOF);
  for (const s of [-1, 1])
    shell.add(new THREE.PlaneGeometry(2.6, ROOF - 0.1, 14, 14), wash, {
      at: [s * X, (ROOF + 0.1) / 2, Z0 - 1.3],
      turn: [0, s * 90, 0],
      of: 'plaster',
    });
  // The plinth: a cement floor with a rounded, worn edge where the family sits, bricks showing below it.
  shell.add(
    new THREE.PlaneGeometry(X * 2, EDGE - Z0, 50, 16).rotateX(-Math.PI / 2),
    (p) =>
      mix('#938a7d', '#766d63', 0.45 + 0.35 * Math.sin(p.x * 2.4 + 1) * Math.sin(p.z * 3.6)).lerp(
        new THREE.Color('#aea595'),
        0.4 * smooth(0.5, 0.1, Math.abs(p.x)),
      ),
    { at: [0, TOP, (Z0 + EDGE) / 2], of: 'floor' },
  );
  shell.soft([X * 2, 0.07, 0.09], 0.02, (p) => mix('#a59b8b', '#857b6e', 0.5 + 0.5 * Math.sin(p.x * 5)), {
    at: [0, TOP - 0.036, EDGE - 0.02],
    of: 'floor',
  });
  shell.box(
    [X * 2, TOP - 0.06, 0.08],
    (p) =>
      mix('#9b5f47', '#7c4a39', 0.5 + 0.5 * Math.sin(p.x * 8 + p.y * 12)).lerp(
        new THREE.Color('#a8a08a'),
        0.5 * smooth(0.55, 1, Math.sin(p.x * 3.1) * Math.sin(p.y * 9 + p.x)),
      ),
    { at: [0, (TOP - 0.06) / 2, EDGE - 0.05], of: 'brick' },
  );
  for (const s of [-1, 1])
    shell.box([0.08, TOP - 0.02, EDGE - Z0], '#87513e', { at: [s * (X - 0.04), (TOP - 0.02) / 2, (Z0 + EDGE) / 2], of: 'brick' });
  for (let i = 0; i < 2; i++)
    shell.soft([0.7, 0.14, 0.26], 0.012, '#8b8274', { at: [1.78, 0.07 + i * 0.14, EDGE + 0.38 - i * 0.25], of: 'floor' });
  // Roof of tin on round poles. Two of the posts carry the bamboo pole.
  const pitch = Math.atan2(ROOF - EAVE, 0.62 - Z0),
    slope = Math.hypot(ROOF - EAVE, 0.62 - Z0);
  {
    const w = X * 2 + 0.5,
      g = new THREE.PlaneGeometry(w, slope, Math.round((w / 0.085) * (high ? 6 : 4)), 4),
      p = g.attributes.position!;
    for (let i = 0; i < p.count; i++) p.setZ(i, 0.011 * Math.sin((p.getX(i) / 0.085) * Math.PI * 2));
    g.computeVertexNormals();
    g.rotateX(Math.PI / 2 + pitch);
    shell.add(
      g,
      (q) =>
        mix('#75807f', '#97a19d', 0.5 + 0.5 * Math.sin(q.z * 2 + q.x * 1.4)).lerp(
          new THREE.Color('#8a5a42'),
          0.45 * smooth(0.35, 1, Math.sin(q.x * 2.1 + 1) * Math.sin(q.z * 1.9)),
        ),
      { at: [0, (ROOF + EAVE) / 2, (Z0 + 0.62) / 2], of: 'metal' },
    );
  }
  const under = (z: number) => ROOF - ((z - Z0) / (0.62 - Z0)) * (ROOF - EAVE) - 0.05;
  for (const z of [-0.95, LZ, 0.4]) shell.rod([-X - 0.2, under(z), z], [X + 0.2, under(z), z], 0.034, '#a18757');
  for (const x of [-HALF - 0.05, HALF + 0.05]) {
    shell.rod([x, TOP, LZ], [x, under(LZ), LZ], 0.045, (p) => mix('#8d7047', '#a98b5c', 0.5 + 0.5 * Math.sin(p.y * 17)));
    for (const y of [0.9, 1.45, 2.0]) shell.ring(0.046, 0.006, '#77603c', { at: [x, y, LZ], turn: [90, 0, 0] });
  }

  /* Doors with curtains, one green and one plum, both let down; frames; the window with its rods. */
  for (const [i, d] of DOORS.entries()) {
    for (const s of [-1, 1]) wall.box([0.08, DH - TOP, 0.12], '#76553c', { at: [d + s * (DW + 0.03), (DH + TOP) / 2, Z0 + 0.01] });
    wall
      .box([DW * 2 + 0.14, 0.08, 0.12], '#76553c', { at: [d, DH + 0.03, Z0 + 0.01] })
      .box([DW * 2, 0.035, 0.12], '#76553c', { at: [d, TOP + 0.017, Z0 + 0.01] });
    metal.rod([d - DW, DH - 0.06, Z0 + 0.02], [d + DW, DH - 0.06, Z0 + 0.02], 0.007, '#8d8f86');
    const rows: P3[][] = [],
      [a, b] = i ? ['#8d4b69', '#d3a35f'] : ['#4f7458', '#d3c08a'];
    for (let y = 0; y <= 10; y++)
      rows.push(
        Array.from(
          { length: 31 },
          (_, j) =>
            [
              d - DW + 0.02 + (j / 30) * (DW * 2 - 0.04),
              DH - 0.06 - (y / 10) * (DH - TOP - 0.16),
              Z0 + 0.018 + 0.022 * Math.sin(j * 1.15 + y * 0.1),
            ] as P3,
        ),
      );
    wall.sheet(
      rows,
      (p) =>
        p.y < TOP + 0.2
          ? new THREE.Color(b)
          : Math.hypot(((p.x + 5) % 0.19) - 0.095, (p.y % 0.22) - 0.11) < 0.024
            ? new THREE.Color(b)
            : mix(a, '#2e2a2c', 0.18 + 0.18 * Math.sin((p.x - d) * 72)),
      { of: 'cloth' },
    );
  }
  for (const y of [WY0, WY1]) wall.box([WX * 2 + 0.12, 0.05, 0.1], WOOD, { at: [0, y, Z0 + 0.01] });
  for (const x of [-WX, 0, WX]) wall.box([x ? 0.05 : 0.03, WY1 - WY0, 0.1], WOOD, { at: [x, (WY0 + WY1) / 2, Z0 + 0.01] });
  for (let i = 1; i < 8; i++)
    if (i !== 4) metal.rod([-WX + (i * WX) / 4, WY0, Z0 + 0.01], [-WX + (i * WX) / 4, WY1, Z0 + 0.01], 0.007, '#555c5b');

  /* On the wall: the younger ones' school bag on a nail, a cane fan, a broom, a clock that says ten past eight. */
  const BAG: P3 = [-0.57, 1.36, Z0 + 0.09];
  k.soft(
    [0.27, 0.33, 0.12],
    0.035,
    (p) =>
      p.y < BAG[1] - 0.02 && Math.abs(p.x - BAG[0]) < 0.1
        ? new THREE.Color('#3f5f86')
        : mix('#33507a', '#48699a', 0.5 + 0.5 * Math.sin(p.y * 9)),
    { at: BAG, of: 'cloth' },
  );
  k.soft([0.21, 0.14, 0.04], 0.015, '#42648f', { at: [BAG[0], BAG[1] - 0.075, BAG[2] + 0.07], of: 'cloth' }).box(
    [0.2, 0.006, 0.004],
    '#d7c79a',
    { at: [BAG[0], BAG[1] - 0.01, BAG[2] + 0.092], of: 'plain' },
  );
  for (const s of [-1, 1])
    k.pipe(
      [
        [BAG[0] + s * 0.07, BAG[1] + 0.15, BAG[2] - 0.02],
        [BAG[0] + s * 0.05, BAG[1] + 0.25, BAG[2] - 0.05],
        [BAG[0], BAG[1] + 0.29, BAG[2] - 0.07],
      ],
      0.009,
      '#2b4366',
      8,
    );
  for (let i = 0; i < 3; i++)
    k.box([0.17, 0.2, 0.014], ['#b9574a', '#e3dcc6', '#5c8a72'][i]!, {
      at: [BAG[0] + 0.01, BAG[1] + 0.09, BAG[2] - 0.03 + i * 0.022],
      turn: [0, 0, i * 3 - 3],
      of: 'plain',
    });
  metal.rod([BAG[0], BAG[1] + 0.29, Z0], [BAG[0], BAG[1] + 0.3, Z0 + 0.045], 0.005, '#6b6f6c');
  wall.turned(
    [
      [0, 0],
      [0.12, 0],
      [0.13, 0.012],
      [0.125, 0.03],
      [0.108, 0.024],
      [0, 0.022],
    ],
    (p) => (Math.hypot(p.x - 0.56, p.y - 1.98) > 0.106 ? new THREE.Color('#3f5a55') : new THREE.Color('#efe9d6')),
    { at: [0.56, 1.98, Z0], turn: [90, 0, 0], of: 'plain' },
    36,
  );
  wall
    .rod([0.56, 1.98, Z0 + 0.028], [0.505, 1.952, Z0 + 0.028], 0.0042, '#2f2f2f')
    .rod([0.56, 1.98, Z0 + 0.03], [0.632, 2.02, Z0 + 0.03], 0.003, '#2f2f2f');
  k.turned(
    [
      [0, 0],
      [0.1, 0.001],
      [0.135, 0.004],
      [0.138, 0.008],
      [0, 0.008],
    ],
    (p) => (Math.sin(Math.atan2(p.y - 1.3, p.x - 0.56) * 14) > 0 ? new THREE.Color('#c79b58') : new THREE.Color('#a6472f')),
    { at: [0.56, 1.3, Z0 + 0.02], turn: [90, 0, 0], of: 'straw' },
    40,
  );
  k.rod([0.56, 1.17, Z0 + 0.03], [0.56, 0.96, Z0 + 0.035], 0.011, '#8f7044');
  for (let i = 0; i < 24; i++)
    wall.rod(
      [-2.3 + (i % 5) * 0.006, TOP + 0.44, Z0 + 0.08],
      [-2.4 + (i % 12) * 0.018, TOP + 0.02, Z0 + 0.12 + Math.floor(i / 12) * 0.03],
      0.0022,
      '#b89a5e',
    );

  /* On the plinth and in the yard. */
  k.soft(
    [0.92, 0.012, 0.42],
    0.005,
    (p) =>
      Math.abs(p.x - 0.28) > 0.42 || Math.abs(p.z + 0.08) > 0.18
        ? new THREE.Color('#8f4a40')
        : Math.floor((p.x + 9) * 27) % 2
          ? new THREE.Color('#c5a872')
          : new THREE.Color('#b19260'),
    { at: [0.28, TOP + 0.006, -0.08], of: 'straw' },
  );
  // His office bag, put down against the plinth and not opened yet; his shoes beside it.
  k.soft([0.34, 0.25, 0.1], 0.024, (p) => mix('#3a2f2a', '#54443a', 0.5 + 0.5 * Math.sin(p.x * 14)), {
    at: [-0.4, 0.13, EDGE + 0.1],
    turn: [-9, 5, 0],
    of: 'cloth',
  }).pipe(
    [
      [-0.5, 0.25, EDGE + 0.08],
      [-0.46, 0.33, EDGE + 0.06],
      [-0.34, 0.33, EDGE + 0.06],
      [-0.3, 0.25, EDGE + 0.08],
    ],
    0.009,
    '#2c2420',
    12,
  );
  shine.box([0.05, 0.03, 0.012], '#c2a35c', { at: [-0.4, 0.17, EDGE + 0.155], turn: [-9, 5, 0] });
  for (const [i, x] of [-0.7, -0.6].entries())
    k.soft([0.08, 0.055, 0.24], 0.022, '#2f2825', { at: [x, 0.03, EDGE + 0.2], turn: [0, 8 - i * 14, 0], of: 'plain' }).soft(
      [0.055, 0.02, 0.1],
      0.009,
      '#15110f',
      { at: [x, 0.055, EDGE + 0.15], turn: [0, 8 - i * 14, 0], of: 'plain' },
    );
  // A plate waiting under a cover, kept for him.
  shine
    .turned(
      [
        [0, 0],
        [0.1, 0.002],
        [0.122, 0.02],
        [0.118, 0.024],
        [0, 0.007],
      ],
      '#c5ccc7',
      { at: [0.32, TOP + 0.013, -0.42] },
    )
    .turned(
      [
        [0.112, 0.02],
        [0.1, 0.05],
        [0.05, 0.078],
        [0.012, 0.084],
        [0.014, 0.1],
        [0, 0.102],
      ],
      '#aeb7b2',
      { at: [0.32, TOP + 0.013, -0.42] },
    );
  // Father's cane stool, and his stick leaning on it.
  const STOOL: P3 = [-1.02, 0, 0.86];
  k.turned(
    [
      [0, 0.43],
      [0.16, 0.43],
      [0.175, 0.415],
      [0.115, 0.22],
      [0.175, 0.02],
      [0.165, 0],
      [0, 0],
    ],
    (p) =>
      Math.sin(Math.atan2(p.z - STOOL[2], p.x - STOOL[0]) * 22 + p.y * 40) > 0 ? new THREE.Color('#b8945a') : new THREE.Color('#8a683a'),
    { at: STOOL, of: 'straw' },
    high ? 36 : 20,
  );
  k.pipe(
    [
      [-1.31, 0.01, 0.98],
      [-1.24, 0.42, 0.92],
      [-1.19, 0.76, 0.88],
      [-1.14, 0.83, 0.87],
      [-1.1, 0.79, 0.87],
    ],
    0.012,
    '#5a3a26',
    18,
  );
  // Tube-well with a bucket.
  metal
    .rod([2.35, 0, 1.15], [2.35, 0.74, 1.15], 0.045, '#4a6b64')
    .turned(
      [
        [0, 0],
        [0.07, 0],
        [0.075, 0.2],
        [0.05, 0.24],
        [0, 0.25],
      ],
      '#4a6b64',
      { at: [2.35, 0.7, 1.15] },
    )
    .pipe(
      [
        [2.35, 0.8, 1.15],
        [2.2, 0.8, 1.2],
        [2.14, 0.72, 1.22],
      ],
      0.024,
      '#43615b',
      10,
    )
    .pipe(
      [
        [2.35, 0.94, 1.15],
        [2.55, 1.02, 1.08],
        [2.78, 0.82, 1.0],
      ],
      0.014,
      '#6d7673',
      12,
    );
  shell.soft([0.85, 0.05, 0.75], 0.015, '#8b8478', { at: [2.25, 0.025, 1.2], of: 'floor' });
  shine.turned(
    [
      [0, 0],
      [0.1, 0],
      [0.135, 0.22],
      [0.14, 0.225],
      [0.13, 0.225],
      [0.097, 0.01],
      [0, 0.01],
    ],
    '#a9b2ae',
    { at: [2.13, 0.05, 1.24] },
  );
  {
    const g = new THREE.PlaneGeometry(18, 14, high ? 90 : 40, high ? 70 : 32).rotateX(-Math.PI / 2),
      p = g.attributes.position!;
    for (let i = 0; i < p.count; i++)
      p.setY(i, 0.012 * Math.sin(p.getX(i) * 3.1) * Math.sin(p.getZ(i) * 2.3) + 0.005 * Math.sin(p.getX(i) * 11 + p.getZ(i) * 7));
    g.computeVertexNormals();
    k.add(
      g,
      (q) =>
        mix('#a08360', '#84694c', 0.5 + 0.5 * Math.sin(q.x * 1.3) * Math.sin(q.z * 1.7)).lerp(
          new THREE.Color('#b99e78'),
          0.4 * smooth(1.4, 0.3, Math.hypot(q.x * 0.6, q.z - 1.4)),
        ),
      { at: [0, -0.014, 0.5], of: 'earth' },
    );
  }
  for (let i = 0; i < (high ? 90 : 34); i++) {
    const a = i % 2 ? 1 : -1;
    grass(k, [a * (3.3 + r() * 4.6), 0, -4.5 + r() * 7], 0.07 + r() * 0.14, r);
  }

  const things = placeMaterial(u, { grain: 0.09, side: THREE.DoubleSide }),
    glossy = placeMaterial(u, { roughness: 0.36, metalness: 0.32, grain: 0, side: THREE.DoubleSide });
  const mesh = (g: Kit, mat: THREE.Material, cast = true) => {
    const x = new THREE.Mesh(g.merge(), mat);
    x.castShadow = cast;
    x.receiveShadow = true;
    x.frustumCulled = false;
    return x;
  };
  group.add(mesh(shell, things), mesh(wall, things), mesh(metal, glossy, false), mesh(k, things), mesh(shine, glossy));

  /* What hangs on the pole, in its own coordinates: 0 is the top of the bamboo when nothing weighs on it. */
  const line = new Kit(high),
    fold = (j: number, i: number) => 0.022 * Math.sin(j * 1.25 + i * 0.16);
  const hung = (x0: number, x1: number, h: number, a: string, b: string, dot: string) => {
    const n = high ? 30 : 18,
      rows: P3[][] = [];
    for (let i = 0; i <= 10; i++)
      rows.push(
        Array.from({ length: n + 1 }, (_, j) => [x0 + (j / n) * (x1 - x0), -(i / 10) * h, 0.034 + fold(j, i) * (0.4 + i * 0.07)] as P3),
      );
    // The band of the cloth hangs lowest. The other half falls behind the pole.
    line.sheet(
      rows,
      (p) =>
        p.y < -h + 0.12
          ? new THREE.Color(b)
          : p.y < -h + 0.135
            ? new THREE.Color('#efe2bd')
            : Math.hypot(((p.x + 7) % 0.13) - 0.065, ((p.y + 7) % 0.13) - 0.065) < 0.012
              ? new THREE.Color(dot)
              : new THREE.Color(a),
      { of: 'cloth' },
    );
    line.sheet(
      rows.map((q) => q.map(([x, y, z]) => [x, y * 0.72, -z] as P3)),
      a,
      { of: 'cloth' },
    );
  };
  hung(-1.74, -0.84, 0.94, '#5b7d62', '#d2925a', '#8fa983');
  hung(0.84, 1.7, 0.82, '#a8577c', '#d99a5e', '#d7a0ae');
  // The shirt: body, two sleeves laid along the pole, collar, buttons and a pocket with a pen in it.
  const cotton = (p: THREE.Vector3) =>
    Math.abs(((p.x + 5) % 0.034) - 0.017) < 0.003 ? new THREE.Color('#6f93ad') : mix('#a9c3d3', '#93b0c3', 0.5 + 0.5 * Math.sin(p.x * 21));
  const N = high ? 26 : 16,
    dip = (x: number) => -0.055 * (1 - (x / 0.62) ** 2);
  for (const side of [1, -1]) {
    const body: P3[][] = [],
      n = high ? 14 : 9;
    for (let i = 0; i <= n; i++) {
      const q = i / n;
      body.push(
        Array.from({ length: N + 1 }, (_, j) => {
          const x = (j / N - 0.5) * (0.44 + 0.05 * q),
            neck = side > 0 ? 0.075 * smooth(0.085, 0.02, Math.abs(x)) : 0.02 * smooth(0.085, 0.02, Math.abs(x));
          return [
            x,
            dip(x) - neck * (1 - q) - q * 0.64 + (q === 1 ? 0.03 * smooth(0.1, 0.24, Math.abs(x)) : 0),
            side * (0.03 + 0.035 * Math.sin(Math.PI * Math.min(1, q * 1.4 + 0.1)) * (1 - (x / 0.26) ** 2)) + 0.4 * fold(j, i),
          ] as P3;
        }),
      );
    }
    line.sheet(body, cotton, { of: 'cloth' });
    for (const s of [-1, 1]) {
      const rows: P3[][] = [];
      for (let i = 0; i <= 4; i++)
        rows.push(
          Array.from({ length: 13 }, (_, j) => {
            const x = 0.2 + (j / 12) * 0.42,
              deep = 0.215 - 0.075 * (j / 12);
            return [
              s * x,
              dip(x) - (i / 4) * deep,
              side * 0.028 * Math.sin((Math.PI * (i + 0.6)) / 5) + 0.006 * Math.sin(j * 1.7 + i),
            ] as P3;
          }),
        );
      line.sheet(rows, (p) => (Math.abs(p.x) > 0.585 ? new THREE.Color('#87a6ba') : cotton(p)), { of: 'cloth' });
    }
  }
  line.pipe(
    [
      [-0.085, -0.045, -0.02],
      [-0.07, -0.05, 0.03],
      [0, -0.135, 0.05],
      [0.07, -0.05, 0.03],
      [0.085, -0.045, -0.02],
    ],
    0.014,
    '#c3d6e2',
    18,
  );
  line.box([0.026, 0.5, 0.004], '#c0d3df', { at: [0, -0.4, 0.071], of: 'cloth' });
  for (let i = 0; i < 5; i++) line.ball(0.0062, '#f2efe4', { at: [0, -0.19 - i * 0.1, 0.075] });
  line
    .box([0.09, 0.1, 0.005], '#9cb8ca', { at: [0.105, -0.26, 0.066], turn: [0, 8, 0], of: 'cloth' })
    .rod([0.12, -0.27, 0.07], [0.12, -0.185, 0.07], 0.004, '#28343c');
  // Over the top of the bamboo, so that every cloth is seen to lie on it and not to hang from a point.
  for (const [x0, x1, c] of [
    [-1.74, -0.84, '#5b7d62'],
    [0.84, 1.7, '#a8577c'],
    [-0.62, 0.62, '#a9c3d3'],
  ] as const) {
    const rows: P3[][] = [];
    for (let i = 0; i <= 6; i++) {
      const a = (i / 6) * Math.PI;
      rows.push(Array.from({ length: 19 }, (_, j) => [x0 + (j / 18) * (x1 - x0), 0.032 * Math.sin(a), 0.034 * Math.cos(a)] as P3));
    }
    line.sheet(rows, c, { of: 'cloth' });
  }
  // The bamboo itself: thick, knotted, a little uneven, tied to nothing: its ends go through a hole cut in each of two thicker posts.
  const pole = new Kit(high).of('straw'),
    along = high ? 44 : 24;
  pole.pipe(
    Array.from({ length: 12 }, (_, i) => {
      const x = -HALF - 0.16 + (i / 11) * (HALF * 2 + 0.32);
      return [x, -0.004 + 0.004 * Math.sin(i * 2.1), 0.003 * Math.sin(i * 1.3)] as P3;
    }),
    0.028,
    (p) => mix('#b79a58', '#8f7740', 0.5 + 0.5 * Math.sin(p.x * 6 + p.z * 40)),
    along,
  );
  for (let i = 0; i < 11; i++) pole.ring(0.0285, 0.0045, '#7d6535', { at: [-HALF + 0.02 + i * 0.392, 0, 0], turn: [0, 90, 0] });
  const cloths = mesh(line, placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide })),
    rod = mesh(pole, placeMaterial(u, { grain: 0.05 })),
    rack = new THREE.Group();
  rack.add(cloths, rod);
  rack.position.set(0, LINE, LZ);
  group.add(rack);
  const bendable = [cloths, rod].map((x) => {
    const at = x.geometry.attributes.position as THREE.BufferAttribute;
    return { at, rest: Float32Array.from(at.array), cloth: x === cloths };
  });
  /** 0: the pole is straight and there is room between the cloths. 1: both sides have pushed in and the bamboo bows in the middle. */
  const weigh = (s: number) => {
    for (const { at, rest, cloth } of bendable) {
      for (let i = 0; i < at.count; i++) {
        const x = rest[i * 3]!,
          y = rest[i * 3 + 1]!,
          z = rest[i * 3 + 2]!,
          a = Math.abs(x),
          his = cloth ? smooth(0.8, 0.64, a) : 0,
          theirs = cloth ? 1 - his : 0;
        // His shirt is pressed narrow and folds deeper; each sari slides towards him.
        const to = x * (1 - 0.4 * s * his) - Math.sign(x) * 0.3 * s * theirs;
        at.setXYZ(
          i,
          to,
          y - BEND * (0.08 + 0.92 * s) * (1 - (to / (HALF + 0.16)) ** 2),
          z * (1 + 0.9 * s * his * smooth(0, -0.2, y)) + 0.03 * s * his * Math.sin(x * 46) * smooth(0.02, -0.12, y),
        );
      }
      at.needsUpdate = true;
    }
  };
  weigh(0);

  /* Light inside the window and one bulb by the door. */
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(WX * 2, WY1 - WY0), new THREE.MeshBasicMaterial({ color: LIT }));
  pane.position.set(0, (WY0 + WY1) / 2, Z0 - 0.05);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.03, 14, 10), new THREE.MeshBasicMaterial({ color: '#ffeec2', transparent: true })),
    halo = glow('#ffca80');
  bulb.position.set(0.56, 2.32, Z0 + 0.07);
  halo.position.set(0.56, 2.32, Z0 + 0.13);
  halo.scale.setScalar(1.1);
  group.add(pane, bulb, halo);

  /* Beyond the house. */
  const far = new Kit(high);
  for (const [x, z, h] of [
    [-5.2, -3.4, 4.6],
    [-4.3, 1.9, 3.7],
    [5.1, -2.8, 4.9],
    [6.3, 0.6, 4.1],
    [-7.4, -1, 5],
    [3.9, -5.4, 5.2],
    [-2.6, -5.8, 5],
  ] as const)
    tree(far, [x, -0.02, z], h, r);
  for (const [x, z, h] of [
    [-3.7, -3.0, 5.6],
    [4.3, -3.9, 6.2],
    [7.4, -2.4, 5.4],
    [-6.2, 1.4, 5.8],
  ] as const)
    palm(far, [x, -0.02, z], h, r);
  hut(far, [6.4, 0, -6.4], -62, '#9da5a3', r);
  hut(far, [-6.6, 0, -5.6], 58, '#a8685a', r);
  const mat = placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }),
    base = mat.onBeforeCompile;
  mat.onBeforeCompile = (s, x) => {
    base.call(mat, s, x);
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      'outgoingLight = mix(outgoingLight, vec3(.36,.34,.42), smoothstep(6., 40., vViewPosition.z) * .72);\n#include <opaque_fragment>',
    );
  };
  mat.customProgramCacheKey = () => 'place-far-bansh';
  const trees = new THREE.Mesh(far.merge(), mat);
  trees.frustumCulled = false;
  const dome = sky(u, { top: '#3c4f7c', low: '#e0a184', glow: '#ff9a5e', sun: new THREE.Vector3(1, 0.12, -0.7), cloud: 0.6 });
  group.add(trees, dome, fields(u, { from: -75, to: 75, y: -0.07, near: '#4d6136', far: '#6d6c42', wet: '#c08e86', haze: '#a98691' }));

  let last = 0,
    load = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'arif', at: [0, 0, 0], turn: 0, pose: 'sit' },
      { id: 'ma', who: 'shashuri', at: [-0.95, TOP, -0.05], turn: 28, pose: 'stand' },
      { id: 'bou', who: 'moyna', at: [0.95, TOP, -0.05], turn: -28, pose: 'stand' },
      { id: 'baba', who: 'chacha', at: STOOL, turn: 62, pose: 'sit' },
      { id: 'bon', who: 'tithi', at: [-1.58, TOP, -0.02], turn: 40, pose: 'stand' },
      { id: 'near', who: 'rafi', at: [0.62, 0, 0], turn: -14, pose: 'toRight' },
      { id: 'beside', who: 'moyna', at: [0.62, 0, 0], turn: -14, pose: 'toRight' },
    ],
    light: { sun: '#ffc68c', sunAt: [2.4, 1.7, 3.4], sunPower: 3.0, sky: '#b9c0dc', ground: '#9a7d60', fill: 0.96, air: 0.7 },
    shots: {
      wide: { target: [0, 1.22, 0], dir: [0.1, 0.05, 1], radius: 1.34, fov: 52, tall: [0, 1.16, 0] },
      face: { target: [0.02, 1.13, 0.06], dir: [0.42, 0.02, 1], radius: 0.26, fov: 34 },
      body: { target: [0, 0.92, 0.08], dir: [-0.36, 0.05, 1], radius: 0.42, fov: 38 },
      ma: { target: [-0.93, 1.82, 0], dir: [0.42, -0.06, 1], radius: 0.3, fov: 36 },
      bou: { target: [0.93, 1.84, 0], dir: [-0.42, -0.06, 1], radius: 0.3, fov: 36 },
      bon: { target: [-1.54, 1.82, 0.02], dir: [0.5, -0.04, 1], radius: 0.3, fov: 36 },
      baba: { target: [-0.98, 1.08, 0.88], dir: [0.86, 0.06, 1], radius: 0.32, fov: 36 },
      rack: { target: [0, 1.94, LZ], dir: [-0.12, -0.12, 1], radius: 1.08, fov: 52, tall: [0, 1.9, LZ] },
      shirt: { target: [0, 1.88, LZ], dir: [0.22, -0.08, 1], radius: 0.52, fov: 42 },
      bag: { target: [-0.56, 1.36, Z0 + 0.1], dir: [0.2, 0.02, 1], radius: 0.32, fov: 36 },
      touch: { target: [0, 1.28, 0], dir: [0.02, 0.02, 1], radius: 1.32, fov: 52, tall: [-0.02, 1.24, 0] },
      family: { target: [-0.2, 1.24, 0.1], dir: [0.2, 0.05, 1], radius: 1.4, fov: 54, tall: [-0.1, 1.2, 0.1] },
      pair: { target: [0.31, 0.95, 0.05], dir: [-0.14, 0.09, 1], radius: 0.58, fov: 44 },
      near: { target: [0.6, 1.12, 0.06], dir: [-0.46, 0.03, 1], radius: 0.29, fov: 36 },
    },
    marks: {
      'hot-neck': [0, 1.03, 0.05],
      'hot-chest': [0, 0.92, 0.1],
      'hot-belly': [0, 0.72, 0.14],
      gitma: [-1.28, 1.92, LZ + 0.06],
      gitbou: [1.26, 1.96, LZ + 0.06],
      shirt: [0, 1.86, LZ + 0.1],
      bag: [BAG[0], BAG[1], BAG[2] + 0.08],
      mora: [STOOL[0], 0.46, STOOL[2]],
      near: [0.62, 1.0, 0.12],
      lap: [0, 0.66, 0.28],
      feet: [0, 0.012, 0.36],
    },
    pull: 0,
    update(t, dt, moving, stretch, s, still) {
      const dim = 1 - 0.85 * u.uDim.value,
        to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt));
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      if (Math.abs(stretch - last) > 0.002 || (still && stretch !== last)) {
        last = stretch;
        weigh(stretch);
      }
      // Loose cloth moves in the evening air. Under the full weight it hardly does, and the bamboo gives a small shiver.
      load = to(load, smooth(0.55, 1, stretch), 2);
      cloths.rotation.x = moving && !still ? (0.05 * Math.sin(t * 0.8) + 0.02 * Math.sin(t * 2.1)) * (1 - 0.8 * load) : 0;
      rack.position.y = LINE + (moving && !still ? 0.003 * load * Math.sin(t * 5) * (0.6 + 0.4 * Math.sin(t * 1.7)) : 0);
      pane.material.color
        .copy(LIT)
        .lerp(COLD, 0.45 * u.uMood.value)
        .multiplyScalar(dim);
      halo.material.opacity = 0.42 * dim * (1 - 0.3 * u.uMood.value);
      bulb.material.opacity = dim;
      void s;
    },
  };
};

function glow(color: string) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!,
    q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  q.addColorStop(0, 'rgba(255,255,255,.9)');
  q.addColorStop(0.35, 'rgba(255,255,255,.32)');
  q.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = q;
  g.fillRect(0, 0, 64, 64);
  return new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(c),
      color,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
}
