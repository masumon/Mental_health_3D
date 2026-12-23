import * as THREE from 'three';

/** What the build notes about a person's face, kept on the skin material. */
export interface FaceNotes { brow: [number, number, number]; thick: number; age: number; lip: number; }
/** Two small pictures all people share: a face in four grey sheets, and an eye. */
export interface FacePictures { face: THREE.Texture; eye: THREE.Texture; }

/** Loads both pictures; the four sheets become the four channels of one texture. */
export async function facePictures(base: string): Promise<FacePictures> {
  const load = new THREE.ImageLoader();
  const [face, eye] = await Promise.all([load.loadAsync(`${base}models/people/face.webp`), load.loadAsync(`${base}models/people/eye.webp`)]);
  const s = face.width / 2, canvas = document.createElement('canvas');
  canvas.width = canvas.height = face.width;
  const c = canvas.getContext('2d', { willReadFrequently: true })!;
  c.drawImage(face, 0, 0);
  const all = c.getImageData(0, 0, s * 2, s * 2).data, out = new Uint8Array(s * s * 4);
  // Rows are turned over, so the first row is the chin.
  for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) for (let k = 0; k < 4; k++) out[((s - 1 - y) * s + x) * 4 + k] = all[((y + (k >> 1) * s) * s * 2 + x + (k % 2) * s) * 4]!;
  const t = new THREE.DataTexture(out, s, s, THREE.RGBAFormat);
  t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true;
  const e = new THREE.Texture(eye);
  e.colorSpace = THREE.SRGBColorSpace; e.anisotropy = 4; e.needsUpdate = true;
  return { face: t, eye: e };
}

