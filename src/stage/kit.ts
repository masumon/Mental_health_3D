import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { NOISE, noiseTexture } from './noise';

export type P3 = [number, number, number];
type Paint = string | ((p: THREE.Vector3, n: THREE.Vector3) => THREE.Color);
/** What a thing is made of. It decides grain, small relief and shine; the colour stays that of the paint. */
export type Matter = 'plain' | 'plaster' | 'wood' | 'earth' | 'cloth' | 'leaf' | 'metal' | 'brick' | 'floor' | 'foliage' | 'straw' | 'mud';
const MATTER: Matter[] = ['plain', 'plaster', 'wood', 'earth', 'cloth', 'leaf', 'metal', 'brick', 'floor', 'foliage', 'straw', 'mud'];
interface Put {
  at?: P3;
  turn?: P3;
  scale?: P3 | number;
  of?: Matter;
}
const RAD = THREE.MathUtils.DEG2RAD;

/** Small repeatable noise, so a place looks the same on every device and in every still image. */
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Collects shapes and merges them into one mesh with painted vertices: one draw call for a whole room. */
export class Kit {
  private readonly list: THREE.BufferGeometry[] = [];
  private matter: Matter | null = null;
  private along: THREE.Vector3 | null = null;
  /** Everything added from here on is made of this; null lets shape and colour decide. */
  of(m: Matter | null) {
    this.matter = m;
    return this;
  }
  constructor(readonly high: boolean) {}

