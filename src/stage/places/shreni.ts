import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { softDot } from './ghor';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

const X0 = -1.4,
  X1 = 3.0,
  Z0 = -2.15,
  Z1 = 3.45,
  H = 2.95,
  WOOD = '#7d5a3c';
/** The top of the high bench, the opening in the wall at her right hand, and the bottle clock. */
const TOP = 0.645,
  W = { z0: -0.6, z1: 1.3, y0: 0.94, y1: 2.12 },
  GLASS: P3 = [0.06, TOP, 0.52];
/** What calls her at the same time: the fan, a sparrow on the sill, the school bell, her friend's pencil box. */
const CALLS: P3[] = [
  [0.5, 2.42, 0.5],
  [X0 + 0.02, 1.02, 0.42],
  [-0.92, 1.92, Z0 + 0.12],
  [0.62, 0.7, 0.5],
];

/**
 * A classroom of a village high school at eleven in the morning, from the second bench, beside an open window.
 * Her attention is a paper kite. While she can hold it, it stands over her exercise book. As it gets away it flies out of the window
 * on a long string, and the chalk on the board and the ink on her page come loose and wander.
 */
export const shreni: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(39),
    shell = new Kit(high),
    front = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  const grain = (p: THREE.Vector3) => mix(WOOD, '#a37c55', 0.5 + 0.5 * Math.sin(p.z * 46 + Math.sin(p.x * 6) * 2));
  const add = (g: Kit, mat: THREE.Material, cast = true) => {
    const x = new THREE.Mesh(g.merge(), mat);
    x.castShadow = cast;
    x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
    return x;
  };

  /* The room. Every wall shows only its inner face, so a camera that stands back is never shut out. */
  const wash = (p: THREE.Vector3) =>
    mix('#d8d3b4', '#c4c3a0', 0.5 + 0.5 * Math.sin(p.x * 1.7 + p.z * 1.3 + Math.sin(p.y * 2.3)))
      .lerp(new THREE.Color('#4f8074'), 0.92 * smooth(0.97, 0.95, p.y))
      .lerp(new THREE.Color('#6d6552'), 0.35 * smooth(0.22, 0, p.y));
  const wall = (g: Kit, w: number, h: number, at: P3, turn: number) =>
    g.add(new THREE.PlaneGeometry(w, h, Math.max(2, Math.round(w * 9)), Math.max(2, Math.round(h * 14))), wash, {
      at,
      turn: [0, turn, 0],
      of: 'plaster',
    });
  shell.add(
    new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 30, 34).rotateX(-Math.PI / 2),
    (p) => mix('#9a8f80', '#80766a', 0.5 + 0.5 * Math.sin(p.x * 2.3 + Math.sin(p.z * 2.9) * 1.4)),
    { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2], of: 'floor' },
  );
  shell.add(
    new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 44, 2).rotateX(Math.PI / 2),
    (p) => mix('#a7aca4', '#8a9189', 0.5 + 0.5 * Math.sin(p.x * 62)),
    { at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2] },
  );
  for (const z of [-1.2, 0.5, 2.2]) shell.box([X1 - X0, 0.1, 0.08], grain, { at: [(X0 + X1) / 2, H - 0.08, z] });
  wall(shell, X1 - X0, H, [(X0 + X1) / 2, H / 2, Z0], 0);
  wall(shell, Z1 - Z0, H, [X1, H / 2, (Z0 + Z1) / 2], -90);
  wall(front, X1 - X0, H, [(X0 + X1) / 2, H / 2, Z1], 180);
  wall(shell, W.z0 - Z0, H, [X0, H / 2, (Z0 + W.z0) / 2], 90);
  wall(shell, Z1 - W.z1, H, [X0, H / 2, (W.z1 + Z1) / 2], 90);
  wall(shell, W.z1 - W.z0, W.y0, [X0, W.y0 / 2, (W.z0 + W.z1) / 2], 90);
  wall(shell, W.z1 - W.z0, H - W.y1, [X0, (H + W.y1) / 2, (W.z0 + W.z1) / 2], 90);
  // The window has wooden leaves and no bars; its sill is worn pale by elbows.
  for (const y of [W.y0, W.y1])
    shell.box([0.13, 0.05, W.z1 - W.z0 + 0.1], (p) => grain(p).lerp(new THREE.Color('#cdb48c'), y === W.y0 ? 0.35 : 0), {
      at: [X0 - 0.02, y, (W.z0 + W.z1) / 2],
    });
  for (const z of [W.z0, W.z1]) shell.box([0.13, W.y1 - W.y0, 0.05], grain, { at: [X0 - 0.02, (W.y0 + W.y1) / 2, z] });
  // On the back wall: a map of rivers, two charts, a wire that sags to the bell.
  shell.box(
    [0.9, 0.66, 0.012],
    (p) => {
      const x = p.x - 0.75,
        y = p.y - 1.62,
        river = Math.abs(x + 0.07 * Math.sin(y * 13) - 0.04) < 0.014 || Math.abs(y - x * 0.7 + 0.05 * Math.sin(x * 17) - 0.03) < 0.012;
      return river
        ? new THREE.Color('#4f8fb8')
        : Math.hypot(x * 0.95, y * 1.1) < 0.27 + 0.03 * Math.sin(Math.atan2(y, x) * 5)
          ? mix('#8fae67', '#cbbf74', 0.5 + 0.5 * Math.sin(x * 21 + y * 9))
          : new THREE.Color('#efe6cd');
    },
    { at: [0.75, 1.62, Z0 + 0.012], of: 'plain' },
  );
  for (const [x, c] of [
    [1.65, '#e3b45c'],
    [2.2, '#7fb0a8'],
  ] as const)
    shell.box(
      [0.42, 0.56, 0.01],
      (p) => (Math.floor((p.y + 5) * 13) % 2 && Math.abs(p.x - x) < 0.15 ? new THREE.Color(c) : new THREE.Color('#f2ead6')),
      { at: [x, 1.58, Z0 + 0.012], turn: [0, 0, x > 2 ? 2.2 : -0.8], of: 'plain' },
    );
  shell.pipe(
    [
      [X0, 2.4, Z0 + 0.03],
      [-0.6, 2.34, Z0 + 0.03],
      [0.4, 2.41, Z0 + 0.03],
    ],
    0.006,
    '#2f3130',
    12,
  );

  /* Benches: a low one to sit on and a high one to write on, joined at the feet, cut with old names. */
  const bench = (cx: number, cz: number, len: number) => {
    k.soft(
      [len, 0.036, 0.42],
      0.01,
      (p) => grain(p).lerp(new THREE.Color('#4a3524'), Math.sin(p.x * 61) * Math.sin(p.z * 83) > 0.86 ? 0.55 : 0),
      { at: [cx, TOP - 0.018, cz + 0.46], of: 'wood' },
    );
    k.soft([len, 0.036, 0.28], 0.01, grain, { at: [cx, 0.382, cz - 0.04], of: 'wood' });
    for (const s of [-1, 1]) {
      const x = cx + s * (len / 2 - 0.09);
      for (const z of [cz + 0.3, cz + 0.62]) k.box([0.045, TOP - 0.03, 0.045], WOOD, { at: [x, (TOP - 0.03) / 2, z] });
      for (const z of [cz - 0.13, cz + 0.05]) k.box([0.045, 0.37, 0.045], WOOD, { at: [x, 0.185, z] });
      k.box([0.035, 0.045, 0.75], WOOD, { at: [x, 0.09, cz + 0.24] });
    }
    k.box([len - 0.2, 0.045, 0.03], WOOD, { at: [cx, 0.2, cz + 0.62] });
  };
  bench(0.32, 0, 1.75);
  bench(0.32, -1.3, 1.75);
  if (high) bench(2.15, -1.3, 1.3);
  // Bags on the floor, a water bottle, her friend's open pencil box and book.
  for (const [x, z, c, a] of [
    [-0.62, -0.42, '#3f5f8c', 12],
    [1.02, -0.5, '#9c4550', -9],
  ] as const)
    k.soft([0.27, 0.33, 0.15], 0.05, (p) => mix(c, '#20242c', p.y < 0.1 ? 0.5 : 0.12 * Math.sin(p.x * 60)), {
      at: [x, 0.17, z],
      turn: [-8, a, 0],
    });
  m.turned(
    [
      [0, 0],
      [0.032, 0],
      [0.034, 0.13],
      [0.018, 0.155],
      [0.018, 0.175],
      [0, 0.176],
    ],
    '#6fa3b5',
    { at: [1.05, TOP, 0.56] },
  );
  k.box([0.19, 0.02, 0.07], '#c9566a', { at: [0.62, TOP + 0.011, 0.56], turn: [0, 6, 0], of: 'plain' });
  for (let i = 0; i < 4; i++)
    k.rod(
      [0.55, TOP + 0.026, 0.54 + i * 0.013],
      [0.68, TOP + 0.026, 0.55 + i * 0.013],
      0.0042,
      ['#e0a63a', '#3f7f9c', '#4f8a57', '#c94f3c'][i]!,
    );
  k.box([0.19, 0.008, 0.26], '#e9e2cc', { at: [0.27, TOP + 0.005, 0.42], turn: [0, 5, 0], of: 'plain' });

  /* Outside: the school field, a krishnachura, the flag on its pole. */
  const dome = sky(u, { top: '#5f9fd0', low: '#dcebe6', glow: '#ffe6b0', sun: new THREE.Vector3(-0.7, 0.7, 0.3), cloud: 0.75 }),
    ground = fields(u, { from: -60, to: X0 - 0.4, y: -0.3, near: '#7f9f4f', far: '#a4b765', wet: '#a9cbd2', haze: '#d9e6dd' });
  ground.position.y = -0.3;
  group.add(dome, ground);
  const far = new Kit(high);
  tree(far, [-6.4, -0.3, -1.7], 3.1, r, high ? 2 : 1);
  if (high) tree(far, [-9.5, -0.3, 4.4], 3.6, r, 1);
  far
    .rod([-4.6, -0.3, 1.75], [-4.6, 3.5, 1.75], 0.028, '#d9ded9')
    .ball(0.05, '#d8b04c', { at: [-4.6, 3.52, 1.75] })
    .box([0.5, 0.18, 0.5], '#c9bfa8', { at: [-4.6, -0.22, 1.75] });
  add(far, placeMaterial(u, { grain: 0.08, side: THREE.DoubleSide }), false);
  const flag = new THREE.Group(),
    fk = new Kit(high);
  fk.add(
    new THREE.PlaneGeometry(1.0, 0.6, high ? 40 : 24, high ? 24 : 14),
    (p) => (Math.hypot(p.x + 0.05, p.y) < 0.2 ? new THREE.Color('#d8283c') : new THREE.Color('#0b6b4f')),
    { of: 'cloth' },
  );
  const cloth = new THREE.Mesh(fk.merge(), placeMaterial(u, { grain: 0.04, side: THREE.DoubleSide }));
  cloth.position.x = 0.5;
  flag.add(cloth);
  flag.position.set(-4.57, 3.1, 1.75);
  group.add(flag);

  const things = placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide }),
    glossy = placeMaterial(u, { roughness: 0.35, metalness: 0.45, grain: 0, side: THREE.DoubleSide });

  /* The board, on the wall she faces. Its frame is wall furniture, its chalk can come loose. */
  front.box([2.3, 1.16, 0.03], (p) => mix('#25362f', '#33473e', 0.5 + 0.5 * Math.sin(p.x * 3.1 + Math.sin(p.y * 7) * 1.6)), {
    at: [0.35, 1.62, Z1 - 0.03],
    of: 'plain',
  });
  for (const y of [1.02, 2.22]) front.box([2.42, 0.05, 0.06], grain, { at: [0.35, y, Z1 - 0.03] });
  for (const x of [-0.83, 1.53]) front.box([0.05, 1.2, 0.06], grain, { at: [x, 1.62, Z1 - 0.03] });
  add(shell, placeMaterial(u, { grain: 0.05 }), false);
  add(front, placeMaterial(u, { grain: 0.05 }), false);
  const chalk = loose(chalked(), 2.2, 1.08, 14, 7, 0.62, r);
  chalk.mesh.position.set(0.35, 1.62, Z1 - 0.055);
  chalk.mesh.rotation.y = Math.PI;
  group.add(chalk.mesh);

  /* Her exercise book. */
  k.box(
    [0.2, 0.012, 0.28],
    (p) =>
      p.y > TOP + 0.01
        ? Math.floor((p.z + 5) / 0.018) % 2
          ? new THREE.Color('#faf5e4')
          : new THREE.Color('#f1eddf')
        : new THREE.Color('#56799a'),
    { at: [-0.37, TOP + 0.007, 0.45], turn: [0, -4, 0], of: 'plain' },
  );
  add(k, things);
  add(m, glossy);
  const ink = loose(written(), 0.18, 0.25, 9, 12, 0.24, r);
  ink.mesh.rotation.set(-Math.PI / 2, 0, Math.PI - 0.07);
  ink.mesh.position.set(-0.37, TOP + 0.0155, 0.45);
  group.add(ink.mesh);

  /* The four things that help. A leaf of the window, one small task at a time, a clock made of two bottles, a duster to carry. */
  const leaf = (z: number) => {
    const g = new THREE.Group(),
      q = new Kit(high),
      s = Math.sign(0.35 - z);
    q.box([0.03, W.y1 - W.y0 - 0.04, 0.9], (p) => mix('#3f7a72', '#5b958b', 0.5 + 0.5 * Math.sin(p.z * 70)), { at: [0, 0, s * 0.46] });
    for (const y of [-0.38, 0.38]) q.box([0.045, 0.07, 0.86], '#376a63', { at: [0, y, s * 0.46] });
    const x = new THREE.Mesh(q.merge(), things);
    x.castShadow = x.receiveShadow = true;
    g.add(x);
    g.position.set(X0 - 0.05, (W.y0 + W.y1) / 2, z);
    group.add(g);
    return g;
  };
  const near = leaf(W.z0 + 0.03),
    other = leaf(W.z1 - 0.03);
  other.rotation.y = 1.9;
  const slip = new THREE.Group(),
    paper = new Kit(high);
  paper.box([0.21, 0.004, 0.17], '#bfe0e6', { of: 'plain' }).box([0.21, 0.005, 0.006], '#5f97a5', { at: [0, 0.001, -0.082], of: 'plain' });
  slip.add(new THREE.Mesh(paper.merge(), things));
  const one = board('একটা লাইন', 0.15, 0.06, '#2e5c69', '#dff0ef', u);
  one.rotation.set(-Math.PI / 2, 0, 0);
  one.position.y = 0.004;
  slip.add(one);
  group.add(slip);
  const clear = new THREE.MeshStandardMaterial({
      color: '#dff2f4',
      transparent: true,
      opacity: 0.32,
      roughness: 0.12,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
    glass = new THREE.Group();
  const bottle = [
    [0.034, 0],
    [0.036, 0.01],
    [0.036, 0.062],
    [0.012, 0.088],
    [0.011, 0.098],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  for (const s of [1, -1]) {
    const b = new THREE.Mesh(new THREE.LatheGeometry(bottle, high ? 28 : 16), clear);
    b.position.y = s > 0 ? 0 : 0.196;
    b.scale.y = s;
    b.renderOrder = 4;
    glass.add(b);
  }
  const tape = new Kit(high);
  tape
    .turned(
      [
        [0.015, 0.084],
        [0.016, 0.086],
        [0.016, 0.11],
        [0.015, 0.112],
      ],
      '#d6573f',
      { of: 'plain' },
    )
    .turned(
      [
        [0, -0.001],
        [0.037, -0.001],
        [0.037, 0.004],
        [0, 0.004],
      ],
      '#3f7f9c',
      { of: 'plain' },
    )
    .turned(
      [
        [0, 0.192],
        [0.037, 0.192],
        [0.037, 0.197],
        [0, 0.197],
      ],
      '#3f7f9c',
      { of: 'plain' },
    );
  glass.add(new THREE.Mesh(tape.merge(), things));
  const sandMat = new THREE.MeshStandardMaterial({ color: '#dba04a', roughness: 1 }),
    sand = [0, 1].map(() => {
      const q = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1, 18).translate(0, 0.5, 0), sandMat);
      glass.add(q);
      return q;
    }),
    fall = new THREE.Mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 0.09, 6), sandMat);
  fall.position.y = 0.06;
  glass.add(fall);
  glass.position.set(...GLASS);
  group.add(glass);
  const duster = new THREE.Group(),
    dk = new Kit(high);
  dk.soft([0.14, 0.03, 0.055], 0.008, '#a9804f', { at: [0, 0.035, 0], of: 'wood' }).soft([0.14, 0.022, 0.055], 0.006, '#59616b', {
    at: [0, 0.011, 0],
    of: 'cloth',
  });
  const dm = new THREE.Mesh(dk.merge(), things);
  dm.castShadow = true;
  duster.add(dm);
  group.add(duster);

  /* The kite, its reel and its string. */
  const kite = new THREE.Group(),
    q = new Kit(high),
    S = 0.17;
  q.sheet(
    Array.from({ length: 9 }, (_, i) =>
      Array.from({ length: 9 }, (_, j) => {
        const a = i / 4 - 1,
          b = j / 4 - 1,
          x = (a + b) / 2,
          y = (a - b) / 2;
        return [x * S, y * S * 1.08, -0.03 * x * x] as P3;
      }),
    ),
    (p) =>
      Math.hypot(p.x, p.y - 0.02) < 0.05
        ? new THREE.Color('#fff3d2')
        : p.y > 0.02
          ? p.x > 0
            ? new THREE.Color('#d9483b')
            : new THREE.Color('#efb53a')
          : p.x > 0
            ? new THREE.Color('#efb53a')
            : new THREE.Color('#2f8f86'),
    { of: 'plain' },
  );
  q.sheet(
    [0, 1].map((i) => [-1, 0, 1].map((j) => [j * (0.012 + 0.035 * i), -S * 1.06 - 0.055 * i, 0.002] as P3)),
    '#d9483b',
    { of: 'plain' },
  )
    .rod([0, S * 1.08, 0.004], [0, -S * 1.08, 0.004], 0.003, '#c9a468')
    .pipe(
      [
        [-S, 0, -0.026],
        [-S * 0.5, S * 0.32, -0.006],
        [0, S * 0.42, 0.005],
        [S * 0.5, S * 0.32, -0.006],
        [S, 0, -0.026],
      ],
      0.0026,
      '#c9a468',
      18,
    );
  const sail = new THREE.Mesh(q.merge(), placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide }));
  sail.castShadow = true;
  kite.add(sail);
  kite.traverse((x) => {
    x.frustumCulled = false;
  });
  group.add(kite);
  const reel = new THREE.Group(),
    rk = new Kit(high);
  rk.rod([-0.1, 0, 0], [0.1, 0, 0], 0.007, '#8a6240')
    .rod([-0.045, 0, 0], [0.045, 0, 0], 0.024, '#efe3cb')
    .rod([-0.05, 0, 0], [-0.045, 0, 0], 0.031, '#b98a55')
    .rod([0.045, 0, 0], [0.05, 0, 0], 0.031, '#b98a55');
  reel.add(new THREE.Mesh(rk.merge(), things));
  group.add(reel);
  const N = 30,
    line = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 5), new THREE.MeshBasicMaterial({ color: '#fbf3e2' }), N),
    o = new THREE.Object3D(),
    up = new THREE.Vector3(0, 1, 0),
    a = new THREE.Vector3(),
    b = new THREE.Vector3(),
    d = new THREE.Vector3();
  line.frustumCulled = false;
  group.add(line);
  const way = new THREE.CatmullRomCurve3(
      [
        [-0.46, 1.0, 0.52],
        [-0.82, 1.32, 0.66],
        [X0, 1.6, 0.78],
        [-2.7, 2.15, 0.9],
        [-5.2, 3.5, 0.3],
      ].map((p) => new THREE.Vector3(...(p as P3))),
    ),
    hand = new THREE.Vector3(),
    at = new THREE.Vector3();

  /* What else is alive in the room. */
  const fan = new THREE.Group(),
    ff = new Kit(high).of('metal');
  ff.rod([0, 0, 0], [0, 0.48, 0], 0.012, '#8d938f').turned(
    [
      [0, -0.05],
      [0.07, -0.04],
      [0.085, 0],
      [0.05, 0.05],
      [0, 0.055],
    ],
    '#d8dbd2',
  );
  for (let i = 0; i < 3; i++) {
    const t = (i * Math.PI * 2) / 3;
    ff.box([0.5, 0.006, 0.1], '#dfe2d8', { at: [0.33 * Math.cos(t), 0, -0.33 * Math.sin(t)], turn: [0, (t * 180) / Math.PI, 0] });
  }
  fan.add(new THREE.Mesh(ff.merge(), glossy));
  fan.position.set(0.5, 2.42, 0.5);
  group.add(fan);
  const bird = new THREE.Group(),
    bk = new Kit(high);
  bk.ball(0.03, (p) => (p.y < -0.006 ? new THREE.Color('#d8cdb8') : new THREE.Color('#8a6446')), { scale: [0.8, 0.85, 1.25], of: 'plain' })
    .ball(0.019, '#7a5a42', { at: [0, 0.026, 0.028], of: 'plain' })
    .rod([0, 0.024, 0.045], [0, 0.021, 0.058], 0.005, '#4a3f35', 0.001)
    .box([0.018, 0.005, 0.05], '#5f4735', { at: [0, 0.004, -0.052], turn: [-14, 0, 0], of: 'plain' });
  for (const s of [-1, 1]) bk.rod([s * 0.008, -0.022, 0], [s * 0.01, -0.044, 0.004], 0.0016, '#8a6a50');
  const bm = new THREE.Mesh(bk.merge(), things);
  bm.castShadow = true;
  bird.add(bm);
  group.add(bird);
  const bell = new THREE.Group(),
    lk = new Kit(high).of('metal');
  lk.rod([0, 0, 0], [0, -0.14, 0], 0.004, '#4a4d4b').turned(
    [
      [0, -0.01],
      [0.12, -0.01],
      [0.125, 0],
      [0.12, 0.01],
      [0, 0.012],
    ],
    '#c79a3f',
    { at: [0, -0.26, 0], turn: [90, 0, 0] },
    high ? 32 : 18,
  );
  bell.add(new THREE.Mesh(lk.merge(), glossy));
  bell.position.set(CALLS[2]![0], 2.18, CALLS[2]![2]);
  group.add(bell);
  const dots = softDot(),
    pulls = CALLS.map((p) => {
      const s = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: dots,
          color: '#ffcf6a',
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      s.position.set(...p);
      s.renderOrder = 6;
      group.add(s);
      return s;
    });
  const motes = Array.from({ length: high ? 16 : 7 }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dots, color: '#fff3d4', transparent: true, opacity: 0, depthWrite: false }));
    group.add(s);
    return { s, x: r(), y: r(), z: r(), o: r() };
  });
  const beam = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 1.5).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      map: dots,
      color: '#ffe9bd',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  beam.position.set(-0.55, 0.012, 0.5);
  beam.renderOrder = 2;
  group.add(beam);

  let out = 0,
    shut = 0,
    small = 0,
    sandy = 0,
    task = 0,
    held = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'meem', at: [0, 0, 0], turn: 0, pose: 'write' },
      { id: 'near', who: 'jui', at: [0.66, 0, 0], turn: 0, pose: 'write' },
      { id: 'by', who: 'tania', at: [1.95, 0, 1.0], turn: 242, pose: 'stand' },
      { id: 'far', who: 'nusrat', at: [-0.18, 0, -1.3], turn: 0, pose: 'write', extra: true },
      { id: 'farther', who: 'shihab', at: [0.78, 0, -1.3], turn: 0, pose: 'read', extra: true },
    ],
    light: { sun: '#fff0cf', sunAt: [-3.2, 3.2, 1.8], sunPower: 2.7, sky: '#cfe2ee', ground: '#9a8c72', fill: 1.0, air: 0.85 },
    shots: {
      wide: { target: [0.1, 1.02, 0.1], dir: [0.36, 0.2, 1], radius: 1.22, fov: 52, tall: [-0.14, 1.06, 0.2] },
      face: { target: [0, 1.05, 0.06], dir: [0.42, 0.03, 1], radius: 0.25, fov: 34 },
      body: { target: [0, 0.72, 0.16], dir: [0.5, 0.12, 1], radius: 0.58, fov: 42 },
      page: { target: [-0.37, 0.76, 0.42], dir: [0.2, 0.85, 0.75], radius: 0.36, fov: 42 },
      board: { target: [0.35, 1.56, 2.9], dir: [-0.14, 0.08, -1], radius: 1.05, fov: 50 },
      sky: { target: [-1.5, 1.7, 0.7], dir: [1, -0.12, 0.12], radius: 0.95, fov: 54 },
      window: { target: [-0.62, 1.2, 0.3], dir: [1, 0.12, 0.55], radius: 0.9, fov: 52, tall: [-0.6, 1.24, 0.34] },
      pair: { target: [0.34, 0.94, 0.08], dir: [-0.1, 0.14, 1], radius: 0.62, fov: 44 },
      near: { target: [0.66, 1.07, 0.06], dir: [-0.42, 0.03, 1], radius: 0.27, fov: 36 },
      by: { target: [1.93, 1.32, 0.98], dir: [-1, 0.04, -0.4], radius: 0.4, fov: 44 },
      room: { target: [0.3, 1.0, -0.4], dir: [-0.25, 0.24, 1], radius: 1.35, fov: 52, tall: [0.3, 1.0, -0.4] },
      ceiling: { target: [0.4, 2.2, 0.3], dir: [-0.3, -0.42, 1], radius: 0.75, fov: 50 },
      touch: { target: [-0.42, 0.88, 0.4], dir: [0.42, 0.6, 1], radius: 0.76, fov: 48, tall: [-0.5, 0.9, 0.4] },
    },
    marks: {
      pata: [X0 + 0.05, 1.18, 0.0],
      slip: [-0.37, TOP + 0.04, 0.48],
      ghori: [GLASS[0], TOP + 0.12, GLASS[2]],
      duster: [0.33, TOP + 0.05, 0.6],
      kite: [-0.46, 1.0, 0.52],
      page: [-0.37, TOP + 0.03, 0.45],
      pakha: CALLS[0]!,
      bird: CALLS[1]!,
      bell: CALLS[2]!,
      box: CALLS[3]!,
      near: [0.66, 0.96, 0.12],
      lap: [0, 0.6, 0.26],
      'hot-feet': [0.05, 0.08, 0.42],
      'hot-hand': [-0.38, 0.7, 0.33],
      'hot-chest': [0, 0.8, 0.14],
    },
    update(t, dt, moving, stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.85 * u.uDim.value,
        T = moving ? t : 1.4,
        holds = s.poses.hero === 'hold';
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      // A thing that helps stays undone while its question is asked. When all are done she holds the string herself.
      const done = (id: string) => (s.touch.length > 0 ? !s.touch.includes(id) : s.glow.includes(id) || holds);
      shut = to(shut, done('pata') ? 1 : 0, 1.6);
      small = to(small, done('slip') ? 1 : 0, 2.2);
      task = to(task, done('duster') ? 1 : 0, 2.2);
      held = to(held, holds ? 1 : 0, 2);
      sandy = done('ghori') ? (still ? 0.4 : Math.min(1, sandy + (moving ? dt / 26 : 0))) : to(sandy, 0, 3);
      const asked = s.touch.length > 0 ? 0.3 + 0.7 * Math.min(1, s.touch.length / 4) : 1;
      out = to(out, THREE.MathUtils.clamp(stretch * asked, 0, 1), 1.1);

      near.rotation.y = -1.9 * (1 - shut) - 0.05 - 0.02 * Math.sin(T * 0.8) * (1 - shut);
      slip.position.set(-0.72 + 0.35 * small, TOP + 0.02 + 0.05 * Math.sin(Math.PI * small), 0.6 - 0.1 * small);
      slip.rotation.y = 0.5 * (1 - small) + 0.07;
      slip.visible = small > 0.02;
      const low = 0.062 * sandy,
        high2 = 0.062 * (1 - sandy);
      sand[0]!.position.y = 0.004;
      sand[0]!.scale.y = Math.max(0.001, low);
      sand[1]!.position.y = 0.134;
      sand[1]!.scale.y = Math.max(0.001, high2 * 0.92);
      fall.visible = sandy > 0.01 && sandy < 0.99;
      duster.position.set(0.4 - 0.07 * task, TOP + 0.09 * Math.sin(Math.PI * task), 0.6);
      duster.rotation.y = 0.5 - 0.6 * task;

      // The string runs from her hands to wherever the kite has gone.
      const away = out;
      way.getPoint(THREE.MathUtils.clamp(away * (1 + 0.012 * Math.sin(T * 0.6)), 0, 1), at);
      const sway = 0.02 + 0.22 * away;
      kite.position.set(at.x + sway * 0.4 * Math.sin(T * 0.5), at.y + sway * Math.sin(T * 0.83 + 1), at.z + sway * Math.sin(T * 0.61));
      kite.rotation.set(
        -0.12 + 0.1 * Math.sin(T * 0.9),
        0.35 + 0.75 * away + 0.16 * Math.sin(T * 0.7),
        0.1 + (0.08 + 0.4 * away) * Math.sin(T * (0.8 + 0.5 * away)),
      );
      kite.scale.setScalar(1 + 2.4 * smooth(0.45, 1, away));
      hand.set(-0.2 + 0.2 * held, TOP + 0.035 + 0.03 * held, 0.52 - 0.24 * held);
      reel.position.copy(hand);
      reel.rotation.set(-T * 2.4 * smooth(0.3, 0.9, away) * (moving ? 1 : 0), 0.35 * (1 - held), 0);
      const sag = 0.05 + 0.5 * smooth(0.2, 1, away);
      a.copy(hand);
      for (let i = 0; i < N; i++) {
        const f = (i + 1) / N;
        b.lerpVectors(hand, kite.position, f);
        b.y -= sag * Math.sin(Math.PI * f) * (0.8 + 0.2 * Math.sin(T * 0.7 + f * 4));
        d.subVectors(b, a);
        const w = 0.0014 + 0.0045 * f * away;
        o.position.addVectors(a, b).multiplyScalar(0.5);
        o.quaternion.setFromUnitVectors(up, d.clone().normalize());
        o.scale.set(w, d.length() * 1.02, w);
        o.updateMatrix();
        line.setMatrixAt(i, o.matrix);
        a.copy(b);
      }
      line.instanceMatrix.needsUpdate = true;

      // Chalk and ink follow the kite.
      chalk.set(0.75 * smooth(0.25, 1, away), T, dim);
      ink.set(smooth(0.2, 1, away) * (1 - 0.75 * small), T, dim);

      // The fan turns, the flag moves, the sparrow hops. Each pulls a little harder when the kite is loose.
      fan.rotation.y = moving ? t * 2.3 : 0.4;
      flag.rotation.y = 0.35 + 0.22 * Math.sin(T * 0.8);
      cloth.rotation.y = 0.12 * Math.sin(T * 1.3);
      const hop = s.glow.includes('bird') || out > 0.4 ? Math.max(0, Math.sin(T * 1.9)) ** 3 : 0;
      bird.position.set(X0 + 0.02, W.y0 + 0.072 + 0.05 * hop, 0.42 + 0.05 * Math.sin(T * 0.37));
      bird.rotation.y = 1.3 + 0.7 * Math.sin(T * 0.53);
      bell.rotation.z = (s.glow.includes('bell') ? 0.16 : 0.02) * Math.sin(T * 2.6);
      pulls.forEach((p, i) => {
        const named = s.glow.includes(['pakha', 'bird', 'bell', 'box'][i]!),
          swell = 0.5 + 0.5 * Math.sin(T * 1.1 + i * 1.57),
          on = (named ? 0.7 : 0) + 0.5 * smooth(0.35, 0.95, out) * swell;
        p.scale.setScalar((i === 0 ? 0.9 : 0.36) * (0.85 + 0.2 * swell));
        p.material.opacity = Math.min(0.75, on) * dim;
      });
      motes.forEach(({ s: x, ...c }) => {
        const f = (T * 0.03 + c.o) % 1;
        x.position.set(X0 + 0.15 + c.x * 1.3, 0.5 + ((c.y + f) % 1) * 1.3, -0.4 + c.z * 1.5);
        x.scale.setScalar(0.012 + 0.01 * c.o);
        x.material.opacity = 0.35 * Math.sin(Math.PI * f) * (1 - 0.5 * shut) * dim;
      });
      beam.material.opacity = 0.3 * (1 - 0.55 * shut) * dim;
    },
  };
};

