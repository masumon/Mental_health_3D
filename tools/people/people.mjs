// Who appears in the lessons, and what they wear. Everything here is drawn for this project over a CC0 body shape.
const SKIN = { warm: '#a27a62', deep: '#8a6853', light: '#b8937c' };

/** Skin with a little life in it: warmer cheeks, nose, ears and knuckles. */
function skinTone(k, hex, stubble = 0) {
  const { J, rgb, mix3, smooth, H } = k,
    base = rgb(hex),
    blush = rgb('#a9584a'),
    shadow = rgb('#3a3430'),
    s = H / 1.6;
  const at = (p, x, y, z, r) => {
    const d = Math.hypot((Math.abs(p.x) - x * s) / r[0], (p.y - (J.eyeL.y + y * s)) / r[1], (p.z - (J.eyeL.z + z * s)) / r[2]);
    return smooth(1, 0.2, d);
  };
  return (p, v) => {
    let c = base;
    if ((v.w.get('head') ?? 0) > 0.3) {
      c = mix3(c, blush, 0.2 * at(p, 0.036, -0.03, 0.005, [0.036, 0.034, 0.06]));
      c = mix3(c, blush, 0.16 * at(p, 0, -0.034, 0.045, [0.02, 0.02, 0.034]));
    }
    if (stubble && (v.w.get('head') ?? 0) > 0.3) {
      // A shaved beard: the shade under the skin on lip, chin and jaw.
      const x = Math.abs(p.x) / s,
        y = (p.y - J.eyeL.y) / s,
        z = (p.z - J.eyeL.z) / s;
      const jaw = smooth(0, 0.016, -0.05 + 0.75 * Math.max(0, x - 0.028) - y) * smooth(-0.092, -0.07, z) * smooth(-0.155, -0.125, y),
        mouth = smooth(0.7, 1.15, Math.hypot(x / 0.024, (y + 0.0665) / 0.0115));
      c = mix3(c, shadow, stubble * jaw * mouth);
    }
    let d = 0;
    for (const [b, w] of v.w) if (b.startsWith('dig')) d += w;
    if (d > 0.5) c = mix3(c, blush, 0.12);
    return c;
  };
}
const ringNeck =
  (k, front, side, dy = 0) =>
  (p) => {
    const z = p.z - k.J.neck.z,
      a = Math.hypot(p.x / side, z > 0 ? z / front : z / (side * 0.95));
    return (Math.max(a, 0) - 1 + Math.max(0, (k.J.neck.y + dy - p.y) * 7)) * side;
  };
const skinPart = (k, tone, hidden, stubble) => ({
  mesh: k.body.drop((p, v) => hidden(p, v) || !Number.isFinite(p.x)).paint(skinTone(k, tone, stubble)),
});

/** Where a sleeve, hem or neck ends: metres to the nearest trimmed edge, for borders. */
const arms = (k) => k.J.armL.distanceTo(k.J.foreL);
/**
 * Everything worn on the trunk: sleeves, neck and a body that is cut once and hangs on below the waist as far as `hem`.
 * `ease` is the room between body and cloth; `slit` opens the sides from the hip down.
 */
function top(k, { sleeve = 1.5, hem, off = 0.013, neck, arm = 0.012, body = 0.012, relax = 6, flare = 0.03, slit = null, shoulder = 0 }) {
  const { smooth, J, waist } = k,
    cut = Math.max(hem, waist + 0.02),
    long = arms(k);
  // Cut on a finer cloth, so neck, sleeves and hem run in clean curves.
  const m = k.tights
    .clip((p, v) => (p.y < cut - 0.06 ? -1 : 1))
    .split()
    .relax(2)
    .clip((p, v) => Math.min((p.y - cut) * 4, (sleeve - k.sleeve(p, v)) * 0.2, neck(p)))
    .relax(relax, 0.5, (p, v) => smooth(1.2, 1.7, k.sleeve(p, v)))
    .inflate((p, v) => {
      const u = k.sleeve(p, v);
      return off + (u > 0 ? arm * smooth(0, 0.5, u) * (1 + 0.5 * smooth(0.3, 1.2, u)) : body * smooth(J.chest.y + 0.05, waist + 0.05, p.y));
    })
    .relax(1, 0.4);
  if (hem < cut) k.skirt(m, cut, { bottom: hem, flare, slit });
  return m.map((v) => {
    const u = k.sleeve(v.p, v),
      n = neck(v.p);
    return {
      k: 'top',
      q: 1,
      e: Math.min(Math.max(0, v.p.y - hem), u > 0 ? Math.max(0, (sleeve - u) * long) : 9, Math.max(0, n) * 2.2 + 0.001),
      h: Math.max(shoulder * smooth(0.02, 0, n), 0),
    };
  });
}
const trousers = (k, { off = 0.02, end, cuff = 0, from = k.waist + 0.02 }) =>
  k.tights
    .clip((p, v) => (k.limb(v) ? -1 : Math.min(from - p.y, p.y - end)))
    .split()
    .relax(5)
    .inflate((p) => off * k.smooth(from, from - 0.12, p.y) + 0.006 + cuff * k.smooth(k.knee + 0.1, k.ankle, p.y))
    .map((v) => ({ k: 'legs', q: 1, e: v.p.y - end, h: k.smooth(from - 0.05, from - 0.01, v.p.y) }));

/** Hair as a soft cap with a rounded hairline, sideburns, and combed strands in its colour. */
function cap(
  k,
  { hex, lift = 0.012, line = 0.06, temple = 0.05, burn = 0.012, back = 0.085, quiff = 0, part = 0, tip = '#3a2a22', short = false },
) {
  const { J, rgb, mix3, smooth, clamp01, H } = k,
    s = H / 1.6,
    e = J.eyeL,
    dark = rgb(hex),
    light = rgb(tip);
  const field = (p) => {
    const z = (e.z - p.z) / s,
      x = Math.abs(p.x) / s,
      y = (p.y - e.y) / s; // z grows towards the back of the head
    // Across the forehead, down past the temple, along the ear and round to the nape.
    const front = line + 0.004 * Math.cos((p.x / s) * 60) - 0.18 * Math.max(0, x - 0.03);
    if (y < 0.008 && z < 0.094 && ((x > 0.0725 && z > 0.052) || (x > 0.068 && z > 0.062))) return -0.05; // the ear stays free
    const edge =
      z < 0.03
        ? front
        : z < temple
          ? front + (0.03 - front) * smooth(0.03, temple, z)
          : z < 0.072
            ? 0.03 + (-burn - 0.03) * smooth(temple, temple + 0.008, z)
            : z < 0.1
              ? 0.018 + (-back - 0.018) * smooth(0.09, 0.1, z)
              : -back;
    return y - edge;
  };
  // Round the ear the hair ends abruptly, so the skin under it stays, or one could look into the head.
  k.byEar = (p) => {
    const z = (e.z - p.z) / s,
      x = Math.abs(p.x) / s,
      y = (p.y - e.y) / s;
    return y < 0.05 && z > 0.02 && z < 0.14 && x > 0.045;
  };
  k.scalp = field;
  k.scalpTone = mix3(dark, rgb('#6b4a3a'), 0.25);
  // Strands run from the hairline to the back of the head. Their number tells the phone where to cut single hairs.
  // Long hair is parted in the middle; the phone draws the parting where this number is smallest, so short hair keeps clear of it.
  const strand = (p) => {
    const x = Math.abs(p.x / s - part * smooth(0.02, 0.07, (p.y - e.y) / s)),
      y = (p.y - e.y) / s - 0.0,
      z = (e.z - p.z) / s;
    return Math.max(short ? 0.03 : 0, clamp01(Math.atan2(x + 0.004, y + 0.02 - z * 0.12) / Math.PI));
  };
  const scalp = k.body.clip((p, v) => ((v.w.get('head') ?? 0) + (v.w.get('neck') ?? 0) < 0.6 ? -1 : field(p) + 0.001)).split();
  const scalpNear = k.body.clip((p, v) => ((v.w.get('head') ?? 0) < 0.6 ? -1 : field(p) + 0.012)).split();
  const near = new k.Near(new k.Mesh(scalp.v, scalp.f), 0.02);
  const shell = scalp
    .relax(5, 0.5, (p) => smooth(0.014, 0, field(p)))
    .inflate((p) => {
      const f = field(p),
        z = (e.z - p.z) / s,
        y = (p.y - e.y) / s,
        crown = smooth(0.05, 0.1, y);
      const comb = (Math.sin(strand(p) * 95) * 0.0013 + Math.sin(strand(p) * 41 + z * 20) * 0.0012) * smooth(0.004, 0.03, f);
      const tuft = short
        ? (0.5 * Math.sin((p.x / s) * 95 + z * 60) + 0.5 * Math.sin((p.x / s) * 43 - z * 88 + 1)) * 0.0045 * crown * smooth(0.006, 0.03, f)
        : 0;
      return (
        tuft * s +
        s *
          (0.0008 +
            lift * (short ? 0.16 + 0.84 * crown : 0.45 + 0.55 * crown) * smooth(0, 0.045, f) +
            quiff * crown * smooth(0.09, 0.02, z) * smooth(0, 0.02, f) +
            comb -
            (short ? 0 : 0.0075 * Math.exp(-((p.x / s / 0.008) ** 2)) * smooth(0.04, 0.06, y) * smooth(0.13, 0.09, z)))
      );
    })
    .map((v) => {
      const { h, s: d } = near.outside(v.p),
        least = 0.0012 + 0.0035 * smooth(0.002, 0.02, field(v.p));
      return d < least ? { p: v.p.clone().addScaledVector(h.n, least - d) } : {};
    })
    .map((v) => ({ u: [strand(v.p), 0.51 + 0.49 * clamp01((field(v.p) + 0.001) / 0.02)] }))
    .paint((p) => {
      const f = clamp01(field(p) / 0.03),
        n = Math.sin(strand(p) * 300) * 0.6 + Math.sin(p.x * 90 + p.y * 120) * 0.4;
      return mix3(dark, light, 0.2 + 0.28 * n * f);
    });
  const Y = (p) => (p.y - e.y) / s,
    Z = (p) => (e.z - p.z) / s,
    V = k.Vector3,
    front = (p) => smooth(0.05, 0.0, Z(p)) * smooth(0.02, 0.05, Y(p));
  // Short hair falls from the crown forward and to the side and is brushed up at the forehead; long hair is drawn back to the knot.
  const knot = new V(0, e.y + 0.025 * s, e.z - 0.185 * s);
  const flow = short
    ? (p) => {
        const down = smooth(0.075, 0.02, Y(p)) * smooth(0.02, 0.05, Z(p)),
          x = p.x / s - part;
        return new V(
          Math.sign(x || 1) * (0.35 + 0.3 * smooth(0.0, 0.05, Math.abs(x))) * (1 - down) + 0.25 * front(p),
          -1.6 * down + 0.6 * front(p),
          -1 + 0.55 * down,
        );
      }
    : (p) => {
        const x = p.x / s,
          to = knot
            .clone()
            .sub(p)
            .setY((knot.y - p.y) * 0.8)
            .normalize(),
          top = smooth(0.045, 0.085, Y(p)) * smooth(0.14, 0.07, Z(p)) * smooth(0.075, 0.02, Math.abs(x));
        return to.add(new V(Math.sign(x || 1) * 1.25 * top, -0.25 * top, 0)).normalize();
      };
  // No lock lies across the parting.
  const apart = (p) =>
    short ? 1 : smooth(0.003, 0.007, Math.abs(p.x) / s + 0.02 * smooth(0.05, 0.03, Y(p)) + 0.02 * smooth(0.1, 0.14, Z(p)));
  // Hair is combed past the ear, never over it.
  const keep = (p) => !(Math.abs(p.x) / s > (short ? 0.064 : 0.055) && field(p) < (short ? -0.007 : -0.001));
  const edge = (p) => smooth(0.02, 0.0, field(p));
  const fringe = locks(
    k,
    shell,
    short
      ? {
          keep,
          n: 1000,
          wide: 0.0056,
          seed: 11,
          thin: (p) => 1 - 0.45 * edge(p),
          swerve: 0.45,
          flow,
          dense: (p) => 0.35 + 0.65 * smooth(0.0, 0.05, Y(p)) + 1.6 * edge(p) * smooth(0.0, 0.03, Y(p)),
          len: (p) => 0.011 + 0.03 * smooth(0.02, 0.09, Y(p)) + 0.012 * front(p),
          lift: (p, t) => (0.0012 + 0.0065 * smooth(0.03, 0.09, Y(p)) + quiff * 0.22 * front(p)) * t * (1.6 - 0.8 * t),
          tone: (p, r) => mix3(dark, light, 0.12 + 0.5 * r),
        }
      : {
          keep,
          n: 860,
          wide: 0.0056,
          seed: 5,
          swerve: 0.07,
          flow,
          steps: 6,
          thin: (p) => 1 - 0.55 * edge(p),
          dense: (p) => (0.5 + 2.4 * edge(p) * smooth(-0.04, 0.0, Y(p))) * apart(p),
          len: (p) => 0.085 + 0.05 * smooth(0.0, 0.06, Y(p)),
          lift: (p, t) => 0.0011 * Math.sin(Math.PI * Math.min(1, t * 1.1)) + 0.0006,
          tone: (p, r) => mix3(dark, light, 0.12 + 0.55 * r),
        },
  );
  // Fine short hairs at the very beginning of the hair, on bare skin.
  const down = locks(k, scalpNear, {
    keep,
    n: short ? 300 : 420,
    wide: 0.0055,
    seed: 3,
    swerve: 0.5,
    steps: 2,
    flow,
    dense: (p) => (Math.abs(field(p)) < 0.007 && Y(p) > (short ? 0.014 : -0.03) && !(Math.abs(p.x) / s > 0.066 && Z(p) > 0.055) ? 1 : 0),
    len: () => (short ? 0.013 : 0.02),
    lift: (p, t) => 0.0014 * t,
    tone: (p, r) => mix3(dark, light, 0.25 * r),
  });
  return k
    .lighten(shell, 0.5, (p) => field(p) < 0.004 || (!short && Math.abs(p.x) < 0.0006 && Y(p) > 0.04))
    .map(() => ({ m: {} }))
    .add(fringe)
    .add(down);
}
/**
 * Single locks laid on a surface: each walks over it the way the hair is combed, stands off a little and ends in loose tips.
 * They break up the outline of cap and beard, and the skin shows between them where the hair begins.
 */
