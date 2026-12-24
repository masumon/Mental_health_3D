import * as THREE from 'three';
import { Kit, mix, placeMaterial, seeded, smooth, type P3 } from '../kit';
import { city } from './city';
import { sky } from './outside';
import type { PlaceMaker } from './types';

/** Back wall and the window in it; the hub of the wheel, its reach, and where the lowest cabin hangs. */
const WALL = -1.9,
  WX = 1.2,
  WY0 = 0.92,
  WY1 = 2.36,
  WIDE = 6,
  TALL = 6.2;
const HUB: P3 = [0, 1.22, -0.35],
  REACH = 0.62,
  W = 0.36,
  H = 0.3,
  D = 0.28,
  LOW = HUB[1] - REACH - 0.03 - H / 2;
const BENCH = 0.17,
  BZ = 0.68,
  TAU = Math.PI * 2;
/** The four rooms in the order he passes through them. The names are what a lesson lights up; they are not marks, for they move. */
const ROOMS = ['alone', 'watch', 'ease', 'shame'] as const;

/**
 * A wooden fair wheel in a mess room at night, with a tiny room in each of its four cabins: alone, watching, a little
 * ease, shame, and alone again. For adults only, so nobody is seen, and the phone shows us nothing but its back.
 * `stretch` is how heavy the shame is: the heavier it is, the faster the wheel turns. `glow: ['open']` lets a small plank
 * down from the lowest cabin.
 *
 * The stage needs a main person to lay a place around the anatomy, so one is cast and every scene sends him `away`.
 */
