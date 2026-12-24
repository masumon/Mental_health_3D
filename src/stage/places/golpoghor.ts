import * as THREE from 'three';
import { Kit, mix, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { flock } from './birds';
import { sky } from './outside';
import type { PlaceMaker } from './types';
import { frame, wall, type Wall } from './walls';

const X0 = -2.1,
  X1 = 2.7,
  Z0 = -1.35,
  Z1 = 3.0,
  H = 2.75,
  SEAT = 0.41,
  CANE = '#c99a5c';
const BACK: Wall = { foot: [(X0 + X1) / 2, 0, Z0], turn: 0, w: X1 - X0, h: H },
  LEFT: Wall = { foot: [X0, 0, (Z0 + Z1) / 2], turn: 90, w: Z1 - Z0, h: H },
  RIGHT: Wall = { foot: [X1, 0, (Z0 + Z1) / 2], turn: -90, w: Z1 - Z0, h: H };
/** The low table where the birds are folded, and where all of them come down when school is named. */
const TABLE: P3 = [0.16, 0.36, 0.86];
const REST: P3[] = Array.from({ length: 9 }, (_, i) => [
  TABLE[0] - 0.3 + (i % 5) * 0.15,
  TABLE[1] + 0.004,
  TABLE[2] - 0.11 + Math.floor(i / 5) * 0.16 + (i % 2) * 0.03,
]);

/**
 * The front room of a small-town house in the afternoon: a cane sofa, a low table full of coloured paper, a window with a tree.
 * Here Toya talks all day, and her paper birds fly through the whole room. The light does not change when they land. Only the birds do.
 */
export const golpoghor: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(77),
    shell = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal');

  /* Walls the colour of weak tea with milk, a floor of red cement polished by feet. */
  const wash = (p: THREE.Vector3) =>
    mix('#f3dfc0', '#e8cda6', 0.5 + 0.5 * Math.sin(p.x * 1.5 + p.y * 2.1 + p.z)).lerp(
      new THREE.Color('#c9805f'),
      0.85 * smooth(0.22, 0.2, p.y),
    );
  wall(shell, wash, BACK, [-1.55, -0.55, 0.95, 2.05]);
  wall(shell, wash, LEFT, [-1.3, 0.1, 0.95, 2.1]);
  wall(shell, wash, RIGHT, [0.35, 1.25, 0, 2.05]);
  frame(shell, '#8a6242', BACK, [-1.55, -0.55, 0.95, 2.05], high ? 8 : 5);
  frame(shell, '#8a6242', LEFT, [-1.3, 0.1, 0.95, 2.1], high ? 9 : 6);
  frame(shell, '#8a6242', RIGHT, [0.35, 1.25, 0, 2.05]);
  shell.add(
    new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 34, 30).rotateX(-Math.PI / 2),
    (p) =>
      mix('#a34f3b', '#8d4334', 0.5 + 0.5 * Math.sin(p.x * 1.9 + Math.sin(p.z * 2.3))).lerp(
        new THREE.Color('#d9b58a'),
        Math.abs(Math.hypot(p.x - TABLE[0], p.z - TABLE[2]) - 0.95) < 0.03 ? 0.6 : 0,
      ),
    { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2], of: 'floor' },
  );
  shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 4, 4).rotateX(Math.PI / 2), '#efe6d2', {
    at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2],
    of: 'plaster',
  });
  // A print curtain, drawn to one side of the back window.
  {
    const rows: P3[][] = [];
    for (let i = 0; i <= 10; i++)
      rows.push(
        Array.from(
          { length: 19 },
          (_, j) =>
            [-1.29 + (j / 18) * (0.3 + 0.04 * (i / 10)), 2.12 - (i / 10) * 1.26, Z0 + 0.07 + 0.028 * Math.sin(j * 1.55 + i * 0.1)] as P3,
        ),
      );
    k.sheet(
      rows.reverse(),
      (p) =>
        Math.hypot(((p.x + 5) % 0.12) - 0.06, ((p.y + 0.03) % 0.14) - 0.07) < 0.022
          ? new THREE.Color('#e2694f')
          : mix('#f7e7c0', '#ecd49c', 0.5 + 0.5 * Math.sin(p.x * 60)),
      { of: 'cloth' },
    );
  }

  /* The cane sofa with cotton cushions. */
  for (const x of [-0.5, 0.32, 1.14])
    k.rod([x, 0, 0.17], [x, SEAT + 0.24, 0.17], 0.02, CANE)
      .rod([x, 0, -0.33], [x, 0.95, -0.42], 0.02, CANE)
      .pipe(
        [
          [x, SEAT + 0.24, 0.18],
          [x, SEAT + 0.27, 0.0],
          [x, SEAT + 0.24, -0.36],
        ],
        0.021,
        CANE,
        10,
      );
  for (const [y, z] of [
    [0.3, 0.17],
    [0.3, -0.34],
    [0.95, -0.42],
    [0.62, -0.38],
  ] as const)
    k.rod([-0.52, y, z], [1.16, y, z], 0.02, CANE);
  for (let i = 0; i < 22; i++) k.rod([-0.46 + i * 0.075, 0.62, -0.38], [-0.46 + i * 0.075, 0.95, -0.42], 0.0065, '#b98a4e');
  for (const x of [-0.09, 0.73])
    k.soft(
      [0.78, 0.1, 0.52],
      0.035,
      (p) => (Math.sin(p.x * 52) > 0.55 ? new THREE.Color('#f4e6c6') : mix('#5f9c94', '#4f8a83', 0.5 + 0.5 * Math.sin(p.z * 30))),
      { at: [x, SEAT - 0.05, -0.09], of: 'cloth' },
    );
  k.soft([0.34, 0.3, 0.1], 0.045, (p) => mix('#e8a24c', '#d98a3a', 0.5 + 0.5 * Math.sin(p.x * 70) * Math.sin(p.y * 70)), {
    at: [0.98, SEAT + 0.17, -0.29],
    turn: [-14, -10, 0],
    of: 'cloth',
  });

  /* The table: squares of coloured paper, a pair of children's round scissors, glue, birds that are not finished. */
  const [tx, ty, tz] = TABLE;
  k.soft([0.98, 0.03, 0.56], 0.012, (p) => mix('#94683f', '#b5865a', 0.5 + 0.5 * Math.sin(p.z * 60 + Math.sin(p.x * 5))), {
    at: [tx, ty - 0.017, tz],
    of: 'wood',
  });
  for (const x of [-0.42, 0.42])
    for (const z of [-0.22, 0.22]) k.rod([tx + x * 1.04, 0, tz + z], [tx + x, ty - 0.03, tz + z], 0.02, '#8a6242');
  ['#ff9f7a', '#ffd27a', '#8fc8e8', '#a9d68c', '#d9b2ea', '#ffb7c5'].forEach((c, i) =>
    k.box([0.13, 0.0025, 0.13], c, {
      at: [tx - 0.36 + (i % 3) * 0.1, ty + 0.002 + i * 0.0026, tz + 0.19 - (i % 2) * 0.05],
      turn: [0, i * 23, 0],
      of: 'plain',
    }),
  );
  k.turned(
    [
      [0, 0],
      [0.022, 0],
      [0.022, 0.055],
      [0.008, 0.066],
      [0.007, 0.09],
      [0, 0.09],
    ],
    (p) => (p.y > ty + 0.055 ? new THREE.Color('#e8574a') : new THREE.Color('#fdf8ea')),
    { at: [tx + 0.4, ty, tz + 0.16], of: 'plain' },
  );

  /* On the wall: a shelf of story books, a clay elephant, a school timetable that nobody looks at. */
  k.box([0.95, 0.025, 0.2], '#8a6242', { at: [1.35, 1.5, Z0 + 0.11], of: 'wood' });
  for (let i = 0; i < 12; i++) {
    const h = 0.17 + r() * 0.08;
    k.box([0.034 + r() * 0.016, h, 0.14], ['#c9573f', '#3f7f93', '#e3b04c', '#6f9a5a', '#7a5a9a'][i % 5]!, {
      at: [0.95 + i * 0.052, 1.513 + h / 2, Z0 + 0.1],
      turn: [0, 0, i === 11 ? -12 : 0],
      of: 'plain',
    });
  }
  k.ball(0.05, '#b06a45', { at: [1.68, 1.56, Z0 + 0.11], scale: [1.25, 0.9, 0.8] })
    .ball(0.032, '#b06a45', { at: [1.745, 1.585, Z0 + 0.11] })
    .pipe(
      [
        [1.77, 1.58, Z0 + 0.11],
        [1.79, 1.55, Z0 + 0.12],
        [1.785, 1.52, Z0 + 0.12],
      ],
      0.009,
      '#b06a45',
      6,
    );
  k.box(
    [0.4, 0.3, 0.005],
    (p) =>
      p.y > 1.93
        ? new THREE.Color('#5b93a8')
        : Math.floor((p.x + 5) * 15) % 2 === Math.floor((p.y + 5) * 17) % 2
          ? new THREE.Color('#f7f0dc')
          : new THREE.Color('#e9dcc0'),
    { at: [0.35, 1.86, Z0 + 0.012], of: 'plain' },
  );
  // Her school dress is folded on a stool by the door, her bag beside it.
  k.soft([0.36, 0.04, 0.36], 0.014, '#a9784c', { at: [2.18, 0.42, 0.42], of: 'wood' });
  for (const x of [-0.13, 0.13])
    for (const z of [-0.13, 0.13]) k.rod([2.18 + x * 1.15, 0, 0.42 + z * 1.15], [2.18 + x, 0.41, 0.42 + z], 0.017, '#8a6242');
  k.soft([0.27, 0.05, 0.22], 0.02, '#a9c8f2', { at: [2.18, 0.465, 0.42], of: 'cloth' })
    .soft([0.25, 0.025, 0.2], 0.012, '#ffffff', { at: [2.18, 0.5, 0.42], turn: [0, 4, 0], of: 'cloth' })
    .soft([0.25, 0.3, 0.14], 0.045, (p) => mix('#c7566a', '#a8455a', 0.5 + 0.5 * Math.sin(p.y * 24)), {
      at: [2.2, 0.155, 0.86],
      turn: [-6, -20, 0],
      of: 'cloth',
    });
  m.turned(
    [
      [0, 0],
      [0.034, 0.002],
      [0.04, 0.09],
      [0.036, 0.09],
      [0.031, 0.006],
      [0, 0.005],
    ],
    '#c8cfcc',
    { at: [tx + 0.3, ty, tz - 0.2] },
  );

  /* Outside the windows: a mango tree and the afternoon. */
  const far = new Kit(high);
  tree(far, [-5.6, -0.3, 0.9], 4.6, r, 2);
  tree(far, [-2.6, -0.3, -6.2], 5.4, r, 2);
  far.box([14, 0.1, 14], '#8fa25f', { at: [-6, -0.4, -4], of: 'earth' });
  const dome = sky(u, { top: '#79b2d2', low: '#f3e6c8', glow: '#ffdf9f', sun: new THREE.Vector3(-0.8, 0.5, 0.35), cloud: 0.8 });
  const add = (q: Kit, mat: THREE.Material, cast = true) => {
    const x = new THREE.Mesh(q.merge(), mat);
    x.castShadow = cast;
    x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  };
  add(shell, placeMaterial(u, { grain: 0.05 }), false);
  add(k, placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide }));
  add(m, placeMaterial(u, { roughness: 0.3, metalness: 0.5, grain: 0 }));
  add(far, placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }), false);
  group.add(dome);

  const birds = flock(u, ['#ffb08c', '#ffd27a', '#f7a3b2', '#9fd3ec', '#ff9f7a', '#b9dd9a', '#ffe3b0', '#dcb8ec', '#f9c4a0'], high, 31);
  group.add(birds.group);
  let air = 1;

  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'toya', at: [0, 0, 0], turn: 0, pose: 'sit', look: { tint: { cloth: '#ffc4dc' } } },
      { id: 'near', who: 'shashuri', at: [0.68, 0, 0], turn: -8, pose: 'toRight', look: { tint: { cloth: '#e7ddc6' } } },
      { id: 'by', who: 'salma', at: [-0.95, 0, 0.62], turn: 112, pose: 'standing', look: { tint: { cloth: '#cfa8d8' } } },
    ],
    light: { sun: '#ffdfa8', sunAt: [-3.2, 2.5, 2.2], sunPower: 3.5, sky: '#e2e6e0', ground: '#b58a68', fill: 1.1 },
    shots: {
      wide: { target: [0.2, 1.0, 0.05], dir: [0.1, 0.12, 1], radius: 1.3, fov: 48, tall: [0.2, 1.05, 0.05] },
      room: { target: [0.2, 1.3, -0.1], dir: [0.26, 0.06, 1], radius: 1.7, fov: 52, tall: [0.1, 1.3, 0] },
      face: { target: [0.0, 0.97, 0.06], dir: [-0.28, 0.02, 1], radius: 0.24, fov: 34 },
      body: { target: [0.0, 0.84, 0.08], dir: [-0.3, 0.06, 1], radius: 0.38, fov: 38 },
      pair: { target: [0.33, 0.96, 0.05], dir: [-0.12, 0.06, 1], radius: 0.58, fov: 42 },
      near: { target: [0.67, 1.14, 0.06], dir: [-0.42, 0.02, 1], radius: 0.28, fov: 36 },
      by: { target: [-0.9, 1.34, 0.64], dir: [1, 0.02, 0.55], radius: 0.32, fov: 38 },
      three: { target: [-0.1, 0.98, 0.2], dir: [0.34, 0.12, 1], radius: 0.95, fov: 46, tall: [-0.1, 1.0, 0.2] },
      table: { target: [TABLE[0], TABLE[1] + 0.05, TABLE[2]], dir: [0.12, 0.6, 1], radius: 0.42, fov: 40 },
    },
    marks: { heart: [0, 0.76, 0.16], birds: [TABLE[0], TABLE[1] + 0.12, TABLE[2]] },
    update(t, dt, moving, stretch, s, still) {
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      const to = (n: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(n, want, rate, dt)),
        clock = moving ? t : 3.1;
      air = to(air, s.glow.includes('hush') ? 0 : 1, 1.2);
      birds.update(
        (i) => {
          // On the wing: wide rounds over the sofa, each at its own height, faster while she is telling something.
          if (air < 0.5) return { at: REST[i]!, turn: i * 47 };
          const a = clock * (0.34 + 0.03 * (i % 4)) * (i % 3 === 2 ? -1 : 1) + i * 0.7,
            way = i % 3 === 2 ? -1 : 1,
            x = 0.25 + Math.cos(a) * (0.95 + 0.09 * (i % 5)),
            z = 0.18 + Math.sin(a) * (0.62 + 0.05 * (i % 3)),
            y = 1.52 + 0.24 * Math.sin(i * 2.1) + 0.09 * Math.sin(clock * 0.9 + i) + 0.1 * Math.min(1, stretch);
          return { at: [x, y, z], turn: Math.atan2(-Math.sin(a) * way, Math.cos(a) * way) * THREE.MathUtils.RAD2DEG, fly: 0.85 };
        },
        { t, dt, moving, still },
      );
    },
  };
};
