import * as THREE from 'three';
import { Kit, hut, mix, placeMaterial, seeded, tree, type P3 } from '../kit';
import { BAMBOO, WALL, WOOD, cup, distance, lights, plinth, yard } from './kash';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

/**
 * A neighbour's porch behind a bamboo fence, a year after her son died by suicide. How he died is not shown and
 * not asked. What is shown is what came after: people who turn away in the lane, and small grey words over the
 * fence. His football lies in the shade of the porch, and has light on it only when someone asks how he lived.
 */
export const chup: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(47),
    k = new Kit(high),
    glow = lights(group);
  const mesh = (g: Kit, opt: Parameters<typeof placeMaterial>[1] = {}) => {
    const x = new THREE.Mesh(g.merge(), placeMaterial(u, { grain: 0.04, side: THREE.DoubleSide, ...opt }));
    x.castShadow = x.receiveShadow = true;
    group.add(x);
    return x;
  };
  plinth(k);
  // A wall of woven bamboo, with the door shut.
  const wall: P3[][] = [];
  for (let i = 0; i <= 24; i++)
    wall.push(Array.from({ length: 73 }, (_, j) => [-3.2 + j * 0.0848, 0.4 + i * 0.0925, WALL + ((i + j) % 2) * 0.014] as P3));
  k.sheet(wall, (p) => mix('#c3a56c', '#97794a', 0.5 + 0.5 * Math.sin(p.x * 37) * Math.sin(p.y * 34)), { of: 'straw' });
  for (let i = 0; i < 6; i++) k.rod([-3.1 + i * 1.22, 0.4, WALL + 0.03], [-3.1 + i * 1.22, 2.6, WALL + 0.03], 0.024, BAMBOO);
  for (const y of [1.0, 1.75]) k.rod([-3.2, y, WALL + 0.035], [2.9, y, WALL + 0.035], 0.016, BAMBOO);
  k.box([0.86, 1.72, 0.045], (p) => mix('#6d7f86', '#54656c', 0.5 + 0.5 * Math.sin(p.x * 46)), { at: [-1.35, 1.26, -1.12] })
    .box([0.86, 0.06, 0.02], '#4b5a60', { at: [-1.35, 1.75, -1.09] })
    .box([0.86, 0.06, 0.02], '#4b5a60', { at: [-1.35, 0.75, -1.09] });
  for (const s of [-1, 1]) k.box([0.07, 1.84, 0.06], WOOD, { at: [-1.35 + s * 0.455, 1.26, -1.11] });
  k.box([1.04, 0.07, 0.06], WOOD, { at: [-1.35, 2.15, -1.11] });
  k.turned(
    [
      [0, 0],
      [0.12, 0],
      [0.2, 0.12],
      [0.2, 0.22],
      [0.1, 0.33],
      [0.13, 0.38],
    ],
    '#9a5c40',
    { at: [-2.4, 0.41, -0.6], of: 'mud' },
  );
  k.box([1.3, 0.012, 0.8], (p) => mix('#cdb37a', '#a98c55', 0.5 + 0.5 * Math.sin(p.z * 80)), { at: [0.35, 0.414, -0.4], of: 'straw' });
  yard(k, r, high);
  // A low bamboo fence on the right; the lane is behind it.
  for (let i = 0; i < 20; i++)
    k.rod(
      [1.75 + i * 0.2, -0.03, -1.55 - i * 0.02],
      [1.75 + i * 0.2 + 0.02 * Math.sin(i * 3), 0.92 + 0.07 * Math.sin(i * 1.9), -1.55 - i * 0.02],
      0.017,
      i % 3 ? '#b0955f' : '#99804f',
    );
  for (const y of [0.35, 0.72]) k.rod([1.7, y, -1.52], [5.6, y, -1.92], 0.014, BAMBOO);
  k.box([0.3, 0.012, 0.15], WOOD, { at: [0.34, 0.42, 0.04] });
  mesh(k, { grain: 0.1 }).frustumCulled = false;
  for (const [x, turn] of [
    [0.27, 0.4],
    [0.41, 2.6],
  ] as const) {
    const c = mesh(cup(new Kit(high), '#eadfc8'));
    c.position.set(x, 0.426, 0.04);
    c.rotation.y = turn;
  }
  const BALL: P3 = [-0.86, 0.52, -0.42];
  const g = new Kit(high).ball(0.108, '#e9e2d2');
  for (const [x, y, z] of [
    [0, 1, 0],
    [0.89, 0.45, 0],
    [0.28, 0.45, 0.85],
    [-0.72, 0.45, 0.53],
    [-0.72, 0.45, -0.53],
    [0.28, 0.45, -0.85],
    [0.72, -0.45, 0.53],
    [-0.28, -0.45, 0.85],
    [-0.89, -0.45, 0],
  ] as const)
    g.ball(0.042, '#3f474d', { at: [x * 0.073, y * 0.073, z * 0.073] });
  const ball = mesh(g, { roughness: 0.7 });
  ball.position.set(...BALL);
  ball.rotation.set(0.4, 0.5, 0.2);

  const far = new Kit(high);
  hut(far, [7.4, -0.03, -6.8], -30, '#a9b0ae', r);
  hut(far, [-8.6, -0.03, -5.4], 40, '#b0806a', r);
  hut(far, [3.2, -0.03, -9.5], 6, '#9fb0aa', r);
  for (const [x, z, h] of [
    [-5.6, -4.4, 3.8],
    [5.2, -5.4, 3.2],
    [10.6, -5, 3.9],
    [-9, 3.8, 3.6],
    [8.4, 3.6, 3.5],
    [0.6, -7.2, 4.2],
  ] as const)
    tree(far, [x, -0.04, z], h, r);
  const dome = sky(u, { top: '#8ea6b4', low: '#dcd8cb', glow: '#ffe2ba', sun: new THREE.Vector3(0.7, 0.5, 0.4), cloud: 0.85 });
  group.add(
    distance(u, far, '.62,.65,.62'),
    dome,
    fields(u, { from: -75, to: 75, y: -0.07, near: '#9aa062', far: '#b1ab76', wet: '#c0c8bf', haze: '#ccd0c6' }),
  );

  // Words that come over the fence and settle round her head.
  const words = Array.from({ length: high ? 14 : 9 }, (_, i) => ({
    x: glow([0, 0, 0], 0.1, '#5d6472', false),
    at: r(),
    up: r() - 0.5,
    z: r() - 0.5,
    n: i,
  }));
  const lamp = [
      glow([BALL[0], BALL[1] + 0.02, BALL[2] + 0.12], 0.75, '#ffcb80'),
      glow([BALL[0] + 0.1, BALL[1] + 0.3, BALL[2] + 0.1], 0.9, '#ffdca4'),
    ],
    near = glow([0.34, 0.92, 0.2], 1.5, '#ffcf8f');
  let talk = 0,
    life = 0,
    beside = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'jamila', at: [0, 0, 0], turn: 0, pose: 'tired', look: { tint: { cloth: '#8c9aa8', scarf: '#c9c6bf' } } },
      { id: 'near', who: 'khala', at: [0.68, 0, 0], turn: -9, pose: 'toRight' },
      { id: 'by', who: 'karim', at: [2.35, 0, -2.15], turn: 128, pose: 'stand' },
      { id: 'lane', who: 'shashuri', at: [2.98, 0, -2.25], turn: 205, pose: 'stand', extra: true },
    ],
    light: { sun: '#fbe6cb', sunAt: [2.8, 2.9, 2.6], sunPower: 2.7, sky: '#c6d0d4', ground: '#97866a', fill: 1 },
    shots: {
      wide: { target: [0.55, 0.98, 0], dir: [-0.26, 0.12, 1], radius: 1.4, fov: 50, tall: [0.3, 0.96, 0.05] },
      hero: { target: [0.02, 0.92, 0.1], dir: [-0.24, 0.06, 1], radius: 0.6, fov: 42 },
      face: { target: [0.02, 1.13, 0.06], dir: [0.4, 0.02, 1], radius: 0.25, fov: 34 },
      pair: { target: [0.36, 0.95, 0.05], dir: [0.08, 0.07, 1], radius: 0.68, fov: 44 },
      lane: { target: [2.3, 1.15, -1.9], dir: [-0.42, 0.05, 1], radius: 0.95, fov: 46 },
      corner: { target: [-0.68, 0.68, -0.3], dir: [0.3, 0.16, 1], radius: 0.52, fov: 42 },
    },
    marks: { ball: [BALL[0], BALL[1] + 0.08, BALL[2] + 0.08], near: [0.66, 0.98, 0.14], lap: [0, 0.62, 0.28] },
    pull: 0.3,
    update(t, dt, moving, stretch, s, still) {
      const go = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        lit = 1 - u.uDim.value,
        on = (id: string) => (s.glow.includes(id) ? 1 : 0);
      beside = go(beside, on('beside'), 1.2);
      life = go(life, on('life'), 1.2);
      talk = go(talk, on('whisper') * (1 - 0.7 * on('beside')), 1.1);
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t * (1 + stretch);
      words.forEach((w) => {
        const q = (t * 0.06 + w.at) % 1,
          e = q * q * (3 - 2 * q);
        w.x.position.set(
          2.2 * (1 - e) + 0.16 * Math.cos(w.n * 2.4) * e,
          1.3 + 0.26 * w.up + 0.22 * Math.sin(Math.PI * q),
          -1.7 * (1 - e) + (0.24 + 0.2 * w.z) * e,
        );
        w.x.scale.setScalar(0.1 + 0.12 * Math.sin(Math.PI * q));
        w.x.material.opacity = 0.42 * talk * Math.sin(Math.PI * q) * lit;
        w.x.visible = talk > 0.01;
      });
      const breath = moving ? 0.92 + 0.08 * Math.sin(t * 0.8) : 1;
      lamp.forEach((q, i) => {
        q.material.opacity = life * (i ? 0.18 : 0.4) * breath * lit;
      });
      near.material.opacity = beside * 0.24 * breath * lit;
    },
  };
};
