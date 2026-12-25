import * as THREE from 'three';
import { Kit, colour, blob, mix, placeMaterial, seeded, smooth, type P3 } from '../kit';
import type { PoseId } from '../poses';
import { city } from './city';
import { softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';

const X0 = -1.5,
  X1 = 2.05,
  Z0 = -1.42,
  Z1 = 2.5,
  H = 2.45,
  BED = 0.45;
/** The window over the bed, the way out on the left, and what the room holds. */
const wx0 = -1.02,
  wx1 = -0.3,
  wy0 = 1.14,
  wy1 = 1.84;
const TABLE: P3 = [1.42, 0.58, 0.42],
  PILLOW: P3 = [0.72, BED + 0.05, -0.78],
  PAIL: P3 = [-0.86, 0, 0.72],
  MORA: P3 = [0.56, 0, 0.74],
  PLATE: P3 = [1.27, 0.585, 0.5];
/** Where the lamp stands, seen from the baby. */
const BEAM = new THREE.Vector3(0.905, 0.335, 0.262).normalize();
const LAP = new THREE.Vector3(0, 0.77, 0.2),
  HER = new THREE.Vector3(0.02, 0.98, 0.1);

/** Where a swaddled baby lies in the arms of someone at the origin: its feet, its head and which way it faces. */
const ARMS: Partial<Record<PoseId, readonly [P3, P3, P3]>> = {
  cradle: [
    [-0.215, 0.735, 0.245],
    [0.225, 0.815, 0.165],
    [-0.1, 1, 0.5],
  ],
  cradleAway: [
    [-0.215, 0.735, 0.245],
    [0.225, 0.815, 0.165],
    [-0.1, 1, 0.5],
  ],
  cradleWeep: [
    [-0.215, 0.735, 0.245],
    [0.225, 0.815, 0.165],
    [-0.1, 1, 0.5],
  ],
  cradleStand: [
    [-0.215, 1.095, 0.195],
    [0.225, 1.175, 0.115],
    [-0.1, 1, 0.5],
  ],
};
const COT: readonly [P3, P3, P3] = [
  [-0.98, BED + 0.09, -0.12],
  [-0.53, BED + 0.115, -0.2],
  [0, 1, 0.12],
];

/**
 * One rented room by the garment factories, twenty-one days after a birth: at three in the night, with a lamp that is
 * turned to the baby, and in the morning. As `stretch` falls from 1 to 0 the lamp opens until its light holds the mother too.
 */
const make =
  (day: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      r = seeded(21),
      shell = new Kit(high),
      k = new Kit(high),
      m = new Kit(high).of('metal');

    /* Brick walls washed in lime blue, bare brick where the plaster has come off, a tin roof on bamboo. */
    const lime = (p: THREE.Vector3) => {
      const damp = smooth(0.7, 0, p.y + 0.13 * Math.sin(p.x * 4.3 + p.z * 5));
      return mix('#9db8bb', '#b7cbc4', 0.5 + 0.5 * Math.sin(p.x * 1.7 + p.y * 2.3 + p.z)).lerp(new THREE.Color('#7d8a86'), damp * 0.6);
    };
    const pane = (w: number, h: number, at: P3, turn: number, c: typeof lime | string = lime, of: 'plaster' | 'brick' = 'plaster') =>
      shell.add(new THREE.PlaneGeometry(w, h, Math.max(2, Math.round(w * 9)), Math.max(2, Math.round(h * 9))), c, {
        at,
        turn: [0, turn, 0],
        of,
      });
    const xm = (X0 + X1) / 2,
      zm = (Z0 + Z1) / 2,
      wm = (wx0 + wx1) / 2;
    pane(wx0 - X0, H, [(X0 + wx0) / 2, H / 2, Z0], 0);
    pane(X1 - wx1, H, [(wx1 + X1) / 2, H / 2, Z0], 0);
    pane(wx1 - wx0, wy0, [wm, wy0 / 2, Z0], 0);
    pane(wx1 - wx0, H - wy1, [wm, (H + wy1) / 2, Z0], 0);
    pane(Z1 - Z0, H, [X0, H / 2, zm], 90);
    pane(Z1 - Z0, H, [X1, H / 2, zm], -90);
    pane(X1 - X0, H, [xm, H / 2, Z1], 180);
    const brick = (p: THREE.Vector3) => mix('#a8644a', '#8e5440', 0.5 + 0.5 * Math.sin(p.x * 9 + p.y * 13));
    for (const [x, y, s, q] of [
      [1.62, 0.5, 0.42, 1],
      [-1.3, 0.62, 0.24, 4],
    ] as const) {
      const g = new THREE.CircleGeometry(s, 40),
        v = g.attributes.position!;
      for (let i = 1; i < v.count; i++) {
        const a = Math.atan2(v.getY(i), v.getX(i)),
          f = 0.78 + 0.16 * Math.sin(a * 3 + q) + 0.1 * Math.sin(a * 7 + q * 2);
        v.setXYZ(i, v.getX(i) * f, v.getY(i) * f, 0);
      }
      shell.add(g, brick, { at: [x, y, Z0 + 0.004], of: 'brick' });
    }
    shell.add(
      new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 24, 20).rotateX(-Math.PI / 2),
      (p) => mix('#8d8478', '#746c62', 0.5 + 0.5 * Math.sin(p.x * 2.4 + 1) * Math.sin(p.z * 2.9)),
      { at: [xm, 0, zm], of: 'floor' },
    );
    {
      const n = high ? 170 : 90,
        rows: P3[][] = [];
      for (const z of [Z1, Z0])
        rows.push(
          Array.from(
            { length: n + 1 },
            (_, i) => [X0 + (i / n) * (X1 - X0), H + 0.05 + 0.014 * Math.sin((i / n) * (X1 - X0) * 78) + (z === Z0 ? 0 : 0.18), z] as P3,
          ),
        );
      shell.sheet(rows, (p) => mix('#8f958f', '#7a6a58', smooth(0.55, 0.9, 0.5 + 0.5 * Math.sin(p.x * 5 + p.z * 1.3))), { of: 'metal' });
    }
    for (const z of [Z0 + 0.35, 0.1, 1.4])
      k.rod([X0, H + 0.02 + (z - Z0) * 0.045, z], [X1, H + 0.02 + (z - Z0) * 0.045, z], 0.03, '#b3945c');
    /* A small window with bars. */
    const frame = '#5d6f63';
    for (const y of [wy0, wy1]) k.box([wx1 - wx0 + 0.1, 0.05, 0.11], frame, { at: [wm, y, Z0] });
    for (const x of [wx0, wx1]) k.box([0.05, wy1 - wy0, 0.11], frame, { at: [x, (wy0 + wy1) / 2, Z0] });
    for (let i = 1; i < 7; i++) m.rod([wx0 + (i * (wx1 - wx0)) / 7, wy0, Z0], [wx0 + (i * (wx1 - wx0)) / 7, wy1, Z0], 0.0075, '#4c5450');

    /* The bed they sleep on, all three, with a printed sheet, two pillows and the net tied up for now. */
    const wood = (p: THREE.Vector3) => mix('#7b5337', '#94694a', 0.5 + 0.5 * Math.sin(p.z * 40 + Math.sin(p.x * 6) * 2));
    k.box([2.24, 0.07, 1.4], wood, { at: [-0.06, 0.3, -0.6] });
    for (const x of [-1.14, 1.02])
      for (const z of [-1.27, 0.06]) k.box([0.07, z < 0 ? 0.62 : 0.32, 0.07], wood, { at: [x, z < 0 ? 0.31 : 0.16, z] });
    k.soft([0.04, 0.34, 1.36], 0.016, wood, { at: [1.07, 0.55, -0.62] });
    const cover: P3[][] = [];
    for (let i = 0; i <= 34; i++)
      cover.push(
        Array.from({ length: 73 }, (_, j) => {
          const x = -1.17 + (j / 72) * 2.2,
            z = -1.3 + (i / 34) * 1.46,
            e = Math.max(0, Math.min(1, Math.min(x + 1.17, 1.03 - x, z + 1.32, 0.16 - z) / 0.05));
          return [
            x,
            0.33 +
              (BED - 0.33) * Math.pow(e, 0.5) +
              e * (0.004 * Math.sin(x * 21 + z * 9 + Math.sin(z * 13)) + 0.004 * Math.sin(x * 9 - z * 27)),
            z,
          ] as P3;
        }).reverse(),
      );
    k.sheet(cover, (p) => {
      const a = ((p.x + 9) % 0.17) - 0.085,
        b = ((p.z + 9 + (Math.floor((p.x + 9) / 0.17) % 2) * 0.085) % 0.17) - 0.085,
        d = Math.hypot(a, b),
        leaf = d < 0.034 + 0.012 * Math.cos(Math.atan2(b, a) * 5);
      return leaf ? new THREE.Color('#c4705f') : mix('#e3d9c4', '#d5c9b2', 0.5 + 0.5 * Math.sin(p.x * 5 + p.z * 4));
    });
    const slip = (c: string) => (p: THREE.Vector3) =>
      Math.abs(Math.sin(p.z * 34)) > 0.94 ? new THREE.Color('#f4eddc') : new THREE.Color(c);
    k.soft([0.3, 0.1, 0.46], 0.045, slip('#7fa3a8'), { at: [PILLOW[0] + 0.05, BED + 0.045, PILLOW[2]], turn: [0, 4, 0] });
    // The net, let go of and tied up along the back wall.
    const swag = new Kit(high).of('cloth'),
      NET = '#a9c9b4';
    for (let i = 0; i < 5; i++)
      swag.pipe(
        [
          [-1.42, 2.02 + i * 0.012, Z0 + 0.05 + i * 0.012],
          [-0.95, 1.94 - i * 0.016, Z0 + 0.09],
          [-0.1, 1.915 - i * 0.02, Z0 + 0.09 + 0.012 * (i % 2)],
          [0.7, 1.93 - i * 0.015, Z0 + 0.09],
          [1.18, 2.02 + i * 0.01, Z0 + 0.05],
        ],
        0.026,
        (p) => mix(NET, '#7fa48f', 0.5 + 0.5 * Math.sin(p.x * 60 + i * 2)),
        40,
      );
    for (const [x, s] of [
      [-1.42, 1],
      [1.18, -1],
    ] as const)
      for (let i = 0; i < 4; i++)
        swag.pipe(
          [
            [x, 2.02, Z0 + 0.06],
            [x + s * 0.02 * i, 1.7, Z0 + 0.07 + 0.012 * i],
            [x + s * 0.035 * i, 1.36 + 0.03 * i, Z0 + 0.06],
          ],
          0.019,
          NET,
          10,
        );

    /* What a baby brings into a room: kanthas on a rope, a pail of washing, a pot of oil. */
    shell.pipe(
      [
        [X0 + 0.01, 1.98, -0.3],
        [-1.18, 1.9, 0.2],
        [X0 + 0.01, 1.98, 1.5],
      ],
      0.0045,
      '#d8d2c0',
      14,
    );
    const kantha = (hue: string, edge: string) => (p: THREE.Vector3) => {
      const run = Math.sin(p.x * 150 + p.y * 120 + p.z * 150) > 0.86,
        a = Math.abs(Math.sin(p.y * 16)) < 0.12;
      return a ? new THREE.Color(edge) : run ? mix(hue, '#ffffff', 0.45) : new THREE.Color(hue);
    };
    for (const [z, w, c, e] of [
      [-0.02, 0.36, '#d9a3a0', '#a8433f'],
      [0.46, 0.34, '#e8dcbf', '#3f7a86'],
      [0.92, 0.36, '#9dbfa9', '#c98a3f'],
    ] as const) {
      const rows: P3[][] = [];
      const y0 = 1.905 + Math.abs(z - 0.55) * 0.02,
        x = -1.2 - Math.abs(z - 0.55) * 0.05;
      for (let i = 0; i <= 16; i++)
        rows.push(
          Array.from({ length: 25 }, (_, j) => {
            const t = i / 16,
              q = j / 24 - 0.5;
            return [x + 0.02 + 0.018 * Math.sin(j * 0.9 + t * 2) * (0.3 + t), y0 - t * 0.46, z + q * w] as P3;
          }),
        );
      k.sheet(rows, kantha(c, e));
    }
    k.turned(
      [
        [0, 0],
        [0.125, 0],
        [0.165, 0.24],
        [0.173, 0.245],
        [0.16, 0.245],
        [0.122, 0.012],
      ],
      '#c4574a',
      { at: PAIL },
    );
    m.pipe(
      [
        [PAIL[0] - 0.165, 0.235, PAIL[2]],
        [PAIL[0] - 0.15, 0.3, PAIL[2] + 0.09],
        [PAIL[0], 0.32, PAIL[2] + 0.12],
        [PAIL[0] + 0.15, 0.3, PAIL[2] + 0.09],
        [PAIL[0] + 0.165, 0.235, PAIL[2]],
      ],
      0.004,
      '#aab0ac',
      16,
    );
    for (const [x, z, s, c, e] of [
      [-0.04, 0.02, 0.1, '#e8dcbf', '#3f7a86'],
      [0.05, -0.04, 0.095, '#d9a3a0', '#a8433f'],
      [0.0, 0.06, 0.08, '#9dbfa9', '#c98a3f'],
    ] as const) {
      const g = blob(s, high ? 4 : 3),
        p = g.attributes.position!;
      for (let i = 0; i < p.count; i++) {
        const X = p.getX(i),
          Y = p.getY(i),
          Z = p.getZ(i),
          f = 1 + 0.17 * Math.sin(X * 37 + Y * 26 + s * 90) * Math.sin(Z * 31 + Y * 13) + 0.08 * Math.sin(X * 71 + Z * 53);
        p.setXYZ(i, X * f, Y * f * 0.62, Z * f);
      }
      g.computeVertexNormals();
      k.add(g, kantha(c, e), { at: [PAIL[0] + x, 0.245, PAIL[2] + z], of: 'cloth' });
    }
    {
      const rows: P3[][] = [];
      for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        rows.push(
          Array.from({ length: 11 }, (_, j) => {
            const q = j / 10 - 0.5;
            return [
              PAIL[0] + 0.13 + 0.05 * Math.min(1, t * 3),
              0.27 + 0.03 * Math.sin(Math.min(1, t * 3) * 3.14) - Math.max(0, t - 0.12) * 0.2,
              PAIL[2] + 0.02 + q * 0.13 * (1 + 0.4 * t),
            ] as P3;
          }),
        );
      }
      k.sheet(rows, kantha('#e8dcbf', '#3f7a86'));
    }

    /* The little table: her food with a plate over it, water, mustard oil. */
    k.soft([0.62, 0.03, 0.5], 0.008, wood, { at: [TABLE[0], TABLE[1] - 0.015, TABLE[2]] });
    for (const x of [-0.27, 0.27])
      for (const z of [-0.21, 0.21])
        k.box([0.04, TABLE[1] - 0.03, 0.04], wood, { at: [TABLE[0] + x, (TABLE[1] - 0.03) / 2, TABLE[2] + z] });
    m.turned(
      [
        [0, 0],
        [0.085, 0],
        [0.12, 0.02],
        [0.126, 0.022],
        [0.124, 0.027],
        [0.084, 0.007],
        [0, 0.007],
      ],
      '#c3c8c4',
      { at: PLATE },
    );
    for (let i = 0; i < 130; i++) {
      const a = r() * 6.28,
        d = Math.sqrt(r()) * 0.074;
      k.ball(0.0075 + r() * 0.004, '#f3ecd9', {
        at: [PLATE[0] - 0.012 + Math.cos(a) * d, PLATE[1] + 0.012 + 0.048 * (1 - (d / 0.08) ** 2), PLATE[2] + Math.sin(a) * d],
        scale: [1.5, 0.75, 1],
        turn: [0, r() * 180, 0],
      });
    }
    for (let i = 0; i < 9; i++)
      k.ball(0.014, i % 3 ? '#4f7a38' : '#b5722f', {
        at: [PLATE[0] + 0.078 + r() * 0.02, PLATE[1] + 0.02, PLATE[2] - 0.035 + i * 0.009],
        scale: [1, 0.6, 1.2],
      });
    k.soft([0.075, 0.026, 0.032], 0.012, '#a85a2c', { at: [PLATE[0] - 0.02, PLATE[1] + 0.062, PLATE[2] + 0.03], turn: [0, 24, 6] });
    m.turned(
      [
        [0, 0],
        [0.034, 0],
        [0.041, 0.095],
        [0.038, 0.095],
        [0.031, 0.006],
      ],
      '#c9cec9',
      { at: [TABLE[0] + 0.04, TABLE[1], TABLE[2] + 0.19] },
    );
    k.turned(
      [
        [0, 0],
        [0.024, 0],
        [0.026, 0.012],
        [0.026, 0.09],
        [0.011, 0.112],
        [0.012, 0.13],
        [0, 0.131],
      ],
      '#b98a2e',
      { at: [TABLE[0] + 0.24, TABLE[1], TABLE[2] - 0.1] },
    );
    /* A shelf of pots, her work card pinned to the wall (no hanging cord: she is at her lowest in this room), sandals, a stool for whoever comes to listen. */
    k.box([0.86, 0.03, 0.2], wood, { at: [1.55, 1.5, Z0 + 0.1] });
    for (const [x, s] of [
      [1.26, 1],
      [1.5, 0.82],
      [1.72, 0.66],
    ] as const)
      m.turned(
        [
          [0, 0],
          [0.08, 0],
          [0.115, 0.05],
          [0.11, 0.11],
          [0.082, 0.14],
          [0.1, 0.15],
          [0, 0.152],
        ],
        '#b4bab6',
        { at: [x, 1.515, Z0 + 0.12], scale: s },
      );
    k.box([0.012, 0.012, 0.012], '#8b8f8c', { at: [0.968, 1.362, Z0 + 0.026] }).box(
      [0.09, 0.13, 0.004],
      (p) =>
        p.y > 1.33
          ? new THREE.Color('#3f7a86')
          : p.y > 1.27 && Math.abs(p.x - 0.968) < 0.02
            ? new THREE.Color('#8a6a54')
            : new THREE.Color('#f3efe2'),
      { at: [0.968, 1.305, Z0 + 0.022] },
    );
    for (const [x, z, a, c] of [
      [-0.32, 0.5, 8, '#b5473c'],
      [-0.2, 0.53, -4, '#b5473c'],
      [0.94, 0.62, 22, '#4a5a66'],
      [1.06, 0.66, 14, '#4a5a66'],
    ] as const) {
      k.soft([0.085, 0.02, 0.23], 0.01, c, { at: [x, 0.012, z], turn: [0, a, 0] });
      k.pipe(
        [
          [x - 0.036, 0.022, z + 0.01],
          [x, 0.05, z + 0.06],
          [x + 0.036, 0.022, z + 0.01],
        ],
        0.006,
        '#2f3a40',
        8,
      );
    }

    const solid = placeMaterial(u, { grain: 0.08, side: THREE.DoubleSide }),
      walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.09 })),
      things = new THREE.Mesh(k.merge(), solid),
      metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.32, metalness: 0.5, grain: 0, side: THREE.DoubleSide })),
      net = new THREE.Mesh(swag.merge(), solid);
    for (const x of [walls, things, metal, net]) {
      x.receiveShadow = true;
      x.castShadow = x !== walls;
      x.frustumCulled = false;
      group.add(x);
    }
    const mora = new THREE.Mesh(
      new Kit(high)
        .turned(
          [
            [0, 0],
            [0.17, 0],
            [0.175, 0.03],
            [0.11, 0.19],
            [0.12, 0.22],
            [0.175, 0.37],
            [0.18, 0.4],
            [0, 0.41],
          ],
          (p) => (Math.floor(Math.atan2(p.z, p.x) * 7 + p.y * 9) % 2 ? new THREE.Color('#c29a5e') : new THREE.Color('#a67c48')),
          { of: 'straw' },
        )
        .merge(),
      solid,
    );
    mora.castShadow = mora.receiveShadow = true;
    mora.position.set(...MORA);
    group.add(mora);
    const quilt = spread(high, solid);
    quilt.position.set(LIE[0], 0, LIE[2]);
    quilt.rotation.y = -Math.PI / 2;
    group.add(quilt);

    /* The baby, wrapped, with a cap; a little mattress for when nobody holds it. */
    const small = infant(high, u);
    group.add(small.g);
    const nest = new THREE.Mesh(
      new Kit(high)
        .soft([0.62, 0.045, 0.36], 0.02, kantha('#e7c9a0', '#a8433f'), { at: [0, 0.018, 0] })
        .soft([0.17, 0.035, 0.24], 0.016, '#f4e3dc', { at: [0.21, 0.05, 0] })
        .merge(),
      solid,
    );
    nest.castShadow = nest.receiveShadow = true;
    nest.position.set(-0.75, BED, -0.16);
    nest.rotation.y = 0.17;
    group.add(nest);

    /* The lamp: an iron foot, two arms, a green shade that turns. */
    const lamp = new THREE.Group(),
      lk = new Kit(high).of('metal'),
      head = new THREE.Group(),
      GREEN = '#2f6f5c';
    lk.turned(
      [
        [0, 0],
        [0.08, 0],
        [0.084, 0.012],
        [0.03, 0.03],
        [0.014, 0.036],
        [0, 0.036],
      ],
      GREEN,
    )
      .rod([0, 0.03, 0], [0.13, 0.32, 0.02], 0.0085, '#b9beb9')
      .rod([0.13, 0.32, 0.02], [-0.03, 0.62, 0.0], 0.0075, '#b9beb9')
      .ball(0.017, GREEN, { at: [0.13, 0.32, 0.02] })
      .ball(0.015, GREEN, { at: [-0.03, 0.62, 0] });
    const stem = new THREE.Mesh(lk.merge(), placeMaterial(u, { roughness: 0.35, metalness: 0.4, grain: 0 }));
    lamp.add(stem);
    // The shade opens along +z and hangs from its back.
    const cone = new Kit(high)
        .of('metal')
        .turned(
          [
            [0.024, -0.02],
            [0.034, 0],
            [0.05, 0.035],
            [0.085, 0.09],
            [0.098, 0.125],
          ],
          GREEN,
        )
        .merge()
        .rotateX(Math.PI / 2),
      inside = new THREE.Mesh(
        new THREE.CylinderGeometry(0.094, 0.036, 0.115, 28, 1, true).rotateX(Math.PI / 2).translate(0, 0, 0.064),
        new THREE.MeshBasicMaterial({ color: '#ffdf9f', side: THREE.BackSide }),
      );
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.028, 16, 12).translate(0, 0, 0.07),
      new THREE.MeshBasicMaterial({ color: '#fff0c8' }),
    );
    head.add(new THREE.Mesh(cone, placeMaterial(u, { roughness: 0.35, metalness: 0.3, grain: 0, side: THREE.DoubleSide })), inside, bulb);
    head.position.set(-0.03, 0.62, 0);
    lamp.add(head);
    lamp.position.set(TABLE[0] + 0.0, TABLE[1], TABLE[2] - 0.02);
    group.add(lamp);
    const dots = softDot(),
      add = { map: dots, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending } as const;
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ ...add, color: '#ffc983' }));
    halo.scale.setScalar(0.85);
    group.add(halo);
    const pool = new THREE.Sprite(new THREE.SpriteMaterial({ ...add, color: '#ffc27a', depthTest: false }));
    group.add(pool);
    const air = new THREE.Mesh(
      new THREE.CylinderGeometry(1, 0.07, 1, 48, 1, true).translate(0, 0.5, 0),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: { uOn: { value: 0 } },
        vertexShader:
          'varying float vY; varying vec3 vN, vV; void main(){ vY = position.y; vec4 e = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * vec3(normal.x, 0., normal.z)); vV = normalize(-e.xyz); gl_Position = projectionMatrix * e; }',
        fragmentShader:
          'uniform float uOn; varying float vY; varying vec3 vN, vV; void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 1.6); gl_FragColor = vec4(vec3(1., .78, .46), uOn * f * pow(max(1. - vY, 0.), 1.3) * smoothstep(0., .06, vY)); }',
      }),
    );
    air.frustumCulled = false;
    group.add(air);
    /* What the shade keeps dark. It is never drawn; it only stands in the light, with a hole that grows as the lamp opens. */
    const mask = new THREE.Mesh(
      new THREE.RingGeometry(1, 40, high ? 64 : 24, 1),
      new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide }),
    );
    mask.castShadow = high && !day;
    mask.visible = high && !day;
    mask.frustumCulled = false;
    group.add(mask);

    /* Beyond the bars: a factory still at work, and other rooms like this one. */
    const dome = sky(
      u,
      day
        ? { top: '#86b6cf', low: '#f3e3bf', glow: '#ffdf9f', sun: new THREE.Vector3(-0.6, 0.35, -1), cloud: 0.7 }
        : { top: '#0c1630', low: '#3a4468', glow: '#6a6f94', sun: new THREE.Vector3(0.4, 0.1, -1), cloud: 0.5 },
    );
    const town = city(u, {
      high,
      night: !day,
      seed: 21,
      count: high ? 16 : 10,
      base: -5,
      at: (i, q) =>
        i < 2
          ? { x: -9 + i * 13, z: -17, turn: 0.05 - i * 0.2, w: 11, h: 11 + i }
          : { x: -22 + i * 2.9 + q(), z: -13 - q() * 16, turn: (q() - 0.5) * 0.2, w: 3.4 + q() * 2, h: 5.5 + q() * 5 },
    });
    group.add(dome, town);

    const cast = day
      ? [
          { id: 'hero', who: 'shiuli' as const, at: [0, 0, 0] as P3, turn: 0, pose: 'cradle' as PoseId, look: HAIR },
          { id: 'near', who: 'sohel' as const, at: [0.66, 0, -0.02] as P3, turn: -10, pose: 'toRight' as PoseId },
          { id: 'by', who: 'khala' as const, at: [-0.76, 0, 0.4] as P3, turn: 52, pose: 'free' as PoseId },
          { id: 'bed', who: 'shiuli' as const, at: LIE, turn: -90, pose: 'side' as PoseId, look: HAIR },
        ]
      : [
          { id: 'hero', who: 'shiuli' as const, at: [0, 0, 0] as P3, turn: 0, pose: 'cradleAway' as PoseId, look: HAIR },
          { id: 'near', who: 'sohel' as const, at: [0.66, 0, -0.02] as P3, turn: -10, pose: 'toRight' as PoseId },
          { id: 'by', who: 'khala' as const, at: [-0.76, 0, 0.4] as P3, turn: 52, pose: 'standing' as PoseId },
          { id: 'bed', who: 'shiuli' as const, at: LIE, turn: -90, pose: 'side' as PoseId, look: HAIR },
          { id: 'far', who: 'sohel' as const, at: [1.42, 0, -0.62] as P3, turn: -38, pose: 'huddle' as PoseId },
        ];
    const feet = new THREE.Vector3(),
      top = new THREE.Vector3(),
      front = new THREE.Vector3(),
      want = new THREE.Quaternion(),
      basis = new THREE.Matrix4(),
      side = new THREE.Vector3(),
      v = new THREE.Vector3(),
      aim = new THREE.Vector3(),
      centre = new THREE.Vector3(),
      Y = new THREE.Vector3(0, 1, 0),
      Zp = new THREE.Vector3(0, 0, 1);
    const lit = LAP.clone();
    let hole = 0.3,
      cry = 0,
      seen = false,
      on = day ? 0 : 1;
    return {
      group,
      hero: 'hero',
      cast,
      light: day
        ? { sun: '#ffe9c2', sunAt: [-1.7, 2.7, 2.5], sunPower: 3.3, sky: '#d3dfe2', ground: '#a08a74', fill: 1.35, air: 0.8 }
        : {
            sun: '#ffcf8f',
            sunAt: [0.4 + BEAM.x * 2.7, 0.7 + BEAM.y * 2.7, BEAM.z * 2.7],
            sunPower: 4.6,
            sky: '#7f93cf',
            ground: '#4a4560',
            fill: 1.75,
            air: 0.42,
          },
      shots: {
        wide: { target: [0.18, 0.84, 0.05], tall: [0.02, 0.82, 0.05], dir: [-0.1, 0.2, 1], radius: 1.14, fov: 50 },
        room: { target: [0.3, 0.8, -0.1], tall: [0.2, 0.78, -0.1], dir: [-0.42, 0.34, 1], radius: 1.32, fov: 52 },
        face: { target: [0, 1.16, 0.08], dir: [-0.3, 0.02, 1], radius: 0.25, fov: 34 },
        lap: { target: [0.02, 0.94, 0.14], dir: [-0.12, 0.2, 1], radius: 0.4, fov: 38 },
        baby: { target: [0.08, 0.79, 0.2], dir: [0.05, 0.75, 1], radius: 0.23, fov: 36 },
        three: { target: [0.02, 0.98, 0.1], tall: [-0.1, 0.98, 0.1], dir: [0.1, 0.14, 1], radius: 1.02, fov: 48 },
        by: { target: [-0.74, 1.4, 0.36], dir: [0.62, 0.02, 1], radius: 0.32, fov: 36 },
        pair: { target: [0.32, 0.98, 0.08], dir: [-0.08, 0.1, 1], radius: 0.6, fov: 42 },
        near: { target: [0.64, 1.2, 0.06], dir: [-0.36, 0.02, 1], radius: 0.29, fov: 36 },
        held: { target: [0.64, 0.98, 0.14], dir: [-0.2, 0.18, 1], radius: 0.42, fov: 40 },
        alone: { target: [1.3, 0.72, -0.5], tall: [1.3, 0.72, -0.5], dir: [-0.5, 0.16, 1], radius: 0.7, fov: 44 },
        bed: { target: [0.1, 0.62, -0.5], tall: [0.24, 0.62, -0.45], dir: [0.1, 0.62, 1], radius: 0.92, fov: 48 },
        sleep: { target: [0.62, 0.58, -0.74], dir: [-0.16, 1.2, 0.6], radius: 0.34, fov: 38 },
        lamp: { target: [1.3, 0.95, 0.42], dir: [-0.5, 0.16, 1], radius: 0.42, fov: 40 },
        touch: { target: [0.2, 0.62, 0.02], tall: [0.2, 0.62, 0.02], dir: [0.04, 0.5, 1], radius: 1.2, fov: 50 },
        mora: { target: [0.4, 0.82, 0.4], dir: [-0.4, 0.14, 1], radius: 0.74, fov: 44 },
        washing: { target: [-0.7, 0.86, 0.2], dir: [0.3, 0.2, 1], radius: 0.8, fov: 46 },
      },
      marks: {
        ghum: [PILLOW[0], BED + 0.12, PILLOW[2]],
        khabar: [PLATE[0], PLATE[1] + 0.05, PLATE[2]],
        kaj: [PAIL[0], 0.3, PAIL[2]],
        kotha: [MORA[0], 0.42, MORA[2]],
        baby: [0.1, 0.84, 0.2],
        near: [0.64, 1.12, 0.1],
        lamp: [TABLE[0] - 0.05, 1.2, TABLE[2]],
      },
      update(t, dt, moving, stretch, s, still) {
        const to = (now: number, goal: number, rate: number) => (still ? goal : THREE.MathUtils.damp(now, goal, rate, dt)),
          dim = 1 - u.uDim.value;
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        /* The baby lies in the arms of whoever holds it, or on the bed. */
        const one = cast.find((c) => !s.away.includes(c.id) && ARMS[s.poses[c.id] ?? c.pose]),
          hold = one ? ARMS[s.poses[one.id] ?? one.pose]! : COT,
          size = one ? (one.who === 'sohel' ? 1.08 : 0.994) : 1;
        const place = (p: P3, out: THREE.Vector3) => {
          out.set(...p);
          if (one)
            out
              .multiplyScalar(size)
              .applyAxisAngle(Y, THREE.MathUtils.degToRad(one.turn))
              .add(v.set(...one.at));
          return out;
        };
        place(hold[0], feet);
        place(hold[1], top);
        front.set(...hold[2]);
        if (one) front.applyAxisAngle(Y, THREE.MathUtils.degToRad(one.turn));
        top.sub(feet).normalize();
        side.crossVectors(top, front).normalize();
        front.crossVectors(side, top);
        basis.makeBasis(side, top, front);
        want.setFromRotationMatrix(basis);
        cry = to(cry, s.glow.includes('kanna') ? 1 : 0, 3);
        const go = still || !seen ? 1 : 1 - Math.exp(-3.2 * dt);
        small.g.position.lerp(feet, go);
        small.g.quaternion.slerp(want, go);
        seen = true;
        small.live(moving ? t : 0.4, cry, moving);
        nest.visible = !one || one.id !== 'hero' || day;
        quilt.visible = !s.away.includes('bed');
        /* The light. Narrow, it holds the baby alone; as it opens it moves up to the mother. */
        if (!day) {
          on = to(on, s.glow.includes('off') ? 0 : 1, 3);
          const wide = 1 - THREE.MathUtils.clamp(stretch, 0, 1),
            open = wide * wide * (3 - 2 * wide);
          centre.copy(feet).addScaledVector(top, 0.26);
          aim.copy(centre).lerp(HER, open * (one?.id === 'near' ? 0.6 : 1));
          if (still) lit.copy(aim);
          else lit.lerp(aim, 1 - Math.exp(-2.4 * dt));
          hole = to(hole, 0.255 + 0.62 * open, 2.4);
          mask.position.copy(lit).addScaledVector(BEAM, 1.55);
          mask.quaternion.setFromUnitVectors(Zp, BEAM);
          mask.scale.setScalar(hole);
          head.quaternion.setFromUnitVectors(
            Zp,
            v
              .copy(lit)
              .sub(head.getWorldPosition(side).sub(group.getWorldPosition(front)))
              .normalize(),
          );
          side.set(lamp.position.x + head.position.x, lamp.position.y + head.position.y, lamp.position.z + head.position.z);
          v.copy(lit).sub(side);
          const far = v.length();
          v.divideScalar(far);
          halo.position.copy(side).addScaledVector(v, 0.12);
          halo.material.opacity = 0.5 * on * dim;
          air.position.copy(side).addScaledVector(v, 0.1);
          air.quaternion.setFromUnitVectors(Y, v);
          air.scale.set(hole * 0.95, far * 1.05, hole * 0.95);
          (air.material as THREE.ShaderMaterial).uniforms.uOn!.value = 0.17 * on * dim;
          pool.position.copy(lit);
          pool.scale.setScalar(hole * 3.1);
          pool.material.opacity = (high ? 0.1 : 0.26) * on * dim;
          (inside.material as THREE.MeshBasicMaterial).color.copy(colour('#ffdf9f')).multiplyScalar(0.25 + 0.75 * on * dim);
          (bulb.material as THREE.MeshBasicMaterial).color.copy(colour('#fff0c8')).multiplyScalar(0.25 + 0.75 * on * dim);
        } else {
          (inside.material as THREE.MeshBasicMaterial).color.copy(colour('#8f8a74'));
          (bulb.material as THREE.MeshBasicMaterial).color.copy(colour('#d9d6c8'));
          head.quaternion.setFromUnitVectors(Zp, v.set(-0.8, -0.35, -0.3).normalize());
        }
      },
    };
  };
