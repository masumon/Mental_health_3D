import * as THREE from 'three';
import { Kit, hut, mix, palm, placeMaterial, seeded, smooth, tree, grass, type P3 } from '../kit';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

/** A raised path between rice fields, early in the morning. Whoever is here is walking. */
export const aal: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(52),
    SPAN = 40,
    DOWN = -0.42;
  const dome = sky(u, { top: '#86b3c2', low: '#f3dcae', glow: '#ffc47a', sun: new THREE.Vector3(-0.7, 0.24, 1), cloud: 0.85 });
  const right = fields(u, { from: -75, to: -1.1, y: DOWN, near: '#5f9038', far: '#93a044', wet: '#b9a877', haze: '#e3cfa0' }),
    left = fields(u, { from: 1.7, to: 75, y: DOWN, near: '#699a3c', far: '#9ba348', wet: '#bfa974', haze: '#e6cd9a' });
  // One stretch of path that repeats, with grass and dew on both edges.
  const k = new Kit(high),
    rows: P3[][] = [],
    n = 56;
  const at = (z: number, q: number): P3 => [
    0.3 + q * 1.42,
    (Math.abs(q) < 0.5 ? -0.012 - 0.02 * q * q : -0.02 - 0.44 * smooth(0.5, 1, Math.abs(q))) +
      0.008 * Math.sin((z / SPAN) * Math.PI * 34) * Math.cos(q * 6),
    z,
  ];
  for (let i = 0; i <= n; i++)
    rows.push([1, 0.8, 0.62, 0.46, 0.2, 0, -0.2, -0.46, -0.62, -0.8, -1].map((q) => at(-SPAN / 2 + (i / n) * SPAN, q)));
  k.sheet(
    rows,
    (p) => mix(Math.sin(p.z * 3.1 + p.x * 4) > 0.2 ? '#b8976b' : '#ac8b60', '#6f8f40', smooth(0.42, 0.66, Math.abs(p.x - 0.3) / 1.42)),
    { of: 'earth' },
  );
  for (let i = 0; i < (high ? 620 : 260); i++) {
    const s = r() < 0.5 ? -1 : 1,
      q = s * (0.5 + r() * 0.42),
      z = (r() - 0.5) * SPAN,
      [x, y] = at(z, q),
      h = 0.07 + r() * 0.17;
    grass(k, [x, y - 0.01, z], h * 1.1, r, ['#7a9d45', '#93b055', '#66883c', '#b3bf6a'][i % 4]!, '#b3bf6a', 5);
  }
  // Rice in rows on both sides, close enough to brush a hand; a plot or two is left open so the water shows.
  const step = high ? 0.27 : 0.5;
  for (const s of [-1, 1])
    for (let row = 0; row < (high ? 6 : 4); row++)
      for (let z = -SPAN / 2 + 0.1; z < SPAN / 2; z += step) {
        if (Math.sin(z * 0.47 + s * 1.9) > 0.82) continue;
        const x = (s > 0 ? 1.78 : -1.2) + s * row * 0.27 + (r() - 0.5) * 0.07;
        grass(
          k,
          [x, DOWN - 0.01, z + (r() - 0.5) * 0.08],
          (high ? 0.4 : 0.46) + r() * 0.14,
          r,
          row % 2 ? '#6d9c3a' : '#7fae44',
          '#c3cf6a',
          4,
        );
      }
  const path = new THREE.InstancedMesh(k.merge(), placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }), 3);
  path.receiveShadow = true;
  const g = new Kit(high),
    put = (d0: number, d1: number): P3 => {
      const s = r() < 0.5 ? -1 : 1;
      return [0.3 + s * (d0 + (d1 - d0) * r() ** 1.3), DOWN, (r() - 0.5) * SPAN];
    };
  for (let i = 0; i < (high ? 9 : 5); i++) palm(g, put(7, 28), 5 + r() * 3, r);
  for (let i = 0; i < (high ? 11 : 6); i++) tree(g, put(8, 30), 3.4 + r() * 2.6, r);
  // People at work far out: bent over the seedlings, each under a mathal.
  for (const [x, z, c] of [
    [-9.5, -6, '#b4574a'],
    [-10.4, -5.1, '#d9d0b4'],
    [11, 4, '#4f7f9a'],
    [12.1, 4.8, '#c99a45'],
    [-13, 12, '#d9d0b4'],
  ] as const) {
    g.pipe(
      [
        [x, DOWN, z],
        [x + 0.03, DOWN + 0.42, z],
        [x + 0.02, DOWN + 0.78, z + 0.05],
      ],
      0.11,
      '#5d6f77',
      6,
    ).pipe(
      [
        [x + 0.02, DOWN + 0.76, z + 0.05],
        [x + 0.2, DOWN + 0.98, z + 0.1],
        [x + 0.46, DOWN + 0.94, z + 0.14],
      ],
      0.14,
      c,
      8,
    );
    g.pipe(
      [
        [x + 0.42, DOWN + 0.92, z + 0.24],
        [x + 0.5, DOWN + 0.6, z + 0.24],
        [x + 0.6, DOWN + 0.3, z + 0.2],
      ],
      0.04,
      '#7d5337',
      6,
    ).ball(0.1, '#7d5337', { at: [x + 0.6, DOWN + 0.96, z + 0.16] });
    g.turned(
      [
        [0.29, 0],
        [0.16, 0.07],
        [0.03, 0.16],
        [0, 0.17],
      ],
      '#c9a867',
      { at: [x + 0.62, DOWN + 1.0, z + 0.16], turn: [0, 0, -24], of: 'straw' },
    );
  }
  for (let i = 0; i < 3; i++) hut(g, put(12, 24), r() * 360, r() < 0.5 ? '#a9b0ae' : '#b0705a', r);
  const mat = placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }),
    base = mat.onBeforeCompile;
  mat.onBeforeCompile = (s, x) => {
    base.call(mat, s, x);
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      'outgoingLight = mix(outgoingLight, vec3(.72,.58,.36), smoothstep(7., 50., vViewPosition.z) * .82);\n#include <opaque_fragment>',
    );
  };
  mat.customProgramCacheKey = () => 'place-far-path';
  const trees = new THREE.InstancedMesh(g.merge(), mat, 3);
  for (let i = 0; i < 3; i++) {
    const M = new THREE.Matrix4().makeTranslation(0, 0, (i - 1) * SPAN);
    path.setMatrixAt(i, M);
    trees.setMatrixAt(i, M);
  }
  path.frustumCulled = trees.frustumCulled = false;
  group.add(dome, right, left, path, trees);
  let slide = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'rahima', at: [0, 0, 0], turn: 0, pose: 'stroll' },
      { id: 'near', who: 'shiuli', at: [0.62, 0, 0.12], turn: 0, pose: 'stroll' },
    ],
    light: { sun: '#ffd9a2', sunAt: [-2.4, 2.2, 3.2], sunPower: 4.2, sky: '#d3e0de', ground: '#8f8a52', fill: 1.0 },
    shots: {
      wide: { target: [0.32, 0.95, 0.05], dir: [0.42, 0.1, 1], radius: 1.05, fov: 46 },
      side: { target: [0.3, 0.98, 0.1], dir: [-1, 0.12, 0.5], radius: 0.95, fov: 48 },
      face: { target: [0.02, 1.42, 0.06], dir: [-0.4, 0.02, 1], radius: 0.28, fov: 36 },
      feet: { target: [0.26, 0.22, 0.12], dir: [-0.55, 0.3, 1], radius: 0.42, fov: 42 },
      away: { target: [0.32, 0.9, 0.4], dir: [0.18, 0.2, -1], radius: 1.5, fov: 50 },
    },
    marks: { near: [0.62, 1.2, 0.1], feet: [0, 0.012, 0.1] },
    update(t, dt, moving) {
      if (moving) slide = (slide + dt * 0.5) % SPAN;
      path.position.z = trees.position.z = -slide;
      for (const f of [right, left]) (f.material as THREE.ShaderMaterial).uniforms.uSlide!.value = slide;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
    },
  };
};
