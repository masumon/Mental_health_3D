import * as THREE from 'three';
import { Kit, crown, grass, hut, mix, placeMaterial, seeded, smooth, tree, type P3, type PlaceUniforms } from '../kit';
import { softDot } from './ghor';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

export const WOOD = '#7d5c3e',
  BAMBOO = '#b99c62',
  WALL = -1.19;
const MUD = '#b39470';
/** Where his chair stands, and which way it is turned: towards the place where she sits. */
const CHAIR = new THREE.Vector3(-1.1, 0, 0.66),
  FACING = 38;
const HERS: P3 = [-0.36, 0.44, 0.76],
  HIS: P3 = [-0.55, 0.44, 0.68],
  WHEEL: P3 = [1.62, 0.78, 0.98];
/** Where the warmth of the five things goes: to her, to the daughter, to the child. */
const HOMES: P3[] = [
  [0.02, 0.98, 0.3],
  [0.66, 0.98, 0.26],
  [0.04, 0.72, 0.42],
  [0.64, 0.74, 0.36],
  [0.34, 0.9, 0.34],
];
const THINGS = ['cup', 'cap', 'umbrella', 'sandals', 'chair'] as const;

type Glow = (at: P3, size: number, color: string, add?: boolean) => THREE.Sprite;
export const lights = (group: THREE.Group): Glow => {
  const dot = softDot();
  return (at, size, color, add = true) => {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: dot,
        color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: add ? THREE.AdditiveBlending : THREE.NormalBlending,
      }),
    );
    s.position.set(...at);
    s.scale.setScalar(size);
    group.add(s);
    return s;
  };
};
/** A swept yard, with grass where the feet do not go. */
export function yard(k: Kit, r: () => number, high: boolean) {
  const soil: P3[][] = [];
  for (let i = 0; i <= 28; i++)
    soil.push(
      Array.from({ length: 34 }, (_, j) => {
        const x = -9 + j * 0.6,
          z = -7 + i * 0.6;
        return [x, -0.03 + 0.014 * Math.sin(x * 2.3) * Math.sin(z * 1.9), z] as P3;
      }).reverse(),
    );
  k.sheet(
    soil,
    (p) => mix(Math.sin(p.x * 1.7 + p.z) > 0 ? '#c2ad8b' : '#b8a180', '#8d9258', smooth(4, 6.8, Math.hypot(p.x - 0.3, (p.z - 1.2) * 0.95))),
    { of: 'earth' },
  );
  for (let i = 0; i < (high ? 150 : 60); i++) {
    const a = r() * 6.28,
      d = 4.2 + r() * 4,
      x = 0.3 + Math.cos(a) * d,
      z = 0.4 + Math.sin(a) * d;
    if (z < 0.4 && z > -2.6 && x < 3.4) continue;
    grass(k, [x, -0.03, z], 0.1 + r() * 0.24, r, '#7d8f48', '#b3b065');
  }
}
/** The clay plinth on whose edge people sit, the posts and the deep tin roof. */
export function plinth(k: Kit) {
  const mud = (p: THREE.Vector3) =>
    mix(p.y < 0.13 ? '#8f7355' : MUD, '#cdb08c', 0.35 + 0.35 * Math.sin(p.x * 3.1 + p.z * 5) * Math.sin(p.x * 1.3));
  k.soft([6.2, 0.45, 1.4], 0.05, mud, { at: [-0.1, 0.185, -0.53], of: 'mud' });
  k.soft([0.9, 0.2, 0.36], 0.04, mud, { at: [-2.5, 0.09, 0.34], of: 'mud' });
  for (const x of [-3.0, -1.7, 1.25, 2.8]) k.rod([x, 0.3, 0.12], [x, 2.24, 0.14], 0.04, BAMBOO, 0.036);
  k.rod([-3.5, 2.25, 0.14], [3.2, 2.25, 0.14], 0.035, BAMBOO);
  const roof: P3[][] = [];
  for (let i = 0; i <= 2; i++)
    roof.push(Array.from({ length: 165 }, (_, j) => [-3.7 + j * 0.0427, 2.78 - i * 0.29 + (j % 2) * 0.024, -1.5 + i * 1.04] as P3));
  k.sheet(roof, (p) => mix('#aab0ac', '#a07858', 0.45 * smooth(0.4, 0.8, 0.5 + 0.5 * Math.sin(p.x * 2.3 + 1) * Math.sin(p.z * 4.1))), {
    of: 'metal',
  });
}
/** Land in the distance, softened by the air of the river flats. */
export function distance(u: PlaceUniforms, far: Kit, haze: string) {
  const mat = placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }),
    base = mat.onBeforeCompile;
  mat.onBeforeCompile = (s, x) => {
    base.call(mat, s, x);
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      `outgoingLight = mix(outgoingLight, vec3(${haze}), smoothstep(9., 60., vViewPosition.z) * .7);\n#include <opaque_fragment>`,
    );
  };
  mat.customProgramCacheKey = () => `place-far-${haze}`;
  const mesh = new THREE.Mesh(far.merge(), mat);
  mesh.frustumCulled = false;
  mesh.receiveShadow = true;
  return mesh;
}
export const cup = (g: Kit, paint: string) =>
  g
    .turned(
      [
        [0, 0],
        [0.024, 0],
        [0.031, 0.07],
        [0.029, 0.07],
        [0.022, 0.006],
      ],
      paint,
    )
    .turned(
      [
        [0, 0.055],
        [0.0275, 0.055],
      ],
      '#8a4a24',
    )
    .ring(0.017, 0.004, paint, { at: [0.038, 0.036, 0] });