  add(
    g: THREE.BufferGeometry,
    paint: Paint | null,
    { at = [0, 0, 0], turn = [0, 0, 0], scale = 1, of }: Put = {},
    guess: Matter = 'plain',
  ) {
    const flat = g,
      plane = g.type === 'PlaneGeometry';
    for (const k of Object.keys(flat.attributes))
      if (k !== 'position' && k !== 'normal' && k !== 'grain' && !(k === 'color' && !paint)) flat.deleteAttribute(k);
    // The grain runs along the longest side, as wood is cut.
    flat.computeBoundingBox();
    const size = flat.boundingBox!.getSize(new THREE.Vector3()),
      along =
        this.along ??
        new THREE.Vector3(
          +(size.x >= size.y && size.x >= size.z),
          +(size.y > size.x && size.y >= size.z),
          +(size.z > size.x && size.z > size.y),
        ).applyEuler(new THREE.Euler(turn[0] * RAD, turn[1] * RAD, turn[2] * RAD, 'YXZ'));
    this.along = null;
    flat.applyMatrix4(
      new THREE.Matrix4().compose(
        new THREE.Vector3(...at),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(turn[0] * RAD, turn[1] * RAD, turn[2] * RAD, 'YXZ')),
        typeof scale === 'number' ? new THREE.Vector3(scale, scale, scale) : new THREE.Vector3(...scale),
      ),
    );
    if (!flat.index) flat.setIndex([...Array(flat.attributes.position!.count).keys()]);
    if (!paint) {
      if (!flat.attributes.grain)
        flat.setAttribute(
          'grain',
          new THREE.BufferAttribute(
            new Float32Array(flat.attributes.position!.count * 4).map((_, i) =>
              i % 4 === 3 ? MATTER.indexOf(of ?? 'leaf') + 1 : +(i % 4 === 1),
            ),
            4,
          ),
        );
      this.list.push(flat);
      return this;
    }
    const grain = flat.attributes.grain ? null : new Float32Array(flat.attributes.position!.count * 4);
    if (plane && guess === 'plain' && Math.max(size.x, size.y, size.z) > 0.5)
      guess = (flat.attributes.normal as THREE.BufferAttribute).getY(0) > 0.9 ? 'floor' : 'plaster';
    const pos = flat.attributes.position!,
      nor = flat.attributes.normal!,
      col = new Float32Array(pos.count * 3),
      p = new THREE.Vector3(),
      n = new THREE.Vector3();
    const flatCol = typeof paint === 'string' ? new THREE.Color(paint) : null;
    for (let i = 0; i < pos.count; i++)
      (flatCol ?? (paint as Exclude<Paint, string>)(p.fromBufferAttribute(pos, i), n.fromBufferAttribute(nor, i))).toArray(col, i * 3);
    flat.setAttribute('color', new THREE.BufferAttribute(col, 3));
    if (grain) {
      const own = of ?? this.matter;
      for (let i = 0; i < pos.count; i++) {
        let m = own ?? guess;
        // Brown sticks and boards are wood, green leaves are leaves.
        if (!own) {
          const r = col[i * 3]!,
            gr = col[i * 3 + 1]!,
            b = col[i * 3 + 2]!;
          if (guess === 'wood' && !(r > gr * 1.22 && gr > b * 1.1 && r < 0.62)) m = 'plain';
          if (gr > r * 1.12 && gr > b * 1.5 && guess !== 'wood') m = 'leaf';
        }
        grain.set([along.x, along.y, along.z, MATTER.indexOf(m) + 1], i * 4);
      }
      flat.setAttribute('grain', new THREE.BufferAttribute(grain, 4));
    }
    this.list.push(flat);
    return this;
  }
  box(size: P3, paint: Paint, put: Put = {}) {
    return this.add(new THREE.BoxGeometry(...size), paint, put, 'wood');
  }
  /** Soft-edged box, for cushions, cloth and worn wood. */
  soft(size: P3, r: number, paint: Paint, put: Put = {}) {
    return this.add(new RoundedBoxGeometry(...size, this.high ? 3 : 2, r), paint, put, r >= 0.018 ? 'cloth' : 'wood');
  }
  rod(a: P3, b: P3, r: number, paint: Paint, r2 = r) {
    const A = new THREE.Vector3(...a),
      B = new THREE.Vector3(...b),
      d = B.clone().sub(A),
      g = new THREE.CylinderGeometry(r2, r, d.length(), this.high ? 10 : 6);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()));
    this.along = d.normalize();
    return this.add(g, paint, { at: A.add(B).multiplyScalar(0.5).toArray() as P3 }, 'wood');
  }
  pipe(points: P3[], r: number, paint: Paint, steps = 20) {
    return this.add(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), steps, r, this.high ? 8 : 5),
      paint,
    );
  }
  /** Turned shape from a profile of [radius, height]. */
  turned(profile: [number, number][], paint: Paint, put: Put = {}, seg = this.high ? 20 : 12) {
    return this.add(
      new THREE.LatheGeometry(
        profile.map(([x, y]) => new THREE.Vector2(x, y)),
        seg,
      ),
      paint,
      put,
    );
  }
  ball(r: number, paint: Paint, put: Put = {}) {
    return this.add(round(r, this.high ? 3 : 2), paint, put);
  }
  ring(r: number, tube: number, paint: Paint, put: Put = {}) {
    return this.add(new THREE.TorusGeometry(r, tube, this.high ? 8 : 5, this.high ? 24 : 14), paint, put);
  }
  /** A surface from rows of points. */
  sheet(rows: P3[][], paint: Paint, put: Put = {}) {
    const w = rows[0]!.length,
      g = new THREE.BufferGeometry(),
      idx: number[] = [];
    g.setAttribute('position', new THREE.Float32BufferAttribute(rows.flat(2), 3));
    for (let i = 0; i < rows.length - 1; i++)
      for (let j = 0; j < w - 1; j++) {
        const a = i * w + j;
        idx.push(a, a + 1, a + w, a + 1, a + w + 1, a + w);
      }
    g.setIndex(idx);
    g.computeVertexNormals();
    return this.add(g, paint, put, 'cloth');
  }
  merge(): THREE.BufferGeometry {
    const g = mergeGeometries(this.list)!;
    for (const x of this.list) x.dispose();
    this.list.length = 0;
    return g;
  }
}

/** Round things are worked out once and then copied: a yard has hundreds, and each used to be made from nothing. */
const ROUNDS = new Map<number, THREE.BufferGeometry>(),
  BLOBS = new Map<number, THREE.BufferGeometry>();
function round(r: number, detail: number) {
  let one = ROUNDS.get(detail);
  if (!one) ROUNDS.set(detail, (one = new THREE.BufferGeometry().copy(new THREE.IcosahedronGeometry(1, detail))));
  return one.clone().scale(r, r, r);
}

