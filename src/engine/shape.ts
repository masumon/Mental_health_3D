/**
 * Other bodies out of one: a child's, a teenager's, a woman's, a pregnant one. Space itself is bent, so the skin, the bones,
 * the organs, the nerve routes, the labels and the camera all stay where they belong in each other.
 * Which body is worn is one value for the whole page. No three.js here, so a page may set it before the 3D view has loaded.
 */
export interface Shape {
  /** Height in the man's body (metres), then how wide, how deep and how tall that slice is drawn. From the feet up. */
  knots: [number, number, number, number][];
  /** Soft rises of the skin on the front: how far from the middle (both sides alike), how high, how wide, how tall, how far out. */
  rises?: [number, number, number, number, number][];
}

const KNOTS = 8,
  RISES = 2,
  DEEP = -0.02;
/** The height that stays where it is: under the chin. */
const STILL = 1.5;
const PLAIN: Shape = {
  knots: [
    [0, 1, 1, 1],
    [1.8, 1, 1, 1],
  ],
};

/** The numbers a shape comes down to. The same ones go to the graphics card. */
export interface Bend {
  knots: number[];
  heights: number[];
  rises: number[];
  out: number[];
}
export function bendOf(shape: Shape): Bend {
  const k = [...shape.knots],
    r = shape.rises ?? [];
  while (k.length < KNOTS) {
    const [y, ...rest] = k.at(-1)!;
    k.push([y + 0.2, ...rest]);
  }
  const heights = [0];
  for (let i = 1; i < KNOTS; i++) heights.push(heights[i - 1]! + ((k[i]![0] - k[i - 1]![0]) * (k[i]![3] + k[i - 1]![3])) / 2);
  const bend: Bend = {
    knots: k.flat(),
    heights,
    rises: Array.from({ length: RISES }, (_, i) => r[i]?.slice(0, 4) ?? [0, 1, 0.1, 0.1]).flat(),
    out: Array.from({ length: RISES }, (_, i) => r[i]?.[4] ?? 0),
  };
  const shift = STILL - warp([0, STILL, 0], bend)[1];
  bend.heights = heights.map((h) => h + shift);
  return bend;
}

/** Where a point of the man's body lies in this one, and how wide, deep and tall things are drawn there. */
export function warp(
  [x, y, z]: readonly [number, number, number],
  { knots: k, heights: h }: Bend,
): [number, number, number, number, number, number] {
  let i = 0;
  while (i < KNOTS - 2 && y > k[(i + 1) * 4]!) i++;
  const at = (j: number) => k[i * 4 + j]! + (k[i * 4 + 4 + j]! - k[i * 4 + j]!) * t;
  const full = k[i * 4 + 4]! - k[i * 4]!,
    t = (y - k[i * 4]!) / full;
  const sx = at(1),
    sz = at(2),
    low = k[i * 4 + 3]!,
    sy = at(3);
  return [x * sx, h[i]! + ((y - k[i * 4]!) * (low + sy)) / 2, DEEP + (z - DEEP) * sz, sx, sz, sy];
}

export const SHAPE_GLSL = /* glsl */ `
uniform vec4 uKnot[${KNOTS}]; uniform float uHeight[${KNOTS}]; uniform vec4 uRise[${RISES}]; uniform float uOut[${RISES}];
void bend(inout vec3 p, inout vec3 n, float skin) {
  vec4 a = uKnot[0], b = uKnot[1]; float h = uHeight[0];
  for (int i = 1; i < ${KNOTS - 1}; i++) if (p.y > uKnot[i].x) { a = uKnot[i]; b = uKnot[i + 1]; h = uHeight[i]; }
  vec4 s = mix(a, b, (p.y - a.x) / (b.x - a.x));
  vec3 q = vec3(p.x * s.y, h + (p.y - a.x) * (a.w + s.w) * .5, ${DEEP.toFixed(2)} + (p.z - ${DEEP.toFixed(2)}) * s.z);
  n /= vec3(s.y, s.w, s.z);
  float front = skin * smoothstep(-.01, .07, p.z);
  for (int i = 0; i < ${RISES}; i++) {
    vec2 d = (vec2(abs(p.x), p.y) - uRise[i].xy) / uRise[i].zw;
    float up = uOut[i] * front * exp(-dot(d, d));
    q.z += up;
    n.xy += 2. * up * d / uRise[i].zw * vec2(p.x < 0. ? -1. : 1., 1.) * max(n.z, 0.);
  }
  p = q;
}`;

const now = bendOf(PLAIN);
/** Shared by every material that follows the body. The arrays are changed in place. */
export const shapeUniforms = {
  uKnot: { value: now.knots },
  uHeight: { value: now.heights },
  uRise: { value: now.rises },
  uOut: { value: now.out },
};
/** Where a point lies in the body worn just now. */
export const worn = (p: readonly [number, number, number]) => warp(p, now);

let from = bendOf(PLAIN),
  to = from,
  start = 0,
  frame = 0;
const LISTS = ['knots', 'heights', 'rises', 'out'] as const;
const put = (t: number) => {
  for (const l of LISTS)
    to[l].forEach((v, i) => {
      now[l][i] = from[l][i]! + (v - from[l][i]!) * t;
    });
};
/** Puts on another body, in under a second, or at once. */
export function wear(shape: Shape | undefined, instant = false) {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
  from = structuredClone(now);
  to = bendOf(shape ?? PLAIN);
  if (instant) return put(1);
  start = performance.now();
  const step = () => {
    const t = Math.min(1, (performance.now() - start) / 800);
    put(t * t * (3 - 2 * t));
    if (t < 1) frame = requestAnimationFrame(step);
  };
  step();
}
