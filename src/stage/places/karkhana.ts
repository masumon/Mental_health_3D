import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, seeded, smooth, type P3 } from '../kit';
import { city } from './city';
import { softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';

type Paint = (p: THREE.Vector3) => THREE.Color;
const halo = (group: THREE.Group, map: THREE.Texture) => (at: P3, size: number, color: string, opacity: number) => {
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({ map, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  s.position.set(...at);
  s.scale.setScalar(size);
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

/* ---------- The sewing floor ---------- */
const X0 = -3.6,
  X1 = 3.9,
  BACK = -6.1,
  FRONT = 2.6,
  H = 3.15,
  TABLE = 0.72;
/** Seats of the line: x of each column and z of each row. She sits at the first of both. */
const COLS = [0, 1.14, -1.4, 2.42],
  ROWS = [0, -1.6, -3.2, -4.8];
/** The head of a sewing machine as the operator meets it: the wheel at her right hand, the needle before her. */
function machine(k: Kit, m: Kit, x: number, z: number, cloth: string) {
  k.of('wood')
    .box([1.0, 0.03, 0.46], '#c9b48c', { at: [x + 0.04, TABLE - 0.015, z + 0.5] })
    .box([1.0, 0.012, 0.012], '#8f7a54', { at: [x + 0.04, TABLE - 0.012, z + 0.268] });
  for (const s of [-0.42, 0.5])
    m.box([0.035, TABLE - 0.03, 0.035], '#6f7f86', { at: [x + s, (TABLE - 0.03) / 2, z + 0.34] }).box(
      [0.035, TABLE - 0.03, 0.035],
      '#6f7f86',
      { at: [x + s, (TABLE - 0.03) / 2, z + 0.68] },
    );
  m.box([0.92, 0.03, 0.03], '#6f7f86', { at: [x + 0.04, 0.12, z + 0.68] }).soft([0.2, 0.16, 0.16], 0.03, '#46525a', {
    at: [x - 0.24, 0.56, z + 0.56],
  });
  m.soft([0.46, 0.014, 0.17], 0.005, '#dfe5e2', { at: [x - 0.04, TABLE + 0.006, z + 0.46] });
  m.soft([0.095, 0.22, 0.11], 0.025, '#dfe5e2', { at: [x - 0.22, TABLE + 0.115, z + 0.47] })
    .soft([0.38, 0.075, 0.09], 0.025, '#dfe5e2', { at: [x - 0.06, TABLE + 0.205, z + 0.47] })
    .soft([0.07, 0.15, 0.085], 0.02, '#dfe5e2', { at: [x + 0.1, TABLE + 0.165, z + 0.47] });
  m.rod([x + 0.1, TABLE + 0.1, z + 0.46], [x + 0.1, TABLE + 0.012, z + 0.46], 0.004, '#aeb8b6').add(
    new THREE.CylinderGeometry(0.052, 0.052, 0.025, 18).rotateZ(Math.PI / 2),
    '#39474f',
    { at: [x - 0.284, TABLE + 0.2, z + 0.47] },
  );
  // Two cones of thread on a stand.
  m.rod([x - 0.4, TABLE, z + 0.6], [x - 0.4, TABLE + 0.42, z + 0.6], 0.006, '#7c898d').rod(
    [x - 0.47, TABLE + 0.42, z + 0.6],
    [x - 0.33, TABLE + 0.42, z + 0.6],
    0.004,
    '#7c898d',
  );
  for (const s of [-1, 1])
    k.of('cloth').turned(
      [
        [0, 0],
        [0.034, 0],
        [0.018, 0.12],
        [0, 0.12],
      ],
      s < 0 ? cloth : '#f0eee2',
      { at: [x - 0.4 + s * 0.05, TABLE + 0.004, z + 0.61] },
    );
  // The piece under the needle.
  k.of('cloth').soft([0.34, 0.012, 0.32], 0.005, (p) => mix(cloth, '#ffffff', 0.12 + 0.12 * Math.sin(p.x * 40)), {
    at: [x + 0.06, TABLE + 0.018, z + 0.38],
    turn: [0, 8, 0],
  });
  // Her stool.
  k.of('wood').soft([0.36, 0.035, 0.3], 0.012, '#93714a', { at: [x, 0.388, z] });
  for (const a of [-0.14, 0.14])
    for (const b of [-0.11, 0.11]) m.rod([x + a, 0, z + b], [x + a * 0.9, 0.375, z + b * 0.9], 0.012, '#55626a');
}

export const karkhana: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    k = new Kit(high),
    m = new Kit(high).of('metal'),
    shell = new Kit(high),
    r = seeded(27);
  const wash: Paint = (p) =>
    mix('#d3dccf', '#bccabf', 0.5 + 0.5 * Math.sin(p.x * 1.3 + p.y * 2.1 + p.z)).lerp(new THREE.Color('#6f9a8e'), p.y < 1.15 ? 0.75 : 0);
  shell.of('plaster').add(new THREE.PlaneGeometry(X1 - X0, H, 30, 12), wash, { at: [(X0 + X1) / 2, H / 2, BACK] });
  for (const s of [X0, X1])
    shell.add(new THREE.PlaneGeometry(FRONT - BACK, H, 30, 12).rotateY(s < 0 ? Math.PI / 2 : -Math.PI / 2), wash, {
      at: [s, H / 2, (FRONT + BACK) / 2],
    });
  shell.add(new THREE.PlaneGeometry(X1 - X0, FRONT - BACK).rotateX(Math.PI / 2), '#cfd6cd', { at: [(X0 + X1) / 2, H, (FRONT + BACK) / 2] });
  shell
    .of('floor')
    .add(
      new THREE.PlaneGeometry(X1 - X0, FRONT - BACK, 40, 44).rotateX(-Math.PI / 2),
      (p) =>
        mix('#8c9690', '#a0a9a1', 0.5 + 0.5 * Math.sin(p.x * 3) * Math.sin(p.z * 2.6)).lerp(
          new THREE.Color('#d8b24a'),
          Math.abs(Math.abs(p.x + 0.7) - 0.3) < 0.05 ? 0.75 : 0,
        ),
      { at: [(X0 + X1) / 2, 0, (FRONT + BACK) / 2] },
    );

  // Machines in lines, a heap of cut pieces beside each.
  const cloths = ['#5f8fb0', '#c4685c', '#5f8fb0', '#d6b25a'];
  COLS.forEach((x, i) =>
    ROWS.forEach((z, j) => {
      if (!high && (i === 3 || j === 3)) return;
      const c = cloths[(i + j) % 4]!;
      machine(k, m, x, z, c);
      if (i || j)
        for (let n = 0; n < 3 + Math.floor(r() * 4); n++)
          k.of('cloth').soft([0.24, 0.022, 0.2], 0.009, mix(c, '#ffffff', r() * 0.2).getStyle(), {
            at: [x + 0.38, TABLE + 0.013 + n * 0.021, z + 0.54 + (r() - 0.5) * 0.02],
            turn: [0, (r() - 0.5) * 22, 0],
          });
    }),
  );
  // A bin of finished shirts at the end of the line, steel bottle on her table, a scarf over a pipe.
  k.of('straw').turned(
    [
      [0, 0],
      [0.24, 0],
      [0.29, 0.5],
      [0.275, 0.5],
      [0.22, 0.02],
    ],
    '#5b86a0',
    { at: [-2.55, 0, -0.6] },
  );
  for (let i = 0; i < 7; i++)
    k.of('cloth').soft([0.26, 0.09, 0.2], 0.04, i % 2 ? '#5f8fb0' : '#7aa7c2', {
      at: [-2.55 + (r() - 0.5) * 0.2, 0.46 + i * 0.025, -0.6 + (r() - 0.5) * 0.2],
      turn: [r() * 20, r() * 180, r() * 20],
    });
  const WATER: P3 = [0.5, TABLE, 0.36];
  m.turned(
    [
      [0, 0],
      [0.034, 0],
      [0.036, 0.01],
      [0.036, 0.16],
      [0.022, 0.19],
      [0.022, 0.215],
      [0, 0.218],
    ],
    '#c9d3d2',
    { at: WATER },
  );
  // Pipes and the rails that carry the lamps, a fan at the far wall, two pillars.
  for (const z of [0.55, -1.05, -2.65, -4.25]) m.box([X1 - X0 - 0.4, 0.035, 0.06], '#8d9a9b', { at: [(X0 + X1) / 2, 2.62, z] });
  for (const x of [-2.1, 1.8])
    for (const z of [-2.4, -5.2])
      shell
        .of('plaster')
        .box([0.24, H, 0.24], (p) => (p.y < 1.15 ? new THREE.Color('#6f9a8e') : new THREE.Color('#d3dccf')), { at: [x, H / 2, z] });
  solid(group, shell.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }), false);
  solid(group, k.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }));
  solid(group, m.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.35, grain: 0 }));

  // Tube lamps and frosted windows: bright shapes, no lights of their own.
  const pale = new THREE.MeshBasicMaterial({ color: '#eef6ea' }),
    day = new THREE.MeshBasicMaterial({ color: '#cfe4df' }),
    dot = softDot(),
    glow = halo(group, dot);
  const lamps: THREE.Sprite[] = [],
    tubes = new Kit(high),
    panes = new Kit(high);
  for (const z of [0.55, -1.05, -2.65, -4.25])
    for (const x of [-1.9, 0.1, 2.1]) {
      tubes.box([1.15, 0.035, 0.05], '#ffffff', { at: [x, 2.585, z] });
      if (high || z > -2) lamps.push(glow([x, 2.56, z], 1.1, '#e6f4e6', 0.22));
    }
  for (const x of [-2.5, -0.6, 1.3, 3.0]) panes.box([1.1, 0.8, 0.02], '#ffffff', { at: [x, 2.0, BACK + 0.02] });
  for (const [kit, mat] of [
    [tubes, pale],
    [panes, day],
  ] as const) {
    const o = new THREE.Mesh(kit.merge(), mat);
    o.frustumCulled = false;
    group.add(o);
  }
  // The hourly target over the line, and what has been done.
  const goal = board('ঘণ্টার লক্ষ্য ১২০', 1.25, 0.34, '#7d2f28', '#f3ead0', u),
    done = board('হয়েছে ৯৪', 0.95, 0.28, '#234c54', '#f3ead0', u);
  goal.position.set(0.78, 2.18, -1.35);
  done.position.set(0.78, 1.84, -1.35);
  goal.rotation.y = done.rotation.y = 0.06;
  group.add(goal, done);

  // What still has to be sewn: the pile at her hand rises while the hour runs.
  const heap = new Kit(high).of('cloth');
  for (let n = 0; n < 9; n++)
    heap.soft([0.24, 0.026, 0.2], 0.01, mix('#5f8fb0', '#ffffff', (n % 3) * 0.09).getStyle(), {
      at: [(r() - 0.5) * 0.02, 0.014 + n * 0.026, (r() - 0.5) * 0.02],
      turn: [0, (r() - 0.5) * 24, 0],
    });
  const pile = solid(group, heap.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }));
  pile.position.set(0.34, TABLE, 0.6);
  const wheel = new Kit(high).of('metal');
  wheel.ring(0.05, 0.007, '#8fa0a3', { turn: [0, 90, 0] }).box([0.008, 0.09, 0.012], '#8fa0a3');
  const hand = solid(group, wheel.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0 }));
  hand.position.set(-0.3, TABLE + 0.2, 0.47);
  const blades = new Kit(high).of('metal');
  for (let i = 0; i < 3; i++)
    blades.box([0.62, 0.008, 0.13], '#7f8f92', {
      at: [0.36 * Math.cos((i * Math.PI * 2) / 3), 0, 0.36 * Math.sin((i * Math.PI * 2) / 3)],
      turn: [0, -i * 120, 8],
    });
  blades
    .turned(
      [
        [0, -0.05],
        [0.08, -0.05],
        [0.09, 0.03],
        [0, 0.05],
      ],
      '#6c7a7d',
    )
    .rod([0, 0.04, 0], [0, 0.42, 0], 0.012, '#6c7a7d');
  const fan = solid(group, blades.merge(), placeMaterial(u, { roughness: 0.5, metalness: 0.2, grain: 0 }));
  fan.position.set(-0.75, 2.7, -1.9);
  const red = glow([0.78, 1.84, -1.28], 1.1, '#ff8a5c', 0);

  let hurry = 0,
    spin = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'shiuli', at: [0, 0, 0], turn: 0, pose: 'hold' },
      { id: 'near', who: 'salma', at: [1.14, 0, 0], turn: 0, pose: 'hold' },
      { id: 'boss', who: 'rakib', at: [-0.7, 0, -0.52], turn: 46, pose: 'free' },
      { id: 'left', who: 'moyna', at: [-1.4, 0, 0], turn: 0, pose: 'hold', extra: true },
      { id: 'back', who: 'tithi', at: [0, 0, -1.6], turn: 0, pose: 'hold', extra: true },
      { id: 'far', who: 'khala', at: [1.14, 0, -1.6], turn: 0, pose: 'hold', extra: true },
    ],
    light: { sun: '#f3f7ea', sunAt: [1.5, 3.4, 2.7], sunPower: 2.3, sky: '#cfdcd5', ground: '#7f867f', fill: 1.35 },
    shots: {
      wide: { target: [0.18, 1.04, -0.1], tall: [-0.14, 1.08, -0.1], dir: [-0.16, 0.2, 1], radius: 1.08, fov: 50 },
      face: { target: [0, 1.13, 0.06], dir: [0.4, 0.05, 1], radius: 0.26, fov: 34 },
      hands: { target: [0.02, 0.8, 0.38], dir: [0.5, 0.7, 1], radius: 0.3, fov: 38 },
      boss: { target: [-0.38, 1.2, -0.25], dir: [0.42, 0.06, 1], radius: 0.56, fov: 42 },
      board: { target: [0.72, 1.98, -1.35], dir: [-0.3, -0.12, 1], radius: 0.72, fov: 42 },
      pair: { target: [0.56, 0.98, 0.1], dir: [-0.12, 0.14, 1], radius: 0.72, fov: 44 },
      near: { target: [1.12, 1.13, 0.06], dir: [-0.42, 0.05, 1], radius: 0.28, fov: 36 },
      line: { target: [0.2, 0.95, -1.5], dir: [0.5, 0.5, 1], radius: 2.0, fov: 52 },
      chest: { target: [0, 0.98, 0.06], dir: [0.36, 0.22, 1], radius: 0.3, fov: 36 },
    },
    marks: {
      board: [0.78, 1.98, -1.28],
      pile: [0.34, TABLE + 0.16, 0.62],
      water: [WATER[0], WATER[1] + 0.12, WATER[2]],
      near: [1.12, 0.98, 0.14],
      boss: [-0.68, 1.3, -0.36],
      lap: [0, 0.62, 0.28],
      'hot-face': [0.02, 1.16, 0.12],
      'hot-chest': [0, 0.92, 0.1],
      'hot-hand': [-0.05, 0.77, 0.3],
    },
    update(t, dt, moving, stretch, s, still) {
      const live = moving && !still;
      hurry = still ? stretch : THREE.MathUtils.damp(hurry, stretch, 1.4, dt);
      const dim = 1 - 0.85 * u.uDim.value,
        sewing = (s.poses.hero ?? 'hold') === 'hold';
      pile.scale.y = 0.35 + 1.0 * hurry;
      if (live) {
        spin += dt * (sewing ? 5 + 5 * hurry : 0);
        fan.rotation.y = t * 2.4;
      }
      hand.rotation.x = spin;
      lamps.forEach((l, i) => {
        l.material.opacity = 0.22 * dim * (live ? 0.95 + 0.05 * Math.sin(t * 0.8 + i) : 1);
      });
      red.material.opacity = 0.34 * hurry * dim * smooth(0.3, 0.8, hurry);
      pale.color.set('#eef6ea').multiplyScalar(0.35 + 0.65 * dim);
      day.color.set('#cfe4df').multiplyScalar(0.35 + 0.65 * dim);
    },
  };
};

