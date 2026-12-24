// Dresses the figure: hangs each layer on what is under it, standing and sitting, and lays the flat cloth's own measure on it.
import { Vector3 } from 'three';
import { Mesh, clamp01, smooth } from './mesh.mjs';
import { Solid, carry, flat, hang } from './drape.mjs';
import { posed } from './pose.mjs';

/** In which order the layers go on, and how each cloth behaves. */
const LAYERS = {
  pants: { thick: 0.005, bend: 0.16 },
  cloth: { thick: 0.0065, bend: 0.12 },
  scarf: { thick: 0.0075, bend: 0.06 },
  coat: { thick: 0.009, bend: 0.3 },
};
const at = (points, i) => new Vector3(points[i * 3], points[i * 3 + 1], points[i * 3 + 2]);

/** Runs every hem and edge in a clean line again, as a sewn hem would. */
function trim(m, points) {
  const same = new Map(),
    id = m.v.map((v) => {
      const k = `${v.k ?? ''}${v.o.x.toFixed(5)},${v.o.y.toFixed(5)},${v.o.z.toFixed(5)}`;
      if (!same.has(k)) same.set(k, same.size);
      return same.get(k);
    });
  const edges = new Map();
  for (const t of m.f)
    for (let i = 0; i < 3; i++) {
      const a = id[t[i]],
        b = id[t[(i + 1) % 3]];
      if (a === b) continue;
      const k = a < b ? `${a},${b}` : `${b},${a}`;
      edges.set(k, (edges.get(k) ?? 0) + 1);
    }
  const next = new Map(),
    link = (a, b) => {
      if (!next.has(a)) next.set(a, []);
      next.get(a).push(b);
    };
  for (const [k, n] of edges)
    if (n === 1) {
      const [a, b] = k.split(',').map(Number);
      link(a, b);
      link(b, a);
    }
  const at3 = new Map();
  id.forEach((a, i) => {
    if (next.has(a) && !at3.has(a)) at3.set(a, at(points, i));
  });
  for (let q = 0; q < 14; q++) {
    const was = new Map([...at3].map(([a, p]) => [a, p.clone()])),
      g = q % 2 ? -0.42 : 0.5;
    for (const [a, p] of at3) {
      const n = next.get(a);
      if (n.length !== 2) continue;
      const mid = was.get(n[0]).clone().add(was.get(n[1])).multiplyScalar(0.5);
      p.addScaledVector(mid.sub(was.get(a)), g);
    }
  }
  id.forEach((a, i) => {
    const p = at3.get(a);
    if (p) {
      points[i * 3] = p.x;
      points[i * 3 + 1] = p.y;
      points[i * 3 + 2] = p.z;
    }
  });
}

/** Irons small crumples out of a hung cloth and keeps the large folds; it still lies on what is under it. */
function iron(m, points, under, thick, times) {
  const nb = m.neighbours(),
    solid = new Solid(under),
    hit = new Float64Array(6),
    p = new Vector3(),
    rim = new Set(m.rims().flat());
  for (let q = 0; q < times; q++) {
    const was = Float32Array.from(points);
    m.v.forEach((v, i) => {
      if ((v.h ?? 0) >= 1 || rim.has(i) || !nb[i].size) return;
      for (let k = 0; k < 3; k++) {
        let s = 0;
        for (const j of nb[i]) s += was[j * 3 + k];
        points[i * 3 + k] += (s / nb[i].size - was[i * 3 + k]) * 0.6;
      }
    });
    m.v.forEach((v, i) => {
      if ((v.h ?? 0) >= 1) return;
      const a = i * 3;
      p.fromArray(points, a);
      if (!solid.near(p, 0.04, hit, 0)) return;
      const d = (p.x - hit[0]) * hit[3] + (p.y - hit[1]) * hit[4] + (p.z - hit[2]) * hit[5];
      if (d < thick) for (let k = 0; k < 3; k++) points[a + k] += hit[3 + k] * (thick - d);
    });
  }
}

/**
 * Settles all layers. Afterwards every cloth vertex stands where the hanging cloth would be if the body went back to its
 * resting stance, and carries in `m.sit` the way from there to the folds of sitting.
 */