/** A picture cut into small tiles that can drift apart and come home again: what stands on the board and on the page when the mind has gone. */
function loose(map: THREE.Texture, w: number, h: number, nx: number, ny: number, spread: number, r: () => number) {
  const g = new THREE.PlaneGeometry(w, h, nx, ny).toNonIndexed(),
    pos = g.attributes.position!,
    n = pos.count,
    mid = new Float32Array(n * 3),
    rnd = new Float32Array(n * 3);
  for (let i = 0; i < n; i += 6) {
    let x = 0,
      y = 0;
    for (let j = 0; j < 6; j++) {
      x += pos.getX(i + j) / 6;
      y += pos.getY(i + j) / 6;
    }
    const c = [r() - 0.5, r() - 0.5, r()];
    for (let j = 0; j < 6; j++) {
      mid.set([x, y, 0], (i + j) * 3);
      rnd.set(c, (i + j) * 3);
    }
  }
  g.setAttribute('mid', new THREE.BufferAttribute(mid, 3));
  g.setAttribute('rnd', new THREE.BufferAttribute(rnd, 3));
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { uMap: { value: map }, uFar: { value: 0 }, uT: { value: 0 }, uShow: { value: 1 }, uSpread: { value: spread } },
    vertexShader: `attribute vec3 mid, rnd; uniform float uFar, uT, uSpread; varying vec2 vUv; varying float vA;
      void main(){
        vUv = uv; float q = smoothstep(rnd.z * .45, 1., uFar), a = q * (rnd.x * 2.2 + .18 * sin(uT * .6 + rnd.y * 6.)); vec3 e = position - mid;
        e.xy = mat2(cos(a), sin(a), -sin(a), cos(a)) * e.xy;
        vec3 p = mid + e * (1. - .2 * q) + q * uSpread * vec3(rnd.x + .08 * sin(uT * .5 + rnd.y * 9.), rnd.y + .1 * sin(uT * .43 + rnd.x * 9.), .08 + .5 * rnd.z);
        vA = 1. - .35 * q; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
      }`,
    fragmentShader: `uniform sampler2D uMap; uniform float uShow; varying vec2 vUv; varying float vA;
      void main(){ vec4 c = texture2D(uMap, vUv); gl_FragColor = vec4(c.rgb * uShow, c.a * vA);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(g, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 3;
  return {
    mesh,
    set(far: number, t: number, show: number) {
      mat.uniforms.uFar!.value = far;
      mat.uniforms.uT!.value = t;
      mat.uniforms.uShow!.value = show;
    },
  };
}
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
/** Today's lesson in chalk: a heading, a river from the hills to the sea, a boat, three short lines. */
function chalked() {
  const { c, g } = canvas(1024, 502);
  g.strokeStyle = g.fillStyle = 'rgba(240,238,224,.92)';
  g.lineCap = g.lineJoin = 'round';
  g.lineWidth = 5;
  g.font = '600 62px "Noto Sans Bengali Variable", "Noto Sans Bengali", sans-serif';
  g.textBaseline = 'middle';
  g.fillText('আমাদের নদী', 60, 66);
  g.beginPath();
  g.moveTo(58, 112);
  g.lineTo(390, 108);
  g.stroke();
  g.font = '500 42px "Noto Sans Bengali Variable", "Noto Sans Bengali", sans-serif';
  ['১। উৎস', '২। গতিপথ', '৩। মোহনা'].forEach((x, i) => g.fillText(x, 72, 186 + i * 84));
  g.beginPath();
  g.moveTo(470, 190);
  for (const [x, y] of [
    [530, 80],
    [580, 160],
    [640, 60],
    [720, 180],
  ] as const)
    g.lineTo(x, y);
  g.stroke();
  g.strokeStyle = 'rgba(150,205,235,.92)';
  for (const o of [0, 34]) {
    g.beginPath();
    g.moveTo(620 + o, 180);
    g.bezierCurveTo(540 + o, 260, 800 + o, 280, 720 + o, 360);
    g.bezierCurveTo(680 + o, 410, 800 + o, 430, 850 + o, 470);
    g.stroke();
  }
  g.strokeStyle = 'rgba(247,214,130,.92)';
  g.beginPath();
  g.moveTo(800, 270);
  g.quadraticCurveTo(850, 310, 910, 270);
  g.lineTo(800, 270);
  g.moveTo(850, 270);
  g.lineTo(850, 200);
  g.lineTo(896, 252);
  g.lineTo(850, 252);
  g.stroke();
  return texture(c);
}
/** Her own hand: joined strokes that stop half way, a bird drawn in the margin. Not meant to be read. */
function written() {
  const { c, g } = canvas(360, 500),
    r = seeded(41);
  g.strokeStyle = '#2b4583';
  g.lineWidth = 2.6;
  g.lineCap = g.lineJoin = 'round';
  for (let i = 0; i < 12; i++) {
    const y = 50 + i * 26;
    let x = 44;
    while (x < (i % 3 === 2 ? 150 : 296)) {
      const w = 16 + r() * 30;
      g.beginPath();
      g.moveTo(x, y - 12);
      g.lineTo(x + w, y - 12);
      for (let q = 4; q < w; q += 8) {
        g.moveTo(x + q, y - 12);
        g.quadraticCurveTo(x + q + 5 * (r() - 0.3), y - 5, x + q - 2 + r() * 4, y - 1 - r() * 3);
      }
      g.stroke();
      x += w + 9;
    }
  }
  g.strokeStyle = '#b8503f';
  g.beginPath();
  g.moveTo(210, 420);
  g.quadraticCurveTo(240, 380, 280, 410);
  g.lineTo(306, 402);
  g.lineTo(282, 426);
  g.quadraticCurveTo(250, 456, 210, 420);
  g.moveTo(236, 416);
  g.lineTo(262, 434);
  g.stroke();
  return texture(c);
}
