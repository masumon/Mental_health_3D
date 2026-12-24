import * as THREE from 'three';
import { crown, grass, Kit, mix, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { city } from './city';
import { softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';

/**
 * Two places of one story. `korridor`: a university corridor beside a flowering tree, where two people talk.
 * `poth`: her hostel bed at night, whose floor opens into a path of small lights with one message at the far end.
 */
const halos = (group: THREE.Group, map: THREE.Texture) => (at: P3, size: number, color: string, opacity: number) => {
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({ map, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  s.position.set(...at);
  s.scale.setScalar(size);
  s.renderOrder = 6;
  group.add(s);
  return s;
};
const solid = (group: THREE.Group, g: THREE.BufferGeometry, mat: THREE.Material, shade = true) => {
  const o = new THREE.Mesh(g, mat);
  o.receiveShadow = true;
  o.castShadow = shade;
  o.frustumCulled = false;
  group.add(o);
  return o;
};

/* ---------- The corridor by day ---------- */
const LEFT = -1.5,
  RIGHT = 1.6,
  END = -9,
  NEAR = 3,
  TALL = 3;
const TREE: P3 = [-4.3, -0.35, -2.6];

export const korridor: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    k = new Kit(high),
    out = new Kit(high),
    r = seeded(31),
    mid = (END + NEAR) / 2,
    long = NEAR - END;
  // Floor of old terrazzo with brass-thin joints, a white ceiling with beams, one wall painted green to the elbow.
  k.of('floor').add(
    new THREE.PlaneGeometry(RIGHT - LEFT, long, 16, 50).rotateX(-Math.PI / 2),
    (p) =>
      mix('#c9bda6', '#b3a58c', 0.5 + 0.5 * Math.sin(p.x * 7 + 1.3) * Math.sin(p.z * 5.1)).lerp(
        new THREE.Color('#f2e2b9'),
        0.45 * smooth(0.3, -1.2, p.x),
      ),
    { at: [(LEFT + RIGHT) / 2, 0, mid] },
  );
  for (let i = 0; i < 20; i++)
    k.of('plain').box([RIGHT - LEFT, 0.002, 0.008], '#8f8169', { at: [(LEFT + RIGHT) / 2, 0.002, NEAR - 0.6 * i - 0.3] });
  for (let i = 1; i < 5; i++) k.box([0.008, 0.002, long], '#8f8169', { at: [LEFT + 0.62 * i, 0.002, mid] });
  k.of('plaster').add(new THREE.PlaneGeometry(RIGHT - LEFT + 0.3, long, 6, 24).rotateX(Math.PI / 2), '#e9e4d6', {
    at: [(LEFT + RIGHT) / 2, TALL, mid],
  });
  k.add(
    new THREE.PlaneGeometry(long, TALL, 60, 24).rotateY(-Math.PI / 2),
    (p) => (p.y < 1.12 ? mix('#7fa392', '#6d9080', smooth(0.5, 0, p.y)) : mix('#efe6d0', '#e2d6bb', smooth(1.2, 3, p.y))),
    { at: [RIGHT, TALL / 2, mid] },
  );
  k.add(new THREE.PlaneGeometry(RIGHT - LEFT, TALL, 12, 12), '#e6dcc4', { at: [(LEFT + RIGHT) / 2, TALL / 2, END] });
  k.of('plain').box([0.02, 0.05, long], '#5d7d6e', { at: [RIGHT - 0.01, 1.13, mid] });
  // The open side: columns, a parapet to lean on, the beam above.
  for (let i = 0; i < 6; i++) k.of('plaster').box([0.26, TALL, 0.26], '#ece3cd', { at: [LEFT, TALL / 2, 2.35 - i * 2.2] });
  k.box([0.16, 0.86, long], (p) => mix('#ded3ba', '#c0b293', smooth(0.4, 0, p.y)), { at: [LEFT, 0.43, mid] })
    .box([0.26, 0.06, long], '#f0e8d5', { at: [LEFT, 0.89, mid] })
    .box([0.28, 0.3, long], '#e4dac3', { at: [LEFT, TALL - 0.15, mid] });
  for (let i = 0; i < 4; i++) k.box([RIGHT - LEFT, 0.18, 0.2], '#ddd4bf', { at: [(LEFT + RIGHT) / 2, TALL - 0.09, 1.25 - i * 2.6] });
  // Classroom doors, a notice board with its papers, a long bench.
  for (const z of [-1.9, -5.1]) {
    k.of('wood').box([0.06, 2.12, 1.16], '#5f4330', { at: [RIGHT - 0.02, 1.06, z] });
    for (const s of [-1, 1]) k.box([0.05, 2, 0.5], '#8a6244', { at: [RIGHT - 0.05, 1.02, z + s * 0.265] });
    k.of('metal').rod([RIGHT - 0.09, 1.0, z - 0.05], [RIGHT - 0.09, 1.14, z - 0.05], 0.009, '#c4b27a');
  }
  k.of('wood')
    .box([0.04, 0.86, 1.2], '#6b4a33', { at: [RIGHT - 0.02, 1.62, -0.36] })
    .of('cloth')
    .box([0.02, 0.76, 1.1], '#3f6b58', { at: [RIGHT - 0.045, 1.62, -0.36] });
  for (let i = 0; i < 9; i++) {
    const w = 0.15 + r() * 0.06;
    k.of('plain').box([0.004, 0.2 + r() * 0.05, w], ['#f5f0e0', '#fbe7a8', '#d9e8ee', '#f4d3cc'][i % 4]!, {
      at: [RIGHT - 0.06, 1.42 + 0.4 * (i % 2) + r() * 0.04, -0.82 + 0.112 * i + r() * 0.02],
      turn: [(r() - 0.5) * 7, 0, 0],
    });
  }
  k.of('wood').box([0.34, 0.04, 1.5], '#94694a', { at: [RIGHT - 0.24, 0.44, -3.5] });
  for (const z of [-4.1, -2.9]) k.box([0.3, 0.42, 0.05], '#6b4a33', { at: [RIGHT - 0.24, 0.21, z] });
  for (const z of [-0.6, -4.2]) k.of('metal').rod([0.05, TALL, z], [0.05, 2.62, z], 0.012, '#d9d6cb');
  solid(group, k.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }));

  // The garden: lawn, a krishnachura in flower, trees far off.
  out
    .of('earth')
    .add(
      new THREE.PlaneGeometry(26, 34, 40, 50).rotateX(-Math.PI / 2),
      (p) =>
        mix('#7f9650', '#5e7a3d', 0.5 + 0.5 * Math.sin(p.x * 1.7 + 2) * Math.sin(p.z * 1.3)).lerp(
          new THREE.Color('#c4502f'),
          0.35 * smooth(2.6, 0.4, Math.hypot(p.x - TREE[0], p.z - TREE[2])),
        ),
      { at: [LEFT - 13, -0.35, -4] },
    );
  for (let i = 0; i < (high ? 150 : 60); i++)
    grass(out, [LEFT - 0.5 - r() * 7, -0.35, 2.5 - r() * 11], 0.08 + r() * 0.13, r, '#6f8a42', '#9bad58');
  const bark = (p: THREE.Vector3) => mix('#7a6552', '#54463a', 0.5 + 0.5 * Math.sin(p.y * 13 + p.x * 30));
  out.of('wood').pipe([TREE, [TREE[0] + 0.1, 0.9, TREE[2] + 0.05], [TREE[0] - 0.05, 2.1, TREE[2]]], 0.15, bark, 9);
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9 + 0.3,
      d = 1.15 + r() * 0.6,
      y = 2.75 + r() * 0.5,
      c: P3 = [TREE[0] + Math.cos(a) * d, y, TREE[2] + Math.sin(a) * d];
    out
      .of('wood')
      .pipe([[TREE[0] - 0.05, 1.9, TREE[2]], [TREE[0] + Math.cos(a) * d * 0.5, 2.45, TREE[2] + Math.sin(a) * d * 0.5], c], 0.05, bark, 6);
    crown(out, [c[0], c[1] - 0.05, c[2]], [0.85, 0.3, 0.85], high ? 90 : 34, high ? 0.16 : 0.24, r, '#58763a', '#8aa24c');
    crown(out, [c[0], c[1] + 0.14, c[2]], [0.9, 0.3, 0.9], high ? 130 : 48, high ? 0.15 : 0.22, r, '#c93a24', '#f28a3e');
  }
  for (const [x, z, h] of [
    [-9, -7, 5.4],
    [-12, -1, 6],
    [-7.6, -12, 5],
    [-10.5, 4.5, 5.6],
  ] as const)
    tree(out, [x, -0.35, z], h, r, 1);
  solid(group, out.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }));

  const petal = new Kit(high).of('cloth');
  petal.sheet(
    [
      [
        [-0.016, 0, -0.02],
        [0, 0.005, -0.026],
        [0.016, 0, -0.02],
      ],
      [
        [-0.02, 0.006, 0.006],
        [0, 0, 0.004],
        [0.02, 0.006, 0.006],
      ],
      [
        [-0.006, 0.004, 0.026],
        [0, 0.002, 0.028],
        [0.006, 0.004, 0.026],
      ],
    ],
    '#e4512f',
  );
  const N = high ? 46 : 22,
    petals = new THREE.InstancedMesh(petal.merge(), placeMaterial(u, { grain: 0, side: THREE.DoubleSide }), N),
    hold = new THREE.Object3D();
  petals.frustumCulled = false;
  group.add(petals);
  const seeds = Array.from({ length: N }, () => ({
    x: -3.9 + r() * 3.5,
    z: 1.4 - r() * 4.6,
    at: r(),
    speed: 0.05 + r() * 0.05,
    a: r() * 6.28,
  }));
  const light = halos(group, softDot()),
    bloom = light([TREE[0] + 0.6, 2.95, TREE[2] + 0.5], 3.4, '#ff9b5a', 0.1),
    sun = light([LEFT - 0.2, 1.75, 0.9], 2.4, '#ffe3a6', 0.12),
    between = light([0.46, 1.32, -0.1], 1.1, '#ffd2a0', 0);
  const dome = sky(u, { top: '#6fa6c9', low: '#e9e3cb', glow: '#ffe0a0', sun: new THREE.Vector3(-1, 0.7, 0.4), cloud: 0.6 });
  group.add(dome);

  let warm = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'tuli', at: [0, 0, 0], turn: 8, pose: 'free' },
      { id: 'near', who: 'arif', at: [0.92, 0, 0.05], turn: -38, pose: 'stayRight' },
      { id: 'friend', who: 'tithi', at: [-0.8, 0, -0.42], turn: 40, pose: 'free' },
      { id: 'far', who: 'rafi', at: [0.62, 0, -4.3], turn: -60, pose: 'standing', extra: true },
      { id: 'farther', who: 'shiuli', at: [-0.2, 0, -4.5], turn: 70, pose: 'wonder', extra: true },
    ],
    light: { sun: '#ffeac4', sunAt: [-2.8, 3.0, 2.1], sunPower: 3.3, sky: '#d3e2e4', ground: '#b09a78', fill: 1.1 },
    shots: {
      wide: { target: [0.12, 1.02, 0], tall: [0.2, 1.02, 0], dir: [0.12, 0.1, 1], radius: 1.2, fov: 48 },
      pair: { target: [0.46, 1.26, 0.03], dir: [-0.12, 0.03, 1], radius: 0.6, fov: 38 },
      face: { target: [0, 1.42, 0.05], dir: [0.36, 0.02, 1], radius: 0.27, fov: 34 },
      near: { target: [0.9, 1.44, 0.08], dir: [-0.55, 0.02, 1], radius: 0.29, fov: 36 },
      friend: { target: [-0.76, 1.36, -0.38], dir: [0.42, 0.04, 1], radius: 0.32, fov: 36 },
      chest: { target: [0, 1.2, 0.05], dir: [0.3, 0.04, 1], radius: 0.34, fov: 38 },
      far: { target: [0.1, 1.15, -2.2], dir: [0.1, 0.12, 1], radius: 1.7, fov: 46 },
      flower: { target: [-1.9, 1.75, -1.1], dir: [0.72, -0.02, 1], radius: 1.35, fov: 48 },
    },
    marks: {
      near: [0.92, 1.3, 0.16],
      flower: [TREE[0] + 1.2, 2.6, TREE[2] + 0.9],
      door: [RIGHT - 0.12, 1.3, -1.9],
      notice: [RIGHT - 0.1, 1.62, -0.36],
      'hot-chest': [0, 1.2, 0.12],
      'hot-face': [0.02, 1.44, 0.11],
    },
    update(t, dt, moving, stretch, _s, still) {
      const live = moving && !still,
        dim = 1 - 0.85 * u.uDim.value;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = still ? 3 : t;
      // The same corridor, brighter for the one who is glad: more light, more petals.
      warm = still ? stretch : THREE.MathUtils.damp(warm, stretch, 1.2, dt);
      bloom.material.opacity = (0.08 + 0.3 * warm) * dim;
      sun.material.opacity = (0.1 + 0.3 * warm) * dim;
      between.material.opacity = 0.34 * warm * dim * (live ? 0.94 + 0.06 * Math.sin(t * 1.1) : 1);
      seeds.forEach((p, i) => {
        const q = still ? p.at : (p.at + t * p.speed) % 1,
          on = smooth(i / N, i / N + 0.12, 0.18 + warm);
        hold.position.set(p.x + 0.22 * Math.sin(q * 7 + p.a), 2.75 - 3.05 * q, p.z + 0.16 * Math.cos(q * 6 + p.a));
        // Nothing falls through the roof: over the corridor a petal only drifts in below the beam.
        if (hold.position.x > LEFT) hold.position.y = Math.min(hold.position.y, 2.5);
        hold.rotation.set(q * 9 + p.a, p.a, q * 6);
        hold.scale.setScalar(on * smooth(1, 0.94, q) * smooth(0, 0.05, q) + 1e-4);
        hold.updateMatrix();
        petals.setMatrixAt(i, hold.matrix);
      });
      petals.instanceMatrix.needsUpdate = true;
    },
  };
};

