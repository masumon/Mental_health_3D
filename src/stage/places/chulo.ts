import * as THREE from 'three';
import { Kit, colour, mix, placeMaterial, smooth, type P3 } from '../kit';
import { city } from './city';
import { softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';

/**
 * One rented room at the end of the day. He has just come in: the lane is behind him, the pot is on the fire at his left, the child is at his right.
 * `stretch` is the heat he brought home. The flame, the steam and the lid follow it, and near the top the lid flies.
 */
const X0 = -1.95,
  X1 = 2.0,
  BACK = -1.2,
  FRONT = 1.9,
  H = 2.5,
  D0 = -0.4,
  D1 = 0.46,
  DH = 2.02;
const STOVE: P3 = [-1.0, 0, 0.26],
  TOP = 0.4,
  BUCKET: P3 = [-0.46, 0, 0.8],
  GLASS: P3 = [0.6, 0.026, 0.66];
const TIMBER = '#6d4d36';

export const chulo: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  // Walls of ribbed tin over a low brick course, papered on the bed side; a warm bulb.
  const tin = (p: THREE.Vector3) =>
    mix('#9fb3b0', '#7e9694', 0.5 + 0.5 * Math.sin((p.x + p.z) * 38)).lerp(
      new THREE.Color('#ffd9a0'),
      0.26 * smooth(1.9, 0.3, Math.hypot(p.x - 0.2, p.y - 1.9)),
    );
  const wall = (x0: number, x1: number, y0: number, y1: number) =>
    k.of('metal').add(new THREE.PlaneGeometry(x1 - x0, y1 - y0, Math.max(3, Math.round((x1 - x0) * 34)), 6), tin, {
      at: [(x0 + x1) / 2, (y0 + y1) / 2, BACK],
    });
  wall(X0, D0, 0.42, H);
  wall(D0, D1, DH, H);
  wall(D1, X1, 0.42, H);
  for (const s of [X0, X1])
    k.of('metal').add(
      new THREE.PlaneGeometry(FRONT - BACK, H - 0.42, high ? 100 : 60, 6).rotateY(s < 0 ? Math.PI / 2 : -Math.PI / 2),
      tin,
      { at: [s, (H + 0.42) / 2, (FRONT + BACK) / 2] },
    );
  const low = (p: THREE.Vector3) => mix('#c9a98c', '#a8876c', smooth(0.35, 0, p.y));
  for (const [x0, x1] of [
    [X0, D0],
    [D1, X1],
  ] as const)
    k.of('plaster').add(new THREE.BoxGeometry(x1 - x0, 0.42, 0.1, 12, 4, 1), low, { at: [(x0 + x1) / 2, 0.21, BACK] });
  for (const s of [X0, X1]) k.add(new THREE.BoxGeometry(0.1, 0.42, FRONT - BACK, 1, 4, 14), low, { at: [s, 0.21, (FRONT + BACK) / 2] });
  k.of('straw').add(
    new THREE.PlaneGeometry(X1 - X0, FRONT - BACK, 10, 8).rotateX(Math.PI / 2),
    (p) => mix('#c8ab77', '#ab8d5b', 0.5 + 0.5 * Math.sin(p.x * 16) * Math.sin(p.z * 16)),
    { at: [(X0 + X1) / 2, H, (FRONT + BACK) / 2] },
  );
  for (const x of [-1.2, 0.02, 1.25]) k.of('wood').box([0.06, 0.07, FRONT - BACK], TIMBER, { at: [x, H - 0.05, (FRONT + BACK) / 2] });
  k.of('floor').add(
    new THREE.PlaneGeometry(X1 - X0, FRONT - BACK, 34, 26).rotateX(-Math.PI / 2),
    (p) => mix('#9b8f7e', '#867a6a', 0.5 + 0.5 * Math.sin(p.x * 3.1) * Math.sin(p.z * 2.7)),
    { at: [(X0 + X1) / 2, 0, (FRONT + BACK) / 2] },
  );
  // The doorway, its leaf folded back, a pair of sandals at the sill, and the lane outside.
  k.of('wood');
  for (const x of [D0, D1]) k.box([0.07, DH, 0.12], TIMBER, { at: [x, DH / 2, BACK] });
  k.box([D1 - D0 + 0.07, 0.07, 0.12], TIMBER, { at: [(D0 + D1) / 2, DH, BACK] }).box([0.82, DH - 0.06, 0.035], '#7d5a40', {
    at: [D1 + 0.12, DH / 2, BACK - 0.42],
    turn: [0, 74, 0],
  });
  for (const s of [-1, 1])
    k.of('plain').soft([0.085, 0.022, 0.24], 0.01, '#4b5964', { at: [0.62 + s * 0.06, 0.014, BACK + 0.24], turn: [0, 14 * s, 0] });
  k.of('earth').add(
    new THREE.PlaneGeometry(9, 5, 20, 12).rotateX(-Math.PI / 2),
    (p) => mix('#6d6357', '#857866', 0.5 + 0.5 * Math.sin(p.x * 2.3 + p.z)),
    { at: [0, -0.02, BACK - 2.45] },
  );
  k.of('metal').add(new THREE.PlaneGeometry(9, 2.1, 90, 4), (p) => mix('#74888b', '#5b6e73', 0.5 + 0.5 * Math.sin(p.x * 30)), {
    at: [0, 1.05, BACK - 2.6],
  });
  k.of('wood').box([0.75, 0.6, 0.03], '#ffd694', { at: [-0.62, 1.35, BACK - 2.57] });
  for (const x of [-0.8, -0.62, -0.44]) k.box([0.03, 0.6, 0.04], TIMBER, { at: [x, 1.35, BACK - 2.55] });

  // A low brick hearth with a gas ring, and under it wood ash from before the gas came.
  k.of('brick').add(
    new THREE.BoxGeometry(0.66, TOP - 0.04, 0.5, 8, 5, 6),
    (p) =>
      mix('#a9654c', '#7c4636', 0.5 + 0.5 * Math.sin(p.x * 21 + p.y * 33)).lerp(
        new THREE.Color('#33251f'),
        0.7 * smooth(0.22, 0.02, Math.hypot(p.x - STOVE[0], p.y - 0.14)) * smooth(0.3, 0.52, p.z),
      ),
    { at: [STOVE[0], (TOP - 0.04) / 2, STOVE[2]] },
  );
  k.of('plaster').box([0.72, 0.04, 0.56], '#b9ab97', { at: [STOVE[0], TOP - 0.02, STOVE[2]] });
  m.ring(0.1, 0.012, '#3f4648', { at: [STOVE[0], TOP + 0.045, STOVE[2]], turn: [90, 0, 0] });
  for (let i = 0; i < 4; i++) {
    const a = i * 1.571 + 0.78;
    m.rod(
      [STOVE[0] + 0.15 * Math.cos(a), TOP, STOVE[2] + 0.15 * Math.sin(a)],
      [STOVE[0] + 0.12 * Math.cos(a), TOP + 0.1, STOVE[2] + 0.12 * Math.sin(a)],
      0.009,
      '#3f4648',
    );
  }
  k.of('plain').pipe(
    [
      [STOVE[0] - 0.12, TOP + 0.03, STOVE[2]],
      [STOVE[0] - 0.36, TOP + 0.02, STOVE[2] + 0.06],
      [STOVE[0] - 0.56, 0.56, STOVE[2] + 0.12],
      [STOVE[0] - 0.68, 0.56, STOVE[2] + 0.12],
    ],
    0.011,
    '#b8783a',
    14,
  );
  m.turned(
    [
      [0, 0],
      [0.13, 0],
      [0.15, 0.04],
      [0.15, 0.44],
      [0.1, 0.52],
      [0, 0.54],
    ],
    '#3f7d8c',
    { at: [STOVE[0] - 0.7, 0, STOVE[2] + 0.12] },
  );
  // Plates on a rack, spices, a clock without hurry.
  k.of('wood').box([0.86, 0.025, 0.18], TIMBER, { at: [-1.2, 1.5, BACK + 0.12] });
  for (let i = 0; i < 6; i++)
    k.of('plain').turned(
      [
        [0, 0],
        [0.036, 0],
        [0.038, 0.1],
        [0.03, 0.11],
        [0, 0.11],
      ],
      ['#c9803a', '#a93f33', '#d9b44a', '#6f7f46', '#e3dac0', '#8a4f2e'][i]!,
      { at: [-1.55 + i * 0.105, 1.513, BACK + 0.12] },
    );
  for (let i = 0; i < 3; i++)
    m.turned(
      [
        [0, 0],
        [0.1, 0],
        [0.12, 0.014],
        [0.118, 0.018],
        [0, 0.006],
      ],
      '#c3cbc8',
      { at: [-0.72 - i * 0.02, 1.18, BACK + 0.08], turn: [80, 0, 0] },
    );
  // Bed with a quilt, the child's school bag on it.
  k.of('wood').box([0.98, 0.07, 1.3], TIMBER, { at: [1.48, 0.34, -0.5] });
  for (const x of [1.04, 1.92]) for (const z of [-1.1, 0.1]) k.box([0.06, 0.34, 0.06], TIMBER, { at: [x, 0.17, z] });
  k.of('cloth')
    .soft(
      [0.96, 0.08, 1.28],
      0.035,
      (p) => (Math.sin(p.x * 13) * Math.sin(p.z * 13) > 0 ? new THREE.Color('#c96f58') : new THREE.Color('#e2c178')),
      { at: [1.48, 0.41, -0.5] },
    )
    .soft([0.4, 0.1, 0.28], 0.045, '#e8dfcb', { at: [1.5, 0.5, -0.98] })
    .soft([0.3, 0.32, 0.14], 0.05, '#47708a', { at: [1.62, 0.6, -0.36], turn: [-14, -30, 0] });
  // Mat, open exercise book, pencil. The bucket and the mug.
  k.of('straw').box([1.0, 0.012, 0.72], (p) => mix('#d3b06c', '#b58c4c', 0.5 + 0.5 * Math.sin(p.x * 60)), {
    at: [0.86, 0.008, 0.62],
    turn: [0, -7, 0],
  });
  for (const s of [-1, 1]) k.of('plain').box([0.15, 0.006, 0.21], '#f3eeda', { at: [0.98 + s * 0.076, 0.02, 0.74], turn: [0, -12, s * 3] });
  for (let i = 0; i < 5; i++) k.box([0.1, 0.002, 0.004], '#5f7f98', { at: [0.9, 0.0255, 0.68 + i * 0.03], turn: [0, -12, 0] });
  k.of('wood').rod([1.12, 0.026, 0.7], [1.2, 0.026, 0.82], 0.004, '#c9582f');
  k.of('plain')
    .turned(
      [
        [0, 0],
        [0.12, 0],
        [0.15, 0.26],
        [0.157, 0.262],
        [0.14, 0.255],
        [0.112, 0.012],
      ],
      '#3c86a5',
      { at: BUCKET },
    )
    .pipe(
      [
        [BUCKET[0] - 0.15, 0.255, BUCKET[2]],
        [BUCKET[0] - 0.1, 0.17, BUCKET[2] + 0.14],
        [BUCKET[0] + 0.1, 0.17, BUCKET[2] + 0.14],
        [BUCKET[0] + 0.15, 0.255, BUCKET[2]],
      ],
      0.005,
      '#d7dcd8',
      14,
    );
  k.turned(
    [
      [0, 0],
      [0.045, 0],
      [0.052, 0.09],
      [0.047, 0.09],
      [0.04, 0.008],
    ],
    '#d8694c',
    { at: [BUCKET[0] + 0.23, 0, BUCKET[2] + 0.04] },
  );
  const room = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.38, metalness: 0.4, grain: 0 }));
  for (const x of [room, metal]) {
    x.castShadow = x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }

  // The pot and its lid are apart from the room, because they move.
  const steel = placeMaterial(u, { roughness: 0.34, metalness: 0.45, grain: 0, side: THREE.DoubleSide }),
    body = new Kit(high).of('metal'),
    cover = new Kit(high).of('metal');
  body
    .turned(
      [
        [0, 0],
        [0.1, 0],
        [0.165, 0.04],
        [0.185, 0.105],
        [0.165, 0.175],
        [0.14, 0.198],
        [0.162, 0.215],
        [0.158, 0.22],
        [0.136, 0.2],
      ],
      (p) => mix('#b3bab7', '#38312d', smooth(0.09, 0, p.y)),
    )
    .turned(
      [
        [0, 0.17],
        [0.15, 0.17],
      ],
      '#f0e6cf',
    );
  cover
    .turned(
      [
        [0.166, 0],
        [0.16, 0.006],
        [0.1, 0.026],
        [0.03, 0.034],
        [0, 0.035],
      ],
      '#c4cbc8',
    )
    .ball(0.018, '#2b2f31', { at: [0, 0.047, 0] });
  const pot = new THREE.Group(),
    base = new THREE.Mesh(body.merge(), steel),
    lid = new THREE.Mesh(cover.merge(), steel);
  for (const x of [base, lid]) {
    x.castShadow = x.receiveShadow = true;
    x.frustumCulled = false;
    pot.add(x);
  }
  pot.position.set(STOVE[0], TOP + 0.1, STOVE[2]);
  group.add(pot);
  // The glass that was knocked over, and its water on the mat.
  const cup = new Kit(high).of('metal');
  cup.turned(
    [
      [0, 0],
      [0.028, 0],
      [0.034, 0.1],
      [0.032, 0.1],
      [0.026, 0.004],
    ],
    '#c9d2d0',
  );
  const glass = new THREE.Mesh(cup.merge(), steel);
  glass.castShadow = true;
  group.add(glass);
  const water = new THREE.Mesh(
    new THREE.CircleGeometry(0.2, 26).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({
      color: '#6f7f80',
      roughness: 0.12,
      metalness: 0,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    }),
  );
  water.position.set(GLASS[0] + 0.12, 0.0165, GLASS[2] + 0.05);
  water.scale.set(1.25, 1, 0.7);
  group.add(water);

  const dot = softDot(),
    light = (at: P3, size: number, color: string, opacity: number, add = true) => {
      const s = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: dot,
          color,
          transparent: true,
          opacity,
          depthWrite: false,
          blending: add ? THREE.AdditiveBlending : THREE.NormalBlending,
        }),
      );
      s.position.set(...at);
      s.scale.setScalar(size);
      s.renderOrder = add ? 6 : 7;
      group.add(s);
      return s;
    };
  const bulb = light([0.25, 2.2, 0.1], 1.1, '#ffd08a', 0.5),
    lane = light([-0.62, 1.35, BACK - 2.45], 1.3, '#ffcf86', 0.35),
    heat = light([STOVE[0], TOP + 0.1, STOVE[2] + 0.12], 0.9, '#ff7a3a', 0.1);
  const flames = Array.from({ length: 5 }, (_, i) =>
    light([STOVE[0] + 0.085 * Math.sin((i - 2) * 0.62), TOP + 0.075, STOVE[2] + 0.1], 0.1, i % 2 ? '#ff9a42' : '#7fb4ff', 0.8),
  );
  const steam = Array.from({ length: high ? 16 : 9 }, () => light([0, 0, 0], 0.1, '#f4efe4', 0, false));
  const dome = sky(u, { top: '#2c3a63', low: '#b98079', glow: '#ff9f6e', sun: new THREE.Vector3(0.5, 0.02, -1), cloud: 0.5 });
  const town = city(u, {
    high,
    night: true,
    seed: 44,
    count: high ? 8 : 5,
    base: 0,
    at: (i, r) => ({ x: -12 + i * 3.6 + r() * 1.6, z: -14 - r() * 8, turn: (r() - 0.5) * 0.3, w: 3 + r() * 2, h: 8 + r() * 9 }),
  });
  group.add(dome, town);

  let boil = 0,
    spilt = 0,
    off = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'imran', at: [0, 0, 0], turn: 4, pose: 'standing' },
      { id: 'near', who: 'tania', at: [-1.42, 0, -0.42], turn: 58, pose: 'heed' },
      { id: 'child', who: 'tutul', at: [0.92, 0, 0.3], turn: -52, pose: 'free' },
    ],
    light: { sun: '#ffd3a0', sunAt: [1.7, 2.9, 3.0], sunPower: 2.35, sky: '#bdb2ae', ground: '#86694f', fill: 1.2 },
    shots: {
      wide: { target: [-0.06, 1.02, 0], tall: [-0.04, 1.02, 0], dir: [0.08, 0.14, 1], radius: 1.18, fov: 50 },
      face: { target: [0, 1.42, 0.05], dir: [-0.38, 0.02, 1], radius: 0.27, fov: 34 },
      pot: { target: [STOVE[0], 0.66, STOVE[2]], dir: [0.42, 0.3, 1], radius: 0.38, fov: 40 },
      child: { target: [0.9, 0.96, 0.32], dir: [-0.5, 0.0, 1], radius: 0.3, fov: 38 },
      low: { target: [0.12, 1.1, 0.02], dir: [0.86, -0.12, 0.62], radius: 0.86, fov: 50 },
      two: { target: [0.44, 0.96, 0.14], dir: [-0.1, 0.06, 1], radius: 0.76, fov: 44 },
      near: { target: [-1.38, 1.32, -0.36], dir: [0.62, 0.04, 1], radius: 0.32, fov: 38 },
      chest: { target: [0, 1.2, 0.05], dir: [0.3, 0.04, 1], radius: 0.34, fov: 38 },
      spill: { target: [0.68, 0.1, 0.7], dir: [-0.1, 0.8, 1], radius: 0.4, fov: 42 },
      door: { target: [0.04, 1.2, BACK], dir: [0.22, 0.05, 1], radius: 1.0, fov: 44 },
      touch: { target: [-0.06, 0.94, 0.15], dir: [0.02, 0.2, 1], radius: 1.14, fov: 50 },
    },
    marks: {
      pot: [STOVE[0], TOP + 0.25, STOVE[2] + 0.1],
      door: [0.36, 1.72, BACK + 0.06],
      bucket: [BUCKET[0], 0.24, BUCKET[2]],
      near: [-1.36, 1.2, -0.3],
      child: [0.88, 0.84, 0.36],
      glass: [GLASS[0], 0.05, GLASS[2]],
      breath: [0, 1.2, 0.13],
      'hot-chest': [0, 1.2, 0.12],
      'hot-face': [0.02, 1.44, 0.11],
      'hot-hand': [0.23, 0.78, 0.1],
    },
    update(t, dt, moving, stretch, s, still) {
      const live = moving && !still,
        dim = 1 - 0.85 * u.uDim.value,
        to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt));
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = still ? 3 : t;
      boil = to(boil, stretch, 1.5);
      off = to(off, smooth(0.9, 1, boil), 3.2);
      spilt = to(spilt, s.glow.includes('glass') || boil > 0.55 ? 1 : 0, 3);
      // The lid chatters, then lifts away; when the fire goes down it comes back to the pot.
      const shake = smooth(0.35, 0.85, boil) * (1 - off) * (live ? Math.sin(t * 17) * Math.sin(t * 5.3) : 0.4);
      lid.position.set(0.16 * off, 0.218 + 0.012 * Math.abs(shake) + 0.3 * off, 0.05 * off);
      lid.rotation.set(0.05 * shake + 0.5 * off, 0, -0.06 * shake - 0.75 * off);
      base.rotation.z = 0.008 * shake;
      flames.forEach((f, i) => {
        const w = live ? Math.sin(t * (6.3 + i) + i * 2) : 0.3,
          h = 0.05 + 0.16 * boil;
        f.scale.set(0.07 + 0.05 * boil, h + 0.02 * w * (0.4 + boil), 1);
        f.position.y = TOP + 0.05 + h * 0.35;
        f.material.color.copy(colour('#7fb4ff')).lerp(colour('#ff8a34'), smooth(0.15, 0.6, boil));
        f.material.opacity = (0.35 + 0.55 * boil) * dim;
      });
      heat.material.opacity = (0.06 + 0.4 * boil) * dim * (live ? 0.93 + 0.07 * Math.sin(t * 3.1) : 1);
      heat.scale.setScalar(0.7 + 0.7 * boil);
      steam.forEach((p, i) => {
        const q = still ? (i + 0.5) / steam.length : (t * (0.16 + 0.3 * boil) + i / steam.length) % 1,
          a = i * 2.4;
        p.position.set(
          STOVE[0] + (0.05 + 0.13 * boil * q) * Math.cos(a) + 0.1 * q,
          TOP + 0.33 + q * (0.35 + 0.85 * boil),
          STOVE[2] + (0.04 + 0.1 * boil * q) * Math.sin(a),
        );
        p.scale.setScalar(0.07 + q * (0.14 + 0.3 * boil));
        p.material.opacity = Math.sin(Math.PI * q) * (0.08 + 0.34 * boil) * dim;
      });
      glass.position.set(GLASS[0], GLASS[1] - 0.012 + 0.024 * spilt, GLASS[2]);
      glass.rotation.set(0, 0.5, -1.5708 * spilt);
      water.material.opacity = 0.55 * spilt * dim;
      water.visible = spilt > 0.02;
      bulb.material.opacity = 0.5 * dim * (live ? 0.96 + 0.04 * Math.sin(t * 1.2) : 1);
      lane.material.opacity = 0.35 * dim;
    },
  };
};
