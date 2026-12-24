import * as THREE from 'three';
import { Kit, mix, placeMaterial, smooth, type P3 } from '../kit';
import { city } from './city';
import { beamMesh, softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';

const X0 = -2.3,
  X1 = 1.9,
  Z0 = -1.42,
  Z1 = 2.9,
  H = 2.7,
  BED = 0.42;
const WOOD = '#74513a';
/** The bed, wide enough for two brothers, and the net round it. */
const BX0 = -0.8,
  BX1 = 1.02,
  BZ1 = 0.6,
  NET = 1.74;
/** Window and door: where they begin and end along the side walls. */
const wz0 = 0.9,
  wz1 = 2.05,
  wy0 = 0.95,
  wy1 = 2.1,
  dz0 = 0.9,
  dz1 = 1.75,
  dh = 2.05;
const CLOCK: P3 = [-0.5, 2.06, Z0 + 0.03],
  TABLE: P3 = [-1.72, 0.62, 0.12],
  SHELF: P3 = [X1 + 0.72, 0.78, 1.18],
  ALARM: P3 = [1.38, 0.555, 0.3],
  BALL: P3 = [0.72, 0.11, 1.7];
/** Door after door: the first stands before the phone, each next one a step further towards the window. */
const DOORS = 8,
  FROM = new THREE.Vector3(-0.1, BED + 0.6, 0.42),
  WAY = new THREE.Vector3(-0.722, 0.015, 0.69),
  STEP = 0.27,
  DW = 0.3,
  DH = 0.54;

/**
 * Two brothers' bed in a small Dhaka flat, seen through a mosquito net. At night only the phone lights it: he does not move, while the hands
 * of the clock run and the window pales (`clock` and `dawn` in `glow`). `stretch` opens door after door out of the phone, and behind each
 * waits another. By day the net is tied up and the room is moved, so that he sits on the edge of the bed with someone beside him.
 */
const make =
  (day: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      room = new THREE.Group(),
      shell = new Kit(high),
      k = new Kit(high),
      m = new Kit(high).of('metal');
    const off = day ? -0.6 : 0,
      w = (p: P3): P3 => [p[0], p[1], p[2] + off];
    room.position.z = off;
    group.add(room);
    const grain = (p: THREE.Vector3) => mix(WOOD, '#966d4b', 0.5 + 0.5 * Math.sin(p.x * 44 + Math.sin(p.z * 6) * 2));

    // Walls in cream above and a worn brick red below, a cement floor, a flat ceiling.
    const paint = (p: THREE.Vector3) =>
      mix(
        p.y < 0.92 ? '#b3785c' : '#e6d8ba',
        p.y < 0.92 ? '#9f674e' : '#d4c4a2',
        0.5 + 0.5 * Math.sin(p.x * 2.2 + p.y * 2.9) * Math.cos(p.z * 1.8 + p.y),
      );
    const wall = (wd: number, h: number, at: P3, turn: number) =>
      shell.add(new THREE.PlaneGeometry(wd, h, Math.max(2, Math.round(wd * 12)), Math.max(2, Math.round(h * 14))), paint, {
        at,
        turn: [0, turn, 0],
        of: 'plaster',
      });
    shell.add(
      new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 24, 24).rotateX(-Math.PI / 2),
      (p) => mix('#94826f', '#7c6c5d', 0.45 + 0.35 * Math.sin(p.x * 2.3) * Math.sin(p.z * 1.9)),
      { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2], of: 'floor' },
    );
    shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(Math.PI / 2), '#d8cfb8', { at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2] });
    wall(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z0], 0);
    wall(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z1], 180);
    const wm = (wz0 + wz1) / 2,
      dm = (dz0 + dz1) / 2;
    wall(wz0 - Z0, H, [X0, H / 2, (Z0 + wz0) / 2], 90);
    wall(Z1 - wz1, H, [X0, H / 2, (wz1 + Z1) / 2], 90);
    wall(wz1 - wz0, wy0, [X0, wy0 / 2, wm], 90);
    wall(wz1 - wz0, H - wy1, [X0, (H + wy1) / 2, wm], 90);
    for (const y of [wy0, wy1]) shell.box([0.1, 0.05, wz1 - wz0 + 0.08], WOOD, { at: [X0, y, wm] });
    for (const z of [wz0, wm, wz1]) shell.box([0.07, wy1 - wy0, 0.05], WOOD, { at: [X0, (wy0 + wy1) / 2, z] });
    for (let i = 1; i < 10; i++)
      shell.rod([X0, wy0, wz0 + (i * (wz1 - wz0)) / 10], [X0, wy1, wz0 + (i * (wz1 - wz0)) / 10], 0.007, '#5f6a6a');
    wall(dz0 - Z0, H, [X1, H / 2, (Z0 + dz0) / 2], -90);
    wall(Z1 - dz1, H, [X1, H / 2, (dz1 + Z1) / 2], -90);
    wall(dz1 - dz0, H - dh, [X1, (H + dh) / 2, dm], -90);
    for (const z of [dz0, dz1]) shell.box([0.1, dh, 0.07], '#4f7467', { at: [X1, dh / 2, z] });
    shell.box([0.1, 0.07, dz1 - dz0 + 0.07], '#4f7467', { at: [X1, dh, dm] });
    // The door stands open into the passage, where a small shelf holds a socket and a basket for everybody's phones.
    shell.box([0.72, dh - 0.05, 0.04], (p) => mix('#5d8577', '#6c9484', 0.5 + 0.5 * Math.sin(p.x * 34)), {
      at: [X1 + 0.4, dh / 2, dz1 + 0.05],
      turn: [0, -6, 0],
    });
    shell.add(new THREE.PlaneGeometry(2.4, H, 8, 8), (p) => (p.y < 0.92 ? new THREE.Color('#a8705a') : new THREE.Color('#e9dcbd')), {
      at: [X1 + 1.0, H / 2, dm],
      turn: [0, -90, 0],
      of: 'plaster',
    });
    shell.add(new THREE.PlaneGeometry(1.1, 2.4).rotateX(-Math.PI / 2), '#8b7a68', { at: [X1 + 0.5, 0, dm], of: 'floor' });
    k.soft([0.36, 0.03, 0.62], 0.008, grain, { at: SHELF });
    for (const z of [-0.26, 0.26]) k.box([0.32, 0.74, 0.035], WOOD, { at: [SHELF[0], 0.38, SHELF[2] + z] });
    k.turned(
      [
        [0, 0],
        [0.1, 0],
        [0.13, 0.075],
        [0.138, 0.08],
        [0.125, 0.075],
        [0.095, 0.012],
        [0, 0.012],
      ],
      (p) => (Math.floor(p.y * 90 + Math.atan2(p.z, p.x) * 5) % 2 ? new THREE.Color('#c79a56') : new THREE.Color('#a87a3f')),
      { at: [SHELF[0], SHELF[1] + 0.015, SHELF[2] + 0.13], of: 'straw' },
      28,
    );
    for (const [z, a] of [
      [0.1, 12],
      [0.16, -9],
    ] as const)
      k.soft([0.07, 0.01, 0.14], 0.004, z > 0.12 ? '#7d3f4a' : '#2c3a44', {
        at: [SHELF[0] + (z - 0.13) * 1.2, SHELF[1] + 0.045 + (z - 0.1) * 0.2, SHELF[2] + z],
        turn: [18, a, 0],
      });
    k.box([0.02, 0.12, 0.15], '#f1ece0', { at: [X1 + 0.985, 1.12, SHELF[2] - 0.12] }).box([0.05, 0.05, 0.05], '#f7f5ee', {
      at: [X1 + 0.96, 1.12, SHELF[2] - 0.14],
    });

    // The bed: posts for the net at its corners, a printed sheet, two pillows.
    const bw = BX1 - BX0,
      bm = (BX0 + BX1) / 2,
      bl = BZ1 - Z0 - 0.05,
      bz = (BZ1 + Z0 + 0.05) / 2;
    k.box([bw, 0.07, bl], grain, { at: [bm, 0.29, bz] });
    for (const x of [BX0 + 0.04, BX1 - 0.04])
      for (const z of [Z0 + 0.1, BZ1 - 0.04]) {
        k.box([0.07, 0.3, 0.07], WOOD, { at: [x, 0.15, z] });
        m.rod([x + Math.sign(x) * 0.05, 0.2, z], [x + Math.sign(x) * 0.05, NET + 0.02, z], 0.011, '#aeb4b0');
      }
    k.soft(
      [bw - 0.02, 0.1, bl - 0.02],
      0.04,
      (p) => {
        const a = Math.sin(p.x * 26) * Math.sin(p.z * 26);
        return a > 0.55
          ? new THREE.Color('#c4574a')
          : a < -0.6
            ? new THREE.Color('#5f8f86')
            : mix('#ece0c6', '#dccdac', 0.5 + 0.5 * Math.sin(p.x * 3 + p.z * 2));
      },
      { at: [bm, BED - 0.05, bz], of: 'cloth' },
    );
    k.soft([0.46, 0.11, 0.3], 0.05, '#dfe6df', { at: [-0.36, BED + 0.05, Z0 + 0.26], turn: [0, 7, 0] }).soft(
      [0.44, 0.11, 0.3],
      0.05,
      '#f0d9a8',
      { at: [0.58, BED + 0.05, Z0 + 0.26], turn: [0, -4, 0] },
    );

    // A low stool on the far side of the bed.
    k.soft([0.3, 0.03, 0.3], 0.008, grain, { at: [ALARM[0], 0.46, ALARM[2]] });
    for (const x of [-0.11, 0.11])
      for (const z of [-0.11, 0.11]) k.rod([ALARM[0] + x * 1.15, 0, ALARM[2] + z * 1.15], [ALARM[0] + x, 0.45, ALARM[2] + z], 0.014, WOOD);

    // His table under the window side: closed books, a pen stand, water. Clothes on hooks, a steel cupboard, the little one's drawings.
    k.soft([0.62, 0.035, 0.95], 0.008, grain, { at: TABLE });
    for (const x of [-0.27, 0.27])
      for (const z of [-0.43, 0.43]) k.box([0.045, TABLE[1], 0.045], WOOD, { at: [TABLE[0] + x, TABLE[1] / 2, TABLE[2] + z] });
    let y = TABLE[1] + 0.018;
    for (const [i, [c, h]] of (
      [
        ['#3f6f86', 0.045],
        ['#c2713f', 0.038],
        ['#6a8650', 0.05],
        ['#a8483f', 0.03],
      ] as const
    ).entries()) {
      k.box([0.19, h, 0.26], c, { at: [TABLE[0] - 0.12, y + h / 2, TABLE[2] - 0.26], turn: [0, i * 6 - 10, 0] }).box(
        [0.18, h * 0.78, 0.262],
        '#efe6d0',
        { at: [TABLE[0] - 0.115, y + h / 2, TABLE[2] - 0.26], turn: [0, i * 6 - 10, 0] },
      );
      y += h;
    }
    k.turned(
      [
        [0, 0],
        [0.036, 0],
        [0.034, 0.1],
        [0.03, 0.1],
        [0.03, 0.01],
      ],
      '#5f8f86',
      { at: [TABLE[0] - 0.18, TABLE[1] + 0.018, TABLE[2] + 0.3] },
    );
    for (let i = 0; i < 4; i++)
      k.rod(
        [TABLE[0] - 0.18, TABLE[1] + 0.04, TABLE[2] + 0.3],
        [TABLE[0] - 0.2 + i * 0.015, TABLE[1] + 0.2, TABLE[2] + 0.28 + i * 0.014],
        0.004,
        ['#c43f35', '#2f4f7a', '#d9a441', '#333'][i]!,
      );
    k.turned(
      [
        [0, 0],
        [0.034, 0],
        [0.036, 0.02],
        [0.036, 0.14],
        [0.018, 0.18],
        [0.019, 0.2],
        [0, 0.2],
      ],
      (p) => (p.y > TABLE[1] + 0.19 ? new THREE.Color('#3b7fb0') : new THREE.Color('#b9d5dc')),
      { at: [TABLE[0] + 0.02, TABLE[1] + 0.018, TABLE[2] + 0.36] },
    );
    m.box(
      [0.72, 1.7, 0.45],
      (p) => (Math.abs(p.x - 1.5) < 0.006 ? new THREE.Color('#5d6d72') : mix('#8fa3a6', '#7c9195', 0.5 + 0.5 * Math.sin(p.y * 3))),
      { at: [1.5, 0.87, Z0 + 0.25] },
    );
    const hang = (x: number, wd: number, h: number, c: string, d: string) => {
      const rows: P3[][] = [];
      for (let i = 0; i <= 8; i++)
        rows.push(
          Array.from(
            { length: 13 },
            (_, j) =>
              [X0 + 0.07 + 0.02 * Math.sin(j * 1.2 + i * 0.3), 1.78 - (i / 8) * h, x + (j / 12 - 0.5) * wd * (1 - 0.1 * (i / 8))] as P3,
          ),
        );
      k.sheet(rows, (p) => (Math.floor(p.y * 20) % 4 ? new THREE.Color(c) : new THREE.Color(d)));
    };
    hang(-0.95, 0.4, 0.62, '#4f7a9a', '#dfe6e6');
    hang(-0.45, 0.36, 0.56, '#f1eee2', '#e2dccb');
    for (const [i, c] of ['#e9b94a', '#6fa3b8', '#d2705a'].entries()) {
      const px = 0.42 + i * 0.27,
        py = 2.02 - (i % 2) * 0.09;
      k.box([0.22, 0.28, 0.006], '#f7f2e2', { at: [px, py, Z0 + 0.012], turn: [0, 0, i * 5 - 5] })
        .add(new THREE.CircleGeometry(0.045, 18), c, { at: [px - 0.03, py + 0.05, Z0 + 0.018] })
        .box([0.15, 0.018, 0.003], '#5f8f5a', { at: [px, py - 0.07, Z0 + 0.018] });
    }
    // Sandals of two sizes by the bed.
    for (const [x, s, c] of [
      [-0.42, 1, '#5a3d30'],
      [-0.31, 1, '#5a3d30'],
      [0.62, 0.72, '#3f6a8a'],
      [0.71, 0.72, '#3f6a8a'],
    ] as const)
      k.soft([0.085 * s, 0.028, 0.25 * s], 0.011, c, { at: [x, 0.015, 0.86], turn: [0, x * 14, 0] });

    const walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.07 })),
      things = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide })),
      metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.42, metalness: 0.4, grain: 0 }));
    for (const x of [walls, things, metal]) {
      x.castShadow = x !== walls;
      x.receiveShadow = true;
      x.frustumCulled = false;
      room.add(x);
    }
    const wash = [walls.material, things.material, metal.material] as THREE.MeshStandardMaterial[],
      NIGHT = new THREE.Color('#ffffff'),
      DAWN = new THREE.Color('#ffd9b4');

    // A clock whose hands are loose, so that they can run.
    const dial = new THREE.Group(),
      dk = new Kit(high),
      hand = (len: number, wd: number, z: number) => {
        const q = new THREE.Mesh(
          new THREE.BoxGeometry(wd, len, 0.006).translate(0, len / 2 - 0.02, z),
          new THREE.MeshStandardMaterial({ color: '#2d2a27', roughness: 0.6 }),
        );
        dial.add(q);
        return q;
      };
    dk.turned(
      [
        [0, 0.012],
        [0.165, 0.012],
        [0.172, 0.026],
        [0.182, 0.026],
        [0.186, 0],
        [0, 0],
      ],
      (p) => (Math.hypot(p.x, p.y) > 0.168 ? new THREE.Color('#a8432f') : new THREE.Color('#f5eedb')),
      { turn: [90, 0, 0] },
      36,
    );
    for (let i = 0; i < 12; i++)
      dk.box([0.008, i % 3 ? 0.018 : 0.032, 0.004], '#3a332c', {
        at: [Math.sin((i * Math.PI) / 6) * 0.14, Math.cos((i * Math.PI) / 6) * 0.14, 0.015],
        turn: [0, 0, -i * 30],
      });
    const face = new THREE.Mesh(dk.merge(), placeMaterial(u, { grain: 0 }));
    face.frustumCulled = false;
    dial.add(face);
    dial.position.set(...CLOCK);
    room.add(dial);
    const short = hand(0.1, 0.014, 0.02),
      long = hand(0.145, 0.009, 0.026);

    // Out of the window: sleeping flats, a sky that can turn from night to morning.
    const dome = sky(u, { top: '#101c38', low: '#343c5e', glow: '#6a4a40', sun: new THREE.Vector3(-1, 0.1, 0.32), cloud: 0.4 }),
      town = city(u, {
        high,
        night: !day,
        seed: 8,
        count: high ? 20 : 12,
        base: -10,
        at: (i, q) => {
          const row = i < 8 ? 0 : 1,
            a = -0.95 + ((i % 8) / 7) * 1.9 + q() * 0.1,
            d = row ? 26 + q() * 16 : 12 + q() * 4;
          return {
            x: -Math.cos(a) * d,
            z: 1.5 + Math.sin(a) * d,
            turn: a + (q() - 0.5) * 0.4,
            w: 4.5 + q() * 2.5,
            h: row ? 14 + q() * 7 : 8 + q() * 4,
          };
        },
      });
    group.add(dome, town);
    const air = (dome.material as THREE.ShaderMaterial).uniforms,
      far = (town.material as THREE.ShaderMaterial).uniforms,
      dark = ['#101c38', '#343c5e', '#6a4a40'].map((c) => new THREE.Color(c)),
      light = (day ? ['#7fb0d2', '#efe0c2', '#ffd9a0'] : ['#5d83ad', '#f0b98d', '#ffab6b']).map((c) => new THREE.Color(c)),
      haze = [new THREE.Color('#2c3a56'), new THREE.Color('#e6c9a4')];
    const beam = beamMesh('#ffcf96', X0, wz0, wz1, wy0, wy1);
    room.add(beam);
    const lift: P3[][] = [];
    for (let i = 0; i <= 12; i++)
      lift.push(
        Array.from(
          { length: 19 },
          (_, j) =>
            [
              0.02 * Math.sin(j * 1.6),
              0.08 - (i / 12) * 1.32,
              -(j / 18) * 0.34 * (1 - 0.45 * Math.sin(Math.min(1, (i / 12) * 1.5) * Math.PI)),
            ] as P3,
        ),
      );
    const curtain = new THREE.Mesh(
      new Kit(high).sheet(lift, (p) => mix('#d98f5c', '#e9c28c', 0.5 + 0.5 * Math.sin(p.z * 60))).merge(),
      placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }),
    );
    curtain.position.set(X0 + 0.08, wy1, wz1 + 0.12);
    curtain.castShadow = true;
    room.add(curtain);

    // The net. At night it hangs all round the bed; by day it is folded up against the wall.
    const gauze = new THREE.MeshLambertMaterial({
        map: weave(),
        color: '#dfeaf2',
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
      net = new THREE.Group();
    const panel = (wd: number, h: number, at: P3, turn: P3, s: number, roof = false) => {
      const g = new THREE.PlaneGeometry(wd, h, Math.round(wd * (high ? 26 : 15)), roof ? 14 : 8),
        p = g.attributes.position!,
        t = g.attributes.uv!;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i),
          v = p.getY(i),
          low = 0.5 - v / h;
        p.setZ(
          i,
          roof
            ? -0.1 * Math.cos((x / wd) * Math.PI) * Math.cos((v / h) * Math.PI)
            : (0.032 * Math.sin(x * 10 + s) + 0.012 * Math.sin(x * 25 + s * 2)) * (0.2 + 0.8 * low),
        );
        t.setXY(i, (x + wd) / 0.12, (v + h) / 0.12);
      }
      g.computeVertexNormals();
      const q = new THREE.Mesh(g, gauze);
      q.position.set(...at);
      q.rotation.set(turn[0], turn[1], turn[2]);
      q.renderOrder = 5;
      q.frustumCulled = false;
      net.add(q);
      return q;
    };
    const nx0 = BX0 - 0.03,
      nx1 = BX1 + 0.03,
      nz0 = Z0 + 0.05,
      nz1 = BZ1 + 0.05,
      tall = NET - BED + 0.12,
      ny = NET - tall / 2,
      Q = Math.PI / 2;
    const front = panel(nx1 - nx0, tall, [bm, ny, nz1], [0, 0, 0], 0.4);
    panel(nx1 - nx0, tall, [bm, ny, nz0], [0, 0, 0], 1.7);
    const side = panel(nz1 - nz0, tall, [nx0, ny, (nz0 + nz1) / 2], [0, Q, 0], 2.9);
    panel(nz1 - nz0, tall, [nx1, ny, (nz0 + nz1) / 2], [0, Q, 0], 4.1);
    panel(nx1 - nx0, nz1 - nz0, [bm, NET, (nz0 + nz1) / 2], [-Q, 0, 0], 0, true);
    room.add(net);
    net.visible = !day;
    if (day) {
      const rows: P3[][] = [];
      for (let i = 0; i <= 10; i++) {
        const q = i / 10,
          s = 0.32 + 0.1 * Math.sin(q * 3);
        rows.push(
          Array.from({ length: 27 }, (_, j) => [BX0 + 0.06 + (j / 26) * s, NET - q * 0.92, Z0 + 0.1 + 0.035 * Math.sin(j * 1.5)] as P3),
        );
      }
      const fold = new THREE.Mesh(new Kit(high).sheet(rows, '#dbe6ea').merge(), placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide }));
      fold.castShadow = true;
      room.add(fold);
    }

    // A light cover over the little brother while he sleeps, and the school bag he carries in the morning.
    const cover: P3[][] = [];
    for (let i = 0; i <= 26; i++)
      cover.push(
        Array.from({ length: 25 }, (_, j) => {
          const x = 0.24 + (j / 24) * 0.7,
            z = -0.78 + (i / 26) * 1.02,
            a = Math.exp(-Math.pow((x - 0.6) / 0.17, 2)),
            e = Math.min(1, Math.min(i, 26 - i) / 3);
          return [x, 0.012 + (0.23 - 0.07 * (i / 26)) * a * (0.35 + 0.65 * e) + 0.007 * Math.sin(x * 40 + z * 17), z] as P3;
        }),
      );
    const quilt = new THREE.Mesh(
      new Kit(high)
        .sheet(cover, (p) =>
          Math.floor(p.x * 13 + 20) % 2 === Math.floor(p.z * 13 + 20) % 2 ? new THREE.Color('#d2694f') : new THREE.Color('#e8c58a'),
        )
        .merge(),
      placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }),
    );
    quilt.position.y = BED;
    quilt.castShadow = quilt.receiveShadow = true;
    quilt.frustumCulled = false;
    room.add(quilt);
    const BOY: P3 = [1.12, 0, 1.0],
      BOYTURN = 205,
      bag = new THREE.Mesh(
        new Kit(high)
          .soft([0.25, 0.31, 0.12], 0.045, '#2f6f8f')
          .soft([0.19, 0.14, 0.05], 0.02, '#e0a243', { at: [0, -0.06, -0.075] })
          .merge(),
        placeMaterial(u, { grain: 0.05 }),
      );
    {
      const a = (BOYTURN * Math.PI) / 180;
      bag.position.set(BOY[0] - Math.sin(a) * 0.15, 0.86, BOY[2] - Math.cos(a) * 0.15);
      bag.rotation.y = a;
    }
    bag.castShadow = true;
    bag.visible = false;
    room.add(bag);

    // A football, a red alarm clock, and his phone when it is not in his hand.
    const ball = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.11, high ? 4 : 3),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }),
    );
    {
      const p = ball.geometry.attributes.position!,
        c: number[] = [],
        spots = Array.from({ length: 12 }, (_, i) => {
          const a = Math.acos(1 - (2 * (i + 0.5)) / 12),
            b = i * 2.39996;
          return new THREE.Vector3(Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b));
        }),
        v = new THREE.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i).normalize();
        const q = spots.some((s) => s.dot(v) > 0.93) ? new THREE.Color('#2d3b45') : new THREE.Color('#f3efe2');
        c.push(q.r, q.g, q.b);
      }
      ball.geometry.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    }
    ball.castShadow = true;
    room.add(ball);
    const ak = new Kit(high);
    ak.turned(
      [
        [0, -0.03],
        [0.07, -0.03],
        [0.076, 0],
        [0.07, 0.03],
        [0, 0.03],
      ],
      '#c24a38',
      { turn: [90, 0, 0] },
    )
      .turned(
        [
          [0, 0.031],
          [0.057, 0.031],
          [0.057, 0.033],
          [0, 0.033],
        ],
        '#f7f0dc',
        { turn: [90, 0, 0] },
      )
      .box([0.005, 0.036, 0.003], '#2d2a27', { at: [0, 0.016, 0.035] })
      .box([0.03, 0.005, 0.003], '#2d2a27', { at: [0.014, 0, 0.035] });
    for (const s of [-1, 1])
      ak.ball(0.026, '#d9b45a', { at: [s * 0.042, 0.078, 0], scale: [1, 0.75, 1] }).rod(
        [s * 0.03, -0.06, 0],
        [s * 0.05, -0.078, 0],
        0.006,
        '#8d3427',
      );
    const alarm = new THREE.Mesh(ak.merge(), placeMaterial(u, { grain: 0, roughness: 0.5 }));
    alarm.position.set(...ALARM);
    alarm.rotation.y = -0.45;
    alarm.castShadow = true;
    room.add(alarm);
    const phone = new THREE.Group(),
      glassy = new THREE.MeshBasicMaterial({ color: '#8fc2ff' }),
      body = new THREE.Mesh(
        new Kit(high).soft([0.068, 0.009, 0.138], 0.004, '#20282c').merge(),
        placeMaterial(u, { grain: 0, roughness: 0.4 }),
      ),
      screen = new THREE.Mesh(new THREE.PlaneGeometry(0.056, 0.118).rotateX(-Math.PI / 2), glassy);
    screen.position.y = 0.0055;
    phone.add(body, screen);
    room.add(phone);

    const dots = softDot(),
      sprite = (color: string, size: number, home: THREE.Object3D, add = true) => {
        const q = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: dots,
            color,
            transparent: true,
            opacity: 0,
            depthWrite: false,
            blending: add ? THREE.AdditiveBlending : THREE.NormalBlending,
          }),
        );
        q.scale.setScalar(size);
        q.renderOrder = 8;
        home.add(q);
        return q;
      };
    const LAID: P3 = [-0.3, BED + 0.008, day ? 0.5 : 0.28],
      HAND: P3 = day ? [-0.05, 0.84, 0.29] : [-0.05, BED + 0.55, 0.3],
      glow = sprite('#7fb4ff', 1.3, group),
      ready = sprite('#7de08a', 0.09, room),
      lamp = sprite('#ffcf8a', 1.0, room);
    lamp.position.set(X1 + 0.6, 2.2, dm);
    ready.position.set(X1 + 0.93, 1.14, SHELF[2] - 0.14);
    const calls = ['#ff7a5c', '#ffd15c', '#7fd0ff', '#b6f08a'].map((c) => sprite(c, 0.07, group, false));

    // The doors. One shape for all, in different colours; a small lamp burns over each, and in one of them, only one, there is something bright.
    const doors = new THREE.Group(),
      frame = new Kit(high)
        .box([0.035, DH, 0.05], '#ffffff', { at: [-DW / 2, 0, 0] })
        .box([0.035, DH, 0.05], '#ffffff', { at: [DW / 2, 0, 0] })
        .box([DW + 0.075, 0.04, 0.055], '#ffffff', { at: [0, DH / 2, 0] })
        .box([DW + 0.05, 0.018, 0.055], '#e8dcc4', { at: [0, -DH / 2, 0] })
        .merge(),
      leaf = new Kit(high)
        .box([DW - 0.03, DH - 0.03, 0.016], '#f2f2f2', { at: [DW / 2, 0, 0] })
        .box([DW - 0.12, DH * 0.34, 0.022], '#dcdcdc', { at: [DW / 2, DH * 0.22, 0] })
        .box([DW - 0.12, DH * 0.34, 0.022], '#dcdcdc', { at: [DW / 2, -DH * 0.22, 0] })
        .ball(0.011, '#e2bd62', { at: [DW - 0.05, 0, -0.018] })
        .merge();
    const set = Array.from({ length: DOORS }, (_, i) => {
      const one = new THREE.Group(),
        mat = placeMaterial(u, {
          color: ['#6fa8c9', '#d98a5f', '#7fae83', '#d8b35c', '#a78fc2'][i % 5]!,
          grain: 0,
          emissive: new THREE.Color('#5a3f22'),
          emissiveIntensity: 0.55,
          side: THREE.DoubleSide,
        }),
        hinge = new THREE.Group(),
        a = new THREE.Mesh(frame, mat),
        b = new THREE.Mesh(leaf, mat);
      a.frustumCulled = b.frustumCulled = false;
      hinge.position.x = -DW / 2;
      hinge.add(b);
      one.add(a, hinge);
      const bulb = sprite('#ffd08a', 0.16, one);
      bulb.position.set(0, DH / 2 + 0.05, -0.03);
      const slit = sprite('#ffbf73', 0.62, one);
      slit.position.z = 0.06;
      slit.renderOrder = 6;
      one.position.copy(FROM).addScaledVector(WAY, 0.34 + i * STEP);
      one.rotation.y = Math.atan2(WAY.x, WAY.z);
      doors.add(one);
      return { one, hinge, bulb, slit };
    });
    const gift = sprite('#fff0a8', 0.26, set[4]!.one);
    gift.position.z = 0.13;
    group.add(doors);

    const OFF = new THREE.Color('#1c2730'),
      ON = new THREE.Color('#9ccaff');
    let hour = day ? 16.4 : 2.1,
      up = day ? 1 : 0,
      rest = 0,
      rings = 0,
      roll = 0;
    return {
      group,
      hero: 'hero',
      cast: day
        ? [
            { id: 'hero', who: 'sakib', at: [0, 0, 0], turn: 4, pose: 'phone' },
            {
              id: 'near',
              who: 'khala',
              at: [0.56, 0, 0],
              turn: -8,
              pose: 'toRight',
              look: { tint: { cloth: '#d6f0c8', scarf: '#fff0cf' } },
            },
            { id: 'by', who: 'tutul', at: [-0.92, 0, 0.42], turn: 108, pose: 'stand' },
          ]
        : [
            { id: 'hero', who: 'sakib', at: [0, BED - 0.01, 0], turn: 0, pose: 'late' },
            {
              id: 'near',
              who: 'khala',
              at: [1.42, 0, 1.44],
              turn: 226,
              pose: 'standing',
              look: { tint: { cloth: '#d6f0c8', scarf: '#fff0cf' } },
            },
            // The little brother twice: asleep, and in the morning on his way to school. A lesson shows one of the two.
            { id: 'bhai', who: 'tutul', at: [0.6, BED - 0.07, 0.12], turn: 0, pose: 'side', look: { tint: { cloth: '#ffe2a8' } } },
            { id: 'by', who: 'tutul', at: BOY, turn: BOYTURN, pose: 'stand' },
          ],
      light: day
        ? { sun: '#ffe3b4', sunAt: [-3.2, 2.6, 2.4], sunPower: 3.1, sky: '#d3dee0', ground: '#93765c', fill: 1.05, air: 0.8 }
        : { sun: '#9cc4ff', sunAt: [-0.5, 1.15, 2.7], sunPower: 1.75, sky: '#7d92c4', ground: '#4a4356', fill: 0.92, air: 0.42 },
      shots: {
        wide: {
          target: day ? [0.1, 0.95, 0] : [0.12, 0.98, 0.05],
          dir: day ? [0.28, 0.2, 1] : [0.36, 0.26, 1],
          radius: 1.4,
          fov: 54,
          tall: day ? [0.2, 0.95, 0] : [0.06, 0.98, 0.05],
        },
        face: { target: day ? [0, 1.15, 0.06] : [0, 1.16, 0.14], dir: [0.4, -0.02, 1], radius: 0.26, fov: 34 },
        bedphone: { target: w([-0.28, BED + 0.1, LAID[2]]), dir: [-0.25, 0.75, 1], radius: 0.3, fov: 38 },
        hands: { target: day ? [0.02, 0.84, 0.24] : [-0.02, 0.96, 0.26], dir: [0.46, 0.5, 1], radius: 0.3, fov: 38 },
        // Over his shoulder into the doors; and he and the doors from the side.
        doors: { target: [-0.82, 1.0, 1.12], dir: [0.722, 0.12, -0.69], radius: 0.7, fov: 44, tall: [-0.66, 1.0, 0.98] },
        both: { target: [-0.5, 0.98, 0.6], dir: [0.9, 0.24, 0.62], radius: 0.92, fov: 52, tall: [-0.36, 0.98, 0.48] },
        clock: { target: w([-0.24, 1.5, -0.6]), dir: [0.16, 0.02, 1], radius: 0.82, fov: 46, tall: w([-0.24, 1.55, -0.6]) },
        window: { target: w([X0, 1.45, 1.42]), dir: [1, 0.03, -0.2], radius: 0.82, fov: 48 },
        morning: { target: [0.6, 0.98, 0.5], dir: [-0.5, 0.2, 1], radius: 1.3, fov: 56, tall: [0.62, 1.0, 0.6] },
        ma: { target: [1.4, 1.36, 1.4], dir: [-0.74, 0.03, -0.6], radius: 0.31, fov: 40 },
        bhai: {
          target: day ? [-0.88, 0.98, 0.44] : [1.1, 0.98, 0.98],
          dir: day ? [0.9, 0.06, 0.6] : [-0.8, 0.06, -0.55],
          radius: 0.36,
          fov: 40,
        },
        sleeper: { target: [0.56, 0.6, -0.6], dir: [0.25, 0.75, 1], radius: 0.6, fov: 44 },
        pair: { target: [0.27, 0.95, 0.05], dir: [0.08, 0.1, 1], radius: 0.68, fov: 42 },
        near: { target: [0.56, 1.17, 0.04], dir: [-0.45, 0.01, 1], radius: 0.28, fov: 36 },
        things: { target: w([0.5, 0.8, 1.2]), dir: [-0.74, 0.32, 1], radius: 1.5, fov: 58, tall: w([0.35, 0.8, 1.2]) },
        charge: { target: w([SHELF[0], 0.92, SHELF[2]]), dir: [-1, 0.32, -0.1], radius: 0.36, fov: 40 },
        ball: { target: w([0.6, 0.16, 1.62]), dir: [-0.4, 0.6, 1], radius: 0.36, fov: 40 },
        alarm: { target: w([ALARM[0], ALARM[1], ALARM[2]]), dir: [-0.45, 0.4, 0.9], radius: 0.26, fov: 38 },
      },
      marks: {
        phone: [-0.05, day ? 0.84 : BED + 0.55, 0.32],
        ping: w([LAID[0], BED + 0.16, LAID[2]]),
        clock: w([CLOCK[0], CLOCK[1], CLOCK[2] + 0.05]),
        dawn: w([X0 + 0.06, 1.6, 1.42]),
        window: w([X0 + 0.06, 1.5, 1.5]),
        door: w([X1 - 0.03, 1.2, dm]),
        charge: w([SHELF[0] - 0.02, SHELF[1] + 0.08, SHELF[2] - 0.12]),
        alarm: w([ALARM[0], ALARM[1], ALARM[2] + 0.04]),
        ball: w(BALL),
      },
      update(t, dt, moving, stretch, s, still) {
        const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
          dim = 1 - 0.85 * u.uDim.value,
          tick = moving ? t : 1,
          pose = s.poses.hero ?? (day ? 'phone' : 'late');
        const asked = s.touch.length > 0,
          done = (n: string) => asked && !s.touch.includes(n);
        air.uT!.value = t;
        // He sits still. The clock and the window do not.
        hour = to(hour, day ? 16.4 : s.glow.includes('dawn') ? 5.7 : s.glow.includes('clock') ? 4.4 : 2.1, 0.55);
        short.rotation.z = -((hour % 12) / 12) * Math.PI * 2;
        long.rotation.z = -(hour % 1) * Math.PI * 2;
        const pale = day ? 1 : smooth(4.1, 5.6, hour);
        up = to(up, pale, 3);
        (['uTop', 'uLow', 'uGlow'] as const).forEach((n, i) => (air[n]!.value as THREE.Color).copy(dark[i]!).lerp(light[i]!, up));
        far.uNight!.value = day ? 0 : 1 - 0.75 * up;
        (far.uHaze!.value as THREE.Color).copy(haze[0]!).lerp(haze[1]!, up);
        wash.forEach((q) => {
          q.color.copy(NIGHT).lerp(DAWN, day ? 0 : up);
          q.emissive.set('#ff9d5e');
          q.emissiveIntensity = day ? 0 : 0.055 * up * dim;
        });
        (beam.material as THREE.ShaderMaterial).uniforms.uOn!.value = (day ? 0.45 : 0.6 * up) * dim;
        curtain.rotation.y = 0.05 * Math.sin(tick * 0.7);
        lamp.material.opacity = (day ? 0.1 : 0.42 + 0.02 * Math.sin(tick * 1.1)) * dim;
        front.position.z = nz1 + 0.012 * Math.sin(tick * 0.6);
        side.position.x = nx0 + 0.01 * Math.sin(tick * 0.5 + 1);
        gauze.color.set('#dfeaf2').lerp(DAWN, 0.7 * up);
        gauze.opacity = 0.55 * (1 - 0.6 * u.uDim.value);

        const seen = !day && !s.away.includes('bhai');
        quilt.visible = !day;
        quilt.scale.y = seen ? 1 + 0.018 * Math.sin(tick * 1.5) : 0.12;
        bag.visible = !day && !s.away.includes('by');

        // The phone: in his hand, on the bed, or out in the passage with a small green light.
        const away = s.glow.includes('charge') || done('charge'),
          held = !away && (pose === 'late' || pose === 'phone');
        const from = held ? HAND : w([LAID[0], BED + 0.05, LAID[2]]);
        rest = to(rest, away ? 1 : 0, 3);
        phone.visible = !held;
        ready.material.opacity = 0.9 * rest * dim * (0.8 + 0.2 * Math.sin(tick * 1.3));
        if (away) {
          phone.position.set(SHELF[0] - 0.02, SHELF[1] + 0.022, SHELF[2] - 0.12);
          phone.rotation.y = 1.4;
        } else {
          phone.position.set(...LAID);
          phone.rotation.y = 0.5;
        }
        glassy.color.copy(OFF).lerp(ON, (away ? 0 : 0.8) * dim);
        glow.position.set(...from);
        glow.material.opacity =
          (away ? 0 : held ? (day ? 0.12 : 0.34) : day ? 0.05 : 0.16) *
          dim *
          (1 - 0.6 * up * (day ? 0 : 1)) *
          (0.94 + 0.06 * Math.sin(tick * 2.3) + 0.2 * (stretch * 7 - Math.floor(stretch * 7)) * (still ? 0 : 1));
        rings = to(rings, !away && (s.glow.includes('ping') || s.touch.includes('ping')) ? 1 : 0, 3);
        calls.forEach((q, i) => {
          const c = (tick * 0.32 + i / 4) % 1;
          q.position.set(from[0] + (i % 2 ? 0.09 : -0.09) * (0.6 + c), from[1] + 0.05 + 0.26 * c, from[2] + 0.03);
          q.scale.setScalar(0.03 + 0.06 * Math.sin(Math.PI * c));
          q.material.opacity = rings * dim * Math.sin(Math.PI * c);
        });

        roll = to(roll, s.glow.includes('ball') || done('ball') ? 1 : 0, 1.6);
        ball.position.set(BALL[0] - 0.32 * roll, BALL[1], BALL[2] - 0.2 * roll);
        ball.rotation.z = 2.9 * roll;
        ball.rotation.x = -1.8 * roll;
        alarm.rotation.z = done('alarm') && moving ? 0.05 * Math.sin(t * 5) * smooth(1, 0, Math.min(1, roll)) : 0;

        // Door after door. The last one is always still shut, with light in its gaps.
        const q = stretch * (DOORS - 1),
          shown = smooth(0.02, 0.5, q) * (1 - smooth(0.3, 0.8, u.uDim.value));
        doors.visible = shown > 0.01;
        set.forEach((d, i) => {
          const grow = shown * smooth(i - 1, i - 0.35, q),
            open = smooth(i, i + 0.75, q);
          d.one.visible = grow > 0.01;
          d.one.scale.setScalar(0.001 + grow);
          d.one.position.y = FROM.y + 0.02 * i + 0.006 * Math.sin(tick * 0.8 + i);
          d.hinge.rotation.y = -1.8 * open;
          d.bulb.material.opacity = grow * (0.7 + 0.08 * Math.sin(tick * 1.2 + i * 1.9));
          d.slit.material.opacity = grow * 0.34 * (1 - open);
        });
        gift.material.opacity = shown * smooth(4.2, 4.9, q) * (0.75 + 0.2 * Math.sin(tick * 1.6));
        gift.position.y = 0.02 * Math.sin(tick * 1.1);
      },
    };
  };
export const moshari = make(false);
export const dupur = make(true);

/** Fine square mesh: thin pale threads on nothing. */
function weave() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = 'rgba(255,255,255,.12)';
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = 'rgba(255,255,255,.62)';
  g.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    g.beginPath();
    g.moveTo(i * 16 + 8, 0);
    g.lineTo(i * 16 + 8, 128);
    g.moveTo(0, i * 16 + 8);
    g.lineTo(128, i * 16 + 8);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
