// @ts-expect-error three ships this file without types
import { MeshoptSimplifier } from 'three/examples/jsm/libs/meshopt_simplifier.module.js';

export interface Thin {
  index: Uint32Array;
  /** Three numbers a point. */
  at: Float32Array;
  /** Six numbers a point: which way it faces, and how far it moves when its wearer sits. */
  more: Float32Array;
  left: [number, number];
}
type Simplify = (
  i: Uint32Array,
  p: Float32Array,
  s: number,
  a: Float32Array,
  as: number,
  w: number[],
  lock: Uint8Array | null,
  n: number,
  e: number,
  f?: string[],
) => [Uint32Array, number];

/** Two lists of fewer triangles over the same points. Runs beside the page when it can, see lod.ts. */
export async function thin({ index, at, more, left }: Thin): Promise<Uint32Array[]> {
  await MeshoptSimplifier.ready;
  const run = MeshoptSimplifier.simplifyWithAttributes as unknown as Simplify;
  return left.map((share, k) =>
    run(
      index,
      at,
      3,
      more,
      6,
      [0.3, 0.3, 0.3, 1.5, 1.5, 1.5],
      null,
      Math.floor((index.length * share) / 3) * 3,
      k ? 0.05 : 0.015,
      ['Prune'],
    )[0].slice(),
  );
}
