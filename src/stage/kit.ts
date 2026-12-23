import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export type P3 = [number, number, number];
type Paint = string | ((p: THREE.Vector3, n: THREE.Vector3) => THREE.Color);
interface Put { at?: P3; turn?: P3; scale?: P3 | number; }
const RAD = THREE.MathUtils.DEG2RAD;

/** Small repeatable noise, so a place looks the same on every device and in every still image. */
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/** Collects shapes and merges them into one mesh with painted vertices: one draw call for a whole room. */
export class Kit {
  private readonly list: THREE.BufferGeometry[] = [];
  constructor(readonly high: boolean) {}

  add(g: THREE.BufferGeometry, paint: Paint | null, { at = [0, 0, 0], turn = [0, 0, 0], scale = 1 }: Put = {}) {
    const flat = g;
    for (const k of Object.keys(flat.attributes)) if (k !== 'position' && k !== 'normal' && !(k === 'color' && !paint)) flat.deleteAttribute(k);
    flat.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(turn[0] * RAD, turn[1] * RAD, turn[2] * RAD, 'YXZ')), typeof scale === 'number' ? new THREE.Vector3(scale, scale, scale) : new THREE.Vector3(...scale)));
    if (!flat.index) flat.setIndex([...Array(flat.attributes.position!.count).keys()]);
    if (!paint) { this.list.push(flat); return this; }
    const pos = flat.attributes.position!, nor = flat.attributes.normal!, col = new Float32Array(pos.count * 3), p = new THREE.Vector3(), n = new THREE.Vector3();
    const flatCol = typeof paint === 'string' ? new THREE.Color(paint) : null;
    for (let i = 0; i < pos.count; i++) (flatCol ?? (paint as Exclude<Paint, string>)(p.fromBufferAttribute(pos, i), n.fromBufferAttribute(nor, i))).toArray(col, i * 3);
    flat.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.list.push(flat);
    return this;
  }
  box(size: P3, paint: Paint, put: Put = {}) { return this.add(new THREE.BoxGeometry(...size), paint, put); }
  /** Soft-edged box, for cushions, cloth and worn wood. */
  soft(size: P3, r: number, paint: Paint, put: Put = {}) { return this.add(new RoundedBoxGeometry(...size, this.high ? 3 : 2, r), paint, put); }
  rod(a: P3, b: P3, r: number, paint: Paint, r2 = r) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r2, r, d.length(), this.high ? 10 : 6);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()));
    return this.add(g, paint, { at: A.add(B).multiplyScalar(0.5).toArray() as P3 });
  }
  pipe(points: P3[], r: number, paint: Paint, steps = 20) {
    return this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), steps, r, this.high ? 8 : 5), paint);
  }
  /** Turned shape from a profile of [radius, height]. */
  turned(profile: [number, number][], paint: Paint, put: Put = {}, seg = this.high ? 20 : 12) { return this.add(new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), seg), paint, put); }
  ball(r: number, paint: Paint, put: Put = {}) { return this.add(new THREE.IcosahedronGeometry(r, this.high ? 3 : 2), paint, put); }
  ring(r: number, tube: number, paint: Paint, put: Put = {}) { return this.add(new THREE.TorusGeometry(r, tube, this.high ? 8 : 5, this.high ? 24 : 14), paint, put); }
  /** A surface from rows of points. */
  sheet(rows: P3[][], paint: Paint, put: Put = {}) {
    const w = rows[0]!.length, g = new THREE.BufferGeometry(), idx: number[] = [];
    g.setAttribute('position', new THREE.Float32BufferAttribute(rows.flat(2), 3));
    for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < w - 1; j++) { const a = i * w + j; idx.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); }
    g.setIndex(idx); g.computeVertexNormals();
    return this.add(g, paint, put);
  }
  merge(): THREE.BufferGeometry {
    const g = mergeGeometries(this.list)!;
    for (const x of this.list) x.dispose();
    this.list.length = 0;
    return g;
  }
}

export const mix = (a: string, b: string, t: number) => new THREE.Color(a).lerp(new THREE.Color(b), THREE.MathUtils.clamp(t, 0, 1));
/** Rises from a to b; with a above b it falls instead, as in shader code. */
export const smooth = (a: number, b: number, x: number) => (a < b ? THREE.MathUtils.smoothstep(x, a, b) : 1 - THREE.MathUtils.smoothstep(x, b, a));

/** Uniforms every surface of a place shares. */
export interface PlaceUniforms { uDim: { value: number }; uMood: { value: number }; uPale: { value: number }; uGrey: { value: THREE.Color } }
export const placeUniforms = (): PlaceUniforms => ({ uDim: { value: 0 }, uMood: { value: 0 }, uPale: { value: 0 }, uGrey: { value: new THREE.Color('#27404f') } });
/** `uMood` drains colour and light while fear is high; `uPale` washes colour out and leaves the light, as when nothing feels real; `uDim` puts the place away when the lesson goes inside. */
export const PLACE_TONE = /* glsl */ `
  { float g = dot(gl_FragColor.rgb, vec3(.3,.59,.11));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(vec3(g), uGrey, .35) * .62, uMood * .8);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(.62,.645,.66) * (.30 + .86 * g), uPale * .9);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, uGrey * (.55 + .7 * g), uDim); }`;

export function placeMaterial(u: PlaceUniforms, opt: THREE.MeshStandardMaterialParameters & { grain?: number } = {}) {
  const { grain = 0.05, ...rest } = opt;
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, ...rest });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform float uDim, uMood, uPale; uniform vec3 uGrey; varying vec3 vAt;
        float h31(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float n31(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
          return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y), mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n diffuseColor.rgb *= 1. + ${grain.toFixed(3)} * (n31(vAt * 9.) + n31(vAt * 38.) * .7 - .85) * 2.;`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>\n${PLACE_TONE}`);
  };
  m.customProgramCacheKey = () => `place-${grain}`;
  return m;
}

