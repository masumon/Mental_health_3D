import * as THREE from 'three';
import { pause } from '../engine/ready';
import { NOISE, noiseTexture } from './noise';

/** What the build notes about a person's face, kept on the skin material. */
export interface FaceNotes {
  brow: [number, number, number];
  thick: number;
  age: number;
  lip: number;
}
/** How a cloth was woven or printed, kept on its material by the build. */
export interface ClothNotes {
  kind: 'plain' | 'twill' | 'stripe' | 'check' | 'block' | 'jamdani';
  band: [number, number, number] | null;
  extra: [number, number, number] | null;
  wide: number;
  front?: number;
  pocket?: number;
}
const KINDS = ['plain', 'twill', 'stripe', 'check', 'block', 'jamdani'];
/** Two small pictures all people share: a face in four grey sheets, and an eye. */
export interface FacePictures {
  face: THREE.Texture;
  eye: THREE.Texture;
}

/** Loads both pictures; the four sheets become the four channels of one texture. */
export async function facePictures(base: string): Promise<FacePictures> {
  const load = new THREE.ImageLoader();
  const [face, eye] = await Promise.all([
    load.loadAsync(`${base}models/people/face.webp`),
    load.loadAsync(`${base}models/people/eye.webp`),
  ]);
  const s = face.width / 2,
    canvas = document.createElement('canvas');
  canvas.width = canvas.height = face.width;
  const c = canvas.getContext('2d', { willReadFrequently: true })!;
  c.drawImage(face, 0, 0);
  const all = c.getImageData(0, 0, s * 2, s * 2).data,
    out = new Uint8Array(s * s * 4);
  // Rows are turned over, so the first row is the chin.
  for (let y = 0; y < s; y++) {
    if (y % 32 === 0) await pause();
    for (let x = 0; x < s; x++)
      for (let k = 0; k < 4; k++) out[((s - 1 - y) * s + x) * 4 + k] = all[((y + (k >> 1) * s) * s * 2 + x + (k % 2) * s) * 4]!;
  }
  const t = new THREE.DataTexture(out, s, s, THREE.RGBAFormat);
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = 4;
  t.needsUpdate = true;
  const e = new THREE.Texture(eye);
  e.colorSpace = THREE.SRGBColorSpace;
  e.anisotropy = 4;
  e.needsUpdate = true;
  return { face: t, eye: e };
}

const ROUGH: Record<string, { roughness: number }> = {
  skin: { roughness: 0.62 },
  cloth: { roughness: 0.92 },
  coat: { roughness: 0.9 },
  pants: { roughness: 0.94 },
  scarf: { roughness: 0.88 },
  wrap: { roughness: 0.7 },
  hair: { roughness: 0.6 },
  lash: { roughness: 0.7 },
  eye: { roughness: 0.2 },
};

const HEAD = /* glsl */ `
uniform float uXray, uFade, uDrain, uShut;
uniform vec3 uGlow;
varying vec2 vPart;
`;
/** Shared by all people: the light of the inner view, fading, and colour that drains away. */
const TAIL = /* glsl */ `
  outgoingLight = mix(outgoingLight, vec3(dot(outgoingLight, vec3(.3, .59, .11))) * vec3(.94, .99, 1.06), uDrain);
  float ndv = abs(dot(normalize(normal), normalize(vViewPosition)));
  float rim = pow(max(1. - ndv, 0.), 2.2);
  outgoingLight += diffuseColor.rgb * uGlow * (.35 + .8 * rim);
  outgoingLight = mix(outgoingLight, diffuseColor.rgb * .35 + vec3(.60,.78,.86) * (.06 + .5 * rim), uXray);
  diffuseColor.a *= mix(1., .03 + .42 * rim, uXray);
  diffuseColor.a *= 1. - uFade;
  #include <opaque_fragment>`;