/**
 * A yard on the river flats in the season of white kash flowers, four months after a husband died. His chair
 * stands where it always stood. The steam of a second cup leans towards it, and a light gathers there, because
 * the mind still looks for him in the places it knows. In the second place it is spring: the shade under the
 * chair is exactly as large as before, and flowers have grown round it.
 */
const home =
  (spring: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      r = seeded(83),
      k = new Kit(high),
      glow = lights(group);
    const mesh = (g: Kit, opt: Parameters<typeof placeMaterial>[1] = {}) => {
      const x = new THREE.Mesh(g.merge(), placeMaterial(u, { grain: 0.04, side: THREE.DoubleSide, ...opt }));
      x.castShadow = x.receiveShadow = true;
      group.add(x);
      return x;
    };

    /* The house: tin on a clay plinth, a door that stands open, a window with a small shelf. */
    plinth(k);
    const wall: P3[][] = [];
    for (let i = 0; i <= 12; i++)
      wall.push(Array.from({ length: 145 }, (_, j) => [-3.2 + j * 0.0424, 0.4 + i * 0.185, WALL + (j % 2) * 0.026] as P3));
    k.sheet(wall, (p) => mix('#7fa39c', '#9c7a58', 0.16 + 0.14 * Math.sin(p.x * 2.3) + 0.3 * smooth(0.75, 0.42, p.y)), { of: 'metal' });
    k.box([0.84, 1.72, 0.03], '#3a2c22', { at: [0.72, 1.26, -1.15] });
    for (const s of [-1, 1]) k.box([0.07, 1.84, 0.06], WOOD, { at: [0.72 + s * 0.445, 1.26, -1.13] });
    k.box([1.02, 0.07, 0.06], WOOD, { at: [0.72, 2.15, -1.13] });
    k.box([0.42, 1.7, 0.035], (p) => mix('#4d7f6a', '#3a6454', 0.5 + 0.5 * Math.sin(p.y * 14)), {
      at: [1.27, 1.26, -0.98],
      turn: [0, 62, 0],
    });
    k.box([0.72, 0.6, 0.03], '#4a3a2d', { at: [-1.5, 1.45, -1.15] });
    for (let i = 0; i < 5; i++) k.rod([-1.8 + i * 0.15, 1.16, -1.12], [-1.8 + i * 0.15, 1.74, -1.12], 0.009, '#5f6a66');
    k.box([0.84, 0.04, 0.12], WOOD, { at: [-1.5, 1.13, -1.1] }).box([0.84, 0.05, 0.05], WOOD, { at: [-1.5, 1.77, -1.12] });
    k.turned(
      [
        [0, 0],
        [0.12, 0],
        [0.2, 0.12],
        [0.2, 0.22],
        [0.1, 0.33],
        [0.13, 0.38],
      ],
      '#a5603f',
      { at: [2.3, 0.41, -0.7], of: 'mud' },
    );
    k.turned(
      [
        [0, 0],
        [0.07, 0],
        [0.11, 0.05],
        [0.1, 0.12],
        [0.05, 0.18],
        [0.06, 0.22],
      ],
      '#c9a14f',
      { at: [1.92, 0.41, -0.5], of: 'metal' },
    );
    k.box([1.5, 0.012, 0.8], (p) => mix('#d3bb84', '#ad915b', 0.5 + 0.5 * Math.sin(p.z * 80)), { at: [0.3, 0.414, -0.42], of: 'straw' });
    yard(k, r, high);
    // The gate he used to come in by: two posts, a bar, and the path that leads to it.
    for (const x of [2.55, 3.5]) k.rod([x, -0.03, -2.1], [x, 1.5, -2.1], 0.04, BAMBOO);
    k.rod([2.5, 1.38, -2.1], [3.55, 1.38, -2.1], 0.028, BAMBOO);
    for (let i = 0; i < 9; i++)
      for (const [a, b] of [
        [3.55, 5.9],
        [1.5, 2.5],
      ] as const)
        if (a + i * 0.27 < b) k.rod([a + i * 0.27, -0.03, -2.12], [a + i * 0.27, 0.95 + 0.06 * Math.sin(i * 2), -2.12], 0.016, '#a88e5c');
    k.rod([3.55, 0.62, -2.09], [5.9, 0.62, -2.09], 0.014, BAMBOO).rod([1.5, 0.62, -2.09], [2.5, 0.62, -2.09], 0.014, BAMBOO);
    // A low table with the kettle and her own cup.
    k.box([0.52, 0.03, 0.32], (p) => mix(WOOD, '#9d7a54', 0.5 + 0.5 * Math.sin(p.z * 60)), { at: [-0.46, 0.425, 0.72], turn: [0, 8, 0] });
    for (const x of [-0.66, -0.26]) for (const z of [0.61, 0.83]) k.rod([x, 0.41, z], [x, -0.02, z], 0.016, WOOD);
    const solid = mesh(k, { grain: 0.1 });
    solid.frustumCulled = false;
    const kettle = mesh(
      new Kit(high)
        .turned(
          [
            [0, 0],
            [0.06, 0],
            [0.075, 0.03],
            [0.066, 0.085],
            [0.03, 0.105],
            [0.012, 0.11],
            [0.014, 0.125],
            [0, 0.128],
          ],
          '#b9bdb8',
        )
        .pipe(
          [
            [0.06, 0.04, 0],
            [0.105, 0.07, 0],
            [0.12, 0.11, 0],
          ],
          0.009,
          '#b9bdb8',
          8,
        )
        .pipe(
          [
            [-0.05, 0.09, 0],
            [-0.04, 0.17, 0],
            [0.04, 0.17, 0],
            [0.05, 0.09, 0],
          ],
          0.005,
          '#5a4a3b',
          12,
        ),
      { roughness: 0.35, metalness: 0.5, grain: 0 },
    );
    kettle.position.set(-0.46, 0.44, 0.63);
    kettle.rotation.y = -0.5;
    mesh(cup(new Kit(high), '#eadfc8')).position.set(...HERS);
    const second = mesh(cup(new Kit(high), '#eadfc8'));
    second.position.set(...HIS);
    second.rotation.y = 2.4;

    /* His chair and his things. */
    const seat = new Kit(high),
      grainy = (p: THREE.Vector3) => mix('#85603d', '#a47d54', 0.5 + 0.5 * Math.sin(p.x * 50 + p.y * 7));
    seat.soft([0.5, 0.035, 0.46], 0.012, grainy, { at: [0, 0.43, 0] });
    for (const s of [-1, 1]) {
      seat.rod([s * 0.225, 0, 0.2], [s * 0.225, 0.66, 0.2], 0.021, WOOD).rod([s * 0.225, 0, -0.2], [s * 0.225, 1.0, -0.27], 0.021, WOOD);
      seat
        .soft([0.055, 0.026, 0.5], 0.01, grainy, { at: [s * 0.225, 0.67, -0.01] })
        .rod([s * 0.225, 0.2, 0.2], [s * 0.225, 0.2, -0.2], 0.012, WOOD);
    }
    for (let i = 0; i < 5; i++) seat.rod([-0.15 + i * 0.075, 0.5, -0.215], [-0.15 + i * 0.075, 0.95, -0.262], 0.011, '#8f6a45');
    seat.soft([0.5, 0.075, 0.03], 0.012, grainy, { at: [0, 0.975, -0.268] }).rod([-0.225, 0.24, 0.2], [0.225, 0.24, 0.2], 0.012, WOOD);
    const chair = mesh(seat);
    chair.position.copy(CHAIR);
    chair.rotation.y = (FACING * Math.PI) / 180;
    // Its shade: the same size in both places.
    const shade = new THREE.Mesh(
      new THREE.CircleGeometry(0.52, 40).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: softDot(), color: '#2b2a3c', transparent: true, opacity: 0.55, depthWrite: false }),
    );
    shade.position.set(CHAIR.x, 0.006, CHAIR.z);
    shade.renderOrder = 2;
    group.add(shade);
    const capAt: P3 = [-1.44, 0.69, 0.78],
      feetAt: P3 = [-0.92, 0.0, 1.14];
    const cap = mesh(
      new Kit(high).turned(
        [
          [0.082, 0],
          [0.085, 0.045],
          [0.075, 0.062],
          [0, 0.066],
        ],
        (p) => mix('#f4efe2', '#d9cfb8', 0.5 + 0.5 * Math.sin(Math.atan2(p.z, p.x) * 22)),
      ),
    );
    cap.position.set(...capAt);
    cap.scale.set(1.15, 1, 0.92);
    mesh(
      new Kit(high)
        .rod([-1.7, 0, 0.52], [-1.54, 0.84, 0.36], 0.006, '#4c4038')
        .turned(
          [
            [0.004, 0],
            [0.032, 0.1],
            [0.036, 0.42],
            [0.012, 0.58],
            [0.005, 0.6],
          ],
          (p) => mix('#2e3338', '#474e54', 0.5 + 0.5 * Math.sin(Math.atan2(p.z, p.x) * 8)),
          { at: [-1.682, 0.1, 0.5], turn: [-10.6, 0, -10.6] },
        )
        .pipe(
          [
            [-1.54, 0.84, 0.36],
            [-1.53, 0.92, 0.35],
            [-1.49, 0.94, 0.33],
            [-1.46, 0.89, 0.32],
          ],
          0.01,
          '#8a5d38',
          10,
        ),
    );
    const pair = new Kit(high);
    for (const s of [-1, 1]) {
      pair
        .soft([0.088, 0.018, 0.25], 0.008, '#6a4a34', { at: [s * 0.062, 0.012, 0], turn: [0, s * -5, 0] })
        .pipe(
          [
            [s * 0.062 - 0.036, 0.02, 0.03],
            [s * 0.062, 0.052, 0.045],
            [s * 0.062 + 0.036, 0.02, 0.03],
          ],
          0.008,
          '#3f2c20',
          10,
        )
        .pipe(
          [
            [s * 0.062, 0.05, 0.045],
            [s * 0.062, 0.022, 0.09],
          ],
          0.006,
          '#3f2c20',
          5,
        );
    }
    const sandals = mesh(pair);
    sandals.position.set(...feetAt);
    sandals.rotation.y = (FACING * Math.PI) / 180;

    /* A paper windmill that he once made for his granddaughter. */
    mesh(new Kit(high).rod([WHEEL[0], -0.02, WHEEL[2]], [WHEEL[0], WHEEL[1] + 0.02, WHEEL[2]], 0.009, BAMBOO));
    const vane = new Kit(high),
      hues = ['#e2694f', '#f0b545', '#4f9c94', '#7f79c4'];
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2,
        c = Math.cos(a),
        s = Math.sin(a),
        turnBy = (x: number, y: number, z: number): P3 => [x * c - y * s, x * s + y * c, z];
      vane.sheet(
        [
          [turnBy(0, 0, 0), turnBy(0.17, 0, 0.0)],
          [turnBy(0.0, 0.06, 0.03), turnBy(0.15, 0.13, 0.035)],
        ],
        hues[i]!,
      );
    }
    vane.ball(0.013, '#f4ead0', { at: [0, 0, 0.02] });
    const wheel = mesh(vane, { grain: 0 });
    wheel.position.set(WHEEL[0], WHEEL[1], WHEEL[2] + 0.03);

    /* White kash flowers: clumps that bend together when the air moves. */
    const clumps = (
      [
        [1.9, -3.2, 1.25],
        [2.9, -3.7, 1.5],
        [4.4, -3.2, 1.35],
        [5.4, -4.2, 1.6],
        [-4.4, -2.6, 1.5],
        [-5.2, -1.2, 1.3],
        [-4.3, 1.4, 1.1],
        [3.9, 0.9, 1.05],
      ] as const
    ).map(([x, z, h], n) => {
      const g = new Kit(high),
        wide = high ? 9 : 5;
      for (let i = 0; i < wide; i++) {
        const a = r() * 6.28,
          d = r() * 0.42,
          H = h * (0.75 + r() * 0.4),
          lean = (r() - 0.5) * 0.3,
          bx = Math.cos(a) * d,
          bz = Math.sin(a) * d;
        g.pipe(
          [
            [bx, 0, bz],
            [bx + lean * 0.35, H * 0.55, bz],
            [bx + lean, H, bz + lean * 0.3],
          ],
          0.006,
          '#a9a866',
          5,
        );
        if (!spring)
          crown(g, [bx + lean * 1.08, H + 0.12, bz + lean * 0.32], [0.05, 0.24, 0.05], high ? 16 : 8, 0.075, r, '#efe7da', '#ffffff');
      }
      for (let i = 0; i < 5; i++) grass(g, [(r() - 0.5) * 0.6, 0, (r() - 0.5) * 0.6], h * 0.62, r, '#7b8c47', '#b8b56b', 9);
      const x0 = mesh(g, { roughness: 1 });
      x0.position.set(x, -0.03, z);
      return { x: x0, n };
    });
    /* Flowers that grow round the shade, and never on it. */
    const bloom = Array.from({ length: high ? 15 : 9 }, (_, i, all = high ? 15 : 9) => {
      const g = new Kit(high),
        a = -2.5 + (i / (all - 1)) * 4.6,
        d = 0.66 + 0.16 * ((i * 7) % 3),
        h = 0.16 + r() * 0.12;
      grass(g, [0, 0, 0], h * 1.05, r, '#4f7a3a', '#86a354', 10);
      for (let j = 0; j < 3; j++) {
        const x = (r() - 0.5) * 0.12,
          z = (r() - 0.5) * 0.12,
          y = h * (0.8 + 0.25 * j * 0.6);
        g.rod([x * 0.3, 0, z * 0.3], [x, y, z], 0.0035, '#5d8240');
        crown(g, [x, y + 0.012, z], [0.03, 0.021, 0.03], high ? 14 : 8, 0.022, r, (i + j) % 3 ? '#f09a26' : '#f4c63d', '#ffd966');
      }
      const x = mesh(g, { roughness: 1 });
      x.position.set(CHAIR.x + Math.cos(a) * d, -0.01, CHAIR.z + Math.sin(a) * d * 0.9);
      return x;
    });

    /* Flat sand land, a few homes and trees, a wide sky. */
    const far = new Kit(high);
    hut(far, [8.6, -0.03, -8.5], -24, '#a9b0ae', r);
    hut(far, [-9.4, -0.03, -6], 40, '#b0806a', r);
    hut(far, [14, -0.03, -15], -12, '#9fb0aa', r);
    for (const [x, z, h] of [
      [-7.4, -5.2, 3.6],
      [6.8, -7.6, 3.2],
      [11.6, -8.4, 3.9],
      [-12, -11, 4.2],
      [-8.4, 4.6, 3.4],
      [8.8, 4.8, 3.3],
    ] as const)
      tree(far, [x, -0.04, z], h, r);
    const dome = sky(
      u,
      spring
        ? { top: '#79aecb', low: '#f6e2b8', glow: '#ffd38f', sun: new THREE.Vector3(0.8, 0.42, 0.4), cloud: 0.45 }
        : { top: '#8fb3c6', low: '#e9e2d2', glow: '#ffe0b0', sun: new THREE.Vector3(0.7, 0.55, 0.45), cloud: 0.75 },
    );
    group.add(
      distance(u, far, spring ? '.66,.66,.56' : '.66,.67,.64'),
      dome,
      fields(u, {
        from: -75,
        to: 75,
        y: -0.07,
        near: spring ? '#8fa458' : '#b9ab80',
        far: spring ? '#a7ad66' : '#c8bb93',
        wet: '#c9cfc4',
        haze: '#d3d4c8',
      }),
    );

    /* Steam, the light that waits in his chair, and the light that is shared out. */
    const steam = Array.from({ length: high ? 10 : 6 }, () => glow(HIS, 0.1, '#fff6e6', false)),
      mine = Array.from({ length: 3 }, () => glow(HERS, 0.08, '#fff6e6', false));
    const waits = [
      glow([CHAIR.x + 0.03, 0.82, CHAIR.z + 0.05], 0.95, '#ffc877'),
      glow([CHAIR.x + 0.03, 1.12, CHAIR.z + 0.02], 0.5, '#ffdca0'),
      glow([CHAIR.x + 0.06, 0.52, CHAIR.z + 0.1], 0.7, '#ffb765'),
    ];
    const gate = [glow([3.02, 0.85, -2.0], 1.7, '#ffd596'), glow([2.3, 0.1, -1.0], 1.2, '#ffd596')];
    const near = glow([0.34, 0.9, 0.2], 1.5, '#ffcf8f');
    const rims = THINGS.map(() => {
      const x = new THREE.Mesh(
        new THREE.TorusGeometry(0.105, 0.008, 8, 44).rotateX(Math.PI / 2),
        new THREE.MeshBasicMaterial({ color: '#ffd68a', transparent: true, opacity: 0, depthWrite: false }),
      );
      x.renderOrder = 5;
      group.add(x);
      return x;
    });
    const spotsAt: P3[] = [
      [HIS[0], 0.52, HIS[2]],
      [capAt[0], 0.74, capAt[2]],
      [-1.61, 0.46, 0.43],
      [feetAt[0], 0.06, feetAt[2]],
      [CHAIR.x, 0.47, CHAIR.z],
    ];
    const gifts = THINGS.map(() => glow([0, 0, 0], 0.3, '#ffd28a')),
      given = THINGS.map(() => 0);
    // A wave of grief: the shadow of a cloud that crosses the yard and moves on.
    const wave = new THREE.Mesh(
      new THREE.PlaneGeometry(7, 5).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: softDot(), color: '#26364f', transparent: true, opacity: 0, depthWrite: false }),
    );
    wave.renderOrder = 3;
    wave.visible = false;
    group.add(wave);

    let warm = 0,
      path = 0,
      beside = 0,
      tide = 0,
      grown = spring ? 0.2 : 0,
      spin = 0,
      pace = 0,
      wind = 0,
      busy = false;
    const lift = new THREE.Vector3(),
      to = new THREE.Vector3();
    return {
      group,
      hero: 'hero',
      cast: [
        { id: 'hero', who: 'khala', at: [0, 0, 0], turn: 0, pose: 'sit' },
        { id: 'near', who: 'shiuli', at: [0.66, 0, 0], turn: -8, pose: 'toRight' },
        { id: 'by', who: 'shashuri', at: [1.55, 0, 0.5], turn: -106, pose: 'stand' },
        { id: 'child', who: 'tuni', at: [1.26, 0, 0.8], turn: -108, pose: 'stand' },
      ],
      light: spring
        ? { sun: '#ffdca6', sunAt: [3.4, 2.5, 2.3], sunPower: 3.5, sky: '#c9dde2', ground: '#a48f66', fill: 1 }
        : { sun: '#ffe9c9', sunAt: [3.0, 3.0, 2.6], sunPower: 3.1, sky: '#cdd9dc', ground: '#a3916f', fill: 1 },
      shots: {
        wide: { target: [-0.42, 0.88, 0.3], dir: [0.1, 0.14, 1], radius: 1.42, fov: 50, tall: [-0.5, 0.86, 0.4] },
        yard: { target: [0.3, 1.0, -0.2], dir: [-0.24, 0.2, 1], radius: 2.2, fov: 54, tall: [-0.1, 1.0, 0] },
        hero: { target: [0.02, 0.92, 0.1], dir: [0.28, 0.06, 1], radius: 0.6, fov: 42 },
        face: { target: [0.02, 1.13, 0.06], dir: [0.4, 0.02, 1], radius: 0.25, fov: 34 },
        empty: { target: [-0.94, 0.62, 0.66], dir: [0.42, 0.16, 1], radius: 0.74, fov: 42 },
        cups: { target: [-0.47, 0.52, 0.72], dir: [0.12, 0.34, 1], radius: 0.32, fov: 38 },
        pair: { target: [0.36, 0.95, 0.05], dir: [0.1, 0.07, 1], radius: 0.68, fov: 44 },
        near: { target: [0.66, 1.12, 0.05], dir: [-0.44, 0.02, 1], radius: 0.28, fov: 36 },
        by: { target: [1.5, 1.32, 0.5], dir: [-0.9, 0.03, 0.62], radius: 0.38, fov: 38 },
        child: { target: [1.36, 0.74, 0.84], dir: [-0.5, 0.06, 1], radius: 0.52, fov: 42 },
        gate: { target: [2.7, 0.95, -2.0], dir: [-0.42, 0.06, 1], radius: 1.15, fov: 48 },
        things: { target: [-0.92, 0.42, 0.72], dir: [0.24, 0.6, 1], radius: 1.12, fov: 44 },
        grown: { target: [-0.95, 0.3, 0.72], dir: [0.26, 0.62, 1], radius: 0.98, fov: 44 },
      },
      marks: {
        cup: spotsAt[0]!,
        cap: spotsAt[1]!,
        umbrella: spotsAt[2]!,
        sandals: spotsAt[3]!,
        chair: spotsAt[4]!,
        near: [0.64, 0.98, 0.14],
        lap: [0, 0.62, 0.28],
        gate: [3.02, 0.9, -2.0],
      },
      pull: 0.3,
      update(t, dt, moving, stretch, s, still) {
        const go = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
          lit = 1 - u.uDim.value,
          on = (id: string) => (s.glow.includes(id) ? 1 : 0);
        warm = go(warm, on('waits'), 1.4);
        path = go(path, on('gate'), 2.2);
        beside = go(beside, on('beside'), 1.3);
        tide = go(tide, on('wave'), 1.2);
        grown = go(grown, on('grow') ? 1 : spring ? 0.2 : 0, 0.6);
        wind = go(wind, Math.max(stretch, 0.75 * on('wave')), 0.9);
        pace = go(pace, on('spin') ? 1 : 0, 1.1);
        spin += moving ? dt * 6.5 * pace : 0;
        wheel.rotation.z = -spin;
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t * (1 + wind);
        clumps.forEach(({ x, n }) => {
          x.rotation.z = -0.05 - 0.13 * wind + (0.025 + 0.05 * wind) * Math.sin(t * (0.7 + 0.5 * wind) + n * 1.3);
          x.rotation.x = 0.02 * Math.sin(t * 0.53 + n);
        });
        // The steam of the second cup leans towards the empty chair while she waits for him.
        steam.forEach((q, i) => {
          const c = (t * 0.17 + i / steam.length) % 1,
            pull = (0.25 + 0.75 * warm) * c * c;
          q.position.set(
            HIS[0] + (CHAIR.x + 0.1 - HIS[0]) * pull + 0.018 * Math.sin(t * 0.9 + i * 2),
            HIS[1] + 0.07 + 0.36 * c,
            HIS[2] + 0.012 * Math.cos(t * 0.7 + i),
          );
          q.scale.setScalar(0.05 + 0.15 * c);
          q.material.opacity = Math.sin(Math.PI * c) * 0.34 * lit;
        });
        mine.forEach((q, i) => {
          const c = (t * 0.15 + i / 3) % 1;
          q.position.set(HERS[0] + 0.012 * Math.sin(t + i * 2), HERS[1] + 0.07 + 0.2 * c, HERS[2]);
          q.scale.setScalar(0.04 + 0.09 * c);
          q.material.opacity = Math.sin(Math.PI * c) * 0.2 * lit;
        });

        // His things: what has been told leaves the empty place and stays with those who are here.
        if (s.touch.length) busy = true;
        else if (on('waits') || on('wave')) busy = false;
        let left = 0;
        THINGS.forEach((id, i) => {
          const told = (busy && !s.touch.includes(id)) || on('shared') ? 1 : 0,
            asked = s.touch.includes(id) ? 1 : 0,
            now = (given[i] = go(given[i]!, told, 1.5)),
            g = gifts[i]!,
            rim = rims[i]!;
          left += 1 - now;
          lift.set(...spotsAt[i]!);
          to.set(...HOMES[i]!);
          g.position.copy(lift).lerp(to, now);
          g.position.y += 0.34 * Math.sin(Math.PI * now);
          g.scale.setScalar(0.26 + 0.3 * now);
          g.material.opacity = (0.34 * now + 0.5 * Math.sin(Math.PI * now)) * lit;
          rim.position.set(...spotsAt[i]!);
          rim.scale.setScalar(asked && moving ? 1 + 0.07 * Math.sin(t * 2.2 + i) : 1);
          const m = rim.material as THREE.MeshBasicMaterial;
          m.opacity = go(m.opacity, 0.85 * asked * lit, 4);
          rim.visible = m.opacity > 0.01;
        });
        const breath = moving ? 0.92 + 0.08 * Math.sin(t * 0.8) : 1;
        waits.forEach((q, i) => {
          q.material.opacity = warm * (0.25 + (0.75 * left) / THINGS.length) * [0.4, 0.26, 0.24][i]! * breath * lit;
        });
        gate.forEach((q, i) => {
          q.material.opacity = path * (i ? 0.2 : 0.4) * breath * lit;
        });
        near.material.opacity = beside * 0.24 * breath * lit;
        bloom.forEach((x, i) => {
          const q = smooth(i / (bloom.length + 5), (i + 6) / (bloom.length + 5), grown);
          x.visible = grown > 0.02;
          x.scale.setScalar(0.25 + 0.75 * q);
          x.rotation.z = 0.03 * Math.sin(t * 0.8 + i);
        });
        const cross = moving ? (t * 0.085) % 1 : 0.45;
        wave.visible = tide > 0.01;
        wave.position.set(-5 + 9 * cross, 0.02, 0.9);
        (wave.material as THREE.MeshBasicMaterial).opacity = 0.7 * tide * Math.sin(Math.PI * cross) * lit;
      },
    };
  };
export const kash = home(false);
/** The same yard in spring, months later. */
export const gada = home(true);
