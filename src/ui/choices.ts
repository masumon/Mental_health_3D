import type { PartMode } from '../engine/types';

/**
 * The parts a "find it" question offers as buttons, for whoever cannot see or hit a small thing in the picture:
 * the ones named there, then others on view, then neighbours, so that the answer never stands alone. Kept in the order of the body's own list.
 */
export function choices(
  target: string,
  labels: readonly string[],
  parts: Record<string, PartMode>,
  order: Iterable<string>,
  least = 3,
): string[] {
  const all = [...order],
    picked = new Set([target, ...labels]);
  for (const id of all) {
    if (picked.size >= least) break;
    if ((parts[id] ?? 'hidden') !== 'hidden') picked.add(id);
  }
  // Where the picture shows one part only, its neighbours in the list stand beside it.
  const at = all.indexOf(target);
  for (const id of [...all.slice(at + 1), ...all.slice(0, at).reverse()]) {
    if (picked.size >= least) break;
    picked.add(id);
  }
  return all.filter((id) => picked.has(id));
}