const COLOURS = new Map<string, THREE.Color>();
/** A colour made once and shared, for what a room changes in every frame. Read it, never change it. */
export const colour = (hex: string) => {
  let c = COLOURS.get(hex);
  if (!c) COLOURS.set(hex, (c = new THREE.Color(hex)));
  return c;
};
export const mix = (a: string, b: string, t: number) => colour(a).clone().lerp(colour(b), THREE.MathUtils.clamp(t, 0, 1));
/** Rises from a to b; with a above b it falls instead, as in shader code. */
export const smooth = (a: number, b: number, x: number) =>
  a < b ? THREE.MathUtils.smoothstep(x, a, b) : 1 - THREE.MathUtils.smoothstep(x, b, a);

/** Uniforms every surface of a place shares. */
export interface PlaceUniforms {
  uDim: { value: number };
  uMood: { value: number };
  uPale: { value: number };
  uGrey: { value: THREE.Color };
  uTime: { value: number };
  uNoise: { value: THREE.Data3DTexture };
}
export const placeUniforms = (): PlaceUniforms => ({
  uDim: { value: 0 },
  uMood: { value: 0 },
  uPale: { value: 0 },
  uGrey: { value: new THREE.Color('#27404f') },
  uTime: { value: 0 },
  uNoise: { value: noiseTexture() },
});
/** `uMood` drains colour and light while fear is high; `uPale` washes colour out and leaves the light, as when nothing feels real; `uDim` puts the place away when the lesson goes inside. */
export const PLACE_TONE = /* glsl */ `
  { float g = dot(gl_FragColor.rgb, vec3(.3,.59,.11));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(vec3(g), uGrey, .35) * .62, uMood * .8);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(.62,.645,.66) * (.30 + .86 * g), uPale * .9);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, uGrey * (.8 + .22 * g), uDim); }`;

const MATTER_HEAD = /* glsl */ `
  uniform float uDim, uMood, uPale, uGrain; uniform vec3 uGrey; varying vec3 vAt; varying vec4 vGrain; centroid varying vec3 vTone;
  float h31(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  ${NOISE}
  float n3(vec3 p){ return n31(p) * .55 + n31(p * 2.13 + 3.1) * .3 + n31(p * 4.37 + 7.7) * .15; }
  float relief, gloss;
  vec3 raise(vec3 p, vec3 n, float h) {
    vec3 dx = dFdx(p), dy = dFdy(p), r1 = cross(dy, n), r2 = cross(n, dx); float det = dot(dx, r1) * (gl_FrontFacing ? 1. : -1.);
    vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2); float size = abs(det), steep = length(g);
    if (size < 1e-10 || !(steep < 1e6)) return n;
    return normalize(size * n - g * min(1., size * 1.1 / max(steep, 1e-10))); }`;
