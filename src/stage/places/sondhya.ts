import * as THREE from 'three';
import { Kit, colour, mix, placeMaterial, type P3 } from '../kit';
import { softDot } from './ghor';
import type { PlaceMaker } from './types';
import { uthan } from './uthan';

/** The bulb on its cord, the board with the switch, and the three things that draw on the line. */
const BULB: P3 = [-0.4, 1.66, -0.16],
  BOARD: P3 = [0.98, 1.52, -1.1],
  BAG: P3 = [-0.32, 1.34, -1.06];
const LOADS = {
  'load-book': [0.29, 0.44, 0.04],
  'load-phone': [-0.29, 0.45, 0.06],
  'load-bag': [BAG[0], BAG[1] + 0.12, BAG[2] + 0.06],
} satisfies Record<string, P3>;
/** Where her head comes to rest when she lies on her side, and the hard thing that stands too close to it. */
const HEAD: P3 = [1.74, 0.47, -0.5],
  JUG: P3 = [2.0, 0.41, -0.2],
  AWAY: P3 = [2.62, 0.41, -0.86],
  CLOCK: P3 = [0.7, 1.86, -1.12];

/**
 * The same village yard at dusk, with electricity: a bulb whose wire is whole and whose light goes out when too much hangs on the line.
 * On the clay floor there is a mat, and room beside it for the people who help.
 */
