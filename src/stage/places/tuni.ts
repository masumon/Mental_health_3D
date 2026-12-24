import * as THREE from 'three';
import { Kit, blob, mix, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';

/** Room, in its own metres. Tuni sits on the edge of the bed and faces us; the wall behind her takes the shadow. */
const X0 = -1.95,
  X1 = 1.8,
  Z0 = -1.3,
  Z1 = 2.3,
  H = 2.4,
  BED = 0.41,
  WOOD = '#805a3c';
/** Window in the back wall, on her left. */
const wx0 = 0.72,
  wx1 = 1.36,
  wy0 = 1.0,
  wy1 = 1.68;
/** The flame on the low cupboard, and the shirt that hangs between it and the wall. */
const CHEST: P3 = [-1.42, 0.74, -0.2],
  SHIRT: P3 = [-1.16, 1.56, -0.8];
const TABLE: P3 = [0.02, 0.33, 0.74],
  GUARD: P3 = [-0.36, 1.2, 0.02],
  LAMP: P3 = [1.5, 1.32, -1.16];
/** Half of a shirt on a line, seen from the front: across and down from the middle of its collar. */
const HALF: [number, number][] = [
  [0, 0.03],
  [0.06, 0],
  [0.13, -0.01],
  [0.21, -0.05],
  [0.33, -0.3],
  [0.235, -0.35],
  [0.18, -0.2],
  [0.185, -0.42],
  [0.195, -0.62],
  [0, -0.64],
];

/**
 * A small house by lamplight: a girl of seven, her father, and a shadow on the wall that is only his shirt.
 * The shadow is worked out from where the flame, the shirt and the wall are, so it grows and shrinks as a real one does.
 */
export const tuni: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    shell = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal'),
    r = seeded(41);
  const grain = (p: THREE.Vector3) => mix(WOOD, '#a27a52', 0.5 + 0.5 * Math.sin(p.x * 40 + Math.sin(p.z * 6) * 2));

  /* Lime-washed walls with a darker band below, a cement floor, a tin roof on bamboo. */
  const wall = (p: THREE.Vector3) =>
    p.y < 0.62
      ? mix('#5f8a86', '#527a78', smooth(0, 0.6, p.y))
      : p.y < 0.65
        ? new THREE.Color('#c9a26a')
        : mix('#c4d3c1', '#b3c6bb', 0.5 + 0.5 * Math.sin(p.x * 1.4 + p.y * 2));
  const side = (w: number, h: number, at: P3, turn: number) =>
    shell.add(new THREE.PlaneGeometry(w, h, Math.max(2, Math.round(w * 6)), Math.max(2, Math.round(h * 12))), wall, {
      at,
      turn: [0, turn, 0],
      of: 'plaster',
    });
  side(wx0 - X0, H, [(X0 + wx0) / 2, H / 2, Z0], 0);
  side(X1 - wx1, H, [(wx1 + X1) / 2, H / 2, Z0], 0);
  side(wx1 - wx0, wy0, [(wx0 + wx1) / 2, wy0 / 2, Z0], 0);
  side(wx1 - wx0, H - wy1, [(wx0 + wx1) / 2, (H + wy1) / 2, Z0], 0);
  side(Z1 - Z0, H, [X0, H / 2, (Z0 + Z1) / 2], 90);
  side(Z1 - Z0, H, [X1, H / 2, (Z0 + Z1) / 2], -90);
  shell.add(
    new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 16, 16).rotateX(-Math.PI / 2),
    (p) => mix('#8d8478', '#746c62', 0.5 + 0.3 * Math.sin(p.x * 2.3) * Math.sin(p.z * 2.9)),
    { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2], of: 'floor' },
  );
  const n = Math.round(((X1 - X0) / 0.09) * 4),
    tin = new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, n, 1),
    tp = tin.attributes.position!;
  for (let i = 0; i < tp.count; i++) tp.setZ(i, 0.012 * Math.sin((tp.getX(i) / 0.09) * Math.PI * 2));
  tin.computeVertexNormals();
  tin.rotateX(Math.PI / 2);
  shell.add(tin, (p) => mix('#7d8f8b', '#9aa89f', 0.5 + 0.5 * Math.sin(p.z * 3)), { at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2], of: 'metal' });
  for (let i = 0; i < 5; i++) shell.rod([X0, H - 0.05, Z0 + 0.25 + i * 0.8], [X1, H - 0.05, Z0 + 0.25 + i * 0.8], 0.028, '#a98a55');
  // A mat on the floor, woven in red and straw.
  k.sheet(
    [0, 1].map((i) => Array.from({ length: 15 }, (_, j) => [-0.75 + j * 0.11, 0.006, 0.4 + i * 0.95] as P3)),
    (p) => (Math.floor((p.x + 5) * 11) % 3 ? new THREE.Color('#cda86b') : new THREE.Color('#b0563f')),
    { of: 'straw' },
  );

  /* Window: frame, rods, shutters folded back. */
  for (const y of [wy0, wy1]) k.box([wx1 - wx0 + 0.08, 0.05, 0.08], WOOD, { at: [(wx0 + wx1) / 2, y, Z0] });
  for (const x of [wx0, wx1]) k.box([0.05, wy1 - wy0, 0.08], WOOD, { at: [x, (wy0 + wy1) / 2, Z0] });
  for (let i = 1; i < 7; i++) m.rod([wx0 + (i * (wx1 - wx0)) / 7, wy0, Z0], [wx0 + (i * (wx1 - wx0)) / 7, wy1, Z0], 0.007, '#6f7674');
  for (const [x, a] of [
    [wx0 - 0.13, 24],
    [wx1 + 0.13, -24],
  ] as const)
    k.box([0.3, wy1 - wy0, 0.025], (p) => mix('#4f8a7c', '#3f7468', 0.5 + 0.5 * Math.sin(p.y * 50)), {
      at: [x, (wy0 + wy1) / 2, Z0 + 0.07],
      turn: [0, a, 0],
    });

  /* The bed she sits on: wooden, with a thin mattress, two pillows and a stitched quilt folded at the end. */
  const mid: P3 = [0.16, 0, -0.52];
  k.box([2.06, 0.06, 1.3], grain, { at: [mid[0], 0.29, mid[2]] });
  for (const x of [-0.82, 1.14]) for (const z of [-1.1, 0.06]) k.box([0.07, 0.3, 0.07], WOOD, { at: [x, 0.15, z] });
  k.box([0.05, 0.56, 1.3], grain, { at: [1.2, 0.46, mid[2]] });
  k.soft(
    [2.0, 0.1, 1.27],
    0.04,
    (p) => {
      const a = Math.abs(((p.x + 9) % 0.24) - 0.12),
        b = Math.abs(((p.z + 9) % 0.24) - 0.12);
      return Math.hypot(a, b) < 0.034 ? new THREE.Color('#d9826a') : mix('#e6dcc3', '#d6d2bb', 0.5 + 0.5 * Math.sin(p.x * 4 + p.z * 5));
    },
    { at: [mid[0], BED - 0.05, mid[2]] },
  );
  for (const [z, c] of [
    [-0.88, '#e9dcc0'],
    [-0.42, '#a8c6be'],
  ] as const)
    k.soft([0.3, 0.1, 0.42], 0.045, c, { at: [0.98, BED + 0.045, z], turn: [0, 0, 8] });
  k.soft([0.42, 0.11, 0.5], 0.04, (p) => new THREE.Color(['#c9604e', '#efe2c6', '#3f7f78', '#e0ac55'][Math.floor((p.z + 4) / 0.05) % 4]!), {
    at: [-0.6, BED + 0.055, -0.92],
  });
  for (const [x, a] of [
    [-0.3, 12],
    [-0.2, -6],
  ] as const)
    k.soft([0.06, 0.03, 0.15], 0.012, '#c9574a', { at: [x, 0.018, 0.3], turn: [0, a, 0] });

  /* The low cupboard with the lamp on it, behind wire mesh doors. */
  k.box([0.5, 0.7, 0.36], grain, { at: [CHEST[0], 0.36, CHEST[2]] });
  for (const x of [-0.115, 0.115])
    k.box(
      [0.19, 0.5, 0.012],
      (p) => ((Math.floor(p.x * 90) + Math.floor(p.y * 90)) % 2 ? new THREE.Color('#56635f') : new THREE.Color('#7f8d88')),
      { at: [CHEST[0] + x, 0.37, CHEST[2] + 0.182] },
    );
  k.soft([0.54, 0.03, 0.4], 0.01, grain, { at: [CHEST[0], 0.725, CHEST[2]] });
  m.turned(
    [
      [0, 0],
      [0.055, 0],
      [0.06, 0.012],
      [0.02, 0.018],
      [0.016, 0.03],
      [0, 0.03],
    ],
    '#a8864a',
    { at: CHEST },
  );
  k.turned(
    [
      [0, 0.03],
      [0.013, 0.03],
      [0.0125, 0.13],
      [0.006, 0.138],
      [0, 0.136],
    ],
    '#f1ead8',
    { at: CHEST },
  );
  m.turned(
    [
      [0, 0],
      [0.05, 0],
      [0.072, 0.07],
      [0.04, 0.13],
      [0.052, 0.16],
      [0, 0.158],
    ],
    '#b9bdb6',
    { at: [CHEST[0] - 0.16, CHEST[1], CHEST[2] - 0.05] },
  );

  /* On the walls: a line for clothes, a school bag on a nail, a shelf with books and a clay toy cart, a lantern. */
  shell.pipe(
    [
      [X0, 1.68, SHIRT[2]],
      [-1.2, 1.6, SHIRT[2]],
      [-0.45, 1.68, Z0 + 0.03],
    ],
    0.0035,
    '#d8d2c0',
    14,
  );
  const BAG: P3 = [0.32, 1.18, Z0 + 0.09];
  k.soft([0.27, 0.32, 0.12], 0.045, (p) => (p.y < 1.1 ? new THREE.Color('#d98b3f') : new THREE.Color('#3f6ea5')), { at: BAG });
  k.pipe(
    [
      [0.24, 1.32, BAG[2]],
      [0.32, 1.46, Z0 + 0.03],
      [0.4, 1.32, BAG[2]],
    ],
    0.01,
    '#2f4f78',
    10,
  );
  k.box([0.5, 0.025, 0.2], grain, { at: [0.3, 1.66, Z0 + 0.1] });
  for (const [i, c] of ['#c9574a', '#e0ac55', '#4f8a7c', '#7a6aa5'].entries())
    k.box([0.028, 0.17 - (i % 2) * 0.02, 0.12], c, { at: [0.1 + i * 0.033, 1.755, Z0 + 0.1] });
  const cart = (x: number, y: number, z: number) => {
    k.soft([0.11, 0.045, 0.06], 0.012, '#c07a4a', { at: [x, y + 0.05, z] });
    for (const a of [-0.036, 0.036])
      for (const b of [-0.036, 0.036])
        k.add(new THREE.CylinderGeometry(0.024, 0.024, 0.01, 14).rotateX(Math.PI / 2), '#8a4f30', { at: [x + a, y + 0.025, z + b] });
    k.turned(
      [
        [0, 0],
        [0.03, 0],
        [0.034, 0.035],
        [0, 0.036],
      ],
      '#e3d3a8',
      { at: [x, y + 0.07, z] },
    );
  };
  cart(0.42, 1.672, Z0 + 0.1);
  k.ball(0.085, (p) => (Math.sin(p.x * 60) * Math.sin(p.y * 55) > 0.35 ? new THREE.Color('#3b4a52') : new THREE.Color('#e8e4d6')), {
    at: [1.36, 0.086, 0.36],
  });

  /* A low table: drawing paper, wax crayons and a box with a slot. */
  k.soft([0.62, 0.03, 0.36], 0.01, grain, { at: [TABLE[0], TABLE[1] - 0.015, TABLE[2]] });
  for (const x of [-0.26, 0.26])
    for (const z of [-0.13, 0.13]) k.box([0.04, TABLE[1] - 0.03, 0.04], WOOD, { at: [TABLE[0] + x, (TABLE[1] - 0.03) / 2, TABLE[2] + z] });
  for (const [i, c] of ['#d9502f', '#e8b13c', '#3f8ac4', '#4f9a5a', '#8a5ab0'].entries())
    k.rod(
      [TABLE[0] - 0.02 + i * 0.026, TABLE[1] + 0.006, TABLE[2] + 0.12 + (i % 2) * 0.012],
      [TABLE[0] + 0.005 + i * 0.026, TABLE[1] + 0.006, TABLE[2] + 0.06 + (i % 2) * 0.012],
      0.006,
      c,
      0.0055,
    );
  const BOX: P3 = [TABLE[0] + 0.2, TABLE[1], TABLE[2] - 0.06];
  k.soft(
    [0.17, 0.1, 0.12],
    0.008,
    (p) =>
      p.y > TABLE[1] + 0.076
        ? new THREE.Color('#e8b13c')
        : Math.sin(p.x * 70 + p.y * 70) > 0.55
          ? new THREE.Color('#f4e6c4')
          : new THREE.Color('#4f9a94'),
    { at: [BOX[0], BOX[1] + 0.05, BOX[2]] },
  );
  k.box([0.1, 0.004, 0.012], '#2a2420', { at: [BOX[0], BOX[1] + 0.101, BOX[2]] });
  // A cane stool for grandmother.
  k.turned(
    [
      [0, 0],
      [0.17, 0],
      [0.175, 0.03],
      [0.11, 0.19],
      [0.12, 0.22],
      [0.175, 0.37],
      [0.18, 0.4],
      [0, BED],
    ],
    (p) => (Math.floor(Math.atan2(p.z - 0.72, p.x - 1.12) * 7 + p.y * 9) % 2 ? new THREE.Color('#c29a5e') : new THREE.Color('#a67c48')),
    { at: [1.12, 0, 0.72], of: 'straw' },
  );

  const mat = placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide });
  const walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.05 })),
    things = new THREE.Mesh(k.merge(), mat),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0 }));
  for (const x of [walls, things, metal]) {
    x.castShadow = x !== walls;
    x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }

  /* Outside: a quiet night sky, trees, a moon. */
  const dome = sky(u, { top: '#122044', low: '#3f5686', glow: '#7f97c4', sun: new THREE.Vector3(0.35, 0.3, -1), cloud: 0.35 });
  const green = new Kit(high);
  for (let i = 0; i < 5; i++) tree(green, [-0.6 + i * 1.15, -0.6, -4.4 - r() * 2], 2.1 + r() * 0.6, r, 1);
  const far = new THREE.Mesh(green.merge(), placeMaterial(u, { grain: 0.05, color: '#4c5f86' }));
  far.frustumCulled = false;
  group.add(dome, far);

  /* The shirt, its real shadow, and the flame. */
  // One sheet for the body, two small ones for the sleeves.
  const shirtKit = new Kit(high),
    body: P3[][] = Array.from({ length: 9 }, (_, i) =>
      Array.from({ length: 13 }, (_, j) => {
        const y = -0.64 * (i / 8),
          q = (j / 12) * 2 - 1,
          w = 0.175 + 0.02 * (i / 8);
        return [q * w, y - 0.04 * Math.abs(q) * (1 - i / 8), 0.03 * Math.cos(q * 1.5) + 0.012 * Math.sin(q * 9 + i)] as P3;
      }),
    );
  const check = (p: THREE.Vector3) =>
    Math.abs(((p.x + 5) % 0.07) - 0.035) < 0.006 || Math.abs(((p.y + 5) % 0.07) - 0.035) < 0.006
      ? new THREE.Color('#e9e2cf')
      : mix('#5f86b0', '#7a9cc0', 0.5 + 0.5 * Math.sin(p.x * 30));
  shirtKit.sheet(body, check);
  for (const s of [-1, 1])
    shirtKit.sheet(
      Array.from({ length: 5 }, (_, i) =>
        Array.from({ length: 6 }, (_, j) => {
          const a = i / 4,
            b = j / 5;
          return [
            s * (0.16 + 0.05 * b + (0.12 - 0.09 * (1 - b)) * a),
            -0.03 - 0.02 * b - (0.27 + 0.05 * (1 - b)) * a - 0.1 * (1 - b),
            0.02 * Math.sin(b * 3.1) + 0.006 * Math.sin(a * 7),
          ] as P3;
        }),
      ),
      check,
    );
  for (const s of [-1, 1]) shirtKit.box([0.012, 0.05, 0.02], '#d9a24e', { at: [s * 0.13, 0.0, 0] });
  const shirt = new THREE.Mesh(shirtKit.merge(), mat);
  shirt.position.set(...SHIRT);
  shirt.castShadow = shirt.receiveShadow = true;
  group.add(shirt);
  const outline: [number, number][] = [
    ...HALF,
    ...HALF.slice(1, -1)
      .reverse()
      .map(([x, y]) => [-x, y] as [number, number]),
  ];
  const shapes = [1, 0.955, 0.91].map((f, i) => {
    // Three thin layers, the outer ones paler, give the soft edge that a small flame makes.
    const flat = new THREE.ShapeGeometry(new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x * f, -0.32 + (y + 0.32) * f)))),
      at = (flat.attributes.position as THREE.BufferAttribute).array.slice() as Float32Array;
    const q = new THREE.Mesh(
      flat,
      new THREE.MeshBasicMaterial({ color: '#141a2e', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
    );
    q.renderOrder = 3 + i;
    q.frustumCulled = false;
    group.add(q);
    return { q, at };
  });
  const dots = softDot(),
    glowing = (color: string, size: number, order = 6) => {
      const q = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: dots, color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      q.scale.setScalar(size);
      q.renderOrder = order;
      group.add(q);
      return q;
    };
  const flame = new THREE.Mesh(
      new THREE.LatheGeometry(
        [
          [0, 0],
          [0.008, 0.006],
          [0.0105, 0.016],
          [0.007, 0.032],
          [0.0025, 0.046],
          [0, 0.052],
        ].map(([x, y]) => new THREE.Vector2(x, y)),
        14,
      ),
      new THREE.MeshBasicMaterial({ color: '#ffd98a', transparent: true }),
    ),
    halo = glowing('#ffb04a', 0.62);
  const wash = (color: string, w: number, h: number, at: P3) => {
    const q = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: dots, color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    q.position.set(...at);
    q.renderOrder = 2;
    group.add(q);
    return q;
  };
  const warm = wash('#ff9a3c', 3.4, 2.6, [CHEST[0] + 0.3, 1.25, Z0 + 0.012]);
  flame.position.set(CHEST[0], CHEST[1] + 0.138, CHEST[2]);
  group.add(flame);
  // Father's torch: a pool of plain light on the shirt and the wall behind it.
  const pool = wash('#fff3d2', 1.5, 1.5, [SHIRT[0] - 0.02, SHIRT[1] - 0.28, Z0 + 0.016]),
    onShirt = glowing('#fff0cc', 1.05),
    ray = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.018, 1, 24, 1, true).translate(0, 0.5, 0).rotateX(Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: '#fff0cc',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      }),
    );
  ray.renderOrder = 7;
  group.add(ray);
  onShirt.position.set(SHIRT[0], SHIRT[1] - 0.28, SHIRT[2] + 0.1);

  /* A lantern on its hook: left on low, it stays with her all night. */
  const lk = new Kit(high).of('metal');
  lk.turned(
    [
      [0, 0],
      [0.06, 0],
      [0.065, 0.03],
      [0.03, 0.045],
      [0, 0.045],
    ],
    '#4f8a7c',
    { at: LAMP },
  );
  lk.turned(
    [
      [0.03, 0.15],
      [0.045, 0.155],
      [0.03, 0.18],
      [0.012, 0.2],
      [0, 0.2],
    ],
    '#4f8a7c',
    { at: LAMP },
  );
  for (const s of [-1, 1])
    lk.pipe(
      [
        [LAMP[0] + s * 0.055, LAMP[1] + 0.02, LAMP[2]],
        [LAMP[0] + s * 0.066, LAMP[1] + 0.1, LAMP[2]],
        [LAMP[0] + s * 0.035, LAMP[1] + 0.175, LAMP[2]],
      ],
      0.004,
      '#6f7674',
      8,
    );
  lk.pipe(
    [
      [LAMP[0], LAMP[1] + 0.2, LAMP[2]],
      [LAMP[0], LAMP[1] + 0.27, LAMP[2] - 0.05],
      [LAMP[0], LAMP[1] + 0.27, Z0],
    ],
    0.005,
    '#6f7674',
    8,
  );
  const lantern = new THREE.Mesh(lk.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0 })),
    glass = new THREE.Mesh(
      new THREE.SphereGeometry(0.038, 18, 12).scale(1, 1.35, 1),
      new THREE.MeshBasicMaterial({ color: '#ffc873', transparent: true, opacity: 0.35 }),
    ),
    low = glowing('#ffc070', 0.8),
    night = wash('#ffb25a', 1.7, 1.5, [LAMP[0], LAMP[1] + 0.08, Z0 + 0.014]);
  glass.position.set(LAMP[0], LAMP[1] + 0.1, LAMP[2]);
  low.position.copy(glass.position);
  group.add(lantern, glass);

  /* The quilt over her lap. Afraid, she pulls it up to her chest. */
  const Q = 9,
    W = 15,
    quilt = new Kit(high);
  const fold = (pull: number) => {
    const top: [number, number] = [0.11 + 0.1 * pull, 0.55 + 0.17 * pull],
      path: [number, number][] = [
        top,
        [0.17 + 0.13 * pull, 0.55 + 0.08 * pull],
        [0.24 + 0.1 * pull, 0.548 + 0.04 * pull],
        [0.3 + 0.065 * pull, 0.535 + 0.02 * pull],
        [0.35 + 0.025 * pull, 0.49],
        [0.375, 0.42],
        [0.395, 0.34],
        [0.415, 0.27],
        [0.43, 0.2],
      ];
    return path.map(([z, y], i) =>
      Array.from({ length: W }, (_, j) => {
        const q = (j / (W - 1)) * 2 - 1,
          over = Math.max(0, Math.abs(q) - 0.56);
        return [
          q * (0.25 + (0.02 * i) / Q),
          y - over * (i < 5 ? 0.34 : 0.06),
          z - 0.05 * q * q + 0.008 * Math.sin(j * 1.9 + i * 0.4),
        ] as P3;
      }),
    );
  };
  quilt.sheet(fold(0), (p) =>
    mix(
      ['#c9604e', '#efe2c6', '#3f7f78', '#efe2c6', '#e0ac55', '#efe2c6'][Math.floor((p.x + 4) / 0.045) % 6]!,
      '#fff6e0',
      0.1 + 0.08 * Math.sin(p.y * 70),
    ),
  );
  const cover = new THREE.Mesh(quilt.merge(), mat),
    rest = new Float32Array(fold(0).flat(2)),
    up = new Float32Array(fold(1).flat(2));
  cover.castShadow = cover.receiveShadow = true;
  cover.frustumCulled = false;
  group.add(cover);

  /* What she feels, small enough to look at: a bird, a cloud, an ember, and the little guard with his bell. */
  const bird = new THREE.Group(),
    bk = new Kit(high),
    feather = (p: THREE.Vector3) => mix('#8fae6a', '#e9e2c0', smooth(0.01, -0.02, p.y));
  bk.add(blob(0.036, high ? 3 : 2), feather, { scale: [0.8, 0.85, 1.15] });
  bk.add(blob(0.023, 2), (p) => mix('#c9793f', '#a9b56e', smooth(0.038, 0.026, p.y)), { at: [0, 0.026, 0.033] });
  bk.turned(
    [
      [0.005, 0],
      [0, 0.02],
    ],
    '#6a5540',
    { at: [0, 0.024, 0.054], turn: [90, 0, 0] },
    8,
  );
  for (const s of [-1, 1]) bk.ball(0.0035, '#1b1712', { at: [s * 0.015, 0.032, 0.047] });
  bk.box([0.012, 0.005, 0.055], '#7d9a58', { at: [0, 0.016, -0.058], turn: [28, 0, 0] });
  const small = new THREE.Mesh(bk.merge(), placeMaterial(u, { grain: 0.03 })),
    wing = (s: number) => {
      const w = new Kit(high);
      w.sheet(
        Array.from({ length: 4 }, (_, i) =>
          Array.from(
            { length: 6 },
            (_, j) =>
              [s * (j / 5) * 0.07, 0.006 * Math.sin((j / 5) * 3.1), (0.02 - i * 0.016) * (1 - 0.55 * (j / 5)) - 0.012 * (j / 5)] as P3,
          ),
        ),
        (p) => mix('#7d9a58', '#5f7a44', Math.abs(p.x) / 0.07),
      );
      const q = new THREE.Mesh(w.merge(), mat);
      q.position.set(s * 0.02, 0.012, 0);
      return q;
    };
  const wings = [wing(-1), wing(1)];
  bird.add(small, ...wings);
  group.add(bird);
  const puff = (color: string) => {
    const g = new THREE.Group(),
      stuff = new THREE.MeshStandardMaterial({
        color,
        roughness: 1,
        transparent: true,
        opacity: 0.92,
        emissive: color,
        emissiveIntensity: 0.12,
      });
    for (const [x, y, z, s] of [
      [0, 0, 0, 0.085],
      [-0.075, -0.018, 0.01, 0.06],
      [0.08, -0.014, 0, 0.064],
      [0.03, 0.045, -0.01, 0.058],
      [-0.035, 0.034, 0.01, 0.052],
      [0.12, -0.03, 0.012, 0.038],
      [-0.118, -0.034, 0, 0.034],
    ] as const) {
      const q = new THREE.Mesh(blob(s, high ? 4 : 3), stuff);
      q.position.set(x, y, z);
      g.add(q);
    }
    group.add(g);
    return { g, stuff };
  };
  const cloud = puff('#8c9cc2');
  const ember = new THREE.Mesh(
      blob(0.07, high ? 4 : 3),
      new THREE.ShaderMaterial({
        transparent: true,
        uniforms: { uT: { value: 0 }, uOn: { value: 0 } },
        vertexShader:
          'varying vec3 vP, vN, vE; uniform float uT; void main(){ vP = position; vec3 p = position * (1. + .025 * sin(position.y * 60. + uT * 1.4) + .02 * sin(position.x * 70. - uT * 1.1)); vN = normalize(normalMatrix * normal); vec4 e = modelViewMatrix * vec4(p, 1.); vE = normalize(-e.xyz); gl_Position = projectionMatrix * e; }',
        fragmentShader:
          'varying vec3 vP, vN, vE; uniform float uT, uOn; void main(){ float f = clamp(dot(normalize(vN), normalize(vE)), 0., 1.), w = sin(vP.y * 95. + sin(vP.x * 80.) * 1.6) * sin(vP.x * 88. + sin(vP.z * 70. + vP.y * 60.) * 1.8), crack = smoothstep(.34, .0, abs(w)), breath = .82 + .18 * sin(uT * 1.6 + vP.y * 30.); vec3 crust = mix(vec3(.10, .012, .006), vec3(.34, .035, .012), f), hot = mix(vec3(.62, .07, .012), vec3(.95, .30, .045), f * f); gl_FragColor = vec4(mix(crust, hot * breath, crack), uOn * smoothstep(0., .22, f)); }',
      }),
    ),
    heat = glowing('#ff7a30', 0.4);
  group.add(ember);
  const guard = new THREE.Group(),
    gk = new Kit(high);
  gk.turned(
    [
      [0, 0],
      [0.036, 0],
      [0.04, 0.01],
      [0.036, 0.075],
      [0.03, 0.1],
      [0.012, 0.108],
      [0, 0.108],
    ],
    (p) => (Math.abs(p.y - 0.05) < 0.006 ? new THREE.Color('#5c3b22') : new THREE.Color('#c79b58')),
  );
  gk.ball(0.026, '#a8714a', { at: [0, 0.128, 0] });
  gk.turned(
    [
      [0.027, 0],
      [0.032, 0.012],
      [0.024, 0.028],
      [0, 0.034],
    ],
    (p) => mix('#c9443a', '#e8b13c', 0.5 + 0.5 * Math.sin(p.y * 500)),
    { at: [0, 0.134, 0] },
  );
  for (const s of [-1, 1]) {
    gk.ball(0.0032, '#1b1712', { at: [s * 0.009, 0.13, 0.0245] });
    gk.pipe(
      [
        [0, 0.121, 0.026],
        [s * 0.007, 0.1185, 0.0255],
        [s * 0.014, 0.121, 0.022],
      ],
      0.0021,
      '#2a2018',
      6,
    );
  }
  gk.pipe(
    [
      [-0.03, 0.092, 0],
      [-0.045, 0.07, 0.01],
      [-0.038, 0.05, 0.02],
    ],
    0.008,
    '#c79b58',
    6,
  );
  const doll = new THREE.Mesh(gk.merge(), placeMaterial(u, { grain: 0.02 })),
    arm = new THREE.Group(),
    ak = new Kit(high);
  ak.pipe(
    [
      [0, 0, 0],
      [0.025, 0.02, 0.008],
      [0.03, 0.052, 0.012],
    ],
    0.008,
    '#c79b58',
    6,
  );
  ak.of('metal').turned(
    [
      [0.03, 0],
      [0.028, 0.006],
      [0.018, 0.026],
      [0.008, 0.034],
      [0, 0.036],
    ],
    '#d9a93f',
    { at: [0.03, 0.05, 0.012] },
  );
  ak.ball(0.0055, '#8a6a2a', { at: [0.03, 0.05, 0.012] });
  const bell = new THREE.Mesh(ak.merge(), placeMaterial(u, { grain: 0, roughness: 0.4 }));
  arm.position.set(0.03, 0.092, 0);
  arm.add(bell);
  guard.add(doll, arm);
  guard.scale.setScalar(1.55);
  group.add(guard);
  const rings = [0, 1].map(() => {
    const q = new THREE.Mesh(
      new THREE.TorusGeometry(1, 0.03, 6, 40),
      new THREE.MeshBasicMaterial({ color: '#ffe0a0', transparent: true, opacity: 0, depthWrite: false }),
    );
    group.add(q);
    return q;
  });

  /* Her drawing: the fear as a cloud with a face. It can go into the box. */
  const paper = drawing();
  paper.position.set(TABLE[0] - 0.13, TABLE[1] + 0.004, TABLE[2] + 0.02);
  paper.rotation.y = 0.12;
  group.add(paper);
  /* A cloth doll that belongs to the night. */
  const dk = new Kit(high);
  dk.soft([0.075, 0.1, 0.05], 0.022, '#d9604e', { at: [0, 0.05, 0] });
  dk.ball(0.036, '#e3bd94', { at: [0, 0.13, 0] });
  dk.ball(0.038, '#2f2622', { at: [0, 0.137, -0.01] });
  for (const s of [-1, 1]) {
    dk.soft([0.022, 0.07, 0.022], 0.01, '#e3bd94', { at: [s * 0.05, 0.065, 0.01], turn: [0, 0, s * 28] });
    dk.soft([0.026, 0.028, 0.075], 0.011, '#4f8a7c', { at: [s * 0.022, 0.012, 0.04] });
    dk.ball(0.004, '#1b1712', { at: [s * 0.012, 0.132, 0.034] });
  }
  const toy = new THREE.Mesh(dk.merge(), mat);
  toy.castShadow = true;
  group.add(toy);

  let lit = 0,
    pull = 0,
    shown = -1,
    inBox = 0,
    doll0 = 0,
    dimmed = 0,
    near = 0;
  const seen = { bird: 0, cloud: 0, ember: 0, bell: 0 },
    F = new THREE.Vector3(),
    aim = new THREE.Vector3(SHIRT[0], SHIRT[1] - 0.3, SHIRT[2]);
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'tuni', at: [0, 0, 0], turn: 0, pose: 'sit' },
      { id: 'near', who: 'karim', at: [0.47, 0, 0.0], turn: -8, pose: 'toRight' },
      { id: 'up', who: 'karim', at: [-0.5, 0, 0.62], turn: -157, pose: 'guard' },
      { id: 'by', who: 'dadi', at: [1.12, 0, 0.72], turn: -118, pose: 'sit' },
    ],
    light: { sun: '#ffb46a', sunAt: [-2.6, 1.9, 2.0], sunPower: 2.0, sky: '#8295c6', ground: '#5a4656', fill: 1.1, air: 0.42 },
    shots: {
      wide: { target: [-0.3, 0.95, -0.2], dir: [0.16, 0.12, 1], radius: 1.18, fov: 50, tall: [-0.34, 1.0, -0.2] },
      face: { target: [0.0, 0.96, 0.06], dir: [0.2, 0.0, 1], radius: 0.24, fov: 34 },
      chest: { target: [0.0, 0.8, 0.12], dir: [-0.22, 0.05, 1], radius: 0.3, fov: 36 },
      shadow: { target: [-0.95, 1.4, -1.0], dir: [0.42, -0.08, 1], radius: 0.86, fov: 48, tall: [-0.95, 1.35, -1.0] },
      shirt: { target: [-1.12, 1.28, -0.8], dir: [0.3, 0.02, 1], radius: 0.56, fov: 42 },
      torch: { target: [-0.6, 1.0, -0.2], dir: [0.75, 0.2, 1], radius: 1.05, fov: 50, tall: [-0.65, 1.05, -0.2] },
      pair: { target: [0.22, 0.95, 0.05], dir: [-0.12, 0.06, 1], radius: 0.5, fov: 40 },
      near: { target: [0.47, 1.12, 0.06], dir: [-0.42, -0.02, 1], radius: 0.28, fov: 36 },
      by: { target: [1.1, 1.0, 0.7], dir: [-1, 0.04, 0.5], radius: 0.34, fov: 38 },
      three: { target: [0.42, 0.85, 0.2], dir: [-0.3, 0.16, 1], radius: 0.92, fov: 48, tall: [0.46, 0.85, 0.2] },
      guard: { target: [-0.2, 1.12, 0.05], dir: [0.1, 0.02, 1], radius: 0.34, fov: 36 },
      table: { target: [0.03, 0.4, 0.72], dir: [0.08, 0.95, 1], radius: 0.3, fov: 38 },
      window: { target: [0.86, 1.3, -1.2], dir: [-0.12, 0.0, 1], radius: 0.56, fov: 42 },
      touch: { target: [0.36, 0.86, 0.05], dir: [-0.12, 0.3, 1], radius: 1.12, fov: 52, tall: [0.66, 0.86, 0.05] },
    },
    marks: {
      shirt: [SHIRT[0], SHIRT[1] - 0.28, SHIRT[2] + 0.06],
      shadow: [-1.0, 1.55, Z0 + 0.05],
      candle: [CHEST[0], CHEST[1] + 0.16, CHEST[2]],
      lantern: [LAMP[0], LAMP[1] + 0.1, LAMP[2] + 0.02],
      paper: [TABLE[0] - 0.13, TABLE[1] + 0.03, TABLE[2] + 0.02],
      box: [BOX[0], BOX[1] + 0.12, BOX[2]],
      doll: [0.98, BED + 0.2, -0.2],
      moon: [1.04, 1.36, Z0],
      near: [0.47, 1.08, 0.06],
      chest: [0, 0.74, 0.14],
      bird: [0, 0.74, 0.24],
      cloud: [0.02, 1.32, 0],
      ember: [0, 0.66, 0.26],
      bell: [...GUARD],
    },
    update(t, dt, moving, stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.85 * u.uDim.value,
        on = (id: string) => s.glow.includes(id);
      // A thing is put away while its question is asked and once it has been touched. When all three are done she sits looking at them, calm.
      const ready = (id: string) => on(id) || (s.touch.length > 0 ? !s.touch.includes(id) : stretch < 0.05 && s.poses.hero === 'notice');
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      // The flame leans and dips; the lower it stands, the higher the shadow reaches.
      const sway = moving ? Math.sin(t * 1.3) * 0.6 + Math.sin(t * 2.17 + 1) * 0.4 : 0.3,
        torch = !s.away.includes('up') && (s.poses.up ?? 'guard') === 'guard';
      lit = to(lit, torch ? 1 : 0, 2.2);
      flame.rotation.z = 0.12 * sway;
      flame.scale.set(1, 1 + 0.12 * sway, 1);
      halo.position.set(CHEST[0], CHEST[1] + 0.165, CHEST[2]);
      halo.material.opacity = (0.55 + 0.06 * sway) * dim;
      (flame.material as THREE.MeshBasicMaterial).opacity = dim;
      (warm.material as THREE.MeshBasicMaterial).opacity = (0.4 + 0.03 * sway) * dim;
      shirt.rotation.y = 0.05 * sway;
      shirt.position.x = SHIRT[0] + 0.008 * sway;
      F.set(CHEST[0] + 0.012 * sway, CHEST[1] + 0.17 + 0.05 * (1 - stretch), CHEST[2] - 0.12 * stretch - 0.02);
      for (const [i, { q, at }] of shapes.entries()) {
        const p = q.geometry.attributes.position as THREE.BufferAttribute,
          f = (Z0 + 0.02 + i * 0.002 - F.z) / (SHIRT[2] - F.z);
        for (let j = 0; j < p.count; j++)
          p.setXYZ(
            j,
            Math.max(X0 + 0.01, F.x + (shirt.position.x + at[j * 3]! * Math.cos(shirt.rotation.y) - F.x) * f),
            Math.min(H - 0.04, F.y + (SHIRT[1] + at[j * 3 + 1]! - F.y) * f),
            Z0 + 0.02 + i * 0.002,
          );
        p.needsUpdate = true;
        (q.material as THREE.MeshBasicMaterial).opacity = [0.2, 0.24, 0.3][i]! * (0.55 + 0.45 * stretch) * (1 - 0.88 * lit) * dim;
      }
      (pool.material as THREE.MeshBasicMaterial).opacity = 0.5 * lit * dim;
      onShirt.material.opacity = 0.34 * lit * dim;
      (ray.material as THREE.MeshBasicMaterial).opacity = 0.07 * lit * dim;
      ray.visible = lit > 0.02;
      // The quilt goes up with the fear and comes down with it.
      const pose = s.poses.hero ?? 'sit';
      pull = to(pull, pose === 'storm' || pose === 'startle' ? 1 : 0, 2.6);
      if (Math.abs(pull - shown) > 0.004) {
        shown = pull;
        const p = cover.geometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < p.array.length; i++) p.array[i] = rest[i]! + (up[i]! - rest[i]!) * pull;
        p.needsUpdate = true;
        cover.geometry.computeVertexNormals();
      }

      for (const id of ['bird', 'cloud', 'ember', 'bell'] as const) seen[id] = to(seen[id], on(id) ? 1 : 0, 2.4);
      const flap = moving ? Math.sin(t * (7 + 13 * stretch)) : 0.5,
        jump = 0.004 + 0.014 * stretch;
      bird.visible = seen.bird > 0.02;
      bird.scale.setScalar(1.5 * seen.bird);
      bird.position.set(0.012 * Math.sin(t * 2.2) * (0.3 + stretch), 0.74 + jump * Math.sin(t * 6.1), 0.25);
      bird.rotation.set(0, 0.55 + 0.25 * Math.sin(t * 0.9), 0);
      wings[0]!.rotation.z = -(0.15 + 0.75 * flap * (0.12 + stretch));
      wings[1]!.rotation.z = 0.15 + 0.75 * flap * (0.12 + stretch);
      // A cloud never stays as it was: it swells with the fear, thins, and drifts off.
      const drift = moving ? t : 1;
      cloud.g.visible = seen.cloud > 0.02;
      cloud.g.scale.setScalar(seen.cloud * (0.62 + 0.6 * stretch));
      cloud.g.position.set(
        -0.04 + 0.05 * Math.sin(drift * 0.35) + 0.2 * (1 - stretch),
        1.27 + 0.012 * Math.sin(drift * 0.8) + 0.07 * (1 - stretch),
        0.02,
      );
      cloud.stuff.opacity = 0.4 + 0.52 * stretch;
      cloud.g.children.forEach((c, i) => c.scale.setScalar(1 + 0.05 * Math.sin(drift * 0.9 + i * 1.7)));
      const hot = ember.material as THREE.ShaderMaterial;
      hot.uniforms.uT!.value = drift;
      hot.uniforms.uOn!.value = seen.ember;
      ember.visible = heat.visible = seen.ember > 0.02;
      ember.scale.setScalar(0.4 + 0.75 * stretch);
      ember.position.set(0, 0.67 + 0.006 * Math.sin(drift * 1.7), 0.27);
      heat.position.copy(ember.position);
      heat.scale.setScalar(0.18 + 0.36 * stretch);
      heat.material.opacity = 0.2 * seen.ember;
      // The guard rings hard while there is something to fear, and lets his arm down when it turns out to be a shirt.
      const ringing = seen.bell * stretch;
      guard.visible = seen.bell > 0.02;
      guard.scale.setScalar(1.55 * Math.max(0.001, seen.bell));
      guard.position.set(GUARD[0], GUARD[1] - 0.12 + 0.004 * Math.sin(drift * 1.4), GUARD[2]);
      guard.rotation.y = 0.28;
      arm.rotation.z = (moving ? 0.42 * Math.sin(t * 9) : 0.3) * ringing - 1.5 * (1 - stretch);
      rings.forEach((q, i) => {
        const c = moving ? (t * 0.7 + i / 2) % 1 : 0.35 + i * 0.3;
        q.position.set(GUARD[0] + 0.1, GUARD[1] + 0.12, GUARD[2] + 0.03);
        q.scale.setScalar(0.04 + 0.12 * c);
        (q.material as THREE.MeshBasicMaterial).opacity = 0.6 * Math.sin(Math.PI * c) * ringing;
        q.visible = ringing > 0.03;
      });

      // Before sleep: the drawing goes into the box, the doll comes to her side, the lantern is turned low.
      inBox = to(inBox, ready('box') ? 1 : 0, 2);
      const over = Math.sin(Math.PI * Math.min(1, inBox * 1.4)),
        slip = smooth(0.5, 1, inBox);
      paper.position.set(
        TABLE[0] - 0.13 + (BOX[0] - TABLE[0] + 0.13) * smooth(0, 0.55, inBox),
        TABLE[1] + 0.004 + 0.2 * over * (1 - slip) + 0.1 * slip * (1 - slip) * 2,
        TABLE[2] + 0.02 + (BOX[2] - TABLE[2] - 0.02) * smooth(0, 0.55, inBox),
      );
      paper.scale.set(1 - 0.5 * smooth(0, 0.5, inBox), 1, 1 - 0.92 * slip);
      paper.rotation.set(-1.45 * smooth(0.1, 0.5, inBox), 0.12 * (1 - inBox), 0);
      paper.visible = inBox < 0.96;
      doll0 = to(doll0, ready('doll') ? 1 : 0, 2.2);
      toy.position.set(0.98 - 1.24 * doll0, BED + 0.005 + 0.16 * Math.sin(Math.PI * doll0), -0.2 + 0.2 * doll0);
      toy.rotation.y = -0.4 + 0.75 * doll0;
      toy.scale.setScalar(1.25);
      dimmed = to(dimmed, ready('lantern') ? 1 : 0, 2.4);
      (glass.material as THREE.MeshBasicMaterial).opacity = (0.35 + 0.6 * dimmed) * dim;
      low.material.opacity = 0.5 * dimmed * dim;
      (night.material as THREE.MeshBasicMaterial).opacity = 0.36 * dimmed * dim;
      near = to(near, on('candle') ? 1 : 0, 2);
      halo.scale.setScalar(0.62 + 0.14 * near);
    },
    carry(torch) {
      const goal = group.localToWorld(aim.clone());
      group.worldToLocal(ray.position.copy(torch).addScaledVector(goal.clone().sub(torch).normalize(), 0.09));
      const a = ray.position.clone(),
        b = aim.clone();
      ray.scale.set(1, 1, a.distanceTo(b));
      ray.lookAt(goal);
      return goal;
    },
  };
};