/** A painted board with a few words, as seen in buses and shops. Part of the picture, not of the lesson. */
export function board(text: string, w: number, h: number, ink: string, paper: string, u: PlaceUniforms) {
  const c = document.createElement('canvas'), px = 512;
  c.width = px; c.height = Math.round((px * h) / w);
  const g = c.getContext('2d')!;
  g.fillStyle = paper; g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = ink; g.lineWidth = 6; g.strokeRect(8, 8, c.width - 16, c.height - 16);
  g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle';
  let size = c.height * 0.5;
  do { g.font = `600 ${size}px "Noto Sans Bengali Variable", "Noto Sans Bengali", sans-serif`; size *= 0.94; } while (g.measureText(text).width > c.width * 0.86);
  g.fillText(text, c.width / 2, c.height * 0.54);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const geo = new THREE.PlaneGeometry(w, h);
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(12).fill(1), 3));
  return new THREE.Mesh(geo, placeMaterial(u, { map: t, grain: 0 }));
}

/** A ball whose vertices are shared, so it stays smooth after it is bent. */
export function blob(r: number, detail = 2) {
  const g = new THREE.IcosahedronGeometry(r, detail);
  g.deleteAttribute('uv'); g.deleteAttribute('normal');
  const m = mergeVertices(g, 1e-4);
  m.computeVertexNormals();
  return m;
}

/* ---------- Things that grow and stand in the country ---------- */
const LEAF = ['#5f7f45', '#74914c', '#4d6d3f', '#86a058'];
export function palm(k: Kit, at: P3, h: number, r: () => number) {
  const lean = (r() - 0.5) * 1.4, top: P3 = [at[0] + lean, at[1] + h, at[2] + (r() - 0.5)];
  k.pipe([at, [at[0] + lean * 0.25, at[1] + h * 0.5, at[2]], top], 0.13, '#8a7257', 6);
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * 6.283 + r(), up = 0.5 + r() * 0.5, L = 1.7 + r() * 0.8, dx = Math.cos(a), dz = Math.sin(a), rows: P3[][] = [];
    for (let j = 0; j <= 5; j++) { const t = j / 5, y = up * t * 1.6 - 1.9 * t * t, w = 0.3 * Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.08)); rows.push([-1, 0, 1].map((s) => [top[0] + dx * L * t - dz * w * s, top[1] + y - Math.abs(s) * 0.12, top[2] + dz * L * t + dx * w * s] as P3)); }
    const c = LEAF[i % 4]!;
    k.sheet(rows, (p) => mix(c, '#c3c66b', smooth(top[1] - 1.2, top[1] + 0.6, p.y) * 0.5));
  }
}
export function tree(k: Kit, at: P3, h: number, r: () => number, detail = 2) {
  k.rod(at, [at[0], at[1] + h * 0.5, at[2]], 0.12 * h * 0.25 + 0.05, '#6e5a45');
  const c = LEAF[Math.floor(r() * 4)]!, n = 7 + Math.floor(r() * 4);
  for (let i = 0; i < n; i++) {
    const s = h * (0.13 + r() * 0.12), a = i * 2.4, d = h * (0.08 + r() * 0.2), y = at[1] + h * (0.5 + r() * 0.38), g = blob(s, k.high ? detail : 2), p = g.attributes.position!, v = new THREE.Vector3();
    for (let q = 0; q < p.count; q++) { v.fromBufferAttribute(p, q); const w = 1 + 0.1 * Math.sin((v.x * 5) / s + i) * Math.sin((v.y * 5) / s + 1) + 0.09 * Math.sin((v.z * 11) / s + 2) * Math.sin((v.x * 12) / s) + 0.05 * Math.sin((v.y * 19) / s); p.setXYZ(q, v.x * w, v.y * w * 0.86, v.z * w); }
    g.computeVertexNormals();
    k.add(g, (_, nn) => mix(c, '#b9bf6a', 0.32 * nn.y + 0.18).multiplyScalar(0.72 + 0.28 * smooth(-0.8, 0.6, nn.y)), { at: [at[0] + Math.cos(a) * d, y, at[2] + Math.sin(a) * d] });
  }
}
export function hut(k: Kit, at: P3, turn: number, tin: string, r: () => number) {
  const g = new Kit(k.high), w = 3.2 + r(), d = 2.4;
  g.box([w, 1.7, d], (p) => mix('#b08d68', '#c7a67c', smooth(-0.85, 0.85, p.y)), { at: [0, 0.95, 0] });
  g.box([w + 0.5, 0.2, d + 0.5], '#9c8468', { at: [0, 0.1, 0] });
  g.box([0.7, 1.25, 0.05], '#6b5138', { at: [0.2, 0.85, d / 2 + 0.01] });
  g.box([0.55, 0.5, 0.05], '#57463a', { at: [-0.95, 1.1, d / 2 + 0.01] });
  for (const s of [1, -1]) { const rows: P3[][] = []; for (let i = 0; i <= 1; i++) rows.push(Array.from({ length: 33 }, (_, j) => { const x = (j / 32 - 0.5) * (w + 0.9); return [x, 2.65 - i * 0.95 + (j % 2) * 0.04, s * i * (d / 2 + 0.5)] as P3; })); g.sheet(rows, tin); }
  k.add(g.merge(), null, { at, turn: [0, turn, 0] });
}
