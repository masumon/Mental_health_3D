import * as THREE from 'three';
import { Kit, grass, mix, palm, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { sky } from './outside';
import type { PlaceMaker } from './types';
import { halo } from './walls';

const WOOD = '#7a5a3e',
  FADED = new THREE.Color('#77777c'),
  WHITE = new THREE.Color('#ffffff');
/** The line in the yard runs here, between the two houses. Everything to the left was there first. */
const LINE = 0.78,
  MAT_Y = 0.02;
/** Five enamel plates, each with its owner's rim. The father's lies across the line. */
const PLATES = {
  ma: [0.02, MAT_Y, 0.6] as P3,
  meye: [-0.56, MAT_Y, 0.66] as P3,
  chhele: [0.46, MAT_Y, 0.58] as P3,
  baba: [0.96, MAT_Y, 0.66] as P3,
  bou: [1.44, MAT_Y, 0.52] as P3,
};
const RIMS: Record<keyof typeof PLATES, string> = { ma: '#b2332c', meye: '#d99a2b', chhele: '#3f8a4f', baba: '#2f5f92', bou: '#b4568c' };

/**
 * One yard, two doors, an evening. The old house on the left; on the right one of new tin, three months old. A mat between them with plates.
 * She has laid four for twelve years. One evening that is one too many, another evening one too few.
 * `stretch` is how far apart the two houses have moved: the line in the ground opens, and the houses step back from it. It narrows, it never quite goes.
 * In the glow: `panch` lays the fifth plate, `tin` takes the father's away, `juta` lights the shoes at the new door, `chhoto` the small ones at the old door.
 */
export const duighor: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(91),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  const mesh = (g: THREE.BufferGeometry, mat: THREE.Material, into: THREE.Object3D = group, cast = true) => {
    const q = new THREE.Mesh(g, mat);
    q.castShadow = cast;
    q.receiveShadow = true;
    q.frustumCulled = false;
    into.add(q);
    return q;
  };

  /* A yard swept every morning, by two brooms now: the strokes meet at the line. */
  k.add(
    new THREE.PlaneGeometry(13, 9, 90, 62).rotateX(-Math.PI / 2),
    (p) => {
      const side = p.x < LINE ? 1 : -1,
        stroke = Math.sin(p.z * 21 + side * p.x * 13);
      return mix('#a88359', '#bd986b', 0.5 + 0.22 * stroke + 0.2 * Math.sin(p.x * 1.7) * Math.sin(p.z * 2.1)).lerp(
        new THREE.Color('#6f7d3f'),
        0.75 * smooth(4.2, 6, Math.hypot(p.x - LINE, p.z * 1.25)),
      );
    },
    { at: [LINE, 0, 0.3], of: 'earth' },
  );
  for (let i = 0; i < (high ? 90 : 36); i++) {
    const a = r() * 6.28,
      d = 4.6 + r() * 1.7,
      x = LINE + Math.cos(a) * d,
      z = 0.3 + Math.sin(a) * d * 0.72;
    if (z < 2.4) grass(k, [x, 0, z], 0.1 + r() * 0.16, r, '#5f7a40', '#7d8f48');
  }
  // The mat of split cane, with a red edge.
  k.box(
    [2.5, 0.014, 1.3],
    (p) =>
      Math.abs(p.z - 0.3) > 0.6 || Math.abs(p.x - 0.42) > 1.2
        ? new THREE.Color('#a4473b')
        : mix('#cbb078', '#b99a5f', 0.5 + 0.5 * Math.sin(p.x * 95) * Math.sin(p.z * 95)),
    { at: [0.42, 0.008, 0.3], of: 'straw' },
  );
  // Rice under its lid, a bowl of lentils, a jug, a lantern.
  m.turned(
    [
      [0, 0],
      [0.09, 0],
      [0.13, 0.05],
      [0.128, 0.12],
      [0.14, 0.125],
      [0.12, 0.135],
      [0.03, 0.165],
      [0.02, 0.18],
      [0, 0.182],
    ],
    '#a7aeaa',
    { at: [-0.1, MAT_Y, 0.86] },
  );
  m.turned(
    [
      [0, 0],
      [0.055, 0],
      [0.09, 0.05],
      [0.094, 0.052],
      [0.08, 0.04],
      [0, 0.038],
    ],
    (p) => (p.y > 0.03 && Math.hypot(p.x - 0.24, p.z - 0.86) < 0.082 ? new THREE.Color('#d9a441') : new THREE.Color('#b8beb9')),
    { at: [0.24, MAT_Y, 0.86] },
  );
  m.turned(
    [
      [0, 0],
      [0.06, 0],
      [0.075, 0.06],
      [0.05, 0.13],
      [0.04, 0.16],
      [0.052, 0.18],
      [0.04, 0.178],
    ],
    '#9aa19c',
    { at: [-0.86, MAT_Y, 0.42] },
  );
  m.turned(
    [
      [0, 0],
      [0.07, 0],
      [0.075, 0.03],
      [0.05, 0.05],
      [0.03, 0.055],
    ],
    '#4d6b66',
    { at: [0.72, MAT_Y, 0.93] },
  ).turned(
    [
      [0.032, 0.17],
      [0.05, 0.18],
      [0.03, 0.21],
      [0, 0.215],
    ],
    '#4d6b66',
    { at: [0.72, MAT_Y, 0.93] },
  );
  k.turned(
    [
      [0.03, 0.055],
      [0.05, 0.1],
      [0.046, 0.14],
      [0.032, 0.17],
    ],
    '#ffe2a0',
    { at: [0.72, MAT_Y, 0.93], of: 'plain' },
  );
  for (const s of [-1, 1])
    m.pipe(
      [
        [0.72 + s * 0.07, 0.04, 0.93],
        [0.72 + s * 0.085, 0.14, 0.93],
        [0.72 + s * 0.04, 0.27, 0.93],
      ],
      0.004,
      '#4d6b66',
      10,
    );
  mesh(k.merge(), placeMaterial(u, { grain: 0.08, side: THREE.DoubleSide }));
  mesh(m.merge(), placeMaterial(u, { roughness: 0.38, metalness: 0.35, grain: 0, side: THREE.DoubleSide }));

  /* The line: a crack in dry ground, wider where people step over it most. */
  const jag: P3[][] = [];
  for (let i = 0; i <= 60; i++) {
    const z = -2.7 + i * 0.085,
      w = (0.05 + 0.035 * Math.sin(i * 1.7) + 0.03 * Math.sin(i * 0.6 + 1)) * smooth(-2.7, -2.1, z) * smooth(2.4, 1.6, z) + 0.004,
      c = 0.03 * Math.sin(i * 0.9) + 0.02 * Math.sin(i * 2.3);
    jag.push([
      [c - w, 0, z],
      [c - w * 0.3, -0.002, z],
      [c + w * 0.35, -0.002, z],
      [c + w, 0, z],
    ]);
  }
  const crack = mesh(
    new Kit(high).sheet(jag, (p) => mix('#2c1f18', '#6a4c36', smooth(0.02, 0.09, Math.abs(p.x))), { of: 'earth' }).merge(),
    placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }),
    group,
    false,
  );
  crack.position.set(LINE, 0.004, 0);
  // Where the line passes under the mat, the mat has a fold.
  const crease = mesh(new Kit(high).soft([0.05, 0.022, 1.26], 0.01, '#a98a52', { of: 'straw' }).merge(), placeMaterial(u, { grain: 0.06 }));
  crease.position.set(LINE, 0.014, 0.3);

  /* Two house fronts, each drawn round its own door. */
  const house = (fresh: boolean) => {
    const w = new Kit(high),
      t = new Kit(high).of('metal'),
      g = new THREE.Group(),
      dx = fresh ? -0.22 : 0.3;
    const mud = (p: THREE.Vector3) => mix(p.y < 0.07 ? '#8a6548' : '#b08b66', '#c7a37b', 0.4 + 0.35 * Math.sin(p.x * 3.3 + p.z * 5));
    w.soft([3.0, 0.26, 1.0], 0.05, mud, { at: [0, 0.1, 0.12], of: 'mud' }).soft([0.8, 0.12, 0.34], 0.04, mud, {
      at: [dx, 0.05, 0.74],
      of: 'mud',
    });
    const tin: P3[][] = [];
    for (let i = 0; i <= 6; i++)
      tin.push(
        Array.from(
          { length: high ? 73 : 49 },
          (_, j) => [-1.4 + (j * 2.8) / (high ? 72 : 48), 0.22 + i * 0.32, -0.3 + (j % 2) * 0.024] as P3,
        ),
      );
    w.sheet(
      tin,
      fresh
        ? (p) => mix('#8fb3c4', '#a9c8d4', 0.5 + 0.5 * Math.sin(p.x * 2.1 + p.y))
        : (p) => mix('#7d9a90', '#8a6a4f', 0.62 * smooth(0.9, 0.3, p.y) * (0.5 + 0.5 * Math.sin(p.x * 7)) + 0.16),
      { of: 'metal' },
    );
    // The door stands open; behind it a lit room, or a dark one.
    const paint = fresh ? '#3f7d6a' : '#5d4634';
    w.box([0.76, 1.6, 0.03], '#241a16', { at: [dx, 1.02, -0.265] });
    for (const s of [-1, 1]) w.box([0.07, 1.7, 0.07], paint, { at: [dx + s * 0.41, 1.05, -0.25] });
    w.box([0.95, 0.07, 0.07], paint, { at: [dx, 1.87, -0.25] });
    w.box([0.38, 1.56, 0.03], (p) => (Math.abs(p.y - 1.0) < 0.02 ? new THREE.Color(paint).multiplyScalar(0.7) : new THREE.Color(paint)), {
      at: [dx + (fresh ? 0.56 : -0.56), 1.02, -0.1],
      turn: [0, fresh ? -64 : 64, 0],
    });
    const bx = fresh ? 0.82 : -0.72;
    w.box([0.56, 0.56, 0.03], '#2b201a', { at: [bx, 1.3, -0.265] });
    for (const [a, b, c, d] of [
      [0, 0.3, 0.66, 0.05],
      [0, -0.3, 0.66, 0.05],
      [0.3, 0, 0.05, 0.6],
      [-0.3, 0, 0.05, 0.6],
    ] as const)
      w.box([c, d, 0.06], paint, { at: [bx + a, 1.3 + b, -0.25] });
    for (let i = 1; i < 5; i++) t.rod([bx - 0.28 + i * 0.112, 1.02, -0.24], [bx - 0.28 + i * 0.112, 1.58, -0.24], 0.007, '#4b4540');
    const roof: P3[][] = [];
    for (let i = 0; i <= 2; i++)
      roof.push(
        Array.from({ length: high ? 85 : 57 }, (_, j) => [-1.6 + (j * 3.2) / (high ? 84 : 56), 2.62 - i * 0.27, -0.7 + i * 0.66] as P3).map(
          (p, j) => [p[0], p[1] + (j % 2) * 0.022, p[2]] as P3,
        ),
      );
    w.sheet(
      roof,
      fresh
        ? '#b9cbd2'
        : (p) => mix('#9aa09c', '#a0623f', 0.7 * smooth(0.3, 0.8, 0.5 + 0.5 * Math.sin(p.x * 2.7 + 1) * Math.sin(p.z * 4.3))),
      { of: 'metal' },
    );
    for (const x of [-1.4, 1.4]) w.rod([x, 0.2, 0.5], [x, 2.12, 0.52], fresh ? 0.032 : 0.04, fresh ? '#6d8a93' : '#b99c62');
    w.rod([-1.5, 2.12, 0.52], [1.5, 2.12, 0.52], 0.03, fresh ? '#6d8a93' : '#b99c62');
    if (fresh) {
      // Everything is new, and there is not much of it: a bucket, one plant in a pot, the band of paper flowers from the wedding day.
      t.turned(
        [
          [0, 0],
          [0.1, 0],
          [0.135, 0.22],
          [0.142, 0.225],
          [0.13, 0.22],
          [0.1, 0.012],
        ],
        '#c9d3d6',
        { at: [-1.05, 0.23, 0.3] },
      );
      w.turned(
        [
          [0, 0],
          [0.07, 0],
          [0.095, 0.13],
          [0.085, 0.135],
          [0, 0.12],
        ],
        '#b5654a',
        { at: [0.62, 0.23, 0.42] },
      );
      for (let i = 0; i < 6; i++)
        w.rod(
          [0.62, 0.35, 0.42],
          [0.62 + Math.cos(i * 1.05) * 0.09, 0.5 + (i % 3) * 0.03, 0.42 + Math.sin(i * 1.05) * 0.09],
          0.005,
          '#5f8a4a',
        );
      for (let i = 0; i < 15; i++) w.ball(0.024, ['#c94f7a', '#e2b04a', '#f0e3d0'][i % 3]!, { at: [dx - 0.42 + i * 0.06, 1.96, -0.2] });
    } else {
      // Twelve years of living: clay pots, a broom, a child's slate and a kite, chalk marks of how tall they have grown.
      for (const [x, z, s] of [
        [-1.12, 0.26, 1],
        [-0.86, 0.36, 0.72],
      ] as const)
        w.turned(
          [
            [0, 0],
            [0.1 * s, 0],
            [0.16 * s, 0.1 * s],
            [0.15 * s, 0.19 * s],
            [0.08 * s, 0.25 * s],
            [0.1 * s, 0.29 * s],
            [0.08 * s, 0.285 * s],
          ],
          '#a4623f',
          { at: [x, 0.23, z], of: 'mud' },
        );
      w.box([0.2, 0.15, 0.012], '#2f3a3a', { at: [0.92, 0.33, 0.2], turn: [-16, -12, 0] })
        .box([0.24, 0.02, 0.02], WOOD, { at: [0.92, 0.415, 0.18], turn: [-16, -12, 0] })
        .box([0.24, 0.02, 0.02], WOOD, { at: [0.92, 0.25, 0.22], turn: [-16, -12, 0] });
      w.add(new THREE.PlaneGeometry(0.3, 0.3), (p) => (p.x + p.y > 1.12 + 1.42 ? new THREE.Color('#d8553f') : new THREE.Color('#efc35a')), {
        at: [1.12, 1.42, -0.255],
        turn: [0, 0, 45],
        of: 'plain',
      });
      for (let i = 0; i < 7; i++) w.box([0.05 - (i % 2) * 0.02, 0.006, 0.004], '#f2ecdc', { at: [dx + 0.49, 0.95 + i * 0.075, -0.212] });
      for (let i = 0; i < 26; i++)
        w.ball(0.03 + r() * 0.015, i % 4 ? '#5f8a4a' : '#e59a2c', { at: [-1.36 + r() * 0.3, 0.28 + r() * 0.3, 0.66 + r() * 0.2] });
    }
    mesh(w.merge(), placeMaterial(u, { grain: 0.08, side: THREE.DoubleSide }), g);
    mesh(t.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.35, grain: 0, side: THREE.DoubleSide }), g);
    const light = new THREE.Mesh(
      new THREE.PlaneGeometry(0.74, 1.58),
      new THREE.MeshBasicMaterial({ color: '#f2b765', transparent: true, opacity: 0.6, depthWrite: false }),
    );
    light.position.set(dx, 1.02, -0.245);
    g.add(light);
    const spill = halo('#ffb861', 1.9, [dx, 0.98, 0.0]);
    g.add(spill);
    group.add(g);
    return { g, light: light.material as THREE.MeshBasicMaterial, spill, now: 0.6 };
  };
  const OLD: P3 = [-1.35, 0, -1.75],
    NEW: P3 = [2.75, 0, -1.75],
    old = house(false),
    fresh = house(true);
  old.g.rotation.y = 0.3;
  fresh.g.rotation.y = -0.36;

  /* Shoes tell where people are: his at the new door, two small pairs at the old one. */
  const pair = (color: string, size: number, at: P3, turn: number) => {
    const q = new Kit(high);
    for (const s of [-1, 1]) {
      q.soft([0.082 * size, 0.022 * size, 0.24 * size], 0.01 * size, color, {
        at: [s * 0.055 * size, 0.012 * size, s * 0.012],
        turn: [0, s * 4, 0],
      });
      q.pipe(
        [
          [s * 0.055 * size - 0.036 * size, 0.024 * size, 0.0],
          [s * 0.055 * size, 0.056 * size, 0.035 * size],
          [s * 0.055 * size + 0.036 * size, 0.024 * size, 0.0],
        ],
        0.009 * size,
        new THREE.Color(color).multiplyScalar(0.6).getStyle(),
        8,
      );
    }
    const x = mesh(q.merge(), placeMaterial(u, { grain: 0.03 }));
    x.position.set(...at);
    x.rotation.y = turn;
    return x;
  };
  const his = pair('#5d4436', 1.12, [2.12, 0.004, -0.72], -0.5);
  pair('#d99a2b', 0.78, [-0.98, 0.004, -0.74], 0.24);
  pair('#3f8a4f', 0.62, [-0.74, 0.004, -0.68], 0.05);
  const lit = halo('#ffd58a', 0.7, [2.12, 0.1, -0.66]),
    small = halo('#ffd58a', 0.66, [-0.86, 0.1, -0.64]);
  group.add(lit, small);

  /* The plates. Each grey until somebody asks what its owner needs. */
  const plates = (Object.keys(PLATES) as (keyof typeof PLATES)[]).map((id) => {
    const at = PLATES[id],
      g = new THREE.Group(),
      mat = placeMaterial(u, { roughness: 0.35, grain: 0, side: THREE.DoubleSide });
    g.position.set(...at);
    group.add(g);
    mesh(
      new Kit(high)
        .of('plain')
        .turned(
          [
            [0, 0.003],
            [0.085, 0.003],
            [0.108, 0.016],
            [0.128, 0.022],
            [0.13, 0.026],
            [0.107, 0.021],
            [0.083, 0.008],
            [0, 0.008],
          ],
          (p) => (Math.hypot(p.x, p.z) > 0.112 ? new THREE.Color(RIMS[id]) : new THREE.Color('#f3f1e6')),
          {},
          high ? 30 : 18,
        )
        .merge(),
      mat,
      g,
    );
    const rice = mesh(
      new Kit(high)
        .ball(0.062, (p) => mix('#fbf8ea', '#e6dfc6', 0.5 + 0.5 * Math.sin(p.x * 260) * Math.sin(p.z * 240 + p.y * 200)), {
          scale: [1, 0.5, 1],
          at: [-0.012, 0.014, -0.01],
        })
        .ball(0.02, '#6f8f3d', { scale: [1.3, 0.5, 0.9], at: [0.06, 0.013, 0.03] })
        .ball(0.018, '#b5652f', { scale: [1.5, 0.6, 0.8], at: [0.02, 0.014, 0.066] })
        .merge(),
      mat,
      g,
    );
    const ring = halo('#ffdc9a', 0.62, [at[0], at[1] + 0.05, at[2]]);
    group.add(ring);
    return { id, g, mat, rice, ring, now: 1, shine: 0 };
  });

  /* Dusk behind it all: palms, a few dark trees, the first star. */
  const dome = sky(u, { top: '#2b3560', low: '#d08a5c', glow: '#8a4a34', sun: new THREE.Vector3(-0.35, 0.05, -1), cloud: 0.5 }),
    land = new Kit(high);
  for (let i = 0; i < (high ? 9 : 5); i++) tree(land, [-13 + i * 3.4 + r(), -0.1, -7 - r() * 7], 3.2 + r() * 2, r, 1);
  for (let i = 0; i < 5; i++) palm(land, [-9 + i * 4.6 + r(), -0.1, -5.6 - r() * 4], 4.6 + r() * 1.8, r);
  group.add(dome);
  mesh(land.merge(), placeMaterial(u, { color: '#6f6f86', grain: 0.05, side: THREE.DoubleSide }), group, false);
  const lamp = halo('#ffb65c', 1.5, [0.72, 0.16, 0.96]);
  group.add(lamp);

  let apart = 0;
  return {
    group,
    hero: 'hero',
    pull: 0,
    // He and the girl are there twice: at the mat, and standing in the yard. A scene shows one of each.
    cast: [
      { id: 'hero', who: 'sajeda', at: [0, MAT_Y - 0.01, 0.0], turn: 0, pose: 'huddle' },
      { id: 'meye', who: 'jhuma', at: [-0.6, MAT_Y - 0.01, 0.12], turn: 16, pose: 'floorBy' },
      { id: 'chhele', who: 'shanto', at: [0.46, MAT_Y - 0.01, 0.12], turn: -6, pose: 'huddle', extra: true },
      { id: 'bosha', who: 'motin', at: [1.02, MAT_Y - 0.01, 0.06], turn: -16, pose: 'huddle' },
      { id: 'baba', who: 'motin', at: [LINE, 0, -0.95], turn: 0, pose: 'lost' },
      { id: 'bou', who: 'kajol', at: [1.86, 0, -0.42], turn: -34, pose: 'standing' },
      { id: 'jhuma', who: 'jhuma', at: [LINE, 0, -0.34], turn: 0, pose: 'standing' },
      { id: 'para', who: 'dadi', at: [-1.5, 0, 0.36], turn: 46, pose: 'standing' },
    ],
    light: { sun: '#ffc78c', sunAt: [1.2, 1.9, 3.0], sunPower: 2.2, sky: '#8f93c4', ground: '#7a5f4c', fill: 1.55, air: 0.55 },
    shots: {
      wide: { target: [0.6, 0.92, -0.5], dir: [0.02, 0.2, 1], radius: 1.95, fov: 52, tall: [0.62, 0.95, -0.4] },
      thala: { target: [0.36, 0.08, 0.56], dir: [0.08, 0.86, 1], radius: 0.86, fov: 44 },
      ekta: { target: [0.94, 0.06, 0.62], dir: [-0.16, 0.74, 1], radius: 0.34, fov: 38 },
      face: { target: [0, 0.83, 0.08], dir: [0.32, 0.0, 1], radius: 0.27, fov: 34 },
      body: { target: [0.02, 0.56, 0.18], dir: [-0.26, 0.12, 1], radius: 0.52, fov: 40 },
      meye: { target: [-0.56, 0.72, 0.18], dir: [0.3, 0.02, 1], radius: 0.29, fov: 36 },
      pair: { target: [-0.28, 0.6, 0.14], dir: [0.08, 0.14, 1], radius: 0.68, fov: 42 },
      bou: { target: [1.8, 1.36, -0.38], dir: [-0.5, -0.02, 1], radius: 0.34, fov: 36 },
      notun: { target: [1.98, 0.95, -0.7], dir: [-0.42, 0.06, 1], radius: 1.02, fov: 46 },
      juta: { target: [2.1, 0.1, -0.7], dir: [-0.4, 0.5, 1], radius: 0.36, fov: 38 },
      chhoto: { target: [-0.86, 0.1, -0.7], dir: [-0.35, 0.9, 0.5], radius: 0.36, fov: 38 },
      baba: { target: [LINE, 1.44, -0.92], dir: [-0.22, 0.0, 1], radius: 0.33, fov: 36 },
      majhe: { target: [LINE, 1.0, -0.95], dir: [0.0, 0.1, 1], radius: 1.42, fov: 50, tall: [LINE, 1.05, -0.95] },
      jhuma: { target: [LINE, 1.08, -0.3], dir: [0.2, 0.0, 1], radius: 0.31, fov: 36 },
      dag: { target: [LINE, 0.3, -0.2], dir: [0.04, 0.55, 1], radius: 0.95, fov: 46 },
      para: { target: [-1.44, 1.3, 0.4], dir: [0.5, 0.0, 1], radius: 0.34, fov: 36 },
      touch: { target: [0.44, 0.1, 0.56], dir: [0.02, 0.84, 1], radius: 1.14, fov: 46 },
    },
    marks: {
      'hot-head': [0, 0.98, 0.1],
      'hot-eyes': [0, 0.86, 0.17],
      'hot-throat': [0, 0.69, 0.13],
      'hot-chest': [0, 0.57, 0.17],
      'hot-belly': [0, 0.4, 0.22],
      ma: [PLATES.ma[0], 0.08, PLATES.ma[2]],
      meye: [PLATES.meye[0], 0.08, PLATES.meye[2]],
      chhele: [PLATES.chhele[0], 0.08, PLATES.chhele[2]],
      baba: [PLATES.baba[0], 0.08, PLATES.baba[2]],
      bou: [PLATES.bou[0], 0.08, PLATES.bou[2]],
    },
    update(t, dt, moving, stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.85 * u.uDim.value,
        on = (id: string) => s.glow.includes(id),
        here = (id: string) => !s.away.includes(id);
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      // The houses step away from each other, and the line opens. A hair of it always stays.
      apart = to(apart, stretch, 1.4);
      crack.scale.x = 0.1 + 1.25 * apart;
      crease.scale.y = 0.35 + 1.1 * apart;
      old.g.position.set(OLD[0] - 0.24 * apart, 0, OLD[2]);
      fresh.g.position.set(NEW[0] + 0.24 * apart, 0, NEW[2]);
      // Someone home, a light in the door. His shoes stand at the new house when he is not in the yard.
      const flick = moving ? 0.97 + 0.03 * Math.sin(t * 7.3) * Math.sin(t * 3.1) : 1,
        away = !here('baba') && !here('bosha');
      for (const [h, up] of [
        [old, 0.62],
        [fresh, away || here('bou') ? 0.72 : 0.4],
      ] as const) {
        h.now = to(h.now, up, 1.6);
        h.light.opacity = h.now * flick * dim;
        h.spill.material.opacity = 0.42 * h.now * flick * dim;
      }
      his.visible = away;
      lit.material.opacity = on('juta') && away ? 0.55 * dim : 0;
      small.material.opacity = on('chhoto') ? 0.55 * dim : 0;
      lamp.material.opacity = 0.62 * flick * dim;
      for (const p of plates) {
        const asked = s.touch.length > 0,
          shown = p.id === 'bou' ? on('panch') || on('bou') || asked : p.id !== 'baba' || !on('tin');
        p.g.visible = shown;
        p.rice.visible = p.id !== 'baba' || !away || asked;
        p.now = to(p.now, on(p.id) || !asked || !s.touch.includes(p.id) ? 1 : 0, 2.4);
        p.mat.color.copy(FADED).lerp(WHITE, p.now);
        p.shine = to(p.shine, shown && on(p.id) ? 1 : 0, 3);
        p.ring.material.opacity = 0.5 * p.shine * dim;
      }
    },
  };
};
