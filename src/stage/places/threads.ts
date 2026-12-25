import * as THREE from 'three';
import type { P3 } from '../kit';

const N = 150,
  SIDES = 5;
export interface ThreadSpec {
  /** Lights up with this name; the grey ones have none. */
  mark?: string;
  color: string;
  seed: number;
  /** The thing the worry belongs to. */
  from: P3;
}
export interface Knot {
  group: THREE.Group;
  update(t: number, level: number, picked: string | null, k: (now: number, want: number, rate: number) => number): void;
}

/** Worries as coloured threads: they creep out of ordinary things and knot around the head. One can be pulled straight. */
export function threads(list: ThreadSpec[], head: THREE.Vector3): Knot {
  const group = new THREE.Group(),
    all = list.map((spec) => {
      const g = strand(knotted(spec, head), straight(head));
      const m = new THREE.ShaderMaterial({
        transparent: true,
        side: THREE.DoubleSide,
        uniforms: {
          uColor: { value: new THREE.Color(spec.color) },
          uGrow: { value: 0 },
          uFree: { value: 0 },
          uShow: { value: 1 },
          uLit: { value: 0 },
          uT: { value: 0 },
          uSeed: { value: spec.seed },
        },
        vertexShader: `attribute vec3 aTo, aToN; attribute float aU; uniform float uFree, uT, uSeed, uLit; varying float vU; varying vec3 vN;
        void main(){ vU = aU; float w = smoothstep(0., .3, aU) * smoothstep(1., .7, aU), f = smoothstep(aU * .45, .55 + aU * .45, uFree);
          vec3 p = mix(position, aTo, f), n = normalize(mix(normal, aToN, f));
          p += .012 * w * (1. - f) * vec3(sin(uT * 1.3 + aU * 21. + uSeed), sin(uT * 1.1 + aU * 17. + uSeed * 2.), cos(uT * .9 + aU * 19.));
          p += n * uLit * .0032;
          vN = normalize(normalMatrix * n); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
        fragmentShader: `uniform vec3 uColor; uniform float uGrow, uShow, uLit, uT; varying float vU; varying vec3 vN;
        void main(){ if (vU > uGrow || uShow < .01) discard;
          vec3 c = uColor * (.62 + .5 * max(vN.y, 0.) + .35 * abs(vN.z)); c += uColor * uLit * (.5 + .35 * smoothstep(.06, 0., abs(fract(vU - uT * .22) - .5)));
          gl_FragColor = vec4(c, uShow);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      });
      const mesh = new THREE.Mesh(g, m);
      mesh.frustumCulled = false;
      mesh.renderOrder = 14;
      group.add(mesh);
      return { spec, m };
    });
  return {
    group,
    update(t, level, picked, k) {
      group.visible = false;
      all.forEach(({ spec, m }, i) => {
        const u = m.uniforms,
          mine = !!spec.mark && spec.mark === picked;
        // They arrive one after another as the level rises.
        const want = THREE.MathUtils.clamp((level * (all.length + 2) - i) / 3, 0, 1);
        u.uGrow!.value = Math.max(k(u.uGrow!.value as number, mine ? 1.01 : want * 1.01, 1.1), 0);
        u.uFree!.value = k(u.uFree!.value as number, mine ? 1 : 0, 1.6);
        u.uLit!.value = k(u.uLit!.value as number, mine ? 1 : 0, 2.5);
        u.uShow!.value = k(u.uShow!.value as number, !picked || mine ? 1 : 0.16, 2.5);
        u.uT!.value = t;
        if ((u.uGrow!.value as number) > 0.012) group.visible = true;
      });
    },
  };
}

const rand = (s: number) => {
  const x = Math.sin(s * 127.1) * 43758.5453;
  return x - Math.floor(x);
};
/** How far to the side of the head's middle a thread stays, in metres, while it passes the shoulders and the neck. */
const CLEAR = 0.4;
/** Winds around the head, leaving the face itself open. */
function knotted(o: ThreadSpec, c: THREE.Vector3) {
  const p = [new THREE.Vector3(...o.from)],
    n = 13;
  // AGENTS.md, "Never": nothing like a rope near a neck. A thread rises an arm's length to the side and comes in above the head.
  const side = p[0]!.x > 0.1 ? 1 : -1,
    out = Math.max(CLEAR, Math.abs(p[0]!.x - c.x));
  p.push(new THREE.Vector3(c.x + side * out, c.y - 0.3, c.z + 0.1), new THREE.Vector3(c.x + side * CLEAR, c.y + 0.14, c.z + 0.06));
  for (let i = 0; i < n; i++) {
    const a = o.seed * 1.9 + i * (1.75 + 0.5 * rand(o.seed + i)),
      up = -0.35 + 1.25 * rand(o.seed * 3 + i * 7),
      r = 0.2 + 0.085 * rand(o.seed * 5 + i * 3);
    const d = new THREE.Vector3(Math.sin(a) * Math.cos(up), Math.sin(up), Math.cos(a) * Math.cos(up)).multiplyScalar(r);
    d.y *= 0.95;
    // The turns stay at the brow and above it.
    d.y = Math.max(d.y, 0.07);
    d.z -= 0.02;
    // In front of the face it passes above the brow.
    if (d.z > 0.04 && Math.abs(d.x) < 0.15) d.y = Math.max(d.y, 0.145 + 0.05 * rand(i + o.seed));
    p.push(c.clone().add(d));
  }
  p.push(
    c.clone().add(new THREE.Vector3((rand(o.seed * 9) < 0.5 ? -1 : 1) * (0.3 + 0.06 * rand(o.seed)), 0.12 + 0.14 * rand(o.seed * 4), 0.08)),
  );
  return new THREE.CatmullRomCurve3(p, false, 'centripetal');
}
/** Pulled free, it lies in front of her from side to side, with a little slack. */
function straight(c: THREE.Vector3) {
  return new THREE.CatmullRomCurve3(
    [-1, -0.5, 0, 0.5, 1].map((q) => new THREE.Vector3(c.x + q * 0.4, c.y - 0.27 - 0.03 * (1 - q * q), c.z + 0.36)),
  );
}
/** One tube that knows two shapes. */
function strand(a: THREE.Curve<THREE.Vector3>, b: THREE.Curve<THREE.Vector3>) {
  const A = new THREE.TubeGeometry(a as THREE.CatmullRomCurve3, N, 0.0062, SIDES),
    B = new THREE.TubeGeometry(b as THREE.CatmullRomCurve3, N, 0.0062, SIDES);
  const u = new Float32Array(A.attributes.position!.count),
    uv = A.attributes.uv!;
  for (let i = 0; i < u.length; i++) u[i] = uv.getX(i);
  A.setAttribute('aU', new THREE.BufferAttribute(u, 1));
  A.setAttribute('aTo', B.attributes.position!);
  A.setAttribute('aToN', B.attributes.normal!);
  A.deleteAttribute('uv');
  return A;
}
