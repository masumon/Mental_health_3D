import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, smooth, type P3 } from '../kit';
import { city } from './city';
import { sky } from './outside';
import { calendar, prints } from './prints';
import type { PlaceMaker } from './types';

const X0 = -1.45,
  X1 = 2.55,
  Z0 = -0.98,
  Z1 = 2.7,
  H = 2.75;
const WOOD = '#7a573c',
  STEEL = '#9aa09c';

/** The regulator of the fan stands for a mood that can be turned up and down: its middle, and where each number sits around it. */
const DIAL: P3 = [0.62, 1.72, Z0 + 0.02];
const turnOf = (level: number) => THREE.MathUtils.degToRad(-125 + 50 * level);
const dialAt = (level: number): P3 => [DIAL[0] + Math.sin(turnOf(level)) * 0.18, DIAL[1] + Math.cos(turnOf(level)) * 0.18, DIAL[2] + 0.06];
const SHEETS = 10;
/** The wall fan, on the wall behind the bed; it goes with the wall when fear moves it. */
const FAN: P3 = [0.66, 2.29, Z0 + 0.23];

/**
 * A shared room in a Dhaka mess at night: two beds, a small table with a lamp, a fan that never stops.
 * When a lesson lights one of `dial-0` to `dial-5`, the fan's regulator hangs on the wall and stands at that number, the fan
 * turns as fast as it says, and loose papers lift near the top. `stretch` then adds speed instead of making the room long.
 */
