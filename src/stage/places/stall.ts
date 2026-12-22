import * as THREE from 'three';
import { Kit, board, hut, mix, palm, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { city as town } from './city';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

const BAMBOO = '#b99c62', WOOD = '#7a5a3e', CLAY = '#a57455';

/** A tea stall by a road, on a clear morning: among trees and huts, or on a pavement in Dhaka. */
const teaStall = (city: boolean): PlaceMaker => ({ high, u }) => {
  const group = new THREE.Group(), r = seeded(21), k = new Kit(high), m = new Kit(high);
  const bamboo = (a: P3, b: P3, q = 0.03) => {
    k.rod(a, b, q, BAMBOO, q * 0.92);
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), n = Math.floor(A.distanceTo(B) / 0.32);
    for (let i = 1; i < n; i++) k.rod(A.clone().lerp(B, i / n).toArray() as P3, A.clone().lerp(B, i / n + 0.012).toArray() as P3, q * 1.13, '#9a7e48');
  };
  // Bench for the people who stop here.
  k.soft([2.3, 0.05, 0.36], 0.015, (p) => mix(WOOD, '#977452', 0.5 + 0.5 * Math.sin(p.x * 40)), { at: [0.15, 0.385, 0] });
  for (const x of [-0.88, 1.18]) for (const z of [-0.13, 0.13]) k.rod([x, -0.02, z * 1.2], [x, 0.37, z], 0.022, WOOD);
  // The stall itself stands across from the bench, to the person's left and front.
  const sx = 1.25, sz = 2.15;
  for (const [x, z] of [[-1.15, -0.55], [1.15, -0.55], [-1.15, 0.85], [1.15, 0.85]] as const) bamboo([sx + x, 0, sz + z], [sx + x, z < 0 ? 1.92 : 2.2, sz + z], 0.035);
  bamboo([sx - 1.3, 1.9, sz - 0.6], [sx + 1.3, 1.9, sz - 0.6]); bamboo([sx - 1.3, 2.18, sz + 0.9], [sx + 1.3, 2.18, sz + 0.9]);
  const roof: P3[][] = [];
  for (let i = 0; i <= 1; i++) roof.push(Array.from({ length: 61 }, (_, j) => [sx - 1.5 + j * 0.05, 1.88 + i * 0.36 + (j % 2) * 0.022, sz - 0.95 + i * 2.05] as P3));
  k.sheet(roof, (p) => mix('#a4aaa7', '#a56a47', 0.5 * smooth(0.35, 0.8, 0.5 + 0.5 * Math.sin(p.x * 3.1 + 1) * Math.sin(p.z * 4.3))));
  for (let i = 0; i < 24; i++) k.box([0.085, 1.5, 0.018], i % 2 ? '#a98a57' : '#b99a66', { at: [sx - 1.12 + i * 0.0975, 0.78, sz + 0.86] });
  // Counter with jars, tea glasses, biscuits.
  k.box([2.1, 0.05, 0.46], (p) => mix(WOOD, '#9b7a58', 0.5 + 0.5 * Math.sin(p.z * 50 + p.x * 2)), { at: [sx, 0.76, sz - 0.42] });
  k.box([2.0, 0.7, 0.03], (p) => (Math.abs(((p.x * 8) % 1)) < 0.5 ? new THREE.Color('#3f7d86') : new THREE.Color('#478c93')), { at: [sx, 0.38, sz - 0.6] });
  const jar = (x: number, z: number, c: string) => { m.turned([[0, 0], [0.066, 0], [0.07, 0.02], [0.07, 0.15], [0.055, 0.175]], c, { at: [x, 0.785, z] }); k.turned([[0, 0], [0.06, 0], [0.06, 0.03], [0, 0.034]], '#b9473f', { at: [x, 0.96, z] }); };
  jar(sx - 0.86, sz - 0.4, '#d8b478'); jar(sx - 0.68, sz - 0.36, '#c98f52'); jar(sx - 0.5, sz - 0.4, '#e2cc97');
  for (let i = 0; i < 6; i++) m.turned([[0, 0], [0.024, 0], [0.03, 0.075], [0.027, 0.075], [0.022, 0.006]], '#b7c9c4', { at: [sx - 0.14 + (i % 3) * 0.075, 0.785, sz - 0.5 + Math.floor(i / 3) * 0.08] });
  // Clay stove with a kettle.
  k.turned([[0, 0], [0.24, 0], [0.25, 0.1], [0.19, 0.3], [0.13, 0.31], [0.12, 0.2]], (p) => mix(CLAY, '#4a342a', smooth(0.22, 0.32, p.y)), { at: [sx + 0.62, 0.78, sz - 0.4], scale: [0.8, 0.7, 0.8] });
  m.turned([[0, 0], [0.1, 0], [0.125, 0.05], [0.115, 0.12], [0.06, 0.17], [0.05, 0.18], [0.012, 0.19], [0.014, 0.215], [0, 0.22]], '#8f9793', { at: [sx + 0.62, 0.995, sz - 0.4] });
  m.pipe([[sx + 0.51, 1.07, sz - 0.4], [sx + 0.45, 1.1, sz - 0.41], [sx + 0.42, 1.16, sz - 0.42]], 0.012, '#8f9793');
  k.pipe([[sx + 0.56, 1.17, sz - 0.4], [sx + 0.58, 1.27, sz - 0.4], [sx + 0.68, 1.27, sz - 0.4], [sx + 0.7, 1.17, sz - 0.4]], 0.008, '#4b4038');
  // Bananas and a string of small packets.
  k.rod([sx - 0.9, 1.9, sz - 0.6], [sx - 0.9, 1.6, sz - 0.6], 0.008, '#8d8a55');
  for (let i = 0; i < 16; i++) { const a = i * 1.05, y = 1.58 - Math.floor(i / 6) * 0.09; k.pipe([[sx - 0.9 + Math.cos(a) * 0.03, y, sz - 0.6 + Math.sin(a) * 0.03], [sx - 0.9 + Math.cos(a) * 0.09, y - 0.05, sz - 0.6 + Math.sin(a) * 0.09], [sx - 0.9 + Math.cos(a) * 0.08, y - 0.13, sz - 0.6 + Math.sin(a) * 0.08]], 0.016, i % 3 ? '#e0bb45' : '#c9b04a', 5); }
  for (let c = 0; c < 4; c++) for (let i = 0; i < 6; i++) k.box([0.065, 0.075, 0.012], ['#c65348', '#3c8a6d', '#d9a441', '#5b7fa8'][(c + i) % 4]!, { at: [sx - 0.35 + c * 0.085, 1.82 - i * 0.085, sz - 0.6], turn: [0, (c * 13 + i * 7) % 20, 0] });
  // Trodden earth, a road, grass at its edge, a rickshaw standing by.
  const soil: P3[][] = [];
  for (let i = 0; i <= 24; i++) soil.push(Array.from({ length: 25 }, (_, j) => { const x = -6 + j * 0.6, z = -6 + i * 0.6; return [x, -0.03 + 0.02 * Math.sin(x * 2.3) * Math.sin(z * 1.9), z] as P3; }).reverse());
  k.sheet(soil, (p) => mix(Math.sin(p.x * 1.7 + p.z) > 0 ? '#a98a63' : '#a08059', '#6f7d3f', smooth(3.4, 5.6, Math.hypot(p.x - 0.6, (p.z - 0.8) * 0.9))));
  k.box([3.2, 0.03, 130], (p) => mix('#b7976d', '#9c7f58', smooth(0.4, 0.1, Math.abs(Math.abs(p.x + 4.4) - 0.7))), { at: [-4.4, -0.03, 0] });
  for (let i = 0; i < (city ? 0 : high ? 150 : 70); i++) { const a = r() * 6.28, d = 3.2 + r() * 5, x = 0.6 + Math.cos(a) * d, z = 0.8 + Math.sin(a) * d; if (x < -2.7 && x > -6.2) continue; const h = 0.08 + r() * 0.16; k.add(new THREE.ConeGeometry(0.03 + r() * 0.03, h, 4), r() < 0.5 ? '#6f8a42' : '#86994b', { at: [x, h / 2 - 0.03, z], turn: [r() * 24 - 12, r() * 90, r() * 24 - 12] }); }
  const body = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.1, side: THREE.DoubleSide })), metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.3, metalness: 0.35, grain: 0 }));
  for (const x of [body, metal]) { x.castShadow = x.receiveShadow = true; x.frustumCulled = false; group.add(x); }
  const sign = board('চা ও নাস্তা', 0.9, 0.2, '#7d2f28', '#f0e2bd', u);
  sign.position.set(sx, 1.78, sz - 0.985); sign.rotation.y = Math.PI;
  group.add(sign);

  const far = new Kit(high);
  if (!city) {
  const at = (d0: number, d1: number): P3 => { let x = 0, z = 0; do { const a = r() * 6.283, d = d0 + (d1 - d0) * r(); x = Math.cos(a) * d; z = Math.sin(a) * d; } while (x > -7.5 && x < -2); return [x, -0.05, z]; };
  for (let i = 0; i < (high ? 14 : 8); i++) palm(far, at(8, 28), 5 + r() * 3.5, r);
  for (let i = 0; i < (high ? 18 : 10); i++) tree(far, at(7.5, 32), 3.4 + r() * 3, r);
  hut(far, [6.4, -0.03, -5.2], -40, '#a9b0ae', r); hut(far, [9.6, -0.03, 1.8], -80, '#b0705a', r); hut(far, [-11, -0.03, 7], 60, '#a9b0ae', r); hut(far, [3.4, -0.03, 11], 180, '#b0705a', r);
  } else {
    far.box([60, 0.1, 6.4], (p) => mix('#a79f92', '#8f877b', 0.5 + 0.5 * Math.sin(p.x * 3) * Math.sin(p.z * 4)), { at: [0, -0.09, 1.4] });
    for (const z of [-4.6, 7.4]) far.box([60, 0.05, 5.6], '#6d6b69', { at: [0, -0.16, z] });
    for (const z of [-1.8, 4.6]) far.box([60, 0.12, 0.16], '#c9c2b2', { at: [0, -0.08, z] });
    for (const x of [-4.4, 5.2]) { far.rod([x, 0, -2.1], [x, 6, -2.1], 0.09, '#8d8a84'); far.box([1.3, 0.08, 0.08], '#8d8a84', { at: [x, 5.6, -2.1] }); }
    for (let i = 0; i < 6; i++) far.pipe(Array.from({ length: 9 }, (_, j) => [-26 + j * 6.5, 5.6 - i * 0.12 - 0.35 * Math.sin((j % 2) * 1.57), -2.1 + (i % 3 - 1) * 0.12] as P3), 0.012, '#4a4a4c', 30);
    for (const [x, z] of [[-3.6, -2.6], [4.2, -2.7], [-6.4, 5.3], [7.5, 5.4], [0.6, 5.6]] as const) tree(far, [x, -0.05, z], 3.4 + r() * 1.4, r, 3);
    rickshaw(far, [-2.7, -0.13, -4.1], 78); rickshaw(far, [3.4, -0.13, 6.4], -70);
  }
  const mat = placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }), base = mat.onBeforeCompile;
  mat.onBeforeCompile = (s, x) => { base.call(mat, s, x); s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight, vec3(.62,.50,.34), smoothstep(9., 60., vViewPosition.z) * .75);\n#include <opaque_fragment>'); };
  mat.customProgramCacheKey = () => 'place-far-day';
  const trees = new THREE.Mesh(far.merge(), mat);
  trees.frustumCulled = false;
  const dome = sky(u, { top: '#6fa3bd', low: '#ecd3a4', glow: '#ffbf73', sun: new THREE.Vector3(-0.9, 0.42, -0.35), cloud: 0.9 });
  const land = city ? town(u, { high, night: false, seed: 9, count: high ? 26 : 16, base: -0.2, at: (i, q) => { const back = i % 2, x = -30 + (Math.floor(i / 2) / 12) * 60 + q() * 2; return { x, z: back ? -12 - q() * 4 : 15 + q() * 4, turn: 0, w: 4.6 + q() * 1.4, h: 9 + q() * 9 }; } }) : fields(u, { from: -75, to: 75, y: -0.07, near: '#5f8536', far: '#93963f', wet: '#cdb98c', haze: '#dcc391' });
  group.add(trees, dome, land);
  const cast = city ? 'rakib' : 'mitu';
  return {
    group, hero: 'hero',
    cast: [
      { id: 'hero', who: cast, at: [0, 0, 0], turn: 0, pose: 'tellLeft' },
      { id: 'near', who: city ? 'tanvir' : 'khala', at: [0.62, 0, 0], turn: -8, pose: 'toRight' },
      { id: 'beside', who: city ? 'mitu' : 'rafi', at: [-0.66, 0, 0], turn: 6, pose: 'phone' },
      { id: 'seller', who: 'chacha', at: [sx + 0.55, 0, sz + 0.12], turn: 180, pose: 'pour' },
    ],
    light: { sun: '#ffdcae', sunAt: [-3.2, 2.6, -1.4], sunPower: 4.2, sky: '#c4d6dc', ground: '#8f7650', fill: 0.85 },
    shots: {
      wide: { target: [0.7, 0.92, 0.9], dir: [-0.75, 0.2, 1], radius: 1.35, fov: 46 },
      pair: { target: [0.28, 0.92, 0.05], dir: [-0.42, 0.06, 1], radius: 0.56, fov: 46 },
      face: { target: [0.02, 1.13, 0.06], dir: [0.5, 0.02, 1], radius: 0.24, fov: 34 },
      from: { target: [0.62, 1.12, 0.05], dir: [-0.5, 0.03, 1], radius: 0.26, fov: 34 },
      tea: { target: [sx + 0.5, 1.33, sz - 0.05], dir: [-0.12, -0.02, -1], radius: 0.42, fov: 44 },
      trio: { target: [-0.02, 0.86, 0.05], dir: [-0.2, 0.06, 1], radius: 0.86, fov: 50 },
      boy: { target: [-0.62, 1.1, 0.05], dir: [0.34, 0.03, 1], radius: 0.28, fov: 38 },
      land: { target: [0.4, 1.3, 0.6], dir: [0.55, 0.12, -1], radius: 2.2, fov: 50 },
    },
    marks: { kettle: [sx + 0.62, 1.1, sz - 0.4], near: [0.62, 0.98, 0.1], lap: [0, 0.62, 0.28], feet: [0, 0.012, 0.42] },
    update(t) { (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t; },
  };
};

