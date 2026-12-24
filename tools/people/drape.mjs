// Hangs the clothes on the body: small steps of a cloth of threads that keep their length, pulled down by its
// weight and held off by the body. What comes out are real folds, at the places where that cloth would fold.
import { BufferAttribute, BufferGeometry, Matrix4, Vector3 } from 'three';
import { MeshBVH } from 'three-mesh-bvh';

const STEPS = 640,
  DT = 1 / 360,
  EACH = 14,
  TAKE = 0.6;

/** Moves points with the bones. `back` undoes it. */
export function carry(points, weights, bones, back = false) {
  const out = new Float32Array(points.length),
    m = new Float32Array(16),
    M = new Matrix4(),
    p = new Vector3();
  weights.forEach((w, i) => {
    m.fill(0);
    let s = 0;
    for (const [b, x] of w) {
      const e = bones.get(b).elements;
      s += x;
      for (let k = 0; k < 16; k++) m[k] += e[k] * x;
    }
    if (!s) {
      out.set(points.subarray(i * 3, i * 3 + 3), i * 3);
      return;
    }
    M.fromArray(m.map((x) => x / s));
    M.elements[3] = M.elements[7] = M.elements[11] = 0;
    M.elements[15] = 1;
    if (back) M.invert();
    p.fromArray(points, i * 3)
      .applyMatrix4(M)
      .toArray(out, i * 3);
  });
  return out;
}
export const flat = (mesh) => new Float32Array(mesh.v.flatMap((v) => [v.p.x, v.p.y, v.p.z]));

/** Lengths of the shortest way along the threads from one point to all others. */
function reachFrom(a, near, n) {
  const d = new Float64Array(n).fill(9),
    heap = [[0, a]];
  d[a] = 0;
  const up = (i) => {
    while (i) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  while (heap.length) {
    const [q, i] = heap[0],
      last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let k = 0;
      for (;;) {
        const l = 2 * k + 1,
          r = l + 1;
        let m = k;
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === k) break;
        [heap[m], heap[k]] = [heap[k], heap[m]];
        k = m;
      }
    }
    if (q > d[i]) continue;
    for (const [j, l] of near[i])
      if (q + l < d[j]) {
        d[j] = q + l;
        heap.push([d[j], j]);
        up(heap.length - 1);
      }
  }
  return d;
}

/** Bodies and lower layers that the cloth cannot pass, as one surface. */
export class Solid {
  constructor(list) {
    const pos = [],
      idx = [];
    for (const { points, faces } of list) {
      const o = pos.length / 3;
      for (const x of points) pos.push(x);
      for (const f of faces) idx.push(f[0] + o, f[1] + o, f[2] + o);
    }
    this.g = new BufferGeometry();
    this.g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    this.g.setIndex(idx);
    this.g.computeVertexNormals();
    // The tree reorders the index, so everything below reads it from the geometry.
    this.bvh = new MeshBVH(this.g, { maxLeafTris: 6 });
    this.idx = this.g.index.array;
    this.pos = this.g.attributes.position.array;
    this.nor = this.g.attributes.normal.array;
    this.hit = { point: new Vector3(), distance: 0, faceIndex: 0 };
  }
  /** The same surfaces a moment later. */
  move(list) {
    let o = 0;
    for (const { points } of list) {
      this.pos.set(points, o);
      o += points.length;
    }
    this.g.computeVertexNormals();
    this.bvh.refit();
  }
  /** Nearest point and its smooth normal, written into `out` as [px,py,pz,nx,ny,nz]; false when nothing is near. */
  near(p, reach, out, at) {
    const h = this.bvh.closestPointToPoint(p, this.hit, 0, reach);
    if (!h) return false;
    const { idx, pos, nor } = this,
      f = h.faceIndex * 3,
      a = idx[f] * 3,
      b = idx[f + 1] * 3,
      c = idx[f + 2] * 3,
      q = h.point;
    // Barycentric place on the face, for a normal without edges.
    const e0 = [pos[b] - pos[a], pos[b + 1] - pos[a + 1], pos[b + 2] - pos[a + 2]],
      e1 = [pos[c] - pos[a], pos[c + 1] - pos[a + 1], pos[c + 2] - pos[a + 2]],
      e2 = [q.x - pos[a], q.y - pos[a + 1], q.z - pos[a + 2]];
    const dot = (x, y) => x[0] * y[0] + x[1] * y[1] + x[2] * y[2],
      d00 = dot(e0, e0),
      d01 = dot(e0, e1),
      d11 = dot(e1, e1),
      d20 = dot(e2, e0),
      d21 = dot(e2, e1),
      den = d00 * d11 - d01 * d01 || 1e-12;
    const v = (d11 * d20 - d01 * d21) / den,
      w = (d00 * d21 - d01 * d20) / den,
      u = 1 - v - w;
    let nx = nor[a] * u + nor[b] * v + nor[c] * w,
      ny = nor[a + 1] * u + nor[b + 1] * v + nor[c + 1] * w,
      nz = nor[a + 2] * u + nor[b + 2] * v + nor[c + 2] * w;
    const l = Math.hypot(nx, ny, nz) || 1;
    out[at] = q.x;
    out[at + 1] = q.y;
    out[at + 2] = q.z;
    out[at + 3] = nx / l;
    out[at + 4] = ny / l;
    out[at + 5] = nz / l;
    return true;
  }
}

