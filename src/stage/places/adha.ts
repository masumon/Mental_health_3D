import * as THREE from 'three';
import { Kit, mix, placeMaterial, seeded, smooth, tree, grass, type P3 } from '../kit';
import { city } from './city';
import { sky } from './outside';
import { drawn, frame, halo, wall, type Gap, type Wall } from './walls';
import type { PlaceMaker } from './types';

const X0 = -2.15,
  X1 = 2.75,
  Z0 = -1.6,
  Z1 = 2.6,
  H = 2.7,
  WOOD = '#7a5238',
  TEAL = '#4c7f80';
/** Three empty places that get something of her own. */
const NAMES = ['square', 'rack', 'sill'] as const;
const W0 = 0.56,
  W1 = 1.52,
  Y0 = 0.98,
  Y1 = 2.12,
  SQUARE: P3 = [-0.3, 1.72, Z0 + 0.02],
  RACK: P3 = [-1.5, 0.82, Z0 + 0.2],
  SILL: P3 = [1.04, Y0 + 0.05, Z0 + 0.1];
/** The yard behind the house, and the tubewell in it. */
const YARD = -0.16,
  WELL: P3 = [1.12, YARD, -6.15];

/**
 * A room in a small town after half of its things have gone. The wall kept pale squares where pictures and a wardrobe
 * stood, half the bed is bare, half the rack is empty. With `stretch` what is missing stands there again in thin light,
 * as the eye keeps drawing it. Touched, the empty places take something of her own; `dawn` keeps them all and lets the
 * morning in. Behind the window is the yard with the tubewell, where the neighbours stop talking.
 */
