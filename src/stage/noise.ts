import * as THREE from 'three';

const N = 32,
  fract = (x: number) => x - Math.floor(x);
let made: THREE.Data3DTexture | null = null;
/**
 * Random numbers on a lattice, looked up instead of worked out: the chip mixes the eight round a point by itself, so
 * smooth noise takes one read. A wall asks for it a dozen times a pixel, and that was the dearest thing in a story.
 */
export function noiseTexture(): THREE.Data3DTexture {
  if (made) return made;
  const h = (x: number, y: number, z: number) => {
    const a = fract(x * 0.3183099 + 0.1) * 17,
      b = fract(y * 0.3183099 + 0.1) * 17,
      c = fract(z * 0.3183099 + 0.1) * 17;
    return fract(a * b * c * (a + b + c)) * 255;
  };
  const d = new Uint8Array(N * N * N);
  for (let z = 0, i = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) d[i++] = h(x, y, z);
  made = new THREE.Data3DTexture(d, N, N, N);
  made.format = THREE.RedFormat;
  made.minFilter = made.magFilter = THREE.LinearFilter;
  made.wrapS = made.wrapT = made.wrapR = THREE.RepeatWrapping;
  made.unpackAlignment = 1;
  made.needsUpdate = true;
  return made;
}
/** `n31`: smooth noise in space. `vn`: the same on a flat cloth. */
export const NOISE = /* glsl */ `
  uniform highp sampler3D uNoise;
  float n31(vec3 p){ vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); return textureLod(uNoise, (i + f + .5) / 32., 0.).r; }
  float vn(vec2 p){ vec2 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); return textureLod(uNoise, vec3(i + f + .5, 7.5) / 32., 0.).r; }`;
