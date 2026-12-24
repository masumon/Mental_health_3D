import * as THREE from 'three';
import { Kit, blob, board, grass, mix, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { softDot } from './ghor';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

/** The brick ring round the old rain tree, where the loud ones always sit. People sit on its edge and look outwards. */
const C: P3 = [1.75, 0, 2.5],
  R = 1.22;
const seat = (deg: number): { at: P3; turn: number } => {
  const a = deg * THREE.MathUtils.DEG2RAD;
  return { at: [C[0] + R * Math.sin(a), 0, C[2] + R * Math.cos(a)], turn: deg };
};

/** A school field in the last light of a winter afternoon. A name is called out in the wrong way, and it sticks like scraps of paper. */
export const maath: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(27),
    k = new Kit(high),
    m = new Kit(high).of('metal');

  // Trodden ground, bare in the middle, grass where nobody runs.
  const yard: P3[][] = [];
  for (let i = 0; i <= 44; i++)
    yard.push(
      Array.from({ length: 45 }, (_, j) => {
        const x = -11 + j * 0.5,
          z = -11 + i * 0.5;
        return [x, -0.006 + 0.012 * Math.sin(x * 1.3) * Math.sin(z * 1.1) * smooth(1.2, 3, Math.hypot(x, z)), z] as P3;
      }).reverse(),
    );
  const bare = (x: number, z: number) =>
    smooth(5.4, 2.6, Math.hypot(x * 0.8, z + 1)) * (0.75 + 0.25 * Math.sin(x * 2.3) * Math.sin(z * 1.9));
  k.sheet(yard, (p) => mix('#83924f', '#b49a72', bare(p.x, p.z)), { of: 'earth' });
  for (let i = 0; i < (high ? 320 : 130); i++) {
    const a = r() * 6.283,
      d = 2.2 + r() * 8,
      x = Math.sin(a) * d,
      z = Math.cos(a) * d;
    if (bare(x, z) > 0.35 || Math.hypot(x - C[0], z - C[2]) < 1.6) continue;
    grass(k, [x, 0, z], 0.05 + r() * 0.1, r, '#74853f', '#a39a55');
  }

  // The ring, the trunk and a wide crown that throws moving shade.
  const seg = high ? 96 : 56,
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
        return [C[0] + Math.sin(a) * rad, y, C[2] + Math.cos(a) * rad] as P3;
      }).reverse(),
    );
  k.sheet(
    ring,
    (p) =>
      p.y > 0.357
        ? mix('#c9bda6', '#b1a48c', 0.5 + 0.5 * Math.sin(p.x * 23 + p.z * 17))
        : mix('#a5573f', '#8b4934', 0.5 + 0.5 * Math.sin(p.x * 31 + p.z * 29)),
    { of: 'plaster' },
  );
  k.add(new THREE.CircleGeometry(R - 0.2, 32).rotateX(-Math.PI / 2), '#86684a', { at: [C[0], 0.345, C[2]], of: 'earth' });
  k.pipe(
    [
      [C[0] + 0.02, 0.2, C[2]],
      [C[0] - 0.08, 1.2, C[2] - 0.04],
      [C[0] + 0.1, 2.3, C[2] + 0.06],
      [C[0], 3.4, C[2]],
    ],
    0.2,
    (p) => mix('#75654f', '#594b3b', 0.5 + 0.5 * Math.sin(p.y * 24 + p.x * 19)),
    22,
  );
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9 + 0.2,
      L = 1.8 + r() * 0.9;
    k.pipe(
      [
        [C[0], 2.7, C[2]],
        [C[0] + Math.cos(a) * L * 0.5, 3.4, C[2] + Math.sin(a) * L * 0.5],
        [C[0] + Math.cos(a) * L, 3.8 + r() * 0.3, C[2] + Math.sin(a) * L],
      ],
      0.055,
      '#68594a',
      8,
    );
  }
  for (let i = 0; i < (high ? 46 : 26); i++) {
    const a = i * 2.39996,
      d = 0.4 + 2.7 * Math.sqrt(i / (high ? 46 : 26));
    k.add(blob(0.52 + r() * 0.28, 2), (_, q) => mix('#3f6033', '#8a9a4a', 0.5 + 0.5 * q.y), {
      at: [C[0] + Math.cos(a) * d, 4.25 - 0.07 * d * d + r() * 0.3, C[2] + Math.sin(a) * d],
      scale: [1, 0.55, 1],
      of: 'leaf',
    });
  }
  // School bags thrown on the ring, a cricket bat, a ball.
  const bag = (at: P3, turn: number, col: string, low: string) => {
    k.soft([0.3, 0.36, 0.14], 0.05, col, { at: [at[0], at[1] + 0.18, at[2]], turn: [-8, turn, 0] }).soft([0.22, 0.17, 0.06], 0.025, low, {
      at: [at[0] + 0.09 * Math.sin((turn * Math.PI) / 180), at[1] + 0.12, at[2] + 0.09 * Math.cos((turn * Math.PI) / 180)],
      turn: [-8, turn, 0],
    });
  };
  const s1 = seat(-240),
    s2 = seat(-62);
  bag([s1.at[0], 0.41, s1.at[2]], -240, '#3f5f7a', '#4f7391');
  bag([s2.at[0], 0.41, s2.at[2]], -62, '#7a4a3f', '#94604f');
  k.box([0.105, 0.56, 0.035], '#d9bd8a', { at: [C[0] - 1.0, 0.32, C[2] - 1.12], turn: [16, -145, 6] })
    .rod([C[0] - 0.95, 0.58, C[2] - 1.04], [C[0] - 0.9, 0.86, C[2] - 0.97], 0.017, '#3c4a5a')
    .ball(0.036, '#b83a2c', { at: [0.62, 0.036, 0.95] });

  // The school: one long low building with a veranda, tin roof, green doors.
  const Z = -9.2,
    W = 15.5,
    x0 = -1.2;
  k.box([W, 0.35, 3.4], '#b3a48c', { at: [x0, 0.175, Z + 0.4], of: 'plaster' }).box(
    [W, 3, 0.16],
    (p) => mix(p.y < 1.25 ? '#5f8f7a' : '#eadfbf', p.y < 1.25 ? '#4d7a67' : '#d8caa4', 0.5 + 0.5 * Math.sin(p.x * 1.7 + p.y * 2)),
    { at: [x0, 1.85, Z], of: 'plaster' },
  );
  for (let i = 0; i < 8; i++) {
    const x = x0 - W / 2 + 0.95 + i * 1.94;
    k.rod([x - 0.9, 0.35, Z + 1.9], [x - 0.9, 3.05, Z + 1.9], 0.085, '#f0e7cf');
    if (i % 2)
      k.box([0.95, 2.05, 0.05], '#3f6f62', { at: [x, 1.38, Z + 0.1] }).box([0.03, 2.05, 0.07], '#2f564b', { at: [x, 1.38, Z + 0.1] });
    else {
      k.box([1.1, 1.05, 0.05], '#33434a', { at: [x, 1.85, Z + 0.09] });
      for (let q = 0; q < 7; q++) k.rod([x - 0.48 + q * 0.16, 1.33, Z + 0.13], [x - 0.48 + q * 0.16, 2.37, Z + 0.13], 0.012, '#c9c4b2');
    }
  }
  k.sheet(
    [
      [0, 3.95, Z - 0.6],
      [0, 3.02, Z + 2.25],
    ].map(([, y, z]) => Array.from({ length: 125 }, (_, j) => [x0 - W / 2 - 0.3 + (j / 124) * (W + 0.6), y! + 0.028 * (j % 2), z!] as P3)),
    (p) => mix('#a25442', '#7f4337', 0.5 + 0.5 * Math.sin(p.x * 3.1)),
    { of: 'metal' },
  );
  // Bamboo goalposts, and the flag on its pole.
  for (const x of [-7.1, -4.7]) k.rod([x, 0, 2.4 + (x + 7.1) * 0.35], [x, 1.9, 2.4 + (x + 7.1) * 0.35], 0.035, '#b99f63');
  k.rod([-7.1, 1.88, 2.4], [-4.7, 1.88, 3.24], 0.03, '#b99f63');
  m.rod([-3.5, 0, -5.2], [-3.5, 5.6, -5.2], 0.035, '#d9ddd8', 0.022);
  k.box([0.8, 0.22, 0.8], '#c7bba4', { at: [-3.5, 0.11, -5.2], of: 'plaster' });
  for (const [x, z, h] of [
    [-8.6, -6.4, 5.8],
    [8.2, -7.4, 6.4],
    [9.2, 0.6, 6],
    [-9.6, 4.2, 5.4],
    [6.6, 8.6, 6],
  ] as const)
    tree(k, [x, 0, z], h, r, 3);
  const body = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.09, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0 }));
  for (const x of [body, metal]) {
    x.castShadow = x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }
  const sign = board('উচ্চ বিদ্যালয়', 2.4, 0.42, '#f3ead2', '#3f6f62', u);
  sign.position.set(x0, 3.3, Z + 2.34);
  group.add(sign);
  const dome = sky(u, { top: '#6d9ec6', low: '#f1d9b4', glow: '#ffcf8a', sun: new THREE.Vector3(-0.85, 0.32, 0.45), cloud: 0.8 }),
    land = fields(u, { from: -75, to: 75, y: -0.05, near: '#8b9550', far: '#b0a463', wet: '#cfc09b', haze: '#ead9bb' });
  group.add(dome, land);

  const cloth = (w: number, h: number, nx: number, paint: (x: number, y: number) => THREE.Color) => {
    const g = new THREE.PlaneGeometry(w, h, nx, 6).translate(w / 2, 0, 0),
      at = g.attributes.position!,
      col: number[] = [];
    for (let i = 0; i < at.count; i++) {
      const c = paint(at.getX(i), at.getY(i));
      col.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    return g;
  };
  const flagShape = cloth(1.0, 0.6, high ? 40 : 24, (x, y) => new THREE.Color(Math.hypot(x - 0.45, y) < 0.2 ? '#d8232f' : '#0f6a4c')),
    still0 = Float32Array.from(flagShape.attributes.position!.array),
    flag = new THREE.Mesh(flagShape, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide }));
  flag.position.set(-3.48, 5.2, -5.2);
  flag.frustumCulled = false;
  group.add(flag);

  // What they call him: scraps of torn paper that fly up and hang about him, and drop when someone stands beside him.
  const n = high ? 84 : 46,
    scraps = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.075, 0.05, 1, 1),
      new THREE.MeshStandardMaterial({ map: scrawl(), roughness: 1, side: THREE.DoubleSide, transparent: true, alphaTest: 0.4 }),
      n,
    ),
    o = new THREE.Object3D();
  const bits = Array.from({ length: n }, () => ({
    a: r() * 6.283,
    d: 0.34 + r() * 0.42,
    y: 0.35 + r() * 1.35,
    v: 0.12 + r() * 0.2,
    s: r() * 6.28,
    late: r() * 0.4,
    gx: (r() - 0.5) * 2.4,
    gz: (r() - 0.5) * 1.8,
  }));
  scraps.castShadow = true;
  scraps.frustumCulled = false;
  group.add(scraps);
  // The small red light of a recording, and a kite that somebody flies over the village.
  const rec = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: softDot(), color: '#ff4a38', transparent: true, opacity: 0, depthWrite: false }),
  );
  rec.renderOrder = 8;
  group.add(rec);
  const kite = new THREE.Group(),
    kk = new Kit(high);
  kk.sheet(
    [
      [
        [0, 0.42, 0],
        [0, 0.42, 0],
      ],
      [
        [-0.36, 0, 0.03],
        [0.36, 0, 0.03],
      ],
      [
        [0, -0.42, 0],
        [0, -0.42, 0],
      ],
    ],
    (p) => (p.x < 0 ? new THREE.Color('#d8432f') : new THREE.Color('#f0c24a')),
  ).rod([0, 0.42, 0.01], [0, -0.42, 0.01], 0.006, '#7a5a3a');
  for (let i = 0; i < 6; i++)
    kk.box([0.1, 0.05, 0.004], i % 2 ? '#3f8f7c' : '#d8432f', { at: [0.05 * Math.sin(i), -0.52 - i * 0.12, 0], turn: [0, 0, i * 25] });
  const kiteMesh = new THREE.Mesh(kk.merge(), placeMaterial(u, { grain: 0, side: THREE.DoubleSide }));
  kiteMesh.frustumCulled = false;
  kite.add(kiteMesh);
  group.add(kite);
  const line = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 1, 0)]),
    new THREE.LineBasicMaterial({ color: '#f3ead6', transparent: true, opacity: 0.45 }),
  );
  line.frustumCulled = false;
  group.add(line);

  const by = seat(-145),
    two = seat(-108),
    three = seat(-182);
  let film = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'arko', at: [0, 0, 0], turn: 8, pose: 'standing' },
      // He sits with the phone held up; the other two lean in to see.
      { id: 'by', who: 'shihab', at: by.at, turn: by.turn, pose: 'phone' },
      { id: 'two', who: 'nayeem', at: two.at, turn: two.turn, pose: 'gaze' },
      { id: 'three', who: 'labib', at: three.at, turn: three.turn, pose: 'toLeft', extra: true },
      { id: 'near', who: 'himel', at: [0.62, 0, -0.04], turn: 6, pose: 'stayRight' },
      { id: 'teacher', who: 'arif', at: [-0.74, 0, 0.3], turn: 52, pose: 'hearLeft' },
    ],
    light: { sun: '#ffdca6', sunAt: [-3.6, 2.6, 2.2], sunPower: 4.2, sky: '#c9d8e6', ground: '#a48c66', fill: 1.05 },
    shots: {
      wide: { target: [0.62, 1.02, 0.85], dir: [-1, 0.14, 0.2], radius: 1.45, fov: 50, tall: [0.5, 1.05, 0.75] },
      front: { target: [0.12, 1.06, 0], dir: [-0.32, 0.06, 1], radius: 1.12, fov: 46, tall: [0.06, 1.08, 0] },
      face: { target: [0, 1.42, 0.05], dir: [-0.42, 0.01, 1], radius: 0.26, fov: 34 },
      boys: { target: [1.1, 0.95, 1.6], dir: [-0.65, 0.1, -0.86], radius: 0.8, fov: 58, tall: [1.05, 0.95, 1.55] },
      film: { target: [by.at[0] - 0.05, 0.95, by.at[2] - 0.1], dir: [-0.6, 0.06, -1], radius: 0.34, fov: 40 },
      pair: { target: [0.31, 1.12, 0], dir: [-0.18, 0.05, 1], radius: 0.72, fov: 42 },
      near: { target: [0.62, 1.44, 0], dir: [-0.5, 0.01, 1], radius: 0.28, fov: 36 },
      teacher: { target: [-0.36, 1.18, 0.12], dir: [0.42, 0.05, 1], radius: 0.68, fov: 42 },
      feet: { target: [0.02, 0.22, 0.25], dir: [-0.35, 0.6, 1], radius: 0.62, fov: 44 },
      sky: { target: [-1.4, 2.7, -3.5], dir: [0.32, -0.12, 1], radius: 2.6, fov: 54 },
    },
    marks: {
      hotphone: [by.at[0] - 0.09, 0.84, by.at[2] - 0.3],
      feet: [0, 0.012, 0.3],
      near: [0.62, 1.24, 0.12],
      kite: [-2.6, 4.9, -6],
      paper: [0, 1.0, 0.3],
    },
    update(t, dt, moving, stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.85 * u.uDim.value,
        clock = moving ? t : 1;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      bits.forEach((b, i) => {
        const q = THREE.MathUtils.clamp((stretch * 1.25 - b.late) / (1 - b.late), 0, 1),
          e = q * q * (3 - 2 * q),
          a = b.a + clock * b.v,
          d = b.d * (1.25 - 0.35 * stretch);
        o.position.set(
          b.gx * (1 - e) + Math.sin(a) * d * e,
          0.008 + 0.0004 * i * (1 - e) + (b.y + 0.05 * Math.sin(clock * 0.9 + b.s)) * e,
          0.1 + b.gz * (1 - e) + Math.cos(a) * d * e,
        );
        o.rotation.set(
          (-Math.PI / 2) * (1 - e) + 0.9 * Math.sin(clock * 0.7 + b.s) * e,
          a * e,
          b.s + 0.6 * Math.sin(clock * 0.5 + b.s) * e,
          'YXZ',
        );
        o.scale.setScalar(0.9 + 0.4 * e);
        o.updateMatrix();
        scraps.setMatrixAt(i, o.matrix);
      });
      scraps.instanceMatrix.needsUpdate = true;
      film = to(film, s.glow.includes('hotphone') ? 1 : 0, 3);
      rec.position.set(by.at[0] - 0.14, 0.93, by.at[2] - 0.32);
      rec.scale.setScalar(0.07);
      rec.material.opacity = film * dim * (0.6 + 0.35 * Math.sin(clock * 2.4));
      rec.visible = film > 0.02;
      const wind = flagShape.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < wind.count; i++) {
        const x = still0[i * 3]!,
          y = still0[i * 3 + 1]!;
        wind.setXYZ(i, x * 0.96, y - 0.1 * x * x + 0.03 * x * Math.sin(clock * 1.7 - x * 4), 0.13 * x * Math.sin(clock * 2.6 - x * 6.5));
      }
      wind.needsUpdate = true;
      flagShape.computeVertexNormals();
      kite.position.set(-2.6 + 0.7 * Math.sin(clock * 0.31), 4.9 + 0.35 * Math.sin(clock * 0.53), -6 + 0.3 * Math.cos(clock * 0.4));
      kite.rotation.set(-0.35, 0.25 * Math.sin(clock * 0.6), 0.35 * Math.sin(clock * 0.8));
      const p = line.geometry.attributes.position as THREE.BufferAttribute;
      p.setXYZ(0, kite.position.x, kite.position.y, kite.position.z);
      p.setXYZ(1, -6.4, 1.2, -13);
      p.needsUpdate = true;
      (line.material as THREE.LineBasicMaterial).opacity = 0.45 * dim;
    },
  };
};

/** Torn paper with a few hard strokes on it. No word can be read. */
function scrawl() {
  const c = document.createElement('canvas');
  c.width = 96;
  c.height = 64;
  const g = c.getContext('2d')!,
    r = seeded(4);
  g.fillStyle = '#f4ecd8';
  g.beginPath();
  g.moveTo(4, 9);
  for (let x = 12; x < 92; x += 9) g.lineTo(x, 4 + r() * 8);
  for (let y = 12; y < 60; y += 9) g.lineTo(86 + r() * 8, y);
  for (let x = 86; x > 6; x -= 9) g.lineTo(x, 54 + r() * 7);
  for (let y = 52; y > 8; y -= 9) g.lineTo(3 + r() * 7, y);
  g.closePath();
  g.fill();
  g.strokeStyle = '#7d2f28';
  g.lineWidth = 3.4;
  g.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    g.beginPath();
    g.moveTo(18 + i * 13, 20 + r() * 8);
    g.lineTo(24 + i * 13 + r() * 8, 44 - r() * 8);
    g.stroke();
  }
  g.beginPath();
  g.moveTo(16, 21);
  g.lineTo(80, 18);
  g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
