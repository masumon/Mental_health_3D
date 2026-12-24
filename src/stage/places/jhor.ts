import * as THREE from 'three';
import { Kit, colour, grass, hut, mix, palm, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { fields, sky } from './outside';
import { halo } from './walls';
import type { PlaceMaker } from './types';

/** Mud wall, front edge of the veranda, its height; the wall stops where the open yard begins and the veranda goes on. */
const Z0 = -1.35,
  EDGE = 0.17,
  TOP = 0.43,
  X0 = -2.9,
  WALL = 0.52,
  X1 = 1.5,
  ROOF = 2.86,
  EAVE = 2.42,
  EZ = 0.62;
/** The hurricane lantern beside him: where it stands and where its glass and flame are. */
const LAMP: P3 = [-0.5, TOP, -0.02],
  GLASS = 0.19;
/** What lies near him. Each of the three can take a third of the storm away. */
const JUG: P3 = [-0.96, TOP, -0.2],
  HAND: P3 = [-0.06, 0.79, 0.3],
  NAMES = ['wick', 'jug', 'phone'];
const WOOD = '#6b4a34',
  BAMBOO = '#b0935c';
/** The sky in its three tempers: an ordinary late afternoon, the nor'wester, and the grey after it. */
const SKIES: Record<'calm' | 'storm' | 'empty' | 'dawn', [string, string, string]> = {
  calm: ['#7fa6b8', '#f0d9ae', '#ffcf8f'],
  storm: ['#161d2b', '#4b5661', '#2c3138'],
  empty: ['#8b959b', '#b4b9b8', '#3d4042'],
  dawn: ['#86b4c8', '#f5e2bd', '#ffd79a'],
};

/**
 * The edge of a mud-floored veranda, half against the wall and half against an open yard. What rises in him
 * comes over the yard as a kalboishakhi: the palm bends, the mat flies off, the lantern's flame climbs until its
 * glass is black with soot and no face can be seen through it. Then it stops, all at once, and leaves a wet, silent
 * yard and an empty glass. No lightning: nothing here flashes.
 */
export const jhor: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(67),
    both = { side: THREE.DoubleSide } as const;
  const shell = new Kit(high),
    k = new Kit(high),
    metal = new Kit(high).of('metal'),
    ground = new Kit(high);
  const solid = placeMaterial(u, { grain: 0.09, ...both }),
    glossy = placeMaterial(u, { roughness: 0.38, metalness: 0.35, grain: 0, ...both });
  const mesh = (g: Kit, m: THREE.Material, cast = true) => {
    const x = new THREE.Mesh(g.merge(), m);
    x.castShadow = cast;
    x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
    return x;
  };
  const grain = (p: THREE.Vector3) => mix(WOOD, '#8c674a', 0.5 + 0.5 * Math.sin(p.x * 39 + p.y * 3 + Math.sin(p.z * 8) * 2));

  /* The house: mud plastered by hand, darker near the floor where rain splashes. */
  const mud = (p: THREE.Vector3) =>
    mix('#b1926b', '#957653', 0.5 + 0.5 * Math.sin(p.x * 2.1 + p.y * 2.4))
      .lerp(new THREE.Color('#6f583f'), 0.6 * smooth(TOP + 0.36, TOP, p.y + 0.05 * Math.sin(p.x * 8)))
      .lerp(new THREE.Color('#d0b68c'), 0.35 * smooth(0.5, 1, Math.sin(p.x * 3.6 + 1) * Math.sin(p.y * 4.1)));
  const DOOR = -1.7,
    DW = 0.4,
    DH = TOP + 1.72;
  const slab = (a: number, b: number, c: number, d: number) =>
    shell.add(new THREE.PlaneGeometry(b - a, d - c, Math.max(2, Math.round((b - a) * 12)), Math.max(2, Math.round((d - c) * 12))), mud, {
      at: [(a + b) / 2, (c + d) / 2, Z0],
      of: 'mud',
    });
  slab(X0, DOOR - DW, TOP, ROOF);
  slab(DOOR + DW, WALL, TOP, ROOF);
  slab(DOOR - DW, DOOR + DW, DH, ROOF);
  shell.add(new THREE.PlaneGeometry(2.6, ROOF - 0.1, 14, 14), mud, { at: [WALL, (ROOF + 0.1) / 2, Z0 - 1.3], turn: [0, 90, 0], of: 'mud' });
  shell.soft([0.16, ROOF - TOP, 0.16], 0.05, mud, { at: [WALL - 0.04, (ROOF + TOP) / 2, Z0], of: 'mud' });
  k.box([DW * 2, DH - TOP, 0.03], '#241c17', { at: [DOOR, (DH + TOP) / 2, Z0 - 0.06], of: 'plain' });
  for (const s of [-1, 1]) k.box([0.07, DH - TOP, 0.1], grain, { at: [DOOR + s * DW, (DH + TOP) / 2, Z0 + 0.02] });
  k.box([DW * 2 + 0.14, 0.07, 0.1], grain, { at: [DOOR, DH + 0.03, Z0 + 0.02] }).box(
    [0.4, DH - TOP - 0.05, 0.03],
    (p) => mix('#4f7a72', '#3c625c', 0.5 + 0.5 * Math.sin(p.x * 60)),
    { at: [DOOR - 0.2, (DH + TOP) / 2, Z0 + 0.03], of: 'wood' },
  );
  // The veranda: a beaten mud floor with a rounded edge, wiped with wet clay every week.
  const floor = (p: THREE.Vector3) =>
    mix('#a58560', '#8a6c4c', 0.5 + 0.35 * Math.sin(p.x * 2.6) * Math.sin(p.z * 5 + p.x)).lerp(
      new THREE.Color('#bb9d76'),
      0.35 * smooth(0.6, 0.1, Math.abs(p.x)),
    );
  shell
    .soft([X1 - X0, TOP, EDGE - Z0], 0.07, floor, { at: [(X0 + X1) / 2, TOP / 2, (Z0 + EDGE) / 2], of: 'mud' })
    .soft([0.8, 0.2, 0.3], 0.05, floor, { at: [-1.7, 0.1, EDGE + 0.13], of: 'mud' });
  // A tin roof on bamboo.
  const pitch = Math.atan2(ROOF - EAVE, EZ - Z0),
    slope = Math.hypot(ROOF - EAVE, EZ - Z0),
    wide = X1 - X0 + 0.5;
  {
    const g = new THREE.PlaneGeometry(wide, slope, Math.round((wide / 0.085) * (high ? 6 : 4)), 4),
      p = g.attributes.position!;
    for (let i = 0; i < p.count; i++) p.setZ(i, 0.011 * Math.sin((p.getX(i) / 0.085) * Math.PI * 2));
    g.computeVertexNormals();
    g.rotateX(Math.PI / 2 + pitch);
    shell.add(
      g,
      (q) =>
        mix('#77817f', '#9aa39f', 0.5 + 0.5 * Math.sin(q.z * 2 + q.x * 1.4)).lerp(
          new THREE.Color('#8a5a42'),
          0.45 * smooth(0.35, 1, Math.sin(q.x * 2.1 + 1) * Math.sin(q.z * 1.9)),
        ),
      { at: [(X0 + X1) / 2, (ROOF + EAVE) / 2, (Z0 + EZ) / 2], of: 'metal' },
    );
  }
  const under = (z: number) => ROOF - ((z - Z0) / (EZ - Z0)) * (ROOF - EAVE) - 0.05;
  for (const z of [-0.9, 0.08, 0.5]) k.rod([X0 - 0.2, under(z), z], [X1 + 0.2, under(z), z], 0.03, BAMBOO);
  for (const x of [-2.6, -1.2, X1 - 0.1]) {
    k.rod([x, TOP - 0.05, 0.08], [x, under(0.08), 0.08], 0.04, (p) => mix(BAMBOO, '#8a6d42', 0.5 + 0.5 * Math.sin(p.y * 17)));
    for (const y of [0.85, 1.35, 1.85]) k.ring(0.041, 0.006, '#7d6439', { at: [x, y, 0.08], turn: [90, 0, 0] });
  }

  /* Things that are lived with: a cane tray and a calendar on the wall, a jug and a tumbler, sandals, a stool in the yard. */
  k.turned(
    [
      [0, 0],
      [0.19, 0.004],
      [0.23, 0.03],
      [0.236, 0.045],
      [0.22, 0.036],
      [0, 0.012],
    ],
    (p) =>
      Math.sin(Math.atan2(p.y - 1.72, p.x + 0.66) * 24) * Math.sin(Math.hypot(p.x + 0.66, p.y - 1.72) * 90) > 0
        ? new THREE.Color('#c7a263')
        : new THREE.Color('#a17b43'),
    { at: [-0.66, 1.72, Z0 + 0.02], turn: [90, 0, 0], of: 'straw' },
    high ? 44 : 26,
  );
  // A paper calendar, half the year torn away.
  k.box([0.24, 0.33, 0.006], '#e6dcc4', { at: [-0.06, 1.58, Z0 + 0.012], of: 'plain' })
    .box([0.22, 0.15, 0.004], '#6f9a8c', { at: [-0.06, 1.655, Z0 + 0.018], of: 'plain' })
    .box([0.24, 0.018, 0.012], '#8a4a3c', { at: [-0.06, 1.745, Z0 + 0.016], of: 'plain' });
  for (let i = 0; i < 4; i++) k.box([0.19, 0.006, 0.003], '#8f8878', { at: [-0.06, 1.55 - i * 0.03, Z0 + 0.018], of: 'plain' });
  metal
    .turned(
      [
        [0, 0],
        [0.055, 0],
        [0.085, 0.05],
        [0.09, 0.11],
        [0.05, 0.17],
        [0.042, 0.2],
        [0.06, 0.225],
        [0.055, 0.225],
        [0.036, 0.2],
        [0, 0.19],
      ],
      '#b6bdb8',
      { at: JUG },
    )
    .pipe(
      [
        [JUG[0] + 0.085, JUG[1] + 0.1, JUG[2]],
        [JUG[0] + 0.13, JUG[1] + 0.13, JUG[2]],
        [JUG[0] + 0.15, JUG[1] + 0.2, JUG[2]],
      ],
      0.011,
      '#aeb5b0',
      10,
    )
    .turned(
      [
        [0, 0],
        [0.028, 0],
        [0.034, 0.095],
        [0.031, 0.095],
        [0.025, 0.006],
        [0, 0.006],
      ],
      '#c4cac5',
      { at: [JUG[0] + 0.21, TOP, JUG[2] + 0.12] },
    );
  for (const [i, x] of [-0.26, -0.16].entries())
    k.soft([0.085, 0.02, 0.24], 0.01, '#3a4b57', { at: [x, 0.012, EDGE + 0.2 + i * 0.05], turn: [0, 8 - i * 22, 0], of: 'plain' }).pipe(
      [
        [x - 0.036, 0.02, EDGE + 0.2 + i * 0.05],
        [x, 0.055, EDGE + 0.24 + i * 0.05],
        [x + 0.036, 0.02, EDGE + 0.2 + i * 0.05],
      ],
      0.006,
      '#28353e',
      8,
    );
  const STOOL: P3 = [-1.05, 0, 0.95];
  k.turned(
    [
      [0, 0.43],
      [0.16, 0.43],
      [0.175, 0.415],
      [0.115, 0.22],
      [0.175, 0.02],
      [0.165, 0],
      [0, 0],
    ],
    (p) =>
      Math.sin(Math.atan2(p.z - STOOL[2], p.x - STOOL[0]) * 22 + p.y * 40) > 0 ? new THREE.Color('#b8945a') : new THREE.Color('#8a683a'),
    { at: STOOL, of: 'straw' },
    high ? 36 : 20,
  );
  // A low bamboo fence at the far side of the yard, where the wind leaves what it took.
  for (let i = 0; i < 12; i++)
    k.rod([1.9 + i * 0.32, 0, -2.75 + 0.03 * Math.sin(i * 3)], [1.92 + i * 0.32, 0.84 + 0.06 * Math.sin(i * 5), -2.78], 0.02, (p) =>
      mix(BAMBOO, '#857049', 0.5 + 0.5 * Math.sin(p.y * 13 + i)),
    );
  for (const y of [0.3, 0.68]) k.rod([1.8, y, -2.73], [5.6, y + 0.02, -2.73], 0.016, '#9c8150');

  /* The yard. Dry it is pale and swept. Wet, the same earth is dark and holds the sky. */
  {
    const g = new THREE.PlaneGeometry(20, 15, high ? 100 : 44, high ? 76 : 34).rotateX(-Math.PI / 2),
      p = g.attributes.position!;
    for (let i = 0; i < p.count; i++)
      p.setY(i, 0.012 * Math.sin(p.getX(i) * 3.1) * Math.sin(p.getZ(i) * 2.3) + 0.005 * Math.sin(p.getX(i) * 11 + p.getZ(i) * 7));
    g.computeVertexNormals();
    ground.add(
      g,
      (q) =>
        mix('#b39670', '#957a59', 0.5 + 0.5 * Math.sin(q.x * 1.3) * Math.sin(q.z * 1.7)).lerp(
          new THREE.Color('#6f7f45'),
          smooth(5.2, 8.2, Math.hypot(q.x - 1, q.z * 1.1)),
        ),
      { at: [1, -0.014, 0.2], of: 'earth' },
    );
  }
  const soil = placeMaterial(u, { grain: 0.1, ...both });
  mesh(ground, soil, false);
  for (let i = 0; i < (high ? 120 : 46); i++) {
    const x = 1.7 + r() * 6.5,
      z = -5.6 + r() * 2.7;
    grass(k, [x, 0, z], 0.08 + r() * 0.16, r);
  }
  mesh(shell, solid);
  mesh(k, solid);
  mesh(metal, glossy);
  const pool = new THREE.MeshBasicMaterial({ color: '#aeb6b6', transparent: true, opacity: 0, depthWrite: false });
  const puddles = Array.from({ length: high ? 9 : 6 }, (_, i) => {
    const g = new THREE.CircleGeometry(1, 26).rotateX(-Math.PI / 2),
      p = g.attributes.position!;
    for (let j = 1; j < p.count; j++) {
      const a = Math.atan2(p.getZ(j), p.getX(j)),
        q = 1 + 0.18 * Math.sin(a * 3 + i) + 0.1 * Math.sin(a * 5 + i * 2);
      p.setX(j, p.getX(j) * q);
      p.setZ(j, p.getZ(j) * q);
    }
    const at = (
        [
          [1.35, 0.75],
          [2.3, -0.4],
          [0.45, 1.0],
          [3.3, -1.5],
          [2.0, -1.7],
          [3.4, 0.5],
          [-0.75, 1.3],
          [4.6, -0.7],
          [1.6, 1.7],
        ] as const
      )[i]!,
      m = new THREE.Mesh(g, pool);
    m.position.set(at[0], 0.008 + i * 0.0006, at[1]);
    m.scale.set(0.24 + 0.09 * (i % 4), 1, 0.13 + 0.05 * (i % 3));
    m.frustumCulled = false;
    group.add(m);
    return m;
  });

  /* What the wind can take: the mat, its leaves, the palm. */
  const COLS = 13,
    ROWS = 7,
    weave = new THREE.PlaneGeometry(1, 1, COLS - 1, ROWS - 1),
    spots = weave.attributes.position as THREE.BufferAttribute;
  weave.setAttribute(
    'color',
    new THREE.BufferAttribute(
      new Float32Array(spots.count * 3).map((_, i) => {
        const n = Math.floor(i / 3),
          row = Math.floor(n / COLS),
          edge = row === 0 || row === ROWS - 1;
        return (edge ? [0.36, 0.11, 0.09] : (n % COLS) % 2 ? [0.52, 0.38, 0.17] : [0.42, 0.29, 0.12])[i % 3]!;
      }),
      3,
    ),
  );
  const mat = new THREE.Mesh(weave, placeMaterial(u, { grain: 0, ...both }));
  mat.castShadow = true;
  mat.frustumCulled = false;
  group.add(mat);
  /** Laid in the yard at 0, in the air on the way, and thrown over the fence at 1. */
  const lay = (f: number, t: number) => {
    const air = Math.sin(Math.PI * f),
      cx = 1.72 + 1.45 * f,
      cy = 0.012 + 0.55 * f + 1.05 * air,
      cz = 0.55 - 3.25 * f;
    for (let i = 0; i < ROWS; i++)
      for (let j = 0; j < COLS; j++) {
        const a = (j / (COLS - 1) - 0.5) * 1.15,
          b = (i / (ROWS - 1) - 0.5) * 0.72,
          wave = air * 0.13 * Math.sin(j * 0.9 + t * 7 + i * 0.4),
          tip = f * 1.25 + air * 0.5 * Math.sin(t * 2.1);
        // Over the fence it hangs from its middle, like something nobody picked up.
        const fall = smooth(0.8, 1, f) * Math.abs(b) * 0.3;
        spots.setXYZ(
          i * COLS + j,
          cx + a * Math.cos(0.5 * air),
          cy + b * Math.sin(tip) + wave - fall + 0.16 * f * a * Math.sin(f * 3),
          cz + b * Math.cos(tip) + wave * 0.5,
        );
      }
    spots.needsUpdate = true;
    weave.computeVertexNormals();
  };
  const bend = { value: 0 },
    tall = new Kit(high);
  palm(tall, [2.7, -0.02, -4.1], 5.2, r);
  palm(tall, [4.9, -0.02, -5.2], 6.2, r);
  const lean = placeMaterial(u, { grain: 0.1, ...both }),
    root = lean.onBeforeCompile;
  lean.onBeforeCompile = (s, x) => {
    root.call(lean, s, x);
    s.uniforms.uBend = bend;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uBend;')
      .replace(
        'vAt = position; vGrain = grain;',
        'vAt = position; vGrain = grain;\n { float up = max(position.y, 0.) / 6.; transformed.x += uBend * up * up; transformed.y -= abs(uBend) * .32 * up * up; }',
      );
  };
  lean.customProgramCacheKey = () => 'place-jhor-bend';
  mesh(tall, lean, false);
  const N = high ? 46 : 24,
    litter = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.085, 0.042), new THREE.MeshBasicMaterial({ color: '#6d6a3c', ...both }), N),
    o = new THREE.Object3D(),
    ink = litter.material as THREE.MeshBasicMaterial;
  const blown = Array.from({ length: N }, () => ({
    x: r() * 8,
    y: 0.1 + r() * 2.1,
    z: -3.4 + r() * 3.0,
    v: 2.6 + r() * 2.4,
    a: r() * 6.28,
    rest: [1.6 + r() * 5, -2.5 + r() * 3.4] as const,
  }));
  litter.frustumCulled = false;
  group.add(litter);

  /* Rain past the eave. Two copies of one field of streaks fall through each other, so it never runs out. */
  const H = 4.2,
    streak = (n: number, x0: number, x1: number, z0: number, z1: number) => {
      const p = new Float32Array(n * 6);
      for (let i = 0; i < n; i++) {
        const x = x0 + r() * (x1 - x0),
          y = r() * H,
          z = z0 + r() * (z1 - z0),
          l = 0.16 + r() * 0.2;
        p.set([x, y, z, x + l * 0.32, y - l, z], i * 6);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(p, 3));
      return g;
    };
  const drops = new THREE.LineBasicMaterial({ color: '#c3d0da', transparent: true, opacity: 0, depthWrite: false }),
    rains = [streak(high ? 520 : 240, 1.9, 8, -7, 0.6), streak(high ? 70 : 36, -2.6, 4, EZ + 0.08, EZ + 0.5)].flatMap((g) =>
      [0, H].map((lift) => {
        const l = new THREE.LineSegments(g, drops);
        l.frustumCulled = false;
        l.userData.lift = lift;
        group.add(l);
        return l;
      }),
    );
  // Afterwards only the eave still drips, one drop here, one there.
  const bead = new THREE.InstancedMesh(new THREE.SphereGeometry(0.008, 6, 5), new THREE.MeshBasicMaterial({ color: '#dfe7ea' }), 9);
  bead.frustumCulled = false;
  group.add(bead);

  /* The lantern. A tin foot with oil, a wick wheel, a cage of wire, a glass and a flame inside it. */
  const lantern = new THREE.Group(),
    iron = new Kit(high).of('metal'),
    glassy = new THREE.MeshStandardMaterial({
      color: '#e8efe9',
      transparent: true,
      opacity: 0.2,
      roughness: 0.12,
      depthWrite: false,
      ...both,
    });
  iron
    .turned(
      [
        [0, 0],
        [0.078, 0],
        [0.084, 0.012],
        [0.08, 0.05],
        [0.055, 0.068],
        [0.034, 0.074],
        [0.034, 0.094],
        [0.05, 0.1],
        [0.046, 0.108],
        [0, 0.108],
      ],
      '#7d2f28',
    )
    .turned(
      [
        [0.05, 0.268],
        [0.056, 0.276],
        [0.04, 0.3],
        [0.034, 0.33],
        [0.045, 0.335],
        [0, 0.35],
      ],
      '#8d958f',
    )
    .ring(0.013, 0.0035, '#c4a15a', { at: [0.052, 0.086, 0.03], turn: [0, 60, 0] })
    .rod([0.03, 0.086, 0.018], [0.052, 0.086, 0.03], 0.003, '#c4a15a');
  for (const s of [-1, 1])
    iron.pipe(
      [
        [s * 0.075, 0.04, 0],
        [s * 0.093, 0.12, 0],
        [s * 0.093, 0.24, 0],
        [s * 0.05, 0.31, 0],
      ],
      0.005,
      '#8d958f',
      12,
    );
  iron.pipe(
    [
      [-0.05, 0.31, 0],
      [-0.075, 0.4, 0],
      [0, 0.45, 0],
      [0.075, 0.4, 0],
      [0.05, 0.31, 0],
    ],
    0.0032,
    '#6f7772',
    18,
  );
  const body = new THREE.Mesh(iron.merge(), glossy);
  body.castShadow = true;
  const glass = new THREE.Mesh(
    new THREE.LatheGeometry(
      [
        [0.04, 0.108],
        [0.056, 0.14],
        [0.064, 0.18],
        [0.058, 0.225],
        [0.044, 0.268],
      ].map(([x, y]) => new THREE.Vector2(x!, y!)),
      26,
    ),
    glassy,
  );
  glass.renderOrder = 3;
  const fire = new THREE.MeshBasicMaterial({ color: '#ffd27a' }),
    flame = new THREE.Mesh(
      new THREE.LatheGeometry(
        [
          [0, 0],
          [0.012, 0.012],
          [0.014, 0.024],
          [0.008, 0.044],
          [0, 0.064],
        ].map(([x, y]) => new THREE.Vector2(x!, y!)),
        14,
      ),
      fire,
    );
  flame.position.y = 0.112;
  lantern.add(body, glass, flame);
  lantern.position.set(...LAMP);
  lantern.rotation.y = 0.5;
  lantern.scale.setScalar(1.12);
  group.add(lantern);
  const near = halo('#ffb765', 0.62, [LAMP[0], LAMP[1] + GLASS, LAMP[2] + 0.05]),
    pour = halo('#ffa65a', 2.3, [LAMP[0] + 0.3, LAMP[1] + 0.45, LAMP[2] + 0.16]),
    red = halo('#ff6a3a', 0.85, [LAMP[0], LAMP[1] + GLASS + 0.06, LAMP[2] + 0.06]),
    sunrise = halo('#ffd9a0', 4.6, [2.9, 1.5, -2.2]);
  group.add(near, pour, red, sunrise);

  /* Beyond the yard. */
  const far = new Kit(high);
  for (const [x, z, h] of [
    [7.4, -4.6, 4.8],
    [1.6, -7.6, 4.6],
    [9.6, -1.6, 4.4],
    [6.2, -9.4, 5.2],
    [-4.6, -2.4, 4.8],
  ] as const)
    tree(far, [x, -0.02, z], h, r);
  for (const [x, z, h] of [
    [7.9, -8.2, 6],
    [10.2, -5.4, 5.6],
  ] as const)
    palm(far, [x, -0.02, z], h, r);
  hut(far, [8.2, 0, -7.0], -48, '#a08a7c', r);
  const back = placeMaterial(u, { roughness: 1, grain: 0.1, ...both }),
    base = back.onBeforeCompile,
    haze = { value: new THREE.Color('#b9c0b4') };
  back.onBeforeCompile = (s, x) => {
    base.call(back, s, x);
    s.uniforms.uFar = haze;
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uFar;')
      .replace(
        '#include <opaque_fragment>',
        'outgoingLight = mix(outgoingLight, uFar, smoothstep(6., 40., vViewPosition.z) * .74);\n#include <opaque_fragment>',
      );
  };
  back.customProgramCacheKey = () => 'place-far-jhor';
  const trees = new THREE.Mesh(far.merge(), back);
  trees.frustumCulled = false;
  const dome = sky(u, {
      top: SKIES.calm[0],
      low: SKIES.calm[1],
      glow: SKIES.calm[2],
      sun: new THREE.Vector3(0.75, 0.22, -0.9),
      cloud: 0.6,
    }),
    air = (dome.material as THREE.ShaderMaterial).uniforms;
  const land = fields(u, { from: -75, to: 75, y: -0.07, near: '#76904a', far: '#959a5a', wet: '#b5bfb4', haze: '#c6c8b6' }),
    plain = (land.material as THREE.ShaderMaterial).uniforms,
    dry = (['uNear', 'uFar', 'uWet', 'uHaze'] as const).map((n) => (plain[n]!.value as THREE.Color).clone());
  group.add(trees, dome, land);
  const tint = Object.fromEntries(Object.entries(SKIES).map(([n, c]) => [n, c.map((x) => new THREE.Color(x))])) as Record<
      keyof typeof SKIES,
      THREE.Color[]
    >,
    one = new THREE.Color(),
    hazes = { calm: new THREE.Color('#b9c0b4'), storm: new THREE.Color('#39424c'), empty: new THREE.Color('#8d9596') };

  let storm = 0,
    empty = 0,
    wet = 0,
    dawn = 0,
    off = 0;
  lay(0, 0);

  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'sakib', at: [0, 0, 0], turn: 0, pose: 'sit' },
      { id: 'near', who: 'tithi', at: [0.98, 0, 0], turn: -16, pose: 'sit' },
      { id: 'by', who: 'rafi', at: [0.86, TOP, -0.42], turn: -52, pose: 'stand' },
      { id: 'friend', who: 'rafi', at: STOOL, turn: 52, pose: 'sit' },
    ],
    light: { sun: '#ffdcae', sunAt: [2.6, 2.4, 3.0], sunPower: 2.3, sky: '#b4c3cf', ground: '#8f7558', fill: 1.0, air: 0.75 },
    shots: {
      wide: { target: [0.42, 1.12, -0.1], tall: [0.24, 1.08, 0], dir: [-0.38, 0.09, 1], radius: 1.22, fov: 58 },
      yard: { target: [1.15, 1.05, -0.8], tall: [0.95, 1.1, -0.6], dir: [-0.44, 0.12, 1], radius: 1.45, fov: 60 },
      face: { target: [0.02, 1.13, 0.06], dir: [-0.4, 0.02, 1], radius: 0.26, fov: 36 },
      chest: { target: [0, 0.94, 0.06], dir: [-0.32, 0.05, 1], radius: 0.34, fov: 38 },
      hand: { target: [-0.06, 0.84, 0.24], dir: [0.5, 0.46, 1], radius: 0.28, fov: 38 },
      lamp: { target: [-0.46, 0.68, 0.02], dir: [-0.22, 0.12, 1], radius: 0.3, fov: 36 },
      through: { target: [-0.3, 0.84, 0], dir: [-0.62, 0.02, 1], radius: 0.46, fov: 40 },
      touch: { target: [-0.36, 0.92, 0.02], tall: [-0.4, 0.92, 0.02], dir: [-0.26, 0.09, 1], radius: 0.74, fov: 50 },
      pair: { target: [0.48, 0.94, 0.02], dir: [-0.2, 0.09, 1], radius: 0.72, fov: 46 },
      near: { target: [0.96, 1.12, 0.05], dir: [-0.5, 0.03, 1], radius: 0.28, fov: 36 },
      by: { target: [0.84, 1.9, -0.36], dir: [-0.46, -0.05, 1], radius: 0.32, fov: 38 },
      both: { target: [0.42, 1.32, -0.12], dir: [-0.24, 0.02, 1], radius: 0.86, fov: 52 },
      friend: { target: [-1.02, 1.1, 0.98], dir: [0.7, 0.05, 1], radius: 0.32, fov: 38 },
      all: { target: [0.02, 1.0, 0.3], dir: [0.12, 0.13, 1], radius: 1.3, fov: 56 },
    },
    marks: {
      wick: [LAMP[0], LAMP[1] + 0.12, LAMP[2] + 0.1],
      jug: [JUG[0], JUG[1] + 0.12, JUG[2] + 0.1],
      phone: HAND,
      lamp: [LAMP[0], LAMP[1] + GLASS, LAMP[2] + 0.1],
      hollow: [LAMP[0], LAMP[1] + GLASS, LAMP[2] + 0.1],
      wet: [1.35, 0.02, 0.75],
      dawn: [2.9, 1.5, -2.2],
      'hot-chest': [0, 0.92, 0.12],
      'hot-face': [0, 1.13, 0.12],
      near: [0.98, 1.0, 0.12],
      lap: [0, 0.62, 0.28],
      feet: [0, 0.012, 0.42],
    },
    pull: 0,
    update(t, dt, moving, stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.85 * u.uDim.value;
      const left = s.touch.length,
        over = !left && s.glow.includes('hollow'),
        morning = !left && s.glow.includes('dawn'),
        rained = over || (!left && s.glow.includes('wet'));
      // It comes in seconds and goes in seconds.
      const want = left ? 0.28 + (0.72 * s.touch.filter((n) => NAMES.includes(n)).length) / NAMES.length : over || morning ? 0 : stretch;
      storm = to(storm, want, want > storm ? 2.6 : 1.5);
      empty = to(empty, +over, 1.2);
      dawn = to(dawn, +morning, 0.9);
      wet = to(wet, left || rained ? 1 : smooth(0.55, 0.85, want), 0.9);
      const flown = to(off, left || rained || want > 0.5 ? 1 : 0, 0.95);
      if (Math.abs(flown - off) > 0.0004 || (moving && off > 0.02 && off < 0.98)) lay(flown, moving ? t : 0);
      off = flown;

      const set = (c: THREE.Color, i: number) =>
        c
          .copy(tint.calm[i]!)
          .lerp(tint.dawn[i]!, dawn)
          .lerp(tint.empty[i]!, empty)
          .lerp(tint.storm[i]!, smooth(0, 0.8, storm));
      set(air.uTop!.value as THREE.Color, 0);
      set(air.uLow!.value as THREE.Color, 1);
      set(air.uGlow!.value as THREE.Color, 2);
      air.uCloud!.value = 0.6 + 0.35 * Math.max(storm, empty) - 0.2 * dawn;
      air.uT!.value = t * (1 + 14 * storm);
      haze.value.copy(hazes.calm).lerp(hazes.empty, empty).lerp(hazes.storm, storm);
      (['uNear', 'uFar', 'uWet', 'uHaze'] as const).forEach((n, i) =>
        (plain[n]!.value as THREE.Color).copy(dry[i]!).lerp(haze.value, i === 3 ? Math.max(storm, empty) : 0.62 * storm + 0.35 * empty),
      );

      bend.value =
        storm * (2.3 + (moving ? 0.5 * Math.sin(t * 1.9) + 0.22 * Math.sin(t * 5.3) : 0)) + (moving ? 0.08 * Math.sin(t * 0.8) : 0);
      const flying = smooth(0.15, 0.6, storm);
      ink.color.copy(colour('#7c7a45')).multiplyScalar(dim * (1 - 0.45 * storm));
      blown.forEach((b, i) => {
        const x = 1.2 + ((b.x + (moving ? t * b.v : 0)) % 8),
          y = b.y + 0.22 * Math.sin(t * 2.7 + b.a);
        o.position.set(
          THREE.MathUtils.lerp(b.rest[0], x, flying),
          THREE.MathUtils.lerp(0.02, y, flying),
          THREE.MathUtils.lerp(b.rest[1], b.z, flying),
        );
        o.rotation.set(flying * (b.a + (moving ? t * 5 : 0)) - (1 - flying) * 1.5, (1 - flying) * 0.2, b.a + flying * (moving ? t * 3 : 0));
        o.scale.setScalar(i % 3 && storm < 0.05 && !rained ? 0.0001 : 1);
        o.updateMatrix();
        litter.setMatrixAt(i, o.matrix);
      });
      litter.instanceMatrix.needsUpdate = true;
      const pouring = smooth(0.5, 0.95, storm);
      drops.opacity = 0.42 * pouring * dim;
      for (const l of rains) {
        l.visible = pouring > 0.01;
        l.position.y = (l.userData.lift as number) - (moving ? (t * 6.4) % H : 1.3);
        l.position.x = -0.32 * l.position.y;
      }
      soil.color.setScalar(1 - 0.42 * wet);
      soil.roughness = 0.86 - 0.36 * wet;
      pool.opacity = 0.72 * smooth(0.3, 1, wet) * dim;
      pool.color.copy(air.uLow!.value as THREE.Color).multiplyScalar(0.8);
      for (const p of puddles) p.visible = wet > 0.05;
      const drip = rained ? wet : 0;
      bead.visible = drip > 0.05 && !morning;
      if (bead.visible) {
        for (let i = 0; i < 9; i++) {
          const q = moving ? (t * (0.32 + 0.05 * (i % 4)) + i * 0.37) % 1 : 0.3 + 0.07 * i;
          o.position.set(-2.2 + i * 0.43, EAVE - 0.02 - (EAVE * Math.max(0, q - 0.55) ** 2) / 0.2025, EZ + 0.02);
          o.rotation.set(0, 0, 0);
          o.scale.set(1, 1.5, 1);
          o.updateMatrix();
          bead.setMatrixAt(i, o.matrix);
        }
        bead.instanceMatrix.needsUpdate = true;
      }

      // The lantern: the higher the flame, the blacker the glass. Out, it is only an empty glass.
      const lit = 1 - Math.max(empty, 0.75 * dawn),
        soot = Math.max(smooth(0.35, 0.95, storm), 0.55 * empty),
        beat = moving ? 1 + (0.05 + 0.2 * storm) * Math.sin(t * 9.1) * Math.sin(t * 3.7) : 1,
        flare = 1 + 1.35 * storm;
      flame.visible = lit > 0.04;
      flame.scale.set((1 + 0.5 * storm) * lit, flare * lit * beat, (1 + 0.5 * storm) * lit);
      flame.rotation.z = -0.3 * storm + (moving ? 0.12 * storm * Math.sin(t * 6.3) : 0);
      fire.color.copy(colour('#ffd27a')).lerp(one.set('#ff7a3c'), storm).multiplyScalar(dim);
      glassy.opacity = 0.18 + 0.7 * soot;
      glassy.color.copy(colour('#e8efe9')).lerp(one.set('#17130f'), soot);
      near.material.opacity = 0.62 * lit * (1 - 0.6 * soot) * dim;
      pour.material.opacity = 0.2 * lit * (1 - soot) * dim;
      red.material.opacity = 0.5 * storm * lit * dim * beat;
      sunrise.material.opacity = 0.34 * dawn * dim;
    },
  };
};