function locks(
  k,
  on,
  {
    n,
    len,
    wide = 0.008,
    lift,
    flow,
    dense = () => 1,
    tone,
    seed = 7,
    swerve = 0.3,
    steps = 3,
    thin = () => 1,
    shapes = false,
    keep = () => true,
  },
) {
  const { Vector3, vert, Mesh, lerp, H } = k,
    s = H / 1.6,
    near = new k.Near(on, 0.012),
    v = [],
    f = [];
  let r = seed * 7919;
  const rnd = () => (r = (r * 48271) % 2147483647) / 2147483647;
  let sum = 0;
  const e1 = new Vector3(),
    e2 = new Vector3(),
    upTo = on.f.map(([a, b, c]) => {
      const p = on.v[a].p;
      e1.subVectors(on.v[b].p, p);
      e2.subVectors(on.v[c].p, p);
      sum += e1.cross(e2).length() * dense(p);
      return sum;
    });
  for (let q = 0; q < n; q++) {
    const x = rnd() * sum;
    let lo = 0,
      hi = upTo.length - 1;
    while (lo < hi) {
      const m = (lo + hi) >> 1;
      if (upTo[m] < x) lo = m + 1;
      else hi = m;
    }
    const [a, b, c] = on.f[lo];
    let u = rnd(),
      w = rnd();
    if (u + w > 1) {
      u = 1 - u;
      w = 1 - w;
    }
    const p = on.v[a].p
        .clone()
        .multiplyScalar(1 - u - w)
        .addScaledVector(on.v[b].p, u)
        .addScaledVector(on.v[c].p, w),
      from = p.clone(),
      L = len(from) * (0.7 + 0.6 * rnd()) * s,
      W = wide * thin(from) * (0.7 + 0.6 * rnd()) * s,
      turn = (rnd() - 0.5) * 2 * swerve,
      x0 = 0.02 + rnd() * 0.95,
      up = 0.6 + 0.8 * rnd(),
      shade = tone(from, rnd());
    const d = new Vector3(),
      side = new Vector3(),
      base = v.length;
    let good = true;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      if (i) p.addScaledVector(d, L / steps);
      const h = near.find(p),
        g = h.n;
      p.addScaledVector(g, -p.clone().sub(h.v.p).dot(g));
      if (i && !keep(p)) good = false;
      d.copy(flow(p));
      d.addScaledVector(g, -d.dot(g)).normalize();
      side.crossVectors(g, d);
      d.addScaledVector(side, turn).normalize();
      side.crossVectors(g, d).normalize();
      const at = p.clone().addScaledVector(g, s * (0.0006 + lift(from, t) * up)),
        half = W * 0.5 * (1 - 0.6 * t * t),
        e = t < 0.45 ? 0.04 + 0.96 * Math.min(1, t * 4.2) : 1 - ((t - 0.45) / 0.55) * 0.96;
      for (const j of [-1, 1])
        v.push({
          ...vert(at.clone().addScaledVector(side, half * j), h.v.w, shapes ? h.v.m : {}, shade, [
            x0 + (j * W * 0.36) / s,
            0.51 + 0.49 * e,
          ]),
          n: g
            .clone()
            .addScaledVector(side, j * 0.42)
            .addScaledVector(d, -0.12)
            .normalize(),
        });
    }
    if (!good) {
      v.length = base;
      continue;
    }
    for (let i = 0; i < steps; i++) {
      const o = base + i * 2;
      f.push([o, o + 2, o + 1], [o + 1, o + 2, o + 3]);
    }
  }
  return new Mesh(v, f);
}

