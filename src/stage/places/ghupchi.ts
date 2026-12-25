import * as THREE from 'three';
import { Kit, blob, board, mix, placeMaterial, seeded, smooth, type P3 } from '../kit';
import { city } from './city';
import { beamMesh, softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';

const X0 = -1.3,
  X1 = 2.62,
  Z0 = -0.36,
  Z1 = 2.5,
  H = 2.62,
  MAT = 0.13,
  OUT = 3.52;
/** The window over the mattress, and the way out to the balcony on the right. */
const wx0 = -1.04,
  wx1 = -0.22,
  wy0 = 1.16,
  wy1 = 1.92,
  dz0 = -0.02,
  dz1 = 0.93,
  dh = 2.04;
/** Hub of the wheel that stands free of the floor. The bicycle heads into the room from there. */
const HUB: P3 = [2.2, 0.385, -0.08],
  BASE = 1.0,
  R = 0.335,
  KNOT = 0.205;
const TAGS = [
  ['ghum', 'ঘুম'],
  ['shorir', 'শরীর'],
  ['smriti', 'স্মৃতি'],
  ['chap', 'চাপ'],
  ['eka', 'একা'],
] as const;
const STEEL = '#aab0ac',
  PAINT = '#1f6f68';
const PHONE: P3 = [0.4, MAT + 0.085, 0.3];

/** Where a tag is tied, counted from the top, when the wheel has turned by `a`. */
const knot = (i: number, a: number) => {
  const q = Math.PI / 2 - (i / TAGS.length) * Math.PI * 2 - a;
  return [HUB[0] + Math.cos(q) * KNOT, HUB[1] + Math.sin(q) * KNOT] as const;
};
const HANG = 0.052,
  rest = (i: number): P3 => {
    const [x, y] = knot(i, 0);
    return [x, y - HANG, HUB[2] + 0.09];
  };

/**
 * One rented room high up in Dhaka, with everything a man of twenty-eight owns in it: at dusk, when nothing has been
 * washed or answered for days, and on a morning when the sun comes in from the balcony.
 */
const make =
  (day: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      r = seeded(28),
      shell = new Kit(high),
      k = new Kit(high),
      m = new Kit(high).of('metal');

    /* Walls washed years ago, darker where backs and hands have been. */
    const paint = (p: THREE.Vector3) => {
      const c = mix('#d8bfa4', '#c7ac94', 0.5 + 0.5 * Math.sin(p.x * 1.9 + p.y * 2.7) * Math.cos(p.z * 2.1 + p.y));
      const damp = smooth(0.62, 0, p.y + 0.14 * Math.sin(p.x * 4.1 + p.z * 5)),
        leak = smooth(0.5, 0, Math.hypot((p.x - 0.55) * 1.2, p.y - H)) * 0.8,
        hand = p.z < Z0 + 0.1 ? smooth(0.42, 0.1, Math.hypot(p.x * 0.7, p.y - 0.62)) : 0;
      return c.lerp(new THREE.Color('#8f7f70'), Math.min(0.75, damp * 0.6 + leak * 0.55 + hand * 0.42));
    };
    const pane = (w: number, h: number, at: P3, turn: number, c: typeof paint | string = paint, kit = shell) =>
      kit.add(new THREE.PlaneGeometry(w, h, Math.max(2, Math.round(w * 12)), Math.max(2, Math.round(h * 12))), c, {
        at,
        turn: [0, turn, 0],
        of: 'plaster',
      });
    const wxm = (wx0 + wx1) / 2,
      wym = (wy0 + wy1) / 2,
      dzm = (dz0 + dz1) / 2;
    pane(wx0 - X0, H, [(X0 + wx0) / 2, H / 2, Z0], 0);
    pane(X1 - wx1, H, [(wx1 + X1) / 2, H / 2, Z0], 0);
    pane(wx1 - wx0, wy0, [wxm, wy0 / 2, Z0], 0);
    pane(wx1 - wx0, H - wy1, [wxm, (H + wy1) / 2, Z0], 0);
    pane(Z1 - Z0, H, [X0, H / 2, (Z0 + Z1) / 2], 90);
    pane(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z1], 180);
    // The balcony wall has two faces, for whoever looks in from outside.
    for (const [x, turn, c] of [
      [X1, -90, paint],
      [X1 + 0.1, 90, '#b9aa92'],
    ] as const) {
      pane(dz0 - Z0, H, [x, H / 2, (Z0 + dz0) / 2], turn, c);
      pane(Z1 - dz1, H, [x, H / 2, (dz1 + Z1) / 2], turn, c);
      pane(dz1 - dz0, H - dh, [x, (H + dh) / 2, dzm], turn, c);
    }
    shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(Math.PI / 2), '#c9bca8', { at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2] });
    shell.add(
      new THREE.PlaneGeometry(X1 - X0 + 0.1, Z1 - Z0, 24, 18).rotateX(-Math.PI / 2),
      (p) => mix('#8f8779', '#746b60', 0.45 + 0.35 * Math.sin(p.x * 2.1 + 1) * Math.sin(p.z * 2.7)),
      { at: [(X0 + X1) / 2 + 0.05, 0, (Z0 + Z1) / 2], of: 'floor' },
    );
    /* Window with its grille; the frame of the balcony door, its leaf thrown back against the wall. */
    const frame = '#4f7f86';
    for (const y of [wy0, wy1]) k.box([wx1 - wx0 + 0.1, 0.05, 0.11], frame, { at: [wxm, y, Z0] });
    for (const x of [wx0, wxm, wx1]) k.box([0.045, wy1 - wy0, 0.09], frame, { at: [x, wym, Z0] });
    for (let i = 1; i < 10; i++) m.rod([wx0 + (i * (wx1 - wx0)) / 10, wy0, Z0], [wx0 + (i * (wx1 - wx0)) / 10, wy1, Z0], 0.006, '#59625f');
    m.rod([wx0, wym, Z0], [wx1, wym, Z0], 0.005, '#59625f');
    m.rod([wx0 - 0.14, wy1 + 0.08, Z0 + 0.06], [wx1 + 0.12, wy1 + 0.08, Z0 + 0.06], 0.008, STEEL);
    for (const z of [dz0, dz1]) k.box([0.15, dh, 0.05], frame, { at: [X1 + 0.05, dh / 2, z] });
    k.box([0.15, 0.05, dz1 - dz0 + 0.05], frame, { at: [X1 + 0.05, dh, dzm] });
    k.box([0.16, 0.03, dz1 - dz0], '#8f877b', { at: [X1 + 0.05, 0.012, dzm] });
    k.box(
      [0.035, dh - 0.06, dz1 - dz0 - 0.06],
      (p) =>
        Math.abs(Math.abs(p.y - 1.0) - 0.47) < 0.36 && Math.abs(p.z - 1.42) < 0.32 ? new THREE.Color('#5d8d93') : new THREE.Color(frame),
      { at: [X1 - 0.05, dh / 2, 1.42] },
    );
    /* The balcony: a slab, a low rail with bars, a pot. */
    shell.box([OUT - X1, 0.1, 2.9], '#9a9184', { at: [(OUT + X1) / 2 + 0.05, -0.05, 0.95], of: 'floor' });
    shell.box([OUT - X1 + 0.1, 0.1, 2.9], '#c4b8a2', { at: [(OUT + X1) / 2 + 0.05, H + 0.02, 0.95], of: 'plaster' });
    const rail = new Kit(high);
    for (const y of [0.1, 0.92]) rail.rod([OUT, y, -0.5], [OUT, y, 2.4], y > 0.5 ? 0.022 : 0.012, '#6b5a4a');
    for (let z = -0.44; z < 2.4; z += 0.11) rail.rod([OUT, 0, z], [OUT, 0.92, z], 0.0075, '#6b5a4a');
    k.turned(
      [
        [0, 0],
        [0.075, 0],
        [0.11, 0.17],
        [0.12, 0.175],
        [0.115, 0.2],
        [0.1, 0.2],
        [0.095, 0.17],
        [0, 0.165],
      ],
      '#a9603f',
      { at: [OUT - 0.2, 0, 1.18], of: 'earth' },
    );
    k.pipe(
      [
        [OUT - 0.2, 0.16, 1.18],
        [OUT - 0.19, 0.3, 1.17],
        [OUT - 0.21, 0.44, 1.18],
      ],
      0.008,
      '#6b5a3c',
      6,
    );
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4,
        y = 0.26 + i * 0.022,
        d = 0.09 + (i % 3) * 0.015,
        droop = day ? 0.02 : -0.07,
        c = day ? (i > 5 ? '#8fbf5a' : '#5f8f46') : i % 2 ? '#8f8a4a' : '#7d7a45';
      k.sheet(
        [0, 0.5, 1].map((t) =>
          [-1, 0, 1].map(
            (s) =>
              [
                OUT - 0.2 + Math.cos(a) * d * t - Math.sin(a) * s * 0.028 * Math.sin(Math.PI * (t * 0.9 + 0.08)),
                y + droop * t * t + 0.02 * t,
                1.18 + Math.sin(a) * d * t + Math.cos(a) * s * 0.028 * Math.sin(Math.PI * (t * 0.9 + 0.08)),
              ] as P3,
          ),
        ),
        c,
      );
    }

    /* The mattress on the floor, a sheet that has not been straightened, a flat pillow. */
    const sheetAt = (x: number, z: number) =>
      0.0045 * Math.sin(x * 21 + z * 9 + Math.sin(z * 13)) + 0.004 * Math.sin(x * 9 - z * 27) + 0.003 * Math.sin(z * 41 + x * 17);
    k.soft([1.94, 0.1, 0.72], 0.035, (p) => (Math.floor((p.x + 9) * 14) % 2 ? new THREE.Color('#8fa3ad') : new THREE.Color('#d8d3c2')), {
      at: [-0.1, 0.055, 0.02],
    });
    const bed: P3[][] = [];
    for (let i = 0; i <= 24; i++)
      bed.push(
        Array.from({ length: 65 }, (_, j) => {
          const x = -1.09 + (j / 64) * 1.98,
            z = -0.34 + (i / 24) * 0.75,
            e = Math.min(1, Math.min(x + 1.09, 0.89 - x, z + 0.36, 0.41 - z) / 0.045);
          return [x, 0.058 + (MAT - 0.062) * Math.pow(Math.max(0, e), 0.5) + sheetAt(x, z) * Math.max(0, e), z] as P3;
        }).reverse(),
      );
    k.sheet(bed, (p) => {
      const a = Math.abs(((p.x + 9.05) % 0.22) - 0.11),
        b = Math.abs(((p.z + 9.1) % 0.22) - 0.11);
      return Math.min(a, b) < 0.012 ? new THREE.Color('#6f8f9c') : mix('#cfd3c8', '#bcc4bd', 0.5 + 0.5 * Math.sin(p.x * 5 + p.z * 4));
    });
    k.soft([0.3, 0.085, 0.46], 0.04, (p) => mix('#d9cdb4', '#c6b69a', 0.5 + 0.5 * Math.sin(p.z * 12)), {
      at: [0.7, MAT + 0.035, -0.06],
      turn: [0, 5, 0],
    });
    /* What is left from two days: plates with rice dried on them, a glass, an open packet. */
    const plate = (x: number, y: number, z: number, tilt: number, left: number) => {
      m.turned(
        [
          [0, 0],
          [0.085, 0],
          [0.118, 0.018],
          [0.124, 0.02],
          [0.122, 0.024],
          [0.084, 0.007],
          [0, 0.007],
        ],
        '#b9bfba',
        { at: [x, y, z], turn: [tilt, 0, 0] },
      );
      for (let i = 0; i < left; i++) {
        const a = r() * 6.28,
          d = 0.07 * Math.sqrt(r());
        k.ball(0.006 + r() * 0.007, i % 5 ? '#e2d8bd' : '#a8662f', {
          at: [x + Math.cos(a) * d, y + 0.012 + tilt * 0.0006 * d, z + Math.sin(a) * d],
          scale: [1.3, 0.7, 1],
        });
      }
      k.turned(
        [
          [0.03, 0.0085],
          [0.066, 0.009],
        ],
        '#9a5b2a',
        { at: [x + 0.012, y, z] },
      );
    };
    plate(-0.56, 0, 0.86, 0, 46);
    plate(-0.31, 0, 0.99, 0, 22);
    plate(-0.3, 0.021, 0.985, 4, 34);
    m.rod([-0.62, 0.03, 0.93], [-0.45, 0.028, 0.82], 0.004, '#c3c8c2');
    k.turned(
      [
        [0, 0],
        [0.026, 0],
        [0.033, 0.09],
        [0.03, 0.09],
        [0.024, 0.006],
      ],
      '#b3c6c4',
      { at: [-0.1, 0, 0.86] },
    );
    k.turned(
      [
        [0, 0.02],
        [0.027, 0.02],
      ],
      '#7d4a26',
      { at: [-0.1, 0, 0.86] },
    );
    k.turned(
      [
        [0, 0],
        [0.034, 0],
        [0.036, 0.02],
        [0.036, 0.15],
        [0.02, 0.19],
        [0.016, 0.2],
        [0.018, 0.225],
        [0, 0.227],
      ],
      (p) => (p.x < 0.1 ? new THREE.Color('#3b7fb0') : new THREE.Color('#b8d3da')),
      { at: [0.3, 0.036, 0.94], turn: [0, 30, 90] },
    );
    // Books the phone leans on.
    const pile = new Kit(high);
    for (const [i, c] of ['#8c4f45', '#3f6f78'].entries())
      pile.box([0.21, 0.034, 0.15], (p) => (p.z > -0.012 ? new THREE.Color('#e6dcc4') : new THREE.Color(c)), {
        at: [0.02, 0.02 + i * 0.035 - 0.085, -0.09],
        turn: [0, i * 6 - 3, 0],
      });
    pile.box([0.17, 0.05, 0.05], '#c9a45a', { at: [0.01, 0.015, -0.075] });

    /* A red plastic chair that has become the wardrobe. */
    const CH: P3 = [-0.98, 0, 1.06],
      red = '#b5473c';
    const c2 = new Kit(high);
    c2.soft([0.42, 0.03, 0.4], 0.014, red, { at: [0, 0.41, 0], of: 'plain' }).soft([0.4, 0.34, 0.025], 0.012, red, {
      at: [0, 0.68, -0.21],
      turn: [-9, 0, 0],
      of: 'plain',
    });
    for (const x of [-0.18, 0.18]) {
      c2.rod([x * 1.1, 0, 0.18], [x, 0.4, 0.16], 0.018, red);
      c2.rod([x * 1.1, 0, -0.22], [x, 0.52, -0.18], 0.018, red);
      c2.pipe(
        [
          [x * 1.12, 0.41, 0.14],
          [x * 1.16, 0.6, 0.12],
          [x * 1.12, 0.62, -0.1],
          [x * 1.05, 0.62, -0.21],
        ],
        0.014,
        red,
        14,
      );
    }
    k.add(c2.merge(), null, { at: CH, turn: [0, 62, 0] });
    for (const [x, y, z, s, c] of [
      [0, 0.5, 0, 0.19, '#6f7f8f'],
      [0.08, 0.57, 0.09, 0.15, '#c9b48c'],
      [-0.09, 0.58, -0.06, 0.15, '#7d4f4a'],
      [0.02, 0.64, 0.02, 0.13, '#43505a'],
    ] as const) {
      const g = blob(s, high ? 4 : 3),
        p = g.attributes.position!;
      for (let i = 0; i < p.count; i++) {
        const X = p.getX(i),
          Y = p.getY(i),
          Z = p.getZ(i),
          f = 1 + 0.16 * Math.sin(X * 31 + Y * 23 + s * 90) * Math.sin(Z * 27 + Y * 11) + 0.09 * Math.sin(X * 61 + Z * 47);
        p.setXYZ(i, X * f, Y * f * 0.5, Z * f);
      }
      g.computeVertexNormals();
      k.add(g, c, { at: [CH[0] + x, y, CH[2] + z], of: 'cloth' });
    }
    {
      const rows: P3[][] = [];
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        rows.push(
          Array.from({ length: 11 }, (_, j) => {
            const q = j / 10 - 0.5;
            return [
              CH[0] + 0.2 + 0.035 * Math.sin(t * 2.4) + 0.012 * Math.sin(j * 1.9),
              0.62 - t * 0.42,
              CH[2] + 0.02 + q * 0.17 * (1 + 0.3 * t),
            ] as P3;
          }),
        );
      }
      k.sheet(rows, '#c9b48c');
    }
    // Shoes kicked off, a bucket with washing in it.
    for (const [x, z, a] of [
      [1.02, 0.86, 38],
      [1.2, 0.98, -24],
    ] as const) {
      k.soft([0.09, 0.07, 0.25], 0.03, '#4a4640', { at: [x, 0.04, z], turn: [0, a, 0] });
      k.soft([0.094, 0.018, 0.262], 0.008, '#d9d2c2', { at: [x, 0.01, z], turn: [0, a, 0] });
    }
    k.turned(
      [
        [0, 0],
        [0.12, 0],
        [0.155, 0.23],
        [0.162, 0.235],
        [0.15, 0.235],
        [0.118, 0.012],
      ],
      '#4d86a8',
      { at: [-0.98, 0, 1.75] },
    );

    /* Clothes folded over a wooden rail on pegs along the back wall, over the bicycle. No rope: this room is for a very low mood. */
    k.soft([X1 - wx1 - 0.34, 0.045, 0.14], 0.012, '#7a5c3c', { at: [(X1 + wx1 + 0.26) / 2, 2.092, Z0 + 0.1] });
    for (const x of [wx1 + 0.4, 1.4, X1 - 0.14]) k.soft([0.05, 0.11, 0.1], 0.012, '#5f462e', { at: [x, 2.03, Z0 + 0.05] });
    const hang = (x: number, w: number, h: number, c: string, stripe?: string, over = 0.5) => {
      const nx = stripe ? 60 : 16,
        ny = stripe ? 44 : 9;
      for (const [L, z] of [
        [h, 0.02],
        [h * over, -0.02],
      ] as const) {
        const rows: P3[][] = [];
        for (let i = 0; i <= ny; i++)
          rows.push(
            Array.from({ length: nx + 1 }, (_, j) => {
              const t = i / ny,
                q = (j / nx) * 16;
              return [
                x + (j / nx - 0.5) * w * (1 - 0.1 * t),
                2.075 - t * L + 0.012 * Math.sin(q * 0.4),
                Z0 + 0.1 + z + 0.022 * Math.sin(q * 1.15 + t * 2.2) * (0.25 + t),
              ] as P3;
            }),
          );
        k.sheet(rows, (p) =>
          stripe && (Math.floor(p.y * 90) % 4 === 0 || Math.floor((p.x + 5) * 90) % 4 === 0) ? new THREE.Color(stripe) : new THREE.Color(c),
        );
      }
    };
    hang(0.62, 0.42, 0.62, '#7f8f9a');
    hang(1.12, 0.46, 0.44, '#b5483f', '#e3d6b8', 0.8);
    hang(1.66, 0.34, 0.86, '#46566a');
    hang(2.16, 0.44, 0.6, '#c9bb9a');
    // A lamp on the wall, not lit. Nothing hangs from the ceiling in this room.
    k.soft([0.09, 0.13, 0.03], 0.01, '#3f3d3a', { at: [0.62, 2.34, Z0 + 0.02] })
      .rod([0.62, 2.34, Z0 + 0.02], [0.62, 2.36, Z0 + 0.1], 0.012, '#3f3d3a')
      .ball(0.045, '#e6e2d0', { at: [0.62, 2.36, Z0 + 0.12] });

    /* The same Phoenix-made roadster thousands ride: frame, guards, rack, saddle, stand. */
    const b = new Kit(high),
      bm = new Kit(high).of('metal'),
      at = (lx: number, y: number, z = 0): P3 => [HUB[0] - lx, y, HUB[2] + z];
    const tube = (a: P3, c: P3, q: number) => b.rod(a, c, q, PAINT);
    b.of('metal');
    const BB = [0.42, 0.3] as const,
      SEAT = [0.27, 0.85] as const,
      HEAD = [0.79, 0.93] as const,
      LOW = [0.83, 0.78] as const;
    tube(at(...BB), at(...SEAT), 0.0165);
    tube(at(...SEAT), at(HEAD[0] + 0.005, HEAD[1] - 0.03), 0.0145);
    tube(at(...BB), at(...LOW), 0.0165);
    tube(at(...HEAD), at(...LOW), 0.02);
    for (const z of [-0.062, 0.062]) {
      b.pipe([at(BB[0], BB[1], z * 0.6), at(0.3, 0.32, z), at(0, HUB[1], z)], 0.009, PAINT, 8);
      b.pipe([at(SEAT[0], SEAT[1] - 0.04, z * 0.4), at(0.2, 0.68, z), at(0, HUB[1], z)], 0.008, PAINT, 8);
      b.pipe([at(LOW[0], LOW[1], z * 0.5), at(0.92, 0.58, z * 0.9), at(BASE, 0.35, z * 0.9)], 0.0105, PAINT, 10);
    }
    // Mudguards; the rear one stays clear of the tags.
    const guard = (cx: number, cy: number, a0: number, a1: number) => {
      const rows: P3[][] = [];
      for (let i = 0; i <= 22; i++) {
        const a = a0 + ((a1 - a0) * i) / 22;
        rows.push(
          [-1, -0.6, 0, 0.6, 1].map((s) => {
            const q = R + 0.036 - 0.014 * s * s;
            return at(cx + Math.cos(a) * q, cy + Math.sin(a) * q, s * 0.03);
          }),
        );
      }
      b.sheet(rows, PAINT, { of: 'metal' });
    };
    guard(0, HUB[1], 0.55, 3.5);
    guard(BASE, 0.35, -0.12, 2.35);
    // Rack, handlebar, brake rods, bell, lamp, chain case on the far side, pedals.
    for (const z of [-0.055, 0.055]) {
      bm.pipe([at(0.26, 0.79, z * 0.4), at(0.14, 0.782, z), at(-0.28, 0.782, z)], 0.0055, '#b9beb9', 10);
      bm.rod(at(-0.2, 0.78, z), at(0, HUB[1] + 0.02, z * 1.35), 0.0045, '#b9beb9');
    }
    for (const x of [0.08, -0.06, -0.2, -0.28]) bm.rod(at(x, 0.782, -0.055), at(x, 0.782, 0.055), 0.0045, '#b9beb9');
    bm.rod(at(...HEAD), at(HEAD[0] - 0.012, 1.02), 0.012, '#c3c8c4');
    for (const s of [-1, 1]) {
      bm.pipe([at(0.778, 1.02, 0), at(0.79, 1.035, s * 0.09), at(0.76, 1.03, s * 0.2), at(0.6, 1.0, s * 0.24)], 0.0105, '#c3c8c4', 16);
      b.of('plain').rod(at(0.67, 1.012, s * 0.235), at(0.575, 0.996, s * 0.243), 0.0165, '#26292b');
      b.of('metal');
      bm.pipe([at(0.7, 0.985, s * 0.225), at(0.78, 0.97, s * 0.09), at(0.81, 0.95, s * 0.03)], 0.0035, '#aeb4b0', 10);
    }
    bm.turned(
      [
        [0, 0.022],
        [0.022, 0.016],
        [0.028, 0],
        [0, 0],
      ],
      '#d4d8d4',
      { at: at(0.74, 1.045, 0.12) },
    );
    bm.turned(
      [
        [0.03, 0],
        [0.034, 0.02],
        [0.012, 0.06],
        [0, 0.062],
      ],
      '#c3c8c4',
      { at: at(0.885, 0.93), turn: [0, 0, -90] },
    );
    b.box([0.44, 0.075, 0.012], PAINT, { at: at(0.215, 0.342, -0.052), turn: [0, 0, 12] });
    bm.rod(at(BB[0], BB[1], -0.075), at(BB[0], BB[1], 0.075), 0.014, '#aeb4b0');
    for (const s of [-1, 1]) {
      bm.rod(at(BB[0], BB[1], s * 0.07), at(BB[0] + s * 0.1, BB[1] - s * 0.13, s * 0.082), 0.008, '#aeb4b0');
      b.of('plain')
        .soft([0.085, 0.022, 0.075], 0.006, '#2b2d2e', { at: at(BB[0] + s * 0.1, BB[1] - s * 0.13, s * 0.125) })
        .of('metal');
    }
    {
      const rows: P3[][] = [];
      for (let i = 0; i <= 12; i++) {
        const t = i / 12,
          w = 0.018 + 0.092 * Math.pow(t, 1.7);
        rows.push(
          [-1, -0.86, -0.45, 0, 0.45, 0.86, 1].map((s) =>
            at(0.4 - t * 0.27, 0.925 + 0.022 * t * t - 0.03 * Math.abs(s) ** 3 - (Math.abs(s) > 0.95 ? 0.03 : 0), s * w),
          ),
        );
      }
      b.sheet(rows, '#5a3826', { of: 'plain' });
    }
    bm.rod(at(SEAT[0], SEAT[1]), at(SEAT[0] - 0.012, 0.91), 0.011, '#c3c8c4');
    for (const s of [-1, 1])
      bm.pipe(
        [at(0.16, 0.9, s * 0.05), at(0.14, 0.868, s * 0.05), at(0.24, 0.874, s * 0.035), at(0.37, 0.898, s * 0.012)],
        0.005,
        '#b9beb9',
        12,
      );
    for (const s of [-1, 1])
      bm.pipe([at(0, HUB[1], s * 0.066), at(-0.03, 0.2, s * 0.066), at(-0.055, 0.008, s * 0.07)], 0.0065, '#a4aaa6', 8);
    bm.rod(at(-0.055, 0.008, -0.07), at(-0.055, 0.008, 0.07), 0.0065, '#a4aaa6');
    /** Dust on whatever looks up; it goes when it is wiped. */
    const dust = { value: 1 },
      dusty = (opt: THREE.MeshStandardMaterialParameters & { grain?: number }, id: string) => {
        const mat = placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide, ...opt }),
          base = mat.onBeforeCompile;
        mat.onBeforeCompile = (s, x) => {
          base.call(mat, s, x);
          s.uniforms.uDust = dust;
          s.fragmentShader = s.fragmentShader
            .replace('varying vec3 vAt;', 'uniform float uDust; varying vec3 vAt;')
            .replace(
              '#include <roughnessmap_fragment>',
              '{ float d = uDust * clamp(.12 + .5 * n31(vAt * 23.) + .3 * n31(vAt * 71.) - .12, 0., .66); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .36, .28), d); }\n#include <roughnessmap_fragment>',
            )
            .replace(
              '#include <metalnessmap_fragment>',
              '#include <metalnessmap_fragment>\n metalnessFactor *= 1. - .75 * uDust; roughnessFactor = mix(roughnessFactor, .95, uDust * .8);',
            );
        };
        mat.customProgramCacheKey = () => `dusty-${id}`;
        return mat;
      };
    const paintMat = dusty({ roughness: 0.4 }, 'paint'),
      chrome = dusty({ roughness: 0.24, metalness: 0.7, grain: 0 }, 'chrome');
    const wheelOf = () => {
      const rub = new Kit(high).of('plain'),
        rim = new Kit(high).of('metal');
      rub.add(new THREE.TorusGeometry(R, 0.0185, high ? 10 : 6, high ? 64 : 36), '#26272a');
      rim.add(new THREE.TorusGeometry(R - 0.022, 0.0085, 6, high ? 64 : 36), '#c3c8c4', { scale: [1, 1, 1.7] });
      rim.add(new THREE.CylinderGeometry(0.016, 0.016, 0.1, 14).rotateX(Math.PI / 2), '#b4bab6');
      for (const s of [-1, 1])
        rim.add(new THREE.CylinderGeometry(0.03, 0.03, 0.005, 18).rotateX(Math.PI / 2), '#c3c8c4', { at: [0, 0, s * 0.032] });
      const n = high ? 30 : 20;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2,
          o = a + (i % 4 < 2 ? 0.95 : -0.95),
          s = i % 2 ? 1 : -1;
        rim.rod(
          [Math.cos(o) * 0.027, Math.sin(o) * 0.027, s * 0.032],
          [Math.cos(a) * (R - 0.028), Math.sin(a) * (R - 0.028), 0],
          0.0017,
          '#cdd2ce',
        );
      }
      const g = new THREE.Group(),
        x = [new THREE.Mesh(rub.merge(), paintMat), new THREE.Mesh(rim.merge(), chrome)];
      for (const q of x) {
        q.castShadow = q.receiveShadow = true;
        q.frustumCulled = false;
        g.add(q);
      }
      return g;
    };
    const front = wheelOf(),
      wheel = wheelOf();
    front.position.set(...at(BASE, 0.35));
    wheel.position.set(...HUB);
    front.rotation.z = 0.4;
    // A red cord runs from tag to tag: when one goes, it takes the next along.
    const cord = new Kit(high).of('cloth');
    for (let i = 0; i < TAGS.length; i++) {
      const a = Math.PI / 2 - (i / 5) * Math.PI * 2,
        c = Math.PI / 2 - ((i + 1) / 5) * Math.PI * 2,
        A = [Math.cos(a) * KNOT, Math.sin(a) * KNOT],
        B = [Math.cos(c) * KNOT, Math.sin(c) * KNOT];
      cord.pipe(
        [
          [A[0]!, A[1]!, 0.036],
          [(A[0]! + B[0]!) * 0.47, (A[1]! + B[1]!) * 0.47, 0.042],
          [B[0]!, B[1]!, 0.036],
        ],
        0.0042,
        '#c8352c',
        12,
      );
      cord.ball(0.011, '#c8352c', { at: [A[0]!, A[1]!, 0.036] });
    }
    const cords = new THREE.Mesh(cord.merge(), placeMaterial(u, { grain: 0 }));
    cords.frustumCulled = false;
    wheel.add(cords);
    const tags = TAGS.map(([id, word]) => {
      const g = new THREE.Group(),
        card = board(word, 0.155, 0.074, '#3a2a22', '#f2e6c8', u),
        mat = card.material as THREE.MeshStandardMaterial,
        back = new Kit(high).of('plain');
      back
        .box([0.155, 0.074, 0.003], '#cbb78c', { at: [0, 0, -0.0022] })
        .rod([-0.012, 0.036, 0], [0, HANG - 0.002, -0.004], 0.0022, '#c8352c')
        .rod([0.012, 0.036, 0], [0, HANG - 0.002, -0.004], 0.0022, '#c8352c');
      mat.emissive = new THREE.Color('#ffb45a');
      mat.emissiveMap = mat.map;
      mat.emissiveIntensity = 0;
      const back2 = new THREE.Mesh(back.merge(), placeMaterial(u, { grain: 0.02 }));
      card.castShadow = true;
      g.add(card, back2);
      group.add(g);
      return { id, g, mat, lit: 0, calm: 0, swing: 0 };
    });

    const solid = placeMaterial(u, { grain: 0.09, side: THREE.DoubleSide });
    const walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.09 })),
      things = new THREE.Mesh(k.merge(), solid),
      metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.32, metalness: 0.5, grain: 0, side: THREE.DoubleSide }));
    const bike = new THREE.Mesh(b.merge(), paintMat),
      bright = new THREE.Mesh(bm.merge(), chrome);
    for (const x of [walls, things, metal, bike, bright]) {
      x.castShadow = x !== walls;
      x.receiveShadow = true;
      x.frustumCulled = false;
    }
    const bars = new THREE.Mesh(rail.merge(), solid);
    bars.castShadow = day;
    bars.frustumCulled = false;
    group.add(bars);
    group.add(walls, things, metal, bike, bright, front, wheel);
    // The sun comes in only where the wall is open.
    const dark = new Kit(false);
    dark
      .box([0.08, H, 0.9], '#000', { at: [X1 + 0.05, H / 2, dz0 - 0.45] })
      .box([0.08, H, 3], '#000', { at: [X1 + 0.05, H / 2, dz1 + 1.5] })
      .box([0.08, H - dh + 0.6, dz1 - dz0], '#000', { at: [X1 + 0.05, (H + dh) / 2 + 0.3, dzm] })
      .box([3.6, 0.06, 5], '#000', { at: [X1 - 1.7, H + 0.05, 0.8] })
      .box([OUT - X1, 0.06, 5], '#000', { at: [(X1 + OUT) / 2, H + 0.06, 0.8] });
    const block = new THREE.Mesh(dark.merge(), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
    block.castShadow = high;
    block.frustumCulled = false;
    group.add(block);

    /* Curtain, blanket, stool, a photograph from better days. */
    const curtain = new THREE.Mesh(veil(high), placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide }));
    curtain.castShadow = true;
    curtain.position.set(wx1 + 0.1, wy1 + 0.075, Z0 + 0.075);
    curtain.scale.x = day ? 0.3 : 0.62;
    group.add(curtain);
    const photo = picture();
    photo.position.set(0.2, 1.42, Z0 + 0.012);
    photo.rotation.z = -0.05;
    group.add(photo);
    const cover = blanket(high, solid),
      heap = crumple(high, solid);
    cover.position.set(BEDX, 0, BEDZ);
    cover.rotation.y = -Math.PI / 2;
    heap.position.set(-0.82, MAT, 0.03);
    group.add(cover, heap);
    const stool = new THREE.Mesh(
      new Kit(high)
        .turned(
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
          (p) => (Math.floor(Math.atan2(p.z, p.x) * 7 + p.y * 9) % 2 ? new THREE.Color('#c29a5e') : new THREE.Color('#a67c48')),
          { of: 'straw' },
        )
        .merge(),
      solid,
    );
    stool.castShadow = stool.receiveShadow = true;
    group.add(stool);

    const cloth = new Kit(high);
    {
      const rows: P3[][] = [];
      for (let i = 0; i <= 40; i++)
        rows.push(
          Array.from({ length: 33 }, (_, j) => {
            const a = (i / 40 - 0.5) * 2,
              b = j / 32 - 0.5;
            return [
              HUB[0] - 0.19 + b * 0.17 + 0.012 * Math.sin(a * 6),
              0.757 - 0.05 * b - (Math.abs(a) < 0.3 ? 0 : (Math.abs(a) - 0.3) * 0.17) + 0.004 * Math.sin(b * 40),
              HUB[2] + 0.012 + Math.sign(a) * Math.min(0.042, Math.abs(a) * 0.14) + 0.008 * Math.sin(b * 23) * Math.abs(a),
            ] as P3;
          }),
        );
      cloth.sheet(rows, (p) =>
        Math.floor(p.y * 90) % 4 === 0 || Math.floor((p.x + 5) * 90) % 4 === 0 ? new THREE.Color('#e3d6b8') : new THREE.Color('#b5483f'),
      );
    }
    const rag = new THREE.Mesh(cloth.merge(), solid);
    rag.castShadow = rag.receiveShadow = true;
    group.add(rag);

    /* The phone: a friend's name, a light that comes and goes. */
    const phone = new THREE.Group(),
      face = screen(),
      body = new THREE.Mesh(
        new Kit(high).of('plain').soft([0.082, 0.166, 0.009], 0.004, '#1d2226').merge(),
        placeMaterial(u, { grain: 0, roughness: 0.35 }),
      ),
      dots = softDot();
    body.castShadow = true;
    face.mesh.position.z = 0.0052;
    phone.add(body, face.mesh);
    phone.rotation.set(-0.42, -0.1, 0.02);
    const shine = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: dots,
        color: '#8fd0e6',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    shine.position.set(0.02, 0.02, 0.1);
    shine.scale.setScalar(0.46);
    const books = new THREE.Mesh(pile.merge(), solid),
      call = new THREE.Group();
    books.castShadow = books.receiveShadow = true;
    call.add(phone, shine, books);
    group.add(call);

    /* Beyond: roofs and other people's windows on two sides. */
    const dome = sky(
      u,
      day
        ? { top: '#7fb4d2', low: '#f1e0ba', glow: '#ffd98f', sun: new THREE.Vector3(1, 0.42, 0.32), cloud: 0.7 }
        : { top: '#4a5a80', low: '#d9a187', glow: '#ff9c5e', sun: new THREE.Vector3(1, 0.14, 0.3), cloud: 0.7 },
    );
    const town = city(u, {
      high,
      night: false,
      seed: day ? 12 : 12,
      count: high ? 26 : 16,
      base: -11,
      at: (i, q) =>
        i % 2
          ? { x: -14 + (i >> 1) * 2.7 + q(), z: -10 - q() * 10, turn: (q() - 0.5) * 0.2, w: 4 + q() * 2, h: 11.6 + q() * 5 }
          : { x: 14 + q() * 12, z: -14 + (i >> 1) * 2.9 + q(), turn: (q() - 0.5) * 0.2, w: 4 + q() * 2, h: 10 + q() * 5 },
    });
    const beam = beamMesh(day ? '#ffe6b0' : '#ffb27a', 0, dz0, dz1, 0.5, dh);
    beam.scale.x = -1;
    beam.position.x = X1;
    group.add(dome, town, beam);

    let angle = 0,
      rock = 0,
      speed = 0,
      ring = 0,
      clean = day ? 0.35 : 1;
    const PAPER = new THREE.Color('#ffffff'),
      WARM = new THREE.Color('#ffc65c');
    return {
      group,
      hero: 'hero',
      // The same man in the places where one scene or another finds him; a lesson shows one of them.
      cast: day
        ? [
            { id: 'hero', who: 'imran', at: [0, MAT - 0.01, 0.02], turn: 0, pose: 'huddle' },
            { id: 'near', who: 'rafi', at: [0.52, MAT - 0.01, 0.0], turn: -8, pose: 'floorBy', look: { tint: { cloth: '#ffdca6' } } },
            { id: 'sun', who: 'imran', at: SUN, turn: 82, pose: 'dust' },
            { id: 'out', who: 'imran', at: AIR, turn: 78, pose: 'call' },
          ]
        : [
            { id: 'hero', who: 'imran', at: [0, MAT - 0.01, 0.02], turn: 0, pose: 'huddle' },
            { id: 'near', who: 'rafi', at: [0.52, MAT - 0.01, 0.0], turn: -8, pose: 'floorBy', look: { tint: { cloth: '#ffdca6' } } },
            { id: 'bed', who: 'imran', at: [BEDX, MAT - 0.07, BEDZ], turn: -90, pose: 'abed' },
          ],
      light: day
        ? { sun: '#ffe2ae', sunAt: [3.9, 2.45, 1.0], sunPower: 5.2, sky: '#d5dfe0', ground: '#a5866a', fill: 1.15, air: 0.8 }
        : { sun: '#ffa274', sunAt: [3.9, 1.95, 1.05], sunPower: 3.4, sky: '#8ea6dc', ground: '#a58e86', fill: 2.5, air: 0.55 },
      shots: {
        wide: { target: [0.62, 0.8, 0.1], tall: [0.12, 0.72, 0.1], dir: [0.1, 0.2, 1], radius: 1.22, fov: 52 },
        room: { target: [1.0, 0.85, 0.2], tall: [1.5, 0.8, 0.1], dir: [-0.42, 0.22, 1], radius: 1.3, fov: 54 },
        face: { target: [0, 0.93, 0.08], dir: [0.42, 0.0, 1], radius: 0.25, fov: 34 },
        sad: { target: [0.12, 0.62, 0.22], dir: [0.36, 0.16, 1], radius: 0.6, fov: 42 },
        phone: { target: [0.36, 0.26, 0.28], dir: [0.12, 0.34, 1], radius: 0.24, fov: 36 },
        plates: { target: [-0.3, 0.1, 0.72], dir: [0.3, 0.72, 1], radius: 0.42, fov: 42 },
        bed: { target: [0.05, 0.34, 0.2], tall: [0.25, 0.34, 0.2], dir: [0.18, 0.5, 1], radius: 0.86, fov: 48 },
        pillow: { target: [0.56, 0.28, 0.12], dir: [0.1, 0.42, 1], radius: 0.28, fov: 36 },
        cycle: { target: [1.72, 0.62, 0], tall: [1.95, 0.6, 0], dir: [-0.24, 0.16, 1], radius: 0.82, fov: 44 },
        wheel: { target: [HUB[0], HUB[1] - 0.02, HUB[2]], dir: [0.04, 0.06, 1], radius: 0.42, fov: 34 },
        pair: { target: [0.27, 0.64, 0.16], dir: [0.1, 0.12, 1], radius: 0.62, fov: 42 },
        near: { target: [0.52, 0.92, 0.08], dir: [-0.4, 0.02, 1], radius: 0.28, fov: 36 },
        sun: { target: [1.82, 0.82, 0.14], dir: [0.1, 0.12, 1], radius: 0.72, fov: 42 },
        lit: { target: [1.74, 1.12, 0.3], dir: [1, 0.05, 0.62], radius: 0.28, fov: 36 },
        out: { target: [3.0, 0.98, 0.5], dir: [1, 0.06, 0.55], radius: 0.78, fov: 46 },
        call: { target: [3.06, 1.14, 0.52], dir: [1, 0.02, 0.5], radius: 0.28, fov: 36 },
      },
      marks: {
        'tag-ghum': rest(0),
        'tag-shorir': rest(1),
        'tag-smriti': rest(2),
        'tag-chap': rest(3),
        'tag-eka': rest(4),
        phone: [PHONE[0], PHONE[1], PHONE[2] + 0.03],
        plates: [-0.42, 0.06, 0.92],
        cycle: [1.7, 0.75, 0.05],
        door: [X1, 1.1, dzm],
        near: [0.52, 0.72, 0.2],
      },
      update(t, dt, moving, stretch, s, still) {
        const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
          dim = 1 - u.uDim.value;
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        /* The wheel. Told about, it turns; touched, it tugs to and fro near its rest, less and less, so that a finger can find a tag. */
        const asked = s.touch.length > 0,
          pace = Math.pow(stretch, 1.5),
          turn = Math.PI * 2;
        speed = to(speed, asked ? 0 : 1.25 * pace, 1.4);
        rock = to(rock, asked ? 0.26 * Math.pow(Math.min(1, stretch / 0.9), 2.2) : 0, 2);
        if (still) angle = asked ? 0 : 0.22;
        else if (moving) angle += speed * dt;
        if (!still && (asked || speed < 0.03)) angle = THREE.MathUtils.damp(angle, Math.round(angle / turn) * turn, 1.2, dt);
        const tug = moving ? rock * (0.7 * Math.sin(t * 2.1) + 0.45 * Math.sin(t * 3.7 + 1)) : 0,
          a = angle + tug,
          going = speed + Math.abs(tug) * 2;
        wheel.rotation.z = -a;
        tags.forEach((q, i) => {
          const [x, y] = knot(i, a),
            own = s.glow.includes(q.id) || s.glow.includes('chaka'),
            done = asked && !s.touch.includes(`tag-${q.id}`);
          q.swing = to(
            q.swing,
            moving ? (0.05 + 0.16 * Math.min(1, going)) * Math.sin(t * 2.3 + i * 1.7) + 0.1 * speed * Math.sin(a + i) : 0,
            5,
          );
          q.g.position.set(x + Math.sin(q.swing) * HANG, y - Math.cos(q.swing) * HANG, HUB[2] + 0.086);
          q.g.rotation.z = q.swing;
          q.lit = to(q.lit, own ? 1 : 0, 3);
          q.calm = to(q.calm, done ? 1 : 0, 3);
          q.mat.emissiveIntensity = (0.5 * q.lit + 0.16 * q.calm) * dim;
          q.mat.color.copy(PAPER).lerp(WARM, Math.max(q.calm, q.lit * 0.6));
          q.g.scale.setScalar(1 + 0.12 * q.lit);
        });
        clean = to(clean, s.glow.includes('clean') ? 0 : day ? 0.35 : 1, 0.5);
        dust.value = clean;
        ring = to(ring, s.glow.includes('ring') ? 1 : 0, 6);
        const beat = moving ? 0.5 + 0.5 * Math.sin(t * 5.2) : 0.8,
          buzz = moving && (t * 0.45) % 1 < 0.6 ? ring : 0;
        face.show(ring > 0.5);
        face.mesh.material.color.setScalar((0.34 + 0.66 * ring) * dim);
        shine.material.opacity = ring * (0.35 + 0.25 * beat) * dim;
        phone.rotation.z = 0.02 + 0.022 * buzz * Math.sin(t * 60);
        curtain.rotation.x = 0.018 + 0.018 * Math.sin(t * 0.8);
        (beam.material as THREE.ShaderMaterial).uniforms.uOn!.value = (day ? 0.2 : 0.16) * dim * (1 - 0.6 * u.uMood.value);
        const lies = !day && !s.away.includes('bed'),
          sits = day && !s.away.includes('sun');
        cover.visible = lies;
        heap.visible = !lies;
        const two = !s.away.includes('near');
        call.visible = !lies && (!day || s.away.includes('out'));
        call.position.set(two ? -0.42 : PHONE[0], PHONE[1], two ? 0.24 : PHONE[2]);
        rag.visible = sits;
        stool.visible = day;
        stool.position.set(...(sits ? SUN : AIR));
      },
    };
  };
