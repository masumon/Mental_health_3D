import * as THREE from 'three';
import { Kit, PLACE_TONE, crown, grass, hut, mix, palm, placeMaterial, seeded, smooth, tree, type P3, type PlaceUniforms } from '../kit';
import { fields, sky } from './outside';
import { banana } from './uthan';
import type { PlaceMaker } from './types';

/** Half the width of the steps, where the first one begins, and how deep and how high each is. */
const W = 1.75,
  FIRST = 0.75,
  TREAD = 0.36,
  RISE = 0.17,
  STEPS = 5;
/** Water when it is low, below every step, and when it is high, over all of them. */
const LOW = -0.95,
  HIGH = -0.08;
const tread = (i: number) => ({ y: -RISE * (i + 1), z: FIRST + TREAD * (i + 0.5) });

/**
 * The steps of a village pond at dusk. The water is the idea of this place: it climbs and falls with `stretch`,
 * and each step that comes out of it keeps a small lamp burning. It stands for fear that is met one step at a time,
 * and for the days that go well and the days that do not. The steps stay where they are.
 */
export const pukur: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(71),
    k = new Kit(high);
  const cement = (p: THREE.Vector3) => mix('#a5715a', '#c29a7e', 0.5 + 0.3 * Math.sin(p.x * 2.3 + p.z * 1.7) + (p.y < -0.5 ? -0.35 : 0));
  // Landing, the ledge people sit on, and five steps down.
  k.of('floor').box([2 * W, 1.4, 2.25], cement, { at: [0, -0.7, -0.375] });
  k.soft([2 * W - 0.5, 0.375, 0.46], 0.014, cement, { at: [0, 0.1875, -0.12] });
  for (let i = 0; i < STEPS; i++) {
    const s = tread(i);
    k.box([2 * W, 1.2, TREAD], cement, { at: [0, s.y - 0.6, s.z] });
    k.box([2 * W, 0.022, 0.035], '#d8b595', { at: [0, s.y + 0.002, s.z + TREAD / 2 - 0.016] });
  }
  for (const s of [-1, 1]) {
    k.box([0.18, 0.34, 2.15], cement, { at: [s * (W + 0.06), -0.4, 1.62], turn: [25.3, 0, 0] });
    k.box([0.24, 0.92, 0.24], cement, { at: [s * (W - 0.05), 0.46, -0.3] }).ball(0.15, '#d8b595', { at: [s * (W - 0.05), 1.0, -0.3] });
  }
  k.of(null);
  // What people leave at a ghat: a folded gamcha, a brass pot, a pair of sandals.
  k.of('cloth').soft(
    [0.26, 0.05, 0.2],
    0.02,
    (p) => (Math.sin(p.x * 95) > 0.35 ? new THREE.Color('#e9dcc0') : new THREE.Color('#b4483f')),
    { at: [-0.33, 0.4, -0.06], turn: [0, 14, 0] },
  );
  k.of('metal').turned(
    [
      [0, 0],
      [0.07, 0],
      [0.115, 0.07],
      [0.1, 0.14],
      [0.05, 0.17],
      [0.075, 0.2],
      [0.06, 0.2],
      [0.04, 0.17],
    ],
    '#b58a45',
    { at: [-1.2, 0.375, -0.08] },
  );
  k.of(null);
  for (const x of [1.22, 1.33]) k.soft([0.08, 0.02, 0.22], 0.008, '#5a4334', { at: [x, 0.012, 0.42], turn: [0, 8, 0] });
  // The clay lamps.
  for (let i = 0; i < STEPS; i++) {
    const s = tread(i);
    k.of('earth').turned(
      [
        [0, 0],
        [0.034, 0],
        [0.058, 0.022],
        [0.052, 0.024],
        [0.03, 0.008],
        [0, 0.008],
      ],
      '#a85c3c',
      { at: [0.92, s.y, s.z - 0.04] },
    );
  }
  k.of(null);
  const stone = new THREE.Mesh(k.merge(), placeMaterial(u, { roughness: 0.92, grain: 0.06 }));
  stone.castShadow = stone.receiveShadow = true;
  stone.frustumCulled = false;
  group.add(stone);

  const flames = Array.from({ length: STEPS }, (_, i) => {
    const s = tread(i),
      f = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffcf73' }));
    f.position.set(0.92, s.y + 0.05, s.z - 0.04);
    group.add(f);
    return f;
  });

  // The bank all round, and the bed of the pond.
  const land = new Kit(high),
    xs = [-40, -20, -12, -10.5, -9, -7, -5, -3.2, -1.9, 0, 1.9, 3.2, 5, 7, 9, 10.5, 12, 20, 40];
  const bed: [number, number][] = [
    [-9, 0],
    [-3, 0],
    [0.2, 0],
    [0.75, -0.22],
    [1.2, -0.5],
    [2.4, -1.4],
    [9, -1.5],
    [16, -1.4],
    [17.5, -0.4],
    [18.6, 0.05],
    [24, 0.05],
  ];
  // From +x to -x, so that the top of the sheet looks up.
  const rows: P3[][] = bed.map(([z, y]) =>
    [...xs].reverse().map((x) => [x, y * smooth(11, 8.6, Math.abs(x)) - 0.03 + 0.02 * Math.sin(x * 1.7 + z), z] as P3),
  );
  land.sheet(rows, (p) => mix('#6f8a45', '#6b5b3f', smooth(-0.05, -0.4, p.y)), { of: 'earth' });
  for (let i = 0; i < (high ? 9 : 5); i++) palm(land, [(r() - 0.5) * 26, 0, -4.5 - r() * 9], 5 + r() * 2.5, r);
  for (let i = 0; i < (high ? 7 : 4); i++) tree(land, [(r() - 0.5) * 30, 0, -5 - r() * 8], 3.6 + r() * 2.4, r);
  for (let i = 0; i < (high ? 8 : 4); i++) (i % 2 ? palm : tree)(land, [(r() - 0.5) * 34, 0, 20 + r() * 4], 4 + r() * 2.5, r);
  tree(land, [3.5, 0, -1.7], 4.6, r);
  hut(land, [-5.6, 0, -6.4], 24, '#a9b0ae', r);
  hut(land, [6.2, 0, -8.2], -18, '#b0705a', r);
  // What grows round a village pond: low bushes, banana, a worn path to the houses, grass that nobody cuts.
  for (const p of [
    [-3.4, 0, -4.4],
    [2.4, 0, -5.2],
    [8.6, 0, -4.6],
  ] as P3[])
    banana(land, p, r);
  for (let i = 0; i < (high ? 17 : 9); i++) {
    const x = -9.5 + (i / (high ? 16 : 8)) * 19 + (r() - 0.5) * 0.8,
      z = -3.3 - r() * 1.5,
      s = 0.42 + r() * 0.4;
    if (Math.abs(x + 1.1) < 0.7) continue;
    land.add(new THREE.SphereGeometry(s * 0.66, 10, 8), '#37522a', { at: [x, s * 0.45, z], scale: [1.15, 0.8, 0.9] });
    crown(
      land,
      [x, s * 0.55, z],
      [s * 1.2, s * 0.85, s],
      high ? 90 : 34,
      s * (high ? 0.24 : 0.36),
      r,
      i % 3 ? '#557f3c' : '#6b8a3a',
      '#b4bf62',
    );
  }
  for (let i = 0; i < (high ? 260 : 100); i++) {
    const x = (r() - 0.5) * 15,
      z = -1.6 - r() * 3.4;
    if (Math.abs(x + 1.1) < 0.45 || (Math.abs(x) < 1.9 && z > -1.7)) continue;
    grass(land, [x, -0.03, z], 0.09 + r() * 0.2, r, '#6f8f42', '#aab75c', 5);
  }
  for (let i = 0; i < (high ? 90 : 40); i++) {
    const s = r() < 0.5 ? -1 : 1;
    grass(land, [s * (2.15 + r() * 4.5), -0.03, -1.4 + r() * 1.7], 0.1 + r() * 0.2, r, '#6f8f42', '#aab75c', 5);
  }
  const trail: P3[][] = Array.from({ length: 12 }, (_, i) => {
    const t = i / 11,
      x = -1.1 - 1.9 * t * t,
      w = 0.42 - 0.12 * t;
    return [w, w / 2, 0, -w / 2, -w].map((d) => [x + d, -0.006 - 0.02 * Math.abs(d), -1.5 - t * 4.4] as P3);
  });
  land.sheet(trail, (p) => mix('#b18f66', '#9c7d57', 0.5 + 0.5 * Math.sin(p.x * 9 + p.z * 5)), { of: 'earth' });
  const bank = new THREE.Mesh(land.merge(), placeMaterial(u, { roughness: 1, side: THREE.DoubleSide, grain: 0.08 }));
  bank.receiveShadow = true;
  bank.frustumCulled = false;
  group.add(bank);

  const water = pond(u),
    lilies = new Kit(high);
  for (let i = 0; i < (high ? 34 : 16); i++) {
    const x = (r() - 0.5) * 15,
      z = 3.6 + r() * 9,
      s = 0.12 + r() * 0.16;
    lilies.add(new THREE.CircleGeometry(s, 14, 0.3, 5.9).rotateX(-Math.PI / 2), i % 3 ? '#4f7d45' : '#6d9150', {
      at: [x, 0.012, z],
      turn: [0, r() * 360, 0],
    });
    if (i % 4 === 0) flower(lilies, [x + 0.12, 0.02, z]);
  }
  flower(lilies, [-0.55, 0.02, 3.35]);
  const pads = new THREE.Mesh(lilies.merge(), placeMaterial(u, { side: THREE.DoubleSide, grain: 0.03 }));
  pads.frustumCulled = false;
  const dome = sky(u, { top: '#6f8fb0', low: '#f3c79a', glow: '#ffb066', sun: new THREE.Vector3(-0.8, 0.2, 0.7), cloud: 0.9 });
  const beyond = fields(u, { from: -75, to: 75, y: 0.02, near: '#6d8a3e', far: '#93984a', wet: '#c7a47d', haze: '#e6bf98' }),
    behind = fields(u, { from: -75, to: 75, y: -0.06, near: '#66843c', far: '#8d9447', wet: '#c2a07a', haze: '#dfba95' });
  beyond.position.z = 89;
  behind.position.z = -74;
  group.add(water, pads, dome, beyond, behind);

  let level = LOW;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'shiuli', at: [0, 0, 0], turn: 4, pose: 'sit' },
      { id: 'near', who: 'khala', at: [0.62, 0, 0], turn: -6, pose: 'toRight' },
      { id: 'by', who: 'tithi', at: [-0.66, 0, 0], turn: 8, pose: 'toLeft' },
    ],
    light: { sun: '#ffcf9c', sunAt: [-3.2, 2.2, 2.6], sunPower: 3.6, sky: '#d5dbe2', ground: '#9a8160', fill: 1.6 },
    shots: {
      wide: { target: [0.1, 0.4, 0.55], dir: [-0.42, 0.3, 1], radius: 1.42, fov: 48 },
      steps: { target: [0.25, -0.3, 1.35], dir: [-0.5, 0.62, 1], radius: 1.05, fov: 46 },
      pond: { target: [0.1, 0.35, 1.5], dir: [0.32, 0.36, -1], radius: 2.0, fov: 52 },
      pair: { target: [0.31, 0.92, 0.05], dir: [-0.24, 0.1, 1], radius: 0.58, fov: 44 },
      trio: { target: [-0.02, 0.86, 0.05], dir: [-0.12, 0.1, 1], radius: 0.92, fov: 48 },
      face: { target: [0.02, 1.13, 0.06], dir: [-0.48, 0.02, 1], radius: 0.25, fov: 35 },
      near: { target: [0.61, 1.12, 0.05], dir: [-0.5, 0.03, 1], radius: 0.27, fov: 36 },
      by: { target: [-0.64, 1.12, 0.05], dir: [0.45, 0.03, 1], radius: 0.27, fov: 36 },
      hands: { target: [0, 0.66, 0.24], dir: [-0.35, 0.5, 1], radius: 0.26, fov: 38 },
      feet: { target: [0, 0.1, 0.42], dir: [-0.55, 0.5, 1], radius: 0.34, fov: 40 },
      lamp: { target: [0.86, -0.12, 0.95], dir: [-0.45, 0.45, 1], radius: 0.36, fov: 38 },
      flower: { target: [-0.5, -0.7, 3.2], dir: [0.3, 0.55, -1], radius: 0.7, fov: 40 },
    },
    marks: {
      'dhap-ek': [0.35, tread(0).y + 0.02, tread(0).z],
      'dhap-dui': [0.2, tread(1).y + 0.02, tread(1).z],
      'dhap-tin': [0.05, tread(2).y + 0.02, tread(2).z],
      'dhap-char': [-0.1, tread(3).y + 0.02, tread(3).z],
      'dhap-pach': [-0.25, tread(4).y + 0.02, tread(4).z],
      pani: [-0.5, -0.5, 2.7],
      phul: [-0.55, -0.62, 3.35],
      gamcha: [-0.33, 0.43, -0.04],
      feet: [0, 0.02, 0.42],
      lap: [0, 0.62, 0.28],
      near: [0.62, 0.98, 0.1],
      by: [-0.66, 0.98, 0.1],
    },
    update(t, dt, moving, stretch, _s, still) {
      const want = THREE.MathUtils.lerp(LOW, HIGH, THREE.MathUtils.clamp(stretch, 0, 1));
      level = still ? want : THREE.MathUtils.damp(level, want, 1.1, dt);
      water.position.y = level;
      pads.position.y = level;
      (water.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      flames.forEach((f, i) => {
        // A lamp burns as soon as its step is out of the water.
        const lit = smooth(0.02, 0.08, tread(i).y - level),
          flick = moving ? 1 + 0.12 * Math.sin(t * 9 + i * 2.1) + 0.06 * Math.sin(t * 23 + i) : 1;
        f.visible = lit > 0.02;
        f.scale.set(lit, 2.1 * lit * flick, lit);
      });
    },
  };
};