/** A tapering rope of hair, for a braid or a low bun. */
function rope(k, pts, r, hex, bones, { twist = 0, tip = '#3a2a22' } = {}) {
  const { Vector3, spline, vert, sheet, rgb, mix3, H } = k,
    s = H / 1.6,
    n = 34,
    m = 12,
    P = pts.map((p) => p.map((x) => x * s));
  const rows = Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1),
      c = new Vector3(...spline(P, t)),
      d = new Vector3(...spline(P, Math.min(1, t + 0.01))).sub(new Vector3(...spline(P, Math.max(0, t - 0.01)))).normalize();
    const a = new Vector3(1, 0, 0).cross(d).normalize(),
      b = d.clone().cross(a);
    return Array.from({ length: m }, (_, j) => {
      const u = (j / m) * Math.PI * 2,
        bump = twist ? 1 + 0.2 * Math.abs(Math.sin(t * twist * Math.PI + (Math.cos(u) > 0 ? 0 : Math.PI / 2))) : 1;
      const q = r(t) * s * bump;
      return vert(
        c
          .clone()
          .addScaledVector(a, Math.cos(u) * q)
          .addScaledVector(b, Math.sin(u) * q),
        bones(t),
        {},
        mix3(rgb(hex), rgb(tip), 0.2 + 0.18 * Math.sin(u * 6 + t * 60)),
        [0.5 + 0.5 * Math.cos(u), 1],
      );
    });
  });
  return sheet(rows, true).flip();
}
const head = () => new Map([['head', 1]]);
const sandals = (k, hex) => {
  const { rgb } = k,
    m = new k.Mesh();
  for (const s of ['L', 'R']) {
    const J = k.J,
      f = (p) => (p.x > 0 === (s === 'L') ? 1 : -1);
    const foot = k.tights.clip((p, v) => (k.limb(v) || f(p) < 0 ? -1 : k.ankle - 0.005 - p.y));
    // The sole follows the outline of the foot.
    const pts = foot.v.map((v) => v.p),
      a = J[`foot${s}`],
      b = J[`toe${s}`],
      d = b.clone().sub(a).setY(0).normalize(),
      side = new k.Vector3(d.z, 0, -d.x);
    const N = 30,
      c = pts.reduce((x, p) => x.add(p), new k.Vector3()).multiplyScalar(1 / pts.length);
    c.y = 0;
    const rim = Array.from({ length: N }, (_, i) => {
      const t = (i / N) * Math.PI * 2,
        dir = d.clone().multiplyScalar(Math.cos(t)).addScaledVector(side, Math.sin(t));
      let r = 0;
      const g = side.clone().multiplyScalar(Math.cos(t)).addScaledVector(d, -Math.sin(t));
      let best = null;
      for (const p of pts) {
        const h = p.clone().sub(c).dot(dir);
        if (h > r) {
          r = h;
          best = p;
        }
      }
      return best.clone().setY(0).addScaledVector(dir, 0.004);
    });
    const w = new Map([[`foot${s}`, 1]]),
      ring = (y, q) => rim.map((p) => k.vert(p.clone().sub(c).multiplyScalar(q).add(c).setY(y), w, {}, rgb(hex)));
    m.add(
      k.sheet([ring(-0.016, 0.02), ring(-0.016, 0.97), ring(-0.012, 1), ring(0.004, 1), ring(0.006, 0.97), ring(0.006, 0.02)], true).flip(),
    );
    m.add(
      k.tights
        .clip((p, v) => {
          if (k.limb(v) || f(p) < 0 || p.y > k.ankle) return -1;
          const t = p.clone().sub(a).dot(d) / b.clone().sub(a).dot(d);
          return 0.13 - Math.abs(t - 0.72);
        })
        .inflate(0.004)
        .paint(rgb(hex)),
    );
  }
  return m.map(() => ({ h: 1 }));
};
const shoes = (k, hex) =>
  k.tights
    .clip((p, v) => (k.limb(v) ? -1 : k.ankle + 0.02 - p.y))
    .relax(6)
    .inflate(0.01)
    .map((v) => ({ p: v.p.clone().setY(Math.max(-0.012, v.p.y - 0.006)) }))
    .map(() => ({ h: 1 }))
    .paint(k.rgb(hex));

/** A short beard and moustache that sit on the face. */
const whiskers = (k, hex, tip = '#8d8781', full = 0.004) => {
  const { J, rgb, mix3, smooth, clamp01, H } = k,
    s = H / 1.6,
    e = J.eyeL;
  const field = (p, v) => {
    const under = (p.y - e.y) / s > -0.126 && (p.z - e.z) / s > -0.06;
    if ((v.w.get('head') ?? 0) < (under ? 0.08 : 0.35)) return -1;
    const x = Math.abs(p.x) / s,
      y = (p.y - e.y) / s,
      z = (p.z - e.z) / s;
    if (x > 0.066 && z < -0.05) return -1; // not on the ear
    const lips = Math.hypot(x / 0.026, (y + 0.0665) / 0.0125) - 1; // leaves the mouth free
    const cheek = -0.052 + 0.62 * Math.max(0, x - 0.03) - y;
    return Math.min(cheek, lips * 0.012, z + 0.075, y + 0.17);
  };
  const m = k.body.clip(field).split().relax(2, 0.4),
    skin = new k.Mesh([...m.v], m.f);
  const deep = (p) => field(p, { w: new Map([['head', 1]]) });
  const shell = m
    .inflate((p) => 0.0008 + full * s * smooth(0.004, 0.034, deep(p)) * (1 + 0.12 * Math.sin(p.x * 310) * Math.sin(p.y * 150)))
    .map((v) => ({ u: [clamp01(0.5 + Math.atan2(v.p.x, v.p.z - e.z + 0.09) / 4), 0.51 + 0.49 * clamp01(deep(v.p) / 0.034)] }))
    .paint((p) => mix3(rgb(hex), rgb(tip), 0.3 + 0.12 * Math.sin(p.x * 260)));
  const V = k.Vector3,
    flow = (p) => new V(Math.sign(p.x) * 0.25, -1, (p.y - e.y) / s < -0.1 ? 0.5 : 0.12),
    tone = (p, r) => mix3(rgb(hex), rgb(tip), 0.1 + 0.6 * r),
    long = full > 0.006;
  return k
    .lighten(shell, 0.6, (p) => deep(p) < 0.003)
    .add(
      locks(k, skin, {
        n: long ? 900 : 640,
        wide: 0.0042,
        shapes: true,
        seed: 21,
        swerve: 0.5,
        steps: 2,
        flow,
        dense: (p) => 0.6 + 1.6 * smooth(0.014, 0, deep(p)),
        len: (p) => (long ? 0.017 : 0.009) * (0.55 + 0.45 * smooth(0, 0.012, deep(p))),
        lift: (p, t) => 0.001 + full * 0.9 * smooth(0, 0.03, deep(p)) + (long ? 0.004 : 0.0022) * t,
        tone,
      }),
    );
};
/** The base colour of a cloth. Weave, checks, print and borders are drawn on the phone from the measure of the cloth. */
const cloth = (k, base) => k.rgb(base);
const eyesHair = (k, f, spec, ...more) => {
  const h = new k.Mesh();
  for (const m of more) h.add(m);
  return h;
};

