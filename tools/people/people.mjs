// Who appears in the lessons, and what they wear. Everything here is drawn for this project over a CC0 body shape.
const SKIN = { warm: '#a87a5e', deep: '#906a52', light: '#bb9277' };

/** Skin with a little life in it: warmer cheeks, nose, ears, knuckles and lips. */
function skinTone(k, hex) {
  const { J, rgb, mix3, smooth, H } = k, base = rgb(hex), blush = rgb('#b4553f'), lip = rgb('#8f4a3e'), s = H / 1.6;
  const mouth = J.eyeL.clone().add(J.eyeR).multiplyScalar(0.5); mouth.y -= 0.0655 * s; mouth.z += 0.018 * s;
  const at = (p, x, y, z, r) => { const d = Math.hypot((Math.abs(p.x) - x * s) / r[0], (p.y - (J.eyeL.y + y * s)) / r[1], (p.z - (J.eyeL.z + z * s)) / r[2]); return smooth(1, 0.2, d); };
  return (p, v) => {
    let c = base;
    if ((v.w.get('head') ?? 0) > 0.3) {
      c = mix3(c, blush, 0.3 * at(p, 0.036, -0.032, 0.005, [0.026, 0.024, 0.05]));
      c = mix3(c, blush, 0.2 * at(p, 0, -0.034, 0.045, [0.016, 0.016, 0.03]));
      const lx = p.x / (0.0235 * s), ly = (p.y - mouth.y) / ((p.y > mouth.y ? 0.0072 : 0.0094) * s);
      if (p.z > J.eyeL.z) c = mix3(c, lip, 0.72 * smooth(1.12, 0.72, Math.hypot(lx, ly * (1 + lx * lx * 0.5))));
    }
    if ((v.w.get('gripL') ?? 0) + (v.w.get('gripR') ?? 0) > 0.5) c = mix3(c, blush, 0.12);
    return c;
  };
}
const ringNeck = (k, front, side, dy = 0) => (p) => { const z = p.z - k.J.neck.z, a = Math.hypot(p.x / side, (z > 0 ? z / front : z / (side * 0.95))); return (Math.max(a, 0) - 1 + Math.max(0, (k.J.neck.y + dy - p.y) * 7)) * side; };
const skinPart = (k, tone, hidden) => ({ mesh: k.body.drop((p, v) => hidden(p, v) || !Number.isFinite(p.x)).paint(skinTone(k, tone)) });

function top(k, { sleeve = 1.5, hem, off = 0.013, neck, arm = 0.012, body = 0.012, relax = 6 }) {
  const { smooth, J } = k;
  return k.tights.clip((p, v) => Math.min((p.y - hem) * 4, (sleeve - k.sleeve(p, v)) * 0.2, neck(p)))
    .relax(relax, 0.5, (p, v) => smooth(1.2, 1.7, k.sleeve(p, v)))
    .inflate((p, v) => { const u = k.sleeve(p, v); return off + (u > 0 ? arm * smooth(0, 0.6, u) + 0.0035 * Math.sin(u * 19 + p.z * 60) * smooth(0.1, 0.8, u) : body * smooth(J.chest.y + 0.02, k.waist, p.y)); })
    .relax(1, 0.4);
}
const trousers = (k, { off = 0.02, end, cuff = 0, from = k.waist + 0.02 }) => k.tights.clip((p, v) => (k.limb(v) ? -1 : Math.min(from - p.y, p.y - end)))
  .relax(5).inflate((p) => off + cuff * k.smooth(k.knee, k.ankle, p.y) + 0.004 * Math.sin(p.y * 70 + p.z * 40) * k.smooth(k.knee + 0.2, k.ankle, p.y));