const LIE: P3 = [-0.86, BED - 0.07, -0.78];
const HAIR = { tint: { cloth: '#e8b9b0', scarf: '#d8c9a8' } };
export const atur = make(false);
/** The same room by day. */
export const bhor = make(true);

/** A nakshi quilt over someone asleep on one side, in the sleeper's own metres: feet at z 0, head at -z. */
function spread(high: boolean, mat: THREE.Material) {
  const rows: P3[][] = [],
    n = 44,
    L = 1.14,
    z0 = 0.14;
  for (let i = 0; i <= 30; i++) {
    const t = i / 30,
      z = z0 - t * L,
      w = 0.35,
      h = smooth(0, 0.09, t) * (0.33 + 0.13 * smooth(0.25, 0.6, t));
    rows.push(
      Array.from({ length: n + 1 }, (_, j) => {
        const x = (j / n - 0.5) * 2 * (w + 0.12),
          a = Math.abs(x - 0.02) / w,
          dome = a < 1 ? Math.pow(Math.cos(a * Math.PI * 0.5), 0.45) : 0;
        return [
          x + 0.03,
          BED + 0.012 + h * dome + Math.abs(0.011 * Math.sin(x * 30 + z * 11) + 0.009 * Math.sin(z * 37 + x * 15)),
          z,
        ] as P3;
      }),
    );
  }
  const g = new Kit(high);
  g.sheet(rows, (p) => {
    const a = ((p.x + 5) % 0.16) - 0.08,
      b = ((p.z + 5) % 0.16) - 0.08,
      d = Math.hypot(a, b),
      run = Math.sin(d * 190) > 0.55 && d < 0.072,
      rim = Math.abs(p.z - (z0 - L)) < 0.05;
    return rim
      ? new THREE.Color('#a8433f')
      : run
        ? new THREE.Color(d < 0.035 ? '#c98a3f' : '#a8433f')
        : mix('#e9dfc6', '#dbceb0', 0.5 + 0.5 * Math.sin(p.x * 60 + p.z * 60));
  });
  const q = new THREE.Mesh(g.merge(), mat);
  q.castShadow = q.receiveShadow = true;
  q.frustumCulled = false;
  return q;
}