/** Slopes of a height drawn on a surface, from its change across the screen. */
const BUMP = /* glsl */ `
vec3 bump(vec3 p, vec3 n, float h) {
  vec3 dx = dFdx(p), dy = dFdy(p), r1 = cross(dy, n), r2 = cross(n, dx);
  float det = dot(dx, r1) * (gl_FrontFacing ? 1. : -1.);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  float size = abs(det), steep = length(g);
  // At the very edge the slope has no meaning; keep the smooth surface there.
  if (size < 1e-9 || !(steep < 1e6)) return n;
  return normalize(size * n - g * min(1., size * .8 / max(steep, 1e-9)));
}`;
const CLOTH_HEAD = /* glsl */ `${NOISE}
uniform vec3 uBand, uExtra;
uniform vec4 uCut; // kind of cloth, width of the border, buttons down the front, pocket
varying vec2 vTrim;
float seen, crease;
/** 1 inside a line of half width w around 0. */
float ln(float d, float w, float a) { return 1. - smoothstep(w - a, w + a, abs(d)); }
/** Lines repeated every p metres. */
float rep(float x, float p, float w, float a) { return ln(mod(x + p * .5, p) - p * .5, w, a) * smoothstep(p, p * .3, a) + 2. * w / p * smoothstep(p * .3, p, a); }
/** A small flower: n petals of size r. */
float bloom(vec2 q, float r, float n, float a) { float l = length(q), t = atan(q.y, q.x); return 1. - smoothstep(-a, a, l - r * (.52 + .48 * abs(cos(t * n * .5)))); }`;
const CLOTH_COLOR = /* glsl */ `#include <color_fragment>
  vec2 m = (vPart - .5) * 4.; float edge = vTrim.x * .5, body = step(.5, vTrim.y), a = max(fwidth(m.x) , fwidth(m.y)) * .7 + 1e-5;
  a = min(a, .05); seen = 1. - smoothstep(.00012, .0003, a);
  vec3 base = diffuseColor.rgb, dye = base; float kind = uCut.x;
  // Uneven yarn: long thin runs of slightly thicker thread, both ways.
  float yarn = vn(vec2(m.x * 34., m.y * 620.)) + vn(vec2(m.x * 620., m.y * 26.)); dye *= 1. + (yarn - 1.) * .1 * smoothstep(.0007, .0002, a);
  dye *= .94 + .12 * vn(m * 7.);
  if (body > .5) {
    if (kind > 1.5 && kind < 2.5) dye = mix(dye, uBand, .5 * rep(m.x, .019, .0011, a) + .35 * rep(m.y + .3, .085, .0016, a));
    else if (kind > 2.5 && kind < 3.5) {
      dye = mix(dye, uExtra, .62 * rep(m.x, .094, .014, a)); dye = mix(dye, uExtra, .5 * rep(m.y, .094, .014, a));
      dye = mix(dye, uBand, .72 * (rep(m.x + .047, .094, .0022, a) + rep(m.x + .039, .094, .0011, a) + rep(m.x + .055, .094, .0011, a))); dye = mix(dye, uBand, .6 * (rep(m.y + .047, .094, .0022, a) + rep(m.y + .039, .094, .0011, a) + rep(m.y + .055, .094, .0011, a)));
    } else if (kind > 3.5 && kind < 4.5) {
      vec2 c = m / vec2(.058, .058); float row = floor(c.y); c.x += .5 * mod(row, 2.); vec2 q = (fract(c) - .5) * .058; float far = smoothstep(.03, .008, a);
      float s = bloom(q, .0125, 6., a) - .8 * bloom(q, .0062, 6., a) + bloom(q, .0026, 1., a); vec2 d = (fract(c + .5) - .5) * .058; s += bloom(d, .0022, 1., a) + ln(length(d) - .0058, .0006, a);
      dye = mix(dye, uBand, clamp(s, 0., 1.) * .82 * far * (.86 + .28 * vn(m * 420.)));
    } else if (kind > 4.5) {
      vec2 c = m / vec2(.082, .066); float row = floor(c.y); c.x += .5 * mod(row, 2.); vec2 q = (fract(c) - .5) * vec2(.082, .066); float far = smoothstep(.03, .008, a);
      q = vec2(q.x * .92 + q.y * .38, q.y * .92 - q.x * .38) * 1.25;
      // A leaning sprig: a small open flower, its stem and two leaves, as woven in by hand.
      float s = bloom(q - vec2(0., .009), .0078, 5., a) - .75 * bloom(q - vec2(0., .009), .003, 1., a) + ln(q.x + .0016 * sin(q.y * 260.), .0006, a) * step(abs(q.y + .006), .011)
        + (1. - smoothstep(-a, a, length((q - vec2(.0052, -.004)) * vec2(.8, 2.)) - .0042)) + (1. - smoothstep(-a, a, length((q + vec2(.0052, .009)) * vec2(.8, 2.)) - .0042));
      dye = mix(dye, mix(uBand, vec3(.92, .86, .74), .35), clamp(s, 0., 1.) * .62 * far);
    }
    if (uCut.z > .5 && vTrim.y > .9) {
      float x = m.x; dye *= 1. - .3 * ln(x - .017, .0009, a) - .22 * ln(x + .017, .0007, a); vec2 b = vec2(x, mod(m.y, .088) - .044);
      float on = step(edge, 9.) * (1. - smoothstep(-a, a, length(b) - .0056)); dye = mix(dye, dye * .35 + vec3(.38), on * .8); dye *= 1. - .5 * ln(length(b) - .0056, .0008, a);
    }
  }
  float w = uCut.y;
  if (w > .02 && body > .5) {
    // A woven border: lines, a filled band and a row of small temples.
    float t = abs(mod(m.x + m.y * .0001, .012) - .006), in2 = 1. - smoothstep(-a, a, edge - w), tooth = 1. - smoothstep(-a, a, edge - w - (.006 - t) * 1.6);
    float lines = ln(edge - w * .22, .0014, a) + ln(edge - w * .8, .0012, a) + .8 * rep(m.x, .02, .003, a) * ln(edge - w * .5, w * .12, a);
    vec3 trim = mix(uBand * .82, mix(uBand, vec3(.95, .9, .78), .6), clamp(lines, 0., 1.) * .8);
    dye = mix(dye, trim, max(in2, tooth * .9) * smoothstep(.06, .02, a));
  } else if (w > 0.) dye *= 1. - .2 * ln(edge - max(w, .006), .0009, a) - .1 * step(edge, max(w, .006));
  diffuseColor.rgb = dye;`;