/** Hair as a soft cap with a rounded hairline, sideburns, and combed strands in its colour. */
function cap(k, { hex, lift = 0.012, line = 0.06, temple = 0.05, burn = 0.012, back = 0.085, quiff = 0, part = 0, tip = '#3a2a22' }) {
  const { J, rgb, mix3, smooth, clamp01, H } = k, s = H / 1.6, e = J.eyeL, dark = rgb(hex), light = rgb(tip);
  const field = (p) => {
    const z = (e.z - p.z) / s, x = Math.abs(p.x) / s, y = (p.y - e.y) / s; // z grows towards the back of the head
    // Across the forehead, down past the temple, along the ear and round to the nape.
    const front = line + 0.004 * Math.cos(p.x / s * 60) - 0.18 * Math.max(0, x - 0.03) ;
    const edge = z < 0.03 ? front : z < temple ? front + (0.03 - front) * smooth(0.03, temple, z) : z < 0.072 ? 0.03 + (-burn - 0.03) * smooth(temple, temple + 0.008, z) : z < 0.1 ? 0.018 + (-back - 0.018) * smooth(0.09, 0.1, z) : -back;
    return y - edge;
  };
  const scalp = k.body.clip((p, v) => ((v.w.get('head') ?? 0) + (v.w.get('neck') ?? 0) < 0.6 ? -1 : field(p)));
  const near = new k.Near(new k.Mesh(scalp.v, scalp.f), 0.02);
  return scalp.relax(4, 0.5, (p) => smooth(0.014, 0, field(p)))
    .inflate((p) => {
      const f = field(p), z = (e.z - p.z) / s, y = (p.y - e.y) / s, crown = smooth(0.05, 0.1, y);
      const comb = Math.sin((p.x - part) / s * 210 + z * 40) * 0.0011 * smooth(0.004, 0.03, f);
      return s * (0.0012 + lift * (0.45 + 0.55 * crown) * smooth(0, 0.045, f) + quiff * crown * smooth(0.09, 0.02, z) * smooth(0, 0.02, f) + comb);
    })
    .map((v) => { const { h, s: d } = near.outside(v.p), least = 0.0014 + 0.0035 * smooth(0.002, 0.02, field(v.p)); return d < least ? { p: v.p.clone().addScaledVector(h.n, least - d) } : {}; })
    .paint((p) => { const f = clamp01(field(p) / 0.03); const n = Math.sin((p.x - part) / s * 210 + (e.z - p.z) * 40) * 0.6 + Math.sin(p.x * 90 + p.y * 120) * 0.4; return mix3(dark, light, 0.2 + 0.28 * n * f); });
}
/** A tapering rope of hair, for a braid or a low bun. */
function rope(k, pts, r, hex, bones, { twist = 0, tip = '#3a2a22' } = {}) {
  const { Vector3, spline, vert, sheet, rgb, mix3, H } = k, s = H / 1.6, n = 34, m = 12, P = pts.map((p) => p.map((x) => x * s));
  const rows = Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1), c = new Vector3(...spline(P, t)), d = new Vector3(...spline(P, Math.min(1, t + 0.01))).sub(new Vector3(...spline(P, Math.max(0, t - 0.01)))).normalize();
    const a = new Vector3(1, 0, 0).cross(d).normalize(), b = d.clone().cross(a);
    return Array.from({ length: m }, (_, j) => { const u = (j / m) * Math.PI * 2, bump = twist ? 1 + 0.2 * Math.abs(Math.sin(t * twist * Math.PI + (Math.cos(u) > 0 ? 0 : Math.PI / 2))) : 1; const q = r(t) * s * bump;
      return vert(c.clone().addScaledVector(a, Math.cos(u) * q).addScaledVector(b, Math.sin(u) * q), bones(t), {}, mix3(rgb(hex), rgb(tip), 0.2 + 0.18 * Math.sin(u * 6 + t * 60))); });
  });
  return sheet(rows, true).flip();
}
const head = () => new Map([['head', 1]]);
const sandals = (k, hex) => {
  const { rgb } = k, m = new k.Mesh();
  for (const s of ['L', 'R']) {
    const J = k.J, f = (p) => (p.x > 0 === (s === 'L') ? 1 : -1);
    const foot = k.tights.clip((p, v) => (k.limb(v) || f(p) < 0 ? -1 : k.ankle - 0.005 - p.y));
    // The sole follows the outline of the foot.
    const pts = foot.v.map((v) => v.p), a = J[`foot${s}`], b = J[`toe${s}`], d = b.clone().sub(a).setY(0).normalize(), side = new k.Vector3(d.z, 0, -d.x);
    const N = 30, c = pts.reduce((x, p) => x.add(p), new k.Vector3()).multiplyScalar(1 / pts.length); c.y = 0;
    const rim = Array.from({ length: N }, (_, i) => { const t = (i / N) * Math.PI * 2, dir = d.clone().multiplyScalar(Math.cos(t)).addScaledVector(side, Math.sin(t)); let r = 0; const g = side.clone().multiplyScalar(Math.cos(t)).addScaledVector(d, -Math.sin(t)); let best = null; for (const p of pts) { const h = p.clone().sub(c).dot(dir); if (h > r) { r = h; best = p; } } return best.clone().setY(0).addScaledVector(dir, 0.004); });
    const w = new Map([[`foot${s}`, 1]]), ring = (y, q) => rim.map((p) => k.vert(p.clone().sub(c).multiplyScalar(q).add(c).setY(y), w, {}, rgb(hex)));
    m.add(k.sheet([ring(-0.016, 0.02), ring(-0.016, 0.97), ring(-0.012, 1), ring(0.004, 1), ring(0.006, 0.97), ring(0.006, 0.02)], true).flip());
    m.add(k.tights.clip((p, v) => { if (k.limb(v) || f(p) < 0 || p.y > k.ankle) return -1; const t = p.clone().sub(a).dot(d) / b.clone().sub(a).dot(d); return 0.13 - Math.abs(t - 0.72); }).inflate(0.004).paint(rgb(hex)));
  }
  return m;
};
const shoes = (k, hex) => k.tights.clip((p, v) => (k.limb(v) ? -1 : k.ankle + 0.02 - p.y)).relax(6).inflate(0.01).map((v) => ({ p: v.p.clone().setY(Math.max(-0.012, v.p.y - 0.006)) })).paint(k.rgb(hex));

