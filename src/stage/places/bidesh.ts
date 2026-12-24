import * as THREE from 'three';
import { Kit, mix, placeMaterial, smooth, type P3 } from '../kit';
import { city } from './city';
import { softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';

/** A shared room for workers in a hot country, late in the evening. He sits on the edge of the lower bed. */
const X0 = -1.75,
  X1 = 1.95,
  BACK = -1.02,
  FRONT = 2.0,
  H = 2.5,
  BED = 0.41,
  TOP = 1.5;
const W0 = 1.0,
  W1 = 1.66,
  WY0 = 1.28,
  WY1 = 1.92;
const PHONE: P3 = [-0.34, 0.63, 0.66],
  PICTURE: P3 = [-0.42, 1.12, BACK + 0.012];
const STEEL = '#6f8389';

export const bidesh: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    k = new Kit(high),
    m = new Kit(high).of('metal'),
    wallKit = new Kit(high);
  // Thin painted walls, a grey floor, a strip lamp.
  const paint = (p: THREE.Vector3) =>
    mix('#c9cfc4', '#aeb9b2', 0.5 + 0.5 * Math.sin(p.x * 2.1 + p.y * 1.4)).lerp(new THREE.Color('#8b938b'), 0.5 * smooth(0.6, 0, p.y));
  const wall = (x0: number, x1: number, y0: number, y1: number) =>
    wallKit.of('plaster').add(new THREE.PlaneGeometry(x1 - x0, y1 - y0, 12, 12), paint, { at: [(x0 + x1) / 2, (y0 + y1) / 2, BACK] });
  wall(X0, W0, 0, H);
  wall(W0, W1, 0, WY0);
  wall(W0, W1, WY1, H);
  wall(W1, X1, 0, H);
  for (const s of [X0, X1])
    wallKit.add(new THREE.PlaneGeometry(FRONT - BACK, H, 14, 12).rotateY(s < 0 ? Math.PI / 2 : -Math.PI / 2), paint, {
      at: [s, H / 2, (FRONT + BACK) / 2],
    });
  wallKit.add(new THREE.PlaneGeometry(X1 - X0, FRONT - BACK, 2, 2).rotateX(Math.PI / 2), '#cfd3ca', {
    at: [(X0 + X1) / 2, H, (FRONT + BACK) / 2],
  });
  wallKit
    .of('floor')
    .add(
      new THREE.PlaneGeometry(X1 - X0, FRONT - BACK, 24, 20).rotateX(-Math.PI / 2),
      (p) => mix('#7d8583', '#929a96', 0.5 + 0.5 * Math.sin(p.x * 5) * Math.sin(p.z * 6)),
      { at: [(X0 + X1) / 2, 0, (FRONT + BACK) / 2] },
    );

  // Two-storey steel beds: his across the back wall, another along the right wall.
  const bunk = (at: P3, turn: number, cloths: string[]) => {
    const b = new Kit(high).of('metal');
    for (const x of [-0.98, 0.98]) for (const z of [-0.4, 0.4]) b.rod([x, 0, z], [x, 2.02, z], 0.021, STEEL);
    for (const y of [BED - 0.12, TOP - 0.12]) {
      for (const z of [-0.4, 0.4]) b.box([1.96, 0.05, 0.03], STEEL, { at: [0, y, z] });
      for (const x of [-0.98, 0.98]) b.box([0.03, 0.05, 0.8], STEEL, { at: [x, y, 0] });
    }
    b.box([1.5, 0.03, 0.02], STEEL, { at: [-0.2, TOP + 0.24, 0.4] });
    for (let i = 0; i < 5; i++) b.rod([0.62, 0.3 + i * 0.27, 0.42], [0.92, 0.3 + i * 0.27, 0.42], 0.012, STEEL);
    b.rod([0.62, 0.1, 0.42], [0.62, TOP + 0.3, 0.42], 0.014, STEEL);
    m.add(b.merge(), null, { at, turn: [0, turn, 0] });
    const c = new Kit(high).of('cloth');
    [BED, TOP].forEach((y, i) => {
      c.soft([1.92, 0.1, 0.78], 0.04, (p) => (Math.sin(p.x * 34) > 0.4 ? new THREE.Color(cloths[i]!) : mix('#d9d6c6', '#c8c6b8', 0.5)), {
        at: [0, y - 0.055, 0],
      });
      c.soft([0.4, 0.1, 0.5], 0.045, '#e3dfd0', { at: [-0.74, y + 0.035, 0] });
    });
    c.soft([0.62, 0.12, 0.6], 0.05, cloths[2]!, { at: [0.6, TOP + 0.05, -0.02], turn: [0, 9, 4] });
    k.add(c.merge(), null, { at, turn: [0, turn, 0] });
  };
  bunk([-0.12, 0, -0.42], 0, ['#5f8296', '#a4695a', '#6c7f58']);
  bunk([1.5, 0, 0.72], -90, ['#8f6f4a', '#5c7b70', '#7a5a70']);

  // Under his bed: a suitcase tied with rope, work boots. On nails: overalls, a vest with pale bands, a helmet.
  k.of('cloth').soft([0.62, 0.22, 0.4], 0.04, '#4d4f63', { at: [0.42, 0.11, -0.34] });
  for (const x of [0.26, 0.58]) k.ring(0.21, 0.008, '#c2a468', { at: [x, 0.115, -0.34], turn: [0, 90, 0], scale: [1, 0.56, 1] });
  for (const s of [-1, 1])
    k.of('plain')
      .soft([0.09, 0.07, 0.25], 0.03, '#5b4632', { at: [-0.92 + s * 0.07, 0.035, 0.2], turn: [0, s * 8, 0] })
      .soft([0.085, 0.16, 0.1], 0.03, '#5b4632', { at: [-0.92 + s * 0.07, 0.11, 0.13] });
  const hang = (x: number, c: string, bands: boolean) => {
    const rows: P3[][] = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12,
        w = 0.1 + 0.13 * smooth(0, 0.2, t);
      rows.push(
        Array.from({ length: 13 }, (_, j) => {
          const a = j / 12 - 0.5;
          return [X0 + 0.05 + 0.035 * (1 + Math.cos(a * 16)) * (0.4 + t * 0.6), 1.78 - t * 0.74, x + a * 2 * w] as P3;
        }),
      );
    }
    k.of('cloth').sheet(rows, (p) =>
      bands && (Math.abs(p.y - 1.35) < 0.025 || Math.abs(p.y - 1.2) < 0.025) ? new THREE.Color('#dfe3d2') : new THREE.Color(c),
    );
    m.rod([X0, 1.79, x], [X0 + 0.07, 1.8, x], 0.007, '#565d5d');
  };
  hang(0.25, '#d0803a', true);
  hang(0.82, '#54728a', false);
  k.of('plain')
    .add(new THREE.SphereGeometry(0.135, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), '#e2b53f', {
      at: [X0 + 0.12, 1.86, 1.36],
      scale: [1, 0.86, 1.15],
    })
    .turned(
      [
        [0.13, 0],
        [0.17, -0.004],
        [0.13, 0.006],
      ],
      '#d3a634',
      { at: [X0 + 0.12, 1.86, 1.36], scale: [1, 1, 1.15] },
    );
  // On the wall by his pillow: a calendar with crossed-out days, and a small picture from home.
  k.of('plain')
    .box([0.26, 0.34, 0.004], '#f1ecdc', { at: [-0.05, 1.12, BACK + 0.01] })
    .box([0.26, 0.1, 0.005], '#54886f', { at: [-0.05, 1.24, BACK + 0.011] });
  for (let i = 0; i < 28; i++) {
    const x = -0.15 + (i % 7) * 0.034,
      y = 1.155 - Math.floor(i / 7) * 0.044;
    k.box([0.02, 0.003, 0.002], i < 19 ? '#a8463b' : '#8f958f', { at: [x, y, BACK + 0.014], turn: [0, 0, i < 19 ? 38 : 0] });
  }
  k.of('plain')
    .box([0.17, 0.22, 0.006], '#f7f2e4', { at: PICTURE, turn: [0, 0, 3] })
    .box([0.145, 0.15, 0.007], '#a9c9c4', { at: [PICTURE[0], PICTURE[1] + 0.02, PICTURE[2] + 0.001], turn: [0, 0, 3] })
    .box([0.145, 0.05, 0.008], '#83a05e', { at: [PICTURE[0], PICTURE[1] - 0.03, PICTURE[2] + 0.002], turn: [0, 0, 3] });
  // A child's drawing of the house: a roof, a door, a sun.
  k.pipe(
    [
      [PICTURE[0] - 0.045, PICTURE[1] - 0.01, PICTURE[2] + 0.008],
      [PICTURE[0], PICTURE[1] + 0.045, PICTURE[2] + 0.008],
      [PICTURE[0] + 0.045, PICTURE[1] - 0.01, PICTURE[2] + 0.008],
    ],
    0.003,
    '#a5473a',
    12,
  ).ball(0.013, '#e4b04a', { at: [PICTURE[0] + 0.045, PICTURE[1] + 0.07, PICTURE[2] + 0.006], scale: [1, 1, 0.2] });

  // An upturned crate in front of him: the phone leans on a steel flask, beside a covered plate.
  k.of('wood').box([0.62, 0.03, 0.4], '#a88455', { at: [-0.28, 0.5, 0.72] });
  for (const x of [-0.56, 0]) for (const z of [0.55, 0.89]) k.box([0.04, 0.49, 0.04], '#8d6b43', { at: [x, 0.245, z] });
  for (const y of [0.14, 0.3]) for (const z of [0.55, 0.89]) k.box([0.58, 0.06, 0.012], '#9a7649', { at: [-0.28, y, z] });
  m.turned(
    [
      [0, 0],
      [0.036, 0],
      [0.038, 0.01],
      [0.038, 0.17],
      [0.026, 0.2],
      [0.026, 0.235],
      [0, 0.238],
    ],
    '#b9c2bf',
    { at: [PHONE[0], 0.515, PHONE[2] + 0.09] },
  );
  m.turned(
    [
      [0, 0],
      [0.1, 0],
      [0.115, 0.018],
      [0.02, 0.04],
      [0, 0.04],
    ],
    '#c6ccc8',
    { at: [-0.1, 0.515, 0.76] },
  );
  // Window frame, and an air conditioner over it.
  m.box([W1 - W0 + 0.06, 0.04, 0.06], '#dfe3dc', { at: [(W0 + W1) / 2, WY0, BACK] }).box([W1 - W0 + 0.06, 0.04, 0.06], '#dfe3dc', {
    at: [(W0 + W1) / 2, WY1, BACK],
  });
  for (const x of [W0, (W0 + W1) / 2, W1]) m.box([0.035, WY1 - WY0, 0.05], '#dfe3dc', { at: [x, (WY0 + WY1) / 2, BACK] });
  k.of('plain').soft([0.72, 0.24, 0.18], 0.03, '#e6e8e1', { at: [1.34, 2.2, BACK + 0.09] });
  for (let i = 0; i < 3; i++) k.box([0.62, 0.008, 0.01], '#a9b1ac', { at: [1.34, 2.13 - i * 0.02, BACK + 0.182] });
  k.box([0.9, 0.035, 0.07], '#f3f5ea', { at: [0.3, H - 0.02, 0.5] });

  const walls = new THREE.Mesh(wallKit.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide })),
    things = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.35, grain: 0 }));
  for (const x of [walls, things, metal]) {
    x.receiveShadow = true;
    x.castShadow = x !== walls;
    x.frustumCulled = false;
  }
  group.add(walls, things, metal);

  // The call: a phone turned to him, with the light of a yard in it.
  const body = new Kit(high).of('plain');
  body.soft([0.08, 0.155, 0.009], 0.004, '#20262a');
  const phone = new THREE.Group(),
    screen = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.142), new THREE.MeshBasicMaterial({ color: '#ffe0a0' }));
  // The screen's dark and lit colours, made once instead of every frame.
  const DARK = new THREE.Color('#1a2125'),
    LIT = new THREE.Color('#ffe0a0');
  phone.add(new THREE.Mesh(body.merge(), placeMaterial(u, { roughness: 0.3, grain: 0 })), screen);
  screen.position.z = -0.0055;
  screen.rotation.y = Math.PI;
  phone.position.set(...PHONE);
  phone.rotation.set(0.26, -0.45, 0);
  group.add(phone);
  const dot = softDot(),
    glow = (at: P3, size: number, color: string, opacity: number) => {
      const s = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: dot, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      s.position.set(...at);
      s.scale.setScalar(size);
      group.add(s);
      return s;
    };
  const call = glow([PHONE[0] + 0.04, PHONE[1] + 0.04, PHONE[2] - 0.08], 0.6, '#ffd99a', 0.4),
    tube = glow([0.3, H - 0.08, 0.5], 1.4, '#e4f2ea', 0.3),
    home = glow([PICTURE[0], PICTURE[1], PICTURE[2] + 0.06], 0.6, '#ffdf9c', 0);
  const dome = sky(u, { top: '#1b2748', low: '#6f6a83', glow: '#e09a68', sun: new THREE.Vector3(0.5, -0.05, -1), cloud: 0.2 });
  const town = city(u, {
    high,
    night: true,
    seed: 77,
    count: high ? 12 : 7,
    base: -22,
    at: (i, r) => ({ x: -2 + i * 3.1 + r() * 2, z: -26 - r() * 26, turn: (r() - 0.5) * 0.4, w: 3 + r() * 2.4, h: 22 + r() * 34 }),
  });
  group.add(dome, town);

  let lit = 1,
    near = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'sohel', at: [0, 0, 0], turn: -8, pose: 'gaze' },
      { id: 'mate', who: 'imran', at: [1.5, BED - 0.07, 1.5], turn: 0, pose: 'side', extra: true },
    ],
    light: { sun: '#e9f2e6', sunAt: [-1.4, 3.1, 2.7], sunPower: 2.1, sky: '#b9cad0', ground: '#6f716c', fill: 1.15 },
    shots: {
      wide: { target: [0.1, 0.98, 0], tall: [-0.02, 0.92, 0], dir: [-0.2, 0.12, 1], radius: 1.06, fov: 52 },
      face: { target: [0, 1.13, 0.06], dir: [0.42, 0.02, 1], radius: 0.26, fov: 34 },
      call: { target: [-0.3, 0.62, 0.62], dir: [1, 0.55, -0.25], radius: 0.3, fov: 42 },
      over: { target: [-0.14, 0.84, 0.3], dir: [-0.62, 0.26, 1], radius: 0.52, fov: 44 },
      chest: { target: [0, 0.92, 0.06], dir: [0.3, 0.05, 1], radius: 0.32, fov: 36 },
      picture: { target: [-0.24, 1.12, BACK], dir: [0.12, 0.05, 1], radius: 0.3, fov: 36 },
      window: { target: [1.3, 1.55, BACK], dir: [-0.3, 0.02, 1], radius: 0.6, fov: 44 },
    },
    marks: {
      phone: [PHONE[0], PHONE[1] + 0.03, PHONE[2] - 0.02],
      picture: [PICTURE[0], PICTURE[1], PICTURE[2] + 0.04],
      window: [1.33, 1.6, BACK],
      boots: [-0.92, 0.12, 0.2],
      lap: [0, 0.62, 0.28],
      'hot-chest': [0, 0.92, 0.1],
    },
    update(t, dt, moving, stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        live = moving && !still,
        dim = 1 - 0.85 * u.uDim.value;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      // When the call has ended the screen goes dark, and only the strip lamp is left.
      const mine = s.poses.hero === 'phone' || s.poses.hero === 'call';
      phone.visible = !mine;
      lit = to(lit, s.poses.hero === 'blank' || s.poses.hero === 'ground' ? 0 : 1, 2.2);
      near = to(near, s.glow.includes('picture') ? 1 : 0, 2);
      const flick = live ? 0.93 + 0.07 * Math.sin(t * 1.7) : 1;
      screen.material.color.copy(DARK).lerp(LIT, lit * dim);
      call.material.opacity = (mine ? 0 : 0.42) * lit * flick * dim;
      tube.material.opacity = 0.3 * (1 - 0.6 * stretch) * dim;
      home.material.opacity = 0.4 * near * dim;
    },
  };
};