const SUN: P3 = [1.6, 0, 0.36],
  AIR: P3 = [3.02, 0, 0.5],
  BEDX = -0.92,
  BEDZ = 0.03;
export const ghupchi = make(false);
/** The same room with the morning sun in it. */
export const rodela = make(true);

/** A faded curtain on rings, its folds opening towards the hem. */
function veil(high: boolean) {
  const g = new Kit(high),
    rows: P3[][] = [],
    n = 90;
  for (let i = 0; i <= 26; i++) {
    const y = i / 26;
    rows.push(
      Array.from({ length: n + 1 }, (_, j) => {
        const s = j / n;
        return [
          -s * 0.98,
          -y * 0.98 - 0.012 * Math.sin(s * 9) * y,
          (0.018 + 0.012 * y) * Math.sin(s * 44 + 0.5 * Math.sin(y * 3)) + 0.012 * Math.sin(s * 13 + y * 2) * y,
        ] as P3;
      }),
    );
  }
  g.sheet(rows, (p) => {
    const hem = p.y < -0.88 && p.y > -0.93,
      leaf = Math.sin(p.x * 46) * Math.sin(p.y * 38 + (Math.floor((p.x * 46) / Math.PI) % 2) * 1.6) > 0.72;
    return hem ? new THREE.Color('#5f7f86') : leaf ? new THREE.Color('#7fa3a0') : mix('#cfd0b8', '#b7b99f', smooth(-0.4, -1, p.y));
  });
  return g.merge();
}
/** A thin quilt over someone who lies on one side, in the sleeper's own metres: feet at z 0, head at -z. */
function blanket(high: boolean, mat: THREE.Material) {
  const rows: P3[][] = [],
    n = 44,
    L = 1.12,
    z0 = 0.16;
  for (let i = 0; i <= 30; i++) {
    const t = i / 30,
      z = z0 - t * L,
      w = 0.35,
      h = smooth(0, 0.09, t) * (0.33 + 0.13 * smooth(0.25, 0.6, t));
    rows.push(
      Array.from({ length: n + 1 }, (_, j) => {
        const x = (j / n - 0.5) * 2 * (w + 0.12),
          a = Math.abs(x - 0.02) / w,
          dome = a < 1 ? Math.pow(Math.cos(a * Math.PI * 0.5), 0.45) : 0;
        return [
          x + 0.03,
          MAT +
            0.012 +
            h * dome +
            Math.abs(0.012 * Math.sin(x * 30 + z * 11) + 0.01 * Math.sin(z * 37 + x * 15)) +
            0.012 * Math.sin(z * 13 + x * 6) * (1 - dome) * 0.6,
          z,
        ] as P3;
      }),
    );
  }
  const g = new Kit(high);
  g.sheet(rows, patch);
  const q = new THREE.Mesh(g.merge(), mat);
  q.castShadow = q.receiveShadow = true;
  q.frustumCulled = false;
  return q;
}
const patch = (p: THREE.Vector3) => {
  const a = Math.floor((p.x + 5) / 0.115),
    b = Math.floor((p.z + 5) / 0.115);
  return mix(
    ['#8f4f4a', '#c9b48c', '#4f6f7a', '#b98a4e', '#d9ceb4'][(((a * 3 + b * 7) % 5) + 5) % 5]!,
    '#efe2c4',
    0.08 + 0.08 * Math.sin((p.x + p.z) * 80),
  );
};
/** The same quilt, thrown off. */
function crumple(high: boolean, mat: THREE.Material) {
  const rows: P3[][] = [],
    n = 40;
  for (let i = 0; i <= n; i++)
    rows.push(
      Array.from({ length: n + 1 }, (_, j) => {
        const x = (j / n - 0.5) * 0.5,
          z = (i / n - 0.5) * 0.72,
          e = Math.max(0, 1 - Math.pow(Math.abs(x) / 0.25, 3)) * Math.max(0, 1 - Math.pow(Math.abs(z) / 0.36, 3));
        return [
          x + 0.02 * Math.sin(z * 19),
          0.006 +
            Math.sqrt(e) *
              (0.075 + 0.028 * Math.sin(x * 26 + z * 11) + 0.03 * Math.sin(z * 23 - x * 14) + 0.012 * Math.sin(x * 60 + z * 33)),
          z + 0.02 * Math.sin(x * 23),
        ] as P3;
      }),
    );
  const g = new Kit(high);
  g.sheet(rows, patch);
  const q = new THREE.Mesh(g.merge(), mat);
  q.castShadow = q.receiveShadow = true;
  return q;
}
function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  return [c, g] as const;
}
/** A call coming in, or the ones that were missed. */
function screen() {
  const [c, g] = canvas(236, 484),
    t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  const font = (n: number) => {
    g.font = `600 ${n}px "Noto Sans Bengali Variable", "Noto Sans Bengali", sans-serif`;
    g.textAlign = 'center';
  };
  const draw = (call: boolean) => {
    const q = g.createLinearGradient(0, 0, 0, 484);
    q.addColorStop(0, call ? '#2f6f86' : '#18212b');
    q.addColorStop(1, call ? '#12323f' : '#0e141a');
    g.fillStyle = q;
    g.fillRect(0, 0, 236, 484);
    if (call) {
      g.fillStyle = '#d9b98a';
      g.beginPath();
      g.arc(118, 136, 50, 0, 7);
      g.fill();
      g.fillStyle = '#7a4a32';
      g.beginPath();
      g.arc(118, 124, 19, 0, 7);
      g.fill();
      g.beginPath();
      g.ellipse(118, 172, 33, 25, 0, Math.PI, 0);
      g.fill();
      g.fillStyle = '#fff';
      font(42);
      g.fillText('রাফি', 118, 244);
      g.fillStyle = '#cfe6ee';
      font(23);
      g.fillText('ফোন করছে', 118, 284);
      for (const [x, col] of [
        [62, '#d24a3f'],
        [174, '#3fae62'],
      ] as const) {
        g.fillStyle = col;
        g.beginPath();
        g.arc(x, 402, 33, 0, 7);
        g.fill();
        g.strokeStyle = '#fff';
        g.lineWidth = 9;
        g.lineCap = 'round';
        g.beginPath();
        g.arc(x, 402 + (x < 100 ? 12 : 0), 16, x < 100 ? Math.PI * 1.15 : Math.PI * 0.55, x < 100 ? Math.PI * 1.85 : Math.PI * 1.25);
        g.stroke();
      }
    } else {
      g.fillStyle = '#e6edf0';
      font(56);
      g.fillText('৬:১০', 118, 120);
      g.fillStyle = 'rgba(255,255,255,.13)';
      g.beginPath();
      g.roundRect(18, 196, 200, 92, 16);
      g.fill();
      g.fillStyle = '#ff9a8c';
      font(24);
      g.fillText('ধরা হয়নি', 118, 232);
      g.fillStyle = '#fff';
      font(26);
      g.fillText('রাফি (৭)', 118, 270);
    }
    t.needsUpdate = true;
  };
  let now: boolean | null = null;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.074, 0.152), new THREE.MeshBasicMaterial({ map: t }));
  return {
    mesh,
    show: (call: boolean) => {
      if (call !== now) {
        now = call;
        draw(call);
      }
    },
  };
}
/** Four friends and their bicycles by a field, a print that has faded. */
function picture() {
  const [c, g] = canvas(360, 260),
    q = g.createLinearGradient(0, 0, 0, 260);
  q.addColorStop(0, '#b9d2d6');
  q.addColorStop(0.5, '#ecdcb6');
  q.addColorStop(0.52, '#a9b26a');
  q.addColorStop(1, '#7f8f4a');
  g.fillStyle = '#f4ecd9';
  g.fillRect(0, 0, 360, 260);
  g.save();
  g.beginPath();
  g.rect(14, 14, 332, 214);
  g.clip();
  g.fillStyle = q;
  g.fillRect(0, 0, 360, 260);
  g.fillStyle = '#6f8a55';
  for (let i = 0; i < 9; i++) {
    g.beginPath();
    g.ellipse(20 + i * 42, 122, 30, 14 + (i % 3) * 7, 0, 0, 7);
    g.fill();
  }
  for (const [i, col] of ['#c9604e', '#5e7d99', '#e3c26a', '#4f8f7a'].entries()) {
    const x = 66 + i * 76,
      y = 178;
    g.strokeStyle = '#33383a';
    g.lineWidth = 3;
    for (const d of [-20, 20]) {
      g.beginPath();
      g.arc(x + d, y + 18, 14, 0, 7);
      g.stroke();
    }
    g.strokeStyle = i === 1 ? '#1f6f68' : '#5a4a44';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(x - 20, y + 18);
    g.lineTo(x - 6, y - 4);
    g.lineTo(x + 14, y - 4);
    g.lineTo(x + 20, y + 18);
    g.moveTo(x + 14, y - 4);
    g.lineTo(x + 2, y + 18);
    g.lineTo(x - 6, y - 4);
    g.stroke();
    g.fillStyle = col;
    g.beginPath();
    g.roundRect(x - 13, y - 58, 26, 46, 9);
    g.fill();
    g.strokeStyle = col;
    g.lineWidth = 8;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x - 10, y - 50);
    g.lineTo(x - 26, y - (i % 2 ? 82 : 36));
    g.moveTo(x + 10, y - 50);
    g.lineTo(x + 26, y - (i % 2 ? 36 : 82));
    g.stroke();
    g.fillStyle = '#7d5038';
    g.beginPath();
    g.arc(x, y - 70, 11, 0, 7);
    g.fill();
    g.fillStyle = '#231a15';
    g.beginPath();
    g.arc(x, y - 75, 11, Math.PI, 0);
    g.fill();
  }
  g.restore();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.195), new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }));
}
