import * as THREE from 'three';
import { Kit, mix, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { beamMesh, clock as wallClock } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';

const X0 = -2.7,
  X1 = 2.9,
  Z0 = -1.15,
  Z1 = 4.25,
  H = 2.95,
  WOOD = '#7d5a3c';
/** The blackboard: its middle and its size. The river she drew runs across it at `RIVER`. */
const BOARD: P3 = [0.05, 1.58, Z0 + 0.03],
  BW = 2.7,
  BH = 1.16,
  RIVER = 1.34;
/** Eyes that are only a feeling: where they hang over the benches, and how large they are. */
const EYES: [number, number, number, number][] = [
  [-1.5, 1.95, 2.5, 0.9],
  [-0.8, 2.25, 3.1, 1.1],
  [0, 2.05, 2.6, 1],
  [0.75, 2.35, 3.2, 1.2],
  [1.5, 2.0, 2.6, 0.9],
  [-0.35, 1.74, 3.5, 0.7],
  [1.05, 1.72, 3.5, 0.75],
  [-1.9, 1.7, 1.9, 0.8],
  [2.0, 1.75, 1.9, 0.8],
];

/** A classroom in a town school on a bright morning. A girl stands before the blackboard with one sheet of paper, and every face in the room is turned to her. */
export const klas: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(26),
    shell = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  const grain = (p: THREE.Vector3) => mix(WOOD, '#a67f57', 0.5 + 0.5 * Math.sin(p.z * 41 + Math.sin(p.x * 4) * 2.2));

  // Walls painted half and half, as schools are: blue-green up to the shoulder, cream above it.
  const paint = (p: THREE.Vector3) =>
    mix(
      p.y < 1.02 ? '#7ba0a3' : '#ece1c4',
      p.y < 1.02 ? '#688d92' : '#dccfac',
      0.5 + 0.5 * Math.sin(p.x * 1.9 + p.y * 2.3) * Math.cos(p.z * 1.6),
    );
  const wall = (w: number, h: number, at: P3, turn: number) =>
    shell.add(new THREE.PlaneGeometry(w, h, Math.max(2, Math.round(w * 10)), Math.max(2, Math.round(h * 12))), paint, {
      at,
      turn: [0, turn, 0],
      of: 'plaster',
    });
  shell.add(
    new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 24, 24).rotateX(-Math.PI / 2),
    (p) => mix('#a8937a', '#8d7a66', 0.45 + 0.35 * Math.sin(p.x * 2.1) * Math.sin(p.z * 1.7)),
    { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2], of: 'floor' },
  );
  shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(Math.PI / 2), '#d9d0ba', { at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2] });
  wall(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z0], 0);
  wall(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z1], 180);
  // Two wide windows on the sunny side, with bars and wooden shutters thrown open.
  const b0 = 0.98,
    b1 = 2.1,
    panes: [number, number][] = [
      [0.35, 1.55],
      [2.35, 3.55],
    ];
  let from = Z0;
  for (const [a0, a1] of panes) {
    wall(a0 - from, H, [X0, H / 2, (from + a0) / 2], 90);
    wall(a1 - a0, b0, [X0, b0 / 2, (a0 + a1) / 2], 90);
    wall(a1 - a0, H - b1, [X0, (H + b1) / 2, (a0 + a1) / 2], 90);
    from = a1;
    for (const y of [b0, b1]) shell.box([0.12, 0.055, a1 - a0 + 0.1], WOOD, { at: [X0, y, (a0 + a1) / 2] });
    for (const z of [a0, a1]) {
      shell.box([0.1, b1 - b0, 0.055], WOOD, { at: [X0, (b0 + b1) / 2, z] });
    }
    for (let i = 1; i < 11; i++) shell.rod([X0, b0, a0 + (i * (a1 - a0)) / 11], [X0, b1, a0 + (i * (a1 - a0)) / 11], 0.007, '#6b7270');
    for (const [z, s] of [
      [a0, -1],
      [a1, 1],
    ] as const)
      shell.box([0.035, b1 - b0 - 0.05, 0.56], (p) => mix('#4f8076', '#62958a', 0.5 + 0.5 * Math.sin(p.y * 60)), {
        at: [X0 - 0.12, (b0 + b1) / 2, z + s * 0.3],
        turn: [0, s * 14, 0],
      });
  }
  wall(Z1 - from, H, [X0, H / 2, (from + Z1) / 2], 90);
  // The door to the veranda, on the other side.
  const d0 = 2.75,
    d1 = 3.75,
    dh = 2.15;
  wall(d0 - Z0, H, [X1, H / 2, (Z0 + d0) / 2], -90);
  wall(Z1 - d1, H, [X1, H / 2, (d1 + Z1) / 2], -90);
  wall(d1 - d0, H - dh, [X1, (H + dh) / 2, (d0 + d1) / 2], -90);
  for (const z of [d0, d1]) shell.box([0.1, dh, 0.07], WOOD, { at: [X1, dh / 2, z] });
  shell.box([0.1, 0.07, d1 - d0 + 0.07], WOOD, { at: [X1, dh, (d0 + d1) / 2] });
  shell.add(new THREE.PlaneGeometry(3, 2.6), '#cfe0dc', { at: [X1 + 1.5, 1.3, (d0 + d1) / 2], turn: [0, -90, 0] });
  shell.add(new THREE.PlaneGeometry(1.5, 2.4).rotateX(-Math.PI / 2), '#b3a48c', { at: [X1 + 0.75, 0, (d0 + d1) / 2] });

  // The low platform she does not stand on, the blackboard, its ledge with chalk and a duster.
  k.box([BW + 0.12, BH + 0.12, 0.03], WOOD, { at: [BOARD[0], BOARD[1], Z0 + 0.012] });
  k.add(
    new THREE.PlaneGeometry(BW, BH, 30, 14),
    (p) => mix('#24443b', '#33574b', 0.5 + 0.5 * Math.sin(p.x * 3.1 + 1) * Math.sin(p.y * 5.3)),
    { at: [BOARD[0], BOARD[1], Z0 + 0.029], of: 'plain' },
  );
  k.box([BW, 0.025, 0.09], grain, { at: [BOARD[0], BOARD[1] - BH / 2 - 0.07, Z0 + 0.05] });
  for (const [x, col] of [
    [-0.9, '#f7f3e8'],
    [-0.82, '#f4d98a'],
    [-0.72, '#e8a6a0'],
    [0.95, '#f7f3e8'],
  ] as const)
    k.rod([x, BOARD[1] - BH / 2 - 0.05, Z0 + 0.06], [x + 0.06, BOARD[1] - BH / 2 - 0.05, Z0 + 0.065], 0.006, col);
  k.soft([0.14, 0.045, 0.05], 0.012, '#8d5b3f', { at: [1.12, BOARD[1] - BH / 2 - 0.035, Z0 + 0.06] });

  // The teacher's table with the register, a jug, a pile of copies; his chair.
  k.soft([0.62, 0.035, 0.95], 0.008, grain, { at: [-1.95, 0.76, -0.28] });
  for (const x of [-2.2, -1.7]) for (const z of [-0.7, 0.14]) k.box([0.045, 0.745, 0.045], WOOD, { at: [x, 0.372, z] });
  k.box([0.24, 0.028, 0.34], '#8f3f36', { at: [-1.92, 0.792, -0.1], turn: [0, 8, 0] }).box([0.225, 0.012, 0.325], '#efe6cf', {
    at: [-1.92, 0.812, -0.1],
    turn: [0, 8, 0],
  });
  for (let i = 0; i < 9; i++)
    k.box([0.19, 0.012, 0.26], ['#d9b65a', '#7fa8b5', '#c9786a', '#9db57f'][i % 4]!, {
      at: [-2.05 + r() * 0.02, 0.784 + i * 0.013, -0.52 + r() * 0.02],
      turn: [0, r() * 9 - 4, 0],
    });
  m.turned(
    [
      [0, 0],
      [0.05, 0],
      [0.066, 0.03],
      [0.066, 0.11],
      [0.04, 0.16],
      [0.045, 0.19],
      [0.04, 0.19],
    ],
    '#b9c1be',
    { at: [-1.78, 0.778, -0.55] },
  );

  // Long school benches: a high one to write on, a low one to sit on.
  const bench = (x: number, z: number, w: number) => {
    k.soft([w, 0.035, 0.3], 0.008, grain, { at: [x, 0.712, z - 0.43] })
      .box([w - 0.16, 0.02, 0.2], grain, { at: [x, 0.52, z - 0.43] })
      .soft([w, 0.035, 0.27], 0.008, grain, { at: [x, 0.375, z] });
    for (const s of [-1, 1]) {
      const q = x + s * (w / 2 - 0.1);
      k.box([0.045, 0.7, 0.045], WOOD, { at: [q, 0.35, z - 0.54] })
        .box([0.045, 0.7, 0.045], WOOD, { at: [q, 0.35, z - 0.33] })
        .box([0.045, 0.36, 0.22], WOOD, { at: [q, 0.18, z] })
        .box([0.04, 0.04, 0.56], WOOD, { at: [q, 0.06, z - 0.26] });
    }
  };
  bench(0, 1.75, 2.0);
  bench(0.02, 2.78, 3.3);
  bench(0.02, 3.86, 3.3);
  const copy = (x: number, z: number, turn: number, col: string) =>
    k
      .box([0.18, 0.012, 0.24], col, { at: [x, 0.737, z], turn: [0, turn, 0] })
      .box([0.3, 0.004, 0.21], '#f7f1df', { at: [x, 0.745, z], turn: [0, turn, 0] });
  copy(0.5, 1.33, 14, '#6d93a8');
  copy(-0.56, 1.33, -15, '#c98a4f');
  copy(1.17, 2.34, 18, '#9a6f9c');
  copy(-1.12, 2.34, -18, '#5f8f6c');
  copy(0.13, 2.36, 2, '#c9604f');
  const bag = (at: P3, turn: number, col: string, low: string) => {
    const a = (turn * Math.PI) / 180;
    k.soft([0.3, 0.36, 0.14], 0.05, col, { at: [at[0], at[1] + 0.18, at[2]], turn: [-6, turn, 0] }).soft([0.22, 0.17, 0.06], 0.025, low, {
      at: [at[0] + 0.09 * Math.sin(a), at[1] + 0.12, at[2] + 0.09 * Math.cos(a)],
      turn: [-6, turn, 0],
    });
  };
  bag([0.02, 0.393, 1.8], 180, '#3f5f7a', '#4f7391');
  bag([0.72, 0.393, 2.82], 188, '#7a4a3f', '#94604f');
  bag([-0.52, 0.393, 2.82], 174, '#4f6b48', '#64855c');
  bag([-1.1, 0.393, 3.9], 180, '#83642f', '#a07d40');
  bag([1.0, 0.393, 3.9], 180, '#5a4a78', '#6f5e90');
  for (const [x, z, col] of [
    [0.86, 1.28, '#5fa8c4'],
    [-0.9, 1.3, '#d98f9c'],
    [1.5, 2.3, '#7fb58a'],
  ] as const)
    k.turned(
      [
        [0, 0],
        [0.03, 0],
        [0.032, 0.13],
        [0.018, 0.155],
        [0.018, 0.17],
        [0, 0.17],
      ],
      col,
      { at: [x, 0.73, z] },
    );
  k.box([0.17, 0.02, 0.06], '#d8a93f', { at: [-0.32, 0.74, 1.3], turn: [0, 10, 0] }).rod(
    [-0.42, 0.738, 1.4],
    [-0.27, 0.738, 1.42],
    0.004,
    '#2f5fa0',
  );

  // A wall paper the class has made: painted leaves, a fish, a flower, pinned on the back wall. A water filter in the corner.
  k.box([1.5, 0.95, 0.02], '#d9b98a', { at: [-0.9, 1.72, Z1 - 0.012] });
  for (let i = 0; i < 6; i++)
    k.box([0.36, 0.34, 0.006], ['#f7efd8', '#e7f0ea', '#fbe6cf'][i % 3]!, {
      at: [-1.38 + (i % 3) * 0.48, 1.93 - Math.floor(i / 3) * 0.42, Z1 - 0.027],
      turn: [0, 0, r() * 6 - 3],
    }).ball(0.075, ['#c9563f', '#3f8f7c', '#5a76a8', '#d8a94f', '#7a9a4f', '#b8628a'][i]!, {
      at: [-1.38 + (i % 3) * 0.48, 1.93 - Math.floor(i / 3) * 0.42, Z1 - 0.03],
      scale: [1, 0.7 + r() * 0.5, 0.05],
    });
  k.turned(
    [
      [0, 0],
      [0.13, 0],
      [0.145, 0.04],
      [0.145, 0.42],
      [0.12, 0.46],
      [0, 0.48],
    ],
    '#dfe6e2',
    { at: [2.5, 0.42, 3.98 - 1.6] },
  ).box([0.36, 0.42, 0.36], grain, { at: [2.5, 0.21, 2.38] });

  const walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide })),
    things = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.35, metalness: 0.45, grain: 0 }));
  for (const x of [walls, things, metal]) {
    x.castShadow = x !== walls;
    x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }
  const dial = wallClock();
  dial.position.set(1.95, 2.2, Z0 + 0.03);
  dial.scale.setScalar(1.9);
  group.add(dial);

  // Outside: a yard with trees, morning sky.
  const yard = new Kit(high);
  yard.add(
    new THREE.PlaneGeometry(26, 26, 8, 8).rotateX(-Math.PI / 2),
    (p) => mix('#9aa35c', '#b79f74', 0.5 + 0.5 * Math.sin(p.x * 0.9) * Math.sin(p.z * 0.7)),
    { at: [X0 - 13.2, -0.35, 2], of: 'earth' },
  );
  for (const [x, z, h] of [
    [-7.2, 0.2, 4.6],
    [-8.4, 3.4, 5.4],
    [-10.5, 1.4, 6],
  ] as const)
    tree(yard, [x, -0.35, z], h, r, 3);
  const land = new THREE.Mesh(yard.merge(), placeMaterial(u, { grain: 0.09, side: THREE.DoubleSide }));
  land.frustumCulled = false;
  const dome = sky(u, { top: '#7fb0d6', low: '#e6ecdd', glow: '#ffe2ad', sun: new THREE.Vector3(-0.9, 0.55, 0.3), cloud: 0.6 });
  group.add(land, dome);
  const beams = panes.map(([a0, a1]) => {
    const q = beamMesh('#fff0cc', X0, a0, a1, b0, b1);
    group.add(q);
    return q;
  });

  // A ceiling fan that turns slowly.
  const fan = new THREE.Group(),
    fk = new Kit(high);
  fk.turned(
    [
      [0, 0.05],
      [0.1, 0.04],
      [0.11, 0],
      [0.07, -0.05],
      [0, -0.055],
    ],
    '#dfe3dc',
  );
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    fk.box([0.6, 0.008, 0.13], '#e9e9e0', { at: [Math.cos(a) * 0.42, 0, -Math.sin(a) * 0.42], turn: [0, (i / 3) * 360, 0] });
  }
  const blades = new THREE.Mesh(fk.merge(), placeMaterial(u, { grain: 0.02 }));
  fan.add(blades);
  fan.position.set(0.15, H - 0.38, 1.9);
  group.add(fan);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.36, 6), new THREE.MeshStandardMaterial({ color: '#cfd2c8' }));
  stem.position.set(0.15, H - 0.18, 1.9);
  group.add(stem);

  // What she drew on the board. When she speaks the chalk river begins to run and the boat sails.
  const chalk = (map: THREE.Texture, w: number, h: number, at: P3) => {
    const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false }));
    q.position.set(...at);
    q.renderOrder = 2;
    group.add(q);
    return q;
  };
  const drawing = chalk(landscape(), BW, BH, [BOARD[0], BOARD[1], Z0 + 0.034]),
    stairs = chalk(steps(), 0.86, 0.52, [BOARD[0] + 0.86, BOARD[1] + 0.27, Z0 + 0.036]),
    boat = chalk(sail(), 0.36, 0.3, [0, RIVER + 0.1, Z0 + 0.04]);
  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(BW - 0.04, 0.24),
    new THREE.MeshBasicMaterial({ color: '#6fb6d6', transparent: true, opacity: 0, depthWrite: false }),
  );
  water.position.set(BOARD[0], RIVER, Z0 + 0.033);
  water.renderOrder = 1;
  group.add(water);
  const n = 34,
    o = new THREE.Object3D(),
    waves = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.12, 0.009),
      new THREE.MeshBasicMaterial({ color: '#eaf3f2', transparent: true, opacity: 0.8, depthWrite: false }),
      n,
    ),
    runs = Array.from({ length: n }, (_, i) => ({ x: r(), y: (i % 6) / 5, v: 0.7 + r() * 0.6, s: r() * 6.28 }));
  waves.renderOrder = 3;
  waves.frustumCulled = false;
  group.add(waves);

  // The sheet of paper between her hands. It shakes as she shakes.
  const sheet = new THREE.Mesh(
    new THREE.PlaneGeometry(0.2, 0.275),
    new THREE.MeshStandardMaterial({ map: lines(), roughness: 0.95, side: THREE.DoubleSide }),
  );
  sheet.castShadow = true;
  group.add(sheet);

  // The eyes. Large, soft and brown, painted like water colour: a feeling, not a creature.
  const white = eyeShape(),
    brown = irisShape(),
    eyes = EYES.slice(0, high ? 9 : 7).map(([x, y, z, size]) => {
      const g = new THREE.Group(),
        flat = (map: THREE.Texture, w: number, h: number, order: number) => {
          const q = new THREE.Mesh(
            new THREE.PlaneGeometry(w, h),
            new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
          );
          q.renderOrder = order;
          g.add(q);
          return q;
        };
      const shape = flat(white, 0.62, 0.34, 8),
        iris = flat(brown, 0.21, 0.21, 9);
      iris.position.z = 0.012;
      g.position.set(x, y, z);
      g.lookAt(0, 1.42, 0);
      group.add(g);
      return { g, shape, iris, size, s: r() * 6.28, now: 0 };
    });

  // What is really inside the heads: a picture in a small cloud over each one.
  const cloud = (map: THREE.Texture, x: number, z: number, mark: string) => {
    const q = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, opacity: 0, depthWrite: false }));
    q.position.set(x, 1.6, z);
    q.renderOrder = 10;
    group.add(q);
    return { q, mark, now: 0, s: r() * 6.28 };
  };
  const clouds = [
    cloud(thought('plate'), -0.6, 1.8, 'plate'),
    cloud(thought('turn'), 1.25, 2.75, 'turn'),
    cloud(thought('boat'), 0.55, 1.75, 'boat'),
  ];
  if (high) clouds.push(cloud(thought('ball'), -1.2, 2.75, ''), cloud(thought('rain'), 0.15, 2.8, ''));

  let river = 0,
    run = 0,
    climb = 0,
    spin = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'nusrat', at: [0, 0, 0], turn: 0, pose: 'paper' },
      { id: 'near', who: 'jui', at: [0.55, 0, 1.75], turn: 196, pose: 'listen' },
      { id: 'by', who: 'nayeem', at: [-0.6, 0, 1.8], turn: 162, pose: 'listen' },
      { id: 'two', who: 'himel', at: [1.25, 0, 2.78], turn: 201, pose: 'listen' },
      { id: 'three', who: 'labib', at: [-1.2, 0, 2.78], turn: 159, pose: 'listen', extra: true },
      { id: 'four', who: 'mim', at: [0.15, 0, 2.8], turn: 183, pose: 'sit', extra: true },
      { id: 'teacher', who: 'arif', at: [-0.95, 0, 0.3], turn: 58, pose: 'hearLeft' },
    ],
    light: { sun: '#ffe4ba', sunAt: [-3.5, 2.8, 2.0], sunPower: 3.7, sky: '#cfdfe8', ground: '#9a8a70', fill: 1.12 },
    shots: {
      wide: { target: [0.1, 1.12, 0.95], dir: [1, 0.24, -0.28], radius: 1.3, fov: 64, tall: [0.05, 1.15, 0.8] },
      front: { target: [0, 1.17, 0], dir: [0.02, 0.05, 1], radius: 0.98, fov: 46 },
      face: { target: [0, 1.41, 0.05], dir: [0.34, 0.01, 1], radius: 0.26, fov: 34 },
      hands: { target: [0, 1.05, 0.24], dir: [0.42, 0.42, 1], radius: 0.28, fov: 38 },
      class: { target: [0.12, 1.42, 2.3], dir: [0.24, 0.05, -1], radius: 1.35, fov: 60, tall: [0.12, 1.5, 2.3] },
      heads: { target: [0.2, 1.22, 2.15], dir: [0.16, 0.12, -1], radius: 1.08, fov: 54, tall: [0.2, 1.25, 2.15] },
      jui: { target: [0.54, 1.07, 1.7], dir: [-0.3, 0.05, -1], radius: 0.3, fov: 38 },
      himel: { target: [1.22, 1.2, 2.72], dir: [-0.35, 0.05, -1], radius: 0.5, fov: 40 },
      nayeem: { target: [-0.58, 1.2, 1.75], dir: [0.35, 0.05, -1], radius: 0.5, fov: 40 },
      through: { target: [0, 1.22, 0], dir: [0.42, 0.01, 1], radius: 0.6, fov: 44 },
      teacher: { target: [-0.46, 1.2, 0.14], dir: [0.3, 0.04, 1], radius: 0.72, fov: 42 },
      sir: { target: [-0.93, 1.44, 0.32], dir: [0.9, 0.01, 0.8], radius: 0.28, fov: 36 },
      board: { target: [0.35, 1.52, Z0], dir: [0.6, 0.03, 1], radius: 0.98, fov: 52, tall: [0.7, 1.55, Z0] },
    },
    marks: {
      plate: [-0.6, 1.42, 1.78],
      turn: [1.25, 1.42, 2.75],
      boat: [0.55, 1.42, 1.72],
      paper: [0, 1.06, 0.3],
      river: [-0.75, RIVER, Z0 + 0.05],
      stairs: [0.9, 1.85, Z0 + 0.05],
    },
    update(t, dt, moving, stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.85 * u.uDim.value,
        clock = moving ? t : 1,
        on = (id: string) => s.glow.includes(id);
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      beams.forEach((q, i) => {
        (q.material as THREE.ShaderMaterial).uniforms.uOn!.value = (0.62 - 0.35 * stretch + 0.05 * Math.sin(clock * 0.4 + i)) * dim;
      });
      if (moving) spin += dt * 1.5;
      blades.rotation.y = spin;

      // The river: it stands still while she cannot speak, and runs with her voice.
      river = to(river, on('river') ? 1 : 0, 1.1);
      if (moving) run += dt * river;
      (water.material as THREE.MeshBasicMaterial).opacity = 0.42 * river * dim;
      for (const q of [drawing, stairs, boat]) q.material.color.setScalar(dim * (0.88 + 0.12 * river));
      runs.forEach((w, i) => {
        const x = (w.x + run * 0.055 * w.v) % 1,
          edge = smooth(0, 0.06, x) * smooth(1, 0.94, x);
        o.position.set(BOARD[0] - BW / 2 + 0.1 + x * (BW - 0.2), RIVER - 0.09 + 0.18 * w.y + 0.012 * Math.sin(run * 1.7 + w.s), Z0 + 0.037);
        o.rotation.set(0, 0, 0.12 * Math.sin(run * 1.4 + w.s));
        o.scale.set(Math.max(0.001, edge), 1, 1);
        o.updateMatrix();
        waves.setMatrixAt(i, o.matrix);
      });
      waves.instanceMatrix.needsUpdate = true;
      (waves.material as THREE.MeshBasicMaterial).opacity = (0.55 + 0.35 * river) * dim;
      boat.position.set(-0.78 + 0.34 * Math.sin(run * 0.13), RIVER + 0.11 + 0.012 * Math.sin(run * 1.5), Z0 + 0.04);
      boat.rotation.z = 0.04 * Math.sin(run * 1.2);
      climb = to(climb, on('stairs') ? 1 : 0, 1.6);
      stairs.visible = climb > 0.01;
      stairs.material.opacity = climb;

      // The paper follows her hands. A small quick tremble grows with fear.
      const pose = s.poses.hero ?? 'paper',
        held = pose === 'paper' || pose === 'recite',
        shake = moving ? stretch : 0;
      sheet.visible = held;
      sheet.position.set(0.0018 * shake * Math.sin(t * 47), (pose === 'recite' ? 1.02 : 1.06) + 0.0022 * shake * Math.sin(t * 53 + 1), 0.3);
      sheet.rotation.set(0.62 + 0.02 * shake * Math.sin(t * 41), 0, 0.022 * shake * Math.sin(t * 49 + 2));

      // The eyes open one after another, grow, and follow her.
      eyes.forEach((e, i) => {
        e.now = to(e.now, smooth(0.15 + i * 0.05, 0.6 + i * 0.045, stretch), 2.2);
        e.g.visible = e.now > 0.01;
        if (!e.g.visible) return;
        const beat = (clock * 0.13 + e.s) % 1,
          lid = 1 - 0.94 * smooth(0.035, 0, Math.abs(beat - 0.5));
        e.g.scale.set(e.size * (0.55 + 0.65 * stretch), e.size * (0.55 + 0.65 * stretch) * lid * (0.4 + 0.6 * e.now), 1);
        e.iris.position.set(0.035 * Math.sin(clock * 0.31 + e.s), 0.012 * Math.sin(clock * 0.43 + e.s) - 0.006, 0.012);
        e.shape.material.opacity = 0.82 * e.now * dim;
        e.iris.material.opacity = 0.92 * e.now * dim;
        e.g.position.y = EYES[i]![1] + 0.025 * Math.sin(clock * 0.5 + e.s);
      });
      // The clouds over the heads: asked for all at once, or one by one as each head is touched.
      const told = s.touch.length > 0 ? null : stretch < 0.05 && pose === 'stand';
      clouds.forEach((c) => {
        const open =
          on('heads') ||
          (c.mark !== '' && on(c.mark)) ||
          (told ?? (c.mark !== '' && ['plate', 'turn', 'boat'].some((q) => !s.touch.includes(q)) && !s.touch.includes(c.mark)));
        c.now = to(c.now, open ? 1 : 0, 3.2);
        c.q.visible = c.now > 0.01;
        const size = 0.5 * (0.6 + 0.4 * c.now);
        c.q.scale.set(size, size, 1);
        c.q.position.y = 1.64 + 0.012 * Math.sin(clock * 0.9 + c.s);
        c.q.material.opacity = 0.97 * c.now * dim;
      });
    },
  };
};

