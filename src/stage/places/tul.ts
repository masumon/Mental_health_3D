import * as THREE from 'three';
import { Kit, mix, placeMaterial, smooth, type P3 } from '../kit';
import type { PlaceMaker } from './types';

/** The room at its true size: half its width, back and front wall, ceiling. */
const X = 1.95,
  Z0 = -1.75,
  Z1 = 2.3,
  H = 2.55;
/** The inner door in the back wall, and the gap under it. */
const D0 = 0.52,
  D1 = 1.32,
  DH = 1.98,
  DM = (D0 + D1) / 2,
  GAP = 0.034;
const SEAT = 0.415,
  WOOD = '#6d4a33';
const TABLE: P3 = [-0.74, 0.6, 0.3],
  PHONE: P3 = [-0.86, 0.6, 0.22],
  WALLET: P3 = [-0.6, 0.6, 0.38];
const CHAIR: P3 = [-1.18, 0, -0.98],
  SHELF: P3 = [1.02, 0.7, -0.62],
  FRAME: P3 = [0.94, 0.7, -0.58],
  TOY: P3 = [0.42, 0, 0.56];

/**
 * The sitting room of a small flat, at night. He sits on a plastic stool; a big chair stands empty and the inner door is shut.
 * Whoever is behind that door is only ever a shadow in the light under it. When he is made small, the room, the door and the
 * chair grow; he and the things next to him stay as they are. So the picture says who changed, and it was not him.
 */
