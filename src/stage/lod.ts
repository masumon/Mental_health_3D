import type * as THREE from 'three';
// @ts-expect-error three ships this file without types
import { MeshoptSimplifier } from 'three/examples/jsm/libs/meshopt_simplifier.module.js';
import { BufferAttribute } from 'three';

/** How much of each part is left at middle distance and far away. Faces keep more: that is where people look. */
const LEFT: Record<string, [number, number]> = { skin: [0.5, 0.2], hair: [0.45, 0.16], lash: [0.5, 0.1], eye: [0.6, 0.3] },
  ELSE: [number, number] = [0.6, 0.3];
/** Kept by the points, which every figure of one person shares, so that the work is done once a person and not once a figure. */
const done = new WeakMap<object, THREE.BufferAttribute[]>();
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

/** Lists of fewer triangles over the same points, so that someone across the yard costs a phone a fraction of someone close by. How cloth moves when its wearer sits counts as shape too, or knees would come through. */
export async function lighter(part: string, g: THREE.BufferGeometry): Promise<THREE.BufferAttribute[]> {
  const have = done.get(g.attributes.position!);
  if (have) return have;
  await MeshoptSimplifier.ready;
  const near = g.index as THREE.BufferAttribute,
    p = g.attributes.position!,
    n = g.attributes.normal!,
    pos = new Float32Array(p.count * 3),
    sit = g.morphAttributes.position?.length === 1 ? g.morphAttributes.position[0]! : null,
    at = new Float32Array(p.count * 6);
  for (let i = 0; i < p.count; i++) {
    pos[i * 3] = p.getX(i);
    pos[i * 3 + 1] = p.getY(i);
    pos[i * 3 + 2] = p.getZ(i);
    at.set([n.getX(i), n.getY(i), n.getZ(i), sit?.getX(i) ?? 0, sit?.getY(i) ?? 0, sit?.getZ(i) ?? 0], i * 6);
  }
  const out = [near],
    full = new Uint32Array(near.array),
    run = MeshoptSimplifier.simplifyWithAttributes as unknown as Simplify;
  (LEFT[part] ?? ELSE).forEach((share, k) => {
    const [r] = run(
      full,
      pos,
      3,
      at,
      6,
      [0.3, 0.3, 0.3, 1.5, 1.5, 1.5],
      null,
      Math.floor((full.length * share) / 3) * 3,
      k ? 0.05 : 0.015,
      ['Prune'],
    );
    out.push(new BufferAttribute(p.count > 65535 ? new Uint32Array(r) : new Uint16Array(r), 1));
  });
  done.set(g.attributes.position!, out);
  return out;
}