function kameez({
  skin,
  dress,
  band,
  pants,
  orna,
  ornaBand,
  hair,
  braid = true,
  print = { kind: 'block', wide: 0.05 },
  veilLook = {},
  body = 0.016,
  broad = 0,
}) {
  return (k, f) => {
    const { J, H, knee, ankle, waist, Vector3 } = k,
      neck = ringNeck(k, 0.115, 0.082, -0.012),
      hem = knee - 0.04;
    const c = top(k, { hem, neck, sleeve: 1.62, off: 0.008, body, arm: 0.007, flare: 0.1, slit: J.hips.y - 0.03, shoulder: 0.6 }).paint(
      cloth(k, dress),
    );
    const legs = trousers(k, { end: ankle + 0.03, off: 0.024, cuff: 0.012, from: waist - 0.02 }).paint(cloth(k, pants));
    const under = new k.Mesh([...c.v], [...c.f]);
    const scarf = k
      .drape(
        [
          [0.1, 1.0, -0.15],
          [0.11, 1.2, -0.14],
          [0.115, 1.34, -0.06],
          [0.1, 1.335, 0.035],
          [0.075 + broad * 0.6, 1.25 - broad, 0.125],
          [0, 1.19 - broad * 1.3, 0.16],
          [-0.075 - broad * 0.6, 1.25 - broad, 0.125],
          [-0.1, 1.335, 0.035],
          [-0.115, 1.34, -0.06],
          [-0.11, 1.2, -0.14],
          [-0.1, 1.0, -0.15],
        ],
        [
          [0.03, 0.96, -0.15],
          [0.035, 1.2, -0.13],
          [0.055, 1.355, -0.065],
          [0.052, 1.36, 0.02],
          [0.04, 1.32, 0.075],
          [0, 1.3, 0.1],
          [-0.04, 1.32, 0.075],
          [-0.052, 1.36, 0.02],
          [-0.055, 1.355, -0.065],
          [-0.035, 1.2, -0.13],
          [-0.03, 0.96, -0.15],
        ],
        {
          under,
          off: 0.012,
          folds: 5,
          depth: 0.008,
          rows: 120,
          cols: 26,
          wide: 1.35,
          grip: (p) => 0.5 * k.smooth(1.3, 1.34, p.y / (H / 1.6)),
        },
      )
      .paint(cloth(k, orna));
    const y = J.eyeL.y / (H / 1.6),
      z = J.eyeL.z / (H / 1.6),
      hairs = [cap(k, { hex: hair, lift: 0.02, line: 0.066, burn: 0.03 })];
    const lean = (t) =>
      t < 0.35
        ? new Map([
            ['head', 1 - t],
            ['neck', t],
          ])
        : new Map([
            ['neck', Math.max(0, 0.65 - t)],
            ['chest', 1 - Math.max(0, 0.65 - t)],
          ]);
    if (braid)
      hairs.push(
        rope(
          k,
          [
            [0, y + 0.03, z - 0.165],
            [0.0, y - 0.03, z - 0.178],
            [0.003, y - 0.09, z - 0.165],
            [0.006, y - 0.17, z - 0.17],
            [0.008, y - 0.28, z - 0.195],
            [0.008, y - 0.42, z - 0.19],
          ],
          (t) => 0.026 * (1 - 0.62 * t) * Math.min(1, t * 6 + 0.6) * (t > 0.97 ? 0.4 : 1),
          hair,
          lean,
          { twist: 13 },
        ),
      );
    else
      hairs.push(
        rope(
          k,
          [
            [0, y + 0.03, z - 0.17],
            [0, y + 0.005, z - 0.2],
            [0, y - 0.03, z - 0.2],
            [0, y - 0.055, z - 0.165],
          ],
          (t) => 0.045 * Math.sin(Math.PI * (0.12 + 0.76 * t)),
          hair,
          head,
        ),
      );
    return {
      skin: skinPart(k, skin, (p, v) =>
        k.limb(v) || k.sleeve(p, v) > 0
          ? k.sleeve(p, v) < 1.5
          : p.y > ankle + 0.06 && neck(p) < -0.03 === false && p.y < J.neck.y + 0.02 && neck(p) > 0.05 && (v.w.get('head') ?? 0) < 0.3,
      ),
      cloth: { mesh: c, both: true, how: { thick: 0.0095, grip: 0.15 }, look: { ...print, band } },
      pants: { mesh: legs.add(sandals(k, '#5a3b2a')), both: true, look: { kind: 'plain', wide: 0.02 }, tuck: hem - 0.01 },
      scarf: {
        mesh: scarf,
        both: true,
        how: { bend: 0.14, iron: 7 },
        look: { kind: 'stripe', wide: 0.022, ...veilLook, band: ornaBand ?? band },
      },
      hair: { keep: 1, mesh: eyesHair(k, f, null, ...hairs), both: true },
      eye: { mesh: f.eye },
    };
  };
}
/** A girl's frock to the knee with sleeves, and pyjama trousers under it: no orna, which a child of seven does not wear. */
function frock({ skin, dress, band, pants, hair, print = { kind: 'block', wide: 0.04 } }) {
  return (k, f) => {
    const { J, H, knee, ankle, waist } = k,
      neck = ringNeck(k, 0.1, 0.07, -0.012),
      hem = knee + 0.02;
    const c = top(k, { hem, neck, sleeve: 1.3, off: 0.008, body: 0.02, arm: 0.008, flare: 0.16, shoulder: 0.5 }).paint(cloth(k, dress));
    const legs = trousers(k, { end: ankle + 0.02, off: 0.022, cuff: 0.01, from: waist - 0.02 }).paint(cloth(k, pants));
    const y = J.eyeL.y / (H / 1.6),
      z = J.eyeL.z / (H / 1.6);
    const lean = (t) =>
      t < 0.35
        ? new Map([
            ['head', 1 - t],
            ['neck', t],
          ])
        : new Map([
            ['neck', Math.max(0, 0.65 - t)],
            ['chest', 1 - Math.max(0, 0.65 - t)],
          ]);
    const hairs = [cap(k, { hex: hair, lift: 0.02, line: 0.066, burn: 0.03 })];
    // Two short plaits behind the ears.
    for (const side of [-1, 1])
      hairs.push(
        rope(
          k,
          [
            [side * 0.06, y, z - 0.12],
            [side * 0.07, y - 0.05, z - 0.13],
            [side * 0.072, y - 0.12, z - 0.12],
            [side * 0.07, y - 0.2, z - 0.1],
          ],
          (t) => 0.018 * (1 - 0.5 * t) * Math.min(1, t * 6 + 0.3),
          hair,
          lean,
        ),
      );
    return {
      skin: skinPart(k, skin, (p, v) =>
        k.limb(v) || k.sleeve(p, v) > 0
          ? k.sleeve(p, v) < 1.2
          : p.y > ankle + 0.06 && neck(p) < -0.03 === false && p.y < J.neck.y + 0.02 && neck(p) > 0.05 && (v.w.get('head') ?? 0) < 0.3,
      ),
      cloth: { mesh: c, both: true, how: { thick: 0.008, grip: 0.15 }, look: { ...print, band } },
      pants: { mesh: legs.add(sandals(k, '#c0603a')), both: true, look: { kind: 'plain', wide: 0.02 }, tuck: hem - 0.01 },
      hair: { keep: 1, mesh: eyesHair(k, f, null, ...hairs), both: true },
      eye: { mesh: f.eye },
    };
  };
}
function shirt({
  skin,
  dress,
  pants,
  hair,
  sleeve = 1.75,
  collar: folded = true,
  fold = true,
  lungi = null,
  long = false,
  beard = null,
  full = 0.004,
  capHat = null,
  coat = null,
  line = 0.066,
  quiff = 0.014,
  tip = '#33261f',
  shoe = '#2c2622',
  print = {},
}) {
  return (k, f) => {
    const collar = folded && !long,
      { J, ankle, knee, waist } = k,
      tee = !collar && !long,
      neck = ringNeck(k, tee ? 0.092 : 0.076, tee ? 0.074 : 0.062, tee ? -0.01 : 0.0),
      hem = long ? knee + 0.0 : J.hips.y - (tee ? 0.075 : 0.06);
    const c = top(k, {
        hem,
        neck,
        sleeve,
        off: 0.009,
        body: lungi ? 0.03 : 0.024,
        arm: tee ? 0.015 : 0.011,
        flare: long ? 0.085 : 0.02,
        slit: long ? J.hips.y - 0.04 : null,
        shoulder: 0.6,
      }).paint(cloth(k, dress)),
      tone = () => cloth(k, dress);
    if (collar) {
      // A band standing at the neck, folded over: the leaf runs down along neck and shoulder, always as wide as it was cut.
      const n = 48,
        m = 7,
        near = new k.Near(k.body),
        s = k.H / 1.6,
        cols = Array.from({ length: n + 1 }, (_, j) => {
          const a = 0.16 + (j / n) * (Math.PI * 2 - 0.32),
            dir = new k.Vector3(Math.sin(a), 0, Math.cos(a)),
            front = k.smooth(0.45, 1, Math.cos(a));
          const at = (y, out) => {
            const p = new k.Vector3(0, y, J.neck.z + 0.012 * s).addScaledVector(dir, 0.1);
            for (let q = 0; q < 12; q++) p.addScaledVector(dir, -(near.outside(p).s - out) * 0.7);
            return p;
          };
          const foot = J.neck.y + s * (-0.018 - 0.016 * Math.cos(a)),
            top = at(foot + 0.026 * s, 0.013),
            line = [at(foot, 0.009), at(foot + 0.016 * s, 0.01), top],
            leaf = (s * (0.042 + 0.022 * front)) / (m - 3);
          const p = top.clone();
          for (let i = 3; i < m; i++) {
            const up = near.outside(p).h.n,
              go = new k.Vector3(dir.x * 0.5, -1, dir.z * 0.5 + front * 0.2);
            go.addScaledVector(up, -go.dot(up)).normalize();
            p.addScaledVector(go, leaf);
            for (let q = 0; q < 3; q++) {
              const o = near.outside(p);
              p.addScaledVector(o.h.n, (i === 3 ? 0.024 : 0.021) - o.s);
            }
            line.push(p.clone());
          }
          return line;
        });
      const grid = Array.from({ length: m }, (_, i) =>
        cols.map((c) =>
          k.vert(
            c[i],
            near.find(c[i]).v.w,
            {},
            tone(c[i]).map((x) => x * 1.04),
          ),
        ),
      );
      const w = k.sheet(grid);
      w.map((v) => ({
        w: new Map([
          ['neck', 0.35],
          ['chest', 0.65],
        ]),
        h: 1,
      }));
      c.add(w);
    }
    return {
      skin: skinPart(
        k,
        skin,
        (p, v) =>
          k.limb(v) || k.sleeve(p, v) > 0
            ? k.sleeve(p, v) < sleeve - 0.14
            : (shoe !== 'sandal' || p.y > ankle + 0.05) && p.y < J.neck.y + 0.02 && neck(p) > 0.05 && (v.w.get('head') ?? 0) < 0.3,
        beard ? (full > 0.006 ? 0.1 : 0.75) : 0.3,
      ),
      cloth: {
        mesh: c,
        both: true,
        how: { bend: tee ? 0.3 : 0.16, grip: 0.08, iron: tee ? 5 : 2 },
        look: { kind: 'plain', wide: tee ? 0.016 : 0.008, front: collar || long ? 1 : 0, pocket: collar ? 1 : 0, band: null, ...print },
      },
      pants: {
        mesh: (lungi
          ? k
              .loft({
                top: Math.min(waist, hem + 0.06),
                bottom: ankle + 0.02,
                off: 0.024,
                start: 0.01,
                flare: 0.05,
                rows: 46,
                cols: 128,
                wave: (a) => 0.03 * Math.sin(a * 13) * k.smooth(0.62, 0.1, Math.abs(a)),
              })
              .paint(cloth(k, lungi[0]))
          : trousers(k, { end: ankle - 0.012, off: 0.02, cuff: 0.016, from: Math.min(waist + 0.02, hem + 0.06) }).paint(cloth(k, pants))
        ).add(shoe === 'sandal' ? sandals(k, '#4a3222') : shoes(k, shoe)),
        both: true,
        look: lungi ? { kind: 'check', band: lungi[1], extra: lungi[2], wide: 0 } : { kind: 'twill', wide: 0.02 },
        how: lungi ? {} : { grip: 0.35, keep: 0.12 },
        tuck: hem + 0.03,
      },
      hair: {
        keep: 1,
        mesh: eyesHair(
          k,
          f,
          null,
          cap(k, { hex: hair, short: true, lift: 0.021, line, quiff, back: 0.05, burn: 0.02, part: -0.03, tip }),
          ...(beard ? [whiskers(k, beard, tip, full)] : []),
        ),
        both: true,
      },
      eye: { mesh: f.eye },
    };
  };
}

