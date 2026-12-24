import * as THREE from 'three';
import { Kit, board, grass, hut, mix, placeMaterial, seeded, tree, type P3 } from '../kit';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

const GREEN = new THREE.Color('#8f9a58'),
  WOOD = '#7d5b3e',
  GZ = -1.75;
/** The brass plate that is struck when school begins and ends, on its own post beside the gate. */
const BELL: P3 = [1.72, 1.52, -1.38];

/** Trodden earth, paler where people walk, green at the sides. */
export const soil = (p: THREE.Vector3) =>
  mix('#c2a57c', '#ad9068', 0.5 + 0.5 * Math.sin(p.x * 2.1 + Math.sin(p.z * 1.7))).lerp(
    GREEN,
    THREE.MathUtils.smoothstep(Math.abs(p.x) + 0.5 * Math.sin(p.z * 1.3), 3.4, 5.2),
  );

/**
 * The gate of a village primary school in the morning. Tuni holds on to her mother's scarf. `stretch` is how it looks from her height: the gate
 * and the wall grow. Mother stands beside her (`ma`), kneels to be as low as she is (`kache`), or waves from the lane (`dure`); the teacher
 * waits on the other side (`apa`). `bell` in `glow` rings the brass plate.
 */
export const iskul: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    k = new Kit(high),
    tall = new Kit(high),
    iron = new Kit(high).of('metal'),
    far = new Kit(high),
    r = seeded(77);

  k.add(new THREE.PlaneGeometry(16, 13, high ? 48 : 24, high ? 40 : 20).rotateX(-Math.PI / 2), soil, { at: [0, 0, -2.5], of: 'earth' });
  for (let i = 0; i < (high ? 46 : 20); i++) {
    const s = i % 2 ? 1 : -1;
    grass(k, [s * (3.0 + r() * 4), 0, 3 - r() * 8], 0.1 + r() * 0.12, r);
  }

  /* The gate and its wall stand on their own, so that they can grow in her eyes. */
  const lime = (p: THREE.Vector3) =>
    p.y < 0.5
      ? mix('#4f8f86', '#437c76', 0.5 + 0.5 * Math.sin(p.x * 3))
      : mix('#efe7cf', '#ddd2b4', 0.5 + 0.5 * Math.sin(p.x * 1.7 + p.y * 3));
  for (const s of [-1, 1]) {
    tall
      .box([0.36, 2.1, 0.36], lime, { at: [s * 1.12, 1.05, GZ], of: 'plaster' })
      .box([0.46, 0.09, 0.46], '#c9a26a', { at: [s * 1.12, 2.14, GZ], of: 'plaster' });
    tall
      .add(new THREE.BoxGeometry(5.2, 1.35, 0.16, 26, 6, 1), lime, { at: [s * 3.9, 0.675, GZ], of: 'plaster' })
      .box([5.24, 0.06, 0.24], '#c9a26a', { at: [s * 3.9, 1.38, GZ], of: 'plaster' });
    // One leaf of the iron gate, folded back into the yard.
    const leaf = (x: number, y: number): P3 => [s * (0.92 - x * 0.18), y, GZ - x * 0.88];
    for (const y of [0.16, 0.95, 1.7]) iron.rod(leaf(0, y), leaf(1, y), 0.016, '#3f6f8a');
    for (let i = 0; i <= 7; i++)
      iron.rod(leaf(i / 7, 0.1), leaf(i / 7, 1.76 + 0.1 * Math.sin((i / 7) * Math.PI)), i % 7 ? 0.009 : 0.018, '#4b7f9c');
  }
  tall.box([2.6, 0.08, 0.1], '#3f6f8a', { at: [0, 2.22, GZ], of: 'metal' });
  const sign = board('প্রাথমিক বিদ্যালয়', 1.9, 0.4, '#1f4f48', '#f3ead0', u);
  sign.position.set(0, 2.47, GZ + 0.06);

  /* The bell post: a plate of brass on an iron hook. */
  k.rod([BELL[0] + 0.2, 0, BELL[2]], [BELL[0] + 0.2, 1.86, BELL[2]], 0.04, WOOD).rod(
    [BELL[0] + 0.24, 1.8, BELL[2]],
    [BELL[0] - 0.06, 1.8, BELL[2]],
    0.026,
    WOOD,
  );
  const brass = new Kit(high).of('metal');
  brass
    .add(
      new THREE.CylinderGeometry(0.13, 0.13, 0.014, high ? 28 : 16).rotateX(Math.PI / 2),
      (p) => mix('#d9a94a', '#a87a2c', Math.hypot(p.x, p.y + 0.24) * 5),
      { at: [0, -0.24, 0] },
    )
    .box([0.02, 0.12, 0.008], '#6f7674', { at: [0, -0.06, 0] });
  const plate = new THREE.Mesh(brass.merge(), placeMaterial(u, { roughness: 0.35, metalness: 0.45, grain: 0 }));
  plate.position.set(BELL[0], 1.78, BELL[2]);

  /* The yard behind it: a long low school, a flag, big trees; fields and houses farther off. */
  const S: P3 = [-0.6, 0, -9.4];
  far
    .of('plaster')
    .box([9, 2.4, 1.7], (p) => (p.y < 0.6 ? new THREE.Color('#4f8f86') : new THREE.Color('#f2e8cb')), { at: [S[0], 1.2, S[2]] });
  for (let i = 0; i < 6; i++)
    far.box(i % 3 === 1 ? [0.8, 1.75, 0.05] : [0.75, 0.85, 0.05], '#3d6a72', {
      at: [S[0] - 3.75 + i * 1.5, i % 3 === 1 ? 0.9 : 1.4, S[2] + 0.87],
    });
  far
    .of('metal')
    .box([9.6, 0.08, 1.7], '#b3573f', { at: [S[0], 2.78, S[2] + 0.75], turn: [22, 0, 0] })
    .box([9.6, 0.08, 1.3], '#97472f', { at: [S[0], 2.8, S[2] - 0.62], turn: [-22, 0, 0] });
  for (let i = 0; i < 7; i++)
    far.of('wood').rod([S[0] - 4.4 + i * 1.47, 0, S[2] + 1.55], [S[0] - 4.4 + i * 1.47, 2.36, S[2] + 1.55], 0.045, '#d9cfb4');
  const POLE: P3 = [2.3, 0, -6.6];
  far.rod([POLE[0], 0, POLE[2]], [POLE[0], 3.9, POLE[2]], 0.028, '#e2dccb').of(null);
  tree(far, [-4.6, 0, -6.4], 4.6, r, high ? 2 : 1);
  tree(far, [5.0, 0, -7.6], 5.2, r, high ? 2 : 1);
  for (let i = 0; i < 5; i++) tree(far, [-12 + i * 5.6 + r(), -0.1, -17 - r() * 4], 4.6 + r() * 1.6, r, 1);
  hut(far, [9.5, 0, -13], -24, '#8f9a98', r);
  const flag = new THREE.Mesh(
    new Kit(high)
      .of('cloth')
      .sheet(
        Array.from({ length: 6 }, (_, i) => Array.from({ length: 11 }, (_, j) => [j * 0.1, -i * 0.12, 0] as P3)),
        (p) => (Math.hypot(p.x - 0.45, p.y + 0.3) < 0.2 ? new THREE.Color('#d8323c') : new THREE.Color('#12704f')),
      )
      .merge(),
    placeMaterial(u, { side: THREE.DoubleSide, grain: 0 }),
  );
  flag.position.set(POLE[0] + 0.03, 3.85, POLE[2]);
  flag.frustumCulled = false;

  const mat = placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide }),
    grown = new THREE.Group();
  const ground = new THREE.Mesh(k.merge(), mat),
    wall = new THREE.Mesh(tall.merge(), placeMaterial(u, { grain: 0.06 })),
    bars = new THREE.Mesh(iron.merge(), placeMaterial(u, { roughness: 0.5, metalness: 0.35, grain: 0 })),
    land = new THREE.Mesh(far.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }));
  for (const x of [ground, wall, bars, plate]) {
    x.castShadow = x !== ground;
    x.receiveShadow = true;
  }
  for (const x of [ground, wall, bars, land]) x.frustumCulled = false;
  grown.add(wall, bars, sign);
  const dome = sky(u, { top: '#7fb3d3', low: '#f3e6c8', glow: '#ffdca0', sun: new THREE.Vector3(0.5, 0.4, 0.8), cloud: 0.5 });
  group.add(
    dome,
    ground,
    grown,
    plate,
    land,
    flag,
    fields(u, { from: -75, to: 75, y: -0.06, near: '#86a94c', far: '#adb068', wet: '#cfe0df', haze: '#e9dfc2' }),
  );

  let big = 0,
    ring = 0;
  const cloth = flag.geometry.attributes.position as THREE.BufferAttribute;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'tuni', at: [0, 0, 0], turn: 0, pose: 'cling' },
      { id: 'ma', who: 'tunirma', at: [0.31, 0, -0.05], turn: -8, pose: 'stayRight' },
      { id: 'kache', who: 'tunirma', at: [0.52, 0, 0.1], turn: -86, pose: 'atEye' },
      { id: 'dure', who: 'tunirma', at: [1.7, 0, 1.9], turn: -136, pose: 'bye' },
      { id: 'apa', who: 'nabila', at: [-0.42, 0, -0.32], turn: 16, pose: 'hearLeft' },
      { id: 'bondhu', who: 'samir', at: [-0.62, 0, -3.6], turn: 176, pose: 'stroll', extra: true },
    ],
    light: { sun: '#fff0d0', sunAt: [2.4, 3.4, 2.8], sunPower: 2.7, sky: '#cfe4f2', ground: '#a98f68', fill: 1.25 },
    shots: {
      wide: { target: [0.1, 1.05, -0.6], dir: [0.1, 0.06, 1], radius: 1.55, fov: 50, tall: [0.12, 1.1, -0.6] },
      face: { target: [0.02, 1.0, 0.04], dir: [-0.24, 0.02, 1], radius: 0.25, fov: 34 },
      hands: { target: [0.12, 0.78, 0.08], dir: [-0.3, 0.12, 1], radius: 0.3, fov: 36 },
      // From where her eyes are, up at the gate.
      gate: { target: [0.1, 1.35, GZ], dir: [0.16, -0.24, 1], radius: 1.35, fov: 54, tall: [0.05, 1.45, GZ] },
      pair: { target: [0.17, 1.05, 0.02], dir: [-0.2, 0.05, 1], radius: 0.62, fov: 42 },
      eye: { target: [0.26, 0.86, 0.06], dir: [-0.12, 0.05, 1], radius: 0.5, fov: 40 },
      // Behind Tuni and her teacher, towards mother on the lane.
      leave: { target: [0.8, 1.0, 0.9], dir: [-0.45, 0.2, -1], radius: 1.15, fov: 50, tall: [0.95, 1.0, 0.9] },
      teacher: { target: [-0.2, 1.05, -0.1], dir: [0.12, 0.05, 1], radius: 0.62, fov: 42 },
      bell: { target: [BELL[0] + 0.02, 1.55, BELL[2]], dir: [-0.25, 0.0, 1], radius: 0.42, fov: 40 },
    },
    marks: {
      bell: [BELL[0], BELL[1] + 0.02, BELL[2] + 0.04],
      gate: [0, 1.6, GZ + 0.1],
      hands: [0.14, 0.74, 0.14],
      mother: [0.31, 1.35, 0.06],
    },
    update(t, dt, moving, stretch, s, still) {
      const go = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        time = moving ? t : 1.3;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      big = go(big, stretch, 1.6);
      grown.scale.set(1 + 0.05 * big, 1 + 0.5 * big, 1);
      ring = go(ring, s.glow.includes('bell') ? 1 : 0, 1.5);
      plate.rotation.x = 0.16 * ring * Math.sin(time * 6.2);
      plate.rotation.z = 0.03 * ring * Math.sin(time * 3.1);
      for (let i = 0; i < cloth.count; i++) {
        const x = cloth.getX(i);
        cloth.setZ(i, 0.07 * x * Math.sin(x * 5.2 - time * 2.2));
      }
      cloth.needsUpdate = true;
    },
  };
};