/** A short beard and moustache that sit on the face. */
const whiskers = (k, hex, tip = '#8d8781') => {
  const { J, rgb, mix3, smooth, H } = k, s = H / 1.6, e = J.eyeL;
  const field = (p, v) => {
    if ((v.w.get('head') ?? 0) < 0.35) return -1;
    const x = Math.abs(p.x) / s, y = (p.y - e.y) / s, z = (p.z - e.z) / s;
    const lips = Math.hypot(x / 0.026, (y + 0.0665) / 0.0125) - 1; // leaves the mouth free
    const cheek = -0.052 + 0.62 * Math.max(0, x - 0.03) - y;
    return Math.min(cheek, lips * 0.012, z + 0.075, y + 0.17);
  };
  const m = k.body.clip(field).relax(1, 0.4);
  return m.inflate((p) => 0.003 + 0.012 * s * smooth(0, 0.03, field(p, { w: new Map([['head', 1]]) }))).paint((p) => mix3(rgb(hex), rgb(tip), 0.3 + 0.3 * Math.sin(p.x * 700 + p.y * 300)));
};
/** Woven checks, as on a lungi. */
const check = (k, a, b, c) => (p) => { const u = Math.atan2(p.x, p.z) * 2.2, v = p.y * 11, on = (x) => (x - Math.floor(x) < 0.3 ? 1 : 0); return k.mix3(k.mix3(k.rgb(a), k.rgb(b), 0.55 * on(u)), k.rgb(c), 0.5 * on(v)); };

/** Printed cloth: colour bands at the hem and a fine woven change of tone. */
const cloth = (k, base, { band = null, at = 0, width = 0.03, tone = 0.06 } = {}) => {
  const b = k.rgb(base), d = b.map((x) => x * 0.72);
  return (p) => (band && p.y < at + width && p.y > at + width * 0.2 ? k.rgb(band) : k.mix3(b, d, tone * 2 * (0.5 + 0.5 * Math.sin(p.x * 55 + p.y * 21) * Math.cos(p.z * 47 - p.y * 13))));
};
const eyesHair = (k, f, spec, ...more) => { const h = f.hair; for (const m of more) h.add(m); return h; };

