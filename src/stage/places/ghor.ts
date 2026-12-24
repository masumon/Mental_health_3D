import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { isLying } from '../poses';
import { sky } from './outside';
import type { PlaceMaker, Shot } from './types';

/** Room, in its own metres: the bed runs along z with its head at the low end, the window beside it on the left. */
const X0 = -0.86,
  X1 = 2.0,
  Z0 = -1.28,
  Z1 = 1.75,
  H = 2.05,
  TOP = 2.65;
const BED = 0.41,
  WOOD = '#7a573c',
  FEET = 0.8;
const wz0 = -0.62,
  wz1 = 0.22,
  wy0 = 0.86,
  wy1 = 1.62,
  zm = (wz0 + wz1) / 2;
const TABLE: P3 = [1.02, 0.5, -0.92],
  FAN: P3 = [0.645, 0.5, -1.1],
  CORNER: P3 = [1.18, 0, 1.12];

const DAY: Record<string, Shot> = {
  wide: { target: [0.25, 0.78, 0.0], dir: [-0.3, 0.24, 1], radius: 1.1, fov: 48, tall: [0.0, 0.8, 0.0] },
  face: { target: [0, 1.14, 0.06], dir: [0.36, 0.04, 1], radius: 0.26, fov: 34 },
  pair: { target: [0.3, 0.92, 0.05], dir: [-0.12, 0.08, 1], radius: 0.6, fov: 42 },
  near: { target: [0.62, 1.06, 0.06], dir: [-0.45, 0.04, 1], radius: 0.3, fov: 36 },
  by: { target: [-0.72, 1.08, 0.8], dir: [1, 0.05, -0.08], radius: 0.32, fov: 38 },
  three: { target: [0.0, 0.85, 0.3], dir: [0.42, 0.24, 1], radius: 0.98, fov: 46, tall: [-0.1, 0.85, 0.3] },
  room: { target: [0.2, 0.86, -0.1], dir: [0.1, 0.34, 1], radius: 1.2, fov: 50, tall: [0.1, 0.86, -0.1] },
  touch: { target: [0.4, 0.82, 0.1], dir: [0.02, 0.3, 1], radius: 0.86, fov: 46, tall: [0.42, 0.6, 0.1] },
  table: { target: [0.84, 0.56, 0.66], dir: [-0.2, 0.5, 1], radius: 0.3, fov: 38 },
  window: { target: [0.1, 1.2, -1.1], dir: [0.2, 0.02, 1], radius: 0.62, fov: 40 },
};
const NIGHT: Record<string, Shot> = {
  wide: { target: [0.25, 0.62, -0.1], dir: [1, 0.55, 0.42], radius: 1.08, fov: 50, tall: [0.1, 0.6, -0.3] },
  top: { target: [0.06, 0.5, -0.3], dir: [0.2, 1, 0.3], radius: 0.85, fov: 46 },
  face: { target: [0, 0.6, -0.88], dir: [0.3, 1, 0.42], radius: 0.24, fov: 34 },
  cheek: { target: [0, 0.6, -0.84], dir: [1, 0.42, 0.5], radius: 0.25, fov: 34 },
  chest: { target: [0, 0.68, -0.44], dir: [1, 0.4, 0.62], radius: 0.4, fov: 38 },
  finger: { target: [0.29, 0.5, 0.04], dir: [0.85, 0.95, -0.5], radius: 0.19, fov: 36 },
  corner: { target: [0.72, 0.95, 0.9], dir: [-0.42, 0.26, -1], radius: 0.98, fov: 56, tall: [1.0, 0.95, 1.0] },
  switches: { target: [0, 1.4, Z0 + 0.05], dir: [0.28, -0.04, 1], radius: 0.34, fov: 36 },
  panel: { target: [0.02, 0.98, -1.0], dir: [0.42, 0.3, 1], radius: 0.7, fov: 44 },
  pair: { target: [0.48, 0.74, -0.42], dir: [0.12, 0.42, 1], radius: 0.76, fov: 46 },
  near: { target: [1.0, 1.02, -0.2], dir: [-0.85, 0.1, 0.55], radius: 0.32, fov: 38 },
  by: { target: [1.1, 1.0, 0.62], dir: [-1, 0.06, 0.1], radius: 0.36, fov: 38 },
  three: { target: [0.55, 0.72, 0.0], dir: [-0.72, 0.46, 1], radius: 0.98, fov: 62 },
  sleep: { target: [0.05, 0.6, -0.42], dir: [1, 0.5, 0.3], radius: 0.62, fov: 42 },
  window: { target: [X0 + 0.1, 1.1, -0.2], dir: [1, 0.12, 0.3], radius: 0.66, fov: 44 },
};

/**
 * One room under a tin roof, where a garment worker sleeps after the night shift.
 * At dawn he lies in bed; by day the same room is turned so that he sits on the edge of the same bed.
 */
