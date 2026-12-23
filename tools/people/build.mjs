// Builds the clothed people of the lessons from MakeHuman's CC0 base mesh.
// node tools/people/build.mjs <folder with base.obj, default.mhskel, default_weights.mhw, t/*.target> [name ...]
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Document, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import { BufferGeometry, Color, BufferAttribute, DoubleSide, Ray, Vector3 } from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { drawEye, drawFace, faceMap } from './face.mjs';
import { MakeHuman } from './mh.mjs';
import { Mesh, Near, clamp01, lerp, sheet, smooth, spline, vert } from './mesh.mjs';
import { PEOPLE } from './people.mjs';

const [, , src, ...only] = process.argv;
if (!src) throw new Error('folder of the MakeHuman files needed');
const out = join(dirname(fileURLToPath(import.meta.url)), '../../public/models/people');
mkdirSync(out, { recursive: true });
await MeshoptEncoder.ready; await MeshoptSimplifier.ready;
const mh = new MakeHuman(src), map = faceMap(mh);
const rgb = (hex) => { const c = new Color(hex); return [c.r, c.g, c.b]; };
const mix3 = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));

// The bones that move at run time, and the full skeleton's bones that follow each of them.
const SIDES = ['L', 'R'];
const BONES = [
  ['hips', null, 'root'], ['belly', 'hips', 'spine04'], ['chest', 'belly', 'spine02'], ['neck', 'chest', 'neck01'], ['head', 'neck', 'head'],
  ...SIDES.flatMap((s) => [
    [`eye${s}`, 'head', `eye.${s}`],
    [`clavicle${s}`, 'chest', `clavicle.${s}`], [`arm${s}`, `clavicle${s}`, `upperarm01.${s}`], [`fore${s}`, `arm${s}`, `lowerarm01.${s}`], [`hand${s}`, `fore${s}`, `wrist.${s}`], [`grip${s}`, `hand${s}`, `finger3-1.${s}`],
    [`thigh${s}`, 'hips', `upperleg01.${s}`], [`shin${s}`, `thigh${s}`, `lowerleg01.${s}`], [`foot${s}`, `shin${s}`, `foot.${s}`],
  ]),
];
const byMh = new Map(BONES.map(([n, , b]) => [b, n]));
byMh.set('spine05', 'hips'); byMh.set('spine03', 'belly');
for (const s of SIDES) { byMh.set(`shoulder01.${s}`, `clavicle${s}`); for (const f of [2, 4, 5]) byMh.set(`finger${f}-1.${s}`, `grip${s}`); }
const follow = (b) => { for (let x = b; x; x = mh.bones[x].parent) if (byMh.has(x)) return byMh.get(x); return 'hips'; };

const FACE = {
  blink: { 'eye-left-closure': 1, 'eye-right-closure': 1 },
  worry: { 'eyebrows-left-inner-up': 0.9, 'eyebrows-right-inner-up': 0.9, 'mouth-depression': 0.35, 'eye-left-opened-up': 0.25, 'eye-right-opened-up': 0.25 },
  ease: { 'mouth-corner-puller': 0.45, 'eye-left-slit': 0.18, 'eye-right-slit': 0.18 },
  breath: { 'mouth-parling': 0.5, 'mouth-open': 0.12 },
};
const weights = mh.base.map(() => new Map());
for (const [b, list] of Object.entries(mh.weights)) { const n = follow(b); for (const [i, w] of list) if (w > 0) weights[i].set(n, (weights[i].get(n) ?? 0) + w); }
for (const m of weights) { let s = 0; for (const w of m.values()) s += w; if (s) for (const [k, w] of m) m.set(k, w / s); }
const deltas = Object.fromEntries(Object.entries(FACE).map(([k, mix]) => [k, mh.delta(mix)]));

