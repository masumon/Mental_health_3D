import * as THREE from 'three';
import { Kit, PLACE_TONE, blob, crown, mix, palm, placeMaterial, seeded, smooth, type P3, type PlaceUniforms } from '../kit';
import { softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';

/** The landing: a slab of old cement, with steps down to the river behind the person who stands there. */
const BACK = -1.35, FRONT = 2.1, WIDE = 3.1, WATER = -1.05, STEP = 0.17, SEAT = 0.4;
/** Where the sack rides on a standing man, on a sitting man, and where it lies when it has been put down. */
const RIDE: P3 = [0, 1.2, -0.25], SIT: P3 = [0, 0.86, -0.27], DOWN: P3 = [-0.72, 0.2, 0.62];
/** What was in it, once it is laid out on the cloth. */
const BOOK: P3 = [-0.2, 0.035, 0.86], SHOES: P3 = [0.14, 0.03, 0.98], CUPS: P3 = [0.5, 0.03, 0.84];
const JUTE = '#a98a58';

/** The river at dusk: slow ripples, and a road of light under the sun. */
function river(u: PlaceUniforms, near: string, far: string, glow: string) {
  const g = new THREE.PlaneGeometry(150, 70, 1, 1).rotateX(-Math.PI / 2);
  const m = new THREE.ShaderMaterial({
    uniforms: { ...u, uT: { value: 0 }, uNear: { value: new THREE.Color(near) }, uFar: { value: new THREE.Color(far) }, uGlow: { value: new THREE.Color(glow) } },
    vertexShader: 'varying vec3 vP; varying float vD; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vec4 e = viewMatrix * w; vD = -e.z; gl_Position = projectionMatrix * e; }',
    fragmentShader: `uniform vec3 uNear, uFar, uGlow, uGrey; uniform float uT, uDim, uMood, uPale; varying vec3 vP; varying float vD;
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){
        vec2 p = vP.xz * vec2(.55, 2.1);
        float calm = smoothstep(46., 6., vD), w = n(p + vec2(uT * .12, uT * .2)) * .6 + n(p * 2.7 - vec2(uT * .16, 0.)) * .4;
        vec3 c = mix(uNear, uFar, smoothstep(4., 34., vD));
        c *= 1. + calm * .34 * (w - .5);
        float road = smoothstep(5.5, 0., abs(vP.x + 5. + vP.z * .16)) * smoothstep(.5, .72, w + .12 * smoothstep(10., 40., vD));
        c += uGlow * road * .55;
        gl_FragColor = vec4(c, 1.);
        ${PLACE_TONE}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.position.set(0, WATER, BACK - 34); mesh.frustumCulled = false;
  return mesh;
}

/** A long, low country boat with a rounded mat cover. */
function boat(k: Kit, at: P3, turn: number, size: number) {
  const b = new Kit(true), rows: P3[][] = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18 - 0.5, half = 0.52 * Math.cos(t * Math.PI * 0.94), lift = 0.95 * Math.pow(Math.abs(t) * 2, 2.6);
    rows.push(Array.from({ length: 9 }, (_, j) => { const a = (j / 8 - 0.5) * Math.PI; return [t * 4.4, lift + 0.3 - 0.42 * Math.cos(a), half * Math.sin(a)] as P3; }));
  }
  b.of('wood').sheet(rows, '#3a2c26');
  const mat: P3[][] = [];
  for (let i = 0; i <= 8; i++) mat.push(Array.from({ length: 11 }, (_, j) => { const a = (j / 10) * Math.PI; return [-0.75 + (i / 8) * 1.5, 0.3 + 0.62 * Math.sin(a), 0.5 * Math.cos(a)] as P3; }));
  b.of('straw').sheet(mat, '#77603f');
  k.add(b.merge(), null, { at, turn: [0, turn, 0], scale: size });
}

/**
 * A river landing at dusk. What each man says no to goes into a sack that only he feels: it grows with
 * `stretch` while he stands alone. In the second look he sits beside someone, and as `stretch` falls
 * the sack comes off his back, lies on the ground, and what was in it is laid out on a cloth.
 */
const make = (together: boolean): PlaceMaker => ({ high, u }) => {
  const group = new THREE.Group(), k = new Kit(high), m = new Kit(high).of('metal'), r = seeded(together ? 9 : 5);
  // The slab and the steps, worn pale in the middle and green near the water.
  const cement = (p: THREE.Vector3) => mix('#8d8578', '#aaa191', 0.5 + 0.5 * Math.sin(p.x * 3.1 + p.z * 1.7) * Math.sin(p.z * 4.3)).lerp(new THREE.Color('#5c6a4e'), 0.6 * smooth(-0.35, -1.05, p.y) + 0.2 * smooth(1.6, 3, Math.abs(p.x)));
  k.of('plaster').add(new THREE.PlaneGeometry(WIDE * 2, FRONT - BACK, 60, 34).rotateX(-Math.PI / 2), cement, { at: [0, 0, (FRONT + BACK) / 2] });
  for (let i = 0; i < 7; i++) k.box([WIDE * 2, STEP, 0.34], cement, { at: [0, -STEP * (i + 0.5), BACK - 0.17 - i * 0.34] });
  for (let i = 0; i < 9; i++) { const x = -WIDE + 0.5 + r() * (WIDE * 2 - 1), z = BACK + 0.3 + r() * 2.8; k.rod([x, 0.002, z], [x + 0.3 * (r() - 0.5), 0.002, z + 0.34 * (r() - 0.5)], 0.004, '#6d6559'); }
  // Low walls on both sides of the steps, and earth with grass past them.
  for (const s of [-1, 1]) {
    k.of('brick').box([0.26, 0.34, FRONT - BACK], (p) => mix('#9a5d48', '#b3755c', 0.5 + 0.5 * Math.sin(p.z * 21 + p.y * 40)), { at: [s * WIDE, 0.17, (FRONT + BACK) / 2] });
    k.of('plaster').box([0.32, 0.05, FRONT - BACK + 0.06], '#b2a997', { at: [s * WIDE, 0.365, (FRONT + BACK) / 2] });
    k.of('mud').add(new THREE.PlaneGeometry(9, 9, 18, 18).rotateX(-Math.PI / 2), (p) => mix('#5d5a3c', '#7c7350', 0.5 + 0.5 * Math.sin(p.x * 2.2) * Math.cos(p.z * 2.6)), { at: [s * (WIDE + 4.5), -0.02, 1.6], turn: [6, 0, 0] });
  }
  // A cement seat for two, a bamboo post with a bulb, a rope around it.
  if (together) {
    k.of('plaster').soft([1.86, 0.08, 0.46], 0.02, (p) => mix('#b7ad9b', '#cbc2b0', 0.5 + 0.5 * Math.sin(p.x * 6)), { at: [0.34, SEAT - 0.04, -0.06] });
    for (const x of [-0.42, 1.1]) k.box([0.2, SEAT - 0.08, 0.38], '#9d9484', { at: [x, (SEAT - 0.08) / 2, -0.06] });
  }
  const post: P3 = [1.92, 0, -0.95];
  k.of('straw').rod(post, [post[0] + 0.05, 2.75, post[2]], 0.042, '#8f7a45', 0.034);
  for (let i = 1; i < 8; i++) k.ring(0.043 - i * 0.001, 0.005, '#6f5d33', { at: [post[0] + 0.006 * i, i * 0.34, post[2]], turn: [90, 0, 0] });
  for (let i = 0; i < 4; i++) k.ring(0.055, 0.011, '#c4ad78', { at: [post[0] + 0.006, 0.34 + i * 0.022, post[2]], turn: [90 + 5 * i, 0, 8] });
  k.pipe([[post[0] + 0.05, 0.36, post[2]], [post[0] + 0.1, 0.02, post[2] - 0.3], [1.3, -0.6, BACK - 1.3], [0.7, WATER + 0.36, BACK - 2.7]], 0.011, '#b39c69', 22);
  m.turned([[0.02, 0.12], [0.03, 0.1], [0.13, 0], [0.125, -0.004], [0.02, 0.085]], '#4e5c58', { at: [post[0] - 0.12, 2.5, post[2] + 0.06] }).rod([post[0] + 0.04, 2.66, post[2]], [post[0] - 0.12, 2.62, post[2] + 0.06], 0.008, '#4e5c58');
  // Boats: one tied at the steps, two far out. Trees of the other bank, a palm on this one.
  boat(k, [0.2, WATER - 0.12, BACK - 3.3], 9, 0.95); boat(k, [-7.4, WATER - 0.1, -17], -14, 1.1); boat(k, [5.8, WATER - 0.1, -23], 6, 1.1);
  for (let i = 0; i < (high ? 26 : 14); i++) { const n = high ? 26 : 14, x = -40 + (80 * i) / n; k.of('leaf').add(blob(1, 2), i % 3 ? '#3e4b46' : '#4a554b', { at: [x + r() * 2, WATER + 1.1 + r() * 0.6, -47 - r() * 4], scale: [2.4 + r() * 1.6, 1.2 + r() * 1.3, 1.2] }); }
  k.of('mud').box([90, 0.9, 2], '#5b5243', { at: [0, WATER + 0.1, -46] });
  palm(k, [-4.4, -0.1, -0.7], 5.4, r); crown(k, [4.8, 2.5, -1.2], [1.6, 1.3, 1.5], high ? 60 : 26, 0.5, r, '#4b5f3a');
  k.of('wood').rod([4.8, -0.2, -1.2], [4.7, 2.3, -1.2], 0.17, '#57483a', 0.1);
  const land = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide })), metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0 }));
  for (const x of [land, metal]) { x.castShadow = x.receiveShadow = true; x.frustumCulled = false; group.add(x); }

  // The sack: jute, patched, tied at the neck. Small bundles are knotted to it one after another.
  const weave = (p: THREE.Vector3) => mix(JUTE, '#8b6d41', 0.5 + 0.5 * Math.sin(p.y * 90) * Math.sin(p.x * 90)).lerp(new THREE.Color('#6b5231'), 0.4 * smooth(0, -0.22, p.y));
  const s0 = new Kit(high).of('cloth');
  s0.add(blob(0.24, 4), weave, { at: [0, 0, 0], scale: [1.02, 1.05, 0.78] }).add(blob(0.12, 3), weave, { at: [0.12, -0.12, 0.02], scale: [1.1, 0.8, 1] }).turned([[0.13, 0], [0.05, 0.08], [0.045, 0.1], [0.09, 0.16], [0.084, 0.162], [0.03, 0.1]], weave, { at: [0, 0.18, 0] });
  s0.ring(0.052, 0.011, '#6a3f33', { at: [0, 0.27, 0], turn: [90, 0, 0] }).soft([0.13, 0.12, 0.012], 0.004, '#7d8f93', { at: [-0.07, -0.02, -0.19], turn: [0, 14, 6] });
  const bundles = ['#7f5a50', '#5e7180', '#83743f', '#6d5a78'].map((c, i) => {
    const b = new Kit(high).of('cloth'); b.add(blob(0.075, 3), c, { at: [0, 0, 0], scale: [1.1, 0.95, 0.9] }).turned([[0.02, 0], [0.045, 0.05], [0.04, 0.052]], c, { at: [0, 0.055, 0] });
    const x = new THREE.Mesh(b.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide })); x.position.set([0.19, -0.2, 0.16, -0.13][i]!, [0.12, 0.05, -0.1, 0.22][i]!, [0.02, 0, -0.08, -0.05][i]!); x.castShadow = true; return x;
  });
  const sack = new THREE.Group(), skin = new THREE.Mesh(s0.merge(), placeMaterial(u, { grain: 0.09, side: THREE.DoubleSide })); skin.castShadow = skin.receiveShadow = true; sack.add(skin, ...bundles); group.add(sack);
  // A twisted cloth over each shoulder carries it.
  const st = new Kit(high).of('cloth'), low = together ? -0.36 : 0;
  for (const x of [-1, 1]) st.pipe(([[0.1, 1.33, -0.17], [0.125, 1.425, -0.05], [0.135, 1.4, 0.06], [0.145, 1.27, 0.13], [0.16, 1.12, 0.125], [0.2, 1.02, 0.02], [0.13, 1.04, -0.17]] as P3[]).map(([a, b, c]) => [x * a, b + low, c] as P3), 0.014, (p) => mix('#a5473a', '#d8c7a0', 0.5 + 0.5 * Math.sin(p.y * 160)), 26);
  const strap = new THREE.Mesh(st.merge(), placeMaterial(u, { grain: 0.05 })); strap.frustumCulled = false; group.add(strap);

  // What was inside, laid out: a cloth, the account book, sandals for a walk, two cups of tea.
  const out = new THREE.Group();
  if (together) {
    const o = new Kit(high);
    o.of('cloth').soft([1.02, 0.012, 0.44], 0.005, (p) => (Math.abs(p.x) > 0.46 ? new THREE.Color('#a5473a') : Math.floor((p.x + 5) * 16) % 2 !== Math.floor((p.z + 5) * 16) % 2 ? new THREE.Color('#dfd3b2') : new THREE.Color('#c06a55')), { at: [0.15, 0.008, 0.9], turn: [0, -4, 0] });
    o.of('plain').box([0.2, 0.026, 0.27], '#a23f36', { at: [BOOK[0], BOOK[1] - 0.01, BOOK[2]], turn: [0, 12, 0] }).box([0.19, 0.02, 0.26], '#f0e8cf', { at: [BOOK[0] + 0.002, BOOK[1] + 0.004, BOOK[2]], turn: [0, 12, 0] });
    for (let i = 0; i < 6; i++) o.box([0.13 - (i % 3) * 0.02, 0.002, 0.006], '#41505c', { at: [BOOK[0] - 0.02 + 0.007 * i, BOOK[1] + 0.016, BOOK[2] - 0.09 + i * 0.034], turn: [0, 12, 0] });
    o.rod([BOOK[0] + 0.06, BOOK[1] + 0.022, BOOK[2] + 0.1], [BOOK[0] + 0.1, BOOK[1] + 0.022, BOOK[2] - 0.02], 0.005, '#2f5f8f');
    for (const s of [-1, 1]) { o.of('plain').soft([0.082, 0.022, 0.23], 0.01, '#6a4a35', { at: [SHOES[0] + s * 0.052, SHOES[1], SHOES[2]], turn: [0, s * 5, 0] }); o.pipe([[SHOES[0] + s * 0.052 - 0.036, SHOES[1] + 0.008, SHOES[2] - 0.01], [SHOES[0] + s * 0.052, SHOES[1] + 0.05, SHOES[2] - 0.045], [SHOES[0] + s * 0.052 + 0.036, SHOES[1] + 0.008, SHOES[2] - 0.01]], 0.007, '#3d2a20', 10); }
    for (const s of [-1, 1]) o.of('plain').turned([[0, 0], [0.024, 0], [0.031, 0.07], [0.029, 0.07], [0.022, 0.006]], '#d8e2dc', { at: [CUPS[0] + s * 0.055, CUPS[1] - 0.014, CUPS[2] + s * 0.02] }).turned([[0, 0.054], [0.027, 0.056]], '#b06a34', { at: [CUPS[0] + s * 0.055, CUPS[1] - 0.014, CUPS[2] + s * 0.02] });
    const x = new THREE.Mesh(o.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide })); x.castShadow = x.receiveShadow = true; out.add(x);
  }
  group.add(out);

  const dot = softDot(), glow = (at: P3, size: number, color: string, opacity: number) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending })); s.position.set(...at); s.scale.setScalar(size); group.add(s); return s; };
  const lamp = glow([post[0] - 0.12, 2.46, post[2] + 0.08], 1.3, '#ffd28c', 0.5), sun = glow([-10.5, 2.6, -44], 13, '#ffb277', 0.55), far = [glow([-7.2, WATER + 0.7, -16.6], 0.8, '#ffc27a', 0.5), glow([5.9, WATER + 0.7, -22.6], 0.8, '#ffc27a', 0.45)];
  const dome = sky(u, { top: '#4a5f8c', low: '#efb48a', glow: '#ffb277', sun: new THREE.Vector3(-0.24, 0.07, -1), cloud: 0.62 }), water = river(u, '#4c5f6d', '#c99c86', '#ffb27a');
  group.add(dome, water);

  let load = together ? 1 : 0, laid = 0;
  return {
    group, hero: 'hero',
    cast: together
      ? [{ id: 'hero', who: 'karim', at: [0, 0, 0], turn: 0, pose: 'tired' }, { id: 'near', who: 'pahara', at: [0.7, 0, 0], turn: -10, pose: 'toRight' }]
      : [{ id: 'hero', who: 'karim', at: [0, 0, 0], turn: 0, pose: 'stand' }],
    light: { sun: '#ffc490', sunAt: [-2.9, 2.0, 2.6], sunPower: 3.1, sky: '#b3b8d2', ground: '#7d6a5e', fill: 1.12 },
    // Sitting beside someone, or standing alone: the same names, and a few that only one of the two uses.
    shots: {
      wide: { target: together ? [0.3, 0.78, 0.2] : [0.1, 1.06, -0.1], tall: together ? [0.2, 0.74, 0.2] : [0, 1.06, -0.1], dir: together ? [-0.12, 0.17, 1] : [0.2, 0.08, 1], radius: together ? 1.12 : 1.2, fov: 50 },
      face: { target: together ? [0.02, 1.13, 0.06] : [0, 1.42, 0.05], dir: [0.4, 0.02, 1], radius: 0.27, fov: 34 },
      river: { target: [0.3, together ? 1.0 : 1.1, -1.5], dir: [0.06, 0.05, 1], radius: together ? 1.9 : 2.3, fov: 56 },
      pair: { target: [0.35, 0.94, 0.05], dir: [-0.14, 0.06, 1], radius: 0.6, fov: 42 },
      near: { target: [0.68, 1.13, 0.06], dir: [-0.44, 0.02, 1], radius: 0.28, fov: 36 },
      ground: { target: [-0.1, 0.16, 0.84], dir: [0.06, 0.75, 1], radius: 0.6, fov: 44 },
      cloth: { target: [0.14, 0.04, 0.9], dir: [-0.05, 0.95, 1], radius: 0.46, fov: 40 },
      touch: { target: [0.02, 0.5, 0.45], dir: [0.04, 0.42, 1], radius: 0.96, fov: 48 },
      hero: { target: [0.02, 1.0, 0], dir: [0.34, 0.04, 1], radius: 0.84, fov: 42 },
      jaw: { target: [0, 1.36, 0.05], dir: [-0.5, -0.02, 1], radius: 0.2, fov: 32 },
      chest: { target: [0, 1.2, 0.05], dir: [-0.3, 0.04, 1], radius: 0.34, fov: 38 },
      sack: { target: [0, 1.24, -0.12], dir: [0.95, 0.16, 0.36], radius: 0.6, fov: 42 },
      behind: { target: [0, 1.05, -0.2], dir: [0.7, 0.2, -0.75], radius: 0.95, fov: 46 },
    },
    marks: together
      ? { sack: [DOWN[0], DOWN[1] + 0.12, DOWN[2]], khata: [BOOK[0], BOOK[1] + 0.03, BOOK[2]], sandals: [SHOES[0], SHOES[1] + 0.04, SHOES[2]], cups: [CUPS[0], CUPS[1] + 0.07, CUPS[2]], near: [0.7, 1.0, 0.12], lap: [0, 0.62, 0.28], river: [-0.8, 0.6, BACK - 1.5] }
      : { sack: [0.12, 1.3, -0.2], 'hot-jaw': [0.04, 1.385, 0.1], 'hot-chest': [0, 1.2, 0.12], 'hot-shoulder': [0.15, 1.4, 0.0], river: [-0.8, 0.8, BACK - 1.5] },
    update(t, dt, moving, stretch, _s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)), live = moving && !still;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t; (water.material as THREE.ShaderMaterial).uniforms.uT!.value = still ? 3 : t;
      load = to(load, stretch, 1.6);
      // Each knot is one more thing he said no to.
      bundles.forEach((b, i) => { const on = smooth(0.2 + i * 0.19, 0.36 + i * 0.19, load); b.visible = on > 0.02; b.scale.setScalar(Math.max(0.001, on)); });
      if (together) {
        // Off his back, over the seat, on to the ground.
        const down = 1 - smooth(0.45, 0.95, load), size = 0.62 + 0.55 * load;
        sack.position.set(THREE.MathUtils.lerp(SIT[0], DOWN[0], smooth(0, 0.6, down)), THREE.MathUtils.lerp(SIT[1], DOWN[1] * size, smooth(0.35, 1, down)) + 0.16 * Math.sin(Math.PI * down), THREE.MathUtils.lerp(SIT[2], DOWN[2], smooth(0.1, 1, down)));
        sack.scale.setScalar(size); sack.rotation.set(-0.3 * down, 0.4 * down, 0.5 * down);
        strap.visible = down < 0.12;
        laid = to(laid, 1 - load, 2); out.visible = laid > 0.3; out.position.y = -0.02 * (1 - smooth(0.3, 0.6, laid)); out.scale.setScalar(0.6 + 0.4 * smooth(0.3, 0.75, laid));
      } else {
        const size = 0.5 + 0.95 * load, breath = live ? 0.006 * Math.sin(t * 1.5) : 0;
        sack.visible = strap.visible = load > 0.02;
        sack.position.set(RIDE[0] + 0.012 * load, RIDE[1] + 0.05 * load + breath, RIDE[2] - 0.13 * load); sack.scale.setScalar(size); sack.rotation.set(0.12 + 0.1 * load, 0, -0.06 * load);
      }
      const dim = 1 - 0.85 * u.uDim.value;
      lamp.material.opacity = 0.5 * dim * (live ? 0.95 + 0.05 * Math.sin(t * 1.1) : 1); sun.material.opacity = 0.55 * dim; far.forEach((f, i) => { f.material.opacity = 0.46 * dim * (live ? 0.9 + 0.1 * Math.sin(t * 0.9 + i * 2) : 1); });
    },
  };
};
export const bojha = make(false);
export const ghat = make(true);
