import * as THREE from 'three';
import { Kit, mix, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { curtainSheet, softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker, Shot } from './types';

/** Room, in its own metres: the bed runs along z with its head at the low end; the window is on the left. */
const X0 = -1.12,
  X1 = 2.05,
  Z0 = -1.3,
  Z1 = 2.0,
  H = 2.6,
  BED = 0.45,
  FEET = 0.68,
  SIS = -0.56;
const wz0 = -0.62,
  wz1 = 0.22,
  wy0 = 0.86,
  wy1 = 1.62;
const SIDE: P3 = [0.92, 0.54, -0.95],
  WOOD = '#7d5a40';
/** By day she sits on the edge of the bed, at a small table on her right. */
const EDGE: P3 = [0.36, 0, -0.12],
  DESK: P3 = [-0.5, 0.67, 0.42];

const NIGHT: Record<string, Shot> = {
  wide: { target: [0.1, 0.68, -0.15], dir: [1, 0.62, 0.5], radius: 1.14, fov: 50, tall: [0.0, 0.62, -0.3] },
  top: { target: [-0.24, 0.5, -0.34], dir: [0.12, 1, 0.22], radius: 0.86, fov: 48 },
  face: { target: [0, 0.64, -0.88], dir: [0.3, 1, 0.42], radius: 0.24, fov: 34 },
  cheek: { target: [0, 0.64, -0.84], dir: [1, 0.42, 0.5], radius: 0.25, fov: 34 },
  chest: { target: [0, 0.7, -0.44], dir: [1, 0.5, 0.6], radius: 0.42, fov: 38 },
  sister: { target: [-0.5, 0.64, -0.8], dir: [0.72, 1, 0.4], radius: 0.34, fov: 38 },
  pair: { target: [0.36, 0.76, -0.45], dir: [-0.72, 0.42, 1], radius: 0.78, fov: 46, tall: [0.4, 0.76, -0.45] },
  near: { target: [0.84, 1.06, -0.3], dir: [-1, 0.08, 0.35], radius: 0.32, fov: 36 },
  lamp: { target: [0.86, 0.72, -0.9], dir: [0.3, 0.32, 1], radius: 0.36, fov: 40 },
  window: { target: [X0 + 0.1, 1.24, -0.2], dir: [1, 0.05, 0.2], radius: 0.62, fov: 44 },
};
const DAY: Record<string, Shot> = {
  wide: { target: [0.05, 0.86, 0.05], dir: [-0.28, 0.24, 1], radius: 1.1, fov: 48, tall: [-0.05, 0.84, 0.05] },
  face: { target: [0, 1.16, 0.06], dir: [0.34, 0.04, 1], radius: 0.26, fov: 34 },
  pair: { target: [0.28, 0.95, 0.05], dir: [-0.12, 0.08, 1], radius: 0.6, fov: 42 },
  near: { target: [0.62, 1.08, 0.06], dir: [-0.42, 0.04, 1], radius: 0.3, fov: 36 },
  three: { target: [0.5, 0.98, 0.16], dir: [-0.14, 0.12, 1], radius: 0.98, fov: 46 },
  by: { target: [1.3, 1.4, 0.3], dir: [-0.6, 0.02, 1], radius: 0.32, fov: 36 },
  desk: { target: [-0.24, 0.82, 0.24], dir: [0.42, 0.5, 1], radius: 0.56, fov: 42 },
  page: { target: [DESK[0] + 0.06, DESK[1] + 0.02, DESK[2]], dir: [0.02, 1, 0.42], radius: 0.24, fov: 34 },
  window: { target: [0.05, 1.24, -1.4], dir: [0.12, 0.0, 1], radius: 0.66, fov: 42 },
};

/** The bed two sisters share in a brick house at the edge of Khulna: once in the middle of the night, once the next day. */
const make =
  (day: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      room = new THREE.Group(),
      r = seeded(day ? 6 : 7),
      shell = new Kit(high),
      k = new Kit(high);
    const grain = (p: THREE.Vector3) => mix(WOOD, '#a27a56', 0.5 + 0.5 * Math.sin(p.x * 40 + Math.sin(p.z * 6) * 2));
    /* Plastered brick, washed in a green that was once brighter; a red cement floor. */
    const wall = (p: THREE.Vector3) => {
      const damp = smooth(0.7, 0, p.y + 0.12 * Math.sin(p.x * 5 + p.z * 4));
      return mix('#a9c4b1', '#bdd0b8', 0.5 + 0.5 * Math.sin(p.x * 1.7 + p.y * 2.1 + p.z)).lerp(new THREE.Color('#8ea08c'), damp * 0.55);
    };
    const pane = (w: number, h: number, at: P3, turn: P3) => shell.add(new THREE.PlaneGeometry(w, h, 18, 14), wall, { at, turn });
    const zm = (wz0 + wz1) / 2,
      L = Z1 - Z0,
      W = X1 - X0;
    pane(wz0 - Z0, H, [X0, H / 2, (Z0 + wz0) / 2], [0, 90, 0]);
    pane(Z1 - wz1, H, [X0, H / 2, (wz1 + Z1) / 2], [0, 90, 0]);
    pane(wz1 - wz0, wy0, [X0, wy0 / 2, zm], [0, 90, 0]);
    pane(wz1 - wz0, H - wy1, [X0, (H + wy1) / 2, zm], [0, 90, 0]);
    pane(W, H, [(X0 + X1) / 2, H / 2, Z0], [0, 0, 0]);
    pane(W, H, [(X0 + X1) / 2, H / 2, Z1], [0, 180, 0]);
    pane(L, H, [X1, H / 2, (Z0 + Z1) / 2], [0, -90, 0]);
    shell.add(new THREE.PlaneGeometry(W, L).rotateX(Math.PI / 2), '#cfd6c4', { at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2] });
    shell.add(
      new THREE.PlaneGeometry(W, L, 16, 16).rotateX(-Math.PI / 2),
      (p) => mix('#8d4a3d', '#7a3f36', 0.5 + 0.5 * Math.sin(p.x * 2.3) * Math.sin(p.z * 2.9)),
      { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2] },
    );
    for (const y of [wy0, wy1]) k.box([0.12, 0.05, wz1 - wz0 + 0.08], '#5c7f78', { at: [X0, y, zm] });
    for (const z of [wz0, wz1]) k.box([0.12, wy1 - wy0, 0.05], '#5c7f78', { at: [X0, (wy0 + wy1) / 2, z] });
    for (let i = 1; i < 7; i++) k.rod([X0, wy0, wz0 + (i * (wz1 - wz0)) / 7], [X0, wy1, wz0 + (i * (wz1 - wz0)) / 7], 0.007, '#51605d');

    /* The bed is wide and old, with a carved head and four posts for the net. */
    k.box([1.62, 0.07, 2.14], grain, { at: [-0.28, 0.31, -0.1] });
    for (const x of [-1.06, 0.5])
      for (const z of [-1.13, 0.94]) {
        k.box([0.075, 0.36, 0.075], WOOD, { at: [x, 0.18, z] });
        k.rod([x, 0.36, z], [x, 1.86, z], 0.014, WOOD);
      }
    k.soft([1.62, 0.44, 0.045], 0.02, grain, { at: [-0.28, 0.62, -1.17] });
    for (let i = 0; i < 5; i++) k.ring(0.075, 0.009, '#5f4130', { at: [-0.88 + i * 0.3, 0.68, -1.142] });
    k.soft(
      [1.54, 0.11, 2.02],
      0.045,
      (p) => {
        const a = Math.sin((p.x + p.z) * 24),
          b = Math.sin((p.x - p.z) * 24);
        return a * b > 0.55 ? new THREE.Color('#d58a86') : mix('#e6e2d2', '#dcd9ca', 0.5 + 0.5 * Math.sin(p.x * 9));
      },
      { at: [-0.28, BED - 0.055, -0.1] },
    );
    k.soft([0.46, 0.1, 0.3], 0.045, (p) => (Math.abs(p.x) > 0.19 ? new THREE.Color('#5f9a94') : new THREE.Color('#eef0e4')), {
      at: [0, BED + 0.035, -0.86],
    });
    k.soft([0.46, 0.11, 0.3], 0.05, (p) => (Math.abs(p.x - SIS) > 0.19 ? new THREE.Color('#c9804f') : new THREE.Color('#f1eddd')), {
      at: [SIS, BED + 0.04, -0.86],
      turn: [0, 3, 0],
    });
    k.soft([0.5, 0.03, 0.42], 0.008, grain, { at: [SIDE[0], SIDE[1] - 0.015, SIDE[2]] });
    for (const x of [-0.21, 0.21])
      for (const z of [-0.17, 0.17]) k.box([0.035, SIDE[1] - 0.03, 0.035], WOOD, { at: [SIDE[0] + x, (SIDE[1] - 0.03) / 2, SIDE[2] + z] });
    k.soft([0.46, 0.09, 0.38], 0.006, grain, { at: [SIDE[0], SIDE[1] - 0.09, SIDE[2]] }).ball(0.012, '#d9b25c', {
      at: [SIDE[0], SIDE[1] - 0.09, SIDE[2] + 0.195],
    });
    k.box([0.24, 0.02, 0.17], '#b5523f', { at: [SIDE[0] + 0.1, SIDE[1] + 0.01, SIDE[2] + 0.1], turn: [0, 12, 0] }).box(
      [0.23, 0.02, 0.16],
      '#3f7a86',
      { at: [SIDE[0] + 0.11, SIDE[1] + 0.03, SIDE[2] + 0.1], turn: [0, 4, 0] },
    );

    /* A schoolgirl's wall: books, the uniform for tomorrow, a bag, a map of the country, a timetable. */
    k.box([0.9, 0.03, 0.2], grain, { at: [1.36, 1.42, Z0 + 0.1] });
    let bx = 0.96;
    while (bx < 1.72) {
      const w = 0.022 + r() * 0.026,
        h = 0.17 + r() * 0.07;
      k.box([w, h, 0.14], ['#b5523f', '#3f7a86', '#d9a24e', '#6f8f5a', '#7a5f94', '#e6ddc4'][Math.floor(r() * 6)]!, {
        at: [bx + w / 2, 1.435 + h / 2, Z0 + 0.1],
        turn: [0, 0, r() < 0.12 ? 9 : 0],
      });
      bx += w + 0.003;
    }
    const uniform: P3[][] = [];
    for (let i = 0; i <= 8; i++)
      uniform.push(
        Array.from({ length: 15 }, (_, j) => {
          const q = j / 14 - 0.5,
            y = i / 8;
          return [1.72 + q * (0.3 + 0.18 * y), 1.24 - y * 0.72, Z0 + 0.05 + 0.02 * Math.sin(j * 1.5) * (0.3 + y)] as P3;
        }),
      );
    k.sheet(uniform, (p) => (p.y > 1.12 ? new THREE.Color('#f2f3ee') : mix('#5f93b0', '#7fafc6', 0.5 + 0.5 * Math.sin(p.x * 60))));
    k.rod([1.58, 1.245, Z0 + 0.05], [1.86, 1.245, Z0 + 0.05], 0.005, '#6d6a62');
    k.soft([0.3, 0.36, 0.15], 0.05, '#b5523f', { at: [1.3, 0.18, Z0 + 0.16] })
      .soft([0.24, 0.17, 0.05], 0.02, '#9a4334', { at: [1.3, 0.13, Z0 + 0.25] })
      .pipe(
        [
          [1.24, 0.35, Z0 + 0.13],
          [1.26, 0.42, Z0 + 0.13],
          [1.34, 0.42, Z0 + 0.13],
          [1.36, 0.35, Z0 + 0.13],
        ],
        0.008,
        '#7e362b',
        10,
      );
    // A mora for the one who gets up in the night; by day it is the seat of nobody.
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
      (p) =>
        Math.floor(Math.atan2(p.z - (day ? 1.2 : -0.28), p.x - (day ? 1.6 : 0.88)) * 7 + p.y * 9) % 2
          ? new THREE.Color('#c29a5e')
          : new THREE.Color('#a67c48'),
      { at: day ? [1.6, 0, 1.2] : [0.88, 0, -0.28], of: 'straw' },
    );
    // Sandals side by side.
    for (const [x, c] of [
      [0.66, '#c96a52'],
      [0.78, '#c96a52'],
      [1.0, '#3f7f78'],
      [1.11, '#3f7f78'],
    ] as const)
      k.soft([0.08, 0.025, 0.22], 0.012, c, { at: [x, 0.014, 0.62 + (x > 0.9 ? 0.14 : 0)], turn: [0, x > 0.9 ? 14 : 3, 0] });

    const mat = placeMaterial(u, { grain: 0.08, side: THREE.DoubleSide }),
      walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.09 })); // seen only from inside, so the camera may stand behind a wall
    const things = new THREE.Mesh(k.merge(), mat);
    things.castShadow = things.receiveShadow = walls.receiveShadow = true;
    walls.frustumCulled = things.frustumCulled = false;
    room.add(walls, things);
    const chart = poster();
    chart.position.set(0.52, 1.52, Z0 + 0.012);
    room.add(chart);

    /* One quilt over both of them, or folded away in the morning. */
    const rows: P3[][] = [],
      z0 = FEET + 0.2;
    for (let i = 0; i <= 26; i++) {
      const t = i / 26,
        z = z0 - t * 1.02,
        rise = smooth(0, 0.08, t),
        dome = (x: number, w: number, p = 0.5) => (Math.abs(x) < w ? Math.pow(Math.cos((x / w) * Math.PI * 0.5), p) : 0);
      rows.push(
        Array.from({ length: 61 }, (_, j) => {
          const x = -1.04 + (j / 60) * 1.5,
            a = dome(x, 0.45, 0.62) * (0.28 + 0.02 * t),
            b = dome(x - SIS + 0.03, 0.37) * (0.33 + 0.12 * smooth(0.05, 0.6, t));
          return [
            x,
            BED + 0.014 + rise * Math.max(a, b) + Math.abs(0.007 * Math.sin(x * 30 + z * 9) + 0.007 * Math.sin(z * 38 + x * 13)) + 0.006,
            z,
          ] as P3;
        }),
      );
    }
    const g1 = new Kit(high);
    g1.sheet(rows, (p) => {
      const a = Math.floor((p.x + 5) / 0.13),
        b = Math.floor((p.z + 5) / 0.13),
        rim = p.x < -0.99 || p.x > 0.41 || p.z > z0 - 0.05 || p.z < z0 - 0.97;
      return rim
        ? new THREE.Color('#7a3f52')
        : mix(['#c9708a', '#e9d9c4', '#5f8fa0', '#e4b978'][(((a * 7 + b * 5) % 4) + 4) % 4]!, '#fff4e4', 0.12 + 0.1 * Math.sin(p.x * 70));
    });
    const quilt = new THREE.Mesh(g1.merge(), mat);
    quilt.castShadow = quilt.receiveShadow = true;
    quilt.frustumCulled = false;
    const g2 = new Kit(high);
    for (let i = 0; i < 3; i++)
      g2.soft([0.62, 0.055, 0.44], 0.026, ['#c9708a', '#e9d9c4', '#5f8fa0'][i]!, {
        at: [-0.62, BED + 0.028 + i * 0.054, 0.55],
        turn: [0, 4 - i * 3, 0],
      });
    const folded = new THREE.Mesh(g2.merge(), mat);
    folded.castShadow = folded.receiveShadow = true;
    quilt.visible = !day;
    folded.visible = day;
    room.add(quilt, folded);

    /* The mosquito net: tucked in on three sides, thrown up over the edge on the fourth. */
    const net = new THREE.Mesh(netSheet(), netStuff(u));
    net.renderOrder = 6;
    net.visible = !day;
    net.frustumCulled = false;
    room.add(net);
    const curtain = new THREE.Mesh(curtainSheet(), placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide }));
    curtain.position.set(X0 + 0.07, wy1 + 0.07, wz1 + 0.07);
    curtain.scale.z = 0.26;
    room.add(curtain);

    /* The lamp and a glass of water. */
    const dots = softDot(),
      lamp = new THREE.Group(),
      lk = new Kit(high);
    lk.turned(
      [
        [0, 0],
        [0.07, 0],
        [0.072, 0.012],
        [0.02, 0.03],
        [0.012, 0.05],
        [0.016, 0.1],
        [0.03, 0.13],
        [0.016, 0.17],
        [0.01, 0.2],
        [0, 0.2],
      ],
      '#3f7a86',
    );
    const shade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.058, 0.1, 0.13, 28, 1, true),
      new THREE.MeshStandardMaterial({
        color: '#f0d9ab',
        emissive: '#ffb45a',
        emissiveIntensity: 0,
        roughness: 0.9,
        side: THREE.DoubleSide,
      }),
    );
    shade.position.y = 0.25;
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: dots,
        color: '#ffbe6e',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    halo.position.y = 0.25;
    halo.scale.setScalar(1.5);
    const wash = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4, 2.1),
      new THREE.MeshBasicMaterial({
        map: dots,
        color: '#ffb763',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    wash.position.set(SIDE[0] - 0.05, 1.05, Z0 + 0.02);
    lamp.add(new THREE.Mesh(lk.merge(), placeMaterial(u, { roughness: 0.4, grain: 0 })), shade, halo);
    lamp.position.set(SIDE[0] - 0.12, SIDE[1], SIDE[2] - 0.05);
    room.add(lamp, wash);
    const wk = new Kit(high);
    wk.turned(
      [
        [0.027, 0.002],
        [0.034, 0.1],
      ],
      '#dbe8e4',
    ).turned(
      [
        [0, 0.003],
        [0.027, 0.003],
        [0.032, 0.072],
        [0, 0.072],
      ],
      '#a9cdd6',
    );
    const water = new THREE.Mesh(
      wk.merge(),
      new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.55, roughness: 0.1, side: THREE.DoubleSide }),
    );
    water.position.set(SIDE[0] - 0.14, SIDE[1], SIDE[2] + 0.13);
    room.add(water);

    /* Outside: the moon over guava trees, or the plain light of the next day. */
    const dome = sky(
      u,
      day
        ? { top: '#7fb2cf', low: '#e8e0c2', glow: '#ffe2a4', sun: new THREE.Vector3(-1, 0.7, 0.2), cloud: 0.7 }
        : { top: '#0e1a36', low: '#33466c', glow: '#5a76a8', sun: new THREE.Vector3(-1, 0.13, 0.05), cloud: 0.4 },
    );
    const green = new Kit(high);
    for (let i = 0; i < 9; i++) tree(green, [-3.4 - r() * 2.4, -2.0 - r() * 0.5, -4 + i * 1.0], 1.9 + r() * 0.8, r, 1);
    const far = new THREE.Mesh(green.merge(), placeMaterial(u, { grain: 0.05, ...(day ? {} : { color: '#4a5a78' }) }));
    far.frustumCulled = false;
    room.add(far);
    group.add(dome, room);

    /* By day the room is turned, so that she faces us from the edge of the bed, with a table at her right hand. */
    const w = (p: P3): P3 => (day ? [-(p[2] - EDGE[2]), p[1], p[0] - EDGE[0]] : p);
    if (day) {
      room.rotation.y = -Math.PI / 2;
      room.position.set(EDGE[2], 0, -EDGE[0]);
    }
    const drawing = day ? page() : null;
    if (drawing) {
      const d = new Kit(high);
      d.soft([0.56, 0.028, 0.42], 0.008, grain, { at: [DESK[0], DESK[1] - 0.014, DESK[2]] });
      for (const x of [-0.24, 0.24])
        for (const z of [-0.17, 0.17])
          d.box([0.035, DESK[1] - 0.028, 0.035], WOOD, { at: [DESK[0] + x, (DESK[1] - 0.028) / 2, DESK[2] + z] });
      for (const [i, c] of ['#d9652f', '#e2b13c', '#3f8a84', '#c9708a', '#4a7fb0'].entries())
        d.rod(
          [DESK[0] - 0.24 + i * 0.012, DESK[1] + 0.005, DESK[2] - 0.13 + i * 0.03],
          [DESK[0] - 0.16 + i * 0.016, DESK[1] + 0.005, DESK[2] - 0.16 + i * 0.036],
          0.0045,
          c,
        );
      d.box([0.31, 0.012, 0.23], '#8f3f4a', { at: [DESK[0] + 0.06, DESK[1] + 0.006, DESK[2]] });
      const m = new THREE.Mesh(d.merge(), mat);
      m.castShadow = m.receiveShadow = true;
      drawing.mesh.position.set(DESK[0] + 0.06, DESK[1] + 0.0135, DESK[2]);
      group.add(m, drawing.mesh);
    }

    let on = 0,
      drawn = -1;
    return {
      group,
      hero: 'hero',
      cast: day
        ? [
            { id: 'hero', who: 'tuli', at: [0, 0, 0], turn: 0, pose: 'sit' },
            { id: 'near', who: 'mitu', at: [0.62, 0, 0], turn: -10, pose: 'toRight' },
            { id: 'by', who: 'khala', at: [1.32, 0, 0.3], turn: -52, pose: 'free' },
          ]
        : [
            { id: 'hero', who: 'tuli', at: [0, BED - 0.07, FEET], turn: 0, pose: 'asleep' },
            { id: 'sister', who: 'mitu', at: [SIS, BED - 0.07, FEET - 0.04], turn: 0, pose: 'side' },
            { id: 'near', who: 'mitu', at: [0.88, 0, -0.28], turn: -100, pose: 'offerRight' },
          ],
      light: day
        ? { sun: '#fff0d2', sunAt: [1.4, 2.8, 3], sunPower: 2.5, sky: '#d3e0dc', ground: '#8f6a58', fill: 1.05, air: 0.8 }
        : { sun: '#b9cdf5', sunAt: [-2.6, 2.6, 0.6], sunPower: 1.7, sky: '#7288bd', ground: '#4d4660', fill: 1.15, air: 0.4 },
      shots: day ? DAY : NIGHT,
      marks: Object.fromEntries(
        Object.entries(
          day
            ? { drawing: [DESK[0] + 0.06, DESK[1] + 0.04, DESK[2]], near: [0.62, 1.05, 0.08], window: w([X0 + 0.06, 1.24, zm]) }
            : {
                lamp: [SIDE[0] - 0.12, SIDE[1] + 0.26, SIDE[2] - 0.05],
                water: [SIDE[0] - 0.14, SIDE[1] + 0.05, SIDE[2] + 0.13],
                near: [0.88, 1.05, -0.28],
                chest: [0, BED + 0.24, -0.42],
                eyes: [0, BED + 0.24, -0.86],
              },
        ).map(([n, p]) => [n, p as P3]),
      ),
      update(t, dt, moving, stretch, s, still) {
        const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
          dim = 1 - u.uDim.value;
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        (net.material as THREE.ShaderMaterial).uniforms.uT!.value = moving ? t : 1;
        curtain.rotation.x = 0.02 * Math.sin(t * 0.7);
        on = to(on, s.glow.includes('lamp') ? 1 : 0, 7);
        (shade.material as THREE.MeshStandardMaterial).emissiveIntensity = 1.1 * on * dim;
        halo.material.opacity = 0.5 * on * dim;
        (wash.material as THREE.MeshBasicMaterial).opacity = 0.42 * on * dim;
        wash.visible = on > 0.01;
        if (drawing) {
          // The stair is there from the start; as `stretch` rises, the door is drawn at its end, line by line.
          const step = Math.round(stretch * 40);
          if (step !== drawn) {
            drawn = step;
            drawing.draw(step / 40);
          }
        }
      },
    };
  };
