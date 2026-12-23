// Small mesh kit for dressing a figure: cut, thicken, smooth, loft and drape, with weights and shapes carried along.
import { Vector3 } from 'three';

export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

const mixW = (a, b, t) => { const m = new Map(); for (const [k, w] of a) m.set(k, w * (1 - t)); for (const [k, w] of b) m.set(k, (m.get(k) ?? 0) + w * t); return m; };

/** v: {p, w: Map(bone,weight), m: {shape: Vector3}, c: [r,g,b], u: [a,b] place on the part's own picture, 0..1} */
export const vert = (p, w, m = {}, c = null, u = null) => ({ p, w, m, c, u });
const mixV = (a, b, t) => vert(a.p.clone().lerp(b.p, t), mixW(a.w, b.w, t),
  Object.fromEntries([...new Set([...Object.keys(a.m), ...Object.keys(b.m)])].map((k) => [k, (a.m[k] ?? new Vector3()).clone().lerp(b.m[k] ?? new Vector3(), t)])), a.c && b.c ? a.c.map((x, i) => lerp(x, b.c[i], t)) : a.c, a.u && b.u ? a.u.map((x, i) => lerp(x, b.u[i], t)) : a.u);

export class Mesh {
  constructor(v = [], f = []) { this.v = v; this.f = f; }
  normals() {
    const n = this.v.map(() => new Vector3()), e1 = new Vector3(), e2 = new Vector3();
    for (const [a, b, c] of this.f) {
      e1.subVectors(this.v[b].p, this.v[a].p); e2.subVectors(this.v[c].p, this.v[a].p); e1.cross(e2);
      n[a].add(e1); n[b].add(e1); n[c].add(e1);
    }
    return n.map((x) => x.normalize());
  }
  neighbours() {
    const n = this.v.map(() => new Set());
    for (const [a, b, c] of this.f) { n[a].add(b).add(c); n[b].add(a).add(c); n[c].add(a).add(b); }
    return n;
  }
  /** Keeps the side where field(vertex) > 0 and cuts triangles exactly along the line. */
  clip(field) {
    const d = this.v.map((v) => field(v.p, v)), v = [], map = new Map(), cut = new Map(), f = [];
    const keep = (i) => { if (!map.has(i)) { map.set(i, v.length); v.push(this.v[i]); } return map.get(i); };
    const edge = (i, j) => { const k = i < j ? `${i},${j}` : `${j},${i}`; if (!cut.has(k)) { cut.set(k, v.length); v.push(mixV(this.v[i], this.v[j], d[i] / (d[i] - d[j]))); } return cut.get(k); };
    for (const t of this.f) {
      const poly = [];
      for (let k = 0; k < 3; k++) {
        const i = t[k], j = t[(k + 1) % 3];
        if (d[i] > 0) poly.push(keep(i));
        if (d[i] > 0 !== d[j] > 0) poly.push(edge(i, j));
      }
      for (let k = 2; k < poly.length; k++) f.push([poly[0], poly[k - 1], poly[k]]);
    }
    return new Mesh(v, f);
  }
  /** Moves every vertex along its normal. */
  inflate(amount) {
    const n = this.normals();
    this.v = this.v.map((v, i) => ({ ...v, p: v.p.clone().addScaledVector(n[i], typeof amount === 'function' ? amount(v.p, v, n[i]) : amount) }));
    return this;
  }
  relax(times, k = 0.5, hold = () => 0) {
    const nb = this.neighbours();
    for (let t = 0; t < times; t++) {
      const p = this.v.map((v, i) => { const a = new Vector3(); for (const j of nb[i]) a.add(this.v[j].p); return nb[i].size ? v.p.clone().lerp(a.multiplyScalar(1 / nb[i].size), k * (1 - hold(v.p, v))) : v.p; });
      this.v = this.v.map((v, i) => ({ ...v, p: p[i] }));
    }
    return this;
  }
  /** Every triangle becomes four; rounded afterwards with relax. */
  split() {
    const v = [...this.v], cut = new Map(), f = [];
    const mid = (i, j) => { const k = i < j ? `${i},${j}` : `${j},${i}`; if (!cut.has(k)) { cut.set(k, v.length); v.push(mixV(this.v[i], this.v[j], 0.5)); } return cut.get(k); };
    for (const [a, b, c] of this.f) { const x = mid(a, b), y = mid(b, c), z = mid(c, a); f.push([a, x, z], [x, b, y], [z, y, c], [x, y, z]); }
    return new Mesh(v, f);
  }
  map(fn) { this.v = this.v.map((v, i) => ({ ...v, ...fn(v, i) })); return this; }
  paint(fn) { return this.map((v) => ({ c: typeof fn === 'function' ? fn(v.p, v) : fn })); }
  flip() { this.f = this.f.map(([a, b, c]) => [a, c, b]); return this; }
  add(o) { const n = this.v.length; this.v = [...this.v, ...o.v]; this.f = [...this.f, ...o.f.map((t) => t.map((i) => i + n))]; return this; }
  drop(hidden) { this.f = this.f.filter((t) => !t.every((i) => hidden(this.v[i].p, this.v[i]))); return this.compact(); }
  compact() {
    const m = new Map(), v = [];
    this.f = this.f.map((t) => t.map((i) => { if (!m.has(i)) { m.set(i, v.length); v.push(this.v[i]); } return m.get(i); }));
    this.v = v; return this;
  }
}

