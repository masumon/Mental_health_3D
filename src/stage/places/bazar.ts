import * as THREE from 'three';
import { Kit, board, hut, mix, palm, placeMaterial, seeded, smooth, tree, grass, type P3 } from '../kit';
import { clock, softDot } from './ghor';
import { chicken } from './hens';
import { fields, sky } from './outside';
import { rickshaw } from './stall';
import type { PlaceMaker } from './types';

const WOOD = '#7d5b3f',
  TIN = '#8fa3a4';
/** Middle of the tea stall across the lane, and how far it slips away when the whole market feels far off. */
const SX = 1.35,
  SZ = 3.0,
  PULL = 0.8;
/** The repair table at his right hand: middle and height of its top. */
const TABLE: P3 = [-0.66, 0.673, 0.46];
/** Where his ears are while he sits. */
const HEAD: P3 = [0, 1.15, 0.03];
const grain = (p: THREE.Vector3) => mix(WOOD, '#9a7855', 0.5 + 0.5 * Math.sin(p.z * 46 + Math.sin(p.x * 5) * 2.4));

/** What can be heard here. Every sound has a place it comes from; the whisper has none. */
const SOUNDS: { at: P3; color: string; far: boolean }[] = [
  { at: [SX + 0.62, 1.16, SZ - 0.4], color: '#ffd9a0', far: true }, // the kettle
  { at: [0.95, 1.2, SZ - 1], color: '#ffb98a', far: true }, // people talking
  { at: [SX - 0.1, 0.98, SZ - 0.46], color: '#f6e08c', far: true }, // the radio
  { at: [-1.5, 0.3, 1.15], color: '#e9c98f', far: false }, // a hen
  { at: [4.5, 0.95, 1.1], color: '#f2a27c', far: false }, // a rickshaw bell
];

/**
 * A small mobile repair shop beside a village market, with a tea stall across the lane.
 * `open` false: the shutter is down. True: weeks later, the shutter is up again and work waits on the table.
 */
