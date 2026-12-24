import * as THREE from 'three';
import { Kit, board, grass, hut, mix, palm, placeMaterial, seeded, smooth, tree, type P3, type PlaceUniforms } from '../kit';
import { softDot } from './ghor';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

const BAMBOO = '#b99c62',
  WOOD = '#7a5a3e',
  CLAY = '#a57455',
  MUD = '#b08b66';
const STOVE: P3 = [-0.66, 0, 0.66],
  TABLE: P3 = [0.38, 0, 0.66],
  HERS: P3 = [1.9, 0, -0.1];
const SHELF = 1.38,
  BACK = -0.95;
/** Five jars. Closed and nameless at first; each small act of the household writes a name on one. */
const JARS = [
  { id: 'jar-work', x: -0.56, act: 'কাজ ভাগ', spice: 'হলুদ', tone: '#8d5a3a' },
  { id: 'jar-side', x: -0.28, act: 'পাশে থাকা', spice: 'মরিচ', tone: '#9a6240' },
  { id: 'jar-talk', x: 0, act: 'একান্ত কথা', spice: 'জিরা', tone: '#84523a' },
  { id: 'jar-home', x: 0.28, act: 'মায়ের ফোন', spice: 'ধনে', tone: '#96603f' },
  { id: 'jar-self', x: 0.56, act: 'নিজের সময়', spice: 'লবণ', tone: '#8a573c' },
] as const;

const glow = (color: string) =>
  new THREE.Sprite(
    new THREE.SpriteMaterial({ map: softDot(), color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
const puff = () =>
  new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot(), color: '#f4ece0', transparent: true, depthWrite: false, opacity: 0 }));
/** A cane stool, seat at the height people sit at. */
const mora = (k: Kit, at: P3) =>
  k.turned(
    [
      [0, 0],
      [0.17, 0],
      [0.18, 0.03],
      [0.125, 0.2],
      [0.17, 0.36],
      [0.18, 0.385],
      [0.16, 0.41],
      [0, 0.41],
    ],
    (p) => mix('#b9925a', '#8a6a3e', 0.5 + 0.5 * Math.sin(Math.atan2(p.x - at[0], p.z - at[2]) * 14 + p.y * 40)),
    { at, of: 'straw' },
  );

/**
 * Tania's first year in her husband's home, in two rooms: the kitchen at dawn, where no jar has a name for her, and a
 * corner of the night, where the lamp throws the shadow of her parents' home on the wall and her mother sits at the
 * other end of the phone. In the kitchen `stretch` is how strange the shelf is; at night it is how strong the shadow is.
 */