function figure(spec) {
  const race = { caucasian: 0.5, asian: 0.27, african: 0.23 };
  const mix = {};
  for (const [age, a] of Object.entries(spec.age)) {
    for (const [r, w] of Object.entries(race)) mix[`${r}-${spec.sex}-${age}`] = w * a;
    // Shares of the body shapes add up to one; what a person leaves open is the middle shape of their sex, which also carries the face.
    const build = { ...spec.build }, rest = 1 - Object.values(build).reduce((x, w) => x + w, 0);
    if (rest > 0) build['averagemuscle-averageweight'] = (build['averagemuscle-averageweight'] ?? 0) + rest;
    for (const [k, w] of Object.entries(build)) mix[`universal-${spec.sex}-${age}-${k}`] = w * a;
  }
  let raw = mh.shape(mix);
  // Joints come from the untouched hands; the curl is only for the visible surface.
  const J = Object.fromEntries(BONES.map(([n, , b]) => [n, mh.joint(raw, b)]));
  for (const s of SIDES) { J[`tip${s}`] = mh.joint(raw, `finger3-3.${s}`, 'tail'); J[`toe${s}`] = mh.joint(raw, `toe2-1.${s}`); }
  J.crown = mh.joint(raw, 'head', 'tail');
  // The way each palm faces at rest, from the line across the knuckles.
  for (const s of SIDES) {
    const across = mh.joint(raw, `finger2-1.${s}`).sub(mh.joint(raw, `finger5-1.${s}`)), n = J[`tip${s}`].clone().sub(J[`hand${s}`]).cross(across).normalize();
    J[`palm${s}`] = n.y > 0 ? n.negate() : n;
  }
  raw = mh.relaxHands(raw, spec.curl ?? 1);
  let floor = Infinity;
  for (const i of mh.groups.get('body').flat()) floor = Math.min(floor, raw[i][1]);
  for (const p of raw) p[1] -= floor;
  for (const [n, p] of Object.entries(J)) if (!n.startsWith('palm')) p.y -= floor;

  const take = (...names) => {
    const ids = new Map(), v = [], f = [];
    const id = (i) => { if (!ids.has(i)) { ids.set(i, v.length); v.push(vert(new Vector3(...raw[i]), weights[i], Object.fromEntries(Object.entries(deltas).filter(([, d]) => d.has(i)).map(([k, d]) => [k, new Vector3(...d.get(i))])), null, map.uv[i])); } return ids.get(i); };
    for (const n of names) for (const q of mh.groups.get(n)) { const k = q.map(id); f.push([k[0], k[1], k[2]]); if (k[3] !== undefined) f.push([k[0], k[2], k[3]]); }
    return new Mesh(v, f);
  };
  const body = take('body'), tights = take('helper-tights');
  const along = (p, a, b) => { const d = b.clone().sub(a); return p.clone().sub(a).dot(d) / d.lengthSq(); };
  const armW = (v, s) => (v.w.get(`arm${s}`) ?? 0) + (v.w.get(`fore${s}`) ?? 0) + (v.w.get(`hand${s}`) ?? 0) + (v.w.get(`grip${s}`) ?? 0);
  const limb = (v) => { for (const s of SIDES) if (armW(v, s) > 0.5) return s; return null; };
  /** 0 at the shoulder, 1 at the elbow, 2 at the wrist. */
  const sleeve = (p, v) => { const s = p.x > 0 ? 'L' : 'R'; if (armW(v, s) < 0.35) return -1; const u = along(p, J[`arm${s}`], J[`fore${s}`]); return u < 1 ? u : 1 + Math.max(0, along(p, J[`fore${s}`], J[`hand${s}`])); };
  const H = J.crown.y; // scale reference
  const waist = lerp(J.hips.y, J.belly.y, 1.25), knee = (J.shinL.y + J.shinR.y) / 2, ankle = (J.footL.y + J.footR.y) / 2;
  const kit = { J, body, tights, take, sleeve, limb, along, waist, knee, ankle, H };

  /** A hanging skirt of any length, shaped by what is under it. */
  kit.loft = ({ top, bottom, off = 0.02, flare = 0.03, folds = 14, depth = 0.012, rows = 22, cols = 72, start = -0.004, narrow = 0 }) => {
    const all = tights.v.filter((v) => !limb(v));
    const trunk = new Near(new Mesh(all, []), 0.05);
    const grid = [];
    const cx = 0, support = (y) => {
      const pts = all.filter((v) => Math.abs(v.p.y - y) < 0.022);
      const cz = pts.reduce((a, v) => a + v.p.z, 0) / pts.length;
      const h = Array.from({ length: cols }, (_, j) => { const a = (j / cols) * Math.PI * 2, x = Math.sin(a), z = Math.cos(a); let m = 0; for (const q of pts) m = Math.max(m, (q.p.x - cx) * x + (q.p.z - cz) * z); return m; });
      for (let q = 0; q < 5; q++) { const o = h.slice(); for (let j = 0; j < cols; j++) h[j] = Math.max(o[j] * 0.6 + (o[(j + 1) % cols] + o[(j + cols - 1) % cols]) * 0.2, o[j] * 0.985); }
      return { cz, h };
    };
    // Support distances describe the outline that a cloth pulled around would take.
    const point = ({ cz, h }, j, extra) => {
      const a = (j / cols) * Math.PI * 2, d = (Math.PI * 2) / cols, g = (h[(j + 1) % cols] - h[(j + cols - 1) % cols]) / (2 * d), r = h[j] + extra;
      return new Vector3(cx + r * Math.sin(a) + g * Math.cos(a), 0, cz + r * Math.cos(a) - g * Math.sin(a));
    };
    for (let i = 0; i < rows; i++) {
      const t = i / (rows - 1), y = lerp(top, bottom, t), s = support(Math.max(y, ankle + 0.02));
      grid.push(Array.from({ length: cols }, (_, j) => {
        const a = (j / cols) * Math.PI * 2;
        const wave = Math.sin(a * folds + Math.sin(a * 3) * 1.3) * 0.6 + Math.sin(a * folds * 0.53 + 1.7) * 0.4;
        const p = point(s, j, lerp(start, off, smooth(0, 0.3, t)) + flare * t * t + wave * depth * smooth(0.05, 0.9, t));
        p.x *= 1 - narrow * t; p.y = y;
        const side = smooth(-0.09, 0.09, p.x), leg = smooth(J.hips.y + 0.09, J.hips.y - 0.1, y), low = smooth(knee + 0.09, knee - 0.09, y) * 0.92;
        const w = new Map([['hips', 1 - leg * 0.94]]);
        if (y > J.hips.y) { const b = smooth(J.hips.y, J.belly.y + 0.04, y); w.set('belly', b); w.set('hips', 1 - b); }
        for (const [k, q] of [['L', side], ['R', 1 - side]]) { w.set(`thigh${k}`, leg * 0.94 * q * (1 - low)); w.set(`shin${k}`, leg * 0.94 * q * low); }
        let sum = 0; for (const x of w.values()) sum += x; for (const [k, x] of w) w.set(k, x / sum);
        // Around the hips it moves with the body, so no gap opens between a top and its skirt.
        const own = smooth(J.hips.y - 0.02, J.hips.y + 0.05, y);
        if (own > 0) { const mix = new Map(); for (const [k, x] of w) mix.set(k, x * (1 - own)); for (const [k, x] of trunk.find(p).v.w) mix.set(k, (mix.get(k) ?? 0) + x * own); return vert(p, mix, {}, [1, 1, 1]); }
        return vert(p, w, {}, [1, 1, 1]);
      }));
    }
    const m = sheet(grid, true).flip(), last = (rows - 1) * cols, y = m.v.map((v) => v.p.y);
    m.v.forEach((v, i) => { v.i = i; });
    return m.relax(3, 0.5, (p, v) => (v.i < cols * 2 || v.i >= last ? 1 : 0)).map((v, i) => ({ p: v.p.clone().setY(y[i]) }));
  };
  /** Cloth laid over the body between two guide lines. */
  kit.drape = (a, b, { rows = 60, cols = 11, off = 0.01, under, folds = 3, depth = 0.006, free = 0 }) => {
    const near = new Near(under);
    const s = (y) => y * (H / 1.6);
    const grid = Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => {
      const t = i / (rows - 1), u = j / (cols - 1), p = new Vector3(...spline(a, t)).lerp(new Vector3(...spline(b, t)), u);
      p.set(s(p.x), s(p.y), s(p.z));
      return vert(p, new Map(), {}, [1, 1, 1]);
    }));
    const m = sheet(grid);
    for (let k = 0; k < 14; k++) {
      m.relax(1, 0.35, (p, v) => 0);
      m.map((v) => { const { h, s: d } = near.outside(v.p); const push = off - d; return push > 0 || (h.d < 0.1 && d > off * 1.4 && !free) ? { p: v.p.clone().addScaledVector(h.n, push > 0 ? push : Math.max(-0.03, push)) } : {}; });
    }
    // It hangs from the shoulders: sitting down must not fold its ends outwards.
    const hang = (w) => { const o = new Map(); for (const [k, x] of w) { const n = /hips|thigh|shin/.test(k) ? 'belly' : k; o.set(n, (o.get(n) ?? 0) + x); } return o; };
    m.map((v, i) => { const u = (i % cols) / (cols - 1), h = near.find(v.p); return { w: hang(h.v.w), p: v.p.clone().addScaledVector(h.n, (0.5 + 0.5 * Math.sin(u * Math.PI * 2 * folds + 0.6)) * depth) }; });
    return m;
  };
  return kit;
}

