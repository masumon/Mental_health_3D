import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, seeded, smooth, type P3 } from '../kit';
import { softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';

const X0 = -1.5,
  X1 = 2.25,
  Z0 = -0.98,
  Z1 = 2.75,
  H = 2.7,
  WOOD = '#80593b';
/** Height of the table top, and the middle of the wall the page turns into. */
const TOP = 0.672,
  MID = 0.42;

/** A boy's corner in a small-town house, the night before the exam: a bed to sit on, a table at his right hand, and one blank page that can grow into a wall. */
export const porar: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    shell = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal'),
    r = seeded(16);
  const grain = (p: THREE.Vector3) => mix(WOOD, '#a37a52', 0.5 + 0.5 * Math.sin(p.z * 44 + Math.sin(p.x * 5) * 2));

  // Pale green lime wash, worn at shoulder height, warm near the lamp.
  const paint = (p: THREE.Vector3) =>
    mix(
      p.y < 0.95 ? '#6f9488' : '#c9d3bf',
      p.y < 0.95 ? '#5e8177' : '#b2bfa9',
      0.5 + 0.5 * Math.sin(p.x * 2.1 + p.y * 2.7) * Math.cos(p.z * 1.8),
    ).lerp(new THREE.Color('#ffc885'), 0.42 * smooth(1.3, 0.1, Math.hypot(p.x + 1, p.y - 1.1, (p.z - 0.4) * 0.8)));
  const wall = (w: number, h: number, at: P3, turn: number) =>
    shell.add(new THREE.PlaneGeometry(w, h, Math.max(2, Math.round(w * 12)), Math.max(2, Math.round(h * 12))), paint, {
      at,
      turn: [0, turn, 0],
      of: 'plaster',
    });
  shell.add(
    new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 20, 20).rotateX(-Math.PI / 2),
    (p) => mix('#8c6f5c', '#70574a', 0.4 + 0.35 * Math.sin(p.x * 2.4) * Math.sin(p.z * 2.1)),
    { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2], of: 'floor' },
  );
  shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(Math.PI / 2), '#a99f88', { at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2] });
  wall(Z1 - Z0, H, [X0, H / 2, (Z0 + Z1) / 2], 90);
  wall(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z1], 180);
  // A window over the bed, with bars; the neighbours' lit window stands beyond it.
  const a0 = 0.45,
    a1 = 1.35,
    b0 = 1.1,
    b1 = 1.98,
    am = (a0 + a1) / 2,
    bm = (b0 + b1) / 2;
  wall(a0 - X0, H, [(X0 + a0) / 2, H / 2, Z0], 0);
  wall(X1 - a1, H, [(a1 + X1) / 2, H / 2, Z0], 0);
  wall(a1 - a0, b0, [am, b0 / 2, Z0], 0);
  wall(a1 - a0, H - b1, [am, (H + b1) / 2, Z0], 0);
  for (const y of [b0, b1]) shell.box([a1 - a0 + 0.08, 0.05, 0.08], WOOD, { at: [am, y, Z0] });
  for (const x of [a0, am, a1]) shell.box([0.05, b1 - b0, 0.06], WOOD, { at: [x, bm, Z0] });
  for (let i = 1; i < 8; i++) shell.rod([a0 + (i * (a1 - a0)) / 8, b0, Z0], [a0 + (i * (a1 - a0)) / 8, b1, Z0], 0.007, '#6b7270');
  // The door to the rest of the house stands open; a light burns there.
  const d0 = 0.72,
    d1 = 1.55,
    dh = 2.02,
    dm = (d0 + d1) / 2;
  wall(d0 - Z0, H, [X1, H / 2, (Z0 + d0) / 2], -90);
  wall(Z1 - d1, H, [X1, H / 2, (d1 + Z1) / 2], -90);
  wall(d1 - d0, H - dh, [X1, (H + dh) / 2, dm], -90);
  for (const z of [d0, d1]) shell.box([0.1, dh, 0.07], WOOD, { at: [X1, dh / 2, z] });
  shell.box([0.1, 0.07, d1 - d0 + 0.07], WOOD, { at: [X1, dh, dm] });
  shell.box([0.04, dh - 0.04, d1 - d0 - 0.06], (p) => mix('#4f7772', '#628a83', 0.5 + 0.5 * Math.sin(p.y * 22)), {
    at: [X1 + 0.36, dh / 2, d1 + 0.12],
    turn: [0, 68, 0],
  });
  shell.add(new THREE.PlaneGeometry(1.6, 2.3), '#d9a866', { at: [X1 + 0.95, 1.1, dm], turn: [0, -90, 0] });
  shell.add(new THREE.PlaneGeometry(0.95, 1.7).rotateX(-Math.PI / 2), '#8a6d59', { at: [X1 + 0.47, 0, dm] });

  // The bed he sits on, a printed sheet, a pillow, a folded quilt.
  k.box([2.5, 0.05, 0.9], grain, { at: [0.35, 0.29, -0.42] });
  for (const x of [-0.84, 1.54]) for (const z of [-0.82, -0.02]) k.box([0.06, 0.3, 0.06], WOOD, { at: [x, 0.15, z] });
  k.soft(
    [2.44, 0.09, 0.88],
    0.035,
    (p) => {
      const s = Math.sin(p.x * 17) * Math.sin(p.z * 17);
      return s > 0.55
        ? new THREE.Color('#c96a52')
        : s < -0.6
          ? new THREE.Color('#e3c27c')
          : mix('#d9dcc8', '#c3cbb8', 0.5 + 0.5 * Math.sin(p.x * 3));
    },
    { at: [0.35, 0.352, -0.42] },
  );
  k.soft([0.36, 0.12, 0.54], 0.055, '#e9e0ca', { at: [1.32, 0.45, -0.5], turn: [0, 5, 0] });
  k.soft([0.46, 0.09, 0.4], 0.04, (p) => (Math.floor(p.x * 20) % 2 ? new THREE.Color('#5f7fa3') : new THREE.Color('#d8c08a')), {
    at: [-0.6, 0.44, -0.62],
    turn: [0, -8, 0],
  });
  // His football and sandals wait below, his school shirt on a peg.
  k.ball(
    0.105,
    (_, n) => (Math.sin(n.x * 9) * Math.sin(n.y * 9) * Math.sin(n.z * 9) > 0.32 ? new THREE.Color('#3a3c40') : new THREE.Color('#e4ddcc')),
    { at: [0.98, 0.105, 0.18] },
  );
  for (const [x, a] of [
    [0.5, 10],
    [0.62, -6],
  ] as const)
    k.soft([0.08, 0.028, 0.23], 0.012, '#5a3f31', { at: [x, 0.015, 0.62], turn: [0, a, 0] });
  const shirt: P3[][] = [];
  for (let i = 0; i <= 9; i++)
    shirt.push(
      Array.from(
        { length: 11 },
        (_, j) =>
          [1.85 + (j / 10 - 0.5) * (0.42 - 0.05 * Math.cos(i)), 1.86 - i * 0.068, Z0 + 0.06 + 0.018 * Math.sin(j * 1.4 + i * 0.4)] as P3,
      ),
    );
  k.sheet(shirt, '#eef0ec');
  k.rod([1.85, 1.9, Z0], [1.85, 1.88, Z0 + 0.08], 0.012, WOOD);

  // The table at his right hand.
  k.soft(
    [0.74, 0.035, 0.6],
    0.008,
    (p) => grain(p).lerp(new THREE.Color('#ffd79a'), 0.5 * smooth(0.5, 0.05, Math.hypot(p.x + 0.8, p.z - 0.42))),
    { at: [-0.7, 0.655, 0.46] },
  );
  for (const x of [-1.03, -0.37]) for (const z of [0.2, 0.72]) k.box([0.04, 0.64, 0.04], WOOD, { at: [x, 0.32, z] });
  // Guide books on a shelf above, a jar of pens, a glass of water.
  k.box([0.2, 0.025, 0.95], grain, { at: [X0 + 0.1, 1.42, 1.65] });
  let z = 1.24;
  for (let i = 0; i < 13; i++) {
    const w = 0.028 + r() * 0.03,
      h = 0.2 + r() * 0.07;
    k.box([0.15, h, w], ['#b9584a', '#4f7f8c', '#d8a94f', '#6d8a5a', '#7a5a86', '#e0d5bb'][i % 6]!, {
      at: [X0 + 0.1, 1.435 + h / 2, z + w / 2],
      turn: [i === 12 ? 12 : 0, 0, 0],
    });
    z += w + 0.003;
  }
  m.turned(
    [
      [0, 0],
      [0.03, 0],
      [0.034, 0.1],
      [0.031, 0.1],
      [0.027, 0.006],
    ],
    '#a9c0c2',
    { at: [-0.98, TOP, 0.68] },
  );
  m.turned(
    [
      [0, 0],
      [0.065, 0],
      [0.065, 0.014],
      [0.01, 0.02],
    ],
    '#3f5d63',
    { at: [-0.95, TOP, 0.24] },
  ).pipe(
    [
      [-0.95, 0.69, 0.24],
      [-0.99, 0.86, 0.24],
      [-0.95, 1.0, 0.27],
      [-0.85, 1.03, 0.31],
    ],
    0.007,
    '#5c6f72',
    14,
  );
  k.turned(
    [
      [0.022, 0.06],
      [0.03, 0.05],
      [0.085, -0.03],
      [0.082, -0.03],
      [0.026, 0.045],
    ],
    '#4f8f7c',
    { at: [-0.84, 1.01, 0.31], turn: [0, 0, 18] },
  );
  // A tiffin box and a water jug by the wall; a mat where his small brother plays by day.
  m.turned(
    [
      [0, 0],
      [0.085, 0],
      [0.095, 0.03],
      [0.095, 0.2],
      [0.05, 0.25],
      [0.045, 0.3],
      [0.06, 0.31],
    ],
    '#b8bfbb',
    { at: [-1.2, 0, 1.25] },
  );
  k.sheet(
    [0, 1].map((i) => Array.from({ length: 12 }, (_, j) => [0.2 + j * 0.12, 0.006, 1.15 + i * 0.85] as P3)),
    (p) => (Math.floor((p.x + 5) * 11) % 2 ? new THREE.Color('#8f5a49') : new THREE.Color('#c9a46b')),
  );

  const mat = placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide });
  const walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide })),
    things = new THREE.Mesh(k.merge(), mat),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.35, metalness: 0.45, grain: 0 }));
  for (const x of [walls, things, metal]) {
    x.castShadow = x !== walls;
    x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }
  const plan = board('কাল পরীক্ষা', 0.44, 0.15, '#7d2f28', '#f0e7cf', u);
  plan.position.set(X0 + 0.012, 1.86, 1.65);
  plan.rotation.y = Math.PI / 2;
  group.add(plan);

  // Night, and the window of the house next door.
  const dome = sky(u, { top: '#13203c', low: '#454a70', glow: '#7d6450', sun: new THREE.Vector3(0.5, 0.05, -1), cloud: 0.35 });
  const next = new Kit(high);
  next
    .box([5, 3.4, 0.2], '#4b4a5c', { at: [1.6, 1.2, -5.2] })
    .box([0.8, 0.9, 0.04], '#ffcf87', { at: [1.35, 1.75, -5.08] })
    .box([0.04, 0.9, 0.06], '#4b3f38', { at: [1.35, 1.75, -5.06] });
  const house = new THREE.Mesh(next.merge(), placeMaterial(u, { grain: 0.04 }));
  house.frustumCulled = false;
  group.add(dome, house);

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
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 8), new THREE.MeshBasicMaterial({ color: '#ffe9b8' }));
  bulb.position.set(-0.835, 0.99, 0.31);
  group.add(bulb);
  const halo = glowing('#ffc676', 0.8),
    moon = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 1.1).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({
        map: dots,
        color: '#8fb2ff',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
  halo.position.set(-0.82, 0.96, 0.32);
  moon.position.set(0.55, 0.425, -0.4);
  moon.renderOrder = 5;
  group.add(moon);

  // The page. It lies under his hand; as fear grows it stands up behind the table and becomes a wall with nothing on it.
  const leaf = new THREE.Group(),
    flat = () => new THREE.PlaneGeometry(1, 1, 12, 12).rotateY(Math.PI / 2).translate(0, 0.5, 0);
  const paper = new THREE.Mesh(
    flat(),
    new THREE.MeshStandardMaterial({ map: ruled(), roughness: 0.92, side: THREE.DoubleSide, emissive: '#fff4dc', emissiveIntensity: 0 }),
  );
  const ink = new THREE.Mesh(
    flat(),
    new THREE.MeshStandardMaterial({
      map: written(),
      roughness: 1,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
  );
  ink.position.x = 0.002;
  paper.castShadow = true;
  paper.receiveShadow = true;
  paper.frustumCulled = ink.frustumCulled = false;
  leaf.add(paper, ink);
  group.add(leaf);
  // What he knows, let loose: small marks of ink that hang in the air, out of reach, and go home when he breathes out.
  const n = high ? 90 : 48,
    bits = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.05, 0.016),
      new THREE.MeshBasicMaterial({ color: '#31456f', transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }),
      n,
    ),
    o = new THREE.Object3D();
  const lost = Array.from({ length: n }, () => ({
    y: r(),
    z: r(),
    far: 0.2 + r() * 0.85,
    up: (r() - 0.5) * 0.5,
    s: r() * 6.28,
    late: r() * 0.35,
  }));
  bits.frustumCulled = false;
  bits.renderOrder = 7;
  group.add(bits);

  // Doors cut into the page. Behind each one a road goes on.
  const roads = new THREE.Group(),
    scene = pictures(),
    flaps: THREE.Group[] = [],
    sills: THREE.Mesh[] = [];
  [
    [-0.72, 1.12],
    [-0.24, 1.5],
    [0.24, 1.12],
    [0.72, 1.5],
  ].forEach(([dz, y], i) => {
    const w = 0.36,
      h = 0.56,
      g = new THREE.PlaneGeometry(w, h),
      uv = g.attributes.uv!;
    for (let q = 0; q < uv.count; q++) uv.setX(q, (uv.getX(q) + i) / 4);
    const pic = new THREE.Mesh(g.rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ map: scene, transparent: true }));
    pic.position.set(0.012, y!, dz!);
    sills.push(pic);
    const flap = new THREE.Group(),
      sheet = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h).rotateY(Math.PI / 2).translate(0, 0, -w / 2),
        new THREE.MeshStandardMaterial({ color: '#f7f0de', roughness: 0.95, side: THREE.DoubleSide }),
      );
    sheet.castShadow = true;
    flap.add(sheet);
    flap.position.set(0.02, y!, dz! + w / 2);
    flaps.push(flap);
    roads.add(pic, flap);
  });
  group.add(roads);

  // The three things that end the evening: the book, the clear pouch with pen and admit card, the lamp.
  const book = new THREE.Group(),
    cover = new THREE.Group(),
    bk = new Kit(high),
    ck = new Kit(high);
  bk.box([0.16, 0.006, 0.23], '#4f7f8c', { at: [0, 0.003, 0] }).box([0.152, 0.018, 0.222], '#efe7d2', { at: [0, 0.015, 0] });
  for (let i = 0; i < 9; i++)
    bk.box([0.11 - (i % 4 === 3 ? 0.04 : 0), 0.001, 0.003], '#8a8478', { at: [0.005, 0.0246, -0.09 + i * 0.021] });
  ck.box([0.16, 0.006, 0.23], '#4f7f8c', { at: [-0.08, 0.003, 0] }).box([0.152, 0.012, 0.222], '#efe7d2', { at: [-0.08, 0.012, 0] });
  const lower = new THREE.Mesh(bk.merge(), mat),
    upper = new THREE.Mesh(ck.merge(), mat);
  cover.add(upper);
  cover.position.set(-0.08, 0.012, 0);
  book.add(lower, cover);
  book.position.set(-0.8, TOP, 0.6);
  book.rotation.y = 0.18;
  group.add(book);
  const pouch = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.012, 0.13),
    new THREE.MeshStandardMaterial({ color: '#cfe6ee', transparent: true, opacity: 0.42, roughness: 0.15 }),
  );
  pouch.position.set(-0.5, TOP + 0.007, 0.65);
  pouch.renderOrder = 4;
  const zip = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.014, 0.008),
    new THREE.MeshStandardMaterial({ color: '#d9563f', roughness: 0.6 }),
  );
  zip.position.set(-0.5, TOP + 0.007, 0.583);
  group.add(pouch, zip);
  const pk = new Kit(high);
  pk.rod([-0.075, 0, 0], [0.06, 0, 0], 0.0045, '#2f5fa0').rod([0.06, 0, 0], [0.078, 0, 0], 0.0042, '#e4e0d4', 0.001);
  const pen = new THREE.Mesh(pk.merge(), mat),
    ak = new Kit(high);
  ak.box([0.15, 0.0015, 0.1], '#f3e3b6').box([0.034, 0.001, 0.042], '#7e8fb0', { at: [0.05, 0.001, -0.018] });
  for (let i = 0; i < 4; i++) ak.box([0.075, 0.001, 0.004], '#7c7466', { at: [-0.025, 0.001, -0.03 + i * 0.017] });
  const card = new THREE.Mesh(ak.merge(), mat);
  group.add(pen, card);

  // Father's plate: rice, dal, an egg cut in half. It comes when he comes.
  const plate = new THREE.Group(),
    fk = new Kit(high),
    sk = new Kit(high).of('metal');
  sk.turned(
    [
      [0, 0],
      [0.09, 0],
      [0.12, 0.018],
      [0.118, 0.021],
      [0.088, 0.005],
      [0, 0.005],
    ],
    '#c4cbc8',
  );
  fk.ball(0.062, (p) => mix('#f6f1e2', '#e6dcc2', 0.5 + 0.5 * Math.sin(p.x * 210) * Math.sin(p.z * 190)), {
    at: [-0.02, 0.012, 0],
    scale: [1, 0.5, 0.9],
  })
    .turned(
      [
        [0, 0.004],
        [0.034, 0.006],
        [0.036, 0.012],
        [0, 0.013],
      ],
      '#d9a033',
      { at: [0.05, 0.004, 0.03] },
    )
    .ball(0.018, '#fbf7ea', { at: [0.045, 0.014, -0.035], scale: [1.2, 0.6, 0.9] })
    .ball(0.009, '#eaa63a', { at: [0.045, 0.021, -0.035], scale: [1.1, 0.5, 1] });
  plate.add(new THREE.Mesh(sk.merge(), placeMaterial(u, { roughness: 0.3, metalness: 0.5, grain: 0 })), new THREE.Mesh(fk.merge(), mat));
  plate.position.set(0.34, 0.402, 0.02);
  group.add(plate);
  const steam = [0, 1, 2].map(() => {
    const q = glowing('#fff3dd', 0.1);
    q.material.blending = THREE.NormalBlending;
    return q;
  });
  // A moth that keeps the lamp company.
  const wing = () =>
      new THREE.Mesh(
        new THREE.CircleGeometry(0.014, 6).translate(0.012, 0, 0).rotateX(-Math.PI / 2),
        new THREE.MeshStandardMaterial({ color: '#d9c7a0', roughness: 1, side: THREE.DoubleSide }),
      ),
    moth = new THREE.Group(),
    wings = [wing(), wing()];
  wings[1]!.scale.x = -1;
  moth.add(...wings);
  group.add(moth);

  let open = 0,
    shut = 0,
    packed = 0,
    night = 0,
    served = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'arko', at: [0, 0, 0], turn: 0, pose: 'write' },
      { id: 'near', who: 'karim', at: [0.68, 0, 0.02], turn: -10, pose: 'toRight' },
      { id: 'by', who: 'khala', at: [1.86, 0, 1.16], turn: 238, pose: 'stand' },
    ],
    light: { sun: '#ffd49a', sunAt: [-2.5, 2.5, 2.5], sunPower: 2.1, sky: '#8aa0cc', ground: '#5b4a4c', fill: 1.05, air: 0.5 },
    shots: {
      wide: { target: [-0.2, 1.02, 0.2], dir: [0.82, 0.2, 1], radius: 1.12, fov: 52, tall: [-0.22, 1.04, 0.22] },
      page: { target: [-0.6, 1.28, 0.36], dir: [1, 0.05, 0.36], radius: 1.12, fov: 58, tall: [-0.5, 1.28, 0.3] },
      face: { target: [0, 1.09, 0.06], dir: [0.45, 0.03, 1], radius: 0.25, fov: 34 },
      chest: { target: [0, 0.88, 0.06], dir: [0.4, 0.08, 1], radius: 0.33, fov: 36 },
      desk: { target: [-0.56, 0.76, 0.42], dir: [0.72, 0.72, 0.8], radius: 0.4, fov: 42 },
      hand: { target: [-0.42, 0.74, 0.34], dir: [0.8, 0.5, 0.75], radius: 0.24, fov: 38 },
      touch: { target: [-0.64, 0.84, 0.46], dir: [0.62, 0.72, 0.95], radius: 0.5, fov: 44, tall: [-0.68, 0.72, 0.46] },
      pair: { target: [0.33, 0.9, 0.05], dir: [-0.05, 0.12, 1], radius: 0.62, fov: 44 },
      near: { target: [0.68, 1.16, 0.08], dir: [-0.4, 0.03, 1], radius: 0.27, fov: 36 },
      plate: { target: [0.34, 0.5, 0.04], dir: [-0.1, 0.8, 1], radius: 0.3, fov: 42 },
      by: { target: [1.84, 1.32, 1.14], dir: [-1, 0.03, -0.35], radius: 0.42, fov: 44 },
      window: { target: [am, bm, Z0], dir: [-0.25, 0.02, 1], radius: 0.75, fov: 48 },
    },
    marks: {
      book: [-0.8, TOP + 0.05, 0.6],
      pouch: [-0.5, TOP + 0.03, 0.65],
      lamp: [-0.84, 0.99, 0.31],
      rice: [0.34, 0.45, 0.02],
      paths: [-1.05, 1.3, MID],
      page: [-0.52, TOP + 0.02, 0.36],
      lap: [0, 0.62, 0.28],
      near: [0.68, 0.98, 0.12],
    },
    update(t, dt, moving, stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.85 * u.uDim.value,
        on = (id: string) => s.glow.includes(id);
      const ready = (id: string) => on(id) || (s.touch.length > 0 ? !s.touch.includes(id) : stretch < 0.05 && s.poses.hero === 'notice');
      const clock = moving ? t : 1;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;

      // First it lifts, then it grows; at the end it leans over him a little.
      const up = smooth(0.12, 0.6, stretch),
        grow = smooth(0.2, 1, stretch);
      leaf.position.set(-0.4 - 0.66 * up, TOP + 0.003, 0.36 + (MID - 0.36) * grow);
      leaf.rotation.z = (Math.PI / 2) * (1 - up) - 0.07 * grow - 0.012 * Math.sin(clock * 0.7) * grow;
      const w = 0.2 + 1.9 * grow,
        h = 0.27 + 1.6 * grow;
      paper.scale.set(1, h, w);
      ink.scale.set(1, h, w);
      (paper.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.16 * grow * dim;
      const writing = ink.material as THREE.MeshStandardMaterial;
      writing.opacity = 1 - smooth(0.15, 0.6, stretch);
      ink.visible = writing.opacity > 0.02;
      const away = smooth(0.15, 0.75, stretch);
      bits.visible = away > 0.01;
      if (bits.visible) {
        lost.forEach((b, i) => {
          const q = THREE.MathUtils.clamp((away - b.late) / (1 - b.late), 0, 1),
            e = q * q * (3 - 2 * q);
          o.position.set(
            leaf.position.x + 0.02 + b.far * 0.85 * e + 0.02 * Math.sin(clock * 0.5 + b.s),
            TOP + 0.05 + b.y * h * 0.92 + (b.up + 0.03 * Math.sin(clock * 0.8 + b.s)) * e,
            MID + (b.z - 0.5) * w * 0.94,
          );
          o.rotation.set(
            0.6 * e * Math.sin(clock * 0.4 + b.s),
            Math.PI / 2 + 1.1 * e * Math.sin(b.s),
            0.8 * e * Math.sin(b.s * 3 + clock * 0.3),
          );
          o.scale.setScalar(Math.sin(Math.PI * Math.min(1, q * 1.6 + 0.001) * 0.62));
          o.updateMatrix();
          bits.setMatrixAt(i, o.matrix);
        });
        bits.instanceMatrix.needsUpdate = true;
        (bits.material as THREE.MeshBasicMaterial).opacity = 0.85 * dim;
      }
      open = to(open, on('paths') ? 1 : 0, 1.3);
      roads.visible = open > 0.01;
      roads.position.set(leaf.position.x + 0.03, 0, MID);
      flaps.forEach((f, i) => {
        const q = smooth(i * 0.16, 0.5 + i * 0.16, open);
        f.rotation.y = 2.15 * q + 0.03 * Math.sin(clock * 0.8 + i) * q;
        f.visible = q > 0.004;
        const pic = sills[i]!.material as THREE.MeshBasicMaterial;
        pic.opacity = Math.min(1, q * 2.5);
        pic.color.setScalar(dim);
      });

      // The evening is put away: one thing after another.
      shut = to(shut, ready('book') ? 1 : 0, 2.2);
      cover.rotation.z = -Math.PI * shut;
      cover.position.y = 0.012 + 0.014 * shut;
      packed = to(packed, ready('pouch') ? 1 : 0, 2.2);
      const hop = 0.07 * Math.sin(Math.PI * packed);
      pen.position.set(-0.66 + 0.15 * packed, TOP + 0.006 + hop, 0.5 + 0.17 * packed);
      pen.rotation.y = 0.9 * (1 - packed);
      card.position.set(-0.64 + 0.14 * packed, TOP + 0.003 + hop * 0.8, 0.3 + 0.345 * packed);
      card.rotation.y = -0.35 * (1 - packed);
      night = to(night, ready('lamp') ? 1 : 0, 1.8);
      (bulb.material as THREE.MeshBasicMaterial).color.set('#ffe9b8').multiplyScalar((1 - 0.86 * night) * dim);
      halo.material.opacity = (0.5 + 0.02 * Math.sin(clock * 1.3)) * (1 - 0.9 * night) * dim;
      (moon.material as THREE.MeshBasicMaterial).opacity = (0.12 + 0.3 * night) * dim;

      served = to(served, s.away.includes('near') ? 0 : 1, 3);
      plate.visible = served > 0.02;
      plate.scale.setScalar(Math.max(0.001, served));
      steam.forEach((q, i) => {
        const c = (clock * 0.16 + i / 3) % 1;
        q.position.set(0.32 + 0.015 * Math.sin(clock * 0.9 + i * 2), 0.45 + 0.16 * c, 0.02);
        q.scale.setScalar(0.05 + 0.08 * c);
        q.material.opacity = 0.16 * Math.sin(Math.PI * c) * served * dim;
      });
      moth.visible = night < 0.6;
      moth.position.set(-0.82 + 0.13 * Math.sin(clock * 1.1), 1.03 + 0.05 * Math.sin(clock * 1.9), 0.33 + 0.11 * Math.cos(clock * 1.3));
      moth.rotation.y = clock * 1.2;
      const flap = 0.7 * Math.sin(clock * 21);
      wings[0]!.rotation.z = flap;
      wings[1]!.rotation.z = -flap;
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
/** An exam script: rules, a red margin, nothing else. */
function ruled() {
  const { c, g } = canvas(384, 512);
  g.fillStyle = '#fdf8ea';
  g.fillRect(0, 0, 384, 512);
  g.strokeStyle = 'rgba(96,132,176,.5)';
  g.lineWidth = 1.4;
  for (let y = 58; y < 500; y += 22) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(384, y);
    g.stroke();
  }
  g.strokeStyle = 'rgba(200,86,72,.65)';
  g.beginPath();
  g.moveTo(56, 0);
  g.lineTo(56, 512);
  g.stroke();
  return texture(c);
}
/** His own hand on it: lines of joined strokes, a triangle, a leaf with its parts. Not meant to be read. */
function written() {
  const { c, g } = canvas(384, 512),
    r = seeded(9);
  g.strokeStyle = '#2b4583';
  g.lineWidth = 2.2;
  g.lineCap = g.lineJoin = 'round';
  for (let i = 0; i < 19; i++) {
    if (i > 6 && i < 12) continue;
    const y = 54 + i * 22;
    let x = 66;
    while (x < 330 - (i % 5 === 4 ? 120 : 0)) {
      const w = 14 + r() * 30;
      g.beginPath();
      g.moveTo(x, y - 12);
      g.lineTo(x + w, y - 12);
      for (let q = 4; q < w; q += 7) {
        g.moveTo(x + q, y - 12);
        g.quadraticCurveTo(x + q + 5 * (r() - 0.3), y - 5, x + q - 2 + r() * 4, y - 1 - r() * 3);
      }
      g.stroke();
      x += w + 8;
    }
  }
  g.beginPath();
  g.moveTo(90, 316);
  g.lineTo(168, 316);
  g.lineTo(168, 226);
  g.closePath();
  g.moveTo(168, 304);
  g.lineTo(156, 304);
  g.lineTo(156, 316);
  g.stroke();
  g.beginPath();
  g.moveTo(230, 312);
  g.quadraticCurveTo(222, 246, 292, 224);
  g.quadraticCurveTo(318, 288, 230, 312);
  g.moveTo(220, 322);
  g.lineTo(286, 234);
  for (const q of [0.3, 0.5, 0.7]) {
    const x = 220 + 66 * q,
      y = 322 - 88 * q;
    g.moveTo(x, y);
    g.lineTo(x + 16, y - 4);
    g.moveTo(x, y);
    g.lineTo(x - 6, y - 14);
  }
  g.stroke();
  return texture(c);
}
/** Behind the four doors: the same school again next year, a workshop, a pond with a net, a desk with a screen. */
function pictures() {
  const { c, g } = canvas(1024, 400),
    frame = (i: number, top: string, low: string) => {
      const q = g.createLinearGradient(0, 0, 0, 400);
      q.addColorStop(0, top);
      q.addColorStop(1, low);
      g.fillStyle = q;
      g.fillRect(i * 256, 0, 256, 400);
    };
  const box = (x: number, y: number, w: number, h: number, col: string) => {
      g.fillStyle = col;
      g.fillRect(x, y, w, h);
    },
    round = (x: number, y: number, q: number, col: string) => {
      g.fillStyle = col;
      g.beginPath();
      g.arc(x, y, q, 0, 7);
      g.fill();
    };
  const road = (i: number, y: number, col: string) => {
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(i * 256 + 40, 400);
    g.lineTo(i * 256 + 216, 400);
    g.lineTo(i * 256 + 142, y);
    g.lineTo(i * 256 + 118, y);
    g.fill();
  };
  frame(0, '#ffd48f', '#fff0cc');
  round(128, 120, 34, '#fff6d8');
  box(0, 236, 256, 164, '#8fb36a');
  box(52, 170, 152, 70, '#d98f5f');
  box(44, 158, 168, 14, '#a5533d');
  for (let i = 0; i < 4; i++) box(66 + i * 34, 190, 18, 50, '#6b4a3a');
  road(0, 240, '#d9bf92');
  frame(1, '#f2b777', '#ffe2b0');
  box(256, 250, 256, 150, '#9a7a5c');
  box(286, 90, 196, 162, '#7a8c8f');
  box(300, 106, 168, 100, '#566a70');
  for (let i = 0; i < 4; i++) {
    box(316 + i * 38, 118, 8, 58, '#d9dcd2');
    box(310 + i * 38, 112, 20, 12, '#d9dcd2');
  }
  box(276, 252, 216, 18, '#6b4d36');
  round(360, 330, 32, '#4c4f52');
  round(360, 330, 20, '#b9beb8');
  round(440, 330, 32, '#4c4f52');
  round(440, 330, 20, '#b9beb8');
  g.strokeStyle = '#c9503a';
  g.lineWidth = 7;
  g.beginPath();
  g.moveTo(360, 330);
  g.lineTo(384, 286);
  g.lineTo(428, 286);
  g.lineTo(440, 330);
  g.moveTo(384, 286);
  g.lineTo(404, 330);
  g.lineTo(428, 286);
  g.stroke();
  frame(2, '#ffcf9a', '#ffeccb');
  box(512, 190, 256, 60, '#7ea45e');
  g.fillStyle = '#7fb6bd';
  g.beginPath();
  g.ellipse(640, 310, 118, 58, 0, 0, 7);
  g.fill();
  g.strokeStyle = '#eef6ee';
  g.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    g.beginPath();
    g.moveTo(600 + i * 10, 268);
    g.lineTo(580 + i * 15, 330);
    g.stroke();
  }
  for (let i = 0; i < 4; i++) {
    g.beginPath();
    g.moveTo(596 - i * 4, 280 + i * 14);
    g.lineTo(684 + i * 5, 280 + i * 14);
    g.stroke();
  }
  round(560, 158, 36, '#5f8a4a');
  box(555, 186, 10, 44, '#6d4f38');
  round(716, 150, 44, '#6b954f');
  box(711, 186, 10, 48, '#6d4f38');
  frame(3, '#f5bd83', '#fff0d0');
  box(768, 268, 256, 18, '#7a573c');
  box(784, 286, 12, 114, '#6a4a33');
  box(996, 286, 12, 114, '#6a4a33');
  box(836, 160, 128, 88, '#3f4c58');
  box(844, 168, 112, 72, '#cfe8e6');
  box(892, 248, 16, 14, '#3f4c58');
  box(866, 260, 68, 8, '#3f4c58');
  for (let i = 0; i < 4; i++) box(852, 180 + i * 14, 40 + ((i * 37) % 52), 6, ['#d9563f', '#3f8f7c', '#d8a94f', '#5a76a8'][i]!);
  box(792, 230, 26, 38, '#c9674c');
  round(805, 220, 20, '#6b954f');
  return texture(c);
}
