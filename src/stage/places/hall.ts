import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, smooth, type P3 } from '../kit';
import { city } from './city';
import { sky } from './outside';
import { drawn, frame, halo, wall, type Gap, type Wall } from './walls';
import type { PlaceMaker } from './types';

const X0 = -1.7,
  X1 = 2.3,
  Z0 = -0.98,
  Z1 = 2.6,
  H = 2.75,
  WOOD = '#74543c';
const NAMES = ['old', 'seen', 'draft'] as const;
const CARDS: Record<(typeof NAMES)[number], P3> = { old: [-0.47, 0.9, 0.36], seen: [-0.53, 1.15, 0.3], draft: [-0.4, 1.38, 0.24] };
const HAND: P3 = [-0.06, 0.79, 0.31],
  HEART: P3 = [0, 0.94, 0.13];

/**
 * A student hall room long before dawn. The phone is the only light. What it keeps calling him back to
 * hangs beside him as three small cards, each tied to his chest: `old` pictures, when she was last `seen`,
 * a `draft` that is never sent. As they are put down one by one, the window behind him turns to morning.
 */
export const hall: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    shell = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  const grain = (p: THREE.Vector3) => mix(WOOD, '#94704e', 0.5 + 0.5 * Math.sin(p.z * 46 + Math.sin(p.x * 6) * 2));
  shell.add(
    new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 24, 24).rotateX(-Math.PI / 2),
    (p) => mix('#7f7a74', '#625e5b', 0.4 + 0.35 * Math.sin(p.x * 2.1 + 1) * Math.sin(p.z * 2.7)),
    { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2] },
  );
  shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(Math.PI / 2), '#a9aeb0', { at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2] });
  const paint = (p: THREE.Vector3) =>
    p.y < 1.0
      ? mix('#6f8fa0', '#5c7988', smooth(0.5, 0, p.y))
      : mix('#c6cdcc', '#a7b1b1', 0.5 + 0.5 * Math.sin(p.x * 2.3 + p.y * 3.1) * Math.cos(p.z * 1.9 + p.y));
  const mid = (X0 + X1) / 2,
    back: Wall = { foot: [mid, 0, Z0], turn: 0, w: X1 - X0, h: H },
    left: Wall = { foot: [X0, 0, (Z0 + Z1) / 2], turn: 90, w: Z1 - Z0, h: H };
  const right: Wall = { foot: [X1, 0, (Z0 + Z1) / 2], turn: -90, w: Z1 - Z0, h: H },
    front: Wall = { foot: [mid, 0, Z1], turn: 180, w: X1 - X0, h: H };
  const wx0 = 0.4,
    wx1 = 1.5,
    wy0 = 1.02,
    wy1 = 2.12,
    gap: Gap = [wx0 - mid, wx1 - mid, wy0, wy1];
  wall(shell, paint, back, gap);
  frame(shell, WOOD, back, gap, 8);
  const door: Gap = [-0.45, 0.45, 0, 2.02];
  wall(shell, paint, left);
  wall(shell, paint, right);
  wall(shell, paint, front, door);
  frame(shell, WOOD, front, door);
  shell.box([0.9, 2.0, 0.04], (p) => mix('#4f6f7c', '#5f8290', 0.5 + 0.5 * Math.sin(p.x * 30)), { at: [mid, 1.0, Z1 + 0.03] });
  // Curtains drawn to the sides of the window.
  for (const [x, s] of [
    [wx0 - 0.02, 1],
    [wx1 + 0.02, -1],
  ] as const)
    shell.sheet(
      Array.from({ length: 12 }, (_, i) =>
        Array.from(
          { length: 13 },
          (_, j) =>
            [
              x + s * (j / 12) * 0.24 * (1 - 0.25 * Math.sin((i / 11) * Math.PI)),
              wy1 + 0.1 - (i / 11) * 1.3,
              Z0 + 0.07 + 0.018 * Math.sin(j * 1.6),
            ] as P3,
        ),
      ),
      '#8d7f9c',
    );
  shell.rod([wx0 - 0.15, wy1 + 0.11, Z0 + 0.07], [wx1 + 0.15, wy1 + 0.11, Z0 + 0.07], 0.008, '#8f9696');

  // His bed along the back wall, and the room mate's by the right wall.
  k.box([2.1, 0.05, 0.88], grain, { at: [0.12, 0.29, -0.4] });
  for (const x of [-0.88, 1.12]) for (const z of [-0.8, -0.02]) k.box([0.06, 0.3, 0.06], WOOD, { at: [x, 0.15, z] });
  k.soft([2.04, 0.085, 0.86], 0.035, (p) => mix('#506f8c', Math.floor((p.x + 9) * 7) % 2 ? '#8aa3b8' : '#42607c', 0.5), {
    at: [0.12, 0.352, -0.4],
  });
  k.soft([0.36, 0.12, 0.56], 0.055, '#d3d6cf', { at: [-0.72, 0.45, -0.5], turn: [0, -5, 0] });
  k.soft([0.62, 0.1, 0.5], 0.045, (p) => mix('#8a6a78', '#a5838f', 0.5 + 0.5 * Math.sin(p.x * 30 + p.z * 17)), {
    at: [0.95, 0.44, -0.62],
    turn: [0, 24, 4],
  });
  k.box([0.86, 0.05, 1.9], grain, { at: [1.84, 0.29, 0.95] });
  for (const x of [1.46, 2.22]) for (const z of [0.06, 1.84]) k.box([0.06, 0.3, 0.06], WOOD, { at: [x, 0.15, z] });
  k.soft([0.84, 0.085, 1.86], 0.035, (p) => (Math.floor((p.z + 9) * 7) % 2 ? new THREE.Color('#9b8a6c') : new THREE.Color('#b7a57f')), {
    at: [1.84, 0.352, 0.95],
  });
  k.soft([0.54, 0.12, 0.36], 0.055, '#cfd8d0', { at: [1.88, 0.45, 0.26] });
  k.soft([0.6, 0.09, 0.5], 0.04, '#7c9583', { at: [1.84, 0.44, 1.5] });
  // A small table at his right: books nobody opened today, and a plate of rice still under its cover.
  k.soft([0.56, 0.035, 0.46], 0.008, grain, { at: [-1.18, 0.655, 0.22] });
  for (const x of [-1.41, -0.95]) for (const z of [0.04, 0.4]) k.box([0.04, 0.64, 0.04], WOOD, { at: [x, 0.32, z] });
  let y = 0.673;
  for (const [i, [c, h]] of (
    [
      ['#b9584a', 0.036],
      ['#4f7f8c', 0.044],
      ['#d8a94f', 0.03],
    ] as [string, number][]
  ).entries()) {
    k.box([0.17, h, 0.24], c, { at: [-1.34, y + h / 2, 0.24], turn: [0, i * 8 - 7, 0] });
    y += h + 0.001;
  }
  m.turned(
    [
      [0, 0],
      [0.09, 0],
      [0.12, 0.022],
      [0.116, 0.024],
      [0.088, 0.006],
      [0, 0.006],
    ],
    '#b9c2c2',
    { at: [-1.06, 0.673, 0.24] },
  );
  m.turned(
    [
      [0.114, 0.026],
      [0.09, 0.05],
      [0.02, 0.06],
      [0, 0.06],
    ],
    '#a3adae',
    { at: [-1.06, 0.673, 0.24] },
  );
  m.turned(
    [
      [0, 0],
      [0.03, 0],
      [0.034, 0.1],
      [0.031, 0.1],
      [0.027, 0.006],
    ],
    '#a9c0c2',
    { at: [-1.16, 0.673, 0.4] },
  );
  // A shelf, a bag, clothes on a line, sandals.
  k.box([0.72, 0.025, 0.2], WOOD, { at: [-0.75, 1.62, Z0 + 0.11] });
  for (let i = 0; i < 9; i++)
    k.box([0.035 + (i % 3) * 0.008, 0.2 + (i % 4) * 0.014, 0.15], ['#a8584a', '#4f7f8c', '#d8a94f', '#6d8a5a', '#7b6a94'][i % 5]!, {
      at: [-1.04 + i * 0.05, 1.735 + (i % 4) * 0.007, Z0 + 0.1],
    });
  k.soft([0.3, 0.42, 0.16], 0.05, '#3f5668', { at: [-1.5, 0.22, -0.72], turn: [0, 20, -4] });
  shell.pipe(
    [
      [X1 - 0.03, 1.92, -0.6],
      [X1 - 0.12, 1.83, 0.7],
      [X1 - 0.03, 1.9, 2.0],
    ],
    0.004,
    '#d8d2c0',
    12,
  );
  for (const [z, w, h, c] of [
    [-0.1, 0.4, 0.62, '#7d9fb5'],
    [0.5, 0.42, 0.56, '#c8b48a'],
    [1.2, 0.36, 0.66, '#9c5a54'],
  ] as const)
    shell.sheet(
      Array.from({ length: 9 }, (_, i) =>
        Array.from(
          { length: 13 },
          (_, j) => [X1 - 0.1 + 0.02 * Math.sin(j * 1.2 + i * 0.3), 1.86 - (i / 8) * h, z + (j / 12 - 0.5) * w] as P3,
        ),
      ),
      c,
    );
  for (const [x, a] of [
    [0.34, 10],
    [0.46, -6],
  ] as const)
    k.soft([0.085, 0.03, 0.24], 0.012, '#4c3a30', { at: [x, 0.016, 0.62], turn: [0, a, 0] });

  const walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.09, side: THREE.DoubleSide })),
    things = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.09, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.35, metalness: 0.45, grain: 0, side: THREE.DoubleSide }));
  for (const x of [walls, things, metal]) {
    x.castShadow = x !== walls;
    x.receiveShadow = true;
    x.frustumCulled = false;
  }
  const list = board('হলের ডাইনিং: রাত ৯টা পর্যন্ত', 0.56, 0.16, '#2f4a56', '#e4e2d2', u);
  list.position.set(-1.68, 1.72, 1.1);
  list.rotation.y = Math.PI / 2;
  group.add(walls, things, metal, list);

  // Outside: night over the town, and a sheet of early light that comes up over it.
  const dome = sky(u, { top: '#131d36', low: '#3d4263', glow: '#7a5a58', sun: new THREE.Vector3(0.3, 0.02, -1), cloud: 0.4 });
  const town = city(u, {
    high,
    night: true,
    seed: 11,
    count: high ? 18 : 10,
    base: -10,
    at: (i, q) => {
      const row = i < 8 ? 0 : 1,
        a = -0.9 + ((i % 8) / 7) * 1.8 + q() * 0.1,
        d = row ? 28 + q() * 14 : 13 + q() * 4;
      return {
        x: 0.9 + Math.sin(a) * d,
        z: -Math.cos(a) * d,
        turn: -a + (q() - 0.5) * 0.4,
        w: 4.5 + q() * 2.5,
        h: row ? 14 + q() * 8 : 8 + q() * 5,
      };
    },
  });
  const light = drawn(
    3.6,
    2.6,
    (g, w, h) => {
      const q = g.createLinearGradient(0, 0, 0, h);
      q.addColorStop(0, 'rgba(126,164,205,.55)');
      q.addColorStop(0.5, 'rgba(250,205,160,.85)');
      q.addColorStop(1, 'rgba(255,170,110,.95)');
      g.fillStyle = q;
      g.fillRect(0, 0, w, h);
    },
    64,
  );
  light.position.set((wx0 + wx1) / 2, 1.5, Z0 - 0.7);
  light.renderOrder = -5;
  (light.material as THREE.MeshBasicMaterial).opacity = 0;
  const morning = halo('#ffc48a', 2.6, [(wx0 + wx1) / 2, 1.55, Z0 + 0.12]),
    floor = halo('#ffb98a', 2.2, [0.8, 0.5, 0.2]);
  const cold = halo('#8fc4ff', 0.62, [HAND[0], HAND[1] + 0.06, HAND[2] + 0.02]),
    face = halo('#7fb4f2', 0.5, [-0.02, 1.13, 0.17]);
  group.add(dome, town, light, morning, floor, cold, face);

  // The three cards. No face is drawn on any of them.
  const plate = (g: CanvasRenderingContext2D, w: number, h: number, c: string) => {
    g.fillStyle = c;
    g.beginPath();
    g.roundRect(4, 4, w - 8, h - 8, 26);
    g.fill();
    g.strokeStyle = 'rgba(190,222,255,.9)';
    g.lineWidth = 5;
    g.stroke();
  };
  const faces: Record<(typeof NAMES)[number], THREE.Mesh> = {
    old: drawn(0.2, 0.15, (g, w, h) => {
      plate(g, w, h, '#d9b98c');
      g.fillStyle = '#e9d3ab';
      g.beginPath();
      g.arc(w * 0.72, h * 0.3, 24, 0, 7);
      g.fill();
      g.fillStyle = '#5b4636';
      for (const x of [0.4, 0.58]) {
        g.beginPath();
        g.arc(w * x, h * 0.48, 17, 0, 7);
        g.fill();
        g.beginPath();
        g.ellipse(w * x, h * 0.86, 28, 46, 0, Math.PI, 0);
        g.fill();
      }
    }),
    seen: drawn(0.2, 0.11, (g, w, h) => {
      plate(g, w, h, '#24384d');
      g.fillStyle = '#8fa6ba';
      g.beginPath();
      g.arc(w * 0.22, h * 0.5, 32, 0, 7);
      g.fill();
      g.fillStyle = '#4fe08a';
      g.beginPath();
      g.arc(w * 0.32, h * 0.7, 12, 0, 7);
      g.fill();
      g.fillStyle = 'rgba(222,236,250,.85)';
      g.fillRect(w * 0.42, h * 0.32, w * 0.4, 14);
      g.fillStyle = 'rgba(170,196,220,.7)';
      g.fillRect(w * 0.42, h * 0.56, w * 0.26, 11);
    }),
    draft: drawn(0.2, 0.12, (g, w, h) => {
      plate(g, w, h, '#f0f5fa');
      g.fillStyle = '#9db4c9';
      g.fillRect(w * 0.12, h * 0.24, w * 0.7, 13);
      g.fillRect(w * 0.12, h * 0.42, w * 0.56, 13);
      g.fillRect(w * 0.12, h * 0.6, w * 0.24, 13);
      g.fillStyle = '#2f80d0';
      g.fillRect(w * 0.39, h * 0.55, 6, 32);
    }),
  };
  const cards = NAMES.map((name, i) => {
    const at = CARDS[name],
      mesh = faces[name];
    mesh.position.set(...at);
    mesh.rotation.set(0, 0.32, [-0.05, 0.03, 0.06][i]!);
    mesh.renderOrder = 8;
    const path = new THREE.CatmullRomCurve3([
      new THREE.Vector3(at[0] + 0.1, at[1], at[2]),
      new THREE.Vector3((at[0] + HEART[0]) / 2 + 0.05, Math.min(at[1], HEART[1]) - 0.05 + i * 0.07, 0.33),
      new THREE.Vector3(...HEART),
    ]);
    const thread = new THREE.Mesh(
      new THREE.TubeGeometry(path, 24, 0.0024, 5),
      new THREE.MeshBasicMaterial({ color: '#a9d4ff', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    thread.renderOrder = 7;
    group.add(mesh, thread);
    return { mesh, thread, face: mesh.material as THREE.MeshBasicMaterial, line: thread.material as THREE.MeshBasicMaterial, on: 0 };
  });
  let dawn = 0,
    glare = 1;

  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'rakib', at: [0, 0, 0], turn: 0, pose: 'phone' },
      { id: 'near', who: 'tanvir', at: [0.7, 0, 0.04], turn: -14, pose: 'sit' },
    ],
    light: { sun: '#b8ccf0', sunAt: [-1.6, 2.5, 2.6], sunPower: 1.7, sky: '#8399c4', ground: '#454252', fill: 1.0, air: 0.6 },
    shots: {
      wide: { target: [0.2, 1.0, 0.1], tall: [0, 0.98, 0.1], dir: [0.12, 0.14, 1], radius: 1.1, fov: 66 },
      room: { target: [0.35, 1.05, 0.2], tall: [0.1, 1.0, 0.1], dir: [-0.45, 0.3, 1], radius: 1.35, fov: 68 },
      face: { target: [0, 1.15, 0.06], dir: [0.36, 0.02, 1], radius: 0.25, fov: 34 },
      chest: { target: [0, 0.95, 0.06], dir: [0.28, 0.05, 1], radius: 0.33, fov: 36 },
      hand: { target: [-0.06, 0.84, 0.24], dir: [0.55, 0.5, 1], radius: 0.28, fov: 38 },
      cards: { target: [-0.22, 1.08, 0.2], dir: [-0.1, 0.05, 1], radius: 0.46, fov: 40 },
      window: { target: [0.8, 1.4, -0.5], dir: [-0.3, 0.03, 1], radius: 0.68, fov: 48 },
      plate: { target: [-1.1, 0.74, 0.24], dir: [0.5, 0.42, 1], radius: 0.34, fov: 40 },
      pair: { target: [0.35, 0.95, 0.08], dir: [0.08, 0.1, 1], radius: 0.64, fov: 42 },
      friend: { target: [0.68, 1.12, 0.08], dir: [-0.42, 0.03, 1], radius: 0.27, fov: 36 },
    },
    marks: {
      old: CARDS.old,
      seen: CARDS.seen,
      draft: CARDS.draft,
      dawn: [0.95, 1.55, Z0 + 0.1],
      phone: HAND,
      plate: [-1.06, 0.72, 0.24],
      'hot-chest': [0, 0.92, 0.12],
      near: [0.7, 1.0, 0.12],
      lap: [0, 0.62, 0.28],
      feet: [0, 0.012, 0.42],
    },
    update(t, dt, moving, stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.85 * u.uDim.value;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      const spoken = NAMES.some((n) => s.glow.includes(n)),
        left = s.touch.length;
      let open = 0;
      cards.forEach((c, i) => {
        const name = NAMES[i]!,
          want = left ? +s.touch.includes(name) : spoken ? +s.glow.includes(name) : THREE.MathUtils.clamp(stretch * 3 - i, 0, 1);
        c.on = to(c.on, want, 2.4);
        open += c.on;
        c.mesh.visible = c.thread.visible = c.on > 0.01;
        // A card that is put down sinks back into the phone.
        const a = CARDS[name],
          bob = moving ? 0.006 * Math.sin(t * 1.1 + i * 2) : 0;
        c.mesh.position.set(
          THREE.MathUtils.lerp(HAND[0], a[0], c.on),
          THREE.MathUtils.lerp(HAND[1], a[1], c.on) + bob,
          THREE.MathUtils.lerp(HAND[2], a[2], c.on),
        );
        c.mesh.scale.setScalar(0.25 + 0.75 * c.on);
        c.face.opacity = c.on * 0.95 * dim;
        c.line.opacity = c.on * c.on * (0.55 + (moving ? 0.2 * Math.sin(t * 2.6 + i) : 0)) * dim;
      });
      dawn = to(dawn, left ? 1 - left / NAMES.length : +s.glow.includes('dawn'), 0.9);
      glare = to(glare, s.poses.hero && s.poses.hero !== 'phone' ? 0 : 1, 3);
      const flick = moving ? 1 + 0.05 * Math.sin(t * 7.3) * Math.sin(t * 2.1) : 1,
        cool = Math.max(glare, open / 3) * (1 - 0.6 * dawn) * dim * flick;
      cold.material.opacity = 0.5 * cool;
      face.material.opacity = 0.2 * cool;
      (light.material as THREE.MeshBasicMaterial).opacity = dawn * 0.92 * dim;
      morning.material.opacity = 0.5 * dawn * dim;
      floor.material.opacity = 0.16 * dawn * dim;
    },
  };
};