function saree({ skin, dress, band, blouse, hair, tip, full = false, print = { kind: 'jamdani', wide: 0.045 } }) {
  return (k, f) => {
    const { J, H, ankle, waist } = k,
      neck = ringNeck(k, 0.1, 0.078, -0.008);
    const c = top(k, { hem: waist + 0.02, neck, sleeve: 0.9, off: 0.007, body: 0.003, arm: 0.007, shoulder: 0.8 })
      .map(() => ({ q: 0 }))
      .paint(cloth(k, blouse));
    // Pleats are folded in at the front, a little to the left, and tucked in at the waist.
    c.add(
      k
        .loft({
          top: waist + 0.03,
          bottom: ankle - 0.03,
          off: 0.03,
          flare: 0.06,
          start: 0.006,
          rows: 52,
          cols: 160,
          narrow: 0.05,
          wave: (a, t) => 0.026 * (0.35 + 0.65 * k.smooth(0, 0.3, t)) * Math.sin((a - 0.15) * 26) * k.smooth(0.5, 0.36, Math.abs(a - 0.15)),
        })
        .paint(cloth(k, dress)),
    );
    const under = new k.Mesh([...c.v], [...c.f]),
      s = 1.6 / H,
      w = waist * s,
      grip = (p, t) => Math.max(0.4 * k.smooth(1.3, 1.34, p.y * s), k.smooth(0.05, 0.0, t));
    // From the right hip across the front, over the left shoulder and down the back.
    const pallu = k
      .drape(
        ...(full
          ? [
              [
                [-0.1, w - 0.04, -0.13],
                [-0.19, w - 0.03, 0.0],
                [-0.13, w - 0.02, 0.15],
                [0.02, w + 0.0, 0.17],
                [0.12, w + 0.12, 0.14],
                [0.165, 1.25, 0.08],
                [0.17, 1.335, -0.02],
                [0.17, 1.2, -0.13],
                [0.17, 1.02, -0.16],
                [0.17, 0.84, -0.18],
                [0.17, 0.72, -0.2],
              ],
              [
                [-0.1, w + 0.13, -0.12],
                [-0.17, w + 0.17, 0.0],
                [-0.14, w + 0.26, 0.11],
                [-0.07, 1.22, 0.17],
                [0.02, 1.3, 0.13],
                [0.07, 1.36, 0.05],
                [0.06, 1.38, -0.04],
                [0.02, 1.25, -0.13],
                [0.0, 1.05, -0.16],
                [0.0, 0.86, -0.18],
                [0.0, 0.72, -0.2],
              ],
              { under, off: 0.014, folds: 4, depth: 0.004, rows: 130, cols: 34, wide: 1.3, grip },
            ]
          : [
              [
                [-0.1, w - 0.03, -0.13],
                [-0.19, w - 0.02, 0.0],
                [-0.13, w + 0.01, 0.14],
                [0, w + 0.08, 0.18],
                [0.06, 1.2, 0.17],
                [0.075, 1.33, 0.07],
                [0.08, 1.37, -0.03],
                [0.05, 1.25, -0.13],
                [0.03, 1.05, -0.16],
                [0.02, 0.86, -0.18],
                [0.02, 0.72, -0.2],
              ],
              [
                [-0.1, w + 0.1, -0.12],
                [-0.17, w + 0.12, 0.0],
                [-0.11, w + 0.17, 0.12],
                [0.02, w + 0.24, 0.17],
                [0.13, 1.23, 0.14],
                [0.155, 1.32, 0.05],
                [0.155, 1.33, -0.04],
                [0.15, 1.2, -0.13],
                [0.15, 1.02, -0.16],
                [0.16, 0.84, -0.18],
                [0.16, 0.72, -0.2],
              ],
              { under, off: 0.014, folds: 4, depth: 0.004, rows: 130, cols: 30, wide: 1.45, grip },
            ]),
      )
      .paint(cloth(k, dress));
    const y = J.eyeL.y * s,
      z = J.eyeL.z * s;
    return {
      skin: skinPart(k, skin, (p, v) =>
        k.limb(v) || k.sleeve(p, v) > 0
          ? k.sleeve(p, v) < 0.7
          : p.y > ankle + 0.06 && p.y < J.neck.y + 0.02 && neck(p) > 0.05 && (v.w.get('head') ?? 0) < 0.3,
      ),
      cloth: { mesh: c, both: true, how: { grip: 0.2 }, look: { ...print, band } },
      scarf: { mesh: pallu, both: true, how: { bend: 0.16, iron: 4 }, look: { ...print, band } },
      pants: { mesh: sandals(k, '#5a3b2a'), both: true },
      hair: {
        keep: 1,
        mesh: eyesHair(
          k,
          f,
          null,
          cap(k, { hex: hair, lift: 0.02, line: 0.066, burn: 0.03, tip }),
          rope(
            k,
            [
              [0, y + 0.035, z - 0.165],
              [0, y + 0.01, z - 0.195],
              [0, y - 0.03, z - 0.195],
              [0, y - 0.06, z - 0.16],
            ],
            (t) => 0.047 * Math.sin(Math.PI * (0.12 + 0.76 * t)),
            hair,
            head,
            { tip },
          ),
        ),
        both: true,
      },
      eye: { mesh: f.eye },
    };
  };
}
/** Adds a doctor's white coat over the clothes. */
const coat =
  (inner, { hem = 0.12, length = 'knee' } = {}) =>
  (k, f) => {
    const parts = inner(k, f),
      { J, waist, knee, rgb, smooth } = k,
      neck = ringNeck(k, 0.17, 0.088, -0.006),
      white = rgb('#e4e6e1');
    const m = top(k, { hem: knee + 0.06, neck, sleeve: 1.86, off: 0.024, body: 0.02, arm: 0.014, flare: 0.06, shoulder: 0.8 });
    delete parts.scarf;
    parts.coat = {
      mesh: m
        .clip((p) => (p.z > J.chest.z - 0.03 ? Math.abs(p.x) - 0.012 - 0.03 * smooth(J.chest.y - 0.1, J.neck.y - 0.05, p.y) : 1))
        .paint(white),
      both: true,
      how: { keep: 0.3 },
      look: { kind: 'twill', wide: 0.012 },
    };
    return parts;
  };
/**
 * Cloth over the head: it follows hair and bun, hangs from the widest place and stays open at the face.
 * `front` is how far forward of the eyes the edge lies, `end` the height of the lower edge at the back and at the face.
 */
function hood(k, over, { front, end, off = 0.008, fold = 0.004, paint, rows = 26, cols = 61, flare = 0, hug = 0.985 }) {
  const { J, H, vert, sheet, smooth, lerp, Vector3 } = k,
    s = H / 1.6,
    e = J.eyeL,
    cz = e.z - 0.088 * s;
  const pts = [...k.body.v.filter((v) => (v.w.get('head') ?? 0) + (v.w.get('neck') ?? 0) > 0.6), ...over.flatMap((m) => m.v)].map(
    (v) => v.p,
  );
  let top = 0;
  for (const p of pts) top = Math.max(top, p.y);
  const low = e.y + Math.min(...end) * s,
    A = 72,
    rings = [];
  let last = new Array(A).fill(0);
  for (let i = 0; i < rows; i++) {
    const t = i / (rows - 1),
      y = i === 0 ? top + off : lerp(top + off, low, t ** 2.1),
      near = pts.filter((p) => Math.abs(p.y - y) < 0.016 * s);
    let r = Array.from({ length: A }, (_, j) => {
      const a = (j / A) * Math.PI * 2,
        x = Math.sin(a),
        z = Math.cos(a);
      let m = 0;
      for (const p of near) m = Math.max(m, p.x * x + (p.z - cz) * z);
      return m + off;
    });
    for (let q = 0; q < 4; q++) {
      const o = r.slice();
      r = o.map((v, j) => Math.max(v * 0.6, 0) + (o[(j + 1) % A] + o[(j + A - 1) % A]) * 0.2);
    }
    r = r.map((v, j) => Math.max(v, last[j] * hug));
    last = r;
    if (i === 0) r = r.map(() => 0.002);
    rings.push({ y, r });
  }
  const grid = rings.map(({ y, r }, i) => {
    const radius = (a) => {
      const f = ((((a / (Math.PI * 2)) % 1) + 1) % 1) * A,
        j = Math.floor(f);
      return lerp(r[j % A], r[(j + 1) % A], f - j);
    };
    // Half the arc round the back that lies behind the front edge.
    const edge = e.z + front * s - 0.03 * s * smooth(0.0, -0.13, (y - e.y) / s);
    let half = Math.PI;
    for (let q = 0; q < 90; q++) {
      const a = Math.PI - (q / 90) * Math.PI;
      if (cz - Math.cos(a) * radius(Math.PI - a) <= edge) {
        half = a;
        break;
      }
    }
    return Array.from({ length: cols }, (_, j) => {
      const u = j / (cols - 1),
        b = (u * 2 - 1) * half,
        a = Math.PI + b,
        down = smooth(0.35, 1, i / (rows - 1));
      const q = radius(a) + s * (fold * (0.4 + down) * Math.sin(b * 11 + i * 0.12) * Math.min(1, i / 5) + flare * down * down),
        side = Math.abs(u * 2 - 1);
      const round = 0.018 * s * Math.min(1, (Math.sin(a) * q) / (0.075 * s)) ** 2 * smooth(0.04, 0.0, (top + off - y) / s); // a crown, not a flat lid
      const yy = Math.max(y - round, e.y + s * lerp(end[0], end[1], smooth(0.35, 1, side)));
      const h = smooth(-0.17, -0.06, (yy - e.y) / s),
        w = new Map([
          ['head', h],
          ['neck', (1 - h) * 0.6],
          ['chest', (1 - h) * 0.4],
        ]);
      return vert(
        new Vector3(Math.sin(a) * q, yy, (i ? cz : Math.max(cz, edge)) + Math.cos(a) * q),
        w,
        {},
        paint(u, i / (rows - 1), b, yy),
      ); // the crown opens from its front edge
    });
  });
  return sheet(grid);
}
/** A cloth folded into a band and tied round the head, with a knot behind the ear and two hanging ends. */
function tied(k, over, paint) {
  const { J, H, vert, sheet, lerp, smooth, Vector3 } = k,
    s = H / 1.6,
    e = J.eyeL,
    cz = e.z - 0.088 * s,
    A = 72,
    W = 13;
  const pts = [...k.body.v.filter((v) => (v.w.get('head') ?? 0) > 0.6), ...over.flatMap((m) => m.v)].map((v) => v.p),
    head = new Map([['head', 1]]);
  const mid = (a) => e.y + s * lerp(0.036, 0.072, 0.5 + 0.5 * Math.cos(a));
  let r = Array.from({ length: A }, (_, j) => {
    const a = (j / A) * Math.PI * 2,
      x = Math.sin(a),
      z = Math.cos(a),
      y = mid(a);
    let m = 0;
    for (const p of pts) if (Math.abs(p.y - y) < 0.03 * s) m = Math.max(m, p.x * x + (p.z - cz) * z);
    return m;
  });
  for (let q = 0; q < 3; q++) {
    const o = r.slice();
    r = o.map((v, j) => Math.max(v, (o[(j + 1) % A] + o[(j + A - 1) % A]) / 2));
  }
  const at = (a, up, out) => {
    const f = ((((a / (Math.PI * 2)) % 1) + 1) % 1) * A,
      j = Math.floor(f),
      q = lerp(r[j % A], r[(j + 1) % A], f - j) + out * s;
    return new Vector3(Math.sin(a) * q, mid(a) + up * s, cz + Math.cos(a) * q);
  };
  const band = sheet(
    Array.from({ length: W }, (_, i) =>
      Array.from({ length: 97 }, (_, j) => {
        const a = (j / 96) * Math.PI * 2,
          v = (i / (W - 1)) * 2 - 1,
          up = 0.026 * v + 0.004 * Math.sin(a * 5 + 1),
          out = -0.004 + 0.011 * Math.sqrt(Math.max(0, 1 - v ** 4)) + 0.0022 * Math.sin(v * 9 + a * 6);
        return vert(at(a, up, out), head, {}, paint(a * 5.2 + v * 0.35, v * 1.4));
      }),
    ),
  ).flip();
  const side = 2.15;
  const knot = sheet(
    Array.from({ length: 9 }, (_, i) =>
      Array.from({ length: 13 }, (_, j) => {
        const v = (i / 8) * Math.PI,
          b = (j / 12) * Math.PI * 2,
          o = 0.02 * Math.sin(v);
        return vert(at(side + (o * Math.sin(b)) / 0.1, 0.021 * -Math.cos(v), 0.01 + o * 0.8 * Math.cos(b)), head, {}, paint(b, v));
      }),
    ),
  ).flip();
  band.add(knot);
  for (const [lean, long] of [
    [-0.12, 0.085],
    [0.16, 0.11],
  ])
    band.add(
      sheet(
        Array.from({ length: 11 }, (_, i) =>
          Array.from({ length: 9 }, (_, j) => {
            const t = i / 10,
              u = (j / 8) * 2 - 1,
              wide = lerp(0.006, 0.026, smooth(0, 0.8, t));
            return vert(
              at(side + lean * t * 2 + (u * wide) / 0.11, -0.01 - long * t, 0.014 + 0.012 * Math.sin(t * 3) + 0.003 * Math.sin(u * 6)),
              head,
              {},
              paint(u * 1.1, t * 4.2),
            );
          }),
        ),
      ).flip(),
    );
  return band;
}
/** The end of the saree drawn over the hair, and a wet checked gamcha on top that the app shows only while the head is hot. */
/** A hood's own measure, so that it can hang and carry a border. */
const loose = (k, m, rows = 26, cols = 61) => {
  const s = k.H / 1.6,
    e = k.J.eyeL;
  return m.map((v, i) => {
    const r = Math.floor(i / cols),
      j = i % cols,
      u = j / (cols - 1);
    return { h: Math.max(0, 0.9 * k.smooth(14, 4, r)), q: 1, e: Math.min(u, 1 - u) * 0.5, a: null, b: [(u - 0.5) * 0.6 * s, v.p.y - e.y] };
  });
};
const covered =
  (inner, { dress, band }) =>
  (k, f) => {
    const parts = inner(k, f),
      { rgb, mix3 } = k,
      tone = rgb(dress),
      on = (x) => (x - Math.floor(x) < 0.36 ? 1 : 0);
    const veil = hood(k, [parts.hair.mesh], { front: -0.052, end: [-0.2, -0.2], flare: 0.03, off: 0.006, paint: () => tone });
    parts.wrap = {
      mesh: tied(k, [parts.hair.mesh, veil], (u, v) =>
        mix3(mix3(rgb('#b5443c'), rgb('#eadcc4'), 0.75 * on(u * 1.6)), rgb('#8a2d2c'), 0.55 * on(v * 1.6)),
      ),
      both: true,
      keep: 1,
    };
    parts.scarf.mesh.add(loose(k, veil));
    return parts;
  };
