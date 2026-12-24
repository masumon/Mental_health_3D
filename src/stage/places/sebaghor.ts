import * as THREE from 'three';
import { Kit, colour, board, mix, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { isLying } from '../poses';
import { bedFrame, cup, mora, quilt, type Bed } from './bedside';
import { softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';
import { drawn, frame, halo, wall, type Wall } from './walls';

const X0 = -1.8,
  X1 = 1.75,
  X2 = 3.75,
  Z0 = -1.3,
  Z1 = 2.4,
  H = 2.6,
  WOOD = '#7d5a3e';
const BACK: Wall = { foot: [(X0 + X1) / 2, 0, Z0], turn: 0, w: X1 - X0, h: H },
  LEFT: Wall = { foot: [X0, 0, (Z0 + Z1) / 2], turn: 90, w: Z1 - Z0, h: H },
  RIGHT: Wall = { foot: [X1, 0, (Z0 + Z1) / 2], turn: -90, w: Z1 - Z0, h: H };
/** The mother's bed stands on the carer's right. Lying on her left side, she faces the stool. */
const HERS: Bed = { x: -1.1, top: 0.5, feet: 0.78, w: 0.96 };
/** The bed in the next room, where the carer hardly ever sleeps a whole night. */
const REST: Bed = { x: 2.78, top: 0.42, feet: 0.76, w: 0.98 };
const TEA: P3 = [0.56, 0.5, 0.2],
  STAND: P3 = [-0.42, 0.52, -1.06],
  SILL = 0.98,
  SHELF = 0.46;
/** The jobs of one day that somebody else could take, on a low shelf under the window. */
const JOBS: Record<string, P3> = {
  bag: [0.34, SHELF, Z0 + 0.2],
  tiffin: [0.78, SHELF, Z0 + 0.2],
  basin: [1.26, SHELF, Z0 + 0.2],
  lamp: [STAND[0] + 0.03, STAND[1], STAND[2]],
};
const TAKEN: Record<string, string> = { bag: 'ভাই', tiffin: 'ফিরোজা', basin: 'দুজনে', lamp: 'ভাই' };

/**
 * One room in a small town, where a daughter has looked after her mother for six years.
 * Her tea stands beside her. Each time she is called it goes cold, and the cups she never drank fill the window sill as `stretch` rises.
 * When somebody takes a job off her, some of those cups go. By night a lamp burns, and the spoon on the steel glass calls again.
 */
const make =
  (night: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      r = seeded(46),
      shell = new Kit(high),
      k = new Kit(high),
      m = new Kit(high).of('metal');

    /* Whitewash above, sea green below, a red line between them: a house that was built in good years. */
    const wash = (p: THREE.Vector3) =>
      Math.abs(p.y - 1.02) < 0.018
        ? new THREE.Color('#a8503c')
        : p.y < 1.02
          ? mix('#8fb5a4', '#7ea594', 0.5 + 0.5 * Math.sin(p.x * 2.1 + p.z * 1.7 + p.y * 3))
          : mix('#f0e8d2', '#e2d6b8', 0.5 + 0.5 * Math.sin(p.x * 1.6 + p.y * 2.3 + p.z));
    wall(shell, wash, BACK, [0.2, 1.32, SILL, 1.95]);
    wall(shell, wash, LEFT);
    wall(shell, wash, RIGHT, [-0.15, 0.75, 0, 2.0]);
    frame(shell, WOOD, BACK, [0.2, 1.32, SILL, 1.95], high ? 8 : 5);
    frame(shell, WOOD, RIGHT, [-0.15, 0.75, 0, 2.0]);
    const floor = (p: THREE.Vector3) => mix('#8d8a80', '#a29e90', 0.5 + 0.5 * Math.sin(p.x * 2.3 + Math.sin(p.z * 1.9)));
    shell.add(new THREE.PlaneGeometry(X2 - X0, Z1 - Z0, 40, 26).rotateX(-Math.PI / 2), floor, {
      at: [(X0 + X2) / 2, 0, (Z0 + Z1) / 2],
      of: 'floor',
    });
    shell.add(new THREE.PlaneGeometry(X2 - X0, Z1 - Z0, 4, 4).rotateX(Math.PI / 2), '#e6dcc4', {
      at: [(X0 + X2) / 2, H, (Z0 + Z1) / 2],
      of: 'plaster',
    });
    // The next room: two walls and a bed, seen through the door.
    wall(shell, wash, { foot: [(X1 + X2) / 2, 0, Z0], turn: 0, w: X2 - X1, h: H });
    wall(shell, wash, { foot: [X2, 0, (Z0 + Z1) / 2], turn: -90, w: Z1 - Z0, h: H });

    /* The bed is clean and the sheet is smooth. That is her work too. */
    bedFrame(k, HERS, WOOD, '#e4ecdf', '#8fb0a0');
    bedFrame(k, REST, WOOD, '#f0e2cc', '#c98a6a');
    mora(k, 0, 0);
    mora(k, 1.46, 0.02);
    // Beside the pillow: a small stand with a steel glass, and a spoon to call with.
    k.soft([0.34, 0.03, 0.32], 0.01, WOOD, { at: [STAND[0], STAND[1] - 0.015, STAND[2]], of: 'wood' });
    for (const x of [-0.13, 0.13])
      for (const z of [-0.12, 0.12]) k.rod([STAND[0] + x, 0, STAND[2] + z], [STAND[0] + x, STAND[1] - 0.03, STAND[2] + z], 0.016, WOOD);
    const GLASS: P3 = [STAND[0] - 0.09, STAND[1], STAND[2] + 0.08];
    m.turned(
      [
        [0, 0],
        [0.03, 0],
        [0.038, 0.1],
        [0.034, 0.1],
        [0.027, 0.006],
        [0, 0.005],
      ],
      '#c9d0cd',
      { at: GLASS },
    );
    // Her own stool-table: one cup of tea.
    k.turned(
      [
        [0, 0],
        [0.17, 0],
        [0.175, 0.02],
        [0, 0.022],
      ],
      WOOD,
      { at: [TEA[0], TEA[1] - 0.022, TEA[2]], of: 'wood' },
    );
    for (let i = 0; i < 3; i++) {
      const a = i * 2.094 + 0.5;
      k.rod(
        [TEA[0] + Math.cos(a) * 0.17, 0, TEA[2] + Math.sin(a) * 0.17],
        [TEA[0] + Math.cos(a) * 0.1, TEA[1] - 0.02, TEA[2] + Math.sin(a) * 0.1],
        0.014,
        WOOD,
      );
    }

    /* Under the window: the sill, and a low shelf with the jobs of the day. */
    k.box([1.24, 0.03, 0.26], '#d9cdb0', { at: [0.76, SILL + 0.005, Z0 + 0.12], of: 'wood' });
    k.box([1.42, 0.028, 0.34], WOOD, { at: [0.82, SHELF - 0.014, Z0 + 0.2], of: 'wood' });
    for (const x of [0.14, 1.5]) k.box([0.03, SHELF - 0.028, 0.32], WOOD, { at: [x, (SHELF - 0.028) / 2, Z0 + 0.2], of: 'wood' });
    {
      const [x, y, z] = JOBS.bag!;
      k.soft(
        [0.2, 0.22, 0.12],
        0.02,
        (p) =>
          Math.abs(p.y - y - 0.12) < 0.035 && Math.abs(p.x - x) < 0.055
            ? new THREE.Color('#3f8f6a')
            : mix('#e9dcc0', '#d8c8a4', 0.5 + 0.5 * Math.sin(p.x * 60 + p.y * 40)),
        { at: [x, y + 0.11, z], turn: [0, 8, 0], of: 'plain' },
      );
    }
    {
      const [x, y, z] = JOBS.tiffin!;
      for (let i = 0; i < 3; i++)
        m.turned(
          [
            [0, 0],
            [0.076, 0],
            [0.08, 0.008],
            [0.08, 0.062],
            [0.083, 0.066],
            [0, 0.068],
          ],
          '#c4ccc9',
          { at: [x, y + i * 0.068, z] },
        );
      m.pipe(
        [
          [x - 0.088, y + 0.02, z],
          [x - 0.088, y + 0.23, z],
          [x, y + 0.27, z],
          [x + 0.088, y + 0.23, z],
          [x + 0.088, y + 0.02, z],
        ],
        0.006,
        '#aab3b0',
        16,
      );
    }
    {
      const [x, y, z] = JOBS.basin!;
      k.turned(
        [
          [0, 0],
          [0.11, 0],
          [0.165, 0.09],
          [0.172, 0.092],
          [0.158, 0.09],
          [0.105, 0.01],
          [0, 0.01],
        ],
        '#5fa3c4',
        { at: [x, y, z], of: 'plain' },
      ).soft(
        [0.24, 0.07, 0.17],
        0.026,
        (p) => (Math.abs(((p.x + 5) % 0.08) - 0.04) < 0.008 ? new THREE.Color('#c9705a') : new THREE.Color('#f6eede')),
        { at: [x, y + 0.1, z], turn: [0, 12, 4], of: 'cloth' },
      );
    }
    // Clean sheets, folded, on a shelf over the foot of the bed.
    k.box([0.5, 0.03, 0.34], WOOD, { at: [X0 + 0.28, 1.5, 1.72], turn: [0, 90, 0], of: 'wood' });
    ['#c8d8e4', '#f3e4cc', '#a9c2b8', '#e8c3b0'].forEach((c, i) =>
      k.soft([0.4, 0.05, 0.28], 0.02, c, { at: [X0 + 0.24, 1.54 + i * 0.05, 1.72], turn: [0, 90 + i * 2, 0], of: 'cloth' }),
    );

    const cloth = placeMaterial(u, { grain: 0.08, side: THREE.DoubleSide });
    const add = (g: THREE.BufferGeometry, mat: THREE.Material, cast = true) => {
      const x = new THREE.Mesh(g, mat);
      x.castShadow = cast;
      x.receiveShadow = true;
      x.frustumCulled = false;
      group.add(x);
      return x;
    };
    add(shell.merge(), placeMaterial(u, { grain: 0.05 }), false);
    add(k.merge(), cloth);
    add(m.merge(), placeMaterial(u, { roughness: 0.3, metalness: 0.5, grain: 0 }));
    const COLOURS = ['#c9604e', '#e9dfc6', '#4f8a83', '#e9dfc6', '#d9a24e', '#e9dfc6'];
    const flat = add(quilt(high, HERS, false, COLOURS, '#7d3a34'), cloth),
      turned = add(quilt(high, HERS, true, COLOURS, '#7d3a34'), cloth);
    const own = add(quilt(high, REST, false, ['#7fa7c9', '#eef0e6', '#e0b05c', '#eef0e6'], '#4f6f8f'), cloth);

    /* A photograph from before: mother upright, two children. It is a drawing, not a real family. */
    const photo = drawn(
      0.36,
      0.28,
      (g, w, h) => {
        g.fillStyle = '#6a4a34';
        g.fillRect(0, 0, w, h);
        g.fillStyle = '#e7d8b4';
        g.fillRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        for (const [x, s, c] of [
          [0.5, 1, '#5f7f9a'],
          [0.27, 0.66, '#c9705a'],
          [0.73, 0.62, '#7fa06a'],
        ] as const) {
          g.fillStyle = c;
          g.beginPath();
          g.ellipse(w * x, h * 0.98, w * 0.16 * s, h * 0.44 * s, 0, 0, 7);
          g.fill();
          g.fillStyle = '#9a6a48';
          g.beginPath();
          g.arc(w * x, h * (0.92 - 0.48 * s), w * 0.066 * (0.6 + 0.4 * s), 0, 7);
          g.fill();
        }
        g.fillStyle = '#e7d8b4';
        g.fillRect(w * 0.06, h * 0.9, w * 0.88, h * 0.02);
      },
      220,
    );
    photo.position.set(-1.1, 1.72, Z0 + 0.02);
    group.add(photo);

    /* Outside. */
    const far = new Kit(high);
    tree(far, [1.6, -0.4, -5.2], 4.4, r, 2);
    tree(far, [-0.6, -0.4, -7.0], 5.2, r, 2);
    far.box([18, 0.1, 10], night ? '#33413a' : '#8fa25f', { at: [0.6, -0.4, -7], of: 'earth' });
    add(far.merge(), placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }), false);
    const dome = sky(
      u,
      night
        ? { top: '#141d38', low: '#33405f', glow: '#9fb4e0', sun: new THREE.Vector3(0.35, 0.42, -1), cloud: 0.35 }
        : { top: '#86b9d0', low: '#efe4c8', glow: '#ffe2aa', sun: new THREE.Vector3(0.5, 0.6, -0.8), cloud: 0.7 },
    );
    group.add(dome);

    /* The tea: a warm cup, the steam, and the skin that comes when nobody drinks it. */
    const white = placeMaterial(u, { grain: 0.01, roughness: 0.35 }),
      china = cup(high),
      mug = add(china, white);
    mug.position.set(...TEA);
    const drink = new THREE.MeshStandardMaterial({ color: '#b5713a', roughness: 0.18 }),
      top = new THREE.Mesh(new THREE.CircleGeometry(0.0355, 24).rotateX(-Math.PI / 2), drink);
    top.position.set(TEA[0], TEA[1] + 0.054, TEA[2]);
    const skin = new THREE.Mesh(
      new THREE.CircleGeometry(0.034, 24).rotateX(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: '#d9bfa0', roughness: 0.9, transparent: true, opacity: 0 }),
    );
    skin.position.set(TEA[0], TEA[1] + 0.0552, TEA[2]);
    group.add(top, skin);
    const dots = softDot(),
      steam = Array.from({ length: 4 }, () => {
        const q = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: dots, color: '#fff8ea', transparent: true, opacity: 0, depthWrite: false }),
        );
        group.add(q);
        return q;
      });
    // The cups of other days.
    const cold = new THREE.MeshStandardMaterial({ color: '#8d6a4c', roughness: 0.75 }),
      disk = new THREE.CircleGeometry(0.0355, 16).rotateX(-Math.PI / 2);
    const cups = Array.from({ length: 16 }, (_, i) => {
      const g = new THREE.Group(),
        a = new THREE.Mesh(china, white),
        b = new THREE.Mesh(disk, cold);
      a.castShadow = true;
      b.position.y = 0.054;
      g.add(a, b);
      g.position.set(0.25 + (i % 8) * 0.145 + (i > 7 ? 0.04 : 0), SILL + 0.022, Z0 + (i > 7 ? 0.09 : 0.19));
      g.rotation.y = i * 1.9;
      group.add(g);
      return { g, now: 0 };
    });

    /* The spoon that calls, with rings that can be seen by those who cannot hear them. */
    const sp = new Kit(high).of('metal');
    sp.rod([0, 0, 0], [0, 0.13, 0], 0.0035, '#c9d0cd').ball(0.015, '#c9d0cd', { at: [0, 0, 0], scale: [1, 1.4, 0.4] });
    const spoon = add(sp.merge(), placeMaterial(u, { roughness: 0.3, metalness: 0.5, grain: 0 }));
    spoon.position.set(GLASS[0] + 0.055, GLASS[1] + 0.085, GLASS[2]);
    const waves = [0, 1, 2].map(() => {
      const q = new THREE.Mesh(
        new THREE.RingGeometry(0.93, 1, 48),
        new THREE.MeshBasicMaterial({ color: '#ffe9b8', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
      );
      q.position.set(GLASS[0], GLASS[1] + 0.1, GLASS[2]);
      group.add(q);
      return q;
    });

    /* The lamp for the night, and the name of whoever has taken a job. */
    const lp = new Kit(high).turned(
      [
        [0, 0],
        [0.05, 0],
        [0.05, 0.02],
        [0.018, 0.035],
        [0.018, 0.06],
        [0, 0.06],
      ],
      '#4f7f93',
      { at: [JOBS.lamp![0] + 0.05, JOBS.lamp![1], JOBS.lamp![2] - 0.04], of: 'plain' },
    );
    add(lp.merge(), white);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.036, 18, 14), new THREE.MeshBasicMaterial({ color: '#ffd592' }));
    bulb.position.set(JOBS.lamp![0] + 0.05, JOBS.lamp![1] + 0.095, JOBS.lamp![2] - 0.04);
    const glow = halo('#ffc068', night ? 1.7 : 0.4, bulb.position.toArray() as P3);
    group.add(bulb, glow);
    const tags = Object.keys(JOBS).map((id) => {
      const p = JOBS[id]!,
        b = board(TAKEN[id]!, 0.19, 0.08, '#7a3f22', '#ffe08a', u);
      b.position.set(p[0] + (id === 'lamp' ? -0.02 : 0), p[1] + (id === 'lamp' ? 0.2 : 0.33), p[2] + 0.1);
      b.scale.setScalar(0.001);
      group.add(b);
      return { id, b, now: 0 };
    });

    let warm = 1,
      rest = 0,
      ring = 0;
    return {
      group,
      hero: 'hero',
      cast: night
        ? [
            { id: 'hero', who: 'rahima', at: [0, 0, 0], turn: 0, pose: 'doze', look: { tint: { cloth: '#7f9f8a' } } },
            {
              id: 'mother',
              who: 'dadi',
              at: [HERS.x, HERS.top - 0.07, HERS.feet - 0.03],
              turn: 0,
              pose: 'side',
              look: { tint: { cloth: '#e6e0d0' } },
            },
            { id: 'up', who: 'arif', at: [0, 0, 0], turn: 0, pose: 'tired', look: { tint: { cloth: '#8fb0d0' } } },
            {
              id: 'asleep',
              who: 'rahima',
              at: [REST.x, REST.top - 0.07, REST.feet - 0.02],
              turn: 0,
              pose: 'rested',
              look: { tint: { cloth: '#7f9f8a' } },
            },
          ]
        : [
            { id: 'hero', who: 'rahima', at: [0, 0, 0], turn: 0, pose: 'sit', look: { tint: { cloth: '#7f9f8a' } } },
            {
              id: 'mother',
              who: 'dadi',
              at: [HERS.x, HERS.top - 0.07, HERS.feet - 0.03],
              turn: 0,
              pose: 'abed',
              look: { tint: { cloth: '#e6e0d0' } },
            },
            { id: 'near', who: 'arif', at: [1.12, 0, 0.72], turn: -112, pose: 'standing', look: { tint: { cloth: '#8fb0d0' } } },
            { id: 'by', who: 'khala', at: [1.2, 0, 0.5], turn: -106, pose: 'wonder', look: { tint: { cloth: '#d08a5e' } } },
          ],
      light: night
        ? { sun: '#ffc27a', sunAt: [-1.2, 2.0, 1.6], sunPower: 1.5, sky: '#5f6f9c', ground: '#4a3f48', fill: 0.62, air: 0.3 }
        : { sun: '#fff0cc', sunAt: [1.9, 2.9, 2.2], sunPower: 2.7, sky: '#dbe5e2', ground: '#8f8a78', fill: 1.05 },
      shots: {
        wide: { target: [-0.25, 0.86, -0.1], dir: [0.34, 0.2, 1], radius: 1.32, fov: 50, tall: [-0.3, 0.86, -0.1] },
        room: { target: [0.0, 0.98, -0.3], dir: [0.12, 0.2, 1], radius: 1.55, fov: 54, tall: [0.1, 0.98, -0.3] },
        face: { target: [0, 1.14, 0.06], dir: [0.34, 0.02, 1], radius: 0.26, fov: 34 },
        body: { target: [0, 0.95, 0.06], dir: [0.36, 0.06, 1], radius: 0.4, fov: 38 },
        mother: { target: [-1.02, 0.68, -0.8], dir: [1, 0.42, 0.62], radius: 0.28, fov: 36 },
        pair: { target: [-0.5, 0.88, -0.2], dir: [0.42, 0.3, 1], radius: 0.82, fov: 46 },
        tea: { target: [TEA[0], TEA[1] + 0.06, TEA[2]], dir: [0.1, 0.62, 1], radius: 0.16, fov: 34 },
        sill: { target: [0.76, 1.1, Z0 + 0.1], dir: [0.34, 0.16, 1], radius: 0.66, fov: 42 },
        near: { target: [1.12, 1.44, 0.72], dir: [-1, 0.04, 0.42], radius: 0.32, fov: 38 },
        by: { target: [1.2, 1.36, 0.5], dir: [-1, 0.02, 0.6], radius: 0.32, fov: 38 },
        three: { target: [0.1, 1.0, 0.1], dir: [-0.28, 0.24, 1], radius: 1.35, fov: 52, tall: [0.2, 1.0, 0.2] },
        bell: { target: [STAND[0] - 0.05, STAND[1] + 0.09, STAND[2] + 0.04], dir: [0.5, 0.4, 1], radius: 0.24, fov: 36 },
        touch: { target: [0.44, 0.76, Z0 + 0.2], dir: [0.06, 0.3, 1], radius: 1.04, fov: 48, tall: [0.44, 0.76, Z0 + 0.2] },
        sleep: { target: [2.78, 0.52, -0.3], dir: [0.34, 0.8, 1], radius: 0.82, fov: 46 },
        cheek: { target: [2.78, 0.62, -0.86], dir: [0.5, 0.75, 0.8], radius: 0.26, fov: 34 },
      },
      marks: {
        bag: [JOBS.bag![0], JOBS.bag![1] + 0.13, JOBS.bag![2] + 0.08],
        tiffin: [JOBS.tiffin![0], JOBS.tiffin![1] + 0.13, JOBS.tiffin![2] + 0.1],
        basin: [JOBS.basin![0], JOBS.basin![1] + 0.1, JOBS.basin![2] + 0.16],
        lamp: bulb.position.toArray() as P3,
        tea: [TEA[0], TEA[1] + 0.07, TEA[2]],
        sill: [0.76, SILL + 0.1, Z0 + 0.16],
        bell: GLASS,
      },
      update(t, dt, moving, stretch, s, still) {
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        const to = (n: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(n, want, rate, dt)),
          clock = moving ? t : 1.4,
          dim = 1 - 0.85 * u.uDim.value;
        const taken = (id: string) => (s.touch.length > 0 ? !s.touch.includes(id) : s.glow.includes('shared'));
        // Lying on her back she has the flat quilt, on her side the higher one; nobody sleeps in the next room until somebody else stays up.
        const pose = s.poses.mother ?? (night ? 'side' : 'abed'),
          over = pose === 'side' || pose === 'abed';
        flat.visible = isLying(pose) && !over;
        turned.visible = over;
        own.visible = night && !s.away.includes('asleep');
        warm = to(warm, s.glow.includes('tea') || stretch < 0.12 ? 1 : 0, 0.9);
        steam.forEach((q, i) => {
          const c = (clock * 0.2 + i / 4) % 1;
          q.position.set(TEA[0] + 0.014 * Math.sin(clock + i * 2.1), TEA[1] + 0.075 + c * 0.2, TEA[2]);
          q.scale.setScalar(0.03 + 0.08 * c);
          q.material.opacity = 0.42 * warm * Math.sin(Math.PI * c) * dim;
        });
        drink.color.copy(colour('#7f5a40')).lerp(colour('#b86f34'), warm);
        skin.material.opacity = 0.75 * (1 - warm);
        const many = Math.round(stretch * cups.length);
        cups.forEach((c, i) => {
          c.now = to(c.now, i < many ? 1 : 0, 3.5);
          c.g.scale.setScalar(0.001 + c.now);
          c.g.visible = c.now > 0.02;
        });
        ring = to(ring, s.glow.includes('bell') ? 1 : 0, 5);
        const beat = (clock * 0.5) % 1;
        spoon.rotation.z = 0.12 + 0.3 * ring * Math.max(0, Math.sin(beat * Math.PI * 6)) * (beat < 0.5 ? 1 : 0);
        waves.forEach((q, i) => {
          const c = (clock * 0.5 + i * 0.16) % 1;
          q.scale.setScalar(0.04 + 0.42 * c);
          q.material.opacity = 0.65 * ring * (1 - c) * smooth(0, 0.1, c) * dim;
        });
        rest = to(rest, night ? 1 : taken('lamp') ? 0.6 : 0, 2);
        glow.material.opacity = rest * 0.7 * (1 + 0.03 * Math.sin(clock * 7)) * dim;
        bulb.material.color.copy(colour('#8a8272')).lerp(colour('#ffdf9e'), rest).multiplyScalar(dim);
        photo.material.color.setScalar((night ? 0.34 : 0.92) * dim);
        tags.forEach((q) => {
          q.now = to(q.now, taken(q.id) ? 1 : 0, 5);
          q.b.scale.setScalar(0.001 + q.now);
          q.b.visible = q.now > 0.02;
        });
      },
    };
  };
export const sebaghor = make(false);
export const sebaraat = make(true);
