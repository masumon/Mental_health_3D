import * as THREE from 'three';
import { Kit, board, crown, grass, hut, mix, palm, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { softDot } from './ghor';
import { netSheet, netStuff } from './khat';
import { sky } from './outside';
import type { PlaceMaker, Shot } from './types';

/** One room under a tin roof. She sits at the origin, on the long edge of the bed, and looks at +z. */
const X0 = -1.75,
  X1 = 2.15,
  Z0 = -1.52,
  Z1 = 2.3,
  H = 2.12,
  TOP = 2.75,
  ZR = (Z0 + Z1) / 2;
const BED = 0.45,
  WOOD = '#76543a';
const wx0 = -1.04,
  wx1 = -0.22,
  wy0 = 0.92,
  wy1 = 1.64,
  d0 = 1.26,
  d1 = 1.98,
  dh = 1.78;
const POT: P3 = [-0.62, 0, 0.6],
  LAMP: P3 = [1.36, 0.46, 0.1],
  TRUNK: P3 = [-0.74, 0.36, 0.36],
  WOMB: P3 = [0, 0.7, 0.2];

const NIGHT: Record<string, Shot> = {
  wide: { target: [0.1, 0.72, -0.25], dir: [-0.24, 0.42, 1], radius: 1.2, fov: 48, tall: [0.2, 0.7, -0.3] },
  lying: { target: [0.12, 0.6, -0.3], dir: [0.1, 0.55, 1], radius: 0.7, fov: 42, tall: [0.3, 0.6, -0.3] },
  cheek: { target: [0.76, 0.6, -0.26], dir: [-0.2, 0.55, 1], radius: 0.26, fov: 34 },
  seat: { target: [0.0, 0.82, 0.05], dir: [-0.3, 0.2, 1], radius: 0.95, fov: 46, tall: [-0.05, 0.8, 0.05] },
  face: { target: [0, 1.14, 0.06], dir: [0.36, 0.04, 1], radius: 0.26, fov: 34 },
  belly: { target: [0, 0.82, 0.12], dir: [0.36, 0.2, 1], radius: 0.38, fov: 38 },
  pot: { target: [-0.6, 0.2, 0.6], dir: [0.34, 0.85, 1], radius: 0.3, fov: 38 },
  leak: { target: [-0.36, 0.78, 0.35], dir: [0.18, 0.26, 1], radius: 0.86, fov: 48, tall: [-0.36, 0.72, 0.35] },
  pair: { target: [0.3, 0.94, 0.05], dir: [-0.12, 0.08, 1], radius: 0.6, fov: 42 },
  near: { target: [0.62, 1.12, 0.06], dir: [-0.42, 0.04, 1], radius: 0.3, fov: 36 },
  window: { target: [-0.62, 1.24, -1.4], dir: [0.12, 0.04, 1], radius: 0.6, fov: 40 },
};
const DAY: Record<string, Shot> = {
  wide: { target: [0.3, 0.86, -0.1], dir: [-0.22, 0.2, 1], radius: 1.2, fov: 48, tall: [0.15, 0.84, 0.0] },
  face: { target: [0, 1.14, 0.06], dir: [0.36, 0.04, 1], radius: 0.26, fov: 34 },
  belly: { target: [0, 0.82, 0.12], dir: [0.36, 0.2, 1], radius: 0.38, fov: 38 },
  pair: { target: [0.3, 0.94, 0.05], dir: [-0.12, 0.08, 1], radius: 0.6, fov: 42 },
  near: { target: [0.62, 1.12, 0.06], dir: [-0.42, 0.04, 1], radius: 0.3, fov: 36 },
  by: { target: [-1.2, 1.1, 0.72], dir: [0.9, 0.05, 0.5], radius: 0.32, fov: 36 },
  three: { target: [-0.24, 0.88, 0.3], dir: [0.34, 0.2, 1], radius: 1.02, fov: 48, tall: [-0.3, 0.86, 0.3] },
  ready: { target: [0.3, 0.76, -0.1], dir: [-0.06, 0.34, 1], radius: 1.24, fov: 50, tall: [0.3, 0.72, 0] },
  things: { target: [-0.66, 0.5, 0.26], dir: [0.3, 0.6, 1], radius: 0.42, fov: 40 },
  door: { target: [1.5, 0.95, -1.9], dir: [-0.5, 0.12, 1], radius: 0.95, fov: 46 },
};

const make =
  (day: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      shell = new Kit(high),
      k = new Kit(high),
      m = new Kit(high).of('metal'),
      r = seeded(29);
    const grain = (p: THREE.Vector3) => mix(WOOD, '#9d7650', 0.5 + 0.5 * Math.sin(p.z * 42 + Math.sin(p.x * 6) * 2));

    /* Corrugated tin on a wooden frame, rusted where the rain stands. */
    const wave = (w: number, h: number, along: 'x' | 'y') => {
      const run = along === 'x' ? w : h,
        n = Math.max(6, Math.round((run / 0.085) * (high ? 6 : 4)));
      const g = along === 'x' ? new THREE.PlaneGeometry(w, h, n, 5) : new THREE.PlaneGeometry(w, h, 5, n),
        p = g.attributes.position!;
      for (let i = 0; i < p.count; i++) p.setZ(i, 0.011 * Math.sin(((along === 'x' ? p.getX(i) : p.getY(i)) / 0.085) * Math.PI * 2));
      g.computeVertexNormals();
      return g;
    };
    const wall = (w: number, h: number, at: P3, turn: number) => {
      const seed = r() * 9;
      shell.add(
        wave(w, h, 'x'),
        (q) => {
          const rust = smooth(
            0.35,
            1,
            Math.sin(q.x * 3.1 + seed) * Math.sin(q.z * 2.3 + q.y * 1.7 + seed * 2) + 0.4 * smooth(0.55, 0, q.y),
          );
          return mix('#7d9a90', '#9db3a2', 0.5 + 0.5 * Math.sin(q.y * 1.3 + q.z + q.x + seed)).lerp(new THREE.Color('#9a6a48'), rust * 0.4);
        },
        { at, turn: [0, turn, 0], of: 'metal' },
      );
    };
    const back = (a: number, b: number, y0: number, y1: number) => wall(b - a, y1 - y0, [(a + b) / 2, (y0 + y1) / 2, Z0], 0);
    back(X0, wx0, 0, H);
    back(wx0, wx1, 0, wy0);
    back(wx0, wx1, wy1, H);
    back(wx1, d0, 0, H);
    back(d0, d1, dh, H);
    back(d1, X1, 0, H);
    wall(Z1 - Z0, TOP, [X0, TOP / 2, ZR], 90);
    wall(Z1 - Z0, TOP, [X1, TOP / 2, ZR], -90);
    wall(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z1], 180);
    const half = (Z1 - Z0) / 2,
      slope = Math.hypot(half, TOP - H),
      pitch = Math.atan2(TOP - H, half) * THREE.MathUtils.RAD2DEG;
    for (const s of [-1, 1])
      shell.add(
        wave(X1 - X0, slope, 'x').rotateX(Math.PI / 2),
        (q) => {
          const rust = smooth(
            0.4,
            1,
            Math.sin(q.x * 2.7 + s) * Math.sin(q.z * 2.1 + 1.4) + (Math.hypot(q.x - POT[0], q.z - POT[2]) < 0.35 ? 0.8 : 0),
          );
          return mix('#8a9c96', '#aab6aa', 0.5 + 0.5 * Math.sin(q.x * 1.7 + q.z)).lerp(new THREE.Color('#8d5a3a'), rust * 0.6);
        },
        { at: [(X0 + X1) / 2, (H + TOP) / 2, ZR + (s * half) / 2], turn: [s * pitch, 0, 0], of: 'metal' },
      );
    // Round poles hold it up; a beam goes from wall to wall.
    for (const x of [X0 + 0.05, wx1 + 0.12, d1 + 0.08]) shell.rod([x, 0, Z0 + 0.05], [x, H, Z0 + 0.05], 0.036, '#8a6a48', 0.03);
    for (const z of [Z0 + 0.06, ZR])
      shell.rod([X0, z === ZR ? TOP - 0.05 : H - 0.03, z], [X1, z === ZR ? TOP - 0.05 : H - 0.03, z], 0.034, '#7f6043');
    for (const x of [-1.1, 0.2, 1.5]) shell.rod([x, H - 0.02, Z0], [x, TOP - 0.06, ZR], 0.026, '#86674a');
    shell.add(
      new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 24, 22).rotateX(-Math.PI / 2),
      (p) => mix('#9a7c5c', '#7d644b', 0.45 + 0.3 * Math.sin(p.x * 2.6 + 1) * Math.sin(p.z * 3.1)),
      { at: [(X0 + X1) / 2, 0, ZR], of: 'mud' },
    );

    /* Window with rods and one leaf of wood; the door to the yard. */
    for (const y of [wy0, wy1]) k.box([wx1 - wx0 + 0.08, 0.05, 0.09], WOOD, { at: [(wx0 + wx1) / 2, y, Z0] });
    for (const x of [wx0, wx1]) k.box([0.05, wy1 - wy0, 0.09], WOOD, { at: [x, (wy0 + wy1) / 2, Z0] });
    for (let i = 1; i < 7; i++) k.rod([wx0 + (i * (wx1 - wx0)) / 7, wy0, Z0], [wx0 + (i * (wx1 - wx0)) / 7, wy1, Z0], 0.007, '#5d6462');
    const plank = (p: THREE.Vector3) =>
      Math.abs(((p.x + 9) % 0.17) - 0.085) < 0.006
        ? new THREE.Color('#5f4a36')
        : mix('#8a6d4c', '#a5855c', 0.5 + 0.5 * Math.sin(p.y * 4 + p.x * 20));
    k.box([0.4, wy1 - wy0 - 0.03, 0.025], plank, { at: [wx0 - 0.17, (wy0 + wy1) / 2, Z0 + 0.12], turn: [0, -28, 0] });
    for (const x of [d0, d1]) k.box([0.07, dh, 0.08], WOOD, { at: [x, dh / 2, Z0] });
    k.box([d1 - d0 + 0.07, 0.07, 0.08], WOOD, { at: [(d0 + d1) / 2, dh, Z0] });
    if (day)
      k.box([0.035, dh - 0.05, d1 - d0 - 0.06], (p) => plank(new THREE.Vector3(p.z, p.y, p.x)), {
        at: [d1 + 0.02, dh / 2, Z0 + 0.36],
        turn: [0, 8, 0],
      });
    else
      k.box([d1 - d0 - 0.06, dh - 0.05, 0.035], plank, { at: [(d0 + d1) / 2, dh / 2, Z0 + 0.03] }).rod(
        [d0 + 0.05, 0.98, Z0 + 0.07],
        [d1 - 0.05, 0.98, Z0 + 0.07],
        0.018,
        '#6a4c33',
      );

    /* A wide wooden bed with posts for the net, a printed sheet and two pillows. */
    k.box([2.16, 0.06, 1.5], grain, { at: [0.03, 0.33, -0.59] });
    for (const x of [-1.03, 1.09])
      for (const z of [0.12, -1.3]) {
        k.box([0.075, 0.36, 0.075], WOOD, { at: [x, 0.18, z] });
        if (!day) k.rod([x, 0.36, z], [x, 1.84, z], 0.013, WOOD);
      }
    k.soft(
      [2.1, 0.1, 1.46],
      0.04,
      (p) => {
        const f = Math.hypot(((p.x + 9.05) % 0.26) - 0.13, ((p.z + 9.1) % 0.26) - 0.13);
        return p.z > 0.06 && p.y < BED - 0.03
          ? new THREE.Color('#3f7f86')
          : f < 0.035
            ? new THREE.Color('#d9a24e')
            : f < 0.06
              ? new THREE.Color('#c96f5c')
              : mix('#dfe3d4', '#cfdccf', 0.5 + 0.5 * Math.sin(p.x * 5 + p.z * 4));
      },
      { at: [0.03, BED - 0.05, -0.59] },
    );
    k.soft([0.32, 0.1, 0.48], 0.045, (p) => (Math.abs(p.z + 0.3) > 0.19 ? new THREE.Color('#b5523f') : new THREE.Color('#f0e8d2')), {
      at: [0.83, BED + 0.038, -0.3],
    });
    k.soft([0.32, 0.1, 0.46], 0.045, (p) => (Math.abs(p.z + 0.96) > 0.18 ? new THREE.Color('#3f7a6c') : new THREE.Color('#eae6d6')), {
      at: [0.86, BED + 0.038, -0.96],
      turn: [0, 4, 0],
    });

    /* What a village room holds: a shelf of plates, clothes on a line, clay pots in a hanging net of jute, a water pitcher. */
    for (const y of [1.36, 1.68]) k.box([1.06, 0.026, 0.2], grain, { at: [0.52, y, Z0 + 0.13] });
    for (let i = 0; i < 5; i++)
      m.turned(
        [
          [0, 0],
          [0.04, 0],
          [0.088, 0.018],
          [0.09, 0.022],
          [0.04, 0.008],
        ],
        i % 2 ? '#c7ccc6' : '#d8dcd6',
        { at: [0.1 + i * 0.2, 1.79, Z0 + 0.09], turn: [72, 0, 0] },
      );
    m.turned(
      [
        [0, 0],
        [0.09, 0],
        [0.115, 0.07],
        [0.1, 0.13],
        [0.11, 0.14],
        [0.105, 0.14],
        [0, 0.135],
      ],
      '#aab1ad',
      { at: [0.18, 1.375, Z0 + 0.13] },
    );
    m.turned(
      [
        [0, 0],
        [0.07, 0],
        [0.09, 0.055],
        [0.082, 0.1],
        [0.088, 0.105],
        [0, 0.1],
      ],
      '#b6bbb5',
      { at: [0.42, 1.375, Z0 + 0.13] },
    );
    for (const [i, c] of ['#c9704a', '#d8b04c', '#7a9a5c', '#b9584a'].entries())
      k.turned(
        [
          [0, 0],
          [0.035, 0],
          [0.036, 0.09],
          [0.03, 0.095],
          [0, 0.097],
        ],
        c,
        { at: [0.62 + i * 0.09, 1.375, Z0 + 0.13] },
      );
    shell.pipe(
      [
        [X0 + 0.06, 1.9, -0.6],
        [X0 + 0.12, 1.8, 0.3],
        [X0 + 0.06, 1.9, 1.3],
      ],
      0.004,
      '#d8d2c0',
      12,
    );
    const hang = (z: number, w: number, h: number, c: string, b: string) => {
      const rows: P3[][] = [];
      for (let i = 0; i <= 8; i++)
        rows.push(
          Array.from(
            { length: 13 },
            (_, j) =>
              [X0 + 0.12 + 0.02 * Math.sin(j * 1.2 + i * 0.3), 1.82 - (i / 8) * h, z + (j / 12 - 0.5) * w * (1 - 0.1 * (i / 8))] as P3,
          ),
        );
      k.sheet(rows, (p) => (Math.floor(p.y * 22) % 4 === 0 ? new THREE.Color(b) : new THREE.Color(c)));
    };
    hang(-0.2, 0.42, 0.86, '#a94f45', '#e8c680');
    hang(0.36, 0.36, 0.6, '#5b86a4', '#6f98b2');
    hang(0.92, 0.4, 0.74, '#3f6f5e', '#d9cfae');
    const SH: P3 = [1.04, 0, -1.22];
    for (const [y, q] of [[1.02, 0.11]] as const) {
      k.turned(
        [
          [0, 0],
          [0.05, 0.004],
          [0.11, 0.07],
          [0.105, 0.13],
          [0.06, 0.165],
          [0.075, 0.185],
        ],
        '#a5603f',
        { at: [SH[0], y, SH[2]], of: 'earth' },
      );
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * 6.28 + 0.4;
        k.pipe(
          [
            [SH[0], 2.14, SH[2]],
            [SH[0] + Math.cos(a) * 0.03, 1.75, SH[2] + Math.sin(a) * 0.03],
            [SH[0] + Math.cos(a) * q, y + 0.12, SH[2] + Math.sin(a) * q],
            [SH[0], y - 0.02, SH[2]],
          ],
          0.006,
          '#c2a266',
          14,
        );
      }
    }
    m.turned(
      [
        [0, 0],
        [0.07, 0],
        [0.135, 0.12],
        [0.12, 0.2],
        [0.05, 0.26],
        [0.06, 0.31],
        [0.07, 0.33],
        [0.058, 0.33],
        [0.045, 0.27],
        [0, 0.26],
      ],
      '#b9b7a4',
      { at: [-1.45, 0, -1.2] },
    );
    for (const [x, z, c, a] of [
      [-0.2, 0.44, '#c96a52', 4],
      [-0.09, 0.46, '#c96a52', -3],
      [0.5, 0.5, '#4a4644', 10],
      [0.62, 0.48, '#4a4644', 4],
    ] as const)
      if (!day || x < 0) k.soft([0.08, 0.024, 0.22], 0.011, c, { at: [x, 0.014, z], turn: [0, a, 0] });
    // The stool with the hurricane lamp.
    k.soft([0.34, 0.035, 0.34], 0.01, grain, { at: [LAMP[0], LAMP[1] - 0.018, LAMP[2]] });
    for (const x of [-0.12, 0.12])
      for (const z of [-0.12, 0.12])
        k.rod([LAMP[0] + x * 1.15, 0, LAMP[2] + z * 1.15], [LAMP[0] + x, LAMP[1] - 0.03, LAMP[2] + z], 0.015, WOOD);
    if (day) {
      // Her mother-in-law's stool, and the trunk that holds what is ready.
      k.turned(
        [
          [0, 0],
          [0.17, 0],
          [0.175, 0.03],
          [0.11, 0.19],
          [0.12, 0.22],
          [0.175, 0.37],
          [0.18, 0.4],
          [0, 0.41],
        ],
        (p) => (Math.floor(Math.atan2(p.z - 0.72, p.x + 1.24) * 7 + p.y * 9) % 2 ? new THREE.Color('#c29a5e') : new THREE.Color('#a67c48')),
        { at: [-1.24, 0, 0.72], of: 'straw' },
      );
      k.soft(
        [0.6, 0.35, 0.38],
        0.012,
        (p) =>
          p.y > 0.29
            ? new THREE.Color('#4f8a8e')
            : Math.abs(p.x - TRUNK[0]) < 0.03
              ? new THREE.Color('#d8b25e')
              : mix('#3f767c', '#4a8287', 0.5 + 0.5 * Math.sin(p.x * 14)),
        { at: [TRUNK[0], TRUNK[1] / 2, TRUNK[2]], of: 'metal' },
      );
      k.box([0.6, 0.012, 0.012], '#2f5a60', { at: [TRUNK[0], 0.285, TRUNK[2] + 0.19] });
    }

    const mat = placeMaterial(u, { grain: 0.08, side: THREE.DoubleSide });
    const walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.06, roughness: 0.72 })),
      things = new THREE.Mesh(k.merge(), mat),
      metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.35, metalness: 0.45, grain: 0 }));
    for (const x of [walls, things, metal]) {
      x.castShadow = x !== walls;
      x.receiveShadow = true;
      x.frustumCulled = false;
    }
    group.add(walls, things, metal);

    /* Quilts for the two who lie down, stitched in rows; folded on the bed when they are up. */
    const quilt = (over: boolean, at: P3, hues: string[], wide: number) => {
      const rows: P3[][] = [],
        L = over ? 0.92 : 1.12,
        z0 = 0.17;
      for (let i = 0; i <= 26; i++) {
        const t = i / 26,
          z = z0 - t * L,
          w = 0.31 + (over ? 0.07 : 0.02 * t),
          hgt = smooth(0, 0.08, t) * (over ? 0.335 + 0.13 * smooth(0.05, 0.6, t) : 0.3 + 0.02 * t);
        rows.push(
          Array.from({ length: 35 }, (_, j) => {
            const x = ((j / 34) * 2 - 1) * (w + wide),
              a = Math.abs(x) / w,
              dome = a < 1 ? Math.pow(Math.cos(a * Math.PI * 0.5), 0.5) : 0,
              fold = 0.008 * Math.sin(x * 34 + z * 9) + 0.006 * Math.sin(z * 41 + x * 13) + 0.012 * Math.sin(z * 11 + x * 5) * (1 - dome);
            return [x + (over ? -0.04 : 0), 0.085 + hgt * dome + Math.abs(fold), z] as P3;
          }),
        );
      }
      const g = new Kit(high);
      g.sheet(rows, (p) =>
        Math.abs(p.x) > w0 + wide - 0.05 || p.z > z0 - 0.05 || p.z < z0 - L + 0.05
          ? new THREE.Color(hues[0]!)
          : mix(hues[1 + ((Math.floor((p.z + 4) / 0.052) % 6) % (hues.length - 1))]!, '#fff6e0', 0.12 + 0.1 * Math.sin(p.x * 60)),
      );
      const q = new THREE.Mesh(g.merge(), mat);
      q.position.set(...at);
      q.rotation.y = -Math.PI / 2;
      q.castShadow = q.receiveShadow = true;
      q.frustumCulled = false;
      return q;
    };
    const w0 = 0.31,
      HER: P3 = [-0.76, BED - 0.07, -0.3],
      HIM: P3 = [-0.84, BED - 0.07, -0.98];
    const hers = quilt(true, HER, ['#7a3f52', '#c9708a', '#e9dfc6', '#5f8fa0', '#e9dfc6', '#e4b978', '#e9dfc6'], 0.15),
      his = quilt(false, HIM, ['#37606a', '#6f98a0', '#e4dcc6'], 0.1);
    group.add(hers, his);
    const fk = new Kit(high);
    for (let i = 0; i < 3; i++)
      fk.soft([0.5, 0.055, 0.4], 0.026, ['#c9708a', '#e9dfc6', '#5f8fa0'][i]!, {
        at: [day ? 0.72 : -0.72, BED + 0.028 + i * 0.054, day ? -1.02 : -0.4],
        turn: [0, 5 - i * 4, 0],
      });
    const folded = new THREE.Mesh(fk.merge(), mat);
    folded.castShadow = folded.receiveShadow = true;
    group.add(folded);
    const net = new THREE.Mesh(netSheet(), netStuff(u));
    net.rotation.y = -Math.PI / 2;
    net.position.set(-0.11, 0, -0.36);
    net.renderOrder = 6;
    net.frustumCulled = false;
    net.visible = !day;
    group.add(net);

    /* The hurricane lamp. */
    const dots = softDot(),
      lk = new Kit(high).of('metal');
    lk.turned(
      [
        [0, 0],
        [0.066, 0],
        [0.07, 0.012],
        [0.066, 0.045],
        [0.03, 0.06],
        [0.026, 0.075],
        [0, 0.075],
      ],
      '#9b4a3c',
    ).turned(
      [
        [0.03, 0.205],
        [0.036, 0.212],
        [0.022, 0.24],
        [0.028, 0.25],
        [0, 0.262],
      ],
      '#9b4a3c',
    );
    for (const s of [-1, 1])
      lk.pipe(
        [
          [s * 0.06, 0.03, 0],
          [s * 0.074, 0.12, 0],
          [s * 0.052, 0.225, 0],
          [s * 0.02, 0.236, 0],
        ],
        0.005,
        '#8b4236',
        12,
      );
    lk.pipe(
      [
        [-0.055, 0.22, 0],
        [-0.05, 0.31, 0],
        [0, 0.345, 0],
        [0.05, 0.31, 0],
        [0.055, 0.22, 0],
      ],
      0.0028,
      '#b9b7a4',
      14,
    );
    const lamp = new THREE.Group(),
      glass = new THREE.Mesh(
        new THREE.LatheGeometry(
          [
            [0.026, 0.075],
            [0.046, 0.12],
            [0.044, 0.15],
            [0.03, 0.205],
          ].map(([x, y]) => new THREE.Vector2(x, y)),
          20,
        ),
        new THREE.MeshBasicMaterial({
          color: '#ffcf8a',
          transparent: true,
          opacity: day ? 0.12 : 0.3,
          depthWrite: false,
          side: THREE.DoubleSide,
        }),
      );
    const flame = new THREE.Mesh(
        new THREE.SphereGeometry(0.012, 10, 10),
        new THREE.MeshBasicMaterial({ color: '#fff0c0', transparent: true }),
      ),
      halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: dots,
          color: '#ffb25e',
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
    flame.scale.y = 1.9;
    flame.position.y = 0.115;
    halo.position.y = 0.13;
    halo.scale.setScalar(1.25);
    flame.visible = halo.visible = !day;
    const wash = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 2.2),
      new THREE.MeshBasicMaterial({
        map: dots,
        color: '#ffa552',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    wash.position.set(LAMP[0] - 0.2, 1.0, Z0 + 0.05);
    wash.visible = !day;
    lamp.add(new THREE.Mesh(lk.merge(), placeMaterial(u, { roughness: 0.45, grain: 0.02 })), glass, flame, halo);
    lamp.position.set(...LAMP);
    group.add(lamp, wash);

    /* Rain finds one weak place in the tin. Under it stands a wide aluminium bowl. */
    const bk = new Kit(high).of('metal');
    bk.turned(
      [
        [0, 0.004],
        [0.13, 0.004],
        [0.2, 0.15],
        [0.215, 0.155],
        [0.205, 0.165],
        [0.19, 0.155],
        [0.122, 0.016],
        [0, 0.016],
      ],
      '#bcc3bf',
      {},
      40,
    );
    const bowl = new THREE.Mesh(bk.merge(), placeMaterial(u, { roughness: 0.32, metalness: 0.5, grain: 0, side: THREE.DoubleSide })),
      pool = new THREE.Mesh(new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2), water(u));
    bowl.castShadow = bowl.receiveShadow = true;
    const LAND: [number, number][] = [
        [0.0, 0.0],
        [-0.075, 0.045],
        [0.07, -0.05],
      ],
      drops = LAND.map(([x, z]) => {
        const d = new THREE.Mesh(
          new THREE.SphereGeometry(0.0085, 12, 10),
          new THREE.MeshStandardMaterial({
            color: '#d5e6ee',
            roughness: 0.05,
            metalness: 0.1,
            emissive: '#6f8fa8',
            emissiveIntensity: 0.5,
          }),
        );
        d.userData = { x, z };
        return d;
      });
    const leak = new THREE.Group();
    leak.add(bowl, pool, ...drops);
    leak.position.set(...POT);
    leak.visible = !day;
    group.add(leak);
    const roofAt = (z: number) => TOP - (Math.abs(z - ZR) / half) * (TOP - H) - 0.03;

    /* What is ready for the day of the birth. Each thing answers when it is touched. */
    const bag = new THREE.Group(),
      bank = new THREE.Group(),
      phone = new THREE.Group(),
      card = new THREE.Group(),
      van = new THREE.Group();
    if (day) {
      const add = (
        g: THREE.Group,
        kit: Kit,
        o: THREE.MeshStandardMaterialParameters & { grain?: number } = { grain: 0.05, side: THREE.DoubleSide },
      ) => {
        const x = new THREE.Mesh(kit.merge(), placeMaterial(u, o));
        x.castShadow = x.receiveShadow = true;
        g.add(x);
      };
      const a = new Kit(high);
      a.soft(
        [0.36, 0.2, 0.17],
        0.045,
        (p) =>
          Math.floor((p.y + 2) * 24) % 5 === 0 ? new THREE.Color('#f0d9a4') : mix('#c4694e', '#b45a44', 0.5 + 0.5 * Math.sin(p.x * 18)),
        { at: [0, 0.1, 0], of: 'cloth' },
      );
      for (const z of [-0.05, 0.05])
        a.pipe(
          [
            [-0.09, 0.18, z],
            [-0.075, 0.27, z],
            [0, 0.3, z],
            [0.075, 0.27, z],
            [0.09, 0.18, z],
          ],
          0.007,
          '#8a4334',
          14,
        );
      a.soft([0.26, 0.05, 0.12], 0.022, '#f3ecd8', { at: [0.0, 0.215, 0], turn: [0, 3, 0] }).soft([0.24, 0.035, 0.11], 0.016, '#e8b4ae', {
        at: [0.01, 0.25, 0],
        turn: [0, -4, 0],
      });
      add(bag, a);
      bag.position.set(-0.52, BED, -0.24);
      bag.rotation.y = 0.22;
      const b = new Kit(high);
      b.turned(
        [
          [0, 0],
          [0.045, 0],
          [0.072, 0.045],
          [0.066, 0.09],
          [0.03, 0.115],
          [0.012, 0.128],
          [0, 0.13],
        ],
        '#b8643f',
        { of: 'earth' },
      )
        .box([0.034, 0.004, 0.006], '#3b231a', { at: [0, 0.108, 0.036], turn: [32, 0, 0] })
        .ring(0.068, 0.003, '#e6c07c', { at: [0, 0.066, 0], turn: [90, 0, 0] });
      add(bank, b, { grain: 0.06 });
      bank.position.set(TRUNK[0] + 0.19, TRUNK[1], TRUNK[2] - 0.06);
      const c = new Kit(high);
      c.soft([0.072, 0.01, 0.148], 0.004, '#23262a');
      add(phone, c, { grain: 0, roughness: 0.4 });
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.062, 0.134).rotateX(-Math.PI / 2),
        new THREE.MeshBasicMaterial({ color: '#cfe6f2', transparent: true, opacity: 0.2 }),
      );
      screen.position.y = 0.0062;
      screen.name = 'screen';
      phone.add(screen);
      phone.position.set(TRUNK[0] + 0.03, TRUNK[1] + 0.006, TRUNK[2] + 0.08);
      phone.rotation.y = 0.3;
      const paper = board('মা ও শিশু', 0.17, 0.12, '#f7f1de', '#3f7a6c', u);
      paper.rotation.x = -Math.PI / 2;
      paper.position.y = 0.008;
      const cc = new Kit(high);
      cc.box([0.19, 0.008, 0.14], '#e6b7a8');
      add(card, cc, { grain: 0.02 });
      card.add(paper);
      card.position.set(TRUNK[0] - 0.17, TRUNK[1] + 0.004, TRUNK[2] + 0.03);
      card.rotation.y = 0.24;
      // A flat cycle van, the ambulance of most villages.
      const v = new Kit(high),
        wheel = (x: number, z: number) => {
          v.ring(0.3, 0.018, '#2c2b2a', { at: [x, 0.32, z], turn: [0, 90, 0] }).ring(0.28, 0.008, '#a9adab', {
            at: [x, 0.32, z],
            turn: [0, 90, 0],
          });
          for (let i = 0; i < 9; i++) {
            const q = (i / 9) * Math.PI;
            v.rod(
              [x, 0.32 - Math.cos(q) * 0.28, z - Math.sin(q) * 0.28],
              [x, 0.32 + Math.cos(q) * 0.28, z + Math.sin(q) * 0.28],
              0.0022,
              '#b8bcb8',
            );
          }
        };
      wheel(-0.42, 0);
      wheel(0.42, 0);
      wheel(0, 1.5);
      v.rod([-0.42, 0.32, 0], [0.42, 0.32, 0], 0.016, '#54504a');
      for (let i = 0; i < 7; i++) v.box([0.118, 0.03, 1.15], grain, { at: [-0.375 + i * 0.125, 0.6, 0.05] });
      for (const z of [-0.45, 0.05, 0.55]) v.box([0.9, 0.05, 0.06], '#6a4a34', { at: [0, 0.565, z] });
      for (const s of [-1, 1]) v.rod([s * 0.38, 0.34, 0], [s * 0.38, 0.56, 0], 0.014, '#54504a');
      v.soft([0.78, 0.06, 0.9], 0.028, (p) => (Math.floor((p.x + 3) * 14) % 2 ? new THREE.Color('#c9604e') : new THREE.Color('#e9d8a8')), {
        at: [0, 0.645, 0.02],
      });
      v.pipe(
        [
          [0, 0.55, 0.6],
          [0, 0.5, 0.9],
          [0, 0.72, 1.32],
          [0, 0.32, 1.5],
        ],
        0.016,
        '#3f7a86',
        20,
      )
        .rod([0, 0.72, 1.32], [0, 1.0, 1.26], 0.013, '#3f7a86')
        .pipe(
          [
            [-0.26, 0.98, 1.08],
            [-0.2, 1.02, 1.26],
            [0.2, 1.02, 1.26],
            [0.26, 0.98, 1.08],
          ],
          0.011,
          '#9fa5a3',
          16,
        )
        .rod([0, 0.5, 0.9], [0, 0.84, 0.82], 0.013, '#3f7a86')
        .soft([0.14, 0.05, 0.24], 0.022, '#3a2f2a', { at: [0, 0.86, 0.82] });
      add(van, v, { grain: 0.04 });
      van.rotation.y = 1.25;
      group.add(bag, bank, phone, card, van);
    }

    /* Outside: a village in the rain at night, washed clean the next morning. */
    const dome = sky(
      u,
      day
        ? { top: '#7eb4cf', low: '#efe4c2', glow: '#ffe3a4', sun: new THREE.Vector3(0.4, 0.5, -1), cloud: 0.55 }
        : { top: '#131c33', low: '#2b3a58', glow: '#3d5078', sun: new THREE.Vector3(0.2, 0.3, -1), cloud: 0.9 },
    );
    const yard = new Kit(high);
    yard.add(
      new THREE.PlaneGeometry(26, 14, 26, 14).rotateX(-Math.PI / 2),
      (p) =>
        mix('#a98a62', '#7f9455', smooth(-4.2, -7.5, p.z + 0.6 * Math.sin(p.x * 1.3))).multiplyScalar(
          0.92 + 0.08 * Math.sin(p.x * 3 + p.z * 5),
        ),
      { at: [0, -0.14, -8.5], of: 'earth' },
    );
    hut(yard, [4.6, -0.14, -7.2], -20, '#a5b0a8', r);
    tree(yard, [-2.4, -0.14, -6.4], 3.4, r, high ? 2 : 1);
    tree(yard, [0.9, -0.14, -9.2], 4.0, r, 1);
    tree(yard, [-5.2, -0.14, -8.6], 3.8, r, 1);
    palm(yard, [2.6, -0.14, -8.6], 5.2, r);
    palm(yard, [-1.0, -0.14, -10.4], 5.8, r);
    crown(yard, [-1.4, 0.6, -4.6], [0.9, 0.9, 0.6], high ? 60 : 30, 0.34, r, '#5f8a45', '#a9bd62', 1.1);
    for (let i = 0; i < (high ? 16 : 8); i++) grass(yard, [-3 + r() * 7, -0.14, -5.4 - r() * 1.6], 0.24 + r() * 0.16, r);
    const far = new THREE.Mesh(
      yard.merge(),
      placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide, ...(day ? {} : { color: '#46587a' }) }),
    );
    far.frustumCulled = false;
    far.receiveShadow = day;
    const rain = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.4), streaks());
    rain.position.set(0, 1.4, Z0 - 0.9);
    rain.visible = !day;
    rain.renderOrder = 5;
    group.add(dome, far, rain);
    const shine = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 2.6).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({
        map: dots,
        color: '#ffe6b0',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    shine.position.set(1.55, 0.012, -0.75);
    shine.visible = day;
    group.add(shine);

    /* Seen only from inside: a warm light under her hand, and someone very small asleep in it. */
    const womb = small();
    womb.position.set(...WOMB);
    group.add(womb);

    let level = 0.3,
      seen = 0;
    const near: Record<string, number> = {};
    return {
      group,
      hero: 'hero',
      cast: day
        ? [
            { id: 'hero', who: 'nazma', at: [0, 0, 0], turn: 0, pose: 'belly' },
            { id: 'near', who: 'selim', at: [0.62, 0, 0], turn: -10, pose: 'toRight' },
            { id: 'by', who: 'khala', at: [-1.24, 0, 0.72], turn: 118, pose: 'sit' },
          ]
        : [
            { id: 'hero', who: 'nazma', at: [0, 0, 0], turn: 0, pose: 'belly' },
            { id: 'near', who: 'selim', at: [0.62, 0, 0], turn: -10, pose: 'toRight' },
            { id: 'lying', who: 'nazma', at: HER, turn: -90, pose: 'side' },
            { id: 'sleeper', who: 'selim', at: HIM, turn: -90, pose: 'asleep' },
          ],
      light: day
        ? { sun: '#fff0d0', sunAt: [1.8, 2.8, 2.8], sunPower: 2.6, sky: '#d5e2df', ground: '#94785a', fill: 1.05, air: 0.8 }
        : { sun: '#ffb876', sunAt: [2.6, 2.0, 2.0], sunPower: 2.1, sky: '#6f84ba', ground: '#584650', fill: 1.05, air: 0.4 },
      shots: day ? DAY : NIGHT,
      marks: (day
        ? {
            bag: [-0.52, BED + 0.16, -0.2],
            bank: [TRUNK[0] + 0.19, TRUNK[1] + 0.08, TRUNK[2] - 0.04],
            phone: [TRUNK[0] + 0.03, TRUNK[1] + 0.02, TRUNK[2] + 0.08],
            card: [TRUNK[0] - 0.17, TRUNK[1] + 0.02, TRUNK[2] + 0.03],
            van: [1.55, 0.72, -2.7],
            near: [0.62, 1.05, 0.08],
            belly: WOMB,
          }
        : {
            drip: [POT[0], 0.16, POT[2]],
            near: [0.62, 1.05, 0.08],
            belly: WOMB,
            lamp: [LAMP[0], LAMP[1] + 0.13, LAMP[2]],
            window: [(wx0 + wx1) / 2, 1.28, Z0],
          }) as Record<string, P3>,
      pull: 0,
      update(t, dt, moving, stretch, s, still) {
        const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
          dim = 1 - u.uDim.value;
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        (net.material as THREE.ShaderMaterial).uniforms.uT!.value = moving ? t : 1;
        hers.visible = !day && !s.away.includes('lying');
        his.visible = !day && !s.away.includes('sleeper');
        folded.visible = day || (!hers.visible && !his.visible);
        seen = to(seen, s.glow.includes('belly') ? 1 : 0, 1.8);
        womb.visible = seen > 0.01;
        const beat = (t * 2.3) % 1,
          w = (womb.material as THREE.ShaderMaterial).uniforms;
        w.uOn!.value = seen;
        w.uB!.value = moving ? Math.exp(-beat * 5) : 0.5;
        w.uT!.value = moving ? t : 1;
        if (!day) {
          const f = moving ? 0.93 + 0.07 * Math.sin(t * 9) * Math.sin(t * 5.3) : 1;
          halo.material.opacity = 0.62 * f * dim;
          (wash.material as THREE.MeshBasicMaterial).opacity = 0.34 * f * dim;
          flame.material.opacity = dim;
          glass.material.opacity = 0.3 * dim;
          const q = (rain.material as THREE.ShaderMaterial).uniforms;
          q.uT!.value = moving ? t : 1;
          q.uOn!.value = dim;
          // Every strain is one drip more: the water stands higher the more of them fall together.
          level = to(level, 0.3 + 0.7 * stretch, 0.9);
          const y = 0.02 + 0.13 * level,
            rad = 0.124 + (0.07 * (y - 0.016)) / 0.14,
            p = (pool.material as THREE.ShaderMaterial).uniforms;
          pool.position.y = y;
          pool.scale.set(rad, 1, rad);
          p.uT!.value = t;
          const hit = p.uHit!.value as THREE.Vector3[];
          drops.forEach((d, i) => {
            const on = i === 0 || stretch > i / 3 - 0.02,
              gap = 1.7 - 0.6 * stretch,
              c = moving ? (t / gap + i * 0.37) % 1 : 0.86 - i * 0.03,
              a = Math.max(0, (c - 0.62) / 0.38),
              { x, z } = d.userData as { x: number; z: number },
              topY = roofAt(POT[2] + z);
            d.visible = on && c > 0.3 && dim > 0.3;
            d.position.set(x, topY - (topY - y) * a * a, z);
            d.scale.set(1, a > 0 ? 1.2 + 1.6 * a : 0.4 + c, 1);
            hit[i]!.set(x / rad, z / rad, on ? c * gap : 9);
          });
          return;
        }
        const asked = s.touch.length > 0,
          done = (n: string) => (near[n] = to(near[n] ?? 0, (asked ? !s.touch.includes(n) : stretch < 0.05) ? 1 : 0, 3));
        bag.position.y = BED + 0.05 * Math.sin(Math.PI * done('bag'));
        bag.rotation.z = 0.12 * Math.sin(Math.PI * near.bag!);
        bank.rotation.y = 6.28 * done('bank');
        bank.position.y = TRUNK[1] + 0.05 * Math.sin(Math.PI * near.bank!);
        const ph = done('phone');
        phone.position.y = TRUNK[1] + 0.006 + 0.05 * ph;
        phone.rotation.x = 0.7 * ph;
        ((phone.getObjectByName('screen') as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = (0.15 + 0.85 * ph) * dim;
        const cd = done('card');
        card.position.y = TRUNK[1] + 0.004 + 0.06 * cd;
        card.rotation.x = 0.8 * cd;
        // The van comes to the door.
        const vn = done('van');
        van.position.set(1.75 + 1.5 * (1 - vn), -0.14, -3.2 - 1.3 * (1 - vn));
        (shine.material as THREE.MeshBasicMaterial).opacity = (0.75 - 0.4 * stretch) * dim;
      },
    };
  };
export const brishti = make(false);
export const sokal = make(true);

/** Rain past the window: long thin streaks, each column at its own pace. */
function streaks() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uT: { value: 0 }, uOn: { value: 1 } },
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform float uT, uOn; varying vec2 vU; float h(float n){ return fract(sin(n * 91.7) * 43758.5); }
      float layer(float n, float v){ float x = vU.x * n + vU.y * 1.5, i = floor(x), f = abs(fract(x) - .5), s = h(i), y = fract(vU.y * (1.6 + s) + uT * v * (.8 + .4 * s) + s * 7.); return smoothstep(.16, .0, f) * smoothstep(0., .1, y) * smoothstep(.42, .12, y); }
      void main(){ float a = layer(170., 2.1) * .5 + layer(300., 1.6) * .28; gl_FragColor = vec4(.68, .78, .95, a * uOn * .75); }`,
  });
}
/** The water in the bowl, with a ring for every drop. */
function water(u: { uDim: { value: number }; uMood: { value: number } }) {
  return new THREE.ShaderMaterial({
    transparent: true,
    uniforms: { uDim: u.uDim, uMood: u.uMood, uT: { value: 0 }, uHit: { value: [0, 1, 2].map(() => new THREE.Vector3(0, 0, 9)) } },
    vertexShader:
      'varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform float uDim, uMood, uT; uniform vec3 uHit[3]; varying vec2 vP; void main(){ float r = 0.; for (int i = 0; i < 3; i++) { float d = length(vP - uHit[i].xy), a = uHit[i].z; r += sin((d - a * .9) * 34.) * exp(-a * 1.7) * smoothstep(.22, .0, abs(d - a * .9)); }
      float sheen = smoothstep(.75, .1, length(vP - vec2(.35, -.3) + r * .08)); vec3 c = mix(vec3(.13, .17, .22), vec3(.95, .72, .44), sheen * .55) + r * vec3(.3, .34, .38); c = mix(c, vec3(dot(c, vec3(.33))), uMood * .5); gl_FragColor = vec4(c * (1. - .85 * uDim), .93);
      #include <colorspace_fragment>
      }`,
  });
}
/** Turned to the eye like a lamp seen through a hand: an even glow with a curled shape in it, no more than an outline. */
function small() {
  const q = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      uniforms: { uOn: { value: 0 }, uB: { value: 0 }, uT: { value: 0 } },
      vertexShader:
        'varying vec2 vP; void main(){ vP = position.xy; vec4 e = modelViewMatrix * vec4(0., 0., 0., 1.); e.xy += position.xy * .155; gl_Position = projectionMatrix * e; }',
      fragmentShader: `uniform float uOn, uB, uT; varying vec2 vP;
      float cap(vec2 p, vec2 a, vec2 b, float r, float s){ vec2 q = p - a, d = b - a; float h = clamp(dot(q, d) / dot(d, d), 0., 1.); return length(q - d * h) - mix(r, s, h); }
      float sm(float a, float b, float k){ float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
      void main(){ float sway = .05 * sin(uT * .6), c = cos(sway - .5), s = sin(sway - .5); vec2 p = mat2(c, -s, s, c) * vP * 1.35;
        float d = length((p - vec2(.12, .3)) * vec2(1., .94)) - .215; d = sm(d, cap(p, vec2(-.06, .1), vec2(-.2, -.2), .15, .19), .12); d = sm(d, cap(p, vec2(-.17, -.26), vec2(.17, -.16), .12, .075), .06); d = sm(d, cap(p, vec2(.17, -.16), vec2(.07, -.4), .07, .045), .03); d = sm(d, cap(p, vec2(.0, .04), vec2(.2, -.02), .055, .045), .03); d = sm(d, cap(p, vec2(.2, -.02), vec2(.2, .11), .045, .035), .02);
        float R = length(vP), glow = smoothstep(1., .12, R), body = smoothstep(.03, -.05, d), rim = smoothstep(.07, .0, abs(d)) * .5; vec3 k = mix(vec3(.93, .42, .27), vec3(1., .8, .55), glow * (.75 + .25 * uB)); k = mix(k, vec3(.98, .62, .47), body * .75); k += vec3(1., .75, .5) * rim * .35; float heart = smoothstep(.075, .0, length(p - vec2(-.05, .02))) * uB; k += vec3(1., .5, .4) * heart * .9;
        gl_FragColor = vec4(k, glow * (.86 + .14 * uB) * uOn);
        #include <colorspace_fragment>
      }`,
    }),
  );
  q.renderOrder = 26;
  q.frustumCulled = false;
  return q;
}
