import * as THREE from 'three';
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
  ventricle: 1, atrium: 2, vessel: 3, ribs: 4, diaphragm: 5, airway: 6, skin: 7, muscle: 8, lung: 9, gut: 10,
};
const TEXTURE_ID: Record<NonNullable<PartSpec['texture']>, number> = {
  none: 0, cortex: 1, muscle: 2, organ: 3, bone: 4, lung: 5,
};

const DEFORM = /* glsl */ `
uniform float uTime, uBeatV, uBeatA, uBreath, uTension, uTremor;
varying vec3 vP;
vec3 deform(vec3 p) {
#if MOTION == 1
  vec3 c = vec3(0.030, 1.300, 0.028);
  vec3 apex = vec3(0.060, 1.262, 0.060);
  float k = 0.085 * uBeatV;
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
  const Base = tier === 'high' ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const material = new Base({ color: spec.color, roughness: spec.roughness, metalness: 0, side: spec.cuttable ? THREE.DoubleSide : THREE.FrontSide });
  if (material instanceof THREE.MeshPhysicalMaterial && spec.texture !== 'bone' && spec.id !== 'skin') {
    material.clearcoat = 0.35;
    material.clearcoatRoughness = 0.42;
  }
  material.transparent = true;
  material.forceSinglePass = true;
  material.defines = {
    ...material.defines,
    MOTION: spec.motion ? MOTION_ID[spec.motion] : 0,
    TISSUE: tier === 'high' ? TEXTURE_ID[spec.texture ?? 'none'] : 0,
    ...(spec.cuttable ? { CUTTABLE: 1 } : {}),
    ...(spec.id === 'skin' ? { SKIN_FADE: 1 } : {}),
  };
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nattribute vec4 color;\nvarying float vAo;\n${DEFORM}`)
      .replace('#include <begin_vertex>', `vec3 transformed = deform(position); vP = position; vAo = color.r;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
uniform float uGhost, uAlpha, uHi, uCut; uniform vec3 uHiColor; varying vec3 vP; varying float vAo;
${NOISE}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
#ifdef CUTTABLE
  if (vP.x > mix(0.085, 0.0015, uCut)) discard;
#endif
#if TISSUE == 1
  float n1 = vn(vP * 220.), n2 = vn(vP * 900.);
  diffuseColor.rgb *= mix(vec3(.90,.80,.80), vec3(1.05,1.03,1.0), n1) * (.95 + .1 * n2);
#elif TISSUE == 2
  float fib = vn(vec3(vP.x * 900., vP.y * 130., vP.z * 900.));
  diffuseColor.rgb *= .80 + .34 * fib;
#elif TISSUE == 3
  diffuseColor.rgb *= .86 + .24 * vn(vP * 170.);
#elif TISSUE == 4
  diffuseColor.rgb *= .92 + .12 * vn(vP * 240.);
#elif TISSUE == 5
  diffuseColor.rgb *= .78 + .20 * vn(vP * 130.) + .14 * smoothstep(.3, .75, vn(vP * 560.));
#endif
  float ao = mix(.28, 1., vAo);
  diffuseColor.rgb *= mix(ao, 1., uGhost);
  diffuseColor.rgb = mix(diffuseColor.rgb, uHiColor * (.45 + .55 * ao), uHi * .2);`)
      .replace('#include <opaque_fragment>', `
  float ndv = abs(dot(normalize(normal), normalize(vViewPosition)));
  float rim = pow(max(1. - ndv, 0.), 2.4);
  outgoingLight += uHiColor * uHi * (.03 + 1.05 * rim);
#ifdef CUTTABLE
  if (!gl_FrontFacing) outgoingLight *= vec3(.62,.50,.50);
#endif
  float ghostA = .035 + .50 * rim + uHi * .22;
  vec3 ghostC = diffuseColor.rgb * .55 + vec3(.62,.80,.88) * (.10 + .55 * rim) + uHiColor * uHi * (.35 + .6 * rim);
  outgoingLight = mix(outgoingLight, ghostC, uGhost);
  diffuseColor.a = uAlpha * mix(1., ghostA, uGhost);
#ifdef SKIN_FADE
  diffuseColor.a *= smoothstep(.87, 1.06, vP.y);
#endif
#include <opaque_fragment>`);
  };
  material.customProgramCacheKey = () => `tissue-${spec.motion ?? 0}-${spec.texture ?? 0}-${spec.cuttable ? 1 : 0}-${spec.id === 'skin'}-${tier}`;
  return { material, uniforms };
}