const CLOTH_BUMP = /* glsl */ `#include <normal_fragment_maps>
  float thread = kind > .5 && kind < 1.5 ? sin((m.x + m.y) * 3600.) : sin(m.x * 4200.) * sin(m.y * 4200.);
  float soft = vn(m * vec2(26., 15.) + 4.) + .5 * vn(m * vec2(61., 33.));
  normal = bump(-vViewPosition, normal, thread * .00008 * seen * seen + soft * .0022 * smoothstep(.006, .001, a) + (uCut.y < .02 ? -.0009 * ln(edge - .012, .0015, a + .0008) : 0.) );`;
/** Loose fibres catch the light at the edge of every fold. */
const CLOTH_TAIL = /* glsl */ `
  outgoingLight += diffuseColor.rgb * pow(1. - abs(dot(normalize(normal), normalize(vViewPosition))), 3.) * .22 * (.3 + dot(outgoingLight, vec3(.33)));`;

const SKIN_HEAD = /* glsl */ `
uniform sampler2D uFace;
uniform vec3 uBrow;
uniform vec3 uTraits; // thickness of the brows, age, colour of the lips
uniform vec3 uCrease; // folds this moment's feeling presses into the skin: across the forehead, between the brows, beside the mouth
float faceIn, foldIn; vec4 faceAt; vec2 faceUv;`;
const SKIN_COLOR = /* glsl */ `#include <color_fragment>
  faceUv = vPart * 2. - .5;
  vec2 rim2 = smoothstep(vec2(0.), vec2(.02), faceUv) * smoothstep(vec2(1.), vec2(.98), faceUv);
  faceIn = rim2.x * rim2.y;
  faceAt = texture2D(uFace, faceUv);
  // The upper-left sheet holds brow hair in its own two boxes and the lines of age everywhere else.
  vec2 q = vec2(abs(faceUv.x - .5) * 21., faceUv.y * 19. - 11.5);
  float inBrow = smoothstep(.75, 1., q.x) * step(q.x, 5.7) * step(1.15, q.y) * step(q.y, 3.05);
  float hairs = faceIn * inBrow * smoothstep(.42 - .34 * uTraits.x, 1.02 - .2 * uTraits.x, faceAt.r);
  float folds = uTraits.y + uCrease.x * smoothstep(2.7, 3.1, q.y) + uCrease.y * step(q.x, 1.) * smoothstep(1.1, 1.4, q.y) * step(q.y, 2.7) + uCrease.z * (1. - smoothstep(-4.2, -3.7, q.y));
  float lines = faceIn * (1. - inBrow) * faceAt.r * folds;
  float lips = faceIn * faceAt.g, deep = faceIn * faceAt.a;
  foldIn = deep;
  // The rim of an open eye is dark; on a closed lid that rim is out in the light, so its paint goes.
  deep *= 1. - uShut * smoothstep(.6, 1.1, q.x) * step(q.x, 6.2) * step(-2.6, q.y) * step(q.y, 1.6);
  vec3 skin = diffuseColor.rgb;
  diffuseColor.rgb = mix(diffuseColor.rgb, skin * mix(vec3(.86, .62, .58), vec3(.86, .47, .45), uTraits.z), lips * .85);
  diffuseColor.rgb *= mix(vec3(1.), vec3(.60, .47, .42), clamp(lines, 0., 1.));
  diffuseColor.rgb *= mix(vec3(1.), vec3(.13, .07, .055), deep);
  diffuseColor.rgb *= 1. + faceIn * (faceAt.b - .5) * .22;
  diffuseColor.rgb = mix(diffuseColor.rgb, uBrow, hairs * .86);`;