const make =
  (night: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      r = seeded(night ? 61 : 60),
      k = new Kit(high),
      m = new Kit(high).of('metal');
    const [sx, , sz] = STOVE,
      [tx, , tz] = TABLE;
    const cane = (p: THREE.Vector3) => mix('#b89a62', '#8e713f', 0.5 + 0.5 * Math.sin(p.x * 74 + p.z * 74) * Math.sin(p.y * 74));
    const mudFloor = (p: THREE.Vector3) => mix('#a98660', '#8f6d4b', 0.5 + 0.5 * Math.sin(p.x * 2.6 + 1) * Math.sin(p.z * 3.1));
    const wall = (
      x0: number,
      x1: number,
      y0: number,
      y1: number,
      z: number,
      paint: (p: THREE.Vector3) => THREE.Color,
      of: 'straw' | 'mud',
    ) => {
      const nx = Math.max(2, Math.ceil((x1 - x0) / 0.06)),
        ny = Math.max(2, Math.ceil((y1 - y0) / 0.08));
      k.sheet(
        Array.from({ length: ny + 1 }, (_, i) =>
          Array.from({ length: nx + 1 }, (_, j) => [x0 + ((x1 - x0) * j) / nx, y0 + ((y1 - y0) * i) / ny, z] as P3),
        ),
        paint,
        { of },
      );
    };
    const side = (x: number, z0: number, z1: number, h: number, paint: (p: THREE.Vector3) => THREE.Color, of: 'straw' | 'mud') =>
      k.sheet(
        Array.from({ length: 27 }, (_, i) => Array.from({ length: 27 }, (_, j) => [x, (h * i) / 26, z0 + ((z1 - z0) * j) / 26] as P3)),
        paint,
        { of },
      );
    const names: { id: string; act: THREE.Mesh; spice: THREE.Mesh; now: number }[] = [];

    if (!night) {
      /* The kitchen: mud floor, woven walls, a doorway to the yard */
      k.add(new THREE.PlaneGeometry(4.4, 3.9, 44, 39).rotateX(-Math.PI / 2), mudFloor, { at: [0.15, 0, 0.9], of: 'mud' });
      k.box([4.4, 0.1, 0.12], '#7d5f45', { at: [0.15, -0.05, 2.86], of: 'mud' });
      wall(-1.75, 1.08, 0.34, 2.3, BACK, cane, 'straw');
      wall(1.8, 2.35, 0.34, 2.3, BACK, cane, 'straw');
      wall(1.08, 1.8, 1.98, 2.3, BACK, cane, 'straw');
      for (const [x, w] of [
        [-0.335, 2.83],
        [2.075, 0.55],
      ] as const)
        k.soft([w, 0.36, 0.12], 0.03, (p) => mix('#94704f', MUD, smooth(0, 0.3, p.y)), { at: [x, 0.17, BACK], of: 'mud' });
      side(-1.75, BACK, 1.1, 2.3, cane, 'straw');
      for (const x of [-1.72, -0.86, 1.04, 1.84, 2.33]) k.rod([x, 0, BACK + 0.03], [x, 2.34, BACK + 0.03], 0.035, BAMBOO);
      for (const y of [0.9, 1.72, 2.3]) {
        k.rod([-1.75, y, BACK + 0.03], [1.04, y, BACK + 0.03], 0.016, '#9a7e48');
        k.rod([1.84, y, BACK + 0.03], [2.35, y, BACK + 0.03], 0.016, '#9a7e48');
      }
      k.rod([1.04, 1.98, BACK + 0.03], [1.84, 1.98, BACK + 0.03], 0.03, BAMBOO);
      // The threshold every new bride has stepped over.
      k.box([0.76, 0.07, 0.16], WOOD, { at: [1.44, 0.035, BACK + 0.02] });
      // A tin roof that covers the shelf and lets the morning in from the front.
      k.sheet(
        [0, 1, 2].map((i) =>
          Array.from({ length: 107 }, (_, j) => [-1.9 + j * 0.0413, 2.62 - i * 0.12 + (j % 2) * 0.022, -1.35 + i * 0.52] as P3),
        ),
        (p) => mix('#a4aaa7', '#a56a47', 0.6 * smooth(0.35, 0.8, 0.5 + 0.5 * Math.sin(p.x * 2.7 + 1) * Math.sin(p.z * 4.3))),
        { of: 'metal' },
      );
      for (const x of [-1.6, 0.2, 2.2]) k.rod([x, 2.5, -1.3], [x, 2.36, -0.28], 0.028, BAMBOO);

      /* The shelf with the five jars, and above it a crowd of things she has never seen */
      const shelf = (y: number, w: number) => {
        k.box([w, 0.035, 0.26], (p) => mix(WOOD, '#5f4430', 0.5 + 0.5 * Math.sin(p.x * 31)), { at: [0, y - 0.018, -0.81], of: 'wood' });
        for (const x of [-w / 2 + 0.1, w / 2 - 0.1]) k.rod([x, y - 0.03, -0.71], [x, y - 0.24, BACK + 0.03], 0.014, BAMBOO);
      };
      shelf(SHELF, 1.5);
      shelf(1.86, 1.62);
      for (const j of JARS) {
        const at: P3 = [j.x, SHELF, -0.8];
        k.turned(
          [
            [0, 0],
            [0.066, 0],
            [0.09, 0.03],
            [0.102, 0.09],
            [0.1, 0.15],
            [0.078, 0.19],
            [0.07, 0.205],
            [0.08, 0.215],
            [0, 0.215],
          ],
          (p) => mix(j.tone, '#4d3022', 0.55 * smooth(SHELF + 0.07, SHELF, p.y) + 0.12 * Math.sin(p.y * 90)),
          { at, of: 'mud' },
          high ? 28 : 16,
        );
        k.turned(
          [
            [0.088, 0],
            [0.09, 0.014],
            [0.05, 0.032],
            [0.016, 0.038],
            [0.022, 0.056],
            [0, 0.062],
          ],
          '#6b4330',
          { at: [j.x, SHELF + 0.213, -0.8], of: 'mud' },
        );
        const label = (text: string) => {
          const b = board(text, 0.17, 0.082, '#f3ead8', '#3f2b21', u);
          b.position.set(j.x, SHELF + 0.112, -0.8 + 0.107);
          b.visible = false;
          group.add(b);
          return b;
        };
        names.push({ id: j.id, act: label(j.act), spice: label(j.spice), now: 0 });
      }
      const odd = ['#6f8a86', '#a8623e', '#c2a35a', '#57686e', '#8c4a3c', '#7d8a57', '#b98b52'];
      for (let i = 0; i < 12; i++) {
        const x = -0.74 + i * 0.134,
          h = 0.1 + r() * 0.09,
          w = 0.04 + r() * 0.018,
          tone = odd[Math.floor(r() * odd.length)]!;
        (i % 3 ? k : m).turned(
          [
            [0, 0],
            [w, 0],
            [w * 1.06, h * 0.5],
            [w * 0.8, h * 0.86],
            [w * 0.86, h],
            [0, h],
          ],
          (p) => mix(tone, '#2f2620', 0.4 * smooth(1.9, 1.86, p.y)),
          { at: [x, 1.86, -0.82 + (r() - 0.5) * 0.06] },
        );
      }
      // Ladles on nails, a winnowing tray, a string of garlic.
      for (const [i, x] of [-1.32, -1.2, -1.08].entries()) {
        m.rod([x, 1.62, BACK + 0.06], [x, 1.3 - i * 0.03, BACK + 0.07], 0.007, '#9aa19c');
        m.ball(0.04, '#8b938f', { at: [x, 1.28 - i * 0.03, BACK + 0.075], scale: [1, 1, 0.45] });
      }
      k.ring(0.21, 0.013, '#a98a57', { at: [-1.2, 1.98, BACK + 0.06] }).add(
        new THREE.CircleGeometry(0.205, 24),
        (p) => mix('#cdb077', '#a98a57', 0.5 + 0.5 * Math.sin(p.x * 90) * Math.sin(p.y * 90)),
        { at: [-1.2, 1.98, BACK + 0.055], of: 'straw' },
      );
      for (let i = 0; i < 9; i++)
        k.ball(0.028 + r() * 0.006, '#e4d8c6', { at: [0.93 + 0.022 * Math.sin(i * 2.4), 1.66 - i * 0.045, BACK + 0.07] });
      // Water pitcher, vegetables in a basket, the grinding stone.
      m.turned(
        [
          [0, 0],
          [0.1, 0.01],
          [0.17, 0.1],
          [0.165, 0.18],
          [0.09, 0.26],
          [0.06, 0.29],
          [0.09, 0.33],
        ],
        '#a8794a',
        { at: [-1.42, 0, -0.5] },
      );
      m.turned(
        [
          [0, 0],
          [0.1, 0.01],
          [0.17, 0.1],
          [0.165, 0.18],
          [0.09, 0.26],
          [0.06, 0.29],
          [0.09, 0.33],
        ],
        '#9aa19c',
        { at: [-1.42, 0, -0.08], scale: 0.86 },
      );
      k.turned(
        [
          [0, 0],
          [0.13, 0],
          [0.2, 0.13],
          [0.21, 0.14],
        ],
        (p) => mix('#b08f52', '#8d6f3c', 0.5 + 0.5 * Math.sin(p.y * 160)),
        { at: [-1.25, 0, 0.42], of: 'straw' },
      );
      for (let i = 0; i < 9; i++) {
        const a = i * 0.7,
          d = i < 6 ? 0.1 : 0.03;
        k.ball(0.045, ['#6f4a78', '#c1573f', '#8a9a48'][i % 3]!, {
          at: [-1.25 + Math.cos(a) * d, 0.12 + (i > 5 ? 0.05 : 0), 0.42 + Math.sin(a) * d],
          scale: [1, 0.9, 1],
        });
      }
      k.soft([0.34, 0.06, 0.22], 0.02, '#6d6a66', { at: [-0.05, 0.03, 1.32], turn: [0, 18, 0], of: 'floor' }).rod(
        [-0.16, 0.09, 1.28],
        [0.07, 0.09, 1.36],
        0.032,
        '#5b5855',
      );
      // The clay stove and the rice pot, on her right hand.
      k.turned(
        [
          [0, 0],
          [0.3, 0],
          [0.31, 0.07],
          [0.27, 0.2],
          [0.2, 0.265],
          [0.155, 0.27],
          [0.14, 0.2],
        ],
        (p) => mix(CLAY, '#3b2a22', smooth(0.17, 0.27, p.y) * 0.8),
        { at: STOVE, of: 'mud' },
      );
      k.ball(0.115, '#1c1210', { at: [sx + 0.1, 0.1, sz + 0.225], scale: [1, 0.86, 0.62], turn: [0, 24, 0] });
      for (const [a, b, y] of [
        [0.02, 0.62, 0.05],
        [0.17, 0.66, 0.045],
        [0.1, 0.6, 0.085],
      ] as const)
        k.rod([sx + 0.07, y + 0.02, sz + 0.2], [sx + a + 0.16, y - 0.015, sz + b], 0.018, '#6b4d34', 0.014);
      for (let i = 0; i < 7; i++)
        k.rod(
          [sx - 0.62 + i * 0.05, 0.03 + (i % 3) * 0.04, sz + 0.42],
          [sx - 0.52 + i * 0.05, 0.035 + (i % 3) * 0.04, sz + 0.98],
          0.02,
          i % 2 ? '#7a5a3e' : '#8d6b4a',
        );
      m.turned(
        [
          [0, 0],
          [0.12, 0],
          [0.185, 0.05],
          [0.2, 0.12],
          [0.18, 0.19],
          [0.155, 0.215],
          [0.175, 0.235],
          [0.172, 0.24],
          [0.15, 0.22],
          [0.15, 0.19],
          [0, 0.185],
        ],
        (p) => mix('#a9b0ad', '#3d3733', smooth(0.42, 0.27, p.y)),
        { at: [sx, 0.262, sz] },
      );
      k.rod([sx + 0.05, 0.45, sz - 0.02], [sx + 0.31, 0.72, sz - 0.2], 0.011, '#8d6b45', 0.009);
      mora(k, [0, 0, 0]);
      mora(k, [0.75, 0, 0]);
      // The low table the family eats at.
      k.soft([0.62, 0.035, 0.36], 0.012, (p) => mix('#8a6546', '#6b4a33', 0.5 + 0.5 * Math.sin(p.z * 70)), {
        at: [tx, 0.25, tz],
        of: 'wood',
      });
      for (const a of [-1, 1])
        for (const b of [-1, 1]) k.rod([tx + a * 0.26, 0, tz + b * 0.13], [tx + a * 0.25, 0.24, tz + b * 0.12], 0.02, WOOD);
    } else {
      /* Two rooms far apart, shown side by side: her new one, and her mother's */
      k.add(
        new THREE.PlaneGeometry(2.7, 3.7, 27, 37).rotateX(-Math.PI / 2),
        (p) => mix('#8d8274', '#7a7064', 0.5 + 0.5 * Math.sin(p.x * 2.1) * Math.sin(p.z * 1.7)),
        { at: [-0.35, 0, 0.75], of: 'floor' },
      );
      k.add(new THREE.PlaneGeometry(1.95, 3.7, 20, 37).rotateX(-Math.PI / 2), mudFloor, { at: [1.975, 0, 0.75], of: 'mud' });
      wall(-1.7, 1, 0, 2.5, -1.1, (p) => mix('#a9b7ae', '#8fa39c', smooth(0.9, 0, p.y)), 'mud');
      wall(1, 2.95, 0, 2.5, -1.1, cane, 'straw');
      side(-1.7, -1.1, 0.9, 2.5, (p) => mix('#a9b7ae', '#8fa39c', smooth(0.9, 0, p.y)), 'mud');
      side(2.95, -1.1, 0.9, 2.5, cane, 'straw');
      k.box([0.07, 2.5, 1.5], (p) => mix(p.x < 1 ? '#9fafa6' : '#b0905a', '#6f665a', 0.25 + 0.2 * Math.sin(p.y * 9)), {
        at: [1, 1.25, -0.36],
        of: 'mud',
      });
      // Her bed: she sits on its edge. The gamcha of her new home, a trunk with what she brought.
      k.soft([1.7, 0.1, 1.2], 0.03, '#efe6d4', { at: [-0.3, 0.36, -0.42] }).soft(
        [1.72, 0.03, 0.62],
        0.012,
        (p) => mix('#a94f4b', '#d9b36a', Math.sin(p.x * 26) > 0.72 || Math.sin(p.z * 26) > 0.72 ? 0.9 : 0.05),
        { at: [-0.3, 0.405, -0.7] },
      );
      k.box([1.78, 0.09, 1.26], WOOD, { at: [-0.3, 0.27, -0.42] });
      for (const x of [-1.14, 0.54]) for (const z of [-1, 0.16]) k.rod([x, 0, z], [x, 0.3, z], 0.04, WOOD);
      k.soft([0.46, 0.13, 0.28], 0.06, '#d9cdb7', { at: [-0.85, 0.47, -0.78], turn: [0, 8, 0] });
      k.box([0.33, 0.28, 0.5], (p) => mix('#3f6a70', '#c69a4a', Math.abs(p.y - 0.14) < 0.012 ? 0.9 : 0), {
        at: [0.78, 0.14, -0.72],
        of: 'metal',
      });
      k.rod([-1.45, 1.75, -1.07], [-0.95, 1.75, -1.07], 0.008, '#4b4038');
      // A window with the night in it.
      k.box([0.52, 0.64, 0.02], '#16233f', { at: [-1.2, 1.42, -1.085] });
      for (let i = 0; i < 5; i++) k.rod([-1.4 + i * 0.1, 1.1, -1.06], [-1.4 + i * 0.1, 1.74, -1.06], 0.008, '#3a3430');
      for (const y of [1.09, 1.75]) k.box([0.62, 0.05, 0.07], WOOD, { at: [-1.2, y, -1.06] });
      // Her stool for the lamp; her mother's bed edge, quilt and pitcher.
      k.box([0.3, 0.035, 0.3], WOOD, { at: [-0.78, 0.5, 0.42] });
      for (const a of [-1, 1])
        for (const b of [-1, 1]) k.rod([-0.78 + a * 0.12, 0, 0.42 + b * 0.12], [-0.78 + a * 0.11, 0.49, 0.42 + b * 0.11], 0.016, WOOD);
      k.soft([1.3, 0.1, 1.05], 0.03, (p) => mix('#c98f54', '#8d4c4a', 0.5 + 0.5 * Math.sin(p.x * 22) * Math.sin(p.z * 22)), {
        at: [2.08, 0.36, -0.55],
      });
      k.box([1.36, 0.28, 1.1], '#6d5139', { at: [2.08, 0.16, -0.56] });
      m.turned(
        [
          [0, 0],
          [0.1, 0.01],
          [0.17, 0.1],
          [0.165, 0.18],
          [0.09, 0.26],
          [0.06, 0.29],
          [0.09, 0.33],
        ],
        '#a8794a',
        { at: [1.3, 0, 0.32], scale: 0.9 },
      );
      k.box([0.28, 0.035, 0.28], WOOD, { at: [2.6, 0.47, 0.32] });
      for (const a of [-1, 1])
        for (const b of [-1, 1]) k.rod([2.6 + a * 0.11, 0, 0.32 + b * 0.11], [2.6 + a * 0.1, 0.46, 0.32 + b * 0.1], 0.015, WOOD);
      // A calendar page and a small framed photograph on her mother's wall.
      k.box([0.2, 0.26, 0.012], (p) => mix('#efe6cf', '#b5645c', smooth(1.66, 1.67, p.y)), { at: [1.45, 1.56, -1.08] })
        .box([0.24, 0.18, 0.02], '#5f4430', { at: [2.3, 1.62, -1.08] })
        .box([0.2, 0.14, 0.022], '#c9bfa6', { at: [2.3, 1.62, -1.078] });
    }
    const solid = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.08, side: THREE.DoubleSide })),
      metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.32, metalness: 0.35, grain: 0, side: THREE.DoubleSide }));
    for (const x of [solid, metal]) {
      x.castShadow = x.receiveShadow = true;
      x.frustumCulled = false;
      group.add(x);
    }

    /* The kitchen's moving things */
    const fire = glow('#ff9a3c'),
      flame = [glow('#ffb347'), glow('#ff7a2e'), glow('#ffd98a')],
      steam = Array.from({ length: high ? 12 : 7 }, puff);
    fire.position.set(sx + 0.12, 0.12, sz + 0.34);
    const foam = new THREE.Mesh(
      new Kit(high).ball(0.165, '#e9e0cc', { scale: [1, 0.42, 1] }).merge(),
      placeMaterial(u, { roughness: 0.7, grain: 0.02 }),
    );
    const streaks = new Kit(high);
    for (let i = 0; i < 9; i++) {
      const a = i * 0.7 + 0.2,
        len = 0.05 + 0.09 * Math.abs(Math.sin(i * 2.3));
      for (let q = 0; q < 6; q++)
        streaks.ball(0.013 + 0.006 * Math.sin(i + q * 2) ** 2, '#e9e0cc', {
          at: [
            Math.sin(a) * (0.182 + 0.016 * Math.sin((q / 5) * Math.PI)),
            0.24 - (q / 5) * len,
            Math.cos(a) * (0.182 + 0.016 * Math.sin((q / 5) * Math.PI)),
          ],
        });
    }
    const spill = new THREE.Mesh(streaks.merge(), placeMaterial(u, { roughness: 0.7, grain: 0.02 }));
    foam.position.set(sx, 0.445, sz);
    spill.position.set(sx, 0.262, sz);
    const seat = new THREE.Mesh(mora(new Kit(high), [0, 0, 0]).merge(), placeMaterial(u, { grain: 0.05 }));
    seat.position.set(-0.9, 0, -0.24);
    seat.castShadow = true;
    /** A steel plate; how much rice lies on it is the whole story of who eats last. */
    const plate = (x: number, z: number, rice: number) => {
      const q = new Kit(high).turned(
        [
          [0, 0],
          [0.085, 0],
          [0.1, 0.016],
          [0.106, 0.018],
          [0.1, 0.013],
          [0.084, 0.004],
          [0, 0.004],
        ],
        '#b9c0be',
        { of: 'metal' },
      );
      if (rice > 0.4)
        q.ball(0.062, '#f1ebdd', { at: [-0.012, 0.012, 0], scale: [1, 0.6 * rice, 1] })
          .ball(0.024, '#c98a35', { at: [0.052, 0.014, 0.02], scale: [1.1, 0.5, 1] })
          .ball(0.022, '#6d8a3f', { at: [0.046, 0.014, -0.034], scale: [1, 0.5, 1] });
      else
        for (let i = 0; i < 7; i++)
          q.ball(0.009, '#ddd3c0', { at: [-0.03 + 0.012 * i, 0.007, 0.02 * Math.sin(i * 2.6)], scale: [1.6, 0.6, 1] });
      const g = new THREE.Mesh(q.merge(), placeMaterial(u, { roughness: 0.42, grain: 0, side: THREE.DoubleSide }));
      g.position.set(tx + x, 0.268, tz + z);
      g.castShadow = g.receiveShadow = true;
      return g;
    };
    const full = [plate(-0.2, 0, 1), plate(0.2, 0, 1), plate(0, 0.1, 0.9)],
      last = plate(-0.06, 0, 0.1);
    if (!night) group.add(fire, ...flame, ...steam, foam, spill, seat, ...full, last);

    /* The night's lamps, the phones, and the shadow of the home she left */
    const lamp = lantern(u, high),
      lampGlow = glow('#ffb765'),
      lamp2 = lantern(u, high),
      lampGlow2 = glow('#ffb765');
    lamp.position.set(-0.78, 0.518, 0.42);
    lampGlow.position.set(-0.78, 0.67, 0.44);
    lampGlow.scale.setScalar(1.7);
    lamp2.position.set(2.6, 0.488, 0.32);
    lampGlow2.position.set(2.6, 0.64, 0.34);
    lampGlow2.scale.setScalar(1.6);
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.0, 1.36),
      new THREE.MeshBasicMaterial({ map: homeShadow(), transparent: true, depthWrite: false, opacity: 0 }),
    );
    shadow.position.set(-0.06, 1.42, -1.07);
    const phone = new THREE.Mesh(new Kit(high).soft([0.05, 0.016, 0.115], 0.006, '#2b3338').merge(), placeMaterial(u, { grain: 0 })),
      screen = new THREE.Mesh(new THREE.PlaneGeometry(0.04, 0.06).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#4d5a60' })),
      ringing = glow('#9fd4ff');
    phone.position.set(0.3, 0.425, 0.06);
    phone.rotation.y = -0.35;
    screen.position.set(0, 0.0095, -0.018);
    phone.add(screen);
    ringing.position.set(0.3, 0.46, 0.08);
    if (night) group.add(lamp, lampGlow, lamp2, lampGlow2, shadow, phone, ringing);

    /* What is outside the door */
    const far = new Kit(high);
    let dome: (THREE.Object3D & { material: unknown }) | null = null;
    if (!night) {
      far.sheet(
        Array.from({ length: 24 }, (_, i) =>
          Array.from({ length: 31 }, (_, j) => {
            const x = -8 + j * 0.6,
              z = -14 + i * 0.6;
            return [x, -0.04 + 0.014 * Math.sin(x * 2.3) * Math.sin(z * 1.9), z] as P3;
          }).reverse(),
        ),
        (p) => mix('#ab8b63', '#6f7d3f', smooth(3.4, 6.4, Math.hypot(p.x - 1.6, p.z + 2.6))),
        { of: 'earth' },
      );
      far.sheet(
        Array.from({ length: 12 }, (_, i) => Array.from({ length: 31 }, (_, j) => [-8 + j * 0.6, -0.05, -0.2 + i * 0.6] as P3).reverse()),
        '#a5845d',
        { of: 'earth' },
      );
      hut(far, [2.6, -0.04, -6.6], 12, '#a9b0ae', r);
      hut(far, [-3.4, -0.04, -9], -14, '#b0705a', r);
      for (const x of [-0.4, 1.0, 5.2]) palm(far, [x, -0.05, -8.4 - r() * 5], 5 + r() * 3, r);
      for (let i = 0; i < (high ? 14 : 8); i++) tree(far, [-9 + r() * 20, -0.05, -10 - r() * 14], 3.4 + r() * 2.6, r);
      for (let i = 0; i < (high ? 60 : 24); i++)
        grass(far, [-3 + r() * 9, -0.04, -4.6 - r() * 4], 0.1 + r() * 0.16, r, '#6f8a42', '#86994b');
      const mat = placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }),
        base = mat.onBeforeCompile;
      mat.onBeforeCompile = (s, x) => {
        base.call(mat, s, x);
        s.fragmentShader = s.fragmentShader.replace(
          '#include <opaque_fragment>',
          'outgoingLight = mix(outgoingLight, vec3(.72,.62,.52), smoothstep(5., 40., vViewPosition.z) * .8);\n#include <opaque_fragment>',
        );
      };
      mat.customProgramCacheKey = () => 'place-far-heshel';
      const trees = new THREE.Mesh(far.merge(), mat);
      trees.frustumCulled = false;
      trees.receiveShadow = true;
      dome = sky(u, { top: '#8fb0c4', low: '#f3cfa6', glow: '#ffb877', sun: new THREE.Vector3(0.5, 0.2, -1), cloud: 0.6 });
      group.add(trees, dome, fields(u, { from: -75, to: 75, y: -0.09, near: '#6f8f42', far: '#a5a45c', wet: '#e0bd95', haze: '#eccba4' }));
    }

    let boil = 0;
    return {
      group,
      hero: 'hero',
      cast: night
        ? [
            { id: 'hero', who: 'tania', at: [0, 0, 0], turn: 0, pose: 'awake' },
            { id: 'maa', who: 'jamila', at: HERS, turn: -6, pose: 'call' },
          ]
        : [
            { id: 'hero', who: 'tania', at: [0, 0, 0], turn: 0, pose: 'stir' },
            { id: 'saas', who: 'shashuri', at: [0.75, 0, 0], turn: -10, pose: 'toRight' },
            // Arif is here twice: at the door, not knowing whose side to stand on, and later at the stove.
            { id: 'mate', who: 'arif', at: [1.44, 0, -0.5], turn: -24, pose: 'wonder' },
            { id: 'cook', who: 'arif', at: [-0.9, 0, -0.24], turn: 60, pose: 'stir' },
          ],
      light: night
        ? { sun: '#ffb877', sunAt: [-2.0, 1.25, 2.6], sunPower: 1.5, sky: '#5872c4', ground: '#3c3a52', fill: 0.74, air: 0.24 }
        : { sun: '#ffd3a0', sunAt: [2.3, 2.5, 3.6], sunPower: 3.1, sky: '#c9d6dc', ground: '#94785a', fill: 1.0, air: 0.85 },
      // One list for both rooms: the kitchen's views first, then the night's.
      shots: {
        wide: { target: [0.12, 0.92, 0.1], dir: [-0.2, 0.14, 1], radius: 1.18, fov: 48, tall: [0.02, 0.98, 0.1] },
        jars: { target: [0, 1.56, -0.8], dir: [0.16, -0.04, 1], radius: 0.7, fov: 40 },
        touch: { target: [0, 1.16, -0.5], dir: [0.05, 0.12, 1], radius: 0.86, fov: 44 },
        stove: { target: [-0.5, 0.52, 0.55], dir: [0.42, 0.5, 1], radius: 0.5, fov: 40 },
        face: { target: [0, 1.1, 0.08], dir: [0.36, 0.02, 1], radius: 0.26, fov: 34 },
        body: { target: [0, 0.95, 0.08], dir: [-0.3, 0.06, 1], radius: 0.42, fov: 38 },
        pair: { target: [0.37, 0.98, 0.05], dir: [-0.16, 0.08, 1], radius: 0.62, fov: 44 },
        saas: { target: [0.75, 1.09, 0.06], dir: [-0.4, 0.03, 1], radius: 0.28, fov: 36 },
        mate: { target: [1.42, 1.38, -0.48], dir: [-0.5, 0.02, 1], radius: 0.34, fov: 38 },
        eyes: { target: [0.72, 1.06, -0.12], dir: [-0.14, 0.08, 1], radius: 1.0, fov: 48, tall: [0.76, 1.06, -0.12] },
        cook: { target: [-0.56, 0.9, 0.1], dir: [0.46, 0.14, 1], radius: 0.62, fov: 42 },
        team: { target: [-0.08, 0.96, 0.05], dir: [0.14, 0.12, 1], radius: 1.08, fov: 48, tall: [-0.06, 1.0, 0.05] },
        table: { target: [0.38, 0.36, 0.64], dir: [-0.12, 0.72, 1], radius: 0.42, fov: 40 },
        room: { target: [-0.04, 1.02, -0.2], dir: [0.16, 0.08, 1], radius: 1.08, fov: 48 },
        wall: { target: [0.04, 1.34, -0.8], dir: [0.2, 0.0, 1], radius: 0.92, fov: 44 },
        ring: { target: [0.2, 0.56, 0.08], dir: [0.3, 0.6, 1], radius: 0.36, fov: 38 },
        both: { target: [0.95, 0.98, -0.1], dir: [0.02, 0.1, 1], radius: 1.4, fov: 50 },
        maa: { target: [1.9, 1.09, -0.02], dir: [-0.34, 0.03, 1], radius: 0.28, fov: 36 },
      },
      marks: {
        'hot-head': [0, 1.22, 0.1],
        'hot-throat': [0, 1.0, 0.1],
        'hot-eyes': [0, 1.14, 0.17],
        'hot-neck': [0, 1.03, -0.03],
        'hot-belly': [0, 0.76, 0.16],
        'jar-work': [-0.56, 1.5, -0.68],
        'jar-side': [-0.28, 1.5, -0.68],
        'jar-talk': [0, 1.5, -0.68],
        'jar-home': [0.28, 1.5, -0.68],
        'jar-self': [0.56, 1.5, -0.68],
        chalk: [0, 1.52, -0.66],
        pot: [sx, 0.5, sz],
        thala: [tx, 0.32, tz],
        plate: [tx - 0.06, 0.3, tz],
        phone: [0.3, 0.46, 0.08],
        shadow: [0.1, 1.5, -1.05],
        doorway: [1.44, 1.1, BACK],
        feet: [0, 0.012, 0.42],
      },
      update(t, dt, moving, stretch, s, still) {
        const near = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
          on = 1 - 0.85 * u.uDim.value;
        if (!night) {
          if (dome) (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
          // A jar has a name once it has been touched. In the last picture the mother-in-law's chalk has written the spices.
          const asked = s.touch.length > 0,
            chalk = s.glow.includes('chalk');
          for (const j of names) {
            const named = asked ? !s.touch.includes(j.id) : stretch < 0.5;
            j.now = near(j.now, named ? 1 : 0, 6);
            for (const [b, mine] of [
              [j.act, !chalk],
              [j.spice, chalk],
            ] as const) {
              b.visible = mine && j.now > 0.02;
              b.scale.setScalar(Math.max(0.001, j.now));
            }
          }
          boil = near(boil, s.glow.includes('pot') ? 1 : 0, 1.6);
          foam.visible = boil > 0.05;
          foam.scale.set(1, 0.3 + 0.9 * boil + 0.06 * Math.sin(t * 5), 1);
          spill.visible = boil > 0.45;
          spill.scale.set(1, 0.6 + 0.4 * boil, 1);
          const f = 0.8 + 0.2 * Math.sin(t * 11) * Math.sin(t * 7.3);
          fire.scale.setScalar(0.44 + 0.06 * f);
          fire.material.opacity = 0.42 * f * on;
          flame.forEach((q, i) => {
            const w = Math.sin(t * (9 + i * 2.7) + i * 2);
            q.position.set(sx + 0.1 + (i - 1) * 0.045, 0.1 + 0.018 * w + i * 0.008, sz + 0.27);
            q.scale.set(0.085, 0.13 + 0.045 * w, 1);
            q.material.opacity = 0.95 * on;
          });
          steam.forEach((q, i) => {
            const c = (t * (0.24 + 0.16 * boil) + i / steam.length) % 1,
              w = Math.sin(t * 0.8 + i * 2.1);
            q.position.set(sx + 0.05 * w + c * 0.12, 0.5 + c * (0.52 + 0.2 * boil), sz + 0.03 * Math.cos(i * 1.7));
            q.scale.setScalar(0.1 + c * (0.24 + 0.14 * boil));
            q.material.opacity = Math.sin(Math.PI * c) * (0.18 + 0.3 * boil) * on;
          });
          seat.visible = !s.away.includes('cook');
          const meal = s.glow.includes('thala'),
            left = s.glow.includes('plate') && !meal;
          full.forEach((q) => {
            q.visible = meal;
          });
          last.visible = left;
        } else {
          const f = moving ? 0.94 + 0.06 * Math.sin(t * 6.1) * Math.sin(t * 3.7) : 1,
            f2 = moving ? 0.94 + 0.06 * Math.sin(t * 5.3 + 2) * Math.sin(t * 4.1) : 1;
          lampGlow.material.opacity = 0.6 * f * (1 - 0.6 * u.uDim.value);
          lampGlow2.material.opacity = 0.6 * f2 * (1 - 0.6 * u.uDim.value);
          // The shadow breathes with the flame, as any shadow by a lantern does.
          shadow.material.opacity = 0.62 * stretch * (0.9 + 0.1 * f) * on;
          shadow.visible = shadow.material.opacity > 0.01;
          shadow.scale.setScalar(1 + (moving ? 0.008 * Math.sin(t * 2.3) : 0));
          const pose = s.poses.hero ?? 'awake',
            held = pose === 'phone' || pose === 'call',
            call = s.glow.includes('phone') && !held;
          phone.visible = !held;
          ringing.visible = call;
          const beat = moving ? 0.5 + 0.5 * Math.sin(t * 5.2) : 1;
          (screen.material as THREE.MeshBasicMaterial).color.set(call ? '#cfeaff' : '#39444a');
          ringing.scale.setScalar(0.34 + 0.06 * beat);
          ringing.material.opacity = (0.35 + 0.35 * beat) * on;
        }
      },
    };
  };
