import * as THREE from 'three';
import { Kit, mix, placeMaterial, seeded, smooth, type P3 } from '../kit';
import { softDot } from './ghor';
import type { PlaceMaker } from './types';

/** The hall runs away behind her along -z. She stands at the origin and faces the camera. */
const HALF = 1.95,
  FRONT = 2.6,
  END = -10.4,
  H = 3.3,
  BAY = 1.3,
  ROWS = 6,
  ROW = 0.42;
/** The card drawers on one side, the reading stand on the other, and how far off the book can drift. */
const DRAWERS: P3 = [-1.02, 0, -0.62],
  STAND: P3 = [0.78, 0, 0.02];
const NEAR = new THREE.Vector3(STAND[0], 1.1, STAND[2] + 0.02),
  FAR = new THREE.Vector3(1.0, 2.25, -6.6);
const WOOD = '#6b4a34',
  DARK = '#4c3427',
  BRASS = '#c9a75c';

/**
 * The library inside her head. Nothing in it is ever lost: with stress in it the lamps flicker, slips of paper whirl
 * and the book she wants drifts out of reach; when it settles, the slips lie down and the book comes to her hand.
 */
export const boighor: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(57),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  const long = FRONT - END,
    mid = (FRONT + END) / 2;

  // Floor of worn boards, a red runner, a vaulted ceiling, and the far wall with a round window.
  k.of('wood');
  for (let i = 0; i < 13; i++)
    k.box(
      [0.288, 0.03, long],
      (p) =>
        mix(i % 2 ? '#7d5a3e' : '#87643f', '#5f432f', 0.5 + 0.5 * Math.sin(p.z * 2.1 + i * 2.3)).lerp(
          new THREE.Color('#e0a865'),
          0.18 * smooth(1.3, 0, Math.abs(p.x)),
        ),
      { at: [-1.8 + i * 0.3, -0.015, mid] },
    );
  k.of('cloth').add(
    new THREE.PlaneGeometry(0.96, long, 16, 90).rotateX(-Math.PI / 2),
    (p) =>
      Math.abs(p.x) > 0.4 ? new THREE.Color('#c9a25d') : mix('#8c3f35', '#a5523f', 0.5 + 0.5 * Math.sin(p.z * 6) * Math.cos(p.x * 18)),
    { at: [0, 0.004, mid] },
  );
  k.of('plaster').add(
    new THREE.CylinderGeometry(HALF + 0.35, HALF + 0.35, long, 28, 12, true, -Math.PI / 2, Math.PI).rotateX(-Math.PI / 2),
    (p) => mix('#d8bd8c', '#a98a62', 0.5 + 0.5 * Math.sin(p.z * 1.6 + p.x)),
    { at: [0, H - 0.75, mid], scale: [1, 0.42, 1] },
  );
  k.add(new THREE.RingGeometry(0.62, 2.9, 40, 6), (p) => mix('#c7a877', '#8d6f50', smooth(0.7, 2.4, Math.hypot(p.x, p.y))), {
    at: [0, 1.95, END],
  });
  k.of('wood')
    .ring(0.62, 0.05, WOOD, { at: [0, 1.95, END + 0.02] })
    .box([1.24, 0.04, 0.04], WOOD, { at: [0, 1.95, END + 0.02] })
    .box([0.04, 1.24, 0.04], WOOD, { at: [0, 1.95, END + 0.02] });

  // Shelves on both sides, bay after bay.
  const bays = Math.floor((1.4 - END) / BAY),
    rowY = (j: number) => 0.16 + j * ROW;
  for (const s of [-1, 1]) {
    k.box([0.03, H - 0.7, 1.4 - END], '#5a3f2e', { at: [s * (HALF + 0.17), (H - 0.7) / 2, (1.4 + END) / 2] });
    for (let i = 0; i <= bays; i++)
      k.box([0.34, H - 0.6, 0.055], (p) => mix(WOOD, DARK, smooth(0.6, 0, p.y)), { at: [s * HALF, (H - 0.6) / 2, 1.4 - i * BAY] }).box(
        [0.38, 0.09, 0.1],
        WOOD,
        { at: [s * HALF, H - 0.6, 1.4 - i * BAY] },
      );
    for (let j = 0; j <= ROWS; j++) k.box([0.32, 0.028, 1.4 - END], '#77543a', { at: [s * HALF, rowY(j) - 0.014, (1.4 + END) / 2] });
  }
  // A ladder that leans on the left.
  for (const z of [-2.28, -1.92]) k.rod([-1.28, 0, z], [-1.74, 2.7, z], 0.02, '#94693f');
  for (let i = 1; i < 9; i++) {
    const f = i / 9;
    k.rod([-1.28 - 0.46 * f, 2.7 * f, -2.28], [-1.28 - 0.46 * f, 2.7 * f, -1.92], 0.013, '#a67a4b');
  }

  // The card drawers: the part of the library that knows where each book stands.
  const [cx, , cz] = DRAWERS,
    dw = 0.17,
    dh = 0.15;
  k.box([0.76, 1.02, 0.4], '#5c3f2c', { at: [cx, 0.53, cz - 0.02] })
    .soft([0.84, 0.045, 0.48], 0.012, WOOD, { at: [cx, 1.06, cz] })
    .box([0.8, 0.07, 0.44], DARK, { at: [cx, 0.035, cz] });
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 6; j++) {
      if (i === 2 && j === 4) continue;
      const at: P3 = [cx - 0.27 + i * 0.18, 0.155 + j * 0.16, cz + 0.186];
      k.soft([dw, dh, 0.02], 0.006, (i + j) % 3 ? '#8a6242' : '#93694a', { at }).box([0.075, 0.034, 0.004], '#efe3c4', {
        at: [at[0], at[1] + 0.028, at[2] + 0.012],
      });
      m.ball(0.011, BRASS, { at: [at[0], at[1] - 0.028, at[2] + 0.018] });
    }
  // The tray where the slips come to rest.
  k.box([0.3, 0.012, 0.22], '#7a5236', { at: [cx - 0.1, 1.09, cz + 0.02] });
  for (const s of [-1, 1])
    k.box([0.012, 0.045, 0.22], '#7a5236', { at: [cx - 0.1 + s * 0.15, 1.107, cz + 0.02] }).box([0.3, 0.045, 0.012], '#7a5236', {
      at: [cx - 0.1, 1.107, cz + 0.02 + s * 0.11],
    });

  // The reading stand.
  k.turned(
    [
      [0, 0],
      [0.17, 0],
      [0.16, 0.03],
      [0.05, 0.07],
      [0.035, 0.2],
      [0.045, 0.5],
      [0.032, 0.8],
      [0.06, 0.93],
      [0, 0.94],
    ],
    WOOD,
    { at: STAND },
  )
    .soft([0.42, 0.028, 0.32], 0.008, '#8a6242', { at: [STAND[0], 0.99, STAND[2]], turn: [24, 0, 0] })
    .box([0.42, 0.03, 0.02], WOOD, { at: [STAND[0], 0.945, STAND[2] + 0.155], turn: [24, 0, 0] });

  // Hanging lamps down the middle of the hall.
  const lamps = Array.from({ length: high ? 5 : 4 }, (_, i) => -1.5 - i * 1.95);
  for (const z of lamps)
    m.rod([0, 2.52, z], [0, H - 0.1, z], 0.008, BRASS).turned(
      [
        [0.02, 0.1],
        [0.05, 0.09],
        [0.13, 0.02],
        [0.14, 0],
        [0.13, 0.005],
        [0.045, 0.075],
      ],
      '#a9803f',
      { at: [0, 2.44, z] },
    );

  const hall = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.08, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.35, metalness: 0.5, grain: 0, side: THREE.DoubleSide }));
  for (const x of [hall, metal]) {
    x.castShadow = x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }

  // The books. One shape many times over, each with its own size, lean and colour; every row is full.
  const one = new Kit(high).of('cloth');
  one.box([1, 1, 1], '#ffffff');
  const cols = ['#8e4536', '#3f6b66', '#b08a45', '#5a5c7a', '#7a8a55', '#a8643f', '#d2bd8c', '#6a3f4a'],
    spots: THREE.Matrix4[] = [],
    tint: THREE.Color[] = [],
    v = new THREE.Vector3(),
    q = new THREE.Quaternion(),
    e = new THREE.Euler(),
    sc = new THREE.Vector3();
  for (const s of [-1, 1])
    for (let i = 0; i < bays; i++)
      for (let j = 0; j < ROWS; j++) {
        let z = 1.4 - i * BAY - 0.05;
        const stop = 1.4 - (i + 1) * BAY + 0.09;
        while (z > stop) {
          const w = (high ? 0.045 : 0.08) + r() * (high ? 0.04 : 0.05),
            h = 0.24 + r() * 0.12,
            d = 0.18 + r() * 0.05;
          e.set(r() > 0.9 ? 0.14 : 0, 0, 0);
          spots.push(new THREE.Matrix4().compose(v.set(s * (HALF - 0.03), rowY(j) + h / 2, z - w / 2), q.setFromEuler(e), sc.set(d, h, w)));
          tint.push(new THREE.Color(cols[Math.floor(r() * cols.length)]!).offsetHSL(0, 0, (r() - 0.5) * 0.08));
          z -= w + 0.004 + (r() > 0.93 ? 0.05 : 0);
        }
      }
  const books = new THREE.InstancedMesh(one.merge(), placeMaterial(u, { grain: 0.06 }), spots.length);
  spots.forEach((x, i) => {
    books.setMatrixAt(i, x);
    books.setColorAt(i, tint[i]!);
  });
  books.receiveShadow = true;
  books.frustumCulled = false;
  group.add(books);

  // One drawer that slides open when the hall is quiet.
  const dk = new Kit(high).of('wood');
  dk.soft([dw, dh, 0.02], 0.006, '#a87848', { at: [0, 0, 0] })
    .box([0.075, 0.034, 0.004], '#fff3d2', { at: [0, 0.028, 0.012] })
    .box([dw - 0.02, 0.012, 0.3], '#7a5236', { at: [0, -0.06, -0.15] });
  for (const s of [-1, 1]) dk.box([0.01, 0.1, 0.3], '#7a5236', { at: [s * (dw / 2 - 0.012), -0.01, -0.15] });
  for (let i = 0; i < 9; i++)
    dk.of('plain').box([dw - 0.04, 0.095, 0.004], i % 3 ? '#f1e6c9' : '#e3d2a8', {
      at: [0, 0.004 + 0.006 * (i % 2), -0.04 - i * 0.024],
      turn: [-9, 0, 0],
    });
  const drawer = new THREE.Mesh(dk.merge(), placeMaterial(u, { grain: 0.05 }));
  drawer.castShadow = true;
  drawer.position.set(cx + 0.09, 0.155 + 4 * 0.16, cz + 0.186);
  group.add(drawer);

  // The book she is looking for, open, with light in its pages.
  const bk = new Kit(high).of('cloth');
  for (const s of [-1, 1]) {
    bk.box([0.17, 0.012, 0.24], '#a5472f', { at: [s * 0.086, 0, 0], turn: [0, 0, s * 7] });
    for (let i = 0; i < 4; i++)
      bk.of('plain').soft([0.155, 0.007, 0.225], 0.003, i % 2 ? '#fff4d6' : '#f2e2ba', {
        at: [s * (0.082 - i * 0.002), 0.014 + i * 0.0065, 0],
        turn: [0, 0, s * (7 - i)],
      });
    for (let i = 0; i < 6; i++)
      bk.box([0.105 - (i % 3) * 0.018, 0.002, 0.006], '#8a7350', {
        at: [s * 0.084, 0.0425 + 0.0004 * i, -0.075 + i * 0.028],
        turn: [0, 0, s * 4],
      });
  }
  const book = new THREE.Group(),
    leaves = new THREE.Mesh(bk.merge(), placeMaterial(u, { grain: 0.02, emissive: new THREE.Color('#ffcf7a'), emissiveIntensity: 0.22 }));
  leaves.castShadow = true;
  book.add(leaves);
  group.add(book);

  // Slips of paper: every small task of the day.
  const N = high ? 44 : 24,
    sl = new Kit(high).of('plain');
  sl.box([0.105, 0.002, 0.075], '#fbf1d7')
    .box([0.07, 0.0026, 0.005], '#5a6a6c', { at: [-0.006, 0, -0.016] })
    .box([0.055, 0.0026, 0.005], '#5a6a6c', { at: [-0.014, 0, 0.004] });
  const slips = new THREE.InstancedMesh(sl.merge(), placeMaterial(u, { grain: 0.02, side: THREE.DoubleSide }), N);
  slips.frustumCulled = false;
  group.add(slips);
  const way = Array.from({ length: N }, () => ({
    a: r() * Math.PI * 2,
    d: 0.5 + r() * 0.72,
    y: 0.62 + r() * 1.35,
    w: 0.7 + r() * 0.8,
    x: r() * 6,
    z: r() * 6,
  }));
  const m4 = new THREE.Matrix4(),
    rest = new THREE.Vector3(),
    fly = new THREE.Vector3(),
    lie = new THREE.Quaternion(),
    spin = new THREE.Quaternion(),
    unit = new THREE.Vector3(1, 1, 1);

  // Lights: a halo at each lamp, daylight in the round window, the glow of the book and of the drawer.
  const dot = softDot(),
    glow = (at: P3, size: number, color: string, opacity: number) => {
      const s = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: dot, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      s.position.set(...at);
      s.scale.setScalar(size);
      group.add(s);
      return s;
    };
  const halos = lamps.map((z, i) => glow([0, 2.42, z], 1.5, i % 2 ? '#ffc476' : '#ffd08c', 0.7)),
    bulbs = lamps.map((z) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 10), new THREE.MeshBasicMaterial({ color: '#ffe3ac' }));
      b.position.set(0, 2.44, z);
      group.add(b);
      return b;
    });
  const pane = new THREE.Mesh(new THREE.CircleGeometry(0.62, 32), new THREE.MeshBasicMaterial({ color: '#ffe9bf' }));
  pane.position.set(0, 1.95, END - 0.02);
  group.add(pane);
  const day = glow([0, 1.95, END + 0.3], 3.4, '#ffdf9f', 0.7),
    aura = glow([0, 0, 0], 0.7, '#ffc866', 0.7),
    card = glow([cx + 0.09, 0.84, cz + 0.32], 0.5, '#ffc866', 0);

  // Dust that drifts in the light.
  const motes = high ? 90 : 36,
    mp = new Float32Array(motes * 3);
  for (let i = 0; i < motes; i++) {
    mp[i * 3] = (r() - 0.5) * 2.8;
    mp[i * 3 + 1] = 0.3 + r() * 2.2;
    mp[i * 3 + 2] = 1.0 - r() * 7;
  }
  const mg = new THREE.BufferGeometry();
  mg.setAttribute('position', new THREE.BufferAttribute(mp, 3));
  const dust = new THREE.Points(
    mg,
    new THREE.PointsMaterial({ size: 0.014, map: dot, color: '#ffe2ae', transparent: true, opacity: 0.5, depthWrite: false }),
  );
  dust.frustumCulled = false;
  group.add(dust);

  let near = -1,
    lit = 0;
  return {
    group,
    hero: 'hero',
    cast: [{ id: 'hero', who: 'jamila', at: [0, 0, 0], turn: 4, pose: 'wonder' }],
    light: { sun: '#ffd9a0', sunAt: [-1.4, 3.0, 3.0], sunPower: 2.5, sky: '#c9b594', ground: '#7a5638', fill: 1.25, air: 0.7 },
    shots: {
      wide: { target: [0, 1.16, -0.1], tall: [0, 1.16, 0], dir: [0.03, 0.08, 1], radius: 1.14, fov: 52 },
      hall: { target: [0, 1.62, -1.6], dir: [0.02, 0.05, 1], radius: 1.7, fov: 58 },
      face: { target: [0, 1.38, 0.05], dir: [-0.34, 0.02, 1], radius: 0.28, fov: 36 },
      book: { target: [0.62, 1.16, 0.04], dir: [0.1, 0.42, 1], radius: 0.36, fov: 40 },
      reach: { target: [0.42, 1.5, -0.4], tall: [0.34, 1.5, -0.4], dir: [-0.12, -0.02, 1], radius: 0.86, fov: 50 },
      drawers: { target: [-0.92, 0.88, -0.42], dir: [0.3, 0.22, 1], radius: 0.4, fov: 40 },
      slips: { target: [0, 1.34, 0], dir: [0.42, 0.18, 1], radius: 0.72, fov: 46 },
    },
    marks: {
      book: [NEAR.x, NEAR.y + 0.02, NEAR.z],
      drawer: [cx + 0.09, 0.82, cz + 0.26],
      tray: [cx - 0.1, 1.14, cz + 0.04],
      lamp: [0, 2.44, lamps[0]!],
      shelf: [1.72, 1.5, -0.6],
      'hot-head': [0, 1.48, 0.03],
    },
    update(t, dt, moving, stretch, s, still) {
      const live = moving && !still,
        ease = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt));
      const T = still ? 2.4 : t;
      near = near < 0 ? 1 - stretch : ease(near, 1 - stretch, 1.4);
      const calm = THREE.MathUtils.smoothstep(near, 0.55, 1),
        noise = 1 - near;
      // Lamps: steady when quiet; with stress each one falters in its own rhythm. Slow enough not to flash.
      halos.forEach((h, i) => {
        const f = 1 - noise * (0.42 + 0.3 * Math.sin(T * (1.3 + i * 0.23) + i * 2.1) * Math.sin(T * 0.7 + i));
        h.material.opacity = 0.72 * f;
        h.scale.setScalar(1.2 + 0.35 * f);
        bulbs[i]!.material.color.set('#ffe3ac').multiplyScalar(0.45 + 0.55 * f);
      });
      day.material.opacity = 0.35 + 0.4 * near;
      // The book drifts between the far end of the hall and her hand.
      const c = THREE.MathUtils.smoothstep(near, 0.15, 0.95);
      book.position.lerpVectors(FAR, NEAR, c);
      book.position.y += 0.35 * Math.sin(Math.PI * c) + (live ? 0.02 * (1 - calm) * Math.sin(t * 1.1) : 0);
      book.rotation.set(THREE.MathUtils.lerp(0.75, 0.42, c), (1 - c) * 0.3 * Math.sin(T * 0.6), (1 - c) * 0.18 * Math.sin(T * 0.8));
      aura.position.copy(book.position);
      aura.position.z += 0.05;
      aura.scale.setScalar(0.62 + 0.9 * (1 - c));
      aura.material.opacity = 0.42 + 0.3 * (1 - c) + (s.glow.includes('book') ? 0.25 : 0);
      // The right drawer opens once it is quiet, or when the lesson points at it.
      lit = ease(lit, s.glow.includes('drawer') ? 1 : 0.6 * calm, 2);
      drawer.position.z = cz + 0.186 + 0.15 * lit;
      card.material.opacity = 0.6 * lit;
      // Slips: in a neat pile in the tray, or round her one by one as the stress climbs.
      way.forEach((o, i) => {
        const up = THREE.MathUtils.smoothstep(noise * 1.25 - (i / N) * 0.45, 0.02, 0.5),
          a = o.a + (still ? 1.1 : t) * 0.42 * o.w,
          x = Math.sin(a) * o.d,
          z = Math.cos(a) * o.d;
        // Those in front pass below the face.
        const front = smooth(0.1, 0.45, z) * smooth(0.62, 0.2, Math.abs(x));
        fly.set(x, o.y - front * Math.max(0, o.y - 1.02) + 0.05 * Math.sin(T * o.w + o.x), z);
        rest.set(cx - 0.1 + 0.012 * Math.sin(i * 2.3), 1.1 + i * 0.0021, cz + 0.02 + 0.012 * Math.cos(i * 1.7));
        spin.setFromEuler(e.set(o.x + 0.6 * T * o.w, a, o.z + 0.35 * T));
        lie.setFromEuler(e.set(0, 0.2 * Math.sin(i * 1.9), 0));
        slips.setMatrixAt(i, m4.compose(rest.lerp(fly, up), lie.slerp(spin, up), unit));
      });
      slips.instanceMatrix.needsUpdate = true;
      dust.position.y = 0.04 * Math.sin(T * 0.25);
      dust.position.x = 0.05 * Math.sin(T * 0.17);
    },
  };
};
