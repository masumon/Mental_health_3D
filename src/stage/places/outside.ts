import * as THREE from 'three';
import { PLACE_TONE, type PlaceUniforms } from '../kit';

export interface SkyLook { top: string; low: string; glow: string; sun: THREE.Vector3; cloud: number; }
/** Sky with a low sun and thin cloud. Drawn once behind everything. */
export function sky(u: PlaceUniforms, look: SkyLook) {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { ...u, uTop: { value: new THREE.Color(look.top) }, uLow: { value: new THREE.Color(look.low) }, uGlow: { value: new THREE.Color(look.glow) }, uSun: { value: look.sun.clone().normalize() }, uCloud: { value: look.cloud }, uT: { value: 0 } },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform vec3 uTop, uLow, uGlow, uSun, uGrey; uniform float uCloud, uT, uDim, uMood, uPale; varying vec3 vD;
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * n(p); p = p * 2.1 + 3.7; a *= .5; } return s; }
      void main(){
        vec3 d = normalize(vD); float y = max(d.y, 0.), s = max(dot(d, uSun), 0.);
        vec3 c = mix(uLow, uTop, pow(smoothstep(0., .62, y), .7));
        c += uGlow * (pow(s, 7.) * .55 + pow(s, 90.) * .7);
        c += uGlow * 1.6 * smoothstep(.9985, .9993, s);
        vec2 q = d.xz / (y + .16);
        float cl = smoothstep(.46, .82, fbm(q * vec2(.9, 1.7) + uT * .004)) * uCloud * smoothstep(.015, .2, y);
        c = mix(c, mix(uLow * 1.08, vec3(1.), .35) + uGlow * .22 * pow(s, 3.), cl * .75);
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        ${PLACE_TONE}
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(70, 32, 20), m);
  mesh.renderOrder = -10;
  mesh.frustumCulled = false;
  return mesh;
}

/** Rice fields to the horizon: soft rows, wet patches that hold the sky, and dykes between plots. */
export function fields(u: PlaceUniforms, o: { from: number; to: number; y: number; near: string; far: string; wet: string; haze: string }) {
  const g = new THREE.PlaneGeometry(o.to - o.from, 130, 1, 1);
  g.rotateX(-Math.PI / 2);
  const m = new THREE.ShaderMaterial({
    uniforms: { ...u, uNear: { value: new THREE.Color(o.near) }, uFar: { value: new THREE.Color(o.far) }, uWet: { value: new THREE.Color(o.wet) }, uHaze: { value: new THREE.Color(o.haze) }, uSlide: { value: 0 } },
    vertexShader: 'varying vec3 vP; varying float vD; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = position; vec4 e = viewMatrix * w; vD = -e.z; gl_Position = projectionMatrix * e; }',
    fragmentShader: `uniform vec3 uNear, uFar, uWet, uHaze, uGrey; uniform float uSlide, uDim, uMood, uPale; varying vec3 vP; varying float vD;
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){
        vec2 p = vec2(vP.x, vP.z + uSlide); vec2 plot = p / vec2(9., 14.), id = floor(plot), f = fract(plot);
        float near = smoothstep(34., 5., vD), r = h(id);
        vec3 c = mix(uNear, uFar, r);
        c *= 1. + near * .22 * sin(p.x * 16. + n(p * 1.5) * 3.) + .22 * (n(p * .8) - .5);
        float wet = step(.72, r) * smoothstep(.02, .09, min(min(f.x, 1. - f.x), min(f.y, 1. - f.y)));
        c = mix(c, uWet * (1. + .05 * sin(p.y * 9. + n(p * 2.) * 6.)), wet * .8);
        float dyke = 1. - smoothstep(.012, .03, min(min(f.x, 1. - f.x) * .64, min(f.y, 1. - f.y)));
        c = mix(c, vec3(.42, .36, .24), dyke * .7);
        c = mix(c, uHaze, smoothstep(12., 62., vD) * .9);
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        ${PLACE_TONE}
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.position.set((o.from + o.to) / 2, o.y, 0);
  mesh.frustumCulled = false;
  return mesh;
}
