import * as THREE from 'three';
import { Kit, board, mix, seeded, smooth, type P3 } from '../kit';
import { city } from './city';
import { DOOR, DX, HX, STEEL, TOP, car, floors, leaves, mesh, shellOf, wanted } from './lift';
import { sky } from './outside';
import type { PlaceMaker } from './types';

/** Inside the same lift, going up. `dark` is a power cut, `open` shows the ninth floor and its window; `stretch` brings the walls closer. */
export const cabin: PlaceMaker = ({ high, u }) => {
  const front = 0.6,
    FAR = 2.45,
    H = 2.6,
    W = 1.5;
  const group = new THREE.Group(),
    r = seeded(9),
    box = car(u, high, front, 1.75, -1),
    s = new Kit(high),
    k = new Kit(high).of('metal'),
    wall = shellOf(s);
  for (const x of [1, -1]) wall(HX - DX, TOP, STEEL, [(x * (HX + DX)) / 2, TOP / 2, front], [0, 180, 0]);
  wall(2 * DX, TOP - DOOR, STEEL, [0, (TOP + DOOR) / 2, front], [0, 180, 0]);
  // The panel of buttons on her right: a round button for every floor and one in red to call for help.
  k.box([0.15, 0.62, 0.012], '#9aa2a4', { at: [-0.68, 1.18, front - 0.008] });
  for (let i = 0; i < 10; i++)
    k.add(new THREE.CylinderGeometry(0.018, 0.018, 0.012, 16).rotateX(Math.PI / 2), i === 9 ? '#f0b050' : '#dfe2de', {
      at: [i % 2 ? -0.71 : -0.65, 0.98 + Math.floor(i / 2) * 0.09, front - 0.017],
    });
  k.add(new THREE.CylinderGeometry(0.024, 0.024, 0.014, 18).rotateX(Math.PI / 2), '#c5443a', { at: [-0.68, 0.905, front - 0.018] });
  const inner = mesh(s, u, false, { roughness: 0.38, metalness: 0.45, grain: 0.02 }),
    panel = mesh(k, u, false, { roughness: 0.35, metalness: 0.45, grain: 0 });
  const doors = leaves(u, high, front + 0.03),
    row = floors(u, 1.99, front - 0.012);
  // The leaves reach over the sill only as high as the frame, so the row of floors stays on the inner side of them.
  box.g.add(inner, panel, ...row.parts);
  // Ninth floor: a short passage and a wide window with a plain grille. The town lies far below.
  const hall = new THREE.Group(),
    hs = new Kit(high),
    hk = new Kit(high),
    hw = shellOf(hs),
    wx = 1.02,
    y0 = 0.82,
    y1 = 2.1,
    mid = (front + 0.06 + FAR) / 2,
    long = FAR - front - 0.06;
  const paint = (p: THREE.Vector3) => (p.y < 0.1 ? new THREE.Color('#6d6459') : mix('#e9e4d4', '#d2cab6', smooth(1.1, 0.2, p.y)));
  hw(
    2 * W,
    long,
    (p) => ((Math.floor((p.x + 9) * 2) + Math.floor((p.z + 9) * 2)) % 2 ? new THREE.Color('#c9c2b3') : new THREE.Color('#bdb5a5')),
    [0, 0, mid],
    [-90, 0, 0],
    'floor',
  );
  hw(2 * W, long, '#e6e2d6', [0, H, mid], [90, 0, 0], 'plaster');
  for (const x of [1, -1]) {
    hw(long, H, paint, [x * W, H / 2, mid], [0, -90 * x, 0], 'plaster');
    hw(W - wx, H, paint, [(x * (W + wx)) / 2, H / 2, FAR], [0, 180, 0], 'plaster');
  }
  hw(2 * wx, y0, paint, [0, y0 / 2, FAR], [0, 180, 0], 'plaster');
  hw(2 * wx, H - y1, paint, [0, (H + y1) / 2, FAR], [0, 180, 0], 'plaster');
  hk.box([2 * wx + 0.1, 0.04, 0.16], '#cfc6b2', { at: [0, y0, FAR - 0.03] });
  for (const x of [-wx, 0, wx]) hk.box([0.045, y1 - y0, 0.045], '#7d8688', { at: [x, (y0 + y1) / 2, FAR], of: 'metal' });
  hk.box([2 * wx, 0.045, 0.045], '#7d8688', { at: [0, y1, FAR], of: 'metal' });
  for (let i = 1; i < 6; i++)
    hk.rod([-wx, y0 + (i * (y1 - y0)) / 6, FAR + 0.02], [wx, y0 + (i * (y1 - y0)) / 6, FAR + 0.02], 0.005, '#8f9698');
  hk.turned(
    [
      [0, 0],
      [0.05, 0],
      [0.068, 0.1],
      [0.06, 0.1],
      [0.05, 0.08],
    ],
    '#a9654a',
    { at: [-0.78, y0 + 0.02, FAR - 0.05] },
  );
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4,
      line = (q: number, w: number, y: number) =>
        [-1, 0, 1].map(
          (e) => [-0.78 + Math.cos(a) * q - Math.sin(a) * w * e, y0 + y, FAR - 0.07 + Math.sin(a) * q * 0.6 + Math.cos(a) * w * e] as P3,
        );
    hk.sheet(
      [line(0.01, 0.003, 0.1), line(0.05, 0.018, 0.19 + (i % 3) * 0.03), line(0.11, 0.003, 0.16 + (i % 3) * 0.03)],
      i % 2 ? '#4f7f46' : '#6c9a56',
    );
  }
  const room = mesh(hs, u, false, { roughness: 0.75, grain: 0.03 }),
    sill = mesh(hk, u, false, { grain: 0.04, side: THREE.DoubleSide });
  const plate = board('৯ তলা', 0.36, 0.17, '#f1ead6', '#3d6b58', u);
  plate.position.set(1.26, 1.72, FAR - 0.008);
  plate.rotation.y = Math.PI;
  hall.add(
    room,
    sill,
    plate,
    city(u, {
      high,
      night: false,
      seed: 41,
      count: high ? 60 : 30,
      base: -28,
      at: (i) => ({
        x: -34 + (i % 12) * 6.2 + r() * 1.4,
        z: 13 + Math.floor(i / 12) * 9 + r() * 2,
        turn: (r() - 0.5) * 0.24,
        w: 4.4 + r() * 1.4,
        h: 12 + r() * 11 + Math.floor(i / 12) * 2.2,
      }),
    }),
  );
  const dome = sky(u, { top: '#86b2ca', low: '#f0e2c4', glow: '#ffd79c', sun: new THREE.Vector3(-0.45, 0.42, 1), cloud: 0.9 });
  hall.add(dome);
  // A small battery lamp that stays on when the power is gone.
  const spare = new THREE.Mesh(new THREE.SphereGeometry(0.022, 14, 10), new THREE.MeshBasicMaterial({ color: '#ffb866' }));
  spare.position.set(-0.68, 1.6, front - 0.03);
  group.add(box.g, ...doors.two, hall, spare);
  const AMBER = new THREE.Color('#ffb866');
  let open = 0,
    dark = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'tithi', at: [0, 0, 0], turn: 0, pose: 'standing' },
      { id: 'near', who: 'nabila', at: [0.47, 0, -0.42], turn: -12, pose: 'stayRight' },
    ],
    light: { sun: '#fff0d6', sunAt: [-0.7, 3.4, 2.2], sunPower: 3.0, sky: '#e8eef0', ground: '#9d968a', fill: 2.3 },
    shots: {
      wide: { target: [0.08, 1.04, 0], dir: [-0.42, 0.14, 1], radius: 1.08, fov: 42 },
      face: { target: [0, 1.47, 0.06], dir: [-0.45, 0.02, 1], radius: 0.24, fov: 34 },
      pair: { target: [0.2, 1.3, -0.12], dir: [-0.22, 0.06, 1], radius: 0.52, fov: 40 },
      row: { target: [-0.1, 1.82, front], dir: [0.12, -0.08, -1], radius: 0.36, fov: 42 },
      buttons: { target: [-0.6, 1.2, front], dir: [0.45, 0.12, -1], radius: 0.34, fov: 40 },
      window: { target: [0, 1.32, 0.9], dir: [-0.34, 0.1, -1], radius: 0.95, fov: 50 },
      out: { target: [0, 1.3, FAR], dir: [0.06, 0.08, -1], radius: 0.52, fov: 52 },
    },
    marks: {
      'f-1': [0.32, 1.99, 0.56],
      'f-9': [-0.42, 1.99, 0.56],
      dark: [0, 2.1, 0],
      open: [0, 1.2, 0.6],
      air: [0.42, 2.18, -0.28],
      alarm: [-0.68, 0.905, 0.56],
      near: [0.47, 1.2, -0.3],
      feet: [0, 0.015, 0.06],
      'hot-chest': [0, 1.22, 0.13],
      'hot-hands': [0, 0.8, 0.2],
    },
    update(t, dt, moving, stretch, st, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt));
      open = to(open, st.glow.includes('open') ? 1 : 0, 1.6);
      dark = to(dark, st.glow.includes('dark') ? 1 : 0, 6);
      doors.slide(open);
      hall.visible = open > 0.01;
      const going = row.go(st.glow.includes('open') ? 9 : wanted(st.glow), dt, still);
      box.g.scale.set(1 - 0.28 * stretch, 1 - 0.08 * stretch, 1);
      box.shine(dark);
      // It hums a little as it climbs.
      box.g.position.y = going && moving ? 0.0016 * Math.sin(t * 31) : 0;
      for (const m of [inner, panel, ...doors.two]) (m.material as THREE.MeshStandardMaterial).color.setScalar(1 - 0.72 * dark);
      (spare.material as THREE.MeshBasicMaterial).color.copy(AMBER).multiplyScalar((0.18 + 0.82 * dark) * (1 - 0.8 * u.uDim.value));
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
    },
  };
};