/** Each matter paints its own small marks and gives a height, which then bends the light. `near` fades what is finer than a pixel. */
const MATTER_COLOR = /* glsl */ `diffuseColor.rgb *= clamp(vTone, 0., 1.);
  { vec3 p = vAt, ax = normalize(vGrain.xyz + 1e-5); float k = floor(vGrain.w - .5), px = length(fwidth(p)) + 1e-6, near = smoothstep(.006, .0012, px), mid = smoothstep(.03, .006, px); vec3 c = diffuseColor.rgb; relief = 0.; gloss = 0.;
#ifdef FOLIAGE
    { // a spray: leaves set along a twig, cut out of the card
      vec2 q = vGrain.xy; float id = floor(vGrain.z), hit = 0., soft = clamp(length(fwidth(q)) * .9, 0., .16), tone = 0., rib = 0.;
      for (int i = 0; i < 9; i++) { float f = float(i), a = h31(vec3(id, f, 1.)), side = mod(f, 2.) * 2. - 1.; vec2 o = vec2(-.72 + f * .155, .12 * sin(f * 2.1 + id)), dir = f > 7.5 ? vec2(1., .1) : normalize(vec2(.55 + a * .5, side * (.9 + .3 * a))); vec2 w = q - o; float len = .5 + .22 * a, l = dot(w, dir) / len, t = dot(w, vec2(-dir.y, dir.x)); float wide = .155 * sin(3.1416 * pow(clamp(l, 0., 1.), .72)) + soft * .5;
        if (l > 0. && l < 1. && abs(t) < wide) { hit = 1.; tone = h31(vec3(id, f, 7.)); rib = smoothstep(.02, .0, abs(t)) + .35 * smoothstep(.3, .0, abs(fract(l * 7. - abs(t) * 9.) - .5)); } }
      if (hit < .5) discard; c *= .74 + .5 * tone; c = mix(c, c * vec3(1.35, 1.25, .8), rib * .28 * mid); c *= .86 + .28 * n31(p * 6.); gloss = .2; }
#else
    if (k < .5) { c *= 1. + uGrain * (n31(p * 9.) + n31(p * 38.) * .7 - .85) * 2.; }
    else if (k < 1.5) { // lime wash on plaster: brush marks, damp that rose and dried, hair cracks, chips
      float big = n3(p * 1.7 + 5.), brush = n31(p * vec3(26., 7., 26.)) * .6 + n31(p * vec3(70., 15., 70.)) * .4, damp2 = smoothstep(.5, .72, n3(p * vec3(1.6, 2.4, 1.6)) + .24 * smoothstep(.9, 0., p.y));
      float w = n3(p * 2.6), crack = smoothstep(.012, .0, abs(w - .5)) * smoothstep(.52, .7, n31(p * 1.3 + 9.)) * near, chip = smoothstep(.74, .8, n3(p * 4.3 + 2.)) * smoothstep(.5, .62, n31(p * 1.1 + 4.));
      if (crack > .001) crack *= smoothstep(0., .025, n3(p * 2.6 + vec3(.1, .03, .1)) - w); // one side of a closed line only: a ring on the wall must never look like a noose
      c *= .9 + .2 * big + .09 * (brush - .5) * mid; c = mix(c, c * vec3(.84, .83, .76), damp2 * .5); c *= 1. - .45 * crack; c = mix(c, vec3(.42, .37, .30), chip * .6);
      relief = (n31(p * 13.) * .004 + brush * .0011 * mid + n31(p * 160.) * .0004 * near - crack * .0015 - chip * .0012); }
    else if (k < 2.5) { // long fibres, darker rings, a knot here and there
      float l = dot(p, ax); vec3 q = p - ax * l; float bend = n31(vec3(q * 9. + l * 1.3)) * .9 + n31(p * 3.) * .8, ring = sin((length(q + .37) * 95. + bend * 7.)) * .5 + .5, fib = n31(q * 260. + ax * l * 6.) * .6 + n31(q * 560. + ax * l * 11.) * .4;
      c *= .8 + .26 * ring * mid + .13 * (1. - mid) + .3 * (fib - .4) * near; c *= .88 + .24 * n31(p * 2.7); relief = (fib * .0009 * near + ring * .0004 * mid); gloss = .16 * (1. - fib * .6); }
    else if (k < 3.5) { // trodden ground: clods, fine grit, dry cracks
      float a = n3(p * 3.1), g = n31(p * 90.), g2 = n31(p * 34.), stone = smoothstep(.72, .9, n31(p * 31. + 4.)) * mid; float cr = smoothstep(.02, 0., abs(n3(p * 4.2 + 3.) - .5)) * smoothstep(.45, .6, n31(p * .9)) * near;
      c *= .78 + .42 * a + .16 * (g - .5) * near + .12 * (g2 - .5) * mid; c = mix(c, c * vec3(1.2, 1.22, 1.3) + .015, stone * .7); c *= 1. - .22 * cr; relief = a * .012 + g2 * .003 * mid + g * .0008 * near + stone * .0016 - cr * .0005; }
    else if (k < 4.5) { // cloth: threads and soft creases
      float a = n31(p * vec3(11., 7., 11.)) + .5 * n31(p * 27.), t = n31(p * vec3(620., 60., 620.)) + n31(p * vec3(60., 620., 620.)); c *= .95 + .07 * a + .1 * (t - 1.) * near; relief = a * .0042 + t * .0002 * near; }
    else if (k < 5.5) { float a = n31(p * 14.), v = n31(p * vec3(60., 22., 60.)); c *= .74 + .36 * a + .22 * (v - .5) * mid; c.r *= .92 + .2 * n31(p * 5.); relief = v * .002 * mid; gloss = .22; }
    else if (k < 6.5) { float a = n3(p * 7.), s = n31(p * vec3(24., 90., 24.)), rust = smoothstep(.62, .78, n3(p * 4.1 + 8.)); c *= .9 + .18 * a + .06 * (s - .5) * near; c = mix(c, vec3(.27, .12, .055), rust * .45); relief = a * .0008 + rust * .0006; gloss = .3 * (1. - rust); }
    else if (k < 7.5) { vec3 nn = abs(normalize(cross(dFdx(p), dFdy(p)))); vec2 b = nn.y > .7 ? p.xz : vec2(nn.x > nn.z ? p.z : p.x, p.y); b /= vec2(.25, .076); b.x += .5 * mod(floor(b.y), 2.); vec2 e = abs(fract(b) - .5), id = floor(b); float m = smoothstep(.47 - .02, .47, e.x) + smoothstep(.41, .45, e.y); m = clamp(m, 0., 1.) * mid;
      c *= .78 + .4 * h31(vec3(id, 3.)); c *= .88 + .24 * n31(p * 40.); c = mix(c, vec3(.47, .44, .39) * (.8 + .4 * n31(p * 30.)), m * .85); relief = -m * .005 + n31(p * 60.) * .0012 * mid; }
    else if (k < 8.5) { // cement floor, worn shiny where people walk
      float a = n3(p * 1.4), g = n31(p * 120.), cr = smoothstep(.008, 0., abs(n3(p * 1.9 + 6.) - .5)) * smoothstep(.5, .62, n31(p * .8 + 2.)) * near; c *= .82 + .34 * a + .1 * (g - .5) * near; c *= 1. - .4 * cr; relief = g * .0003 * near - cr * .0015 + a * .0012; gloss = .34 * smoothstep(.35, .7, a); }
    else if (k < 10.5) { float l = dot(p, ax), s = n31(p * vec3(150., 16., 150.)) * .6 + n31(p.zyx * vec3(48., 210., 30.)) * .4; c *= .62 + .66 * s * mid + .3 * (1. - mid) + .16 * (n31(p * 4.) - .5); relief = s * .006 * mid; }
    else { // mud wall: smoothed by hand, with straw in it
      float a = n3(p * 4.), hand = n31(vec3(p.x * 7. + p.z * 7., p.y * 15. + sin((p.x + p.z) * 5.) * 1.6, 1.)), st = smoothstep(.76, .8, n31(p * vec3(34., 190., 34.) + a * 6.)) * near; c *= .84 + .24 * a + .16 * (hand - .5); c = mix(c, vec3(.66, .53, .31), st * .5); float cr = smoothstep(.014, 0., abs(n3(p * 3.3 + 1.) - .5)) * smoothstep(.55, .7, n31(p * 1.1)) * near; c *= 1. - .35 * cr; relief = hand * .005 + a * .004 + st * .0008 - cr * .002; }
#endif
    diffuseColor.rgb = max(c, vec3(0.)); }`;