/** A cycle rickshaw, seen from across the street. */
function rickshaw(k: Kit, at: P3, turn: number) {
  const g = new Kit(k.high), wheel = (x: number, z: number) => { g.ring(0.33, 0.018, '#33383a', { at: [x, 0.35, z], turn: [0, 90, 0] }); for (let i = 0; i < 6; i++) g.box([0.006, 0.62, 0.006], '#a9aca8', { at: [x, 0.35, z], turn: [i * 30, 0, 0] }); };
  wheel(0, 1.25); wheel(-0.42, -0.35); wheel(0.42, -0.35);
  g.rod([0, 0.35, 1.25], [0, 0.95, 1.05], 0.018, '#2f6f7a').rod([0, 0.85, 1.05], [0, 0.4, 0.2], 0.018, '#2f6f7a').rod([-0.24, 1.0, 1.02], [0.24, 1.0, 1.02], 0.012, '#a9aca8').rod([0, 0.4, 0.2], [0, 0.85, 0.35], 0.018, '#2f6f7a');
  g.soft([0.16, 0.06, 0.24], 0.02, '#26292b', { at: [0, 0.88, 0.34] });
  g.soft([0.8, 0.12, 0.44], 0.04, '#b9473f', { at: [0, 0.72, -0.35] }).soft([0.8, 0.45, 0.1], 0.04, (p) => (Math.sin(p.x * 22) * Math.sin(p.y * 24) > 0.3 ? new THREE.Color('#e0b04a') : new THREE.Color('#2f7f78')), { at: [0, 0.98, -0.6], turn: [-10, 0, 0] });
  const hood: P3[][] = [];
  for (let i = 0; i <= 8; i++) { const a = -0.35 + (i / 8) * 1.75; hood.push([-0.43, -0.2, 0.2, 0.43].map((x) => [x, 0.95 + Math.cos(a) * 0.72, -0.5 - Math.sin(a) * 0.5 + 0.35] as P3)); }
  g.sheet(hood, (p) => (Math.floor((p.y + p.z) * 9) % 2 ? new THREE.Color('#c4574a') : new THREE.Color('#3f8a72')));
  k.add(g.merge(), null, { at, turn: [0, turn, 0] });
}

export const stall = teaStall(false);
/** The Dhaka word for a roadside tea stall. */
export const tong = teaStall(true);