const ROUGH: Record<string, { roughness: number; sheen?: number }> = {
  skin: { roughness: 0.62 }, cloth: { roughness: 0.92, sheen: 0.35 }, coat: { roughness: 0.9 }, pants: { roughness: 0.94 }, scarf: { roughness: 0.88, sheen: 0.4 }, wrap: { roughness: 0.7, sheen: 0.3 }, hair: { roughness: 0.6 }, eye: { roughness: 0.2 },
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
  float rim = pow(1. - ndv, 2.2);
  outgoingLight += diffuseColor.rgb * uGlow * (.35 + .8 * rim);
  outgoingLight = mix(outgoingLight, diffuseColor.rgb * .35 + vec3(.60,.78,.86) * (.06 + .5 * rim), uXray);
  diffuseColor.a *= mix(1., .03 + .42 * rim, uXray);
  diffuseColor.a *= 1. - uFade;
  #include <opaque_fragment>`;

const SKIN_HEAD = /* glsl */ `
uniform sampler2D uFace;
uniform vec3 uBrow;
uniform vec3 uTraits; // thickness of the brows, age, colour of the lips
float faceIn; vec4 faceAt; vec2 faceUv;
/** Slopes of a height drawn on the skin, from its change across the screen. */
vec3 bump(vec3 p, vec3 n, float h) {
  vec3 dx = dFdx(p), dy = dFdy(p), r1 = cross(dy, n), r2 = cross(n, dx);
  float det = dot(dx, r1) * (gl_FrontFacing ? 1. : -1.);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  float size = abs(det), steep = length(g);
  // At the very edge of a cheek the slope has no meaning; keep the smooth surface there.
  if (size < 1e-9 || !(steep < 1e6)) return n;
  return normalize(size * n - g * min(1., size * .8 / max(steep, 1e-9)));
}`;
const SKIN_COLOR = /* glsl */ `#include <color_fragment>
  faceUv = vPart * 2. - .5;
  vec2 rim2 = smoothstep(vec2(0.), vec2(.02), faceUv) * smoothstep(vec2(1.), vec2(.98), faceUv);
  faceIn = rim2.x * rim2.y;
  faceAt = texture2D(uFace, faceUv);
  // The upper-left sheet holds brow hair in its own two boxes and the lines of age everywhere else.
  vec2 q = vec2(abs(faceUv.x - .5) * 21., faceUv.y * 19. - 11.5);
  float inBrow = smoothstep(.75, 1., q.x) * step(q.x, 5.7) * step(1.15, q.y) * step(q.y, 3.05);
  float hairs = faceIn * inBrow * smoothstep(.42 - .34 * uTraits.x, 1.02 - .2 * uTraits.x, faceAt.r);
  float lines = faceIn * (1. - inBrow) * faceAt.r * uTraits.y;
  float lips = faceIn * faceAt.g, deep = faceIn * faceAt.a;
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
/** Light goes a little way into skin: it wraps round the edge of the shadow, and the edge turns red. */
const SKIN_LIGHT = 'vec3 irradiance = mix(vec3(dotNL), clamp((dot(geometryNormal, directLight.direction) + vec3(.34, .13, .07)) / (1. + vec3(.34, .13, .07)), 0., 1.), .85) * directLight.color;';

const HAIR_HEAD = /* glsl */ `
float hash1(float x) { return fract(sin(x * 91.7) * 4375.85); }
float strands(float x) { float i = floor(x), f = fract(x); return mix(hash1(i), hash1(i + 1.), f * f * (3. - 2. * f)); }`;
/** Lashes and the edge of the hair are cut into single hairs here, so no hard line runs across the forehead. */
const HAIR_COLOR = /* glsl */ `#include <color_fragment>
  float fine = 1.;
  if (vPart.y < .5) {
    float x = vPart.x * 60., o = vPart.y / .49, tooth = abs(fract(x + .25 * hash1(floor(x))) - .5) * 2.;
    if (tooth > 1. - o * .75 && o > .2 || o > .4 + .6 * hash1(floor(x) + 3.)) discard;
  } else {
    float e = (vPart.y - .51) / .49, x = vPart.x * 640., w = fwidth(x);
    float s = strands(x * 1.6) * .5 + strands(x * .31 + 9.) * .5;
    if (e < s * .66 - .05) discard;
    fine = mix(1., .62 + .76 * strands(x * 1.7 + 4.), clamp(1.6 - w, 0., 1.));
  }
  diffuseColor.rgb *= fine;`;
/** The soft band of light that runs across combed hair. */
const HAIR_TAIL = /* glsl */ `
  if (vPart.y > .5) { float up = dot(normalize(normal), normalize(vec3(.12, .62, .77))); outgoingLight += (.05 + diffuseColor.rgb * .5) * pow(clamp(up, 0., 1.), 14.) * (.35 + .9 * fine) * .55 * (1. - uDrain * .4); }`;
/** On triangles thinner than a pixel the light can run away; no skin or hair is ever that bright. */
const SPARK = '\n  outgoingLight = min(outgoingLight, max(diffuseColor.rgb, vec3(0.)) * 2. + .05);\n';
/** One small light that every wet eye carries. */
const EYE_TAIL = /* glsl */ `
  vec3 en = normalize(normal), ev = normalize(vViewPosition);
  outgoingLight += vec3(1., .96, .9) * (smoothstep(.988, .996, dot(reflect(-ev, en), normalize(vec3(-.32, .48, .82)))) * .85 + .05 * pow(1. - abs(dot(en, ev)), 3.));
  outgoingLight *= 1. - .95 * uShut;`;

export interface PersonUniforms { uXray: { value: number }; uFade: { value: number }; uDrain: { value: number }; uShut: { value: number }; uGlow: { value: THREE.Color }; }

export function surface(part: string, high: boolean, notes: Partial<FaceNotes>, pictures: FacePictures, shared: PersonUniforms): THREE.MeshStandardMaterial {
  const s = ROUGH[part] ?? { roughness: 0.9 };
  const mat = high && s.sheen ? new THREE.MeshPhysicalMaterial({ sheen: s.sheen, sheenRoughness: 0.7 }) : new THREE.MeshStandardMaterial();
  mat.roughness = s.roughness;
  mat.vertexColors = true;
  const kind = part === 'skin' || part === 'hair' || part === 'eye' ? part : 'cloth';
  if (kind === 'eye') mat.map = pictures.eye;
  const own = kind === 'skin' ? { uFace: { value: pictures.face }, uBrow: { value: new THREE.Color(...(notes.brow ?? [0.01, 0.008, 0.006])) }, uTraits: { value: new THREE.Vector3(((notes.thick ?? 1) - 0.8) / 0.7, notes.age ?? 0, notes.lip ?? 0.6) } } : {};
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, shared, own);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vPart;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPart = uv;');
    let f = sh.fragmentShader.replace('#include <common>', `#include <common>\n${HEAD}${kind === 'skin' ? SKIN_HEAD : kind === 'hair' ? HAIR_HEAD : ''}`);
    if (kind === 'skin') {
      f = f.replace('#include <color_fragment>', SKIN_COLOR).replace('#include <roughnessmap_fragment>', SKIN_ROUGH);
      if (high) f = f.replace('#include <normal_fragment_maps>', SKIN_BUMP);
      f = f.replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;', SKIN_LIGHT));
    }
    if (kind === 'hair') f = f.replace('#include <color_fragment>', HAIR_COLOR);
    sh.fragmentShader = f.replace('#include <opaque_fragment>', `${kind === 'hair' || kind === 'skin' ? SPARK : ''}${kind === 'hair' ? HAIR_TAIL : kind === 'eye' ? EYE_TAIL : ''}${TAIL}`);
  };
  mat.customProgramCacheKey = () => `person-${kind}-${high}-${!!s.sheen}`;
  return mat;
}
