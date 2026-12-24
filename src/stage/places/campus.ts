import * as THREE from 'three';
import { Kit, board, crown as leafy, mix, placeMaterial, seeded, smooth, tree, grass, type P3 } from '../kit';
import { fields, sky } from './outside';
import { radio } from './radio';
import type { PlaceMaker } from './types';

const PALE = '#d9cbb3',
  STONE = '#c3b7a2';
/** The seat is a ring of brick around the tree; people sit on its edge and look outwards. */
const R = 1.5;
const seat = (deg: number): { at: P3; turn: number } => {
  const a = deg * THREE.MathUtils.DEG2RAD;
  return { at: [R * Math.sin(a), 0, R * Math.cos(a) - R], turn: deg };
};

/** A university yard at noon: a krishnachura in flower, a ring of brick to sit on, a red building with deep arches. */
export const campus: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(33),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  // The ring people sit on, earth inside it, and the tree.
  const seg = high ? 120 : 72,
    ring: P3[][] = [];
  for (const [rad, y] of [
    [R + 0.17, 0],
    [R + 0.17, 0.355],
    [R + 0.21, 0.36],
    [R + 0.21, 0.395],
    [R + 0.19, 0.408],
    [R - 0.2, 0.41],
    [R - 0.22, 0.33],
  ] as const)
    ring.push(
      Array.from({ length: seg + 1 }, (_, i) => {
        const a = (i / seg) * Math.PI * 2;
        return [Math.sin(a) * rad, y, Math.cos(a) * rad - R] as P3;
      }).reverse(),
    );
  k.sheet(
    ring,
    (p) =>
      p.y > 0.357
        ? mix(STONE, '#ab9d86', 0.5 + 0.5 * Math.sin(Math.atan2(p.x, p.z + R) * 24))
        : mix('#a5533d', '#8a4632', 0.5 + 0.5 * Math.sin(Math.atan2(p.x, p.z + R) * 40)),
    { of: 'plaster' },
  );
  // Courses drawn as shallow lines, so the brick can be felt as well as seen.
  for (let i = 1; i < 5; i++)
    k.add(new THREE.TorusGeometry(R + 0.17, 0.004, 4, seg).rotateX(Math.PI / 2), PALE, { at: [0, i * 0.072, -R] });
  for (let row = 0; row < 5; row++)
    for (let i = 0; i < 40; i++) {
      const a = ((i + (row % 2) * 0.5) / 40) * Math.PI * 2;
      if (Math.cos(a) < -0.2) continue;
      k.box([0.007, 0.066, 0.006], PALE, {
        at: [Math.sin(a) * (R + 0.172), row * 0.072 + 0.036, Math.cos(a) * (R + 0.172) - R],
        turn: [0, (a * 180) / Math.PI, 0],
      });
    }
  k.add(
    new THREE.CircleGeometry(R - 0.2, 40).rotateX(-Math.PI / 2),
    (p) => mix('#8b6b49', '#6e7d40', 0.5 + 0.5 * Math.sin(p.x * 9) * Math.sin(p.z * 8)),
    { at: [0, 0.345, -R], of: 'earth' },
  );
  k.pipe(
    [
      [0.02, 0.2, -R],
      [-0.05, 1.1, -R - 0.03],
      [0.1, 2.1, -R + 0.05],
      [0.02, 3.1, -R],
    ],
    0.17,
    (p) => mix('#7b6a57', '#5f5142', 0.5 + 0.5 * Math.sin(p.y * 26 + Math.atan2(p.x, p.z + R) * 5)),
    24,
  );
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9 + 0.3,
      L = 1.7 + r() * 1.1,
      y = 2.5 + (i % 3) * 0.3;
    k.pipe(
      [
        [0.04, y, -R],
        [Math.cos(a) * L * 0.5, y + 0.65, -R + Math.sin(a) * L * 0.5],
        [Math.cos(a) * L, y + 0.95 + r() * 0.3, -R + Math.sin(a) * L],
      ],
      0.05,
      '#6d5d4c',
      8,
    );
  }
  // The crown is wide and flat: feathery leaves with the red lying among them, down to the rim.
  const leaves: number[] = [],
    shades: number[] = [],
    up = new THREE.Vector3(),
    side = new THREE.Vector3(),
    out = new THREE.Vector3(),
    tint = new THREE.Color();
  const puff = (at: P3, s: number, hue: [string, string], red: number, n: number) => {
    leafy(k, at, [s * 1.05, s * 0.5, s * 1.05], high ? 70 : 34, s * (high ? 0.3 : 0.44), r, hue[0], hue[1]);
    for (let i = 0; i < n; i++) {
      const y = 1 - (2 * (i + 0.5)) / n,
        a = i * 2.39996,
        q = Math.sqrt(1 - y * y);
      out.set(Math.cos(a) * q, y * 0.5, Math.sin(a) * q);
      side.set(-Math.sin(a), (r() - 0.5) * 0.8, Math.cos(a)).normalize();
      up.copy(out)
        .setY(out.y + (r() - 0.65) * 0.7)
        .normalize();
      const flower = r() < red,
        L = flower ? 0.085 + r() * 0.05 : 0.17 + r() * 0.13,
        w = flower ? 0.055 : 0.042,
        k0 = s * (0.72 + r() * 0.26),
        b = [at[0] + out.x * k0, at[1] + out.y * k0, at[2] + out.z * k0];
      const pt = (l: number, d: number) => [b[0]! + up.x * l + side.x * d, b[1]! + up.y * l + side.y * d, b[2]! + up.z * l + side.z * d];
      const [p0, p1, p2, p3] = [pt(-L * 0.25, 0), pt(L * 0.4, w), pt(L, 0), pt(L * 0.4, -w)];
      leaves.push(...p0!, ...p1!, ...p2!, ...p0!, ...p2!, ...p3!);
      tint
        .set(flower ? (r() < 0.5 ? '#d63a22' : '#ee5f33') : r() < 0.5 ? '#6f9a46' : '#4f7d3c')
        .multiplyScalar(0.72 + 0.28 * smooth(-0.5, 0.5, out.y));
      for (let q2 = 0; q2 < 6; q2++) shades.push(tint.r, tint.g, tint.b);
    }
  };
  const crown = high ? 64 : 36;
  for (let i = 0; i < crown; i++) {
    const a = i * 2.39996,
      d = 0.35 + 3.3 * Math.sqrt((i + 0.5) / crown),
      y = 3.72 - 0.085 * d * d + r() * 0.34;
    puff(
      [Math.cos(a) * d, y, -R + Math.sin(a) * d],
      (high ? 0.46 : 0.58) + r() * 0.2,
      ['#3f6636', '#6d9145'],
      i % 3 === 0 ? 0.85 : 0.6,
      high ? 80 : 52,
    );
  }
  const foliage = new THREE.BufferGeometry();
  foliage.setAttribute('position', new THREE.Float32BufferAttribute(leaves, 3));
  foliage.setAttribute('color', new THREE.Float32BufferAttribute(shades, 3));
  foliage.computeVertexNormals();
  k.add(foliage, null);
  // Fallen flowers under the tree and on the ledge.
  for (let i = 0; i < (high ? 170 : 80); i++) {
    const a = r() * 6.283,
      d = 1.75 + Math.abs(r() + r() - 1) * 3,
      on = i % 9 === 0 && Math.cos(a) > -0.3;
    const at: P3 = on ? [Math.sin(a) * (R - 0.02), 0.416, Math.cos(a) * (R - 0.02) - R] : [Math.sin(a) * d, 0.004, Math.cos(a) * d - R];
    if (on && Math.abs(a > Math.PI ? a - 6.283 : a) < 0.22) continue;
    k.add(new THREE.CircleGeometry(0.018 + r() * 0.012, 5).rotateX(-Math.PI / 2), r() < 0.8 ? '#cf4327' : '#e9853f', {
      at,
      turn: [r() * 20 - 10, r() * 360, 0],
      scale: [1, 1, 0.62],
    });
  }
  // What lies beside her: a cold steel bottle, a notebook, one whole flower.
  const by = seat(-15.5),
    nx = by.at[0],
    nz = by.at[2];
  m.turned(
    [
      [0, 0],
      [0.034, 0],
      [0.036, 0.006],
      [0.036, 0.17],
      [0.03, 0.19],
      [0.02, 0.2],
      [0.02, 0.21],
      [0.023, 0.212],
      [0.023, 0.245],
      [0, 0.248],
    ],
    (p) => (p.y > 0.205 ? new THREE.Color('#2f5f74') : mix('#b9c4c4', '#dfe7e6', 0.5 + 0.5 * Math.sin(Math.atan2(p.x, p.z) * 3))),
    { at: [nx - 0.03, 0.41, nz + 0.05] },
  );
  for (let i = 0; i < 26; i++) {
    const a = r() * 6.283;
    m.ball(0.0012 + r() * 0.0012, '#eef6f6', {
      at: [nx - 0.03 + Math.sin(a) * 0.0362, 0.43 + r() * 0.14, nz + 0.05 + Math.cos(a) * 0.0362],
    });
  }
  k.soft([0.15, 0.014, 0.21], 0.004, '#2f6f72', { at: [nx - 0.17, 0.418, nz + 0.0], turn: [0, -34, 0] })
    .box([0.144, 0.01, 0.2], '#efe8d8', { at: [nx - 0.17, 0.43, nz + 0.0], turn: [0, -31, 0] })
    .soft([0.15, 0.006, 0.21], 0.003, '#c98f3a', { at: [nx - 0.17, 0.437, nz + 0.0], turn: [0, -31, 0] });
  const petal = (a: number): P3[][] =>
    [0, 0.4, 0.75, 1].map((t) =>
      [-1, 0, 1].map((s) => {
        const w = [0.004, 0.012, 0.022, 0.008][[0, 0.4, 0.75, 1].indexOf(t)]! * s,
          d = 0.006 + t * 0.042;
        return [
          Math.cos(a) * d - Math.sin(a) * w,
          0.006 + 0.016 * Math.sin(t * 2.6) - Math.abs(s) * 0.002,
          Math.sin(a) * d + Math.cos(a) * w,
        ] as P3;
      }),
    );
  for (let i = 0; i < 5; i++)
    k.sheet(
      petal((i / 5) * 6.283),
      i === 0 ? (p) => (Math.sin(p.x * 900) > 0.2 ? new THREE.Color('#f0d9a8') : new THREE.Color('#dd5a30')) : '#d8452a',
      { at: [nx + 0.085, 0.411, nz + 0.1] },
    );
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9;
    k.rod([nx + 0.085, 0.418, nz + 0.1], [nx + 0.085 + Math.cos(a) * 0.022, 0.447, nz + 0.1 + Math.sin(a) * 0.022], 0.0009, '#b3301e');
  }
  // Paving, worn grass, a path to the arches.
  const yard: P3[][] = [];
  for (let i = 0; i <= 40; i++)
    yard.push(
      Array.from({ length: 41 }, (_, j) => {
        const x = -10 + j * 0.5,
          z = -10 + i * 0.5;
        return [x, -0.006 + 0.01 * Math.sin(x * 1.3) * Math.sin(z * 1.1) * (Math.hypot(x, z + R) > 3.6 ? 1 : 0), z] as P3;
      }).reverse(),
    );
  k.sheet(
    yard,
    (p) => {
      const d = Math.hypot(p.x, p.z + R),
        pave = d < 3.9 || Math.abs(p.x + 0.6) < 1.1;
      return pave
        ? mix('#b9a78c', '#a8957a', 0.5 + 0.5 * Math.sin(p.x * 7) * Math.sin(p.z * 7))
        : mix('#7d9150', '#98a35c', 0.5 + 0.5 * Math.sin(p.x * 2.1) * Math.sin(p.z * 1.7));
    },
    { of: 'earth' },
  );
  for (let i = 1; i < 6; i++)
    k.add(new THREE.TorusGeometry(R + 0.25 + i * 0.38, 0.0045, 3, 90).rotateX(Math.PI / 2), '#8f7d64', { at: [0, 0.004, -R] });
  for (let i = 0; i < (high ? 260 : 110); i++) {
    const a = r() * 6.283,
      d = 4.1 + r() * 6,
      x = Math.sin(a) * d,
      z = Math.cos(a) * d - R;
    if (Math.abs(x + 0.6) < 1.2) continue;
    const h = 0.05 + r() * 0.1;
    grass(k, [x, 0, z], h * 1.15, r, '#6f8a42', '#8c9c50');
  }

  // The building behind: brick, a pale plinth and cornice, arches with cool shade inside.
  const hall = (z: number, turn: number, x0: number, n: number) => {
    const g = new Kit(high),
      W = 2.5,
      H = 3.4;
    for (let floor = 0; floor < 2; floor++)
      for (let i = 0; i < n; i++) {
        const x = (i - (n - 1) / 2) * W,
          y = floor * H,
          shape = new THREE.Shape(),
          hole = new THREE.Path(),
          w = 0.82,
          top = 1.75;
        shape
          .moveTo(-W / 2, 0)
          .lineTo(W / 2, 0)
          .lineTo(W / 2, H)
          .lineTo(-W / 2, H)
          .closePath();
        // A pointed arch, as in the old halls of the city.
        hole.moveTo(-w, 0.16);
        hole.lineTo(-w, top);
        hole.quadraticCurveTo(-w * 0.92, top + 0.72, 0, top + 1.02);
        hole.quadraticCurveTo(w * 0.92, top + 0.72, w, top);
        hole.lineTo(w, 0.16);
        hole.closePath();
        shape.holes.push(hole);
        const wall = new THREE.ShapeGeometry(shape, high ? 10 : 6);
        g.add(wall, () => new THREE.Color('#a24f39'), { at: [x, y, 0], of: 'brick' });
        const edge = Array.from({ length: 25 }, (_, q) => {
          const t = q / 24,
            p = hole.getPoint(0.06 + t * 0.86);
          return p;
        });
        g.sheet([edge.map((p) => [x + p.x, y + p.y, 0.0] as P3), edge.map((p) => [x + p.x, y + p.y, -0.34] as P3)], '#8f4a38');
        g.sheet(
          [
            edge.map((p) => [x + p.x * 1.0, y + p.y, 0.02] as P3),
            edge.map((p) => [x + p.x * 1.1, y + (p.y - 1.2) * 1.045 + 1.2, 0.02] as P3),
          ],
          '#dccfb8',
        );
        g.box([0.3, H, 0.16], '#97482f', { at: [x - W / 2, y + H / 2, 0.06], of: 'brick' });
        if (floor) {
          for (let q = 0; q < 9; q++) g.box([0.05, 0.62, 0.05], '#dccfb8', { at: [x - 0.72 + q * 0.18, y + 0.47, -0.1] });
          g.box([1.64, 0.07, 0.12], '#dccfb8', { at: [x, y + 0.8, -0.1] });
        }
        g.box([0.9, 2.1, 0.06], '#4f6f66', { at: [x, y + 1.05, -2.1] });
      }
    g.box([n * W, 2 * H, 0.1], (p) => mix('#8d7a66', '#6f6154', smooth(-3, 3, p.y)), { at: [0, H, -2.2] });
    g.box([n * W, 0.12, 2.4], '#b5a48c', { at: [0, H, -1.1] });
    for (const [y, d, h] of [
      [0.08, 0.5, 0.16],
      [H - 0.05, 0.3, 0.2],
      [2 * H, 0.46, 0.26],
    ] as const)
      g.box([n * W + 0.3, h, d], '#dccfb8', { at: [0, y, 0.06] });
    for (let i = 0; i <= n; i++)
      g.box([0.34, 0.5, 0.34], '#a24f39', { at: [(i - n / 2) * W, 2 * H + 0.38, 0.06] }).ball(0.17, '#dccfb8', {
        at: [(i - n / 2) * W, 2 * H + 0.76, 0.06],
      });
    k.add(g.merge(), null, { at: [x0, 0, z], turn: [0, turn, 0] });
  };
  hall(-10.4, 0, -0.6, high ? 9 : 7);
  hall(13.5, 180, 2, high ? 9 : 7);
  const body = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.1, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.22, metalness: 0.55, grain: 0 }));
  for (const x of [body, metal]) {
    x.castShadow = x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }
  const sign = board('কেন্দ্রীয় পাঠাগার', 2.6, 0.42, '#f1e6cf', '#3f5f58', u);
  sign.position.set(-0.6, 3.36, -10.2);
  group.add(sign);

  // The man with jhalmuri: a tin on a strap, jars, lemons, paper cones.
  const j = new Kit(high),
    jx = -1.42,
    jz = 1.42;
  j.rod([-0.19, 0, -0.13], [0.17, 0.72, 0.11], 0.012, '#8a6a45')
    .rod([0.19, 0, -0.13], [-0.17, 0.72, 0.11], 0.012, '#8a6a45')
    .rod([-0.17, 0, 0.13], [0.17, 0.72, -0.11], 0.012, '#8a6a45')
    .rod([0.17, 0, 0.13], [-0.17, 0.72, -0.11], 0.012, '#8a6a45');
  j.turned(
    [
      [0, 0],
      [0.24, 0],
      [0.27, 0.05],
      [0.262, 0.055],
      [0.235, 0.012],
      [0, 0.012],
    ],
    '#b9a06a',
    { at: [0, 0.72, 0] },
  );
  j.turned(
    [
      [0, 0],
      [0.1, 0],
      [0.1, 0.24],
      [0.085, 0.26],
      [0, 0.262],
    ],
    (p) => mix('#4d8a86', '#cfd8d2', 0.5 + 0.5 * Math.sign(Math.sin(p.y * 60))),
    { at: [0.06, 0.735, 0.07] },
  );
  for (const [x, z, c] of [
    [-0.12, 0.1, '#c98f3a'],
    [-0.17, 0.0, '#b14a35'],
    [-0.1, -0.09, '#6f8a42'],
  ] as const)
    j.turned(
      [
        [0, 0],
        [0.036, 0],
        [0.038, 0.075],
        [0.03, 0.085],
        [0, 0.087],
      ],
      c,
      { at: [x, 0.735, z] },
    );
  for (let i = 0; i < 5; i++)
    j.ball(0.022, i < 3 ? '#a7b84c' : '#c4452f', { at: [0.02 + (i % 3) * 0.05, 0.755, -0.13 - Math.floor(i / 3) * 0.045] });
  for (let i = 0; i < 4; i++)
    j.add(new THREE.ConeGeometry(0.028, 0.1, 10, 1, true), '#e6dcc4', { at: [-0.02, 0.78 + i * 0.016, 0.0], turn: [180, 0, 0] });
  const cart = new THREE.Mesh(j.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide }));
  cart.position.set(jx, 0, jz);
  cart.rotation.y = 2.4;
  cart.castShadow = true;
  group.add(cart);

  // The seller's small radio, left on the ledge. Its rings of sound are only drawn when the lesson speaks of it.
  const rs = seat(-37),
    set = radio(u, high);
  set.group.position.set(rs.at[0], 0.41, rs.at[2] - 0.02);
  set.group.rotation.y = (-22 * Math.PI) / 180;
  group.add(set.group);

  const far = new Kit(high);
  for (const [x, z, h] of [
    [-7.5, -5.5, 6],
    [6.8, -6.2, 5.2],
    [8.5, 2.6, 6.4],
    [-9, 3.5, 5.6],
    [-6.4, 9.5, 5.8],
    [7, 9.8, 5],
  ] as const)
    tree(far, [x, 0, z], h, r, 3);
  // A clipped hedge of rangan, dense and a little uneven, with a few red heads in it.
  for (let i = 0; i < 26; i++) {
    const x = (i < 13 ? -1 : 1) * (2.2 + (i % 13) * 0.62) - 0.6,
      z = -9.4 + r() * 0.08,
      h = 0.31 + r() * 0.03;
    far.soft([0.66, 0.5, 0.42], 0.12, '#2c4224', { at: [x, 0.25, z] });
    leafy(far, [x, h, z], [0.42, 0.33, 0.29], high ? 80 : 30, high ? 0.085 : 0.13, r, '#4f7a3a', '#a3b75a');
    if (i % 3 === 0)
      for (let q = 0; q < 3; q++) far.ball(0.035, '#d6452f', { at: [x + (r() - 0.5) * 0.4, h + 0.2 + r() * 0.1, z + 0.18 + r() * 0.08] });
  }
  const trees = new THREE.Mesh(far.merge(), placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }));
  trees.frustumCulled = false;
  const dome = sky(u, { top: '#5f9cc2', low: '#d6e2dc', glow: '#ffe9c0', sun: new THREE.Vector3(-0.5, 0.8, 0.35), cloud: 1 });
  const land = fields(u, { from: -75, to: 75, y: -0.05, near: '#768b4a', far: '#93a067', wet: '#b7ad8c', haze: '#cfdad2' });
  group.add(trees, dome, land);

  // Petals that let go now and then.
  const n = high ? 26 : 12,
    fall = new THREE.InstancedMesh(
      new THREE.CircleGeometry(0.02, 5).scale(1, 0.62, 1),
      placeMaterial(u, { color: '#d8482b', side: THREE.DoubleSide, vertexColors: false, grain: 0 }),
      n,
    );
  const drops = Array.from({ length: n }, () => ({
      x: (r() - 0.5) * 5,
      z: -R + (r() - 0.35) * 4.6,
      o: r() * 14,
      v: 0.24 + r() * 0.16,
      s: r() * 9,
    })),
    o = new THREE.Object3D();
  fall.frustumCulled = false;
  group.add(fall);

  // Glass that nobody else sees. It thickens as the world moves off.
  const glass = new THREE.Mesh(
    shell(),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: { uOn: { value: 0 }, uT: { value: 0 }, uDim: u.uDim },
      vertexShader:
        'varying vec2 vU; varying vec3 vN, vV; void main(){ vU = uv; vec4 p = modelViewMatrix * vec4(position, 1.); vN = normalMatrix * normal; vV = -p.xyz; gl_Position = projectionMatrix * p; }',
      fragmentShader: `uniform float uOn, uT, uDim; varying vec2 vU; varying vec3 vN, vV;
      float h(float x){ return fract(sin(x * 91.7) * 4375.5); }
      void main(){
        float f = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.4);
        float a = vU.x * 26. + vU.y * 2.2, b = mix(h(floor(a)), h(floor(a) + 1.), smoothstep(0., 1., fract(a)));
        float shine = pow(smoothstep(.55, 1., b), 2.) * (.75 + .25 * sin(uT * .3 + vU.x * 9.));
        float mist = .10 + .05 * sin(vU.x * 17. + vU.y * 5. + uT * .2);
        float rim = smoothstep(.985, 1., vU.y) * .5;
        float al = (mist + shine * .26 + f * .5 + rim) * uOn * (1. - uDim) * smoothstep(0., .06, vU.y);
        gl_FragColor = vec4(mix(vec3(.80, .88, .90), vec3(1.), shine), al);
      }`,
    }),
  );
  glass.renderOrder = 16;
  group.add(glass);

  const near = seat(25),
    beside = seat(49);
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'nabila', at: [0, 0, 0], turn: 0, pose: 'absent' },
      { id: 'near', who: 'tithi', at: near.at, turn: near.turn, pose: 'toRight' },
      { id: 'beside', who: 'rafi', at: beside.at, turn: beside.turn, pose: 'toRight', extra: true },
      { id: 'friend', who: 'shiuli', at: [1.18, 0, 0.98], turn: 226, pose: 'stand' },
      { id: 'seller', who: 'chacha', at: [jx - 0.12, 0, jz + 0.42], turn: 146, pose: 'wonder' },
      { id: 'far', who: 'rakib', at: [-2.6, 0, -4.6], turn: 70, pose: 'standing', extra: true },
      { id: 'farther', who: 'mitu', at: [-1.95, 0, -4.4], turn: 250, pose: 'wonder', extra: true },
    ],
    light: { sun: '#fff0d2', sunAt: [-1.7, 4.2, 2.6], sunPower: 4.0, sky: '#cfe2ea', ground: '#a08a68', fill: 1.0 },
    shots: {
      wide: { target: [0.2, 1.05, 0.2], dir: [-0.28, 0.13, 1], radius: 1.45, fov: 46, tall: [0.16, 1.12, 0] },
      group: { target: [0.42, 0.95, 0.15], dir: [-0.42, 0.07, 1], radius: 0.78, fov: 46, tall: [0.3, 0.95, 0.1] },
      glass: { target: [0.2, 0.98, 0.1], dir: [-0.62, 0.06, 1], radius: 0.62, fov: 44, tall: [0.1, 0.98, 0.1] },
      face: { target: [0.0, 1.12, 0.06], dir: [-0.34, 0.02, 1], radius: 0.24, fov: 34 },
      hand: { target: [-0.03, 0.98, 0.2], dir: [0.62, 0.12, 1], radius: 0.3, fov: 38 },
      eyes: { target: [0.72, 1.08, 0.42], dir: [-1, 0.03, -0.12], radius: 0.42, fov: 60 },
      above: { target: [0.12, 0.72, 0.12], dir: [-0.16, 1.5, -0.62], radius: 0.82, fov: 50 },
      feet: { target: [0, 0.2, 0.36], dir: [-0.35, 0.42, 1], radius: 0.34, fov: 42 },
      things: { target: [-0.14, 0.56, 0.2], dir: [-0.3, 0.42, 1], radius: 0.5, fov: 44, tall: [-0.1, 0.56, 0.2] },
      touch: { target: [0.16, 0.62, 0.2], dir: [-0.2, 0.34, 1], radius: 0.74, fov: 46, tall: [0.03, 0.5, 0.2] },
      pair: { target: [0.3, 0.92, 0.04], dir: [-0.24, 0.06, 1], radius: 0.56, fov: 46 },
      near: { target: [near.at[0], 1.12, near.at[2] + 0.05], dir: [-0.5, 0.03, 1], radius: 0.26, fov: 36 },
      radio: { target: [rs.at[0] + 0.02, 0.55, rs.at[2]], dir: [-0.26, 0.14, 1], radius: 0.24, fov: 40 },
      seller: { target: [jx - 0.08, 1.33, jz + 0.36], dir: [0.55, 0.05, -1], radius: 0.5, fov: 44 },
      tree: { target: [0, 2.35, -0.9], dir: [-0.2, -0.3, 1], radius: 1.7, fov: 54 },
    },
    marks: {
      radio: [rs.at[0], 0.52, rs.at[2] + 0.04],
      feet: [0, 0.012, 0.42],
      water: [nx - 0.03, 0.56, nz + 0.05],
      brick: [0.385, 0.26, 0.14],
      flower: [nx + 0.085, 0.43, nz + 0.1],
      friend: [near.at[0] - 0.17, 0.66, near.at[2] + 0.26],
      tree: [0.1, 3.4, -R + 0.8],
    },
    update(t, _dt, _moving, stretch, s) {
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      const g = (glass.material as THREE.ShaderMaterial).uniforms;
      g.uOn!.value = stretch;
      g.uT!.value = t;
      glass.visible = stretch > 0.01;
      set.update(t, 1 - stretch, s.glow.includes('radio'));
      drops.forEach((d, i) => {
        const y = 3.4 - ((((t * d.v + d.o) % 3.9) + 3.9) % 3.9);
        o.position.set(d.x + Math.sin(t * 0.9 + d.s) * 0.16, Math.max(y, -1), d.z + Math.cos(t * 0.7 + d.s) * 0.12);
        o.rotation.set(t * 1.3 + d.s, d.s, t * 0.9);
        o.updateMatrix();
        fall.setMatrixAt(i, o.matrix);
      });
      fall.instanceMatrix.needsUpdate = true;
    },
  };
};

/** An upright shell around one seated person, open above. */
function shell() {
  const W = 72,
    H = 12,
    pos: number[] = [],
    uv: number[] = [],
    idx: number[] = [];
  for (let i = 0; i <= H; i++)
    for (let j = 0; j <= W; j++) {
      const a = (j / W) * Math.PI * 2,
        y = (i / H) * 1.55,
        e = 1 - 0.1 * (i / H) ** 3;
      pos.push(Math.sin(a) * 0.37 * e, y, 0.16 + Math.cos(a) * 0.5 * e);
      uv.push(j / W, i / H);
    }
  for (let i = 0; i < H; i++)
    for (let j = 0; j < W; j++) {
      const a = i * (W + 1) + j;
      idx.push(a, a + 1, a + W + 1, a + 1, a + W + 2, a + W + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
