/**
 * A lungi for the whole body, made from the outline of the source skin itself: at each height the cloth goes round
 * both legs as a string would, a little away from them, with soft folds that grow towards the hem. The app never shows
 * an unclothed person, so the skin under it (`covered`) is left out of the model file and cannot appear by any button.
 */
const TOP = 0.965,
  HEM = 0.13,
  ROUND = 72,
  ROWS = 26;
/** Hands hang beside the hips; what is further out than this is not under the cloth. */
const SIDE = 0.185;

/** A corner of the skin that the cloth hides. */
export const covered = (x, y) => Math.abs(x) < SIDE && y > HEM + 0.05 && y < TOP - 0.045;

export function lungi({ g, near }) {
  const skin = near(g.over).pos;
  const angle = (j) => (j / ROUND) * Math.PI * 2;
  const pos = [],
    idx = [];
  let above = null;
  for (let r = 0; r <= ROWS; r++) {
    const down = r / ROWS,
      y = TOP + (HEM - TOP) * down;
    const reach = new Float32Array(ROUND).fill(-1);
    for (let i = 0; i < skin.length; i += 3) {
      if (Math.abs(skin[i + 1] - y) > 0.022 || Math.abs(skin[i]) > SIDE) continue;
      for (let j = 0; j < ROUND; j++) reach[j] = Math.max(reach[j], skin[i] * Math.cos(angle(j)) + skin[i + 2] * Math.sin(angle(j)));
    }
    // Cloth falls straight from the widest place above it; it does not follow the leg back in.
    if (above) for (let j = 0; j < ROUND; j++) reach[j] = Math.max(reach[j], above[j] * 0.992);
    above = reach;
    for (let j = 0; j < ROUND; j++) {
      let out = Infinity;
      for (let k = 0; k < ROUND; k++) {
        const c = Math.cos(angle(k) - angle(j));
        if (c > 0.05) out = Math.min(out, reach[k] / c);
      }
      const fold = Math.sin(angle(j) * 9 + 1.3 * Math.sin(angle(j) * 2)) * 0.007 * down;
      const d = out + 0.009 + fold;
      pos.push(d * Math.cos(angle(j)), y, d * Math.sin(angle(j)));
      if (r === ROWS) continue;
      const a = r * ROUND + j,
        b = r * ROUND + ((j + 1) % ROUND);
      idx.push(a, b, a + ROUND, b, b + ROUND, a + ROUND);
    }
  }
  const nor = new Float32Array(pos.length);
  for (let t = 0; t < idx.length; t += 3) {
    const [a, b, c] = [idx[t] * 3, idx[t + 1] * 3, idx[t + 2] * 3];
    const u = [0, 1, 2].map((k) => pos[b + k] - pos[a + k]),
      v = [0, 1, 2].map((k) => pos[c + k] - pos[a + k]);
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    for (const p of [a, b, c]) for (let k = 0; k < 3; k++) nor[p + k] += n[k];
  }
  for (let i = 0; i < nor.length; i += 3) {
    const l = Math.hypot(nor[i], nor[i + 1], nor[i + 2]) || 1;
    for (let k = 0; k < 3; k++) nor[i + k] /= l;
  }
  return { mesh: { pos: Float32Array.from(pos), nor, idx: Uint32Array.from(idx) }, source: g.over };
}