const SKIN_ROUGH = /* glsl */ `#include <roughnessmap_fragment>
  // Forehead, nose and lips shine a little more than the cheeks.
  float oily = exp(-q.x * q.x / 1.1) * smoothstep(-5., -3., q.y) + .7 * exp(-q.x * q.x / 9. - (q.y - 4.) * (q.y - 4.) / 3.);
  roughnessFactor = clamp(roughnessFactor - faceIn * (.13 * oily + .2 * lips) + .25 * hairs, .3, 1.);`;
const SKIN_BUMP = /* glsl */ `#include <normal_fragment_maps>
  normal = bump(-vViewPosition, normal, faceIn * ((faceAt.b - .5) * .0005 - lines * .0009));`;
/** Light goes a little way into skin: it wraps round the edge of the shadow, and the edge turns red. Not in a fold: the rim of a half-closed lid would glow. */
const SKIN_LIGHT =
  'vec3 wrap = vec3(.34, .13, .07) * (1. - smoothstep(.0, .3, foldIn)); vec3 irradiance = mix(vec3(dotNL), clamp((dot(geometryNormal, directLight.direction) + wrap) / (1. + wrap), 0., 1.), .85) * directLight.color;';

const HAIR_HEAD = /* glsl */ `
float hash1(float x) { return fract(sin(x * 91.7) * 4375.85); }
float strands(float x) { float i = floor(x), f = fract(x); return mix(hash1(i), hash1(i + 1.), f * f * (3. - 2. * f)); }`;
/** Lashes and the edge of the hair are cut into single hairs here, so no hard line runs across the forehead. */
const HAIR_COLOR = /* glsl */ `#include <color_fragment>
  float fine = 1., cover = 1., cut = .5;
  if (vPart.y < .5) {
    float x = vPart.x * 60., o = vPart.y / .49, tooth = abs(fract(x + .25 * hash1(floor(x))) - .5) * 2.;
    float aa = fwidth(x) + .001; cover = clamp((1. - o * .75 - tooth) / (.12 + aa * 2.) + .5, 0., 1.) * clamp((.4 + .6 * hash1(floor(x) + 3.) - o) / .16 + .5, 0., 1.) * smoothstep(-.02, .1, o - .34 * hash1(floor(x) + 11.));
  } else {
    float e = (vPart.y - .51) / .49, x = vPart.x * 640., w = fwidth(x);
    float s = strands(x * 1.6) * .6 + strands(x * .53 + 9.) * .4;
    // Hair begins thin and grows dense: single hairs first, and no hard line where they start.
    cover = clamp((e - s * .5 * clamp(2.6 - w, .5, 1.) + .1) / (.34 + fwidth(e) * 1.5), 0., 1.) * mix(.6, 1., smoothstep(.05, .5, e)) * smoothstep(0., .16, e);
    fine = mix(1., .62 + .76 * strands(x * 1.7 + 4.), clamp(1.6 - w, 0., 1.));
    cut = .36 + .24 * s;
  }
  diffuseColor.rgb *= fine;
  // The parting: a fine line of skin where the hair falls to both sides.
  if (vPart.y > .55) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.24, .125, .08), (1. - smoothstep(.0125, .0175, vPart.x)) * .8);
  #ifdef ALPHA_TO_COVERAGE
  if (cover < .08) discard; diffuseColor.a *= cover;
  #else
  if (cover < cut) discard;
  #endif`;
