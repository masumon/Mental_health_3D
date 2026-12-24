import * as THREE from 'three';
import { Kit, colour, board, mix, placeMaterial, smooth, tree, seeded, type P3 } from '../kit';
import { city } from './city';
import { sky } from './outside';
import { drawn, frame, halo, wall, type Gap, type Wall } from './walls';
import type { PlaceMaker } from './types';

const X0 = -1.75,
  X1 = 2.3,
  Z0 = -0.98,
  Z1 = 2.6,
  H = 2.7,
  WOOD = '#6d4a34',
  GREEN = '#47766c';
/** The three things a blackmailer shouts. Each one blows a shutter of the window open. */
const NAMES = ['pay', 'hush', 'erase'] as const;
const W0 = 0.12,
  W1 = 1.62,
  LEAF = (W1 - W0) / 3,
  Y0 = 1.02,
  Y1 = 2.14;
const HAND: P3 = [-0.06, 0.79, 0.31],
  LAMP: P3 = [-1.36, 0.98, 0.06];

/**
 * A schoolgirl's room in a small town, at night. A message comes, and the wooden shutters are blown open one after
 * another: the wind lifts the curtain and the pages, and the warmth leaves the room. A shutter that is closed stays
 * closed. With `lamp` the room is warm again, with `dawn` she has opened the window herself and there is no wind.
 */