const make =
  (day: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      room = new THREE.Group();
    const shell = new Kit(high),
      k = new Kit(high),
      m = new Kit(high).of('metal'),
      cover = new Kit(high),
      r = seeded(17);
    const grain = (p: THREE.Vector3) => mix(WOOD, '#9a7450', 0.5 + 0.5 * Math.sin(p.x * 44 + Math.sin(p.z * 6) * 2));

    /* Walls and roof of corrugated tin on a wooden frame. */
    const tin = (w: number, h: number, at: P3, turn: P3, base: string, light: string) => {
      const n = Math.max(6, Math.round((w / 0.085) * (high ? 6 : 4))),
        g = new THREE.PlaneGeometry(w, h, n, 5),
        p = g.attributes.position!;
      for (let i = 0; i < p.count; i++) p.setZ(i, 0.011 * Math.sin((p.getX(i) / 0.085) * Math.PI * 2));
      g.computeVertexNormals();
      const seed = r() * 9;
      shell.add(
        g,
        (q) => {
          const rust = smooth(
            0.35,
            1,
            Math.sin(q.x * 3.1 + seed) * Math.sin(q.z * 2.3 + q.y * 1.7 + seed * 2) + 0.35 * smooth(0.5, 0, q.y),
          );
          return mix(base, light, 0.5 + 0.5 * Math.sin(q.y * 1.3 + q.z + seed)).lerp(new THREE.Color('#9a6544'), rust * 0.42);
        },
        { at, turn, of: 'metal' },
      );
    };
    const A = '#6f8f8c',
      B = '#8fa9a2';
    tin(wz0 - Z0, H, [X0, H / 2, (Z0 + wz0) / 2], [0, 90, 0], A, B);
    tin(Z1 - wz1, H, [X0, H / 2, (wz1 + Z1) / 2], [0, 90, 0], A, B);
    tin(wz1 - wz0, wy0, [X0, wy0 / 2, zm], [0, 90, 0], A, B);
    tin(wz1 - wz0, H - wy1, [X0, (H + wy1) / 2, zm], [0, 90, 0], A, B);
    tin(X1 - X0, TOP, [(X0 + X1) / 2, TOP / 2, Z0], [0, 0, 0], A, B);
    // By day we look in from where this wall stands, so it is left out: its ridges would cut across the picture.
    if (!day) tin(Z1 - Z0, H, [X1, H / 2, (Z0 + Z1) / 2], [0, -90, 0], A, B);
    const d0 = 1.12,
      d1 = 1.84,
      dh = 1.78;
    tin(d0 - X0, TOP, [(X0 + d0) / 2, TOP / 2, Z1], [0, 180, 0], A, B);
    tin(X1 - d1, TOP, [(d1 + X1) / 2, TOP / 2, Z1], [0, 180, 0], A, B);
    tin(d1 - d0, TOP - dh, [(d0 + d1) / 2, (TOP + dh) / 2, Z1], [0, 180, 0], A, B);
    const half = (X1 - X0) / 2,
      xm = (X0 + X1) / 2,
      pitch = Math.atan2(TOP - H, half) * THREE.MathUtils.RAD2DEG,
      slope = Math.hypot(half, TOP - H);
    for (const s of [-1, 1]) {
      // Ridges run down the slope, so the sheet is laid with its width along the room.
      const n = Math.round(((Z1 - Z0) / 0.085) * (high ? 6 : 4)),
        g = new THREE.PlaneGeometry(slope, Z1 - Z0, 3, n),
        p = g.attributes.position!;
      for (let i = 0; i < p.count; i++) p.setZ(i, 0.011 * Math.sin((p.getY(i) / 0.085) * Math.PI * 2));
      g.computeVertexNormals();
      g.rotateX(Math.PI / 2);
      shell.add(g, (q) => mix('#7b8f8c', '#a4b1a6', 0.5 + 0.5 * Math.sin(q.z * 2 + q.x)), {
        at: [xm + (s * half) / 2, (H + TOP) / 2, (Z0 + Z1) / 2],
        turn: [0, 0, -s * pitch],
        of: 'metal',
      });
    }
    for (const z of [Z0 + 0.05, Z1 - 0.05]) {
      shell.rod([X0, H, z], [X1, H, z], 0.03, WOOD);
      shell.rod([X0 + 0.03, 0, z], [X0 + 0.03, H, z], 0.032, '#8a6a4a');
    }
    shell.rod([xm, TOP - 0.03, Z0], [xm, TOP - 0.03, Z1], 0.03, WOOD);
    // An earth floor wiped smooth, with a mat.
    shell.add(
      new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 20, 20).rotateX(-Math.PI / 2),
      (p) => mix('#94785a', '#7a6149', 0.45 + 0.3 * Math.sin(p.x * 2.6 + 1) * Math.sin(p.z * 3.1)),
      { at: [xm, 0, (Z0 + Z1) / 2], of: 'mud' },
    );
    k.sheet(
      [0, 1].map((i) => Array.from({ length: 11 }, (_, j) => [0.78 + j * 0.105, 0.006, -0.35 + i * 1.15] as P3)),
      (p) => (Math.floor((p.x + 5) * 19) % 2 ? new THREE.Color('#b9854e') : new THREE.Color('#d0ab6c')),
      { of: 'straw' },
    );

    /* Window with rods; the door stands a hand's width open. */
    for (const y of [wy0, wy1]) k.box([0.08, 0.045, wz1 - wz0 + 0.06], WOOD, { at: [X0, y, zm] });
    for (const z of [wz0, wz1]) k.box([0.07, wy1 - wy0, 0.045], WOOD, { at: [X0, (wy0 + wy1) / 2, z] });
    for (let i = 1; i < 7; i++) k.rod([X0, wy0, wz0 + (i * (wz1 - wz0)) / 7], [X0, wy1, wz0 + (i * (wz1 - wz0)) / 7], 0.007, '#6f7674');
    for (const x of [d0, d1]) k.box([0.06, dh, 0.07], WOOD, { at: [x, dh / 2, Z1] });
    k.box([d1 - d0, 0.06, 0.07], WOOD, { at: [(d0 + d1) / 2, dh, Z1] });
    k.box(
      [d1 - d0 - 0.08, dh - 0.05, 0.03],
      (p) =>
        Math.abs(((p.x + 9) % 0.17) - 0.085) < 0.006
          ? new THREE.Color('#6d5a44')
          : mix('#a08560', '#b89a70', 0.5 + 0.5 * Math.sin(p.y * 3)),
      { at: [d1 - 0.36, dh / 2, Z1 - 0.13], turn: [0, 24, 0] },
    );

    /* The bed: a plain wooden chowki, a thin mattress, two pillows. */
    k.box([1.26, 0.05, 2.12], grain, { at: [-0.16, 0.29, -0.1] });
    for (const x of [-0.74, 0.42]) for (const z of [-1.1, 0.9]) k.box([0.07, 0.3, 0.07], WOOD, { at: [x, 0.15, z] });
    k.soft(
      [1.24, 0.095, 2.08],
      0.04,
      (p) => {
        const a = Math.abs(((p.x + 9.05) % 0.3) - 0.15),
          b = Math.abs(((p.z + 9.1) % 0.3) - 0.15),
          f = Math.hypot(a, b);
        return f < 0.045
          ? new THREE.Color('#c9705a')
          : f < 0.075
            ? new THREE.Color('#e7c98a')
            : mix('#dcd8c4', '#cfd6c6', 0.5 + 0.5 * Math.sin(p.x * 5 + p.z * 4));
      },
      { at: [-0.16, BED - 0.048, -0.1] },
    );
    k.soft([0.46, 0.09, 0.3], 0.042, (p) => (Math.abs(p.x) > 0.19 ? new THREE.Color('#d98c68') : new THREE.Color('#efe6cf')), {
      at: [0, BED + 0.032, -0.93],
    });
    k.soft([0.38, 0.1, 0.28], 0.048, '#a9c2b8', { at: [-0.5, BED + 0.045, -0.95], turn: [0, 9, 0] });
    // Under it: a trunk, a sack of rice, his shoes for the factory.
    k.soft([0.4, 0.2, 0.62], 0.01, (p) => (p.y > 0.18 ? new THREE.Color('#b9584a') : new THREE.Color('#a04a3e')), { at: [0.2, 0.11, 0.1] });
    for (const [z, a] of [
      [0.72, 82],
      [0.82, 95],
    ] as const)
      k.soft([0.085, 0.045, 0.24], 0.018, '#3f3a38', { at: [0.62, 0.024, z], turn: [0, a, 0] });

    /* Beside the bed: a small table with a phone, a glass of tea and a clock; a table fan on a stool. */
    k.soft([0.46, 0.03, 0.4], 0.008, grain, { at: [TABLE[0], TABLE[1] - 0.015, TABLE[2]] });
    for (const x of [-0.19, 0.19])
      for (const z of [-0.16, 0.16])
        k.box([0.035, TABLE[1] - 0.03, 0.035], WOOD, { at: [TABLE[0] + x, (TABLE[1] - 0.03) / 2, TABLE[2] + z] });
    k.soft([0.23, 0.03, 0.23], 0.01, grain, { at: [FAN[0], FAN[1] - 0.015, FAN[2]] });
    for (const x of [-0.08, 0.08])
      for (const z of [-0.08, 0.08]) k.rod([FAN[0] + x * 1.15, 0, FAN[2] + z * 1.15], [FAN[0] + x, FAN[1] - 0.03, FAN[2] + z], 0.014, WOOD);
    k.turned(
      [
        [0, 0],
        [0.09, 0],
        [0.095, 0.02],
        [0.03, 0.04],
        [0.016, 0.05],
        [0.016, 0.17],
        [0, 0.17],
      ],
      '#4f8aa0',
      { at: [FAN[0], FAN[1], FAN[2]] },
    );
    // Kitchen things on a shelf, a pitcher, clothes on a line.
    for (const y of [1.12, 1.42]) k.box([0.86, 0.025, 0.22], grain, { at: [-0.38, y, Z1 - 0.13] });
    for (let i = 0; i < 4; i++)
      m.turned(
        [
          [0, 0],
          [0.05, 0],
          [0.088 - i * 0.006, 0.06],
          [0.082 - i * 0.006, 0.06],
          [0.045, 0.008],
        ],
        '#b8bfbb',
        { at: [-0.68 + i * 0.19, 1.435, Z1 - 0.13] },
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
      '#a8b0ad',
      { at: [-0.64, 1.135, Z1 - 0.13] },
    );
    m.turned(
      [
        [0, 0],
        [0.075, 0],
        [0.095, 0.06],
        [0.085, 0.11],
        [0.092, 0.115],
        [0, 0.11],
      ],
      '#b4bab4',
      { at: [-0.38, 1.135, Z1 - 0.13] },
    );
    for (const [i, c] of ['#c9704a', '#d8b04c', '#6f9a63'].entries())
      k.turned(
        [
          [0, 0],
          [0.035, 0],
          [0.036, 0.09],
          [0, 0.092],
        ],
        c,
        { at: [-0.2 + i * 0.08, 1.135, Z1 - 0.13] },
      );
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
      { at: [0.82, 0, 1.5] },
    );
    shell.pipe(
      [
        [0.5, 1.86, Z0 + 0.1],
        [1.2, 1.78, Z0 + 0.09],
        [X1 - 0.05, 1.86, Z0 + 0.1],
      ],
      0.004,
      '#d8d2c0',
      12,
    );
    const hang = (x: number, w: number, h: number, c: string, b?: string) => {
      const rows: P3[][] = [];
      for (let i = 0; i <= 8; i++)
        rows.push(
          Array.from(
            { length: 13 },
            (_, j) =>
              [x + (j / 12 - 0.5) * w * (1 - 0.1 * (i / 8)), 1.8 - (i / 8) * h, Z0 + 0.1 + 0.02 * Math.sin(j * 1.2 + i * 0.3)] as P3,
          ),
        );
      k.sheet(rows, (p) =>
        b && (Math.floor(p.y * 20) % 3 === 0 || Math.floor((p.x + 5) * 20) % 3 === 0) ? new THREE.Color(b) : new THREE.Color(c),
      );
    };
    hang(0.78, 0.34, 0.6, '#5b86a4');
    hang(1.18, 0.36, 0.7, '#c9705a', '#e8d2a8');
    hang(1.62, 0.44, 0.82, '#3f7a6c', '#79a58c');
    // The net is rolled along the wall at the head of the bed, away from the people under it.
    const net: P3[][] = Array.from({ length: 27 }, (_, i) => {
      const e = i / 26,
        q = 0.05 * Math.sin(Math.PI * Math.min(1, 0.06 + e * 0.88)) ** 0.35 + 0.006 * Math.sin(i * 1.9);
      return Array.from({ length: 19 }, (_, j) => {
        const c = (j / 18) * Math.PI * 2,
          f = q * (1 + 0.13 * Math.sin(j * 2.1 + i * 0.35));
        return [-0.8 + e * 1.12, 1.88 - 0.03 * Math.sin(Math.PI * e) + Math.sin(c) * f, Z0 + 0.09 + Math.cos(c) * f] as P3;
      });
    });
    k.of('cloth')
      .sheet(net, (p) => mix('#a9c0b8', '#cfdcd4', 0.5 + 0.5 * Math.sin(p.y * 170 + p.x * 21)))
      .of(null);
    // Two cane stools for the people who sit with him.
    const mora = (x: number, z: number) =>
      k.turned(
        [
          [0, 0],
          [0.17, 0],
          [0.175, 0.03],
          [0.11, 0.19],
          [0.12, 0.22],
          [0.175, 0.37],
          [0.18, 0.4],
          [0, BED],
        ],
        (p) => (Math.floor(Math.atan2(p.z - z, p.x - x) * 7 + p.y * 9) % 2 ? new THREE.Color('#c29a5e') : new THREE.Color('#a67c48')),
        { at: [x, 0, z], of: 'straw' },
      );
    if (!day) mora(1.0, -0.2);
    mora(1.12, 0.62);

    const mat = placeMaterial(u, { grain: 0.09, side: THREE.DoubleSide });
    const walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.06, roughness: 0.7 })),
      things = new THREE.Mesh(k.merge(), mat),
      metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.35, metalness: 0.45, grain: 0 }));
    for (const x of [walls, things, metal]) {
      x.castShadow = x !== walls;
      x.receiveShadow = true;
      x.frustumCulled = false;
    }
    room.add(walls, things, metal);

    /* A stitched quilt over the legs; it lies differently when he sleeps on his side. */
    const quilt = (over: boolean) => {
      const n = 34,
        rows: P3[][] = [],
        L = 0.98,
        z0 = FEET + 0.17;
      for (let i = 0; i <= 26; i++) {
        const t = i / 26,
          z = z0 - t * L,
          toe = Math.exp(-(((z - FEET - 0.02) / 0.09) ** 2)),
          w = 0.31 + (over ? 0.07 : 0.02 * t);
        const hgt = smooth(0, 0.08, t) * (over ? 0.335 + 0.13 * smooth(0.05, 0.6, t) : 0.29 + 0.02 * t + 0.02 * toe);
        rows.push(
          Array.from({ length: n + 1 }, (_, j) => {
            const q = (j / n) * 2 - 1,
              x = q * (w + 0.17),
              a = Math.abs(x) / w,
              dome = a < 1 ? Math.pow(Math.cos(a * Math.PI * 0.5), 0.5) : 0,
              dip = over ? 0 : 0.03 * Math.exp(-((x / 0.05) ** 2)) * (1 - t * 0.6);
            const fold =
              0.008 * Math.sin(x * 34 + z * 9) + 0.006 * Math.sin(z * 41 + x * 13) + 0.016 * Math.sin(z * 11 + x * 5) * (1 - dome);
            return [x + (over ? -0.04 : 0), BED + 0.014 + Math.max(0, hgt * dome - dip) + Math.abs(fold), z] as P3;
          }),
        );
      }
      const g = new Kit(high);
      g.sheet(rows, (p) => {
        const row = Math.floor((p.z + 4) / 0.052),
          c = ['#c9604e', '#e9dfc6', '#3f7f78', '#e9dfc6', '#d9a24e', '#e9dfc6'][row % 6]!;
        return Math.abs(p.x) > 0.43 || p.z > z0 - 0.05 || p.z < z0 - L + 0.05
          ? new THREE.Color('#8f3f38')
          : mix(c, '#fff6e0', 0.12 + 0.1 * Math.sin(p.x * 60));
      });
      const q = new THREE.Mesh(g.merge(), mat);
      q.castShadow = q.receiveShadow = true;
      q.frustumCulled = false;
      return q;
    };
    const flat = quilt(false),
      turned = quilt(true);
    cover.soft(
      [0.5, 0.09, 0.4],
      0.04,
      (p) => {
        const c = ['#c9604e', '#e9dfc6', '#3f7f78', '#d9a24e'][Math.floor((p.z + 4) / 0.05) % 4]!;
        return new THREE.Color(c);
      },
      { at: [-0.44, BED + 0.045, 0.62], turn: [0, 8, 0] },
    );
    const folded = new THREE.Mesh(cover.merge(), mat);
    folded.castShadow = folded.receiveShadow = true;
    room.add(flat, turned, folded);

    /* Things that answer: the curtain, the phone, the tea, the fan. */
    const curtain = new THREE.Mesh(curtainSheet(), placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide }));
    curtain.castShadow = true;
    curtain.position.set(X0 + 0.055, wy1 + 0.07, wz1 + 0.07);
    const phone = new THREE.Group(),
      body = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.009, 0.15), placeMaterial(u, { grain: 0, roughness: 0.4 }));
    body.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(72).fill(0.09), 3));
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.066, 0.138).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: '#bfe2ff', transparent: true }),
    );
    screen.position.y = 0.0056;
    phone.add(body, screen);
    phone.position.set(TABLE[0] - 0.12, TABLE[1] + 0.006, TABLE[2] + 0.06);
    phone.rotation.y = 0.35;
    const glassKit = new Kit(high);
    glassKit.turned(
      [
        [0, 0],
        [0.028, 0],
        [0.034, 0.085],
        [0.03, 0.085],
        [0.026, 0.006],
      ],
      '#dfe6df',
    );
    glassKit.turned(
      [
        [0, 0.066],
        [0.031, 0.066],
      ],
      '#8f4f26',
    );
    glassKit.turned(
      [
        [0, 0.004],
        [0.027, 0.004],
        [0.031, 0.066],
      ],
      '#a45c2c',
    );
    const tea = new THREE.Mesh(glassKit.merge(), placeMaterial(u, { roughness: 0.3, grain: 0, side: THREE.DoubleSide }));
    tea.position.set(TABLE[0] + 0.03, TABLE[1], TABLE[2] + 0.11);
    tea.castShadow = true;
    const dots = softDot(),
      steam = [0, 1, 2].map(() => {
        const q = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: dots, color: '#ffffff', transparent: true, opacity: 0, depthWrite: false }),
        );
        room.add(q);
        return q;
      });
    const clockFace = clock();
    clockFace.position.set(TABLE[0] + 0.12, TABLE[1] + 0.075, TABLE[2] - 0.06);
    clockFace.rotation.y = day ? 1.25 : 0.7;
    const fanHead = new THREE.Group(),
      fk = new Kit(high);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      fk.soft([0.09, 0.055, 0.006], 0.002, '#7fc0cf', { at: [Math.cos(a) * 0.062, Math.sin(a) * 0.062, 0], turn: [0, 0, (i / 3) * 360] });
    }
    const blades = new THREE.Mesh(fk.merge(), placeMaterial(u, { grain: 0 }));
    const cage = new Kit(high);
    for (const z of [-0.035, 0.035]) for (const q of [0.05, 0.09, 0.13]) cage.ring(q, 0.0022, '#c7d2cf', { at: [0, 0, z] });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      cage.pipe(
        [
          [0, 0, 0.045],
          [Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0.04],
          [Math.cos(a) * 0.132, Math.sin(a) * 0.132, 0],
          [Math.cos(a) * 0.09, Math.sin(a) * 0.09, -0.04],
        ],
        0.0016,
        '#c7d2cf',
        6,
      );
    }
    cage.turned(
      [
        [0, 0],
        [0.035, 0],
        [0.04, 0.07],
        [0, 0.085],
      ],
      '#4f8aa0',
      { at: [0, 0, -0.04], turn: [-90, 0, 0] },
    );
    fanHead.add(blades, new THREE.Mesh(cage.merge(), placeMaterial(u, { grain: 0, roughness: 0.4 })));
    fanHead.position.set(FAN[0], FAN[1] + 0.29, FAN[2]);
    room.add(curtain, phone, tea, clockFace, fanHead);

    /* Light that finds its way in: thin bright gaps between the sheets, and the glow of the window and the door. */
    const glare = new THREE.MeshBasicMaterial({ color: day ? '#fff2cc' : '#ffcf94', transparent: true, opacity: 1, fog: false });
    const gaps = new THREE.Group();
    for (const [z, y, h] of [
      [-1.02, 1.0, 1.5],
      [0.62, 1.1, 1.7],
      [1.18, 0.9, 1.4],
      [1.52, 1.2, 1.2],
    ] as const) {
      const q = new THREE.Mesh(new THREE.PlaneGeometry(0.008, h), glare);
      q.position.set(X0 + 0.016, y, z);
      q.rotation.y = Math.PI / 2;
      gaps.add(q);
    }
    const door = new THREE.Mesh(new THREE.PlaneGeometry(0.34, dh - 0.06), glare);
    door.position.set(d0 + 0.17, dh / 2, Z1 + 0.02);
    door.rotation.y = Math.PI;
    gaps.add(door);
    const beam = beamMesh(day ? '#fff0cf' : '#ffc78a', X0, wz0, wz1, wy0, wy1);
    room.add(gaps, beam);

    /* Fear's own things: a soft shape in the corner, a weight on the chest, and two switches that belong together. */
    const shade = shadeMesh(),
      weight = weightMesh();
    shade.position.set(...CORNER);
    weight.position.set(0.02, BED + 0.33, -0.44);
    room.add(shade, weight);
    const box = new Kit(high);
    box.soft([0.44, 0.24, 0.025], 0.01, '#e9e2cc', { at: [0, 1.32, Z0 + 0.03] });
    for (const s of [-1, 1]) box.soft([0.062, 0.095, 0.014], 0.006, '#cfc6aa', { at: [s * 0.11, 1.33, Z0 + 0.046] });
    box.pipe(
      [
        [-0.11, 1.44, Z0 + 0.03],
        [-0.11, 1.6, Z0 + 0.03],
        [-0.11, 1.64, Z0 + 0.09],
      ],
      0.005,
      '#4c4a46',
      8,
    );
    box.pipe(
      [
        [0.11, 1.44, Z0 + 0.03],
        [0.11, 1.6, Z0 + 0.03],
        [0.11, 1.64, Z0 + 0.09],
      ],
      0.005,
      '#4c4a46',
      8,
    );
    box.turned(
      [
        [0.026, 0],
        [0.026, 0.05],
        [0, 0.055],
      ],
      '#3f3d3a',
      { at: [-0.11, 1.6, Z0 + 0.09] },
    );
    box.turned(
      [
        [0.026, 0],
        [0.026, 0.05],
        [0, 0.055],
      ],
      '#3f3d3a',
      { at: [0.11, 1.6, Z0 + 0.09] },
    );
    const plate = new THREE.Mesh(box.merge(), placeMaterial(u, { grain: 0.02 }));
    const switches = (['জাগা', 'নড়া'] as const).map((word, i) => {
      const x = i ? 0.11 : -0.11,
        lever = new THREE.Mesh(
          new THREE.BoxGeometry(0.026, 0.05, 0.02),
          new THREE.MeshStandardMaterial({ color: '#f7f2e2', roughness: 0.5 }),
        );
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.036, 16, 12), new THREE.MeshBasicMaterial({ color: '#5a5852' })),
        halo = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: dots,
            color: '#ffcf7a',
            transparent: true,
            opacity: 0,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        );
      lever.position.set(x, 1.33, Z0 + 0.056);
      bulb.position.set(x, 1.565, Z0 + 0.09);
      halo.position.set(x, 1.56, Z0 + 0.12);
      halo.scale.setScalar(0.34);
      const name = board(word, 0.15, 0.06, '#e9e2cc', '#4a3a2c', u);
      name.position.set(x, 1.247, Z0 + 0.044);
      return { lever, bulb, halo, name, now: 0 };
    });
    const panel = new THREE.Group();
    panel.add(plate, ...switches.flatMap((s) => [s.lever, s.bulb, s.halo, s.name]));
    room.add(panel);

    /* Outside the window and the door. */
    const dome = sky(
      u,
      day
        ? { top: '#9cc4d6', low: '#eadcb8', glow: '#ffdf9a', sun: new THREE.Vector3(-1, 0.6, 0.2), cloud: 0.5 }
        : { top: '#41537c', low: '#e2a27e', glow: '#ff9d5c', sun: new THREE.Vector3(-1, 0.12, -0.12), cloud: 0.6 },
    );
    const green = new Kit(high);
    for (let i = 0; i < 5; i++) tree(green, [-4.4 - r() * 2, -0.2, -3 + i * 1.6], 2.4 + r(), r, 1);
    green.box([0.05, 1.4, 7], day ? '#a99274' : '#7a6a68', { at: [-3.4, 0.6, 0] });
    const far = new THREE.Mesh(green.merge(), placeMaterial(u, { grain: 0.05 }));
    far.frustumCulled = false;
    room.add(far);
    group.add(dome, room);

    /* By day the same room is turned, so that he faces us from the edge of the bed. */
    const shots: Record<string, Shot> = day ? DAY : NIGHT;
    const EDGE: P3 = [0.3, 0, -0.12];
    const w = (p: P3): P3 => (day ? [-(p[2] - EDGE[2]), p[1], p[0] - EDGE[0]] : p);
    if (day) {
      room.rotation.y = -Math.PI / 2;
      room.position.set(-EDGE[2] * -1, 0, -EDGE[0]);
    }

    let spin = 0,
      close = day ? 0 : 0.08,
      face = 0,
      cup = 1,
      dread = 0,
      push = 0;
    const HALO = new THREE.Color('#ffe3a6'),
      OFF = new THREE.Color('#5a5852');
    return {
      group,
      hero: 'hero',
      cast: day
        ? [
            { id: 'hero', who: 'sohel', at: [0, 0, 0], turn: 0, pose: 'tired' },
            { id: 'near', who: 'moyna', at: [0.62, 0, 0.0], turn: -10, pose: 'toRight' },
            { id: 'by', who: 'dadi', at: [w([1.12, 0, 0.62])[0], 0, w([1.12, 0, 0.62])[2]], turn: 132, pose: 'sit' },
          ]
        : [
            { id: 'hero', who: 'sohel', at: [0, BED - 0.07, FEET], turn: 0, pose: 'asleep' },
            { id: 'near', who: 'moyna', at: [1.0, 0, -0.2], turn: -100, pose: 'sit' },
            { id: 'by', who: 'dadi', at: [1.12, 0, 0.62], turn: -125, pose: 'sit' },
          ],
      light: day
        ? { sun: '#ffe0ae', sunAt: [1.2, 2.8, 3.2], sunPower: 2.6, sky: '#cdd9d2', ground: '#8f7354', fill: 1.0, air: 0.8 }
        : { sun: '#ffb987', sunAt: [-3.0, 2.3, -1.5], sunPower: 2.4, sky: '#7f93c2', ground: '#54465a', fill: 1.05, air: 0.45 },
      shots,
      marks: Object.fromEntries(
        Object.entries({
          window: [X0 + 0.06, 1.24, zm],
          phone: [TABLE[0] - 0.12, TABLE[1] + 0.02, TABLE[2] + 0.06],
          tea: [TABLE[0] + 0.03, TABLE[1] + 0.07, TABLE[2] + 0.11],
          clock: [TABLE[0] + 0.12, TABLE[1] + 0.08, TABLE[2] - 0.05],
          fan: [FAN[0], FAN[1] + 0.29, FAN[2] + 0.03],
          shade: [CORNER[0], 1.0, CORNER[2]],
          weight: [0, BED + 0.3, -0.47],
          mind: [-0.11, 1.56, Z0 + 0.1],
          body: [0.11, 1.56, Z0 + 0.1],
          chest: [0, BED + 0.24, -0.42],
          finger: [0.3, BED + 0.07, 0.12],
          shoulder: [0.2, BED + 0.2, -0.56],
          near: [1.0, 0.98, -0.2],
          pillow: [0, BED + 0.1, -0.93],
        } satisfies Record<string, P3>).map(([n, p]) => [n, w(p as P3)]),
      ),
      update(t, dt, moving, stretch, s, still) {
        const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt));
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        const dim = 1 - 0.8 * u.uDim.value,
          asked = s.touch.length > 0,
          done = (n: string) => (asked ? !s.touch.includes(n) : stretch < 0.05);
        const pose = s.poses.hero ?? (day ? 'tired' : 'asleep'),
          lies = isLying(pose);
        flat.visible = lies && pose !== 'side';
        turned.visible = pose === 'side';
        folded.visible = !lies;
        if (moving && !(day && !done('fan'))) spin += dt * 16;
        blades.rotation.z = spin;
        fanHead.rotation.y = (day ? 0.9 : -0.35) + 0.3 * Math.sin(t * 0.5);
        close = to(close, day ? (done('window') ? 1 : 0) : s.glow.includes('curtain') ? 1 : 0.08, 1.6);
        curtain.scale.z = 0.24 + 0.76 * close;
        face = to(face, day && done('phone') ? 1 : 0, 4);
        phone.rotation.z = Math.PI * face;
        phone.position.y = TABLE[1] + 0.006 + 0.09 * Math.sin(Math.PI * face);
        (screen.material as THREE.MeshBasicMaterial).opacity = (1 - face) * dim;
        cup = to(cup, day && done('tea') ? 0 : 1, 3);
        tea.scale.setScalar(0.001 + cup);
        tea.visible = cup > 0.02;
        steam.forEach((q, i) => {
          const c = (t * 0.22 + i / 3) % 1;
          q.position.set(tea.position.x + 0.012 * Math.sin(t + i * 2), tea.position.y + 0.09 + c * 0.16, tea.position.z);
          q.scale.setScalar(0.03 + 0.06 * c);
          q.material.opacity = 0.3 * Math.sin(Math.PI * c) * cup * dim;
        });
        const lit = (day ? 1 - 0.86 * close : 0.75) * dim;
        (beam.material as THREE.ShaderMaterial).uniforms.uOn!.value = lit * (day ? 0.5 : 0.42);
        glare.opacity = (day ? 0.95 - 0.55 * close : 0.9) * dim;
        // Fear draws the shape. It goes when mind and body are awake together.
        panel.visible = !day || s.glow.includes('mind') || s.glow.includes('body');
        switches.forEach((q, i) => {
          q.now = to(q.now, s.glow.includes(i ? 'body' : 'mind') ? 1 : 0, 6);
          const f = moving && q.now > 0.05 && q.now < 0.9 ? 0.6 + 0.4 * Math.sin(t * 40) : 1;
          q.lever.rotation.x = 0.5 - q.now;
          q.halo.material.opacity = 0.75 * q.now * f;
          (q.bulb.material as THREE.MeshBasicMaterial).color.copy(OFF).lerp(HALO, q.now * f);
        });
        dread = to(dread, day ? 0 : stretch, 1.4);
        shade.visible = !day && dread > 0.01;
        (shade.material as THREE.ShaderMaterial).uniforms.uOn!.value = dread * (1 - u.uDim.value);
        (shade.material as THREE.ShaderMaterial).uniforms.uT!.value = moving ? t : 0.7;
        shade.scale.set(1 + 0.05 * Math.sin(t * 0.8), 0.94 + 0.08 * dread, 1);
        push = to(push, s.glow.includes('weight') ? 1 : 0, 1.6);
        weight.visible = push > 0.01;
        (weight.material as THREE.ShaderMaterial).uniforms.uOn!.value = push;
        (weight.material as THREE.ShaderMaterial).uniforms.uT!.value = moving ? t : 0.7;
        weight.position.y = BED + 0.46 - 0.18 * push + 0.012 * Math.sin(t * 1.7);
      },
    };
  };