export function placeMaterial(u: PlaceUniforms, opt: THREE.MeshStandardMaterialParameters & { grain?: number } = {}) {
  const { grain = 0.05, ...rest } = opt;
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, ...rest });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u, { uGrain: { value: grain } });
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        '#include <common>\nattribute vec4 grain; uniform float uTime; varying vec3 vAt; varying vec4 vGrain; centroid varying vec3 vTone;',
      )
      .replace('#include <color_vertex>', '#include <color_vertex>\n#ifdef USE_COLOR\nvTone = color.rgb;\n#else\nvTone = vec3(1.);\n#endif')
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nvAt = position; vGrain = grain;\n#ifdef FOLIAGE\n { float gust = .6 + .4 * sin(uTime * .37 + position.x * .2); transformed += vec3(sin(uTime * 1.3 + position.x * 1.9 + position.y), .4 * sin(uTime * 1.9 + position.z * 2.3), cos(uTime * 1.1 + position.z * 1.7)) * .022 * gust + vec3(grain.x, grain.y, -grain.x) * .008 * sin(uTime * 3.1 + grain.z); }\n#endif',
      );
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\n${MATTER_HEAD}`)
      .replace('#include <color_fragment>', MATTER_COLOR)
      .replace(
        '#include <roughnessmap_fragment>',
        '#include <roughnessmap_fragment>\n roughnessFactor = clamp(roughnessFactor - gloss, .16, 1.);',
      )
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = raise(-vViewPosition, normal, relief);')
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>\n${PLACE_TONE}`);
  };
  m.customProgramCacheKey = () => 'place';
  return m;
}
/**
 * Leaf cards are cut out of squares, which costs a phone its early depth test. They get a mesh of their own beside the
 * rest, so that walls and floors keep that test and a shorter shader.
 */