export const chokro: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(61),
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
  const WOOD = (p: THREE.Vector3) => mix('#6a452d', '#8e6240', 0.5 + 0.5 * Math.sin(p.y * 37 + Math.sin(p.x * 9) * 2));

  /* The mess at two in the night. The wall loses itself to the sides; the window is wide and the town is still awake in it. */
  const lime = (p: THREE.Vector3) =>
    mix('#5f7488', '#516579', 0.5 + 0.5 * Math.sin(p.x * 1.7 + Math.sin(p.y * 2.3)))
      .lerp(new THREE.Color('#232c3d'), 0.86 * smooth(1.2, 4.6, Math.hypot(p.x, (p.y - 1.3) * 0.8)))
      .lerp(new THREE.Color('#3b4a5c'), 0.75 * smooth(0.36, 0.33, p.y));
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
      mix('#6f6a68', '#5f5b5c', 0.5 + 0.5 * Math.sin(p.x * 2.4) * Math.sin(p.z * 2.1)).lerp(
        new THREE.Color('#25282f'),
        0.85 * smooth(1.3, 4.4, Math.hypot(p.x, p.z)),
      ),
    { at: [0, -0.004, WALL + 4.5], of: 'floor' },
  );
  for (const s of [-1, 1])
    room
      .box([0.07, WY1 - WY0 + 0.14, 0.12], WOOD, { at: [s * (WX + 0.02), (WY0 + WY1) / 2, WALL + 0.02] })
      .box([WX * 2 + 0.2, 0.07, s < 0 ? 0.2 : 0.12], WOOD, { at: [0, s < 0 ? WY0 - 0.02 : WY1 + 0.02, WALL + (s < 0 ? 0.06 : 0.02)] });
  for (let i = 1; i < 14; i++) metal.rod([-WX + (i * WX * 2) / 14, WY0, WALL], [-WX + (i * WX * 2) / 14, WY1, WALL], 0.006, '#39424c');
  metal.rod([-WX, (WY0 + WY1) / 2, WALL], [WX, (WY0 + WY1) / 2, WALL], 0.008, '#39424c');
  // A shirt on a nail, as in any shared room.
  {
    const rows: P3[][] = [];
    for (let i = 0; i <= 10; i++)
      rows.push(
        Array.from(
          { length: 13 },
          (_, j) =>
            [
              -1.72 + (j / 12 - 0.5) * 0.42 * (0.35 + 0.65 * smooth(0, 3, i)),
              1.86 - (i / 10) * 0.72,
              WALL + 0.05 + 0.022 * Math.sin(j * 1.4) * (0.4 + i / 12),
            ] as P3,
        ),
      );
    room.sheet(rows, (p) => mix('#8fa6b8', '#7c94a8', 0.5 + 0.5 * Math.sin(p.x * 60)), { of: 'cloth' });
    metal.rod([-1.72, 1.87, WALL], [-1.72, 1.88, WALL + 0.07], 0.006, '#8d8f8c');
  }

  /* The stand: two frames like the letter A, one behind the wheel and one before it. */
  for (const z of [-0.29, 0.29]) {
    for (const s of [-1, 1]) k.rod([s * 0.6, 0.03, HUB[2] + z], [s * 0.03, HUB[1] + 0.03, HUB[2] + z], 0.026, WOOD, 0.021);
    k.box([1.42, 0.06, 0.07], WOOD, { at: [0, 0.03, HUB[2] + z], of: 'wood' });
  }
  for (const s of [-1, 1]) k.box([0.07, 0.05, 0.66], WOOD, { at: [s * 0.6, 0.03, HUB[2]], of: 'wood' });
  metal.rod([0, HUB[1], HUB[2] - 0.34], [0, HUB[1], HUB[2] + 0.34], 0.018, '#a8adb0');

  /* Two cane stools beside the wheel. Whoever speaks to him from outside is a light above one of them. */
  for (const x of [-1.12, 1.12]) {
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU,
        b = a + 1.1;
      k.rod(
        [x + Math.cos(a) * 0.17, 0.02, 0.05 + Math.sin(a) * 0.17],
        [x + Math.cos(b) * 0.17, 0.36, 0.05 + Math.sin(b) * 0.17],
        0.007,
        '#c79a58',
      );
    }
    for (const y of [0.02, 0.19, 0.36]) k.ring(y === 0.19 ? 0.15 : 0.175, 0.011, '#a87c42', { at: [x, y, 0.05], turn: [90, 0, 0] });
    k.turned(
      [
        [0, 0.365],
        [0.168, 0.365],
        [0.178, 0.378],
        [0.16, 0.392],
        [0, 0.386],
      ],
      (p) =>
        Math.sin(Math.atan2(p.z - 0.05, p.x - x) * 22) > 0 ? new THREE.Color(x > 0 ? '#c05b45' : '#4f8a86') : new THREE.Color('#e0c287'),
      { at: [x, 0, 0.05], of: 'straw' },
      high ? 44 : 24,
    );
  }

  /* The low bench and four small things that slow the wheel. */
  k.soft([1.42, 0.03, 0.38], 0.01, WOOD, { at: [0, BENCH - 0.015, BZ], of: 'wood' });
  for (const x of [-0.62, 0.62]) for (const z of [-0.13, 0.13]) k.rod([x, 0, BZ + z], [x, BENCH - 0.03, BZ + z], 0.022, '#6a452d');
  const at = (i: number): P3 => [-0.52 + i * 0.347, BENCH, BZ];
  // A notebook, open, with a clock drawn on one page: when does it come?
  {
    const [x, y, z] = at(0);
    k.box([0.24, 0.012, 0.17], '#7a2f35', { at: [x, y + 0.006, z], of: 'cloth' });
    for (const s of [-1, 1])
      k.box([0.112, 0.008, 0.156], '#f3ecd8', { at: [x + s * 0.057, y + 0.016, z], turn: [0, 0, s * -3], of: 'plain' });
    for (let i = 0; i < 5; i++) k.box([0.08, 0.001, 0.003], '#9aa6ae', { at: [x + 0.057, y + 0.022, z - 0.05 + i * 0.024], of: 'plain' });
    k.ring(0.032, 0.0018, '#48525c', { at: [x - 0.057, y + 0.022, z - 0.02], turn: [90, 0, 0] })
      .rod([x - 0.057, y + 0.023, z - 0.02], [x - 0.057, y + 0.023, z - 0.044], 0.0015, '#48525c')
      .rod([x - 0.057, y + 0.023, z - 0.02], [x - 0.04, y + 0.023, z - 0.012], 0.0015, '#48525c');
  }
  // A lidded basket for the phone's night.
  const bx = at(1)[0];
  k.turned(
    [
      [0, 0],
      [0.08, 0],
      [0.098, 0.05],
      [0.104, 0.1],
      [0.097, 0.1],
      [0.09, 0.05],
      [0.073, 0.008],
      [0, 0.008],
    ],
    (p) =>
      Math.sin(Math.atan2(p.z - BZ, p.x - bx) * 26) * Math.sin(p.y * 190) > 0 ? new THREE.Color('#d6ab66') : new THREE.Color('#94703a'),
    { at: [bx, BENCH, BZ], of: 'straw' },
    high ? 48 : 26,
  );
  // The pot for a seedling.
  const sx = at(3)[0];
  k.turned(
    [
      [0, 0],
      [0.05, 0],
      [0.072, 0.085],
      [0.082, 0.085],
      [0.082, 0.105],
      [0.068, 0.105],
      [0.064, 0.09],
      [0, 0.09],
    ],
    (p) =>
      Math.hypot(p.x - sx, p.z - BZ) < 0.063 && p.y > BENCH + 0.08
        ? new THREE.Color('#43301f')
        : mix('#b3643f', '#96502f', 0.5 + 0.5 * Math.sin(p.y * 130)),
    { at: [sx, BENCH, BZ], of: 'mud' },
    high ? 32 : 18,
  );
  group.add(mesh(room, things, false), mesh(k, things), mesh(metal, glossy));

  const pencil = new THREE.Group(),
    pk = new Kit(high);
  pk.rod([-0.05, 0, 0], [0.05, 0, 0], 0.0042, '#d9a13c').rod([0.05, 0, 0], [0.062, 0, 0], 0.0042, '#e9cfa2', 0.001);
  pencil.add(mesh(pk, things));
  group.add(pencil);
  const phone = new THREE.Group(),
    fk = new Kit(high);
  fk.soft([0.062, 0.122, 0.009], 0.004, '#28303a', { of: 'plain' })
    .ball(0.0055, '#11151b', { at: [-0.017, 0.045, 0.005] })
    .ball(0.0055, '#11151b', { at: [-0.004, 0.045, 0.005] });
  phone.add(mesh(fk, glossy));
  group.add(phone);
  const cloth = new THREE.Group(),
    ck = new Kit(high);
  ck.turned(
    [
      [0, 0.03],
      [0.06, 0.027],
      [0.104, 0.008],
      [0.116, -0.026],
      [0.112, -0.028],
      [0.1, 0.004],
      [0, 0.026],
    ],
    (p) =>
      Math.sin(Math.atan2(p.z, p.x) * 12) > 0.75 || Math.hypot(p.x, p.z) > 0.106 ? new THREE.Color('#e6bd62') : new THREE.Color('#a8543f'),
    { of: 'cloth' },
    high ? 40 : 22,
  );
  cloth.add(mesh(ck, things));
  group.add(cloth);
  const ball = new THREE.Group(),
    gk = new Kit(high),
    patch = [
      [0, 1, 0.618],
      [0, -1, 0.618],
      [0, 1, -0.618],
      [0, -1, -0.618],
      [1, 0.618, 0],
      [-1, 0.618, 0],
      [1, -0.618, 0],
      [-1, -0.618, 0],
      [0.618, 0, 1],
      [0.618, 0, -1],
      [-0.618, 0, 1],
      [-0.618, 0, -1],
    ].map(([a, b, c]) => new THREE.Vector3(a, b, c).normalize());
  gk.add(
    new THREE.IcosahedronGeometry(0.074, high ? 14 : 7),
    (p) => {
      const n = p.clone().normalize(),
        near = Math.max(...patch.map((q) => q.dot(n)));
      return near > 0.935 ? new THREE.Color('#2b3140') : near > 0.92 ? new THREE.Color('#9a9c9c') : new THREE.Color('#eceae0');
    },
    { of: 'plain' },
  );
  ball.add(mesh(gk, things));
  group.add(ball);
  const plant = new THREE.Group(),
    vk = new Kit(high);
  vk.pipe(
    [
      [0, 0, 0],
      [0.004, 0.04, 0.002],
      [-0.002, 0.085, 0],
    ],
    0.0035,
    '#6f9a45',
    10,
  );
  for (const [i, y] of [0.03, 0.05, 0.07, 0.085, 0.088].entries())
    vk.ball(0.02, mix('#7fb04f', '#4f8a3f', i / 5).getStyle(), {
      at: [Math.cos(i * 2.4) * 0.024, y + 0.006, Math.sin(i * 2.4) * 0.024],
      turn: [0, (-i * 2.4 * 180) / Math.PI, 24],
      scale: [1.25, 0.2, 0.62],
      of: 'leaf',
    });
  plant.add(mesh(vk, things));
  plant.position.set(sx, BENCH + 0.088, BZ);
  group.add(plant);

  /* The wheel itself. All its spokes are behind the cabins, but for four thin ones between them, so nothing crosses an open door. */
  const wheel = new THREE.Group(),
    wk = new Kit(high);
  wheel.position.set(...HUB);
  const paint = ['#4f8a86', '#d9a441', '#b9553f', '#e6d8b6'],
    rim = (p: THREE.Vector3) => new THREE.Color(paint[Math.floor(((Math.atan2(p.y, p.x) + TAU) / TAU) * 16) % 4]!);
  for (const z of [-0.2, 0.2])
    wk.add(new THREE.TorusGeometry(REACH, 0.015, high ? 8 : 5, high ? 72 : 40), rim, { at: [0, 0, z], of: 'wood' }).turned(
      [
        [0, -0.02],
        [0.075, -0.02],
        [0.085, 0],
        [0.075, 0.02],
        [0, 0.02],
      ],
      '#b9553f',
      { at: [0, 0, z], turn: [90, 0, 0], of: 'wood' },
      high ? 28 : 16,
    );
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    wk.rod([0, 0, -0.2], [Math.cos(a) * REACH, Math.sin(a) * REACH, -0.2], 0.012, WOOD);
    if (i % 2) wk.rod([0, 0, 0.2], [Math.cos(a) * REACH, Math.sin(a) * REACH, 0.2], 0.011, WOOD);
    else wk.rod([Math.cos(a) * REACH, Math.sin(a) * REACH, -0.22], [Math.cos(a) * REACH, Math.sin(a) * REACH, 0.22], 0.009, '#a8adb0');
  }
  wheel.add(mesh(wk, things));
  group.add(wheel);

  /* Four tiny rooms. Each hangs from its own bar and stays upright. */
  const look = [
    ['#4a6f96', '#7fa9d6', '#8fbdf0'],
    ['#3c5a63', '#9fe0ee', '#bff2ff'],
    ['#b98346', '#ffcf86', '#ffc672'],
    ['#5b2833', '#a34a58', '#c4596a'],
  ] as const;
  const cabins = look.map(([shell, back, glow], i) => {
    const g = new THREE.Group(),
      c = new Kit(high),
      x = W / 2,
      z = D / 2,
      y0 = -0.03 - H,
      top = -0.03,
      own = (p: THREE.Vector3) => mix(shell, '#1d222c', 0.18 + 0.12 * Math.sin(p.y * 90));
    c.box([W, 0.014, D], WOOD, { at: [0, y0 + 0.007, 0], of: 'wood' }).box([W + 0.03, 0.05, 0.012], paint[i]!, {
      at: [0, y0 + 0.012, z + 0.006],
      of: 'wood',
    });
    for (const s of [-1, 1])
      c.box([0.012, H, D], own, { at: [s * (x - 0.006), (y0 + top) / 2, 0], of: 'wood' })
        .rod([s * (x - 0.004), y0, z], [s * (x - 0.004), top, z], 0.009, paint[i]!)
        .box([x * 1.12, 0.012, D + 0.05], paint[(i + 1) % 4]!, { at: [s * x * 0.5, top + 0.018, 0], turn: [0, 0, s * -15], of: 'wood' });
    for (let j = 0; j < 9; j++) c.ball(0.008, j % 2 ? '#e6d8b6' : '#d9a441', { at: [(j / 8 - 0.5) * W, y0 + 0.012, z + 0.014] });
    for (const s of [-1, 1]) c.rod([0, -0.012, s * 0.1], [0, 0.004, s * 0.1], 0.016, '#7c8288');
    const [fy, bz] = [y0 + 0.014, -z + 0.014];
    if (i < 2) {
      // The bed he is awake in, under a small window; the same bed again beside the phone.
      const bed = i ? -0.06 : 0;
      c.soft([0.2, 0.03, 0.11], 0.012, i ? '#48606b' : '#6f8fb4', { at: [bed, fy + 0.03, -0.04], of: 'cloth' })
        .box([0.21, 0.014, 0.12], WOOD, { at: [bed, fy + 0.01, -0.04] })
        .soft([0.05, 0.022, 0.085], 0.01, '#dfe4e8', { at: [bed - 0.07, fy + 0.053, -0.04], of: 'cloth' })
        .soft([0.1, 0.014, 0.114], 0.006, i ? '#33474f' : '#3f5c86', { at: [bed + 0.05, fy + 0.05, -0.038], of: 'cloth' });
      if (!i) {
        for (const q of [-1, 0, 1]) c.rod([0.05 + q * 0.035, fy + 0.13, bz], [0.05 + q * 0.035, fy + 0.22, bz], 0.003, '#1f2b3f');
        for (const q of [0.13, 0.22]) c.rod([0.012, fy + q, bz], [0.088, fy + q, bz], 0.004, '#24324a');
      }
      // One pair of sandals. Nobody else came in.
      for (const q of [0, 1])
        c.soft([0.016, 0.006, 0.036], 0.003, '#8a5a3c', { at: [0.1 + q * 0.022, fy + 0.004, 0.08], turn: [0, q ? 6 : -4, 0], of: 'plain' });
    }
    if (i === 1)
      c.soft([0.052, 0.1, 0.008], 0.003, '#161b22', { at: [0.085, fy + 0.055, 0.0], turn: [-8, 0, 0], of: 'plain' })
        .box([0.07, 0.008, 0.05], WOOD, { at: [0.085, fy + 0.005, 0] })
        .ball(0.004, '#05070a', { at: [0.07, fy + 0.092, -0.0005] });
    if (i === 2)
      c.turned(
        [
          [0, 0],
          [0.034, 0],
          [0.04, 0.006],
          [0.012, 0.014],
          [0.012, 0.05],
          [0.03, 0.066],
          [0.032, 0.076],
          [0, 0.076],
        ],
        '#a87838',
        { at: [0, fy, 0], of: 'plain' },
      ).turned(
        [
          [0.02, 0],
          [0.032, 0.022],
          [0.018, 0.058],
          [0.017, 0.058],
          [0.03, 0.022],
          [0.018, 0],
        ],
        '#f3e6c6',
        { at: [0, fy + 0.078, 0], of: 'plain' },
      );
    if (i === 3) {
      // Shutters nailed shut, and a mirror under a cloth.
      for (const s of [-1, 1]) c.box([0.062, 0.12, 0.008], '#3b1a22', { at: [-0.075 + s * 0.033, fy + 0.16, bz], of: 'wood' });
      c.box([0.15, 0.016, 0.008], '#6b4632', { at: [-0.075, fy + 0.16, bz + 0.008], turn: [0, 0, 14], of: 'wood' });
      const rows: P3[][] = [];
      for (let a = 0; a <= 8; a++)
        rows.push(
          Array.from(
            { length: 11 },
            (_, j) =>
              [
                0.09 + (j / 10 - 0.5) * (0.075 + 0.02 * (a / 8)),
                fy + 0.23 - a * 0.022,
                bz + 0.014 + 0.005 * Math.sin(j * 1.7) * (0.3 + a / 8),
              ] as P3,
          ),
        );
      c.sheet(rows, '#2a161c', { of: 'cloth' });
    }
    g.add(mesh(c, things));
    const wallMat = new THREE.MeshBasicMaterial({ color: back }),
      panel = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.024, H - 0.014), wallMat);
    panel.position.set(0, (y0 + top) / 2 + 0.007, -z + 0.004);
    g.add(panel);
    const shine = light(glow, 0.36, [i === 1 ? 0.085 : i === 0 ? 0.05 : 0, i === 0 ? fy + 0.175 : fy + 0.1, i === 1 ? -0.05 : -0.02]),
      self = light('#ffe9c4', 0.13, [i < 2 ? -0.03 : i === 2 ? 0.1 : 0.0, fy + 0.13, 0.06]);
    g.add(shine, self);
    group.add(g);
    return { g, wallMat, base: new THREE.Color(back), shine, self, lit: 0, held: 0 };
  });
  // The stones of shame: few when he is kind to himself, many when he is not.
  const stones = Array.from({ length: 6 }, (_, i) => {
    const s = new Kit(high);
    s.add(
      new THREE.IcosahedronGeometry(0.032 + 0.012 * r(), 1),
      (p) => mix('#4b4550', '#2b2730', 0.5 + 0.5 * Math.sin(p.x * 130 + p.y * 90 + i)),
      { scale: [1.2, 0.8, 1], turn: [r() * 60, r() * 180, 0], of: 'earth' },
    );
    const o = mesh(s, things);
    o.position.set(-0.11 + (i % 4) * 0.073, -0.03 - H + 0.036 + (i > 3 ? 0.045 : 0), 0.02 + (i % 2) * 0.05);
    cabins[3]!.g.add(o);
    return o;
  });
  const flame = light('#fff0c8', 0.05, [0, -0.03 - H + 0.118, 0.005]);
  cabins[2]!.g.add(flame);

  /* The way out: a plank from the lowest cabin down to the floor, and the light that falls along it. */
  const plank = new THREE.Group(),
    qk = new Kit(high),
    drop = LOW - H / 2;
  for (let i = 0; i < 7; i++)
    qk.soft([0.24, 0.012, 0.07], 0.004, WOOD, { at: [0, -(i / 6) * (drop - 0.02), 0.035 + (i / 6) * 0.42], turn: [30, 0, 0], of: 'wood' });
  for (const s of [-1, 1]) qk.rod([s * 0.1, -0.012, 0], [s * 0.1, -drop + 0.012, 0.48], 0.01, '#6a452d');
  plank.add(mesh(qk, things));
  plank.position.set(0, drop, HUB[2] + D / 2 + 0.01);
  plank.visible = false;
  group.add(plank);
  const way = light('#ffcf8a', 1.1, [0, 0.2, 0.16]);
  group.add(way);

  /* The people outside the wheel, as light and voice. */
  const mate = [0, 1, 2].map((i) => light('#c9b8f0', 0.34, [-1.5 + i * 0.2, 1.28 + (i % 2) * 0.12, -1.15 + i * 0.12])),
    friend = light('#ffc98f', 0.7, [1.12, 0.92, 0.06]),
    doctor = light('#f6efda', 0.7, [-1.12, 0.92, 0.06]);
  group.add(...mate, friend, doctor);
  const floorLight = new THREE.Mesh(
    new THREE.PlaneGeometry(3.6, 3.6).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      map: dots,
      color: '#8fb0e6',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  floorLight.position.set(0, 0.014, -0.1);
  floorLight.renderOrder = 2;
  group.add(floorLight);
  const drape = (s: number) => {
    const c = new Kit(high),
      rows: P3[][] = [];
    for (let i = 0; i <= 12; i++)
      rows.push(
        Array.from({ length: 19 }, (_, j) => [s * (j / 18) * 0.42, -(i / 12) * 1.66, 0.034 * Math.sin(j * 1.25) * (0.5 + i / 24)] as P3),
      );
    c.sheet(rows, (p) => mix('#7d93a6', '#5f768b', 0.5 + 0.5 * Math.sin(p.x * 46)), { of: 'cloth' });
    const o = mesh(c, things);
    o.position.set(-s * (WX + 0.22), WY1 + 0.14, WALL + 0.12);
    group.add(o);
    return o;
  };
  const drapes = [drape(1), drape(-1)];
  const town = city(u, {
    high,
    night: true,
    seed: 37,
    count: high ? 26 : 16,
    base: -9,
    at: (i, q) => {
      const far = i % 3;
      return {
        x: -15 + ((i * 7.3) % 30) + q() * 1.5,
        z: -11 - far * 7 - q() * 3,
        turn: (q() - 0.5) * 0.5,
        w: 3 + q() * 2.2,
        h: 8 + far * 2.6 + q() * 4,
      };
    },
  });
  const dome = sky(u, { top: '#0c1530', low: '#33476c', glow: '#6f86b4', sun: new THREE.Vector3(0.2, 0.3, -1), cloud: 0.5 });
  group.add(town, dome);
  const n = high ? 54 : 26,
    dustGeo = new THREE.BufferGeometry(),
    motes = Array.from({ length: n }, () => [(r() - 0.5) * 2.8, 0.3 + r() * 1.8, -0.9 + r() * 1.6, r() * TAU] as const);
  dustGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({
      map: dots,
      color: '#bcd0f2',
      size: 0.02,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  dust.frustumCulled = false;
  dust.renderOrder = 4;
  group.add(dust);

  let turn = 0.35,
    spin = 0.1,
    open = 0;
  const lit = { hero: 0, friend: 0, doctor: 0, mate: 0 },
    did = { note: 0, basket: 0, ball: 0, seed: 0 };
  return {
    group,
    hero: 'hero',
    cast: [{ id: 'hero', who: 'arif', at: [0, 0, 0], turn: 0, pose: 'sit' }],
    light: { sun: '#c9d6f2', sunAt: [0.9, 3.0, 1.8], sunPower: 2.1, sky: '#8fa4c4', ground: '#4a4a55', fill: 0.84, air: 0.45 },
    shots: {
      wide: { target: [0, 1.02, -0.2], dir: [0.08, 0.08, 1], radius: 1.7, fov: 48 },
      wheel: { target: [0, 1.12, -0.35], dir: [-0.14, 0.05, 1], radius: 1.12, fov: 44 },
      cabin: { target: [0, LOW + 0.02, HUB[2]], dir: [0.1, 0.14, 1], radius: 0.3, fov: 40 },
      low: { target: [0, 0.62, HUB[2]], dir: [0.16, 0.04, 1], radius: 0.72, fov: 42 },
      friend: { target: [0.56, 0.86, -0.1], dir: [-0.24, 0.1, 1], radius: 1.02, fov: 44, tall: [0.72, 0.86, -0.1] },
      doctor: { target: [-0.56, 0.86, -0.1], dir: [0.24, 0.1, 1], radius: 1.02, fov: 44, tall: [-0.72, 0.86, -0.1] },
      mates: { target: [-0.8, 1.1, -0.6], dir: [0.34, 0.06, 1], radius: 1.15, fov: 46 },
      bench: { target: [0, 0.24, 0.62], dir: [0, 0.6, 1], radius: 0.82, fov: 42 },
      touch: { target: [0, 0.62, 0.15], dir: [0, 0.32, 1], radius: 1.6, fov: 48, tall: [0, 0.5, 0.25] },
      window: { target: [0, 1.6, WALL], dir: [0.12, -0.02, 1], radius: 1.1, fov: 44 },
    },
    marks: {
      note: [at(0)[0], BENCH + 0.05, BZ],
      basket: [at(1)[0], BENCH + 0.1, BZ],
      ball: [at(2)[0], BENCH + 0.08, BZ],
      seed: [at(3)[0], BENCH + 0.14, BZ],
    },
    update(t, dt, moving, stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = (1 - u.uDim.value) ** 2,
        mood = u.uMood.value,
        T = moving ? t : 1.6;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;

      // A named room is brought round to the bottom, always forward, and waits there. Otherwise shame sets the pace.
      const named = ROOMS.findIndex((name) => s.glow.includes(name));
      if (named >= 0) {
        const goal = (named * Math.PI) / 2;
        let left = (((goal - turn) % TAU) + TAU) % TAU;
        if (left > TAU - 0.3) left -= TAU;
        if (still || !moving) {
          turn = goal;
          spin = 0;
        } else {
          const step = Math.min(Math.abs(left), Math.min(1.5, Math.abs(left) * 1.7) * dt) * Math.sign(left);
          turn += step;
          spin = to(spin, 0, 3);
        }
      } else if (still) turn = 0.35 + 0.6 * stretch;
      else if (moving) {
        spin = to(spin, 0.09 + 0.85 * stretch, 1.3);
        turn += spin * dt;
      }
      turn %= TAU;
      wheel.rotation.z = -turn;

      for (const id of ['hero', 'friend', 'doctor', 'mate'] as const) lit[id] = to(lit[id], s.talk === id ? 1 : 0, 5);
      const say = moving ? 1 + 0.1 * Math.sin(t * 5.1) + 0.06 * Math.sin(t * 11.3) : 1,
        breathe = 1 + 0.12 * Math.sin(T * 1.3);
      open = to(open, s.glow.includes('open') ? 1 : 0, 1.4);
      cabins.forEach((c, i) => {
        const a = -Math.PI / 2 + (i * Math.PI) / 2 - turn,
          down = smooth(0.62, 0.98, -Math.sin(a));
        c.g.position.set(HUB[0] + Math.cos(a) * REACH, HUB[1] + Math.sin(a) * REACH, HUB[2]);
        c.g.rotation.z = (moving ? 0.035 * Math.sin(t * 1.15 + i * 1.7) : 0) * (0.35 + stretch) * (1 - open);
        c.lit = to(c.lit, named === i ? 1 : 0.22 + 0.4 * down, 3);
        c.held = still ? 0 : named === i && down > 0.9 ? c.held + dt : 0;
        // What the phone gives is warm for a moment and then it is less.
        const fade = i === 2 ? 1 - 0.72 * smooth(2.5, 8, c.held) : 1,
          flicker = i === 1 && moving ? 1 + 0.12 * Math.sin(t * 3.3) * Math.sin(t * 7.1) : 1,
          on = c.lit * fade * flicker * dim;
        c.wallMat.color.copy(c.base).multiplyScalar((0.12 + 0.62 * on) * (1 - 0.3 * mood) * (0.3 + 0.7 * dim));
        c.shine.material.opacity = (i === 3 ? 0.3 : 0.55) * on;
        // He is a small light in whichever room is lowest just now.
        c.self.material.opacity = down * (0.3 * breathe * (1 - 0.35 * mood) + 0.6 * lit.hero * say) * dim;
        c.self.scale.setScalar(0.12 + 0.07 * lit.hero * say);
        if (i === 2) {
          const w = moving ? 1 + 0.1 * Math.sin(t * 9) + 0.06 * Math.sin(t * 17) : 1;
          flame.material.opacity = Math.min(1, 0.35 + on) * dim;
          flame.scale.set(0.032 * (0.5 + 0.5 * fade), 0.06 * w * (0.4 + 0.6 * fade), 1);
        }
      });
      stones.forEach((o, i) => {
        const v = smooth(i / 7, i / 7 + 0.25, stretch);
        o.visible = v > 0.01;
        o.scale.setScalar(Math.max(0.001, v));
      });

      const shine = (o: THREE.Sprite, v: number, rest: number, size: number) => {
        o.material.opacity = (rest * breathe + 0.6 * v * say) * dim;
        o.scale.setScalar(size * (0.85 + 0.35 * v * say));
      };
      shine(friend, lit.friend, 0.06 + 0.12 * (1 - stretch), 0.7);
      shine(doctor, lit.doctor, 0.04, 0.7);
      mate.forEach((o, i) => {
        shine(o, lit.mate * (moving ? 0.75 + 0.25 * Math.sin(t * 6 + i * 2.1) : 1), 0.02, 0.36);
      });
      plank.visible = open > 0.02;
      plank.scale.set(1, Math.max(0.02, open), Math.max(0.02, open));
      way.material.opacity = 0.42 * open * dim;
      floorLight.material.opacity = 0.13 * (1 - 0.5 * mood) * dim;

      // The things on the bench have done their part once they were touched, or when the wheel is quiet.
      for (const id of ['note', 'basket', 'ball', 'seed'] as const)
        did[id] = to(did[id], (s.touch.length ? !s.touch.includes(id) : stretch < 0.06) ? 1 : 0, 2.2);
      {
        const q = did.note;
        pencil.position.set(at(0)[0] + 0.1 - 0.05 * q, BENCH + 0.028 + 0.012 * q, BZ + 0.1 - 0.06 * q);
        pencil.rotation.set(0, 0.25 + 1.9 * q + (moving ? 0.05 * Math.sin(t * 2.3) * q : 0), 0.3 * q);
      }
      {
        const q = did.basket,
          up = Math.sin(Math.PI * q) * 0.1;
        phone.position.set(bx, THREE.MathUtils.lerp(BENCH + 0.135, BENCH + 0.035, q) + up, BZ - 0.01);
        phone.rotation.set(-0.22 - 1.15 * q, 0.2, 0);
        cloth.position.set(bx + 0.02 * (1 - q), THREE.MathUtils.lerp(BENCH + 0.034, BENCH + 0.112, q), BZ + 0.145 * (1 - q));
        cloth.rotation.set(0, 0.5 * (1 - q), 0);
        cloth.scale.set(1, 1, 1 - 0.5 * (1 - q));
      }
      {
        const q = did.ball,
          roll = q * 0.5 + (moving ? 0.12 * Math.sin(t * 0.9) * q : 0);
        ball.position.set(at(2)[0] - 0.03 + 0.06 * roll, BENCH + 0.074, BZ);
        ball.rotation.set(0.3, 0.2, (-0.06 * roll) / 0.074);
      }
      plant.scale.setScalar(0.35 + 0.75 * did.seed);
      plant.rotation.z = moving ? 0.04 * Math.sin(t * 0.9) : 0;

      {
        const p = dustGeo.attributes.position as THREE.BufferAttribute;
        motes.forEach(([mx, my, mz, o], i) =>
          p.setXYZ(i, mx + 0.12 * Math.sin(T * 0.21 + o), my + 0.1 * Math.sin(T * 0.17 + o * 2), mz + 0.1 * Math.cos(T * 0.19 + o)),
        );
        p.needsUpdate = true;
        dust.material.opacity = 0.26 * (1 - 0.5 * mood) * dim;
      }
      drapes.forEach((o, i) => {
        o.rotation.x = 0.025 + 0.02 * Math.sin(T * 0.7 + i * 1.4);
        o.rotation.y = (i ? -1 : 1) * 0.02 * Math.sin(T * 0.5 + i);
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
