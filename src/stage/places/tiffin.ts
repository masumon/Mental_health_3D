import * as THREE from 'three';
import { Kit, board, grass, mix, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

/** The low brick seat under the mango tree, and where the boy lies when he has fallen: feet at the first number, head near the last. */
const SEAT = 0.41,
  FEET: P3 = [-0.7, 0, 1.35],
  HEAD: P3 = [0.62, 0, 1.35];
/** The bag beside his head, and where it is put out of the way. */
const BAG: P3 = [1.02, 0, 1.18],
  BAG_AWAY: P3 = [2.02, 0, 0.3];
/** The rings of the storm in the brain, drawn on the ground around him and never on his face. */
const RINGS = 5;

/**
 * A village school at the tiffin break: a brick seat under a mango tree, a dusty field, a long tin-roofed school house.
 * The boy is here twice, on the seat and on the ground. A scene shows one of the two.
 * A fit is only ever told: he lies still, light moves on the ground around him, and the camera stays with the people who help.
 */
export const tiffin: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(143),
    k = new Kit(high),
    m = new Kit(high).of('metal');

  /* The seat: brick with a cement top, worn where children sit. */
  k.box([4.6, SEAT - 0.05, 0.42], (p) => mix('#a5533d', '#8a4632', 0.5 + 0.5 * Math.sin(p.x * 9 + p.y * 40)), {
    at: [0.1, (SEAT - 0.05) / 2, -0.06],
    of: 'brick',
  });
  k.soft([4.7, 0.05, 0.5], 0.014, (p) => mix('#c3b7a2', '#a99c86', 0.5 + 0.5 * Math.sin(p.x * 5) * Math.sin(p.z * 17)), {
    at: [0.1, SEAT - 0.025, -0.06],
    of: 'floor',
  });

  /* The mango tree behind it, with a ring of trodden earth. */
  k.pipe(
    [
      [-1.3, -0.1, -1.5],
      [-1.24, 0.9, -1.46],
      [-1.36, 1.9, -1.52],
      [-1.2, 3.0, -1.5],
    ],
    0.2,
    (p) => mix('#6f5b47', '#4c3f33', 0.5 + 0.5 * Math.sin(p.y * 22 + Math.atan2(p.x + 1.3, p.z + 1.5) * 5)),
    22,
  );
  for (let i = 0; i < 6; i++) {
    const a = i * 1.05 + 0.2,
      L = 1.2 + r() * 0.8,
      y = 2.0 + (i % 3) * 0.32;
    k.pipe(
      [
        [-1.28, y, -1.5],
        [-1.28 + Math.cos(a) * L * 0.5, y + 0.5, -1.5 + Math.sin(a) * L * 0.5],
        [-1.28 + Math.cos(a) * L, y + 0.75 + r() * 0.2, -1.5 + Math.sin(a) * L],
      ],
      0.055,
      '#5f4f3e',
      8,
    );
  }

  /* Trodden ground: bare in front of the seat, thin grass further off. */
  const yard: P3[][] = [];
  for (let i = 0; i <= 44; i++)
    yard.push(
      Array.from({ length: 49 }, (_, j) => {
        const x = -12 + j * 0.5,
          z = -14 + i * 0.5;
        return [x, -0.006 + 0.012 * Math.sin(x * 1.3) * Math.sin(z * 1.1) * smooth(2.4, 4, Math.hypot(x, z - 0.8)), z] as P3;
      }).reverse(),
    );
  k.sheet(
    yard,
    (p) => {
      const bare = 1 - smooth(2.2, 5.2, Math.hypot(p.x * 0.8, p.z - 0.6)),
        play = 1 - smooth(1.6, 3.4, Math.hypot(p.x - 1.5, (p.z + 5) * 0.7));
      return mix('#7f9150', '#bda27a', Math.max(bare, play * 0.85, 0.18 + 0.18 * Math.sin(p.x * 2.1) * Math.sin(p.z * 1.7)));
    },
    { of: 'earth' },
  );
  for (let i = 0; i < (high ? 260 : 110); i++) {
    const a = r() * 6.283,
      d = 3.4 + r() * 7,
      x = Math.sin(a) * d,
      z = Math.cos(a) * d;
    if (Math.hypot(x - 1.5, (z + 5) * 0.7) < 2.4) continue;
    const h = 0.05 + r() * 0.09;
    grass(k, [x, 0, z], h * 1.15, r, '#6f8a42', '#9aa254');
  }
  for (let i = 0; i < (high ? 46 : 22); i++) {
    const a = r() * 6.283,
      d = 0.7 + r() * 2.2;
    k.add(new THREE.CircleGeometry(0.045, 6).rotateX(-Math.PI / 2), r() < 0.5 ? '#8a6f3c' : '#6d7f3e', {
      at: [-1.2 + Math.sin(a) * d, 0.005, -1.2 + Math.cos(a) * d],
      turn: [0, r() * 360, 0],
      scale: [1, 1, 0.34],
    });
  }

  /* The school: one long house of brick with a veranda, green doors and a tin roof. */
  const Z = -9.4,
    W = 13;
  k.box([W, 0.4, 3.6], '#b3a68f', { at: [0, 0.2, Z], of: 'plaster' });
  k.box(
    [W, 2.7, 0.2],
    (p) =>
      p.y < -0.6
        ? mix('#5e8a7e', '#527a70', 0.5 + 0.5 * Math.sin(p.x * 3))
        : mix('#ecdfc0', '#ddcda9', 0.5 + 0.5 * Math.sin(p.x * 1.7 + p.y * 2)),
    { at: [0, 1.75, Z - 0.2], of: 'plaster' },
  );
  for (let i = 0; i < 4; i++) {
    const x = -4.8 + i * 3.2;
    k.box([0.95, 1.9, 0.08], '#2f6b57', { at: [x, 1.35, Z - 0.07] }).box([0.03, 1.8, 0.1], '#244f42', { at: [x, 1.35, Z - 0.06] });
    k.box([0.9, 0.85, 0.06], '#3b4a48', { at: [x + 1.5, 1.75, Z - 0.08] });
    for (let q = 0; q < 6; q++) m.rod([x + 1.12 + q * 0.15, 1.33, Z - 0.02], [x + 1.12 + q * 0.15, 2.17, Z - 0.02], 0.012, '#7c8582');
  }
  for (let i = 0; i <= 8; i++) k.box([0.17, 2.5, 0.17], '#e6d8b8', { at: [-6.3 + i * 1.575, 1.6, Z + 1.6], of: 'plaster' });
  const roof: P3[][] = [0, 1].map((i) =>
    Array.from({ length: 171 }, (_, j) => [-6.9 + (j / 170) * 13.8, 3.75 - i * 0.92 + (j % 2) * 0.05, Z - 1.1 + i * 3.1] as P3),
  );
  k.sheet(roof, (p) => mix('#a56a4c', '#c08a66', 0.5 + 0.5 * Math.sin(p.x * 1.9)), { of: 'metal' });
  k.sheet(
    [0, 1].map((i) =>
      Array.from({ length: 171 }, (_, j) => [-6.9 + (j / 170) * 13.8, 3.75 - i * 0.7 + (j % 2) * 0.05, Z - 1.1 - i * 1.6] as P3),
    ),
    '#9c6448',
    { of: 'metal' },
  );

  /* The flag, the goal of bamboo, a tube well. */
  m.rod([-3.6, 0, -6.3], [-3.6, 4.4, -6.3], 0.03, '#c9cfcc');
  k.box([1.0, 0.6, 0.012], '#0b6a4f', { at: [-3.08, 4.05, -6.3], of: 'cloth' });
  for (const z of [0.008, -0.008])
    k.add(new THREE.CircleGeometry(0.2, 24).rotateY(z < 0 ? Math.PI : 0), '#d8354a', { at: [-3.13, 4.05, -6.3 + z], of: 'cloth' });
  for (const x of [2.9, 5.1]) k.rod([x, 0, -7.0], [x, 1.8, -7.0], 0.04, '#c2a164');
  k.rod([2.8, 1.8, -7.0], [5.2, 1.8, -7.0], 0.04, '#c2a164');
  m.rod([-5.4, 0, -4.2], [-5.4, 0.85, -4.2], 0.05, '#4d6a63')
    .rod([-5.4, 0.8, -4.2], [-5.05, 0.7, -4.2], 0.025, '#4d6a63')
    .rod([-5.46, 0.95, -4.2], [-5.95, 1.12, -4.2], 0.018, '#5b6f6a');
  k.box([1.3, 0.06, 1.1], '#a79c88', { at: [-5.2, 0.03, -4.1], of: 'floor' });

  /* On the seat: his tiffin box and an open copybook. */
  m.turned(
    [
      [0, 0],
      [0.075, 0],
      [0.08, 0.01],
      [0.08, 0.055],
      [0.076, 0.06],
      [0, 0.062],
    ],
    (p) => mix('#b9c4c4', '#e3eae9', 0.5 + 0.5 * Math.sin(Math.atan2(p.x, p.z) * 3)),
    { at: [-0.4, SEAT, -0.02] },
  );
  k.soft([0.16, 0.012, 0.21], 0.004, '#3b6d9a', { at: [-0.64, SEAT + 0.007, -0.03], turn: [0, 14, 0] }).box([0.15, 0.008, 0.2], '#f1ead8', {
    at: [-0.64, SEAT + 0.018, -0.03],
    turn: [0, 16, 0],
  });
  // The old leather sandal that is held to the nose of people who have a fit. Here it stays on the ground.
  k.soft([0.095, 0.016, 0.25], 0.007, '#5b3b28', { at: [1.42, 0.012, 1.52], turn: [0, 48, 0] }).pipe(
    [
      [1.4, 0.02, 1.43],
      [1.42, 0.065, 1.5],
      [1.49, 0.02, 1.53],
    ],
    0.011,
    '#6f4a33',
    8,
  );

  const body = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.1, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.3, metalness: 0.5, grain: 0 }));
  for (const x of [body, metal]) {
    x.castShadow = x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }
  const sign = board('শিমুলতলী উচ্চ বিদ্যালয়', 3.2, 0.46, '#f4ead2', '#2f6b57', u);
  sign.position.set(0, 2.98, Z + 1.98);
  group.add(sign);

  /* Leaves over the seat, trees round the field, the sky. */
  const far = new Kit(high);
  tree(far, [-1.32, 0.2, -1.6], 5.4, r, 3);
  for (const [x, z, h] of [
    [-8.6, -7.5, 6],
    [8.4, -8.2, 5.6],
    [9.4, -1.5, 6.2],
    [-9.5, 0.5, 5.4],
    [5.2, -12.8, 7],
    [-4.8, -13, 6.6],
  ] as const)
    tree(far, [x, 0, z], h, r, 3);
  const trees = new THREE.Mesh(far.merge(), placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }));
  trees.frustumCulled = false;
  trees.castShadow = true;
  const dome = sky(u, { top: '#5f9cc2', low: '#dbe5dc', glow: '#ffe9c0', sun: new THREE.Vector3(-0.5, 0.8, 0.35), cloud: 1 });
  const land = fields(u, { from: -75, to: 75, y: -0.05, near: '#7a8f4c', far: '#96a46a', wet: '#b7ad8c', haze: '#cfdad2' });
  group.add(trees, dome, land);

  /* The bag, which is moved, and the folded scarf that comes under his head. */
  const b = new Kit(high);
  b.soft([0.3, 0.38, 0.17], 0.05, (p) => mix('#2f5f8f', '#284f78', 0.5 + 0.5 * Math.sin(p.y * 20)), { at: [0, 0.19, 0] }).soft(
    [0.24, 0.17, 0.05],
    0.022,
    '#3b74aa',
    { at: [0, 0.13, 0.095] },
  );
  b.box([0.2, 0.008, 0.006], '#d8b25a', { at: [0, 0.225, 0.118] }).pipe(
    [
      [-0.05, 0.37, 0],
      [0, 0.43, 0],
      [0.05, 0.37, 0],
    ],
    0.011,
    '#223f60',
    8,
  );
  const bag = new THREE.Mesh(b.merge(), placeMaterial(u, { grain: 0.05 }));
  bag.castShadow = true;
  bag.rotation.y = -0.5;
  const c = new Kit(high);
  for (let i = 0; i < 3; i++)
    c.soft(
      [0.34 - i * 0.02, 0.026, 0.25 - i * 0.014],
      0.012,
      (p) => (Math.sin(p.x * 70) > 0.72 ? new THREE.Color('#e9c98f') : mix('#d98a6a', '#c9745a', 0.5 + 0.5 * Math.sin(p.z * 30))),
      { at: [0.004 * i, 0.014 + i * 0.026, -0.003 * i], turn: [0, i * 3, 0] },
    );
  const cloth = new THREE.Mesh(c.merge(), placeMaterial(u, { grain: 0.05 }));
  cloth.castShadow = true;
  cloth.position.set(HEAD[0] + 0.02, 0, HEAD[2]);
  group.add(bag, cloth);

  /* The storm: soft rings that run out over the ground, uneven while it lasts. */
  const rings = Array.from({ length: RINGS }, () => {
    const q = new THREE.Mesh(
      new THREE.RingGeometry(0.93, 1, 72).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: '#ffd487',
        transparent: true,
        depthWrite: false,
        toneMapped: false,
        side: THREE.DoubleSide,
        opacity: 0,
      }),
    );
    q.renderOrder = 6;
    q.position.set(HEAD[0] - 0.1, 0.02, HEAD[2]);
    group.add(q);
    return q;
  });
  let moved = 0,
    laid = 0,
    storm = 0;

  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'sajib', at: [0, 0, 0], turn: 0, pose: 'sit' },
      { id: 'near', who: 'moni', at: [0.62, 0, 0], turn: -10, pose: 'toRight' },
      // Both are here twice: on the seat, and in the ten minutes on the ground.
      { id: 'down', who: 'sajib', at: FEET, turn: -90, pose: 'fallen' },
      { id: 'mate', who: 'moni', at: [-1.34, 0, 0.95], turn: 66, pose: 'rooted' },
      { id: 'teacher', who: 'tithi', at: [0.32, 0, 0.72], turn: 4, pose: 'kneel', look: { tint: { cloth: '#cfe0d2' } } },
      { id: 'by', who: 'karim', at: [1.72, 0, 0.8], turn: -76, pose: 'wonder' },
      { id: 'boy', who: 'labib', at: [2.12, 0, 1.5], turn: -112, pose: 'rooted', extra: true },
      { id: 'girl', who: 'jui', at: [-1.86, 0, 0.42], turn: 58, pose: 'standing', extra: true },
      { id: 'far', who: 'shihab', at: [2.2, 0, -5.2], turn: 200, pose: 'free', extra: true },
    ],
    light: { sun: '#fff0d2', sunAt: [-2.2, 4.0, 2.8], sunPower: 3.8, sky: '#cfe2ea', ground: '#a88e68', fill: 1.0 },
    shots: {
      wide: { target: [0.3, 1.0, -0.2], dir: [-0.26, 0.14, 1], radius: 1.5, fov: 48, tall: [0.2, 1.05, 0] },
      field: { target: [0.1, 1.35, -2.6], dir: [-0.1, 0.1, 1], radius: 2.7, fov: 52, tall: [0, 1.4, -2.4] },
      face: { target: [0.0, 1.07, 0.06], dir: [-0.34, 0.02, 1], radius: 0.24, fov: 34 },
      body: { target: [0.0, 0.9, 0.08], dir: [-0.36, 0.06, 1], radius: 0.4, fov: 38 },
      pair: { target: [0.3, 0.88, 0.05], dir: [-0.18, 0.07, 1], radius: 0.58, fov: 44 },
      near: { target: [0.61, 1.07, 0.06], dir: [-0.44, 0.03, 1], radius: 0.27, fov: 36 },
      crowd: { target: [0.2, 0.75, 0.85], dir: [0.2, 0.34, 1], radius: 1.55, fov: 50, tall: [0.2, 0.75, 0.9] },
      down: { target: [0.1, 0.36, 1.15], dir: [-0.3, 0.52, 1], radius: 0.92, fov: 46, tall: [0.24, 0.4, 1.1] },
      mate: { target: [-1.33, 1.24, 0.98], dir: [0.62, 0.03, 1], radius: 0.32, fov: 38 },
      hers: { target: [0.1, 0.5, 1.1], dir: [-1, 0.42, 0.42], radius: 0.85, fov: 50, tall: [0.1, 0.5, 1.1] },
      teacher: { target: [0.33, 0.92, 1.0], dir: [-0.3, 0.02, 1], radius: 0.32, fov: 38 },
      touch: { target: [0.42, 0.5, 1.05], dir: [-0.12, 0.62, 1], radius: 1.12, fov: 48, tall: [0.55, 0.5, 1.05] },
      side: { target: [0.42, 0.24, 1.28], dir: [0.12, 0.62, 1], radius: 0.46, fov: 42 },
      by: { target: [1.66, 1.38, 0.82], dir: [-0.78, 0.02, 0.72], radius: 0.36, fov: 38 },
      sandal: { target: [1.44, 0.08, 1.5], dir: [-0.2, 0.7, 1], radius: 0.24, fov: 38 },
    },
    marks: {
      bag: [BAG[0], 0.44, BAG[2]],
      cloth: [HEAD[0] + 0.02, 0.2, HEAD[2] + 0.02],
      clock: [0.18, 0.5, 1.08],
      crowd: [1.62, 1.12, 1.0],
      sandal: [1.44, 0.12, 1.5],
      seat: [0.62, 0.52, 0.1],
    },
    update(t, dt, moving, stretch, s, still) {
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        on = (id: string) => s.glow.includes(id);
      const dim = 1 - 0.85 * u.uDim.value,
        lying = !s.away.includes('down');
      // While the four things are asked for, one is ready when it has been touched. Later scenes find them done.
      const ready = (id: string) => (s.touch.length > 0 ? !s.touch.includes(id) : stretch < 0.05);
      moved = to(moved, lying && ready('bag') ? 1 : 0, 3);
      laid = to(laid, lying && ready('cloth') ? 1 : 0, 3.4);
      bag.position.set(
        THREE.MathUtils.lerp(BAG[0], BAG_AWAY[0], moved),
        0.16 * Math.sin(Math.PI * moved),
        THREE.MathUtils.lerp(BAG[2], BAG_AWAY[2], moved),
      );
      if (!lying) bag.position.set(-1.0, 0, 0.34);
      cloth.visible = laid > 0.02;
      cloth.scale.setScalar(0.4 + 0.6 * laid);
      storm = to(storm, on('wave') ? 1 : 0, 1.5);
      rings.forEach((q, i) => {
        const p = ((moving ? t : 1.7) * 0.24 + i / RINGS) % 1,
          w = q.material as THREE.MeshBasicMaterial;
        q.visible = storm > 0.02;
        q.scale.setScalar(0.22 + p * 1.25);
        w.opacity = storm * dim * 0.5 * Math.sin(Math.PI * p) * (0.75 + 0.25 * Math.sin(i * 2.4 + t * 1.3));
      });
    },
  };
};
