import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { FormId, Tier } from './types';

/**
 * Parts drawn in code. The organs are real meshes in the model files; what stands here is either in no
 * open anatomy source (the thyroid gland) or too small for one (inside a blood vessel, a slice of skin,
 * the gap between two nerve cells). The small ones are drawn many thousand times larger than life at
 * one spot in the chest, and are only shown alone. If a model file ever holds a node of the same name,
 * the engine uses that and this file is not asked.
 *
 * Vertex colour: red is shade, as in the model files. Green is a private number from 0 to 1 for each
 * small thing that moves by itself (motions `flow`, `cross`, `drop` in material.ts).
 */
type P3 = readonly [number, number, number];
const v = (p: P3) => new THREE.Vector3(...p);
const mix = THREE.MathUtils.lerp;
const step = THREE.MathUtils.smoothstep;
/** Where the enlarged views stand. Views `inside-blood`, `skin-slice` and `synapse` look here. */
export const SPOT: P3 = [0, 1.3, 0.02];
/** A fixed row of numbers, so that every phone draws the same picture. */
const dice = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

function shaded(g: THREE.BufferGeometry, shade: (p: THREE.Vector3, i: number) => number = () => 1, own = 1) {
  const pos = g.getAttribute('position'),
    color = new Float32Array(pos.count * 4).fill(1),
    p = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    color[i * 4] = THREE.MathUtils.clamp(shade(p.fromBufferAttribute(pos, i), i), 0, 1);
    color[i * 4 + 1] = own;
  }
  g.setAttribute('color', new THREE.BufferAttribute(color, 4));
  if (g.getAttribute('uv')) g.deleteAttribute('uv');
  return g;
}
/** A closed skin without a seam, whose points are then moved by hand. */
function ball(across: number, down: number, place: (dir: THREE.Vector3) => THREE.Vector3) {
  const raw = new THREE.SphereGeometry(1, across, down);
  raw.deleteAttribute('uv');
  raw.deleteAttribute('normal');
  const g = mergeVertices(raw, 1e-4),
    pos = g.getAttribute('position'),
    d = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    const p = place(d.fromBufferAttribute(pos, i).normalize());
    pos.setXYZ(i, p.x, p.y, p.z);
  }
  g.computeVertexNormals();
  return g;
}
const bead = (c: P3, r: number, own = 1, across = 10, down = 7, squash = 1) =>
  shaded(
    ball(across, down, (d) => new THREE.Vector3(c[0] + d.x * r, c[1] + d.y * r * squash, c[2] + d.z * r)),
    (p) => mix(0.7, 1, step(p.y, c[1] - r, c[1] + r * 0.5)),
    own,
  );
