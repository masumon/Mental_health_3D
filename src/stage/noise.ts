import * as THREE from 'three';

const N = 32,
  fract = (x: number) => x - Math.floor(x);
let made: THREE.Data3DTexture | null = null;
/**
 * Random numbers on a lattice, looked up instead of worked out. Each texel holds four neighbours, so smooth noise takes
 * two reads rather than eight rounds of arithmetic: shaders become a fraction of the length, for the compiler and the phone.
 */
export function noiseTexture(): THREE.Data3DTexture {
  if (made) return made;
  const h = (x: number, y: number, z: number) => {
    const a = fract((x % N) * 0.3183099 + 0.1) * 17,
      b = fract((y % N) * 0.3183099 + 0.1) * 17,
      c = fract((z % N) * 0.3183099 + 0.1) * 17;
    return fract(a * b * c * (a + b + c)) * 255;
  };
  const d = new Uint8Array(N * N * N * 4);
  for (let z = 0, i = 0; z < N; z++)
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        d[i++] = h(x, y, z);
        d[i++] = h(x + 1, y, z);
        d[i++] = h(x, y + 1, z);
        d[i++] = h(x + 1, y + 1, z);
      }
  made = new THREE.Data3DTexture(d, N, N, N);
  made.format = THREE.RGBAFormat;
  made.minFilter = made.magFilter = THREE.NearestFilter;
  made.wrapS = made.wrapT = made.wrapR = THREE.RepeatWrapping;
  made.needsUpdate = true;
  return made;
}
/** `n31`: smooth noise in space. `vn`: the same on a flat cloth. */
export const NOISE = /* glsl */ `
  uniform highp sampler3D uNoise;
  float n31(vec3 p){ vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); ivec3 c = ivec3(i) & 31; vec4 m = mix(texelFetch(uNoise, c, 0), texelFetch(uNoise, ivec3(c.xy, (c.z + 1) & 31), 0), f.z); vec2 q = mix(m.xz, m.yw, f.x); return mix(q.x, q.y, f.y); }
  float vn(vec2 p){ vec2 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); vec4 m = texelFetch(uNoise, ivec3(ivec2(i) & 31, 7), 0); vec2 q = mix(m.xz, m.yw, f.x); return mix(q.x, q.y, f.y); }`;
