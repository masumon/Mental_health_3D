import * as THREE from 'three';
import { Kit, hut, mix, palm, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { kantha } from './kantha';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

const Z0 = -1.75,
  EDGE = 1.45,
  ROOF = 2.74,
  CRADLE: P3 = [-1.06, 0, 0.52],
  POTS: P3 = [2.55, 0, -0.42];
const STRIPES = ['#c4473d', '#e6ae4a', '#efe6d0', '#2f8069'],
  PAPER = ['#d9483b', '#f0b93f', '#3f8f7a', '#e88aa0', '#4d7fb5', '#f4ecd8'];

/** The courtyard of a brick house in a small town: a feast for a new baby in the afternoon, and the same yard at dusk when the guests have gone. */
const yard =
  (dusk: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      r = seeded(58),
      k = new Kit(high),
      m = new Kit(high).of('metal'),
      plastic = new Kit(high).of('plain');

    /* The house: painted plaster over brick, a raised veranda, a door with a curtain. */
    const paint = (p: THREE.Vector3) =>
      mix(
        p.y < 1.05 ? '#7fa89a' : '#e8d7ae',
        p.y < 1.05 ? '#5f8578' : '#d6be8c',
        smooth(0.75, 0.1, p.y) * 0.6 + 0.2 * Math.sin(p.x * 2.1) * Math.sin(p.y * 3.3),
      );
    const wall = (x0: number, x1: number, y0: number, y1: number) =>
      k.add(
        new THREE.PlaneGeometry(x1 - x0, y1 - y0, Math.max(1, Math.round((x1 - x0) * 4)), Math.max(1, Math.round((y1 - y0) * 12))),
        paint,
        { at: [(x0 + x1) / 2, (y0 + y1) / 2, Z0], of: 'plaster' },
      );
    const [d0, d1, dh] = [1.02, 1.86, 2.25],
      [w0, w1, wy0, wy1] = [-1.55, -0.65, 1.1, 2.1];
    wall(-4.4, w0, 0, 3);
    wall(w1, d0, 0, 3);
    wall(d1, 5, 0, 3);
    wall(w0, w1, 0, wy0);
    wall(w0, w1, wy1, 3);
    wall(d0, d1, dh, 3);
    const FRAME = '#6b4a34';
    for (const x of [d0, d1]) k.box([0.07, dh - 0.2, 0.12], FRAME, { at: [x, 0.2 + (dh - 0.2) / 2, Z0 + 0.02] });
    k.box([d1 - d0 + 0.07, 0.07, 0.12], FRAME, { at: [(d0 + d1) / 2, dh, Z0 + 0.02] });
    for (const x of [w0, w1]) k.box([0.06, wy1 - wy0, 0.1], FRAME, { at: [x, (wy0 + wy1) / 2, Z0 + 0.02] });
    for (const y of [wy0, wy1]) k.box([w1 - w0 + 0.1, 0.06, 0.14], FRAME, { at: [(w0 + w1) / 2, y, Z0 + 0.03] });
    for (let i = 1; i < 8; i++)
      m.rod([w0 + (i * (w1 - w0)) / 8, wy0, Z0 + 0.03], [w0 + (i * (w1 - w0)) / 8, wy1, Z0 + 0.03], 0.008, '#4f5a58');
    for (const s of [-1, 1])
      k.box([0.44, wy1 - wy0, 0.03], (p) => mix('#3f7768', '#2f5c50', 0.5 + 0.5 * Math.sin(p.y * 62)), {
        at: [(w0 + w1) / 2 + s * 0.68, (wy0 + wy1) / 2, Z0 + 0.09],
        turn: [0, s * -14, 0],
      });
    // Curtain tied to one side.
    {
      const rows: P3[][] = [];
      for (let i = 0; i <= 14; i++) {
        const q = i / 14,
          w = 0.72 - 0.46 * Math.sin(Math.PI * Math.min(1, q * 0.86)) ** 2;
        rows.push(
          Array.from(
            { length: 25 },
            (_, j) => [d1 - 0.05 - (j / 24) * w, dh - 0.06 - q * 1.93, Z0 + 0.075 + 0.026 * Math.sin(j * 1.45 + q * 1.5)] as P3,
          ),
        );
      }
      k.sheet(rows, (p) =>
        p.y < 0.36 || Math.abs(p.y - 1.1) < 0.02 ? new THREE.Color('#e3bf6d') : mix('#a8515a', '#8d3f49', 0.5 + 0.5 * Math.sin(p.x * 40)),
      );
    }
    // Veranda with three posts and the slab above; one step down, worn in the middle.
    k.soft([9.2, 0.24, 0.92], 0.02, (p) => mix('#a59c8c', '#c1b7a4', 0.5 + 0.5 * Math.sin(p.x * 1.9 + p.z * 4)), {
      at: [0.3, 0.1, -1.3],
      of: 'floor',
    }).soft([1.3, 0.12, 0.3], 0.02, '#9f9686', { at: [1.44, 0.05, -0.72], of: 'floor' });
    for (const x of [-2.5, 0.35, 3.2])
      k.box([0.17, 2.7, 0.17], paint, { at: [x, 1.55, -0.95], of: 'plaster' }).box([0.24, 0.1, 0.24], '#cdb98f', {
        at: [x, 2.82, -0.95],
        of: 'plaster',
      });
    k.box([9.4, 0.13, 1.2], (p) => mix('#b8ad97', '#857d6d', smooth(2.98, 2.9, p.y) * 0.7), { at: [0.3, 2.95, -1.25], of: 'plaster' });
    // On the veranda: water drum, a broom, a stool with a jug, marigolds in old paint tins, sandals left at the step.
    plastic.turned(
      [
        [0, 0],
        [0.2, 0],
        [0.21, 0.02],
        [0.2, 0.2],
        [0.215, 0.22],
        [0.2, 0.24],
        [0.2, 0.46],
        [0.215, 0.48],
        [0.2, 0.5],
        [0.2, 0.62],
        [0.17, 0.66],
      ],
      '#2f6ea3',
      { at: [-2.05, 0.22, -1.42] },
    );
    m.turned(
      [
        [0, 0],
        [0.07, 0],
        [0.095, 0.08],
        [0.06, 0.15],
        [0.075, 0.18],
      ],
      '#b9beb6',
      { at: [-2.05, 0.885, -1.4] },
    );
    for (let i = 0; i < 12; i++)
      k.rod([3.85 + (i % 4) * 0.022, 0.24, -1.42 + i * 0.007], [3.9 + (i % 3) * 0.01, 1.05, -1.66], 0.005, '#b79a5c');
    k.ring(0.032, 0.012, '#8d3f36', { at: [3.9, 0.82, -1.6], turn: [70, 0, 0] });
    for (const [x, c] of [
      [-0.35, '#c9473b'],
      [0.75, '#3f6f8f'],
      [2.15, '#d8c06a'],
    ] as const) {
      m.turned(
        [
          [0, 0],
          [0.085, 0],
          [0.09, 0.17],
          [0.084, 0.17],
          [0.08, 0.15],
        ],
        c,
        { at: [x, 0.22, -1.02] },
      );
      for (let i = 0; i < 9; i++) {
        const a = i * 0.7 + x,
          d = 0.03 + (i % 3) * 0.028,
          h = 0.42 + (i % 4) * 0.035;
        k.rod([x, 0.36, -1.02], [x + Math.cos(a) * d, h, -1.02 + Math.sin(a) * d], 0.004, '#5f7f45');
        k.ball(0.024, i % 2 ? '#e8952c' : '#f0b93f', { at: [x + Math.cos(a) * d, h + 0.01, -1.02 + Math.sin(a) * d], scale: [1, 0.7, 1] });
        k.ball(0.03, '#5f7f45', {
          at: [x + Math.cos(a) * d * 1.3, h - 0.08, -1.02 + Math.sin(a) * d * 1.3],
          scale: [1, 0.5, 1],
          of: 'leaf',
        });
      }
    }
    for (let i = 0; i < (dusk ? 2 : 7); i++)
      for (const s of [-1, 1]) {
        const x = 0.96 + i * 0.17,
          z = -0.46 + 0.05 * Math.sin(i * 4),
          c = ['#6b4a34', '#2f3a40', '#a8443c', '#7a6a50'][i % 4]!;
        k.soft([0.052, 0.014, 0.15], 0.006, c, { at: [x + s * 0.034, 0.012, z], turn: [0, s * 6 + i * 9, 0], of: 'plain' }).pipe(
          [
            [x + s * 0.034 - 0.026, 0.018, z - 0.01],
            [x + s * 0.034, 0.045, z - 0.03],
            [x + s * 0.034 + 0.026, 0.018, z - 0.01],
          ],
          0.005,
          c,
          6,
        );
      }

    /* The yard: swept earth, a striped mat, a brick wall round it. */
    const soil: P3[][] = [];
    for (let i = 0; i <= 28; i++)
      soil.push(
        Array.from({ length: 31 }, (_, j) => {
          const x = -8 + j * 0.6,
            z = -4 + i * 0.6;
          return [x, -0.012 + 0.008 * Math.sin(x * 2.3) * Math.sin(z * 1.9), z] as P3;
        }).reverse(),
      );
    k.sheet(
      soil,
      (p) => mix(Math.sin(p.x * 1.7 + p.z) > 0 ? '#b59a72' : '#aa8e68', '#75803f', smooth(4.8, 7.4, Math.hypot(p.x - 0.4, p.z - 1.4))),
      { of: 'earth' },
    );
    {
      const rows: P3[][] = [];
      for (let i = 0; i <= 24; i++)
        rows.push(Array.from({ length: 29 }, (_, j) => [2.05 - j * 0.135, 0.006 + 0.0025 * Math.sin(j * 1.9 + i), -0.6 + i * 0.085] as P3));
      k.sheet(
        rows,
        (p) => {
          const q = Math.abs((p.z + 0.6) * 5.9) % 4;
          return new THREE.Color(
            p.x > 1.95 || p.x < -1.63
              ? '#e6d9b8'
              : q < 1
                ? '#96403b'
                : q < 1.35
                  ? '#e0b45c'
                  : q < 2.6
                    ? '#3f5f74'
                    : q < 2.95
                      ? '#e0b45c'
                      : '#5a6f58',
          );
        },
        { of: 'cloth' },
      );
    }
    for (const [x, turn] of [
      [4.85, -90],
      [-4.3, 90],
    ] as const) {
      k.add(new THREE.PlaneGeometry(8.4, 1.75, 30, 10), (p) => mix('#a9604a', '#6f7a4c', smooth(0.5, 0, p.y) * 0.7), {
        at: [x, 0.86, 2.4],
        turn: [0, turn, 0],
        of: 'brick',
      });
      k.box([0.22, 0.09, 8.5], '#a79b86', { at: [x, 1.77, 2.4], of: 'plaster' });
    }

    /* The canopy on bamboo, with its frill, and strings of coloured paper. */
    const bamboo = (a: P3, b: P3, q = 0.032) => {
      k.rod(a, b, q, '#b99c62', q * 0.9);
      const A = new THREE.Vector3(...a),
        B = new THREE.Vector3(...b),
        n = Math.floor(A.distanceTo(B) / 0.36);
      for (let i = 1; i < n; i++)
        k.rod(
          A.clone()
            .lerp(B, i / n)
            .toArray() as P3,
          A.clone()
            .lerp(B, i / n + 0.012)
            .toArray() as P3,
          q * 1.12,
          '#9a7e48',
        );
    };
    for (const x of [-2.75, 3.55]) {
      bamboo([x, 0, EDGE], [x, ROOF + 0.12, EDGE]);
      k.pipe(
        [
          [x, 1.5, EDGE],
          [x + 0.045, 1.56, EDGE + 0.02],
          [x, 1.62, EDGE + 0.04],
          [x - 0.045, 1.56, EDGE],
        ],
        0.012,
        '#c4473d',
        12,
      );
    }
    bamboo([-2.9, ROOF, EDGE], [3.7, ROOF, EDGE], 0.026);
    const strip = (x: number) => STRIPES[((Math.floor((x + 3) / 0.46) % 4) + 4) % 4]!;
    const drape = new Kit(high).of('cloth'),
      rows: P3[][] = [];
    for (let i = 0; i <= 14; i++)
      rows.push(
        Array.from({ length: 71 }, (_, j) => {
          const x = -2.85 + j * 0.0929,
            q = i / 14;
          return [
            x,
            ROOF + 0.02 - 0.13 * Math.sin(Math.PI * q) * (0.75 + 0.25 * Math.sin(x * 2.2)) - 0.012 * Math.abs(Math.sin((x + 3) * 6.83)),
            -0.72 + q * (EDGE + 0.72),
          ] as P3;
        }),
      );
    drape.sheet(rows, (p) => new THREE.Color(strip(p.x)));
    const frill: P3[][] = [];
    for (let i = 0; i <= 3; i++)
      frill.push(
        Array.from({ length: 141 }, (_, j) => {
          const x = -2.85 + j * 0.04643;
          return [
            x,
            ROOF + 0.02 - (i / 3) * (0.13 + 0.09 * Math.abs(Math.sin((x + 3) * 6.83))),
            EDGE + 0.035 + 0.012 * Math.sin(j * 1.7) * (i / 3),
          ] as P3;
        }),
      );
    drape.sheet(frill, (p) => (p.y < ROOF - 0.13 ? new THREE.Color('#e6ae4a') : new THREE.Color(strip(p.x + 0.46))));
    const bunting = (a: P3, b: P3, sag: number, seed: number) => {
      const n = Math.round(new THREE.Vector3(...a).distanceTo(new THREE.Vector3(...b)) / 0.17),
        at = (q: number): P3 => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q - sag * 4 * q * (1 - q), a[2] + (b[2] - a[2]) * q];
      drape.pipe([0, 0.25, 0.5, 0.75, 1].map(at), 0.004, '#d8cbb0', 24);
      for (let i = 0; i < n; i++) {
        const p = at((i + 0.1) / n),
          q = at((i + 0.9) / n),
          c = PAPER[(i + seed) % PAPER.length]!,
          w = 0.02 * Math.sin(i * 2.7 + seed);
        drape.sheet(
          [
            [p, q],
            [
              [(p[0] + q[0]) / 2 - 0.004, p[1] - 0.15, (p[2] + q[2]) / 2 + w],
              [(p[0] + q[0]) / 2 + 0.004, p[1] - 0.15, (p[2] + q[2]) / 2 + w],
            ],
          ],
          c,
        );
      }
    };
    bunting([-2.75, 2.5, EDGE], [0.35, 2.7, -0.86], 0.14, 0);
    bunting([3.55, 2.5, EDGE], [0.35, 2.7, -0.86], 0.14, 3);
    bunting([-2.75, 2.45, EDGE], [-4.2, 1.9, 4.6], 0.18, 1);
    bunting([3.55, 2.45, EDGE], [4.75, 1.9, 4.6], 0.18, 4);

    /* Chairs of moulded plastic: two for the couple, others for the guests or left standing about. */
    const chair = (x: number, z: number, turn: number, c: string) => {
      const g = new Kit(high).of('plain');
      g.soft([0.45, 0.035, 0.43], 0.016, c, { at: [0, 0.385, 0] }).soft([0.46, 0.09, 0.03], 0.014, c, {
        at: [0, 0.86, -0.27],
        turn: [-9, 0, 0],
      });
      for (let i = 0; i < 5; i++) g.soft([0.055, 0.42, 0.02], 0.009, c, { at: [-0.16 + i * 0.08, 0.62, -0.235], turn: [-9, 0, 0] });
      for (const s of [-1, 1]) {
        g.pipe(
          [
            [s * 0.225, 0.86, -0.27],
            [s * 0.255, 0.64, -0.2],
            [s * 0.26, 0.61, 0.02],
            [s * 0.25, 0.58, 0.16],
            [s * 0.22, 0.4, 0.19],
          ],
          0.02,
          c,
          16,
        );
        for (const q of [-0.18, 0.18]) g.rod([s * 0.245, 0, q * 1.28], [s * 0.2, 0.39, q], 0.021, c, 0.026);
      }
      plastic.add(g.merge(), null, { at: [x, 0, z], turn: [0, turn, 0] });
    };
    chair(0, 0, 0, '#d9d3c4');
    chair(0.62, 0, 0, '#d9d3c4');
    for (const [x, z, a, c] of (dusk
      ? [
          [1.55, 0.3, -62, '#b8443c'],
          [2.1, 1.02, 158, '#2f6ea3'],
          [-1.5, -0.1, 34, '#b8443c'],
          [2.75, 0.1, -95, '#2f6ea3'],
        ]
      : [
          [1.95, -0.14, -34, '#b8443c'],
          [-1.72, -0.12, 38, '#2f6ea3'],
          [2.9, 0.55, -80, '#b8443c'],
        ]) as [number, number, number, string][])
      chair(x, z, a, c);
    if (dusk) {
      for (let i = 0; i < 3; i++) {
        const g = new Kit(high).of('plain');
        g.soft([0.45, 0.035, 0.43], 0.016, '#2f6ea3', { at: [0, 0.385 + i * 0.09, 0] }).soft([0.46, 0.3, 0.03], 0.014, '#2f6ea3', {
          at: [0, 0.72 + i * 0.09, -0.26],
          turn: [-9, 0, 0],
        });
        if (!i)
          for (const s of [-1, 1])
            for (const q of [-0.18, 0.18]) g.rod([s * 0.245, 0, q * 1.28], [s * 0.2, 0.39, q], 0.021, '#2f6ea3', 0.026);
        plastic.add(g.merge(), null, { at: [-2.35, 0, 0.55], turn: [0, 70, 0] });
      }
    }

    /* The cook's corner: a low table, big pots with a cloth tied over, plates, a jug and glasses. */
    const [px, , pz] = POTS,
      pot = (x: number, y: number, z: number, s: number, tied: boolean) => {
        m.turned(
          [
            [0, 0],
            [0.24, 0],
            [0.3, 0.05],
            [0.31, 0.24],
            [0.27, 0.34],
            [0.3, 0.37],
            [0.29, 0.375],
            [0.26, 0.35],
          ].map(([a, b]) => [a! * s, b! * s] as [number, number]),
          (p) => mix('#b4b9b4', '#3d3733', smooth(y + 0.16, y, p.y) * 0.8),
          { at: [x, y, z] },
          high ? 30 : 16,
        );
        if (tied)
          k.turned(
            [
              [0.305 * s, 0.31 * s],
              [0.312 * s, 0.35 * s],
              [0.29 * s, 0.39 * s],
              [0.12 * s, 0.42 * s],
              [0, 0.425 * s],
            ],
            (p) => mix('#b03a34', '#d96a55', 0.5 + 0.5 * Math.sin(p.x * 50) * Math.sin(p.z * 50)),
            { at: [x, y, z], of: 'cloth' },
          );
      };
    k.soft([1.3, 0.045, 0.62], 0.01, (p) => mix('#8a6446', '#a67d58', 0.5 + 0.5 * Math.sin(p.x * 50)), {
      at: [px + 0.35, 0.62, pz - 0.05],
      of: 'wood',
    });
    for (const a of [-0.22, 0.92]) for (const b of [-0.3, 0.2]) k.rod([px + a, 0, pz + b], [px + a, 0.6, pz + b], 0.028, '#6f5038');
    pot(px + 0.05, 0.64, pz - 0.08, 0.86, true);
    pot(px + 0.68, 0.64, pz - 0.02, 0.68, false);
    pot(px + 1.1, 0, pz + 0.62, 1, false);
    for (let i = 0; i < (dusk ? 16 : 9); i++)
      plastic.turned(
        [
          [0, 0],
          [0.07, 0],
          [0.125, 0.014],
          [0.122, 0.018],
          [0.068, 0.006],
        ],
        i % 2 ? '#eae4d4' : '#dfe5de',
        { at: [px + 0.38 + (dusk ? 0.006 * Math.sin(i * 5) : 0), 0.643 + i * 0.009, pz + 0.16] },
      );
    plastic
      .turned(
        [
          [0, 0],
          [0.065, 0],
          [0.075, 0.03],
          [0.07, 0.2],
          [0.05, 0.24],
          [0.062, 0.27],
        ],
        '#c4473d',
        { at: [px + 0.9, 0.643, pz + 0.17] },
      )
      .pipe(
        [
          [px + 0.965, 0.86, pz + 0.17],
          [px + 1.03, 0.83, pz + 0.17],
          [px + 1.02, 0.72, pz + 0.17],
          [px + 0.97, 0.69, pz + 0.17],
        ],
        0.009,
        '#c4473d',
        12,
      );

    const solid = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.08, side: THREE.DoubleSide })),
      metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.34, metalness: 0.4, grain: 0, side: THREE.DoubleSide }));
    const chairs = new THREE.Mesh(plastic.merge(), placeMaterial(u, { roughness: 0.42, grain: 0, side: THREE.DoubleSide })),
      shade = new THREE.Mesh(drape.merge(), placeMaterial(u, { roughness: 0.95, grain: 0.03, side: THREE.DoubleSide }));
    for (const x of [solid, metal, chairs, shade]) {
      x.castShadow = x.receiveShadow = true;
      x.frustumCulled = false;
      group.add(x);
    }

    /* The cradle: a cane basket under a frame, a fine net over it. The baby is only a small bundle; no face is shown. */
    const swing = new THREE.Group(),
      stand = new Kit(high),
      nest = new Kit(high);
    for (const z of [-0.42, 0.42]) {
      stand.rod([-0.3, 0, z], [0, 1.12, z * 0.82], 0.02, '#8a5f3d');
      stand.rod([0.3, 0, z], [0, 1.12, z * 0.82], 0.02, '#8a5f3d');
    }
    stand.rod([0, 1.12, -0.4], [0, 1.12, 0.4], 0.02, '#8a5f3d');
    for (const s of [-1, 1]) stand.rod([s * 0.28, 0.08, -0.41], [s * 0.28, 0.08, 0.41], 0.014, '#7a5335');
    const cane = (p: THREE.Vector3) => mix('#c79f62', '#97713e', 0.5 + 0.5 * Math.sin(p.y * 170 + Math.sin(p.z * 60)));
    {
      const side: P3[][] = [];
      for (let i = 0; i <= 6; i++)
        side.push(
          Array.from({ length: 33 }, (_, j) => {
            const a = (j / 32) * Math.PI * 2,
              q = i / 6,
              f = 0.72 + 0.28 * q;
            return [Math.cos(a) * 0.19 * f, -0.74 + q * 0.2, Math.sin(a) * 0.34 * f] as P3;
          }),
        );
      nest.sheet(side, cane, { of: 'straw' }).add(new THREE.CircleGeometry(1, 28).rotateX(-Math.PI / 2), '#a98250', {
        at: [0, -0.735, 0],
        scale: [0.137, 1, 0.245],
        of: 'straw',
      });
    }
    nest.add(new THREE.TorusGeometry(1, 0.05, 6, 36).rotateX(Math.PI / 2), '#8d6a3c', {
      at: [0, -0.54, 0],
      scale: [0.19, 0.22, 0.34],
      of: 'straw',
    });
    for (const z of [-0.3, 0.3]) for (const s of [-1, 1]) nest.rod([s * 0.1, -0.54, z * 0.95], [0, 0, z], 0.006, '#d8cbb0');
    nest
      .soft([0.26, 0.07, 0.5], 0.03, '#efe6d2', { at: [0, -0.67, 0] })
      .ball(0.095, (p) => mix('#e9a0a4', '#f3d9b0', 0.5 + 0.5 * Math.sin(p.z * 44)), {
        at: [0, -0.585, 0.03],
        scale: [0.95, 0.72, 2.0],
        of: 'cloth',
      })
      .soft([0.2, 0.025, 0.24], 0.011, '#7fb0a6', { at: [0, -0.545, 0.09], turn: [4, 0, 0], of: 'cloth' });
    const frame = new THREE.Mesh(stand.merge(), placeMaterial(u, { grain: 0.05 })),
      basket = new THREE.Mesh(nest.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }));
    const net = new THREE.Mesh(
      new THREE.SphereGeometry(1, 26, 14, 0, Math.PI * 2, 0, Math.PI * 0.5).scale(0.2, 0.42, 0.35),
      new THREE.MeshLambertMaterial({ color: '#fff6ea', transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide }),
    );
    net.position.y = -0.54;
    for (const x of [frame, basket]) {
      x.castShadow = x.receiveShadow = true;
      x.frustumCulled = false;
    }
    swing.add(basket, net);
    swing.position.y = 1.12;
    const cradle = new THREE.Group();
    cradle.add(frame, swing);
    cradle.position.set(...CRADLE);
    cradle.rotation.y = 0.5;
    if (!dusk) group.add(cradle);

    /* Beyond the wall. */
    const far = new Kit(high),
      at = (a0: number, a1: number, b0: number, b1: number): P3 => {
        const a = a0 + (a1 - a0) * r(),
          d = b0 + (b1 - b0) * r();
        return [0.4 + Math.cos(a) * d, -0.05, 1 + Math.sin(a) * d];
      };
    for (let i = 0; i < (high ? 12 : 7); i++) palm(far, at(-0.35, 3.5, 8, 24), 5 + r() * 3.2, r);
    for (let i = 0; i < (high ? 18 : 10); i++) tree(far, at(-0.4, 3.54, 7.4, 28), 3.6 + r() * 3, r);
    for (let i = 0; i < (high ? 7 : 4); i++) tree(far, [-6 + i * 2.1 + r(), 0, -6 - r() * 5], 5 + r() * 2.4, r);
    tree(far, [6.4, -0.05, 0.4], 5.4, r, high ? 2 : 1);
    hut(far, [9.6, -0.05, 3.2], -80, '#a9b0ae', r);
    hut(far, [-9, -0.05, 4.2], 76, '#b0705a', r);
    const mat = placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }),
      base = mat.onBeforeCompile,
      haze = dusk ? 'vec3(.17,.14,.21)' : 'vec3(.66,.5,.32)';
    mat.onBeforeCompile = (s, x) => {
      base.call(mat, s, x);
      s.fragmentShader = s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `outgoingLight = mix(outgoingLight, ${haze}, smoothstep(8., 55., vViewPosition.z) * .78);\n#include <opaque_fragment>`,
      );
    };
    mat.customProgramCacheKey = () => `place-far-akika-${dusk}`;
    const trees = new THREE.Mesh(far.merge(), mat);
    trees.frustumCulled = false;
    const dome = dusk
      ? sky(u, { top: '#2f3b63', low: '#b3817c', glow: '#f0a067', sun: new THREE.Vector3(1, 0.05, 0.5), cloud: 0.5 })
      : sky(u, { top: '#7fa9bd', low: '#f0d29c', glow: '#ffc07a', sun: new THREE.Vector3(1, 0.5, 0.5), cloud: 0.8 });
    group.add(
      trees,
      dome,
      fields(
        u,
        dusk
          ? { from: -75, to: 75, y: -0.07, near: '#35473a', far: '#4c4c46', wet: '#8a7486', haze: '#6e5f74' }
          : { from: -75, to: 75, y: -0.07, near: '#6a8a38', far: '#9b9640', wet: '#dcb98c', haze: '#e6c796' },
      ),
    );

    /* Lights of the evening: small lamps on a wire, one bulb, and the window. */
    const lamps: { glass: THREE.InstancedMesh; tone: THREE.Color[] }[] = [],
      halos: THREE.Sprite[] = [],
      tint = new THREE.Color();
    const pane = new THREE.MeshBasicMaterial({ color: dusk ? '#e9a95a' : '#40322a' }),
      paneTone = pane.color.clone();
    for (const [x0, x1, y0, y1] of [
      [w0, w1, wy0, wy1],
      [d0, d1, 0.2, dh],
    ] as const) {
      const q = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), pane);
      q.position.set((x0 + x1) / 2, (y0 + y1) / 2, Z0 - 0.05);
      group.add(q);
    }
    const halo = (p: P3, size: number, color: string, power: number) => {
      const s = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: dot(),
          color,
          transparent: true,
          opacity: power,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      s.position.set(...p);
      s.scale.setScalar(size);
      s.userData.power = power;
      group.add(s);
      halos.push(s);
    };
    if (dusk) {
      const n = high ? 74 : 46,
        one = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0135, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' }), n),
        M = new THREE.Matrix4(),
        wire = new Kit(high),
        tone: THREE.Color[] = [];
      for (let i = 0; i < n; i++) {
        const q = i / (n - 1),
          x = -2.8 + q * 6.4,
          y = ROOF - 0.05 - 0.17 * Math.abs(Math.sin(q * Math.PI * 7)),
          c = new THREE.Color(['#ffd27a', '#ffb65c', '#ffe6b0', '#ff8f6a'][i % 4]!);
        one.setMatrixAt(i, M.makeTranslation(x, y, EDGE + 0.06));
        one.setColorAt(i, c);
        tone.push(c);
        if (i % 4 === 0) halo([x, y, EDGE + 0.07], 0.17, '#' + c.getHexString(), 0.55);
      }
      wire.pipe(
        Array.from({ length: 57 }, (_, i) => {
          const q = i / 56;
          return [-2.8 + q * 6.4, ROOF - 0.035 - 0.17 * Math.abs(Math.sin(q * Math.PI * 7)), EDGE + 0.06] as P3;
        }),
        0.0035,
        '#2f4a3c',
        high ? 170 : 90,
      );
      const lead = new THREE.Mesh(wire.merge(), placeMaterial(u, { grain: 0 }));
      one.frustumCulled = lead.frustumCulled = false;
      group.add(one, lead);
      lamps.push({ glass: one, tone });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.034, 14, 10), new THREE.MeshBasicMaterial({ color: '#fff0c8' }));
      bulb.position.set(0.95, 2.28, 0.72);
      group.add(bulb);
      const cord = new THREE.Mesh(
        new Kit(high)
          .rod([0.95, 2.32, 0.72], [0.95, ROOF - 0.1, 0.72], 0.004, '#2f2b28')
          .rod([0.95, 2.31, 0.72], [0.95, 2.37, 0.72], 0.016, '#2f2b28')
          .merge(),
        placeMaterial(u, { grain: 0 }),
      );
      group.add(cord);
      halo([0.95, 2.28, 0.76], 0.95, '#ffcf82', 0.55);
      halo([(w0 + w1) / 2, (wy0 + wy1) / 2, Z0 + 0.25], 1.7, '#ffb765', 0.2);
    }
    const steam = dusk
      ? []
      : Array.from({ length: high ? 7 : 4 }, () => {
          const s = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: dot(), color: '#f4ece0', transparent: true, depthWrite: false, opacity: 0 }),
          );
          group.add(s);
          return s;
        });

    /* What she made for the child they hoped for. A question about it pulls at a thread. */
    const quilt = kantha(
      u,
      dusk
        ? [{ mark: 'tug-quiet', at: [0.15, 0.4], to: [0.6, 0.67, 0.27] }]
        : [
            { mark: 'tug-ask', at: [-0.15, 0.4], to: [-0.93, 0.62, 0.56] },
            { mark: 'tug-blame', at: [0, 0.43], to: [1.32, 1.18, 0.62] },
            { mark: 'tug-quiet', at: [0.15, 0.4], to: [0.6, 0.67, 0.27] },
          ],
    );
    group.add(quilt.group);
    const pulls = dusk ? [0] : [0, 0, 0],
      names = dusk ? ['tug-quiet'] : ['tug-ask', 'tug-blame', 'tug-quiet'];
    let lift = 0,
      open = 0,
      rock = 1,
      lit = 0;

    return {
      group,
      hero: 'hero',
      cast: dusk
        ? [
            { id: 'hero', who: 'tithi', at: [0, 0, 0], turn: 4, pose: 'sit' },
            { id: 'near', who: 'tanvir', at: [0.62, 0, 0], turn: -6, pose: 'toRight' },
          ]
        : [
            { id: 'hero', who: 'tithi', at: [0, 0, 0], turn: 0, pose: 'hold' },
            { id: 'near', who: 'tanvir', at: [0.62, 0, 0], turn: -4, pose: 'sit' },
            { id: 'by', who: 'rahima', at: [1.42, 0, 0.7], turn: -106, pose: 'wonder', look: { tint: { cloth: '#f0b7a0' } } },
            { id: 'guest', who: 'chacha', at: [1.95, 0, -0.14], turn: -34, pose: 'around', extra: true },
            { id: 'aunt', who: 'jamila', at: [-1.72, 0, -0.12], turn: 38, pose: 'toLeft', extra: true },
          ],
      light: dusk
        ? { sun: '#ffc27c', sunAt: [1.9, 2.35, 2.3], sunPower: 1.75, sky: '#6d79b4', ground: '#5a4652', fill: 0.86, air: 0.3 }
        : { sun: '#ffd7a0', sunAt: [3.3, 2.3, 2.9], sunPower: 4.0, sky: '#d3d6cf', ground: '#b08d6a', fill: 1.05 },
      shots: {
        wide: { target: [0.2, 0.86, 0.15], dir: [-0.42, 0.17, 1], radius: 1.15, fov: 50, tall: [0.3, 0.88, 0.15] },
        feast: { target: [0.75, 1.02, 0.1], dir: [-0.22, 0.2, 1], radius: 1.62, fov: 54, tall: [0.8, 1.05, 0.1] },
        cradle: { target: [-0.98, 0.62, 0.52], dir: [0.5, 0.42, 1], radius: 0.46, fov: 40 },
        face: { target: [0.02, 1.13, 0.06], dir: [0.42, 0.02, 1], radius: 0.26, fov: 34 },
        body: { target: [0.02, 0.96, 0.06], dir: [-0.42, 0.06, 1], radius: 0.4, fov: 38 },
        lap: { target: [0, 0.62, 0.34], dir: [0.1, 1, 0.78], radius: 0.27, fov: 38 },
        tugs: { target: [0.1, 0.78, 0.36], dir: [0.02, 0.62, 1], radius: 0.6, fov: 46, tall: [0.06, 0.74, 0.36] },
        ask: { target: [-0.42, 0.72, 0.42], dir: [0.26, 0.5, 1], radius: 0.52, fov: 44 },
        blame: { target: [0.66, 0.96, 0.4], dir: [-0.34, 0.24, 1], radius: 0.72, fov: 46 },
        quiet: { target: [0.34, 0.68, 0.3], dir: [0, 0.75, 1], radius: 0.36, fov: 40 },
        pair: { target: [0.31, 0.93, 0.05], dir: [-0.14, 0.08, 1], radius: 0.58, fov: 44 },
        three: { target: [0.66, 0.98, 0.3], dir: [-0.3, 0.1, 1], radius: 0.95, fov: 46, tall: [0.82, 0.98, 0.3] },
        near: { target: [0.62, 1.12, 0.06], dir: [-0.42, 0.03, 1], radius: 0.28, fov: 36 },
        by: { target: [1.36, 1.34, 0.68], dir: [-1, 0.02, 0.42], radius: 0.34, fov: 38 },
        watch: { target: [0.32, 0.92, 0.1], dir: [0.45, 0.12, 1], radius: 0.86, fov: 44, tall: [0.32, 0.92, 0.1] },
        laps: { target: [0.31, 0.64, 0.32], dir: [0, 0.95, 1], radius: 0.46, fov: 42 },
        yard: { target: [0.7, 0.98, 0.1], dir: [-0.5, 0.24, 1], radius: 1.7, fov: 54, tall: [0.6, 1.02, 0.1] },
        lights: { target: [0.4, 1.75, 0.6], dir: [-0.3, -0.12, 1], radius: 1.25, fov: 54, tall: [0.35, 1.6, 0.4] },
      },
      marks: {
        'tug-ask': [-0.15, 0.665, 0.4],
        'tug-blame': [0, 0.665, 0.43],
        'tug-quiet': [0.15, 0.665, 0.4],
        'hot-throat': [0, 1.03, 0.07],
        'hot-chest': [0, 0.9, 0.11],
        cradle: [CRADLE[0], 0.6, CRADLE[2]],
        lap: [0, 0.64, 0.3],
        near: [0.62, 1.0, 0.12],
        door: [(d0 + d1) / 2, 1.3, Z0 + 0.06],
        pots: [px + 0.05, 1.05, pz],
      },
      update(t, dt, moving, stretch, s, still) {
        const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
          dim = 1 - 0.85 * u.uDim.value;
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        // With each question one more thread is pulled. While they are being let go, only the untouched ones are left.
        const spoken = s.glow.some((g) => g.startsWith('tug-'));
        names.forEach((name, i) => {
          const want = s.touch.length
            ? +s.touch.includes(name)
            : spoken
              ? +s.glow.includes(name)
              : THREE.MathUtils.clamp(stretch * names.length - i, 0, 1);
          pulls[i] = to(pulls[i]!, want, 2.2);
        });
        const pose = s.poses.hero ?? (dusk ? 'sit' : 'hold');
        lift = to(lift, pose === 'hold' ? 1 : 0, 3.2);
        open = to(open, s.glow.includes('kantha') ? 1 : 0, 0.9);
        lit = to(lit, s.touch.length || spoken ? 1 : 0, 3);
        quilt.update(moving ? t : 0, pulls, lift, open, lit);
        rock = to(rock, s.glow.includes('cradle') ? 1.7 : 1, 1.2);
        swing.rotation.z = moving ? 0.085 * rock * Math.sin(t * 1.35) : 0.05;
        pane.color.copy(paneTone).multiplyScalar(dim * (1 - 0.35 * u.uMood.value));
        for (const { glass, tone } of lamps) {
          tone.forEach((q, i) =>
            glass.setColorAt(i, tint.copy(q).multiplyScalar(dim * (moving ? 0.72 + 0.28 * Math.sin(t * 0.8 + i * 1.7) : 0.9))),
          );
          glass.instanceColor!.needsUpdate = true;
        }
        halos.forEach((h, i) => {
          h.material.opacity =
            (h.userData.power as number) *
            dim *
            (1 - 0.35 * u.uMood.value) *
            (moving && h.scale.x < 0.3 ? 0.75 + 0.25 * Math.sin(t * 0.8 + i * 6.8) : 1);
        });
        steam.forEach((q, i) => {
          const c = ((moving ? t : 2) * 0.16 + i / steam.length) % 1;
          q.position.set(px + 0.74 + 0.05 * Math.sin(t * 0.7 + i * 2.1) + c * 0.08, 0.92 + c * 0.6, pz);
          q.scale.setScalar(0.12 + c * 0.3);
          q.material.opacity = Math.sin(Math.PI * c) * 0.16 * dim;
        });
      },
    };
  };

const dot = (() => {
  let t: THREE.CanvasTexture | null = null;
  return () => {
    if (t) return t;
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d')!,
      q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    q.addColorStop(0, 'rgba(255,255,255,1)');
    q.addColorStop(0.35, 'rgba(255,255,255,.4)');
    q.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = q;
    g.fillRect(0, 0, 64, 64);
    return (t = new THREE.CanvasTexture(c));
  };
})();

export const akika = yard(false);
export const sanjh = yard(true);
