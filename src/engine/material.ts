import * as THREE from 'three';
import { SHAPE_GLSL, shapeUniforms } from './shape';
import { isTouch } from './speed';
import type { PartSpec, Tier } from './types';

export interface SharedUniforms {
  uTime: { value: number };
  uBeatV: { value: number };
  uBeatA: { value: number };
  uBreath: { value: number };
  uTension: { value: number };
  uTremor: { value: number };
}

export const createSharedUniforms = (): SharedUniforms => ({
  uTime: { value: 0 },
  uBeatV: { value: 0 },
  uBeatA: { value: 0 },
  uBreath: { value: 0 },
  uTension: { value: 0 },
  uTremor: { value: 0 },
});

export interface PartUniforms {
  uGhost: { value: number };
  uAlpha: { value: number };
  uHi: { value: number };
  uHiColor: { value: THREE.Color };
  uCut: { value: number };
}

const MOTION_ID: Record<NonNullable<PartSpec['motion']>, number> = {
  ventricle: 1,
  atrium: 2,
  vessel: 3,
  ribs: 4,
  diaphragm: 5,
  airway: 6,
  skin: 7,
  muscle: 8,
  lung: 9,
  gut: 10,
  flow: 11,
  cross: 12,
  drop: 13,
  hair: 14,
  fill: 15,
};
const TEXTURE_ID: Record<NonNullable<PartSpec['texture']>, number> = {
  none: 0,
  cortex: 1,
  muscle: 2,
  organ: 3,
  bone: 4,
  lung: 5,
};

const DEFORM = /* glsl */ `
uniform float uTime, uBeatV, uBeatA, uBreath, uTension, uTremor;
varying vec3 vP;
vec3 deform(vec3 p) {
#if MOTION == 1
  vec3 c = vec3(0.030, 1.300, 0.028);
  vec3 apex = vec3(0.060, 1.262, 0.060);
  float k = 0.085 * uBeatV;
  // The wall also wrings: seen from the tip, the tip turns one way and the base a little the other (nakatani-2011).
  vec3 ax = normalize(apex - c), q = p - c;
  float turn = uBeatV * mix(-0.07, 0.20, smoothstep(-0.030, 0.055, dot(q, ax)));
  p = c + q * cos(turn) - cross(ax, q) * sin(turn) + ax * dot(ax, q) * (1.0 - cos(turn));
  p = mix(p, c, k);
  p += normalize(apex - c) * -0.004 * uBeatV * smoothstep(0.07, 0.0, distance(p, apex));
#elif MOTION == 2
  p = mix(p, vec3(0.012, 1.318, 0.012), 0.07 * uBeatA - 0.025 * uBeatV);
#elif MOTION == 3
  p += normal * 0.0009 * uBeatV;
#elif MOTION == 4
  float w = smoothstep(-0.09, 0.09, p.z);
  p.x *= 1.0 + 0.030 * uBreath * smoothstep(1.45, 1.15, p.y);
  p.z += 0.010 * uBreath * w;
  p.y += 0.007 * uBreath * w;
#elif MOTION == 5
  float d = 1.0 - smoothstep(0.02, 0.125, length(vec2(p.x, p.z - 0.015)));
  p.y -= 0.020 * uBreath * d;
#elif MOTION == 6
  float a = smoothstep(1.37, 1.28, p.y);
  p.x *= 1.0 + 0.035 * uBreath * a;
  p.y -= 0.008 * uBreath * a;
#elif MOTION == 7
  float f = smoothstep(0.02, 0.10, p.z) * smoothstep(1.06, 1.20, p.y) * smoothstep(1.47, 1.34, p.y) * smoothstep(0.19, 0.12, abs(p.x));
  p.z += 0.010 * uBreath * f;
  p.y += 0.018 * uTension * smoothstep(1.52, 1.40, p.y) * smoothstep(0.03, 0.16, abs(p.x)) * smoothstep(1.10, 1.36, p.y);
#elif MOTION == 8
  float s = smoothstep(0.02, 0.15, abs(p.x));
  p.y += 0.016 * uTension * s * smoothstep(1.10, 1.36, p.y);
  p += normal * 0.0016 * uTension;
  p.x += 0.0007 * uTremor * sin(uTime * 41.0 + p.y * 60.0);
#elif MOTION == 9
  // Each lung fills outwards from its own root, most of all downwards, where the diaphragm makes room.
  vec3 root = vec3(sign(p.x) * 0.040, 1.350, -0.006);
  p = root + (p - root) * vec3(1.0 + 0.055 * uBreath, 1.0 + 0.120 * uBreath * step(p.y, 1.350), 1.0 + 0.070 * uBreath);
#elif MOTION == 10
  // Slow squeezing waves. A tense body quiets them; how much differs from person to person.
  float g = sin(p.x * 74.0 + p.y * 58.0 + p.z * 30.0 - uTime * 1.15);
  p += normal * 0.0017 * g * (1.0 - 0.85 * uTension);
#elif MOTION == 11
  // Carried by the blood: a steady stream that surges with each beat. Green holds where each cell starts.
  float way = fract(color.g + uTime * 0.075 + 0.012 * uBeatV);
  p.x += (way - 0.5) * 0.15;
  p.y += 0.0006 * sin(uTime * 1.3 + color.g * 90.0);
#elif MOTION == 12
  // Across the gap, then gone: taken back, broken down or drifted away.
  float way = fract(color.g * 5.0 + uTime * (0.22 + 0.25 * uTension));
  p.y -= 0.0068 * smoothstep(0.0, 0.62, way);
  p.x += 0.0016 * sin(color.g * 80.0 + way * 5.0) * way;
#elif MOTION == 13
  // A drop that swells at the pore as the body gets ready.
  vec3 pore = vec3(p.x, 1.318, p.z);
  float grow = clamp(uTension * 1.5, 0.0, 1.0) * (0.78 + 0.22 * sin(uTime * 0.7 + color.g * 6.0));
  float cx = color.g < 0.2 ? -0.02015 : (color.g < 0.5 ? 0.00485 : 0.02485);
  p = mix(vec3(cx, 1.3182, 0.0325), p, grow);
#elif MOTION == 14
  // The small muscle pulls and the hair stands up.
  float foot = 1.3135, up = clamp(uTension * 1.3, 0.0, 1.0) * smoothstep(1.300, 1.322, p.y);
  float base = color.g * 0.1 - 0.05 + 0.0052;
  p.x = mix(p.x, base + (p.x - base) * 0.30, up);
  p.y += up * 0.35 * max(0.0, p.y - 1.318);
#elif MOTION == 15
  p += normal * 0.0012 * uBreath;
#endif
  return p;
}`;

