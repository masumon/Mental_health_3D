import * as THREE from 'three';
import { Kit, colour, crown, grass, hut, mix, palm, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { chicken } from './hens';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

/** Front wall of the house, the raised floor before it, and the roof over that floor. */
const WALL = -1.75,
  PLINTH = 0.26,
  LIP = -0.98,
  TOP = 2.42,
  EAVE = 2.2,
  HALF = 3.35,
  SEAT = 0.43;
/** Five windows, one for each person who filled the house. The one that never shuts is the nearest to him. */
const WIN = [-2.5, -1.55, -0.6, 1.4, 2.4],
  WY = 1.36,
  WW = 0.52,
  WH = 0.7,
  KEPT = 2;
/** Which window shuts first, second, third and last. */
const ORDER = [4, 0, 3, 1];
const DOOR = 0.42,
  WOOD = '#6b4a34',
  OUT = 112;
const STOOL: P3 = [-0.54, 0, 0.02],
  TUB: P3 = [-1.12, 0, 0.92],
  PHONE: P3 = [0.36, SEAT + 0.018, 0.1],
  BOAT: P3 = [3.5, 0, 1.55];

/**
 * One village yard, seen twice. Today the tin is grey, the mango tree is huge and the windows shut one by one.
 * Fifty years ago the same yard is dressed for a wedding: the tree is a sapling, the bicycle and the boat are new.
 */
const yard =
  (then: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      r = seeded(then ? 71 : 29),
      house = new Kit(high),
      k = new Kit(high),
      metal = new Kit(high).of('metal'),
      green = new Kit(high),
      far = new Kit(high);
    const things = placeMaterial(u, { grain: 0.09, side: THREE.DoubleSide }),
      glossy = placeMaterial(u, { roughness: then ? 0.3 : 0.52, metalness: 0.32, grain: 0, side: THREE.DoubleSide }),
      soft = placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide });
    const mesh = (g: Kit, mat: THREE.Material, cast = true) => {
      const x = new THREE.Mesh(g.merge(), mat);
      x.castShadow = cast;
      x.receiveShadow = true;
      x.frustumCulled = false;
      return x;
    };
    const grain = (p: THREE.Vector3) => mix(WOOD, '#8f6a4a', 0.5 + 0.5 * Math.sin(p.x * 41 + Math.sin(p.z * 7) * 2));

    /* The house: mud walls. Fresh white clay for the wedding, fifty rains later the straw shows through. */
    const clay = (p: THREE.Vector3) =>
      then
        ? mix('#e2cfa6', '#cdb486', 0.5 + 0.5 * Math.sin(p.x * 2.1 + p.y * 1.7)).lerp(
            new THREE.Color('#b5573f'),
            0.85 * smooth(0.62, 0.56, p.y + 0.012 * Math.sin(p.x * 9)),
          )
        : mix('#a88b67', '#8d7253', 0.5 + 0.5 * Math.sin(p.x * 1.9 + p.y * 2.7))
            .lerp(new THREE.Color('#6f5a43'), 0.6 * smooth(0.95, 0.3, p.y + 0.09 * Math.sin(p.x * 5) + 0.05 * Math.sin(p.x * 17)))
            .lerp(new THREE.Color('#c9b48e'), 0.4 * smooth(0.5, 1, Math.sin(p.x * 3.3 + 1) * Math.sin(p.y * 4.1)));
    house.add(new THREE.PlaneGeometry(HALF * 2, TOP, high ? 90 : 44, high ? 30 : 16), clay, { at: [0, TOP / 2, WALL], of: 'mud' });
    for (const s of [-1, 1])
      house.add(new THREE.PlaneGeometry(2.4, TOP, 20, 14), clay, { at: [s * HALF, TOP / 2, WALL - 1.2], turn: [0, s * 90, 0], of: 'mud' });
    house.soft(
      [HALF * 2 + 0.3, PLINTH, LIP - WALL + 0.1],
      0.05,
      (p) => mix(then ? '#c79f72' : '#9a7f5e', then ? '#b48a5e' : '#7f684b', 0.5 + 0.5 * Math.sin(p.x * 3 + p.z * 5)),
      { at: [0, PLINTH / 2, (WALL + LIP) / 2], of: 'mud' },
    );
    house.soft([0.9, 0.13, 0.3], 0.04, then ? '#c79f72' : '#8f7556', { at: [DOOR, 0.065, LIP + 0.18], of: 'mud' });
    // The roof: straw then, tin now.
    {
      const deep = 1.0,
        pitch = Math.atan2(TOP - EAVE + 0.12, deep),
        run = Math.hypot(TOP - EAVE + 0.12, deep),
        n = then ? 40 : Math.round(((HALF * 2 + 0.7) / 0.09) * (high ? 6 : 4)),
        g = new THREE.PlaneGeometry(HALF * 2 + 0.7, run, n, 5),
        p = g.attributes.position!;
      for (let i = 0; i < p.count; i++)
        p.setZ(i, then ? 0.022 * Math.sin(p.getX(i) * 23) * Math.sin(p.getY(i) * 31) : 0.011 * Math.sin((p.getX(i) / 0.09) * Math.PI * 2));
      g.computeVertexNormals();
      g.rotateX(Math.PI / 2 + pitch);
      house.add(
        g,
        (q) =>
          then
            ? mix('#c9a55c', '#9d7c3c', 0.5 + 0.5 * Math.sin(q.x * 31 + q.z * 9))
            : mix('#77817e', '#9aa39c', 0.5 + 0.5 * Math.sin(q.z * 2 + q.x * 1.2)).lerp(
                new THREE.Color('#8a5336'),
                0.6 * smooth(0.2, 1, Math.sin(q.x * 2.3) * Math.sin(q.z * 1.7 + 1)),
              ),
        { at: [0, (TOP + EAVE) / 2 + 0.06, WALL + deep / 2 + 0.02], of: then ? 'straw' : 'metal' },
      );
      if (then)
        for (let i = 0; i < (high ? 160 : 70); i++) {
          const x = (r() - 0.5) * (HALF * 2 + 0.6);
          house.rod(
            [x, EAVE + 0.02, WALL + deep],
            [x + (r() - 0.5) * 0.06, EAVE - 0.08 - r() * 0.08, WALL + deep + 0.03],
            0.004,
            '#b08f4b',
          );
        }
    }
    for (const x of [-3.1, -1.05, 1.0, 3.1])
      house.rod([x, PLINTH, LIP - 0.08], [x, EAVE + 0.05, LIP - 0.08], 0.042, (p) =>
        mix('#a98d58', '#80683d', 0.5 + 0.5 * Math.sin(p.y * 16)),
      );
    house.rod([-HALF, EAVE + 0.02, LIP - 0.08], [HALF, EAVE + 0.02, LIP - 0.08], 0.036, '#96794a');
    // The door, with one leaf open into the dark.
    house.box([0.74, 1.62, 0.03], '#2a221c', { at: [DOOR, PLINTH + 0.81, WALL + 0.012], of: 'plain' });
    for (const s of [-1, 1]) house.box([0.07, 1.68, 0.09], grain, { at: [DOOR + s * 0.4, PLINTH + 0.84, WALL + 0.03] });
    house.box([0.88, 0.07, 0.09], grain, { at: [DOOR, PLINTH + 1.67, WALL + 0.03] });
    house.box([0.36, 1.58, 0.03], (p) => mix(then ? '#3f7a69' : '#5f6f66', then ? '#56937f' : '#7d7a68', 0.5 + 0.5 * Math.sin(p.x * 60)), {
      at: [DOOR - 0.19, PLINTH + 0.8, WALL + 0.04],
      of: 'wood',
    });
    house.box([0.03, 1.58, 0.36], then ? '#4a8672' : '#6a7367', { at: [DOOR + 0.37, PLINTH + 0.8, WALL + 0.22], of: 'wood' });

    /* Windows. Behind each a room with a lamp in it; before each two shutters on hinges. */
    const panes: THREE.MeshBasicMaterial[] = [],
      halos: THREE.Sprite[] = [],
      leaves: { l: THREE.Object3D; r: THREE.Object3D }[] = [];
    const leaf = new Kit(high);
    for (let i = 0; i < 4; i++)
      leaf.box(
        [WW / 2 - 0.012, WH / 4 - 0.012, 0.022],
        (p) => mix(then ? '#3f7a69' : '#66726a', then ? '#62a08b' : '#857f6c', 0.5 + 0.5 * Math.sin(p.x * 70 + i)),
        { at: [WW / 4, (i - 1.5) * (WH / 4), 0], turn: [10, 0, 0], of: 'wood' },
      );
    const board = leaf.merge();
    WIN.forEach((x, i) => {
      for (const s of [-1, 1])
        house
          .box([0.055, WH + 0.1, 0.08], grain, { at: [x + s * (WW / 2 + 0.02), WY, WALL + 0.03] })
          .box([WW + 0.14, 0.055, 0.1], grain, { at: [x, WY + s * (WH / 2 + 0.02), WALL + 0.035] });
      for (let j = 1; j < 5; j++)
        metal.rod(
          [x - WW / 2 + (j * WW) / 5, WY - WH / 2, WALL + 0.04],
          [x - WW / 2 + (j * WW) / 5, WY + WH / 2, WALL + 0.04],
          0.006,
          '#4c4a45',
        );
      const m = new THREE.MeshBasicMaterial({ color: '#ffcf8a' }),
        pane = new THREE.Mesh(new THREE.PlaneGeometry(WW, WH), m),
        h = glow('#ffc070');
      pane.position.set(x, WY, WALL + 0.014);
      h.position.set(x, WY, WALL + 0.16);
      h.scale.set(1.15, 1.35, 1);
      panes.push(m);
      halos.push(h);
      group.add(pane, h);
      const [l, q] = [-1, 1].map((s) => {
        const o = new THREE.Group(),
          b = new THREE.Mesh(board, things);
        b.castShadow = true;
        b.frustumCulled = false;
        b.scale.x = -s;
        b.position.z = 0;
        o.add(b);
        o.position.set(x + s * (WW / 2), WY, WALL + 0.075);
        group.add(o);
        return o;
      });
      leaves.push({ l, r: q });
      // A short curtain in every room for the wedding, one thin one now.
      if (then || i === KEPT) {
        const rows: P3[][] = [];
        for (let a = 0; a <= 5; a++)
          rows.push(
            Array.from(
              { length: 15 },
              (_, b) => [x + (b / 14 - 0.5) * WW, WY + WH / 2 - (a / 5) * 0.26, WALL + 0.024 + 0.008 * Math.sin(b * 1.5)] as P3,
            ),
          );
        house.sheet(rows, then ? ['#c8433b', '#e0a93e', '#2f7f86', '#c8433b', '#e0a93e'][i]! : '#a9705f', { of: 'cloth' });
      }
    });

    /* The yard: swept earth, uneven, with a brick path that is kept clear. */
    {
      const g = new THREE.PlaneGeometry(17, 12, high ? 100 : 44, high ? 72 : 32).rotateX(-Math.PI / 2),
        p = g.attributes.position!;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i),
          z = p.getZ(i) + 4,
          quiet = smooth(0.9, 2.6, Math.hypot(x - 0.3, z - 0.3));
        p.setY(i, (0.02 * Math.sin(x * 2.1) * Math.sin(z * 1.7) + 0.007 * Math.sin(x * 9 + z * 7)) * quiet - 0.002);
      }
      g.computeVertexNormals();
      green.add(
        g,
        (q) =>
          mix(then ? '#a87c50' : '#a58863', then ? '#8a6038' : '#8b7152', 0.5 + 0.5 * Math.sin(q.x * 1.3) * Math.sin(q.z * 1.7)).lerp(
            new THREE.Color(then ? '#c49a66' : '#bca27c'),
            0.35 * smooth(0.7, 0.1, Math.abs(q.x - 0.4 + 0.2 * Math.sin(q.z))),
          ),
        { at: [0, 0, 4], of: 'earth' },
      );
    }
    for (let i = 0; i < 9; i++)
      for (let j = 0; j < 2; j++)
        k.soft([0.2, 0.05, 0.1], 0.008, (p) => mix(then ? '#b4573d' : '#97604a', '#7d4634', 0.5 + 0.5 * Math.sin(p.x * 30 + i * 2)), {
          at: [0.98 + i * 0.05 + (j - 0.5) * 0.23, 0.008, 0.62 + i * 0.125],
          turn: [0, 8 + ((i * 31) % 7) - 3, 0],
          of: 'brick',
        });
    for (let i = 0; i < (high ? 130 : 50); i++) {
      const x = -5.5 + r() * 11,
        z = 2.7 + r() * 5;
      if (Math.abs(x - 0.6) < 0.8) continue;
      grass(green, [x, 0, z], 0.06 + r() * 0.13, r);
    }

    /* The bench. The two people sit on it now, and sat on it then under a red cloth. */
    k.box([1.86, 0.05, 0.6], grain, { at: [0.42, SEAT - 0.04, -0.1] });
    for (const x of [-0.42, 1.26]) for (const z of [-0.34, 0.14]) k.rod([x, 0, z], [x, SEAT - 0.06, z], 0.032, WOOD);
    k.soft(
      [1.8, 0.014, 0.56],
      0.006,
      (p) =>
        then
          ? Math.abs(p.z + 0.1) > 0.235 || Math.hypot(((p.x + 9) % 0.22) - 0.11, ((p.z + 9) % 0.2) - 0.1) < 0.022
            ? new THREE.Color('#e7bd57')
            : new THREE.Color('#b9352f')
          : Math.floor((p.x + 9) * 24) % 2
            ? new THREE.Color('#b9a07a')
            : new THREE.Color('#a58b65'),
      { at: [0.42, SEAT - 0.008, -0.1], of: then ? 'cloth' : 'straw' },
    );
    if (then)
      for (let i = 0; i < 13; i++)
        k.sheet(
          [
            [
              [-0.46 + i * 0.146, SEAT - 0.006, 0.182],
              [-0.314 + i * 0.146, SEAT - 0.006, 0.182],
            ],
            [
              [-0.387 + i * 0.146, SEAT - 0.12, 0.19],
              [-0.387 + i * 0.146, SEAT - 0.12, 0.19],
            ],
          ],
          '#e7bd57',
          { of: 'cloth' },
        );

    /* A stool beside him with the radio, a tumbler, and his glasses today or sweets then. */
    const [sx, , sz] = STOOL;
    k.turned(
      [
        [0, 0.4],
        [0.17, 0.4],
        [0.18, 0.385],
        [0.12, 0.21],
        [0.18, 0.02],
        [0.17, 0],
        [0, 0],
      ],
      (p) =>
        Math.sin(Math.atan2(p.z - sz, p.x - sx) * 22 + p.y * 40) > 0
          ? new THREE.Color(then ? '#cfa75f' : '#a98a5c')
          : new THREE.Color('#8c6a3a'),
      { at: STOOL, of: 'straw' },
      high ? 36 : 20,
    );
    k.soft([0.2, 0.125, 0.07], 0.012, then ? '#8f3f2c' : '#6d5145', { at: [sx - 0.03, 0.463, sz - 0.07], turn: [0, 14, 0], of: 'wood' });
    k.soft(
      [0.1, 0.09, 0.012],
      0.004,
      (p) => (Math.floor(p.x * 160) % 2 ? new THREE.Color(then ? '#d8c08a' : '#93866c') : new THREE.Color('#6d5a40')),
      { at: [sx - 0.062, 0.463, sz - 0.026], turn: [0, 14, 0], of: 'cloth' },
    );
    metal
      .turned(
        [
          [0, 0],
          [0.02, 0],
          [0.02, 0.012],
          [0, 0.012],
        ],
        then ? '#ecd9a0' : '#a89c80',
        { at: [sx + 0.045, 0.445, sz - 0.05], turn: [90, 14, 0] },
      )
      .rod([sx - 0.12, 0.52, sz - 0.05], [sx - 0.2, then ? 0.86 : 0.7, sz - 0.08], 0.0032, '#c5c9c4');
    metal.turned(
      [
        [0, 0],
        [0.028, 0],
        [0.034, 0.095],
        [0.031, 0.095],
        [0.025, 0.006],
      ],
      '#bcc4bf',
      { at: [sx - 0.1, 0.4, sz + 0.08] },
    );
    if (then) {
      metal.turned(
        [
          [0, 0],
          [0.07, 0.002],
          [0.09, 0.016],
          [0.086, 0.018],
          [0, 0.006],
        ],
        '#c89b45',
        { at: [sx + 0.06, 0.402, sz + 0.09] },
      );
      for (let i = 0; i < 5; i++)
        k.ball(0.021, '#f1e6cc', {
          at: [sx + 0.06 + Math.cos(i * 1.257) * 0.036, 0.425, sz + 0.09 + Math.sin(i * 1.257) * 0.036],
          of: 'plain',
        });
    } else {
      const gx = sx + 0.07,
        gz = sz + 0.09;
      for (const s of [-1, 1]) {
        metal.ring(0.022, 0.0028, '#3a3532', { at: [gx + s * 0.027, 0.424, gz], turn: [-14, 0, 0] });
        metal.rod([gx + s * 0.049, 0.43, gz], [gx + s * 0.044, 0.408, gz - 0.11], 0.0024, '#3a3532');
      }
      metal.rod([gx - 0.006, 0.428, gz], [gx + 0.006, 0.428, gz], 0.0024, '#3a3532');
    }

    /* Small duties: a tub of young gourds and chillies that has to be watered. For the wedding, water pots in a row. */
    const [tx, , tz] = TUB;
    if (then)
      for (let i = 0; i < 3; i++)
        k.turned(
          [
            [0, 0],
            [0.07, 0.004],
            [0.15, 0.11],
            [0.135, 0.2],
            [0.056, 0.26],
            [0.076, 0.31],
            [0.06, 0.31],
            [0.045, 0.26],
            [0, 0.25],
          ],
          (p) => (Math.abs(p.y - 0.14) < 0.012 ? new THREE.Color('#f2e6c8') : mix('#b0623f', '#8a4731', 0.5 + 0.5 * Math.sin(p.y * 22))),
          { at: [tx + i * 0.05, 0, tz - 0.36 * i], of: 'mud' },
          high ? 32 : 18,
        );
    else {
      k.turned(
        [
          [0, 0.02],
          [0.2, 0.02],
          [0.25, 0.27],
          [0.265, 0.28],
          [0.24, 0.28],
          [0.22, 0.24],
          [0, 0.24],
        ],
        (p) =>
          p.y > 0.235 && Math.hypot(p.x - tx, p.z - tz) < 0.225
            ? new THREE.Color('#54402f')
            : mix('#4f7f8c', '#3e6470', 0.5 + 0.5 * Math.sin(p.y * 40)),
        { at: TUB, of: 'plain' },
        high ? 36 : 20,
      );
      for (let i = 0; i < 6; i++) {
        const a = i * 1.05,
          x = tx + Math.cos(a) * 0.12,
          z = tz + Math.sin(a) * 0.12,
          h = 0.2 + r() * 0.16;
        green.rod([x, 0.24, z], [x + 0.02, 0.24 + h, z], 0.005, '#6d8a45');
        crown(green, [x + 0.02, 0.27 + h, z], [0.09, 0.08, 0.09], high ? 14 : 8, 0.05, r, '#6f9a45');
        if (i % 2) k.rod([x + 0.05, 0.24 + h, z + 0.03], [x + 0.055, 0.18 + h, z + 0.035], 0.006, '#c23a2e');
      }
      metal
        .turned(
          [
            [0, 0],
            [0.032, 0],
            [0.036, 0.11],
            [0.033, 0.11],
            [0.028, 0.006],
          ],
          '#a8b1ae',
          { at: [tx + 0.36, 0, tz + 0.1] },
        )
        .pipe(
          [
            [tx + 0.395, 0.09, tz + 0.1],
            [tx + 0.44, 0.06, tz + 0.1],
            [tx + 0.393, 0.025, tz + 0.1],
          ],
          0.005,
          '#a8b1ae',
          10,
        );
      // His stick, resting against the bench.
      k.pipe(
        [
          [1.42, 0, 0.3],
          [1.38, 0.5, 0.16],
          [1.36, 0.78, 0.08],
          [1.33, 0.84, 0.04],
          [1.29, 0.8, 0.02],
        ],
        0.013,
        '#7d5a38',
        16,
      );
    }

    /* What grew old with him: a bicycle and a boat. */
    bicycle(k, metal, then ? [-2.35, 0, -0.55] : [-2.55, 0, -0.6], then ? 18 : 6, then ? '#234c3c' : '#6b4a38', then);
    const [bx, , bz] = BOAT;
    if (then) {
      boat(k, [bx, 0.13, bz], 64, '#5a3b26', '#8a5d38', false);
      const w = new THREE.Mesh(
        new THREE.PlaneGeometry(2.3, 7.5, 1, 1).rotateX(-Math.PI / 2),
        placeMaterial(u, { roughness: 0.16, metalness: 0.1, grain: 0 }),
      );
      w.geometry.setAttribute(
        'color',
        new THREE.BufferAttribute(
          new Float32Array(12).fill(0).map((_, i) => [0.24, 0.29, 0.26][i % 3]!),
          3,
        ),
      );
      w.geometry.setAttribute('grain', new THREE.BufferAttribute(new Float32Array(16), 4));
      w.position.set(bx + 0.45, 0.018, bz + 1.4);
      w.receiveShadow = true;
      group.add(w);
      for (let i = 0; i < 26; i++)
        green.add(new THREE.IcosahedronGeometry(0.09 + r() * 0.1, 1), `#${mix('#7b5836', '#5f422a', r()).getHexString()}`, {
          at: [bx - 0.72 + r() * 0.16, 0.01, bz - 2.2 + i * 0.28],
          scale: [1.4, 0.35, 1.2],
          of: 'mud',
        });
    } else {
      boat(k, [bx, 0.33, bz], 52, '#6a5a4a', '#80705c', true);
      for (let i = 0; i < 30; i++) grass(green, [bx - 0.9 + r() * 2, 0, bz - 1.2 + r() * 2.6], 0.16 + r() * 0.2, r);
    }

    /* The mango tree he planted that week: a stick then, a roof of leaves now. */
    if (then) {
      tree(green, [-2.95, 0, 1.0], 1.05, r);
      for (let i = 0; i < 7; i++) {
        const a = i * 0.9;
        green.rod(
          [-2.95 + Math.cos(a) * 0.3, 0, 1 + Math.sin(a) * 0.3],
          [-2.95 + Math.cos(a) * 0.28, 0.5, 1 + Math.sin(a) * 0.28],
          0.012,
          '#b2935c',
        );
      }
    } else {
      tree(green, [-3.2, 0, 0.95], 5.4, r);
      k.pipe(
        [
          [-3.2, 0, 0.95],
          [-3.1, 0.6, 0.93],
          [-3.17, 1.6, 0.94],
        ],
        0.2,
        (p) => mix('#6e5a45', '#4f4234', 0.5 + 0.5 * Math.sin(p.y * 18 + p.x * 30)),
        10,
      );
    }

    /* Now: one line of washing. Then: banana plants at the steps and coloured paper from eave to pole. */
    const swing: { o: THREE.Object3D; a: number }[] = [];
    if (then) {
      for (const s of [-1, 1]) banana(green, [DOOR + s * 0.72, 0, LIP + 0.2], 1.75, r);
      const poles: P3[] = [
        [-2.3, 2.45, 1.7],
        [0.2, 2.55, 2.1],
        [2.45, 2.45, 1.7],
      ];
      for (const p of poles) k.rod([p[0], 0, p[2]], p, 0.028, '#b79a5f');
      const from: P3[] = [
          [-3.0, 2.24, -0.95],
          [-1.0, 2.24, -0.95],
          [1.0, 2.24, -0.95],
          [3.0, 2.24, -0.95],
        ],
        lines: [P3, P3][] = [
          [from[0]!, poles[0]!],
          [from[1]!, poles[0]!],
          [from[1]!, poles[1]!],
          [from[2]!, poles[1]!],
          [from[2]!, poles[2]!],
          [from[3]!, poles[2]!],
        ];
      lines.forEach(([a, b], n) => {
        const c = new Kit(high),
          at = (q: number): P3 => [(b[0] - a[0]) * q, (b[1] - a[1]) * q - 0.9 * q * (1 - q), (b[2] - a[2]) * q],
          N = 15;
        c.pipe([0, 0.25, 0.5, 0.75, 1].map(at), 0.0035, '#d9cba4', 16);
        for (let i = 0; i < N; i++) {
          const p = at((i + 0.15) / N),
            q = at((i + 0.85) / N),
            y = Math.min(p[1], q[1]) - 0.15;
          c.sheet(
            [
              [p, q],
              [
                [(p[0] + q[0]) / 2, y, (p[2] + q[2]) / 2],
                [(p[0] + q[0]) / 2, y, (p[2] + q[2]) / 2],
              ],
            ],
            ['#d2453a', '#e7b23f', '#2f8a7d', '#d87a9a', '#4a78b5'][(i + n) % 5]!,
            { of: 'cloth' },
          );
        }
        const o = mesh(c, soft);
        o.position.set(...a);
        group.add(o);
        swing.push({ o, a: 0.035 });
      });
    } else {
      for (const x of [2.1, 3.9]) k.rod([x, 0, 3.6], [x, 1.55, 3.6], 0.024, '#a88c54');
      k.pipe(
        [
          [2.1, 1.5, 3.6],
          [3, 1.42, 3.6],
          [3.9, 1.5, 3.6],
        ],
        0.005,
        '#d9d0b8',
        10,
      );
      const c = new Kit(high),
        rows: P3[][] = [];
      for (let y = 0; y <= 8; y++)
        rows.push(Array.from({ length: 15 }, (_, j) => [(j / 14 - 0.5) * 0.8, -(y / 8) * 0.95, 0.02 * Math.sin(j * 1.3 + y * 0.3)] as P3));
      c.sheet(
        rows,
        (p) =>
          Math.abs(((p.x + 5) % 0.16) - 0.08) < 0.012 || Math.abs(((p.y + 5) % 0.16) - 0.08) < 0.012
            ? new THREE.Color('#c9c2a8')
            : new THREE.Color('#4c6b74'),
        { of: 'cloth' },
      );
      const o = mesh(c, soft);
      o.position.set(2.95, 1.43, 3.6);
      group.add(o);
      swing.push({ o, a: 0.06 });
    }
    group.add(
      mesh(house, things),
      mesh(k, things),
      mesh(metal, glossy),
      mesh(green, placeMaterial(u, { grain: 0.1, side: THREE.DoubleSide })),
    );

    /* A telephone on the bench, only today. */
    const phone = new THREE.Group(),
      pk = new Kit(high),
      face = new THREE.MeshBasicMaterial({ color: '#1c2529' }),
      screen = new THREE.Mesh(new THREE.PlaneGeometry(0.056, 0.118).rotateX(-Math.PI / 2), face);
    pk.soft([0.068, 0.009, 0.138], 0.004, '#20282c', { of: 'plain' });
    screen.position.y = 0.0052;
    phone.add(mesh(pk, glossy, false), screen);
    phone.position.set(...PHONE);
    phone.rotation.y = 0.3;
    phone.visible = !then;
    group.add(phone);

    /* Beyond the yard. */
    const spot = (): P3 => {
      const a = 0.12 + r() * 2.9,
        d = 12 + r() * 22;
      return [Math.cos(a) * d, -0.05, 3 + Math.sin(a) * d];
    };
    for (let i = 0; i < (high ? 11 : 6); i++) palm(far, spot(), 5 + r() * 3, r);
    for (let i = 0; i < (high ? 14 : 8); i++) tree(far, spot(), 3.4 + r() * 2.8, r);
    for (const x of [-4.6, 4.7]) {
      tree(far, [x, 0, -2.6], 4.4, r);
      palm(far, [x * 1.2, 0, -1.4], 5.8, r);
    }
    palm(far, [-1.6, 0, -5.2], 6.4, r);
    palm(far, [2.2, 0, -5.8], 5.6, r);
    if (!then) {
      hut(far, [-7.4, 0, 6.6], 78, '#a9b0ae', r);
      hut(far, [7.8, 0, 8.2], -80, '#b0705a', r);
    }
    const mat = placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }),
      base = mat.onBeforeCompile,
      haze = then ? 'vec3(.80,.62,.34)' : 'vec3(.58,.53,.46)';
    mat.onBeforeCompile = (s, x) => {
      base.call(mat, s, x);
      s.fragmentShader = s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `outgoingLight = mix(outgoingLight, ${haze}, smoothstep(8., 55., vViewPosition.z) * .78);\n#include <opaque_fragment>`,
      );
    };
    mat.customProgramCacheKey = () => `place-far-dawa-${then}`;
    const trees = new THREE.Mesh(far.merge(), mat);
    trees.frustumCulled = false;
    const dome = then
      ? sky(u, { top: '#5fa3bd', low: '#ffdc9a', glow: '#ffb552', sun: new THREE.Vector3(-0.7, 0.4, 1), cloud: 0.8 })
      : sky(u, { top: '#8fa4ab', low: '#dfcfae', glow: '#e8b27c', sun: new THREE.Vector3(-0.8, 0.3, 1), cloud: 0.85 });
    group.add(
      trees,
      dome,
      fields(
        u,
        then
          ? { from: -75, to: 75, y: -0.07, near: '#6fa03c', far: '#a8b04a', wet: '#e8c58c', haze: '#f0cd8a' }
          : { from: -75, to: 75, y: -0.07, near: '#7d8a4c', far: '#9a9457', wet: '#cfb892', haze: '#d3bd97' },
      ),
    );
    const birds = then
      ? [chicken(u, 'rooster', 3), chicken(u, 'hen', 8)]
      : [chicken(u, 'hen', 5), ...[6, 7, 8].map((s) => chicken(u, 'chick', s))];
    birds.forEach((b, i) => {
      b.group.position.set([-1.9, -1.65, -2.15, -1.75][i]!, 0, [1.75, 2.0, 2.1, 1.5][i]!);
      b.group.rotation.y = [0.6, -1.4, 2.2, 0.2][i]!;
      group.add(b.group);
    });

    const open = WIN.map(() => 1),
      shut = new THREE.Color('#1d1813'),
      lamp = new THREE.Color(then ? '#ffd592' : '#ffc987');
    let ring = 0,
      kept = 0;
    return {
      group,
      hero: 'hero',
      cast: then
        ? [
            { id: 'hero', who: 'arif', at: [0, 0, 0], turn: 0, pose: 'toLeft', look: { tint: { cloth: '#fff4da', pants: '#efe6d2' } } },
            { id: 'near', who: 'jamila', at: [0.72, 0, 0], turn: -8, pose: 'toRight', look: { tint: { cloth: '#ff5a4a' } } },
            { id: 'by', who: 'rafi', at: [-1.25, 0, 0.42], turn: 52, pose: 'wonder' },
            { id: 'guest', who: 'sohel', at: [2.0, 0, 0.1], turn: -48, pose: 'free', extra: true },
            {
              id: 'aunt',
              who: 'rahima',
              at: [1.75, 0, -0.62],
              turn: -30,
              pose: 'standing',
              look: { tint: { cloth: '#ffe08a' } },
              extra: true,
            },
          ]
        : [
            { id: 'hero', who: 'chacha', at: [0, 0, 0], turn: 0, pose: 'sit' },
            { id: 'near', who: 'rafi', at: [0.72, 0, 0], turn: -8, pose: 'toRight' },
            { id: 'by', who: 'jamila', at: [-1.2, 0, 0.12], turn: 46, pose: 'standing', look: { tint: { cloth: '#a9d0b0' } } },
          ],
      light: then
        ? { sun: '#ffd48a', sunAt: [-2.4, 2.4, 3.6], sunPower: 4.5, sky: '#cfe2e6', ground: '#b98a55', fill: 1.12 }
        : { sun: '#f2d2a6', sunAt: [-2.8, 1.9, 3.4], sunPower: 3.0, sky: '#cdd3d4', ground: '#9b8466', fill: 0.98 },
      shots: {
        wide: { target: [0.2, 0.98, -0.5], dir: [0.1, 0.08, 1], radius: 1.7, fov: 52, tall: [0.1, 1.0, -0.4] },
        windows: { target: [-0.1, 1.28, -1.2], dir: [0.06, 0.03, 1], radius: 2.35, fov: 52, tall: [-0.35, 1.2, -1.0] },
        kept: { target: [-0.36, 1.24, -0.8], dir: [0.12, 0.02, 1], radius: 0.62, fov: 40 },
        face: { target: [0.02, 1.15, 0.06], dir: [0.42, 0.02, 1], radius: 0.27, fov: 34 },
        body: { target: [0, 0.8, 0.12], dir: [-0.36, 0.08, 1], radius: 0.58, fov: 40 },
        pair: { target: [0.35, 0.96, 0.05], dir: [-0.14, 0.08, 1], radius: 0.64, fov: 44 },
        near: { target: [0.7, 1.13, 0.06], dir: [-0.46, 0.03, 1], radius: 0.3, fov: 36 },
        over: { target: [-0.5, 1.12, 0.05], dir: [0.4, 0.06, 1], radius: 0.85, fov: 46, tall: [-0.55, 1.12, 0.05] },
        stool: { target: [-0.5, 0.46, 0.05], dir: [-0.1, 0.55, 1], radius: 0.34, fov: 38 },
        bench: { target: [0.1, 0.62, 0.05], dir: [0.12, 0.55, 1], radius: 0.6, fov: 42 },
        touch: { target: [0.05, 0.66, 0.1], dir: [0.06, 0.34, 1], radius: 1.42, fov: 52, tall: [-0.05, 0.6, 0.3] },
        boat: { target: [3.3, 0.35, 1.3], dir: [-0.75, 0.35, 1], radius: 1.15, fov: 50 },
        tree: { target: [-2.6, 1.3, 0.6], dir: [0.45, 0.02, 1], radius: 1.5, fov: 54 },
      },
      marks: {
        window: [WIN[KEPT]!, WY, WALL + 0.2],
        phone: [PHONE[0], PHONE[1] + 0.03, PHONE[2]],
        glasses: [sx + 0.07, 0.45, sz + 0.09],
        tub: [tx, 0.5, tz],
        path: [1.12, 0.05, 0.95],
        radio: [sx - 0.03, 0.55, sz - 0.02],
        boat: [bx, 0.5, bz],
        near: [0.72, 1.0, 0.12],
        lap: [0, 0.66, 0.28],
        'hot-knee': [0.11, 0.5, 0.36],
        feet: [0, 0.012, 0.36],
      },
      pull: 0.22,
      update(t, dt, moving, stretch, s, still) {
        const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
          dim = 1 - 0.85 * u.uDim.value;
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        // Every quarter of loneliness shuts one more window; the kept one never shuts.
        WIN.forEach((_, i) => {
          const n = ORDER.indexOf(i),
            want = n < 0 || then ? 1 : 1 - smooth(n * 0.25 + 0.04, n * 0.25 + 0.22, stretch);
          open[i] = to(open[i]!, want, 1.6);
          const a = open[i]!,
            sway = moving ? 0.03 * a * Math.sin(t * 0.7 + i * 1.9) : 0,
            turn = (OUT * a * Math.PI) / 180 + sway;
          leaves[i]!.l.rotation.y = -turn;
          leaves[i]!.r.rotation.y = turn;
          const flame = moving ? 1 + 0.05 * Math.sin(t * 2.3 + i * 2) + 0.03 * Math.sin(t * 7.1 + i) : 1,
            lit = a * (0.72 + (i === KEPT ? 0.28 * kept : 0)) * flame * dim;
          panes[i]!.color.copy(shut).lerp(lamp, Math.min(1, lit));
          halos[i]!.material.opacity = 0.34 * lit * (1 - 0.25 * u.uMood.value);
        });
        kept = to(kept, s.glow.includes('window') ? 1 : 0, 2);
        const held = s.poses.hero === 'call' || s.poses.hero === 'phone' || s.poses.near === 'phone' || s.poses.near === 'call';
        phone.visible = !then && !held;
        ring = to(ring, s.glow.includes('phone') ? 1 : 0, 4);
        phone.rotation.y = 0.3 + (moving ? 0.03 * ring * Math.sin(t * 34) * smooth(0.1, 0.5, Math.sin(t * 2.4)) : 0);
        face.color.copy(colour('#1c2529')).lerp(colour('#bfe0d2'), ring * dim);
        swing.forEach(({ o, a }, i) => {
          o.rotation.x = moving ? a * Math.sin(t * 0.9 + i * 1.3) + 0.3 * a * Math.sin(t * 2.3 + i) : 0;
        });
        birds.forEach((b) => b.update(moving ? t : 1.3));
      },
    };
  };