/** Nearest vertex lookup on a coarse grid. */
export class Near {
  constructor(mesh, cell = 0.03) {
    this.mesh = mesh; this.n = mesh.normals(); this.cell = cell; this.g = new Map();
    mesh.v.forEach((v, i) => { const k = this.key(v.p); (this.g.get(k) ?? this.g.set(k, []).get(k)).push(i); });
  }
  key(p) { return `${Math.floor(p.x / this.cell)},${Math.floor(p.y / this.cell)},${Math.floor(p.z / this.cell)}`; }
  find(p) {
    const c = [p.x, p.y, p.z].map((x) => Math.floor(x / this.cell));
    let best = -1, d = Infinity;
    for (let r = 1; r < 12; r++) {
      for (let x = -r; x <= r; x++) for (let y = -r; y <= r; y++) for (let z = -r; z <= r; z++) {
        if (r > 1 && Math.max(Math.abs(x), Math.abs(y), Math.abs(z)) < r) continue;
        for (const i of this.g.get(`${c[0] + x},${c[1] + y},${c[2] + z}`) ?? []) { const e = this.mesh.v[i].p.distanceToSquared(p); if (e < d) { d = e; best = i; } }
      }
      if (best >= 0 && Math.sqrt(d) < r * this.cell) break;
    }
    return { i: best, v: this.mesh.v[best], n: this.n[best], d: Math.sqrt(d) };
  }
  /** How far p is outside the surface, measured along the nearest normal. */
  outside(p) { const h = this.find(p); return { h, s: p.clone().sub(h.v.p).dot(h.n) }; }
}

/** A grid of points as a surface. */
export function sheet(rows, wrap = false) {
  const m = rows.length, n = rows[0].length, v = rows.flat(), f = [];
  for (let i = 0; i < m - 1; i++) for (let j = 0; j < n - (wrap ? 0 : 1); j++) {
    const a = i * n + j, b = i * n + ((j + 1) % n), c = a + n, d = b + n;
    f.push([a, c, b], [b, c, d]);
  }
  return new Mesh(v, f);
}
export const spline = (pts, t) => {
  const n = pts.length - 1, x = Math.min(n - 1e-6, Math.max(0, t * n)), i = Math.floor(x), u = x - i;
  const at = (k) => pts[Math.min(n, Math.max(0, k))];
  const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
  return a.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3));
};
