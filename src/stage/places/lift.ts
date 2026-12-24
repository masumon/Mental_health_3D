import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, seeded, smooth, type P3, type PlaceUniforms } from '../kit';
import { city } from './city';
import { sky } from './outside';
import type { PlaceMaker } from './types';

/** Half the width of the lift and of its door, its height, and the height of the row of floor numbers. */
export const HX = 0.85,
  DX = 0.5,
  TOP = 2.25,
  DOOR = 2.1;
const ROW = 2.3;
export const STEEL = (p: THREE.Vector3) =>
  mix('#8d9598', '#c9cdca', 0.5 + 0.34 * Math.sin(p.x * 3.1 + p.z * 4.3 + p.y * 0.9) + 0.16 * smooth(0.2, 1.9, p.y));

/** Surfaces that face the room only. From outside they vanish, so a camera may stand behind any wall and look in. */
export const shellOf =
  (k: Kit) =>
  (
    w: number,
    h: number,
    paint: string | ((p: THREE.Vector3) => THREE.Color),
    at: P3,
    turn: P3,
    of: 'metal' | 'plaster' | 'floor' = 'metal',
  ) =>
    k.add(new THREE.PlaneGeometry(w, h, Math.max(2, Math.round(w * 8)), Math.max(2, Math.round(h * 10))), paint, { at, turn, of });
export const mesh = (k: Kit, u: PlaceUniforms, casts: boolean, opt: Parameters<typeof placeMaterial>[1]) => {
  const m = new THREE.Mesh(k.merge(), placeMaterial(u, opt));
  m.castShadow = casts;
  m.receiveShadow = true;
  m.frustumCulled = false;
  return m;
};

/** The box of the lift itself. Its open side is at z = `front`; `away` is 1 when it lies beyond the door and -1 when it lies behind it. */
export function car(u: PlaceUniforms, high: boolean, front: number, deep: number, away: 1 | -1) {
  const g = new THREE.Group(),
    s = new Kit(high),
    k = new Kit(high),
    wall = shellOf(s),
    back = front + away * deep,
    mid = front + (away * deep) / 2;
  wall(2 * HX, TOP, STEEL, [0, TOP / 2, back], [0, away > 0 ? 180 : 0, 0]);
  wall(deep, TOP, STEEL, [HX, TOP / 2, mid], [0, -90, 0]);
  wall(deep, TOP, STEEL, [-HX, TOP / 2, mid], [0, 90, 0]);
  wall(
    2 * HX,
    deep,
    (p) => mix('#5f5a55', '#77716a', 0.5 + 0.5 * Math.sin(p.x * 22) * Math.sin(p.z * 22)),
    [0, 0.004, mid],
    [-90, 0, 0],
    'floor',
  );
  wall(2 * HX, deep, '#d9dcd8', [0, TOP, mid], [90, 0, 0]);
  // Rail, worn kick plate, seams between the sheets, slits for air in the ceiling, a paper someone has stuck up.
  for (const x of [HX, -HX]) {
    const q = x - Math.sign(x) * 0.05;
    k.rod([q, 0.92, front + away * 0.12], [q, 0.92, back - away * 0.08], 0.014, '#dfe2df');
    for (const f of [0.2, 0.8]) k.rod([x, 0.92, front + away * deep * f], [q, 0.92, front + away * deep * f], 0.009, '#b9bdba');
    k.box([0.006, 0.16, deep * 0.98], '#6f7678', { at: [x - Math.sign(x) * 0.004, 0.09, mid] });
  }
  k.rod([-HX + 0.08, 0.92, back - away * 0.05], [HX - 0.08, 0.92, back - away * 0.05], 0.014, '#dfe2df');
  for (const x of [-0.29, 0.29]) k.box([0.006, TOP * 0.96, 0.004], '#7c8486', { at: [x, TOP / 2, back - away * 0.003] });
  for (let i = 0; i < 9; i++) k.box([0.34, 0.004, 0.011], '#3c4346', { at: [0.42, TOP - 0.004, mid - 0.12 + i * 0.03] });
  for (let i = 0; i < 7; i++)
    k.box([0.05 + (i % 3) * 0.02, 0.002, 0.004], '#8a9193', {
      at: [-0.3 + i * 0.11, 0.42 + (i % 4) * 0.17, back - away * 0.004],
      turn: [0, 0, 20 - i * 9],
    });
  const shell = mesh(s, u, false, { roughness: 0.38, metalness: 0.45, grain: 0.02 }),
    metal = mesh(k.of('metal'), u, false, { roughness: 0.35, metalness: 0.5, grain: 0 });
  const lamp = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#fff4da' }));
  lamp.position.set(-0.2, TOP - 0.006, mid);
  const note = board('একসঙ্গে ৮ জন', 0.26, 0.12, '#2f4a56', '#e9e2cf', u);
  note.position.set(-HX + 0.006, 1.62, mid);
  note.rotation.y = Math.PI / 2;
  g.add(shell, metal, lamp, note);
  const LIT = new THREE.Color('#fff4da');
  return {
    g,
    shine: (dark: number) => {
      (lamp.material as THREE.MeshBasicMaterial).color.copy(LIT).multiplyScalar((1 - 0.72 * u.uDim.value) * (1 - 0.94 * dark));
      for (const m of [shell, metal]) (m.material as THREE.MeshStandardMaterial).color.setScalar(1 - 0.72 * dark);
    },
  };
}

