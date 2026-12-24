import * as THREE from 'three';
import { Kit, mix, placeMaterial, seeded, smooth, type P3 } from '../kit';
import { sky } from './outside';
import type { PlaceMaker } from './types';

/** Back wall, the table's height, and the near and far edge of it. */
const WALL = -1.35,
  TOP = 0.66,
  Z0 = 0.44,
  Z1 = 1.16,
  X0 = -1.25,
  X1 = 1.3;
/** Where the four people sit, and where the light of a phone falls on each face. */
const FACES: [string, P3][] = [
  ['near', [0.71, 1.1, 0.17]],
  ['by', [-0.75, 1.1, 0.2]],
  ['guest', [1.31, 1.1, 0.52]],
];

/**
 * The evening meal in a village house. Everyone is at one table and the room is full.
 * `glow: ['screens']` turns the lamp down and lights each bent face from below, all but one.
 * `glow: ['basket']` puts the phones in a cane basket in the middle, and the lamp is the only light again.
 */
export const khabar: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(59),
    room = new Kit(high),
    k = new Kit(high),
    metal = new Kit(high).of('metal');
  const things = placeMaterial(u, { grain: 0.08, side: THREE.DoubleSide }),
    glossy = placeMaterial(u, { roughness: 0.32, metalness: 0.35, grain: 0, side: THREE.DoubleSide });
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
      group.add(s);
      return s;
    };
  const WOOD = (p: THREE.Vector3) => mix('#6b472e', '#8b6040', 0.5 + 0.5 * Math.sin(p.x * 33 + Math.sin(p.z * 9 + p.y * 5) * 2));

  /* The room: washed walls with a darker band below, a cement floor, a window on the dark yard. */
  const wash = (p: THREE.Vector3) =>
    mix('#c9c39c', '#b4b48f', 0.5 + 0.5 * Math.sin(p.x * 1.9 + Math.sin(p.y * 2.7)))
      .lerp(new THREE.Color('#5d7f78'), 0.9 * smooth(0.98, 0.96, p.y))
      .lerp(new THREE.Color('#5b5647'), 0.5 * smooth(1.7, 3.2, p.y));
  const wall = (x0: number, x1: number, y0: number, y1: number) =>
    room.add(new THREE.PlaneGeometry(x1 - x0, y1 - y0, Math.ceil((x1 - x0) * 7), Math.ceil((y1 - y0) * 7)), wash, {
      at: [(x0 + x1) / 2, (y0 + y1) / 2, WALL],
      of: 'plaster',
    });
  wall(-3.4, -1.62, 0, 3.4);
  wall(-0.86, 3.4, 0, 3.4);
  wall(-1.62, -0.86, 0, 0.98);
  wall(-1.62, -0.86, 1.92, 3.4);
  for (const s of [-1, 1])
    room.add(new THREE.PlaneGeometry(5, 3.4, 24, 20), wash, { at: [s * 3.0, 1.7, WALL + 2.5], turn: [0, -s * 90, 0], of: 'plaster' });
  room.add(
    new THREE.PlaneGeometry(7, 7, 40, 40).rotateX(-Math.PI / 2),
    (p) => mix('#8d7f6d', '#776b5c', 0.5 + 0.5 * Math.sin(p.x * 2.7 + Math.sin(p.z * 3.1))),
    { at: [0, -0.004, WALL + 3.5], of: 'floor' },
  );
  for (const x of [-1.64, -0.84]) room.box([0.06, 1.04, 0.1], WOOD, { at: [x, 1.45, WALL + 0.02] });
  for (const y of [0.96, 1.94]) room.box([0.88, 0.06, 0.12], WOOD, { at: [-1.24, y, WALL + 0.03] });
  for (let i = 1; i < 6; i++) metal.rod([-1.62 + (i * 0.76) / 6, 0.98, WALL], [-1.62 + (i * 0.76) / 6, 1.92, WALL], 0.007, '#43484a');
  // A meat safe with wire doors, tiffin boxes and a jar on it; a calendar without a year; a wall clock.
  k.box([0.82, 1.18, 0.4], WOOD, { at: [1.72, 0.72, WALL + 0.24] });
  for (const s of [-1, 1]) {
    k.box(
      [0.32, 0.92, 0.012],
      (p) => (Math.floor((p.x + 9) * 70) % 2 === Math.floor(p.y * 70) % 2 ? new THREE.Color('#77807a') : new THREE.Color('#3a3f3b')),
      { at: [1.72 + s * 0.19, 0.76, WALL + 0.446], of: 'metal' },
    );
    k.ball(0.014, '#c49a55', { at: [1.72 + s * 0.035, 0.76, WALL + 0.46], of: 'metal' });
  }
  metal.turned(
    [
      [0, 0],
      [0.085, 0],
      [0.088, 0.075],
      [0.09, 0.08],
      [0.088, 0.16],
      [0.09, 0.165],
      [0.086, 0.235],
      [0.03, 0.26],
      [0, 0.262],
    ],
    '#c2cac7',
    { at: [1.5, 1.31, WALL + 0.24] },
  );
  k.turned(
    [
      [0, 0],
      [0.07, 0],
      [0.076, 0.16],
      [0.05, 0.2],
      [0.055, 0.24],
      [0, 0.245],
    ],
    (p) => (p.y > 1.52 ? new THREE.Color('#b34232') : mix('#a4502c', '#7d3a20', r())),
    { at: [1.9, 1.31, WALL + 0.24], of: 'plain' },
  );
  k.box(
    [0.34, 0.46, 0.008],
    (p) =>
      p.y > 1.72
        ? mix('#5f94a8', '#6fa36a', smooth(1.9, 1.76, p.y))
        : Math.floor((p.x + 9) * 46) % 2 && Math.floor(p.y * 46) % 2
          ? new THREE.Color('#6d6a62')
          : new THREE.Color('#efe8d4'),
    { at: [0.36, 1.72, WALL + 0.012], of: 'plain' },
  );
  k.turned(
    [
      [0, 0],
      [0.13, 0],
      [0.14, 0.02],
      [0.125, 0.03],
      [0, 0.026],
    ],
    (p) => (Math.hypot(p.x - 0.95, p.y - 1.88) < 0.118 ? new THREE.Color('#f1ead8') : new THREE.Color('#7c4a30')),
    { at: [0.95, 1.88, WALL + 0.01], turn: [90, 0, 0], of: 'plain' },
    high ? 36 : 20,
  );

  /* Stools under the four, and one that stays empty at the near side. */
  for (const [x, z] of [
    [0, 0],
    [0.72, 0],
    [-0.78, 0.04],
    [1.5, 0.52],
    [-1.5, 0.95],
  ] as const) {
    k.soft([0.34, 0.035, 0.32], 0.012, '#4c7f79', { at: [x, 0.412, z - 0.04], of: 'plain' });
    for (const a of [-1, 1])
      for (const b of [-1, 1]) k.rod([x + a * 0.15, 0, z - 0.04 + b * 0.14], [x + a * 0.12, 0.4, z - 0.04 + b * 0.11], 0.017, '#41706a');
  }

  /* The table under a flowered oilcloth that hangs a hand's width over the edge. */
  const oil = (p: THREE.Vector3) => {
    const a = ((p.x + 9) % 0.22) - 0.11,
      b = ((p.z + 9) % 0.22) - 0.11,
      d = Math.hypot(a, b);
    return d < 0.018
      ? new THREE.Color('#e6bd4c')
      : d < 0.05 && Math.cos(Math.atan2(b, a) * 5) > -0.2
        ? new THREE.Color('#c25a55')
        : new THREE.Color('#dfe3d2');
  };
  k.box([X1 - X0, 0.03, Z1 - Z0], WOOD, { at: [(X0 + X1) / 2, TOP - 0.022, (Z0 + Z1) / 2] });
  for (const x of [X0 + 0.09, X1 - 0.09]) for (const z of [Z0 + 0.08, Z1 - 0.08]) k.rod([x, 0, z], [x, TOP - 0.03, z], 0.032, '#6b472e');
  k.add(new THREE.PlaneGeometry(X1 - X0 + 0.02, Z1 - Z0 + 0.02, high ? 120 : 60, high ? 36 : 18).rotateX(-Math.PI / 2), oil, {
    at: [(X0 + X1) / 2, TOP, (Z0 + Z1) / 2],
    of: 'plain',
  });
  {
    const rows: P3[][] = [];
    for (let i = 0; i <= 5; i++)
      rows.push(
        Array.from(
          { length: 61 },
          (_, j) => [X0 - 0.01 + ((X1 - X0 + 0.02) * j) / 60, TOP - i * 0.036, Z1 + 0.012 + 0.012 * Math.sin(j * 0.8) * (i / 5)] as P3,
        ),
      );
    k.sheet(rows, (p) => (p.y < TOP - 0.16 ? new THREE.Color('#c25a55') : mix('#dfe3d2', '#cdd3c0', 0.5 + 0.5 * Math.sin(p.x * 80))), {
      of: 'cloth',
    });
  }

  /* The meal: steel plates with rice, dal, a fish curry, greens, a jug and glasses. His plate is hardly touched. */
  const plate = (x: number, z: number, full: number) => {
    metal.turned(
      [
        [0, 0.004],
        [0.095, 0.004],
        [0.118, 0.022],
        [0.122, 0.022],
        [0.098, 0],
        [0, 0],
      ],
      '#c7cfcc',
      { at: [x, TOP + 0.002, z] },
      high ? 36 : 20,
    );
    k.add(
      new THREE.SphereGeometry(0.075, high ? 22 : 12, 10, 0, Math.PI * 2, 0, Math.PI / 2),
      (p) => mix('#f7f2e2', '#e4dcc4', 0.5 + 0.5 * Math.sin(p.x * 420) * Math.sin(p.z * 390)),
      { at: [x - 0.01, TOP + 0.006, z], scale: [1, 0.55 * full, 0.9], of: 'plain' },
    );
    k.ball(0.02, '#5e7c34', { at: [x + 0.068, TOP + 0.016, z + 0.02], scale: [1.2, 0.5, 1], of: 'plain' });
  };
  plate(0, 0.6, 1);
  plate(0.7, 0.6, 0.55);
  plate(-0.76, 0.62, 0.6);
  plate(1.13, 0.76, 0.5);
  const bowl = (x: number, z: number, R: number, food: string) =>
    k.turned(
      [
        [0, 0],
        [R * 0.5, 0],
        [R * 0.95, 0.05],
        [R, 0.07],
        [R * 0.95, 0.07],
        [R * 0.86, 0.052],
        [0, 0.05],
      ],
      (p) =>
        p.y > TOP + 0.046 && Math.hypot(p.x - x, p.z - z) < R * 0.88
          ? mix(food, '#3c2416', 0.12 + 0.12 * Math.sin(p.x * 160) * Math.sin(p.z * 140))
          : new THREE.Color('#e9e6dc'),
      { at: [x, TOP, z], of: 'plain' },
      high ? 32 : 18,
    );
  bowl(-0.36, 0.86, 0.1, '#d9a53a');
  bowl(0.36, 0.88, 0.11, '#a8431f');
  bowl(-0.05, 0.99, 0.085, '#4f7a2c');
  for (let i = 0; i < 3; i++)
    k.soft([0.08, 0.022, 0.045], 0.01, '#b9713c', {
      at: [0.32 + i * 0.045, TOP + 0.058, 0.86 + (i % 2) * 0.04],
      turn: [0, i * 50, 0],
      of: 'plain',
    });
  metal.turned(
    [
      [0, 0],
      [0.065, 0],
      [0.078, 0.09],
      [0.05, 0.17],
      [0.062, 0.21],
      [0.058, 0.21],
      [0.046, 0.17],
      [0, 0.168],
    ],
    '#b9c2bf',
    { at: [-1.02, TOP, 0.94] },
    high ? 32 : 18,
  );
  for (const [x, z] of [
    [0.17, 0.66],
    [0.87, 0.7],
    [-0.6, 0.72],
    [1.16, 0.96],
  ] as const)
    metal.turned(
      [
        [0, 0],
        [0.027, 0],
        [0.033, 0.1],
        [0.03, 0.1],
        [0.025, 0.006],
      ],
      '#c7cfcc',
      { at: [x, TOP, z] },
    );
  group.add(mesh(room, things, false), mesh(k, things), mesh(metal, glossy));

  /* The basket, with four phones face down in it. */
  const basket = new THREE.Group(),
    bk = new Kit(high);
  bk.turned(
    [
      [0, 0.004],
      [0.1, 0.004],
      [0.13, 0.07],
      [0.137, 0.075],
      [0.137, 0.068],
      [0.106, 0],
      [0, 0],
    ],
    (p) => (Math.sin(Math.atan2(p.z, p.x) * 26) * Math.sin(p.y * 260) > 0 ? new THREE.Color('#d2a45c') : new THREE.Color('#96703a')),
    { of: 'straw' },
    high ? 40 : 22,
  );
  for (let i = 0; i < 3; i++)
    bk.soft([0.066, 0.01, 0.138], 0.004, ['#25313a', '#7a2f3a', '#2d4a45'][i]!, {
      at: [-0.045 + i * 0.045, 0.03 + i * 0.008, 0.005 - i * 0.008],
      turn: [6, -24 + i * 26, 0],
      of: 'plain',
    });
  basket.add(mesh(bk, things));
  basket.position.set(0.12, TOP + 0.002, 0.78);
  basket.visible = false;
  group.add(basket);

  /* One lamp over the table, a moth that keeps coming back to it, and the cold light of three screens. */
  const cord = new THREE.Group(),
    lk = new Kit(high);
  lk.rod([0, 0, 0], [0, -1.32, 0], 0.005, '#2c2927').turned(
    [
      [0.03, 0.05],
      [0.17, -0.04],
      [0.175, -0.045],
      [0.16, -0.045],
      [0.03, 0.03],
    ],
    '#4b6f69',
    { at: [0, -1.34, 0], of: 'metal' },
    high ? 36 : 20,
  );
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffe3b0' }));
  bulb.position.y = -1.39;
  cord.add(mesh(lk, things, false), bulb);
  cord.position.set(0.1, 3.36, 0.55);
  group.add(cord);
  const halo = light('#ffcf8c', 1.3, [0.1, 1.95, 0.57]),
    moth = light('#fff1cf', 0.045, [0.2, 1.9, 0.6]);
  const pool = new THREE.Mesh(
    new THREE.PlaneGeometry(2.9, 1.5).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      map: dots,
      color: '#ffc27a',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  pool.position.set(0.05, TOP + 0.006, 0.8);
  pool.renderOrder = 2;
  group.add(pool);
  // The guest stays home on a weak phone, and so does the light of the guest's phone: it would fall on an empty stool.
  const screens = FACES.filter(([id]) => high || id !== 'guest').map(([id, at], i) => ({
    id,
    i,
    big: light('#8fc4ff', 0.62, at),
    core: light('#d5ebff', 0.24, [at[0], at[1] - 0.14, at[2] + 0.12]),
  }));
  const steam = [-0.36, 0.36].flatMap((x, i) =>
    [0, 1, 2].map((j) => ({ s: light('#e8e4d8', 0.08, [x, TOP + 0.1, 0.87]), x, o: i * 0.3 + j / 3 })),
  );
  const dome = sky(u, { top: '#101c36', low: '#33456a', glow: '#8094bd', sun: new THREE.Vector3(-0.3, 0.2, -1), cloud: 0.4 });
  group.add(dome);

  let cold = 0,
    put = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'chacha', at: [0, 0, 0], turn: 0, pose: 'sit' },
      { id: 'near', who: 'rafi', at: [0.72, 0, 0], turn: -6, pose: 'phone' },
      { id: 'by', who: 'jamila', at: [-0.78, 0, 0.04], turn: 8, pose: 'phone', look: { tint: { cloth: '#a9d0b0' } } },
      { id: 'guest', who: 'mitu', at: [1.5, 0, 0.52], turn: -72, pose: 'phone', extra: true },
    ],
    light: { sun: '#ffd49c', sunAt: [0.5, 3.0, 2.2], sunPower: 2.5, sky: '#97a5b3', ground: '#7d6750', fill: 0.84, air: 0.5 },
    shots: {
      wide: { target: [0.2, 0.92, 0.2], dir: [0.02, 0.16, 1], radius: 1.35, fov: 50, tall: [0.05, 0.95, 0.2] },
      face: { target: [0.02, 1.13, 0.06], dir: [0.3, 0.06, 1], radius: 0.3, fov: 34 },
      pair: { target: [0.35, 1.0, 0.1], dir: [-0.12, 0.12, 1], radius: 0.66, fov: 44 },
      over: { target: [-0.38, 1.0, 0.1], dir: [0.2, 0.12, 1], radius: 0.66, fov: 44 },
      plate: { target: [0.05, 0.7, 0.62], dir: [0.1, 0.75, 1], radius: 0.36, fov: 40 },
    },
    marks: { plate: [0, TOP + 0.06, 0.6], basket: [0.12, TOP + 0.09, 0.78], lamp: [0.1, 1.95, 0.57], feet: [0, 0.012, 0.36] },
    update(t, dt, moving, _stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.85 * u.uDim.value,
        T = moving ? t : 1.7;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      cold = to(cold, s.glow.includes('screens') ? 1 : 0, 2.2);
      put = to(put, s.glow.includes('basket') ? 1 : 0, 3);
      // A face is lit only while that person is there and looking down at the phone.
      for (const { id, i, big, core } of screens) {
        const on = !s.away.includes(id) && (s.poses[id] ?? 'phone') === 'phone' ? cold : 0,
          w = 0.86 + 0.1 * Math.sin(T * (1.1 + i * 0.3) + i * 2) + 0.06 * Math.sin(T * 3.1 + i * 5);
        big.material.opacity = 0.42 * on * w * dim;
        core.material.opacity = 0.5 * on * w * dim;
      }
      basket.visible = put > 0.01;
      basket.scale.setScalar(Math.max(0.001, smooth(0, 1, put)));
      const lamp = (1 - 0.5 * cold) * dim;
      halo.material.opacity = 0.5 * lamp;
      pool.material.opacity = 0.3 * lamp;
      bulb.material.color.set('#ffe3b0').multiplyScalar(0.3 + 0.7 * lamp);
      cord.rotation.z = moving ? 0.014 * Math.sin(t * 0.9) : 0;
      moth.position.set(
        0.1 + 0.2 * Math.sin(T * 2.3) * Math.cos(T * 0.7),
        1.92 + 0.09 * Math.sin(T * 3.7),
        0.57 + 0.16 * Math.cos(T * 1.9),
      );
      moth.material.opacity = 0.7 * lamp;
      steam.forEach(({ s: o, x, o: a }) => {
        const q = (T * 0.14 + a) % 1;
        o.position.set(x + 0.02 * Math.sin(q * 6 + T), TOP + 0.08 + q * 0.2, 0.87);
        o.scale.setScalar(0.06 + 0.08 * q);
        o.material.opacity = 0.13 * Math.sin(Math.PI * q) * dim;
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