/** The soft band of light that runs across combed hair. */
const HAIR_TAIL = /* glsl */ `
  if (vPart.y > .5) { float up = dot(normalize(normal), normalize(vec3(.12, .62, .77))); outgoingLight += (.05 + diffuseColor.rgb * .5) * pow(clamp(up, 0., 1.), 14.) * (.35 + .9 * fine) * .55 * (1. - uDrain * .4); }`;
/** On triangles thinner than a pixel the light can run away; no skin or hair is ever that bright. */
const SPARK = '\n  outgoingLight = min(outgoingLight, max(diffuseColor.rgb, vec3(0.)) * 2. + .05);\n';
/** One small light that every wet eye carries. Fades away as the head turns clear so eyeballs do not float inside. */
const EYE_TAIL = /* glsl */ `
  vec3 en = normalize(normal), ev = normalize(vViewPosition);
  float eyeKeep = 1. - smoothstep(.05, .4, uXray);
  outgoingLight += vec3(1., .96, .9) * (smoothstep(.988, .996, dot(reflect(-ev, en), normalize(vec3(-.32, .48, .82)))) * .85 + .05 * pow(1. - abs(dot(en, ev)), 3.));
  outgoingLight *= (1. - .95 * uShut) * eyeKeep;
  diffuseColor.a *= eyeKeep;`;

export interface PersonUniforms {
  uXray: { value: number };
  uFade: { value: number };
  uDrain: { value: number };
  uShut: { value: number };
  uGlow: { value: THREE.Color };
  uCrease: { value: THREE.Vector3 };
}