/* ---------- The path of lights at night ---------- */
/** Where the path is after `d` metres. It leaves her feet straight and bends slowly away. */
const along = (d: number): readonly [number, number] => [-0.034 * Math.max(0, d - 0.7) ** 2, d];
const AWAY: P3 = [0.52, 0.012, 1.42];
const NEARBY: P3 = [-0.52, 1.2, 0.72];
const THINGS = { boi: [-0.88, 0.44, 0.44], thala: [0.86, 0.44, 0.44], balish: [-0.62, 0.5, -0.32], cha: [0.64, 0.43, -0.28] } as const;
type Thing = keyof typeof THINGS;
const NAMES = Object.keys(THINGS) as Thing[];

export const poth: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  // The floor of her room runs out into the dark.
  k.of('floor').add(new THREE.CircleGeometry(16, 56, 0, Math.PI * 2).rotateX(-Math.PI / 2), '#1d2840', { at: [0, -0.012, 3] });
  k.add(
    new THREE.PlaneGeometry(3.6, 2.6, 36, 26).rotateX(-Math.PI / 2),
    (p) => mix('#7583a0', '#1d2840', smooth(0.7, 1.75, Math.hypot(p.x, (p.z - 0.1) * 1.35))),
    { at: [0, 0, 0.1] },
  );
  for (let i = -2; i <= 2; i++) k.of('plain').box([0.007, 0.002, 1.5 - Math.abs(i) * 0.22], '#48546f', { at: [i * 0.5, 0.002, 0.1] });
  for (let i = -1; i <= 2; i++) k.box([2.2 - Math.abs(i) * 0.3, 0.002, 0.007], '#48546f', { at: [0, 0.002, i * 0.42] });
  // A hostel bed: iron legs, a thin mattress, a printed sheet, a folded quilt. Two stools beside it.
  m.box([1.96, 0.04, 0.94], '#4c5a6c', { at: [0, 0.3, -0.34] });
  for (const x of [-0.97, 0.97]) {
    for (const z of [-0.79, 0.11]) m.rod([x, 0, z], [x, x < 0 ? 0.78 : 0.62, z], 0.018, '#56657a');
    m.rod([x, x < 0 ? 0.78 : 0.62, -0.79], [x, x < 0 ? 0.78 : 0.62, 0.11], 0.016, '#56657a');
  }
  k.of('cloth')
    .soft(
      [1.92, 0.085, 0.92],
      0.035,
      (p) => (Math.sin(p.x * 24) * Math.sin(p.z * 24) > 0.5 ? new THREE.Color('#d98a7a') : new THREE.Color('#dfe0dc')),
      { at: [0, 0.362, -0.34] },
    )
    .soft([0.5, 0.13, 0.36], 0.05, '#8aa7b8', { at: [0.66, 0.46, -0.58] });
  for (const s of [-1, 1]) {
    k.of('wood').box([0.36, 0.035, 0.3], '#8a6246', { at: [s * 0.87, 0.405, 0.44] });
    for (const x of [-0.14, 0.14])
      for (const z of [-0.11, 0.11]) k.box([0.032, 0.39, 0.032], '#6b4a34', { at: [s * 0.87 + x, 0.195, 0.44 + z] });
  }
  // Her books, her plate of rice, her pillow, three glasses of tea for friends.
  const [boi, thala, balish, cha] = [THINGS.boi, THINGS.thala, THINGS.balish, THINGS.cha];
  ['#3f7f8c', '#d9a441', '#b8503f'].forEach((c, i) =>
    k
      .of('plain')
      .box([0.21 - i * 0.012, 0.03, 0.16], c, { at: [boi[0], boi[1] + i * 0.031, boi[2]], turn: [0, i * 9 - 8, 0] })
      .box([0.195 - i * 0.012, 0.022, 0.163], '#f3ecd8', { at: [boi[0], boi[1] + i * 0.031, boi[2]], turn: [0, i * 9 - 8, 0] }),
  );
  m.turned(
    [
      [0, 0],
      [0.09, 0],
      [0.13, 0.018],
      [0.134, 0.022],
      [0.088, 0.008],
      [0, 0.006],
    ],
    '#c9d2d4',
    { at: [thala[0], thala[1] - 0.017, thala[2]] },
  );
  k.of('plain')
    .ball(0.066, '#f6f1e2', { at: [thala[0] - 0.02, thala[1] - 0.004, thala[2]], scale: [1, 0.55, 1] })
    .ball(0.026, '#c98a2f', { at: [thala[0] + 0.065, thala[1] + 0.002, thala[2] + 0.02], scale: [1, 0.6, 1] })
    .ball(0.024, '#6f8f3f', { at: [thala[0] + 0.05, thala[1] + 0.002, thala[2] - 0.045], scale: [1.2, 0.5, 1] });
  k.of('cloth').soft([0.42, 0.12, 0.3], 0.055, '#efe9dc', { at: [balish[0], balish[1] - 0.04, balish[2]], turn: [0, 8, 0] });
  m.turned(
    [
      [0, 0],
      [0.13, 0],
      [0.138, 0.014],
      [0, 0.006],
    ],
    '#a9b3b5',
    { at: [cha[0], cha[1] - 0.022, cha[2]] },
  );
  for (let i = 0; i < 3; i++) {
    const a = i * 2.094 + 0.4;
    k.of('plain').turned(
      [
        [0, 0],
        [0.021, 0],
        [0.026, 0.066],
        [0, 0.066],
      ],
      '#b86f34',
      { at: [cha[0] + 0.066 * Math.cos(a), cha[1] - 0.012, cha[2] + 0.066 * Math.sin(a)] },
    );
  }
  solid(group, k.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }));
  solid(group, m.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0, side: THREE.DoubleSide }));

  // Stepping stones, each with a small light of its own.
  const N = 20,
    stone = new Kit(high).of('mud');
  stone.turned(
    [
      [0, 0],
      [0.15, 0],
      [0.165, 0.014],
      [0.15, 0.03],
      [0, 0.034],
    ],
    '#8d93a8',
  );
  const stones = new THREE.InstancedMesh(stone.merge(), placeMaterial(u, { grain: 0.06 }), N),
    hold = new THREE.Object3D();
  stones.frustumCulled = false;
  stones.receiveShadow = true;
  group.add(stones);
  const light = halos(group, softDot()),
    glows: THREE.Sprite[] = [];
  for (let i = 0; i < N; i++) {
    const [x, z] = along(0.78 + i * 0.44);
    hold.position.set(x, 0, z);
    hold.rotation.y = i * 1.7;
    hold.scale.set(1, 1, 0.8 + 0.2 * Math.sin(i * 2.3));
    hold.updateMatrix();
    stones.setMatrixAt(i, hold.matrix);
    glows.push(light([x, 0.07, z], 0.55, '#ffcf8a', 0.2));
  }
  stones.instanceMatrix.needsUpdate = true;
  // The message itself: a small lit bubble with a tail and three dots.
  const words = new Kit(high).of('plain');
  words
    .soft([0.3, 0.19, 0.05], 0.05, '#fff1cf')
    .add(new THREE.ConeGeometry(0.036, 0.09, 4), '#fff1cf', { at: [-0.1, -0.115, 0], turn: [180, 0, -22] });
  for (const x of [-0.075, 0, 0.075]) words.ball(0.017, '#c98a3c', { at: [x, 0, 0.026] });
  const face = new THREE.MeshBasicMaterial({ vertexColors: true }),
    bubble = new THREE.Mesh(words.merge(), face);
  bubble.frustumCulled = false;
  group.add(bubble);
  const around = light([0, 0, 0], 1.1, '#ffc46e', 0.5),
    onFace = light([-0.16, 1.1, 0.24], 0.5, '#ffd9a0', 0),
    screen = light([-0.06, 0.82, 0.32], 0.26, '#a9d3ff', 0.3);
  // The phone when she has put it away, across the room, and the book she then opens.
  const lone = new Kit(high).of('plain');
  lone.soft([0.075, 0.012, 0.15], 0.006, '#20242e').box([0.066, 0.002, 0.138], '#7fa3cf', { at: [0, 0.007, 0] });
  const put = solid(group, lone.merge(), placeMaterial(u, { grain: 0 }));
  put.position.set(AWAY[0], AWAY[1], AWAY[2]);
  put.rotation.y = 0.4;
  const pages = new Kit(high).of('plain');
  for (const s of [-1, 1])
    pages
      .box([0.125, 0.006, 0.175], '#3f7f8c', { at: [s * 0.062, -0.006, 0], turn: [0, 0, s * 9] })
      .box([0.118, 0.01, 0.168], '#f5efdc', { at: [s * 0.06, 0.002, 0], turn: [0, 0, s * 9] });
  const book = solid(group, pages.merge(), placeMaterial(u, { grain: 0.03 }));
  book.position.set(0.01, 0.815, 0.32);
  book.rotation.x = 0.62;
  // One small lamp beside each thing of her own life.
  const bulb = new THREE.SphereGeometry(0.017, 12, 8),
    lamps = NAMES.map((n) => {
      const [x, y, z] = THINGS[n],
        side = x < 0 ? -0.13 : 0.13,
        mat = new THREE.MeshBasicMaterial({ color: '#ffd38a' }),
        o = new THREE.Mesh(bulb, mat);
      o.position.set(x + side, y + 0.12, z);
      o.frustumCulled = false;
      group.add(o);
      return { n, mat, glow: light([x, y + 0.08, z + 0.05], 0.62, '#ffbe6a', 0), on: 1 };
    });
  const dome = sky(u, { top: '#101a36', low: '#34466c', glow: '#5b6ea0', sun: new THREE.Vector3(-0.3, 0.12, 1), cloud: 0.3 });
  const town = city(u, {
    high,
    night: true,
    seed: 71,
    count: high ? 9 : 6,
    base: -0.4,
    at: (i, r) => ({ x: -15 + i * 3.7 + r() * 1.6, z: -17 - r() * 6, turn: (r() - 0.5) * 0.3, w: 3 + r() * 2, h: 6 + r() * 8 }),
  });
  group.add(dome, town);

  let far = 0,
    here = 0;
  const unlit = new THREE.Color('#2b3145'),
    lit = new THREE.Color('#ffd38a');
  return {
    group,
    hero: 'hero',
    cast: [{ id: 'hero', who: 'tuli', at: [0, 0, 0], turn: 4, pose: 'phone' }],
    light: { sun: '#b9cdf5', sunAt: [1.5, 2.6, 2.6], sunPower: 1.7, sky: '#6d80ad', ground: '#3a4055', fill: 0.85, air: 0.55 },
    shots: {
      wide: { target: [0, 0.82, 0.1], tall: [0, 0.84, 0.1], dir: [0.42, 0.24, 1], radius: 1.12, fov: 48 },
      face: { target: [0, 1.13, 0.06], dir: [0.34, -0.02, 1], radius: 0.26, fov: 34 },
      path: { target: [-0.2, 0.9, 1.9], dir: [0.4, 0.34, -1], radius: 1.5, fov: 48 },
      hand: { target: [-0.05, 0.84, 0.26], dir: [0.42, 0.42, 1], radius: 0.24, fov: 36 },
      chest: { target: [0, 0.96, 0.06], dir: [0.3, 0.06, 1], radius: 0.32, fov: 38 },
      things: { target: [0, 0.52, 0.12], dir: [0.1, 0.62, 1], radius: 1.08, fov: 46 },
      plate: { target: [0.84, 0.48, 0.42], dir: [-0.3, 0.6, 1], radius: 0.3, fov: 38 },
      pillow: { target: [-0.6, 0.52, -0.1], dir: [0.1, 0.5, 1], radius: 0.46, fov: 40 },
      touch: { target: [0, 0.74, 0.1], dir: [0.06, 0.36, 1], radius: 1.14, fov: 48 },
    },
    marks: {
      boi: [boi[0], boi[1] + 0.12, boi[2] + 0.06],
      thala: [thala[0], thala[1] + 0.08, thala[2] + 0.06],
      balish: [balish[0], balish[1] + 0.06, balish[2] + 0.1],
      cha: [cha[0], cha[1] + 0.1, cha[2] + 0.08],
      light: NEARBY,
      phone: [-0.06, 0.82, 0.32],
      'hot-chest': [0, 0.94, 0.12],
      'hot-face': [0.02, 1.15, 0.12],
    },
    update(t, dt, moving, stretch, s, still) {
      const live = moving && !still,
        dim = 1 - 0.85 * u.uDim.value,
        to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt));
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = still ? 3 : t;
      far = to(far, stretch, 0.9);
      here = to(here, s.glow.includes('light') ? 1 : 0, 1.3);
      // The message comes close when it arrives, and draws back along the path while she waits.
      const [px, pz] = along(2.5 + 5.2 * far),
        bob = live ? 0.02 * Math.sin(t * 0.9) : 0;
      bubble.position.set(px + (NEARBY[0] - px) * here, 0.78 + (NEARBY[1] - 0.78) * here + bob, pz + (NEARBY[2] - pz) * here);
      bubble.scale.setScalar(1.25 - 0.45 * here);
      bubble.rotation.y = 0.35 * here;
      face.color.setScalar((0.55 + 0.45 * Math.max(here, 1 - 0.6 * far)) * dim);
      around.position.copy(bubble.position);
      around.scale.setScalar(1.5 - 0.55 * here);
      around.material.opacity = (0.35 + 0.3 * here) * dim * (live ? 0.93 + 0.07 * Math.sin(t * 1.3) : 1);
      onFace.material.opacity = 0.34 * here * dim;
      const held = (s.poses.hero ?? 'phone') === 'phone';
      put.visible = !held;
      book.visible = s.poses.hero === 'read';
      screen.position.set(held ? -0.06 : AWAY[0], held ? 0.82 : 0.06, held ? 0.32 : AWAY[2]);
      screen.material.opacity = (held ? 0.32 : 0.24) * dim;
      // The path is lit as far as the message is; past it there is nothing.
      glows.forEach((g, i) => {
        const d = 0.78 + i * 0.44,
          end = (2.5 + 5.2 * far) * (1 - 0.75 * here);
        g.material.opacity = (0.05 + 0.3 * smooth(end + 0.5, end - 0.3, d)) * dim * (live ? 0.85 + 0.15 * Math.sin(t * 0.8 - i * 0.55) : 1);
      });
      const asked = s.touch.length > 0;
      lamps.forEach((l) => {
        const want = asked ? (s.touch.includes(l.n) ? 0 : 1) : Math.max(1 - 1.15 * stretch, s.glow.includes(l.n) ? 1 : 0, 0);
        l.on = to(l.on, want, 1.5);
        l.mat.color.copy(unlit).lerp(lit, l.on).multiplyScalar(dim);
        l.glow.material.opacity = 0.42 * l.on * dim;
      });
    },
  };
};