/** A white water lily, the flower on the country's emblem. */
function flower(k: Kit, at: P3) {
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * 6.283 + (i % 2) * 0.26,
      out = i % 2 ? 0.055 : 0.085,
      up = i % 2 ? 0.075 : 0.05,
      cx = Math.cos(a),
      cz = Math.sin(a);
    const point = (d: number, y: number, s: number): P3 => [at[0] + cx * d - cz * s, at[1] + y, at[2] + cz * d + cx * s];
    k.sheet(
      [
        [point(0.012, 0, -0.008), point(0.012, 0, 0.008)],
        [point(out * 0.6, up * 0.7, -0.018), point(out * 0.6, up * 0.7, 0.018)],
        [point(out, up, -0.002), point(out, up, 0.002)],
      ],
      i % 2 ? '#fbf3ea' : '#f3dfe0',
    );
  }
  k.ball(0.018, '#e2b54d', { at: [at[0], at[1] + 0.03, at[2]] });
}

/** Still water that holds the evening sky; what lies just under it can be seen near the edge. */
function pond(u: PlaceUniforms) {
  const g = new THREE.PlaneGeometry(22, 17.4, 1, 1);
  g.rotateX(-Math.PI / 2);
  const m = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      ...u,
      uT: { value: 0 },
      uDeep: { value: new THREE.Color('#33493f') },
      uTop: { value: new THREE.Color('#7f97a8') },
      uLow: { value: new THREE.Color('#f0c295') },
    },
    vertexShader:
      'varying vec3 vP; varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = position; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform vec3 uDeep, uTop, uLow, uGrey; uniform float uT, uDim, uMood, uPale; varying vec3 vP; varying vec3 vW;
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){
        vec2 p = vP.xz;
        float a = n(p * 2.2 + vec2(uT * .10, uT * .06)) + .5 * n(p * 5.1 - vec2(uT * .08, uT * .12)), b = n(p * 2.2 + 7.3 - vec2(uT * .07, 0.)) + .5 * n(p * 5.1 + 3.1 + vec2(0., uT * .1));
        vec3 v = normalize(cameraPosition - vW), nor = normalize(vec3((a - .75) * .16, 1., (b - .75) * .16));
        float fres = .12 + .88 * pow(1. - max(dot(v, nor), 0.), 3.);
        vec3 back = reflect(-v, nor), c = mix(uDeep, mix(uLow, uTop, smoothstep(.02, .55, back.y)), clamp(fres, 0., 1.));
        c += uLow * .5 * smoothstep(1.02, 1.3, a) * fres;
        gl_FragColor = vec4(c, mix(.72, .97, smoothstep(-8., -4., vP.z)));
        ${PLACE_TONE}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.position.set(0, LOW, 0.9 + 8.7);
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  return mesh;
}