export function surface(
  part: string,
  high: boolean,
  notes: Partial<FaceNotes & ClothNotes>,
  pictures: FacePictures,
  shared: PersonUniforms,
): THREE.MeshStandardMaterial {
  const s = ROUGH[part] ?? { roughness: 0.9 };
  const mat = new THREE.MeshStandardMaterial();
  // One shader serves the solid and the see-through person, so that looking inside never waits for a compiler.
  mat.blending = THREE.NoBlending;
  mat.forceSinglePass = true;
  mat.roughness = s.roughness;
  mat.vertexColors = true;
  const kind = part === 'lash' ? 'hair' : part === 'skin' || part === 'hair' || part === 'eye' ? part : notes.kind ? 'cloth' : 'flat';
  if (kind === 'eye') mat.map = pictures.eye;
  // Single hairs are drawn as part of a pixel; the picture itself stays opaque behind them.
  if (kind === 'hair' && high) {
    mat.alphaToCoverage = true;
    mat.blending = THREE.CustomBlending;
    mat.blendSrc = THREE.OneFactor;
    mat.blendDst = THREE.ZeroFactor;
    mat.blendSrcAlpha = mat.blendDstAlpha = THREE.OneFactor;
    mat.blendEquationAlpha = THREE.MaxEquation;
  }
  const own =
    kind === 'skin'
      ? {
          uFace: { value: pictures.face },
          uBrow: { value: new THREE.Color(...(notes.brow ?? [0.01, 0.008, 0.006])) },
          uTraits: { value: new THREE.Vector3(((notes.thick ?? 1) - 0.8) / 0.7, notes.age ?? 0, notes.lip ?? 0.6) },
        }
      : kind === 'cloth'
        ? {
            uNoise: { value: noiseTexture() },
            uBand: { value: new THREE.Color(...(notes.band ?? [0.5, 0.5, 0.5])) },
            uExtra: { value: new THREE.Color(...(notes.extra ?? [0.5, 0.5, 0.5])) },
            uCut: { value: new THREE.Vector4(KINDS.indexOf(notes.kind!), notes.wide ?? 0, notes.front ?? 0, notes.pocket ?? 0) },
          }
        : {};
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, shared, own);
    sh.vertexShader = sh.vertexShader
      .replace(
        '#include <common>',
        `#include <common>\nvarying vec2 vPart;${kind === 'cloth' ? '\nattribute vec2 uv1; varying vec2 vTrim;' : ''}`,
      )
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvPart = uv;${kind === 'cloth' ? ' vTrim = uv1;' : ''}`);
    let f = sh.fragmentShader.replace(
      '#include <common>',
      `#include <common>\n${HEAD}${kind === 'skin' ? BUMP + SKIN_HEAD : kind === 'cloth' ? BUMP + CLOTH_HEAD : kind === 'hair' ? HAIR_HEAD : ''}`,
    );
    if (kind === 'skin') {
      f = f.replace('#include <color_fragment>', SKIN_COLOR).replace('#include <roughnessmap_fragment>', SKIN_ROUGH);
      if (high) f = f.replace('#include <normal_fragment_maps>', SKIN_BUMP);
      f = f.replace(
        '#include <lights_physical_pars_fragment>',
        THREE.ShaderChunk.lights_physical_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;', SKIN_LIGHT),
      );
    }
    if (kind === 'cloth') {
      f = f.replace('#include <color_fragment>', CLOTH_COLOR);
      if (high) f = f.replace('#include <normal_fragment_maps>', CLOTH_BUMP);
    }
    if (kind === 'hair') f = f.replace('#include <color_fragment>', HAIR_COLOR);
    // Colour is read inside the triangle even on its edge, where it would otherwise run on past its own ends and spark.
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\ncentroid varying vec3 vTone;')
      .replace(
        '#include <color_vertex>',
        '#include <color_vertex>\n#ifdef USE_COLOR\nvTone = color.rgb;\n#else\nvTone = vec3(1.);\n#endif',
      );
    f = f
      .replace('#include <common>', '#include <common>\ncentroid varying vec3 vTone;')
      .replace('#include <color_fragment>', 'diffuseColor.rgb *= clamp(vTone, 0., 1.);');
    sh.fragmentShader = f.replace(
      '#include <opaque_fragment>',
      `${kind === 'hair' || kind === 'skin' ? SPARK : ''}${kind === 'hair' ? HAIR_TAIL : kind === 'eye' ? EYE_TAIL : kind === 'cloth' ? CLOTH_TAIL : ''}${TAIL}`,
    );
  };
  mat.customProgramCacheKey = () => `person-${kind}-${high}`;
  return mat;
}