export function partLeaves(root: THREE.Object3D) {
  const found: THREE.Mesh[] = [];
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (
      m.isMesh &&
      m.geometry.attributes.grain &&
      m.geometry.index &&
      !Array.isArray(m.material) &&
      m.material.customProgramCacheKey().startsWith('place')
    )
      found.push(m);
  });
  for (const m of found) {
    const g = m.geometry,
      w = g.attributes.grain!,
      all = g.index!,
      leaf: number[] = [],
      rest: number[] = [],
      kind = MATTER.indexOf('foliage') + 1;
    for (let i = 0; i < all.count; i += 3) {
      const to = w.getW(all.getX(i)) === kind ? leaf : rest;
      to.push(all.getX(i), all.getX(i + 1), all.getX(i + 2));
    }
    if (!leaf.length) continue;
    const mine = new THREE.BufferGeometry(),
      from = m.material as THREE.MeshStandardMaterial,
      mat = from.clone();
    for (const [k, a] of Object.entries(g.attributes)) mine.setAttribute(k, a);
    mine.setIndex(leaf);
    g.setIndex(rest);
    mat.onBeforeCompile = from.onBeforeCompile;
    mat.customProgramCacheKey = from.customProgramCacheKey;
    mat.defines = { ...mat.defines, FOLIAGE: 1 };
    mat.color = from.color;
    const crowd = m as unknown as THREE.InstancedMesh,
      o = crowd.isInstancedMesh ? new THREE.InstancedMesh(mine, mat, crowd.count) : new THREE.Mesh(mine, mat);
    if (crowd.isInstancedMesh) (o as unknown as THREE.InstancedMesh).instanceMatrix = crowd.instanceMatrix;
    o.frustumCulled = m.frustumCulled;
    o.castShadow = m.castShadow;
    o.receiveShadow = m.receiveShadow;
    o.renderOrder = m.renderOrder;
    m.add(o);
  }
}

/** A painted board with a few words, as seen in buses and shops. Part of the picture, not of the lesson. */
export function board(text: string, w: number, h: number, ink: string, paper: string, u: PlaceUniforms) {
  const c = document.createElement('canvas'),
    px = 512;
  c.width = px;
  c.height = Math.round((px * h) / w);
  const g = c.getContext('2d')!;
  g.fillStyle = paper;
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = ink;
  g.lineWidth = 6;
  g.strokeRect(8, 8, c.width - 16, c.height - 16);
  g.fillStyle = ink;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  let size = c.height * 0.5;
  do {
    g.font = `600 ${size}px "Hind Siliguri", sans-serif`;
    size *= 0.94;
  } while (g.measureText(text).width > c.width * 0.86);
  g.fillText(text, c.width / 2, c.height * 0.54);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  const geo = new THREE.PlaneGeometry(w, h);
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(12).fill(1), 3));
  geo.setAttribute('grain', new THREE.BufferAttribute(new Float32Array(16), 4));
  return new THREE.Mesh(geo, placeMaterial(u, { map: t, grain: 0 }));
}

/** A ball whose vertices are shared, so it stays smooth after it is bent. */
export function blob(r: number, detail = 2) {
  let one = BLOBS.get(detail);
  if (!one) {
    const g = new THREE.IcosahedronGeometry(1, detail);
    g.deleteAttribute('uv');
    g.deleteAttribute('normal');
    one = mergeVertices(g, 1e-4);
    one.computeVertexNormals();
    BLOBS.set(detail, one);
  }
  return one.clone().scale(r, r, r);
}