export const tul: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    room = new THREE.Group();
  const shell = new Kit(high),
    wall = new Kit(high),
    metal = new Kit(high).of('metal'),
    k = new Kit(high);
  const grain = (p: THREE.Vector3) => mix(WOOD, '#8f6a4a', 0.5 + 0.5 * Math.sin(p.x * 41 + p.y * 5 + Math.sin(p.z * 7) * 2));

  /* Walls, floor and ceiling. Distemper that has greyed around the switch and near the floor. */
  const paint = (p: THREE.Vector3) =>
    mix('#b9c1ae', '#a3ae9d', 0.5 + 0.5 * Math.sin(p.x * 1.9 + p.y * 2.6) * Math.cos(p.z * 1.6 + p.y))
      .lerp(new THREE.Color('#84806f'), 0.5 * smooth(0.36, 0.06, p.y + 0.05 * Math.sin(p.x * 9 + p.z * 6)))
      .lerp(new THREE.Color('#f2dcab'), 0.24 * smooth(1.4, 0.1, Math.hypot(p.x + 0.2, p.y - 2.2, p.z - Z0)));
  const plane = (W: number, h: number, at: P3, turn: number) =>
    shell.add(new THREE.PlaneGeometry(W, h, Math.max(2, Math.round(W * 11)), Math.max(2, Math.round(h * 12))), paint, {
      at,
      turn: [0, turn, 0],
      of: 'plaster',
    });
  plane(D0 + X, H, [(D0 - X) / 2, H / 2, Z0], 0);
  plane(X - D1, H, [(D1 + X) / 2, H / 2, Z0], 0);
  plane(D1 - D0, H - DH, [DM, (H + DH) / 2, Z0], 0);
  plane(Z1 - Z0, H, [-X, H / 2, (Z0 + Z1) / 2], 90);
  plane(Z1 - Z0, H, [X, H / 2, (Z0 + Z1) / 2], -90);
  plane(X * 2, H, [0, H / 2, Z1], 180);
  // Mosaic floor in squares with thin brass-coloured joints, and a plain ceiling.
  shell.add(
    new THREE.PlaneGeometry(X * 2, Z1 - Z0, 48, 48).rotateX(-Math.PI / 2),
    (p) =>
      mix('#8d7f70', '#776a5e', (Math.floor((p.x + 9) / 0.5) + Math.floor((p.z + 9) / 0.5)) % 2 ? 0.75 : 0.2).multiplyScalar(
        0.94 + 0.08 * Math.sin(p.x * 31 + p.z * 23),
      ),
    { at: [0, 0, (Z0 + Z1) / 2], of: 'floor' },
  );
  shell.add(new THREE.PlaneGeometry(X * 2, Z1 - Z0, 6, 6).rotateX(Math.PI / 2), '#b7b6a8', { at: [0, H, (Z0 + Z1) / 2], of: 'plaster' });
  for (const [W, at] of [
    [D0 + X, [(D0 - X) / 2, 0.05, Z0 + 0.008]],
    [X - D1, [(D1 + X) / 2, 0.05, Z0 + 0.008]],
  ] as [number, P3][])
    wall.box([W, 0.1, 0.016], '#6a5a4c', { at, of: 'plain' });

  /* The door, shut. A frame, two panels, a round handle, a key plate. */
  for (const x of [D0 - 0.03, D1 + 0.03]) wall.box([0.07, DH, 0.12], WOOD, { at: [x, DH / 2, Z0 + 0.01] });
  wall.box([D1 - D0 + 0.13, 0.075, 0.12], WOOD, { at: [DM, DH + 0.03, Z0 + 0.01] });
  wall.box([D1 - D0 - 0.01, DH - GAP, 0.04], grain, { at: [DM, GAP + (DH - GAP) / 2, Z0 + 0.005] });
  for (const [y, h] of [
    [0.55, 0.72],
    [1.42, 0.82],
  ] as const) {
    wall.soft([0.56, h, 0.014], 0.006, (p) => grain(p).multiplyScalar(0.86), { at: [DM, y, Z0 + 0.029] });
    wall.soft([0.46, h - 0.1, 0.012], 0.005, grain, { at: [DM, y, Z0 + 0.038] });
  }
  metal
    .box([0.05, 0.16, 0.006], '#a88d55', { at: [D0 + 0.08, 1.0, Z0 + 0.03] })
    .ball(0.028, '#c7a860', { at: [D0 + 0.08, 1.03, Z0 + 0.075] })
    .rod([D0 + 0.08, 1.03, Z0 + 0.03], [D0 + 0.08, 1.03, Z0 + 0.07], 0.011, '#a88d55');

  /* A window with its curtain drawn, on the left of the picture. */
  metal.rod([-1.7, 2.16, Z0 + 0.07], [-0.5, 2.16, Z0 + 0.07], 0.011, '#8d8576');
  for (const [a, b] of [
    [-1.66, -1.1],
    [-1.09, -0.54],
  ] as const) {
    const rows: P3[][] = [];
    for (let i = 0; i <= 10; i++)
      rows.push(
        Array.from({ length: 25 }, (_, j) => {
          const f = j / 24;
          return [a + (b - a) * f, 2.15 - i * 0.128, Z0 + 0.07 + (0.02 + 0.012 * (i / 10)) * Math.sin(f * 44 + i * 0.12)] as P3;
        }),
      );
    wall.sheet(
      rows,
      (p) =>
        Math.abs(((p.y + 9) % 0.32) - 0.16) < 0.022
          ? new THREE.Color('#d7b77c')
          : mix('#7a4d52', '#91626a', 0.5 + 0.5 * Math.sin(p.x * 80)),
      { of: 'cloth' },
    );
  }
  // Between window and door: a clock, and a child's drawing held by two strips of tape. Four people under one roof.
  wall.turned(
    [
      [0, 0],
      [0.135, 0],
      [0.142, 0.012],
      [0.135, 0.026],
      [0.122, 0.02],
      [0, 0.016],
    ],
    (p) => (Math.hypot(p.x + 0.18, p.y - 1.93) > 0.121 ? new THREE.Color('#5b4132') : new THREE.Color('#ece5d0')),
    { at: [-0.18, 1.93, Z0 + 0.004], turn: [90, 0, 0] },
    high ? 36 : 20,
  );
  wall
    .box([0.007, 0.075, 0.004], '#2c2a28', { at: [-0.16, 1.962, Z0 + 0.03], turn: [0, 0, -32] })
    .box([0.005, 0.1, 0.004], '#2c2a28', { at: [-0.18, 1.98, Z0 + 0.034] });
  wall.box([0.3, 0.22, 0.003], '#eee6d2', { at: [0.17, 1.46, Z0 + 0.006], turn: [0, 0, -2] });
  for (const [i, c] of ['#c4574a', '#3f7fa0', '#d99b3f', '#5c8f5a'].entries()) {
    const h = [0.085, 0.08, 0.052, 0.045][i]!,
      x = 0.09 + i * 0.05;
    wall
      .box([0.026, h * 0.62, 0.002], c, { at: [x, 1.4 + h * 0.3, Z0 + 0.009] })
      .ball(0.012, '#b98662', { at: [x, 1.4 + h * 0.82, Z0 + 0.008] });
  }
  wall
    .box([0.13, 0.008, 0.002], '#c4574a', { at: [0.115, 1.525, Z0 + 0.009], turn: [0, 0, 22] })
    .box([0.13, 0.008, 0.002], '#c4574a', { at: [0.225, 1.525, Z0 + 0.009], turn: [0, 0, -22] });
  for (const x of [0.04, 0.3]) wall.box([0.05, 0.018, 0.002], '#d9cf9f', { at: [x, 1.565, Z0 + 0.009], turn: [0, 0, x > 0.1 ? -40 : 40] });
  // Switches by the door, a tube light above.
  wall.box([0.15, 0.1, 0.02], '#e2dcca', { at: [D0 - 0.18, 1.25, Z0 + 0.012] });
  for (const x of [-0.045, 0, 0.045]) wall.box([0.024, 0.036, 0.012], '#f6f2e6', { at: [D0 - 0.18 + x, 1.25, Z0 + 0.026] });
  wall.box([0.72, 0.04, 0.035], '#d6d0be', { at: [-0.2, 2.26, Z0 + 0.018] });

  /* Next to him: two plastic stools, a small table, a low cabinet. These keep their size. */
  const stool = (x: number, z: number, c: string, d: string) => {
    k.turned(
      [
        [0, SEAT - 0.012],
        [0.12, SEAT - 0.012],
        [0.15, SEAT - 0.004],
        [0.158, SEAT - 0.02],
        [0.15, SEAT - 0.05],
        [0.135, SEAT - 0.055],
      ],
      (p) => (Math.hypot(p.x - x, p.z - z) < 0.026 ? new THREE.Color(d) : new THREE.Color(c)),
      { at: [x, 0, z], of: 'plain' },
      high ? 36 : 20,
    );
    for (let i = 0; i < 4; i++) {
      const a = i * 1.5708 + 0.785;
      k.rod(
        [x + Math.cos(a) * 0.128, SEAT - 0.03, z + Math.sin(a) * 0.128],
        [x + Math.cos(a) * 0.185, 0, z + Math.sin(a) * 0.185],
        0.021,
        c,
        0.015,
      );
    }
    k.ring(0.148, 0.009, d, { at: [x, 0.17, z], turn: [90, 0, 0] });
  };
  stool(0, -0.02, '#a8433c', '#7f302c');
  stool(0.64, 0.02, '#3f7486', '#2d5664');
  k.soft([0.5, 0.026, 0.44], 0.008, grain, { at: [TABLE[0], TABLE[1] - 0.014, TABLE[2]] });
  for (const x of [-0.21, 0.21])
    for (const z of [-0.18, 0.18])
      k.box([0.034, TABLE[1] - 0.026, 0.034], WOOD, { at: [TABLE[0] + x, (TABLE[1] - 0.026) / 2, TABLE[2] + z] });
  k.box([0.42, 0.02, 0.36], grain, { at: [TABLE[0], 0.2, TABLE[2]] }).soft([0.22, 0.05, 0.16], 0.006, '#8b8f7c', {
    at: [TABLE[0] - 0.05, 0.236, TABLE[2]],
    turn: [0, 8, 0],
    of: 'plain',
  });
  k.turned(
    [
      [0, 0],
      [0.026, 0],
      [0.032, 0.09],
      [0.029, 0.09],
      [0.024, 0.006],
    ],
    '#a9bcc0',
    { at: [TABLE[0] + 0.19, TABLE[1], TABLE[2] - 0.15], of: 'metal' },
  );
  k.box([0.62, SHELF[1] - 0.03, 0.34], grain, { at: [SHELF[0], (SHELF[1] - 0.03) / 2, SHELF[2]] }).soft(
    [0.68, 0.03, 0.4],
    0.008,
    (p) => grain(p).multiplyScalar(1.12),
    { at: [SHELF[0], SHELF[1] - 0.015, SHELF[2]] },
  );
  for (const x of [-0.155, 0.155])
    k.soft([0.29, 0.54, 0.014], 0.005, (p) => grain(p).multiplyScalar(0.9), { at: [SHELF[0] + x, 0.36, SHELF[2] + 0.172] }).ball(
      0.012,
      '#b99a58',
      { at: [SHELF[0] + x * 0.22, 0.4, SHELF[2] + 0.187], of: 'metal' },
    );
  k.turned(
    [
      [0, 0],
      [0.045, 0],
      [0.06, 0.07],
      [0.035, 0.15],
      [0.045, 0.18],
      [0.036, 0.18],
      [0.028, 0.15],
      [0, 0.14],
    ],
    '#4f7f86',
    { at: [SHELF[0] + 0.24, SHELF[1], SHELF[2] - 0.05], of: 'plain' },
  );
  // The wallet, open and flat, with the slip on which he writes down each taka.
  k.soft([0.1, 0.01, 0.19], 0.004, '#4b3226', {
    at: [WALLET[0] - 0.053, WALLET[1] + 0.005, WALLET[2]],
    turn: [0, 12, 0],
    of: 'cloth',
  }).soft([0.1, 0.01, 0.19], 0.004, '#573b2c', {
    at: [WALLET[0] + 0.05, WALLET[1] + 0.005, WALLET[2] - 0.02],
    turn: [0, 12, 0],
    of: 'cloth',
  });
  k.box([0.075, 0.003, 0.15], '#efe8d6', { at: [WALLET[0] + 0.05, WALLET[1] + 0.0125, WALLET[2] - 0.02], turn: [0, 20, 0], of: 'plain' });
  for (let i = 0; i < 7; i++)
    k.box([i % 3 ? 0.05 : 0.036, 0.0008, 0.003], '#5d6a78', {
      at: [WALLET[0] + 0.05, WALLET[1] + 0.0145, WALLET[2] - 0.075 + i * 0.018],
      turn: [0, 20, 0],
      of: 'plain',
    });
  // A child's toy bus, left on its side.
  const bus = new Kit(high);
  bus.soft([0.19, 0.075, 0.08], 0.014, (p) => (p.y > 0.012 ? new THREE.Color('#d9a23c') : new THREE.Color('#b9473f')), {
    at: [0, 0, 0],
    of: 'plain',
  });
  for (let i = 0; i < 4; i++)
    for (const z of [-0.041, 0.041]) bus.box([0.03, 0.022, 0.003], '#bcd0d2', { at: [-0.062 + i * 0.04, 0.018, z], of: 'plain' });
  for (const x of [-0.055, 0.055])
    for (const z of [-0.036, 0.036])
      bus.turned(
        [
          [0, 0],
          [0.018, 0],
          [0.018, 0.012],
          [0, 0.012],
        ],
        '#2b2b2c',
        { at: [x, -0.036, z], turn: [90, 0, 0], of: 'plain' },
      );
  k.add(bus.merge(), null, { at: [TOY[0], 0.042, TOY[2]], turn: [90, 0, 24] });
  // A thin rug under his feet.
  k.sheet(
    [0, 1].map((i) => Array.from({ length: 15 }, (_, j) => [-0.42 + j * 0.09, 0.005, 0.2 + i * 0.66] as P3)),
    (p) => {
      const b = Math.floor((p.x + 5) * 11) % 5;
      return new THREE.Color(b === 0 ? '#c9a566' : b === 3 ? '#3f5e63' : '#7c4a45');
    },
    { of: 'cloth' },
  );

  const things = placeMaterial(u, { grain: 0.09, side: THREE.DoubleSide }),
    shine = placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0, side: THREE.DoubleSide });
  const mesh = (g: Kit, mat: THREE.Material, cast = true) => {
    const x = new THREE.Mesh(g.merge(), mat);
    x.castShadow = cast;
    x.receiveShadow = true;
    x.frustumCulled = false;
    return x;
  };
  room.add(mesh(shell, placeMaterial(u, { grain: 0.08 }), false), mesh(wall, things, false), mesh(metal, shine, false));
  group.add(room, mesh(k, things));

  /* The big chair, built around the middle of its own foot so that it can grow where it stands. Nobody sits in it. */
  const c = new Kit(high),
    hide = (p: THREE.Vector3) => mix('#5a2f2d', '#744240', 0.5 + 0.5 * Math.sin(p.x * 13 + p.y * 11 + p.z * 9));
  c.soft([0.62, 0.17, 0.56], 0.05, hide, { at: [0, 0.36, 0.03], of: 'cloth' })
    .soft([0.62, 0.78, 0.15], 0.06, hide, { at: [0, 0.79, -0.27], turn: [-7, 0, 0], of: 'cloth' })
    .soft([0.5, 0.1, 0.46], 0.045, (p) => hide(p).multiplyScalar(1.14), { at: [0, 0.47, 0.05], of: 'cloth' });
  for (const x of [-0.35, 0.35]) {
    c.soft([0.11, 0.34, 0.6], 0.045, hide, { at: [x, 0.5, 0.01], of: 'cloth' }).soft([0.125, 0.045, 0.6], 0.018, grain, {
      at: [x, 0.69, 0.02],
    });
    for (const z of [-0.24, 0.26]) c.rod([x, 0.32, z], [x, 0, z], 0.028, WOOD, 0.019);
  }
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 2; j++) c.ball(0.011, '#c0a063', { at: [-0.17 + i * 0.17, 0.75 + j * 0.2, -0.186 - j * 0.024], of: 'metal' });
  const chair = mesh(c, things);
  chair.position.set(...CHAIR);
  chair.rotation.y = 0.8;
  group.add(chair);

  /* The phone, its messages, and the light it throws. */
  const pk = new Kit(high);
  pk.soft([0.078, 0.009, 0.16], 0.004, '#23262a', { of: 'plain' });
  const phone = new THREE.Group(),
    face = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.148).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: messages() }));
  face.position.y = 0.0052;
  phone.add(mesh(pk, things), face);
  phone.position.set(PHONE[0], PHONE[1] + 0.005, PHONE[2]);
  phone.rotation.y = 0.24;
  const shineUp = glow('#9fc4e8');
  shineUp.position.set(PHONE[0], PHONE[1] + 0.05, PHONE[2]);
  shineUp.scale.setScalar(0.42);
  group.add(phone, shineUp);

  /* A framed photo. It lies on its face; when it is spoken of, it is stood up again. */
  const fk = new Kit(high);
  fk.box([0.21, 0.016, 0.016], '#9a7446', { at: [0, 0.158, 0] })
    .box([0.21, 0.016, 0.016], '#9a7446', { at: [0, 0.008, 0] })
    .box([0.016, 0.166, 0.016], '#9a7446', { at: [-0.097, 0.083, 0] })
    .box([0.016, 0.166, 0.016], '#9a7446', { at: [0.097, 0.083, 0] })
    .box([0.19, 0.15, 0.005], '#7d6a52', { at: [0, 0.083, -0.006] });
  const frame = new THREE.Group(),
    photo = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.136), new THREE.MeshBasicMaterial({ map: picture(), transparent: true }));
  photo.position.set(0, 0.083, 0.001);
  frame.add(mesh(fk, things), photo);
  frame.position.set(FRAME[0], FRAME[1] + 0.009, FRAME[2]);
  frame.rotation.y = -0.42;
  frame.rotation.order = 'YXZ';
  group.add(frame);

  /* Light: a tube on the wall, and what comes in under the door. */
  const tube = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.014, 0.6, 4, 10).rotateZ(Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: '#fff3d6', transparent: true }),
    ),
    halo = glow('#ffe6b4');
  tube.position.set(-0.2, 2.235, Z0 + 0.045);
  halo.position.set(-0.2, 2.2, Z0 + 0.1);
  halo.scale.set(1.6, 0.8, 1);
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(D1 - D0 - 0.01, GAP), new THREE.MeshBasicMaterial({ color: '#ffd48a' })),
    spill = glow('#ffbf6a');
  strip.position.set(DM, GAP / 2, Z0 + 0.028);
  spill.position.set(DM, 0.03, Z0 + 0.12);
  spill.scale.set(1.3, 0.34, 1);
  const feet = new THREE.Group();
  for (const s of [-1, 1]) {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.095, GAP), new THREE.MeshBasicMaterial({ color: '#1d1510' }));
    f.position.x = s * 0.08;
    feet.add(f);
  }
  feet.position.set(DM, GAP / 2, Z0 + 0.03);
  feet.visible = false;
  room.add(tube, halo, strip, spill, feet);

  const warp = (s: number): P3 => [1 + 0.3 * s, 1 + 0.5 * s, 1 + 0.28 * s];
  const AMBER = new THREE.Color('#ffd48a'),
    night = strip.material.color;
  let stand = 0,
    walk = -1;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'imran', at: [0, 0, 0], turn: 0, pose: 'sit', look: { tint: { cloth: '#d8c9a8' } } },
      { id: 'bhai', who: 'tanvir', at: [0.64, 0, 0], turn: -14, pose: 'toRight' },
      { id: 'ma', who: 'shashuri', at: [-0.4, 0, -0.68], turn: 14, pose: 'stand', look: { tint: { cloth: '#e6d3c4' } } },
      { id: 'baba', who: 'karim', at: [0.3, 0, -0.82], turn: -8, pose: 'stand' },
      { id: 'bon', who: 'nabila', at: [-0.92, 0, -0.2], turn: 38, pose: 'stand', look: { tint: { cloth: '#b9d0c4' } } },
    ],
    light: { sun: '#ffe3b8', sunAt: [-1.7, 3.1, 2.8], sunPower: 2.1, sky: '#a3adbf', ground: '#665649', fill: 1.05, air: 0.75 },
    shots: {
      wide: { target: [-0.12, 1.0, -0.2], dir: [0.12, 0.08, 1], radius: 1.16, fov: 58, tall: [-0.14, 1.0, -0.2] },
      // From low down and near: the chair, the door and the ceiling over him.
      small: { target: [-0.08, 1.12, -0.3], dir: [0.3, -0.16, 1], radius: 1.1, fov: 62, tall: [-0.1, 1.14, -0.3] },
      face: { target: [0, 1.14, 0.06], dir: [0.4, 0.02, 1], radius: 0.26, fov: 34 },
      chest: { target: [0, 0.94, 0.06], dir: [-0.3, 0.05, 1], radius: 0.36, fov: 36 },
      chair: { target: [-1.1, 0.86, -0.9], dir: [0.5, -0.02, 1], radius: 0.72, fov: 50 },
      door: { target: [DM, 1.0, Z0], dir: [-0.24, 0.02, 1], radius: 0.96, fov: 52 },
      under: { target: [DM, 0.16, Z0], dir: [-0.2, 0.22, 1], radius: 0.42, fov: 40 },
      phone: { target: [PHONE[0], PHONE[1] + 0.01, PHONE[2]], dir: [0.1, 1.5, 1], radius: 0.14, fov: 34 },
      wallet: { target: [WALLET[0], WALLET[1] + 0.01, WALLET[2]], dir: [0.06, 1.35, 1], radius: 0.17, fov: 34 },
      frame: { target: [FRAME[0], FRAME[1] + 0.08, FRAME[2]], dir: [-0.42, 0.3, 1], radius: 0.24, fov: 36 },
      toy: { target: [TOY[0], 0.05, TOY[2]], dir: [0.1, 0.8, 1], radius: 0.24, fov: 36 },
      touch: { target: [0.06, 0.62, 0], dir: [0.02, 0.24, 1], radius: 1.14, fov: 54, tall: [0.05, 0.5, 0] },
      pair: { target: [0.32, 0.95, 0.05], dir: [-0.12, 0.09, 1], radius: 0.6, fov: 42 },
      near: { target: [0.62, 1.13, 0.06], dir: [-0.46, 0.03, 1], radius: 0.29, fov: 36 },
      family: { target: [-0.14, 1.02, -0.2], dir: [0.08, 0.05, 1], radius: 1.02, fov: 54, tall: [-0.12, 1.02, -0.2] },
      ma: { target: [-0.39, 1.38, -0.62], dir: [0.1, 0.02, 1], radius: 0.28, fov: 36 },
      baba: { target: [0.3, 1.46, -0.76], dir: [-0.08, 0.02, 1], radius: 0.28, fov: 36 },
      bon: { target: [-0.88, 1.4, -0.16], dir: [0.5, 0.02, 1], radius: 0.28, fov: 36 },
    },
    marks: {
      door: [DM, 1.05, Z0 + 0.06],
      phone: [PHONE[0], PHONE[1] + 0.03, PHONE[2]],
      wallet: [WALLET[0], WALLET[1] + 0.03, WALLET[2]],
      frame: [FRAME[0], FRAME[1] + 0.09, FRAME[2] + 0.03],
      toy: [TOY[0], 0.09, TOY[2]],
      'hot-neck': [0, 1.04, 0.05],
      'hot-chest': [0, 0.92, 0.1],
      'hot-belly': [0, 0.72, 0.14],
      near: [0.64, 1.0, 0.12],
      lap: [0, 0.66, 0.28],
      feet: [0, 0.012, 0.36],
    },
    warp,
    update(t, dt, moving, stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.85 * u.uDim.value,
        mood = u.uMood.value;
      room.scale.fromArray(warp(stretch));
      chair.scale.setScalar(1 + 0.6 * stretch);
      stand = to(stand, s.glow.includes('frame') ? 1 : 0, 2.6);
      frame.rotation.x = THREE.MathUtils.lerp(Math.PI / 2 - 0.04, -0.2, smooth(0, 1, stand));
      // Someone walks up to the other side of the door, and stands there.
      const here = s.glow.includes('door');
      walk = still ? (here ? 0 : -1) : here ? Math.min(0, walk + dt * 0.5) : Math.max(-1, walk - dt * 0.5);
      feet.visible = walk > -0.98;
      feet.position.x = DM + walk * 0.32 + (moving && walk < 0 ? 0.012 * Math.sin(t * 6) : 0);
      night.copy(AMBER).multiplyScalar(dim);
      spill.material.opacity = 0.3 * dim * (1 - 0.4 * (walk + 1));
      // A new message lights the table every few seconds, as long as the room is large.
      const ring = moving ? smooth(0.9, 1, Math.sin(t * 1.1)) : 0.4;
      shineUp.material.opacity = dim * (0.12 + 0.3 * stretch * ring);
      face.material.color.setScalar(dim * (0.55 + 0.45 * Math.max(ring, s.glow.includes('phone') ? 1 : 0)));
      tube.material.opacity = dim;
      halo.material.opacity = 0.34 * dim * (1 - 0.35 * mood);
      photo.material.color.setScalar(0.72 * dim);
    },
  };
};