function kameez({ skin, dress, band, pants, orna, hair, braid = true, veil = false }) {
  return (k, f) => {
    const { J, H, knee, ankle, waist, rgb, Vector3 } = k, neck = ringNeck(k, 0.115, 0.082, -0.012), hem = knee - 0.06;
    const upper = top(k, { hem: waist - 0.01, neck, sleeve: 1.62, off: 0.01, body: 0.012, arm: 0.004 });
    const lower = k.loft({ top: waist + 0.075, bottom: hem, off: 0.03, flare: 0.075, folds: 9, depth: 0.013, start: 0.002, rows: 26 });
    const paint = cloth(k, dress, { band, at: hem, width: 0.045 });
    const cuff = rgb(band);
    const c = new k.Mesh().add(upper.paint((p, v) => (k.sleeve(p, v) > 1.5 ? cuff : paint(p)))).add(lower.paint(paint));
    const legs = trousers(k, { end: ankle + 0.035, off: 0.022, cuff: 0.012, from: hem + 0.09 }).paint(cloth(k, pants));
    const under = new k.Mesh().add(upper);
    const scarf = k.drape(
      [[0.1, 1.04, -0.15], [0.11, 1.2, -0.14], [0.115, 1.34, -0.06], [0.1, 1.335, 0.035], [0.075, 1.25, 0.125], [0, 1.19, 0.16], [-0.075, 1.25, 0.125], [-0.1, 1.335, 0.035], [-0.115, 1.34, -0.06], [-0.11, 1.2, -0.14], [-0.1, 1.04, -0.15]],
      [[0.03, 1.0, -0.15], [0.035, 1.2, -0.13], [0.055, 1.355, -0.065], [0.052, 1.36, 0.02], [0.04, 1.32, 0.075], [0, 1.3, 0.1], [-0.04, 1.32, 0.075], [-0.052, 1.36, 0.02], [-0.055, 1.355, -0.065], [-0.035, 1.2, -0.13], [-0.03, 1.0, -0.15]],
      { under, off: 0.012, folds: 3, depth: 0.007, rows: 70 }).paint(cloth(k, orna));
    const y = J.eyeL.y / (H / 1.6), z = J.eyeL.z / (H / 1.6), hairs = [cap(k, { hex: hair, lift: 0.02, line: 0.066, burn: 0.03, part: 0.004 })];
    const lean = (t) => (t < 0.35 ? new Map([['head', 1 - t], ['neck', t]]) : new Map([['neck', Math.max(0, 0.65 - t)], ['chest', 1 - Math.max(0, 0.65 - t)]]));
    if (braid) hairs.push(rope(k, [[0, y + 0.03, z - 0.165], [0.0, y - 0.03, z - 0.178], [0.003, y - 0.09, z - 0.165], [0.006, y - 0.17, z - 0.17], [0.008, y - 0.28, z - 0.195], [0.008, y - 0.42, z - 0.19]], (t) => 0.026 * (1 - 0.62 * t) * Math.min(1, t * 6 + 0.6) * (t > 0.97 ? 0.4 : 1), hair, lean, { twist: 13 }));
    else hairs.push(rope(k, [[0, y + 0.03, z - 0.17], [0, y + 0.005, z - 0.2], [0, y - 0.03, z - 0.2], [0, y - 0.055, z - 0.165]], (t) => 0.045 * Math.sin(Math.PI * (0.12 + 0.76 * t)), hair, head));
    return {
      skin: skinPart(k, skin, (p, v) => (k.limb(v) || k.sleeve(p, v) > 0 ? k.sleeve(p, v) < 1.5 : p.y > ankle + 0.06 && neck(p) < -0.03 === false && p.y < J.neck.y + 0.02 && neck(p) > 0.03)),
      cloth: { mesh: c, both: true }, pants: { mesh: legs.add(sandals(k, '#5a3b2a')), both: true }, scarf: { mesh: scarf, both: true },
      hair: { mesh: eyesHair(k, f, null, ...hairs), both: true }, eye: { mesh: f.eye },
    };
  };
}
function shirt({ skin, dress, pants, hair, sleeve = 1.75, collar = true, fold = true, lungi = null, long = false, beard = null, capHat = null, coat = null, line = 0.066, quiff = 0.014, tip = '#33261f', shoe = '#2c2622' }) {
  return (k, f) => {
    const { J, ankle, knee, waist, rgb } = k, neck = ringNeck(k, 0.076, 0.062, 0.0), hem = long ? waist - 0.01 : J.hips.y + 0.05;
    const upper = top(k, { hem, neck, sleeve, off: 0.011, body: 0.02, arm: 0.007 });
    const tone = cloth(k, dress), seam = rgb(dress).map((x) => x * 0.55);
    const front = (p) => (collar && p.z > J.chest.z - 0.02 && Math.abs(p.x) < 0.0045 && (!long || p.y > J.chest.y - 0.08) ? seam : tone(p));
    const c = upper;
    if (long) c.add(k.loft({ top: waist + 0.075, bottom: knee + 0.02, off: 0.03, flare: 0.045, folds: 7, depth: 0.01, start: 0.002, rows: 24 }));
    c.paint(front);
    if (collar) {
      // A band standing at the neck, folded outwards; open at the throat.
      const n = 40, m = 5, near = new k.Near(k.body), s = k.H / 1.6, grid = Array.from({ length: m }, (_, i) => Array.from({ length: n + 1 }, (_, j) => {
        const a = 0.2 + (j / n) * (Math.PI * 2 - 0.4), u = i / (m - 1), up = Math.sin(Math.min(1, u * 1.9) * Math.PI * 0.5), out = u < 0.52 ? 0.004 : 0.006 + (u - 0.52) * 0.012, y = J.neck.y + s * (-0.03 + 0.024 * up * (1 - 0.15 * Math.cos(a)) - 0.012 * Math.cos(a) - Math.max(0, u - 0.52) * (0.07 + 0.045 * k.smooth(0.55, 0.98, Math.cos(a))));
        const dir = new k.Vector3(Math.sin(a), 0, Math.cos(a)); let p = new k.Vector3(0, y, J.neck.z + 0.012 * s).addScaledVector(dir, 0.13);
        for (let q = 0; q < 10; q++) { const { s: d } = near.outside(p); p.addScaledVector(dir, -(d - 0.008 - out) * 0.7); }
        return k.vert(p, near.find(p).v.w, {}, tone(p).map((x) => x * 1.04));
      }));
      const w = k.sheet(grid); w.map((v) => ({ w: new Map([['neck', 0.35], ['chest', 0.65]]) })); c.add(w);
    }
    return {
      skin: skinPart(k, skin, (p, v) => (k.limb(v) || k.sleeve(p, v) > 0 ? k.sleeve(p, v) < sleeve - 0.14 : (shoe !== 'sandal' || p.y > ankle + 0.05) && p.y < J.neck.y + 0.02 && neck(p) > 0.03)),
      cloth: { mesh: c, both: true }, pants: { keep: lungi ? 1 : undefined, mesh: (lungi ? k.loft({ top: J.hips.y + 0.06, bottom: ankle + 0.02, off: 0.03, flare: 0.02, folds: 5, depth: 0.012, rows: 26 }).paint(check(k, ...lungi)) : trousers(k, { end: ankle - 0.005, off: 0.022, cuff: 0.014 }).paint(cloth(k, pants, { tone: 0.03 }))).add(shoe === 'sandal' ? sandals(k, '#4a3222') : shoes(k, shoe)), both: true },
      hair: { keep: beard ? 1 : undefined, mesh: eyesHair(k, f, null, cap(k, { hex: hair, lift: 0.02, line, quiff, back: 0.05, burn: 0.02, part: -0.03, tip }), ...(beard ? [whiskers(k, beard, tip)] : [])), both: true }, eye: { mesh: f.eye },
    };
  };
}

