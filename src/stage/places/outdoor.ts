import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, seeded, tree, type P3 } from '../kit';
import { sky } from './outside';
import type { PlaceMaker } from './types';
import { drawn, frame, on, wall, type Wall } from './walls';

const X0 = -4.3,
  X1 = 2.75,
  Z0 = -2.05,
  Z1 = 3.3,
  H = 3.25;
const LEFT: Wall = { foot: [X0, 0, (Z0 + Z1) / 2], turn: 90, w: Z1 - Z0, h: H };
/** Back wall in three lengths: the doctor's door, then a window in each of the other two. */
const DOOR: Wall = { foot: [-3.3, 0, Z0], turn: 0, w: 2, h: H },
  MID: Wall = { foot: [-1.05, 0, Z0], turn: 0, w: 2.5, h: H },
  END: Wall = { foot: [1.475, 0, Z0], turn: 0, w: 2.55, h: H };
/** The counter wall: men's window beside the line, women's window nearer the back. */
const SPLIT = -0.62,
  MEN: Wall = { foot: [X1, 0, (SPLIT + Z1) / 2], turn: -90, w: Z1 - SPLIT, h: H },
  WOMEN: Wall = { foot: [X1, 0, (Z0 + SPLIT) / 2], turn: -90, w: SPLIT - Z0, h: H };
const SILL = 1.0,
  TOP = 1.72,
  SHELF: P3 = [X1 - 0.15, SILL + 0.012, 0.02],
  SEATS = [-1.95, -1.42, -0.89, 0.72, 1.25, 1.78],
  SEAT_Z = Z0 + 0.44;
const FONT = '"Noto Sans Bengali Variable", "Noto Sans Bengali", sans-serif';

/**
 * The outdoor of a government hospital on a working morning: a line at the ticket window, people waiting on steel chairs, and at the
 * far end one more door, with a curtain, like all the others. The sign over it says it is for the mind.
 */