/** The orna or the end of the saree drawn over the hair, with nothing on top. */
const veiled =
  (inner, { dress, band = dress, front = -0.05, low = -0.2 }) =>
  (k, f) => {
    const parts = inner(k, f),
      tone = k.rgb(dress);
    parts.scarf.mesh.add(loose(k, hood(k, [parts.hair.mesh], { front, end: [low, low], flare: 0.03, off: 0.006, paint: () => tone })));
    return parts;
  };
const lighter = (dress, keep) => (k, f) => {
  const parts = { ...dress(k, f), lash: { mesh: f.hair, both: true, keep: 1 } };
  for (const [n, p] of Object.entries(parts)) p.keep ??= keep[n] ?? keep.all;
  return parts;
};
/** A white prayer cap: a low round of cloth that sits on the hair and moves with the head. */
const topi =
  (inner, hex = '#f3efe4') =>
  (k, f) => {
    const parts = inner(k, f),
      { J, H, vert, sheet, smooth, lerp, rgb, mix3, Vector3 } = k,
      s = H / 1.6,
      e = J.eyeL,
      cz = e.z - 0.088 * s,
      A = 72,
      white = rgb(hex),
      seam = rgb('#cfc8b6'),
      on = new Map([['head', 1]]);
    const pts = [...k.body.v.filter((v) => (v.w.get('head') ?? 0) > 0.6), ...parts.hair.mesh.v].map((v) => v.p),
      low = 0.056 * s,
      high = 0.108 * s;
    // The band follows the head at the height where it sits; the crown closes over it, just clear of the hair.
    let r = Array.from({ length: A }, (_, j) => {
      const a = (j / A) * Math.PI * 2,
        x = Math.sin(a),
        z = Math.cos(a);
      let m = 0;
      for (const p of pts) if (p.y > e.y + low - 0.012 * s) m = Math.max(m, p.x * x + (p.z - cz) * z);
      return m + 0.004 * s;
    });
    for (let q = 0; q < 4; q++) {
      const o = r.slice();
      r = o.map((v, j) => Math.max(v, (o[(j + 1) % A] + o[(j + A - 1) % A]) / 2));
    }
    let top = 0;
    for (const p of pts) top = Math.max(top, p.y);
    const roof = Math.max(top + 0.005 * s, e.y + high),
      M = 16;
    const m = sheet(
      Array.from({ length: M }, (_, i) =>
        Array.from({ length: A + 1 }, (_, j) => {
          const a = (j / A) * Math.PI * 2,
            up = Math.min(1, i / 8),
            over = Math.max(0, (i - 8) / (M - 9)),
            wide = lerp(1, 0.02, over) * (1 - 0.03 * up),
            y = i <= 8 ? lerp(e.y + low, roof - 0.014 * s, up) : roof - 0.014 * s * (over < 1 ? (1 - over) ** 2 : 0);
          return vert(
            new Vector3(Math.sin(a) * r[j % A] * wide, y, cz + Math.cos(a) * r[j % A] * wide),
            on,
            {},
            mix3(white, seam, (i === 1 || i === 7 ? 0.7 : 0) + 0.18 * smooth(0.6, 1, Math.sin(a * 24) * (i > 8 ? 1 : 0))),
          );
        }),
      ),
    );
    // The front of every triangle has to look outwards.
    const n = m.normals(),
      mid = m.v[4 * (A + 1)];
    if (n[4 * (A + 1)].dot(new Vector3(mid.p.x, 0, mid.p.z - cz)) < 0) m.flip();
    parts.topi = { mesh: m, both: true, keep: 1 };
    return parts;
  };
const KEEP = { skin: 0.55, cloth: 9000, scarf: 5000, pants: 5000, coat: 7000, hair: 0.75, eye: 0.6, all: 0.6 }; // a share, or a number of triangles