/* ---------- The same factory from the road, shut ---------- */
const GATE = -1.15,
  SEAM = 0.66,
  TIFFIN: P3 = [-0.36, 0, 0.26];
export const phatok: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    k = new Kit(high),
    m = new Kit(high).of('metal'),
    r = seeded(71);
  // The road, wet in places, with a drain along the wall.
  k.of('earth').add(
    new THREE.PlaneGeometry(26, 13, 60, 34).rotateX(-Math.PI / 2),
    (p) =>
      mix('#7d7466', '#94897a', 0.5 + 0.5 * Math.sin(p.x * 1.1 + 2) * Math.sin(p.z * 1.9)).lerp(
        new THREE.Color('#57606a'),
        0.45 * smooth(0.55, 0.9, Math.sin(p.x * 0.9 + p.z * 0.6)),
      ),
    { at: [0, 0, 3.4] },
  );
  k.of('plaster').box([26, 0.07, 0.34], '#a39b8b', { at: [0, 0.035, GATE + 0.28] });
  // Brick wall, two pillars, the steel gate between them, spikes on the wall.
  const wall: Paint = (p) =>
    mix('#a5614a', '#8f5140', 0.5 + 0.5 * Math.sin(p.x * 3.7 + p.y * 5)).lerp(new THREE.Color('#5d5a4d'), 0.4 * smooth(0.5, 0, p.y));
  k.of('brick')
    .add(new THREE.BoxGeometry(9, 2.3, 0.2, 24, 7, 1), wall, { at: [-6.0, 1.15, GATE - 0.12] })
    .add(new THREE.BoxGeometry(8, 2.3, 0.2, 22, 7, 1), wall, { at: [6.9, 1.15, GATE - 0.12] });
  k.of('plaster');
  for (const x of [-1.32, 2.72])
    k.box([0.42, 2.75, 0.42], (p) => mix('#d9cfb6', '#a69a80', smooth(0.9, 0, p.y)), { at: [x, 1.375, GATE - 0.06] }).box(
      [0.52, 0.08, 0.52],
      '#b7ab8f',
      { at: [x, 2.79, GATE - 0.06] },
    );
  for (const [x0, x1] of [
    [-1.1, SEAM - 0.012],
    [SEAM + 0.012, 2.5],
  ] as const) {
    const w = x1 - x0,
      x = (x0 + x1) / 2;
    m.add(
      new THREE.BoxGeometry(w, 2.36, 0.025, 14, 14, 1),
      (p) =>
        mix('#3f6d78', '#335a65', 0.5 + 0.5 * Math.sin(p.x * 9)).lerp(
          new THREE.Color('#8a5a3c'),
          0.55 * smooth(0.5, 0.05, p.y) * (0.5 + 0.5 * Math.sin(p.x * 13)),
        ),
      { at: [x, 1.27, GATE] },
    );
    for (const y of [0.12, 0.9, 1.68, 2.42]) m.box([w, 0.07, 0.05], '#2c4d57', { at: [x, y, GATE + 0.02] });
    for (const q of [x0 + 0.04, x, x1 - 0.04]) m.box([0.06, 2.36, 0.05], '#2c4d57', { at: [q, 1.27, GATE + 0.02] });
    for (let q = x0 + 0.12; q < x1; q += 0.16) m.rod([q, 2.45, GATE], [q, 2.66, GATE], 0.011, '#2c4d57', 0.002);
  }
  // Chain and lock at the seam.
  for (let i = 0; i < 9; i++) {
    const a = (i / 8 - 0.5) * 2;
    m.ring(0.026, 0.0065, '#b9bcb4', {
      at: [SEAM + a * 0.15, 1.15 - 0.055 * (1 - a * a), GATE + 0.062],
      turn: [i % 2 ? 90 : 0, 0, a * 24],
      scale: [1.3, 0.8, 1],
    });
  }
  m.soft([0.085, 0.085, 0.035], 0.012, '#c9a24a', { at: [SEAM, 1.02, GATE + 0.075] }).ring(0.028, 0.007, '#d5d8d0', {
    at: [SEAM, 1.07, GATE + 0.075],
  });
  // Tiffin carrier at his feet: three steel boxes, still full.
  for (let i = 0; i < 3; i++)
    m.turned(
      [
        [0, 0],
        [0.07, 0],
        [0.075, 0.008],
        [0.075, 0.066],
        [0.079, 0.07],
        [0.075, 0.074],
        [0, 0.076],
      ],
      '#c7cfcc',
      { at: [TIFFIN[0], 0.012 + i * 0.075, TIFFIN[2]] },
    );
  m.pipe(
    [
      [TIFFIN[0] - 0.085, 0.02, TIFFIN[2]],
      [TIFFIN[0] - 0.087, 0.2, TIFFIN[2]],
      [TIFFIN[0], 0.31, TIFFIN[2]],
      [TIFFIN[0] + 0.087, 0.2, TIFFIN[2]],
      [TIFFIN[0] + 0.085, 0.02, TIFFIN[2]],
    ],
    0.006,
    '#aab3b0',
    18,
  );
  // A lamp post, and scraps of cloth on the road.
  m.rod([-2.5, 0, GATE + 0.55], [-2.5, 4.1, GATE + 0.55], 0.045, '#6f7770', 0.03).rod(
    [-2.5, 4.05, GATE + 0.55],
    [-1.9, 4.25, GATE + 0.75],
    0.025,
    '#6f7770',
  );
  for (let i = 0; i < 3; i++)
    k.of('plain').box([0.14 + r() * 0.1, 0.003, 0.1], ['#d8d0b8', '#b7c3c2', '#caa98a'][i]!, {
      at: [-0.9 + i * 1.1, 0.006, 0.75 + r() * 0.5],
      turn: [0, r() * 90, 0],
    });
  solid(group, k.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide }));
  solid(group, m.merge(), placeMaterial(u, { roughness: 0.45, metalness: 0.3, grain: 0 }));
  const notice = board('কারখানা বন্ধ', 0.62, 0.4, '#7d2f28', '#f6efd9', u);
  notice.position.set(-0.52, 1.62, GATE + 0.05);
  notice.rotation.z = 0.03;
  group.add(notice);
  const dot = softDot(),
    glow = halo(group, dot),
    lamp = glow([-1.86, 4.2, GATE + 0.78], 1.7, '#ffce8a', 0.55),
    pool = glow([-1.7, 0.3, GATE + 1.1], 2.0, '#ffb86a', 0.12),
    shine = glow([TIFFIN[0], 0.16, TIFFIN[2]], 0.5, '#ffe0a8', 0);
  // The factory itself is the first of these blocks.
  const dome = sky(u, { top: '#46557f', low: '#d99a7c', glow: '#ffb27a', sun: new THREE.Vector3(-0.6, 0.06, -1), cloud: 0.65 });
  const town = city(u, {
    high,
    night: true,
    seed: 12,
    count: high ? 10 : 6,
    base: -0.2,
    at: (i, q) =>
      i
        ? { x: -24 + i * 4.8 + q() * 2, z: -24 - q() * 10, turn: (q() - 0.5) * 0.3, w: 4 + q() * 2.5, h: 9 + q() * 10 }
        : { x: 1.5, z: -14, turn: 0, w: 15, h: 11 },
  });
  group.add(dome, town);
  let near = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'karim', at: [0, 0, 0], turn: 0, pose: 'lost' },
      { id: 'near', who: 'pahara', at: [1.12, 0, -0.42], turn: -62, pose: 'guard' },
      { id: 'other', who: 'arif', at: [-1.5, 0, -0.28], turn: 18, pose: 'standing', extra: true },
    ],
    light: { sun: '#ffc592', sunAt: [-2.6, 2.7, 3.0], sunPower: 2.5, sky: '#a9a9bd', ground: '#7b6655', fill: 1.05 },
    shots: {
      wide: { target: [0.14, 1.18, -0.2], tall: [0.04, 1.2, -0.2], dir: [0.14, 0.08, 1], radius: 1.34, fov: 50 },
      face: { target: [0, 1.42, 0.05], dir: [0.4, 0.02, 1], radius: 0.27, fov: 34 },
      lock: { target: [SEAM, 1.12, GATE], dir: [0.25, 0.08, 1], radius: 0.32, fov: 38 },
      tiffin: { target: [TIFFIN[0] + 0.08, 0.2, TIFFIN[2]], dir: [0.3, 0.55, 1], radius: 0.4, fov: 40 },
      pair: { target: [0.48, 1.26, -0.15], dir: [-0.16, 0.05, 1], radius: 0.68, fov: 42 },
      road: { target: [0.1, 1.5, -1], dir: [0.1, 0.02, 1], radius: 2.7, fov: 56 },
      chest: { target: [0, 1.2, 0.05], dir: [-0.3, 0.04, 1], radius: 0.34, fov: 38 },
    },
    marks: {
      lock: [SEAM, 1.08, GATE + 0.1],
      tiffin: [TIFFIN[0], 0.18, TIFFIN[2]],
      notice: [-0.52, 1.62, GATE + 0.09],
      near: [1.08, 1.28, -0.32],
      'hot-chest': [0, 1.2, 0.12],
    },
    update(t, dt, moving, _stretch, s, still) {
      const live = moving && !still,
        dim = 1 - 0.85 * u.uDim.value,
        want = s.glow.includes('tiffin') ? 1 : 0;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = still ? 3 : t;
      near = still ? want : THREE.MathUtils.damp(near, want, 2, dt);
      lamp.material.opacity = 0.55 * dim * (live ? 0.95 + 0.05 * Math.sin(t * 0.9) : 1);
      pool.material.opacity = 0.12 * dim;
      shine.material.opacity = 0.35 * near * dim;
    },
  };
};
