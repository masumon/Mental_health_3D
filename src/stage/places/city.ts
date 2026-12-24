import * as THREE from 'three';
import { PLACE_TONE, seeded, type PlaceUniforms } from '../kit';

/** Dhaka seen from a window or a pavement: close rows of flats with grilled balconies, water tanks and wires. */
export function city(
  u: PlaceUniforms,
  o: {
    high: boolean;
    night: boolean;
    seed: number;
    at: (i: number, r: () => number) => { x: number; z: number; turn: number; w: number; h: number };
    count: number;
    base: number;
  },
) {
  const r = seeded(o.seed),
    g = new THREE.BufferGeometry(),
    P: number[] = [],
    N: number[] = [],
    U: number[] = [],
    S: number[] = [],
    C: number[] = [];
  const walls = o.night ? ['#46526a', '#4d4f66', '#3f4c62', '#55536a'] : ['#cdbfa3', '#b9c3b6', '#d2b29a', '#c5c0b4', '#a9b7bd'];
  for (let i = 0; i < o.count; i++) {
    const b = o.at(i, r),
      box = new THREE.BoxGeometry(b.w, b.h, b.w * 0.8).toNonIndexed(),
      c = new THREE.Color(walls[i % walls.length]!),
      seed = r() * 90;
    box.rotateY(b.turn);
    box.translate(b.x, o.base + b.h / 2, b.z);
    const p = box.attributes.position!,
      n = box.attributes.normal!,
      uv = box.attributes.uv!;
    for (let q = 0; q < p.count; q++) {
      const side = Math.floor(q / 6),
        up = side === 2 || side === 3;
      P.push(p.getX(q), p.getY(q), p.getZ(q));
      N.push(n.getX(q), n.getY(q), n.getZ(q));
      U.push(up ? -1 : uv.getX(q) * Math.round(b.w / 1.5), up ? -1 : uv.getY(q) * Math.round(b.h / 3));
      S.push(seed + side);
      C.push(c.r, c.g, c.b);
    }
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  g.setAttribute('seed', new THREE.Float32BufferAttribute(S, 1));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  const m = new THREE.ShaderMaterial({
    uniforms: { ...u, uNight: { value: o.night ? 1 : 0 }, uHaze: { value: new THREE.Color(o.night ? '#2c3a56' : '#e6d6b4') } },
    vertexShader:
      'attribute float seed; attribute vec3 color; varying vec2 vU; varying float vS, vD; varying vec3 vC, vN; void main(){ vU = uv; vS = seed; vC = color; vN = normal; vec4 e = modelViewMatrix * vec4(position, 1.); vD = -e.z; gl_Position = projectionMatrix * e; }',
    fragmentShader: `uniform float uNight, uDim, uMood, uPale; uniform vec3 uHaze, uGrey; varying vec2 vU; varying float vS, vD; varying vec3 vC, vN;
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      void main(){
        vec3 c = vC * (.62 + .38 * clamp(dot(vN, normalize(vec3(-.6, .7, .5))), 0., 1.));
        if (vU.x > -.5) {
          vec2 id = floor(vU), f = fract(vU); float r = h(id + vS), e = .02 + vD * .0012;
          float win = smoothstep(.2 - e, .2 + e, f.x) * smoothstep(.8 + e, .8 - e, f.x) * smoothstep(.24 - e, .24 + e, f.y) * smoothstep(.74 + e, .74 - e, f.y);
          vec3 glass = mix(vec3(.27, .33, .36), vec3(.42, .5, .52), f.y);
          vec3 lit = mix(mix(vec3(1., .78, .46), vec3(.82, .93, .86), step(.6, h(id * 3.1 + vS))) * (.55 + .4 * f.y), vec3(.09, .12, .19), step(.52, r));
          c = mix(c, mix(glass, lit, uNight), win);
          float slab = smoothstep(.1, .06, f.y); c *= 1. - .22 * slab;
          float grille = win * step(.5, fract(f.x * 9.)) * smoothstep(26., 8., vD); c *= 1. - .3 * grille;
        }
        c = mix(c, uHaze, smoothstep(6., 58., vD) * mix(.45, .8, uNight));
        gl_FragColor = vec4(c, 1.);
        ${PLACE_TONE}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false;
  return mesh;
}