function saree({ skin, dress, band, blouse, hair, tip, full = false }) {
  return (k, f) => {
    const { J, H, ankle, waist, rgb } = k, neck = ringNeck(k, 0.1, 0.078, -0.008), tone = cloth(k, dress, { band, at: ankle - 0.03, width: 0.07 });
    const c = top(k, { hem: waist - 0.02, neck, sleeve: 0.86, off: 0.011, body: 0.004, arm: 0.006 }).paint(rgb(blouse));
    c.add(k.loft({ top: waist + 0.02, bottom: ankle - 0.03, off: 0.032, flare: 0.05, folds: 11, depth: 0.014, start: 0.006, rows: 30, narrow: 0.05 }).paint(tone));
    const under = new k.Mesh(c.v, c.f), s = 1.6 / H, w = waist * s;
    // From the right hip across the front, over the left shoulder and down the back.
    const pallu = k.drape(...(full ? [
      [[-0.1, w - 0.04, -0.13], [-0.19, w - 0.03, 0.0], [-0.13, w - 0.02, 0.15], [0.02, w + 0.0, 0.17], [0.12, w + 0.12, 0.14], [0.165, 1.25, 0.08], [0.17, 1.335, -0.02], [0.17, 1.2, -0.13], [0.17, 1.02, -0.16], [0.17, 0.84, -0.18], [0.17, 0.72, -0.2]],
      [[-0.1, w + 0.13, -0.12], [-0.17, w + 0.17, 0.0], [-0.14, w + 0.26, 0.11], [-0.07, 1.22, 0.17], [0.02, 1.3, 0.13], [0.07, 1.36, 0.05], [0.06, 1.38, -0.04], [0.02, 1.25, -0.13], [0.0, 1.05, -0.16], [0.0, 0.86, -0.18], [0.0, 0.72, -0.2]],
      { under, off: 0.014, folds: 5, depth: 0.006, rows: 84, cols: 15 }] : [
      [[-0.1, w - 0.03, -0.13], [-0.19, w - 0.02, 0.0], [-0.13, w + 0.01, 0.14], [0, w + 0.08, 0.18], [0.06, 1.2, 0.17], [0.075, 1.33, 0.07], [0.08, 1.37, -0.03], [0.05, 1.25, -0.13], [0.03, 1.05, -0.16], [0.02, 0.86, -0.18], [0.02, 0.72, -0.2]],
      [[-0.1, w + 0.1, -0.12], [-0.17, w + 0.12, 0.0], [-0.11, w + 0.17, 0.12], [0.02, w + 0.24, 0.17], [0.13, 1.23, 0.14], [0.155, 1.32, 0.05], [0.155, 1.33, -0.04], [0.15, 1.2, -0.13], [0.15, 1.02, -0.16], [0.16, 0.84, -0.18], [0.16, 0.72, -0.2]],
      { under, off: 0.014, folds: 4, depth: 0.008, rows: 84, cols: 15 }]));
    pallu.map((v, i) => { const u = (i % 15) / 14; return { c: u < 0.09 || u > 0.91 || Math.floor(i / 15) > 79 ? rgb(band) : tone(v.p.clone().setY(2)) }; });
    const y = J.eyeL.y * s, z = J.eyeL.z * s;
    return {
      skin: skinPart(k, skin, (p, v) => (k.limb(v) || k.sleeve(p, v) > 0 ? k.sleeve(p, v) < 0.7 : p.y > ankle + 0.06 && p.y < J.neck.y + 0.02 && neck(p) > 0.03)),
      cloth: { mesh: c, both: true }, scarf: { mesh: pallu, both: true }, pants: { mesh: sandals(k, '#5a3b2a'), both: true },
      hair: { mesh: eyesHair(k, f, null, cap(k, { hex: hair, lift: 0.02, line: 0.066, burn: 0.03, tip }), rope(k, [[0, y + 0.035, z - 0.165], [0, y + 0.01, z - 0.195], [0, y - 0.03, z - 0.195], [0, y - 0.06, z - 0.16]], (t) => 0.047 * Math.sin(Math.PI * (0.12 + 0.76 * t)), hair, head, { tip })), both: true }, eye: { mesh: f.eye },
    };
  };
}
/** Adds a doctor's white coat over the clothes. */
const coat = (inner, { hem = 0.12, length = 'knee' } = {}) => (k, f) => {
  const parts = inner(k, f), { J, waist, knee, rgb, smooth } = k, neck = ringNeck(k, 0.17, 0.088, -0.006), white = rgb('#e4e6e1'), edge = rgb('#b9beb9');
  const m = top(k, { hem: waist - 0.01, neck, sleeve: 1.86, off: 0.03, body: 0.012, arm: 0.013 });
  m.add(k.loft({ top: waist + 0.075, bottom: knee + 0.06, off: 0.055, flare: 0.05, folds: 7, depth: 0.01, start: 0.02, rows: 24 }));
  delete parts.scarf;
  parts.coat = { mesh: m.clip((p) => (p.z > J.chest.z - 0.03 ? Math.abs(p.x) - 0.012 - 0.045 * smooth(waist, knee, p.y) * 0 - 0.03 * smooth(J.chest.y - 0.1, J.neck.y - 0.05, p.y) : 1)).paint((p) => (p.z > J.chest.z && Math.abs(p.x) < 0.024 ? edge : white)), both: true, keep: 0.6 };
  return parts;
};
/**
 * Cloth over the head: it follows hair and bun, hangs from the widest place and stays open at the face.
 * `front` is how far forward of the eyes the edge lies, `end` the height of the lower edge at the back and at the face.
 */
