import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { flock, type Perch } from './birds';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';
import { frame, wall, type Wall } from './walls';

const X0 = -2.0,
  X1 = 3.1,
  Z0 = -3.0,
  Z1 = 2.9,
  H = 2.85,
  WOOD = '#85603f';
/** The top of the high bench where the birds of both children wait. */
const TOP = 0.64;
const BACK: Wall = { foot: [(X0 + X1) / 2, 0, Z0], turn: 0, w: X1 - X0, h: H },
  LEFT: Wall = { foot: [X0, 0, (Z0 + Z1) / 2], turn: 90, w: Z1 - Z0, h: H },
  RIGHT: Wall = { foot: [X1, 0, (Z0 + Z1) / 2], turn: -90, w: Z1 - Z0, h: H },
  FRONT: Wall = { foot: [(X0 + X1) / 2, 0, Z1], turn: 180, w: X1 - X0, h: H };
/** Where the girl stands on her first morning, in front of the open door. */
const DOOR: P3 = [1.62, 0, -2.3];
/** Along the high bench: the boy's five birds, and the free places for hers. */
const HIS: P3[] = [0, 1, 2, 3, 4].map((i) => [0.47 + i * 0.085, TOP + 0.005, 0.6 - (i % 2) * 0.05]);
const HERS: P3[] = [
  [-0.12, TOP + 0.005, 0.58],
  [0.03, TOP + 0.005, 0.63],
  [0.17, TOP + 0.005, 0.55],
  [-0.26, TOP + 0.005, 0.63],
  [0.1, TOP + 0.005, 0.44],
  [-0.2, TOP + 0.005, 0.46],
];
/** Where his birds come down when he has been given time: on the register the teacher holds ready. */
const DESK: P3 = [2.0, 0.76, 1.55];

/**
 * A second-form classroom in a small town, seen from the blackboard. Two children share the front bench.
 * Her words are six paper birds that crowd at her collar and will not leave. His are five birds that want to go, and one of them sticks.
 * They are two different troubles, so the two flocks never move alike.
 */