export const janala: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(47),
    shell = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal'),
    out = new Kit(high);
  const mid = (X0 + X1) / 2,
    zm = (Z0 + Z1) / 2;
  const grain = (p: THREE.Vector3) => mix(WOOD, '#8d6648', 0.5 + 0.5 * Math.sin(p.z * 44 + Math.sin(p.x * 6) * 2));
  shell.add(
    new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 24, 24).rotateX(-Math.PI / 2),
    (p) => mix('#8e5f4c', '#754b3d', 0.4 + 0.35 * Math.sin(p.x * 2.1 + 1) * Math.sin(p.z * 2.7)),
    { at: [mid, 0, zm] },
  );
  shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(Math.PI / 2), '#b9b1a2', { at: [mid, H, zm] });
  const paint = (p: THREE.Vector3) =>
    p.y < 0.95
      ? mix('#7d9a86', '#678171', smooth(0.5, 0, p.y))
      : mix('#dccdb0', '#c4b496', 0.5 + 0.5 * Math.sin(p.x * 2.3 + p.y * 3.1) * Math.cos(p.z * 1.9 + p.y));
  const back: Wall = { foot: [mid, 0, Z0], turn: 0, w: X1 - X0, h: H },
    left: Wall = { foot: [X0, 0, zm], turn: 90, w: Z1 - Z0, h: H };
  const right: Wall = { foot: [X1, 0, zm], turn: -90, w: Z1 - Z0, h: H },
    front: Wall = { foot: [mid, 0, Z1], turn: 180, w: X1 - X0, h: H };
  const gap: Gap = [W0 - mid, W1 - mid, Y0, Y1],
    door: Gap = [-0.45, 0.45, 0, 2.0];
  wall(shell, paint, back, gap);
  frame(shell, GREEN, back, gap, 11);
  wall(shell, paint, left);
  wall(shell, paint, right);
  wall(shell, paint, front, door);
  frame(shell, GREEN, front, door);
  shell.box([0.9, 1.98, 0.04], GREEN, { at: [mid, 0.99, Z1 + 0.03] });
  shell.rod([W0 - 0.1, Y1 + 0.13, Z0 + 0.09], [W1 + 0.4, Y1 + 0.13, Z0 + 0.09], 0.008, '#8f9696');

  // Her bed under the window, with a kantha at its foot end.
  k.box([2.1, 0.05, 0.88], grain, { at: [0.12, 0.29, -0.4] });
  for (const x of [-0.88, 1.12]) for (const z of [-0.8, -0.02]) k.box([0.06, 0.3, 0.06], WOOD, { at: [x, 0.15, z] });
  k.soft(
    [2.04, 0.085, 0.86],
    0.035,
    (p) => mix('#d9c7a4', Math.floor((p.x + 9) * 5) % 2 === Math.floor((p.z + 9) * 5) % 2 ? '#c98f7a' : '#e6d8ba', 0.55),
    { at: [0.12, 0.352, -0.4] },
  );
  k.soft([0.36, 0.12, 0.56], 0.055, '#e6ded0', { at: [-0.72, 0.45, -0.5], turn: [0, -5, 0] });
  k.soft([0.5, 0.09, 0.62], 0.04, (p) => (Math.sin(p.z * 60) > 0.3 ? new THREE.Color('#b5574a') : new THREE.Color('#3f6f86')), {
    at: [1.0, 0.44, -0.52],
    turn: [0, 8, 0],
  });
  // The table at her right: school books, a pencil pot, a lamp.
  k.soft([0.62, 0.035, 0.5], 0.008, grain, { at: [-1.2, 0.655, 0.22] });
  for (const x of [-1.46, -0.94]) for (const z of [0.02, 0.42]) k.box([0.04, 0.64, 0.04], WOOD, { at: [x, 0.32, z] });
  let y = 0.673;
  for (const [i, [c, h]] of (
    [
      ['#3f7a6a', 0.034],
      ['#c98a3f', 0.04],
      ['#8a4a5c', 0.028],
      ['#476a9a', 0.032],
    ] as [string, number][]
  ).entries()) {
    k.box([0.17, h, 0.23], c, { at: [-1.38, y + h / 2, 0.33], turn: [0, i * 7 - 9, 0] });
    y += h + 0.001;
  }
  k.turned(
    [
      [0, 0],
      [0.032, 0],
      [0.036, 0.09],
      [0.033, 0.09],
      [0.028, 0.006],
    ],
    '#c26a4a',
    { at: [-0.97, 0.673, 0.06] },
  );
  for (let i = 0; i < 4; i++)
    k.rod(
      [-0.97, 0.69, 0.06],
      [-0.985 + i * 0.012, 0.835 + (i % 2) * 0.02, 0.05 + (i % 3) * 0.01],
      0.0035,
      ['#d8b23f', '#3f6f86', '#b5574a', '#4f4a44'][i]!,
    );
  m.turned(
    [
      [0, 0],
      [0.065, 0],
      [0.06, 0.016],
      [0.012, 0.024],
      [0.009, 0.03],
    ],
    '#5f6f72',
    { at: [LAMP[0], 0.673, LAMP[2]] },
  );
  m.pipe(
    [
      [LAMP[0], 0.7, LAMP[2]],
      [LAMP[0] - 0.03, 0.85, LAMP[2]],
      [LAMP[0], 1.0, LAMP[2] + 0.03],
    ],
    0.007,
    '#5f6f72',
    10,
  );
  k.turned(
    [
      [0.03, 0.075],
      [0.085, 0],
      [0.08, 0],
      [0.025, 0.07],
    ],
    '#d8a24f',
    { at: [LAMP[0], LAMP[1], LAMP[2] + 0.03] },
  );
  // A shelf, her school bag, the uniform on its peg, a steel cupboard, slippers.
  k.box([0.8, 0.025, 0.2], WOOD, { at: [-0.92, 1.6, Z0 + 0.11] });
  for (let i = 0; i < 10; i++)
    k.box([0.034 + (i % 3) * 0.008, 0.19 + (i % 4) * 0.014, 0.15], ['#a8584a', '#4f7f8c', '#d8a94f', '#6d8a5a', '#7b6a94'][i % 5]!, {
      at: [-1.26 + i * 0.05, 1.71 + (i % 4) * 0.007, Z0 + 0.1],
    });
  k.soft([0.3, 0.38, 0.17], 0.05, '#8a4a5c', { at: [-1.5, 0.2, -0.7], turn: [0, 24, -4] });
  shell.sheet(
    Array.from({ length: 10 }, (_, i) =>
      Array.from(
        { length: 13 },
        (_, j) => [X0 + 0.07 + 0.02 * Math.sin(j * 1.2 + i * 0.3), 1.78 - (i / 9) * 0.82, 1.3 + (j / 12 - 0.5) * (0.3 + i * 0.022)] as P3,
      ),
    ),
    (p) => (Math.abs(p.y - 1.4) < 0.03 ? new THREE.Color('#2f5a8c') : new THREE.Color('#e9ecec')),
  );
  k.soft([0.46, 1.74, 0.86], 0.02, (p) => (Math.abs(p.z - 1.55) < 0.006 ? new THREE.Color('#4f5f5a') : new THREE.Color('#7f958a')), {
    at: [2.04, 0.9, 1.55],
    of: 'metal',
  });
  for (const [x, a] of [
    [0.3, 8],
    [0.42, -8],
  ] as const)
    k.soft([0.08, 0.028, 0.23], 0.012, '#a8584a', { at: [x, 0.015, 0.66], turn: [0, a, 0] });

  const both = { side: THREE.DoubleSide } as const;
  const walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.09, ...both })),
    things = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.09, ...both })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0, ...both }));
  for (const x of [walls, things, metal]) {
    x.castShadow = x !== walls;
    x.receiveShadow = true;
    x.frustumCulled = false;
  }
  const plan = board('ক্লাস রুটিন', 0.42, 0.13, '#2f4a56', '#efe6cc', u);
  plan.position.set(-0.6, 1.98, Z0 + 0.012);
  group.add(walls, things, metal, plan);

  // The shutters. One shape, hung three times on its left edge.
  const s = new Kit(high),
    lw = LEAF - 0.014,
    lh = Y1 - Y0 - 0.04;
  for (const x of [0.022, lw - 0.022]) s.box([0.044, lh, 0.026], GREEN, { at: [x, lh / 2, 0] });
  for (const yy of [0.025, lh / 2, lh - 0.025]) s.box([lw, 0.05, 0.026], GREEN, { at: [lw / 2, yy, 0] });
  for (let i = 0; i < 18; i++) {
    const yy = 0.075 + (i / 17) * (lh - 0.15);
    if (Math.abs(yy - lh / 2) > 0.035) s.box([lw - 0.09, 0.008, 0.045], '#5b8c81', { at: [lw / 2, yy, 0], turn: [38, 0, 0] });
  }
  const leafShape = s.merge(),
    leafMat = placeMaterial(u, { grain: 0.08, ...both });
  // What each gust looks like: thin streaks that run from the window to her.
  const line = document.createElement('canvas');
  line.width = 128;
  line.height = 4;
  const g2 = line.getContext('2d')!,
    q2 = g2.createLinearGradient(0, 0, 128, 0);
  for (const [a, o] of [
    [0, 0],
    [0.55, 0],
    [0.9, 0.9],
    [1, 0],
  ] as const)
    q2.addColorStop(a, `rgba(255,255,255,${o})`);
  g2.fillStyle = q2;
  g2.fillRect(0, 0, 128, 4);
  const run = new THREE.CanvasTexture(line);
  run.wrapS = THREE.RepeatWrapping;
  run.repeat.set(2, 1);
  const leaves = NAMES.map((name, i) => {
    const x = W0 + i * LEAF + 0.007,
      mesh = new THREE.Mesh(leafShape, leafMat);
    mesh.position.set(x, Y0 + 0.02, Z0 + 0.06);
    mesh.castShadow = true;
    mesh.frustumCulled = false;
    const mat = new THREE.MeshBasicMaterial({
      map: run,
      color: '#a9cdf0',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const lines = new THREE.Group();
    for (let n = 0; n < (high ? 5 : 3); n++) {
      const yy = Y0 + 0.2 + r() * 0.8,
        from = new THREE.Vector3(x + LEAF * (0.25 + 0.5 * r()), yy, Z0 - 0.2),
        to = new THREE.Vector3(-0.5 - r() * 0.6, 0.75 + r() * 0.6, 0.35 + r() * 0.5);
      const path = new THREE.CatmullRomCurve3([
        from,
        new THREE.Vector3(from.x - 0.1, yy - 0.05, Z0 + 0.35),
        new THREE.Vector3((from.x + to.x) / 2, (yy + to.y) / 2 + 0.12 * (r() - 0.5), 0.28),
        to,
      ]);
      lines.add(new THREE.Mesh(new THREE.TubeGeometry(path, 28, 0.0035, 4), mat));
    }
    lines.renderOrder = 7;
    const cold = halo('#8dbcf0', 0.95, [x + LEAF / 2, (Y0 + Y1) / 2, Z0 + 0.05]);
    group.add(mesh, lines, cold);
    return { name, mesh, lines, mat, cold, now: 0 };
  });

  // The curtain beside them is moved by hand, and so are five loose pages.
  const COLS = 11,
    ROWS = 13,
    cloth = new THREE.PlaneGeometry(1, 1, COLS - 1, ROWS - 1),
    spots = cloth.attributes.position as THREE.BufferAttribute;
  cloth.setAttribute(
    'color',
    new THREE.BufferAttribute(
      new Float32Array(spots.count * 3).map((_, i) => [0.62, 0.36, 0.28][i % 3]!),
      3,
    ),
  );
  const curtain = new THREE.Mesh(cloth, placeMaterial(u, { grain: 0, ...both }));
  curtain.frustumCulled = false;
  group.add(curtain);
  const hang = (t: number, wind: number) => {
    for (let i = 0; i < ROWS; i++)
      for (let j = 0; j < COLS; j++) {
        const v = i / (ROWS - 1),
          a = j / (COLS - 1),
          lift = wind * Math.pow(v, 1.5);
        spots.setXYZ(
          i * COLS + j,
          W1 + 0.02 + a * 0.34 - lift * 0.3 * (1 - 0.5 * a),
          Y1 + 0.12 - v * 1.35 + lift * 0.24,
          Z0 + 0.09 + 0.022 * Math.sin(j * 1.9) + lift * (0.42 + 0.1 * Math.sin(t * 5.2 + v * 4 + a * 3)),
        );
      }
    spots.needsUpdate = true;
    cloth.computeVertexNormals();
  };
  const pageMat = new THREE.MeshBasicMaterial({ color: '#d9d5c4', ...both });
  const pages = Array.from({ length: 5 }, (_, i) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.2).rotateX(-Math.PI / 2), pageMat);
    group.add(p);
    return { p, at: [-1.12 + (i % 3) * 0.06, 0.676 + i * 0.0015, 0.2 + (i % 2) * 0.07] as P3, a: i * 0.35 };
  });

  // Outside: a small town asleep, a tree, and the morning she lets in at the end.
  const dome = sky(u, { top: '#10192f', low: '#33405c', glow: '#5d5560', sun: new THREE.Vector3(0.3, 0.02, -1), cloud: 0.6 });
  const town = city(u, {
    high,
    night: true,
    seed: 47,
    count: high ? 12 : 7,
    base: -3.4,
    at: (i, q) => {
      const a = -0.8 + ((i % 7) / 6) * 1.6 + q() * 0.1,
        d = i < 7 ? 14 + q() * 5 : 26 + q() * 9;
      return { x: 0.9 + Math.sin(a) * d, z: -Math.cos(a) * d, turn: -a, w: 4 + q() * 2, h: 5 + q() * 4 };
    },
  });
  tree(out, [2.7, -3.4, -5.4], 5.6, r, high ? 2 : 1);
  const garden = new THREE.Mesh(out.merge(), placeMaterial(u, { grain: 0.08, ...both }));
  garden.frustumCulled = false;
  const light = drawn(
    4.4,
    2.8,
    (g, w, h) => {
      const q = g.createLinearGradient(0, 0, 0, h);
      q.addColorStop(0, 'rgba(140,184,216,.7)');
      q.addColorStop(0.55, 'rgba(252,218,170,.9)');
      q.addColorStop(1, 'rgba(255,190,120,.95)');
      g.fillStyle = q;
      g.fillRect(0, 0, w, h);
    },
    64,
  );
  light.position.set((W0 + W1) / 2, 1.5, Z0 - 0.7);
  light.renderOrder = -5;
  const lit = light.material as THREE.MeshBasicMaterial;
  lit.opacity = 0;
  const morning = halo('#ffd09a', 2.8, [(W0 + W1) / 2, 1.55, Z0 + 0.12]),
    warm = halo('#ffbe78', 1.5, [LAMP[0], LAMP[1] - 0.03, LAMP[2] + 0.12]),
    glow = halo('#ffb070', 3.2, [-0.5, 1.0, 0.1]),
    screen = halo('#8fc4ff', 0.6, [HAND[0], HAND[1] + 0.06, HAND[2] + 0.02]),
    face = halo('#7fb4f2', 0.48, [-0.02, 1.12, 0.17]);
  group.add(dome, town, garden, light, morning, warm, glow, screen, face);
  let dawn = 0,
    lamp = 1,
    held = 1;
  hang(0, 0);

  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'moyna', at: [0, 0, 0], turn: 0, pose: 'phone' },
      { id: 'near', who: 'shiuli', at: [0.68, 0, 0.04], turn: -14, pose: 'sit' },
      { id: 'by', who: 'jamila', at: [1.24, 0, 0.66], turn: -116, pose: 'stand' },
    ],
    light: { sun: '#c3cfe8', sunAt: [-1.6, 2.5, 2.6], sunPower: 1.7, sky: '#9aa6bd', ground: '#54483f', fill: 1.05, air: 0.6 },
    shots: {
      wide: { target: [0.3, 1.02, 0.1], tall: [0.1, 1.0, 0.1], dir: [0.1, 0.13, 1], radius: 1.18, fov: 66 },
      room: { target: [0.35, 1.08, 0.1], tall: [0.15, 1.05, 0.1], dir: [-0.42, 0.26, 1], radius: 1.35, fov: 68 },
      face: { target: [0, 1.14, 0.06], dir: [0.36, 0.02, 1], radius: 0.25, fov: 34 },
      chest: { target: [0, 0.94, 0.06], dir: [0.28, 0.05, 1], radius: 0.33, fov: 36 },
      hand: { target: [-0.06, 0.84, 0.24], dir: [0.55, 0.5, 1], radius: 0.28, fov: 38 },
      window: { target: [0.86, 1.52, -0.6], dir: [-0.2, 0.02, 1], radius: 0.86, fov: 50 },
      table: { target: [-1.16, 0.8, 0.2], dir: [0.5, 0.4, 1], radius: 0.42, fov: 40 },
      pair: { target: [0.34, 0.95, 0.08], dir: [0.08, 0.1, 1], radius: 0.64, fov: 42 },
      sister: { target: [0.66, 1.12, 0.08], dir: [-0.42, 0.03, 1], radius: 0.27, fov: 36 },
      mother: { target: [0.62, 1.12, 0.3], dir: [-0.12, 0.05, 1], radius: 0.86, fov: 52 },
    },
    marks: {
      pay: [W0 + LEAF * 0.5, 1.6, Z0 + 0.12],
      hush: [W0 + LEAF * 1.5, 1.6, Z0 + 0.12],
      erase: [W0 + LEAF * 2.5, 1.6, Z0 + 0.12],
      lamp: LAMP,
      dawn: [(W0 + W1) / 2, 1.6, Z0 + 0.12],
      phone: HAND,
      'hot-chest': [0, 0.92, 0.12],
      near: [0.68, 1.0, 0.12],
      lap: [0, 0.62, 0.28],
      feet: [0, 0.012, 0.42],
    },
    update(t, dt, moving, stretch, st, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.85 * u.uDim.value;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      const left = st.touch.length,
        day = !left && st.glow.includes('dawn'),
        safe = day || (!left && st.glow.includes('lamp')),
        spoken = NAMES.some((n) => st.glow.includes(n));
      dawn = to(dawn, +day, 1.1);
      let wind = 0;
      leaves.forEach((l, i) => {
        const want = left
          ? +st.touch.includes(l.name)
          : safe
            ? 0
            : spoken
              ? +st.glow.includes(l.name)
              : THREE.MathUtils.clamp(stretch * 3 - i, 0, 1);
        l.now = to(l.now, want, want > l.now ? 3.4 : 2.2);
        wind += l.now / NAMES.length;
        const flap = moving ? 0.09 * l.now * Math.sin(t * 6.1 + i * 1.7) * Math.sin(t * 1.9 + i) : 0;
        l.mesh.rotation.y = -(1.35 * Math.max(l.now, dawn) + flap);
        l.lines.visible = l.now > 0.02;
        l.mat.opacity = l.now * 0.5 * dim;
        l.cold.material.opacity = l.now * 0.42 * dim;
      });
      if (moving) run.offset.x = -(t * 0.9) % 1;
      hang(moving ? t : 0, Math.max(wind, 0.08 * dawn));
      pages.forEach((p, i) => {
        const up = wind * (0.5 + 0.12 * i),
          sway = moving ? Math.sin(t * 2.3 + i * 1.3) : 0.4;
        p.p.position.set(
          p.at[0] + up * (0.1 * sway - 0.12),
          p.at[1] + up * (0.34 + 0.07 * i + 0.05 * sway),
          p.at[2] + up * (0.15 + 0.08 * Math.cos(i * 2)),
        );
        p.p.rotation.set(up * (0.9 + 0.4 * sway), p.a, up * (0.7 * Math.sin(i * 2.1) + 0.3 * sway));
      });
      const night = 0.55 + 0.45 * Math.min(1, stretch * 4 + wind * 3),
        paper = pageMat.color.copy(colour('#d9d5c4'));
      paper.multiplyScalar((day ? 0.9 : 0.62) * (1 - 0.7 * u.uDim.value) * (1.1 - 0.2 * night));
      lamp = to(lamp, day ? 0.25 : 1 - 0.85 * Math.min(1, wind * 1.3), 1.4);
      held = to(held, st.poses.hero === 'phone' ? 1 : 0, 3);
      warm.material.opacity = 0.62 * lamp * dim;
      glow.material.opacity = 0.2 * lamp * dim;
      screen.material.opacity = 0.5 * held * (1 - 0.7 * dawn) * dim;
      face.material.opacity = 0.2 * held * (1 - 0.8 * dawn) * dim;
      lit.opacity = 0.92 * dawn * dim;
      morning.material.opacity = 0.5 * dawn * dim;
    },
  };
};