/** Tania's kitchen at dawn. */
export const heshel = make(false);
/** The same year at night: her corner and, far away, her mother's. */
export const nishut = make(true);

/** A storm lantern with a lit glass. */
function lantern(u: PlaceUniforms, high: boolean) {
  const k = new Kit(high),
    g = new THREE.Group();
  k.turned(
    [
      [0, 0],
      [0.062, 0],
      [0.066, 0.03],
      [0.036, 0.048],
      [0.034, 0.062],
    ],
    '#7d4a34',
    { of: 'metal' },
  ).turned(
    [
      [0.034, 0],
      [0.04, 0.012],
      [0.026, 0.04],
      [0, 0.046],
    ],
    '#7d4a34',
    { at: [0, 0.186, 0], of: 'metal' },
  );
  for (const s of [-1, 1])
    k.pipe(
      [
        [s * 0.058, 0.02, 0],
        [s * 0.07, 0.11, 0],
        [s * 0.034, 0.2, 0],
      ],
      0.005,
      '#6a4030',
    );
  k.pipe(
    [
      [-0.05, 0.19, 0],
      [0, 0.29, 0],
      [0.05, 0.19, 0],
    ],
    0.003,
    '#4b4038',
  );
  const body = new THREE.Mesh(k.merge(), placeMaterial(u, { roughness: 0.5, grain: 0, side: THREE.DoubleSide })),
    glass = new THREE.Mesh(new THREE.SphereGeometry(0.036, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffcf86' }));
  glass.scale.set(1, 1.5, 1);
  glass.position.y = 0.125;
  g.add(body, glass);
  return g;
}

/** Her parents' home as a shadow: a thatched roof, a palm, and a woman at the door. Drawn once, edges soft. */
function homeShadow() {
  const c = document.createElement('canvas'),
    W = 880,
    H = 600;
  c.width = W;
  c.height = H;
  const g = c.getContext('2d')!;
  // Only the soft shadow lands on the canvas; the shapes themselves are drawn far outside it.
  g.shadowColor = 'rgba(10,18,38,.95)';
  g.shadowBlur = 16;
  g.shadowOffsetX = W * 2;
  g.fillStyle = g.strokeStyle = '#000';
  g.translate(-W * 2, 0);
  const shape = (pts: [number, number][]) => {
    g.beginPath();
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.closePath();
    g.fill();
  };
  shape([
    [60, 330],
    [150, 190],
    [430, 180],
    [530, 330],
    [500, 336],
    [500, 540],
    [330, 540],
    [330, 390],
    [250, 390],
    [250, 540],
    [95, 540],
    [95, 338],
  ]);
  shape([
    [0, 536],
    [W, 536],
    [W, 572],
    [0, 572],
  ]);
  // The palm.
  g.lineCap = 'round';
  g.lineWidth = 17;
  g.beginPath();
  g.moveTo(762, 545);
  g.quadraticCurveTo(738, 370, 772, 190);
  g.stroke();
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI + (i / 8) * Math.PI,
      dx = Math.cos(a),
      up = Math.sin(a);
    g.lineWidth = 11;
    g.beginPath();
    g.moveTo(772, 190);
    g.quadraticCurveTo(772 + dx * 78, 190 + up * 74 - 20, 772 + dx * 138, 190 + up * 46 + 62);
    g.stroke();
  }
  // Her mother, the end of the sari over her head, one hand a little raised.
  g.beginPath();
  g.ellipse(612, 304, 27, 33, 0, 0, Math.PI * 2);
  g.fill();
  shape([
    [584, 298],
    [574, 350],
    [560, 400],
    [566, 470],
    [552, 545],
    [676, 545],
    [660, 470],
    [668, 392],
    [650, 346],
    [640, 298],
  ]);
  g.lineWidth = 17;
  g.beginPath();
  g.moveTo(652, 360);
  g.quadraticCurveTo(702, 388, 694, 326);
  g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
