import * as THREE from 'three';
import { Kit, mix, placeMaterial, smooth, type P3 } from '../kit';
import { city } from './city';
import { sky } from './outside';
import type { PlaceMaker } from './types';

/** The long veranda of a mess: back wall, parapet, ceiling. The person washes at the origin and faces the street. */
const X0 = -4.6,
  X1 = 4.6,
  BACK = -1.15,
  EDGE = 0.72,
  H = 2.62;
const D0 = 0.36,
  D1 = 1.2,
  DH = 2.02;
const WOOD = '#6d4f38',
  STEEL = '#b9bfba';
/** The thorn runs in a ring at the height of the chest. */
const RING = new THREE.Vector3(0, 1.23, 0.05),
  WIDE = 0.37,
  GROOVES = 7;

/** Before dawn, at the tap on the veranda of a Dhaka mess. The prayer mat waits in the lit room behind. */
export const kol: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  const wallPaint = (p: THREE.Vector3) => {
    const c =
      p.y < 1.1
        ? mix('#7f9f97', '#6b877f', smooth(0.45, 0, p.y))
        : p.y < 1.13
          ? new THREE.Color('#5d766f')
          : mix('#d3cdb9', '#b7b19d', 0.5 + 0.5 * Math.sin(p.x * 1.7 + p.y * 2.9) * Math.cos(p.x * 0.8 - p.y));
    // Damp that has climbed beside the pipe, and warm light around the open door.
    c.lerp(new THREE.Color('#77806f'), 0.45 * smooth(0.55, 0, Math.abs(p.x + 1.25 + 0.12 * Math.sin(p.y * 5))) * smooth(2.4, 0.4, p.y));
    return c.lerp(new THREE.Color('#ffd08e'), 0.35 * smooth(1.1, 0.2, Math.hypot(p.x - 0.78, (p.y - 1.1) * 0.6)));
  };
  const wall = (x0: number, x1: number, y0: number, y1: number) =>
    k.add(
      new THREE.PlaneGeometry(x1 - x0, y1 - y0, Math.max(2, Math.round((x1 - x0) * 10)), Math.max(2, Math.round((y1 - y0) * 12))),
      wallPaint,
      { at: [(x0 + x1) / 2, (y0 + y1) / 2, BACK] },
    );
  k.of('plaster');
  wall(X0, D0, 0, H);
  wall(D1, X1, 0, H);
  wall(D0, D1, DH, H);
  k.of('floor').add(
    new THREE.PlaneGeometry(X1 - X0, EDGE - BACK, 90, 20).rotateX(-Math.PI / 2),
    (p) =>
      mix(
        '#8d8a80',
        '#6c6d68',
        0.35 + 0.3 * Math.sin(p.x * 3.1) * Math.sin(p.z * 4.3) + 0.4 * smooth(0.8, 0.1, Math.hypot(p.x, p.z - 0.25)),
      ),
    { at: [0, 0, (EDGE + BACK) / 2] },
  );
  k.of('plaster')
    .add(new THREE.PlaneGeometry(X1 - X0, EDGE - BACK + 0.4, 20, 4).rotateX(Math.PI / 2), '#a9a796', {
      at: [0, H, (EDGE + BACK) / 2 + 0.2],
    })
    .box([X1 - X0, 0.22, 0.1], '#a39f8c', { at: [0, H + 0.02, EDGE + 0.42] });
  // The parapet, its worn top, and the two pillars that hold the slab.
  k.box([X1 - X0, 0.84, 0.1], (p) => mix('#b8b09a', '#98937f', smooth(0.5, 0, p.y) + 0.2 * Math.sin(p.x * 6)), { at: [0, 0.42, EDGE] }).box(
    [X1 - X0, 0.035, 0.15],
    '#8f8b7b',
    { at: [0, 0.855, EDGE] },
  );
  for (const x of [-2.1, 2.35]) k.box([0.24, H, 0.24], (p) => mix('#bdb59f', '#9b9582', smooth(0.7, 0, p.y)), { at: [x, H / 2, EDGE] });

  // The wash place: tiled, set against the parapet. Its tub is open so that the hands are over a hollow.
  const tile = (p: THREE.Vector3) => {
    const n = 0.105,
      a = Math.abs(((p.x + 9) / n) % 1),
      b = Math.abs(((p.y + p.z + 9) / n) % 1);
    return a < 0.05 || b < 0.05
      ? new THREE.Color('#9aa59d')
      : mix('#e3e8df', '#c9d6d0', ((Math.floor((p.x + 9) / n) * 7 + Math.floor((p.y + p.z + 9) / n) * 3) % 5) / 5);
  };
  k.of('plain')
    .box([1.12, 0.62, 0.05], tile, { at: [0, 0.37, 0.235] })
    .box([0.05, 0.62, 0.45], tile, { at: [-0.535, 0.37, 0.45] })
    .box([0.05, 0.62, 0.45], tile, { at: [0.535, 0.37, 0.45] });
  k.soft([1.16, 0.045, 0.085], 0.012, '#dfe4da', { at: [0, 0.7, 0.24] })
    .soft([1.16, 0.045, 0.1], 0.012, '#dfe4da', { at: [0, 0.7, 0.63] })
    .soft([0.09, 0.045, 0.36], 0.012, '#dfe4da', { at: [-0.535, 0.7, 0.43] })
    .soft([0.2, 0.045, 0.36], 0.012, '#dfe4da', { at: [0.48, 0.7, 0.43] });
  k.box([1.02, 0.02, 0.38], (p) => mix('#cfd8d1', '#8f9c93', smooth(0.3, 0.02, Math.hypot(p.x, p.z - 0.43))), { at: [0, 0.52, 0.43] }).ring(
    0.03,
    0.006,
    '#6c7672',
    { at: [0.02, 0.533, 0.43], turn: [90, 0, 0] },
  );
  // The tap on its bent pipe, a little to his left, with a rag tied around the leak.
  m.pipe(
    [
      [0.03, 0.72, 0.655],
      [0.03, 0.98, 0.655],
      [0.03, 1.04, 0.63],
      [0.03, 1.045, 0.5],
    ],
    0.013,
    STEEL,
    16,
  ).pipe(
    [
      [0.03, 1.045, 0.5],
      [0.03, 1.045, 0.44],
      [0.03, 1.03, 0.418],
      [0.03, 0.995, 0.415],
    ],
    0.016,
    '#cfd4cf',
    12,
  );
  m.rod([0.03, 1.05, 0.475], [0.03, 1.085, 0.475], 0.009, '#cfd4cf');
  k.ring(0.017, 0.007, '#a65f4a', { at: [0.03, 1.045, 0.545] });
  m.pipe(
    [
      [-1.25, 0, BACK + 0.04],
      [-1.25, 1.4, BACK + 0.04],
      [-1.25, H, BACK + 0.04],
    ],
    0.028,
    '#8d8f86',
    8,
  );
  for (const y of [0.6, 1.6, 2.3]) m.box([0.09, 0.02, 0.02], '#77796f', { at: [-1.25, y, BACK + 0.06] });
  // Soap worn thin, and more soap: three bars, a powder box, a brush.
  k.soft([0.11, 0.012, 0.075], 0.004, '#7fa9b0', { at: [0.48, 0.729, 0.36] }).soft([0.075, 0.02, 0.045], 0.009, '#e7a6a0', {
    at: [0.485, 0.745, 0.36],
    turn: [0, 14, 0],
  });
  k.soft([0.078, 0.026, 0.05], 0.01, '#9cc79c', { at: [0.45, 0.736, 0.46], turn: [0, -20, 0] })
    .soft([0.07, 0.022, 0.045], 0.009, '#e9dc9a', { at: [0.53, 0.734, 0.45], turn: [0, 33, 0] })
    .box([0.075, 0.12, 0.04], (p) => (p.y > 0.8 ? new THREE.Color('#e4d7b0') : new THREE.Color('#3f79a5')), {
      at: [0.49, 0.783, 0.6],
      turn: [0, -12, 0],
    });
  // Bucket, mug and a plastic pot for washing; sandals; a potted mint on the parapet.
  k.turned(
    [
      [0, 0],
      [0.11, 0],
      [0.145, 0.24],
      [0.14, 0.24],
      [0.105, 0.012],
    ],
    '#3f78a6',
    { at: [-0.86, 0, 0.36] },
  )
    .turned(
      [
        [0, 0],
        [0.13, 0],
      ],
      '#7fa3b4',
      { at: [-0.86, 0.17, 0.36] },
    )
    .turned(
      [
        [0, 0],
        [0.04, 0],
        [0.047, 0.1],
        [0.044, 0.1],
        [0.037, 0.008],
      ],
      '#c2574c',
      { at: [-0.84, 0.19, 0.4], turn: [16, 0, 24] },
    );
  k.turned(
    [
      [0, 0],
      [0.06, 0.005],
      [0.085, 0.06],
      [0.075, 0.13],
      [0.04, 0.17],
      [0.045, 0.19],
      [0.038, 0.19],
      [0.032, 0.165],
    ],
    '#5f8f6d',
    { at: [0.86, 0, 0.42] },
  )
    .pipe(
      [
        [0.93, 0.07, 0.42],
        [1.0, 0.11, 0.42],
        [1.03, 0.17, 0.42],
      ],
      0.012,
      '#5f8f6d',
      8,
    )
    .ring(0.045, 0.008, '#5f8f6d', { at: [0.78, 0.1, 0.42] });
  for (const [x, z, a] of [
    [0.52, -0.72, 14],
    [0.64, -0.75, -6],
    [1.42, -0.96, 3],
    [1.53, -0.95, 8],
  ] as const)
    k.soft([0.085, 0.026, 0.24], 0.011, x > 1 ? '#7a4a38' : '#35505c', { at: [x, 0.014, z], turn: [0, a, 0] });
  k.turned(
    [
      [0, 0],
      [0.055, 0],
      [0.075, 0.12],
      [0.07, 0.12],
      [0.05, 0.1],
    ],
    '#b5694a',
    { at: [-1.75, 0.873, EDGE] },
  );
  k.of('leaf');
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4,
      d = 0.02 + (i % 5) * 0.016,
      y = 0.99 + (i % 7) * 0.024;
    k.ball(0.019, i % 3 ? '#5f8a47' : '#7ba357', {
      at: [-1.75 + Math.cos(a) * d, y, EDGE + Math.sin(a) * d],
      scale: [1, 0.35, 0.75],
      turn: [20 * Math.sin(a), i * 47, 18 * Math.cos(a)],
    });
  }
  // Wires, a switch board and an old notice on the wall.
  k.of('plain')
    .pipe(
      [
        [X0, 2.34, BACK + 0.012],
        [-1.6, 2.31, BACK + 0.012],
        [0.2, 2.34, BACK + 0.012],
        [1.5, 2.33, BACK + 0.012],
        [X1, 2.35, BACK + 0.012],
      ],
      0.006,
      '#34383a',
      30,
    )
    .box([0.13, 0.09, 0.02], '#e2dcc8', { at: [0.17, 1.42, BACK + 0.012] });
  for (const x of [0.14, 0.2]) k.box([0.028, 0.045, 0.012], '#f3efe2', { at: [x, 1.42, BACK + 0.026] });
  k.box([0.24, 0.33, 0.004], '#d9cfb3', { at: [-0.42, 1.58, BACK + 0.008], turn: [0, 0, 1.5] });
  for (let i = 0; i < 8; i++)
    k.box([i % 4 === 3 ? 0.1 : 0.17, 0.006, 0.002], '#7b776a', { at: [-0.43, 1.69 - i * 0.032, BACK + 0.012], turn: [0, 0, 1.5] });
  // Frames, his own door pushed inwards, and the neighbours' doors shut.
  k.of('wood');
  for (const x of [D0, D1]) k.box([0.07, DH, 0.12], WOOD, { at: [x, DH / 2, BACK] });
  k.box([D1 - D0 + 0.07, 0.07, 0.12], WOOD, { at: [(D0 + D1) / 2, DH, BACK] });
  const leaf = (at: P3, turn: number) => {
    const g = new Kit(high).of('wood');
    g.box([0.8, DH - 0.05, 0.035], (p) =>
      Math.abs(Math.abs(p.y) - 0.48) < 0.36 && Math.abs(p.x) < 0.28
        ? mix('#5f8188', '#6e9299', 0.5 + 0.5 * Math.sin(p.x * 60))
        : new THREE.Color('#4f6f76'),
    );
    k.add(g.merge(), null, { at, turn: [0, turn, 0] });
  };
  leaf([D1 + 0.02, DH / 2, BACK - 0.44], 90);
  leaf([-2.7, DH / 2, BACK + 0.03], 0);
  leaf([3.1, DH / 2, BACK + 0.03], 0);
  for (const x of [-2.7, 3.1]) m.rod([x + 0.3, 0.98, BACK + 0.07], [x + 0.3, 1.09, BACK + 0.07], 0.01, '#b89a5a');

  // The room behind the door: a bed, a shelf, and the mat already spread.
  const back = BACK - 2.3;
  k.of('floor').box([2.5, 0.02, 2.3], '#9c8f7c', { at: [0.8, -0.01, BACK - 1.15] });
  k.of('plaster')
    .add(new THREE.PlaneGeometry(2.5, H, 16, 16), (p) => mix('#e0cfa6', '#c1ab80', smooth(0.5, 1.6, Math.hypot(p.x - 0.7, p.y - 1.7))), {
      at: [0.8, H / 2, back],
    })
    .add(new THREE.PlaneGeometry(2.3, H).rotateY(Math.PI / 2), '#cdbb93', { at: [-0.45, H / 2, BACK - 1.15] })
    .add(new THREE.PlaneGeometry(2.3, H).rotateY(-Math.PI / 2), '#c6b38c', { at: [2.05, H / 2, BACK - 1.15] })
    .add(new THREE.PlaneGeometry(2.5, 2.3).rotateX(Math.PI / 2), '#b9ab8c', { at: [0.8, H, BACK - 1.15] });
  k.of('cloth').soft(
    [0.62, 0.012, 1.08],
    0.004,
    (p) => {
      const x = Math.abs(p.x - 0.78),
        z = p.z - (BACK - 1.0),
        arch = 0.2 * Math.sqrt(Math.max(0, 1 - ((z + 0.05) / -0.36) ** 2));
      if (Math.abs(z) > 0.5) return new THREE.Color('#d8c394');
      if (x > 0.26 || Math.abs(z) > 0.45)
        return new THREE.Color((Math.floor((z + 9) * 24) + (x > 0.285 ? 1 : 0)) % 2 ? '#c9a75c' : '#7c2f34');
      return z > -0.05
        ? x < 0.2
          ? new THREE.Color('#2f6a5a')
          : new THREE.Color('#8b373a')
        : x < arch
          ? new THREE.Color('#2f6a5a')
          : new THREE.Color('#8b373a');
    },
    { at: [0.78, 0.012, BACK - 1.0] },
  );
  k.soft(
    [0.8, 0.4, 1.5],
    0.04,
    (p) =>
      p.y > 0.3 ? (Math.floor((p.z + 9) * 8) % 2 ? new THREE.Color('#87a2a6') : new THREE.Color('#d7c9a8')) : new THREE.Color('#74553c'),
    { at: [1.62, 0.2, BACK - 1.45] },
  );
  k.of('wood').box([0.7, 0.025, 0.18], WOOD, { at: [0.55, 1.5, back + 0.1] });
  for (let i = 0; i < 9; i++)
    k.of('plain').box([0.032 + (i % 3) * 0.007, 0.17 + (i % 4) * 0.02, 0.13], ['#8c4f45', '#3f6f78', '#c9a45a', '#5f7f58'][i % 4]!, {
      at: [0.27 + i * 0.05, 1.6 + (i % 4) * 0.01, back + 0.1],
    });
  const things = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.32, metalness: 0.5, grain: 0 }));
  for (const x of [things, metal]) {
    x.castShadow = x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }

  // The lamp of the room, seen as light only.
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 10), new THREE.MeshBasicMaterial({ color: '#ffedc4' }));
  lamp.position.set(0.7, 2.28, back + 0.5);
  const halo = (r: number, color: string, opacity: number, at: P3) => {
    const s = new THREE.Mesh(
      new THREE.PlaneGeometry(r, r),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uC: { value: new THREE.Color(color) }, uO: { value: opacity } },
        vertexShader: 'varying vec2 v; void main(){ v = uv - .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader:
          'uniform vec3 uC; uniform float uO; varying vec2 v; void main(){ float d = smoothstep(.5, 0., length(v)); gl_FragColor = vec4(uC, d * d * uO); }',
      }),
    );
    s.position.set(...at);
    s.renderOrder = 6;
    group.add(s);
    return s;
  };
  halo(1.9, '#ffc476', 0.5, [0.7, 2.2, back + 0.45]);
  group.add(lamp);

  // His towel on the line, moving a little.
  const line = new Kit(high);
  line.pipe(
    [
      [-2.1, 1.98, EDGE - 0.1],
      [-1.2, 1.9, EDGE - 0.22],
      [-0.62, 1.94, BACK + 0.02],
    ],
    0.004,
    '#cfc8b4',
    20,
  );
  const cloth = new Kit(high).of('cloth'),
    rows: P3[][] = [];
  for (let i = 0; i <= 14; i++)
    rows.push(
      Array.from(
        { length: 17 },
        (_, j) => [(j / 16 - 0.5) * 0.46, -i * 0.047, 0.016 * Math.sin(j * 1.1 + i * 0.25) + 0.004 * i * Math.sin(j * 0.7)] as P3,
      ),
    );
  cloth.sheet(rows, (p) => {
    const a = Math.floor((p.x + 9) * 26) % 2,
      b = Math.floor((p.y + 9) * 26) % 2;
    return a && b ? new THREE.Color('#9c2f2f') : a || b ? new THREE.Color('#c96a56') : new THREE.Color('#ead9bd');
  });
  const string = new THREE.Mesh(line.merge(), placeMaterial(u, { grain: 0 })),
    towel = new THREE.Mesh(cloth.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide }));
  towel.position.set(-0.98, 1.905, -0.05);
  towel.rotation.y = 0.9;
  towel.castShadow = true;
  for (const x of [string, towel]) {
    x.frustumCulled = false;
    group.add(x);
  }

  // Water: a thin rope that breaks over the hands, and what falls on from them.
  const wet = new THREE.MeshStandardMaterial({
    color: '#d5ebee',
    transparent: true,
    opacity: 0,
    roughness: 0.08,
    metalness: 0.1,
    depthWrite: false,
  });
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.0065, 0.0085, 1, high ? 12 : 7, 8, true), wet),
    fall = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.012, 1, high ? 16 : 8, 10, true), wet);
  rope.position.set(0.03, 0.955, 0.415);
  rope.scale.y = 0.085;
  fall.position.set(0.02, 0.715, 0.405);
  fall.scale.y = 0.37;
  const N = high ? 46 : 22,
    drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0055, 6, 5), wet, N),
    mat4 = new THREE.Matrix4();
  for (const x of [rope, fall, drops]) {
    x.frustumCulled = false;
    x.renderOrder = 8;
    group.add(x);
  }

  // The thorn: a burr from the field, no bigger than a fingertip at first, and the groove it wears.
  const spine = new Kit(high);
  spine.ball(0.017, '#4b2620');
  for (let i = 0; i < 26; i++) {
    const y = 1 - (2 * (i + 0.5)) / 26,
      r = Math.sqrt(1 - y * y),
      a = i * 2.39996,
      d: P3 = [Math.cos(a) * r, y, Math.sin(a) * r],
      n = 0.034 + 0.008 * (i % 3);
    spine.rod([d[0] * 0.013, d[1] * 0.013, d[2] * 0.013], [d[0] * n, d[1] * n, d[2] * n], 0.0042, i % 2 ? '#7a3b2c' : '#a3563a', 0.0004);
  }
  const thorn = new THREE.Mesh(
    spine.merge(),
    placeMaterial(u, { roughness: 0.55, grain: 0, emissive: new THREE.Color('#5a1f14'), emissiveIntensity: 0.35 }),
  );
  thorn.frustumCulled = false;
  thorn.castShadow = true;
  thorn.renderOrder = 15;
  const grooves = Array.from({ length: GROOVES }, (_, i) => {
    const pts = Array.from({ length: 90 }, (_, j) => {
      const a = (j / 90) * Math.PI * 2,
        r = WIDE + (i - GROOVES / 2) * 0.0065 + 0.005 * Math.sin(a * 3 + i * 1.7);
      return new THREE.Vector3(Math.sin(a) * r, 0.006 * Math.sin(a * 2 + i * 2.1), Math.cos(a) * r);
    });
    const g = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), high ? 120 : 70, 0.0021, 5, true),
      new THREE.MeshBasicMaterial({ color: i % 2 ? '#b9563c' : '#d98a5c', transparent: true, opacity: 0, depthWrite: false }),
    );
    g.position.copy(RING);
    g.renderOrder = 14;
    g.frustumCulled = false;
    group.add(g);
    return g;
  });
  group.add(thorn);

  const dome = sky(u, { top: '#33476e', low: '#c99f8c', glow: '#ffbf86', sun: new THREE.Vector3(-0.7, 0.05, 1), cloud: 0.6 });
  const town = city(u, {
    high,
    night: true,
    seed: 11,
    count: high ? 22 : 13,
    base: -11,
    at: (i, q) => {
      const row = i < 9 ? 0 : 1,
        a = -1.15 + ((i % 9) / 8) * 2.3 + q() * 0.1,
        d = row ? 27 + q() * 16 : 12 + q() * 4;
      return {
        x: Math.sin(a) * d,
        z: Math.cos(a) * d,
        turn: -a + (q() - 0.5) * 0.4,
        w: 4.5 + q() * 2.5,
        h: row ? 14 + q() * 8 : 9 + q() * 4,
      };
    },
  });
  group.add(dome, town);

  let angle = 0.5,
    level = 0,
    flow = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'imran', at: [0, 0, 0], turn: 0, pose: 'wash' },
      // One friend, two places: first waiting at the door, later beside him. A scene shows one of the two.
      { id: 'mate', who: 'rafi', at: [0.86, 0, -0.82], turn: -38, pose: 'wonder' },
      { id: 'near', who: 'rafi', at: [0.76, 0, -0.08], turn: -46, pose: 'free' },
    ],
    light: { sun: '#ffcf9f', sunAt: [-2.6, 2.7, 3.6], sunPower: 2.5, sky: '#a9b8d4', ground: '#6f655c', fill: 1.35 },
    shots: {
      wide: { target: [0.28, 1.12, -0.1], tall: [0.12, 1.1, -0.1], dir: [0.16, 0.12, 1], radius: 1.02, fov: 48 },
      face: { target: [0, 1.43, 0.09], dir: [-0.42, 0.02, 1], radius: 0.26, fov: 34 },
      hands: { target: [0.01, 0.9, 0.35], dir: [-0.62, 0.72, 0.62], radius: 0.24, fov: 36 },
      body: { target: [0, 1.14, 0.1], dir: [-0.5, 0.12, 1], radius: 0.5, fov: 40 },
      thorn: { target: [0, 1.27, 0.06], dir: [-0.34, 0.36, 1], radius: 0.46, fov: 40 },
      pair: { target: [0.36, 1.24, 0], dir: [0.02, 0.06, 1], radius: 0.6, fov: 42 },
      mate: { target: [0.84, 1.36, -0.8], dir: [-0.5, 0.06, 1], radius: 0.38, fov: 38 },
      door: { target: [0.72, 1.0, -0.95], dir: [0.12, 0.2, 1], radius: 0.95, fov: 44 },
      mat: { target: [0.78, 0.25, -2.0], dir: [-0.1, 0.62, 1], radius: 0.62, fov: 46 },
      street: { target: [-0.05, 1.3, 0.6], dir: [0.34, 0.1, -1], radius: 0.72, fov: 58 },
      side: { target: [0.02, 1.05, 0.15], dir: [-1, 0.14, 0.32], radius: 0.62, fov: 44 },
    },
    marks: {
      tap: [0.03, 1.06, 0.46],
      water: [0.02, 0.84, 0.4],
      soap: [0.48, 0.75, 0.4],
      towel: [-0.98, 1.66, -0.05],
      door: [0.78, 1.15, BACK + 0.05],
      mat: [0.78, 0.05, BACK - 0.8],
      sky: [-1.1, 1.75, EDGE + 0.6],
      near: [0.74, 1.12, 0.06],
      mate: [0.86, 1.2, -0.7],
      thorn: [0, RING.y, RING.z + WIDE],
      'hot-hands': [0, 0.92, 0.37],
      'hot-chest': [0, 1.18, 0.14],
    },
    update(t, dt, moving, stretch, s, still) {
      const k = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt));
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      towel.rotation.x = 0.02 * Math.sin(t * 0.8);
      towel.rotation.z = 0.012 * Math.sin(t * 0.63 + 1);
      // The tap runs while he washes, or when a line speaks of the water.
      flow = k(flow, s.poses.hero === undefined || s.poses.hero === 'wash' || s.glow.includes('water') ? 1 : 0, 5);
      wet.opacity = 0.5 * flow;
      rope.visible = fall.visible = drops.visible = flow > 0.02;
      if (rope.visible) {
        rope.scale.x = rope.scale.z = flow * (1 + 0.12 * Math.sin(t * 23));
        fall.scale.x = flow * (1 + 0.1 * Math.sin(t * 17));
        fall.scale.z = flow * (0.8 + 0.1 * Math.sin(t * 13 + 1));
        for (let i = 0; i < N; i++) {
          const q = (t * 1.9 + i * 0.6180339) % 1,
            a = i * 2.4,
            r = 0.03 + 0.055 * q * (0.4 + (i % 5) / 5);
          mat4.makeTranslation(0.02 + Math.cos(a) * r, 0.9 + 0.03 * q - 0.38 * q * q, 0.4 + Math.sin(a) * r);
          drops.setMatrixAt(i, mat4);
        }
        drops.instanceMatrix.needsUpdate = true;
      }
      // Hardly there: it almost stands. The more it is answered, the faster it runs and the deeper its groove.
      level = k(level, stretch, 1.6);
      const on = THREE.MathUtils.smoothstep(level, 0.01, 0.12);
      if (still) angle = 0.42;
      else if (moving) angle += dt * (0.12 + 3.1 * level * level);
      thorn.visible = on > 0.01;
      thorn.position.set(RING.x + Math.sin(angle) * WIDE, RING.y + 0.012 * Math.sin(t * 1.4), RING.z + Math.cos(angle) * WIDE);
      thorn.rotation.set(angle * 2.1, angle * 1.3, 0);
      thorn.scale.setScalar(on * (0.62 + 0.75 * level));
      grooves.forEach((g, i) => {
        const o = THREE.MathUtils.clamp(level * (GROOVES + 1) - i, 0, 1);
        g.visible = o > 0.01;
        (g.material as THREE.MeshBasicMaterial).opacity = 0.7 * o;
      });
    },
  };
};