/**
 * `frames` tells for each stage of the way where the held points are and what the cloth lies on; the result has the cloth at each stage.
 * `start` are the points to begin from (the cut cloth carried by the bones), `rest` those of the cut cloth, whose lengths are kept.
 * `hold` per point: 1 stays where it is, between 0 and 1 is drawn back to it. `slack` lets a thread grow shorter freely.
 */
export function hang({
  start,
  rest,
  cut = null,
  faces,
  hold,
  frames,
  thick = 0.006,
  bend = 0.12,
  steps = STEPS,
  weight = 1,
  grip = 0.35,
  seed = 1,
  settle = 300,
}) {
  const n = start.length / 3,
    x = Float64Array.from(start),
    v = new Float64Array(n * 3),
    prev = new Float64Array(n * 3),
    touch = new Float64Array(n * 6),
    on = new Uint8Array(n);
  let r = seed * 9301;
  const rnd = () => (r = (r * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff - 0.5;
  // A first tiny unevenness decides where a fold may begin.
  for (let i = 0; i < n; i++) if (hold[i] < 1) for (let k = 0; k < 3; k++) x[i * 3 + k] += rnd() * 0.0016;
  const edge = new Map(),
    key = (a, b) => (a < b ? a * n + b : b * n + a);
  for (const [a, b, c] of faces)
    for (const [i, j, o] of [
      [a, b, c],
      [b, c, a],
      [c, a, b],
    ]) {
      const k = key(i, j);
      if (edge.has(k)) edge.get(k).push(o);
      else edge.set(k, [i, j, o]);
    }
  // Where the flat cut is known its lengths count, or else those of the shape it was given.
  const S = [],
    B = [],
    len = (i, j) =>
      (cut?.[i] && cut[j] ? Math.hypot(cut[i][0] - cut[j][0], cut[i][1] - cut[j][1]) : 0) ||
      Math.hypot(rest[i * 3] - rest[j * 3], rest[i * 3 + 1] - rest[j * 3 + 1], rest[i * 3 + 2] - rest[j * 3 + 2]);
  for (const e of edge.values()) {
    S.push([e[0], e[1], len(e[0], e[1])]);
    if (e.length > 3) B.push([e[2], e[3], len(e[2], e[3])]);
  }
  const mixUp = (l) => {
    for (let i = l.length - 1; i > 0; i--) {
      const j = Math.floor((rnd() + 0.5) * i);
      [l[i], l[j]] = [l[j], l[i]];
    }
    return l;
  };
  mixUp(S);
  mixUp(B);
  const si = Int32Array.from(S.flatMap((e) => [e[0], e[1]])),
    sl = Float64Array.from(S.map((e) => e[2])),
    bi = Int32Array.from(B.flatMap((e) => [e[0], e[1]])),
    bl = Float64Array.from(B.map((e) => e[2]));
  // A thread cannot reach further from where the cloth is held than its own length. This keeps long cloth from sagging like rubber.
  const near = Array.from({ length: n }, () => []);
  for (const [i, j, l] of S) {
    near[i].push([j, l]);
    near[j].push([i, l]);
  }
  const held = [];
  {
    const from = [];
    for (let i = 0; i < n; i++) if (hold[i] > 0.25) from.push(i);
    if (from.length) {
      const away = new Float64Array(n).fill(9);
      let a = from[0];
      while (held.length < 40) {
        held.push(a);
        let b = a,
          far = 0;
        for (const i of from) {
          const d = Math.hypot(rest[i * 3] - rest[a * 3], rest[i * 3 + 1] - rest[a * 3 + 1], rest[i * 3 + 2] - rest[a * 3 + 2]);
          if (d < away[i]) away[i] = d;
          if (away[i] > far) {
            far = away[i];
            b = i;
          }
        }
        if (far < 0.012) break;
        a = b;
      }
    }
  }
  const best = Array.from({ length: n }, () => []);
  for (const a of held) {
    const d = reachFrom(a, near, n);
    for (let i = 0; i < n; i++)
      if (d[i] < 9 && i !== a) {
        best[i].push([a, d[i]]);
      }
  }
  const ti = [],
    tl = [];
  best.forEach((l, i) => {
    l.sort((x, y) => x[1] - y[1]);
    for (const [a, d] of l.slice(0, 4)) {
      ti.push(i, a);
      tl.push(d);
    }
  });
  const free = Float64Array.from(hold, (h) => (h >= 1 ? 0 : 1)),
    p = new Vector3(),
    reach = 0.05;
  const pull = (idx, L, k, push) => {
    for (let e = 0, m = L.length; e < m; e++) {
      const i = idx[e * 2],
        j = idx[e * 2 + 1],
        wi = free[i],
        wj = free[j],
        w = wi + wj;
      if (!w) continue;
      const a = i * 3,
        b = j * 3,
        dx = x[a] - x[b],
        dy = x[a + 1] - x[b + 1],
        dz = x[a + 2] - x[b + 2],
        d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-9;
      const s = (((d - L[e]) / d) * (d > L[e] ? k : k * push)) / w;
      x[a] -= dx * s * wi;
      x[a + 1] -= dy * s * wi;
      x[a + 2] -= dz * s * wi;
      x[b] += dx * s * wj;
      x[b + 1] += dy * s * wj;
      x[b + 2] += dz * s * wj;
    }
  };
  let start0 = start,
    solid = null,
    seat = null;
  const out = [];
  // The first stage gets time to settle, the ones on the way a few steps each, the last time to settle again.
  const until = frames.map((_, i) => steps + (i ? i * EACH : 0) + (i && i === frames.length - 1 ? settle : 0)),
    total = until.at(-1);
  for (let t = 0, stage = -1; t < total; t++) {
    if (stage < 0 || t === until[stage]) {
      if (stage >= 0) out.push(Float32Array.from(x));
      const f = frames[++stage];
      seat = f.seat ?? null;
      if (solid) solid.move(f.under);
      else solid = new Solid(f.under);
      // The body takes the cloth along; only then is it held off and pulled down again.
      if (stage) {
        const d = f.at;
        for (let i = 0; i < n * 3; i++) x[i] += (d[i] - start0[i]) * (hold[(i / 3) | 0] >= 1 ? 1 : TAKE);
        start0 = d;
      }
    }
    const into = t - (stage ? until[stage - 1] : 0),
      long = until[stage] - (stage ? until[stage - 1] : 0),
      calm = long > 100 && into > long * 0.7 ? 0.955 : 0.985;
    for (let i = 0; i < n; i++) {
      const a = i * 3;
      prev[a] = x[a];
      prev[a + 1] = x[a + 1];
      prev[a + 2] = x[a + 2];
      if (!free[i]) continue;
      v[a + 1] -= 6 * weight * DT;
      for (let k = 0; k < 3; k++) x[a + k] += v[a + k] * DT;
    }
    pull(si, sl, 1, 0.8);
    pull(si, sl, 1, 0.8);
    pull(bi, bl, bend, 1);
    for (let e = 0; e < tl.length; e++) {
      const a = ti[e * 2] * 3,
        b = ti[e * 2 + 1] * 3;
      if (!free[a / 3]) continue;
      const dx = x[a] - x[b],
        dy = x[a + 1] - x[b + 1],
        dz = x[a + 2] - x[b + 2],
        d = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (d > tl[e]) {
        const s = (d - tl[e]) / d;
        x[a] -= dx * s;
        x[a + 1] -= dy * s;
        x[a + 2] -= dz * s;
      }
    }
    for (let i = 0; i < n; i++)
      if (hold[i] > 0 && hold[i] < 1) for (let k = 0; k < 3; k++) x[i * 3 + k] += (start0[i * 3 + k] - x[i * 3 + k]) * hold[i] * 0.3;
    const look = t % 4 === 0 || into === 0;
    for (let i = 0; i < n; i++) {
      if (!free[i]) continue;
      const a = i * 3,
        o = i * 6;
      if (look) {
        p.set(x[a], x[a + 1], x[a + 2]);
        on[i] = solid.near(p, reach, touch, o) ? 1 : 0;
      }
      if (on[i]) {
        const nx = touch[o + 3],
          ny = touch[o + 4],
          nz = touch[o + 5],
          d = (x[a] - touch[o]) * nx + (x[a + 1] - touch[o + 1]) * ny + (x[a + 2] - touch[o + 2]) * nz;
        if (d < thick) {
          const s = Math.min(thick - d, 0.02);
          x[a] += nx * s;
          x[a + 1] += ny * s;
          x[a + 2] += nz * s;
          // Cloth clings a little to what it lies on.
          const mx = x[a] - prev[a],
            my = x[a + 1] - prev[a + 1],
            mz = x[a + 2] - prev[a + 2],
            q = mx * nx + my * ny + mz * nz;
          x[a] -= (mx - q * nx) * grip;
          x[a + 1] -= (my - q * ny) * grip;
          x[a + 2] -= (mz - q * nz) * grip;
        }
      }
      if (seat && Math.abs(x[a]) < seat.x && x[a + 2] > seat.back && x[a + 2] < seat.front && x[a + 1] < seat.y) {
        const up = seat.y - x[a + 1],
          out = seat.front - x[a + 2];
        if (up < out || up < 0.03) x[a + 1] = seat.y;
        else x[a + 2] = seat.front;
      }
      if (x[a + 1] < 0.006) x[a + 1] = 0.006;
    }
    for (let i = 0; i < n * 3; i++) {
      let s = ((x[i] - prev[i]) / DT) * calm;
      if (s > 3) s = 3;
      else if (s < -3) s = -3;
      v[i] = s;
    }
  }
  out.push(Float32Array.from(x));
  return out;
}
