import * as THREE from 'three';
import { Kit, grass, hut, mix, palm, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

const WOOD = '#7a5a3e',
  BAMBOO = '#b99c62',
  MUD = '#ab8a68',
  WALL = -1.19;
const BELL: P3 = [0.52, 1.86, 0.12],
  BAG = new THREE.Vector3(0.5, 0.41, 0.02);
/** The five things that go into the bag, where they lie before and which way they are turned. */
const KIT = {
  papers: [-0.36, 0.42, -0.02, 14],
  food: [-0.72, 0.41, -0.3, 0],
  torch: [-0.64, 0.43, 0.04, 62],
  medicine: [-1.02, 0.42, -0.04, -20],
  numbers: [-1.08, 0.42, -0.42, 8],
} as const;

/**
 * A yard under a coastal embankment, two years after a storm that is never shown. On a day with a little
 * cloud a cow bell under the eaves begins to ring at the first breath of wind, pale lines of water come up
 * on a dry wall and go again, and a bag is packed, thing by thing, until the fear has something to do.
 */
export const badh: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(71),
    k = new Kit(high),
    m = new Kit(high).of('metal');

  // A high clay plinth, higher than in other districts, with a step; people sit on its edge.
  const mud = (p: THREE.Vector3) =>
    mix(p.y < 0.13 ? '#86684e' : MUD, '#c4a481', 0.35 + 0.35 * Math.sin(p.x * 3.1 + p.z * 5) * Math.sin(p.x * 1.3));
  k.soft([6.2, 0.45, 1.4], 0.05, mud, { at: [-0.1, 0.185, -0.53], of: 'mud' });
  k.soft([0.9, 0.2, 0.36], 0.04, mud, { at: [-1.75, 0.09, 0.34], of: 'mud' });
  // The tin house takes the left half. A faint brown line on it is as high as the water once stood.
  const wall: P3[][] = [];
  for (let i = 0; i <= 12; i++)
    wall.push(Array.from({ length: 91 }, (_, j) => [-3.4 + j * 0.0422, 0.4 + i * 0.185, WALL + (j % 2) * 0.026] as P3));
  k.sheet(
    wall,
    (p) => mix('#8fa3a0', '#8d6d50', 0.5 * smooth(1.18, 0.95, p.y) * (0.75 + 0.25 * Math.sin(p.x * 6)) + 0.12 * Math.sin(p.x * 2.3)),
    { of: 'metal' },
  );
  k.box([0.05, 2.25, 1.3], '#8b9b97', { at: [0.4, 1.5, -1.84], of: 'metal' });
  k.box([0.82, 1.7, 0.03], '#3a2c22', { at: [-1.75, 1.25, -1.16] });
  for (const s of [-1, 1]) k.box([0.07, 1.82, 0.06], WOOD, { at: [-1.75 + s * 0.435, 1.25, -1.14] });
  k.box([1.0, 0.07, 0.06], WOOD, { at: [-1.75, 2.13, -1.14] });
  k.box([0.42, 1.68, 0.035], (p) => mix('#3f7780', '#2f5d66', 0.5 + 0.5 * Math.sin(p.y * 14)), {
    at: [-2.3, 1.25, -0.98],
    turn: [0, -62, 0],
  });
  // Posts and a deep roof, tied down with rope as people do here.
  for (const x of [-3.0, -0.95, 0.95, 2.8]) k.rod([x, 0.3, 0.12], [x, 2.24, 0.14], 0.04, BAMBOO, 0.036);
  k.rod([-3.5, 2.25, 0.14], [3.2, 2.25, 0.14], 0.035, BAMBOO);
  const roof: P3[][] = [];
  for (let i = 0; i <= 2; i++)
    roof.push(Array.from({ length: 165 }, (_, j) => [-3.7 + j * 0.0427, 2.78 - i * 0.29 + (j % 2) * 0.024, -1.5 + i * 1.04] as P3));
  k.sheet(roof, (p) => mix('#a4aaa7', '#a07052', 0.5 * smooth(0.4, 0.8, 0.5 + 0.5 * Math.sin(p.x * 2.3 + 1) * Math.sin(p.z * 4.1))), {
    of: 'metal',
  });
  for (const x of [-3.0, 2.8])
    k.pipe(
      [
        [x, 2.3, 0.5],
        [x + 0.03, 1.2, 0.62],
        [x, -0.02, 0.78],
      ],
      0.011,
      '#c9b27a',
      8,
    );
  // Water jar and a brass jug by the door, a mat where the things are laid out.
  k.turned(
    [
      [0, 0],
      [0.12, 0],
      [0.2, 0.12],
      [0.2, 0.22],
      [0.1, 0.33],
      [0.13, 0.38],
    ],
    '#a5603f',
    { at: [-2.6, 0.41, -0.6], of: 'mud' },
  );
  k.box([1.15, 0.012, 0.74], (p) => mix('#cdb37a', '#a98c55', 0.5 + 0.5 * Math.sin(p.z * 80)), { at: [-0.78, 0.414, -0.16], of: 'straw' });
  // Rain water is kept in a tank on bricks, because the ground water is salt.
  k.turned(
    [
      [0, 0],
      [0.55, 0],
      [0.57, 0.1],
      [0.55, 0.45],
      [0.57, 0.5],
      [0.55, 0.9],
      [0.5, 1.02],
      [0.2, 1.12],
      [0.2, 1.18],
      [0, 1.18],
    ],
    '#3d5d6e',
    { at: [2.2, 0.3, -2.5] },
    26,
  );
  k.turned(
    [
      [0, 0],
      [0.62, 0],
      [0.62, 0.32],
      [0, 0.32],
    ],
    '#9b5a45',
    { at: [2.2, -0.02, -2.5], of: 'brick' },
  );
  k.pipe(
    [
      [1.2, 2.45, -1.45],
      [1.7, 2.3, -1.9],
      [2.2, 1.5, -2.45],
    ],
    0.035,
    '#8d9a96',
    10,
  );
  // The yard, swept, and grass where the feet do not go.
  const soil: P3[][] = [];
  for (let i = 0; i <= 28; i++)
    soil.push(
      Array.from({ length: 34 }, (_, j) => {
        const x = -9 + j * 0.6,
          z = -7 + i * 0.6;
        return [x, -0.03 + 0.014 * Math.sin(x * 2.3) * Math.sin(z * 1.9), z] as P3;
      }).reverse(),
    );
  k.sheet(
    soil,
    (p) =>
      mix(Math.sin(p.x * 1.7 + p.z) > 0 ? '#ab9070' : '#a38766', '#6f7d3f', smooth(3.8, 6.4, Math.hypot(p.x - 0.8, (p.z - 1.2) * 0.95))),
    { of: 'earth' },
  );
  for (let i = 0; i < (high ? 170 : 70); i++) {
    const a = r() * 6.28,
      d = 4 + r() * 4,
      x = 0.8 + Math.cos(a) * d,
      z = 0.4 + Math.sin(a) * d;
    if (z < 0.4 && z > -2.6 && x < 3.4) continue;
    grass(k, [x, -0.03, z], 0.09 + r() * 0.2, r, '#6f8a42', '#93a24d');
  }
  for (const x of [1.35, 3.9]) k.rod([x, 0, -3.3], [x, 1.86, -3.3], 0.03, BAMBOO);
  k.rod([1.35, 1.78, -3.3], [3.9, 1.78, -3.3], 0.006, '#ded3bb');

  const solid = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.1, side: THREE.DoubleSide }));
  m.turned(
    [
      [0.012, 0.13],
      [0.03, 0.12],
      [0.045, 0.07],
      [0.05, 0.02],
      [0.062, 0],
      [0.055, 0.004],
      [0.04, 0.06],
      [0.01, 0.11],
    ],
    '#d0a14a',
  )
    .ring(0.014, 0.004, '#a87f35', { at: [0, 0.142, 0] })
    .rod([0, 0.1, 0], [0, -0.012, 0], 0.005, '#8a6a34')
    .ball(0.013, '#8a6a34', { at: [0, -0.018, 0] })
    .rod([0, 0.15, 0], [0, 0.4, 0], 0.003, '#c9b27a');
  const bell = new THREE.Mesh(m.merge().translate(0, -0.4, 0), placeMaterial(u, { roughness: 0.3, metalness: 0.6, grain: 0 }));
  bell.position.set(BELL[0], BELL[1] + 0.4, BELL[2]);
  // Children's clothes on the line: they are the first to feel the wind.
  const wash = (
    [
      [1.55, 0.42, '#d98a4b'],
      [2.15, 0.36, '#5f8fa8'],
      [2.68, 0.46, '#d7d0b8'],
      [3.3, 0.38, '#b85d62'],
    ] as const
  ).map(([x, w, c]) => {
    const g = new Kit(high),
      rows: P3[][] = [];
    for (let i = 0; i <= 7; i++)
      rows.push(
        Array.from({ length: 11 }, (_, j) => {
          const q = i / 7,
            s = (j / 10 - 0.5) * w * (i === 1 || i === 2 ? 1.65 : 1);
          return [s, -q * 0.52, 0.03 * q * Math.sin(j * 1.3 + x)] as P3;
        }),
      );
    g.sheet(rows, (p) => mix(c, '#ffffff', 0.08 + 0.05 * Math.sin(p.x * 40)));
    const mesh = new THREE.Mesh(g.merge(), placeMaterial(u, { side: THREE.DoubleSide, grain: 0.03 }));
    mesh.position.set(x, 1.77, -3.3);
    return mesh;
  });
  for (const x of [solid, bell, ...wash]) {
    x.castShadow = x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }

  /* Behind the yard: the embankment with a path on it, the river past it, and the shelter that is also a school. */
  const far = new Kit(high),
    ridge: P3[][] = [];
  for (const [z, y] of [
    [-15.6, -0.4],
    [-13, 1.2],
    [-11.6, 2.0],
    [-10.3, 2.05],
    [-9.2, 1.45],
    [-7.2, 0.1],
    [-6.6, -0.06],
  ] as const)
    ridge.push(Array.from({ length: 41 }, (_, j) => [-50 + j * 2.5, y + 0.09 * Math.sin(j * 1.7 + z), z + 0.25 * Math.sin(j * 0.9)] as P3));
  far.sheet(ridge, (p) => (p.y > 1.8 ? new THREE.Color('#b19a78') : mix('#7d8d4c', '#93995a', 0.5 + 0.5 * Math.sin(p.x * 0.9 + p.y * 3))), {
    of: 'earth',
  });
  for (let i = 0; i < (high ? 120 : 50); i++) {
    const q = r();
    grass(far, [-16 + r() * 36, 0.1 + 1.6 * q, -7.2 - 2.5 * q], 0.14 + r() * 0.2, r, '#728a45', '#a2ab58');
  }
  for (const [x, z, h] of [
    [-8, -8.8, 5.4],
    [-4.6, -9.4, 4.8],
    [4.9, -9, 5.2],
    [14.5, -8.6, 5.6],
    [6.4, 3.8, 5.6],
    [-7.6, 2.4, 6],
  ] as const)
    palm(far, [x, z < 0 ? 0.9 : -0.03, z], h, r);
  for (const [x, z] of [
    [-6.6, -4.2],
    [12.4, -2.8],
    [-9.8, 6.6],
    [9.4, 7.2],
  ] as const)
    tree(far, [x, -0.04, z], 2.8 + r() * 1.4, r);
  hut(far, [-7.4, -0.03, -1.2], 55, '#a9b0ae', r);
  hut(far, [11.5, -0.03, 4.8], -110, '#b0705a', r);
  const [hx, hz] = [8.6, -5.4];
  for (let i = 0; i < 5; i++)
    for (const z of [-1.3, 1.3]) far.box([0.24, 2.2, 0.24], '#cfc8b6', { at: [hx - 2.6 + i * 1.3, 1.05, hz + z], of: 'plaster' });
  far
    .box([5.9, 0.2, 3.2], '#c4bdab', { at: [hx, 2.2, hz], of: 'plaster' })
    .box([5.6, 1.7, 2.8], '#dcd2b4', { at: [hx, 3.15, hz], of: 'plaster' })
    .box([6.1, 0.2, 3.4], '#b8b1a0', { at: [hx, 4.08, hz], of: 'plaster' })
    .box([5.6, 0.3, 0.06], '#4f8a7c', { at: [hx, 2.5, hz + 1.43] });
  for (let i = 0; i < 4; i++) far.box([0.7, 0.75, 0.05], '#4a5c62', { at: [hx - 2 + i * 1.33, 3.3, hz + 1.42] });
  for (let i = 0; i < 10; i++) far.box([1.0, 0.1, 0.32], '#c4bdab', { at: [hx - 3.5, 0.1 + i * 0.22, hz + 2.6 - i * 0.3], of: 'plaster' });
  const mat = placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }),
    base = mat.onBeforeCompile;
  mat.onBeforeCompile = (s, x) => {
    base.call(mat, s, x);
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      'outgoingLight = mix(outgoingLight, vec3(.52,.56,.54), smoothstep(9., 60., vViewPosition.z) * .7);\n#include <opaque_fragment>',
    );
  };
  mat.customProgramCacheKey = () => 'place-far-coast';
  const beyond = new THREE.Mesh(far.merge(), mat);
  beyond.frustumCulled = false;
  beyond.receiveShadow = true;
  const river = new THREE.Mesh(
    new Kit(high)
      .sheet(
        Array.from({ length: 9 }, (_, i) =>
          Array.from({ length: 21 }, (_, j) => [-90 + j * 9, 0.32 + 0.02 * Math.sin(j * 2 + i), -13.4 - i * 6.4] as P3),
        ),
        (p) => mix('#8fa3a0', '#c5cdc6', smooth(-16, -56, p.z)),
        { of: 'plain' },
      )
      .merge(),
    placeMaterial(u, { roughness: 0.24, metalness: 0.15, grain: 0, side: THREE.DoubleSide }),
  );
  river.frustumCulled = false;
  const boats = (
    [
      [-6, -20, '#b5563f', 0.09],
      [7, -27, '#d5c69a', -0.06],
    ] as const
  ).map(([x, z, c, speed]) => {
    const g = new Kit(high);
    g.soft([3.4, 0.42, 0.8], 0.12, '#4b3a2e', { at: [0, 0.2, 0] }).rod([0.2, 0.3, 0], [0.2, 4.1, 0], 0.045, '#6f5a45');
    g.sheet(
      Array.from({ length: 5 }, (_, i) =>
        Array.from({ length: 7 }, (_, j) => [-0.9 + j * 0.36, 1.1 + i * 0.68, 0.3 * Math.sin((j / 6) * Math.PI) * (1 - i * 0.12)] as P3),
      ),
      (p) => mix(c, '#5b4a3c', 0.25 * (0.5 + 0.5 * Math.sin(p.y * 9))),
    );
    const mesh = new THREE.Mesh(g.merge(), placeMaterial(u, { grain: 0.04, side: THREE.DoubleSide }));
    mesh.position.set(x, 0.3, z);
    mesh.frustumCulled = false;
    group.add(mesh);
    return { mesh, x, speed };
  });
  const dome = sky(u, { top: '#7f9cad', low: '#dcd6c2', glow: '#ffd9a0', sun: new THREE.Vector3(0.9, 0.5, 0.35), cloud: 0.7 });
  const land = fields(u, { from: -75, to: 75, y: -0.07, near: '#70894a', far: '#8f9558', wet: '#aeb9b0', haze: '#c3cabf' });
  group.add(beyond, river, dome, land);

  // The bag, and what belongs in it.
  const lay = (g: Kit) => {
    const x = new THREE.Mesh(g.merge(), placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide }));
    x.castShadow = true;
    group.add(x);
    return x;
  };
  const bag = lay(
    new Kit(high)
      .soft([0.36, 0.3, 0.2], 0.055, (p) => mix('#c1702f', '#a4571f', smooth(0.3, 0.02, p.y)), { at: [0, 0.15, 0] })
      .soft([0.2, 0.13, 0.03], 0.012, '#8f4a1c', { at: [0, 0.12, 0.1] })
      .pipe(
        [
          [-0.1, 0.28, 0.05],
          [-0.07, 0.42, 0.05],
          [0.07, 0.42, 0.05],
          [0.1, 0.28, 0.05],
        ],
        0.01,
        '#5b3517',
        14,
      )
      .pipe(
        [
          [-0.1, 0.28, -0.05],
          [-0.07, 0.4, -0.05],
          [0.07, 0.4, -0.05],
          [0.1, 0.28, -0.05],
        ],
        0.01,
        '#5b3517',
        14,
      ),
  );
  bag.position.copy(BAG);
  bag.rotation.y = -0.25;
  const things: Record<keyof typeof KIT, THREE.Mesh> = {
    papers: lay(
      new Kit(high)
        .box([0.23, 0.014, 0.17], '#f0ead8', { at: [0, 0.007, 0] })
        .box([0.18, 0.002, 0.03], '#4b7a68', { at: [0, 0.016, -0.05] })
        .box([0.25, 0.004, 0.19], '#c9dadd', { at: [0, 0.001, 0] }),
    ),
    food: lay(
      new Kit(high)
        .turned(
          [
            [0, 0],
            [0.095, 0],
            [0.1, 0.015],
            [0.1, 0.17],
            [0.09, 0.185],
            [0, 0.19],
          ],
          '#c8b26a',
        )
        .turned(
          [
            [0, 0.185],
            [0.104, 0.185],
            [0.104, 0.215],
            [0, 0.22],
          ],
          '#a8452f',
        ),
    ),
    torch: lay(
      new Kit(high)
        .rod([-0.09, 0.024, 0], [0.05, 0.024, 0], 0.02, '#3a6d8a')
        .rod([0.05, 0.024, 0], [0.1, 0.028, 0], 0.022, '#cfd4d2', 0.034),
    ),
    medicine: lay(
      new Kit(high)
        .box([0.13, 0.05, 0.08], '#e9e4d4', { at: [0, 0.025, 0] })
        .box([0.05, 0.002, 0.016], '#3f8a72', { at: [0, 0.052, 0] })
        .box([0.016, 0.002, 0.05], '#3f8a72', { at: [0, 0.052, 0] }),
    ),
    numbers: lay(
      new Kit(high)
        .box([0.16, 0.006, 0.12], '#f3e3a6', { at: [0, 0.003, 0] })
        .box([0.11, 0.001, 0.007], '#5b4a3c', { at: [0, 0.0072, -0.03] })
        .box([0.12, 0.001, 0.007], '#5b4a3c', { at: [0, 0.0072, -0.005] })
        .box([0.09, 0.001, 0.007], '#5b4a3c', { at: [0, 0.0072, 0.02] }),
    ),
  };
  const packed: Record<string, number> = {};

  // Lines of water that only she can see: on the wall, round the posts, on the dry ground.
  const line = new Kit(high);
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 15; j++)
      line.box([0.255, 0.007 + 0.004 * (i % 2), 0.004], '#cfe6ee', {
        at: [-3.2 + j * 0.252, 0.56 + i * 0.145 + 0.012 * Math.sin(j * 1.1 + i), WALL + 0.045],
      });
  for (const x of [-0.95, 0.95, 2.8])
    for (let i = 0; i < 4; i++) line.ring(0.045, 0.004, '#cfe6ee', { at: [x, 0.56 + i * 0.145, 0.13], turn: [90, 0, 0] });
  const water = new THREE.Mesh(
    line.merge(),
    new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, depthWrite: false }),
  );
  water.frustumCulled = false;
  water.visible = false;
  group.add(water);
  const pools = Array.from({ length: 7 }, (_, i) => {
    const x = new THREE.Mesh(
      new THREE.TorusGeometry(1, 0.014, 6, 56),
      new THREE.MeshBasicMaterial({ color: '#cfe6ee', transparent: true, opacity: 0, depthWrite: false }),
    );
    x.rotation.x = Math.PI / 2;
    x.position.set(-1.6 + (i % 4) * 1.15 + 0.3 * r(), 0.012, 0.95 + Math.floor(i / 4) * 0.8 + 0.3 * r());
    x.visible = false;
    group.add(x);
    return x;
  });
  // The bell's ring, drawn as arcs beside it.
  const calls = [0, 1, 2].map(() => {
    const x = new THREE.Mesh(
      new THREE.TorusGeometry(1, 0.03, 8, 40),
      new THREE.MeshBasicMaterial({ color: '#ffe2a8', transparent: true, opacity: 0, depthWrite: false }),
    );
    x.position.set(BELL[0], BELL[1] + 0.05, BELL[2] + 0.02);
    group.add(x);
    return x;
  });

  let gust = 0,
    seen = 0,
    ring = 0,
    swing = 0,
    busy = false;
  const from = new THREE.Vector3(),
    into = new THREE.Vector3();
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'rahima', at: [0, 0, 0], turn: 0, pose: 'sit' },
      { id: 'near', who: 'arif', at: [1.26, 0, 0], turn: -12, pose: 'toRight' },
      { id: 'by', who: 'karim', at: [1.62, 0, 1.0], turn: -112, pose: 'wonder' },
    ],
    light: { sun: '#ffe3bd', sunAt: [3.2, 2.7, 2.5], sunPower: 3.3, sky: '#c4d1d4', ground: '#93805f', fill: 0.95 },
    shots: {
      wide: { target: [0.42, 0.98, 0.2], dir: [-0.42, 0.13, 1], radius: 1.32, fov: 50, tall: [0.1, 1.0, 0.2] },
      yard: { target: [0.7, 1.05, -0.4], dir: [-0.3, 0.2, 1], radius: 2.1, fov: 54, tall: [0.5, 1.05, -0.3] },
      hero: { target: [0.02, 0.92, 0.1], dir: [0.3, 0.06, 1], radius: 0.6, fov: 42 },
      face: { target: [0.02, 1.13, 0.06], dir: [0.4, 0.02, 1], radius: 0.25, fov: 34 },
      pair: { target: [0.62, 0.94, 0.05], dir: [-0.12, 0.07, 1], radius: 0.84, fov: 44, tall: [0.63, 0.96, 0.05] },
      near: { target: [1.24, 1.12, 0.05], dir: [-0.12, 0.02, 1], radius: 0.28, fov: 36 },
      by: { target: [1.56, 1.36, 0.98], dir: [-1, 0.02, 0.5], radius: 0.36, fov: 38 },
      three: { target: [0.75, 1.02, 0.4], dir: [-0.36, 0.1, 1], radius: 1.08, fov: 48, tall: [0.9, 1.05, 0.45] },
      bell: { target: [BELL[0], BELL[1] + 0.06, BELL[2]], dir: [-0.2, -0.16, 1], radius: 0.3, fov: 36 },
      wall: { target: [-1.0, 0.95, -0.7], dir: [0.22, 0.08, 1], radius: 1.0, fov: 46 },
      kit: { target: [-0.36, 0.52, -0.08], dir: [0.02, 0.72, 1], radius: 0.86, fov: 42 },
      wash: { target: [2.4, 1.5, -3.3], dir: [-0.12, 0.02, 1], radius: 1.05, fov: 46 },
      bank: { target: [2.6, 1.95, -7], dir: [-0.12, 0.04, 1], radius: 2.7, fov: 54 },
      shelter: { target: [7.6, 2.3, -5.6], dir: [-0.62, 0.02, 1], radius: 2.9, fov: 50 },
      river: { target: [1, 2.1, -18], dir: [-0.08, 0.13, 1], radius: 4.4, fov: 52 },
    },
    marks: {
      papers: [-0.36, 0.45, -0.02],
      food: [-0.72, 0.53, -0.3],
      torch: [-0.64, 0.46, 0.04],
      medicine: [-1.02, 0.47, -0.04],
      numbers: [-1.08, 0.44, -0.42],
      bag: [0.5, 0.6, 0.06],
      bell: [BELL[0], BELL[1], BELL[2]],
      shelter: [8.6, 3.2, -4],
      bank: [2.6, 2.1, -10.6],
      near: [1.2, 0.98, 0.14],
      lap: [0, 0.62, 0.28],
    },
    pull: 0.35,
    update(t, dt, moving, stretch, s, still) {
      const go = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        out = 1 - u.uDim.value;
      const air = (dome.material as THREE.ShaderMaterial).uniforms,
        windy = Math.max(stretch, s.glow.includes('wind') ? 0.6 : 0);
      gust = go(gust, windy, 0.9);
      seen = go(seen, s.pale, 1.1);
      ring = go(ring, s.glow.includes('bell') ? 1 : 0.85 * smooth(0.25, 0.8, stretch), 2.2);
      air.uT!.value = t * (1 + 2 * gust);
      air.uCloud!.value = 0.7 + 0.3 * gust;
      swing += moving ? dt * (1.6 + 5 * gust) : 0;
      wash.forEach((c, i) => {
        c.rotation.x = -(0.05 + 0.62 * gust) * (0.75 + 0.25 * Math.sin(swing * 1.3 + i));
        c.rotation.z = 0.05 * gust * Math.sin(swing * 1.9 + i * 2);
      });
      boats.forEach(({ mesh, x, speed }) => {
        mesh.position.x = x + ((t * speed + 14) % 28) - 14;
        mesh.rotation.z = 0.02 * Math.sin(t * 0.7 + x);
      });
      bell.rotation.set(0.05 * gust * Math.sin(swing), 0, 0.34 * ring * Math.sin(moving ? t * 7.4 : 1.2));
      calls.forEach((c, i) => {
        const q = moving ? (t * 0.8 + i / 3) % 1 : (i + 0.6) / 3;
        c.visible = ring > 0.03;
        c.scale.setScalar(0.08 + 0.26 * q);
        (c.material as THREE.MeshBasicMaterial).opacity = 0.6 * ring * (1 - q) * Math.min(1, q * 5) * out;
      });
      // The lines rise and sink away again; nothing is ever wet.
      const w = seen * out;
      water.visible = w > 0.01;
      water.position.y = 0.05 * Math.sin(t * 0.5) - 0.12 * (1 - seen);
      (water.material as THREE.MeshBasicMaterial).opacity = w * (0.5 + 0.14 * Math.sin(t * 0.8));
      pools.forEach((x, i) => {
        const q = (t * 0.07 + i * 0.37) % 1;
        x.visible = w > 0.01;
        x.scale.set(0.25 + q * 0.75, 0.16 + q * 0.42, 1);
        (x.material as THREE.MeshBasicMaterial).opacity = 0.42 * w * Math.sin(Math.PI * q);
      });
      // What has been touched goes into the bag and stays there while the task is open.
      if (s.touch.length) busy = true;
      else if (stretch > 0.3 || s.glow.includes('kit')) busy = false;
      const show = s.touch.length > 0 || s.glow.includes('kit') || busy;
      for (const [name, [x, y, z, turn]] of Object.entries(KIT) as [keyof typeof KIT, readonly [number, number, number, number]][]) {
        const goal = s.glow.includes('packed') || (busy && !s.touch.includes(name)) || !show ? 1 : 0,
          p = (packed[name] = go(packed[name] ?? 1, goal, 3)),
          it = things[name];
        it.position.copy(from.set(x, y, z)).lerp(into.set(BAG.x, BAG.y + 0.2, BAG.z), p);
        it.position.y += 0.42 * Math.sin(Math.PI * p);
        it.rotation.y = (turn * Math.PI) / 180;
        it.scale.setScalar(1 - 0.45 * p);
        it.visible = p < 0.985;
      }
    },
  };
};