const make =
  (open: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      far = new THREE.Group(),
      r = seeded(open ? 64 : 63),
      k = new Kit(high),
      m = new Kit(high).of('metal');

    /* His own side of the lane: a row of shops under one tin roof. */
    const wall = (p: THREE.Vector3) =>
      mix('#c9b48d', '#a88f6b', smooth(0.7, 0.0, p.y + 0.12 * Math.sin(p.x * 7 + p.z * 3))).lerp(
        new THREE.Color('#7fa39a'),
        0.55 * smooth(0.9, 0.94, p.y) * smooth(2.4, 2.3, p.y),
      );
    for (const x of [-3.8, -1.3, 1.3, 3.8]) k.box([0.16, 2.4, 0.2], wall, { at: [x, 1.2, -0.5], of: 'plaster' });
    for (const x of [-3.8, -1.3, 1.3, 3.8]) k.box([0.09, 2.4, 1.9], wall, { at: [x, 1.2, -1.5], of: 'plaster' });
    k.box([7.7, 2.6, 0.1], wall, { at: [0, 1.3, -2.45], of: 'plaster' });
    k.box([7.8, 0.14, 2.1], (p) => mix('#a39684', '#8b7e6d', 0.5 + 0.5 * Math.sin(p.x * 5) * Math.sin(p.z * 6)), {
      at: [0, 0.03, -1.46],
      of: 'floor',
    });
    k.box([7.7, 0.3, 0.08], wall, { at: [0, 2.26, -0.46], of: 'plaster' });
    const roof: P3[][] = [];
    for (let i = 0; i <= 1; i++)
      roof.push(Array.from({ length: 161 }, (_, j) => [-4.1 + j * 0.05125, 2.78 - i * 0.42 + (j % 2) * 0.024, -2.7 + i * 2.62] as P3));
    k.sheet(roof, (p) => mix(TIN, '#a5694a', 0.6 * smooth(0.35, 0.85, 0.5 + 0.5 * Math.sin(p.x * 2.7 + 1) * Math.sin(p.z * 3.9))), {
      of: 'metal',
    });

    // Badol's shop. Shut, it is a sheet of ribbed metal with a lock; open, there are shelves, a counter and a lamp.
    if (!open) {
      const shut: P3[][] = [];
      for (let i = 0; i <= 60; i++) shut.push([-1.22, 1.22].map((x) => [x, 0.1 + i * 0.0335, -0.47 + (i % 2) * 0.022] as P3));
      k.sheet(
        shut,
        (p) =>
          mix(
            '#6f8f96',
            '#9a6b4c',
            0.55 * smooth(0.5, 0.9, 0.5 + 0.5 * Math.sin(p.x * 4 + 2) * Math.sin(p.y * 3.4)) + 0.35 * smooth(0.35, 0.1, p.y),
          ),
        { of: 'metal' },
      );
      m.box([0.07, 0.06, 0.03], '#b08d4a', { at: [0, 0.16, -0.42] });
      m.pipe(
        [
          [-0.022, 0.19, -0.42],
          [-0.02, 0.23, -0.42],
          [0.02, 0.23, -0.42],
          [0.022, 0.19, -0.42],
        ],
        0.006,
        '#a7adab',
        8,
      );
      // Dust and leaves have gathered: nobody has opened it for some weeks.
      for (let i = 0; i < (high ? 26 : 12); i++)
        k.box([0.05 + r() * 0.03, 0.004, 0.03], r() > 0.5 ? '#9a7a3e' : '#7d5a34', {
          at: [-1.1 + r() * 2.2, 0.108, -0.39 - r() * 0.05],
          turn: [r() * 30, r() * 180, r() * 20],
          of: 'leaf',
        });
    } else {
      k.rod([-1.2, 2.06, -0.55], [1.2, 2.06, -0.55], 0.1, '#6f8f96');
      k.box([2.3, 0.05, 0.42], grain, { at: [0, 0.98, -0.98] }).box(
        [2.3, 0.86, 0.04],
        (p) => (Math.floor((p.x + 4) * 5) % 2 ? new THREE.Color('#3f7f88') : new THREE.Color('#4a9099')),
        { at: [0, 0.54, -0.8] },
      );
      for (const y of [1.28, 1.58, 1.88]) k.box([2.3, 0.025, 0.22], grain, { at: [0, y, -2.26] });
      const box = ['#d8574b', '#e3b04b', '#4b86a8', '#efe6d2', '#5c9a78', '#a86a94'];
      for (const y of [1.28, 1.58, 1.88])
        for (let i = 0; i < 17; i++)
          if (r() > 0.14)
            k.box([0.075, 0.13 + r() * 0.05, 0.05], box[Math.floor(r() * 6)]!, {
              at: [-1.04 + i * 0.13, y + 0.09, -2.24],
              turn: [0, (r() - 0.5) * 16, 0],
            });
      for (let i = 0; i < 9; i++)
        for (let j = 0; j < 3; j++)
          k.soft([0.07, 0.135, 0.01], 0.004, box[(i * 2 + j) % 6]!, { at: [1.19, 1.86 - j * 0.17, -0.8 - i * 0.13], turn: [0, 90, 0] });
      m.rod([0.1, 2.3, -1.2], [0.1, 1.98, -1.2], 0.004, '#3b3a38');
    }
    // To the left of the shop a grocer with open sacks, to the right a tailor whose planks are still up.
    const sack = (x: number, z: number, c: string, s = 1) =>
      k.turned(
        [
          [0, 0],
          [0.19, 0],
          [0.225, 0.12],
          [0.215, 0.34],
          [0.2, 0.4],
          [0.225, 0.42],
          [0.205, 0.44],
          [0.17, 0.4],
          [0, 0.43],
        ],
        (p) =>
          p.y > 0.4 * s && Math.hypot(p.x, p.z) < 0.18 * s
            ? new THREE.Color(c)
            : mix('#c8ad7d', '#b0925f', 0.5 + 0.5 * Math.sin(p.y * 90) * Math.sin(Math.atan2(p.z, p.x) * 30)),
        { at: [x, 0.1, z], scale: s, of: 'cloth' },
      );
    sack(1.75, -0.72, '#f0e7d0');
    sack(2.25, -0.68, '#d98b3c', 0.92);
    sack(2.74, -0.74, '#6d8a48', 0.95);
    sack(3.24, -0.7, '#e6cf8f', 0.9);
    k.box([2.2, 0.05, 0.4], grain, { at: [2.55, 0.92, -1.2] }).box([2.2, 0.8, 0.04], '#b0724c', { at: [2.55, 0.5, -1.02] });
    for (const y of [1.3, 1.62, 1.94]) {
      k.box([2.3, 0.025, 0.24], grain, { at: [2.55, y, -2.24] });
      for (let i = 0; i < 12; i++)
        m.turned(
          [
            [0, 0],
            [0.06, 0],
            [0.064, 0.02],
            [0.064, 0.13],
            [0.05, 0.16],
            [0, 0.165],
          ],
          ['#c98f52', '#d8b478', '#b9473f', '#e2cc97', '#8aa06a'][i % 5]!,
          { at: [1.6 + i * 0.17, y + 0.013, -2.22] },
        );
    }
    for (let i = 0; i < 12; i++)
      k.box([0.195, 2.0, 0.03], (p) => mix(i % 2 ? '#6d7f58' : '#76895f', WOOD, 0.4 * smooth(0.5, 0.05, p.y)), {
        at: [-3.62 + i * 0.2, 1.1, -0.46],
      });

    // The bench in front of his shop.
    k.soft([1.9, 0.05, 0.36], 0.015, grain, { at: [0.1, 0.385, 0] });
    for (const x of [-0.72, 0.92]) for (const z of [-0.13, 0.13]) k.rod([x, -0.02, z * 1.2], [x, 0.37, z], 0.022, WOOD);

    /* Weeks later: a table with work on it. Each thing answers when it is touched. */
    const things: Record<'medicine' | 'clock' | 'tool' | 'phone', THREE.Group> = {
      medicine: new THREE.Group(),
      clock: new THREE.Group(),
      tool: new THREE.Group(),
      phone: new THREE.Group(),
    };
    const home: Record<string, P3> = {
      medicine: [TABLE[0] - 0.19, TABLE[1], TABLE[2] + 0.12],
      tool: [TABLE[0] + 0.08, TABLE[1] + 0.012, TABLE[2] - 0.12],
      phone: [TABLE[0] + 0.0, TABLE[1] + 0.005, TABLE[2] + 0.14],
      clock: [-1.22, 1.5, -0.34],
    };
    const TEA: P3 = [TABLE[0] + 0.2, TABLE[1], TABLE[2] + 0.17],
      dots = softDot();
    const glow = (color: string, size: number, at: P3) => {
      const q = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: dots, color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      q.scale.set(size, size, 1);
      q.position.set(...at);
      group.add(q);
      return q;
    };
    const steam = open
      ? [0, 1, 2].map(() => {
          const q = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: dots, color: '#ffffff', transparent: true, opacity: 0, depthWrite: false }),
          );
          group.add(q);
          return q;
        })
      : [];
    const lampGlow = open ? glow('#ffcf8a', 1.5, [0.1, 1.92, -1.2]) : null,
      bulb = open ? glow('#fff2cf', 0.22, [0.1, 1.94, -1.19]) : null;
    let customer: THREE.MeshBasicMaterial | null = null,
      mending: THREE.MeshBasicMaterial | null = null;
    if (open) {
      k.soft([0.62, 0.035, 0.5], 0.008, grain, { at: [TABLE[0], 0.655, TABLE[2]] });
      for (const x of [-0.27, 0.27])
        for (const z of [-0.2, 0.2]) k.box([0.04, 0.64, 0.04], WOOD, { at: [TABLE[0] + x, 0.32, TABLE[2] + z] });
      k.soft([0.26, 0.004, 0.2], 0.001, '#3f7f88', { at: [TABLE[0] + 0.14, TABLE[1] + 0.002, TABLE[2] - 0.11], of: 'cloth' });
      m.turned(
        [
          [0, 0],
          [0.026, 0],
          [0.032, 0.085],
          [0.029, 0.085],
          [0.024, 0.006],
        ],
        '#b7c9c4',
        { at: TEA },
      );
      m.turned(
        [
          [0, 0.012],
          [0.024, 0.012],
          [0.028, 0.066],
          [0, 0.066],
        ],
        '#a5643a',
        { at: TEA },
      );
      // A tray of tiny screws and a lifted back cover.
      m.turned(
        [
          [0, 0],
          [0.036, 0],
          [0.04, 0.008],
          [0.036, 0.006],
          [0, 0.004],
        ],
        '#aeb6b3',
        { at: [TABLE[0] - 0.08, TABLE[1], TABLE[2] - 0.17] },
      );
      for (let i = 0; i < 7; i++)
        m.box([0.004, 0.003, 0.004], '#e6e2d4', {
          at: [TABLE[0] - 0.08 + (r() - 0.5) * 0.04, TABLE[1] + 0.007, TABLE[2] - 0.17 + (r() - 0.5) * 0.04],
        });
      k.soft([0.068, 0.007, 0.142], 0.003, '#4d6f94', { at: [TABLE[0] + 0.05, TABLE[1] + 0.006, TABLE[2] - 0.02], turn: [0, 24, 0] });
      // The shelf on the pillar that carries the clock.
      k.box([0.24, 0.02, 0.14], grain, { at: [home.clock![0], home.clock![1] - 0.085, home.clock![2]] });
      const part = (g: THREE.Group, kit: Kit, o: THREE.MeshStandardMaterialParameters & { grain?: number } = { grain: 0.03 }) => {
        const x = new THREE.Mesh(kit.merge(), placeMaterial(u, o));
        x.castShadow = x.receiveShadow = true;
        g.add(x);
      };
      const a = new Kit(high);
      a.soft([0.13, 0.035, 0.07], 0.004, (p) => (Math.abs(p.z) < 0.012 ? new THREE.Color('#5aa08f') : new THREE.Color('#f3efe2')), {
        at: [0, 0.018, 0],
      }); // The medicine is a closed box: no strip of tablets in the picture.
      part(things.medicine, a);
      const b = new Kit(high);
      b.rod([-0.075, 0, 0], [0, 0, 0], 0.0105, '#d9943a', 0.0085).rod([0, 0, 0], [0.085, 0, 0], 0.0028, '#c9cfcd');
      part(things.tool, b, { grain: 0, roughness: 0.45 });
      const c = new Kit(high);
      c.soft([0.072, 0.01, 0.148], 0.004, '#23262a');
      part(things.phone, c, { grain: 0, roughness: 0.4 });
      const screen = (color: string, g: THREE.Object3D, y: number) => {
        const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.15 }),
          q = new THREE.Mesh(new THREE.PlaneGeometry(0.062, 0.134).rotateX(-Math.PI / 2), mat);
        q.position.y = y;
        g.add(q);
        return mat;
      };
      customer = screen('#d6ecf4', things.phone, 0.0062);
      // The phone he is mending lies open under his hand.
      const work = new THREE.Group(),
        w = new Kit(high);
      w.soft([0.072, 0.009, 0.148], 0.003, '#2f3437')
        .box([0.05, 0.003, 0.06], '#3f7a5c', { at: [0, 0.006, 0.03] })
        .box([0.044, 0.004, 0.05], '#c9a64c', { at: [0, 0.006, -0.036] });
      part(work, w, { grain: 0 });
      mending = screen('#bfe8d4', work, 0.0095);
      work.position.set(TABLE[0] + 0.22, TABLE[1] + 0.01, TABLE[2] - 0.11);
      work.rotation.y = -0.2;
      things.clock.add(clock());
      for (const [n, g] of Object.entries(things)) {
        g.position.set(...home[n]!);
        group.add(g);
      }
      things.medicine.rotation.y = 0.3;
      things.phone.rotation.y = -0.35;
      things.tool.rotation.y = 0.5;
      group.add(work);
    }

    /* The lane between: trodden earth, a hen, a rickshaw standing at the far end. */
    const soil: P3[][] = [];
    for (let i = 0; i <= 26; i++)
      soil.push(
        Array.from({ length: 31 }, (_, j) => {
          const x = -9 + j * 0.6,
            z = -6 + i * 0.6;
          return [x, -0.03 + 0.018 * Math.sin(x * 2.3) * Math.sin(z * 1.9), z] as P3;
        }).reverse(),
      );
    k.sheet(
      soil,
      (p) =>
        mix(
          Math.sin(p.x * 1.7 + p.z) > 0 ? '#ab8b63' : '#a18058',
          '#6f7d3f',
          smooth(6.4, 8.6, Math.hypot(p.x * 0.8, p.z - 1.6)),
        ).multiplyScalar(0.94 + 0.06 * Math.sin(p.x * 9 + 4 * Math.sin(p.z * 7))),
      { of: 'earth' },
    );
    rickshaw(k, [4.7, -0.03, 1.0], -96);
    // Baskets of vegetables set down at the edge of the lane.
    const basket = (x: number, z: number, c: string, d: string) => {
      k.turned(
        [
          [0, 0],
          [0.15, 0],
          [0.24, 0.13],
          [0.25, 0.14],
          [0.22, 0.13],
          [0, 0.07],
        ],
        (p) => mix('#b48d53', '#8d6a39', 0.5 + 0.5 * Math.sin(p.y * 160) * Math.sin(Math.atan2(p.z, p.x) * 26)),
        { at: [x, -0.02, z], of: 'straw' },
      );
      for (let i = 0; i < 16; i++) {
        const a = r() * 6.28,
          q = r() * 0.16;
        k.ball(0.036 + r() * 0.014, r() > 0.5 ? c : d, {
          at: [x + Math.cos(a) * q, 0.12 + r() * 0.05, z + Math.sin(a) * q],
          scale: [1, 0.85, 1],
        });
      }
    };
    basket(2.55, 0.35, '#c8452f', '#dd6a3a');
    basket(3.15, 0.4, '#6c4f8a', '#7f5c9c');
    basket(3.72, 0.3, '#7da24a', '#a6bd5c');
    for (let i = 0; i < (high ? 90 : 40); i++) {
      const a = r() * 6.28,
        d = 6.6 + r() * 5;
      grass(k, [Math.cos(a) * d * 1.2, -0.04, 1.6 + Math.sin(a) * d], 0.09 + r() * 0.16, r);
    }

    const solid = (kit: Kit, where: THREE.Object3D, o: THREE.MeshStandardMaterialParameters & { grain?: number }) => {
      const x = new THREE.Mesh(kit.merge(), placeMaterial(u, o));
      x.castShadow = x.receiveShadow = true;
      x.frustumCulled = false;
      where.add(x);
      return x;
    };
    solid(k, group, { grain: 0.09, side: THREE.DoubleSide });
    solid(m, group, { roughness: 0.32, metalness: 0.35, grain: 0 });
    const sign = board('মোবাইল সারাই', 1.7, 0.27, open ? '#f7f0da' : '#cfc7b2', open ? '#2f6f86' : '#5a7480', u);
    sign.position.set(0, 2.24, -0.405);
    group.add(sign);
    const grocer = board('মুদি দোকান', 1.3, 0.22, '#f3e6c4', '#8a3a30', u);
    grocer.position.set(2.55, 2.24, -0.405);
    group.add(grocer);
    const birds = [chicken(u, 'hen', 5), chicken(u, 'chick', 6)];
    birds.forEach((b, i) => {
      b.group.position.set(-1.5 - i * 0.24, -0.02, 1.15 + i * 0.16);
      b.group.rotation.y = 1.9 - i * 0.6;
      group.add(b.group);
    });

    /* Across the lane, all in one group: this is what slides away from him. */
    const t = new Kit(high),
      tm = new Kit(high).of('metal');
    const bamboo = (a: P3, b: P3, q = 0.03) => {
      t.rod(a, b, q, '#b99c62', q * 0.92);
      const A = new THREE.Vector3(...a),
        B = new THREE.Vector3(...b),
        n = Math.floor(A.distanceTo(B) / 0.32);
      for (let i = 1; i < n; i++)
        t.rod(
          A.clone()
            .lerp(B, i / n)
            .toArray() as P3,
          A.clone()
            .lerp(B, i / n + 0.012)
            .toArray() as P3,
          q * 1.13,
          '#9a7e48',
        );
    };
    for (const [x, z] of [
      [-1.2, -0.62],
      [1.2, -0.62],
      [-1.2, 0.9],
      [1.2, 0.9],
    ] as const)
      bamboo([SX + x, -0.02, SZ + z], [SX + x, z < 0 ? 2.16 : 1.9, SZ + z], 0.036);
    bamboo([SX - 1.35, 2.14, SZ - 0.62], [SX + 1.35, 2.14, SZ - 0.62]);
    bamboo([SX - 1.35, 1.9, SZ + 0.9], [SX + 1.35, 1.9, SZ + 0.9]);
    // A roof of thatch, combed downwards.
    const thatch: P3[][] = [];
    for (let i = 0; i <= 14; i++)
      thatch.push(
        Array.from(
          { length: 53 },
          (_, j) =>
            [
              SX - 1.62 + j * 0.0623,
              2.22 - i * 0.024 + 0.05 * Math.sin((j / 52) * Math.PI) + (r() - 0.5) * 0.022,
              SZ - 1.1 + i * 0.165,
            ] as P3,
        ),
      );
    t.sheet(thatch, (p) => mix('#b0935a', '#7c6338', 0.5 + 0.5 * Math.sin(p.x * 61 + Math.sin(p.z * 9))), { of: 'straw' });
    for (let i = 0; i < 25; i++) t.box([0.09, 1.55, 0.018], i % 2 ? '#a98a57' : '#b99a66', { at: [SX - 1.16 + i * 0.0975, 0.8, SZ + 0.9] });
    t.box([2.2, 0.05, 0.46], grain, { at: [SX, 0.76, SZ - 0.42] }).box(
      [2.1, 0.72, 0.03],
      (p) => (Math.floor((p.x + 9) * 9) % 2 ? new THREE.Color('#b0624a') : new THREE.Color('#c07a55')),
      { at: [SX, 0.38, SZ - 0.62] },
    );
    const jar = (x: number, c: string) => {
      tm.turned(
        [
          [0, 0],
          [0.066, 0],
          [0.07, 0.02],
          [0.07, 0.15],
          [0.055, 0.175],
        ],
        c,
        { at: [x, 0.785, SZ - 0.36] },
      );
      t.turned(
        [
          [0, 0],
          [0.06, 0],
          [0.06, 0.03],
          [0, 0.034],
        ],
        '#3f7f88',
        { at: [x, 0.96, SZ - 0.36] },
      );
    };
    jar(SX - 0.92, '#d8b478');
    jar(SX - 0.74, '#c98f52');
    jar(SX - 0.56, '#e2cc97');
    for (let i = 0; i < 6; i++)
      tm.turned(
        [
          [0, 0],
          [0.024, 0],
          [0.03, 0.075],
          [0.027, 0.075],
          [0.022, 0.006],
        ],
        '#b7c9c4',
        { at: [SX + 0.16 + (i % 3) * 0.075, 0.785, SZ - 0.54 + Math.floor(i / 3) * 0.08] },
      );
    // The radio.
    t.soft([0.24, 0.15, 0.07], 0.012, '#7a3f33', { at: [SX - 0.18, 0.862, SZ - 0.46] }).box(
      [0.12, 0.1, 0.004],
      (p) => (Math.sin(p.x * 420) > 0 ? new THREE.Color('#d9c79b') : new THREE.Color('#8e7a52')),
      { at: [SX - 0.22, 0.862, SZ - 0.497] },
    );
    tm.ring(0.02, 0.004, '#d6d2c4', { at: [SX - 0.11, 0.885, SZ - 0.497] }).rod(
      [SX - 0.09, 0.93, SZ - 0.45],
      [SX + 0.03, 1.2, SZ - 0.44],
      0.0025,
      '#c9cfcd',
    );
    t.turned(
      [
        [0, 0],
        [0.24, 0],
        [0.25, 0.1],
        [0.19, 0.3],
        [0.13, 0.31],
        [0.12, 0.2],
      ],
      (p) => mix('#a57455', '#4a342a', smooth(0.22, 0.32, p.y)),
      { at: [SX + 0.62, 0.78, SZ - 0.4], scale: [0.8, 0.7, 0.8] },
    );
    tm.turned(
      [
        [0, 0],
        [0.1, 0],
        [0.125, 0.05],
        [0.115, 0.12],
        [0.06, 0.17],
        [0.05, 0.18],
        [0.012, 0.19],
        [0.014, 0.215],
        [0, 0.22],
      ],
      '#8f9793',
      { at: [SX + 0.62, 0.995, SZ - 0.4] },
    );
    tm.pipe(
      [
        [SX + 0.51, 1.07, SZ - 0.4],
        [SX + 0.45, 1.1, SZ - 0.41],
        [SX + 0.42, 1.16, SZ - 0.42],
      ],
      0.012,
      '#8f9793',
    );
    t.pipe(
      [
        [SX + 0.56, 1.17, SZ - 0.4],
        [SX + 0.58, 1.27, SZ - 0.4],
        [SX + 0.68, 1.27, SZ - 0.4],
        [SX + 0.7, 1.17, SZ - 0.4],
      ],
      0.008,
      '#4b4038',
    );
    for (let c = 0; c < 5; c++)
      for (let i = 0; i < 6; i++)
        t.box([0.065, 0.075, 0.012], ['#c65348', '#3c8a6d', '#d9a441', '#5b7fa8'][(c + i) % 4]!, {
          at: [SX - 0.98 + c * 0.085, 2.02 - i * 0.085, SZ - 0.63],
          turn: [0, (c * 13 + i * 7) % 20, 0],
        });
    // The guests' bench, facing his shop.
    t.soft([1.9, 0.05, 0.34], 0.015, grain, { at: [1.0, 0.385, SZ - 1] });
    for (const x of [0.18, 1.82]) for (const z of [-0.12, 0.12]) t.rod([x, -0.02, SZ - 1 + z * 1.2], [x, 0.37, SZ - 1 + z], 0.022, WOOD);
    solid(t, far, { grain: 0.09, side: THREE.DoubleSide });
    solid(tm, far, { roughness: 0.3, metalness: 0.35, grain: 0 });
    const tea = board('চায়ের দোকান', 1.15, 0.2, '#7d2f28', '#f0e2bd', u);
    tea.position.set(SX, 1.98, SZ - 0.665);
    tea.rotation.y = Math.PI;
    far.add(tea);
    group.add(far);

    /* Fields, trees and homes around the market. */
    const away = new Kit(high),
      at = (d0: number, d1: number): P3 => {
        let x = 0,
          z = 0;
        do {
          const a = r() * 6.283,
            d = d0 + (d1 - d0) * r();
          x = Math.cos(a) * d;
          z = Math.sin(a) * d;
        } while (Math.abs(x) < 5.4 && z > -4 && z < 9.5);
        return [x, -0.05, z];
      };
    for (let i = 0; i < (high ? 14 : 8); i++) palm(away, at(9, 28), 5 + r() * 3.5, r);
    for (let i = 0; i < (high ? 18 : 10); i++) tree(away, at(9, 32), 3.4 + r() * 3, r);
    tree(away, [6.9, -0.05, 2.6], 5.4, r, 3);
    tree(away, [-3.0, -0.05, -4.6], 4.6, r);
    tree(away, [2.2, -0.05, -5.0], 5.0, r);
    hut(away, [9.4, -0.03, -2.2], -60, '#a9b0ae', r);
    hut(away, [-10.4, -0.03, 4.4], 70, '#b0705a', r);
    hut(away, [-1.6, -0.03, 12.4], 175, '#a9b0ae', r);
    hut(away, [5.2, -0.03, 12], 190, '#b0705a', r);
    const mat = placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }),
      base = mat.onBeforeCompile;
    mat.onBeforeCompile = (s, x) => {
      base.call(mat, s, x);
      s.fragmentShader = s.fragmentShader.replace(
        '#include <opaque_fragment>',
        'outgoingLight = mix(outgoingLight, vec3(.60,.52,.38), smoothstep(9., 60., vViewPosition.z) * .72);\n#include <opaque_fragment>',
      );
    };
    mat.customProgramCacheKey = () => 'place-far-bazar';
    const trees = new THREE.Mesh(away.merge(), mat);
    trees.frustumCulled = false;
    const dome = sky(
      u,
      open
        ? { top: '#6aa9c9', low: '#f0dfb4', glow: '#ffd68a', sun: new THREE.Vector3(-0.6, 0.55, 0.7), cloud: 0.7 }
        : { top: '#7f9fb0', low: '#e2cfab', glow: '#f0c288', sun: new THREE.Vector3(-0.6, 0.4, 0.7), cloud: 1 },
    );
    group.add(trees, dome, fields(u, { from: -75, to: 75, y: -0.07, near: '#64883a', far: '#949540', wet: '#cdb98c', haze: '#dcc79c' }));

    /* Sounds one can see: rings that leave their source and close round his head. */
    const each = high ? 4 : 3,
      hoop = ringDot(),
      rings = SOUNDS.flatMap((from) =>
        Array.from({ length: each }, () => {
          const q = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: hoop, color: from.color, transparent: true, opacity: 0, depthWrite: false }),
          );
          q.visible = false;
          q.renderOrder = 6;
          group.add(q);
          return q;
        }),
      );
    // The whisper: threads that begin nowhere and are as bright as any real sound.
    const threads = [0, 1, 2].map((i) => whisper(i));
    threads.forEach((q) => group.add(q));

    let heard = 0,
      hush = 0;
    const near: Record<string, number> = {},
      from = new THREE.Vector3(),
      ear = new THREE.Vector3(...HEAD);
    return {
      group,
      hero: 'hero',
      cast: open
        ? [
            { id: 'hero', who: 'badol', at: [0, 0, 0], turn: 0, pose: 'write' },
            { id: 'near', who: 'laboni', at: [0.64, 0, 0], turn: -8, pose: 'toRight' },
            { id: 'friend', who: 'sohel', at: [0.62, 0, SZ - 1], turn: 184, pose: 'sit' },
            { id: 'guest', who: 'imam', at: [1.34, 0, SZ - 1], turn: 176, pose: 'sit' },
            { id: 'seller', who: 'chacha', at: [SX + 0.55, 0, SZ + 0.12], turn: 180, pose: 'pour' },
            { id: 'buyer', who: 'khala', at: [2.75, 0, 0.12], turn: 172, pose: 'standing', extra: true },
          ]
        : [
            { id: 'hero', who: 'badol', at: [0, 0, 0], turn: 0, pose: 'gaze' },
            { id: 'near', who: 'laboni', at: [0.64, 0, 0], turn: -8, pose: 'toRight' },
            { id: 'mate', who: 'sohel', at: [-0.64, 0, 0], turn: 6, pose: 'phone' },
            { id: 'gone', who: 'sohel', at: [0.62, 0, SZ - 1], turn: 184, pose: 'sit' },
            { id: 'guest', who: 'tanvir', at: [1.34, 0, SZ - 1], turn: 176, pose: 'sit' },
            { id: 'seller', who: 'chacha', at: [SX + 0.55, 0, SZ + 0.12], turn: 180, pose: 'pour' },
            { id: 'buyer', who: 'khala', at: [2.75, 0, 0.12], turn: 172, pose: 'standing', extra: true },
          ],
      light: open
        ? { sun: '#ffe2b0', sunAt: [-2.6, 3.0, 2.8], sunPower: 4.0, sky: '#cadce2', ground: '#94794f', fill: 0.95 }
        : { sun: '#ffdcb0', sunAt: [-3.0, 2.5, 2.6], sunPower: 3.4, sky: '#bccdd6', ground: '#87714f', fill: 0.9 },
      shots: {
        wide: { target: [0.1, 1.12, -0.15], dir: [-0.55, 0.12, 1], radius: 1.3, fov: 48 },
        across: { target: [0.45, 0.95, 1.3], dir: [-1, 0.17, -0.14], radius: 1.6, fov: 50, tall: [0.4, 0.95, 0.9] },
        eyes: { target: [0.98, 1.1, SZ - 0.8], dir: [-0.36, 0.05, -1], radius: 1.0, fov: 56 },
        hero: { target: [0, 0.86, 0.06], dir: [-0.42, 0.06, 1], radius: 0.6, fov: 44 },
        face: { target: [0.01, 1.13, 0.06], dir: [0.46, 0.02, 1], radius: 0.24, fov: 34 },
        ear: { target: [-0.06, 1.16, 0.02], dir: [-0.86, 0.06, 0.62], radius: 0.34, fov: 38 },
        pair: { target: [0.3, 0.92, 0.05], dir: [-0.36, 0.06, 1], radius: 0.58, fov: 46 },
        near: { target: [0.62, 1.1, 0.05], dir: [-0.56, 0.03, 1], radius: 0.26, fov: 34 },
        mate: { target: [-0.32, 0.92, 0.05], dir: [0.4, 0.06, 1], radius: 0.6, fov: 46 },
        guests: { target: [1.0, 1.05, SZ - 0.95], dir: [-0.2, 0.05, -1], radius: 0.62, fov: 44 },
        table: { target: [-0.28, 0.88, 0.16], dir: [-0.3, 0.42, 1], radius: 0.86, fov: 44, tall: [-0.3, 0.98, 0.12] },
        hands: { target: [TABLE[0] + 0.12, 0.74, TABLE[2] - 0.04], dir: [-0.5, 0.75, 1], radius: 0.3, fov: 36 },
        shop: { target: [0, 1.4, -0.5], dir: [0.34, 0.08, 1], radius: 1.25, fov: 50 },
      },
      marks: {
        near: [0.64, 1.05, 0.08],
        medicine: [home.medicine![0], 0.72, home.medicine![2]],
        clock: home.clock!,
        tool: [home.tool![0], 0.7, home.tool![2]],
        phone: [home.phone![0], 0.7, home.phone![2]],
        tea: [TEA[0], 0.75, TEA[2]],
        kettle: [SX + 0.62, 1.1, SZ - 0.4],
        radio: [SX - 0.18, 0.87, SZ - 0.5],
        sounds: HEAD,
        whisper: [-0.16, 1.2, -0.02],
        lap: [0, 0.62, 0.28],
        feet: [0, 0.012, 0.42],
      } as Record<string, P3>,
      pull: PULL,
      update(time, dt, moving, stretch, s, still) {
        const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
          dim = 1 - u.uDim.value,
          T = moving ? time : 1.3;
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = time;
        far.scale.z = 1 + stretch * PULL;
        birds.forEach((b) => b.update(T));
        // Few sounds reach him at first; the further the people seem, the more of them press in at once.
        heard = to(heard, s.glow.includes('sounds') ? 1 : 0, 1.6);
        hush = to(hush, s.glow.includes('whisper') ? 1 : 0, 1.2);
        rings.forEach((q, n) => {
          const i = Math.floor(n / each),
            src = SOUNDS[i]!,
            on = heard * THREE.MathUtils.clamp(stretch * 4.4 + 1 - i, 0, 1) * dim;
          q.visible = on > 0.01;
          if (!q.visible) return;
          const c = (T * (0.16 + 0.08 * stretch) + (n % each) / each + i * 0.23) % 1,
            size = 0.1 + 0.36 * c;
          from.set(src.at[0], src.at[1], src.at[2] * (src.far ? far.scale.z : 1));
          q.position.copy(from).lerp(ear, c * 0.94);
          q.scale.set(size, size, 1);
          q.material.opacity = on * 0.72 * Math.sin(Math.PI * c) ** 0.7;
        });
        threads.forEach((q) => {
          const w = (q.material as THREE.ShaderMaterial).uniforms;
          q.visible = hush * dim > 0.01;
          w.uOn!.value = hush * dim;
          w.uT!.value = T;
        });
        if (!open) return;
        const asked = s.touch.length > 0,
          done = (n: string) => (near[n] = to(near[n] ?? 0, (asked ? !s.touch.includes(n) : stretch < 0.05) ? 1 : 0, 3));
        const arc = (x: number) => Math.sin(Math.PI * x),
          med = done('medicine'),
          tick = done('clock'),
          tool = done('tool'),
          call = done('phone'),
          cup = done('tea');
        things.medicine.position.y = home.medicine![1] + 0.05 * arc(med);
        things.medicine.rotation.x = 0.35 * med;
        things.clock.rotation.z = 0.16 * arc(tick) * Math.sin(T * 24);
        things.clock.position.y = home.clock![1] + 0.02 * arc(tick);
        things.tool.position.y = home.tool![1] + 0.12 * arc(tool);
        things.tool.rotation.y = 0.5 + 6.28 * tool;
        mending!.opacity = (0.08 + 0.85 * tool) * dim;
        things.phone.position.y = home.phone![1] + 0.05 * call;
        things.phone.rotation.x = 0.7 * call;
        customer!.opacity = (0.12 + 0.88 * call) * dim;
        steam.forEach((q, i) => {
          const c = (T * 0.32 + i / 3) % 1;
          q.position.set(TEA[0] + 0.012 * Math.sin(T + i * 2), TEA[1] + 0.09 + 0.16 * c, TEA[2]);
          q.scale.setScalar(0.03 + 0.07 * c);
          q.material.opacity = 0.4 * cup * Math.sin(Math.PI * c) * dim;
        });
        lampGlow!.material.opacity = 0.42 * dim;
        bulb!.material.opacity = dim;
      },
    };
  };
