import * as THREE from 'three';
import { Kit, crown, grass, hut, mix, palm, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { chicken } from './hens';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

/** House wall behind her, front edge of the veranda, and the yard below it. */
const Z0 = -1.08,
  EDGE = 1.62,
  XL = -2.3,
  XR = 2.95,
  YARD = -0.34,
  ROOF = 2.72,
  EAVE = 2.3;
/** Door to the children's room, and how deep that room is. */
const D0 = 0.98,
  D1 = 1.78,
  DH = 1.96,
  DEEP = 2.7;
const W0 = -1.55,
  W1 = -0.75,
  WY0 = 0.92,
  WY1 = 1.82;
const WOOD = '#6d4c35',
  SEAT = 0.43,
  SHELF = 1.52,
  FAN: P3 = [-0.86, 0.74, -0.62];
/** Four places on the mat. The first is hers, the second her husband's. */
const PLATES: P3[] = [
  [-0.1, 0.014, 0.98],
  [0.66, 0.014, 0.98],
  [0.28, 0.014, 0.74],
  [0.28, 0.014, 1.22],
];
const PHONE: P3 = [0.36, SEAT + 0.018, 0.08];

/**
 * The veranda of a small-town house whose children have grown up and gone. The room behind the door is still made up for them.
 * One plate stands where four used to. When it all feels empty, the rooms themselves grow.
 */
const veranda =
  (night: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      house = new THREE.Group(),
      deep = new THREE.Group(),
      r = seeded(28);
    const shell = new Kit(high),
      wall = new Kit(high),
      metal = new Kit(high).of('metal'),
      room = new Kit(high),
      k = new Kit(high),
      shine = new Kit(high).of('metal');
    const grain = (p: THREE.Vector3) => mix(WOOD, '#8f6a4a', 0.5 + 0.5 * Math.sin(p.x * 41 + Math.sin(p.z * 7) * 2));

    /* The house. Lime wash that was yellow once; rain has eaten it near the floor. */
    const wash = (p: THREE.Vector3) =>
      mix('#d9c28f', '#c4ab7c', 0.5 + 0.5 * Math.sin(p.x * 1.9 + p.y * 2.7))
        .lerp(new THREE.Color('#8b7c66'), 0.6 * smooth(0.46, 0.06, p.y + 0.07 * Math.sin(p.x * 6) + 0.04 * Math.sin(p.x * 19)))
        .lerp(new THREE.Color('#efe3c4'), 0.35 * smooth(0.55, 1, Math.sin(p.x * 3.3 + 1) * Math.sin(p.y * 4.1)));
    const slab = (w: number, h: number, at: P3) =>
      shell.add(new THREE.PlaneGeometry(w, h, Math.max(2, Math.round(w * 11)), Math.max(2, Math.round(h * 13))), wash, {
        at,
        of: 'plaster',
      });
    slab(W0 - XL, ROOF, [(XL + W0) / 2, ROOF / 2, Z0]);
    slab(D0 - W1, ROOF, [(W1 + D0) / 2, ROOF / 2, Z0]);
    slab(XR - D1, ROOF, [(D1 + XR) / 2, ROOF / 2, Z0]);
    slab(W1 - W0, WY0, [(W0 + W1) / 2, WY0 / 2, Z0]);
    slab(W1 - W0, ROOF - WY1, [(W0 + W1) / 2, (ROOF + WY1) / 2, Z0]);
    slab(D1 - D0, ROOF - DH, [(D0 + D1) / 2, (ROOF + DH) / 2, Z0]);
    // Cement floor, worn pale where people walk, with a low edge to the yard and two steps.
    shell.add(
      new THREE.PlaneGeometry(XR - XL, EDGE - Z0, 48, 28).rotateX(-Math.PI / 2),
      (p) =>
        mix('#8f867a', '#72695f', 0.45 + 0.35 * Math.sin(p.x * 2.1 + 1) * Math.sin(p.z * 3.1)).lerp(
          new THREE.Color('#aaa092'),
          0.4 * smooth(0.7, 0.1, Math.abs(p.x - 1.35)),
        ),
      { at: [(XL + XR) / 2, 0, (Z0 + EDGE) / 2], of: 'floor' },
    );
    shell.box(
      [XR - XL, 0.34, 0.09],
      (p) => mix('#a0664c', '#84513f', 0.5 + 0.5 * Math.sin(p.x * 9)).lerp(new THREE.Color('#b4a58c'), 0.5 * smooth(-0.1, 0, p.y)),
      { at: [(XL + XR) / 2, -0.172, EDGE + 0.04], of: 'brick' },
    );
    for (let i = 0; i < 2; i++)
      shell.soft([0.95, 0.16, 0.3], 0.012, '#8d8477', { at: [1.5, -0.1 - i * 0.15, EDGE + 0.2 + i * 0.26], of: 'floor' });
    // Two pillars and a tin roof on bamboo.
    for (const x of [-1.95, 2.55]) {
      shell.soft(
        [0.2, EAVE + 0.06, 0.2],
        0.012,
        (p) =>
          mix('#cbb383', '#b49c70', 0.5 + 0.5 * Math.sin(p.y * 3)).lerp(
            new THREE.Color('#9a5f47'),
            0.75 * smooth(0.34, 0.12, p.y + 0.05 * Math.sin(p.x * 60 + p.z * 40)),
          ),
        { at: [x, (EAVE + 0.06) / 2, EDGE - 0.14], of: 'plaster' },
      );
      shell.soft([0.28, 0.09, 0.28], 0.012, '#a89a80', { at: [x, 0.045, EDGE - 0.14], of: 'plaster' });
    }
    const pitch = Math.atan2(ROOF - EAVE, EDGE + 0.35 - Z0),
      slope = Math.hypot(ROOF - EAVE, EDGE + 0.35 - Z0),
      under = (z: number) => ROOF - ((z - Z0) / (EDGE + 0.35 - Z0)) * (ROOF - EAVE);
    {
      const n = Math.round(((XR - XL + 0.4) / 0.085) * (high ? 6 : 4)),
        g = new THREE.PlaneGeometry(XR - XL + 0.4, slope, n, 4),
        p = g.attributes.position!;
      for (let i = 0; i < p.count; i++) p.setZ(i, 0.011 * Math.sin((p.getX(i) / 0.085) * Math.PI * 2));
      g.computeVertexNormals();
      g.rotateX(Math.PI / 2 + pitch);
      shell.add(
        g,
        (q) =>
          mix('#7c8986', '#a0aaa3', 0.5 + 0.5 * Math.sin(q.z * 2 + q.x * 1.2)).lerp(
            new THREE.Color('#8f5d42'),
            0.38 * smooth(0.4, 1, Math.sin(q.x * 2.3) * Math.sin(q.z * 1.7 + 1)),
          ),
        { at: [(XL + XR) / 2, (ROOF + EAVE) / 2, (Z0 + EDGE + 0.35) / 2], of: 'metal' },
      );
    }
    for (const z of [-0.6, 0.42, EDGE - 0.14]) shell.rod([XL - 0.1, under(z) - 0.05, z], [XR + 0.1, under(z) - 0.05, z], 0.036, '#a78d58');

    /* On the wall. Window with rods and a curtain that has been washed thin. */
    for (const y of [WY0, WY1]) wall.box([W1 - W0 + 0.12, 0.05, 0.1], WOOD, { at: [(W0 + W1) / 2, y, Z0 + 0.01] });
    for (const x of [W0, W1]) wall.box([0.05, WY1 - WY0, 0.1], WOOD, { at: [x, (WY0 + WY1) / 2, Z0 + 0.01] });
    for (let i = 1; i < 7; i++) metal.rod([W0 + (i * (W1 - W0)) / 7, WY0, Z0], [W0 + (i * (W1 - W0)) / 7, WY1, Z0], 0.008, '#666d6a');
    {
      const rows: P3[][] = [];
      for (let i = 0; i <= 8; i++)
        rows.push(
          Array.from(
            { length: 25 },
            (_, j) => [W0 + (j / 24) * (W1 - W0), WY1 - (i / 8) * (WY1 - WY0), Z0 - 0.07 + 0.018 * Math.sin(j * 1.35 + i * 0.12)] as P3,
          ),
        );
      wall.sheet(
        rows,
        (p) =>
          Math.hypot(((p.x + 5) % 0.16) - 0.08, ((p.y + 0.04) % 0.18) - 0.09) < 0.026
            ? new THREE.Color('#b9655a')
            : mix('#d8d3b6', '#c3c3a6', 0.5 + 0.5 * Math.sin(p.x * 50)),
        { of: 'cloth' },
      );
    }
    // A rack for plates above her head: room for four, one of them down on the mat.
    wall
      .box([0.98, 0.022, 0.15], grain, { at: [0.12, SHELF, Z0 + 0.085] })
      .box([0.98, 0.018, 0.02], grain, { at: [0.12, SHELF + 0.09, Z0 + 0.15] });
    for (const x of [-0.36, 0.6]) wall.box([0.02, 0.32, 0.14], grain, { at: [x, SHELF + 0.05, Z0 + 0.08] });
    const plate: [number, number][] = [
      [0, 0],
      [0.085, 0.002],
      [0.115, 0.02],
      [0.12, 0.021],
      [0.118, 0.026],
      [0.084, 0.008],
      [0, 0.006],
    ];
    const enamel = (at: P3) => (p: THREE.Vector3) => {
      const d = Math.hypot(p.x - at[0], p.y - at[1], p.z - at[2]);
      return d > 0.108 ? new THREE.Color('#3f6d8e') : d < 0.035 ? new THREE.Color('#c4685c') : new THREE.Color('#e6e6da');
    };
    for (let i = 1; i < 4; i++) {
      const at: P3 = [-0.22 + i * 0.225, SHELF + 0.128, Z0 + 0.07];
      metal.turned(plate, enamel(at), { at, turn: [78, 0, 0], of: 'plain' }, high ? 32 : 18);
    }
    for (const [i, x] of [-0.2, -0.05, 0.42].entries())
      metal.turned(
        [
          [0, 0],
          [0.03, 0],
          [0.036, 0.09],
          [0.033, 0.09],
          [0.027, 0.006],
        ],
        ['#b4bcb8', '#a8b1ae', '#c6a45a'][i]!,
        { at: [x, SHELF - 0.19, Z0 + 0.09] },
      );
    wall.box([0.76, 0.018, 0.11], grain, { at: [0.12, SHELF - 0.2, Z0 + 0.075] });
    // Door frame. On its left post the two children were measured every year: short pencil lines, two colours.
    for (const x of [D0 - 0.035, D1 + 0.035]) wall.box([0.085, DH, 0.13], '#7b5a40', { at: [x, DH / 2, Z0 + 0.01] });
    wall.box([D1 - D0 + 0.16, 0.08, 0.13], '#7b5a40', { at: [(D0 + D1) / 2, DH + 0.035, Z0 + 0.01] });
    for (const [i, y] of [0.72, 0.8, 0.87, 0.96, 1.03, 1.12, 1.19, 1.3, 1.36, 1.47, 1.54].entries())
      wall.box([0.034 + (i % 3) * 0.006, 0.0055, 0.004], i % 2 ? '#e8d9b0' : '#d98a6a', {
        at: [D0 - 0.045 + (i % 2) * 0.014, y, Z0 + 0.077],
        of: 'plain',
      });
    // Two leaves of the door, both open into the room.
    for (const s of [-1, 1])
      for (let i = 0; i < 3; i++)
        wall.box(
          [0.012, DH - 0.03, 0.125],
          (p) =>
            mix('#4d7a72', '#6b948a', 0.5 + 0.5 * Math.sin(p.y * 5 + i)).lerp(
              new THREE.Color('#87694c'),
              0.4 * smooth(0.6, 1, Math.sin(p.y * 6 + i * 2.7)),
            ),
          { at: [s < 0 ? D0 + 0.012 : D1 - 0.012, DH / 2, Z0 - 0.09 - i * 0.13], turn: [0, s * 5, 0], of: 'wood' },
        );
    // Calendar, clock, an umbrella on a nail, a broom, the switch for the fan.
    wall.box([0.27, 0.38, 0.005], (p) => (p.y > 1.56 ? mix('#6f9a86', '#d8b46a', smooth(2.0, 2.3, p.x)) : new THREE.Color('#ede6d3')), {
      at: [2.2, 1.53, Z0 + 0.012],
      of: 'plain',
    });
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 7; j++)
        wall.box([0.017, 0.017, 0.003], j === 5 ? '#b9584a' : '#8a918f', {
          at: [2.1 + j * 0.034, 1.51 - i * 0.034, Z0 + 0.016],
          of: 'plain',
        });
    wall.turned(
      [
        [0, 0],
        [0.125, 0],
        [0.135, 0.012],
        [0.13, 0.03],
        [0.112, 0.024],
        [0, 0.022],
      ],
      (p) => (Math.hypot(p.x - 0.72, p.y - 1.98) > 0.112 ? new THREE.Color('#7a4a38') : new THREE.Color('#f0ead8')),
      { at: [0.72, 1.98, Z0], turn: [90, 0, 0], of: 'plain' },
      36,
    );
    wall
      .rod([0.72, 1.98, Z0 + 0.028], [0.78, 1.945, Z0 + 0.028], 0.004, '#2f2f2f')
      .rod([0.72, 1.98, Z0 + 0.03], [0.712, 2.07, Z0 + 0.03], 0.003, '#2f2f2f');
    wall.turned(
      [
        [0, 0],
        [0.028, 0.05],
        [0.034, 0.5],
        [0.012, 0.6],
        [0, 0.6],
      ],
      (p) => mix('#2f3438', '#454b50', 0.5 + 0.5 * Math.sin(Math.atan2(p.x - 2.62, p.z - Z0) * 8)),
      { at: [2.62, 0.78, Z0 + 0.05], of: 'cloth' },
    );
    wall.pipe(
      [
        [2.62, 1.38, Z0 + 0.05],
        [2.62, 1.47, Z0 + 0.05],
        [2.66, 1.5, Z0 + 0.05],
        [2.69, 1.46, Z0 + 0.05],
      ],
      0.008,
      '#5d3d2a',
      12,
    );
    wall.box([0.1, 0.12, 0.02], '#e2dcc8', { at: [0.8, 1.24, Z0 + 0.012] });
    for (const x of [-0.02, 0.02]) wall.box([0.018, 0.03, 0.012], '#f6f1e2', { at: [0.8 + x, 1.25, Z0 + 0.026] });
    wall.box([0.011, 1.3, 0.008], '#d6cdb5', { at: [0.8, 1.95, Z0 + 0.005] });
    for (let i = 0; i < 26; i++)
      wall.rod(
        [2.36 + (i % 5) * 0.006, 0.42, Z0 + 0.1],
        [2.26 + (i % 13) * 0.016, 0.02, Z0 + 0.13 + Math.floor(i / 13) * 0.03],
        0.0022,
        '#b89a5e',
      );
    wall.rod([2.372, 0.36, Z0 + 0.1], [2.372, 0.58, Z0 + 0.07], 0.013, '#8f7440');
    // Water in a clay pitcher with a tumbler upside down on it.
    wall.turned(
      [
        [0, 0],
        [0.08, 0.004],
        [0.165, 0.12],
        [0.15, 0.22],
        [0.062, 0.29],
        [0.07, 0.33],
        [0.082, 0.35],
        [0.066, 0.35],
        [0.05, 0.29],
        [0, 0.28],
      ],
      (p) => mix('#a65f42', '#7f4633', 0.5 + 0.5 * Math.sin(p.y * 22)),
      { at: [-1.98, 0, -0.72], of: 'mud' },
      high ? 32 : 18,
    );
    metal.turned(
      [
        [0.036, 0],
        [0.03, 0.085],
        [0, 0.088],
      ],
      '#bcc4bf',
      { at: [-1.98, 0.35, -0.72] },
    );

    /* The room behind the door: two beds, both made, nobody in them. */
    const back = Z0 - DEEP,
      inside = (p: THREE.Vector3) =>
        mix('#a7b7b0', '#8b9d99', 0.5 + 0.5 * Math.sin(p.x * 1.7 + p.y * 2.3)).multiplyScalar(0.92 - 0.35 * smooth(Z0, back, p.z));
    room.add(
      new THREE.PlaneGeometry(3.4, DEEP, 20, 16).rotateX(-Math.PI / 2),
      (p) => mix('#857c70', '#655d54', 0.5 + 0.4 * Math.sin(p.x * 3) * Math.sin(p.z * 2.4)),
      { at: [1.3, 0, Z0 - DEEP / 2], of: 'floor' },
    );
    room.add(new THREE.PlaneGeometry(3.4, ROOF, 20, 16), inside, { at: [1.3, ROOF / 2, back], of: 'plaster' });
    for (const [x, a] of [
      [-0.4, 90],
      [3.0, -90],
    ] as const)
      room.add(new THREE.PlaneGeometry(DEEP, ROOF, 16, 16), inside, { at: [x, ROOF / 2, Z0 - DEEP / 2], turn: [0, a, 0], of: 'plaster' });
    room.add(new THREE.PlaneGeometry(3.4, DEEP).rotateX(Math.PI / 2), '#80786b', { at: [1.3, ROOF - 0.02, Z0 - DEEP / 2], of: 'plaster' });
    for (const [x, c, d] of [
      [0.62, '#8fa6b0', '#b9655a'],
      [2.1, '#c79a86', '#e6d7ac'],
    ] as const) {
      const z = back + 1.02;
      room.box([0.84, 0.06, 1.86], grain, { at: [x, 0.33, z] });
      for (const dx of [-0.38, 0.38]) for (const dz of [-0.88, 0.88]) room.box([0.06, 0.36, 0.06], WOOD, { at: [x + dx, 0.17, z + dz] });
      room.box([0.86, 0.5, 0.045], grain, { at: [x, 0.56, z - 0.92] });
      room.soft([0.82, 0.1, 1.8], 0.035, (p) => (Math.abs(((p.z + 9) % 0.3) - 0.15) < 0.028 ? new THREE.Color(d) : new THREE.Color(c)), {
        at: [x, 0.41, z],
        of: 'cloth',
      });
      room
        .soft([0.5, 0.12, 0.3], 0.05, '#e4dfcf', { at: [x, 0.52, z - 0.7], of: 'cloth' })
        .soft([0.54, 0.15, 0.36], 0.05, (p) => mix(d, c, 0.5 + 0.5 * Math.sin(p.x * 40)), { at: [x, 0.53, z + 0.55], of: 'cloth' });
    }
    // Between the beds a table with books nobody opens, a lamp, and a small window where the light comes in.
    room.box([0.52, 0.04, 0.42], grain, { at: [1.36, 0.72, back + 0.3] });
    for (const dx of [-0.22, 0.22])
      for (const dz of [-0.17, 0.17]) room.box([0.04, 0.72, 0.04], WOOD, { at: [1.36 + dx, 0.36, back + 0.3 + dz] });
    for (let i = 0; i < 7; i++)
      room.box([0.19, 0.026, 0.14], ['#a8483f', '#3f6d8e', '#d4a24c', '#5e8a64', '#cfc7b2', '#7a5a8a', '#b9704a'][i]!, {
        at: [1.28, 0.754 + i * 0.027, back + 0.28],
        turn: [0, ((i * 37) % 13) - 6, 0],
        of: 'plain',
      });
    room.box([0.62, 0.05, 0.05], WOOD, { at: [1.36, 1.12, back + 0.02] }).box([0.62, 0.05, 0.05], WOOD, { at: [1.36, 1.82, back + 0.02] });
    for (const x of [1.05, 1.36, 1.67]) room.box([0.04, 0.7, 0.05], WOOD, { at: [x, 1.47, back + 0.02] });

    /* The long bench she sits on, under a mat. */
    k.box([2.0, 0.05, 0.66], grain, { at: [0.36, SEAT - 0.04, -0.13] });
    for (const x of [-0.56, 1.28]) for (const z of [-0.4, 0.13]) k.box([0.07, SEAT - 0.05, 0.07], WOOD, { at: [x, (SEAT - 0.05) / 2, z] });
    k.soft(
      [1.96, 0.014, 0.62],
      0.006,
      (p) =>
        Math.abs(p.z + 0.13) > 0.27
          ? new THREE.Color('#9a4f43')
          : Math.floor((p.x + 9) * 26) % 2
            ? new THREE.Color('#c9ac74')
            : new THREE.Color('#b69860'),
      { at: [0.36, SEAT - 0.008, -0.13], of: 'straw' },
    );
    // The mat for meals.
    k.soft(
      [1.36, 0.012, 0.96],
      0.005,
      (p) =>
        Math.abs(p.x - 0.28) > 0.61 || Math.abs(p.z - 0.99) > 0.42
          ? new THREE.Color('#8f4a40')
          : Math.floor((p.z + 9) * 30) % 2
            ? new THREE.Color('#c6aa75')
            : new THREE.Color('#b29562'),
      { at: [0.28, 0.007, 0.99], of: 'straw' },
    );
    const me = PLATES[0]!;
    shine.turned(plate, enamel(me), { at: me, of: 'plain' }, high ? 40 : 20);
    k.add(
      new THREE.SphereGeometry(0.062, high ? 24 : 14, high ? 14 : 8),
      (p) => mix('#f4f0e2', '#ddd6c0', 0.5 + 0.5 * Math.sin(p.x * 210) * Math.sin(p.z * 190)),
      { at: [me[0] - 0.012, me[1] + 0.012, me[2] - 0.008], scale: [1, 0.5, 0.92], of: 'plain' },
    );
    k.soft([0.052, 0.014, 0.024], 0.006, '#b9743a', { at: [me[0] + 0.055, me[1] + 0.017, me[2] + 0.02], turn: [0, 28, 0], of: 'plain' });
    shine.turned(
      [
        [0, 0],
        [0.035, 0],
        [0.055, 0.034],
        [0.052, 0.034],
        [0.034, 0.005],
      ],
      '#b7beb9',
      { at: [me[0] - 0.02, me[1], me[2] - 0.2] },
    );
    k.turned(
      [
        [0, 0.024],
        [0.046, 0.024],
      ],
      '#c99a3c',
      { at: [me[0] - 0.02, me[1], me[2] - 0.2], of: 'plain' },
    );
    shine.turned(
      [
        [0, 0],
        [0.03, 0],
        [0.036, 0.1],
        [0.033, 0.1],
        [0.027, 0.006],
      ],
      '#bfc8c4',
      { at: [me[0] - 0.19, me[1], me[2] - 0.1] },
    );
    // Her sewing: a cane basket with thread, and a quilt that is not finished.
    const B: P3 = [-0.4, SEAT, -0.16];
    k.turned(
      [
        [0, 0.004],
        [0.095, 0.004],
        [0.125, 0.1],
        [0.132, 0.106],
        [0.12, 0.106],
        [0.092, 0.014],
        [0, 0.012],
      ],
      (p) => (Math.floor(p.y * 90) % 2 ? new THREE.Color('#b08a4c') : new THREE.Color('#8f6d39')),
      { at: B, of: 'straw' },
      high ? 32 : 18,
    );
    for (const [i, c] of ['#b8443c', '#2f6f7a', '#d9a53c', '#e9e2cf'].entries())
      k.turned(
        [
          [0, 0],
          [0.022, 0],
          [0.022, 0.006],
          [0.017, 0.01],
          [0.017, 0.04],
          [0.022, 0.044],
          [0.022, 0.05],
          [0, 0.05],
        ],
        c,
        { at: [B[0] + Math.cos(i * 1.6) * 0.055, B[1] + 0.045, B[2] + Math.sin(i * 1.6) * 0.055], turn: [0, 0, i * 9 - 12], of: 'cloth' },
      );
    // A stool for whoever comes by, sandals at the edge, and betel things on a tray.
    k.turned(
      [
        [0, 0.4],
        [0.15, 0.4],
        [0.165, 0.385],
        [0.11, 0.21],
        [0.165, 0.02],
        [0.155, 0],
        [0, 0],
      ],
      (p) => (Math.sin(Math.atan2(p.z - 0.72, p.x + 1.02) * 22 + p.y * 40) > 0 ? new THREE.Color('#b8945a') : new THREE.Color('#8c6a3a')),
      { at: [-1.02, 0, 0.72], of: 'straw' },
      high ? 36 : 20,
    );
    for (const [i, x] of [-0.52, -0.42].entries()) {
      k.soft([0.082, 0.022, 0.225], 0.01, '#7a4636', { at: [x, 0.012, 1.44], turn: [0, 6 - i * 9, 0], of: 'plain' });
      k.pipe(
        [
          [x - 0.036, 0.022, 1.42],
          [x, 0.05, 1.47],
          [x + 0.036, 0.022, 1.42],
        ],
        0.0055,
        '#5a3226',
        10,
      );
    }
    shine.turned(
      [
        [0, 0],
        [0.11, 0],
        [0.125, 0.016],
        [0.12, 0.018],
        [0, 0.006],
      ],
      '#b9924a',
      { at: [1.12, SEAT, -0.2] },
    );
    shine.turned(
      [
        [0, 0],
        [0.024, 0],
        [0.03, 0.03],
        [0.022, 0.036],
        [0, 0.036],
      ],
      '#a8823f',
      { at: [1.09, SEAT + 0.006, -0.23] },
    );
    for (let i = 0; i < 3; i++)
      k.add(new THREE.SphereGeometry(0.045, 12, 6), '#5d8a45', {
        at: [1.15, SEAT + 0.012 + i * 0.003, -0.17],
        scale: [1, 0.05, 0.72],
        turn: [0, i * 24, 0],
        of: 'leaf',
      });

    const things = placeMaterial(u, { grain: 0.09, side: THREE.DoubleSide }),
      glossy = placeMaterial(u, { roughness: 0.36, metalness: 0.32, grain: 0, side: THREE.DoubleSide });
    const mesh = (g: Kit, mat: THREE.Material, cast = true) => {
      const x = new THREE.Mesh(g.merge(), mat);
      x.castShadow = cast;
      x.receiveShadow = true;
      x.frustumCulled = false;
      return x;
    };
    // The empty room is hinged at the door, so that it can run away backwards.
    const rooms = mesh(room, things, false);
    rooms.position.z = -Z0;
    deep.position.z = Z0;
    deep.add(rooms);
    house.add(
      mesh(shell, placeMaterial(u, { grain: 0.08, side: THREE.DoubleSide }), true),
      mesh(wall, things),
      mesh(metal, glossy, false),
      deep,
    );
    group.add(house, mesh(k, things), mesh(shine, glossy));

    /* The fan: a small one on a stool against the wall. It runs only while she needs it.
       Nothing hangs over her: a ceiling fan never shares a frame with someone this low. */
    const fan = new THREE.Group(),
      blades = new Kit(high).of('metal'),
      stand = new Kit(high).of('metal'),
      cage = new THREE.Group();
    const top = FAN[1] - 0.29;
    stand.soft([0.24, 0.03, 0.24], 0.01, '#8c6a3a', { at: [FAN[0], top - 0.015, FAN[2]] });
    for (const x of [-0.085, 0.085])
      for (const z of [-0.085, 0.085]) stand.rod([FAN[0] + x * 1.15, 0, FAN[2] + z * 1.15], [FAN[0] + x, top - 0.03, FAN[2] + z], 0.014, '#6d5238');
    stand.turned(
      [
        [0, 0],
        [0.09, 0],
        [0.095, 0.02],
        [0.03, 0.04],
        [0.016, 0.05],
        [0.016, 0.24],
        [0, 0.24],
      ],
      '#4f8aa0',
      { at: [FAN[0], top, FAN[2]] },
    );
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      blades.soft([0.09, 0.055, 0.006], 0.002, '#7fc0cf', { at: [Math.cos(a) * 0.062, Math.sin(a) * 0.062, 0], turn: [0, 0, (i / 3) * 360] });
    }
    const wires = new Kit(high).of('metal');
    for (const z of [-0.035, 0.035]) for (const q of [0.05, 0.09, 0.13]) wires.ring(q, 0.0022, '#c7d2cf', { at: [0, 0, z] });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      wires.pipe(
        [
          [0, 0, 0.045],
          [Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0.04],
          [Math.cos(a) * 0.132, Math.sin(a) * 0.132, 0],
          [Math.cos(a) * 0.09, Math.sin(a) * 0.09, -0.04],
        ],
        0.0016,
        '#c7d2cf',
        6,
      );
    }
    fan.add(mesh(blades, glossy, false));
    cage.add(fan, mesh(wires, glossy, false));
    cage.position.set(...FAN);
    // Turned towards where she sits.
    cage.rotation.y = Math.atan2(-FAN[0], -FAN[2]);
    house.add(cage, mesh(stand, glossy, false));

    /* Plates that are not there any more, and the one that comes back beside hers. */
    const ghosts = PLATES.slice(1).map((at) => {
      const x = new THREE.Mesh(
        new THREE.LatheGeometry(
          plate.map(([a, b]) => new THREE.Vector2(a, b)),
          36,
        ),
        new THREE.MeshBasicMaterial({ color: '#ffe3ad', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
      );
      x.position.set(...at);
      x.renderOrder = 4;
      group.add(x);
      return x;
    });
    const his = PLATES[1]!,
      pair = new Kit(high);
    pair.turned(plate, enamel(his), { at: his, of: 'plain' }, high ? 40 : 20).add(new THREE.SphereGeometry(0.062, 20, 12), '#efe9d8', {
      at: [his[0], his[1] + 0.012, his[2]],
      scale: [1, 0.5, 0.92],
      of: 'plain',
    });
    const second = mesh(pair, things, false);
    second.visible = false;
    group.add(second);

    /* The phone on the bench, and the quilt across her lap while she sews. */
    const phone = new THREE.Group(),
      pk = new Kit(high),
      face = new THREE.Mesh(new THREE.PlaneGeometry(0.056, 0.118).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#1c2529' }));
    // The screen's dark and lit colours, made once: the ring is drawn every frame.
    const DARK = new THREE.Color('#1c2529'),
      LIT = new THREE.Color('#bfe0d2');
    pk.soft([0.068, 0.009, 0.138], 0.004, '#20282c', { of: 'plain' });
    face.position.y = 0.0052;
    phone.add(mesh(pk, glossy, false), face);
    phone.position.set(...PHONE);
    phone.rotation.y = 0.35;
    group.add(phone);
    const cloth = new Kit(high),
      rows: P3[][] = [];
    for (let i = 0; i <= 14; i++) {
      const q = i / 14;
      rows.push(
        Array.from({ length: 21 }, (_, j) => {
          const x = (j / 20 - 0.5) * 0.66,
            side = smooth(0.16, 0.33, Math.abs(x));
          return [
            x,
            (q < 0.62 ? 0.585 + 0.012 * Math.sin(x * 20) : 0.585 - (q - 0.62) * 0.9) - 0.13 * side + 0.006 * Math.sin(j * 1.9 + i),
            0.06 + Math.min(q, 0.62) * 0.62 + Math.max(0, q - 0.62) * 0.12,
          ] as P3;
        }),
      );
    }
    // Rows of running stitch with a lotus in the middle, as such quilts are made.
    cloth.sheet(
      rows,
      (p) => {
        const d = Math.hypot(p.x, p.z - 0.26),
          a = Math.atan2(p.z - 0.26, p.x),
          petal = 0.075 + 0.035 * Math.abs(Math.cos(a * 4));
        return Math.abs(d - petal) < 0.012 || d < 0.022
          ? new THREE.Color('#b8443c')
          : Math.abs(p.x) > 0.29
            ? new THREE.Color('#2f6f7a')
            : Math.abs(((p.z + 5) % 0.03) - 0.015) < 0.003
              ? new THREE.Color('#c79a86')
              : new THREE.Color('#ece3cd');
      },
      { of: 'cloth' },
    );
    const quilt = mesh(cloth, placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide }));
    quilt.visible = false;
    group.add(quilt);

    /* The yard: beaten earth, a guava tree, washing, hens, a gate that nobody opens in the afternoon. */
    const yard = new Kit(high),
      far = new Kit(high);
    {
      const g = new THREE.PlaneGeometry(15, 11, high ? 90 : 40, high ? 66 : 30).rotateX(-Math.PI / 2),
        p = g.attributes.position!;
      for (let i = 0; i < p.count; i++)
        p.setY(i, 0.014 * Math.sin(p.getX(i) * 3.1) * Math.sin(p.getZ(i) * 2.3) + 0.006 * Math.sin(p.getX(i) * 11 + p.getZ(i) * 7));
      g.computeVertexNormals();
      yard.add(
        g,
        (q) =>
          mix('#a98a63', '#8d7050', 0.5 + 0.5 * Math.sin(q.x * 1.3) * Math.sin(q.z * 1.7)).lerp(
            new THREE.Color('#c0a47c'),
            0.4 * smooth(0.6, 0.1, Math.abs(q.x - 1.5 + 0.14 * Math.sin(q.z * 2))),
          ),
        { at: [0.8, YARD, EDGE + 5.5], of: 'earth' },
      );
    }
    for (let i = 0; i < (high ? 120 : 45); i++) {
      const x = -5 + r() * 12,
        z = 3 + r() * 5.4;
      if (Math.abs(x - 1.5) < 0.9) continue;
      grass(yard, [x, YARD, z], 0.07 + r() * 0.13, r);
    }
    yard.pipe(
      [
        [-1.9, YARD, 4.3],
        [-1.86, 0.5, 4.32],
        [-1.7, 1.35, 4.2],
      ],
      0.06,
      '#8c7357',
      8,
    );
    for (const [x, y, z, s] of [
      [-1.7, 1.95, 4.2, 0.72],
      [-2.25, 1.72, 4.5, 0.5],
      [-1.15, 1.75, 4.45, 0.48],
    ] as const)
      crown(yard, [x, y, z], [s, s * 0.7, s], high ? 150 : 60, 0.16, r, '#6b8a4a');
    for (const x of [2.7, 4.7]) yard.rod([x, YARD, 5.0], [x, 1.45, 5.0], 0.026, '#a88c54');
    yard.pipe(
      [
        [2.7, 1.38, 5.0],
        [3.7, 1.3, 5.0],
        [4.7, 1.38, 5.0],
      ],
      0.005,
      '#d9d0b8',
      10,
    );
    for (let x = -5; x <= 7.4; x += 0.23) {
      if (x > 0.95 && x < 2.05) continue;
      yard.rod([x, YARD, 8.2], [x + 0.02, 0.72 + 0.09 * Math.sin(x * 9), 8.2], 0.016, (x * 10) % 3 > 1 ? '#a98a57' : '#b99a66');
    }
    for (const x of [0.95, 2.05]) yard.box([0.12, 1.5, 0.12], '#9a6a50', { at: [x, 0.42, 8.2], of: 'brick' });
    for (let i = 0; i < 6; i++) yard.rod([1.08 + i * 0.17, YARD + 0.08, 8.2], [1.08 + i * 0.17, 0.95, 8.2], 0.012, '#4d6b66');
    for (const y of [0.05, 0.85]) yard.rod([1.02, y, 8.2], [1.98, y, 8.2], 0.014, '#4d6b66');
    group.add(mesh(yard, placeMaterial(u, { grain: 0.1, side: THREE.DoubleSide })));
    const cloths = (
      [
        ['#a4575f', '#e3c58d', 1.1, 0.62],
        ['#dcd6c4', '#7fa39a', 0.62, 0.5],
      ] as const
    ).map(([a, b, h, w], i) => {
      const g = new Kit(high),
        rs: P3[][] = [];
      for (let y = 0; y <= 8; y++)
        rs.push(Array.from({ length: 15 }, (_, j) => [(j / 14 - 0.5) * w, -(y / 8) * h, 0.02 * Math.sin(j * 1.3 + y * 0.3)] as P3));
      g.sheet(rs, (p) => (p.y < -h + 0.09 ? new THREE.Color(b) : new THREE.Color(a)), { of: 'cloth' });
      const x = mesh(g, placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide }));
      x.position.set(3.25 + i * 0.85, 1.33, 5.0);
      group.add(x);
      return x;
    });

    /* Beyond the gate. */
    const spot = (): P3 => {
      const a = 0.15 + r() * 2.85,
        d = 12 + r() * 22;
      return [1 + Math.cos(a) * d, YARD - 0.03, 4 + Math.sin(a) * d];
    };
    for (let i = 0; i < (high ? 10 : 6); i++) palm(far, spot(), 5 + r() * 3, r);
    for (let i = 0; i < (high ? 14 : 8); i++) tree(far, spot(), 3.4 + r() * 2.8, r);
    for (const [x, z, a] of [
      [-6.4, 1.2, 60],
      [6.6, 0.8, -60],
    ] as const) {
      tree(far, [x, YARD, z], 4.2, r);
      palm(far, [x * 1.25, YARD, z + a * 0.02], 5.6, r);
    }
    hut(far, [8.6, YARD, 7.2], -80, '#a9b0ae', r);
    hut(far, [-6.8, YARD, 8.4], 78, '#b0705a', r);
    hut(far, [4.4, YARD, 15], 188, '#a9b0ae', r);
    const mat = placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }),
      base = mat.onBeforeCompile,
      haze = night ? 'vec3(.055,.085,.14)' : 'vec3(.70,.50,.30)';
    mat.onBeforeCompile = (s, x) => {
      base.call(mat, s, x);
      s.fragmentShader = s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `outgoingLight = mix(outgoingLight, ${haze}, smoothstep(8., 55., vViewPosition.z) * .78);\n#include <opaque_fragment>`,
      );
    };
    mat.customProgramCacheKey = () => `place-far-baranda-${night}`;
    const trees = new THREE.Mesh(far.merge(), mat);
    trees.frustumCulled = false;
    const dome = night
      ? sky(u, { top: '#0f1b36', low: '#34486a', glow: '#39507a', sun: new THREE.Vector3(-0.5, 0.42, 1), cloud: 0.3 })
      : sky(u, { top: '#83a7b6', low: '#f2d09c', glow: '#ffb26a', sun: new THREE.Vector3(-0.8, 0.34, 1), cloud: 0.7 });
    const land = fields(
      u,
      night
        ? { from: -75, to: 75, y: YARD - 0.05, near: '#24392f', far: '#2f4038', wet: '#4a6183', haze: '#33476a' }
        : { from: -75, to: 75, y: YARD - 0.05, near: '#6f8f3c', far: '#a19a44', wet: '#dcb487', haze: '#e6bd8b' },
    );
    group.add(trees, dome, land);
    const birds = night ? [] : [chicken(u, 'hen', 5), ...[6, 7, 8].map((s) => chicken(u, 'chick', s))];
    birds.forEach((b, i) => {
      b.group.position.set([2.2, 2.45, 1.95, 2.62][i]!, YARD, [2.9, 3.15, 3.25, 2.8][i]!);
      b.group.rotation.y = [0.6, -1.4, 2.2, 0.2][i]!;
      group.add(b.group);
    });

    /* Night: one bulb on the wall. In every season: air that can be seen while it is hot. */
    const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 14, 10),
        new THREE.MeshBasicMaterial({ color: '#ffeec2', transparent: true }),
      ),
      halo = glow('#ffca80');
    bulb.position.set(-0.6, 2.02, Z0 + 0.07);
    halo.position.set(-0.6, 2.02, Z0 + 0.12);
    halo.scale.setScalar(1.25);
    if (night) house.add(bulb, halo);
    const heat = Array.from({ length: 7 }, () => {
      const s = glow('#ff9a62');
      s.visible = false;
      group.add(s);
      return s;
    });

    let spin = 0,
      speed = 0,
      memory = 0,
      ring = 0,
      warmth = 0;
    return {
      group,
      hero: 'hero',
      cast: night
        ? [
            { id: 'hero', who: 'khala', at: [0, 0, 0], turn: 0, pose: 'awake' },
            { id: 'near', who: 'karim', at: [0.68, 0, 0], turn: -10, pose: 'toRight' },
          ]
        : [
            { id: 'hero', who: 'khala', at: [0, 0, 0], turn: 0, pose: 'sit' },
            { id: 'near', who: 'karim', at: [0.68, 0, 0], turn: -10, pose: 'toRight' },
            { id: 'by', who: 'rahima', at: [-1.02, 0, 0.72], turn: 100, pose: 'toLeft', look: { tint: { cloth: '#a9c4e6' } } },
          ],
      light: night
        ? { sun: '#ffc587', sunAt: [-1.7, 2.3, 2.4], sunPower: 1.5, sky: '#5872c4', ground: '#3c3a52', fill: 0.74, air: 0.25 }
        : { sun: '#ffd8a0', sunAt: [-2.6, 1.9, 3.6], sunPower: 3.9, sky: '#d2dcda', ground: '#a88a66', fill: 1.05 },
      shots: {
        wide: { target: [0.3, 0.92, 0.1], dir: [-0.16, 0.1, 1], radius: 1.14, fov: 52, tall: [0.16, 0.92, 0.1] },
        face: { target: [0.02, 1.13, 0.06], dir: [0.42, 0.02, 1], radius: 0.26, fov: 34 },
        body: { target: [0, 0.92, 0.08], dir: [-0.36, 0.05, 1], radius: 0.42, fov: 38 },
        plate: { target: [0.28, 0.02, 0.98], dir: [-0.14, 1.1, 1], radius: 0.44, fov: 40 },
        table: { target: [0.3, 0.55, 0.45], dir: [-0.24, 0.5, 1], radius: 0.82, fov: 48, tall: [0.24, 0.6, 0.5] },
        rack: { target: [0.1, 1.42, -0.5], dir: [0.1, 0.02, 1], radius: 0.46, fov: 40 },
        room: { target: [1.38, 1.05, -1.1], dir: [-0.16, 0.04, 1], radius: 0.92, fov: 50 },
        empty: { target: [0.72, 1.02, -0.5], dir: [-0.2, 0.06, 1], radius: 1.08, fov: 54, tall: [0.78, 1.02, -0.5] },
        heights: { target: [0.94, 1.12, -1.0], dir: [0.25, 0.05, 1], radius: 0.4, fov: 36 },
        fan: { target: [-0.5, 0.8, -0.3], dir: [0.3, 0.14, 1], radius: 0.6, fov: 46 },
        bench: { target: [0.14, 0.62, 0.05], dir: [0.12, 0.6, 1], radius: 0.56, fov: 42 },
        touch: { target: [0.02, 0.6, 0.5], dir: [0.12, 0.46, 1], radius: 0.92, fov: 48 },
        pair: { target: [0.33, 0.94, 0.05], dir: [-0.16, 0.09, 1], radius: 0.6, fov: 44 },
        near: { target: [0.66, 1.12, 0.06], dir: [-0.46, 0.03, 1], radius: 0.29, fov: 36 },
        visit: { target: [-0.44, 0.9, 0.35], dir: [0.34, 0.12, 1], radius: 0.82, fov: 48, tall: [-0.46, 0.9, 0.35] },
        gate: { target: [1.3, 0.8, 2.5], dir: [0.14, 0.16, -1], radius: 0.95, fov: 58 },
      },
      marks: {
        'hot-face': [0, 1.17, 0.1],
        'hot-neck': [0, 1.03, 0.05],
        'hot-chest': [0, 0.92, 0.1],
        plates: [0.28, -4, 0.98],
        two: [0.66, -4, 0.98],
        heights: [D0 - 0.03, 1.14, Z0 + 0.09],
        door: [(D0 + D1) / 2, 1.05, Z0],
        fan: [FAN[0], FAN[1], FAN[2] + 0.1],
        phone: [PHONE[0], PHONE[1] + 0.03, PHONE[2]],
        basket: [B[0], B[1] + 0.13, B[2]],
        sandals: [-0.47, 0.05, 1.44],
        near: [0.68, 1.0, 0.12],
        lap: [0, 0.66, 0.28],
        feet: [0, 0.012, 0.36],
      },
      // Without the children every room is too large.
      warp: (s) => [1 + 0.42 * s, 1 + 0.2 * s, 1 + 0.3 * s],
      pull: 0.5,
      update(t, dt, moving, stretch, s, still) {
        const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
          dim = 1 - 0.85 * u.uDim.value;
        house.scale.fromArray(this.warp!(stretch));
        deep.scale.z = 1 + 1.5 * stretch;
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        speed = to(speed, s.glow.includes('fan') ? 1 : 0, 0.8);
        if (moving) spin = (spin + dt * 9.5 * speed) % 6.2832;
        fan.rotation.z = spin;
        memory = to(memory, s.glow.includes('plates') ? 1 : 0, 1.4);
        ghosts.forEach((g, i) => {
          const on = smooth(i * 0.22, 0.5 + i * 0.22, memory);
          g.visible = on > 0.01;
          g.material.opacity = 0.46 * on * dim * (moving ? 0.9 + 0.1 * Math.sin(t * 1.3 + i * 2) : 1);
        });
        second.visible = s.glow.includes('two') && !s.away.includes('near');
        const used = s.poses.hero === 'call' || s.poses.hero === 'phone';
        phone.visible = !used;
        ring = to(ring, s.glow.includes('phone') ? 1 : 0, 4);
        phone.rotation.y = 0.35 + (moving ? 0.03 * ring * Math.sin(t * 34) * smooth(0.1, 0.5, Math.sin(t * 2.4)) : 0);
        (face.material as THREE.MeshBasicMaterial).color.copy(DARK).lerp(LIT, ring * dim);
        quilt.visible = s.poses.hero === 'hold';
        cloths.forEach((c, i) => {
          c.rotation.x = 0.05 * Math.sin(t * 0.8 + i) + 0.02 * Math.sin(t * 2.1 + i);
        });
        birds.forEach((b) => b.update(moving ? t : 1.3));
        halo.material.opacity = 0.5 * dim * (1 - 0.3 * u.uMood.value);
        bulb.material.opacity = dim;
        // Waves of heat that climb from the chest to the face.
        warmth = to(warmth, s.glow.some((g) => g.startsWith('hot')) && s.inside < 0.5 ? 1 : 0, 1.5);
        heat.forEach((q, i) => {
          const c = moving ? (t * 0.17 + i / heat.length) % 1 : (i + 0.5) / heat.length,
            side = i % 2 ? 1 : -1;
          q.visible = warmth > 0.01;
          q.position.set(side * (0.13 + 0.05 * Math.sin(t * 0.9 + i)), 0.84 + c * 0.56, 0.1);
          q.scale.setScalar(0.16 + 0.12 * c);
          q.material.opacity = 0.3 * warmth * Math.sin(Math.PI * c) * dim;
        });
      },
    };
  };
export const baranda: PlaceMaker = veranda(false);
export const nishi: PlaceMaker = veranda(true);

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