/** Three weeks old and wrapped to the chin: feet at the origin, the crown along +y, the face to +z. */
function infant(high: boolean, u: Parameters<PlaceMaker>[0]['u']) {
  const g = new THREE.Group(),
    wrap = new Kit(high).of('cloth'),
    skin = new Kit(high).of('plain'),
    hue = new THREE.Color('#ecd9b4'),
    pink = new THREE.Color('#c9606a'),
    blue = new THREE.Color('#3f7f8c');
  // The wrap: a cocoon that is widest at the elbows, one edge folded across.
  const rows: P3[][] = [],
    n = high ? 44 : 26;
  for (let i = 0; i <= 34; i++) {
    const t = i / 34,
      y = -0.01 + t * 0.375,
      w =
        0.083 *
        Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + t * 0.72)), 0.62) *
        (t > 0.93 ? 1 - (t - 0.93) * 3.2 : 1) *
        (t < 0.04 ? t / 0.04 : 1);
    rows.push(
      Array.from({ length: n + 1 }, (_, j) => {
        const a = (j / n) * Math.PI * 2,
          fold = 1 + 0.035 * Math.sin(a * 3 + y * 26) + 0.02 * Math.sin(a * 7 - y * 55),
          lap = 0.006 * smooth(0, 0.12, Math.sin(a - 0.9 + (y - 0.2) * 5));
        return [Math.cos(a) * w * 1.08 * fold, y, Math.sin(a) * (w * 0.88 * fold + lap)] as P3;
      }).reverse(),
    );
  }
  wrap.sheet(rows, (p) => {
    const a = Math.atan2(p.z, p.x),
      q = Math.sin(p.y * 105) * Math.sin(a * 9);
    return Math.abs(Math.sin(a - 0.9 + (p.y - 0.2) * 5)) < 0.05 ? pink : q > 0.72 ? blue : q < -0.8 ? pink : hue;
  });
  // The rolled edge around the neck.
  wrap.add(new THREE.TorusGeometry(0.047, 0.0125, 8, 26).rotateX(Math.PI / 2), '#e4cfa6', {
    at: [0, 0.362, -0.004],
    scale: [1.08, 1, 0.98],
  });
  const C: P3 = [0, 0.417, 0.004],
    tone = '#b98562',
    face = new THREE.SphereGeometry(0.058, high ? 40 : 24, high ? 30 : 18),
    p = face.attributes.position!;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const X = x / 0.058,
      Yy = y / 0.058,
      Zz = z / 0.058;
    if (Zz > 0) {
      const cheek = Math.exp(-((Math.abs(X) - 0.5) ** 2 + (Yy + 0.35) ** 2) * 7),
        nose = Math.exp(-(X * X * 34 + (Yy + 0.1) ** 2 * 26)),
        brow = Math.exp(-((Yy - 0.32) ** 2) * 22),
        eye = Math.exp(-((Math.abs(X) - 0.36) ** 2 * 30 + (Yy - 0.04) ** 2 * 50)),
        lip = Math.exp(-(X * X * 22 + (Yy + 0.47) ** 2 * 90)),
        chin = Math.exp(-(X * X * 14 + (Yy + 0.76) ** 2 * 26));
      z += 0.0045 * cheek + 0.0095 * nose + 0.0015 * brow - 0.0028 * eye + 0.0035 * lip + 0.0035 * chin;
      x += Math.sign(X) * 0.0028 * cheek;
    }
    if (Yy < 0) {
      y *= 0.96;
    }
    p.setXYZ(i, x * 0.95, y * 1.06, z * 0.98 - (Yy > 0 ? 0.004 * Yy : 0));
  }
  face.computeVertexNormals();
  skin.add(
    face,
    (q) => {
      const X = q.x / 0.055,
        Yy = (q.y - C[1]) / 0.06,
        c = new THREE.Color(tone),
        warm = Math.exp(-((Math.abs(X) - 0.52) ** 2 + (Yy + 0.32) ** 2) * 8),
        lip = Math.exp(-(X * X * 26 + (Yy + 0.45) ** 2 * 190));
      return q.z < 0 ? c : c.lerp(new THREE.Color('#c8705c'), 0.42 * warm).lerp(new THREE.Color('#a8524a'), 0.85 * lip);
    },
    { at: C },
  );
  for (const s of [-1, 1]) {
    skin.pipe(
      [
        [s * 0.0095, C[1] + 0.0035, 0.0585],
        [s * 0.019, C[1] - 0.0005, 0.0585],
        [s * 0.0285, C[1] + 0.0035, 0.0525],
      ],
      0.0011,
      '#3a241c',
      8,
    );
    skin.pipe(
      [
        [s * 0.0085, C[1] + 0.0205, 0.0605],
        [s * 0.019, C[1] + 0.0232, 0.0575],
        [s * 0.029, C[1] + 0.0195, 0.0505],
      ],
      0.0011,
      '#7a5140',
      8,
    );
    skin.ball(0.012, tone, { at: [s * 0.0555, C[1] - 0.004, -0.002], scale: [0.45, 1, 0.75] });
  }
  // A knitted cap with a turned-up rim.
  const cap: P3[][] = [];
  for (let i = 0; i <= 14; i++) {
    const e = (i / 14) * 1.42;
    cap.push(
      Array.from({ length: 33 }, (_, j) => {
        const a = (j / 32) * Math.PI * 2,
          q = 0.0625 * (1 + 0.012 * Math.sin(a * 24)),
          up = Math.sin(a);
        return [
          Math.cos(a) * Math.sin(e) * q * 0.96,
          C[1] + 0.006 + Math.cos(e) * q * 1.1 + (i / 14) * (up > 0 ? 0.016 * up : 0.022 * up),
          up * Math.sin(e) * q * 1.0 - 0.002,
        ] as P3;
      }),
    );
  }
  wrap.sheet(cap, (q) => (Math.floor(q.y * 190) % 4 === 0 ? new THREE.Color('#f1e4c8') : new THREE.Color('#c9606a')));
  {
    const pts: P3[] = Array.from({ length: 25 }, (_, j) => {
      const a = (j / 24) * Math.PI * 2,
        up = Math.sin(a),
        q = 0.0635;
      return [Math.cos(a) * 0.99 * q * 0.96, C[1] + 0.0165 + (up > 0 ? 0.016 * up : 0.022 * up), up * 0.99 * q - 0.002];
    });
    wrap.pipe(pts, 0.0058, '#f1e4c8', 48);
  }
  const a = new THREE.Mesh(wrap.merge(), placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide })),
    b = new THREE.Mesh(skin.merge(), placeMaterial(u, { grain: 0, roughness: 0.62 }));
  const mouth = new THREE.Mesh(
    new THREE.SphereGeometry(0.0085, 18, 12),
    new THREE.MeshStandardMaterial({ color: '#5d1f22', roughness: 0.5 }),
  );
  mouth.position.set(0, C[1] - 0.0275, 0.0565);
  const all = new THREE.Group();
  all.add(a, b, mouth);
  g.add(all);
  for (const q of [a, b]) {
    q.castShadow = q.receiveShadow = true;
    q.frustumCulled = false;
  }
  return {
    g,
    live(t: number, cry: number, moving: boolean) {
      const sob = moving ? 0.5 + 0.5 * Math.sin(t * 6.4) * Math.sin(t * 1.1 + 0.6) : 0.7;
      mouth.visible = cry > 0.03;
      mouth.scale.set(1.15 * cry, (0.35 + 0.95 * sob) * cry, 0.55);
      all.position.y = moving ? cry * 0.0025 * Math.sin(t * 13) : 0;
      all.rotation.y = moving ? cry * 0.09 * Math.sin(t * 4.3) + 0.015 * Math.sin(t * 0.7) : 0;
      all.scale.z = 1 + (moving ? 0.012 * Math.sin(t * 3.4) : 0);
    },
  };
}
