import type * as THREE from 'three';
import { BufferAttribute } from 'three';
import { thin, type Thin } from './thin';

/** How much of each part is left at middle distance and far away. Faces keep more: that is where people look. */
const LEFT: Record<string, [number, number]> = { skin: [0.5, 0.2], hair: [0.45, 0.16], lash: [0.5, 0.1], eye: [0.6, 0.3] },
  ELSE: [number, number] = [0.6, 0.3];
/** Kept by the points, which every figure of one person shares, so that the work is done once a person and not once a figure. */
const done = new WeakMap<object, THREE.BufferAttribute[]>();

let helper: Worker | null = null,
  broken = typeof Worker === 'undefined',
  next = 0,
  rest: ReturnType<typeof setTimeout> | undefined;
const asked = new Map<number, { ok: (l: Uint32Array[]) => void; no: () => void }>();
const giveUp = () => {
  broken = true;
  helper?.terminate();
  helper = null;
  const all = [...asked.values()];
  asked.clear();
  for (const a of all) a.no();
};

/** Counting triangles was a third of a story's opening, and the page stood still for it; now it is done beside the page. */
async function beside(job: Thin): Promise<Uint32Array[]> {
  if (broken) return thin(job);
  try {
    clearTimeout(rest);
    if (!helper) {
      helper = new Worker(new URL('./lod.worker.ts', import.meta.url), { type: 'module' });
      helper.onerror = giveUp;
      helper.onmessage = ({ data }: MessageEvent<{ id: number; lists?: Uint32Array[] }>) => {
        const a = asked.get(data.id);
        asked.delete(data.id);
        if (data.lists) a?.ok(data.lists);
        else a?.no();
        // Nothing more to do for a while: its memory is given back.
        if (!asked.size)
          rest = setTimeout(() => {
            helper?.terminate();
            helper = null;
          }, 5000);
      };
    }
    const id = next++;
    return await new Promise<Uint32Array[]>((ok, no) => {
      asked.set(id, { ok, no });
      helper!.postMessage({ id, job });
    });
  } catch {
    return thin(job);
  }
}

const FULL = new Map<unknown, number>([
  [Int8Array, 127],
  [Uint8Array, 255],
  [Int16Array, 32767],
  [Uint16Array, 65535],
]);
/** Copies three numbers a point into `out`, straight from the file's own numbers: asking for each one by name took far longer. */
export function copy(a: THREE.BufferAttribute | THREE.InterleavedBufferAttribute | undefined | null, out: Float32Array, step: number, from: number) {
  if (!a) return;
  const mixed = (a as THREE.InterleavedBufferAttribute).isInterleavedBufferAttribute ? (a as THREE.InterleavedBufferAttribute) : null,
    src = (mixed ? mixed.data.array : a.array) as Float32Array,
    stride = mixed ? mixed.data.stride : a.itemSize,
    start = mixed ? mixed.offset : 0,
    full = a.normalized ? (FULL.get(src.constructor) ?? 1) : 1;
  for (let i = 0; i < a.count; i++)
    for (let k = 0; k < 3; k++) {
      const v = src[start + i * stride + k]! / full;
      out[from + i * step + k] = full > 1 && v < -1 ? -1 : v;
    }
}

/** Lists of fewer triangles over the same points, so that someone across the yard costs a phone a fraction of someone close by. How cloth moves when its wearer sits counts as shape too, or knees would come through. */
export async function lighter(part: string, g: THREE.BufferGeometry): Promise<THREE.BufferAttribute[]> {
  const p = g.attributes.position!,
    have = done.get(p);
  if (have) return have;
  const near = g.index as THREE.BufferAttribute,
    at = new Float32Array(p.count * 3),
    more = new Float32Array(p.count * 6);
  copy(p, at, 3, 0);
  copy(g.attributes.normal, more, 6, 0);
  if (g.morphAttributes.position?.length === 1) copy(g.morphAttributes.position[0], more, 6, 3);
  const lists = await beside({ index: new Uint32Array(near.array), at, more, left: LEFT[part] ?? ELSE });
  const out = [near, ...lists.map((r) => new BufferAttribute(p.count > 65535 ? r : new Uint16Array(r), 1))];
  done.set(p, out);
  return out;
}