function hood(k, over, { front, end, off = 0.008, fold = 0.004, paint, rows = 26, cols = 61, flare = 0, hug = 0.985 }) {
  const { J, H, vert, sheet, smooth, lerp, Vector3 } = k, s = H / 1.6, e = J.eyeL, cz = e.z - 0.088 * s;
  const pts = [...k.body.v.filter((v) => (v.w.get('head') ?? 0) + (v.w.get('neck') ?? 0) > 0.6), ...over.flatMap((m) => m.v)].map((v) => v.p);
  let top = 0; for (const p of pts) top = Math.max(top, p.y);
  const low = e.y + Math.min(...end) * s, A = 72, rings = [];
  let last = new Array(A).fill(0);
  for (let i = 0; i < rows; i++) {
    const t = i / (rows - 1), y = i === 0 ? top + off : lerp(top + off, low, t ** 1.5), near = pts.filter((p) => Math.abs(p.y - y) < 0.016 * s);
    let r = Array.from({ length: A }, (_, j) => { const a = (j / A) * Math.PI * 2, x = Math.sin(a), z = Math.cos(a); let m = 0; for (const p of near) m = Math.max(m, p.x * x + (p.z - cz) * z); return m + off; });
    for (let q = 0; q < 4; q++) { const o = r.slice(); r = o.map((v, j) => Math.max(v * 0.6, 0) + (o[(j + 1) % A] + o[(j + A - 1) % A]) * 0.2); }
    r = r.map((v, j) => Math.max(v, last[j] * hug)); last = r;
    if (i === 0) r = r.map(() => 0.002);
    rings.push({ y, r });
  }
  const grid = rings.map(({ y, r }, i) => {
    const radius = (a) => { const f = (((a / (Math.PI * 2)) % 1) + 1) % 1 * A, j = Math.floor(f); return lerp(r[j % A], r[(j + 1) % A], f - j); };
    // Half the arc round the back that lies behind the front edge.
    const edge = e.z + front * s - 0.03 * s * smooth(0.0, -0.13, (y - e.y) / s);
    let half = Math.PI; for (let q = 0; q < 90; q++) { const a = Math.PI - (q / 90) * Math.PI; if (cz - Math.cos(a) * radius(Math.PI - a) <= edge) { half = a; break; } }
    return Array.from({ length: cols }, (_, j) => {
      const u = j / (cols - 1), b = (u * 2 - 1) * half, a = Math.PI + b, down = smooth(0.35, 1, i / (rows - 1));
      const q = radius(a) + s * (fold * (0.4 + down) * Math.sin(b * 11 + i * 0.12) * Math.min(1, i / 5) + flare * down * down), side = Math.abs(u * 2 - 1);
      const yy = Math.max(y, e.y + s * lerp(end[0], end[1], smooth(0.35, 1, side)));
      const h = smooth(-0.17, -0.06, (yy - e.y) / s), w = new Map([['head', h], ['neck', (1 - h) * 0.6], ['chest', (1 - h) * 0.4]]);
      return vert(new Vector3(Math.sin(a) * q, yy, cz + Math.cos(a) * q), w, {}, paint(u, i / (rows - 1), b, yy));
    });
  });
  return sheet(grid).flip();
}
/** The end of the saree drawn over the hair, and a wet checked gamcha on top that the app shows only while the head is hot. */
const covered = (inner, { dress, band }) => (k, f) => {
  const parts = inner(k, f), { rgb, mix3 } = k, tone = rgb(dress), edge = rgb(band), on = (x) => (x - Math.floor(x) < 0.36 ? 1 : 0);
  const veil = hood(k, [parts.hair.mesh], { front: -0.052, end: [-0.2, -0.2], flare: 0.03, off: 0.006, paint: (u) => (Math.min(u, 1 - u) < 0.045 ? edge : mix3(tone, tone.map((x) => x * 0.72), 0.12 + 0.1 * Math.sin(u * 60))) });
  parts.wrap = { mesh: hood(k, [parts.hair.mesh, veil], { front: 0.005, end: [-0.01, 0.04], off: 0.008, fold: 0.004, hug: 0.955, rows: 30, cols: 85, paint: (u, t, b, y) => mix3(mix3(rgb('#a83a34'), rgb('#e6d6bd'), 0.72 * on(b * 3.4)), rgb('#7d2526'), 0.6 * on(y * 34)) }), both: true, keep: 1 };
  parts.scarf.mesh.add(veil);
  return parts;
};
const lighter = (dress, keep) => (k, f) => { const parts = dress(k, f); for (const [n, p] of Object.entries(parts)) p.keep ??= keep[n] ?? keep.all; return parts; };
const KEEP = { skin: 0.42, cloth: 0.6, scarf: 0.7, pants: 0.6, hair: 0.75, eye: 0.6, all: 0.6 };