export const khat = make(false);
export const khata = make(true);

/** Three walls and a sagging roof of net, with the open side rolled up along the top. */
export function netSheet() {
  const x0 = -1.085,
    x1 = 0.5,
    z0 = -1.22,
    z1 = 0.94,
    y0 = 0.42,
    y1 = 1.84,
    k = new Kit(true),
    fold = (q: number, y: number) => 0.018 * Math.sin(q * 26) * (0.35 + 0.65 * (1 - y));
  const side = (at: (q: number, y: number) => P3) => {
    const rows: P3[][] = [];
    for (let i = 0; i <= 10; i++) rows.push(Array.from({ length: 61 }, (_, j) => at(j / 60, i / 10)));
    k.sheet(rows, '#ffffff');
  };
  side((q, y) => [x0 + fold(q, y), y0 + (y1 - y0) * y, z0 + (z1 - z0) * q]);
  side((q, y) => [x0 + (x1 - x0) * q, y0 + (y1 - y0) * y, z0 + fold(q, y)]);
  side((q, y) => [x0 + (x1 - x0) * q, y0 + (y1 - y0) * y, z1 + fold(q, y)]);
  side((q, y) => [x0 + (x1 - x0) * q, y1 - 0.09 * Math.sin(Math.PI * q) * Math.sin(Math.PI * y), z0 + (z1 - z0) * y]);
  side((q, y) => [
    x1 + 0.035 * Math.cos(y * 6.28) + 0.01 * Math.sin(q * 30),
    y1 - 0.09 - 0.05 * Math.sin(Math.PI * q) + 0.055 * Math.sin(y * 6.28),
    z0 + (z1 - z0) * q,
  ]);
  return k.merge();
}
export function netStuff(u: { uDim: { value: number } }) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { uDim: u.uDim, uT: { value: 0 } },
    vertexShader:
      'uniform float uT; varying vec3 vP, vN, vV; void main(){ vec3 p = position; p.xz += .006 * sin(p.y * 5. + p.zx * 4. + uT * .8); vP = p; vec4 e = modelViewMatrix * vec4(p, 1.); vN = normalMatrix * normal; vV = -e.xyz; gl_Position = projectionMatrix * e; }',
    // The mesh itself is too fine to draw from afar, so it fades into an even veil.
    fragmentShader: `uniform float uDim; varying vec3 vP, vN, vV; void main(){ vec3 q = vP * 170.; vec3 g = abs(fract(q) - .5), w = fwidth(q); float l = 1. - smoothstep(.06, .06 + max(w.x, max(w.y, w.z)), .5 - max(g.x, max(g.y, g.z))); float far = smoothstep(.22, .6, max(w.x, max(w.y, w.z)));
      float f = 1. - abs(dot(normalize(vN), normalize(vV))); float a = mix(l * .2, .07, far) + .34 * pow(f, 3.); gl_FragColor = vec4(vec3(.78, .87, .93), a * (1. - uDim) * .8); }`,
  });
}
function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!] as const;
}
/** A timetable for the school week. */
function poster() {
  const [c, g] = canvas(300, 220);
  g.fillStyle = '#f3ead2';
  g.fillRect(0, 0, 300, 220);
  g.fillStyle = '#3f6f78';
  g.fillRect(0, 0, 300, 38);
  g.fillStyle = '#fff8e6';
  g.font = '700 21px "Noto Sans Bengali", "Hind Siliguri", sans-serif';
  g.textAlign = 'center';
  g.fillText('ক্লাস রুটিন', 150, 27);
  g.strokeStyle = '#b7a985';
  for (let i = 0; i <= 5; i++) {
    g.beginPath();
    g.moveTo(14, 52 + i * 31);
    g.lineTo(286, 52 + i * 31);
    g.stroke();
  }
  for (let i = 0; i <= 5; i++) {
    g.beginPath();
    g.moveTo(14 + i * 54.4, 52);
    g.lineTo(14 + i * 54.4, 207);
    g.stroke();
  }
  g.fillStyle = '#54606a';
  g.font = '600 13px "Noto Sans Bengali", "Hind Siliguri", sans-serif';
  const s = ['বাংলা', 'গণিত', 'ইংরেজি', 'বিজ্ঞান', 'ইতিহাস'];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) g.fillText(s[(i * 2 + j) % 5]!, 41 + i * 54.4, 73 + j * 31);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.31), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }));
}
/** Tuli's drawing: a stair in pencil, and at its end a door in colour. `n` is how much of the door is there. */
function page() {
  const [c, g] = canvas(720, 520),
    t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  const line = (p: [number, number][], col: string, w: number, n = 1) => {
    const L = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i]![0], q[1] - p[i]![1])),
      all = L.reduce((a, b) => a + b, 0) * n;
    let left = all;
    g.strokeStyle = col;
    g.lineWidth = w;
    g.lineCap = g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(...p[0]!);
    for (let i = 0; i < L.length && left > 0; i++) {
      const f = Math.min(1, left / L[i]!);
      g.lineTo(p[i]![0] + (p[i + 1]![0] - p[i]![0]) * f, p[i]![1] + (p[i + 1]![1] - p[i]![1]) * f);
      left -= L[i]!;
    }
    g.stroke();
  };
  const draw = (n: number) => {
    const part = (a: number, b: number) => THREE.MathUtils.clamp((n - a) / (b - a), 0, 1),
      j = seeded(3),
      wob = (v: number) => v + (j() - 0.5) * 5;
    g.fillStyle = '#faf5e6';
    g.fillRect(0, 0, 720, 520);
    g.strokeStyle = 'rgba(110,150,190,.28)';
    g.lineWidth = 1.5;
    for (let y = 40; y < 520; y += 30) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(720, y);
      g.stroke();
    }
    // Light first, so that it lies behind the pencil.
    const lit = part(0.55, 1);
    if (lit) {
      for (let i = 0; i < 13; i++) {
        const a = -Math.PI * (0.06 + i * 0.074),
          x = 540,
          y = 150;
        line(
          [
            [x + Math.cos(a) * 92, y + Math.sin(a) * 104],
            [x + Math.cos(a) * (120 + (i % 2) * 24), y + Math.sin(a) * (134 + (i % 2) * 24)],
          ],
          '#e8b63d',
          7,
          lit,
        );
      }
    }
    const st: [number, number][] = [];
    for (let i = 0; i < 8; i++) st.push([wob(70 + i * 52), wob(470 - i * 31)], [wob(70 + i * 52), wob(439 - i * 31)]);
    st.push([wob(486), wob(222)], [wob(620), wob(222)]);
    line(st, '#5b5d6b', 5);
    line(
      [
        [70, 474],
        [470, 474],
        [500, 236],
      ],
      '#9a9ba6',
      3,
    );
    // Someone small at the foot of it.
    g.strokeStyle = '#5b5d6b';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(44, 400, 12, 0, 7);
    g.stroke();
    line(
      [
        [44, 412],
        [44, 446],
        [32, 472],
      ],
      '#5b5d6b',
      4,
    );
    line(
      [
        [44, 446],
        [56, 472],
      ],
      '#5b5d6b',
      4,
    );
    line(
      [
        [28, 428],
        [60, 424],
      ],
      '#5b5d6b',
      4,
    );
    if (n > 0.04) {
      const fill = part(0.4, 0.8);
      if (fill)
        for (let i = 0; i < 17 * fill; i++)
          line(
            [
              [502 + (i % 2) * 4, 214 - i * 7.6],
              [578 - (i % 3) * 3, 210 - i * 7.6],
            ],
            i % 2 ? '#3f9a92' : '#58aea2',
            8,
          );
      line(
        [
          [494, 220],
          [496, 82],
          [586, 80],
          [588, 220],
        ],
        '#d9652f',
        9,
        part(0, 0.42),
      );
      if (n > 0.8) {
        g.fillStyle = '#e8b63d';
        g.beginPath();
        g.arc(568, 152, 6, 0, 7);
        g.fill();
      }
      const friend = part(0.8, 1);
      if (friend) {
        g.strokeStyle = '#c9708a';
        g.lineWidth = 4 * friend;
        g.beginPath();
        g.arc(86, 372, 13, 0, 7);
        g.stroke();
        line(
          [
            [86, 385],
            [86, 418],
            [74, 438],
          ],
          '#c9708a',
          4,
          friend,
        );
        line(
          [
            [86, 418],
            [98, 436],
          ],
          '#c9708a',
          4,
          friend,
        );
        line(
          [
            [60, 424],
            [86, 398],
            [106, 404],
          ],
          '#c9708a',
          4,
          friend,
        );
      }
    }
    t.needsUpdate = true;
  };
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.3, 0.217).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }),
  );
  mesh.receiveShadow = true;
  return { mesh, draw };
}