export const bazar = make(false);
export const meramat = make(true);

/** A soft ring: how a sound looks on its way. */
function ringDot() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!,
    q = g.createRadialGradient(64, 64, 34, 64, 64, 62);
  q.addColorStop(0, 'rgba(255,255,255,0)');
  q.addColorStop(0.55, 'rgba(255,255,255,.22)');
  q.addColorStop(0.78, 'rgba(255,255,255,.95)');
  q.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = q;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}
/** One thread of the whisper. It fades in from empty air behind him and ends at his ear; no words are ever shown. */
function whisper(i: number) {
  const turn = i * 2.1,
    path = new THREE.CatmullRomCurve3(
      Array.from({ length: 9 }, (_, j) => {
        const f = j / 8,
          a = turn + f * 7,
          w = 0.075 * (1 - f) + 0.006;
        return new THREE.Vector3(
          -0.44 + 0.355 * f + Math.cos(a) * w,
          1.34 - 0.19 * f + Math.sin(a) * w * 1.3,
          -0.2 + 0.2 * f + Math.sin(a * 0.7) * w,
        );
      }),
    );
  const q = new THREE.Mesh(
    new THREE.TubeGeometry(path, 72, 0.0055 - i * 0.0008, 6),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uOn: { value: 0 }, uT: { value: 0 }, uI: { value: i } },
      vertexShader:
        'uniform float uT, uI; varying float vF; void main(){ vF = uv.x; vec3 p = position + normal * .004 * sin(uv.x * 40. - uT * 5. + uI); p.y += .012 * sin(uv.x * 9. - uT * 1.7 + uI * 2.) * (1. - uv.x); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }',
      fragmentShader: `uniform float uOn, uT, uI; varying float vF; void main(){ float beat = .45 + .55 * sin(vF * 26. - uT * 5.2 + uI * 1.9) * sin(vF * 7. - uT * 1.3 + uI); gl_FragColor = vec4(mix(vec3(.62, .72, 1.), vec3(.84, .72, 1.), .5 + .5 * sin(uI * 2.)), uOn * smoothstep(0., .42, vF) * smoothstep(1., .94, vF) * (.35 + .65 * beat));
      #include <colorspace_fragment>
      }`,
    }),
  );
  q.visible = false;
  q.renderOrder = 7;
  q.frustumCulled = false;
  return q;
}