/** A tube whose thickness changes along its way. Ends are closed by drawing the last rings in. */
function tube(
  points: readonly P3[],
  rings: number,
  sides: number,
  radius: (t: number) => number,
  shade?: (t: number, around: number) => number,
) {
  const curve = new THREE.CatmullRomCurve3(points.map(v), false, 'centripetal');
  const { normals, binormals } = curve.computeFrenetFrames(rings, false);
  const pos: number[] = [],
    nor: number[] = [],
    col: number[] = [],
    index: number[] = [],
    c = new THREE.Vector3(),
    n = new THREE.Vector3();
  for (let i = 0; i <= rings; i++) {
    const t = i / rings,
      r = radius(t) * Math.sqrt(Math.min(1, (Math.min(t, 1 - t) * rings) / 3 + 0.02));
    curve.getPointAt(t, c);
    for (let j = 0; j < sides; j++) {
      const a = (j / sides) * Math.PI * 2;
      n.copy(normals[i]!).multiplyScalar(Math.cos(a)).addScaledVector(binormals[i]!, Math.sin(a)).normalize();
      pos.push(c.x + n.x * r, c.y + n.y * r, c.z + n.z * r);
      nor.push(n.x, n.y, n.z);
      col.push(shade ? shade(t, a) : 1, 1, 1, 1);
      if (i < rings) {
        const k = i * sides + j,
          m = i * sides + ((j + 1) % sides);
        index.push(k, m, k + sides, m, m + sides, k + sides);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
  g.setIndex(index);
  return g;
}
/** A sheet from a grid of points; `at` gets two numbers from 0 to 1. */
function sheet(nx: number, ny: number, at: (u: number, w: number) => P3, shade: (u: number, w: number) => number = () => 1) {
  const pos: number[] = [],
    index: number[] = [],
    shades: number[] = [];
  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      pos.push(...at(i / nx, j / ny));
      shades.push(shade(i / nx, j / ny));
    }
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      const k = j * (nx + 1) + i;
      index.push(k, k + 1, k + nx + 1, k + 1, k + nx + 2, k + nx + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return shaded(g, (_p, i) => shades[i]!);
}
const [X, Y, Z] = SPOT;

/** Two lobes on the windpipe under the voice box, joined by a narrow bridge. About five centimetres tall (cleveland-thyroid). */
function thyroid(fine: boolean) {
  const lobe = (s: 1 | -1) =>
    shaded(
      ball(fine ? 30 : 18, fine ? 26 : 14, (d) => {
        const t = (d.y + 1) / 2,
          wide = mix(1, 0.5, step(t, 0.35, 1));
        const lump = 1 + 0.05 * Math.sin(d.x * 9 + d.y * 13 + s) * Math.sin(d.z * 11 + 2);
        // Hollow on the inner side, where it lies against the windpipe.
        const inner = step(-d.x * s, 0.1, 0.9);
        return new THREE.Vector3(
          s * (0.0172 + 0.0025 * t) + d.x * 0.0085 * wide * lump * (1 - 0.35 * inner),
          1.4635 + d.y * 0.0235,
          0.0005 - 0.004 * t + d.z * 0.0098 * wide * lump - s * d.x * 0.003,
        );
      }),
      (p) => mix(0.6, 1, step(Math.abs(p.x), 0.009, 0.018)),
    );
  const bridge = tube(
    [
      [-0.0165, 1.4505, 0.0055],
      [-0.009, 1.4525, 0.0125],
      [0, 1.453, 0.0142],
      [0.009, 1.4525, 0.0125],
      [0.0165, 1.4505, 0.0055],
    ],
    fine ? 26 : 14,
    fine ? 12 : 8,
    (t) => 0.0046 - 0.0012 * Math.sin(t * Math.PI),
  );
  return [lobe(1), lobe(-1), bridge];
}

/** A vessel cut open along its length. Lies along x. */
function vesselWall(fine: boolean) {
  const n = fine ? 36 : 18,
    m = fine ? 22 : 12,
    R = 0.0175,
    T = 0.0032;
  const arc = (u: number, r: number, w: number): P3 => {
    const a = mix(0.62, Math.PI * 2 - 0.62, w),
      k = r * (1 + 0.025 * Math.sin(u * 19 + w * 7));
    return [X + (u - 0.5) * 0.16, Y + Math.sin(a) * k, Z + Math.cos(a) * k];
  };
  const inside = sheet(
    n * 2,
    m * 2,
    (u, w) => arc(u, R - 0.0004 * Math.abs(Math.sin(u * 70) * Math.sin(w * 30)), w),
    (u, w) => 0.72 + 0.28 * Math.abs(Math.sin(u * 70) * Math.sin(w * 30)),
  );
  const outside = sheet(
    n,
    m,
    (u, w) => arc(1 - u, R + T, w),
    () => 0.8,
  );
  const lip = (w: number, turn: boolean) =>
    sheet(
      n,
      3,
      (u, k) => arc(turn ? u : 1 - u, R + T * k, w),
      (_u, k) => (k > 0.3 && k < 0.7 ? 0.7 : 1),
    );
  return [inside, outside, lip(0, false), lip(1, true)];
}
/** Red cells: round, dented on both sides. The cell's own number is where it starts on its way. */
function redCells(fine: boolean) {
  const r = dice(7),
    out: THREE.BufferGeometry[] = [],
    turn = new THREE.Euler(),
    q = new THREE.Vector3();
  const body = ball(fine ? 16 : 11, fine ? 10 : 7, (d) => {
    const f = Math.hypot(d.x, d.z),
      thick = 0.00062 + 0.0011 * f * f * (1 - 0.35 * f * f);
    return new THREE.Vector3(d.x * 0.0046, Math.sign(d.y) * Math.min(1, Math.abs(d.y) * 1.8) * thick * 1.25, d.z * 0.0046);
  });
  const count = fine ? 78 : 44;
  for (let i = 0; i < count; i++) {
    const g = body.clone(),
      a = r() * Math.PI * 2,
      far = Math.sqrt(r()) * 0.0125;
    turn.set(r() * 6.3, r() * 6.3, r() * 6.3);
    const pos = g.getAttribute('position'),
      size = 0.92 + 0.16 * r();
    for (let k = 0; k < pos.count; k++) {
      q.fromBufferAttribute(pos, k);
      q.multiplyScalar(size).applyEuler(turn);
      pos.setXYZ(k, X + q.x, Y + Math.sin(a) * far + q.y, Z + Math.cos(a) * far * 0.9 + q.z);
    }
    g.computeVertexNormals();
    out.push(shaded(g, () => 1, (i + r() * 0.8) / count));
  }
  body.dispose();
  return out;
}
/** Messengers in the blood: far fewer and far smaller in life. Drawn as bright grains so that they can be seen at all. */
function bloodMessengers(fine: boolean) {
  const r = dice(31),
    n = fine ? 46 : 28;
  return Array.from({ length: n }, (_, i) => {
    const a = r() * 6.3,
      far = Math.sqrt(r()) * 0.0145;
    return bead([X, Y + Math.sin(a) * far, Z + Math.cos(a) * far], 0.00085, (i + r() * 0.8) / n, 7, 5);
  });
}

/** A small block of skin, cut in front. */
const W = 0.034,
  TOP = Y + 0.018;
const ridge = (u: number, w: number) => 0.0007 * Math.sin(u * 33 + 2 * Math.sin(w * 6)) + 0.0004 * Math.sin(w * 47);
const under = (u: number) => 0.0045 + 0.0011 * Math.sin(u * 44);
function skinTop(fine: boolean) {
  const n = fine ? 64 : 34;
  const top = sheet(
    n,
    fine ? 32 : 18,
    (u, w) => [X + (u - 0.5) * W * 2, TOP + ridge(u, w), Z + mix(0.014, -0.02, w)],
    (u, w) => 0.82 + 180 * ridge(u, w) * 0.9,
  );
  const front = sheet(
    n,
    3,
    (u, w) => [X + (u - 0.5) * W * 2, mix(TOP - under(u), TOP + ridge(u, 0), w), Z + 0.014],
    (_u, w) => 0.7 + 0.3 * w,
  );
  return [top, front];
}
function skinDeep(fine: boolean) {
  const n = fine ? 64 : 34,
    low = Y - 0.012;
  const front = sheet(
    n,
    fine ? 14 : 8,
    (u, w) => [X + (u - 0.5) * W * 2, mix(low - 0.0012 * Math.sin(u * 21), TOP - under(u), w), Z + 0.0138],
    (u, w) => 0.72 + 0.16 * Math.sin(u * 60 + w * 9) * Math.sin(w * 40) + 0.12 * w,
  );
  const side = (s: 1 | -1) =>
    sheet(
      6,
      8,
      (u, w) => [X + s * W, mix(low - 0.0012 * Math.sin(s > 0 ? 21 : 0), TOP - 0.0035, w), Z + mix(0.014, -0.02, s > 0 ? u : 1 - u)],
      () => 0.7,
    );
  return [front, side(1), side(-1)];
}
function skinFat(fine: boolean) {
  const r = dice(19),
    out: THREE.BufferGeometry[] = [];
  for (let i = 0; i < (fine ? 46 : 30); i++)
    out.push(
      bead(
        [X + (r() - 0.5) * W * 1.9, Y - 0.0165 - r() * 0.006, Z + 0.011 - r() * 0.006],
        0.0032 + r() * 0.0014,
        1,
        fine ? 12 : 8,
        fine ? 9 : 6,
        0.85,
      ),
    );
  return out;
}
/** The coil deep down that makes sweat, and its winding way up to the pore. */
const PORES = [-0.019, 0.006, 0.026];
function sweatGland(fine: boolean) {
  return PORES.map((x, k) => {
    const way: P3[] = [];
    for (let i = 0; i <= 60; i++) {
      const t = i / 60,
        a = t * Math.PI * 11 + k;
      way.push([
        X + x + Math.cos(a) * (0.0036 - 0.0011 * Math.sin(t * 9)),
        Y - 0.0095 + 0.0042 * Math.sin(t * Math.PI * 3.2 + k),
        Z + 0.0142 + Math.sin(a) * 0.0017,
      ]);
    }
    for (let i = 1; i <= 26; i++) {
      const t = i / 26;
      way.push([X + x + 0.0012 * Math.sin(t * 5) + (t > 0.72 ? 0.0011 * Math.sin(t * 60) : 0), mix(Y - 0.006, TOP, t), Z + 0.0143]);
    }
    return tube(
      way,
      fine ? 330 : 170,
      fine ? 8 : 6,
      (t) => (t < 0.7 ? 0.00092 : 0.0007),
      (_t, a) => mix(0.7, 1, (Math.sin(a) + 1) / 2),
    );
  });
}
const sweatDrops = (fine: boolean) =>
  PORES.map((x, i) => bead([X + x + 0.0012 * Math.sin(5), TOP + 0.0012, Z + 0.0115], 0.0033, i / 3, fine ? 22 : 12, fine ? 14 : 8, 0.62));
/** Three hairs, each lying at a slant in its sheath with a small muscle to its lower end. */
const HAIRS = [-0.031, -0.0065, 0.0165];
const skinHair = (fine: boolean) =>
  HAIRS.map((x) => {
    const g = tube(
      [
        [X + x + 0.001, Y - 0.0045, Z + 0.0142],
        [X + x + 0.0035, Y + 0.007, Z + 0.0144],
        [X + x + 0.0072, TOP, Z + 0.0142],
        [X + x + 0.016, TOP + 0.011, Z + 0.0142],
        [X + x + 0.026, TOP + 0.018, Z + 0.013],
      ],
      fine ? 44 : 24,
      fine ? 8 : 6,
      (t) => mix(0.00105, 0.00032, step(t, 0.02, 1)) * (t < 0.08 ? 1.8 : 1),
    );
    const color = g.getAttribute('color');
    for (let i = 0; i < color.count; i++) color.setY(i, (x + 0.05) * 10);
    return g;
  });
const skinMuscle = (fine: boolean) =>
  HAIRS.map((x) =>
    tube(
      [
        [X + x + 0.0022, Y + 0.001, Z + 0.0146],
        [X + x + 0.0055, Y + 0.0052, Z + 0.0148],
        [X + x + 0.0098, TOP - 0.0065, Z + 0.0146],
      ],
      fine ? 16 : 10,
      fine ? 8 : 6,
      (t) => 0.00055 + 0.00075 * Math.sin(t * Math.PI),
    ),
  );
/** Two layers of fine vessels with loops that reach up under the surface. */
function skinVessels(fine: boolean) {
  const line = (y: number, wave: number, r: number, from: number): THREE.BufferGeometry =>
    tube(
      Array.from({ length: 13 }, (_, i): P3 => [X + mix(-W, W, i / 12), y + wave * Math.sin(i * 1.7 + from), Z + 0.0143]),
      fine ? 60 : 32,
      fine ? 8 : 6,
      () => r,
    );
  const loops = Array.from({ length: 11 }, (_, i) => {
    const x = X + mix(-W * 0.92, W * 0.92, i / 10);
    return tube(
      [
        [x - 0.0011, TOP - 0.0105, Z + 0.0142],
        [x - 0.0009, TOP - 0.0065, Z + 0.0143],
        [x, TOP - 0.0056, Z + 0.0143],
        [x + 0.0009, TOP - 0.0065, Z + 0.0143],
        [x + 0.0011, TOP - 0.0105, Z + 0.0142],
      ],
      fine ? 16 : 10,
      6,
      () => 0.0004,
    );
  });
  return [line(TOP - 0.0108, 0.0004, 0.0009, 0), line(Y - 0.0118, 0.0006, 0.0015, 2), ...loops];
}

/** The end of one nerve cell, the narrow gap, and the start of the next. The front half is taken away, so that the pockets show. */
function nerveEnd(fine: boolean) {
  const n = fine ? 34 : 18,
    m = fine ? 46 : 26,
    from = Math.PI * 0.5 + 0.12,
    to = Math.PI * 1.5 - 0.12,
    T = 0.0011;
  // Outline from the flat foot up over the bulb into the long thin thread.
  const line = new THREE.SplineCurve(
    [
      [0.0002, 0.0044],
      [0.013, 0.0043],
      [0.0185, 0.0062],
      [0.0218, 0.0125],
      [0.0195, 0.0205],
      [0.0115, 0.0265],
      [0.0062, 0.0315],
      [0.0052, 0.041],
      [0.005, 0.056],
    ].map(([r, y]) => new THREE.Vector2(r, y)),
  );
  const at = (u: number, w: number, inner: number): P3 => {
    const p = line.getPoint(w),
      a = mix(from, to, u),
      r = Math.max(0.0001, p.x - inner),
      y = p.y + (w < 0.2 ? inner : 0);
    return [X + Math.sin(a) * r, Y + y, Z + 0.004 + Math.cos(a) * r * 0.7];
  };
  const inside = sheet(
    n,
    m,
    (u, w) => at(u, w, T),
    (u) => 0.62 + 0.3 * Math.abs(u - 0.5),
  );
  const outside = sheet(n, m, (u, w) => at(1 - u, w, 0));
  const lip = (u: number, turn: boolean) => sheet(2, m, (k, w) => at(u, w, T * (turn ? k : 1 - k)));
  return [inside, outside, lip(0, true), lip(1, false)];
}
function nerveNext(fine: boolean) {
  const n = fine ? 52 : 28;
  const top = sheet(
    n,
    fine ? 20 : 12,
    (u, w) => {
      const x = (u - 0.5) * 0.07,
        z = mix(0.013, -0.02, w);
      return [X + x, Y - 0.0045 - (0.35 * (x * x)) / 0.05 - 0.0004 * Math.sin(u * 40) * Math.sin(w * 20), Z + z];
    },
    (u) => 0.75 + 0.25 * Math.sin(u * Math.PI),
  );
  const front = sheet(
    n,
    6,
    (u, w) => {
      const x = (u - 0.5) * 0.07;
      return [X + x, mix(Y - 0.03 + (0.4 * (x * x)) / 0.08, Y - 0.0045 - (0.35 * (x * x)) / 0.05, w), Z + 0.013];
    },
    (_u, w) => 0.55 + 0.45 * w,
  );
  return [top, front];
}
/** The doors on the receiving side: each messenger fits its own kind. */
const doors = (fine: boolean) =>
  Array.from({ length: 9 }, (_, i) => {
    const x = X + (i - 4) * 0.0052,
      y = Y - 0.0042 - (0.35 * (x - X) ** 2) / 0.05;
    return [-1, 1].map((s) =>
      tube(
        [
          [x + s * 0.0004, y - 0.0034, Z + 0.0125],
          [x + s * 0.0008, y - 0.0005, Z + 0.0132],
          [x + s * 0.0017, y + 0.0018, Z + 0.0132],
        ],
        fine ? 12 : 8,
        fine ? 8 : 6,
        (t) => 0.00075 + 0.0004 * t,
      ),
    );
  }).flat();
function pockets(fine: boolean) {
  const r = dice(5),
    out: THREE.BufferGeometry[] = [];
  for (let i = 0; i < (fine ? 26 : 17); i++) {
    const a = r() * Math.PI * 2,
      f = Math.sqrt(r());
    out.push(
      bead(
        [X + Math.cos(a) * f * 0.0155, Y + 0.0155 + Math.sin(a) * f * 0.0085, Z + 0.0045 + r() * 0.0025],
        0.0021,
        r(),
        fine ? 14 : 9,
        fine ? 10 : 7,
      ),
    );
  }
  return out;
}
function crossing(fine: boolean) {
  const r = dice(11),
    n = fine ? 70 : 42;
  return Array.from({ length: n }, (_, i) =>
    bead([X + (r() - 0.5) * 0.034, Y + 0.0036, Z + 0.0075 + r() * 0.006], 0.00062, (i + r() * 0.8) / n, 7, 5),
  );
}

// ---- A night of sleep, as a pool cut open: evening on the left, morning on the right. The line of the sleeper is the path `night` in scenes.json.
const SHORE = 0.03,
  WATER = 0.0165,
  BED = -0.0235;
/** Where each spell of dreaming lies along the night (0 to 1), and how long it is. Longer towards morning. */
const DREAMS: readonly (readonly [number, number])[] = [
  [0.19, 0.012],
  [0.385, 0.03],
  [0.575, 0.048],
  [0.77, 0.062],
  [0.955, 0.076],
];
const wave = (u: number, w: number) => 0.0005 * Math.sin(u * 34 + w * 5) + 0.0003 * Math.sin(u * 71 - w * 9);
function nightWater(fine: boolean) {
  const n = fine ? 72 : 36;
  const deep = sheet(
    n,
    fine ? 26 : 14,
    (u, w) => [X + (u - 0.5) * SHORE * 2, Y + mix(BED - 0.004, WATER, w), Z - 0.009 - 0.004 * Math.sin(u * Math.PI)],
    (u, w) => 0.9 * w ** 1.7 + 0.05 * Math.sin(u * 26 + w * 7) * w,
  );
  const top = sheet(
    n,
    fine ? 14 : 8,
    (u, w) => [X + (u - 0.5) * SHORE * 2, Y + WATER + wave(u, w), Z + mix(0.006, -0.013, w)],
    (u, w) => 0.86 + 220 * wave(u, w),
  );
  return [deep, top];
}
function nightFloor(fine: boolean) {
  const r = dice(23),
    hill = (u: number, w: number) => 0.0016 * Math.sin(u * 9 + 1) + 0.0009 * Math.sin(u * 23 + w * 4) - 0.002 * w;
  const sand = sheet(
    fine ? 48 : 24,
    10,
    (u, w) => [X + (u - 0.5) * SHORE * 2, Y + BED + hill(u, 1 - w), Z + mix(0.007, -0.0135, w)],
    (u, w) => 0.62 + 90 * hill(u, 1 - w),
  );
  const side = sheet(
    fine ? 48 : 24,
    2,
    (u, w) => [X + (u - 0.5) * SHORE * 2, Y + mix(BED - 0.004, BED + hill(u, 1), w), Z + 0.007],
    (_u, w) => 0.3 + 0.3 * w,
  );
  const stones = Array.from({ length: fine ? 34 : 18 }, () => {
    const u = 0.03 + r() * 0.94,
      w = 0.1 + r() * 0.7,
      s = 0.0006 + r() * 0.0012;
    return bead([X + (u - 0.5) * SHORE * 2, Y + BED + hill(u, 1 - w) + s * 0.3, Z + mix(0.007, -0.0135, w)], s, 1, 9, 6, 0.62);
  });
  return [sand, side, ...stones];
}
/** A soft glow just under the surface for each spell of dreaming, as long as the spell. */
const nightDreams = (fine: boolean) =>
  DREAMS.map(([at, long]) => {
    const half = Math.max(0.0021, long * SHORE * 1.1),
      flat = (n: number) => Math.sign(n) * Math.abs(n) ** 0.75;
    return shaded(
      ball(
        fine ? 36 : 18,
        fine ? 20 : 11,
        (d) =>
          new THREE.Vector3(X + (at - 0.5) * SHORE * 2 + flat(d.x) * half, Y + WATER - 0.0038 + d.y * 0.0018, Z - 0.003 + d.z * 0.0024),
      ),
      (p) => 0.8 + 90 * (p.y - Y - WATER + 0.0038),
    );
  });

const FORMS: Record<FormId, (fine: boolean) => THREE.BufferGeometry[]> = {
  thyroid,
  'vessel-wall': vesselWall,
  'red-cells': redCells,
  'blood-messengers': bloodMessengers,
  'skin-top': skinTop,
  'skin-deep': skinDeep,
  'skin-fat': skinFat,
  'sweat-gland': sweatGland,
  'sweat-drops': sweatDrops,
  'skin-hair': skinHair,
  'skin-muscle': skinMuscle,
  'skin-vessels': skinVessels,
  'night-water': nightWater,
  'night-floor': nightFloor,
  'night-dreams': nightDreams,
  'nerve-end': nerveEnd,
  'nerve-next': nerveNext,
  'nerve-doors': doors,
  'nerve-pockets': pockets,
  'nerve-messengers': crossing,
};

export function buildForm(form: FormId, tier: Tier): THREE.Mesh {
  const pieces = FORMS[form](tier === 'high');
  const geometry = mergeGeometries(pieces);
  if (!geometry) throw new Error(`Could not draw ${form}`);
  for (const p of pieces) p.dispose();
  return new THREE.Mesh(geometry);
}
