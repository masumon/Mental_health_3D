import * as THREE from 'three';
import { Kit, board, mix, palm, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

const X0 = -1.7, X1 = 2.3, Z0 = -1.6, Z1 = 2.75, H = 2.7;

/** A doctor's room in an upazila town: plain, light, nothing to be afraid of. */
export const chamber: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(), r = seeded(4), k = new Kit(high), m = new Kit(high).of('metal');
  // Mosaic floor, painted walls.
  k.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 40, 40).rotateX(-Math.PI / 2), (p) => mix('#b9b0a2', (Math.floor(p.x * 2.5) + Math.floor(p.z * 2.5)) % 2 ? '#aaa091' : '#c3bbae', 0.8), { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2] });
  const paint = (p: THREE.Vector3) => (p.y < 1.02 ? new THREE.Color('#8fb0ab') : p.y < 1.05 ? new THREE.Color('#6f918d') : mix('#e9e3d3', '#d8d0bd', smooth(1.6, 2.7, p.y)));
  const wall = (w: number, h: number, at: P3, turn: number) => k.add(new THREE.PlaneGeometry(w, h, 8, Math.max(2, Math.round(h * 40))), paint, { at, turn: [0, turn, 0] });
  // Window side (right of the patient): two panes with a grille.
  const wz0 = 0.1, wz1 = 1.7, wy0 = 0.9, wy1 = 2.05;
  wall(wz0 - Z0, H, [X0, H / 2, (Z0 + wz0) / 2], 90); wall(Z1 - wz1, H, [X0, H / 2, (wz1 + Z1) / 2], 90); wall(wz1 - wz0, wy0, [X0, wy0 / 2, (wz0 + wz1) / 2], 90); wall(wz1 - wz0, H - wy1, [X0, (H + wy1) / 2, (wz0 + wz1) / 2], 90);
  k.box([0.1, 0.05, wz1 - wz0 + 0.1], '#cfc6b2', { at: [X0, wy0, (wz0 + wz1) / 2] }).box([0.05, wy1 - wy0, 0.05], '#7c5d42', { at: [X0, (wy0 + wy1) / 2, wz0] }).box([0.05, wy1 - wy0, 0.05], '#7c5d42', { at: [X0, (wy0 + wy1) / 2, wz1] }).box([0.05, wy1 - wy0, 0.05], '#7c5d42', { at: [X0, (wy0 + wy1) / 2, (wz0 + wz1) / 2] }).box([0.05, 0.05, wz1 - wz0], '#7c5d42', { at: [X0, wy1, (wz0 + wz1) / 2] });
  for (let i = 1; i < 12; i++) m.rod([X0, wy0, wz0 + (i * (wz1 - wz0)) / 12], [X0, wy1, wz0 + (i * (wz1 - wz0)) / 12], 0.007, '#8f948f');
  // Curtain pushed aside.
  for (const [z, w] of [[wz0 - 0.02, 0.34], [wz1 + 0.02, -0.34]] as const) { const rows: P3[][] = []; for (let i = 0; i <= 10; i++) rows.push(Array.from({ length: 25 }, (_, j) => [X0 + 0.07 + 0.025 * Math.sin(j * 1.35), wy1 + 0.12 - i * 0.145, z + (w * j) / 24 * (1 - 0.12 * Math.sin(i / 10 * Math.PI))] as P3)); k.sheet(rows, '#d9a86a'); }
  m.rod([X0 + 0.07, wy1 + 0.13, wz0 - 0.3], [X0 + 0.07, wy1 + 0.13, wz1 + 0.3], 0.012, '#9a8f7c');
  wall(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z1], 180);
  wall(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z0], 0);
  // Door on the other side, standing open.
  const dz0 = -0.95, dz1 = 0.0, dh = 2.05;
  wall(dz0 - Z0, H, [X1, H / 2, (Z0 + dz0) / 2], -90); wall(Z1 - dz1, H, [X1, H / 2, (dz1 + Z1) / 2], -90); wall(dz1 - dz0, H - dh, [X1, (H + dh) / 2, (dz0 + dz1) / 2], -90);
  for (const z of [dz0, dz1]) k.box([0.12, dh, 0.06], '#7c5d42', { at: [X1, dh / 2, z] }); k.box([0.12, 0.06, dz1 - dz0], '#7c5d42', { at: [X1, dh, (dz0 + dz1) / 2] });
  k.box([0.88, dh - 0.05, 0.04], (p) => (Math.abs(Math.abs(p.y - 1.02) - 0.48) < 0.36 && Math.abs(p.x - X1 - 0.44) < 0.3 ? new THREE.Color('#91704f') : new THREE.Color('#7c5d42')), { at: [X1 + 0.44, dh / 2, dz0 + 0.02] });
  k.box([3, 0.04, 3], '#c9b89a', { at: [X1 + 1.5, -0.02, -0.5] });
  k.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(Math.PI / 2), '#e6e0d2', { at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2] });
  // Desk with a glass top, papers, a small plant and the blood pressure set.
  const wood = (p: THREE.Vector3) => mix('#8a6446', '#a67d58', 0.5 + 0.5 * Math.sin(p.z * 60 + Math.sin(p.x * 5) * 2));
  k.soft([1.5, 0.045, 0.72], 0.012, wood, { at: [0.3, 0.735, 0.86] }).box([1.36, 0.5, 0.03], wood, { at: [0.3, 0.46, 0.72] });
  for (const x of [-0.42, 1.02]) k.box([0.05, 0.72, 0.62], '#74533a', { at: [x, 0.36, 0.87] });
  k.box([0.21, 0.004, 0.29], '#f4efe3', { at: [0.02, 0.761, 0.98], turn: [0, 8, 0] }).box([0.2, 0.03, 0.27], '#4f7f8c', { at: [0.82, 0.775, 0.98], turn: [0, -12, 0] }).box([0.19, 0.025, 0.25], '#c98a58', { at: [0.83, 0.802, 0.98], turn: [0, -4, 0] });
  for (let i = 0; i < 9; i++) k.box([0.15 - (i === 8 ? 0.06 : 0), 0.0015, 0.004], '#7d8790', { at: [0.02 + (i === 8 ? -0.03 : 0), 0.764, 0.88 + i * 0.022], turn: [0, 8, 0] });
  k.turned([[0, 0], [0.05, 0], [0.065, 0.09], [0.06, 0.09], [0.045, 0.06]], '#b86f4c', { at: [0.95, 0.758, 0.68] });
  for (let i = 0; i < 9; i++) { const a = i * 0.7, d = 0.05 + (i % 3) * 0.02; k.sheet([[-1, 0, 1].map((s) => [0.95 + Math.cos(a) * 0.01 - Math.sin(a) * s * 0.004, 0.83, 0.68 + Math.sin(a) * 0.01 + Math.cos(a) * s * 0.004] as P3), [-1, 0, 1].map((s) => [0.95 + Math.cos(a) * d - Math.sin(a) * s * 0.016, 0.93 + (i % 3) * 0.03, 0.68 + Math.sin(a) * d + Math.cos(a) * s * 0.016] as P3), [-1, 0, 1].map(() => [0.95 + Math.cos(a) * d * 1.9, 0.94 + (i % 3) * 0.03, 0.68 + Math.sin(a) * d * 1.9] as P3)], i % 2 ? '#5f8f52' : '#79a55f'); }
  k.soft([0.1, 0.26, 0.06], 0.012, '#7f8b8d', { at: [-0.3, 0.89, 0.72], turn: [-14, 20, 0] }).box([0.05, 0.2, 0.004], '#e9e6da', { at: [-0.29, 0.89, 0.686], turn: [-14, 20, 0] });
  k.pipe([[-0.27, 0.8, 0.72], [-0.2, 0.775, 0.78], [-0.24, 0.772, 0.9], [-0.33, 0.785, 0.96]], 0.007, '#2f3436').ball(0.03, '#2f3436', { at: [-0.34, 0.785, 0.98], scale: [1, 0.8, 1.4] });
  // Chairs: two for the visitors, one for the doctor.
  const chair = (x: number, z: number, turn: number, c: string) => {
    const g = new Kit(high);
    g.soft([0.44, 0.06, 0.42], 0.025, c, { at: [0, 0.375, 0] }).soft([0.42, 0.42, 0.05], 0.025, c, { at: [0, 0.76, -0.225], turn: [-7, 0, 0] });
    for (const s of [-0.19, 0.19]) { g.rod([s, 0, 0.18], [s, 0.36, 0.17], 0.015, '#6d5138'); g.rod([s, 0, -0.2], [s, 0.6, -0.21], 0.015, '#6d5138'); }
    k.add(g.merge(), null, { at: [x, 0, z], turn: [0, turn, 0] });
  };
  chair(0, 0, 0, '#5b8a86'); chair(0.66, 0, 0, '#5b8a86'); chair(0.3, 1.72, 180, '#4f6f80');
  // Examination bed behind a folding screen, a shelf, wall clock, calendar.
  k.soft([0.7, 0.1, 1.7], 0.03, '#4f7f8c', { at: [1.85, 0.62, 1.7] }).soft([0.6, 0.08, 0.3], 0.03, '#efe9da', { at: [1.85, 0.7, 2.35] });
  for (const x of [1.55, 2.15]) for (const z of [0.95, 2.45]) m.rod([x, 0, z], [x, 0.58, z], 0.018, '#c9ccc7');
  for (let p = 0; p < 1; p++) { const rows: P3[][] = []; for (let i = 0; i <= 1; i++) rows.push(Array.from({ length: 21 }, (_, j) => [1.5 - p * 0.03 + 0.02 * Math.sin(j * 1.6), 1.62 - i * 1.35, 1.75 + p * 0.0 + j * 0.036] as P3)); k.sheet(rows, '#b9d1c9'); }
  k.box([1.0, 0.03, 0.22], '#8a6446', { at: [-0.75, 1.62, Z1 - 0.12] });
  for (let i = 0; i < 13; i++) k.box([0.035 + (i % 3) * 0.008, 0.2 + (i % 4) * 0.022, 0.15], ['#8c4f45', '#3f6f78', '#c9a45a', '#5f7f58', '#d9cdb2'][i % 5]!, { at: [-1.18 + i * 0.053, 1.74 + (i % 4) * 0.011, Z1 - 0.12] });
  k.add(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 28).rotateX(Math.PI / 2), '#f2ecdc', { at: [0.95, 2.05, Z1 - 0.02] }).ring(0.15, 0.012, '#6d5138', { at: [0.95, 2.05, Z1 - 0.03] }).box([0.008, 0.1, 0.004], '#2f3436', { at: [0.95, 2.09, Z1 - 0.04] }).box([0.07, 0.008, 0.004], '#2f3436', { at: [0.92, 2.05, Z1 - 0.04] });
  const body = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.04 })), metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0 }));
  for (const x of [body, metal]) { x.castShadow = x.receiveShadow = true; x.frustumCulled = false; group.add(x); }
  const plate = board('মনের কথাও শরীরের কথা', 0.95, 0.24, '#33595f', '#f1e8d2', u);
  plate.position.set(0.15, 1.98, Z1 - 0.015); plate.rotation.y = Math.PI;
  group.add(plate);
  const far = new Kit(high);
  for (let i = 0; i < 9; i++) { const a = -0.6 + r() * 1.2, d = 7 + r() * 16; (i % 2 ? palm : tree)(far, [-Math.cos(a) * d, -0.4, 0.9 + Math.sin(a) * d], 4.5 + r() * 2.5, r); }
  for (let i = 0; i < 4; i++) tree(far, [7 + r() * 10, -0.2, -0.5 + (r() - 0.5) * 8], 4 + r() * 2, r);
  const trees = new THREE.Mesh(far.merge(), placeMaterial(u, { roughness: 1, side: THREE.DoubleSide }));
  trees.frustumCulled = false;
  const dome = sky(u, { top: '#7fb0c9', low: '#e6e2cd', glow: '#ffd9a0', sun: new THREE.Vector3(-1, 0.55, 0.3), cloud: 0.8 });
  group.add(trees, dome, fields(u, { from: -75, to: 75, y: -0.42, near: '#66893c', far: '#8d9a48', wet: '#c9c7a6', haze: '#d9d6bd' }));
  return {
    group, hero: 'hero',
    cast: [
      { id: 'hero', who: 'mitu', at: [0, 0, 0], turn: 6, pose: 'sit' },
      { id: 'near', who: 'khala', at: [0.66, 0, 0], turn: -4, pose: 'toRight' },
      { id: 'doctor', who: 'daktar', at: [0.3, 0, 1.72], turn: 190, pose: 'listen' },
    ],
    light: { sun: '#ffe6c2', sunAt: [-4, 3.1, 1.5], sunPower: 3.6, sky: '#dfe8e8', ground: '#a8957a', fill: 1.35 },
    shots: {
      wide: { target: [0.3, 0.9, 0.85], dir: [1, 0.24, -0.62], radius: 1.1, fov: 46 },
      talk: { target: [0.2, 0.95, 0.88], dir: [1, 0.16, -0.12], radius: 0.92, fov: 60 },
      doctor: { target: [0.3, 1.08, 1.6], dir: [-0.42, 0.08, -1], radius: 0.4, fov: 38 },
      face: { target: [0.02, 1.13, 0.06], dir: [0.62, 0.04, 1], radius: 0.26, fov: 34 },
      pair: { target: [0.32, 0.95, 0.05], dir: [-0.14, 0.14, 1], radius: 0.58, fov: 42 },
      door: { target: [X1 + 0.1, 1.1, -0.42], dir: [-1, 0.04, 0.62], radius: 0.95, fov: 50 },
    },
    marks: { door: [X1, 1.1, -0.47], lap: [0, 0.62, 0.28], near: [0.66, 0.98, 0.1], pressure: [-0.3, 0.9, 0.7], paper: [0.02, 0.77, 0.98] },
    update(t) { (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t; },
  };
};