export const dawa: PlaceMaker = yard(false);
export const shekal: PlaceMaker = yard(true);

/** An upright bicycle of the old kind. */
function bicycle(k: Kit, metal: Kit, at: P3, turn: number, paint: string, bright: boolean) {
  const f = new Kit(k.high),
    m = new Kit(k.high).of('metal'),
    R = 0.32,
    A: P3 = [-0.5, R, 0],
    B: P3 = [0.52, R, 0],
    C: P3 = [-0.02, 0.29, 0],
    S: P3 = [-0.17, 0.82, 0],
    H: P3 = [0.36, 0.86, 0];
  for (const w of [A, B]) {
    f.ring(R, 0.016, '#2b2723', { at: w });
    m.ring(R - 0.02, 0.007, bright ? '#d9ddd8' : '#8a7a68', { at: w });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 6.283;
      m.rod(w, [w[0] + Math.cos(a) * (R - 0.02), w[1] + Math.sin(a) * (R - 0.02), 0], 0.0018, bright ? '#d9ddd8' : '#8a7a68');
    }
  }
  for (const [p, q] of [
    [A, C],
    [A, S],
    [C, S],
    [C, H],
    [S, H],
    [H, B],
  ] as const)
    f.rod(p, q, 0.013, paint);
  f.soft([0.24, 0.05, 0.14], 0.022, '#4a3324', { at: [S[0] - 0.02, S[1] + 0.07, 0], of: 'plain' });
  m.rod([H[0], H[1], 0], [H[0] - 0.02, H[1] + 0.14, 0], 0.01, '#b9bdb6').pipe(
    [
      [H[0] - 0.17, H[1] + 0.13, -0.25],
      [H[0] - 0.02, H[1] + 0.15, -0.16],
      [H[0] - 0.02, H[1] + 0.15, 0.16],
      [H[0] - 0.17, H[1] + 0.13, 0.25],
    ],
    0.009,
    bright ? '#d9ddd8' : '#8a7a68',
    18,
  );
  m.ring(0.085, 0.006, '#77736b', { at: C });
  f.box([0.3, 0.012, 0.13], paint, { at: [-0.5, 0.68, 0] });
  k.add(f.merge(), null, { at, turn: [0, turn, 5] });
  metal.add(m.merge(), null, { at, turn: [0, turn, 5] });
}
/** A small country boat; turned over it is a thing that nobody uses. */
function boat(k: Kit, at: P3, turn: number, dark: string, light: string, over: boolean) {
  const b = new Kit(k.high),
    L = 1.35,
    rows: P3[][] = [],
    n = k.high ? 26 : 16;
  for (let i = 0; i <= n; i++) {
    const q = (i / n) * 2 - 1,
      w = 0.4 * Math.max(0.03, (1 - q * q) ** 0.65),
      rise = 0.24 * q ** 4;
    rows.push(
      Array.from({ length: 13 }, (_, j) => {
        const a = (j / 12) * Math.PI;
        return [q * L, 0.3 + rise - Math.sin(a) * 0.3 * (1 - 0.5 * q ** 4), -Math.cos(a) * w] as P3;
      }),
    );
  }
  b.sheet(rows, (p) => mix(dark, light, 0.5 + 0.5 * Math.sin(p.y * 70 + p.x * 3)), { of: 'wood' });
  for (const x of [-0.62, 0, 0.62]) b.box([0.13, 0.024, 0.66], light, { at: [x, 0.27, 0] });
  k.add(b.merge(), null, { at, turn: [0, turn, over ? 180 : 0] });
  if (!over) k.rod([at[0] - 0.3, 0.05, at[2] + 0.2], [at[0] + 0.5, 1.6, at[2] - 0.5], 0.016, '#b2935c');
}
/** A cut banana plant, tied up beside a door as people do for a wedding. */
function banana(k: Kit, at: P3, h: number, r: () => number) {
  k.pipe(
    [at, [at[0] + 0.02, at[1] + h * 0.5, at[2]], [at[0], at[1] + h, at[2]]],
    0.06,
    (p) => mix('#a9b46a', '#7f9348', 0.5 + 0.5 * Math.sin(p.y * 14)),
    8,
  );
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9 + r() * 0.4,
      L = 0.6 + r() * 0.35,
      x = Math.cos(a),
      z = Math.sin(a),
      rows: P3[][] = [];
    for (let j = 0; j <= 8; j++) {
      const q = j / 8,
        y = at[1] + h + 0.55 * q - 0.85 * q * q,
        w = 0.12 * Math.sin(Math.PI * Math.min(1, 0.06 + q * 0.92));
      rows.push([-1, 0, 1].map((s) => [at[0] + x * L * q - z * w * s, y - Math.abs(s) * 0.025, at[2] + z * L * q + x * w * s] as P3));
    }
    k.sheet(rows, (p) => mix('#5f9440', '#93b552', 0.5 + 0.5 * Math.sin(p.x * 60 + p.z * 60)), { of: 'leaf' });
  }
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