/** Eyes and lashes. Brows and lips are drawn on the face map. */
function face(kit, spec) {
  const { J, take } = kit, parts = { eye: new Mesh(), hair: new Mesh() };
  for (const s of SIDES) {
    const k = s === 'L' ? 'l' : 'r', c = J[`eye${s}`], ball = take(`helper-${k}-eye`), w = new Map([[`eye${s}`, 1]]), R = 13, N = 22;
    let r = 0; for (const v of ball.v) r = Math.max(r, v.p.distanceTo(c));
    // The front of the ball, finest where the iris is; the clear bulge over the iris stands out a little.
    parts.eye.add(sheet(Array.from({ length: R }, (_, i) => Array.from({ length: N }, (_, j) => {
      const a = (i / (R - 1)) ** 1.15 * 1.75 + 0.004, t = (j / N) * Math.PI * 2, x = Math.sin(a) * Math.cos(t), y = Math.sin(a) * Math.sin(t), q = Math.min(1, Math.sin(Math.min(a, 1.57)));
      return vert(new Vector3(x, y, Math.cos(a)).multiplyScalar(r * (1 + 0.035 * smooth(0.62, 0.25, a))).add(c), w, {}, [1, 1, 1], [0.5 + 0.5 * q * Math.cos(t), 0.5 + 0.5 * q * Math.sin(t)]);
    })), true));
    for (const l of ['1', '2']) {
      const m = take(`helper-${k}-eyelashes-${l}`), up = l === '2', d = m.v.map((v) => Math.hypot(v.p.x - c.x, v.p.y - c.y, v.p.z - c.z)), near = Math.min(...d), far = Math.max(...d), x0 = Math.min(...m.v.map((v) => v.p.x)), x1 = Math.max(...m.v.map((v) => v.p.x));
      const long = (up ? (spec.sex === 'female' ? 0.62 : 0.42) : 0.28);
      // Lashes are cut out strand by strand on the phone: along the lid, and from root to tip.
      m.map((v, i) => { const o = clamp01((d[i] - near) / (far - near)); return { p: v.p.clone().sub(c).multiplyScalar(lerp(1, (near + (far - near) * o * long) / d[i], 1)).add(c), u: [(v.p.x - x0) / (x1 - x0), o * 0.49] }; });
      parts.hair.add(m.paint(rgb(up ? '#0f0a08' : '#2a1c16')));
    }
  }
  return parts;
}
/** How much open sky each vertex sees, so folds, the neck and the roots of the hair lie in soft shadow. */
function shade(parts) {
  const list = Object.entries(parts).filter(([n]) => n !== 'wrap' && n !== 'eye'), pos = [], idx = [];
  for (const [n, { mesh }] of list) { const o = pos.length / 3; for (const v of mesh.v) pos.push(v.p.x, v.p.y, v.p.z); for (const t of mesh.f) if (n !== 'hair' || t.every((i) => (mesh.v[i].u?.[1] ?? 1) > 0.5)) idx.push(...t.map((i) => i + o)); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setIndex(idx);
  const bvh = new MeshBVH(g), RAYS = 40, ray = new Ray(), up = new Vector3(0, 0, 1), q = new Vector3();
  const dirs = Array.from({ length: RAYS }, (_, i) => { const u = (i + 0.5) / RAYS, a = i * 2.399963; return new Vector3(Math.sqrt(u) * Math.cos(a), Math.sqrt(u) * Math.sin(a), Math.sqrt(1 - u)); });
  const open = (p, n) => {
    let s = 0; const t = Math.abs(n.z) > 0.9 ? q.set(1, 0, 0) : q.copy(up), a = t.clone().cross(n).normalize(), b = n.clone().cross(a);
    for (const d of dirs) { ray.origin.copy(p).addScaledVector(n, 0.0025); ray.direction.set(0, 0, 0).addScaledVector(a, d.x).addScaledVector(b, d.y).addScaledVector(n, d.z); const h = bvh.raycastFirst(ray, DoubleSide); s += h && h.distance < 0.14 ? h.distance / 0.14 : 1; }
    return s / RAYS;
  };
  for (const [part, { mesh }] of list) {
    const n = mesh.normals(), nb = mesh.neighbours(); let a = mesh.v.map((v, i) => (part === 'skin' ? open(v.p, n[i]) : Math.max(open(v.p, n[i]), open(v.p, n[i].clone().negate()))));
    a = a.map((x, i) => { let s = x * 2, c = 2; for (const j of nb[i]) { s += a[j]; c++; } return s / c; });
    const low = part === 'skin' ? [0.36, 0.2, 0.15] : [0.42, 0.4, 0.42];
    mesh.map((v, i) => { const k = clamp01(a[i] * 1.12); return { c: v.c.map((x, j) => x * lerp(low[j], 1, k)) }; });
  }
}
const H = (kit) => kit.H / 1.6;

function simplify(m, ratio, lock) {
  if (ratio >= 1) return m;
  const pos = new Float32Array(m.v.flatMap((v) => v.p.toArray())), n = m.normals(), at = new Float32Array(m.v.flatMap((v, i) => [...n[i].toArray(), ...v.c]));
  const idx = new Uint32Array(m.f.flat());
  const [r] = MeshoptSimplifier.simplifyWithAttributes(idx, pos, 3, at, 6, [0.4, 0.4, 0.4, 0.5, 0.5, 0.5], lock ? new Uint8Array(m.v.map((v) => (lock(v.p, v) ? 1 : 0))) : null, Math.floor((idx.length * ratio) / 3) * 3, 0.02);
  const f = []; for (let i = 0; i < r.length; i += 3) f.push([r[i], r[i + 1], r[i + 2]]);
  return new Mesh(m.v, f).compact();
}

async function write(name, spec) {
  const kit = figure(spec), { J } = kit;
  const f = face(kit, spec), k = { ...kit, Mesh, Near, rgb, mix3, smooth, lerp, clamp01, sheet, spline, vert, Vector3 };
  const parts = spec.dress(k, f);
  // The scalp darkens towards the hair, and what lies well under the hair is left out.
  const onHead = (v) => (v.w.get('head') ?? 0) + (v.w.get('neck') ?? 0) > 0.6, root = (p, v) => (onHead(v) && k.scalp ? k.scalp(p) : -1);
  parts.skin.mesh = parts.skin.mesh.drop((p, v) => root(p, v) > 0.022 && !k.byEar(p)).map((v) => ({ c: mix3(v.c, k.scalpTone, 0.88 * smooth(-0.009, 0.007, root(v.p, v))) }));
  shade(parts);
  const doc = new Document(), buf = doc.createBuffer(), skin = doc.createSkin(), scene = doc.createScene();
  const nodes = new Map();
  for (const [n, parent] of BONES) {
    const node = doc.createNode(n), p = J[n].clone().sub(parent ? J[parent] : new Vector3());
    node.setTranslation(p.toArray()); nodes.set(n, node); skin.addJoint(node);
    (parent ? nodes.get(parent) : scene).addChild(node);
  }
  const inv = new Float32Array(BONES.flatMap(([n]) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -J[n].x, -J[n].y, -J[n].z, 1]));
  skin.setInverseBindMatrices(doc.createAccessor().setType('MAT4').setArray(inv).setBuffer(buf)).setSkeleton(nodes.get('hips'));
  // Ends of limbs, for aiming poses.
  scene.setExtras({ ends: Object.fromEntries(['tipL', 'tipR', 'toeL', 'toeR', 'palmL', 'palmR', 'crown'].map((k) => [k, J[k].toArray().map((x) => +x.toFixed(4))])) });
  const order = BONES.map(([n]) => n);
  let tris = 0; const report = {};
  for (const [part, given] of Object.entries(parts)) {
    let m = simplify(given.mesh.compact(), given.keep ?? 1, given.lock);
    const n = m.normals(), acc = (type, Arr, data) => doc.createAccessor().setType(type).setArray(new Arr(data)).setBuffer(buf);
    const top = m.v.map((v) => { const l = [...v.w].filter(([, w]) => w > 0.004).sort((a, b) => b[1] - a[1]).slice(0, 4); const s = l.reduce((a, [, w]) => a + w, 0); return l.map(([b, w]) => [order.indexOf(b), w / s]); });
    const four = (k) => top.flatMap((l) => [0, 1, 2, 3].map((i) => l[i]?.[k] ?? 0));
    const prim = doc.createPrimitive().setIndices(acc('SCALAR', Uint32Array, m.f.flat()))
      .setAttribute('POSITION', acc('VEC3', Float32Array, m.v.flatMap((v) => v.p.toArray())))
      .setAttribute('NORMAL', acc('VEC3', Float32Array, n.flatMap((x) => x.toArray())))
      .setAttribute('COLOR_0', acc('VEC3', Float32Array, m.v.flatMap((v) => v.c)))
      .setAttribute('TEXCOORD_0', acc('VEC2', Float32Array, m.v.flatMap((v) => (v.u ?? [0, 1]).map(clamp01))))
      .setAttribute('JOINTS_0', acc('VEC4', Uint8Array, four(0)))
      .setAttribute('WEIGHTS_0', acc('VEC4', Float32Array, four(1)))
      .setMaterial(doc.createMaterial(part).setDoubleSided(!!given.both).setExtras(part === 'skin' ? { brow: rgb(spec.hairColor), thick: spec.brow ?? 1, age: spec.age.old ?? 0, lip: spec.sex === 'female' ? 0.9 : 0.3 } : {}));
    const shapes = Object.keys(FACE).filter((k) => m.v.some((v) => v.m[k]));
    const mesh = doc.createMesh(part).addPrimitive(prim);
    if (shapes.length && spec.face !== false) {
      const all = Object.keys(FACE);
      for (const k of all) {
        const moved = new Mesh(m.v.map((v) => (v.m[k] ? { ...v, p: v.p.clone().add(v.m[k]) } : v)), m.f), mn = moved.normals();
        prim.addTarget(doc.createPrimitiveTarget(k).setAttribute('POSITION', acc('VEC3', Float32Array, m.v.flatMap((v) => (v.m[k] ?? new Vector3()).toArray()))).setAttribute('NORMAL', acc('VEC3', Float32Array, mn.flatMap((x, i) => x.clone().sub(n[i]).toArray()))));
      }
      mesh.setExtras({ targetNames: all }).setWeights(all.map(() => 0));
    }
    scene.addChild(doc.createNode(part).setMesh(mesh).setSkin(skin));
    tris += m.f.length; report[part] = m.f.length;
  }
  const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
  await doc.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 14, quantizeNormal: 8, quantizeColor: 8, quantizeTexcoord: 14, quantizeWeight: 8 }));
  const bin = await io.writeBinary(doc);
  const { writeFileSync } = await import('node:fs');
  writeFileSync(join(out, `${name}.glb`), bin);
  console.log(name, `${(bin.length / 1024).toFixed(0)} KB`, tris, 'tris', JSON.stringify(report), 'height', kit.H.toFixed(2));
}
// The two pictures all people share: a face in four grey sheets, and an eye.
if (!only.length || only.includes('maps')) {
  const S = 768, sheets = await Promise.all(drawFace(S).sheets.map((s) => sharp(Buffer.from(s)).grayscale().png().toBuffer()));
  await sharp({ create: { width: S * 2, height: S * 2, channels: 3, background: '#000' } }).composite(sheets.map((input, i) => ({ input, left: (i % 2) * S, top: (i >> 1) * S }))).webp({ quality: 78, effort: 6 }).toFile(join(out, 'face.webp'));
  await sharp(Buffer.from(drawEye(512))).resize(256).webp({ quality: 88, effort: 6 }).toFile(join(out, 'eye.webp'));
}
for (const [name, spec] of Object.entries(PEOPLE)) if (!only.length || only.includes(name)) await write(name, spec);