/** The screen: one short question after another, all from the same side. The words are invented. */
function messages() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 540;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e7edf0';
  g.fillRect(0, 0, 256, 540);
  g.fillStyle = '#4d6f86';
  g.fillRect(0, 0, 256, 54);
  g.font = '600 27px "Noto Sans Bengali", "Hind Siliguri", sans-serif';
  g.textBaseline = 'middle';
  for (const [i, text] of ['কোথায়?', 'কার সঙ্গে?', 'ছবি পাঠাও', 'এখনই ধরো', 'কোথায়?', 'কত খরচ?', 'ফোন ধরো'].entries()) {
    const y = 74 + i * 65,
      w = Math.min(226, g.measureText(text).width + 36);
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.roundRect(14, y, w, 50, 16);
    g.fill();
    g.fillStyle = '#2f3b44';
    g.fillText(text, 32, y + 26);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
/** The photo: brothers, a sister and friends in a field, only as shapes. Nobody real. */
function picture() {
  const c = document.createElement('canvas');
  c.width = 360;
  c.height = 272;
  const g = c.getContext('2d')!,
    s = g.createLinearGradient(0, 0, 0, 272);
  s.addColorStop(0, '#cfe0e2');
  s.addColorStop(0.55, '#ecdcb6');
  s.addColorStop(0.56, '#87a060');
  s.addColorStop(1, '#5f7d45');
  g.fillStyle = s;
  g.fillRect(0, 0, 360, 272);
  for (const [x, h, cloth] of [
    [78, 128, '#b9564a'],
    [144, 146, '#d8cfb4'],
    [212, 138, '#4d7f92'],
    [280, 120, '#d19a45'],
  ] as const) {
    g.fillStyle = cloth;
    g.beginPath();
    g.roundRect(x - 32, 272 - h + 44, 64, h, 22);
    g.fill();
    g.fillStyle = '#a8744f';
    g.beginPath();
    g.ellipse(x, 272 - h + 20, 19, 23, 0, 0, 7);
    g.fill();
    g.fillStyle = '#241812';
    g.beginPath();
    g.ellipse(x, 272 - h + 9, 20, 14, 0, Math.PI, 0);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function glow(color: string) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!,
    q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  q.addColorStop(0, 'rgba(255,255,255,.9)');
  q.addColorStop(0.35, 'rgba(255,255,255,.32)');
  q.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = q;
  g.fillRect(0, 0, 64, 64);
  return new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(c),
      color,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
}
