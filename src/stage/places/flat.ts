import * as THREE from 'three';
import { Kit, crown, mix, placeMaterial, seeded, smooth, type P3 } from '../kit';
import { city } from './city';
import { sky } from './outside';
import type { PlaceMaker } from './types';
import { drawn, frame, halo, wall, type Gap, type Wall } from './walls';

const X0 = -2.15,
  X1 = 2.35,
  Z0 = -0.72,
  Z1 = 2.9,
  H = 2.82,
  OUT = X1 + 1.12,
  SEAT = 0.405;
const BACK: Wall = { foot: [(X0 + X1) / 2, 0, Z0], turn: 0, w: X1 - X0, h: H },
  LEFT: Wall = { foot: [X0, 0, (Z0 + Z1) / 2], turn: 90, w: Z1 - Z0, h: H },
  RIGHT: Wall = { foot: [X1, 0, (Z0 + Z1) / 2], turn: -90, w: Z1 - Z0, h: H };
/** Along the right wall the numbers run towards +z. */
const GLASS: Gap = [-1.45, 0.35, 0.02, 2.15],
  GZ = RIGHT.foot[2] + (GLASS[0] + GLASS[1]) / 2;
const TABLE: P3 = [0.2, 0.42, 0.92],
  PHONE: P3 = [TABLE[0] + 0.3, TABLE[1] + 0.012, TABLE[2] + 0.02];

/**
 * The drawing room of a flat on the fifth floor, on an afternoon in the city: covers on the sofa, the good plates behind glass, a balcony
 * closed in by its grille with a garden in tubs. Shoes for four stand at the door. A room can have everything and still be quiet.
 */