const NOISE = /* glsl */ `
float h13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
  return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z); }`;

/**
 * One tissue material for every anatomical part. Adds to a standard PBR material:
 * baked occlusion, procedural tissue variation, x-ray "ghost" shading, highlight,
 * cutaway and the physiology deformations. Every value is a uniform, so changing
 * lesson state never recompiles a shader.
 */
export function createTissueMaterial(spec: PartSpec, shared: SharedUniforms, tier: Tier) {
  const uniforms: PartUniforms = {
    uGhost: { value: 0 },
    uAlpha: { value: 0 },
    uHi: { value: 0 },
    uHiColor: { value: new THREE.Color('#f3c88a') },
    uCut: { value: 0 },
  };
  const touch = isTouch();
  const Base = tier === 'high' && !touch ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const material = new Base({
    color: spec.color,
    roughness: spec.roughness,
    metalness: 0,
    side: spec.cuttable ? THREE.DoubleSide : THREE.FrontSide,
  });
  if (material instanceof THREE.MeshPhysicalMaterial && spec.texture !== 'bone' && spec.motion !== 'skin' && spec.wet !== 0) {
    // Living tissue is wet: a thin clear film over a soft, slightly uneven surface.
    material.clearcoat = spec.wet ?? 0.55;
    material.clearcoatRoughness = 0.24;
  }
  material.transparent = true;
  material.forceSinglePass = true;
  material.defines = {
    ...material.defines,
    MOTION: spec.motion ? MOTION_ID[spec.motion] : 0,
    TISSUE: tier === 'high' ? TEXTURE_ID[spec.texture ?? 'none'] : 0,
    ...(touch ? { LITE_TISSUE: 1 } : {}),
    // What is drawn many times enlarged is no part of the person's outline.
    ...(spec.form && spec.form !== 'thyroid' ? {} : { BENDS: 1 }),
    ...(spec.cuttable ? { CUTTABLE: 1 } : {}),
    ...(spec.id === 'skin' ? { SKIN_FADE: 1 } : {}),
  };
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared, uniforms, shapeUniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nattribute vec4 color;\nvarying float vAo;\n${SHAPE_GLSL}\n${DEFORM}`)
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
  vec3 transformed = deform(position); vP = position; vAo = color.r;
#ifdef BENDS
  bend(transformed, objectNormal, MOTION == 7 ? 1. : 0.);
#endif`,
      )
      .replace('#include <begin_vertex>', '');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
