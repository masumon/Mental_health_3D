import * as THREE from 'three';
import { Kit, board, hut, mix, palm, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { satchel } from './ayna';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

const R = -0.38,
  L = 1.98,
  BACK = -3.1,
  FRONT = 3.3,
  SILL = 0.74,
  HEAD = 1.4,
  ROW = 0.8;
const PAINT = '#8fb5a6',
  CREAM = '#e4dcc4',
  STEEL = '#a9aca8',
  REXINE = '#3f6f78',
  PIPING = '#d9b876';
const SEATS_X = [0, 0.46, 1.24, 1.68];

function seat(k: Kit, x: number, z: number) {
  const wear = (c: string) => (p: THREE.Vector3) => mix(c, '#1d3338', smooth(0.5, 0.2, p.y) * 0.4);
  k.soft([0.43, 0.1, 0.42], 0.035, wear(REXINE), { at: [x, 0.355, z + 0.02], turn: [-3, 0, 0] });
  k.soft([0.42, 0.66, 0.085], 0.035, wear(REXINE), { at: [x, 0.72, z - 0.235], turn: [-9, 0, 0] });
  k.soft([0.4, 0.13, 0.095], 0.035, '#e6dfcd', { at: [x, 0.985, z - 0.276], turn: [-9, 0, 0] });
  k.box([0.012, 0.44, 0.006], PIPING, { at: [x - 0.1, 0.7, z - 0.184], turn: [-9, 0, 0] }).box([0.012, 0.44, 0.006], PIPING, {
    at: [x + 0.1, 0.7, z - 0.184],
    turn: [-9, 0, 0],
  });
  for (const s of [-0.19, 0.19]) {
    k.rod([x + s, 0, z + 0.16], [x + s, 0.32, z + 0.16], 0.013, STEEL);
    k.rod([x + s, 0, z - 0.17], [x + s, 0.34, z - 0.17], 0.013, STEEL);
  }
}

export const bus: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    body = new THREE.Group(),
    r = seeded(7);
  const k = new Kit(high),
    steel = new Kit(high).of('metal');
  // Floor
  k.box([L - R, 0.05, FRONT - BACK], (p) => mix('#77716a', '#55504b', smooth(0.2, 0, Math.min(p.x - R, L - p.x))), {
    at: [(L + R) / 2, -0.025, (FRONT + BACK) / 2],
  });
  for (let z = BACK + 0.2; z < FRONT; z += 0.16) k.box([0.36, 0.004, 0.012], '#8d867c', { at: [0.85, 0.002, z] });
  // Side walls. Planes face inwards, so a camera outside can look in.
  const wall = (x: number, s: 1 | -1, z0: number, z1: number, y0: number, y1: number, c: (p: THREE.Vector3) => THREE.Color) => {
    const g = new THREE.PlaneGeometry(z1 - z0, y1 - y0, Math.max(1, Math.round((z1 - z0) * 3)), 6);
    k.add(g, c, { at: [x, (y0 + y1) / 2, (z0 + z1) / 2], turn: [0, 90 * s, 0] });
  };
  const lower = (p: THREE.Vector3) =>
    mix(p.y > SILL - 0.08 ? '#c9c2a8' : p.y > SILL - 0.105 ? '#b65f4a' : PAINT, '#33463f', smooth(0.4, 0, p.y) * 0.5);
  const upper = (p: THREE.Vector3) => mix(CREAM, '#c3b99c', smooth(HEAD + 0.12, HEAD, p.y));
  wall(R, 1, BACK, FRONT, 0, SILL, lower);
  wall(R, 1, BACK, FRONT, HEAD, 1.62, upper);
  const door: [number, number] = [1.25, 2.05];
  wall(L, -1, BACK, door[0], 0, SILL, lower);
  wall(L, -1, door[1], FRONT, 0, SILL, lower);
  wall(L, -1, BACK, FRONT, 1.5, 1.62, upper);
  wall(L, -1, BACK, door[0], HEAD, 1.5, upper);
  wall(L, -1, door[1], FRONT, HEAD, 1.5, upper);
  // Roof: a shallow vault with ribs.
  const arch = (t: number): [number, number] => [R + (L - R) * t, 1.62 + 0.3 * Math.sin(Math.PI * t) ** 0.75];
  const rows: P3[][] = [];
  for (let i = 0; i <= 14; i++) {
    const [x, y] = arch(i / 14);
    rows.unshift(Array.from({ length: 13 }, (_, j) => [x, y, BACK + ((FRONT - BACK) * j) / 12] as P3));
  }
  k.sheet(rows, (p) => mix(CREAM, '#b9ae90', smooth(1.75, 1.62, p.y) * 0.7));
  for (let z = BACK + 0.4; z < FRONT; z += ROW)
    k.pipe(
      Array.from({ length: 9 }, (_, i) => {
        const [x, y] = arch(i / 8);
        return [x, y - 0.012, z] as P3;
      }),
      0.016,
      '#cbbf9f',
      16,
    );
  // Window posts, sills and the two bars every local bus has.
  for (const [x, s] of [
    [R, 1],
    [L, -1],
  ] as const) {
    for (let z = BACK + 0.4 - ROW / 2; z < FRONT; z += ROW)
      if (!(s < 0 && z > door[0] - 0.1 && z < door[1] + 0.1))
        k.box([0.035, HEAD - SILL, 0.05], '#d8d0b6', { at: [x + s * 0.012, (HEAD + SILL) / 2, z] });
    const ranges =
      s > 0
        ? [[BACK, FRONT]]
        : [
            [BACK, door[0]],
            [door[1], FRONT],
          ];
    for (const [a, b] of ranges as [number, number][]) {
      k.box([0.07, 0.03, b - a], '#d8d0b6', { at: [x + s * 0.02, SILL, (a + b) / 2] });
      steel.rod([x + s * 0.025, SILL + 0.17, a], [x + s * 0.025, SILL + 0.17, b], 0.009, STEEL);
      steel.rod([x + s * 0.025, SILL + 0.3, a], [x + s * 0.025, SILL + 0.3, b], 0.009, STEEL);
      k.box([0.03, 0.02, b - a], '#c9c2a8', { at: [x + s * 0.015, SILL + 0.44, (a + b) / 2] });
    }
  }
  // Seats: the first row on the window side has free floor in front.
  for (const x of SEATS_X.slice(0, 2)) for (let i = 0; i < 4; i++) seat(k, x, -i * ROW);
  for (const x of SEATS_X.slice(2)) for (let i = -1; i < 4; i++) if (i >= 0 || x < 1.5) seat(k, x, -i * ROW);
  // Rails, poles and hanging handles.
  for (const x of [0.66, 1.04]) steel.rod([x, 1.72, BACK + 0.2], [x, 1.72, FRONT - 0.7], 0.014, '#c7cac4');
  for (const [x, z] of [
    [0.74, -0.52],
    [1.3, 1.22],
    [1.0, -1.32],
  ] as const)
    steel.rod([x, 0, z], [x, 1.86, z], 0.016, '#d8b04a');
  steel
    .rod([L - 0.05, 0.1, door[0] + 0.03], [L - 0.05, 1.5, door[0] + 0.03], 0.016, '#d8b04a')
    .rod([L - 0.05, 0.1, door[1] - 0.03], [L - 0.05, 1.5, door[1] - 0.03], 0.016, '#d8b04a');
  // Front: windscreen frame, dash, driver's seat and wheel, flowers and a fringe.
  k.box([L - R, 0.72, 0.05], PAINT, { at: [(L + R) / 2, 0.36, FRONT] });
  k.box([L - R, 0.2, 0.05], CREAM, { at: [(L + R) / 2, 1.62, FRONT] }).box([0.05, 0.8, 0.05], '#cfc6aa', { at: [(L + R) / 2, 1.1, FRONT] });
  k.soft([0.95, 0.24, 0.34], 0.06, '#3a3f42', { at: [0.12, 0.72, FRONT - 0.2] });
  k.soft([0.62, 0.42, 0.62], 0.1, (p) => mix('#7b4a3c', '#4a2f28', smooth(0.4, 0, p.y)), { at: [0.86, 0.22, FRONT - 0.55] });
  seat(k, 0.12, 2.42);
  steel.ring(0.2, 0.014, '#26292b', { at: [0.12, 0.86, FRONT - 0.42], turn: [-55, 0, 0] });
  const fringe = ['#c4574a', '#e0b04a', '#3f8a72', '#d98a9a'];
  for (let i = 0; i < 27; i++)
    k.add(new THREE.ConeGeometry(0.036, 0.1, 4), fringe[i % 4]!, { at: [R + 0.06 + i * 0.086, 1.475, FRONT - 0.04], turn: [180, 0, 0] });
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 5; j++)
      k.ball(0.022, i % 2 ? '#e2a13c' : '#c9553f', {
        at: [0.16 + i * 0.03 + Math.cos(j * 1.256) * 0.018, 0.9 + Math.sin(i * 0.7) * 0.012 + Math.sin(j * 1.256) * 0.018, FRONT - 0.12],
        scale: [1, 1, 0.6],
      });
  // Low rail with a panel between the driver and the passengers.
  steel
    .rod([-0.32, 0.72, 1.72], [0.6, 0.72, 1.72], 0.014, STEEL)
    .rod([-0.32, 0, 1.72], [-0.32, 0.72, 1.72], 0.014, STEEL)
    .rod([0.6, 0, 1.72], [0.6, 0.72, 1.72], 0.014, STEEL);
  k.box(
    [0.9, 0.52, 0.012],
    (p) => {
      const a = Math.sin((p.x + 0.36) * 21) * Math.sin(p.y * 24);
      return a > 0.55 ? new THREE.Color('#d8a748') : a < -0.6 ? new THREE.Color('#b9584a') : new THREE.Color('#3d7d78');
    },
    { at: [0.14, 0.4, 1.72] },
  );
  // Back wall with its own window.
  k.box([L - R, 0.84, 0.04], (p) => lower(p), { at: [(L + R) / 2, 0.42, BACK] })
    .box([L - R, 0.34, 0.04], CREAM, { at: [(L + R) / 2, 1.6, BACK] })
    .box([0.3, 0.8, 0.04], CREAM, { at: [R + 0.12, 1.1, BACK] })
    .box([0.3, 0.8, 0.04], CREAM, { at: [L - 0.12, 1.1, BACK] });
  // What people brought along.
  k.soft([0.2, 0.25, 0.12], 0.04, (p) => mix('#a8623f', '#6f3d28', smooth(0.25, 0.02, p.y)), { at: [0.25, 0.13, 0.36], turn: [0, 24, 4] });
  k.pipe(
    [
      [0.18, 0.24, 0.39],
      [0.22, 0.36, 0.37],
      [0.31, 0.24, 0.33],
    ],
    0.008,
    '#5c3322',
  );
  k.turned(
    [
      [0, 0],
      [0.034, 0],
      [0.036, 0.02],
      [0.036, 0.13],
      [0.02, 0.165],
      [0.016, 0.17],
      [0.018, 0.19],
      [0, 0.192],
    ],
    (p) => (p.y > 0.165 ? new THREE.Color('#3b7fb0') : new THREE.Color('#bcd8de')),
    { at: [-0.24, 0, 0.44] },
  );
  // Khala's market bag: greens, a pumpkin, onions.
  k.turned(
    [
      [0, 0],
      [0.13, 0],
      [0.155, 0.1],
      [0.15, 0.24],
      [0.14, 0.24],
      [0.135, 0.04],
    ],
    (p) => (Math.floor(p.y * 40) % 3 ? new THREE.Color('#c8485a') : new THREE.Color('#e9d9c3')),
    { at: [0.72, 0, 0.42] },
  );
  k.ball(0.09, '#d98d3a', { at: [0.69, 0.25, 0.42], scale: [1.1, 0.75, 1.1] });
  for (let i = 0; i < 9; i++)
    k.add(new THREE.ConeGeometry(0.022, 0.2, 5), i % 2 ? '#5f8f45' : '#7dab55', {
      at: [0.77 + Math.sin(i) * 0.04, 0.31, 0.42 + Math.cos(i * 1.7) * 0.05],
      turn: [i * 9 - 34, i * 40, 12],
    });
  const shell = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.07 }));
  const metal = new THREE.Mesh(steel.merge(), placeMaterial(u, { roughness: 0.38, metalness: 0.55, grain: 0.02 }));
  for (const m of [shell, metal]) {
    m.castShadow = m.receiveShadow = true;
    m.frustumCulled = false;
    body.add(m);
  }

  // Handles swing with the road.
  const h = new Kit(high);
  h.box([0.022, 0.17, 0.005], '#5f6a68', { at: [0, -0.085, 0] }).ring(0.052, 0.009, '#efe6cf', { at: [0, -0.22, 0] });
  const handleGeo = h.merge(),
    handleMat = placeMaterial(u, { grain: 0 });
  const spots: [number, number][] = [];
  for (const x of [0.66, 1.04]) for (let z = -2.3; z < 2.3; z += 0.46) spots.push([x, z]);
  const handles = new THREE.InstancedMesh(handleGeo, handleMat, spots.length);
  handles.frustumCulled = false;
  handles.castShadow = true;
  body.add(handles);

  const seats = board('মহিলা ও শিশুদের আসন', 0.62, 0.11, '#8c2f2a', '#efe4c6', u);
  seats.position.set(R + 0.015, 1.51, 0.1);
  seats.rotation.y = Math.PI / 2;
  const smoke = board('ধূমপান নিষেধ', 0.42, 0.11, '#1f4f5c', '#efe4c6', u);
  smoke.position.set((L + R) / 2, 1.62, FRONT - 0.03);
  smoke.rotation.y = Math.PI;
  body.add(seats, smoke);
  group.add(body);

  /* The country going past */
  const outside = new THREE.Group(),
    sun = new THREE.Vector3(-1, 0.3, 0.62);
  const dome = sky(u, { top: '#6f9bb4', low: '#e9b27c', glow: '#ff9f4e', sun, cloud: 0.8 });
  const DOWN = -1.05,
    SPAN = 64;
  const right = fields(u, { from: -70, to: -3.2, y: DOWN, near: '#5f7f34', far: '#94903c', wet: '#d9a873', haze: '#dfac78' });
  const left = fields(u, { from: 7.4, to: 70, y: DOWN, near: '#587a34', far: '#8a8a3c', wet: '#c2ab86', haze: '#d3ac80' });
  const strip = new Kit(high);
  strip.box([10.6, 0.04, 130], '#b89d74', { at: [2.1, DOWN - 0.03, 0], of: 'earth' });
  const road = new THREE.Mesh(strip.merge(), placeMaterial(u, { grain: 0.12 }));
  const g = new Kit(high);
  const count = high ? 1 : 0.6;
  const place = (n: number, near: number, far: number, f: (at: P3) => void) => {
    for (let i = 0; i < n * count; i++) {
      const s = r() < 0.7 ? -1 : 1,
        d = near + (far - near) * r() ** 1.3;
      f([s < 0 ? -d : d + 4.5, DOWN, (r() - 0.5) * SPAN]);
    }
  };
  place(12, 8, 30, (at) => palm(g, at, 5.5 + r() * 3, r));
  place(18, 9, 34, (at) => tree(g, at, 3.5 + r() * 2.5, r));
  place(5, 14, 26, (at) => hut(g, at, r() * 360, r() < 0.5 ? '#a9b0ae' : '#b0705a', r));
  for (let i = 0; i < 3; i++) {
    const z = (i / 3) * SPAN - SPAN / 2;
    g.rod([-6.2, DOWN, z], [-6.2, DOWN + 5.6, z], 0.07, '#8b8378').box([1.2, 0.07, 0.07], '#8b8378', { at: [-6.2, DOWN + 5.2, z] });
  }
  for (const x of [-6.7, -5.7]) g.rod([x, DOWN + 5.2, -SPAN / 2], [x, DOWN + 5.2, SPAN / 2], 0.012, '#5d5a55');
  const geo = g.merge(),
    mat = placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide });
  // Distance softens into the evening haze.
  const base = mat.onBeforeCompile;
  mat.onBeforeCompile = (s, x) => {
    base.call(mat, s, x);
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      'outgoingLight = mix(outgoingLight, vec3(.72,.42,.20), smoothstep(8., 60., vViewPosition.z) * .8);\n#include <opaque_fragment>',
    );
  };
  mat.customProgramCacheKey = () => 'place-far';
  const passing = new THREE.InstancedMesh(geo, mat, 3);
  for (let i = 0; i < 3; i++) passing.setMatrixAt(i, new THREE.Matrix4().makeTranslation(0, 0, (i - 1) * SPAN));
  for (const m of [passing, road]) m.frustumCulled = false;
  outside.add(dome, right, left, road, passing);
  group.add(outside);

  // A school bag held before the chest, for a girl on her way home.
  const bag = satchel(high, u);
  bag.position.set(0, 0.86, 0.2);
  group.add(bag);

  let slide = 0;
  const M = new THREE.Matrix4(),
    Q = new THREE.Quaternion(),
    E = new THREE.Euler(),
    one = new THREE.Vector3(1, 1, 1),
    at = new THREE.Vector3();
  return {
    group,
    hero: 'hero',
    pull: 0.75,
    cast: [
      { id: 'hero', who: 'mitu', at: [0, 0, 0], turn: 0, pose: 'gaze' },
      { id: 'near', who: 'khala', at: [0.46, 0, 0], turn: 0, pose: 'tired' },
      { id: 'across', who: 'chacha', at: [1.24, 0, 0], turn: 0, pose: 'doze' },
      { id: 'boy', who: 'rafi', at: [0.46, 0, -ROW], turn: 0, pose: 'phone' },
      {
        id: 'reader',
        who: 'rafi',
        at: [1.24, 0, -ROW],
        turn: 0,
        pose: 'read',
        extra: true,
        look: { tint: { cloth: '#e8b48c', pants: '#b9b2a0', hair: '#b8a89c' } },
      },
      {
        id: 'girl',
        who: 'mitu',
        at: [0, 0, -ROW * 2],
        turn: 0,
        pose: 'gaze',
        extra: true,
        look: { tint: { cloth: '#d98f9e', scarf: '#9fc0d8' } },
      },
      { id: 'driver', who: 'chacha', at: [0.12, 0, 2.42], turn: 0, pose: 'sit', extra: true, look: { tint: { cloth: '#a9bccb' } } },
    ],
    light: { sun: '#ffd09a', sunAt: [-3, 1.75, 1.9], sunPower: 4.2, sky: '#b9c9d4', ground: '#8a6a4a', fill: 0.62 },
    shots: {
      wide: { target: [0.42, 0.86, -0.25], dir: [0.42, 0.24, 1], radius: 0.78, fov: 44 },
      window: { target: [0.02, 0.98, 0.02], dir: [0.62, 0.05, 1], radius: 0.4, fov: 38 },
      face: { target: [0.0, 1.13, 0.06], dir: [0.34, 0.02, 1], radius: 0.24, fov: 34 },
      chest: { target: [0.0, 0.9, 0.06], dir: [0.3, 0.05, 1], radius: 0.3, fov: 36 },
      eyes: { target: [0.6, 1.0, 2.2], dir: [-0.42, 0.06, -1], radius: 0.7, fov: 58 },
      door: { target: [1.0, 0.9, 1.1], dir: [-0.75, 0.2, -1], radius: 0.8, fov: 50 },
      beside: { target: [0.2, 0.98, 0.05], dir: [0.7, 0.1, 1], radius: 0.44, fov: 38 },
      feet: { target: [0.05, 0.3, 0.2], dir: [0.55, 0.62, 1], radius: 0.46, fov: 40 },
      out: { target: [-6, 0.9, 1.2], dir: [1, 0.03, -0.12], radius: 3.4, fov: 44 },
      from: { target: [0.1, 0.9, 0], dir: [1, 0.22, 0.25], radius: 0.62, fov: 44 },
    },
    marks: {
      window: [-0.36, 1.1, 0.42],
      handle: [0.66, 1.5, 0.23],
      bag: [0.72, 0.2, 0.42],
      bottle: [-0.24, 0.1, 0.44],
      sign: [-0.35, 1.51, 0.1],
      flowers: [0.28, 0.9, 3.15],
      door: [1.95, 0.8, 1.65],
      feet: [0, 0.012, 0.42],
      lap: [0, 0.62, 0.28],
      near: [0.46, 0.98, 0.1],
    },
    update(t, dt, moving, stretch, s) {
      bag.visible = s.poses.hero === 'bagSit';
      if (moving) slide = (slide + dt * 9.5) % SPAN;
      passing.position.z = -slide;
      (right.material as THREE.ShaderMaterial).uniforms.uSlide!.value = slide;
      (left.material as THREE.ShaderMaterial).uniforms.uSlide!.value = slide;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      spots.forEach(([x, z], i) => {
        const w = moving ? Math.sin(t * 2.1 + i * 0.5) * 5 + Math.sin(t * 5.3 + i) * 2 : 0;
        Q.setFromEuler(E.set(w * 0.0175, 0, w * 0.6 * 0.0175));
        handles.setMatrixAt(i, M.compose(at.set(x, 1.71, z), Q, one));
      });
      handles.instanceMatrix.needsUpdate = true;
      body.scale.z = 1 + stretch * 0.75;
    },
  };
};