export const bencho: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(51),
    shell = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  const grain = (p: THREE.Vector3) => mix(WOOD, '#ad8459', 0.5 + 0.5 * Math.sin(p.z * 44 + Math.sin(p.x * 6) * 2));

  /* The room. Each wall shows its inner face only, so the camera can stand behind the blackboard. */
  const wash = (p: THREE.Vector3) =>
    mix('#f0e6c8', '#e2d6b2', 0.5 + 0.5 * Math.sin(p.x * 1.6 + p.z * 1.3 + p.y * 2))
      .lerp(new THREE.Color('#79a99a'), 0.9 * smooth(1.0, 0.98, p.y))
      .lerp(new THREE.Color('#6f6450'), 0.3 * smooth(0.16, 0, p.y));
  wall(shell, wash, BACK, [0.62, 1.52, 0, 2.05]);
  wall(shell, wash, LEFT, [-1.1, 0.9, 0.98, 2.15]);
  wall(shell, wash, RIGHT);
  wall(shell, wash, FRONT);
  frame(shell, '#3f7566', BACK, [0.62, 1.52, 0, 2.05]);
  frame(shell, '#3f7566', LEFT, [-1.1, 0.9, 0.98, 2.15], high ? 11 : 7);
  shell.add(
    new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 30, 34).rotateX(-Math.PI / 2),
    (p) => mix('#a6998a', '#8c8172', 0.5 + 0.5 * Math.sin(p.x * 2.1 + Math.sin(p.z * 2.7) * 1.3)),
    { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2], of: 'floor' },
  );
  shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 4, 4).rotateX(Math.PI / 2), '#d9d3c0', {
    at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2],
    of: 'plaster',
  });
  // The green leaf of the door, folded back against the wall.
  k.box([0.42, 2.0, 0.035], (p) => mix('#3f7566', '#569181', 0.5 + 0.5 * Math.sin(p.x * 70)), { at: [0.93, 1.0, Z0 + 0.05], of: 'wood' });

  /* The back wall: pictures by the class, clipped on a strip of wood. */
  shell.box([2.3, 0.05, 0.02], WOOD, { at: [-0.72, 1.98, Z0 + 0.012] });
  const papers = ['#ffd98a', '#a9d8e8', '#ffb7a2', '#bfe0a4', '#e6c4ef'];
  for (let i = 0; i < 5; i++) {
    const x = -1.62 + i * 0.45,
      y = 1.76 - (i % 2) * 0.02,
      z = Z0 + 0.014;
    shell
      .box([0.36, 0.27, 0.004], '#fbf6e8', { at: [x, y, z], turn: [0, 0, (i % 3) - 1], of: 'plain' })
      .box([0.05, 0.03, 0.02], '#c9573f', { at: [x, y + 0.14, z + 0.01], of: 'plain' });
    shell
      .add(new THREE.CircleGeometry(0.035 + 0.01 * (i % 3), 18), papers[i]!, { at: [x + 0.09, y + 0.05, z + 0.004], of: 'plain' })
      .add(new THREE.CircleGeometry(0.09, 3), papers[(i + 2) % 5]!, { at: [x - 0.05, y - 0.04, z + 0.004], turn: [0, 0, 90], of: 'plain' })
      .box([0.28, 0.02, 0.002], '#6f9a5a', { at: [x, y - 0.1, z + 0.003], of: 'plain' });
  }

  /* Benches: a low one to sit on and a high one to write on. */
  const bench = (x0: number, x1: number, z: number) => {
    const cx = (x0 + x1) / 2,
      len = x1 - x0;
    k.soft(
      [len, 0.036, 0.38],
      0.01,
      (p) => grain(p).lerp(new THREE.Color('#4a3524'), Math.sin(p.x * 57) * Math.sin(p.z * 79) > 0.88 ? 0.5 : 0),
      { at: [cx, TOP - 0.018, z + 0.55], of: 'wood' },
    );
    k.soft([len, 0.036, 0.3], 0.01, grain, { at: [cx, 0.392, z - 0.05], of: 'wood' });
    for (const x of [x0 + 0.08, x1 - 0.08]) {
      for (const q of [0.41, 0.69]) k.box([0.045, TOP - 0.03, 0.045], WOOD, { at: [x, (TOP - 0.03) / 2, z + q] });
      for (const q of [-0.16, 0.06]) k.box([0.045, 0.375, 0.045], WOOD, { at: [x, 0.188, z + q] });
    }
    k.box([len - 0.16, 0.05, 0.028], WOOD, { at: [cx, 0.2, z + 0.69] });
  };
  bench(-0.44, 1.02, 0);
  bench(1.2, 2.5, 0);
  bench(-0.55, 1.02, -1.3);
  // School bags under the bench, a water flask, a copybook for each.
  for (const [x, z, c] of [
    [-0.3, -0.42, '#c7566a'],
    [0.84, -0.44, '#3f6d9c'],
    [2.0, -0.4, '#5b8a4e'],
  ] as const)
    k.soft([0.25, 0.3, 0.14], 0.045, (p) => mix(c, '#23262c', p.y < 0.08 ? 0.45 : 0.1 * Math.sin(p.x * 60)), {
      at: [x, 0.155, z],
      turn: [-8, 9, 0],
      of: 'cloth',
    });
  for (const [x, c] of [
    [0.6, '#4d7ea6'],
    [1.48, '#a65a4d'],
  ] as const)
    k.box([0.15, 0.01, 0.2], c, { at: [x + 0.14, TOP + 0.006, 0.47], turn: [0, 6, 0], of: 'plain' }).box([0.14, 0.006, 0.19], '#f7f1e0', {
      at: [x + 0.14, TOP + 0.013, 0.47],
      turn: [0, 7, 0],
      of: 'plain',
    });
  m.turned(
    [
      [0, 0],
      [0.028, 0],
      [0.03, 0.11],
      [0.016, 0.132],
      [0.016, 0.15],
      [0, 0.151],
    ],
    '#74a9b8',
    { at: [-0.38, TOP, 0.46] },
  );

  /* The teacher's table with the class register. */
  k.soft([0.95, 0.035, 0.5], 0.01, grain, { at: [DESK[0], DESK[1] - 0.035, DESK[2]], of: 'wood' });
  for (const x of [-0.42, 0.42])
    for (const z of [-0.2, 0.2]) k.box([0.045, DESK[1] - 0.05, 0.045], WOOD, { at: [DESK[0] + x, (DESK[1] - 0.05) / 2, DESK[2] + z] });
  k.box([0.42, 0.014, 0.28], '#8b3f3a', { at: [DESK[0] - 0.12, DESK[1] - 0.01, DESK[2] - 0.04], of: 'plain' }).box(
    [0.4, 0.008, 0.26],
    '#f6efda',
    { at: [DESK[0] - 0.12, DESK[1] + 0.001, DESK[2] - 0.04], of: 'plain' },
  );

  /* The blackboard, one-sided like the wall it hangs on; the teacher stands before it. */
  shell.add(new THREE.PlaneGeometry(2.4, 1.1, 12, 8), (p) => mix('#24382f', '#31493d', 0.5 + 0.5 * Math.sin(p.x * 3 + Math.sin(p.y * 7))), {
    at: [0.6, 1.6, Z1 - 0.03],
    turn: [0, 180, 0],
    of: 'plain',
  });
  for (const y of [1.03, 2.17])
    shell.add(new THREE.PlaneGeometry(2.5, 0.06), WOOD, { at: [0.6, y, Z1 - 0.045], turn: [0, 180, 0], of: 'wood' });
  const chalk = board('আমার নাম', 1.1, 0.26, '#f3f0e4', '#2a4036', u);
  chalk.position.set(0.7, 1.82, Z1 - 0.05);
  chalk.rotation.y = Math.PI;
  group.add(chalk);

  /* A picture card for "I need water": lying down until she lifts it. */
  const card = new THREE.Group(),
    ck = new Kit(high);
  ck.soft([0.13, 0.17, 0.006], 0.003, '#fffaf0', { at: [0, 0.085, 0], of: 'plain' });
  for (const z of [0.0045, -0.0045])
    ck.box([0.056, 0.05, 0.002], '#5fb0d6', { at: [0, 0.066, z], of: 'plain' })
      .box([0.006, 0.09, 0.002], '#33454d', { at: [-0.031, 0.085, z], of: 'plain' })
      .box([0.006, 0.09, 0.002], '#33454d', { at: [0.031, 0.085, z], of: 'plain' })
      .box([0.068, 0.006, 0.002], '#33454d', { at: [0, 0.041, z], of: 'plain' });
  const cm = new THREE.Mesh(ck.merge(), placeMaterial(u, { grain: 0.02 }));
  cm.castShadow = true;
  card.add(cm);
  card.position.set(-0.02, TOP + 0.004, 0.42);
  group.add(card);

  /* Outside the bars and the door: a field, two trees, a low wall. */
  const far = new Kit(high);
  tree(far, [-6.2, -0.2, -0.6], 4.6, r, 2);
  tree(far, [4.6, -0.2, -9.2], 5.2, r, 2);
  if (high) tree(far, [-7.6, -0.2, 3.4], 5.2, r, 2);
  far.box([9, 1.2, 0.16], (p) => mix('#b0654a', '#96523c', 0.5 + 0.5 * Math.sin(p.x * 8 + p.y * 30)), {
    at: [1.6, 0.4, -7.4],
    of: 'brick',
  });
  const dome = sky(u, { top: '#6cabd2', low: '#e6ede2', glow: '#ffe8bc', sun: new THREE.Vector3(-0.7, 0.62, 0.3), cloud: 0.9 }),
    land = fields(u, { from: -60, to: 60, y: -0.2, near: '#86a354', far: '#a3b568', wet: '#a8c6c8', haze: '#d6e2d6' });
  const add = (q: Kit, mat: THREE.Material, cast = true) => {
    const x = new THREE.Mesh(q.merge(), mat);
    x.castShadow = cast;
    x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  };
  add(shell, placeMaterial(u, { grain: 0.05 }), false);
  add(k, placeMaterial(u, { grain: 0.07 }));
  add(m, placeMaterial(u, { roughness: 0.35, metalness: 0.4, grain: 0 }));
  add(far, placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }), false);
  group.add(dome, land);

  const hers = flock(u, ['#ffb08c', '#ffd27a', '#f7a3b2', '#ffe3b0', '#ff9f7a', '#f9c4a0'], high, 11),
    his = flock(u, ['#7fc0e6', '#9fd6c4', '#6fa9d8', '#b7dcf0', '#86c9b6'], high, 23);
  group.add(hers.group, his.group);
  let lift = 0;

  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'toya', at: [0, 0, 0], turn: 0, pose: 'sit' },
      { id: 'near', who: 'samir', at: [0.62, 0, 0], turn: -8, pose: 'toRight' },
      // He is here twice as well: in his seat, and on his feet when the teacher calls his name.
      { id: 'up', who: 'samir', at: [0.62, 0, 0.13], turn: 14, pose: 'standing' },
      { id: 'mate', who: 'tutul', at: [1.52, 0, 0], turn: -18, pose: 'toRight' },
      {
        id: 'teacher',
        who: 'nabila',
        at: [1.5, 0, 1.2],
        turn: -124,
        pose: 'standing',
        look: { tint: { cloth: '#d7e3b8', scarf: '#f3e7c4' } },
      },
      { id: 'boy', who: 'roton', at: [-0.12, 0, -1.3], turn: 6, pose: 'sit', extra: true },
      { id: 'girl', who: 'tuni', at: [0.58, 0, -1.3], turn: -6, pose: 'sit', extra: true },
      { id: 'came', who: 'toya', at: DOOR, turn: -12, pose: 'rooted' },
      { id: 'ma', who: 'salma', at: [1.98, 0, -2.62], turn: -36, pose: 'standing', look: { tint: { cloth: '#cfa8d8' } } },
    ],
    light: { sun: '#fff0cf', sunAt: [-3.4, 3.0, 1.9], sunPower: 3.3, sky: '#d9e8ec', ground: '#a89a80', fill: 1.12 },
    shots: {
      wide: { target: [0.45, 0.92, -0.2], dir: [-0.24, 0.16, 1], radius: 1.4, fov: 48, tall: [0.3, 0.95, 0] },
      face: { target: [0.0, 0.97, 0.06], dir: [-0.3, 0.02, 1], radius: 0.24, fov: 34 },
      body: { target: [0.0, 0.84, 0.12], dir: [-0.34, 0.08, 1], radius: 0.36, fov: 38 },
      pair: { target: [0.3, 0.86, 0.14], dir: [-0.12, 0.12, 1], radius: 0.56, fov: 42 },
      near: { target: [0.62, 0.97, 0.06], dir: [-0.4, 0.02, 1], radius: 0.25, fov: 35 },
      desk: { target: [0.02, TOP + 0.03, 0.54], dir: [-0.2, 0.42, 1], radius: 0.27, fov: 36 },
      row: { target: [0.64, TOP + 0.05, 0.54], dir: [-0.28, 0.34, 1], radius: 0.28, fov: 36 },
      up: { target: [0.63, 1.0, 0.16], dir: [-0.42, 0.04, 1], radius: 0.36, fov: 38 },
      stand: { target: [0.66, 0.86, 0.3], dir: [-0.3, 0.12, 1], radius: 0.52, fov: 42 },
      mate: { target: [1.52, 0.98, 0.06], dir: [-0.6, 0.02, 1], radius: 0.27, fov: 36 },
      door: { target: [1.72, 0.98, -2.4], dir: [-0.24, 0.05, 1], radius: 0.78, fov: 44, tall: [1.74, 1.0, -2.4] },
      came: { target: [DOOR[0], 1.02, DOOR[2] + 0.05], dir: [-0.34, 0.0, 1], radius: 0.26, fov: 35 },
      teacher: { target: [1.5, 1.36, 1.2], dir: [-0.9, 0.0, -0.42], radius: 0.34, fov: 38 },
      class: { target: [1.0, 0.95, 0.5], dir: [-0.62, 0.2, 1], radius: 1.35, fov: 50, tall: [1.05, 0.95, 0.6] },
      touch: { target: [0.28, 0.76, 0.3], dir: [-0.06, 0.4, 1], radius: 0.74, fov: 46, tall: [0.26, 0.76, 0.3] },
      hand: { target: [0.42, TOP + 0.05, 0.42], dir: [-0.16, 0.36, 1], radius: 0.3, fov: 38 },
    },
    marks: {
      card: [-0.02, TOP + 0.16, 0.44],
      nod: [0.0, 1.0, 0.16],
      whisper: [0.42, 0.92, 0.12],
      alone: [0.92, 0.86, -0.5],
      throat: [0, 0.82, 0.12],
    },
    update(t, dt, moving, stretch, s, still) {
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      const to = (n: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(n, want, rate, dt)),
        on = (id: string) => s.glow.includes(id),
        clock = moving ? t : 1.15;
      const ready = (id: string) => (s.touch.length > 0 ? !s.touch.includes(id) : stretch < 0.05),
        here = (id: string) => !s.away.includes(id);
      lift = to(lift, on('card') || ready('card') ? 1 : 0, 3);
      card.rotation.x = 1.5 * (1 - lift) - 0.12 * lift;
      // Her birds. They crowd at the collar, and each small step lets one of them go.
      const door = here('came'),
        free = [on('one') || on('two') || ready('card'), on('two') || ready('nod'), ready('whisper'), ready('alone'), false, false];
      hers.update(
        (i) => {
          const a = -1.15 + i * 0.46,
            tight = 0.35 + 0.65 * Math.min(1, stretch),
            neck: P3 = door ? [DOOR[0], 0.93, DOOR[2] + 0.03] : [0, 0.81, 0.05];
          if (!door && !here('hero')) return { at: HERS[i]!, show: false };
          if (on('gift') && i === 0) return { at: [0.5, TOP + 0.005, 0.42], turn: 60 };
          if (!door && free[i]) return i === 2 ? { at: [0.4, TOP + 0.005, 0.5], turn: 70 } : { at: HERS[i]!, turn: -30 + i * 34 };
          return {
            at: [
              neck[0] + Math.sin(a) * (0.095 + 0.045 * (1 - tight)),
              neck[1] + 0.018 * (i % 2) - 0.03 * (1 - tight),
              neck[2] + Math.cos(a) * (0.1 + 0.03 * (1 - tight)),
            ],
            turn: a * 57.3 + 180,
            shake: 0.5 * tight,
          } satisfies Perch;
        },
        { t, dt, moving, still },
      );
      // His birds. They want to go. One goes again and again, drags along, or is stuck; given time, all of them arrive, each in its own way.
      his.update(
        (i) => {
          const home = HIS[i]!,
            show = here('near') || here('up'),
            edge: P3 = [home[0] + 0.12, home[1], home[2] + 0.08];
          if (on('go')) return { at: [DESK[0] - 0.26 + i * 0.07, DESK[1] + 0.008, DESK[2] - 0.1 + (i % 2) * 0.09], turn: 20 * i, show };
          if (i > 0) return { at: home, turn: 14 + i * 5, show };
          const c = clock % 4.2,
            way = on('again')
              ? c < 3
                ? 0.36 * Math.sin(Math.PI * c) ** 2
                : Math.sin((Math.PI * (c - 3)) / 1.2) ** 2
              : on('long')
                ? 0.5 - 0.5 * Math.cos((clock * Math.PI) / 2.6)
                : 0;
          return {
            at: [
              THREE.MathUtils.lerp(home[0], edge[0], way),
              home[1] + (on('again') ? 0.05 * way : 0),
              THREE.MathUtils.lerp(home[2], edge[2], way),
            ],
            turn: 40,
            fly: on('again') ? 0.55 : on('long') ? 0.15 : 0,
            shake: on('block') ? 1.4 : 0,
            show,
          };
        },
        { t, dt, moving, still },
      );
    },
  };
};