uniform float uGhost, uAlpha, uHi, uCut; uniform vec3 uHiColor; varying vec3 vP; varying float vAo;
${NOISE}`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
#ifdef CUTTABLE
  if (vP.x > mix(0.085, 0.0015, uCut)) discard;
#endif
#if TISSUE > 0
  if (uGhost < .92) {
#if TISSUE == 1
    float n1 = vn(vP * 220.), n2 = vn(vP * 900.);
    diffuseColor.rgb *= mix(vec3(.90,.80,.80), vec3(1.05,1.03,1.0), n1) * (.95 + .1 * n2);
#elif TISSUE == 2
    float fib = vn(vec3(vP.x * 900., vP.y * 130., vP.z * 900.));
    diffuseColor.rgb *= .80 + .34 * fib;
#elif TISSUE == 3
    diffuseColor.rgb *= .86 + .24 * vn(vP * 170.);
    float vein = pow(1. - abs(2. * vn(vP * 210. + 1.6 * vn(vP * 90.)) - 1.), 14.);
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.74,.36,.36), .5 * vein);
#elif TISSUE == 4
    diffuseColor.rgb *= .92 + .12 * vn(vP * 240.);
#elif TISSUE == 5
    // Small many-sided fields under the thin skin of the lung.
    float field = abs(2. * vn(vP * 260.) - 1.) * abs(2. * vn(vP * 260. + 9.) - 1.);
    diffuseColor.rgb *= .80 + .20 * vn(vP * 90.) + .16 * smoothstep(.0, .12, field);
#endif
  }
#endif
  float ao = mix(.28, 1., vAo);
  diffuseColor.rgb *= mix(ao, 1., uGhost);
  diffuseColor.rgb = mix(diffuseColor.rgb, uHiColor * (.45 + .55 * ao), uHi * .055);`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
#if TISSUE > 0 && TISSUE != 4
  if (uGhost < .92) {
    // Uneven by a hair's breadth, so that the wet film breaks the light into small points.
#ifdef LITE_TISSUE
    float hill = vn(vP * 420.);
#else
    float hill = vn(vP * 420.) + .5 * vn(vP * 1100.);
#endif
    vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx);
    float det = dot(sx, r1); det = abs(det) < 1e-12 ? 1e-12 : det;
    vec3 slope = (dFdx(hill) * r1 + dFdy(hill) * r2) / det * .00022;
    normal = normalize(normal - clamp(slope, -.35, .35) * (1. - uGhost));
  }
#endif`,
      )
      .replace(
        '#include <opaque_fragment>',
        `
  float ndv = abs(dot(normalize(normal), normalize(vViewPosition)));
  float rim = pow(max(1. - ndv, 0.), 2.4);
#if TISSUE > 0 && TISSUE != 4
  // Light that has passed a little way through living tissue comes back red at the edge.
  outgoingLight += diffuseColor.rgb * vec3(.42,.11,.085) * pow(max(1. - ndv, 0.), 1.3) * (1. - uGhost);
#endif
  // Lit along its edge, so that the part keeps its own colour and surface.
  outgoingLight += uHiColor * uHi * (.02 + .95 * rim);
#ifdef CUTTABLE
  if (!gl_FrontFacing) outgoingLight *= vec3(.62,.50,.50);
#endif
  float ghostA = .04 + .54 * rim + uHi * .22;
  vec3 ghostC = diffuseColor.rgb * .55 + vec3(.62,.80,.88) * (.10 + .55 * rim) + uHiColor * uHi * (.35 + .6 * rim);
  outgoingLight = mix(outgoingLight, ghostC, uGhost);
  diffuseColor.a = uAlpha * mix(1., ghostA, uGhost);
#ifdef SKIN_FADE
  diffuseColor.a *= smoothstep(.87, 1.06, vP.y);
#endif
#include <opaque_fragment>`,
      );
  };
  material.customProgramCacheKey = () =>
    `tissue-${spec.motion ?? 0}-${spec.texture ?? 0}-${spec.cuttable ? 1 : 0}-${spec.id === 'skin'}-${material.defines!.BENDS ?? 0}-${tier}-${touch ? 1 : 0}`;
  return { material, uniforms };
}