/** Two leaves that slide behind the wall. They face the one who waits, and vanish from the other side. */
export function leaves(u: PlaceUniforms, high: boolean, z: number) {
  const two = [1, -1].map((s) => {
    const k = new Kit(high),
      leaf = shellOf(k);
    leaf(DX, DOOR, (p) => mix('#99a1a3', '#cfd3d0', 0.5 + 0.38 * Math.sin(p.x * 7 + p.y * 0.7 + s)), [0, DOOR / 2, 0], [0, 180, 0]);
    k.box([0.008, DOOR, 0.004], '#5d6567', { at: [-s * (DX / 2 - 0.004), DOOR / 2, -0.003], of: 'metal' });
    const m = mesh(k, u, false, { roughness: 0.34, metalness: 0.5, grain: 0.02 });
    m.position.z = z;
    return [m, s] as const;
  });
  return {
    two: two.map(([m]) => m),
    slide: (open: number) => {
      for (const [m, s] of two) m.position.x = s * (DX / 2 + (DX - 0.02) * open);
    },
  };
}

/** The row of floors over the door, 0 to 9, and a light that walks along it. Read from the side of the one who waits. */
export function floors(u: PlaceUniforms, y: number, z: number) {
  const row = board('০  ১  ২  ৩  ৪  ৫  ৬  ৭  ৮  ৯', 0.98, 0.13, '#f1e4c4', '#26313a', u),
    spot = new THREE.Mesh(
      new THREE.PlaneGeometry(0.082, 0.1),
      new THREE.MeshBasicMaterial({ color: '#ffb04a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
  row.position.set(0, y, z);
  row.rotation.y = spot.rotation.y = Math.PI;
  spot.position.set(0.4, y, z - 0.004);
  spot.renderOrder = 5;
  let at = 0;
  return {
    parts: [row, spot],
    /** Goes one floor in a little under a second. Answers whether it is still on its way. */ go: (
      want: number,
      dt: number,
      still: boolean,
    ) => {
      at = still ? want : at + THREE.MathUtils.clamp(want - at, -1.2 * dt, 1.2 * dt);
      spot.position.x = 0.4 - Math.round(at) * 0.089;
      (spot.material as THREE.MeshBasicMaterial).opacity = 0.75 * (1 - u.uDim.value);
      return Math.abs(want - at) > 0.01;
    },
  };
}
export const wanted = (glow: string[]) => (glow.includes('f-9') ? 9 : glow.includes('f-1') ? 1 : 0);

/** Ground floor of an office building in Dhaka, in front of the lift. `stretch` makes the lift narrow, low and deep; `shut` closes its door. */
export const lift: PlaceMaker = ({ high, u }) => {
  const X = 2.6,
    Z0 = -2.8,
    Z1 = 1.25,
    H = 2.75,
    mid = (Z0 + Z1) / 2;
  const group = new THREE.Group(),
    s = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal'),
    wall = shellOf(s),
    r = seeded(36);
  // Tiled floor, stone round the lift, paint above it that hands have darkened.
  s.add(
    new THREE.PlaneGeometry(2 * X, Z1 - Z0, 52, 42).rotateX(-Math.PI / 2),
    (p) => {
      const e = Math.min(Math.abs((((p.x + 9) / 0.5) % 1) - 0.5), Math.abs((((p.z + 9) / 0.5) % 1) - 0.5));
      return mix(e < 0.1 ? '#a79f91' : '#cdc6b8', '#8f8778', 0.35 * smooth(0.9, 0.1, Math.hypot(p.x, p.z - 0.6)));
    },
    { at: [0, 0, mid] },
  );
  const stone = (p: THREE.Vector3) =>
    p.y < 0.1
      ? new THREE.Color('#6d6459')
      : Math.abs(p.x) < 1.15
        ? mix('#b7a994', '#cbbfa9', 0.5 + 0.5 * Math.sin(p.x * 5 + Math.sin(p.y * 3) * 2))
        : mix('#e4decd', '#cfc7b3', smooth(1.1, 0.2, p.y));
  const side = (p: THREE.Vector3) => (p.y < 0.1 ? new THREE.Color('#6d6459') : mix('#e4decd', '#cbc2ad', smooth(1.2, 0.2, p.y)));
  for (const x of [1, -1]) {
    wall(X - DX, H, stone, [(x * (X + DX)) / 2, H / 2, Z1], [0, 180, 0], 'plaster');
    wall(Z1 - Z0, H, side, [x * X, H / 2, mid], [0, -90 * x, 0], 'plaster');
  }
  wall(2 * DX, H - DOOR, stone, [0, (H + DOOR) / 2, Z1], [0, 180, 0], 'plaster');
  wall(2 * X, Z1 - Z0, '#dedacd', [0, H, mid], [90, 0, 0], 'plaster');
  // The glass front to the street behind her, with the wall left on both sides.
  const gx0 = -2.15,
    gx1 = 1.3,
    gy = 2.3;
  wall(X + gx0, H, side, [(-X + gx0) / 2, H / 2, Z0], [0, 0, 0], 'plaster');
  wall(X - gx1, H, side, [(X + gx1) / 2, H / 2, Z0], [0, 0, 0], 'plaster');
  wall(gx1 - gx0, H - gy, side, [(gx0 + gx1) / 2, (H + gy) / 2, Z0], [0, 0, 0], 'plaster');
  for (let i = 0; i <= 4; i++) m.box([0.045, gy, 0.05], '#7d8688', { at: [gx0 + (i * (gx1 - gx0)) / 4, gy / 2, Z0] });
  for (const y of [0.03, 1.02, gy]) m.box([gx1 - gx0, 0.045, 0.05], '#7d8688', { at: [(gx0 + gx1) / 2, y, Z0] });
  // Frame of the lift, its worn sill, and the plate with the call button. The guard's hand comes to rest on it.
  for (const x of [1, -1]) m.box([0.06, DOOR, 0.035], '#8b9395', { at: [x * (DX + 0.03), DOOR / 2, Z1 - 0.012] });
  m.box([2 * DX + 0.12, 0.06, 0.035], '#8b9395', { at: [0, DOOR + 0.03, Z1 - 0.012] }).box([2 * DX, 0.008, 0.1], '#6b7274', {
    at: [0, 0.004, Z1 + 0.02],
  });
  m.box([0.1, 0.24, 0.014], '#a5acad', { at: [-0.72, 1.0, Z1 - 0.008] });
  for (const y of [0.95, 1.05])
    m.add(new THREE.CylinderGeometry(0.021, 0.021, 0.014, 18).rotateX(Math.PI / 2), y > 1 ? '#e0b46a' : '#d9dcd8', {
      at: [-0.72, y, Z1 - 0.018],
    });
  // A stair on her left, as every building has one: the way round the lift.
  for (let i = 0; i < 8; i++) {
    k.box([0.98, 0.17 * (i + 1), 0.27], (p) => (p.y > 0.17 * (i + 1) - 0.012 ? new THREE.Color('#b9b0a0') : new THREE.Color('#8f8678')), {
      at: [2.1, 0.085 * (i + 1), -0.45 - i * 0.27],
      of: 'floor',
    });
    if (i % 2 === 0) m.rod([1.58, 0.17 * (i + 1), -0.45 - i * 0.27], [1.58, 0.17 * (i + 1) + 0.86, -0.45 - i * 0.27], 0.012, '#4f5a5c');
  }
  k.rod([1.58, 1.0, -0.4], [1.58, 2.22, -2.36], 0.024, '#7b5536');
  // The guard's corner: a small table, the visitors' book with its pen, a glass of water under a saucer, a plastic chair.
  k.soft([0.42, 0.035, 0.72], 0.012, '#8a6446', { at: [-2.33, 0.72, 0.3] });
  for (const x of [-2.5, -2.16]) for (const z of [0, 0.6]) k.box([0.04, 0.71, 0.04], '#74533a', { at: [x, 0.355, z] });
  k.box([0.2, 0.018, 0.3], '#3f6f78', { at: [-2.3, 0.748, 0.26], turn: [0, 9, 0] })
    .box([0.188, 0.004, 0.285], '#f1ead9', { at: [-2.3, 0.759, 0.26], turn: [0, 9, 0] })
    .rod([-2.24, 0.768, 0.2], [-2.2, 0.768, 0.33], 0.004, '#27384a');
  for (let i = 0; i < 7; i++) k.box([0.14, 0.001, 0.003], '#6f7f8b', { at: [-2.3, 0.762, 0.17 + i * 0.027], turn: [0, 9, 0] });
  k.turned(
    [
      [0, 0],
      [0.03, 0],
      [0.034, 0.1],
      [0.031, 0.1],
      [0.028, 0.01],
    ],
    '#bcd0cf',
    { at: [-2.36, 0.738, 0.53] },
  ).turned(
    [
      [0, 0],
      [0.045, 0.004],
      [0.052, 0.012],
    ],
    '#e6dcc4',
    { at: [-2.36, 0.838, 0.53] },
  );
  const BLUE = '#4d7fa3';
  k.soft([0.42, 0.035, 0.42], 0.016, BLUE, { at: [-2.2, 0.43, -0.75], turn: [0, 70, 0] }).soft([0.4, 0.38, 0.03], 0.014, BLUE, {
    at: [-2.39, 0.68, -0.68],
    turn: [-8, 70, 0],
  });
  for (const [x, z] of [
    [-2.04, -0.98],
    [-1.99, -0.6],
    [-2.41, -0.9],
    [-2.36, -0.52],
  ] as const)
    k.rod([x, 0, z], [x * 0.99 - 0.02, 0.43, z * 0.98], 0.017, BLUE);
  // Fire extinguisher, a mat turned a little by many feet, a plant, a loose wire along the ceiling, a tube light.
  k.rod([-1.75, 0.62, Z1 - 0.1], [-1.75, 0.98, Z1 - 0.1], 0.062, '#b5382f')
    .ball(0.06, '#b5382f', { at: [-1.75, 0.98, Z1 - 0.1], scale: [1, 0.6, 1] })
    .box([0.05, 0.03, 0.06], '#2b2f31', { at: [-1.75, 1.04, Z1 - 0.11] })
    .pipe(
      [
        [-1.75, 1.04, Z1 - 0.13],
        [-1.67, 0.98, Z1 - 0.16],
        [-1.68, 0.8, Z1 - 0.15],
      ],
      0.01,
      '#2b2f31',
    );
  k.soft(
    [0.92, 0.014, 0.5],
    0.006,
    (p) => (Math.abs(p.x) > 0.41 ? new THREE.Color('#5c3f38') : mix('#7c4c42', '#93604f', 0.5 + 0.5 * Math.sin(p.x * 130))),
    { at: [0.02, 0.008, 0.86], turn: [0, 3, 0], of: 'cloth' },
  );
  k.turned(
    [
      [0, 0],
      [0.13, 0],
      [0.17, 0.3],
      [0.155, 0.3],
      [0.13, 0.25],
    ],
    '#a9654a',
    { at: [-2.25, 0, -2.3] },
  );
  for (let i = 0; i < 13; i++) {
    const a = i * 2.4,
      d = 0.16 + (i % 4) * 0.06,
      y = 0.5 + (i % 5) * 0.13,
      row = (q: number, w: number, h: number) =>
        [-1, 0, 1].map(
          (e) =>
            [-2.25 + Math.cos(a) * q - Math.sin(a) * w * e, h - Math.abs(e) * w * 0.2, -2.3 + Math.sin(a) * q + Math.cos(a) * w * e] as P3,
        );
    k.sheet(
      [row(0.01, 0.004, 0.27), row(d * 0.6, 0.02, y), row(d, 0.055, y + 0.05), row(d * 1.5, 0.004, y - 0.04)],
      i % 2 ? '#4f7f46' : '#6c9a56',
    );
  }
  k.pipe(
    [
      [2.55, 2.6, -2.7],
      [2.55, 2.55, -1.2],
      [2.55, 2.63, 0.2],
      [2.3, 2.6, 1.2],
      [1.3, 2.66, 1.23],
      [0.6, 2.62, 1.23],
    ],
    0.006,
    '#3b4144',
    40,
  );
  m.rod([-0.6, H - 0.05, -0.6], [0.6, H - 0.05, -0.6], 0.03, '#c9ccc7');
  const tube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 1.14, 10).rotateZ(Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: '#fbfaf0' }),
    ),
    WHITE = new THREE.Color('#fbfaf0');
  tube.position.set(0, H - 0.09, -0.6);
  const shell = mesh(s, u, false, { roughness: 0.7, grain: 0.03 }),
    things = mesh(k, u, true, { grain: 0.04, side: THREE.DoubleSide }),
    metal = mesh(m, u, false, { roughness: 0.4, metalness: 0.4, grain: 0 });
  const call = board('সাক্ষাৎকার: ৯ তলা', 0.52, 0.2, '#7a2f2a', '#f2ead6', u),
    up = board('সিঁড়ি', 0.3, 0.13, '#e9efe4', '#3d6b58', u);
  call.position.set(1.12, 1.56, Z1 - 0.008);
  call.rotation.set(0, Math.PI, 0.03);
  up.position.set(X - 0.008, 2.05, -0.55);
  up.rotation.y = -Math.PI / 2;
  const doors = leaves(u, high, Z1 + 0.035),
    row = floors(u, ROW, Z1 - 0.012),
    box = car(u, high, 0, 1.35, 1);
  box.g.position.z = Z1 + 0.05;
  // The street: flats across the road, seen through the glass.
  const road = new THREE.Mesh(
    new THREE.PlaneGeometry(60, 26).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: '#8d877c', roughness: 1 }),
  );
  road.position.set(0, -0.12, Z0 - 13);
  const flats = city(u, {
    high,
    night: false,
    seed: 12,
    count: high ? 26 : 16,
    base: -0.1,
    at: (i) => ({
      x: -26 + (i % 13) * 4.4 + r(),
      z: Z0 - 10 - Math.floor(i / 13) * 9 - r() * 2,
      turn: (r() - 0.5) * 0.1,
      w: 3.4 + r() * 0.9,
      h: 9 + r() * 12,
    }),
  });
  const dome = sky(u, { top: '#8fb6c9', low: '#ece3cb', glow: '#ffdca6', sun: new THREE.Vector3(-0.5, 0.6, -1), cloud: 0.7 });
  group.add(shell, things, metal, tube, call, up, ...doors.two, ...row.parts, box.g, road, flats, dome);
  let open = 1;
  return {
    group,
    hero: 'hero',
    pull: 0.3,
    cast: [
      { id: 'hero', who: 'tithi', at: [0, 0, 0], turn: 0, pose: 'standing' },
      { id: 'near', who: 'nabila', at: [0.74, 0, -0.1], turn: -10, pose: 'stayRight' },
      { id: 'by', who: 'pahara', at: [-0.86, 0, 0.84], turn: 98, pose: 'rail' },
      { id: 'two', who: 'arif', at: [-0.36, 0, 1.98], turn: 172, pose: 'standing' },
      { id: 'one', who: 'salma', at: [0.38, 0, 2.06], turn: 186, pose: 'stand', extra: true },
    ],
    light: { sun: '#fff3dc', sunAt: [1.0, 3.6, 2.4], sunPower: 3.4, sky: '#eaf0f0', ground: '#aea392', fill: 2.5 },
    shots: {
      wide: { target: [-0.05, 1.02, 0.65], dir: [-1, 0.2, -0.62], radius: 1.16, tall: [0.0, 1.05, 0.45], fov: 44 },
      front: { target: [-0.12, 1.12, 0.95], dir: [-0.3, 0.24, -1], radius: 1.26, fov: 44 },
      car: { target: [0, 1.3, 2.0], dir: [0, 0.05, -1], radius: 0.6, fov: 50 },
      inside: { target: [0.12, 1.24, 0.1], dir: [0.1, 0.06, 1], radius: 0.62, fov: 48 },
      face: { target: [0, 1.47, 0.06], dir: [-0.5, 0.02, 1], radius: 0.24, fov: 34 },
      pair: { target: [0.36, 1.28, 0], dir: [-0.24, 0.06, 1], radius: 0.54, fov: 40 },
      near: { target: [0.72, 1.42, -0.06], dir: [-0.5, 0.03, 1], radius: 0.27, fov: 36 },
      guard: { target: [-0.84, 1.38, 0.86], dir: [1, 0.04, -0.4], radius: 0.36, fov: 38 },
      laugh: { target: [-0.3, 1.4, 1.95], dir: [0.3, 0.02, -1], radius: 0.38, fov: 38 },
      panel: { target: [-0.68, 1.03, 1.15], dir: [0.55, 0.2, -1], radius: 0.3, fov: 36 },
      feet: { target: [0, 0.24, 0.55], dir: [-0.9, 0.5, -0.32], radius: 0.6, fov: 42 },
      stairs: { target: [1.9, 0.95, -1.15], dir: [-0.36, 0.25, 1], radius: 1.02, fov: 46 },
    },
    marks: {
      car: [0.12, 1.42, 2.4],
      button: [-0.72, 1.03, 1.2],
      sill: [0.1, 0.42, 1.2],
      'f-1': [0.32, ROW, 1.2],
      'f-9': [-0.42, ROW, 1.2],
      shut: [0, 1.2, 1.2],
      stairs: [2.0, 0.9, -1.2],
      near: [0.74, 1.2, 0.05],
      by: [-0.86, 1.25, 0.86],
      feet: [0, 0.015, 0.06],
      'hot-chest': [0, 1.22, 0.13],
      'hot-hands': [0, 0.8, 0.2],
    },
    update(t, dt, _moving, stretch, st, still) {
      const want = st.glow.includes('shut') ? 0 : 1;
      open = still ? want : THREE.MathUtils.damp(open, want, 2.1, dt);
      doors.slide(open);
      box.g.scale.set(1 - 0.26 * stretch, 1 - 0.09 * stretch, 1 + 0.55 * stretch);
      box.shine(0.45 * stretch);
      row.go(wanted(st.glow), dt, still);
      (tube.material as THREE.MeshBasicMaterial).color.copy(WHITE).multiplyScalar(1 - 0.72 * u.uDim.value);
      (road.material as THREE.MeshStandardMaterial).color.set('#8d877c').multiplyScalar(1 - 0.6 * u.uDim.value);
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
    },
  };
};
