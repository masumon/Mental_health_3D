import evidence from '../../src/content/evidence.json';

const list = (Array.isArray(evidence) ? evidence : Object.values(evidence).find(Array.isArray)) as { id: string }[];
export const EVIDENCE_IDS = list.map((e) => e.id);

/** The colours of one time of day, read from the style sheet itself so that the two cannot drift apart. */
export function tokens(css: string, world: string): Record<string, string> {
  const block = new RegExp(`\\[data-world='${world}'\\]\\s*\\{([^}]*)\\}`).exec(css);
  if (!block) throw new Error(`no colours for ${world}`);
  return Object.fromEntries([...block[1]!.matchAll(/(--[\w-]+):\s*(#[0-9a-f]{6})\b/g)].map((m) => [m[1]!, m[2]!]));
}
const light = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
/** WCAG 2 contrast ratio, 1 to 21. */
export function contrast(a: string, b: string): number {
  const [x, y] = [light(a), light(b)].sort((m, n) => n - m);
  return (x! + 0.05) / (y! + 0.05);
}