export const adha: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(50),
    shell = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal'),
    out = new Kit(high);
  const mid = (X0 + X1) / 2,
    zm = (Z0 + Z1) / 2;
  const grain = (p: THREE.Vector3) => mix(WOOD, '#9a7050', 0.5 + 0.5 * Math.sin(p.z * 44 + Math.sin(p.x * 6) * 2));
  shell.add(
    new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 28, 24).rotateX(-Math.PI / 2),
    (p) => mix('#9a6a54', '#7f5342', 0.4 + 0.35 * Math.sin(p.x * 2.1 + 1) * Math.sin(p.z * 2.7)),
    { at: [mid, 0, zm] },
  );
  shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(Math.PI / 2), '#c4bda9', { at: [mid, H, zm] });
  const paint = (p: THREE.Vector3) =>
    mix('#d9c39c', '#bfa87f', 0.35 + 0.3 * Math.sin(p.x * 2.3 + p.y * 3.1) * Math.cos(p.z * 1.9 + p.y) + 0.35 * smooth(0.5, 0, p.y));
  const back: Wall = { foot: [mid, 0, Z0], turn: 0, w: X1 - X0, h: H },
    left: Wall = { foot: [X0, 0, zm], turn: 90, w: Z1 - Z0, h: H };
  const right: Wall = { foot: [X1, 0, zm], turn: -90, w: Z1 - Z0, h: H },
    front: Wall = { foot: [mid, 0, Z1], turn: 180, w: X1 - X0, h: H };
  const gap: Gap = [W0 - mid, W1 - mid, Y0, Y1],
    door: Gap = [-0.45, 0.45, 0, 2.0];
  wall(shell, paint, back, gap);
  frame(shell, TEAL, back, gap, 7);
  wall(shell, paint, left);
  wall(shell, paint, right);
  wall(shell, paint, front, door);
  frame(shell, TEAL, front, door);
  shell.box([0.9, 1.98, 0.04], TEAL, { at: [mid, 0.99, Z1 + 0.03] });
  shell.box([W1 - W0 + 0.12, 0.035, 0.2], '#cfc4ae', { at: [(W0 + W1) / 2, Y0 + 0.01, Z0 + 0.09] });
  // One shutter open on each side.
  for (const [x, a] of [
    [W0, 100],
    [W1, -100],
  ] as const) {
    const s = new Kit(high),
      w = (W1 - W0) / 2 - 0.02,
      h = Y1 - Y0 - 0.05;
    s.box([w, h, 0.028], TEAL, { at: [(x === W0 ? w : -w) / 2, h / 2, 0] });
    for (let i = 0; i < 4; i++) s.box([w - 0.1, h / 5.2, 0.036], '#62969a', { at: [(x === W0 ? w : -w) / 2, h * (0.14 + i * 0.24), 0] });
    shell.add(s.merge(), null, { at: [x, Y0 + 0.03, Z0 - 0.05], turn: [0, a, 0] });
  }

  // What the wall remembers: paler paint, a line of dust around it, one nail.
  const pale = (x: number, y: number, w: number, h: number) => {
    shell.box([w + 0.03, h + 0.03, 0.004], '#a18a66', { at: [x, y, Z0 + 0.003] });
    shell.box([w, h, 0.004], '#f0e3c6', { at: [x, y, Z0 + 0.006] });
  };
  pale(SQUARE[0], SQUARE[1], 0.5, 0.38);
  pale(-0.86, 1.86, 0.26, 0.34);
  pale(2.14, 0.95, 0.86, 1.86);
  for (const [x, y] of [
    [SQUARE[0], 1.89],
    [-0.86, 2.02],
  ] as const)
    m.rod([x, y, Z0], [x, y + 0.006, Z0 + 0.03], 0.004, '#6f6a62');
  // Four clean marks on the floor where the wardrobe's feet stood.
  for (const x of [1.78, 2.5]) for (const z of [Z0 + 0.1, Z0 + 0.52]) shell.box([0.08, 0.003, 0.08], '#b98a70', { at: [x, 0.002, z] });

  // A bed for two. The near half is made; the far half is bare ticking.
  k.box([2.12, 0.05, 1.5], grain, { at: [0.1, 0.29, -0.71] });
  for (const x of [-0.91, 1.11]) for (const z of [-1.4, -0.02]) k.box([0.06, 0.3, 0.06], WOOD, { at: [x, 0.15, z] });
  k.soft([0.05, 0.62, 1.5], 0.015, grain, { at: [-0.98, 0.52, -0.71] });
  k.soft(
    [2.06, 0.08, 0.76],
    0.035,
    (p) => mix('#c9876a', Math.floor((p.x + 9) * 6) % 2 === Math.floor((p.z + 9) * 6) % 2 ? '#e3c39a' : '#b56f58', 0.5),
    { at: [0.1, 0.355, -0.35] },
  );
  k.soft([2.02, 0.07, 0.7], 0.03, (p) => (Math.sin(p.z * 70) > 0.55 ? new THREE.Color('#8d9aa6') : new THREE.Color('#dcd8cc')), {
    at: [0.1, 0.35, -1.09],
  });
  k.soft([0.36, 0.12, 0.54], 0.055, '#ece2cf', { at: [-0.72, 0.45, -0.4], turn: [0, -4, 0] });
  k.soft([0.5, 0.09, 0.56], 0.04, (p) => (Math.sin(p.z * 58) > 0.3 ? new THREE.Color('#3f7a78') : new THREE.Color('#d8a24f')), {
    at: [0.92, 0.44, -0.42],
    turn: [0, 9, 0],
  });
  // The rack: her half still has its plates and jars, the other half has rings of dust.
  const RX = RACK[0],
    RZ = Z0 + 0.2;
  for (const x of [RX - 0.42, RX + 0.42]) for (const z of [RZ - 0.15, RZ + 0.15]) k.box([0.035, 1.3, 0.035], WOOD, { at: [x, 0.65, z] });
  for (const y of [0.22, 0.62, 1.02]) k.box([0.86, 0.025, 0.34], grain, { at: [RX, y, RZ] });
  for (let i = 0; i < 4; i++)
    m.turned(
      [
        [0, 0],
        [0.09, 0],
        [0.12, 0.02],
        [0.115, 0.022],
        [0.088, 0.006],
        [0, 0.006],
      ],
      '#b9c2c2',
      { at: [RX - 0.24, 0.635 + i * 0.014, RZ] },
    );
  for (const [x, c, h] of [
    [-0.33, '#b5674a', 0.13],
    [-0.2, '#d8a94f', 0.1],
  ] as const)
    k.turned(
      [
        [0, 0],
        [0.045, 0],
        [0.052, h * 0.5],
        [0.04, h],
        [0.036, h],
        [0.03, 0.01],
      ],
      c,
      { at: [RX + x, 1.034, RZ] },
    );
  k.soft([0.3, 0.2, 0.24], 0.02, '#8a5a44', { at: [RX - 0.22, 0.335, RZ] });
  for (const [x, y] of [
    [0.14, 1.034],
    [0.3, 1.034],
    [0.2, 0.634],
  ] as const)
    k.ring(0.05, 0.002, '#b79a78', { at: [RX + x, y + 0.002, RZ], turn: [90, 0, 0] });
  // A child's school bag, and two pairs of sandals where there used to be three.
  k.soft([0.27, 0.34, 0.15], 0.05, '#c2574a', { at: [-1.36, 0.18, 0.3], turn: [0, 30, -5] });
  k.soft([0.2, 0.14, 0.05], 0.02, '#e2b04f', { at: [-1.32, 0.14, 0.38], turn: [0, 30, -5] });
  for (const [x, s, c] of [
    [0.62, 1, '#8c5a48'],
    [0.73, 1, '#8c5a48'],
    [0.88, 0.72, '#d06a7a'],
    [0.96, 0.72, '#d06a7a'],
  ] as const)
    k.soft([0.085 * s, 0.026, 0.235 * s], 0.012, c, { at: [x, 0.014, 1.95] });

  const both = { side: THREE.DoubleSide } as const;
  const walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.09, ...both })),
    things = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.09, ...both })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.38, metalness: 0.4, grain: 0, ...both }));
  for (const x of [walls, things, metal]) {
    x.castShadow = x !== walls;
    x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }

  // What is gone, drawn in thin light as the eye keeps seeing it.
  const edges = (kit: Kit, [w, h, d]: P3, [x, y, z]: P3) => {
    const c = (a: number, b: number, e: number): P3 => [x + (a * w) / 2, y + (b * h) / 2, z + (e * d) / 2],
      s = 0.0045;
    for (const a of [-1, 1])
      for (const b of [-1, 1]) {
        kit.rod(c(a, b, -1), c(a, b, 1), s, '#ffffff');
        kit.rod(c(a, -1, b), c(a, 1, b), s, '#ffffff');
        kit.rod(c(-1, a, b), c(1, a, b), s, '#ffffff');
      }
  };
  const ghost = (list: [P3, P3][]) => {
    const g = new Kit(high);
    for (const [size, at] of list) edges(g, size, at);
    const mat = new THREE.MeshBasicMaterial({
        color: '#a9cbe6',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
      mesh = new THREE.Mesh(g.merge(), mat);
    mesh.renderOrder = 6;
    mesh.frustumCulled = false;
    group.add(mesh);
    return { mesh, mat, now: 0 };
  };
  const gone = [
    ghost([
      [
        [0.5, 0.38, 0.03],
        [SQUARE[0], SQUARE[1], Z0 + 0.03],
      ],
      [
        [0.26, 0.34, 0.03],
        [-0.86, 1.86, Z0 + 0.03],
      ],
    ]),
    ghost([
      [
        [0.16, 0.24, 0.2],
        [RX + 0.12, 1.155, RZ],
      ],
      [
        [0.14, 0.18, 0.2],
        [RX + 0.3, 1.125, RZ],
      ],
      [
        [0.32, 0.22, 0.24],
        [RX + 0.2, 0.745, RZ],
      ],
    ]),
    ghost([
      [
        [0.28, 0.17, 0.11],
        [SILL[0], Y0 + 0.12, SILL[2]],
      ],
    ]),
    // The wardrobe and the second pillow: these are never filled, they only fade.
    ghost([
      [
        [0.86, 1.86, 0.5],
        [2.14, 0.94, Z0 + 0.27],
      ],
      [
        [0.36, 0.12, 0.54],
        [-0.72, 0.45, -1.1],
      ],
    ]),
  ];

  // What comes in their place. The child's drawing: two houses, one sun, and herself on the path between them.
  const picture = drawn(0.46, 0.34, (g, w, h) => {
    g.fillStyle = '#fbf6e6';
    g.fillRect(0, 0, w, h);
    g.lineWidth = 6;
    g.lineJoin = g.lineCap = 'round';
    g.fillStyle = '#f3b23c';
    g.beginPath();
    g.arc(w / 2, h * 0.2, 19, 0, 7);
    g.fill();
    g.strokeStyle = '#f3b23c';
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * 6.283;
      g.beginPath();
      g.moveTo(w / 2 + Math.cos(a) * 26, h * 0.2 + Math.sin(a) * 26);
      g.lineTo(w / 2 + Math.cos(a) * 36, h * 0.2 + Math.sin(a) * 36);
      g.stroke();
    }
    g.strokeStyle = '#6aa05a';
    g.beginPath();
    g.moveTo(8, h * 0.86);
    g.quadraticCurveTo(w / 2, h * 0.76, w - 8, h * 0.86);
    g.stroke();
    for (const [x, c, d] of [
      [0.2, '#d9654f', '#8a3f34'],
      [0.8, '#4d8fb0', '#2f5a78'],
    ] as const) {
      g.strokeStyle = d;
      g.fillStyle = c;
      g.beginPath();
      g.rect(w * x - 28, h * 0.54, 56, 52);
      g.fill();
      g.stroke();
      g.beginPath();
      g.moveTo(w * x - 36, h * 0.54);
      g.lineTo(w * x, h * 0.35);
      g.lineTo(w * x + 36, h * 0.54);
      g.closePath();
      g.stroke();
      g.fillStyle = '#fbf6e6';
      g.fillRect(w * x - 8, h * 0.66, 16, 29);
    }
    g.strokeStyle = '#4b4038';
    g.fillStyle = '#4b4038';
    g.beginPath();
    g.arc(w / 2, h * 0.52, 11, 0, 7);
    g.fill();
    g.fillStyle = '#e0a23c';
    g.beginPath();
    g.moveTo(w / 2, h * 0.57);
    g.lineTo(w / 2 - 17, h * 0.75);
    g.lineTo(w / 2 + 17, h * 0.75);
    g.closePath();
    g.fill();
    g.beginPath();
    g.moveTo(w / 2 - 24, h * 0.6);
    g.lineTo(w / 2 + 24, h * 0.6);
    g.moveTo(w / 2 - 7, h * 0.76);
    g.lineTo(w / 2 - 7, h * 0.84);
    g.moveTo(w / 2 + 7, h * 0.76);
    g.lineTo(w / 2 + 7, h * 0.84);
    g.stroke();
  });
  picture.position.set(...SQUARE);
  const ink = picture.material as THREE.MeshBasicMaterial;
  const own = new Kit(high);
  for (const [i, [c, h, w]] of (
    [
      ['#3f7a78', 0.2, 0.03],
      ['#c98a3f', 0.18, 0.04],
      ['#8a4a5c', 0.21, 0.028],
      ['#476a9a', 0.19, 0.036],
      ['#6d8a5a', 0.2, 0.03],
    ] as [string, number, number][]
  ).entries())
    own.box([w, h, 0.15], c, { at: [0.08 + i * 0.043, 0.402 + h / 2, 0] });
  // A box of threads with its lid leaning behind, and a cup.
  own
    .soft([0.26, 0.09, 0.2], 0.012, '#a8664a', { at: [0.2, 0.047, 0] })
    .soft([0.26, 0.19, 0.014], 0.006, '#b87a58', { at: [0.2, 0.128, -0.12], turn: [-12, 0, 0] });
  for (let i = 0; i < 5; i++)
    own.turned(
      [
        [0, 0],
        [0.017, 0],
        [0.017, 0.006],
        [0.012, 0.01],
        [0.012, 0.032],
        [0.017, 0.036],
        [0.017, 0.042],
        [0, 0.042],
      ],
      ['#d8484a', '#3f8a6a', '#e2b04f', '#5a6fb0', '#c06a9a'][i]!,
      { at: [0.11 + i * 0.044, 0.092, 0.02 * (i % 2)] },
    );
  own.turned(
    [
      [0, 0],
      [0.028, 0],
      [0.036, 0.07],
      [0.033, 0.07],
      [0.025, 0.006],
    ],
    '#e9e1d0',
    { at: [0.35, 0.402, 0.02] },
  );
  const kept = new THREE.Mesh(own.merge(), placeMaterial(u, { grain: 0.07, ...both }));
  kept.position.set(RX, 0.62, RZ);
  const leaf = new Kit(high);
  leaf
    .turned(
      [
        [0, 0],
        [0.05, 0],
        [0.066, 0.1],
        [0.072, 0.1],
        [0.072, 0.115],
        [0.06, 0.115],
        [0.056, 0.095],
        [0, 0.095],
      ],
      '#b9613f',
    )
    .rod([0, 0.09, 0], [0.004, 0.27, 0.004], 0.004, '#5f7f3c', 0.0028);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4,
      y = 0.125 + i * 0.018,
      L = 0.095 - i * 0.004,
      dx = Math.cos(a),
      dz = Math.sin(a);
    leaf.sheet(
      Array.from({ length: 6 }, (_, j) => {
        const t = j / 5,
          w = 0.026 * Math.sin(Math.PI * (0.06 + 0.92 * t));
        return [-1, 0, 1].map(
          (s) => [dx * L * t - dz * w * s, y + 0.055 * t - 0.05 * t * t + 0.004 * Math.abs(s), dz * L * t + dx * w * s] as P3,
        );
      }),
      i > 6 ? '#a5c25a' : '#5f8f42',
    );
  }
  const plant = new THREE.Mesh(leaf.merge(), placeMaterial(u, { grain: 0.06, ...both }));
  plant.position.set(SILL[0], Y0 + 0.028, SILL[2]);
  for (const x of [kept, plant]) {
    x.castShadow = true;
    x.receiveShadow = true;
    x.frustumCulled = false;
  }
  group.add(picture, kept, plant);

  // The aunt's stool with a tiffin box and two plates. It comes and goes with her.
  const meal = new Kit(high),
    steel = new Kit(high).of('metal');
  meal.soft([0.44, 0.03, 0.34], 0.01, grain);
  for (const x of [-0.18, 0.18]) for (const z of [-0.13, 0.13]) meal.box([0.03, 0.3, 0.03], WOOD, { at: [x, -0.15, z] });
  for (let i = 0; i < 3; i++)
    steel.turned(
      [
        [0, 0],
        [0.058, 0],
        [0.062, 0.05],
        [0.066, 0.052],
        [0.066, 0.058],
        [0, 0.058],
      ],
      '#c3cbca',
      { at: [-0.13, 0.016 + i * 0.058, -0.05] },
    );
  steel.pipe(
    [
      [-0.2, 0.02, -0.05],
      [-0.202, 0.2, -0.05],
      [-0.13, 0.245, -0.05],
      [-0.058, 0.2, -0.05],
      [-0.06, 0.02, -0.05],
    ],
    0.004,
    '#aab3b2',
    14,
  );
  for (const [x, z] of [
    [0.09, -0.07],
    [0.02, 0.09],
  ] as const) {
    steel.turned(
      [
        [0, 0],
        [0.066, 0],
        [0.09, 0.016],
        [0.086, 0.018],
        [0.064, 0.005],
        [0, 0.005],
      ],
      '#b9c2c2',
      { at: [x, 0.016, z] },
    );
    meal.turned(
      [
        [0.06, 0],
        [0.045, 0.022],
        [0, 0.034],
      ],
      '#f4efe2',
      { at: [x, 0.021, z] },
    );
    meal.ball(0.02, '#c98a34', { at: [x + 0.035, 0.038, z + 0.02] });
  }
  const table = new THREE.Group(),
    wood = new THREE.Mesh(meal.merge(), placeMaterial(u, { grain: 0.07, ...both })),
    tin = new THREE.Mesh(steel.merge(), placeMaterial(u, { roughness: 0.34, metalness: 0.45, grain: 0, ...both }));
  table.add(wood, tin);
  table.position.set(0.34, 0.315, 0.66);
  for (const x of [wood, tin]) x.castShadow = x.receiveShadow = true;
  group.add(table);

  // The yard: swept earth, a tubewell on its slab, buckets, a tin fence, trees and the neighbours' houses.
  {
    const g = new THREE.PlaneGeometry(26, 16, high ? 60 : 26, high ? 40 : 18).rotateX(-Math.PI / 2);
    out.add(
      g,
      (p) =>
        mix('#b0916a', '#91744f', 0.5 + 0.5 * Math.sin(p.x * 1.3) * Math.sin(p.z * 1.7)).lerp(
          new THREE.Color('#7b8a4e'),
          0.7 * smooth(-8.2, -9.6, p.z),
        ),
      { at: [0, YARD, Z0 - 8.05], of: 'earth' },
    );
  }
  const [wx, , wz] = WELL,
    iron = new Kit(high).of('metal');
  out.soft([1.5, 0.07, 1.2], 0.02, (p) => mix('#a19a8c', '#7f796d', 0.5 + 0.5 * Math.sin(p.x * 5 + p.z * 3)), {
    at: [wx, YARD + 0.035, wz + 0.2],
    of: 'floor',
  });
  iron.rod([wx, YARD, wz], [wx, YARD + 0.72, wz], 0.045, '#3f6d63').turned(
    [
      [0, 0],
      [0.07, 0],
      [0.078, 0.22],
      [0.052, 0.26],
      [0, 0.27],
    ],
    '#47796d',
    { at: [wx, YARD + 0.68, wz] },
  );
  iron
    .pipe(
      [
        [wx, YARD + 0.8, wz],
        [wx, YARD + 0.8, wz + 0.16],
        [wx, YARD + 0.7, wz + 0.24],
      ],
      0.025,
      '#3f6d63',
      10,
    )
    .pipe(
      [
        [wx, YARD + 0.95, wz],
        [wx + 0.02, YARD + 1.06, wz - 0.22],
        [wx + 0.04, YARD + 0.84, wz - 0.55],
      ],
      0.014,
      '#6d7673',
      12,
    );
  for (const [x, z, c] of [
    [wx, wz + 0.3, '#a9b2ae'],
    [0.62, -4.95, '#4f8fb0'],
    [1.86, -4.9, '#c96a4a'],
  ] as const)
    (c === '#a9b2ae' ? iron : out).turned(
      [
        [0, 0],
        [0.1, 0],
        [0.135, 0.22],
        [0.142, 0.225],
        [0.13, 0.225],
        [0.097, 0.01],
        [0, 0.01],
      ],
      c,
      { at: [x, YARD + (c === '#a9b2ae' ? 0.07 : 0), z] },
    );
  for (let i = 0; i < 26; i++)
    out.box([0.34, 1.5, 0.02], i % 5 === 2 ? '#8f8a7c' : i % 3 ? '#7f9490' : '#8a9c97', {
      at: [-4.4 + i * 0.36, YARD + 0.75, -8.7 + 0.025 * (i % 2)],
    });
  for (const [x, z, h] of [
    [-3.1, -9.8, 5.2],
    [3.9, -9.6, 6],
    [5.2, -5.4, 4.4],
  ] as const)
    tree(out, [x, YARD, z], h, r, high ? 2 : 1);
  for (let i = 0; i < (high ? 60 : 22); i++) grass(out, [-4.5 + r() * 9.4, YARD, -8.5 + r() * 0.5], 0.09 + r() * 0.16, r);
  const garden = new THREE.Mesh(out.merge(), placeMaterial(u, { grain: 0.09, ...both })),
    pump = new THREE.Mesh(iron.merge(), placeMaterial(u, { roughness: 0.42, metalness: 0.32, grain: 0, ...both }));
  for (const x of [garden, pump]) {
    x.frustumCulled = false;
    x.receiveShadow = true;
  }
  pump.castShadow = true;
  const dome = sky(u, { top: '#83acc2', low: '#ead9bd', glow: '#ffcf92', sun: new THREE.Vector3(0.7, 0.35, -1), cloud: 0.7 });
  const town = city(u, {
    high,
    night: false,
    seed: 50,
    count: high ? 9 : 5,
    base: YARD,
    at: (i, q) => ({ x: -11 + i * 3.1 + q(), z: -14 - q() * 7, turn: (q() - 0.5) * 0.3, w: 3.4 + q() * 1.8, h: 3.6 + q() * 4.4 }),
  });
  const beam = halo('#ffd9a0', 2.7, [(W0 + W1) / 2, 1.55, Z0 + 0.14]),
    pool = halo('#ffcb8c', 2.3, [0.5, 0.55, 0.1]);
  group.add(garden, pump, dome, town, beam, pool);
  const full = [0, 0, 0];
  let dawn = 0;

  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'salma', at: [0, 0, 0], turn: 0, pose: 'gaze' },
      { id: 'aunt', who: 'khala', at: [0.68, 0, 0.02], turn: -12, pose: 'toRight' },
      { id: 'girl', who: 'titli', at: [-0.54, 0, 0.02], turn: 10, pose: 'sit' },
      // She again, at the tubewell, with the women who were talking. A scene shows her in one of the two places.
      { id: 'she', who: 'salma', at: [0.36, YARD, -5.05], turn: 84, pose: 'standing' },
      { id: 'one', who: 'jamila', at: [1.66, YARD, -5.3], turn: -84, pose: 'wonder' },
      { id: 'two', who: 'tithi', at: [2.12, YARD, -5.02], turn: -98, pose: 'standing' },
    ],
    light: { sun: '#ffe3b8', sunAt: [-1.8, 3.1, 3.4], sunPower: 2.4, sky: '#cdd8da', ground: '#8a6a50', fill: 1.05, air: 0.8 },
    shots: {
      wide: { target: [0.1, 1.04, -0.2], tall: [-0.05, 1.02, -0.1], dir: [0.08, 0.13, 1], radius: 1.3, fov: 64 },
      room: { target: [0.42, 1.06, -0.4], tall: [0.2, 1.05, -0.2], dir: [-0.34, 0.2, 1], radius: 1.55, fov: 66 },
      face: { target: [0, 1.14, 0.06], dir: [0.36, 0.02, 1], radius: 0.25, fov: 34 },
      chest: { target: [0, 0.94, 0.06], dir: [0.28, 0.05, 1], radius: 0.33, fov: 36 },
      bed: { target: [-0.3, 0.6, -0.55], dir: [0.5, 0.62, 1], radius: 0.82, fov: 48 },
      square: { target: [-0.42, 1.6, Z0 + 0.1], dir: [0.14, -0.02, 1], radius: 0.62, fov: 44 },
      touch: { target: [-0.24, 1.2, -0.6], tall: [-0.24, 1.2, -0.6], dir: [0.06, 0.12, 1], radius: 1.42, fov: 62 },
      sill: { target: [1.02, 1.32, Z0 + 0.1], dir: [-0.24, 0.06, 1], radius: 0.56, fov: 42 },
      girl: { target: [-0.53, 0.94, 0.06], dir: [0.34, 0.02, 1], radius: 0.28, fov: 36 },
      two: { target: [-0.24, 0.94, 0.06], dir: [0.1, 0.08, 1], radius: 0.52, fov: 42 },
      pair: { target: [0.34, 0.92, 0.1], dir: [0.04, 0.12, 1], radius: 0.66, fov: 44 },
      aunt: { target: [0.66, 1.1, 0.06], dir: [-0.42, 0.03, 1], radius: 0.28, fov: 36 },
      tap: { target: [1.14, YARD + 1.0, -5.2], tall: [1.1, YARD + 1.05, -5.2], dir: [-0.12, 0.1, 1], radius: 1.12, fov: 50 },
      her: { target: [0.38, YARD + 1.36, -5.04], dir: [0.72, 0.03, 0.72], radius: 0.32, fov: 38 },
      them: { target: [1.86, YARD + 1.32, -5.18], dir: [-0.72, 0.03, 0.74], radius: 0.48, fov: 42 },
    },
    marks: {
      square: SQUARE,
      rack: [RX + 0.2, 1.08, RZ + 0.1],
      sill: [SILL[0], SILL[1] + 0.1, SILL[2] + 0.05],
      dawn: [(W0 + W1) / 2, 1.6, Z0 + 0.12],
      'hot-chest': [0, 0.92, 0.12],
      aunt: [0.68, 1.0, 0.12],
      lap: [0, 0.62, 0.28],
      feet: [0, 0.012, 0.42],
      meal: [0.34, 0.4, 0.66],
      well: [wx, YARD + 0.85, wz + 0.1],
    },
    update(t, dt, moving, stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.85 * u.uDim.value;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      const open = s.touch.length,
        day = !open && s.glow.includes('dawn');
      dawn = to(dawn, day ? 1 : open ? 0.5 * (1 - open / NAMES.length) : 0, 1);
      gone.forEach((g, i) => {
        const name = NAMES[i],
          want = open ? (name ? +s.touch.includes(name) : open / NAMES.length) : day ? 0 : stretch;
        g.now = to(g.now, want, 1.6);
        g.mesh.visible = g.now > 0.01;
        g.mat.opacity = g.now * (0.62 + (moving ? 0.12 * Math.sin(t * 0.9 + i * 1.7) : 0)) * dim;
      });
      NAMES.forEach((name, i) => {
        full[i] = to(full[i]!, open ? +!s.touch.includes(name) : +day, 2);
      });
      const [a, b, c] = full as [number, number, number];
      picture.visible = a > 0.01;
      ink.opacity = a;
      ink.color.setScalar(0.86 * (1 - 0.7 * u.uDim.value) * (1 - 0.3 * u.uMood.value));
      kept.visible = b > 0.01;
      kept.scale.setScalar(0.6 + 0.4 * b);
      kept.position.y = 0.62 + 0.0125 + 0.06 * (1 - b);
      plant.visible = c > 0.01;
      plant.scale.setScalar(Math.max(0.01, c));
      plant.rotation.y = moving ? 0.05 * Math.sin(t * 0.7) : 0;
      table.visible = !s.away.includes('aunt');
      beam.material.opacity = 0.42 * dawn * dim;
      pool.material.opacity = 0.15 * dawn * dim;
    },
  };
};
