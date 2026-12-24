import * as THREE from 'three';
import { Kit, grass, hut, mix, placeMaterial, seeded, tree, type P3 } from '../kit';
import { soil } from './iskul';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

const BAMBOO = '#b99a66';
const BUCKET: P3 = [-0.78, 0.05, -0.42],
  TUB: P3 = [0.24, 0.04, 0.4],
  FENCE = -1.6;

/**
 * The yard behind Tuni's house, early: a tube well, a tub of suds, a low fence with the sun on it. The wet sheet lies in a heap in the tub
 * (`wet`) or is spread over the fence to dry (`open`). `pot` shows the bucket under the spout: it fills as `stretch` rises, and runs over.
 */
export const chador: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    k = new Kit(high),
    m = new Kit(high).of('metal'),
    far = new Kit(high),
    r = seeded(58);

  k.add(new THREE.PlaneGeometry(14, 11, high ? 44 : 22, high ? 34 : 18).rotateX(-Math.PI / 2), soil, { at: [0, 0, -1.6], of: 'earth' });
  k.soft([1.05, 0.06, 1.0], 0.02, (p) => mix('#a9a498', '#8f8a7e', 0.5 + 0.5 * Math.sin(p.x * 7 + p.z * 5)), {
    at: [-0.86, 0.02, -0.66],
    of: 'floor',
  });
  // Tube well, painted green, worn where hands go.
  const W: P3 = [-0.8, 0.04, -0.86];
  m.rod(W, [W[0], 0.66, W[2]], 0.05, '#3f7d62').turned(
    [
      [0, 0],
      [0.078, 0],
      [0.084, 0.19],
      [0.05, 0.24],
      [0, 0.24],
    ],
    '#3f7d62',
    { at: [W[0], 0.66, W[2]] },
  );
  m.pipe(
    [
      [W[0], 0.76, W[2]],
      [W[0], 0.76, W[2] + 0.26],
      [W[0], 0.71, W[2] + 0.4],
      [W[0], 0.64, W[2] + 0.43],
    ],
    0.028,
    '#3f7d62',
    14,
  );
  m.rod([W[0], 0.88, W[2]], [W[0], 1.02, W[2]], 0.014, '#8b9290').pipe(
    [
      [W[0], 1.0, W[2] + 0.06],
      [W[0], 1.03, W[2] - 0.06],
      [W[0], 0.92, W[2] - 0.34],
      [W[0], 0.76, W[2] - 0.5],
    ],
    0.018,
    '#365f4e',
    12,
  );
  // The bucket: open, so that one sees how full it is.
  m.turned(
    [
      [0, 0.008],
      [0.1, 0.008],
      [0.145, 0.24],
      [0.153, 0.246],
      [0.15, 0.25],
      [0.138, 0.24],
      [0.094, 0.012],
      [0, 0.012],
    ],
    '#b7bdbb',
    { at: BUCKET },
  );
  // The tub, wide and low.
  m.turned(
    [
      [0, 0],
      [0.22, 0],
      [0.285, 0.13],
      [0.3, 0.135],
      [0.296, 0.142],
      [0.275, 0.136],
      [0.212, 0.01],
      [0, 0.01],
    ],
    '#aeb5b3',
    { at: TUB },
  );
  for (let i = 0; i < (high ? 26 : 12); i++) {
    const a = r() * 6.283,
      d = 0.06 + r() * 0.17;
    k.ball(0.012 + r() * 0.02, '#f4f8f6', {
      at: [TUB[0] + Math.cos(a) * d, TUB[1] + 0.112, TUB[2] + Math.sin(a) * d],
      scale: [1, 0.6, 1],
      of: 'plain',
    });
  }
  // Low fence of split bamboo, no higher than a child's chest.
  for (let i = 0; i < 9; i++) k.rod([-2.2 + i * 0.55, 0, FENCE], [-2.2 + i * 0.55 + 0.02, 0.86, FENCE], 0.018, i % 2 ? BAMBOO : '#a4844f');
  for (const y of [0.3, 0.8]) k.rod([-2.3, y, FENCE + 0.02], [2.3, y + 0.01, FENCE + 0.02], 0.02, '#b08f58');
  // Grandmother's cane stool.
  k.of('straw')
    .turned(
      [
        [0, 0],
        [0.16, 0],
        [0.165, 0.03],
        [0.11, 0.18],
        [0.12, 0.22],
        [0.165, 0.37],
        [0.17, 0.4],
        [0, 0.41],
      ],
      (p) => (Math.floor(Math.atan2(p.z - 0.18, p.x + 1.45) * 7 + p.y * 9) % 2 ? new THREE.Color('#c29a5e') : new THREE.Color('#a67c48')),
      { at: [-1.45, 0, 0.18] },
    )
    .of(null);
  // The path to the washroom: four bricks, a small tin door that stands open, a lamp beside it.
  for (let i = 0; i < 4; i++)
    k.soft([0.3, 0.05, 0.2], 0.01, '#a65a3f', { at: [1.35 + i * 0.12, 0.02, -0.7 - i * 0.42], turn: [0, 14, 0], of: 'brick' });
  far
    .of('metal')
    .box([1.05, 1.75, 0.05], '#8ea09c', { at: [2.35, 0.9, -3.4] })
    .box([0.05, 1.75, 1.0], '#7e918d', { at: [1.84, 0.9, -2.9] })
    .box([1.2, 0.05, 1.2], '#a4533c', { at: [2.35, 1.82, -2.9], turn: [7, 0, 0] })
    .of(null);
  for (let i = 0; i < (high ? 40 : 16); i++) grass(k, [(i % 2 ? 1 : -1) * (2.7 + r() * 3.4), 0, 2 - r() * 6], 0.1 + r() * 0.12, r);
  hut(far, [-4.2, 0, -4.4], 26, '#8f9a98', r);
  tree(far, [0.6, 0, -4.6], 3.8, r, high ? 2 : 1);
  tree(far, [4.8, 0, -5.4], 4.4, r, high ? 2 : 1);
  for (let i = 0; i < 5; i++) tree(far, [-11 + i * 5.2 + r(), -0.1, -14 - r() * 4], 4.4 + r() * 1.6, r, 1);

  /* The sheet, twice: a heap in the tub, and spread over the fence. */
  const print = (p: THREE.Vector3) =>
    Math.hypot(((p.x + 9) % 0.2) - 0.1, ((p.y + 9) % 0.2) - 0.1) < 0.032 ? new THREE.Color('#d9826a') : new THREE.Color('#ece4cf');
  const heapKit = new Kit(high).of('cloth'),
    N = high ? 20 : 12;
  heapKit.sheet(
    Array.from({ length: N }, (_, i) =>
      Array.from({ length: N }, (_, j) => {
        const a = (i / (N - 1)) * 2 - 1,
          b = (j / (N - 1)) * 2 - 1,
          d = Math.min(1, Math.hypot(a, b));
        return [a * 0.2, 0.085 + 0.1 * (1 - d * d) + 0.018 * Math.sin(a * 9 + b * 5) * (1 - d) + 0.012 * Math.sin(b * 13), b * 0.2] as P3;
      }),
    ),
    print,
    { at: TUB },
  );
  const dryKit = new Kit(high).of('cloth'),
    rows = high ? 16 : 10;
  // Over the top rail: a short side behind, a long side in front.
  dryKit.sheet(
    Array.from({ length: rows }, (_, i) =>
      Array.from({ length: 17 }, (_, j) => {
        const v = i / (rows - 1),
          along = v * 1.12 - 0.36,
          fold = 0.018 * Math.sin(j * 1.15) * Math.min(1, Math.abs(along) * 4);
        return [
          -0.35 + j * 0.095,
          0.845 - Math.abs(along),
          FENCE + 0.02 + (along < 0 ? -0.035 : 0.035) * Math.min(1, Math.abs(along) * 12) + fold,
        ] as P3;
      }),
    ),
    print,
  );
  const heap = new THREE.Mesh(heapKit.merge(), placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide, color: '#c9d2d0' })),
    dry = new THREE.Mesh(dryKit.merge(), placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide }));

  const clear = () => new THREE.MeshBasicMaterial({ color: '#9fd0dc', transparent: true, opacity: 0.85, depthWrite: false });
  const level = new THREE.Mesh(new THREE.CircleGeometry(1, 30).rotateX(-Math.PI / 2), clear()),
    stream = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.01, 1, 8), clear()),
    pool = new THREE.Mesh(new THREE.CircleGeometry(1, 30).rotateX(-Math.PI / 2), clear());
  pool.position.set(BUCKET[0], 0.056, BUCKET[2]);
  level.renderOrder = stream.renderOrder = 3;
  pool.renderOrder = 2;

  const ground = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0, side: THREE.DoubleSide })),
    land = new THREE.Mesh(far.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }));
  for (const x of [ground, metal, heap, dry]) {
    x.castShadow = x !== ground;
    x.receiveShadow = true;
  }
  for (const x of [ground, metal, heap, dry, land]) x.frustumCulled = false;
  const dome = sky(u, { top: '#8dbad4', low: '#f7e2bd', glow: '#ffd08a', sun: new THREE.Vector3(0.6, 0.25, 0.7), cloud: 0.45 });
  group.add(
    dome,
    ground,
    metal,
    land,
    heap,
    dry,
    level,
    stream,
    pool,
    fields(u, { from: -75, to: 75, y: -0.06, near: '#86a94c', far: '#adb068', wet: '#cfe0df', haze: '#eadfbf' }),
  );

  let full = 0.15,
    over = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'tuni', at: [0, 0, 0], turn: 8, pose: 'standing' },
      { id: 'near', who: 'karim', at: [0.76, 0, 0.42], turn: -88, pose: 'kneelCalm' },
      { id: 'by', who: 'dadi', at: [-1.45, 0, 0.18], turn: 64, pose: 'sit' },
    ],
    light: { sun: '#ffe2b0', sunAt: [2.8, 2.4, 2.6], sunPower: 2.6, sky: '#cfe0ec', ground: '#a98f68', fill: 1.2 },
    shots: {
      wide: { target: [-0.1, 0.8, -0.2], dir: [0.12, 0.12, 1], radius: 1.35, fov: 50, tall: [0.05, 0.85, -0.2] },
      face: { target: [0.0, 1.0, 0.04], dir: [0.2, 0.03, 1], radius: 0.25, fov: 34 },
      by: { target: [-1.42, 0.98, 0.2], dir: [0.75, 0.04, 0.8], radius: 0.36, fov: 38 },
      bucket: { target: [BUCKET[0], 0.32, BUCKET[2]], dir: [0.2, 0.75, 1], radius: 0.42, fov: 40 },
      pair: { target: [0.32, 0.72, 0.2], dir: [-0.1, 0.16, 1], radius: 0.66, fov: 44 },
      tub: { target: [TUB[0] + 0.04, 0.32, TUB[2]], dir: [-0.12, 0.6, 1], radius: 0.42, fov: 40 },
      near: { target: [0.68, 0.98, 0.42], dir: [-0.7, 0.02, 1], radius: 0.32, fov: 38 },
      fence: { target: [0.36, 0.6, FENCE + 0.3], dir: [0.12, 0.16, 1], radius: 0.95, fov: 46 },
      path: { target: [1.7, 0.85, -1.9], dir: [-0.35, 0.16, 1], radius: 1.1, fov: 48 },
    },
    marks: {
      pot: [BUCKET[0], BUCKET[1] + 0.3, BUCKET[2]],
      wet: [TUB[0], TUB[1] + 0.22, TUB[2]],
      open: [0.4, 0.7, FENCE + 0.1],
      door: [2.3, 1.1, -2.8],
    },
    update(t, dt, moving, stretch, s, still) {
      const go = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        on = (id: string) => s.glow.includes(id),
        lit = 1 - 0.85 * u.uDim.value,
        time = moving ? t : 1.3;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      dry.visible = on('open');
      heap.visible = !dry.visible;
      // It fills without a sound while nobody looks, and then runs over.
      full = go(full, on('pot') ? Math.min(1, 0.15 + stretch * 0.95) : 0.15, 0.7);
      over = go(over, on('pot') && stretch > 0.8 ? 1 : 0, 0.8);
      const y = BUCKET[1] + 0.02 + 0.222 * full;
      level.position.set(BUCKET[0], y, BUCKET[2]);
      level.scale.setScalar((0.096 + 0.043 * full) * (1 + 0.004 * Math.sin(time * 5)));
      stream.visible = on('pot');
      stream.position.set(W[0], (0.63 + y) / 2, W[2] + 0.432);
      stream.scale.set(1 + 0.1 * Math.sin(time * 9), 0.63 - y, 1);
      pool.visible = over > 0.02;
      pool.scale.set(0.3 * over, 1, 0.24 * over);
      (level.material as THREE.MeshBasicMaterial).opacity = 0.85 * lit;
      (stream.material as THREE.MeshBasicMaterial).opacity = 0.55 * lit;
      (pool.material as THREE.MeshBasicMaterial).opacity = 0.4 * over * lit;
    },
  };
};