export const ghor = make(false);
export const bela = make(true);

/** Cloth on a rail, gathered at the end where z is 0 and drawn along -z. */
export function curtainSheet() {
  const g = new THREE.PlaneGeometry(1, 1, 60, 14),
    p = g.attributes.position!,
    c = new Float32Array(p.count * 3),
    a = new THREE.Color('#c77b5a'),
    b = new THREE.Color('#e9c98f'),
    W = wz1 - wz0 + 0.16,
    L = wy1 - wy0 + 0.2;
  for (let i = 0; i < p.count; i++) {
    const s = p.getX(i) + 0.5,
      y = 0.5 - p.getY(i),
      v = Math.sin(s * 58);
    p.setXYZ(i, 0.018 * v * (0.6 + 0.4 * y), -y * L, -s * W);
    (Math.abs(((s * 10) % 1) - 0.5) < 0.12 && Math.abs(((y * 7) % 1) - 0.5) < 0.16 ? b : a)
      .clone()
      .multiplyScalar(0.9 + 0.1 * v)
      .toArray(c, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  g.computeVertexNormals();
  return g;
}
const VS =
  'varying vec3 vP, vN, vE; void main(){ vP = position; vN = normalize(normalMatrix * normal); vec4 e = modelViewMatrix * vec4(position, 1.); vE = normalize(-e.xyz); gl_Position = projectionMatrix * e; }';
const NOISE =
  'float h(vec3 p){ return fract(sin(dot(p, vec3(41.3, 289.1, 97.7))) * 43758.5); } float n(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }';
/** Someone who is not there: no face, no edge, only a darker place in the dark. */
function shadeMesh() {
  const pts: [number, number][] = [
    [0.0, 0.0],
    [0.3, 0.02],
    [0.29, 0.3],
    [0.25, 0.75],
    [0.24, 1.05],
    [0.27, 1.25],
    [0.25, 1.36],
    [0.13, 1.45],
    [0.085, 1.5],
    [0.12, 1.57],
    [0.135, 1.66],
    [0.11, 1.75],
    [0.05, 1.8],
    [0, 1.81],
  ];
  const g = new THREE.LatheGeometry(new THREE.SplineCurve(pts.map((p) => new THREE.Vector2(...p))).getPoints(48), 32);
  g.scale(1, 1, 0.7);
  g.computeVertexNormals();
  const m = new THREE.Mesh(
    g,
    soft(
      'vec3(.035, .045, .085)',
      'pow(clamp(f, 0., 1.), 1.1) * 1.08 * smoothstep(-.02, .35, vP.y) * (.82 + .3 * n(vP * 5. - vec3(0., uT * .5, 0.)))',
    ),
  );
  m.renderOrder = 8;
  return m;
}
function weightMesh() {
  const g = new THREE.SphereGeometry(0.3, 32, 20);
  g.scale(1, 0.55, 0.9);
  const m = new THREE.Mesh(
    g,
    soft('vec3(.05, .055, .1)', 'pow(clamp(f, 0., 1.), 1.3) * .95 * (.75 + .4 * n(vP * 9. + vec3(0., -uT * .4, 0.)))'),
  );
  m.renderOrder = 9;
  return m;
}
function soft(color: string, alpha: string) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uOn: { value: 0 }, uT: { value: 0 } },
    vertexShader: VS,
    fragmentShader: `uniform float uOn, uT; varying vec3 vP, vN, vE; ${NOISE} void main(){ float f = dot(normalize(vN), normalize(vE)); gl_FragColor = vec4(${color}, clamp(${alpha}, 0., 1.) * uOn); }`,
  });
}
/** The slanting light of the window, across the bed to the floor. */
export function beamMesh(color: string, x: number, z0: number, z1: number, y0: number, y1: number) {
  const g = new THREE.BufferGeometry(),
    P: number[] = [],
    S: number[] = [],
    dx = 1.9,
    dy = -0.82,
    dz = 0.12;
  for (let i = 0; i <= 6; i++) {
    const z = z0 + ((z1 - z0) * i) / 6;
    for (const [a, b, c, d, e, f] of [
      [0, 0, 1, 0, 1, 1],
      [0, 0, 1, 1, 0, 1],
    ] as const)
      for (const [s, v] of [
        [a, b],
        [c, d],
        [e, f],
      ] as const) {
        P.push(x + 0.03 + dx * s, y0 + (y1 - y0) * v + dy * s, z + dz * s);
        S.push(s, v);
      }
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(S, 2));
  const m = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: { uOn: { value: 0.4 }, uC: { value: new THREE.Color(color) } },
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader:
      'uniform float uOn; uniform vec3 uC; varying vec2 vU; void main(){ float a = smoothstep(0., .25, vU.y) * smoothstep(1., .75, vU.y) * pow(max(1. - vU.x, 0.), 1.6); gl_FragColor = vec4(uC, a * .22 * uOn); }',
  });
  const q = new THREE.Mesh(g, m);
  q.renderOrder = 7;
  q.frustumCulled = false;
  return q;
}
export function softDot() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!,
    q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  q.addColorStop(0, 'rgba(255,255,255,.9)');
  q.addColorStop(0.4, 'rgba(255,255,255,.35)');
  q.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = q;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
export function clock() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#c2503f';
  g.beginPath();
  g.arc(64, 64, 63, 0, 7);
  g.fill();
  g.fillStyle = '#f6efdb';
  g.beginPath();
  g.arc(64, 64, 52, 0, 7);
  g.fill();
  g.fillStyle = g.strokeStyle = '#3a332c';
  for (let i = 0; i < 12; i++) {
    g.beginPath();
    g.arc(64 + Math.sin((i * Math.PI) / 6) * 43, 64 - Math.cos((i * Math.PI) / 6) * 43, i % 3 ? 2.5 : 4.5, 0, 7);
    g.fill();
  }
  g.lineCap = 'round';
  for (const [a, l, w] of [
    [(5.5 / 12) * 6.283, 24, 6],
    [3.1416, 37, 4],
  ] as const) {
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(64, 64);
    g.lineTo(64 + Math.sin(a) * l, 64 - Math.cos(a) * l);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const f = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 28).rotateX(Math.PI / 2), [
    new THREE.MeshStandardMaterial({ color: '#a8432f', roughness: 0.5 }),
    new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }),
    new THREE.MeshStandardMaterial({ color: '#a8432f' }),
  ]);
  return f;
}