export async function dress(parts, kit, BONES, ends) {
  const { J, body } = kit,
    H = kit.H / 1.6;
  // From standing to sitting in small steps, so that the front of a kameez comes to lie on the lap by itself.
  const N = 26,
    shares = Array.from({ length: N + 1 }, (_, i) => smooth(0, 1, i / N)),
    way = await posed(BONES, J, ends, 'stand', 'sit', shares);
  // Hands lie on the clothes, not under them.
  const palm = body.v.map((v) => {
      let a = 0;
      for (const [b, x] of v.w) if (/^(hand|dig)/.test(b)) a += x;
      return a > 0.5;
    }),
    solid = body.f.filter((t) => !t.some((i) => palm[i]));
  const wb = body.v.map((v) => v.w),
    bare = flat(body),
    under = way.map((bones) => [{ points: carry(bare, wb, bones), faces: solid }]);
  // What one sits on begins just under the thighs.
  let low = Infinity;
  const s = under[N][0].points;
  body.v.forEach((v, i) => {
    if ((v.w.get('thighL') ?? 0) + (v.w.get('thighR') ?? 0) + (v.w.get('hips') ?? 0) > 0.6 && Math.abs(s[i * 3 + 2]) < 0.12)
      low = Math.min(low, s[i * 3 + 1]);
  });
  const seat = { x: 0.6, back: -0.4, front: 0.2 * H, y: low + 0.004 };
  const done = [];
  for (const [name, how] of Object.entries(LAYERS)) {
    const part = parts[name];
    if (!part) continue;
    // A veil lies on hair and bun as well.
    if (name === 'scarf' && parts.hair) {
      const h = parts.hair.mesh,
        hw = h.v.map((v) => v.w),
        hp = flat(h),
        hf = h.f.filter((t) => !t.some((i) => h.v[i].n));
      way.forEach((bones, i) => under[i].push({ points: carry(hp, hw, bones), faces: hf }));
    }
    const m = part.mesh,
      w = m.v.map((v) => v.w),
      rest = flat(m),
      hold = m.v.map((v) => Math.max(v.h ?? 0, part.how?.keep ?? 0));
    m.v.forEach((v) => {
      v.o = v.p.clone();
    });
    const frames = way.map((bones, i) => ({ at: carry(rest, w, bones), under: under[i], seat: i > N * 0.8 ? seat : null }));
    const all = hang({
      start: frames[0].at,
      rest,
      cut: m.v.map((v) => v.a),
      faces: m.f,
      hold,
      frames,
      ...how,
      ...part.how,
      seed: name.length,
    });
    if (part.how?.iron) for (const i of [0, N]) iron(m, all[i], under[i], (part.how.thick ?? how.thick) * 0.9, part.how.iron);
    all.forEach((points, i) => under[i].push({ points, faces: m.f }));
    done.push({ m, w, first: all[0], last: all[N], tuck: part.tuck });
  }
  for (const { m, w, first, last, tuck } of done) {
    for (const points of [first, last]) trim(m, points);
    // What a longer garment covers steps back a little, so nothing shows through when the body moves.
    if (tuck)
      for (const points of [first, last]) {
        const n = new Mesh(
          m.v.map((v, i) => ({ ...v, p: at(points, i) })),
          m.f,
        ).normals();
        m.v.forEach((v, i) => {
          const k = 0.015 * H * smooth(tuck, tuck + 0.06, v.o.y);
          points[i * 3] -= n[i].x * k;
          points[i * 3 + 1] -= n[i].y * k;
          points[i * 3 + 2] -= n[i].z * k;
        });
      }
    const a = carry(first, w, way[0], true),
      b = carry(last, w, way[N], true);
    m.map((v, i) => ({ p: at(a, i), m: { ...v.m, sit: at(b, i).sub(at(a, i)) } }));
  }
}

/** Lays the measure of the flat cloth on a garment, in metres, and cuts it open where two pieces are sewn together. */
export function measure(m, kit, kind) {
  // The way round is a whole number of repeats, so print and checks meet at the side where they begin.
  const step = { check: 0.094, block: 0.058, jamdani: 0.082, stripe: 0.019 }[kind] ?? 0.05,
    round = (r) => (Math.max(1, Math.round((r * Math.PI * 2) / step)) * step) / (Math.PI * 2);
  const { J } = kit,
    H = kit.H / 1.6,
    turn = (x, z, r) => [Math.atan2(x, z) * r, r * Math.PI * 2];
  const armOf = (v) => {
    let l = 0,
      r = 0;
    for (const [b, w] of v.w)
      if (/^(arm|fore|hand)/.test(b)) {
        if (b.endsWith('L')) l += w;
        else r += w;
      }
    return l > 0.5 ? 'L' : r > 0.5 ? 'R' : '';
  };
  const arm = Object.fromEntries(
    ['L', 'R'].map((s) => {
      const a = J[`arm${s}`],
        d = J[`fore${s}`].clone().sub(a).normalize(),
        x = new Vector3(0, 0, 1).cross(d).normalize();
      return [s, { a, d, x, y: d.clone().cross(x) }];
    }),
  );
  const place = (v, region) => {
    const p = v.o ?? v.p;
    if (region === 'L' || region === 'R') {
      const { a, d, x, y } = arm[region],
        q = p.clone().sub(a);
      return [...turn(q.dot(x), q.dot(y), round(0.055)), q.dot(d)];
    }
    if (region === 'l' || region === 'r') {
      const c = J[region === 'l' ? 'thighL' : 'thighR'],
        e = J[region === 'l' ? 'footL' : 'footR'],
        t = clamp01((c.y - p.y) / (c.y - e.y));
      return [...turn(p.x - c.x - (e.x - c.x) * t, p.z - c.z - (e.z - c.z) * t, round(0.085)), p.y];
    }
    return [...turn(p.x, p.z - J.belly.z, round(v.k === 'tube' ? 0.195 : 0.165)), p.y];
  };
  const v = [],
    f = [],
    made = new Map();
  for (const t of m.f) {
    const c = t.map((i) => m.v[i]),
      k = c[0].k;
    let region = '';
    if (k === 'top') {
      const r = c.map(armOf);
      region = r.filter((x) => x === 'L').length > 1 ? 'L' : r.filter((x) => x === 'R').length > 1 ? 'R' : '';
    }
    if (k === 'legs') region = c[0].p.x + c[1].p.x + c[2].p.x > 0 ? 'l' : 'r';
    let first = null;
    f.push(
      t.map((i, n) => {
        let a = m.v[i].a ?? m.v[i].b;
        if (!a && k) {
          const [x, full, y] = place(m.v[i], region);
          let q = x;
          if (first === null) first = x;
          else {
            while (q - first > full / 2) q -= full;
            while (first - q > full / 2) q += full;
          }
          a = [q, y];
        }
        const key = a ? `${i},${region},${Math.round(a[0] * 100)}` : `${i}`;
        if (!made.has(key)) {
          made.set(key, v.length);
          v.push({ ...m.v[i], a, i, q: region === 'L' || region === 'R' ? (m.v[i].q ?? 0) * 0.75 : m.v[i].q });
        }
        return made.get(key);
      }),
    );
  }
  return new Mesh(v, f);
}