export const flat: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(514),
    shell = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  const C = (hex: string) => new THREE.Color(hex);

  /* Distemper in one colour with one darker wall, a grey line where the sofa back has touched it for years. */
  const paint = (p: THREE.Vector3) => {
    if (p.y < 0.1) return C('#a88d78');
    const n = 0.5 + 0.5 * Math.sin(p.x * 1.9 + p.y * 2.3 + p.z * 1.6),
      back = Math.abs(p.z - Z0) < 0.02;
    const c = back ? mix('#c9d6c4', '#bccbb8', n) : mix('#f0e6d2', '#e7dbc4', n);
    return c
      .lerp(C('#a79f8c'), back && Math.abs(p.x) < 1.05 ? 0.3 * Math.exp(-(((p.y - 0.9) / 0.05) ** 2)) : 0)
      .lerp(C('#bcae94'), 0.35 * smooth(2.55, 2.82, p.y + 0.08 * Math.sin(p.x * 5 + p.z * 4)));
  };
  wall(shell, paint, BACK);
  wall(shell, paint, LEFT);
  wall(shell, paint, RIGHT, GLASS);
  shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 4, 4).rotateX(Math.PI / 2), '#f3ede0', {
    at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2],
    of: 'plaster',
  });
  // Glossy tiles, each a little different; thin joints. A rug whose fringe has been combed.
  shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0 + 1, 4, 4).rotateX(-Math.PI / 2), '#a79c89', {
    at: [(X0 + X1) / 2, -0.002, (Z0 + Z1) / 2 + 0.5],
    of: 'plain',
  });
  for (let x = X0; x < X1 - 0.05; x += 0.45)
    for (let z = Z0; z < Z1 + 0.9; z += 0.45)
      shell.box([0.443, 0.004, 0.443], mix('#e6dcc8', '#d9cdb6', r()).getHexString().replace(/^/, '#'), {
        at: [x + 0.225, 0, z + 0.225],
        of: 'floor',
      });
  k.add(
    new THREE.PlaneGeometry(1.75, 1.12, 70, 45).rotateX(-Math.PI / 2),
    (p) => {
      const x = Math.abs(p.x - 0.2),
        z = Math.abs(p.z - 0.92);
      return x > 0.8 || z > 0.49
        ? C('#7c3f3a')
        : x > 0.72 || z > 0.41
          ? C('#e3cfa2')
          : Math.abs(((x * 7) % 1) - 0.5) + Math.abs(((z * 7) % 1) - 0.5) < 0.3
            ? C('#d9a95f')
            : mix('#9b4a42', '#8a433d', 0.5 + 0.5 * Math.sin(p.x * 60));
    },
    { at: [0.2, 0.011, 0.92], of: 'cloth' },
  );
  for (let i = 0; i < (high ? 56 : 28); i++)
    for (const s of [-1, 1])
      k.box([0.06, 0.003, 0.008], '#e9dcbc', {
        at: [0.2 + s * 0.9, 0.005, 0.39 + (i * 1.06) / (high ? 55 : 27)],
        turn: [0, r() * 16 - 8, 0],
        of: 'cloth',
      });

  /* The sofa and one chair of the set, in dark wood, with crocheted covers on the backs and arms. */
  const wood = (p: THREE.Vector3) => mix('#5c3a28', '#744b33', 0.5 + 0.5 * Math.sin(p.x * 40 + p.y * 21 + Math.sin(p.z * 9)));
  const sofa = (w: number, seats: number, at: P3, turn: number) => {
    const g = new Kit(high),
      half = w / 2;
    for (let i = 0; i < seats; i++) {
      const x = -half + (w / seats) * (i + 0.5),
        one = w / seats - 0.02;
      g.soft([one, 0.15, 0.6], 0.045, (p) => mix('#a5533f', '#93472f', 0.5 + 0.5 * Math.sin(p.x * 55) * Math.sin(p.z * 55)), {
        at: [x, SEAT - 0.075, 0.02],
        of: 'cloth',
      }).soft([one, 0.42, 0.13], 0.05, (p) => mix('#a5533f', '#93472f', 0.5 + 0.5 * Math.sin(p.x * 55) * Math.sin(p.y * 55)), {
        at: [x, SEAT + 0.21, -0.3],
        turn: [-10, 0, 0],
        of: 'cloth',
      });
    }
    g.box([w + 0.08, 0.1, 0.64], wood, { at: [0, 0.2, 0] }).box([w + 0.14, 0.07, 0.05], wood, {
      at: [0, SEAT + 0.47, -0.4],
      turn: [-10, 0, 0],
    });
    for (const s of [-1, 1]) {
      g.soft([0.09, 0.05, 0.68], 0.018, wood, { at: [s * (half + 0.05), SEAT + 0.2, 0] })
        .box([0.07, SEAT + 0.18, 0.07], wood, { at: [s * (half + 0.05), (SEAT + 0.18) / 2, 0.29] })
        .box([0.07, SEAT + 0.42, 0.07], wood, { at: [s * (half + 0.05), (SEAT + 0.42) / 2, -0.34] });
      g.box([0.13, 0.006, 0.34], (p) => lace(p.x, p.z), { at: [s * (half + 0.05), SEAT + 0.229, 0.06], of: 'cloth' });
    }
    for (let i = 0; i < seats; i++) {
      const x = -half + (w / seats) * (i + 0.5),
        rows: P3[][] = [];
      for (let a = 0; a <= 8; a++)
        rows.push(
          Array.from({ length: 17 }, (_, b) => {
            const q = b / 16 - 0.5,
              y = SEAT + 0.44 - a * 0.026 - 0.02 * Math.abs(Math.sin(q * 25)) * (a / 8);
            return [x + q * 0.4, y, -0.228 - (y - SEAT - 0.21) * 0.176] as P3;
          }),
        );
      g.sheet(rows, (p) => lace(p.x, p.y), { of: 'cloth' });
    }
    k.add(g.merge(), null, { at, turn: [0, turn, 0] });
  };
  function lace(a: number, b: number) {
    return Math.sin(a * 130) * Math.sin(b * 130) > 0.35 ? C('#cdbfa3') : C('#fbf6e8');
  }
  sofa(1.72, 3, [0, 0, -0.04], 0);
  sofa(0.62, 1, [-1.5, 0, 0.98], 74);
  k.soft(
    [0.36, 0.34, 0.12],
    0.05,
    (p) =>
      Math.abs(Math.hypot(p.x - 0.68, p.y - 0.6) - 0.09) < 0.014 ? C('#f4e3b4') : mix('#3f7c80', '#356b70', 0.5 + 0.5 * Math.sin(p.x * 60)),
    { at: [0.68, SEAT + 0.17, -0.12], turn: [-16, -8, 5], of: 'cloth' },
  );

  /* The low table: tea that has gone cold, a remote still in its polythene, today's paper with a pair of glasses on it. */
  k.box([1.0, 0.025, 0.52], '#8fb3ae', { at: [TABLE[0], TABLE[1] - 0.012, TABLE[2]], of: 'plain' }).box([0.92, 0.03, 0.44], wood, {
    at: [TABLE[0], 0.16, TABLE[2]],
  });
  for (const x of [-0.45, 0.45])
    for (const z of [-0.22, 0.22])
      k.box([0.045, TABLE[1] - 0.025, 0.045], wood, { at: [TABLE[0] + x, (TABLE[1] - 0.025) / 2, TABLE[2] + z] });
  const cup = (x: number, z: number) => {
    k.turned(
      [
        [0, 0],
        [0.06, 0.004],
        [0.072, 0.013],
        [0.07, 0.015],
        [0.05, 0.007],
        [0, 0.007],
      ],
      '#f7f3e8',
      { at: [x, TABLE[1], z], of: 'plain' },
    )
      .turned(
        [
          [0, 0.008],
          [0.022, 0.008],
          [0.038, 0.06],
          [0.036, 0.061],
          [0.02, 0.013],
        ],
        (p) => (p.y > TABLE[1] + 0.052 ? C('#c9a24a') : C('#f7f3e8')),
        { at: [x, TABLE[1], z], of: 'plain' },
      )
      .turned(
        [
          [0, 0.05],
          [0.034, 0.05],
        ],
        '#a5703f',
        { at: [x, TABLE[1], z], of: 'plain' },
      )
      .ring(0.014, 0.004, '#f7f3e8', { at: [x + 0.044, TABLE[1] + 0.036, z] });
  };
  cup(TABLE[0] - 0.02, TABLE[2] - 0.13);
  k.soft([0.2, 0.018, 0.05], 0.007, '#2f3336', {
    at: [TABLE[0] + 0.16, TABLE[1] + 0.012, TABLE[2] + 0.17],
    turn: [0, 18, 0],
    of: 'plain',
  }).soft([0.225, 0.024, 0.06], 0.009, '#7d8a8c', {
    at: [TABLE[0] + 0.16, TABLE[1] + 0.009, TABLE[2] + 0.172],
    turn: [0, 18, 0],
    of: 'plain',
  });
  for (let i = 0; i < 6; i++)
    k.box([0.008, 0.003, 0.008], i ? '#c9cfcc' : '#c2473d', {
      at: [TABLE[0] + 0.095 + i * 0.024, TABLE[1] + 0.0225, TABLE[2] + 0.19 - i * 0.008],
      of: 'plain',
    });
  k.soft([0.34, 0.014, 0.24], 0.006, '#ece6d6', {
    at: [TABLE[0] - 0.29, TABLE[1] + 0.008, TABLE[2] + 0.06],
    turn: [0, -9, 0],
    of: 'plain',
  });
  for (const q of [-1, 1])
    k.ring(0.02, 0.0018, '#3a2c22', { at: [TABLE[0] - 0.24 + q * 0.025, TABLE[1] + 0.0195, TABLE[2] + 0.1], turn: [90, 0, 0] }).rod(
      [TABLE[0] - 0.24 + q * 0.045, TABLE[1] + 0.02, TABLE[2] + 0.085],
      [TABLE[0] - 0.24 - q * 0.03, TABLE[1] + 0.02, TABLE[2] + 0.074 + q * 0.004],
      0.0015,
      '#3a2c22',
    );
  k.soft([0.075, 0.009, 0.155], 0.004, '#23282b', { at: [PHONE[0], PHONE[1] - 0.007, PHONE[2] - 0.06], turn: [0, -14, 0], of: 'plain' });

  /* The showcase: dinner set for guests, cups that nobody uses, a trophy, a doll in its box. */
  const S: P3 = [X0 + 0.19, 0, 2.05],
    shelf = [0.12, 0.62, 1.0, 1.38, 1.76] as const;
  k.box([0.03, 1.8, 1.15], '#4f3323', { at: [X0 + 0.02, 0.92, S[2]] });
  for (const y of shelf) k.box([0.34, 0.026, 1.12], wood, { at: [S[0], y, S[2]] });
  for (const z of [-0.57, 0, 0.57]) k.box([0.36, 1.74, 0.03], wood, { at: [S[0], 0.93, S[2] + z] });
  k.box(
    [0.02, 0.47, 1.1],
    (p) => (Math.abs(Math.abs(p.z - S[2]) - 0.28) < 0.2 && Math.abs(p.y - 0.37) < 0.17 ? C('#7d5238') : C('#5c3a28')),
    { at: [S[0] + 0.17, 0.37, S[2]] },
  ).box([0.42, 0.04, 1.2], wood, { at: [S[0], 1.82, S[2]] });
  for (const z of [-0.4, -0.29, -0.18])
    k.turned(
      [
        [0, 0],
        [0.08, 0.002],
        [0.105, 0.016],
        [0.108, 0.016],
        [0, -0.004],
      ],
      (p) => (Math.abs(Math.hypot(p.y - 1.12, p.z - S[2] - z) - 0.088) < 0.012 ? C('#4f7fa8') : C('#fbf8ef')),
      { at: [S[0] - 0.08, 1.125, S[2] + z], turn: [0, 0, -80], of: 'plain' },
    );
  for (let i = 0; i < 6; i++)
    k.turned(
      [
        [0, 0],
        [0.02, 0],
        [0.036, 0.055],
        [0.034, 0.056],
        [0.018, 0.004],
      ],
      i % 2 ? '#fbf8ef' : '#e9c9b4',
      { at: [S[0] - 0.05 + (i % 2) * 0.09, 1.395, S[2] - 0.46 + Math.floor(i / 2) * 0.15], of: 'plain' },
    );
  for (let i = 0; i < 4; i++)
    k.turned(
      [
        [0, 0],
        [0.024, 0],
        [0.004, 0.008],
        [0.004, 0.06],
        [0.03, 0.09],
        [0.026, 0.13],
        [0.024, 0.13],
      ],
      '#b9d3d3',
      { at: [S[0] + 0.02, 1.013, S[2] + 0.12 + i * 0.1], of: 'plain' },
    );
  m.turned(
    [
      [0, 0],
      [0.04, 0],
      [0.04, 0.03],
      [0.01, 0.05],
      [0.012, 0.09],
      [0.05, 0.13],
      [0.055, 0.19],
      [0.05, 0.19],
      [0, 0.12],
    ],
    '#d9b04f',
    { at: [S[0], 1.393, S[2] + 0.2] },
  );
  for (const [i, c] of ['#8c4f45', '#3f6f78', '#c9a24a', '#5b6f4a', '#7a4f6f', '#c9b48c'].entries())
    k.box([0.17, 0.2 + (i % 3) * 0.018, 0.032], c, {
      at: [S[0], 0.735 + (i % 3) * 0.009, S[2] - 0.45 + i * 0.036],
      turn: [i === 5 ? 9 : 0, 0, 0],
    });
  k.turned(
    [
      [0, 0],
      [0.08, 0],
      [0.09, 0.09],
      [0.05, 0.12],
      [0.045, 0.14],
      [0, 0.14],
    ],
    '#b9674a',
    { at: [S[0], 0.633, S[2] + 0.28], of: 'mud' },
  );

  /* Beside the sofa: the television on its cabinet under a cloth, the router with its lights, a stand fan. */
  k.box([0.92, 0.5, 0.36], wood, { at: [1.72, 0.25, Z0 + 0.2] }).box(
    [0.86, 0.004, 0.38],
    (p) => (p.z > Z0 + 0.35 || Math.abs(p.x - 1.72) > 0.4 ? lace(p.x, p.z) : C('#f3ecda')),
    { at: [1.72, 0.503, Z0 + 0.2], of: 'cloth' },
  );
  for (const x of [1.5, 1.94])
    k.box([0.4, 0.38, 0.012], '#7d5238', { at: [x, 0.25, Z0 + 0.385] }).ball(0.012, '#d9b04f', {
      at: [x + (x < 1.7 ? 0.15 : -0.15), 0.27, Z0 + 0.398],
    });
  k.soft([0.86, 0.5, 0.035], 0.008, '#23282b', { at: [1.72, 0.81, Z0 + 0.16], of: 'plain' })
    .box([0.82, 0.455, 0.002], (p) => mix('#1f2a30', '#4a5c62', smooth(0.5, 1.2, p.y + (p.x - 1.7) * 0.35)), {
      at: [1.72, 0.815, Z0 + 0.179],
      of: 'plain',
    })
    .box([0.3, 0.014, 0.16], '#23282b', { at: [1.72, 0.512, Z0 + 0.18] })
    .box([0.05, 0.07, 0.03], '#23282b', { at: [1.72, 0.545, Z0 + 0.15] });
  k.soft([0.17, 0.026, 0.11], 0.008, '#f3f1ea', { at: [1.5, 1.075, Z0 + 0.09], of: 'plain' });
  k.box([0.3, 0.018, 0.17], wood, { at: [1.5, 1.05, Z0 + 0.09] });
  for (const x of [-0.07, 0.07]) k.rod([1.5 + x, 1.08, Z0 + 0.05], [1.5 + x * 1.15, 1.25, Z0 + 0.04], 0.006, '#f3f1ea', 0.004);
  const F: P3 = [-1.62, 0, -0.34];
  m.turned(
    [
      [0, 0],
      [0.19, 0],
      [0.18, 0.02],
      [0.03, 0.04],
      [0, 0.04],
    ],
    '#4f7f9a',
    { at: F },
  )
    .rod([F[0], 0.03, F[2]], [F[0], 1.08, F[2]], 0.013, '#d3d8d5')
    .rod([F[0], 1.2, F[2] - 0.06], [F[0] + 0.02, 1.2, F[2] + 0.02], 0.05, '#4f7f9a', 0.04);
  for (const q of [0.2, 0.14, 0.07]) m.ring(q, 0.003, '#c9cfcc', { at: [F[0] + 0.02, 1.2, F[2] + 0.11], turn: [0, 12, 0] });
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * 6.283;
    m.rod(
      [F[0] + 0.03, 1.2, F[2] + 0.125],
      [F[0] + 0.02 + 0.2 * Math.cos(a), 1.2 + 0.2 * Math.sin(a), F[2] + 0.11 - 0.04 * Math.cos(a)],
      0.0018,
      '#c9cfcc',
    );
  }
  for (let i = 0; i < 3; i++)
    k.sheet(
      [0, 1, 2, 3].map((a) =>
        [-1, 0, 1].map((b) => {
          const t = 0.03 + a * 0.05,
            q = i * 2.094 + 0.5 + b * (0.22 + a * 0.1);
          return [F[0] + 0.02 + t * Math.cos(q), 1.2 + t * Math.sin(q), F[2] + 0.075 + b * 0.012] as P3;
        }),
      ),
      '#7fa8b8',
      { of: 'plain' },
    );

  /* The glass door slid open to the balcony; a grille from the parapet to the slab, tubs, and washing on a stand. */
  frame(shell, '#c3c8c4', RIGHT, GLASS);
  const gz = (x: number) => RIGHT.foot[2] + x;
  for (const x of [GLASS[0] + 0.03, (GLASS[0] + GLASS[1]) / 2 - 0.05])
    m.box([0.03, 2.1, 0.045], '#c3c8c4', { at: [X1 + 0.03, 1.08, gz(x)] });
  shell
    .box([OUT - X1 + 0.1, 0.1, 3.4], '#b9ae9c', { at: [(X1 + OUT) / 2, -0.05, GZ], of: 'floor' })
    .box([OUT - X1 + 0.2, 0.12, 3.4], '#d9cfba', { at: [(X1 + OUT) / 2, H - 0.16, GZ], of: 'plaster' })
    .box([0.1, 0.86, 3.4], (p) => mix('#d9cfba', '#b3a78f', smooth(0.5, 0, p.y)), { at: [OUT, 0.43, GZ], of: 'plaster' })
    .box([OUT - X1, H, 0.1], '#d3c8b2', { at: [(X1 + OUT) / 2, H / 2, GZ - 1.7], of: 'plaster' })
    .box([OUT - X1, H, 0.1], '#d3c8b2', { at: [(X1 + OUT) / 2, H / 2, GZ + 1.7], of: 'plaster' });
  for (let z = -1.62; z < 1.66; z += 0.12) m.rod([OUT, 0.86, GZ + z], [OUT, H - 0.2, GZ + z], 0.0055, '#4f5b58');
  for (const y of [0.9, 1.5, 2.1, 2.6]) m.rod([OUT, y, GZ - 1.65], [OUT, y, GZ + 1.65], 0.007, '#4f5b58');
  for (let z = -1.5; z < 1.6; z += 0.36) m.ring(0.055, 0.0045, '#4f5b58', { at: [OUT, 1.8, GZ + z], turn: [0, 90, 0] });
  for (const [i, [x, z, s, c]] of (
    [
      [OUT - 0.22, GZ - 1.25, 1, '#a9603f'],
      [OUT - 0.22, GZ - 0.8, 0.85, '#5f8fa0'],
      [OUT - 0.2, GZ - 0.4, 0.9, '#a9603f'],
      [OUT - 0.22, GZ + 0.55, 1.05, '#c9b48c'],
      [OUT - 0.24, GZ + 1.05, 0.9, '#a9603f'],
    ] as const
  ).entries()) {
    k.turned(
      [
        [0, 0],
        [0.09, 0],
        [0.13, 0.2],
        [0.142, 0.205],
        [0.138, 0.24],
        [0.12, 0.24],
        [0.115, 0.2],
        [0, 0.19],
      ],
      c,
      { at: [x, 0, z], scale: s, of: 'mud' },
    );
    k.pipe(
      [
        [x, 0.18 * s, z],
        [x + 0.01, 0.36 * s, z + 0.02],
        [x - 0.01, 0.52 * s, z],
      ],
      0.009,
      '#6b5a3c',
      6,
    );
    crown(
      k,
      [x, (0.5 + (i % 3) * 0.08) * s, z],
      [0.19 * s, 0.24 * s, 0.19 * s],
      high ? 80 : 32,
      0.085,
      r,
      ['#5f8f46', '#6f9f4f', '#4f8a4a', '#7fa85a', '#5a8a50'][i]!,
    );
    if (i % 2 === 0)
      for (let j = 0; j < 5; j++)
        k.ball(0.02, ['#e0574a', '#f0c04a', '#e88fa8'][i / 2]!, {
          at: [x - 0.12 * s + r() * 0.1, (0.46 + r() * 0.24) * s, z + (r() - 0.5) * 0.26],
          of: 'plain',
        });
  }
  // The money plant came indoors and has gone along the wall by itself.
  k.turned(
    [
      [0, 0],
      [0.05, 0],
      [0.06, 0.13],
      [0.03, 0.17],
      [0.028, 0.22],
      [0, 0.2],
    ],
    '#7fa9a0',
    { at: [2.06, 0.505, Z0 + 0.2], of: 'plain' },
  ).pipe(
    [
      [2.06, 0.72, Z0 + 0.2],
      [2.13, 1.0, Z0 + 0.06],
      [2.05, 1.5, Z0 + 0.03],
      [1.7, 1.86, Z0 + 0.03],
      [1.2, 1.93, Z0 + 0.03],
    ],
    0.0045,
    '#7f9a4a',
    22,
  );
  for (const [x, y] of [
    [2.1, 0.9],
    [2.12, 1.15],
    [2.08, 1.4],
    [1.93, 1.66],
    [1.72, 1.83],
    [1.5, 1.91],
    [1.26, 1.93],
  ] as const)
    crown(k, [x, y, Z0 + 0.06], [0.07, 0.07, 0.025], high ? 9 : 5, 0.075, r, '#6fa04a', '#c5d07a');

  /* By the door of the flat: shoes for four in a row, one school bag, an umbrella. */
  k.box([0.32, 0.03, 0.78], wood, { at: [X0 + 0.2, 0.3, 0.12] }).box([0.32, 0.03, 0.78], wood, { at: [X0 + 0.2, 0.06, 0.12] });
  for (const z of [-0.26, 0.5]) k.box([0.3, 0.34, 0.025], wood, { at: [X0 + 0.2, 0.17, z] });
  for (const [i, [z, l, c]] of (
    [
      [-0.17, 0.27, '#3a2c22'],
      [0.03, 0.24, '#8c4f5f'],
      [0.22, 0.21, '#e9e4d6'],
      [0.39, 0.15, '#d9704a'],
    ] as const
  ).entries())
    for (const s of [-0.042, 0.042])
      k.soft([l * 0.5, 0.045, 0.074], 0.02, c, { at: [X0 + 0.2 + l * 0.24, i % 2 ? 0.342 : 0.106, z + s], turn: [0, 0, -7], of: 'plain' })
        .ring(0.031, 0.008, c, {
          at: [X0 + 0.2 - l * 0.2, i % 2 ? 0.357 : 0.121, z + s],
          turn: [90, 0, 0],
          scale: [l * 4.6, 1, 2.4],
          of: 'plain',
        })
        .soft([l + 0.01, 0.014, 0.08], 0.006, i === 2 ? '#7fa8c2' : '#4a4238', {
          at: [X0 + 0.2, i % 2 ? 0.322 : 0.082, z + s],
          of: 'plain',
        });
  k.soft([0.16, 0.34, 0.28], 0.05, (p) => (p.y < 0.52 ? C('#3f5f8a') : C('#4f72a0')), {
    at: [X0 + 0.19, 0.49, 0.32],
    turn: [0, 0, -7],
    of: 'cloth',
  }).soft([0.05, 0.16, 0.2], 0.02, '#e0a23f', { at: [X0 + 0.285, 0.43, 0.32], turn: [0, 0, -7], of: 'cloth' });
  k.box([0.02, 0.13, 0.09], '#f3f1ea', { at: [X0 + 0.012, 1.4, 0.0], of: 'plain' });
  for (const y of [1.43, 1.4, 1.37]) k.box([0.006, 0.02, 0.03], '#d5cfbd', { at: [X0 + 0.024, y, 0], of: 'plain' });

  const add = (g: THREE.BufferGeometry, mat: THREE.Material, cast = true) => {
    const x = new THREE.Mesh(g, mat);
    x.castShadow = cast;
    x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
    return x;
  };
  add(shell.merge(), placeMaterial(u, { roughness: 0.72, grain: 0.04 }));
  add(k.merge(), placeMaterial(u, { roughness: 0.7, grain: 0.05, side: THREE.DoubleSide }));
  add(m.merge(), placeMaterial(u, { roughness: 0.35, metalness: 0.45, grain: 0, side: THREE.DoubleSide }));
  const glass = add(
    new THREE.PlaneGeometry(0.86, 2.06).rotateY(Math.PI / 2),
    new THREE.MeshPhysicalMaterial({ color: '#cfe0dc', transparent: true, opacity: 0.16, roughness: 0.08, side: THREE.DoubleSide }),
    false,
  );
  glass.position.set(X1 + 0.03, 1.08, gz(GLASS[0] + 0.46));
  glass.receiveShadow = false;

  /* Pictures over the sofa: a wedding, a child on a swing, and a round clock. They are far too small to be anybody. */
  const pics: THREE.Mesh[] = [],
    pic = (w: number, h: number, at: P3, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) => {
      const f = new Kit(high).box([w + 0.05, h + 0.05, 0.02], '#5c3a28', { at: [0, 0, -0.012] });
      const b = new THREE.Mesh(f.merge(), placeMaterial(u, { grain: 0.03 }));
      b.position.set(...at);
      group.add(b);
      const p = drawn(w, h, draw, 300);
      p.position.set(...at);
      p.position.z += 0.004;
      group.add(p);
      pics.push(p);
    };
  const person = (g: CanvasRenderingContext2D, x: number, y: number, s: number, c: string, hair: string) => {
    g.fillStyle = c;
    g.beginPath();
    g.moveTo(x - s, y + s * 2.6);
    g.bezierCurveTo(x - s, y + s * 0.6, x + s, y + s * 0.6, x + s, y + s * 2.6);
    g.fill();
    g.fillStyle = hair;
    g.beginPath();
    g.arc(x, y - s * 0.12, s * 0.68, 0, 7);
    g.fill();
    g.fillStyle = '#a06f4f';
    g.beginPath();
    g.ellipse(x, y + s * 0.08, s * 0.46, s * 0.56, 0, 0, 7);
    g.fill();
  };
  pic(0.52, 0.38, [-0.42, 1.62, Z0 + 0.03], (g, w, h) => {
    g.fillStyle = '#d9b48a';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#e9cfa2';
    g.fillRect(0, 0, w, h * 0.5);
    person(g, w * 0.36, h * 0.44, w * 0.14, '#f1e6cc', '#2b211d');
    person(g, w * 0.64, h * 0.48, w * 0.135, '#a5342b', '#a5342b');
  });
  pic(0.27, 0.36, [0.2, 1.66, Z0 + 0.03], (g, w, h) => {
    g.fillStyle = '#a9cfd6';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#7fa85a';
    g.fillRect(0, h * 0.66, w, h * 0.34);
    person(g, w * 0.5, h * 0.42, w * 0.17, '#e0a23f', '#2b211d');
  });
  pic(0.24, 0.24, [0.6, 1.72, Z0 + 0.03], (g, w, h) => {
    g.fillStyle = '#f7f1df';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#3a2c22';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 6.283;
      g.beginPath();
      g.arc(w / 2 + Math.sin(a) * w * 0.4, h / 2 - Math.cos(a) * h * 0.4, w * (i % 3 ? 0.014 : 0.026), 0, 7);
      g.fill();
    }
    g.strokeStyle = '#3a2c22';
    g.lineCap = 'round';
    for (const [a, l, t] of [
      [2.27, 0.22, 0.035],
      [2.62, 0.33, 0.022],
    ] as const) {
      g.lineWidth = w * t;
      g.beginPath();
      g.moveTo(w / 2, h / 2);
      g.lineTo(w / 2 + Math.sin(a) * w * l, h / 2 - Math.cos(a) * h * l);
      g.stroke();
    }
  });

  /* Curtains drawn to both sides of the glass door: the only thing in the room that moves by itself. */
  const drape = (z: number, w: number) => {
    const g = new Kit(high),
      rows: P3[][] = [];
    for (let i = 0; i <= 12; i++)
      rows.push(
        Array.from(
          { length: 23 },
          (_, j) =>
            [0.026 * Math.sin(j * 1.45 + i * 0.04), -i * 0.183, (j / 22 - 0.5) * w * (1 - 0.12 * Math.sin((i / 12) * Math.PI))] as P3,
        ),
      );
    g.sheet(rows, (p) => (Math.sin(p.y * 21) > 0.96 ? C('#c9a24a') : mix('#d9c39a', '#cdb486', 0.5 + 0.5 * Math.sin(p.z * 70))), {
      of: 'cloth',
    });
    const x = add(g.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide }));
    x.position.set(X1 - 0.07, 2.24, z);
    return x;
  };
  const drapes = [drape(gz(GLASS[0]) + 0.08, 0.4), drape(gz(GLASS[1]) - 0.02, 0.44)];
  const rod = new Kit(high)
    .of('metal')
    .rod([X1 - 0.07, 2.26, gz(GLASS[0]) - 0.2], [X1 - 0.07, 2.26, gz(GLASS[1]) + 0.25], 0.011, '#a98d56');
  add(rod.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0 }));

  const town = city(u, {
    high,
    night: false,
    seed: 514,
    count: high ? 30 : 17,
    base: -13,
    at: (i, q) => {
      const row = i % 2,
        a = -0.9 + ((i >> 1) / 14) * 1.8 + q() * 0.08,
        d = row ? 26 + q() * 16 : 11 + q() * 4;
      return {
        x: Math.cos(a) * d,
        z: 0.3 + Math.sin(a) * d,
        turn: a + (q() - 0.5) * 0.3,
        w: 4 + q() * 2.4,
        h: row ? 16 + q() * 9 : 11 + q() * 5,
      };
    },
  });
  const dome = sky(u, { top: '#8db3c9', low: '#f3e2bf', glow: '#ffd596', sun: new THREE.Vector3(1, 0.42, 0.28), cloud: 0.6 });
  group.add(town, dome);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.066, 0.142).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: '#23282b' }),
  );
  screen.position.set(PHONE[0], PHONE[1] - 0.001, PHONE[2] - 0.06);
  screen.rotation.y = -14 * THREE.MathUtils.DEG2RAD;
  group.add(screen);
  // The paper: headlines nobody can read, two columns, one grey picture.
  const paper = drawn(0.33, 0.23, (g, w, h) => {
    g.fillStyle = '#efe9da';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#4a4a48';
    g.fillRect(w * 0.05, h * 0.06, w * 0.6, h * 0.07);
    g.fillRect(w * 0.05, h * 0.17, w * 0.38, h * 0.035);
    g.fillStyle = '#a9a69b';
    g.fillRect(w * 0.7, h * 0.06, w * 0.25, h * 0.34);
    for (let c = 0; c < 4; c++)
      for (let i = 0; i < 13; i++)
        if (c < 3 || i > 3) g.fillRect(w * (0.05 + c * 0.235), h * (0.27 + i * 0.053), w * (i % 5 === 4 ? 0.12 : 0.2), h * 0.018);
  });
  paper.rotation.set(-Math.PI / 2, 0, -9 * THREE.MathUtils.DEG2RAD);
  paper.position.set(TABLE[0] - 0.29, TABLE[1] + 0.0158, TABLE[2] + 0.06);
  group.add(paper);
  pics.push(paper);
  const green = halo('#7fe08a', 0.035, [1.45, 1.075, Z0 + 0.15]);
  green.material.opacity = 0.8;
  group.add(green);
  let rung = 0;
  const dark = C('#2b3236'),
    lit = C('#f4ead0');

  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'tania', at: [0, 0, 0], turn: 8, pose: 'sit' },
      { id: 'near', who: 'dadi', at: [-1.46, 0, 0.99], turn: 74, pose: 'hear' },
      { id: 'by', who: 'imran', at: [1.86, 0, 0.0], turn: -52, pose: 'stand' },
    ],
    light: { sun: '#ffdca4', sunAt: [4.4, 2.5, 1.5], sunPower: 3.1, sky: '#d3dcdb', ground: '#b39a7c', fill: 1.05 },
    shots: {
      wide: { target: [0.42, 1.02, 0.15], dir: [-0.3, 0.17, 1], radius: 1.72, fov: 56, tall: [0.3, 1.02, 0.2] },
      pair: { target: [-0.65, 0.92, 0.4], dir: [0.42, 0.12, 1], radius: 0.92, fov: 46, tall: [-0.6, 0.95, 0.4] },
      hero: { target: [0.02, 0.9, 0.05], dir: [-0.28, 0.1, 1], radius: 0.6, fov: 42 },
      face: { target: [0.02, 1.13, 0.05], dir: [0.2, 0.02, 1], radius: 0.26, fov: 34 },
      balcony: { target: [X1 + 0.2, 1.2, GZ + 0.1], dir: [-1, 0.04, 0.32], radius: 1.15, fov: 52 },
      table: { target: [TABLE[0], TABLE[1] + 0.03, TABLE[2]], dir: [-0.1, 0.9, 1], radius: 0.46, fov: 40 },
      shoes: { target: [X0 + 0.3, 0.34, 0.15], dir: [1, 0.4, 0.5], radius: 0.52, fov: 42 },
      showcase: { target: [X0 + 0.3, 1.1, 2.02], dir: [1, 0.08, -0.12], radius: 0.82, fov: 44 },
      wall: { target: [0.1, 1.5, Z0], dir: [0, 0.02, 1], radius: 0.72, fov: 42 },
    },
    marks: {
      phone: PHONE,
      tea: [TABLE[0] - 0.02, TABLE[1] + 0.08, TABLE[2] - 0.13],
      shoes: [X0 + 0.3, 0.35, 0.12],
      balcony: [X1 + 0.1, 1.3, GZ],
      plants: [OUT - 0.22, 0.55, GZ - 0.8],
      photo: [-0.42, 1.62, Z0 + 0.06],
      clock: [0.6, 1.72, Z0 + 0.06],
      showcase: [X0 + 0.38, 1.2, 2.05],
      near: [-1.4, 1.05, 1.0],
    },
    update(t, dt, moving, _stretch, s, still) {
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      const clock = moving ? t : 1.2,
        dim = 1 - 0.85 * u.uDim.value;
      drapes.forEach((d, i) => {
        d.rotation.z = 0.02 + 0.02 * Math.sin(clock * 0.65 + i * 1.3);
        d.rotation.x = 0.012 * Math.sin(clock * 0.5 + i);
      });
      const want = s.glow.includes('phone') ? 1 : 0;
      rung = still ? want : THREE.MathUtils.damp(rung, want, 4, dt);
      (screen.material as THREE.MeshBasicMaterial).color.copy(dark).lerp(lit, rung).multiplyScalar(dim);
      for (const p of pics) (p.material as THREE.MeshBasicMaterial).color.setScalar(0.8 * dim);
    },
  };
};