export const sondhya: PlaceMaker = (o) => {
  const { high, u } = o,
    base = uthan(o),
    group = base.group,
    k = new Kit(high),
    m = new Kit(high).of('metal');

  // A mat of split cane along the wall.
  k.sheet(
    [0, 1, 2].map((i) => Array.from({ length: 23 }, (_, j) => [0.0 + j * 0.097, 0.418 + 0.002 * (j % 2), -0.96 + i * 0.42] as P3)),
    (p) => (Math.floor((p.x + 5) * 10) % 4 ? mix('#cfae72', '#b8965a', 0.5 + 0.5 * Math.sin(p.z * 60)) : new THREE.Color('#a5483c')),
    { of: 'straw' },
  );
  // The board: a wooden plate, a switch and a socket. Then the cord, stapled along the wall and hung from the roof pole.
  k.soft([0.2, 0.15, 0.03], 0.006, '#6b4a32', { at: BOARD });
  k.soft([0.055, 0.075, 0.03], 0.008, '#ece5d2', { at: [BOARD[0] - 0.045, BOARD[1], BOARD[2] + 0.02] });
  k.turned(
    [
      [0, 0],
      [0.03, 0],
      [0.03, 0.02],
      [0, 0.022],
    ],
    '#ece5d2',
    { at: [BOARD[0] + 0.05, BOARD[1], BOARD[2] + 0.014], turn: [90, 0, 0] },
  );
  k.pipe(
    [
      [BOARD[0], BOARD[1] + 0.07, BOARD[2]],
      [BOARD[0], 2.2, -1.1],
      [0.3, 2.24, -0.5],
      [BULB[0], 2.25, 0.08],
    ],
    0.006,
    '#2d2a28',
    40,
  );
  k.rod([BULB[0], 2.25, 0.08], [BULB[0], BULB[1] + 0.12, BULB[2]], 0.004, '#2d2a28');
  m.turned(
    [
      [0, 0],
      [0.02, 0],
      [0.022, 0.05],
      [0.012, 0.062],
      [0, 0.062],
    ],
    '#3a3634',
    { at: [BULB[0], BULB[1] + 0.055, BULB[2]] },
  );
  // A college bag that has not left its nail for months, and a wall clock.
  k.soft([0.3, 0.34, 0.12], 0.045, (p) => (p.y < BAG[1] - 0.03 ? new THREE.Color('#8c3f4a') : new THREE.Color('#a9525c')), { at: BAG });
  k.pipe(
    [
      [BAG[0] - 0.08, BAG[1] + 0.16, BAG[2]],
      [BAG[0], BAG[1] + 0.3, BAG[2] - 0.05],
      [BAG[0] + 0.08, BAG[1] + 0.16, BAG[2]],
    ],
    0.01,
    '#6d2f38',
    12,
  );
  k.turned(
    [
      [0, 0],
      [0.13, 0],
      [0.135, 0.02],
      [0.12, 0.03],
      [0, 0.028],
    ],
    (p) => (Math.hypot(p.x - CLOCK[0], p.y - CLOCK[1]) > 0.112 ? new THREE.Color('#5b7f86') : new THREE.Color('#f3ecd9')),
    { at: CLOCK, turn: [90, 0, 0] },
  );
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    k.box([0.006, 0.018, 0.003], '#3a3a3a', {
      at: [CLOCK[0] + 0.097 * Math.sin(a), CLOCK[1] + 0.097 * Math.cos(a), CLOCK[2] + 0.031],
      turn: [0, 0, (-a * 180) / Math.PI],
    });
  }
  const things = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0 }));
  for (const x of [things, metal]) {
    x.castShadow = x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }

  /* Things that are moved by a helping hand: a folded shawl for the head, a clay jug out of the way. */
  const own = (kit: Kit) => {
    const q = new THREE.Mesh(kit.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide }));
    q.castShadow = q.receiveShadow = true;
    group.add(q);
    return q;
  };
  const cushion = own(
    new Kit(high).soft([0.36, 0.09, 0.42], 0.035, (p) =>
      Math.floor((p.z + 4) / 0.06) % 3 ? new THREE.Color('#e7dcc2') : new THREE.Color('#5d8f8a'),
    ),
  );
  const jug = own(
    new Kit(high).turned(
      [
        [0, 0],
        [0.07, 0],
        [0.13, 0.08],
        [0.135, 0.15],
        [0.06, 0.24],
        [0.05, 0.28],
        [0.07, 0.31],
        [0.06, 0.312],
        [0.04, 0.28],
      ],
      (p) => mix('#a9593a', '#7d3f2a', 0.5 + 0.5 * Math.sin(p.y * 70)),
      { of: 'mud' },
    ),
  );
  const hand = own(new Kit(high).box([0.007, 0.095, 0.004], '#b5483c', { at: [0, 0.04, 0] }));
  hand.position.set(CLOCK[0], CLOCK[1], CLOCK[2] + 0.036);

  /* Light: the glass, its glow, and what runs along the three wires. */
  const add = (color: string, size: number, at: P3) => {
    const q = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: softDot(),
        color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    q.scale.setScalar(size);
    q.position.set(...at);
    q.renderOrder = 6;
    group.add(q);
    return q;
  };
  const glass = new THREE.Mesh(
    new THREE.SphereGeometry(0.042, 20, 14).scale(1, 1.2, 1),
    new THREE.MeshBasicMaterial({ color: '#fff0c4', transparent: true }),
  );
  glass.position.set(...BULB);
  group.add(glass);
  const halo = add('#ffc36a', 0.9, BULB),
    wide = add('#ffab4e', 2.6, [BULB[0], BULB[1] - 0.15, BULB[2]]);
  const wires = (Object.entries(LOADS) as [keyof typeof LOADS, P3][]).map(([mark, to], i) => {
    const sag = Math.min(BOARD[1], to[1]) - 0.12,
      path = new THREE.CatmullRomCurve3([
        new THREE.Vector3(BOARD[0] - 0.02 * i, BOARD[1] - 0.07, BOARD[2] + 0.02),
        new THREE.Vector3((BOARD[0] + to[0]) / 2 + 0.2, Math.max(0.5, sag), -0.86 + 0.08 * i),
        new THREE.Vector3(...to),
      ]);
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: { uT: { value: 0 }, uOn: { value: 0 } },
      vertexShader: 'varying float vU; void main(){ vU = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader:
        'uniform float uT, uOn; varying float vU; void main(){ float run = smoothstep(.12, 0., abs(fract(vU + uT * .5) - .5)); gl_FragColor = vec4(mix(vec3(.12,.1,.1), vec3(1.,.42,.16) * (.7 + run), uOn), 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
    });
    const q = new THREE.Mesh(new THREE.TubeGeometry(path, 60, 0.006, 6), mat);
    q.frustumCulled = false;
    group.add(q);
    return { mark, mat, spark: add('#ff8a3c', 0.24, to), now: 0 };
  });

  let light = 1,
    soft = 0,
    clear = 0,
    look = 0;
  const from = new THREE.Vector3(...JUG),
    to = new THREE.Vector3(...AWAY),
    near = new THREE.Vector3(...HEAD),
    aside = new THREE.Vector3(HEAD[0] + 0.5, 0.46, -0.92);
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'shiuli', at: [0, 0, 0], turn: 0, pose: 'awake' },
      // The same young woman on her side on the mat. A scene shows one of the two.
      { id: 'laid', who: 'shiuli', at: [0.2, 0.42, -0.5], turn: -90, pose: 'side' },
      { id: 'near', who: 'rahima', at: [0.6, 0, 0], turn: -8, pose: 'toRight' },
      { id: 'by', who: 'chacha', at: [2.3, 0, 0.62], turn: -108, pose: 'standing' },
      { id: 'far', who: 'karim', at: [1.5, 0, 1.75], turn: -148, pose: 'wonder' },
      { id: 'farther', who: 'jamila', at: [0.86, 0, 2.05], turn: -165, pose: 'wonder', extra: true },
    ],
    light: { sun: '#ffab70', sunAt: [3.4, 1.7, 2.6], sunPower: 2.7, sky: '#a3a5c4', ground: '#8a6652', fill: 0.86, air: 0.6 },
    shots: {
      wide: { target: [0.2, 0.92, 0.1], dir: [-0.4, 0.14, 1], radius: 1.16, fov: 50, tall: [-0.06, 1.0, 0.1] },
      face: { target: [0.02, 1.13, 0.06], dir: [0.36, 0.02, 1], radius: 0.26, fov: 34 },
      body: { target: [0.02, 0.92, 0.08], dir: [-0.4, 0.06, 1], radius: 0.42, fov: 38 },
      hand: { target: [-0.03, 0.82, 0.28], dir: [0.42, 0.42, 1], radius: 0.32, fov: 38 },
      bulb: { target: [-0.2, 1.42, -0.1], dir: [0.2, -0.05, 1], radius: 0.56, fov: 44 },
      wires: { target: [0.18, 1.02, -0.3], dir: [0.1, 0.1, 1], radius: 0.98, fov: 48, tall: [0.1, 1.05, -0.3] },
      pair: { target: [0.3, 0.92, 0.05], dir: [-0.18, 0.08, 1], radius: 0.58, fov: 44 },
      near: { target: [0.6, 1.08, 0.06], dir: [-0.42, 0.03, 1], radius: 0.28, fov: 36 },
      by: { target: [2.24, 1.42, 0.6], dir: [-1, 0.0, 0.5], radius: 0.36, fov: 38 },
      crowd: { target: [1.24, 1.26, 1.86], dir: [-1, 0.08, -0.5], radius: 0.62, fov: 46 },
      yard: { target: [0.95, 0.85, 0.7], dir: [-0.85, 0.24, 0.62], radius: 1.4, fov: 54, tall: [0.7, 0.9, 0.6] },
      laid: { target: [0.98, 0.62, -0.3], dir: [-0.22, 0.42, 1], radius: 1.0, fov: 48, tall: [1.15, 0.7, -0.3] },
      rest: { target: [1.62, 0.62, -0.46], dir: [-0.12, 0.42, 1], radius: 0.42, fov: 40 },
      aid: { target: [1.35, 1.02, -0.2], dir: [-0.16, 0.24, 1], radius: 1.3, fov: 54, tall: [1.45, 1.05, -0.2] },
    },
    marks: {
      bulb: [...BULB],
      switch: [BOARD[0], BOARD[1], BOARD[2] + 0.06],
      'load-book': LOADS['load-book'],
      'load-phone': LOADS['load-phone'],
      'load-bag': LOADS['load-bag'],
      cushion: [HEAD[0] - 0.02, HEAD[1] + 0.02, HEAD[2] + 0.2],
      jug: [JUG[0], JUG[1] + 0.2, JUG[2] + 0.06],
      clock: [CLOCK[0], CLOCK[1], CLOCK[2] + 0.06],
      crowd: [2.24, 1.2, 0.72],
      pot: [-0.66, 0.5, 0.66],
      feet: [0, 0.012, 0.42],
      lap: [0, 0.62, 0.28],
      near: [0.6, 0.98, 0.1],
      door: [1.55, 1.1, -1.0],
      'hot-hand': [-0.05, 0.86, 0.33],
      'hot-chest': [0, 0.92, 0.16],
    },
    update(t, dt, moving, stretch, s, still) {
      base.update(t, dt, moving, 0, s, still);
      const ease = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.7 * u.uDim.value;
      // While she is being helped, each thing waits until it has been touched; otherwise it is as the hour asks.
      const lying = !s.away.includes('laid'),
        done = (id: string) => s.glow.includes(id) || (s.touch.length > 0 ? !s.touch.includes(id) : stretch < 0.35);
      soft = ease(soft, lying && done('cushion') ? 1 : 0, 2.6);
      clear = ease(clear, lying && done('jug') ? 1 : 0, 2.2);
      look = ease(look, s.glow.includes('clock') ? 1 : 0, 2);
      cushion.visible = lying;
      cushion.position.lerpVectors(aside, near, soft);
      cushion.position.y += 0.06 * Math.sin(Math.PI * soft) - 0.012;
      cushion.rotation.y = 0.5 * (1 - soft);
      jug.position.lerpVectors(from, to, clear);
      jug.position.y += 0.1 * Math.sin(Math.PI * clear);
      hand.rotation.z = -(moving ? t * 0.105 : 1.2);
      hand.scale.setScalar(1 + 0.25 * look);
      // Past what the line can carry the bulb goes out, and the wires stay as whole as they were.
      const shake = moving ? 0.5 + 0.5 * Math.sin(t * 5.3) * Math.sin(t * 3.1 + 1) : 0.6,
        want = stretch > 0.82 ? 0 : 1 - smoothstep(0.3, 0.8, stretch) * (0.25 + 0.55 * shake);
      light = ease(light, want, 7);
      glass.material.color.copy(colour('#4b4238')).lerp(WARM, light);
      halo.material.opacity = 0.75 * light * dim;
      wide.material.opacity = 0.26 * light * dim;
      for (const w of wires) {
        const held = s.touch.length ? s.touch.includes(w.mark) : stretch > 0.05;
        w.now = ease(w.now, s.glow.includes(w.mark) ? 1 : held ? Math.max(stretch, s.touch.length ? 0.7 : 0) : 0, 2.4);
        w.mat.uniforms.uOn!.value = w.now;
        w.mat.uniforms.uT!.value = moving ? t : 0.3;
        w.spark.material.opacity = 0.6 * w.now * dim;
      }
    },
  };
};
const WARM = new THREE.Color('#fff0c4'),
  smoothstep = (a: number, b: number, x: number) => THREE.MathUtils.smoothstep(x, a, b);