export const PEOPLE = {
  mitu: {
    sex: 'female',
    age: { young: 1 },
    build: { 'averagemuscle-minweight': 0.6 },
    hairColor: '#1a110d',
    dress: lighter(
      kameez({ skin: SKIN.warm, dress: '#3f7f78', band: '#d9a65a', pants: '#e6d9c0', orna: '#dca45c', hair: '#1a110d' }),
      KEEP,
    ),
  },
  rafi: {
    sex: 'male',
    age: { young: 1 },
    build: { 'averagemuscle-minweight': 0.4 },
    hairColor: '#17100d',
    brow: 1.35,
    dress: lighter(shirt({ skin: SKIN.warm, dress: '#7d98a8', pants: '#3b4149', hair: '#17100d' }), KEEP),
  },
  rakib: {
    sex: 'male',
    age: { young: 1 },
    build: { 'averagemuscle-minweight': 0.55 },
    hairColor: '#17100d',
    brow: 1.25,
    dress: lighter(
      shirt({
        skin: SKIN.warm,
        dress: '#c98f5a',
        pants: '#46525c',
        hair: '#17100d',
        sleeve: 0.66,
        collar: false,
        shoe: 'sandal',
        quiff: 0.02,
      }),
      KEEP,
    ),
  },
  tanvir: {
    sex: 'male',
    age: { young: 1 },
    build: { 'averagemuscle-averageweight': 0.75 },
    hairColor: '#1d1511',
    brow: 1.4,
    dress: lighter(
      shirt({
        skin: SKIN.deep,
        dress: '#6f9a94',
        lungi: ['#5a6f9a', '#d8cfb8', '#36466b'],
        hair: '#1d1511',
        sleeve: 0.66,
        collar: false,
        beard: '#231a15',
        shoe: 'sandal',
        quiff: 0.008,
      }),
      KEEP,
    ),
  },
  khala: {
    sex: 'female',
    age: { young: 0.45, old: 0.55 },
    build: { 'averagemuscle-averageweight': 0.8 },
    hairColor: '#4a423d',
    dress: lighter(
      saree({ skin: SKIN.deep, dress: '#8c5a66', band: '#e0c08a', blouse: '#5b3a4a', hair: '#3c3430', tip: '#8a827b', full: true }),
      KEEP,
    ),
  },
  chacha: {
    sex: 'male',
    age: { young: 0.25, old: 0.75 },
    build: { 'averagemuscle-minweight': 0.5 },
    hairColor: '#8d857e',
    brow: 1.3,
    dress: lighter(
      shirt({
        skin: SKIN.deep,
        dress: '#d9d2c0',
        fold: false,
        long: true,
        lungi: ['#4c6b74', '#c9c2a8', '#2f474f'],
        hair: '#7d766f',
        tip: '#c9c4bd',
        beard: '#cfcac3',
        full: 0.009,
        shoe: 'sandal',
        quiff: 0.004,
      }),
      KEEP,
    ),
  },
  rahima: {
    sex: 'female',
    age: { young: 0.62, old: 0.38 },
    build: { 'averagemuscle-minweight': 0.35 },
    hairColor: '#241a16',
    dress: lighter(
      covered(
        saree({ skin: SKIN.warm, dress: '#4f8274', band: '#d9925a', blouse: '#8a4a3c', hair: '#241a16', tip: '#4d3f37', full: true }),
        { dress: '#4f8274', band: '#d9925a' },
      ),
      KEEP,
    ),
  },
  shiuli: {
    sex: 'female',
    age: { young: 1 },
    build: { 'averagemuscle-minweight': 0.7 },
    hairColor: '#17100d',
    dress: lighter(
      kameez({ skin: SKIN.warm, dress: '#b5626a', band: '#ecc98c', pants: '#e9dcc4', orna: '#e6b98a', hair: '#17100d' }),
      KEEP,
    ),
  },
  karim: {
    sex: 'male',
    age: { young: 0.5, old: 0.5 },
    build: { 'averagemuscle-minweight': 0.55 },
    hairColor: '#3a302b',
    brow: 1.35,
    dress: lighter(
      shirt({
        skin: SKIN.deep,
        dress: '#c3b48f',
        lungi: ['#3f6b62', '#d2c9ab', '#264540'],
        hair: '#3a302b',
        tip: '#7f766f',
        sleeve: 1.2,
        beard: '#4b423c',
        shoe: 'sandal',
        quiff: 0.006,
      }),
      KEEP,
    ),
  },
  pahara: {
    sex: 'male',
    age: { young: 0.4, old: 0.6 },
    build: { 'averagemuscle-averageweight': 0.6 },
    hairColor: '#4a423d',
    brow: 1.5,
    dress: lighter(
      shirt({
        skin: SKIN.deep,
        dress: '#a08a58',
        pants: '#6d6040',
        hair: '#4a423d',
        tip: '#8f867e',
        sleeve: 1.7,
        shoe: '#2c2622',
        quiff: 0.004,
      }),
      KEEP,
    ),
  },
  nabila: {
    sex: 'female',
    age: { young: 1 },
    build: { 'averagemuscle-minweight': 0.72 },
    hairColor: '#16100d',
    dress: lighter(
      kameez({ skin: SKIN.warm, dress: '#c4603a', band: '#f0cd84', pants: '#3d7f7c', orna: '#3f8f8a', hair: '#16100d', braid: false }),
      KEEP,
    ),
  },
  tithi: {
    sex: 'female',
    age: { young: 1 },
    build: { 'averagemuscle-averageweight': 0.7 },
    hairColor: '#17100d',
    dress: lighter(
      veiled(
        kameez({ skin: SKIN.light, dress: '#4d6c9c', band: '#d8c28e', pants: '#dcd6c6', orna: '#c9b7c9', hair: '#17100d', braid: false }),
        { dress: '#c9b7c9', band: '#9d86a5' },
      ),
      KEEP,
    ),
  },
  sohel: {
    sex: 'male',
    age: { young: 0.92, old: 0.08 },
    build: { 'averagemuscle-minweight': 0.6 },
    hairColor: '#1b1410',
    brow: 1.35,
    dress: lighter(
      shirt({
        skin: SKIN.deep,
        dress: '#7f9a78',
        lungi: ['#6d5a86', '#d6ccb4', '#43385c'],
        hair: '#1b1410',
        sleeve: 0.66,
        collar: false,
        shoe: 'sandal',
        quiff: 0.014,
      }),
      KEEP,
    ),
  },
  moyna: {
    sex: 'female',
    age: { young: 1 },
    build: { 'averagemuscle-minweight': 0.45 },
    hairColor: '#1a120e',
    dress: lighter(
      kameez({ skin: SKIN.deep, dress: '#a8577c', band: '#e2b870', pants: '#d8cdb8', orna: '#d99a5e', hair: '#1a120e' }),
      KEEP,
    ),
  },
  dadi: {
    sex: 'female',
    age: { young: 0.12, old: 0.88 },
    build: { 'averagemuscle-minweight': 0.6 },
    hairColor: '#8f8780',
    dress: lighter(
      veiled(
        saree({ skin: SKIN.deep, dress: '#dcd5c4', band: '#6d8a86', blouse: '#8f9a90', hair: '#8f8780', tip: '#c4bdb5', full: true }),
        { dress: '#dcd5c4', band: '#6d8a86' },
      ),
      KEEP,
    ),
  },
  tuli: {
    sex: 'female',
    age: { young: 1 },
    build: { 'averagemuscle-minweight': 0.85 },
    hairColor: '#1a110d',
    dress: lighter(
      kameez({ skin: SKIN.warm, dress: '#cf9f3f', band: '#b5523f', pants: '#e4dcc8', orna: '#c96a52', hair: '#1a110d' }),
      KEEP,
    ),
  },
  jamila: {
    sex: 'female',
    age: { young: 0.75, old: 0.25 },
    build: { 'averagemuscle-minweight': 0.65 },
    hairColor: '#1f1612',
    dress: lighter(
      veiled(
        saree({ skin: SKIN.deep, dress: '#7a5f94', band: '#e0a955', blouse: '#4f3d66', hair: '#1f1612', tip: '#40332c', full: true }),
        { dress: '#7a5f94', band: '#e0a955' },
      ),
      KEEP,
    ),
  },
  imran: {
    sex: 'male',
    age: { young: 0.97, old: 0.03 },
    build: { 'averagemuscle-minweight': 0.5 },
    hairColor: '#17100d',
    brow: 1.3,
    dress: lighter(
      shirt({
        skin: SKIN.warm,
        dress: '#5e7d99',
        pants: '#3f4650',
        hair: '#17100d',
        sleeve: 0.66,
        collar: false,
        shoe: 'sandal',
        quiff: 0.018,
      }),
      KEEP,
    ),
  },
  tania: {
    sex: 'female',
    age: { young: 1 },
    build: { 'averagemuscle-minweight': 0.58 },
    hairColor: '#16100d',
    dress: lighter(
      veiled(
        kameez({ skin: SKIN.warm, dress: '#a83c4a', band: '#e3bd6e', pants: '#efe3c9', orna: '#e6c27a', hair: '#16100d', braid: false }),
        { dress: '#e6c27a', band: '#a83c4a', front: -0.075 },
      ),
      KEEP,
    ),
  },
  arif: {
    sex: 'male',
    age: { young: 0.96, old: 0.04 },
    build: { 'averagemuscle-averageweight': 0.45, 'averagemuscle-minweight': 0.3 },
    hairColor: '#18110d',
    brow: 1.4,
    dress: lighter(
      shirt({ skin: SKIN.warm, dress: '#8fa9b8', pants: '#4a4640', hair: '#18110d', sleeve: 1.88, shoe: 'sandal', quiff: 0.012 }),
      KEEP,
    ),
  },
  salma: {
    sex: 'female',
    age: { young: 0.93, old: 0.07 },
    build: { 'averagemuscle-minweight': 0.5 },
    hairColor: '#1a120e',
    dress: lighter(
      kameez({
        skin: SKIN.warm,
        dress: '#5b7a94',
        band: '#c9b48c',
        pants: '#cfc6b2',
        orna: '#a7b0a0',
        ornaBand: '#6f8a92',
        hair: '#1a120e',
        braid: false,
      }),
      KEEP,
    ),
  },
  shashuri: {
    sex: 'female',
    age: { young: 0.34, old: 0.66 },
    build: { 'averagemuscle-averageweight': 0.95 },
    hairColor: '#5d544e',
    dress: lighter(
      veiled(
        saree({ skin: SKIN.warm, dress: '#5b7d62', band: '#d2925a', blouse: '#7a4a3a', hair: '#5d544e', tip: '#a39b93', full: true }),
        { dress: '#5b7d62', band: '#d2925a' },
      ),
      KEEP,
    ),
  },
  // Seven, her own child's body from MakeHuman's CC0 child shape; not a grown woman made small (src/stage/young.ts).
  // Ages mix as MakeHuman does (apps/human.py): age = (years - 1) / 48; baby = 1 - 5.333 age; child peaks at ten.
  tuni: {
    tall: 1.208,
    sex: 'female',
    age: { child: 0.667, baby: 0.333 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(frock({ skin: SKIN.warm, dress: '#e8826e', band: '#ffd9b0', pants: '#f4e7cf', hair: '#17100d' }), KEEP),
  },
  // Eight, in his white school shirt with short sleeves.
  tutul: {
    tall: 1.273,
    sex: 'male',
    age: { child: 0.778, baby: 0.222 },
    build: {},
    hairColor: '#16100d',
    dress: lighter(
      shirt({ skin: SKIN.warm, dress: '#f4f4ef', pants: '#4f5f8f', hair: '#16100d', sleeve: 1.25, line: 0.06, quiff: 0.008 }),
      KEEP,
    ),
  },
  // Heights are the WHO median for each age and sex (WHO growth reference 2007, height-for-age SD0; under five: WHO child growth standards).
  // Children and young people with bodies of their own, ages mixed as MakeHuman does (apps/human.py). Colours follow the tints they wore before.
  meem: {
    tall: 1.617,
    sex: 'female',
    age: { child: 0.667, young: 0.333 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(
      kameez({
        skin: SKIN.warm,
        dress: '#b9d8ff',
        band: '#ffffff',
        pants: '#ffffff',
        orna: '#ffffff',
        hair: '#17100d',
        print: { kind: 'plain', wide: 0.02 },
      }),
      KEEP,
    ),
  }, // 15
  raju: {
    tall: 1.69,
    sex: 'male',
    age: { child: 0.667, young: 0.333 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(shirt({ skin: SKIN.warm, dress: '#ffe0a8', pants: '#4a4f5c', hair: '#16100d' }), KEEP),
  }, // 15
  arko: {
    tall: 1.69,
    sex: 'male',
    age: { child: 0.667, young: 0.333 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(shirt({ skin: SKIN.warm, dress: '#fff4e2', pants: '#8f9cc0', hair: '#16100d' }), KEEP),
  }, // 15
  nusrat: {
    tall: 1.617,
    sex: 'female',
    age: { child: 0.667, young: 0.333 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(
      kameez({
        skin: SKIN.warm,
        dress: '#a9c8ff',
        band: '#f4f4ff',
        pants: '#f4f4ff',
        orna: '#f4f4ff',
        hair: '#17100d',
        print: { kind: 'plain', wide: 0.02 },
      }),
      KEEP,
    ),
  }, // 15
  shihab: {
    tall: 1.69,
    sex: 'male',
    age: { child: 0.667, young: 0.333 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(shirt({ skin: SKIN.warm, dress: '#e8ecff', pants: '#4a4f66', hair: '#16100d' }), KEEP),
  }, // 15
  nayeem: {
    tall: 1.69,
    sex: 'male',
    age: { child: 0.667, young: 0.333 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(shirt({ skin: SKIN.warm, dress: '#fff1d6', pants: '#4f4a44', hair: '#16100d' }), KEEP),
  }, // 15
  labib: {
    tall: 1.69,
    sex: 'male',
    age: { child: 0.667, young: 0.333 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(shirt({ skin: SKIN.warm, dress: '#e4ffe9', pants: '#44504a', hair: '#16100d' }), KEEP),
  }, // 15
  jui: {
    tall: 1.617,
    sex: 'female',
    age: { child: 0.667, young: 0.333 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(
      kameez({
        skin: SKIN.warm,
        dress: '#a9c8ff',
        band: '#f4f4ff',
        pants: '#f4f4ff',
        orna: '#f4f4ff',
        hair: '#17100d',
        print: { kind: 'plain', wide: 0.02 },
      }),
      KEEP,
    ),
  }, // 15
  himel: {
    tall: 1.69,
    sex: 'male',
    age: { child: 0.667, young: 0.333 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(shirt({ skin: SKIN.warm, dress: '#dcecff', pants: '#3f4656', hair: '#16100d' }), KEEP),
  }, // 15
  sajib: {
    tall: 1.56,
    sex: 'male',
    age: { child: 0.8, young: 0.2 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(shirt({ skin: SKIN.warm, dress: '#ffffff', pants: '#5f6f9c', hair: '#16100d' }), KEEP),
  }, // 13
  moni: {
    tall: 1.564,
    sex: 'female',
    age: { child: 0.8, young: 0.2 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(
      kameez({
        skin: SKIN.warm,
        dress: '#9fc3ee',
        band: '#ffffff',
        pants: '#ffffff',
        orna: '#ffffff',
        hair: '#17100d',
        print: { kind: 'plain', wide: 0.02 },
      }),
      KEEP,
    ),
  }, // 13
  roton: {
    tall: 1.217,
    sex: 'male',
    age: { baby: 0.333, child: 0.667 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(shirt({ skin: SKIN.warm, dress: '#ffe08a', pants: '#8a7a6a', hair: '#16100d', sleeve: 1.25, quiff: 0.008 }), KEEP),
  }, // 7
  chotoroton: {
    tall: 0.961,
    sex: 'male',
    age: { baby: 0.778, child: 0.222 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(shirt({ skin: SKIN.warm, dress: '#ffc9a0', pants: '#7e9ab0', hair: '#16100d', sleeve: 1.25, quiff: 0.008 }), KEEP),
  }, // 3
  jhumur: {
    tall: 1.386,
    sex: 'female',
    age: { child: 1.0 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(frock({ skin: SKIN.warm, dress: '#a8dcd0', band: '#f7e3b8', pants: '#f7e3b8', hair: '#17100d' }), KEEP),
  }, // 10
  toya: {
    tall: 1.208,
    sex: 'female',
    age: { baby: 0.333, child: 0.667 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(frock({ skin: SKIN.warm, dress: '#a9c8f2', band: '#ffffff', pants: '#ffffff', hair: '#17100d' }), KEEP),
  }, // 7
  samir: {
    tall: 1.273,
    sex: 'male',
    age: { baby: 0.222, child: 0.778 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(shirt({ skin: SKIN.warm, dress: '#f7f7ff', pants: '#5f7fa8', hair: '#16100d', sleeve: 1.25, quiff: 0.008 }), KEEP),
  }, // 8
  shefali: {
    tall: 1.617,
    sex: 'female',
    age: { child: 0.667, young: 0.333 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(
      kameez({
        skin: SKIN.warm,
        dress: '#ffd2a0',
        band: '#fff0d8',
        pants: '#fff0d8',
        orna: '#fff0d8',
        hair: '#17100d',
        print: { kind: 'plain', wide: 0.02 },
      }),
      KEEP,
    ),
  }, // 15
  parul: {
    tall: 1.512,
    sex: 'female',
    age: { child: 0.867, young: 0.133 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(
      kameez({
        skin: SKIN.warm,
        dress: '#ffd9c0',
        band: '#ffe9d0',
        pants: '#ffe9d0',
        orna: '#ffe9d0',
        hair: '#17100d',
        print: { kind: 'plain', wide: 0.02 },
      }),
      KEEP,
    ),
  }, // 12
  yusuf: {
    tall: 1.326,
    sex: 'male',
    age: { baby: 0.111, child: 0.889 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(shirt({ skin: SKIN.warm, dress: '#fffbe8', pants: '#6a6458', hair: '#16100d', sleeve: 1.25, quiff: 0.008 }), KEEP),
  }, // 9
  titli: {
    tall: 1.266,
    sex: 'female',
    age: { baby: 0.222, child: 0.778 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(frock({ skin: SKIN.warm, dress: '#a9d8ff', band: '#dff0ff', pants: '#dff0ff', hair: '#17100d' }), KEEP),
  }, // 8
  jhuma: {
    tall: 1.386,
    sex: 'female',
    age: { child: 1.0 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(frock({ skin: SKIN.warm, dress: '#ffe3a0', band: '#fff0d0', pants: '#fff0d0', hair: '#17100d' }), KEEP),
  }, // 10
  shanto: {
    tall: 1.16,
    sex: 'male',
    age: { baby: 0.444, child: 0.556 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(shirt({ skin: SKIN.warm, dress: '#c9f0d0', pants: '#5a6a7a', hair: '#16100d', sleeve: 1.25, quiff: 0.008 }), KEEP),
  }, // 6
  pakhi: {
    tall: 1.096,
    sex: 'female',
    age: { baby: 0.556, child: 0.444 },
    build: {},
    hairColor: '#17100d',
    dress: lighter(frock({ skin: SKIN.warm, dress: '#ffd27a', band: '#ffe8b8', pants: '#ffe8b8', hair: '#17100d' }), KEEP),
  }, // 5
  mim: {
    sex: 'female',
    age: { child: 0.78, young: 0.22 },
    build: { 'averagemuscle-minweight': 0.6 },
    hairColor: '#17100d',
    dress: lighter(
      kameez({
        skin: SKIN.warm,
        dress: '#3f6ea6',
        band: '#eef0ea',
        pants: '#eef0ea',
        orna: '#eef0ea',
        ornaBand: '#dfe3df',
        hair: '#17100d',
        print: { kind: 'plain', wide: 0.02 },
        body: 0.03,
        broad: 0.11,
      }),
      KEEP,
    ),
  },
  nazma: {
    sex: 'female',
    age: { young: 1 },
    build: { 'averagemuscle-averageweight': 0.6 },
    shape: { 'stomach-pregnant-incr': 0.85 },
    hairColor: '#1a110d',
    dress: lighter(
      saree({ skin: SKIN.warm, dress: '#a94f45', band: '#e8c680', blouse: '#6d3340', hair: '#1a110d', tip: '#3a2a22', full: true }),
      KEEP,
    ),
  },
  selim: {
    sex: 'male',
    age: { young: 0.94, old: 0.06 },
    build: { 'averagemuscle-minweight': 0.4 },
    hairColor: '#17100d',
    brow: 1.3,
    dress: lighter(
      shirt({
        skin: SKIN.deep,
        dress: '#6f8f9f',
        lungi: ['#3f6f5e', '#d9cfae', '#274a3f'],
        hair: '#17100d',
        sleeve: 0.66,
        shoe: 'sandal',
        quiff: 0.012,
      }),
      KEEP,
    ),
  },
  // Badol is shown the way his sister knows him: thin and tired, never dirty or torn.
  badol: {
    sex: 'male',
    age: { young: 0.97, old: 0.03 },
    build: { 'averagemuscle-minweight': 0.95 },
    hairColor: '#17110e',
    brow: 1.3,
    dress: lighter(
      shirt({
        skin: SKIN.warm,
        dress: '#8a9a78',
        pants: '#4c4a4c',
        hair: '#17110e',
        beard: '#2a211c',
        full: 0.0035,
        sleeve: 1.2,
        shoe: 'sandal',
        quiff: 0.02,
      }),
      KEEP,
    ),
  },
  laboni: {
    sex: 'female',
    age: { young: 1 },
    build: { 'averagemuscle-minweight': 0.62 },
    hairColor: '#17100d',
    dress: lighter(
      kameez({ skin: SKIN.warm, dress: '#2f7f86', band: '#efc27a', pants: '#e9dcc2', orna: '#e08a55', hair: '#17100d' }),
      KEEP,
    ),
  },
  imam: {
    sex: 'male',
    age: { young: 0.4, old: 0.6 },
    build: { 'averagemuscle-averageweight': 0.7 },
    hairColor: '#4a423d',
    brow: 1.3,
    dress: lighter(
      topi(
        shirt({
          skin: SKIN.warm,
          dress: '#eeeadd',
          fold: false,
          long: true,
          pants: '#e2ddcd',
          hair: '#4a423d',
          tip: '#8f867e',
          beard: '#6b625b',
          full: 0.011,
          shoe: 'sandal',
          quiff: 0.003,
          sleeve: 1.88,
        }),
      ),
      KEEP,
    ),
  },
  daktar: {
    sex: 'female',
    age: { young: 0.72, old: 0.28 },
    build: { 'averagemuscle-minweight': 0.4 },
    hairColor: '#201713',
    dress: lighter(
      coat(saree({ skin: SKIN.light, dress: '#5f7f9a', band: '#d8c9a4', blouse: '#48657d', hair: '#201713', tip: '#463730' })),
      KEEP,
    ),
  },
};
