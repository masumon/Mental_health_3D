import * as THREE from 'three';
import { Kit, mix, placeMaterial, seeded, smooth, type P3 } from '../kit';
import { sky } from './outside';
import type { PlaceMaker } from './types';

/** Back wall and the window in it. */
const WALL = -1.7,
  WX = 0.62,
  WY0 = 0.95,
  WY1 = 2.05,
  WIDE = 6,
  TALL = 6.2;
/** Half the way between the chairs when all is well, and how much of it silence adds. */
const NEAR = 0.52,
  FAR = 0.76;
const VOICE: P3 = [0, 1.02, 0.02],
  LAMP: P3 = [0, 2.28, -0.1],
  THIRD: P3 = [0, 0, -0.78],
  TABLE = 0.17,
  TZ = 0.68;
const DOTS = 36;

/**
 * Two chairs, face to face, and nobody in them. For the talks that belong to adults alone: what is heard is a voice,
 * what is seen is a light above a chair. The way between the chairs is the silence. Words set out as sparks and,
 * when the way is long, go out before they arrive.
 *
 * The stage needs a main person to lay a place around the anatomy, so one is cast and every scene sends him `away`.
 */
export const mukho: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(83),
    room = new Kit(high),
    k = new Kit(high),
    metal = new Kit(high).of('metal');
  const things = placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide }),
    glossy = placeMaterial(u, { roughness: 0.34, metalness: 0.3, grain: 0, side: THREE.DoubleSide });
  const mesh = (g: Kit, mat: THREE.Material, cast = true) => {
    const x = new THREE.Mesh(g.merge(), mat);
    x.castShadow = cast;
    x.receiveShadow = true;
    x.frustumCulled = false;
    return x;
  };
  const dots = softDot(),
    light = (color: string, size: number, at: P3) => {
      const s = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: dots, color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      s.scale.setScalar(size);
      s.position.set(...at);
      return s;
    };

  /* A quiet room at night. The wall is lit in the middle and loses itself to the sides. */
  const lime = (p: THREE.Vector3) =>
    mix('#6f8f85', '#5d7d76', 0.5 + 0.5 * Math.sin(p.x * 1.7 + Math.sin(p.y * 2.3)))
      .lerp(new THREE.Color('#2b3f42'), 0.86 * smooth(1.1, 4.6, Math.hypot(p.x, (p.y - 1.2) * 0.8)))
      .lerp(new THREE.Color('#7b4d3c'), 0.75 * smooth(0.36, 0.33, p.y));
  const wall = (x0: number, x1: number, y0: number, y1: number) =>
    room.add(new THREE.PlaneGeometry(x1 - x0, y1 - y0, Math.ceil((x1 - x0) * 6), Math.ceil((y1 - y0) * 6)), lime, {
      at: [(x0 + x1) / 2, (y0 + y1) / 2, WALL],
      of: 'plaster',
    });
  wall(-WIDE, -WX, 0, TALL);
  wall(WX, WIDE, 0, TALL);
  wall(-WX, WX, 0, WY0);
  wall(-WX, WX, WY1, TALL);
  room.add(
    new THREE.PlaneGeometry(WIDE * 2, 9, 60, 46).rotateX(-Math.PI / 2),
    (p) =>
      mix('#8a5f49', '#7a5140', 0.5 + 0.5 * Math.sin(p.x * 2.4) * Math.sin(p.z * 2.1)).lerp(
        new THREE.Color('#33302f'),
        0.85 * smooth(1.3, 4.4, Math.hypot(p.x, p.z)),
      ),
    { at: [0, -0.004, WALL + 4.5], of: 'floor' },
  );
  const WOOD = (p: THREE.Vector3) => mix('#6a452d', '#8e6240', 0.5 + 0.5 * Math.sin(p.y * 37 + Math.sin(p.x * 9) * 2));
  for (const s of [-1, 1])
    room
      .box([0.07, WY1 - WY0 + 0.14, 0.12], WOOD, { at: [s * (WX + 0.02), (WY0 + WY1) / 2, WALL + 0.02] })
      .box([WX * 2 + 0.2, 0.07, s < 0 ? 0.2 : 0.12], WOOD, { at: [0, s < 0 ? WY0 - 0.02 : WY1 + 0.02, WALL + (s < 0 ? 0.06 : 0.02)] });
  for (let i = 1; i < 9; i++) metal.rod([-WX + (i * WX * 2) / 9, WY0, WALL], [-WX + (i * WX * 2) / 9, WY1, WALL], 0.007, '#3a4446');
  metal.rod([-WX - 0.3, WY1 + 0.16, WALL + 0.12], [WX + 0.3, WY1 + 0.16, WALL + 0.12], 0.011, '#a98c5b');
  // A wedding garland on a nail, eight months dry.
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    room.ball(0.022 + r() * 0.007, mix('#c98b3c', '#8f5a32', r()).getStyle(), {
      at: [1.42 + Math.sin(a) * 0.115, 1.55 - Math.cos(a) * 0.23 - 0.03 * Math.cos(a) ** 2, WALL + 0.035],
      of: 'plain',
    });
  }
  metal.rod([1.42, 1.79, WALL], [1.42, 1.8, WALL + 0.05], 0.005, '#6d6a63');

  /* The mat under everything: rings, like something dropped in still water. */
  {
    const ring = new THREE.RingGeometry(0.001, 1.85, high ? 96 : 52, high ? 40 : 22).rotateX(-Math.PI / 2);
    room.add(
      ring,
      (p) => {
        const d = Math.hypot(p.x, p.z),
          n = Math.floor(d / 0.155),
          c = ['#d9c19a', '#a8543f', '#cbb088', '#3f6f6c'][n % 4]!;
        return mix(c, '#5f4636', 0.12 + 0.12 * Math.sin(Math.atan2(p.z, p.x) * 60 + n));
      },
      { at: [0, 0.006, 0], of: 'straw' },
    );
  }

  /* The low table with four things that shorten the way. */
  k.soft([1.42, 0.03, 0.38], 0.01, WOOD, { at: [0, TABLE - 0.015, TZ], of: 'wood' });
  for (const x of [-0.62, 0.62]) for (const z of [-0.13, 0.13]) k.rod([x, 0, TZ + z], [x, TABLE - 0.03, TZ + z], 0.022, '#6a452d');
  const at = (i: number): P3 => [-0.52 + i * 0.347, TABLE, TZ];
  // A clock laid on its back: nobody is counting.
  {
    const [x, y, z] = at(0);
    k.turned(
      [
        [0, 0],
        [0.1, 0],
        [0.108, 0.02],
        [0.1, 0.034],
        [0.09, 0.036],
        [0.088, 0.03],
        [0, 0.03],
      ],
      (p) => (Math.hypot(p.x - x, p.z - z) < 0.088 ? new THREE.Color('#f4ead2') : new THREE.Color('#b98a4a')),
      { at: [x, y, z], of: 'plain' },
      high ? 40 : 24,
    );
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 6.283;
      k.box([0.004, 0.002, i % 3 ? 0.01 : 0.018], '#4a3a30', {
        at: [x + Math.sin(a) * 0.074, y + 0.032, z + Math.cos(a) * 0.074],
        turn: [0, (i / 12) * 360, 0],
      });
    }
  }
  // Two cups of tea.
  const cups = [at(1)[0] - 0.062, at(1)[0] + 0.062];
  cups.forEach((x, i) => {
    const z = TZ + (i ? 0.045 : -0.035);
    k.turned(
      [
        [0, 0],
        [0.056, 0.002],
        [0.062, 0.01],
        [0.034, 0.008],
        [0.024, 0.012],
        [0.03, 0.03],
        [0.041, 0.07],
        [0.038, 0.07],
        [0.03, 0.056],
        [0, 0.056],
      ],
      (p) =>
        p.y > TABLE + 0.05 && Math.hypot(p.x - x, p.z - z) < 0.032
          ? new THREE.Color('#a5673a')
          : p.y > TABLE + 0.062
            ? new THREE.Color(i ? '#b7556a' : '#3f6f8c')
            : new THREE.Color('#efe7d6'),
      { at: [x, TABLE, z], of: 'plain' },
      high ? 32 : 18,
    );
    k.pipe(
      [
        [x + 0.038, TABLE + 0.058, z],
        [x + 0.06, TABLE + 0.048, z],
        [x + 0.034, TABLE + 0.026, z],
      ],
      0.004,
      '#efe7d6',
      10,
    );
  });
  // Two clay lamps. One alone is half an answer.
  const wicks = [at(2)[0] - 0.07, at(2)[0] + 0.07].map((x) => {
    k.turned(
      [
        [0, 0],
        [0.03, 0],
        [0.052, 0.022],
        [0.056, 0.032],
        [0.049, 0.032],
        [0.03, 0.014],
        [0, 0.012],
      ],
      (p) => mix('#b3643f', '#8f4a30', 0.5 + 0.5 * Math.sin(p.y * 160)),
      { at: [x, TABLE, TZ], of: 'mud' },
      high ? 28 : 16,
    );
    k.rod([x, TABLE + 0.014, TZ + 0.02], [x, TABLE + 0.036, TZ + 0.05], 0.004, '#efe4c8');
    return [x, TABLE + 0.055, TZ + 0.052] as P3;
  });
  // A doctor's paper under a stethoscope.
  {
    const [x, y, z] = at(3);
    k.box([0.15, 0.004, 0.21], '#f3efe2', { at: [x, y + 0.003, z], turn: [0, -8, 0], of: 'plain' });
    for (let i = 0; i < 5; i++)
      k.box([i ? 0.1 : 0.06, 0.001, 0.004], '#8b98a0', { at: [x + 0.008 * i * 0.3, y + 0.006, z - 0.07 + i * 0.03], turn: [0, -8, 0] });
    k.pipe(
      [
        [x - 0.03, y + 0.014, z + 0.06],
        [x + 0.06, y + 0.012, z + 0.08],
        [x + 0.075, y + 0.012, z],
        [x + 0.01, y + 0.013, z - 0.04],
        [x - 0.055, y + 0.014, z - 0.01],
        [x - 0.06, y + 0.014, z + 0.07],
      ],
      0.0055,
      '#2f4a55',
      34,
    );
    metal.turned(
      [
        [0, 0],
        [0.02, 0],
        [0.022, 0.008],
        [0.012, 0.012],
        [0, 0.012],
      ],
      '#c9ced0',
      { at: [x - 0.03, y + 0.008, z + 0.06] },
    );
  }
  group.add(mesh(room, things, false), mesh(k, things), mesh(metal, glossy));

  /* The chairs. His has a checked gamcha over its back, hers a rose scarf, the third a white coat. */
  const chair = (cushion: string, cloth: (p: THREE.Vector3) => THREE.Color, wide: number, front: number) => {
    const c = new Kit(high),
      g = new THREE.Group();
    for (const s of [-1, 1]) {
      c.rod([s * 0.225, 0, 0.2], [s * 0.225, 0.64, 0.19], 0.017, WOOD)
        .pipe(
          [
            [s * 0.21, 0, -0.25],
            [s * 0.215, 0.43, -0.2],
            [s * 0.21, 0.74, -0.23],
            [s * 0.2, 1.0, -0.3],
          ],
          0.017,
          WOOD,
          16,
        )
        .soft([0.052, 0.026, 0.46], 0.011, WOOD, { at: [s * 0.225, 0.65, -0.01], of: 'wood' });
      c.rod([s * 0.225, 0.2, 0.2], [s * 0.212, 0.2, -0.225], 0.01, WOOD).box([0.03, 0.045, 0.4], WOOD, { at: [s * 0.215, 0.4, 0] });
    }
    c.box([0.44, 0.045, 0.03], WOOD, { at: [0, 0.4, 0.195] })
      .box([0.42, 0.045, 0.03], WOOD, { at: [0, 0.4, -0.2] })
      .soft([0.44, 0.075, 0.026], 0.01, WOOD, { at: [0, 0.965, -0.292], turn: [-14, 0, 0], of: 'wood' });
    for (let i = 0; i < 6; i++) c.rod([-0.14 + i * 0.056, 0.43, -0.2], [-0.14 + i * 0.056, 0.94, -0.285], 0.008, WOOD);
    c.soft(
      [0.42, 0.02, 0.4],
      0.007,
      (p) => (Math.floor((p.x + 5) * 90) % 2 === Math.floor((p.z + 5) * 90) % 2 ? new THREE.Color('#d3b27c') : new THREE.Color('#ab8752')),
      { at: [0, 0.425, 0], of: 'straw' },
    ).soft([0.4, 0.05, 0.37], 0.022, cushion, { at: [0, 0.458, 0.005], of: 'cloth' });
    // The cloth goes over the top rail: a little to the front, longer behind.
    const rows: P3[][] = [];
    for (let i = 0; i <= 14; i++) {
      const q = i / 14,
        over = 0.35,
        d = q < over ? (over - q) / over : (q - over) / (1 - over),
        ahead = q < over,
        y = 1.022 - (ahead ? front : 0.62) * d ** 1.05;
      rows.push(
        Array.from({ length: 17 }, (_, j) => {
          const x = (j / 16 - 0.5) * wide;
          return [
            x,
            y - 0.012 * Math.sin(j * 0.9) * d,
            (ahead ? -0.262 + 0.075 * (1 - (y - 0.6) / 0.42) : -0.322 - 0.03 * d) +
              0.012 * Math.sin(j * 1.35 + (ahead ? 0 : 2)) * (0.3 + d),
          ] as P3;
        }),
      );
    }
    c.sheet(rows, cloth, { of: 'cloth' });
    g.add(mesh(c, things));
    group.add(g);
    return g;
  };
  const his = chair(
    '#3f6f8c',
    (p) =>
      (p.x + 5) % 0.07 < 0.012 || (p.y + 5) % 0.07 < 0.012
        ? new THREE.Color('#f0e6cf')
        : (p.x + 5) % 0.07 > 0.05
          ? new THREE.Color('#2f5a78')
          : new THREE.Color('#4f86a3'),
    0.3,
    0.34,
  );
  const hers = chair(
    '#a84c5f',
    (p) => (p.y < 0.62 && p.y > 0.585 ? new THREE.Color('#e6bd62') : mix('#c9687c', '#b04c62', 0.5 + 0.5 * Math.sin(p.x * 44))),
    0.36,
    0.45,
  );
  const third = chair('#8b9a92', (p) => (Math.abs(p.x) < 0.004 ? new THREE.Color('#cfd3cd') : new THREE.Color('#f1f0ea')), 0.4, 0.3);
  third.position.set(...THIRD);
  third.visible = false;
  const hisLight = light('#a9d2ef', 0.75, VOICE),
    herLight = light('#ffb7a6', 0.75, VOICE),
    thirdLight = light('#f6efda', 0.7, VOICE);
  his.add(hisLight);
  hers.add(herLight);
  third.add(thirdLight);

  /* Bottles without a name on them, as a man on the pavement sells. They stand in the way between the two. */
  const cure = new THREE.Group(),
    ck = new Kit(high);
  for (const [i, [x, z, h, c]] of (
    [
      [-0.15, 0.02, 0.17, '#7a4a24'],
      [-0.04, -0.06, 0.21, '#54361f'],
      [0.08, 0.0, 0.15, '#3f5a35'],
      [0.18, 0.05, 0.12, '#7a4a24'],
    ] as const
  ).entries()) {
    ck.turned(
      [
        [0, 0],
        [0.034, 0],
        [0.036, h * 0.62],
        [0.014, h * 0.78],
        [0.014, h * 0.9],
        [0.018, h * 0.9],
        [0.018, h],
        [0, h],
      ],
      (p) => (p.y > h * 0.89 ? new THREE.Color('#c8443a') : mix(c, '#1f1712', 0.35 + 0.25 * Math.sin(p.y * 70 + i))),
      { at: [x, 0, z], of: 'plain' },
      high ? 26 : 16,
    );
  }
  for (let i = 0; i < 5; i++)
    ck.soft([0.052, 0.008, 0.038], 0.003, i % 2 ? '#e6d9b8' : '#d8c79d', {
      at: [-0.13 + i * 0.066, 0.005 + (i % 2) * 0.004, 0.125 + (i % 3) * 0.02],
      turn: [0, i * 37, 0],
      of: 'plain',
    });
  cure.add(mesh(ck, glossy));
  cure.position.set(0, 0.008, 0.16);
  cure.visible = false;
  group.add(cure);

  /* Across the road: a hoarding that shouts at men all night. No word on it can be read, only its bulbs and its colours. */
  const sign = new THREE.Group(),
    hk = new Kit(high),
    SZ = WALL - 3.4;
  hk.box(
    [2.5, 1.5, 0.05],
    (p) => {
      const a = Math.atan2(p.y, p.x),
        d = Math.hypot(p.x, p.y * 1.3);
      return d < 0.3 ? new THREE.Color('#ffe9a8') : Math.sin(a * 14) > 0 ? new THREE.Color('#e23b2e') : new THREE.Color('#f2b632');
    },
    { of: 'plain' },
  );
  hk.add(
    new THREE.CircleGeometry(0.62, high ? 56 : 32),
    (p) => (Math.hypot(p.x, p.y) > 0.5 ? new THREE.Color('#7d1420') : new THREE.Color('#ffe9a8')),
    { at: [0, 0, 0.03], of: 'plain' },
  )
    .box([0.13, 0.5, 0.02], '#b3202a', { at: [0, 0.1, 0.045], of: 'plain' })
    .ball(0.075, '#b3202a', { at: [0, -0.3, 0.04], of: 'plain' });
  for (const x of [-0.95, 0.95]) hk.rod([x, -3, -0.06], [x, 0.75, -0.06], 0.04, '#3a3f42');
  const face = new THREE.Mesh(hk.merge(), new THREE.MeshBasicMaterial({ vertexColors: true }));
  face.frustumCulled = false;
  sign.add(face);
  sign.position.set(0.1, 1.62, SZ);
  const bulbs = Array.from({ length: 26 }, (_, i) => {
    const q = (i / 26) * 8,
      s = q < 2.5 ? [-1.25 + q, 0.75] : q < 4 ? [1.25, 0.75 - (q - 2.5)] : q < 6.5 ? [1.25 - (q - 4), -0.75] : [-1.25, -0.75 + (q - 6.5)],
      b = light('#fff0b8', 0.2, [s[0]!, s[1]!, 0.06]);
    sign.add(b);
    return b;
  });
  const shout = light('#ff5a3c', 2.6, [0, 1.5, WALL + 0.25]);
  sign.visible = false;
  group.add(sign, shout);

  /* What moves: curtains, the lamp on its cord, steam, two flames, sparks and dust in the light. */
  const drape = (s: number) => {
    const c = new Kit(high),
      rows: P3[][] = [];
    for (let i = 0; i <= 12; i++)
      rows.push(
        Array.from({ length: 19 }, (_, j) => [s * (j / 18) * 0.44, -(i / 12) * 1.42, 0.035 * Math.sin(j * 1.25) * (0.5 + i / 24)] as P3),
      );
    c.sheet(
      rows,
      (p) =>
        mix('#d9c7a0', '#b99f74', 0.5 + 0.5 * Math.sin(p.x * 46)).lerp(new THREE.Color('#a8543f'), p.y < -1.3 && p.y > -1.36 ? 0.8 : 0),
      { of: 'cloth' },
    );
    const o = mesh(c, things);
    o.position.set(-s * (WX + 0.2), WY1 + 0.16, WALL + 0.12);
    group.add(o);
    return o;
  };
  const drapes = [drape(1), drape(-1)];
  const cord = new THREE.Group(),
    lk = new Kit(high);
  lk.rod([0, 0, 0], [0, -2.2, 0], 0.005, '#2f2a27');
  const cane = new Kit(high);
  cane.turned(
    [
      [0.05, 0.12],
      [0.16, 0.06],
      [0.22, -0.05],
      [0.215, -0.05],
      [0.155, 0.055],
      [0.05, 0.115],
    ],
    (p) => (Math.sin(Math.atan2(p.z, p.x) * 34) * Math.sin(p.y * 150) > 0 ? new THREE.Color('#d9b06c') : new THREE.Color('#9c7238')),
    { at: [0, -2.2, 0], of: 'straw' },
    high ? 48 : 26,
  );
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 18, 12), new THREE.MeshBasicMaterial({ color: '#ffe2ae' }));
  bulb.position.y = -2.21;
  const halo = light('#ffc67e', 1.5, [0, -2.22, 0.02]);
  cord.add(mesh(lk, things, false), mesh(cane, things, false), bulb, halo);
  cord.position.set(LAMP[0], LAMP[1] + 2.2, LAMP[2]);
  group.add(cord);
  const pool = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 4.4).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      map: dots,
      color: '#ffb768',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  pool.position.y = 0.014;
  pool.renderOrder = 2;
  group.add(pool);
  const flames = wicks.map((p) => {
    const f = light('#ffc163', 0.1, p),
      core = light('#fff2cf', 0.032, p);
    f.scale.set(0.1, 0.15, 1);
    core.scale.set(0.024, 0.046, 1);
    group.add(f, core);
    return { f, core, on: 0 };
  });
  const steam = cups.flatMap((x, i) =>
    [0, 1, 2].map((j) => {
      const s = light('#dfe8ea', 0.06, [x, TABLE + 0.09, TZ]);
      s.userData = { x, z: TZ + (i ? 0.045 : -0.035), o: i * 0.4 + j / 3 };
      group.add(s);
      return s;
    }),
  );
  const cloud = (n: number, size: number) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const p = new THREE.Points(
      g,
      new THREE.PointsMaterial({
        map: dots,
        size,
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    p.frustumCulled = false;
    p.renderOrder = 4;
    group.add(p);
    return p;
  };
  const words = cloud(DOTS, 0.075),
    dust = cloud(high ? 60 : 28, 0.02),
    motes = Array.from({ length: high ? 60 : 28 }, () => [(r() - 0.5) * 2.6, 0.3 + r() * 1.7, -0.7 + r() * 1.5, r() * 6.28] as const);
  const HIS = new THREE.Color('#a9d2ef'),
    HER = new THREE.Color('#ffb7a6'),
    DUST = new THREE.Color('#ffd9a0'),
    one = new THREE.Color();
  const dome = sky(u, { top: '#0f1c38', low: '#3b4f74', glow: '#8ea6cf', sun: new THREE.Vector3(0.12, 0.2, -1), cloud: 0.55 });
  group.add(dome);

  const lit = { his: 0, hers: 0, third: 0, link: 0, come: 0, cure: 0, sign: 0 };
  return {
    group,
    hero: 'hero',
    cast: [{ id: 'hero', who: 'arif', at: [0, 0, 0], turn: 0, pose: 'sit' }],
    light: { sun: '#ffce93', sunAt: [0.7, 3.1, 1.7], sunPower: 2.7, sky: '#93a9b5', ground: '#74523f', fill: 0.86, air: 0.5 },
    shots: {
      wide: { target: [0, 0.86, -0.1], dir: [0.06, 0.1, 1], radius: 1.95, fov: 48 },
      his: { target: [-0.95, 0.78, 0], dir: [0.34, 0.1, 1], radius: 0.8, fov: 42 },
      hers: { target: [0.95, 0.78, 0], dir: [-0.34, 0.1, 1], radius: 0.8, fov: 42 },
      gap: { target: [0, 0.5, 0], dir: [0, 0.34, 1], radius: 1.75, fov: 48 },
      close: { target: [0, 0.8, 0], dir: [-0.12, 0.1, 1], radius: 1.08, fov: 44 },
      bottles: { target: [0, 0.14, 0.18], dir: [0.12, 0.42, 1], radius: 0.36, fov: 38 },
      lamps: { target: [0.174, 0.21, 0.7], dir: [0.1, 0.4, 1], radius: 0.24, fov: 36 },
      table: { target: [0, 0.24, 0.62], dir: [0, 0.62, 1], radius: 0.82, fov: 42 },
      touch: { target: [0, 0.5, 0.25], dir: [0, 0.42, 1], radius: 1.72, fov: 48, tall: [0, 0.4, 0.3] },
      three: { target: [0, 0.8, -0.3], dir: [0.05, 0.16, 1], radius: 1.5, fov: 46 },
      window: { target: [0, 1.5, -1.6], dir: [0.12, -0.02, 1], radius: 0.86, fov: 42 },
    },
    marks: {
      clock: [at(0)[0], TABLE + 0.06, TZ],
      cups: [at(1)[0], TABLE + 0.08, TZ],
      lamps: [at(2)[0], TABLE + 0.07, TZ + 0.04],
      file: [at(3)[0], TABLE + 0.04, TZ],
      onelamp: [wicks[0]![0], wicks[0]![1], wicks[0]![2]],
      bottle: [0, 0.14, 0.18],
      third: [0, 1.0, THIRD[2]],
      sign: [0, 1.6, WALL + 0.05],
      window: [0, 1.5, WALL + 0.05],
      feet: [0, 0.012, 0.2],
    },
    update(t, dt, moving, stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = (1 - u.uDim.value) ** 2,
        mood = u.uMood.value,
        T = moving ? t : 1.6;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      // Silence pushes the chairs apart and turns them away; talk brings them round.
      const x = NEAR + FAR * stretch,
        turn = ((56 - 78 * stretch) * Math.PI) / 180;
      his.position.set(-x, 0, 0.02);
      his.rotation.y = turn;
      hers.position.set(x, 0, 0.02);
      hers.rotation.y = -turn;
      // Whoever speaks is a light above a chair. It breathes, and it is never quite out.
      lit.his = to(lit.his, s.talk === 'hero' ? 1 : 0, 5);
      lit.hers = to(lit.hers, s.talk === 'near' ? 1 : 0, 5);
      lit.third = to(lit.third, s.talk === 'doctor' ? 1 : 0, 5);
      const say = moving ? 1 + 0.1 * Math.sin(t * 5.1) + 0.06 * Math.sin(t * 11.3) : 1,
        breathe = 1 + 0.12 * Math.sin(T * 1.3);
      const show = (o: THREE.Sprite, v: number, a: number) => {
        o.material.opacity = (0.16 * breathe * (1 - 0.4 * mood) + 0.6 * v * say) * a * dim;
        o.scale.setScalar(0.62 + 0.3 * v * say);
      };
      lit.come = to(lit.come, s.glow.includes('third') || s.talk === 'doctor' ? 1 : 0, 3);
      third.visible = lit.come > 0.01;
      third.scale.setScalar(Math.max(0.001, smooth(0, 1, lit.come)));
      show(hisLight, lit.his, 1);
      show(herLight, lit.hers, 1);
      show(thirdLight, lit.third, lit.come);
      lit.cure = to(lit.cure, s.glow.includes('bottle') ? 1 : 0, 4);
      cure.visible = lit.cure > 0.01;
      cure.scale.setScalar(Math.max(0.001, smooth(0, 1, lit.cure)));

      // The hoarding's light comes in through the window and colours the room.
      lit.sign = to(lit.sign, s.glow.includes('sign') ? 1 : 0, 3);
      sign.visible = lit.sign > 0.01;
      face.material.color.setScalar(lit.sign * (0.72 + (moving ? 0.1 * Math.sin(t * 1.9) : 0)) * dim);
      bulbs.forEach((b, i) => {
        b.material.opacity = lit.sign * (0.28 + 0.6 * (0.5 + 0.5 * Math.sin(i * 0.97 - T * 2.2))) * dim;
      });
      shout.material.opacity = lit.sign * (0.26 + 0.05 * Math.sin(T * 1.9)) * dim;

      // Words on their way. From him, from her, or, in a good silence, both ways at once.
      lit.link = to(lit.link, s.glow.includes('together') ? 1 : 0, 2);
      {
        const p = words.geometry.attributes.position as THREE.BufferAttribute,
          c = words.geometry.attributes.color as THREE.BufferAttribute,
          reach = 1 - 0.6 * stretch;
        for (let i = 0; i < DOTS; i++) {
          const mine = i % 2 === 0,
            q = (i / DOTS + T * 0.11) % 1,
            a = mine ? q : 1 - q,
            side = mine ? lit.his : lit.hers;
          p.setXYZ(
            i,
            -x + 2 * x * a,
            VOICE[1] + 0.16 * Math.sin(Math.PI * a) + 0.03 * Math.sin(i * 2.7 + T),
            0.12 + 0.05 * Math.sin(i * 1.9 + T * 0.8),
          );
          const on = smooth(0.02, 0.14, q) * smooth(reach, reach - 0.16, q) * (0.85 * side + 0.4 * lit.link + 0.14 * (1 - stretch)) * dim;
          one.copy(mine ? HIS : HER).multiplyScalar(Math.min(1, on));
          c.setXYZ(i, one.r, one.g, one.b);
        }
        p.needsUpdate = c.needsUpdate = true;
      }
      {
        const p = dust.geometry.attributes.position as THREE.BufferAttribute,
          c = dust.geometry.attributes.color as THREE.BufferAttribute;
        motes.forEach(([mx, my, mz, o], i) => {
          p.setXYZ(i, mx + 0.12 * Math.sin(T * 0.21 + o), my + 0.1 * Math.sin(T * 0.17 + o * 2), mz + 0.1 * Math.cos(T * 0.19 + o));
          one.copy(DUST).multiplyScalar((0.22 + 0.16 * Math.sin(T * 0.6 + o * 3)) * dim * (1 - 0.5 * mood));
          c.setXYZ(i, one.r, one.g, one.b);
        });
        p.needsUpdate = c.needsUpdate = true;
      }

      const lamp = (1 - 0.45 * mood) * dim;
      halo.material.opacity = 0.5 * lamp;
      pool.material.opacity = 0.2 * lamp;
      bulb.material.color.set('#ffe2ae').multiplyScalar(0.25 + 0.75 * lamp);
      cord.rotation.z = moving ? 0.012 * Math.sin(t * 0.8) : 0;
      cord.rotation.x = moving ? 0.008 * Math.sin(t * 0.63 + 1) : 0;
      drapes.forEach((o, i) => {
        o.rotation.x = 0.025 + 0.02 * Math.sin(T * 0.7 + i * 1.4);
        o.rotation.y = (i ? -1 : 1) * 0.02 * Math.sin(T * 0.5 + i);
      });
      flames.forEach((f, i) => {
        f.on = to(
          f.on,
          s.glow.includes('lamps') ||
            (s.touch.length ? !s.touch.includes('lamps') : stretch < 0.05) ||
            (i === 0 && s.glow.includes('onelamp'))
            ? 1
            : 0,
          4,
        );
        const w = 1 + (moving ? 0.1 * Math.sin(t * 9 + i * 2) + 0.06 * Math.sin(t * 17 + i) : 0);
        f.f.material.opacity = 0.75 * f.on * w * dim;
        f.core.material.opacity = f.on * dim;
        f.f.scale.set(0.1, 0.15 * w, 1);
      });
      steam.forEach((o) => {
        const q = (T * 0.16 + (o.userData.o as number)) % 1;
        o.position.set((o.userData.x as number) + 0.014 * Math.sin(q * 6 + T), TABLE + 0.07 + q * 0.16, o.userData.z as number);
        o.scale.setScalar(0.04 + 0.05 * q);
        o.material.opacity = 0.16 * Math.sin(Math.PI * q) * dim;
      });
    },
  };
};

function softDot() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!,
    q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  q.addColorStop(0, 'rgba(255,255,255,.95)');
  q.addColorStop(0.3, 'rgba(255,255,255,.4)');
  q.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = q;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