/* ---------- Things that grow and stand in the country ---------- */
const LEAF = ['#5f7f45', '#74914c', '#4d6d3f', '#86a058'];
export function palm(k: Kit, at: P3, h: number, r: () => number) {
  const lean = (r() - 0.5) * 1.4,
    top: P3 = [at[0] + lean, at[1] + h, at[2] + (r() - 0.5)];
  k.pipe([at, [at[0] + lean * 0.25, at[1] + h * 0.5, at[2]], top], 0.13, '#8a7257', 6);
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * 6.283 + r(),
      up = 0.5 + r() * 0.5,
      L = 1.7 + r() * 0.8,
      dx = Math.cos(a),
      dz = Math.sin(a),
      rows: P3[][] = [];
    for (let j = 0; j <= 5; j++) {
      const t = j / 5,
        y = up * t * 1.6 - 1.9 * t * t,
        w = 0.3 * Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.08));
      rows.push(
        [-1, 0, 1].map((s) => [top[0] + dx * L * t - dz * w * s, top[1] + y - Math.abs(s) * 0.12, top[2] + dz * L * t + dx * w * s] as P3),
      );
    }
    const c = LEAF[i % 4]!;
    k.sheet(rows, (p) => mix(c, '#c3c66b', smooth(top[1] - 1.2, top[1] + 0.6, p.y) * 0.5));
  }
}
/** A tuft of grass: thin blades that bend outward from one root. */
export function grass(k: Kit, at: P3, h: number, r: () => number, a = '#6f8a42', b = '#93a652', blades = 7) {
  const pos: number[] = [],
    nor: number[] = [],
    col: number[] = [],
    idx: number[] = [],
    low = new THREE.Color(a).multiplyScalar(0.55),
    c = new THREE.Color();
  for (let i = 0; i < blades; i++) {
    const t = r() * 6.283,
      out = h * (0.2 + r() * 0.5),
      H = h * (0.6 + r() * 0.5),
      w = 0.0035 + h * 0.018,
      x = at[0] + (r() - 0.5) * h * 0.35,
      z = at[2] + (r() - 0.5) * h * 0.35,
      cx = Math.cos(t),
      cz = Math.sin(t),
      tip = mix(a, b, r()),
      q = pos.length / 3;
    for (const [f, g] of [
      [0, 1],
      [0.55, 0.8],
      [1, 0],
    ] as const)
      for (const s of g ? [-1, 1] : [0]) {
        pos.push(x + cx * out * f * f - cz * w * g * s, at[1] + H * (f - 0.18 * f * f), z + cz * out * f * f + cx * w * g * s);
        nor.push(cx * 0.35, 0.9, cz * 0.35);
        c.lerpColors(low, tip, f).toArray(col, col.length);
      }
    idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2, q + 2, q + 3, q + 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return k.add(g, null);
}
/** Leaves of a crown: cards that turn every way round a centre, each holding a spray of leaves drawn by the material, lit as one round mass. */
export function crown(k: Kit, at: P3, size: P3, n: number, card: number, r: () => number, leaf: string, light = '#b9bf6a', long = 0.5) {
  const pos: number[] = [],
    nor: number[] = [],
    col: number[] = [],
    gr: number[] = [],
    idx: number[] = [],
    o = new THREE.Vector3(),
    t = new THREE.Vector3(),
    b = new THREE.Vector3(),
    c = new THREE.Color(),
    kind = MATTER.indexOf('foliage') + 1;
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n,
      a = i * 2.39996 + r() * 0.5,
      w = Math.sqrt(1 - y * y),
      deep = r() ** 2.2 * 0.5;
    o.set(Math.cos(a) * w, y, Math.sin(a) * w);
    // Sprays hang outward and a little down, never quite flat to the eye.
    t.set(r() - 0.5, r() - 0.75, r() - 0.5)
      .multiplyScalar(1.5)
      .addScaledVector(o, 0.35)
      .normalize();
    b.crossVectors(t, o).normalize();
    if (r() < 0.5) b.applyAxisAngle(t, (r() - 0.5) * 1.8);
    const s = card * (0.75 + r() * 0.5),
      f = 1 - deep,
      seed = r() * 97 + long,
      x = at[0] + o.x * size[0] * f,
      yy = at[1] + o.y * size[1] * f,
      z = at[2] + o.z * size[2] * f,
      q = pos.length / 3;
    c.copy(mix(leaf, light, 0.3 * o.y + 0.2 + (r() - 0.5) * 0.34)).multiplyScalar((0.5 + 0.5 * smooth(-0.9, 0.7, o.y)) * (1 - deep * 0.9));
    for (const [u, v] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ] as const) {
      pos.push(x + (t.x * u + b.x * v) * s, yy + (t.y * u + b.y * v) * s, z + (t.z * u + b.z * v) * s);
      nor.push(o.x, o.y * 0.8 + 0.25, o.z);
      col.push(c.r, c.g, c.b);
      gr.push(u, v, seed, kind);
    }
    idx.push(q, q + 1, q + 2, q, q + 2, q + 3);
  }
  const g = new THREE.BufferGeometry();
  for (const [name, list, w] of [
    ['position', pos, 3],
    ['normal', nor, 3],
    ['color', col, 3],
    ['grain', gr, 4],
  ] as const)
    g.setAttribute(name, new THREE.Float32BufferAttribute(list, w));
  g.setIndex(idx);
  return k.add(g, null);
}
export function tree(k: Kit, at: P3, h: number, r: () => number, detail = 2) {
  const bark = (p: THREE.Vector3) => mix('#6e5a45', '#4f4234', 0.5 + 0.5 * Math.sin(p.y * 14 + p.x * 40)),
    top: P3 = [at[0] + (r() - 0.5) * h * 0.1, at[1] + h * 0.55, at[2] + (r() - 0.5) * h * 0.1];
  k.pipe([at, [at[0] * 0.6 + top[0] * 0.4 + h * 0.02, at[1] + h * 0.26, at[2] * 0.6 + top[2] * 0.4], top], 0.024 * h + 0.03, bark, 8);
  const c = LEAF[Math.floor(r() * 4)]!,
    n = 7 + Math.floor(r() * 4),
    per = Math.round((k.high ? 90 : 34) * (detail > 1 ? 1 : 0.7));
  for (let i = 0; i < n; i++) {
    const s = h * (0.13 + r() * 0.12),
      a = i * 2.4,
      d = h * (0.08 + r() * 0.2),
      y = at[1] + h * (0.5 + r() * 0.38),
      m: P3 = [at[0] + Math.cos(a) * d, y, at[2] + Math.sin(a) * d];
    if (i % 2)
      k.pipe(
        [[top[0], top[1] - h * 0.12, top[2]], [(top[0] + m[0]) / 2, (top[1] + m[1]) / 2, (top[2] + m[2]) / 2], m],
        0.008 * h + 0.01,
        bark,
        5,
      );
    k.add(blob(s * 0.72, 1), mix(c, '#1f2d17', 0.62).getHexString().replace(/^/, '#'), { at: m, scale: [1, 0.82, 1] });
    crown(k, m, [s, s * 0.86, s], per, s * (k.high ? 0.3 : 0.42), r, c, '#a9b45c');
  }
}
export function hut(k: Kit, at: P3, turn: number, tin: string, r: () => number) {
  const g = new Kit(k.high),
    w = 3.2 + r(),
    d = 2.4;
  g.box([w, 1.7, d], (p) => mix('#b08d68', '#c7a67c', smooth(-0.85, 0.85, p.y)), { at: [0, 0.95, 0], of: 'mud' });
  g.box([w + 0.5, 0.2, d + 0.5], '#9c8468', { at: [0, 0.1, 0], of: 'mud' });
  g.box([0.7, 1.25, 0.05], '#6b5138', { at: [0.2, 0.85, d / 2 + 0.01] });
  g.box([0.55, 0.5, 0.05], '#57463a', { at: [-0.95, 1.1, d / 2 + 0.01] });
  for (const s of [1, -1]) {
    const rows: P3[][] = [];
    for (let i = 0; i <= 1; i++)
      rows.push(
        Array.from({ length: 33 }, (_, j) => {
          const x = (j / 32 - 0.5) * (w + 0.9);
          return [x, 2.65 - i * 0.95 + (j % 2) * 0.04, s * i * (d / 2 + 0.5)] as P3;
        }),
      );
    g.sheet(rows, tin, { of: 'metal' });
  }
  k.add(g.merge(), null, { at, turn: [0, turn, 0] });
}