export const PEOPLE = {
  mitu: { sex: 'female', age: { young: 1 }, build: { 'averagemuscle-minweight': 0.35 }, hairColor: '#1a110d', dress: lighter(kameez({ skin: SKIN.warm, dress: '#3f7f78', band: '#d9a65a', pants: '#e6d9c0', orna: '#dca45c', hair: '#1a110d' }), KEEP) },
  rafi: { sex: 'male', age: { young: 1 }, build: { 'averagemuscle-minweight': 0.4 }, hairColor: '#17100d', brow: 1.35, dress: lighter(shirt({ skin: SKIN.warm, dress: '#7d98a8', pants: '#3b4149', hair: '#17100d' }), KEEP) },
  rakib: { sex: 'male', age: { young: 1 }, build: { 'averagemuscle-minweight': 0.55 }, hairColor: '#17100d', brow: 1.25, dress: lighter(shirt({ skin: SKIN.warm, dress: '#c98f5a', pants: '#46525c', hair: '#17100d', sleeve: 0.66, collar: false, shoe: 'sandal', quiff: 0.02 }), KEEP) },
  tanvir: { sex: 'male', age: { young: 1 }, build: { 'averagemuscle-averageweight': 0.75 }, hairColor: '#1d1511', brow: 1.4, dress: lighter(shirt({ skin: SKIN.deep, dress: '#6f9a94', lungi: ['#5a6f9a', '#d8cfb8', '#36466b'], hair: '#1d1511', sleeve: 0.66, collar: false, beard: '#231a15', shoe: 'sandal', quiff: 0.008 }), KEEP) },
  khala: { sex: 'female', age: { young: 0.45, old: 0.55 }, build: { 'averagemuscle-averageweight': 0.8 }, hairColor: '#4a423d', dress: lighter(saree({ skin: SKIN.deep, dress: '#8c5a66', band: '#e0c08a', blouse: '#5b3a4a', hair: '#3c3430', tip: '#8a827b' }), KEEP) },
  chacha: { sex: 'male', age: { young: 0.25, old: 0.75 }, build: { 'averagemuscle-minweight': 0.5 }, hairColor: '#8d857e', brow: 1.3, dress: lighter(shirt({ skin: SKIN.deep, dress: '#d9d2c0', fold: false, long: true, lungi: ['#4c6b74', '#c9c2a8', '#2f474f'], hair: '#7d766f', tip: '#c9c4bd', beard: '#cfcac3', shoe: 'sandal', quiff: 0.004 }), KEEP) },
  rahima: { sex: 'female', age: { young: 0.62, old: 0.38 }, build: { 'averagemuscle-averageweight': 0.45 }, hairColor: '#241a16', dress: lighter(covered(saree({ skin: SKIN.warm, dress: '#4f8274', band: '#d9925a', blouse: '#8a4a3c', hair: '#241a16', tip: '#4d3f37', full: true }), { dress: '#4f8274', band: '#d9925a' }), KEEP) },
  shiuli: { sex: 'female', age: { young: 1 }, build: { 'averagemuscle-minweight': 0.45 }, hairColor: '#17100d', dress: lighter(kameez({ skin: SKIN.warm, dress: '#b5626a', band: '#ecc98c', pants: '#e9dcc4', orna: '#e6b98a', hair: '#17100d' }), KEEP) },
  karim: { sex: 'male', age: { young: 0.5, old: 0.5 }, build: { 'averagemuscle-minweight': 0.55 }, hairColor: '#3a302b', brow: 1.35, dress: lighter(shirt({ skin: SKIN.deep, dress: '#c3b48f', lungi: ['#3f6b62', '#d2c9ab', '#264540'], hair: '#3a302b', tip: '#7f766f', sleeve: 1.2, beard: '#4b423c', shoe: 'sandal', quiff: 0.006 }), KEEP) },
  pahara: { sex: 'male', age: { young: 0.4, old: 0.6 }, build: { 'averagemuscle-averageweight': 0.6 }, hairColor: '#4a423d', brow: 1.5, dress: lighter(shirt({ skin: SKIN.deep, dress: '#a08a58', pants: '#6d6040', hair: '#4a423d', tip: '#8f867e', sleeve: 1.7, shoe: '#2c2622', quiff: 0.004 }), KEEP) },
  daktar: { sex: 'female', age: { young: 0.7, old: 0.3 }, build: { 'averagemuscle-averageweight': 0.5 }, hairColor: '#201713', dress: lighter(coat(saree({ skin: SKIN.light, dress: '#5f7f9a', band: '#d8c9a4', blouse: '#48657d', hair: '#201713', tip: '#463730' })), KEEP) },
};