export const outdoor: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(107),
    shell = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  const C = (hex: string) => new THREE.Color(hex);

  // Oil paint up to the shoulder, lime wash over it; hands, backs and damp have been at both.
  const wash = (p: THREE.Vector3) => {
    const n = 0.5 + 0.5 * Math.sin(p.x * 2.1 + p.y * 3 + p.z * 1.7);
    if (p.y < 0.12) return mix('#6f7f78', '#5f6f68', n);
    if (p.y > 1.36 && p.y < 1.4) return C('#4f8378');
    const c = p.y < 1.38 ? mix('#93bfae', '#86b3a2', n) : mix('#f1ecdc', '#e6e0cd', n);
    const rub = Math.exp(-(((p.y - 1.05) / 0.2) ** 2)) * (0.5 + 0.5 * Math.sin(p.x * 3.3 + p.z * 2.9)),
      damp = p.y > 2.7 ? 0.4 * Math.max(0, Math.sin(p.x * 1.7 + 1) * Math.sin(p.y * 5)) : 0;
    return c.lerp(C('#a99f86'), Math.max(0.28 * rub, damp, p.y < 0.4 ? 0.25 * Math.max(0, Math.sin(p.x * 5 + p.z * 4)) : 0));
  };
  const WA: [number, number, number, number] = [-0.62, 0.5, 1.75, 2.72],
    WB: [number, number, number, number] = [-0.6, 0.55, 1.75, 2.72],
    DG: [number, number, number, number] = [-0.5, 0.42, 0, 2.1];
  wall(shell, wash, DOOR, DG);
  wall(shell, wash, MID, WA);
  wall(shell, wash, END, WB);
  wall(shell, wash, LEFT);
  frame(shell, '#7d5f45', DOOR, DG);
  frame(shell, '#dfe6de', MID, WA, high ? 7 : 5);
  frame(shell, '#dfe6de', END, WB, high ? 7 : 5);
  // Along these walls the numbers run towards +z.
  const men = -(SHELF[2] - MEN.foot[2]),
    women = -(-1.3 - WOMEN.foot[2]);
  const GM: [number, number, number, number] = [-men - 0.36, -men + 0.36, SILL, TOP],
    GW: [number, number, number, number] = [-women - 0.3, -women + 0.3, SILL, TOP];
  wall(shell, wash, MEN, GM);
  wall(shell, wash, WOMEN, GW);
  frame(shell, '#8a6a4c', MEN, GM);
  frame(shell, '#8a6a4c', WOMEN, GW);
  // Iron bars with a low slot for the hand and the slip.
  for (const [w, g] of [
    [MEN, GM],
    [WOMEN, GW],
  ] as const) {
    for (let i = 1; i < 7; i++) {
      const x = g[0] + (i * (g[1] - g[0])) / 7;
      m.rod(on(w, x, SILL + 0.17), on(w, x, TOP), 0.006, '#8d9692');
    }
    m.rod(on(w, g[0], SILL + 0.17), on(w, g[1], SILL + 0.17), 0.008, '#8d9692');
    const at = on(w, (g[0] + g[1]) / 2, SILL - 0.012, 0.13);
    k.soft([g[1] - g[0] + 0.24, 0.035, 0.3], 0.01, (p) => mix('#a99a86', '#c4b8a4', 0.5 + 0.5 * Math.sin(p.x * 40 + p.z * 17)), {
      at,
      turn: [0, w.turn, 0],
      of: 'floor',
    });
  }
  // The little office behind the bars.
  shell.add(new THREE.PlaneGeometry(2.9, H, 6, 12), (p) => mix('#efe6cc', '#ddd3b8', 0.5 + 0.5 * Math.sin(p.y * 3 + p.z)), {
    at: [X1 + 1.35, H / 2, -0.5],
    turn: [0, -90, 0],
    of: 'plaster',
  });
  k.box([0.34, 1.7, 1.0], '#7f8f8a', { at: [X1 + 1.12, 0.85, 0.7] });
  for (let i = 0; i < 9; i++)
    k.box([0.2, 0.05 + r() * 0.03, 0.3], ['#a85c4a', '#4f7484', '#c9b27a', '#e2d9c0'][i % 4]!, {
      at: [X1 + 1.08, 1.74 + i * 0.07, 0.6 + r() * 0.05],
      turn: [0, r() * 14 - 7, 0],
    });

  // Mosaic floor: grey chips, worn pale where the line stands and along the way to the door; a crack nobody has mended.
  shell.add(
    new THREE.PlaneGeometry(X1 - X0 + 1.6, Z1 - Z0 + 1.7, 70, 56).rotateX(-Math.PI / 2),
    (p) => {
      const c = mix('#b0ab9d', '#b9b4a5', 0.5 + 0.5 * Math.sin(p.x * 2.3 + Math.sin(p.z * 1.9) * 2));
      const line = Math.exp(-((p.z / 0.34) ** 2)) * (p.x > -1.6 ? 1 : 0.4),
        way = Math.exp(-(((p.z + 1.05) / 0.3) ** 2)) * (p.x < 0.4 ? 1 : 0.3);
      return c
        .lerp(C('#d8d2c1'), 0.55 * Math.max(line, way))
        .lerp(C('#7f786a'), Math.abs(p.z - 1.3 - 0.12 * Math.sin(p.x * 4)) < 0.03 && p.x < -1.2 ? 0.5 : 0);
    },
    { at: [(X0 + X1) / 2 + 0.8, 0, (Z0 + Z1) / 2 - 0.85], of: 'floor' },
  );
  // Thin strips part the mosaic into squares.
  for (let x = X0 + 0.55; x < X1; x += 1.08) shell.box([0.011, 0.002, Z1 - Z0], '#8b8474', { at: [x, 0.0006, (Z0 + Z1) / 2], of: 'plain' });
  for (let z = Z0 + 0.4; z < Z1; z += 1.08) shell.box([X1 - X0, 0.002, 0.011], '#8b8474', { at: [(X0 + X1) / 2, 0.0006, z], of: 'plain' });
  shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 4, 4).rotateX(Math.PI / 2), '#e9e5d8', {
    at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2],
    of: 'plaster',
  });
  shell.box([X1 - X0, 0.24, 0.2], '#e2ddcd', { at: [(X0 + X1) / 2, H - 0.12, -0.55], of: 'plaster' });

  // Steel chairs in rows of three, bolted to a beam. One seat has lost its paint.
  for (const [i, x] of SEATS.entries()) {
    const rows: P3[][] = [],
      paint = i === 4 ? '#9aa39f' : '#5f8794';
    for (const [y, z] of [
      [0.425, 0.24],
      [0.412, 0.2],
      [0.4, 0.05],
      [0.402, -0.12],
      [0.43, -0.19],
      [0.56, -0.235],
      [0.72, -0.27],
      [0.83, -0.3],
      [0.845, -0.315],
    ] as const)
      rows.push(
        Array.from({ length: 9 }, (_, j) => {
          const s = (j - 4) / 4;
          return [x + s * 0.235, y + 0.012 * s * s, SEAT_Z + z + 0.012 * s * s] as P3;
        }),
      );
    k.sheet(rows, (p) => (Math.sin(p.x * 95) > 0.55 ? mix(paint, '#2f4048', 0.4) : C(paint)), { of: 'metal' });
  }
  for (const a of [0, 3]) {
    const x0 = SEATS[a]!,
      x1 = SEATS[a + 2]!;
    m.box([x1 - x0 + 0.46, 0.04, 0.05], '#6f7a78', { at: [(x0 + x1) / 2, 0.365, SEAT_Z - 0.02] });
    for (const x of [x0 + 0.12, x1 - 0.12]) {
      m.rod([x, 0.36, SEAT_Z - 0.02], [x, 0.03, SEAT_Z - 0.02], 0.022, '#7b8684');
      m.box([0.05, 0.03, 0.5], '#7b8684', { at: [x, 0.015, SEAT_Z - 0.02] });
    }
  }
  // What people brought: a cloth bag with a water bottle, an X-ray envelope kept on a seat, a pair of sandals at the door.
  k.soft(
    [0.36, 0.3, 0.13],
    0.05,
    (p) =>
      Math.abs(p.y - 0.12) < 0.018 || Math.abs(p.y - 0.2) < 0.01 ? C('#d9c08a') : mix('#8d4a43', '#7c3f3a', 0.5 + 0.5 * Math.sin(p.x * 70)),
    { at: [-1.16, 0.15, SEAT_Z + 0.36], turn: [-6, 22, 4], of: 'cloth' },
  );
  for (const z of [-0.03, 0.035])
    k.pipe(
      [
        [-1.25, 0.27, SEAT_Z + 0.38 + z],
        [-1.23, 0.4, SEAT_Z + 0.37 + z * 0.4],
        [-1.1, 0.41, SEAT_Z + 0.33 + z * 0.4],
        [-1.07, 0.27, SEAT_Z + 0.32 + z],
      ],
      0.008,
      '#6f3833',
      10,
    );
  k.turned(
    [
      [0, 0],
      [0.034, 0],
      [0.036, 0.15],
      [0.015, 0.19],
      [0.016, 0.21],
      [0, 0.21],
    ],
    (p) => (p.y > 0.5 ? C('#3f7fbf') : C('#cfe4e6')),
    { at: [-1.0, 0, SEAT_Z + 0.42], turn: [0, 0, 4], of: 'plain' },
  );
  k.box([0.3, 0.012, 0.38], '#c79f63', { at: [SEATS[3]!, 0.425, SEAT_Z + 0.03], turn: [2, 13, 0] }).box([0.12, 0.003, 0.07], '#f3ead2', {
    at: [SEATS[3]! + 0.03, 0.4335, SEAT_Z + 0.08],
    turn: [2, 13, 0],
  });
  for (const [x, t, c] of [
    [-2.52, 12, '#5b4334'],
    [-2.41, -5, '#5b4334'],
    [-2.6, 40, '#7a3f52'],
    [-2.72, 58, '#7a3f52'],
  ] as const)
    k.soft([0.085, 0.022, 0.235], 0.01, c, { at: [x, 0.012, Z0 + (c === '#5b4334' ? 0.2 : 0.42)], turn: [0, t, 0], of: 'plain' }).pipe(
      [
        [x - 0.035, 0.02, Z0 + (c === '#5b4334' ? 0.23 : 0.45)],
        [x, 0.055, Z0 + (c === '#5b4334' ? 0.25 : 0.47)],
        [x + 0.035, 0.02, Z0 + (c === '#5b4334' ? 0.23 : 0.45)],
      ],
      0.007,
      c,
      6,
    );
  // Bins with lids, a drinking water jar with a steel glass, wires along the wall to a switch board.
  for (const [i, c] of ['#3f4a4c', '#d1a93c'].entries())
    k.turned(
      [
        [0, 0],
        [0.13, 0],
        [0.155, 0.46],
        [0.165, 0.47],
        [0.15, 0.56],
        [0, 0.6],
      ],
      (p) => (p.y > 0.46 ? mix(c, '#ffffff', 0.12) : C(c)),
      { at: [2.36 - i * 0.02, 0, Z0 + 0.26 + i * 0.37], of: 'plain' },
    );
  k.box([0.42, 0.62, 0.36], '#8a6a4c', { at: [X0 + 0.3, 0.31, -1.35] }).turned(
    [
      [0, 0],
      [0.15, 0.0],
      [0.16, 0.3],
      [0.13, 0.36],
      [0.14, 0.38],
      [0, 0.42],
    ],
    (p) => (p.y > 0.96 ? C('#3f7fbf') : C('#a9cfe2')),
    { at: [X0 + 0.3, 0.62, -1.35], of: 'plain' },
  );
  m.turned(
    [
      [0.028, 0],
      [0.034, 0.1],
      [0.03, 0.1],
      [0, 0.005],
    ],
    '#cfd6d4',
    { at: [X0 + 0.42, 0.62, -1.2] },
  );
  k.box([0.2, 0.15, 0.03], '#f0ebdc', { at: [-2.05, 1.52, Z0 + 0.015] });
  for (let i = 0; i < 4; i++)
    k.box([0.022, 0.05, 0.02], '#d5cfbd', { at: [-2.12 + i * 0.045, 1.52, Z0 + 0.03], turn: [i % 2 ? 9 : -9, 0, 0] });
  k.pipe(
    [
      [-2.05, 1.59, Z0 + 0.012],
      [-2.06, 2.4, Z0 + 0.012],
      [-2.03, 2.98, Z0 + 0.012],
    ],
    0.007,
    '#d9d3c2',
    8,
  ).pipe(
    [
      [-2.03, 2.98, Z0 + 0.012],
      [0, 2.965, Z0 + 0.012],
      [2.6, 2.985, Z0 + 0.012],
    ],
    0.007,
    '#d9d3c2',
    12,
  );
  // Chewed betel has been spat in the corner, as everywhere.
  for (let i = 0; i < 9; i++)
    k.add(new THREE.CircleGeometry(0.018 + r() * 0.03, 9), '#8d5647', {
      at: [2.45 - r() * 0.24, 0.1 + r() * 0.34, Z0 + 0.004 + i * 0.0004],
      scale: [1, 1 + r() * 1.4, 1],
      of: 'plaster',
    });

  // The help desk by the other wall: a plain table with a cloth, a register, a bell.
  const desk: P3 = [-3.18, 0.74, 0.62];
  k.soft([0.62, 0.035, 1.15], 0.01, (p) => mix('#7d5b40', '#94704f', 0.5 + 0.5 * Math.sin(p.x * 50 + Math.sin(p.z * 5) * 2)), {
    at: desk,
    of: 'wood',
  });
  for (const x of [-0.25, 0.25])
    for (const z of [-0.5, 0.5]) k.box([0.05, 0.72, 0.05], '#6d4f38', { at: [desk[0] + x, 0.36, desk[2] + z] });
  k.box([0.02, 0.4, 1.0], '#8a6648', { at: [desk[0] + 0.26, 0.52, desk[2]] });
  k.box([0.28, 0.025, 0.4], '#3f6a74', { at: [desk[0] - 0.06, 0.77, desk[2] + 0.02], turn: [0, 4, 0] }).box(
    [0.26, 0.008, 0.38],
    '#f5efdd',
    { at: [desk[0] - 0.06, 0.787, desk[2] + 0.02], turn: [0, 4, 0] },
  );
  for (let i = 0; i < 6; i++)
    k.box([0.15, 0.003, 0.21], i % 2 ? '#f3ecd8' : '#e9dcbc', {
      at: [desk[0] + 0.1, 0.76 + i * 0.0032, desk[2] + 0.4],
      turn: [0, 8 + ((i * 7) % 11), 0],
    });
  k.rod([desk[0] - 0.02, 0.796, desk[2] - 0.03], [desk[0] + 0.07, 0.796, desk[2] + 0.06], 0.0042, '#2f4fa0');
  k.turned(
    [
      [0, 0],
      [0.045, 0],
      [0.045, 0.1],
      [0.041, 0.1],
      [0.04, 0.01],
      [0, 0.01],
    ],
    '#b8574c',
    { at: [desk[0] + 0.12, 0.758, desk[2] - 0.38], of: 'plain' },
  );
  for (let i = 0; i < 4; i++)
    k.rod(
      [desk[0] + 0.12, 0.765, desk[2] - 0.38],
      [desk[0] + 0.1 + i * 0.017, 0.9 + (i % 2) * 0.012, desk[2] - 0.41 + i * 0.014],
      0.004,
      ['#2f3436', '#2f4fa0', '#2f3436', '#c0392b'][i]!,
    );
  k.soft([0.42, 0.05, 0.42], 0.02, '#8a5a3f', { at: [-3.78, 0.385, 0.62], of: 'plain' }).soft([0.05, 0.4, 0.4], 0.02, '#8a5a3f', {
    at: [-3.99, 0.75, 0.62],
    turn: [0, 0, 5],
    of: 'plain',
  });
  for (const x of [-3.95, -3.61]) for (const z of [0.45, 0.79]) k.rod([x, 0, z], [x, 0.38, z], 0.015, '#6d5138');
  k.soft([0.42, 0.05, 0.42], 0.02, '#4f6f80', { at: [X1 + 0.62, 0.515, 0.02], of: 'plain' });
  k.box([0.42, 0.035, 1.5], '#8a6a4c', { at: [X1 + 0.2, SILL - 0.27, 0.1] });

  // Behind the curtain: a light wall, a corner of a table.
  shell.add(new THREE.PlaneGeometry(2.2, H, 6, 10), '#f4efdf', { at: [-3.34, H / 2, Z0 - 1.5], of: 'plaster' });
  k.box([0.7, 0.04, 0.5], '#8a6648', { at: [-3.55, 0.74, Z0 - 0.95] }).box([0.66, 0.7, 0.03], '#7d5b40', { at: [-3.55, 0.37, Z0 - 0.72] });
  shell
    .add(new THREE.PlaneGeometry(1.5, H, 2, 2), '#e8e2cf', { at: [-4.1, H / 2, Z0 - 0.75], turn: [0, 90, 0], of: 'plaster' })
    .add(new THREE.PlaneGeometry(1.5, H, 2, 2), '#e8e2cf', { at: [-2.6, H / 2, Z0 - 0.75], turn: [0, -90, 0], of: 'plaster' });
  m.rod([-3.82, 1.95, Z0 + 0.05], [-2.86, 1.95, Z0 + 0.05], 0.009, '#b9b29d');

  const add = (g: THREE.BufferGeometry, mat: THREE.Material, cast = true) => {
    const x = new THREE.Mesh(g, mat);
    x.castShadow = cast;
    x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
    return x;
  };
  add(shell.merge(), placeMaterial(u, { grain: 0.05 }), false);
  add(k.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }));
  add(m.merge(), placeMaterial(u, { roughness: 0.38, metalness: 0.45, grain: 0 }));

  /* The curtain at the doctor's door, pushed half aside: the wind from the yard moves it. */
  const fold = new Kit(high),
    cloth: P3[][] = [];
  for (let i = 0; i <= 12; i++)
    cloth.push(
      Array.from(
        { length: 27 },
        (_, j) =>
          [-0.03 + (j / 26) * (0.56 - 0.05 * Math.sin((i / 12) * Math.PI)), -i * 0.142, 0.028 * Math.sin(j * 1.32 + i * 0.05)] as P3,
      ),
    );
  fold.sheet(cloth, (p) => (p.y < -1.55 && p.y > -1.62 ? C('#efe6cf') : mix('#6a9a86', '#5b8a77', 0.5 + 0.5 * Math.sin(p.x * 60))), {
    of: 'cloth',
  });
  const curtain = add(fold.merge(), placeMaterial(u, { grain: 0.08, side: THREE.DoubleSide }));
  curtain.position.set(-3.79, 1.94, Z0 + 0.05);

  /* Signs. Blue boards with white letters are the hospital's own; paper ones were taped up later and hang a little crooked. */
  const sign = (text: string, w: number, h: number, ink: string, paper: string, at: P3, turn = 0, tilt = 0) => {
    const b = board(text, w, h, ink, paper, u);
    b.position.set(...at);
    b.rotation.set(0, turn * THREE.MathUtils.DEG2RAD, tilt * THREE.MathUtils.DEG2RAD);
    group.add(b);
  };
  sign('মানসিক রোগ বিভাগ', 1.06, 0.25, '#ffffff', '#1f5f8a', [-3.34, 2.36, Z0 + 0.03]);
  sign('কক্ষ ১০৭', 0.32, 0.14, '#1f3f4f', '#f6efdc', [-2.64, 1.72, Z0 + 0.02], 0, -1.5);
  sign('টিকিট', 0.7, 0.24, '#ffffff', '#1f5f8a', [X1 - 0.03, 2.22, 0.02], -90);
  sign('পুরুষ', 0.4, 0.15, '#22333a', '#f6efdc', [X1 - 0.02, 1.9, 0.02], -90, 1);
  sign('মহিলা', 0.4, 0.15, '#22333a', '#f6efdc', [X1 - 0.02, 1.9, -1.3], -90, -1.5);
  sign('অনুসন্ধান', 0.62, 0.2, '#ffffff', '#2f7a5c', [X0 + 0.03, 1.75, 0.62], 90);
  sign('দালাল থেকে সাবধান', 0.54, 0.17, '#a5342b', '#fbf3df', [2.36, 1.57, Z0 + 0.02], 0, 2);
  const paper = (w: number, h: number, at: P3, tilt: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) => {
    const p = drawn(w, h, draw, 320);
    p.position.set(...at);
    p.rotation.z = tilt;
    group.add(p);
    (p.material as THREE.MeshBasicMaterial).color.setScalar(0.86);
    return p;
  };
  const say = (g: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, ink: string) => {
    g.fillStyle = ink;
    g.font = `600 ${size}px ${FONT}`;
    g.textAlign = 'center';
    g.fillText(text, x, y);
  };
  // A poster: two people on one bench, talking.
  const poster = paper(0.5, 0.66, [0.02, 2.12, Z0 + 0.02], 0.02, (g, w, h) => {
    g.fillStyle = '#f7ecd0';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#f3cf8e';
    g.fillRect(0, 0, w, h * 0.645);
    g.fillStyle = '#fbe6b4';
    g.beginPath();
    g.arc(w * 0.5, h * 0.16, w * 0.09, 0, 7);
    g.fill();
    for (const [x, d, c, hair] of [
      [0.33, 1, '#3f7f77', '#2b211d'],
      [0.67, -1, '#b8574c', '#e9dcc0'],
    ] as const) {
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(w * (x - 0.12), h * 0.62);
      g.bezierCurveTo(w * (x - 0.13), h * 0.42, w * (x + 0.13), h * 0.42, w * (x + 0.12), h * 0.62);
      g.fill();
      g.lineWidth = w * 0.045;
      g.lineCap = 'round';
      g.strokeStyle = c;
      g.beginPath();
      g.moveTo(w * (x + 0.07 * d), h * 0.51);
      g.lineTo(w * (x + 0.15 * d), h * 0.565);
      g.stroke();
      g.fillStyle = hair;
      g.beginPath();
      g.arc(w * (x - 0.012 * d), h * 0.375, w * 0.082, 0, 7);
      g.fill();
      g.fillStyle = '#8a5f45';
      g.beginPath();
      g.ellipse(w * (x + 0.022 * d), h * 0.385, w * 0.056, w * 0.066, 0, 0, 7);
      g.fill();
    }
    g.fillStyle = '#6d4f38';
    g.fillRect(w * 0.16, h * 0.62, w * 0.68, h * 0.025);
    say(g, 'মনের কষ্টও', w / 2, h * 0.78, w * 0.12, '#2f4a50');
    say(g, 'ডাক্তারকে বলা যায়', w / 2, h * 0.91, w * 0.105, '#2f4a50');
  });
  const notices = [
    paper(0.21, 0.29, [-2.26, 1.86, Z0 + 0.018], -0.05, lines),
    paper(0.21, 0.29, [-2.3, 2.2, Z0 + 0.016], 0.03, lines),
    paper(0.21, 0.28, [2.3, 1.95, Z0 + 0.018], 0.06, lines),
  ];
  function lines(g: CanvasRenderingContext2D, w: number, h: number) {
    g.fillStyle = '#fbf7ea';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#5b6468';
    g.fillRect(w * 0.3, h * 0.08, w * 0.4, h * 0.03);
    for (let i = 0; i < 9; i++) g.fillRect(w * 0.12, h * (0.2 + i * 0.075), w * (i % 4 === 3 ? 0.45 : 0.76), h * 0.012);
  }

  /* The slip: the first small thing that is done. */
  const slip = drawn(
    0.105,
    0.15,
    (g, w, h) => {
      g.fillStyle = '#fdf6df';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#3f6f8a';
      g.lineWidth = w * 0.012;
      g.strokeRect(w * 0.05, h * 0.035, w * 0.9, h * 0.93);
      say(g, 'বহির্বিভাগ টিকিট', w / 2, h * 0.15, w * 0.105, '#1f4f6a');
      g.textAlign = 'left';
      for (const [i, t] of ['নাম:', 'বয়স:', 'বিভাগ: মানসিক'].entries()) {
        g.fillStyle = '#3f4a4e';
        g.font = `500 ${w * 0.085}px ${FONT}`;
        g.fillText(t, w * 0.11, h * (0.31 + i * 0.13));
      }
      g.strokeStyle = '#2f4fa0';
      g.beginPath();
      for (const [y, n] of [
        [0.3, 9],
        [0.43, 3],
      ] as const)
        for (let i = 0; i <= n * 6; i++) {
          const x = w * (0.32 + i * 0.0105),
            q = h * y - Math.abs(Math.sin(i * 1.1)) * h * 0.028;
          if (i) g.lineTo(x, q);
          else g.moveTo(x, q);
        }
      g.stroke();
      g.strokeStyle = 'rgba(150,50,70,.65)';
      g.lineWidth = w * 0.02;
      g.beginPath();
      g.ellipse(w * 0.7, h * 0.79, w * 0.17, h * 0.09, -0.3, 0, 7);
      g.stroke();
    },
    320,
  );
  slip.rotation.set(-Math.PI / 2, 0, -1.25);
  slip.position.set(SHELF[0] - 0.02, SHELF[1] + 0.004, SHELF[2] + 0.02);
  group.add(slip);
  const paperLight = slip.material as THREE.MeshBasicMaterial;

  // Two tubes on the beam. They are lit all day, and the daylight is stronger.
  const tube = new THREE.MeshBasicMaterial({ color: '#f4f8f2' });
  for (const x of [-2.2, 0.9]) {
    const g = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.15, 8).rotateZ(Math.PI / 2), tube);
    g.position.set(x, H - 0.3, -0.43);
    group.add(g);
  }
  const far = new Kit(high);
  tree(far, [-3.0, -1.4, -9.5], 5.4, r, 2);
  tree(far, [2.9, -1.2, -10.5], 5.8, r, 2);
  add(far.merge(), placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }), false);
  const dome = sky(u, { top: '#8fbfd6', low: '#f0eede', glow: '#ffe9bd', sun: new THREE.Vector3(-0.5, 0.6, 0.6), cloud: 0.7 });
  group.add(dome);

  let called = 0;

  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'rafi', at: [0, 0, 0], turn: 58, pose: 'standing' },
      { id: 'near', who: 'khala', at: [SEATS[2]!, 0, SEAT_Z - 0.02], turn: 14, pose: 'sit' },
      { id: 'ahead', who: 'karim', at: [0.92, 0, -0.03], turn: 82, pose: 'stand', look: { tint: { pants: '#b9b3d6' } } },
      { id: 'helper', who: 'salma', at: [-3.78, 0, 0.62], turn: 78, pose: 'hear', look: { tint: { cloth: '#f0e6d8', scarf: '#ffe9cf' } } },
      { id: 'first', who: 'badol', at: [1.92, 0, 0.05], turn: 92, pose: 'wonder', extra: true },
      { id: 'clerk', who: 'nazma', at: [X1 + 0.62, 0.13, 0.02], turn: -90, pose: 'write', extra: true },
      { id: 'elder', who: 'chacha', at: [SEATS[0]!, 0, SEAT_Z - 0.02], turn: -4, pose: 'doze', extra: true },
      { id: 'other', who: 'jamila', at: [SEATS[4]!, 0, SEAT_Z - 0.02], turn: 8, pose: 'phone', extra: true },
      {
        id: 'after',
        who: 'selim',
        at: [-1.02, 0, 0.1],
        turn: 74,
        pose: 'heed',
        look: { tint: { cloth: '#e8c6a4', pants: '#d8b0a0' } },
        extra: true,
      },
    ],
    light: { sun: '#fff1d2', sunAt: [-2.6, 3.4, 3.2], sunPower: 2.35, sky: '#e6ece6', ground: '#aca48f', fill: 1.1 },
    shots: {
      wide: { target: [-0.35, 1.1, -0.7], dir: [0.14, 0.2, 1], radius: 2.05, fov: 54, tall: [-0.1, 1.15, -0.6] },
      line: { target: [0.75, 1.15, -0.2], dir: [-0.85, 0.16, 1], radius: 1.35, fov: 50, tall: [0.5, 1.2, -0.1] },
      pair: { target: [-0.42, 1.05, -0.75], dir: [0.42, 0.12, 1], radius: 1.0, fov: 46, tall: [-0.35, 1.05, -0.7] },
      face: { target: [0.02, 1.47, 0.02], dir: [0.72, 0.02, 0.72], radius: 0.27, fov: 34 },
      door: { target: [-3.2, 1.35, Z0 + 0.1], dir: [0.5, 0.05, 1], radius: 1.05, fov: 46 },
      window: { target: [X1 - 0.1, 1.42, 0.02], dir: [-1, 0.1, 0.62], radius: 0.7, fov: 44 },
      ticket: { target: [SHELF[0] - 0.02, SHELF[1], SHELF[2]], dir: [-0.8, 1, 0.3], radius: 0.18, fov: 36 },
      desk: { target: [-3.5, 1.05, 0.62], dir: [1, 0.16, 0.55], radius: 0.72, fov: 44 },
    },
    marks: {
      ticket: [SHELF[0] - 0.02, SHELF[1] + 0.03, SHELF[2]],
      door: [-3.1, 1.4, Z0 + 0.1],
      desk: [desk[0], 0.86, desk[2]],
      bench: [SEATS[2]!, 0.9, SEAT_Z + 0.1],
      poster: [0.02, 2.12, Z0 + 0.05],
    },
    update(t, dt, moving, _stretch, s, still) {
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      const clock = moving ? t : 1.4,
        dim = 1 - 0.85 * u.uDim.value;
      curtain.rotation.x = -0.02 - 0.018 * Math.sin(clock * 0.7);
      curtain.rotation.y = 0.02 * Math.sin(clock * 0.53 + 1);
      const want = s.glow.includes('ticket') ? 1 : 0;
      called = still ? want : THREE.MathUtils.damp(called, want, 4, dt);
      const paperTone = 0.86 * dim;
      for (const p of [poster, ...notices]) (p.material as THREE.MeshBasicMaterial).color.setScalar(paperTone);
      paperLight.color.setScalar((0.88 + 0.12 * called) * dim);
      tube.color.set('#f4f8f2').multiplyScalar(dim);
    },
  };
};
