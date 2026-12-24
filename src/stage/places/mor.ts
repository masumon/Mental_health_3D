import * as THREE from 'three';
import { Kit, board, crown, mix, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { city as town } from './city';
import { sky } from './outside';
import { rickshaw } from './stall';
import type { PlaceMaker } from './types';

/** Four twenty in the afternoon, and the time at which the old hour stands still. */
const NOW = 4 + 20 / 60,
  THEN = 9 + 10 / 60;
const CLOCK: P3 = [1.55, 2.78, -2.5];

/**
 * A road junction in a small town, on an ordinary afternoon. What happened to the person who stands
 * here is never shown and never told: while the place turns pale, the clock runs back to another
 * hour, a grey copy of the empty junction slides over this one, and blank cards hang in the air.
 */
export const mor: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(57),
    k = new Kit(high),
    m = new Kit(high).of('metal');

  // The corner of the pavement, its painted kerb, and the two roads that meet here.
  k.box([12.6, 0.12, 5.4], '#aca18f', { at: [-4.6, -0.06, -1.6], of: 'floor' });
  for (let i = 0; i < 26; i++) k.box([0.48, 0.15, 0.14], i % 2 ? '#d9d1bd' : '#3c3d3f', { at: [1.5 - i * 0.48, -0.055, 1.16] });
  for (let i = 0; i < 11; i++) k.box([0.14, 0.15, 0.48], i % 2 ? '#d9d1bd' : '#3c3d3f', { at: [1.77, -0.055, 0.92 - i * 0.48] });
  // An iron rail along the pavement, worn bright where hands rest.
  for (const [a, b, c] of [
    [-0.75, -0.12, '#4d7f78'],
    [-0.12, 0.4, '#a9b6b0'],
    [0.4, 0.8, '#4d7f78'],
  ] as const)
    m.rod([-0.44, 0.89, a], [-0.44, 0.89, b], 0.021, c);
  m.rod([-0.44, 0.5, -0.75], [-0.44, 0.5, 0.8], 0.014, '#4d7f78');
  for (const z of [-0.75, 0.8]) m.rod([-0.44, 0, z], [-0.44, 0.91, z], 0.024, '#44716b');

  // The clock of the junction on its pillar. The hands are apart, because they move.
  const [cx, cy, cz] = CLOCK;
  k.turned(
    [
      [0, 0],
      [0.3, 0],
      [0.3, 0.12],
      [0.2, 0.16],
      [0.16, 0.5],
      [0.11, 0.62],
      [0.1, 2.3],
      [0.16, 2.36],
      [0.16, 2.42],
      [0, 2.42],
    ],
    (p) => mix('#c9b489', '#a4825c', smooth(0.7, 0.1, p.y)),
    { at: [cx, 0, cz], of: 'plaster' },
  );
  k.soft([0.78, 0.78, 0.26], 0.05, '#8e3f33', { at: [cx, cy, cz], of: 'plaster' });
  k.box([0.9, 0.06, 0.36], '#7a3429', { at: [cx, cy + 0.42, cz], of: 'plaster' });
  k.turned(
    [
      [0, 0],
      [0.32, 0],
      [0.32, 0.012],
      [0, 0.014],
    ],
    '#f1e8d2',
    { at: [cx, cy, cz + 0.13], turn: [90, 0, 0] },
  );
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    k.box([0.016, i % 3 ? 0.035 : 0.065, 0.008], '#3a2a22', {
      at: [cx + Math.sin(a) * 0.27, cy + Math.cos(a) * 0.27, cz + 0.147],
      turn: [0, 0, (-a * 180) / Math.PI],
    });
  }

  // A round seat of brick under the krishnachura tree, where people wait.
  const tx = -1.3,
    tz = -2.2;
  k.turned(
    [
      [0.3, 0.4],
      [0.62, 0.4],
      [0.64, 0.36],
      [0.6, 0.33],
      [0.6, 0],
    ],
    (p) => mix('#a65f45', '#8a4b38', 0.5 + 0.5 * Math.sin(p.y * 90)),
    { at: [tx, 0, tz], of: 'brick' },
  );
  k.turned(
    [
      [0, 0.34],
      [0.34, 0.34],
    ],
    '#6d5638',
    { at: [tx, 0, tz], of: 'earth' },
  );
  k.pipe(
    [
      [tx, 0.3, tz],
      [tx + 0.05, 1.3, tz - 0.05],
      [tx - 0.04, 2.3, tz - 0.12],
      [tx + 0.12, 3.2, tz - 0.2],
    ],
    0.11,
    '#6f5a45',
    16,
  );
  k.pipe(
    [
      [tx - 0.02, 2.1, tz - 0.1],
      [tx - 0.6, 2.8, tz],
      [tx - 1.1, 3.3, tz + 0.1],
    ],
    0.06,
    '#6f5a45',
    12,
  );
  k.pipe(
    [
      [tx, 2.3, tz - 0.12],
      [tx + 0.55, 2.95, tz - 0.4],
      [tx + 0.9, 3.4, tz - 0.6],
    ],
    0.055,
    '#6f5a45',
    12,
  );

  // A cart of cut guavas on banana leaves, with its seller.
  const gx = -2.05,
    gz = -0.35;
  k.box([1.05, 0.05, 0.6], (p) => mix('#8a6846', '#a5835a', 0.5 + 0.5 * Math.sin(p.z * 60)), { at: [gx, 0.8, gz] });
  for (let i = 0; i < 9; i++) k.box([0.116, 0.2, 0.03], i % 2 ? '#2f7f78' : '#d9a441', { at: [gx - 0.467 + i * 0.1167, 0.7, gz + 0.3] });
  for (const x of [-0.46, 0.46]) for (const z of [-0.24, 0.24]) k.rod([gx + x, 0.05, gz + z], [gx + x, 0.78, gz + z], 0.022, '#7a5a3e');
  for (const x of [-0.4, 0.4]) m.ring(0.2, 0.016, '#3a3f41', { at: [gx + x, 0.2, gz + 0.31] });
  k.sheet(
    [
      [
        [gx - 0.45, 0.832, gz - 0.24],
        [gx + 0.45, 0.832, gz - 0.24],
      ],
      [
        [gx - 0.45, 0.84, gz],
        [gx + 0.45, 0.84, gz],
      ],
      [
        [gx - 0.45, 0.832, gz + 0.24],
        [gx + 0.45, 0.832, gz + 0.24],
      ],
    ],
    '#4f8a46',
    { of: 'leaf' },
  );
  for (let i = 0; i < 17; i++) {
    const x = gx - 0.36 + (i % 6) * 0.14 + r() * 0.03,
      z = gz - 0.14 + Math.floor(i / 6) * 0.13;
    k.ball(0.052, (p) => mix('#a9bd5c', '#cdd487', smooth(0.87, 0.94, p.y)), { at: [x, 0.888, z], scale: [1, 0.95, 1] });
  }
  for (let i = 0; i < 5; i++)
    k.ball(0.05, '#dd8b86', { at: [gx - 0.26 + i * 0.13, 0.965, gz + 0.02], scale: [1, 0.35, 1], turn: [50, i * 40, 0] });
  for (const [x, z] of [
    [-0.45, -0.27],
    [0.45, -0.27],
    [-0.45, 0.27],
    [0.45, 0.27],
  ] as const)
    k.rod([gx + x, 0.82, gz + z], [gx + x * 1.05, 1.95, gz + z], 0.014, '#b99c62');
  const awning: P3[][] = [];
  for (let i = 0; i <= 6; i++)
    awning.push(
      Array.from(
        { length: 9 },
        (_, j) =>
          [
            gx - 0.66 + j * 0.165,
            1.93 + 0.13 * Math.sin((i / 6) * Math.PI) - 0.02 * Math.sin((j / 8) * Math.PI),
            gz - 0.44 + i * 0.147,
          ] as P3,
      ),
    );
  k.sheet(awning, (p) => new THREE.Color(Math.floor(p.x * 6 + 60) % 2 ? '#d8c9a0' : '#c4634c'), { of: 'cloth' });

  // The row of shops behind: walls, half open shutters, shelves in the shade.
  const shop = (x: number, wall: string, shutter: string) => {
    k.box([2.6, 3.1, 0.3], (p) => mix(wall, '#7f7566', 0.55 * smooth(0.5, 0, p.y)), { at: [x, 1.55, -4.9], of: 'plaster' });
    k.box([2.0, 1.9, 0.1], '#2f2a28', { at: [x, 1.0, -4.74] });
    for (let i = 0; i < 9; i++) m.box([2.02, 0.07, 0.03], shutter, { at: [x, 1.98 - i * 0.072, -4.68] });
    for (let i = 0; i < 3; i++) {
      k.box([1.8, 0.03, 0.16], '#8b6a49', { at: [x, 0.35 + i * 0.4, -4.66] });
      for (let j = 0; j < 9; j++)
        k.box([0.12, 0.16 + r() * 0.12, 0.1], ['#b9534a', '#3f8a72', '#d9a441', '#5b7fa8', '#d6cbb0'][(i * 4 + j) % 5]!, {
          at: [x - 0.76 + j * 0.19, 0.48 + i * 0.4, -4.65],
        });
    }
    k.box([2.7, 0.06, 0.8], '#a59c8c', { at: [x, 2.95, -4.5], of: 'plaster' });
  };
  shop(-5.6, '#c9b78f', '#56707a');
  shop(-2.9, '#a9bfae', '#4f6b62');
  shop(-0.2, '#d3ab86', '#6b7378');

  const body = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.1, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.35, metalness: 0.35, grain: 0, side: THREE.DoubleSide }));
  for (const x of [body, metal]) {
    x.castShadow = x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }
  for (const [text, x, ink, paper] of [
    ['নকশী দর্জি', -5.6, '#f0e2bd', '#2f5f6b'],
    ['বই ও খাতা', -2.9, '#7d2f28', '#ecd9a6'],
    ['আপন মিষ্টি ঘর', -0.2, '#f6ecd2', '#a8452f'],
  ] as const) {
    const s = board(text, 2.2, 0.46, ink, paper, u);
    s.position.set(x, 2.52, -4.72);
    group.add(s);
  }

  // Farther off: the roads, poles and wires, trees, the shops of the other corners, two rickshaws at rest.
  const far = new Kit(high);
  far.box([90, 0.05, 90], (p) => mix('#6f6c68', '#7c7770', 0.5 + 0.5 * Math.sin(p.x * 1.3) * Math.sin(p.z * 1.7)), { at: [0, -0.155, 0] });
  for (const [x, z] of [
    [14.6, -6],
    [14.6, 14],
    [-9.6, 14],
    [-20.6, -4.6],
  ] as const)
    far.box([x > 0 ? 14 : x < -15 ? 18 : 18, 0.1, z > 0 ? 12 : 8], '#a79f92', { at: [x, -0.08, z], of: 'floor' });
  for (const [x, z] of [
    [-3.6, 0.7],
    [8.4, -3.2],
    [8.4, 9],
  ] as const) {
    far.rod([x, 0, z], [x, 6.2, z], 0.08, '#8d8a84', 0.06);
    far.box([1.2, 0.07, 0.07], '#8d8a84', { at: [x, 5.8, z] });
  }
  for (let i = 0; i < 5; i++)
    far.pipe(
      Array.from(
        { length: 9 },
        (_, j) => [-27.6 + j * 6, 5.8 - i * 0.1 - 0.35 * (j % 2), 0.7 - 3.9 * ((j * 6 - 24) / 12) + ((i % 3) - 1) * 0.12] as P3,
      ),
      0.011,
      '#4a4a4c',
      30,
    );
  for (const [x, z] of [
    [9.6, -5],
    [11.8, 8.8],
    [-7.6, 9.4],
    [-10.5, -2.4],
    [5.4, 10.6],
  ] as const)
    tree(far, [x, -0.05, z], 3.2 + r() * 1.6, r, 3);
  crown(far, [tx + 0.05, 3.5, tz - 0.3], [1.5, 0.62, 1.2], high ? 90 : 46, 0.3, r, '#5c8a4a', '#d2563a', 0.6);
  rickshaw(far, [2.25, -0.13, -1], 9);
  rickshaw(far, [4.6, -0.13, 5.6], -78);
  const mat = placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }),
    base = mat.onBeforeCompile;
  mat.onBeforeCompile = (s, x) => {
    base.call(mat, s, x);
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      'outgoingLight = mix(outgoingLight, vec3(.62,.50,.34), smoothstep(9., 60., vViewPosition.z) * .75);\n#include <opaque_fragment>',
    );
  };
  mat.customProgramCacheKey = () => 'place-far-day';
  const beyond = new THREE.Mesh(far.merge(), mat);
  beyond.frustumCulled = false;
  beyond.receiveShadow = true;
  const dome = sky(u, { top: '#6d9fc0', low: '#ecd6ab', glow: '#ffc983', sun: new THREE.Vector3(-0.8, 0.55, 0.4), cloud: 0.8 });
  group.add(
    beyond,
    dome,
    town(u, {
      high,
      night: false,
      seed: 31,
      count: high ? 24 : 14,
      base: -0.2,
      at: (i, q) => {
        const back = i % 2,
          x = -32 + (Math.floor(i / 2) / 11) * 64 + q() * 2;
        return { x, z: back ? -9.5 - q() * 4 : 21 + q() * 4, turn: 0, w: 4.4 + q() * 1.5, h: 5 + q() * 6 };
      },
    }),
  );

  // The hands of the clock.
  const hand = (len: number, w: number) => {
    const g = new Kit(high);
    g.box([w, len, 0.01], '#2c201b', { at: [0, len / 2 - 0.03, 0] });
    const x = new THREE.Mesh(g.merge(), placeMaterial(u, { grain: 0 }));
    x.position.set(cx, cy, cz + 0.158);
    group.add(x);
    return x;
  };
  const hour = hand(0.17, 0.026),
    minute = hand(0.26, 0.017);

  // The same junction at another hour: empty, grey, a little out of place.
  const g = new Kit(high);
  g.box([12.6, 0.02, 0.1], '#ffffff', { at: [-4.6, 0.02, 1.16] }).box([0.1, 0.02, 5.4], '#ffffff', { at: [1.77, 0.02, -1.6] });
  for (const x of [-5.6, -2.9, -0.2])
    g.box([2.6, 3.1, 0.02], '#b9c4ca', { at: [x, 1.55, -4.4] }).box([2.0, 1.9, 0.02], '#6d7c86', { at: [x, 1.0, -4.36] });
  g.rod([cx, 0, cz], [cx, 2.4, cz], 0.12, '#dfe6e9').box([0.78, 0.78, 0.2], '#dfe6e9', { at: CLOCK });
  g.rod([-0.44, 0.89, -0.75], [-0.44, 0.89, 0.8], 0.02, '#dfe6e9').rod([-3.6, 0, 0.7], [-3.6, 6.2, 0.7], 0.08, '#dfe6e9');
  const echo = new THREE.Mesh(
    g.merge(),
    new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
  );
  echo.frustumCulled = false;
  echo.visible = false;
  group.add(echo);

  // Pieces of a memory: cards with nothing on them. Kept in order, they lie on the seat under the tree.
  const card = new THREE.PlaneGeometry(0.2, 0.145),
    pieces = Array.from({ length: 9 }, (_, i) => {
      const a = i * 2.4 + 0.5,
        d = 0.62 + 0.34 * r();
      const x = new THREE.Mesh(
        card,
        new THREE.MeshBasicMaterial({
          color: i % 3 ? '#dfe5e6' : '#c3ced4',
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      );
      x.visible = false;
      group.add(x);
      return {
        x,
        loose: new THREE.Vector3(Math.sin(a) * d, 0.95 + r() * 0.95, Math.cos(a) * d * 0.7 - 0.05),
        kept: new THREE.Vector3(tx + 0.42, 0.42 + i * 0.012, tz + 0.2),
        spin: r() * 6,
      };
    });

  // A sudden sound, seen as rings that run over the ground. What made it stays out of the picture.
  const rings = Array.from({ length: 4 }, () => {
    const x = new THREE.Mesh(
      new THREE.TorusGeometry(1, 0.012, 6, 64),
      new THREE.MeshBasicMaterial({ color: '#ffd9a0', transparent: true, opacity: 0, depthWrite: false }),
    );
    x.rotation.x = Math.PI / 2;
    x.position.set(5.2, 0.03, 1.9);
    x.visible = false;
    group.add(x);
    return x;
  });

  let then = 0,
    kept = 0,
    loud = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'imran', at: [0, 0, 0], turn: 6, pose: 'stand' },
      { id: 'near', who: 'rafi', at: [0.8, 0, 0.1], turn: -34, pose: 'stand' },
      { id: 'seller', who: 'karim', at: [gx, 0, gz - 0.62], turn: 22, pose: 'standing' },
      { id: 'by', who: 'mitu', at: [-0.55, 0, -3.55], turn: 8, pose: 'stand', extra: true },
    ],
    light: { sun: '#ffdfb2', sunAt: [-2.8, 3.1, 1.6], sunPower: 3.9, sky: '#c6d8e0', ground: '#95826a', fill: 0.85 },
    shots: {
      wide: { target: [0.25, 1.22, -0.3], dir: [-0.3, 0.05, 1], radius: 1.45, tall: [0.4, 1.3, -0.3], fov: 46 },
      round: { target: [-0.1, 1.2, -0.5], dir: [0.02, 0.1, 1], radius: 2.3, fov: 54 },
      hero: { target: [0.02, 1.0, 0], dir: [0.24, 0.02, 1], radius: 0.86, fov: 42 },
      face: { target: [0, 1.46, 0.05], dir: [0.42, 0.02, 1], radius: 0.24, fov: 34 },
      pair: { target: [0.4, 1.26, 0.05], dir: [-0.16, 0.04, 1], radius: 0.62, fov: 44 },
      near: { target: [0.76, 1.46, 0.1], dir: [-0.62, 0.02, 1], radius: 0.26, fov: 34 },
      clock: { target: [cx, cy - 0.02, cz + 0.1], dir: [-0.24, -0.1, 1], radius: 0.6, fov: 34 },
      feet: { target: [0.02, 0.28, 0.1], dir: [0.42, 0.42, 1], radius: 0.46, fov: 40 },
      hand: { target: [-0.36, 0.93, 0.14], dir: [0.5, 0.3, 1], radius: 0.24, fov: 36 },
      seat: { target: [tx + 0.36, 0.55, tz + 0.2], dir: [0.05, 0.36, 1], radius: 0.5, fov: 38 },
      street: { target: [-0.6, 1.3, -1.6], dir: [0.3, 0.06, 1], radius: 2.2, fov: 54 },
    },
    marks: {
      clock: [cx, cy, cz + 0.2],
      sign: [-0.2, 2.52, -4.66],
      bell: [2.41, 0.93, 0.02],
      guava: [gx + 0.1, 0.98, gz + 0.1],
      rail: [-0.44, 0.91, 0.14],
      feet: [0, 0.012, 0.3],
      cards: [tx + 0.42, 0.5, tz + 0.2],
      near: [0.62, 1.2, 0.22],
      sound: [5.2, 0.4, 1.9],
    },
    pull: 0.7,
    update(t, dt, _moving, _stretch, s, still) {
      const go = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        out = 1 - u.uDim.value;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      then = go(then, s.pale, 1.6);
      kept = go(kept, s.glow.includes('cards') ? 1 : 0, 1.3);
      loud = go(loud, s.glow.includes('sound') ? 1 : 0, 4);
      const h = NOW + (THEN - 12 - NOW) * smooth(0.1, 0.7, then) + t / 3600;
      hour.rotation.z = (-h / 12) * Math.PI * 2;
      minute.rotation.z = -h * Math.PI * 2;
      echo.visible = then > 0.02;
      echo.position.set(0.5 * then + 0.03 * Math.sin(t * 0.7), 0.05 * then, 0.28 * then);
      (echo.material as THREE.MeshBasicMaterial).opacity = 0.34 * then * out;
      const seen = Math.max(then, kept) * out;
      pieces.forEach(({ x, loose, kept: rest, spin }, i) => {
        const e = smooth(0, 1, THREE.MathUtils.clamp(kept * 1.5 - i * 0.05, 0, 1));
        x.visible = seen > 0.02;
        (x.material as THREE.MeshBasicMaterial).opacity = seen * (0.62 + 0.3 * e);
        x.position.copy(loose).lerp(rest, e);
        x.position.y += (1 - e) * 0.05 * Math.sin(t * 0.6 + spin);
        x.rotation.set(
          (-Math.PI / 2) * e + (1 - e) * 0.35 * Math.sin(t * 0.37 + spin),
          (1 - e) * (0.5 * Math.sin(t * 0.31 + spin * 2)),
          (1 - e) * 0.3 * Math.sin(spin) + e * 0.05 * Math.sin(spin * 7),
        );
      });
      rings.forEach((x, i) => {
        const p = (t * 0.22 + i / rings.length) % 1;
        x.visible = loud > 0.02;
        x.scale.setScalar(0.4 + p * 6.4);
        (x.material as THREE.MeshBasicMaterial).opacity = Math.sin(Math.PI * p) * 0.4 * loud * out;
      });
    },
  };
};
