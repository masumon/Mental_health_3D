import * as THREE from 'three';
import { Kit, blob, grass, hut, mix, palm, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { chicken } from './hens';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

/** The raised clay veranda: its height, its front edge and the wall behind it. */
const TOP = 0.41,
  EDGE = 0.13,
  WALL = -1.62;
/** Where the house begins and ends. Left of it the yard is open. */
const X0 = -1.5,
  X1 = 3.7;
/** Three clay pots, planted on the same day. His stands nearest to him. */
const POTS = [-1.24, -0.94, -0.62] as const,
  POT_Z = -0.12;
/** Five seeds, thrown down, and the same five in a row. */
const SEEDS: { from: P3; to: P3 }[] = [
  [0.24, -0.02],
  [0.35, 0.05],
  [0.29, -0.13],
  [0.41, -0.07],
  [0.2, -0.1],
].map(([x, z], i) => ({ from: [x!, TOP + 0.03, z!], to: [0.18 + i * 0.062, TOP + 0.03, 0.02] }));
/** The clay, first a lump, then a bird. */
const CLAY: P3 = [-0.3, TOP + 0.026, 0.0];
/** The marks on the wall: the boy next door, himself today, himself a year ago. */
const MARK_X = -0.62,
  HIS = 1.36,
  OTHERS = 1.62,
  LAST = 1.18;

/**
 * The clay house of Roton's family in the afternoon: a raised veranda, a tin roof on bamboo posts, an open yard with hens.
 * Of three seedlings planted on one day, his is the small one. It straightens as `stretch` falls, and never grows as tall as the others:
 * it is another plant, with a flower of its own. Nothing here says that he catches up.
 */
export const matirghor: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(271),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  const mid = (X0 + X1) / 2,
    wide = X1 - X0;

  /* The veranda of beaten clay, wiped with a wet cloth, and one low step for short legs. */
  const clay = (p: THREE.Vector3) => mix('#b8926a', '#cba981', 0.5 + 0.5 * Math.sin(p.x * 3.1 + Math.sin(p.z * 7) * 0.8));
  k.soft([wide, TOP, EDGE - WALL + 0.1], 0.05, clay, { at: [mid, TOP / 2, (EDGE + WALL) / 2], of: 'mud' });
  k.soft([0.62, 0.12, 0.3], 0.035, clay, { at: [0, 0.06, EDGE + 0.17], of: 'mud' });
  k.box([wide + 0.02, 0.07, 0.012], '#6f5a48', { at: [mid, 0.045, EDGE + 0.046], of: 'mud' });

  /* The wall: clay below, a white border painted by hand, a door and a small window with wooden bars. */
  k.box(
    [wide, 2.3, 0.22],
    (p) =>
      p.y < TOP + 0.43
        ? mix('#8f6f52', '#a08060', 0.5 + 0.5 * Math.sin(p.x * 4))
        : mix('#c7a47b', '#d8b88f', 0.5 + 0.5 * Math.sin(p.x * 2.3 + p.y * 3)),
    { at: [mid, TOP + 1.15, WALL - 0.11], of: 'mud' },
  );
  for (let i = 0; i < 34; i++)
    k.add(new THREE.CircleGeometry(0.022, 7), '#efe3cc', { at: [X0 + 0.12 + i * 0.152, TOP + 0.44 + 0.012 * (i % 2), WALL + 0.004] });
  k.box([0.86, 1.72, 0.06], (p) => mix('#6b4a30', '#7f5b3d', 0.5 + 0.5 * Math.sin(p.x * 60)), {
    at: [1.75, TOP + 0.86, WALL + 0.02],
    of: 'wood',
  }).box([0.012, 1.66, 0.012], '#3e2b1d', { at: [1.75, TOP + 0.86, WALL + 0.055] });
  k.box([0.62, 0.62, 0.05], '#33302c', { at: [0.5, TOP + 1.22, WALL + 0.012] });
  for (let i = 0; i < 5; i++)
    k.rod([0.26 + i * 0.12, TOP + 0.92, WALL + 0.05], [0.26 + i * 0.12, TOP + 1.52, WALL + 0.05], 0.012, '#7a5a3c');
  for (const y of [0.9, 1.54]) k.box([0.72, 0.05, 0.08], '#7a5a3c', { at: [0.5, TOP + y, WALL + 0.03], of: 'wood' });

  /* The tin roof on bamboo posts. */
  for (const x of [X0 + 0.1, 0.98, 2.3, X1 - 0.1]) {
    k.rod(
      [x, TOP - 0.02, EDGE - 0.07],
      [x, 2.62, EDGE - 0.02],
      0.034,
      (p) => mix('#c9a865', '#a98a4d', smooth(0.8, 1, Math.sin(p.y * 17))),
      0.03,
    );
  }
  k.rod([X0 - 0.25, 2.6, EDGE - 0.02], [X1 + 0.25, 2.6, EDGE - 0.02], 0.032, '#b6965a');
  const N = 131,
    tin = (y: number, z: number): P3[] =>
      Array.from({ length: N }, (_, j) => [X0 - 0.4 + (j / (N - 1)) * (wide + 0.8), y + (j % 2) * 0.034, z] as P3);
  k.sheet(
    [tin(3.5, WALL - 0.7), tin(2.58, EDGE + 0.42)],
    (p) => mix('#8f9a9c', '#b7826a', smooth(0.35, 0.9, 0.5 + 0.5 * Math.sin(p.x * 1.7) * Math.sin(p.z * 2.3))),
    { of: 'metal' },
  );
  k.sheet([tin(3.5, WALL - 0.7), tin(2.5, WALL - 2.6)].reverse(), '#8d8880', { of: 'metal' });

  /* A mat of palm leaf under them, a winnowing tray with pumpkin seeds, a brass jug. */
  const mat = (p: THREE.Vector3) =>
    (Math.floor(p.x * 26) + Math.floor(p.z * 26)) % 2
      ? mix('#d9c08a', '#cdb079', 0.5 + 0.5 * Math.sin(p.x * 40))
      : new THREE.Color('#c59a5e');
  const weave: P3[][] = [];
  for (let i = 0; i <= 26; i++)
    weave.push(
      Array.from(
        { length: 65 },
        (_, j) => [-0.46 + j * 0.036, TOP + 0.012 + 0.002 * Math.sin(j * 1.9 + i), -0.98 + i * 0.04] as P3,
      ).reverse(),
    );
  k.sheet(weave, mat, { of: 'straw' });
  k.turned(
    [
      [0, 0],
      [0.17, 0.004],
      [0.2, 0.03],
      [0.192, 0.034],
      [0.165, 0.012],
      [0, 0.008],
    ],
    (p) => mix('#c99f5f', '#a97f43', 0.5 + 0.5 * Math.sin(Math.atan2(p.x, p.z) * 22)),
    { at: [1.9, TOP + 0.01, -0.42] },
  );
  m.turned(
    [
      [0, 0],
      [0.05, 0.004],
      [0.085, 0.06],
      [0.07, 0.12],
      [0.035, 0.16],
      [0.045, 0.2],
      [0.04, 0.2],
      [0.03, 0.16],
      [0, 0.15],
    ],
    '#c39a4c',
    { at: [2.1, TOP, -0.2] },
  );

  /* The three pots of clay with dark earth. */
  for (const x of POTS)
    k.turned(
      [
        [0, 0],
        [0.058, 0],
        [0.082, 0.1],
        [0.094, 0.115],
        [0.094, 0.13],
        [0.08, 0.13],
        [0.078, 0.11],
        [0, 0.108],
      ],
      (p) =>
        p.y > 0.106 && Math.hypot(p.x, p.z) < 0.079
          ? new THREE.Color('#4a3527')
          : mix('#b0623c', '#c67b50', 0.5 + 0.5 * Math.sin(p.y * 70)),
      { at: [x, TOP, POT_Z], of: 'mud' },
    );

  /* The yard: swept earth, grass at its rim, a clay stove under the open sky, a stack of straw. */
  const yard: P3[][] = [];
  for (let i = 0; i <= 44; i++)
    yard.push(
      Array.from({ length: 53 }, (_, j) => {
        const x = -14 + j * 0.5,
          z = -15 + i * 0.5;
        return [x, -0.006 + 0.03 * Math.sin(x * 0.9) * Math.sin(z * 0.8) * smooth(3, 6, Math.hypot(x, z - 0.8)), z] as P3;
      }).reverse(),
    );
  k.sheet(
    yard,
    (p) =>
      mix(
        '#b8976d',
        '#7f9150',
        Math.max(smooth(3.4, 6.4, Math.hypot(p.x * 0.72 + 0.6, p.z - 0.2)), 0.1 + 0.1 * Math.sin(p.x * 2.2) * Math.sin(p.z * 1.9)),
      ),
    { of: 'earth' },
  );
  for (let i = 0; i < (high ? 230 : 95); i++) {
    const a = r() * 6.283,
      d = 4.6 + r() * 6,
      x = Math.sin(a) * d - 0.8,
      z = Math.cos(a) * d;
    if (x > X0 - 0.3 && z < 0.8 && z > -4.6) continue;
    grass(k, [x, 0, z], 0.06 + r() * 0.12, r, '#6f8a42', '#9aa254');
  }
  k.turned(
    [
      [0, 0],
      [0.92, 0],
      [1.02, 0.55],
      [0.86, 1.2],
      [0.42, 1.72],
      [0.03, 1.98],
      [0, 1.98],
    ],
    (p) => mix('#d3b266', '#b18f47', 0.5 + 0.5 * Math.sin(Math.atan2(p.x, p.z) * 40 + p.y * 9)),
    { at: [-4.5, 0, -4.7], of: 'straw' },
  );
  k.turned(
    [
      [0.13, 0],
      [0.24, 0],
      [0.22, 0.2],
      [0.15, 0.21],
      [0.13, 0.12],
    ],
    '#9c7653',
    { at: [-3.05, 0, -1.3], of: 'mud' },
  );
  k.rod([-3.3, 0.03, -0.92], [-2.8, 0.05, -0.86], 0.022, '#6f573d').rod([-3.25, 0.05, -0.83], [-2.85, 0.02, -0.98], 0.018, '#7d6447');
  hut(k, [-7.4, 0, -7.4], 34, '#a4694f', r);
  hut(k, [-2.4, 0, -10.4], 6, '#8f9a9c', r);

  const body = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.1, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.3, metalness: 0.5, grain: 0 }));
  for (const x of [body, metal]) {
    x.castShadow = x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }

  const far = new Kit(high);
  for (const [x, z, h] of [
    [-5.9, -9.6, 6.2],
    [-10, -4.4, 5.4],
    [-10.4, 1.5, 5.8],
    [1.6, -8.6, 6.8],
    [6.6, -5.6, 6],
    [6.9, 1.2, 5.2],
  ] as const)
    tree(far, [x, 0, z], h, r, 3);
  for (const [x, z, h] of [
    [-4.0, -8.2, 6.8],
    [-8.6, -9, 7.4],
  ] as const)
    palm(far, [x, 0, z], h, r);
  const trees = new THREE.Mesh(far.merge(), placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }));
  trees.frustumCulled = false;
  trees.castShadow = true;
  const dome = sky(u, { top: '#6ea6c4', low: '#f0e2c4', glow: '#ffdca0', sun: new THREE.Vector3(-0.7, 0.45, 0.4), cloud: 0.9 });
  const land = fields(u, { from: -75, to: 75, y: -0.06, near: '#7a8f4c', far: '#9aa768', wet: '#b7ad8c', haze: '#dcd9c2' });
  group.add(trees, dome, land);

  /* Two hens and a chick. The nearest one is the bird he is asked to name. */
  const hens = [chicken(u, 'hen', 3), chicken(u, 'chick', 5), chicken(u, 'rooster', 8)];
  (
    [
      [-1.05, 0.98, 0.6],
      [-1.3, 1.22, 2.2],
      [-3.3, -2.6, 1.1],
    ] as const
  ).forEach(([x, z, a], i) => {
    hens[i]!.group.position.set(x, 0, z);
    hens[i]!.group.rotation.y = a;
    group.add(hens[i]!.group);
  });

  /* The seedlings: two that stand, and his, which bends at the stem. Each is made of joints so that it can straighten. */
  const leafMat = placeMaterial(u, { side: THREE.DoubleSide, grain: 0.05 });
  const leaf = (l: number): P3[][] =>
    [0, 1, 2, 3, 4].map((i) => {
      const q = i / 4,
        w = l * 0.36 * Math.sin(Math.PI * (0.08 + 0.9 * q));
      return [-1, 0, 1].map((s) => [s * w, 0.18 * l * Math.sin(q * 2.4) - Math.abs(s) * -0.03 * l, q * l] as P3);
    });
  const plant = (n: number, joint: number, stem: string, green: string, l: number) => {
    const root = new THREE.Group(),
      joints: THREE.Group[] = [];
    let at: THREE.Object3D = root;
    for (let i = 0; i < n; i++) {
      const g = new THREE.Group(),
        q = new Kit(high);
      q.rod([0, 0, 0], [0, joint, 0], 0.0062 - i * 0.0007, stem, 0.0056 - i * 0.0007);
      if (i > 0)
        for (const s of [0, 180])
          q.sheet(leaf(l * (1 - i * 0.09)), (p) => mix(green, '#b9cf74', smooth(0, l, p.z) * 0.5 + 0.2 * Math.sin(p.x * 160)), {
            at: [0, joint * 0.92, 0],
            turn: [-20, s + i * 74, 0],
            of: 'leaf',
          });
      const mesh = new THREE.Mesh(q.merge(), leafMat);
      mesh.castShadow = true;
      mesh.frustumCulled = false;
      g.add(mesh);
      g.position.y = i === 0 ? 0 : joint;
      at.add(g);
      joints.push(g);
      at = g;
    }
    return { root, joints, tip: at };
  };
  const tall = [plant(5, 0.072, '#7f9a4c', '#4f8a3c', 0.115), plant(5, 0.078, '#7f9a4c', '#568f40', 0.12)],
    his = plant(4, 0.05, '#8f8b56', '#6f9a4a', 0.078);
  tall.forEach((p, i) => {
    p.root.position.set(POTS[i]!, TOP + 0.108, POT_Z);
    p.root.rotation.y = i * 1.3;
    group.add(p.root);
  });
  his.root.position.set(POTS[2], TOP + 0.108, POT_Z);
  group.add(his.root);
  const fk = new Kit(high);
  for (let i = 0; i < 8; i++)
    fk.sheet(
      [0, 1, 2, 3].map((j) => {
        const q = j / 3,
          w = 0.011 * Math.sin(Math.PI * (0.15 + 0.75 * q));
        return [-1, 0, 1].map((s) => [s * w, 0.011 * q + Math.abs(s) * 0.002, 0.007 + q * 0.03] as P3);
      }),
      (p) => mix('#e8622f', '#f6a53c', smooth(0.01, 0.036, Math.hypot(p.x, p.z))),
      { turn: [0, i * 45, 0], of: 'leaf' },
    );
  fk.ball(0.009, '#6b3a1e', { at: [0, 0.005, 0], scale: [1, 0.6, 1] });
  const flower = new THREE.Mesh(fk.merge(), leafMat);
  flower.castShadow = true;
  flower.position.y = 0.054;
  flower.rotation.x = 0.5;
  his.tip.add(flower);

  /* The seeds, the clay that becomes a bird, and the two clay toys that are already there. */
  const seedMat = placeMaterial(u, { roughness: 0.32, grain: 0 });
  const seeds = SEEDS.map((_, i) => {
    const q = new Kit(high);
    q.ball(0.0145, (p) => mix(i % 2 ? '#4a2417' : '#5c2f1d', '#8a4d33', smooth(0.002, 0.01, p.y)), { scale: [1, 0.55, 0.78] });
    const g = new THREE.Mesh(q.merge(), seedMat);
    g.castShadow = true;
    group.add(g);
    return g;
  });
  const clayMat = placeMaterial(u, { roughness: 0.8, grain: 0.12 });
  const lump = (() => {
    const g = blob(0.034, 3),
      p = g.attributes.position!;
    for (let i = 0; i < p.count; i++) p.setY(i, Math.max(-0.02, p.getY(i) * (0.86 + 0.12 * Math.sin(p.getX(i) * 90))));
    g.computeVertexNormals();
    const q = new Kit(high);
    q.add(g, '#a2643f', { at: [0, 0.018, 0] });
    return new THREE.Mesh(q.merge(), clayMat);
  })();
  const bird = (() => {
    const q = new Kit(high),
      c = (p: THREE.Vector3) => mix('#a2643f', '#b97a50', 0.5 + 0.5 * Math.sin(p.x * 120 + p.z * 90));
    q.ball(0.03, c, { at: [0, 0.028, 0], scale: [0.86, 0.82, 1.25] })
      .ball(0.0165, c, { at: [0, 0.06, 0.03] })
      .rod([0, 0.058, 0.043], [0, 0.055, 0.062], 0.0055, c, 0.0012)
      .soft([0.026, 0.008, 0.044], 0.003, c, { at: [0, 0.04, -0.048], turn: [26, 0, 0] })
      .rod([0, 0, 0], [0, 0.014, 0], 0.017, c);
    for (const s of [-1, 1])
      q.ball(0.018, c, { at: [s * 0.022, 0.03, -0.004], scale: [0.4, 0.62, 1.2] }).ball(0.0026, '#2c1a10', {
        at: [s * 0.0125, 0.063, 0.039],
      });
    return new THREE.Mesh(q.merge(), clayMat);
  })();
  for (const x of [lump, bird]) {
    x.castShadow = true;
    x.position.set(...CLAY);
    group.add(x);
  }
  bird.rotation.y = 0.5;
  const toys = new Kit(high),
    tc = '#b06f47';
  toys
    .ball(0.036, tc, { at: [-0.4, TOP + 0.052, -0.2], scale: [0.85, 0.85, 1.1] })
    .ball(0.022, tc, { at: [-0.4, TOP + 0.075, -0.156] })
    .pipe(
      [
        [-0.4, TOP + 0.072, -0.138],
        [-0.4, TOP + 0.05, -0.122],
        [-0.4, TOP + 0.034, -0.118],
      ],
      0.0065,
      tc,
      8,
    );
  for (const [x, z] of [
    [-0.42, -0.18],
    [-0.38, -0.18],
    [-0.42, -0.225],
    [-0.38, -0.225],
  ] as const)
    toys.rod([x, TOP + 0.014, z], [x, TOP + 0.045, z], 0.0105, tc);
  toys.turned(
    [
      [0, 0],
      [0.018, 0],
      [0.032, 0.022],
      [0.026, 0.044],
      [0.02, 0.048],
      [0.026, 0.054],
      [0.02, 0.054],
      [0, 0.03],
    ],
    tc,
    { at: [-0.22, TOP + 0.014, -0.2] },
  );
  const toy = new THREE.Mesh(toys.merge(), clayMat);
  toy.castShadow = true;
  group.add(toy);

  /* The marks on the wall, in charcoal. The two that compare are rubbed out; the two that are his own stay. */
  const line = (y: number, w: number, color: string) => {
    const q = new THREE.Mesh(
      new THREE.PlaneGeometry(w, 0.012),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false }),
    );
    q.position.set(MARK_X, y, WALL + 0.006);
    q.rotation.z = 0.015;
    q.renderOrder = 3;
    group.add(q);
    return q;
  };
  const other = line(OTHERS, 0.3, '#2f2620'),
    now = line(HIS, 0.3, '#2f2620'),
    before = line(LAST, 0.22, '#2f2620');
  const smear = new THREE.Mesh(
    new THREE.PlaneGeometry(0.44, 0.2),
    new THREE.MeshBasicMaterial({ color: '#8b7259', transparent: true, opacity: 0, depthWrite: false }),
  );
  smear.position.set(MARK_X, OTHERS, WALL + 0.005);
  smear.renderOrder = 2;
  group.add(smear);

  let up = 0,
    open = 0,
    row = 0,
    made = 0,
    rubbed = 0,
    own = 0;

  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'roton', at: [0, 0, 0], turn: 0, pose: 'sit' },
      { id: 'near', who: 'jamila', at: [0.6, 0, 0], turn: -8, pose: 'toRight', look: { tint: { cloth: '#bfe0c4' } } },
      { id: 'elder', who: 'dadi', at: [1.36, 0, 0.02], turn: -26, pose: 'sit' },
      { id: 'father', who: 'selim', at: [1.26, 0, 0.02], turn: -16, pose: 'toRight' },
      { id: 'sister', who: 'jhumur', at: [-0.42, 0, 0.92], turn: 150, pose: 'standing' },
      { id: 'aunt', who: 'rahima', at: [0.98, 0, 1.36], turn: 208, pose: 'wonder', look: { tint: { cloth: '#e6c7a0' } } },
      // Four years earlier: he is three, on his feet in the yard, and points at the hen.
      { id: 'small', who: 'chotoroton', at: [-0.16, 0, 0.86], turn: -58, pose: 'free' },
    ],
    light: { sun: '#ffe0b0', sunAt: [-3.0, 2.8, 2.8], sunPower: 3.7, sky: '#cfdfe2', ground: '#a88a62', fill: 1.05 },
    shots: {
      wide: { target: [-0.3, 0.9, -0.1], dir: [0.3, 0.14, 1], radius: 1.45, fov: 48, tall: [-0.1, 0.95, 0] },
      yard: { target: [-1.2, 1.0, -1.2], dir: [0.42, 0.1, 1], radius: 2.2, fov: 52, tall: [-0.9, 1.05, -0.8] },
      face: { target: [0.0, 0.96, 0.06], dir: [-0.3, 0.0, 1], radius: 0.24, fov: 34 },
      body: { target: [0.0, 0.8, 0.1], dir: [-0.34, 0.05, 1], radius: 0.38, fov: 38 },
      pair: { target: [0.28, 0.88, 0.04], dir: [-0.16, 0.06, 1], radius: 0.56, fov: 42 },
      near: { target: [0.6, 1.1, 0.06], dir: [-0.42, 0.0, 1], radius: 0.27, fov: 36 },
      seeds: { target: [0.26, TOP + 0.06, 0.0], dir: [-0.1, 0.8, 1], radius: 0.24, fov: 36 },
      pots: { target: [-0.92, 0.68, -0.12], dir: [0.16, 0.06, 1], radius: 0.42, fov: 40, tall: [-0.88, 0.68, -0.12] },
      his: { target: [-0.62, 0.62, -0.12], dir: [0.24, 0.1, 1], radius: 0.18, fov: 34 },
      clay: { target: [-0.3, TOP + 0.07, -0.05], dir: [0.12, 0.6, 1], radius: 0.2, fov: 36 },
      wall: { target: [-0.5, 1.36, WALL], dir: [0.12, 0.0, 1], radius: 0.52, fov: 40 },
      three: { target: [0.72, 0.9, 0.06], dir: [-0.24, 0.1, 1], radius: 0.9, fov: 48, tall: [0.72, 0.92, 0.06] },
      elder: { target: [1.34, 1.02, 0.08], dir: [-0.62, 0.02, 1], radius: 0.28, fov: 36 },
      father: { target: [0.94, 1.06, 0.06], dir: [-0.2, 0.03, 1], radius: 0.5, fov: 42 },
      aunt: { target: [0.98, 1.34, 1.34], dir: [-1, 0.02, -0.34], radius: 0.34, fov: 40 },
      sister: { target: [-0.42, 1.08, 0.9], dir: [0.86, 0.02, -0.5], radius: 0.3, fov: 40 },
      small: { target: [-0.3, 0.6, 0.92], dir: [0.24, 0.12, 1], radius: 0.62, fov: 44, tall: [-0.2, 0.64, 0.8] },
      touch: { target: [-0.22, 0.6, 0.2], dir: [0.08, 0.42, 1], radius: 0.92, fov: 48, tall: [-0.2, 0.6, 0.15] },
    },
    marks: {
      seeds: [0.3, TOP + 0.09, 0.0],
      clay: [CLAY[0], TOP + 0.12, CLAY[2]],
      hen: [-1.02, 0.4, 0.98],
      plant: [POTS[2], TOP + 0.36, POT_Z],
      line: [MARK_X, OTHERS, WALL + 0.03],
      heart: [0, 0.76, 0.16],
    },
    update(t, dt, moving, stretch, s, still) {
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      const to = (n: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(n, want, rate, dt)),
        on = (id: string) => s.glow.includes(id),
        dim = 1 - 0.85 * u.uDim.value;
      // While the four small things are asked for, one is done when it has been touched. Elsewhere a scene says so by letting `stretch` fall.
      const ready = (id: string) => (s.touch.length > 0 ? !s.touch.includes(id) : stretch < 0.12),
        then = !s.away.includes('small');
      up = to(up, 1 - stretch, 1.1);
      open = to(open, on('flower') ? 1 : 0, 1.4);
      row = to(row, ready('seeds') ? 1 : 0, 2.6);
      made = to(made, ready('clay') ? 1 : 0, 2.2);
      rubbed = to(rubbed, on('rubbed') || on('own') ? 1 : 0, 1.6);
      own = to(own, on('own') ? 1 : 0, 1.6);
      // His plant: bent at every joint while things are hard, nearly straight at the end. It stays the shortest of the three.
      const sway = moving ? Math.sin(t * 1.1) * 0.018 : 0;
      his.joints.forEach((g, i) => {
        g.rotation.z = -(0.42 * (1 - up) * (i > 0 ? 1 : 0.35)) + sway * (i + 1) * 0.6;
      });
      his.root.scale.setScalar(0.72 + 0.28 * up);
      tall.forEach((p, q) =>
        p.joints.forEach((g, i) => {
          g.rotation.z = (moving ? Math.sin(t * 0.9 + q) : 0.2) * 0.012 * (i + 1);
        }),
      );
      for (const p of [...tall, his]) p.root.visible = !then;
      flower.visible = open > 0.02;
      flower.scale.setScalar(Math.max(0.001, open));
      // Seeds slide from the heap into the row, one after the other.
      SEEDS.forEach((q, i) => {
        const w = smooth(0, 1, THREE.MathUtils.clamp(row * 1.8 - i * 0.2, 0, 1)),
          g = seeds[i]!;
        g.position.set(
          THREE.MathUtils.lerp(q.from[0], q.to[0], w),
          q.from[1] + 0.02 * Math.sin(Math.PI * w),
          THREE.MathUtils.lerp(q.from[2], q.to[2], w),
        );
        g.rotation.y = i * 1.7 * (1 - w);
        g.visible = !then;
      });
      lump.visible = made < 0.6 && !then;
      bird.visible = made >= 0.35 && !then;
      toy.visible = !then;
      lump.scale.set(1 + 0.3 * made, 1 - 0.55 * made, 1 + 0.4 * made);
      bird.scale.setScalar(0.6 + 0.4 * smooth(0.35, 1, made));
      (other.material as THREE.MeshBasicMaterial).opacity = then ? 0 : 0.85 * (1 - rubbed) * dim;
      (now.material as THREE.MeshBasicMaterial).opacity = then ? 0 : 0.85 * Math.max(1 - rubbed, own) * dim;
      (before.material as THREE.MeshBasicMaterial).opacity = then ? 0 : 0.7 * own * dim;
      (smear.material as THREE.MeshBasicMaterial).opacity = then ? 0 : 0.35 * rubbed * dim;
      hens.forEach((h, i) => h.update(moving ? t : 2 + i));
    },
  };
};