export const mess: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    room = new THREE.Group();
  const shell = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  const grain = (p: THREE.Vector3) => mix(WOOD, '#9a7450', 0.5 + 0.5 * Math.sin(p.z * 46 + Math.sin(p.x * 6) * 2));

  /* The shell can grow long and low around the person. */
  shell.add(
    new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 24, 24).rotateX(-Math.PI / 2),
    (p) => mix('#8b7f74', '#6b625b', 0.4 + 0.35 * Math.sin(p.x * 2.1 + 1) * Math.sin(p.z * 2.7)),
    { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2] },
  );
  // Lime-washed walls: a worn green band below, damp patches above, a warm pool near the lamp.
  const paint = (p: THREE.Vector3) => {
    const c =
      p.y < 1.05
        ? mix('#7fa08d', '#6a8b7b', smooth(0.5, 0, p.y))
        : mix('#ccd0c2', '#aeb5a8', 0.5 + 0.5 * Math.sin(p.x * 2.3 + p.y * 3.1) * Math.cos(p.z * 1.9 + p.y));
    return c.lerp(new THREE.Color('#ffc983'), 0.4 * smooth(1.15, 0.1, Math.hypot(p.x + 0.95, p.y - 1.05, (p.z - 0.45) * 0.9)));
  };
  const wall = (w: number, h: number, at: P3, turn: number) =>
    shell.add(new THREE.PlaneGeometry(w, h, Math.max(2, Math.round(w * 14)), Math.max(2, Math.round(h * 16))), paint, {
      at,
      turn: [0, turn, 0],
    });
  const wz0 = 0.75,
    wz1 = 1.95,
    wy0 = 0.95,
    wy1 = 2.05,
    zm = (wz0 + wz1) / 2;
  wall(wz0 - Z0, H, [X0, H / 2, (Z0 + wz0) / 2], 90);
  wall(Z1 - wz1, H, [X0, H / 2, (wz1 + Z1) / 2], 90);
  wall(wz1 - wz0, wy0, [X0, wy0 / 2, zm], 90);
  wall(wz1 - wz0, H - wy1, [X0, (H + wy1) / 2, zm], 90);
  wall(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z0], 0);
  wall(Z1 - Z0, H, [X1, H / 2, (Z0 + Z1) / 2], -90);
  for (const y of [wy0, wy1]) shell.box([0.08, 0.05, wz1 - wz0 + 0.06], WOOD, { at: [X0, y, zm] });
  for (const z of [wz0, zm, wz1]) shell.box([0.06, wy1 - wy0, 0.05], WOOD, { at: [X0, (wy0 + wy1) / 2, z] });
  for (let i = 1; i < 9; i++) shell.rod([X0, wy0, wz0 + (i * (wz1 - wz0)) / 9], [X0, wy1, wz0 + (i * (wz1 - wz0)) / 9], 0.008, '#6f7674');
  shell.box([0.008, 0.012, wz1 - wz0], '#6f7674', { at: [X0, 1.5, zm] });
  // A thin curtain, tied to one side.
  const cur: P3[][] = [];
  for (let i = 0; i <= 12; i++) {
    const y = i / 12,
      w = 0.5 * (1 - 0.55 * Math.sin(Math.min(1, y * 1.5) * Math.PI));
    cur.push(
      Array.from({ length: 23 }, (_, j) => [X0 + 0.06 + 0.018 * Math.sin(j * 1.5), wy1 + 0.08 - y * 1.25, wz1 + 0.06 - (w * j) / 22] as P3),
    );
  }
  shell.sheet(cur, '#a8705c');
  shell.rod([X0 + 0.06, wy1 + 0.09, wz0 - 0.15], [X0 + 0.06, wy1 + 0.09, wz1 + 0.15], 0.008, STEEL);
  // The door, at the far end, a hand's width open to the light of the corridor.
  const d0 = 0.55,
    d1 = 1.4,
    dh = 2.0;
  wall(d0 - X0, H, [(X0 + d0) / 2, H / 2, Z1], 180);
  wall(X1 - d1, H, [(d1 + X1) / 2, H / 2, Z1], 180);
  wall(d1 - d0, H - dh, [(d0 + d1) / 2, (H + dh) / 2, Z1], 180);
  for (const x of [d0, d1]) shell.box([0.07, dh, 0.1], WOOD, { at: [x, dh / 2, Z1] });
  shell.box([d1 - d0, 0.07, 0.1], WOOD, { at: [(d0 + d1) / 2, dh, Z1] });
  shell.box(
    [d1 - d0 - 0.1, dh - 0.04, 0.04],
    (p) => {
      const x = p.x,
        y = p.y;
      return Math.abs(Math.abs(y - 1) - 0.47) < 0.36 && Math.abs(x) < 9
        ? mix('#5f7f8a', '#6c8d97', 0.5 + 0.5 * Math.sin(x * 40))
        : new THREE.Color('#517079');
    },
    { at: [d1 - 0.36, dh / 2, Z1 + 0.13], turn: [0, 22, 0] },
  );
  shell.rod([d0 + 0.14, 0.98, Z1 - 0.02], [d0 + 0.14, 1.1, Z1 - 0.02], 0.012, '#c9a45a');
  shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(Math.PI / 2), '#b9b7a6', { at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2] });
  // On the walls: a month calendar, clothes on a line, a mosquito net tied up in the corner.
  shell.pipe(
    [
      [X1 - 0.03, 1.92, -0.7],
      [X1 - 0.12, 1.83, 0.6],
      [X1 - 0.03, 1.9, 1.9],
    ],
    0.004,
    '#d8d2c0',
    12,
  );
  const hang = (z: number, w: number, h: number, c: string, stripe?: string) => {
    const rows: P3[][] = [];
    for (let i = 0; i <= 8; i++)
      rows.push(
        Array.from(
          { length: 13 },
          (_, j) => [X1 - 0.1 + 0.02 * Math.sin(j * 1.2 + i * 0.3), 1.86 - (i / 8) * h, z + (j / 12 - 0.5) * w * (1 - 0.1 * (i / 8))] as P3,
        ),
      );
    shell.sheet(rows, (p) => (stripe && Math.floor(p.y * 22) % 3 === 0 ? new THREE.Color(stripe) : new THREE.Color(c)));
  };
  hang(-0.1, 0.36, 0.62, '#c2504a', '#e8dcc3');
  hang(0.42, 0.44, 0.58, '#6f8fae');
  hang(1.15, 0.4, 0.66, '#d8c9a4');
  const net: P3[][] = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10,
      q = 0.05 + 0.13 * Math.sin(Math.PI * Math.min(1, t * 1.1)) * (1 - 0.3 * t);
    net.push(
      Array.from({ length: 17 }, (_, j) => {
        const a = (j / 16) * Math.PI * 2;
        return [
          2.3 + Math.cos(a) * q * (1 + 0.2 * Math.sin(j * 2.4)),
          2.25 - t * 0.7,
          -0.78 + Math.sin(a) * q * (1 + 0.2 * Math.cos(j * 2.4)),
        ] as P3;
      }),
    );
  }
  shell.sheet(net, '#bcd3cf');
  shell.rod([2.3, 2.25, -0.78], [2.3, H, -0.94], 0.004, '#d8d2c0');
  // Bed behind the person, along the wall.
  k.box([2.1, 0.05, 0.88], grain, { at: [0.12, 0.29, -0.4] });
  for (const x of [-0.88, 1.12]) for (const z of [-0.8, -0.02]) k.box([0.06, 0.3, 0.06], WOOD, { at: [x, 0.15, z] });
  k.soft(
    [2.04, 0.085, 0.86],
    0.035,
    (p) => {
      const a = Math.floor((p.x + 9) * 5) % 2,
        b = Math.floor((p.z + 9) * 5) % 2;
      return mix('#5f86a0', a !== b ? '#7fa3b5' : '#d9cdb0', a && b ? 0.55 : 0.4);
    },
    { at: [0.12, 0.352, -0.4] },
  );
  k.soft([0.36, 0.12, 0.56], 0.055, '#e6dcc4', { at: [0.94, 0.45, -0.5], turn: [0, 6, 0] });
  k.soft([0.5, 0.05, 0.4], 0.022, (p) => (Math.floor(p.x * 18) % 2 ? new THREE.Color('#b9604f') : new THREE.Color('#d08f5e')), {
    at: [-0.62, 0.42, -0.6],
    turn: [0, 12, 0],
  });
  // Tin trunk and shoes below the bed.
  k.soft([0.62, 0.22, 0.42], 0.01, (p) => (p.y > 0.2 ? new THREE.Color('#4f7c8c') : new THREE.Color('#436b7a')), {
    at: [0.55, 0.125, -0.42],
  });
  // The room mate's bed, by the other wall.
  k.box([0.86, 0.05, 1.9], grain, { at: [2.08, 0.29, 0.55] });
  for (const x of [1.7, 2.46]) for (const z of [-0.34, 1.44]) k.box([0.06, 0.3, 0.06], WOOD, { at: [x, 0.15, z] });
  k.soft([0.84, 0.085, 1.86], 0.035, (p) => (Math.floor((p.z + 9) * 7) % 2 ? new THREE.Color('#a78a64') : new THREE.Color('#c2a87e')), {
    at: [2.08, 0.352, 0.55],
  });
  k.soft([0.54, 0.12, 0.36], 0.055, '#cfd8d0', { at: [2.12, 0.45, -0.14] });
  // Study table on the person's right: lamp, open book, a pile of exam guides, a glass of water.
  k.soft(
    [0.62, 0.035, 0.5],
    0.008,
    (p) => grain(p).lerp(new THREE.Color('#ffd79a'), 0.5 * smooth(0.42, 0.05, Math.hypot(p.x + 0.66, p.z - 0.5))),
    { at: [-0.72, 0.655, 0.46] },
  );
  for (const x of [-0.98, -0.46]) for (const z of [0.26, 0.66]) k.box([0.04, 0.64, 0.04], WOOD, { at: [x, 0.32, z] });
  const page = (s: 1 | -1) => {
    const rows: P3[][] = [];
    for (let i = 0; i <= 1; i++)
      rows.push(
        Array.from({ length: 9 }, (_, j) => {
          const t = j / 8;
          return [-0.54 + s * t * 0.13, 0.681 + 0.022 * Math.sin(Math.PI * Math.min(1, t * 1.3)) * (1 - t * 0.4), 0.32 + i * 0.2] as P3;
        }),
      );
    k.sheet(s > 0 ? rows.map((q) => [...q].reverse()).reverse() : rows, '#f6efdc');
    k.sheet(s > 0 ? rows : rows.map((q) => [...q].reverse()).reverse(), '#f6efdc');
  };
  page(1);
  page(-1);
  for (const s of [1, -1])
    for (let i = 0; i < 9; i++)
      k.box([0.085 - (i % 4 === 3 ? 0.03 : 0), 0.0012, 0.003], '#8a8478', { at: [-0.54 + s * 0.07, 0.7035, 0.345 + i * 0.019] });
  const books: [string, number][] = [
    ['#b9584a', 0.036],
    ['#4f7f8c', 0.044],
    ['#d8a94f', 0.03],
    ['#6d8a5a', 0.04],
  ];
  let y = 0.673;
  books.forEach(([c, h], i) => {
    k.box([0.17, h, 0.24], (p) => (p.x > -0.9 + 0.084 || Math.abs(p.z - 0.62) > 0.117 ? new THREE.Color('#efe7d2') : new THREE.Color(c)), {
      at: [-0.9, y + h / 2, 0.62],
      turn: [0, i * 7 - 9, 0],
    });
    y += h + 0.001;
  });
  m.turned(
    [
      [0, 0],
      [0.03, 0],
      [0.034, 0.1],
      [0.031, 0.1],
      [0.027, 0.006],
    ],
    '#a9c0c2',
    { at: [-0.5, 0.673, 0.62] },
  );
  m.turned(
    [
      [0, 0],
      [0.065, 0],
      [0.065, 0.014],
      [0.01, 0.02],
    ],
    '#3f5d63',
    { at: [-0.86, 0.673, 0.36] },
  );
  m.pipe(
    [
      [-0.86, 0.69, 0.36],
      [-0.89, 0.84, 0.36],
      [-0.86, 0.98, 0.38],
      [-0.77, 1.02, 0.4],
    ],
    0.007,
    '#5c6f72',
    14,
  );
  k.turned(
    [
      [0.022, 0.06],
      [0.03, 0.05],
      [0.082, -0.03],
      [0.079, -0.03],
      [0.026, 0.045],
    ],
    '#c86f4d',
    { at: [-0.76, 1.0, 0.4], turn: [0, 0, 18] },
  );
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 8), new THREE.MeshBasicMaterial({ color: '#ffe9b8' }));
  bulb.position.set(-0.752, 0.985, 0.4);
  // Things on the floor: beside the far wall the rice cooker, plates and an onion or two; a rucksack by the friend's bed; a plug board.
  k.turned(
    [
      [0, 0],
      [0.13, 0],
      [0.145, 0.03],
      [0.145, 0.17],
      [0.13, 0.19],
    ],
    (p) => (p.y > 0.045 && p.y < 0.075 ? new THREE.Color('#c4513f') : new THREE.Color('#e6dfce')),
    { at: [-1.08, 0, 2.36] },
  ).turned(
    [
      [0.138, 0.188],
      [0.1, 0.22],
      [0.02, 0.235],
      [0.02, 0.26],
      [0, 0.262],
    ],
    '#a9b1ad',
    { at: [-1.08, 0, 2.36] },
  );
  for (let i = 0; i < 3; i++)
    m.turned(
      [
        [0, 0],
        [0.08, 0],
        [0.12, 0.02],
        [0.116, 0.022],
        [0.078, 0.004],
        [0, 0.004],
      ],
      '#b4bab6',
      { at: [-0.68, 0.002 + i * 0.012, 2.42] },
    );
  for (const [x, z] of [
    [-0.45, 2.44],
    [-0.39, 2.49],
  ] as const)
    k.ball(0.032, '#a5566a', { at: [x, 0.03, z] });
  k.soft([0.3, 0.42, 0.17], 0.07, (p) => mix('#3b5870', '#2c4356', smooth(0.42, 0.05, p.y)), {
    at: [1.5, 0.215, 1.72],
    turn: [-10, -78, 0],
  })
    .soft([0.22, 0.19, 0.07], 0.03, '#47687f', { at: [1.415, 0.16, 1.735], turn: [-10, -78, 0] })
    .box([0.012, 0.012, 0.2], '#c9a45a', { at: [1.378, 0.235, 1.735], turn: [0, 12, 0], of: 'plain' });
  k.soft([0.24, 0.032, 0.055], 0.008, '#ece7da', { at: [-1.24, 0.017, 0.16], turn: [0, 78, 0], of: 'plain' })
    .pipe(
      [
        [-1.25, 0.02, 0.05],
        [-1.32, 0.01, -0.12],
        [-1.42, 0.02, -0.2],
        [-1.44, 0.3, -0.2],
      ],
      0.005,
      '#e2dccb',
      12,
    )
    .pipe(
      [
        [-1.23, 0.03, 0.24],
        [-1.12, 0.01, 0.34],
        [-1.05, 0.3, 0.36],
        [-0.98, 0.64, 0.34],
        [-0.9, 0.68, 0.35],
      ],
      0.0045,
      '#3a3f42',
      14,
    );
  k.turned(
    [
      [0, 0],
      [0.1, 0],
      [0.13, 0.2],
      [0.125, 0.2],
      [0.095, 0.01],
    ],
    '#4d86a8',
    { at: [1.95, 0, 2.3] },
  );
  k.turned(
    [
      [0, 0],
      [0.034, 0],
      [0.036, 0.02],
      [0.036, 0.13],
      [0.02, 0.165],
      [0.016, 0.17],
      [0.018, 0.19],
      [0, 0.192],
    ],
    (p) => (p.y > 0.165 ? new THREE.Color('#3b7fb0') : new THREE.Color('#b8d3da')),
    { at: [0.36, 0, 0.3] },
  );
  for (const [x, a] of [
    [0.72, 8],
    [0.84, -4],
  ] as const)
    k.soft([0.085, 0.03, 0.24], 0.012, '#5d4032', { at: [x, 0.016, 2.34], turn: [0, a, 0] });
  k.sheet(
    [0, 1].map((i) => Array.from({ length: 9 }, (_, j) => [-0.3 + j * 0.16, 0.006, 0.55 + i * 0.75] as P3)),
    (p) => (Math.floor((p.x + 5) * 12.5) % 2 ? new THREE.Color('#a4604e') : new THREE.Color('#c59a62')),
  );

  const mat = placeMaterial(u, { grain: 0.09, side: THREE.DoubleSide });
  const walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.09 })),
    things = new THREE.Mesh(k.merge(), mat),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.35, metalness: 0.45, grain: 0 }));
  for (const x of [walls, things, metal]) {
    x.castShadow = x !== walls;
    x.receiveShadow = true;
    x.frustumCulled = false;
  }
  room.add(walls);
  group.add(room, things, metal, bulb);
  // Light in the gap of the door.
  const gap = new THREE.Mesh(
    new THREE.PlaneGeometry(0.85, 2),
    new THREE.MeshBasicMaterial({ color: '#e9b877', transparent: true, opacity: 0.85 }),
  );
  gap.position.set((d0 + d1) / 2, 1, Z1 + 0.5);
  gap.rotation.y = Math.PI;
  const plan = board('পরীক্ষা: ২১ দিন বাকি', 0.5, 0.16, '#7d2f28', '#f0e7cf', u);
  plan.position.set(X0 + 0.02, 1.72, 0.18);
  plan.rotation.y = Math.PI / 2;
  // A month calendar by the door, and under the count of days a routine drawn by hand.
  const routine = (g: CanvasRenderingContext2D, w: number, h: number) => {
    g.fillStyle = '#f3ecd8';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#5d6f86';
    g.lineWidth = 1.5;
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 4; j++) {
        g.strokeRect(w * (0.08 + j * 0.21), h * (0.12 + i * 0.13), w * 0.21, h * 0.13);
        if ((i * 3 + j) % 4) {
          g.fillStyle = i < 3 ? '#b5533f' : '#6a7480';
          g.fillRect(w * (0.115 + j * 0.21), h * (0.175 + i * 0.13), w * (0.1 + 0.04 * ((i + j) % 2)), h * 0.018);
        }
      }
  };
  const paperwork = prints(
    [
      { size: [0.34, 0.5], at: [-0.3, 1.55, Z1 - 0.014], turn: 180, draw: calendar },
      { size: [0.21, 0.28], at: [X0 + 0.016, 1.45, 0.2], turn: 90, draw: routine },
    ],
    u,
  );
  room.add(gap, plan, paperwork);

  // A wall fan with a cage, tilted down at the bed: what a shared room has, and nothing that hangs from the ceiling.
  const fan = new THREE.Group(),
    cage = new Kit(high).of('metal'),
    wing = new Kit(high),
    R = 0.2,
    wires = high ? 28 : 16;
  cage
    .of('metal')
    .turned(
      [
        [0, 0],
        [0.055, 0],
        [0.06, 0.02],
        [0, 0.022],
      ],
      '#d7d0bb',
      { at: [0, 0.02, -0.21], turn: [90, 0, 0] },
    )
    .rod([0, 0.02, -0.2], [0, 0, -0.1], 0.014, '#cfc7ae');
  cage.turned(
    [
      [0, -0.09],
      [0.045, -0.085],
      [0.062, -0.05],
      [0.062, 0],
      [0.04, 0.02],
      [0, 0.022],
    ],
    '#d7d0bb',
    { at: [0, 0, -0.03], turn: [90, 0, 0] },
  );
  cage.turned(
    [
      [0, 0],
      [0.036, 0],
      [0.032, 0.01],
      [0, 0.013],
    ],
    '#3f7f9c',
    { at: [0, 0, 0.074], turn: [90, 0, 0] },
  );
  const loop = (r: number, z: number, w: number) =>
    cage.pipe(
      Array.from({ length: 33 }, (_, i) => {
        const a = (i / 32) * Math.PI * 2;
        return [Math.cos(a) * r, Math.sin(a) * r, z] as P3;
      }),
      w,
      '#c9ccc6',
      32,
    );
  loop(R, 0.02, 0.005);
  loop(R * 0.7, 0.064, 0.0022);
  loop(R * 0.4, 0.074, 0.0022);
  for (let i = 0; i < wires; i++) {
    const a = (i / wires) * Math.PI * 2,
      c = Math.cos(a),
      q = Math.sin(a);
    cage.pipe(
      [
        [c * 0.03, q * 0.03, 0.077],
        [c * R * 0.62, q * R * 0.62, 0.068],
        [c * R, q * R, 0.02],
      ],
      0.0014,
      '#cdd0ca',
      5,
    );
    cage.pipe(
      [
        [c * 0.05, q * 0.05, -0.045],
        [c * R * 0.7, q * R * 0.7, -0.03],
        [c * R, q * R, 0.02],
      ],
      0.0014,
      '#b9bcb6',
      5,
    );
  }
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2,
      rows: P3[][] = [];
    for (let v = 0; v <= 5; v++) {
      const r = 0.028 + v * 0.03,
        w = 0.32 + 0.2 * Math.sin((v / 5) * Math.PI * 0.8);
      rows.push(
        Array.from({ length: 6 }, (_, k) => {
          const b = a + (k / 5 - 0.5) * 2 * w;
          return [Math.cos(b) * r, Math.sin(b) * r, 0.018 + (k / 5 - 0.5) * 0.045] as P3;
        }),
      );
    }
    wing.sheet(rows, '#4f93b0');
  }
  const blades = new THREE.Mesh(wing.merge(), mat),
    guard = new THREE.Mesh(cage.merge(), metal.material);
  for (const x of [blades, guard]) {
    x.frustumCulled = false;
    fan.add(x);
  }
  blades.castShadow = true;
  fan.rotation.x = THREE.MathUtils.degToRad(14);
  group.add(fan);

  // The regulator, larger than life so that it can be read, and the exam papers the wind picks up.
  const dial = new THREE.Group(),
    dk = new Kit(high),
    kk = new Kit(high),
    pk = new Kit(high);
  dk.soft([0.54, 0.54, 0.03], 0.05, (p) => mix('#e9e0c8', '#cdbf9f', smooth(0.05, 0.27, Math.hypot(p.x, p.y))));
  dk.turned(
    [
      [0, 0.012],
      [0.115, 0.012],
      [0.115, 0.03],
      [0, 0.03],
    ],
    '#8d8570',
    { turn: [90, 0, 0] },
  );
  kk.turned(
    [
      [0, 0.02],
      [0.09, 0.02],
      [0.084, 0.05],
      [0.07, 0.072],
      [0, 0.075],
    ],
    '#4b4139',
    { turn: [90, 0, 0] },
  );
  kk.box([0.02, 0.085, 0.012], '#f3ead0', { at: [0, 0.042, 0.08] });
  const plate = new THREE.Mesh(dk.merge(), placeMaterial(u, { grain: 0.05 })),
    knob = new THREE.Mesh(kk.merge(), placeMaterial(u, { grain: 0, roughness: 0.5 }));
  plate.castShadow = true;
  plate.frustumCulled = knob.frustumCulled = false;
  dial.position.set(...DIAL);
  dial.add(plate, knob);
  ['০', '১', '২', '৩', '৪', '৫'].forEach((n, i) => {
    const b = board(n, 0.075, 0.075, '#3d342b', ['#a9bccb', '#c6d0cf', '#efe6cb', '#efe6cb', '#eabf97', '#de8f70'][i]!, u),
      [x, y] = dialAt(i);
    b.position.set(x - DIAL[0], y - DIAL[1], 0.022);
    dial.add(b);
  });
  pk.box([0.15, 0.0015, 0.21], '#f4ecd6');
  for (let i = 0; i < 7; i++) pk.box([0.11 - (i % 3 === 2 ? 0.04 : 0), 0.0022, 0.004], '#8f897c', { at: [0, 0, -0.075 + i * 0.024] });
  const leaf = pk.merge(),
    paper = placeMaterial(u, { grain: 0, side: THREE.DoubleSide }),
    loose = new THREE.Group();
  for (let i = 0; i < SHEETS; i++) {
    const p = new THREE.Mesh(leaf, paper);
    p.castShadow = true;
    loose.add(p);
  }
  dial.visible = loose.visible = false;
  room.add(dial);
  group.add(loose);

  // Night outside.
  const dome = sky(u, { top: '#14213d', low: '#46466a', glow: '#8a5f45', sun: new THREE.Vector3(-1, 0.02, 0.5), cloud: 0.35 });
  const town = city(u, {
    high,
    night: true,
    seed: 5,
    count: high ? 20 : 12,
    base: -9,
    at: (i, q) => {
      const row = i < 8 ? 0 : 1,
        a = -0.95 + ((i % 8) / 7) * 1.9 + q() * 0.1,
        d = row ? 26 + q() * 16 : 11 + q() * 4;
      return {
        x: -Math.cos(a) * d,
        z: 1.3 + Math.sin(a) * d,
        turn: a + (q() - 0.5) * 0.4,
        w: 4.5 + q() * 2.5,
        h: row ? 14 + q() * 8 : 8 + q() * 5,
      };
    },
  });
  group.add(dome, town);
  let spin = 0,
    level = -1,
    dialled = false;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'rakib', at: [0, 0, 0], turn: 0, pose: 'write' },
      // The same person twice: first on his own bed, later close by. A lesson shows one of the two.
      { id: 'mate', who: 'tanvir', at: [1.66, 0, 0.62], turn: -90, pose: 'phone' },
      { id: 'near', who: 'tanvir', at: [0.7, 0, 0.04], turn: -14, pose: 'offerRight' },
    ],
    light: { sun: '#ffdfb0', sunAt: [-2.4, 2.9, 2.6], sunPower: 2.0, sky: '#8ea6d0', ground: '#4f4650', fill: 1.0 },
    shots: {
      wide: { target: [0.35, 0.98, 0.1], tall: [0.02, 0.92, 0.1], dir: [0.3, 0.2, 1], radius: 1.12, fov: 68 },
      desk: { target: [-0.28, 0.86, 0.22], dir: [0.42, 0.2, 1], radius: 0.56, fov: 40 },
      face: { target: [0, 1.15, 0.06], dir: [0.42, 0.02, 1], radius: 0.25, fov: 34 },
      chest: { target: [0, 0.92, 0.06], dir: [0.3, 0.05, 1], radius: 0.32, fov: 36 },
      // Between the two on the bed, so that nobody stands in the way of the door.
      door: { target: [0.62, 1.0, 1.5], dir: [-0.08, 0.27, -1], radius: 0.95, fov: 56 },
      pair: { target: [0.35, 0.92, 0.08], dir: [0.1, 0.1, 1], radius: 0.64, fov: 42 },
      mate: { target: [1.6, 1.0, 0.62], dir: [-1, 0.08, 0.28], radius: 0.4, fov: 42 },
      // The person, the regulator and the fan together; the regulator alone; and everything that can be touched.
      fan: { target: [0.35, 1.45, 0.1], tall: [0.35, 1.45, 0.1], dir: [0.12, -0.1, 1], radius: 1.2, fov: 66 },
      dial: { target: [DIAL[0], DIAL[1] - 0.02, DIAL[2]], dir: [-0.16, 0.02, 1], radius: 0.36, fov: 38 },
      steady: { target: [0.02, 1.12, 0.05], dir: [0.06, 0.12, 1], radius: 1.02, fov: 62 },
      back: { target: [0.2, 0.92, 0.2], dir: [1, 0.2, -0.1], radius: 0.8, fov: 50 },
      from: { target: [0.05, 0.95, 0.04], dir: [1, 0.2, 0.55], radius: 0.6, fov: 44 },
      feet: { target: [0.05, 0.3, 0.2], dir: [0.55, 0.62, 1], radius: 0.48, fov: 40 },
      window: { target: [X0, 1.45, 1.35], dir: [1, 0.02, -0.32], radius: 0.9, fov: 48 },
    },
    marks: {
      door: [0.97, 1.05, Z1 - 0.05],
      window: [X0 + 0.05, 1.5, 1.35],
      lamp: [-0.75, 0.96, 0.4],
      book: [-0.54, 0.72, 0.42],
      bottle: [0.36, 0.1, 0.3],
      fan: [FAN[0], FAN[1], FAN[2] + 0.06],
      net: [2.3, 1.9, -0.78],
      near: [0.7, 0.98, 0.12],
      feet: [0, 0.012, 0.42],
      lap: [0, 0.62, 0.28],
      glass: [-0.5, 0.78, 0.62],
      dial: [DIAL[0], DIAL[1], DIAL[2] + 0.08],
      'dial-0': dialAt(0),
      'dial-1': dialAt(1),
      'dial-2': dialAt(2),
      'dial-3': dialAt(3),
      'dial-4': dialAt(4),
      'dial-5': dialAt(5),
    },
    warp: (s) => (dialled ? [1, 1, 1] : [1 - 0.12 * s, 1 - 0.17 * s, 1 + 0.95 * s]),
    update(t, dt, moving, stretch, s, still) {
      const set = s.glow.find((g) => g.startsWith('dial-'));
      dialled = !!set;
      dial.visible = loose.visible = dialled;
      const goal = set ? Math.min(5, Number(set.slice(5)) + 2.2 * stretch) : 3;
      level = still || level < 0 || !set ? goal : level + (goal - level) * Math.min(1, dt * 1.4);
      if (moving) spin += dt * 2.5 * level;
      blades.rotation.z = -spin;
      if (dialled) {
        knob.rotation.z = -turnOf(level);
        // Below four the papers lie on the floor and the bed; above it the wind has them.
        const lift = smooth(3.9, 4.9, level);
        loose.children.forEach((p, i) => {
          const a = spin * 0.16 + i * 2.4,
            wide = 0.42 + 0.05 * (i % 6),
            up = 1.35 + 0.075 * i + 0.05 * Math.sin(t * 1.7 + i);
          const x = -0.35 + 0.19 * i,
            z = 0.75 + 0.13 * ((i * 7) % 5);
          p.position.set(
            x + (0.7 + Math.cos(a) * wide - x) * lift,
            0.012 + 0.002 * i + (up - 0.012) * lift,
            z + (0.9 + Math.sin(a) * wide - z) * lift,
          );
          p.rotation.set(lift * (0.7 + 0.5 * Math.sin(t * 2.1 + i * 1.3)), i * 1.9 - a * lift, lift * 0.6 * Math.cos(t * 1.8 + i));
        });
      }
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      // Fear pulls the door away and lets the walls and the ceiling come closer.
      room.scale.fromArray(this.warp!(stretch));
      fan.position.set(FAN[0] * room.scale.x, FAN[1] * room.scale.y, Z0 * room.scale.z + FAN[2] - Z0);
      gap.position.z = Z1 + 0.5;
    },
  };
};