const canvas = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return { c, g: c.getContext('2d')! };
};
const texture = (c: HTMLCanvasElement) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};
type Brush = CanvasRenderingContext2D;
/** A chalk line: drawn three times, a little beside itself. */
const stroke = (g: Brush, points: [number, number][], width = 4, col = 'rgba(244,240,226,.62)') => {
  const r = seeded(points.length * 7 + Math.round(points[0]![0]));
  g.strokeStyle = col;
  g.lineCap = g.lineJoin = 'round';
  for (let q = 0; q < 3; q++) {
    g.lineWidth = width * (0.5 + 0.35 * q);
    g.globalAlpha = 0.5;
    g.beginPath();
    points.forEach(([x, y], i) => {
      const a = x + (r() - 0.5) * 2.4,
        b = y + (r() - 0.5) * 2.4;
      if (i) g.lineTo(a, b);
      else g.moveTo(a, b);
    });
    g.stroke();
  }
  g.globalAlpha = 1;
};
const arc = (x: number, y: number, q: number, a: number, b: number, w = q): [number, number][] =>
  Array.from({ length: 25 }, (_, i) => {
    const e = a + ((b - a) * i) / 24;
    return [x + Math.cos(e) * w, y + Math.sin(e) * q] as [number, number];
  });

/** Her drawing: two banks, a hut, palms, a sun, birds. The upper right corner is left empty for the three steps. */
function landscape() {
  const { c, g } = canvas(1400, 600),
    Y = (y: number) => 300 - ((y - BOARD[1]) / BH) * 600;
  g.fillStyle = 'rgba(244,240,226,.9)';
  g.font = '600 62px "Noto Serif Bengali", "Noto Sans Bengali", serif';
  g.textAlign = 'center';
  g.fillText('আমাদের নদী', 640, 92);
  for (const [y, s] of [
    [Y(RIVER + 0.13), 0],
    [Y(RIVER - 0.13), 2],
  ] as const)
    stroke(
      g,
      Array.from({ length: 60 }, (_, i) => [20 + i * 23, y + 7 * Math.sin(i * 0.4 + s)] as [number, number]),
      5,
    );
  const bank = Y(RIVER + 0.13);
  stroke(
    g,
    [
      [150, bank - 6],
      [150, bank - 78],
      [262, bank - 78],
      [262, bank - 6],
    ],
    4,
  );
  stroke(
    g,
    [
      [128, bank - 74],
      [206, bank - 138],
      [286, bank - 74],
      [128, bank - 74],
    ],
    5,
    'rgba(238,196,120,.7)',
  );
  stroke(
    g,
    [
      [192, bank - 6],
      [192, bank - 50],
      [222, bank - 50],
      [222, bank - 6],
    ],
    3,
  );
  for (const [x, h] of [
    [330, 150],
    [388, 190],
    [1010, 96],
    [1190, 104],
  ] as const) {
    stroke(
      g,
      [
        [x, bank - 4],
        [x + 8, bank - h * 0.5],
        [x + 4, bank - h],
      ],
      5,
    );
    for (let i = 0; i < 6; i++) {
      const a = -2.9 + i * 0.52;
      stroke(
        g,
        [
          [x + 4, bank - h],
          [x + 4 + Math.cos(a) * 30, bank - h + Math.sin(a) * 22],
          [x + 4 + Math.cos(a) * 54, bank - h + Math.sin(a) * 20 + 16],
        ],
        4,
        'rgba(178,214,160,.7)',
      );
    }
  }
  stroke(g, arc(108, 104, 44, 0, 6.3), 5, 'rgba(244,206,112,.8)');
  for (let i = 0; i < 10; i++) {
    const a = i * 0.628;
    stroke(
      g,
      [
        [108 + Math.cos(a) * 56, 104 + Math.sin(a) * 56],
        [108 + Math.cos(a) * 76, 104 + Math.sin(a) * 76],
      ],
      4,
      'rgba(244,206,112,.8)',
    );
  }
  for (const [x, y] of [
    [430, 150],
    [480, 126],
    [530, 160],
  ] as const)
    stroke(
      g,
      [
        [x - 18, y - 8],
        [x - 8, y - 14],
        [x, y],
        [x + 8, y - 14],
        [x + 18, y - 8],
      ],
      3,
    );
  for (let i = 0; i < 30; i++) {
    const x = 30 + i * 46,
      y = Y(RIVER - 0.19) + (i % 3) * 12;
    stroke(
      g,
      [
        [x - 5, y],
        [x - 8, y - 14],
      ],
      3,
      'rgba(178,214,160,.6)',
    );
    stroke(
      g,
      [
        [x, y],
        [x + 2, y - 18],
      ],
      3,
      'rgba(178,214,160,.6)',
    );
  }
  return texture(c);
}
/** A country boat with a patched sail, in chalk. */
function sail() {
  const { c, g } = canvas(240, 200);
  stroke(
    g,
    [
      [20, 138],
      [52, 168],
      [178, 168],
      [224, 126],
    ],
    7,
  );
  stroke(
    g,
    [
      [20, 138],
      [120, 148],
      [224, 126],
    ],
    5,
  );
  stroke(
    g,
    [
      [112, 146],
      [112, 18],
    ],
    5,
  );
  stroke(
    g,
    [
      [114, 24],
      [186, 60],
      [176, 118],
      [114, 126],
    ],
    5,
    'rgba(238,170,130,.85)',
  );
  stroke(
    g,
    [
      [114, 58],
      [184, 78],
    ],
    3,
    'rgba(238,170,130,.6)',
  );
  stroke(
    g,
    [
      [114, 92],
      [180, 98],
    ],
    3,
    'rgba(238,170,130,.6)',
  );
  return texture(c);
}
/** Three steps up: one person, then three, then many. */
function steps() {
  const { c, g } = canvas(600, 360);
  stroke(
    g,
    [
      [20, 336],
      [190, 336],
      [190, 262],
      [370, 262],
      [370, 188],
      [580, 188],
    ],
    8,
  );
  const head = (x: number, y: number, col?: string) => {
    stroke(g, arc(x, y - 40, 13, 0, 6.3), 4, col);
    stroke(g, arc(x, y - 2, 24, Math.PI, 2 * Math.PI, 19), 4, col);
  };
  head(106, 332, 'rgba(244,206,112,.9)');
  for (let i = 0; i < 3; i++) head(230 + i * 50, 258, 'rgba(244,206,112,.85)');
  for (let i = 0; i < 5; i++) head(396 + i * 42, 128, 'rgba(244,206,112,.55)');
  for (let i = 0; i < 5; i++) head(394 + i * 43, 184, 'rgba(244,206,112,.85)');
  return texture(c);
}
/** Her notes: a few joined lines, not meant to be read. */
function lines() {
  const { c, g } = canvas(200, 275),
    r = seeded(6);
  g.fillStyle = '#fdf8ea';
  g.fillRect(0, 0, 200, 275);
  g.strokeStyle = '#33497f';
  g.lineWidth = 2;
  for (let y = 34; y < 250; y += 19) {
    let x = 18;
    while (x < 168) {
      const w = 10 + r() * 22;
      g.beginPath();
      g.moveTo(x, y - 7);
      g.lineTo(x + w, y - 7);
      for (let q = 3; q < w; q += 6) {
        g.moveTo(x + q, y - 7);
        g.lineTo(x + q + r() * 3, y);
      }
      g.stroke();
      x += w + 6;
    }
  }
  return texture(c);
}
/** The white of an eye with soft lids and lashes. */
function eyeShape() {
  const { c, g } = canvas(384, 210),
    lid = (k: number) => {
      g.beginPath();
      g.moveTo(22, 112);
      g.quadraticCurveTo(192, 112 - 150 * k, 362, 108);
      g.quadraticCurveTo(192, 112 + 112 * k, 22, 112);
      g.closePath();
    };
  for (let i = 0; i < 8; i++) {
    g.fillStyle = `rgba(150,104,78,${0.05 + i * 0.012})`;
    lid(1.24 - i * 0.03);
    g.fill();
  }
  const q = g.createRadialGradient(192, 108, 10, 192, 108, 170);
  q.addColorStop(0, '#fffdf6');
  q.addColorStop(0.7, '#f7ecdd');
  q.addColorStop(1, '#dcbfa8');
  g.fillStyle = q;
  lid(1);
  g.fill();
  g.strokeStyle = 'rgba(66,42,32,.75)';
  g.lineWidth = 7;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(22, 112);
  g.quadraticCurveTo(192, -38, 362, 108);
  g.stroke();
  g.lineWidth = 3;
  for (let i = 1; i < 12; i++) {
    const a = i / 12,
      x = 22 + 340 * a,
      y = (1 - a) * (1 - a) * 112 + 2 * a * (1 - a) * -38 + a * a * 108;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (a - 0.5) * 26, y - 15);
    g.stroke();
  }
  return texture(c);
}
function irisShape() {
  const { c, g } = canvas(160, 160),
    q = g.createRadialGradient(80, 80, 20, 80, 80, 76);
  q.addColorStop(0, '#2a1a12');
  q.addColorStop(0.36, '#3a2417');
  q.addColorStop(0.42, '#7a4a28');
  q.addColorStop(0.85, '#5a341d');
  q.addColorStop(1, 'rgba(58,34,20,0)');
  g.fillStyle = q;
  g.beginPath();
  g.arc(80, 80, 78, 0, 7);
  g.fill();
  g.fillStyle = 'rgba(255,250,238,.92)';
  g.beginPath();
  g.arc(60, 58, 12, 0, 7);
  g.fill();
  return texture(c);
}
/** A small cloud with one picture in it. Pictures only: nobody has to read. */
function thought(what: 'plate' | 'turn' | 'boat' | 'ball' | 'rain') {
  const { c, g } = canvas(256, 256),
    round = (x: number, y: number, q: number, col: string, w = q) => {
      g.fillStyle = col;
      g.beginPath();
      g.ellipse(x, y, w, q, 0, 0, 7);
      g.fill();
    };
  const line = (points: [number, number][], w: number, col: string) => {
    g.strokeStyle = col;
    g.lineWidth = w;
    g.lineCap = g.lineJoin = 'round';
    g.beginPath();
    points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.stroke();
  };
  const puffs: [number, number, number][] = [
    [70, 112, 46],
    [104, 74, 50],
    [158, 72, 50],
    [194, 110, 46],
    [160, 146, 48],
    [98, 148, 48],
    [128, 110, 66],
    [128, 212, 12],
    [130, 238, 7],
  ];
  for (const [x, y, q] of puffs) round(x, y, q + 4, '#8a7a68');
  for (const [x, y, q] of puffs) round(x, y, q, '#fdf8ec');
  if (what === 'plate') {
    round(128, 122, 34, '#9fb0b0', 66);
    round(128, 118, 28, '#dfe6e2', 58);
    round(112, 108, 22, '#fbf8ee', 34);
    round(156, 112, 13, '#fbf7ea', 17);
    round(156, 112, 7, '#eaa63a', 8);
    round(120, 128, 7, '#d9a033', 20);
    for (const x of [104, 128, 150])
      line(
        [
          [x, 84],
          [x + 5, 74],
          [x - 2, 64],
          [x + 4, 54],
        ],
        4,
        '#c9bba4',
      );
  } else if (what === 'turn') {
    line(
      [
        [128, 100],
        [128, 142],
      ],
      12,
      '#6f93c0',
    );
    round(128, 80, 17, '#a5714f');
    round(128, 72, 12, '#2a2320', 18);
    line(
      [
        [128, 108],
        [104, 122],
        [118, 132],
      ],
      7,
      '#a5714f',
    );
    line(
      [
        [128, 108],
        [152, 122],
        [138, 132],
      ],
      7,
      '#a5714f',
    );
    g.fillStyle = '#fff';
    g.strokeStyle = '#6b5b4a';
    g.lineWidth = 3;
    g.beginPath();
    g.rect(112, 118, 32, 24);
    g.fill();
    g.stroke();
    line(
      [
        [122, 142],
        [118, 168],
      ],
      8,
      '#4a5a7a',
    );
    line(
      [
        [134, 142],
        [138, 168],
      ],
      8,
      '#4a5a7a',
    );
    for (const s of [-1, 1]) {
      line(
        [
          [128 + s * 46, 92],
          [128 + s * 54, 102],
          [128 + s * 46, 112],
          [128 + s * 54, 122],
        ],
        4,
        '#d98a5a',
      );
    }
  } else if (what === 'boat') {
    round(128, 142, 20, '#8cc3dc', 64);
    line(
      [
        [78, 128],
        [98, 144],
        [158, 144],
        [182, 122],
      ],
      7,
      '#7a5233',
    );
    line(
      [
        [126, 142],
        [126, 66],
      ],
      5,
      '#7a5233',
    );
    g.fillStyle = '#ef9a72';
    g.beginPath();
    g.moveTo(130, 68);
    g.lineTo(172, 90);
    g.lineTo(166, 124);
    g.lineTo(130, 128);
    g.fill();
    g.fillStyle = '#e4566a';
    g.beginPath();
    g.moveTo(90, 98);
    g.bezierCurveTo(68, 80, 78, 62, 90, 76);
    g.bezierCurveTo(102, 62, 112, 80, 90, 98);
    g.fill();
  } else if (what === 'ball') {
    for (const x of [138, 154, 170])
      line(
        [
          [x, 66],
          [x, 156],
        ],
        7,
        '#c79a55',
      );
    line(
      [
        [136, 63],
        [172, 63],
      ],
      5,
      '#c79a55',
    );
    round(92, 116, 22, '#c23f33');
    line(
      [
        [80, 100],
        [90, 116],
        [84, 134],
      ],
      3,
      '#f7e9d8',
    );
    line(
      [
        [54, 126],
        [64, 124],
      ],
      4,
      '#b9ab96',
    );
    line(
      [
        [50, 110],
        [62, 111],
      ],
      4,
      '#b9ab96',
    );
  } else {
    line(
      [
        [66, 80],
        [190, 86],
      ],
      4,
      '#7a6a58',
    );
    g.fillStyle = '#e58a6c';
    g.beginPath();
    g.moveTo(88, 84);
    g.lineTo(130, 85);
    g.lineTo(142, 104);
    g.lineTo(130, 110);
    g.lineTo(128, 142);
    g.lineTo(92, 142);
    g.lineTo(90, 110);
    g.lineTo(78, 102);
    g.fill();
    g.fillStyle = '#6fa9bd';
    g.fillRect(154, 86, 30, 48);
    for (let i = 0; i < 11; i++) {
      const x = 66 + ((i * 37) % 124),
        y = 60 + ((i * 53) % 96);
      line(
        [
          [x, y],
          [x - 5, y + 14],
        ],
        3.5,
        '#5a9ac4',
      );
    }
  }
  return texture(c);
}
