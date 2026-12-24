import * as THREE from 'three';
import { Kit, grass, hut, mix, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { distance, lights } from './kash';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

/** The big road runs from left to right at the back. The lane leaves it, makes a wide bend, and ends at his gate, on the near side. */
const ROAD = -7,
  HOME: P3 = [8.6, 0, -3.4],
  GATE: P3 = [8.1, 0, -0.6];
const line = (at: readonly (readonly [number, number])[]) => new THREE.CatmullRomCurve3(at.map(([x, z]) => new THREE.Vector3(x, 0, z)));
const LANE = line([
  [-3.4, -5.7],
  [-2.2, -3.4],
  [-0.5, -1.4],
  [0, 0],
  [0.4, 2.2],
  [2, 4.2],
  [4.7, 4.9],
  [7.2, 3.6],
  [8, 1.4],
  [8.1, -0.4],
]);
const STRAIGHT = line([
  [-3.3, -5.9],
  [1, -5.95],
  [4.6, -5.9],
  [5.4, -4.6],
  [5.5, -1.6],
  [7.5, -0.6],
]);

/**
 * The longer way home, at dusk. A man who was hurt on a road does not walk along it any more. No crash is shown and no
 * vehicle is seen: only one soft light that slides along the big road, and a horn drawn as rings on the ground. From
 * above, two rows of small lights show the two ways home: the short one that he leaves out, and the long one he takes.
 */
export const ghur: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(73),
    k = new Kit(high),
    glow = lights(group),
    UP = new THREE.Vector3(0, 1, 0);

  // The lane: a raised path of earth, worn pale in the middle, with grass on both edges.
  const n = high ? 120 : 70,
    across = [1, 0.82, 0.62, 0.42, 0.16, -0.16, -0.42, -0.62, -0.82, -1];
  const at = (q: number, s: number): P3 => {
    const c = LANE.getPoint(q),
      d = LANE.getTangent(q),
      side = new THREE.Vector3().crossVectors(UP, d).normalize();
    return [
      c.x + side.x * s,
      0.008 * Math.sin(q * 90) * Math.cos(s * 5) - 0.02 * s * s - 0.4 * smooth(0.6, 1, Math.abs(s)),
      c.z + side.z * s,
    ];
  };
  k.sheet(
    Array.from({ length: n + 1 }, (_, i) => across.map((s) => at(i / n, s))),
    (p) => mix(Math.sin(p.z * 3.1 + p.x * 4) > 0.1 ? '#a98a66' : '#9c7e5b', '#5f7440', smooth(-0.05, -0.3, p.y)),
    { of: 'earth' },
  );
  for (let i = 0; i < (high ? 420 : 160); i++) {
    const s = (r() < 0.5 ? -1 : 1) * (0.55 + r() * 0.4),
      [x, y, z] = at(r(), s);
    grass(k, [x, y - 0.01, z], 0.08 + r() * 0.2, r, '#5f7a3c', '#97a357');
  }
  // The big road on its bank: tar, two white edges, and round milestones that say nothing.
  k.box([70, 0.5, 2.7], (p) => (p.y > -0.06 ? new THREE.Color('#55534f') : mix('#6b6a45', '#7d6c50', 0.5 + 0.5 * Math.sin(p.x * 2.1))), {
    at: [0, -0.23, ROAD],
    of: 'floor',
  });
  for (const z of [-1.18, 1.18]) k.box([70, 0.012, 0.07], '#b9b3a2', { at: [0, 0.024, ROAD + z] });
  for (let i = 0; i < 9; i++) {
    const x = -14 + i * 3.9;
    if (Math.abs(x + 3.4) < 1.3 || Math.abs(x - 5.4) < 1.3) continue;
    k.box([0.24, 0.42, 0.1], '#d8d2c0', { at: [x, 0.2, ROAD + 1.62], of: 'plaster' }).ball(0.12, '#c9a24c', {
      at: [x, 0.41, ROAD + 1.62],
      scale: [1, 0.8, 0.42],
    });
  }
  // The gate of his yard: two bamboo posts and one bar over them.
  for (const s of [-0.6, 0.6]) k.rod([GATE[0] + s, -0.1, GATE[2]], [GATE[0] + s, 2.05, GATE[2]], 0.035, '#b99c62');
  k.rod([GATE[0] - 0.75, 1.98, GATE[2]], [GATE[0] + 0.75, 1.98, GATE[2]], 0.03, '#b99c62');
  k.box([6.8, 0.42, 5.2], '#a08967', { at: [8, -0.225, HOME[2] + 0.4], of: 'earth' }).box([1.3, 0.42, 3], '#9c7e5b', {
    at: [5.4, -0.23, -4.4],
    of: 'earth',
  });
  const near = new THREE.Mesh(k.merge(), placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }));
  near.receiveShadow = true;
  near.frustumCulled = false;
  group.add(near);

  const far = new Kit(high);
  hut(far, HOME, 0, '#98a19e', r);
  hut(far, [-11.5, -0.3, -12.5], 24, '#a5765f', r);
  hut(far, [15.8, -0.3, -13], -20, '#98a19e', r);
  for (const [x, z, h] of [
    [-8.4, -10.4, 4.2],
    [-4.6, -11.6, 3.6],
    [0.8, -10.8, 4.4],
    [4.6, -11.8, 3.5],
    [12.6, -10.6, 4.1],
    [-12.6, -4.2, 3.8],
    [13.4, 2.4, 4],
    [-9.8, 5.4, 3.6],
  ] as const)
    tree(far, [x, -0.32, z], h, r);
  const dome = sky(u, { top: '#4b6484', low: '#dba577', glow: '#ff9d5e', sun: new THREE.Vector3(-0.8, 0.07, -1), cloud: 0.7 });
  group.add(
    distance(u, far, '.42,.36,.38'),
    dome,
    fields(u, { from: -75, to: 75, y: -0.38, near: '#56703a', far: '#7c7a46', wet: '#a9806a', haze: '#a98873' }),
  );

  // Dusk: a lamp in his window, a lamp by the gate, and what passes on the road.
  const window = [glow([HOME[0] - 0.8, 1.05, HOME[2] + 1.35], 0.8, '#ffc46e'), glow([HOME[0] + 0.2, 0.9, HOME[2] + 1.7], 2.4, '#ff9f4d')],
    pass = [glow([0, 0.85, ROAD], 1.1, '#fff0cc'), glow([0, 0.6, ROAD], 3.4, '#ffc987')];
  const ways = high ? 46 : 28,
    long = Array.from({ length: ways }, (_, i) => {
      const p = LANE.getPoint(0.03 + (i / (ways - 1)) * 0.95);
      return glow([p.x, 0.12, p.z], 0.3, '#ffc873');
    });
  const short = Array.from({ length: 18 }, (_, i) => {
    const p = STRAIGHT.getPoint(i / 17);
    return glow([p.x, 0.14, p.z], 0.26, '#a9c4dd');
  });
  const rings = Array.from({ length: 4 }, () => {
    const x = new THREE.Mesh(
      new THREE.TorusGeometry(1, 0.012, 6, 64),
      new THREE.MeshBasicMaterial({ color: '#ffd9a0', transparent: true, opacity: 0, depthWrite: false }),
    );
    x.rotation.x = Math.PI / 2;
    x.position.set(-2.6, 0.05, ROAD + 0.6);
    x.visible = false;
    group.add(x);
    return x;
  });

  let light = 0,
    loud = 0,
    shown = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'imran', at: [0, 0, 0], turn: 4, pose: 'stand' },
      { id: 'ma', who: 'shashuri', at: [GATE[0] - 0.1, 0.01, GATE[2] - 0.28], turn: 6, pose: 'stand' },
    ],
    light: { sun: '#ffbd86', sunAt: [-3, 1.5, 1.8], sunPower: 2.4, sky: '#8ea3bd', ground: '#76654f', fill: 0.95 },
    shots: {
      wide: { target: [0.2, 1.05, -0.4], dir: [0.34, 0.12, 1], radius: 1.5, fov: 48, tall: [0.1, 1.05, -0.2] },
      hero: { target: [0.02, 1.0, 0], dir: [0.26, 0.02, 1], radius: 0.86, fov: 42 },
      face: { target: [0, 1.46, 0.05], dir: [0.42, 0.02, 1], radius: 0.24, fov: 34 },
      road: { target: [-0.9, 1.15, -2.2], dir: [0.36, 0.09, 1], radius: 1.9, fov: 54 },
      ways: { target: [2.5, 0, -2], dir: [-0.12, 1.15, 1], radius: 6.4, fov: 52 },
      home: { target: [GATE[0] - 0.05, 1.12, GATE[2] - 0.3], dir: [-0.3, 0.04, 1], radius: 0.92, fov: 44 },
    },
    marks: { road: [-2.6, 0.7, ROAD + 0.6], home: [GATE[0], 1.2, GATE[2] - 0.2], feet: [0, 0.012, 0.2] },
    pull: 0.5,
    update(t, dt, moving, _stretch, s, still) {
      const go = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        out = 1 - u.uDim.value,
        on = (id: string) => (s.glow.includes(id) ? 1 : 0);
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      light = go(light, on('light'), 2);
      loud = go(loud, on('horn'), 3);
      shown = go(shown, on('both'), 1.2);
      // Slow and soft on purpose: it slides by, it never flashes.
      const q = still ? 0.36 : (t * 0.09) % 1,
        x = -20 + q * 40;
      pass.forEach((g, i) => {
        g.position.x = x;
        g.material.opacity = light * Math.sin(Math.PI * q) * (i ? 0.3 : 0.75) * out;
      });
      window.forEach((g, i) => {
        g.material.opacity = (i ? 0.2 : 0.55) * (moving ? 0.96 + 0.04 * Math.sin(t * 1.3) : 1) * out;
      });
      long.forEach((g, i) => {
        g.material.opacity = 0.85 * smooth(0, 1, THREE.MathUtils.clamp(shown * 2.4 - (i / ways) * 1.4, 0, 1)) * out;
      });
      short.forEach((g) => {
        g.material.opacity = 0.6 * shown * out;
      });
      rings.forEach((g, i) => {
        const p = (t * 0.22 + i / rings.length) % 1;
        g.visible = loud > 0.02;
        g.scale.setScalar(0.3 + p * 4.6);
        (g.material as THREE.MeshBasicMaterial).opacity = Math.sin(Math.PI * p) * 0.4 * loud * out;
      });
    },
  };
};