/** Wax crayon on squared paper: a grey-blue cloud with round eyes, a girl beside it, a sun. */
function drawing() {
  const c = document.createElement('canvas');
  c.width = 360;
  c.height = 260;
  const g = c.getContext('2d')!,
    r = seeded(5);
  g.fillStyle = '#fbf6e8';
  g.fillRect(0, 0, 360, 260);
  g.lineCap = 'round';
  const rub = (x: number, y: number, a: number, b: number, col: string) => {
    g.strokeStyle = col;
    g.lineWidth = 7;
    for (let i = -b; i < b; i += 6) {
      const w = a * Math.sqrt(1 - (i / b) ** 2);
      g.beginPath();
      g.moveTo(x - w + r() * 6, y + i);
      g.lineTo(x + w - r() * 6, y + i + 4 - r() * 5);
      g.stroke();
    }
  };
  rub(212, 104, 88, 44, '#8fa0c8');
  rub(150, 122, 40, 26, '#8fa0c8');
  rub(276, 124, 42, 26, '#8fa0c8');
  g.fillStyle = '#ffffff';
  for (const x of [192, 236]) {
    g.beginPath();
    g.arc(x, 98, 14, 0, 7);
    g.fill();
  }
  g.fillStyle = '#33405c';
  for (const x of [189, 233]) {
    g.beginPath();
    g.arc(x, 101, 6, 0, 7);
    g.fill();
  }
  g.strokeStyle = '#33405c';
  g.lineWidth = 4;
  g.beginPath();
  g.arc(214, 122, 11, 0.2, 2.9);
  g.stroke();
  g.strokeStyle = '#d9502f';
  g.lineWidth = 5;
  g.beginPath();
  g.arc(66, 156, 15, 0, 7);
  g.moveTo(66, 171);
  g.lineTo(48, 214);
  g.lineTo(84, 214);
  g.closePath();
  g.moveTo(58, 214);
  g.lineTo(56, 236);
  g.moveTo(74, 214);
  g.lineTo(76, 236);
  g.moveTo(60, 184);
  g.lineTo(40, 192);
  g.moveTo(72, 184);
  g.lineTo(94, 172);
  g.stroke();
  rub(44, 42, 20, 20, '#e8b13c');
  g.strokeStyle = '#e8b13c';
  g.lineWidth = 4;
  for (let i = 0; i < 8; i++) {
    const a = i * 0.785;
    g.beginPath();
    g.moveTo(44 + Math.cos(a) * 27, 42 + Math.sin(a) * 27);
    g.lineTo(44 + Math.cos(a) * 38, 42 + Math.sin(a) * 38);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return new THREE.Mesh(
    new THREE.PlaneGeometry(0.2, 0.145).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, side: THREE.DoubleSide }),
  );
}
