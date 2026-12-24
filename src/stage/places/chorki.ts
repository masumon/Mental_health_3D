import * as THREE from 'three';
import { Kit, mix, placeMaterial, type P3 } from '../kit';
import { bus } from './bus';
import { softDot } from './ghor';
import type { PlaceMaker } from './types';

/** The pinwheel on the window sill, the loudspeaker above the window behind him, the cloth that can be let down, his ears. */
const WHEEL: P3 = [-0.24, 0.99, 0.44],
  SPEAKER: P3 = [-0.29, 1.5, -0.64],
  SHADE = { x: -0.335, y: 1.44, z0: -0.38, z1: 0.86, drop: 0.7 },
  EARS: P3 = [0, 1.0, 0.05];
/** Where noise comes from: the loudspeaker, the horn at the front, someone's phone, the talk in the aisle. */
const NOISE: P3[] = [SPEAKER, [0.12, 0.95, 2.7], [0.5, 0.86, -0.5], [0.86, 1.3, 0.06]];
const PAPER = ['#d9503f', '#e9b13f', '#3f8fb0', '#5aa06a'];

/**
 * The same local bus, from the seat of a boy of eight by the window: a paper pinwheel turns in the wind beside him.
 * As the world grows too loud and too bright the pinwheel runs away, rings of sound close in from every side and the window glares.
 */
export const chorki: PlaceMaker = (o) => {
  const { high, u } = o,
    base = bus(o),
    group = base.group,
    k = new Kit(high),
    m = new Kit(high).of('metal');

  // The stick stands in a loop of wire on the sill.
  k.rod([-0.31, 0.75, WHEEL[2] - 0.02], [WHEEL[0], WHEEL[1], WHEEL[2] - 0.016], 0.0055, '#c79b58');
  m.pipe(
    [
      [-0.35, 0.78, WHEEL[2] - 0.05],
      [-0.3, 0.79, WHEEL[2] - 0.045],
      [-0.29, 0.79, WHEEL[2]],
      [-0.35, 0.78, WHEEL[2] + 0.005],
    ],
    0.003,
    '#8d9290',
    10,
  );
  // A loudspeaker in a wooden box, with its cone and its cable, as every local bus has.
  k.soft([0.15, 0.2, 0.26], 0.012, (p) => mix('#5a3a28', '#7a5238', 0.5 + 0.5 * Math.sin(p.y * 70)), { at: SPEAKER });
  k.turned(
    [
      [0, 0.004],
      [0.03, 0.002],
      [0.075, 0.022],
      [0.088, 0.026],
      [0.094, 0.02],
      [0.094, 0],
    ],
    (p) => (Math.hypot(p.y - SPEAKER[1], p.z - SPEAKER[2]) < 0.03 ? new THREE.Color('#8d9290') : new THREE.Color('#26282a')),
    { at: [SPEAKER[0] + 0.076, SPEAKER[1], SPEAKER[2]], turn: [0, 0, -90] },
  );
  k.pipe(
    [
      [SPEAKER[0], SPEAKER[1] + 0.1, SPEAKER[2] - 0.1],
      [SPEAKER[0] - 0.02, 1.64, SPEAKER[2] - 0.3],
      [SPEAKER[0] - 0.03, 1.63, -1.6],
    ],
    0.004,
    '#26282a',
    14,
  );
  // The rail that carries the window cloth.
  m.rod([SHADE.x, SHADE.y, SHADE.z0 - 0.04], [SHADE.x, SHADE.y, SHADE.z1 + 0.04], 0.006, '#a9aca8');
  const things = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.5, grain: 0 }));
  for (const x of [things, metal]) {
    x.castShadow = x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }

  /* The pinwheel: four folded leaves of paper round a pin. */
  const w = new Kit(high),
    R = 0.098;
  for (let i = 0; i < 4; i++) {
    const a0 = (i * Math.PI) / 2,
      rows = Array.from({ length: 6 }, (_, r) =>
        Array.from({ length: 7 }, (_, c) => {
          const q = r / 5,
            b = c / 6,
            a = a0 + b * 1.25 * (1 - 0.25 * q);
          // One edge of each leaf is curled back to the pin.
          const far = R * q * (1 - 0.3 * b * b);
          return [far * Math.cos(a), far * Math.sin(a), 0.036 * Math.sin(b * Math.PI * 0.5) * q * (1.25 - 0.5 * q)] as P3;
        }),
      );
    w.sheet(rows, (p) => mix(PAPER[i]!, '#fff3d6', Math.hypot(p.x, p.y) < 0.02 ? 0.8 : 0.12 * Math.sin(p.x * 160) ** 2));
  }
  w.ball(0.009, '#f0e2b8', { at: [0, 0, 0.012] });
  const wheel = new THREE.Mesh(w.merge(), placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide })),
    head = new THREE.Group();
  wheel.castShadow = true;
  head.add(wheel);
  head.position.set(...WHEEL);
  head.rotation.y = 0.42;
  group.add(head);
  // When it runs too fast the eye sees a disc and no leaves.
  const disc = new THREE.Mesh(
    new THREE.CircleGeometry(R * 0.98, 48),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: { uOn: { value: 0 }, uT: { value: 0 } },
      vertexShader:
        'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform float uOn, uT; varying vec2 vP; void main(){ float r = length(vP) / ${R.toFixed(3)}, a = atan(vP.y, vP.x); vec3 c = mix(vec3(.86,.33,.22), vec3(.93,.7,.25), .5 + .5 * sin(r * 14.)); c = mix(c, vec3(.3,.56,.66), .5 + .5 * sin(a * 2. + r * 5. - uT)); gl_FragColor = vec4(c, uOn * .7 * smoothstep(1., .9, r));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`,
    }),
  );
  disc.position.z = 0.02;
  head.add(disc);

  /* The cloth: rolled up under the roof, or let down over the window. */
  const c = new Kit(high),
    folds = 40;
  c.sheet(
    Array.from({ length: 8 }, (_, i) =>
      Array.from(
        { length: folds + 1 },
        (_, j) => [0.016 * Math.sin(j * 1.35) * (0.4 + 0.6 * (i / 7)), -i / 7, SHADE.z0 + ((SHADE.z1 - SHADE.z0) * j) / folds] as P3,
      ),
    ),
    (p) => (Math.floor((p.z + 4) / 0.062) % 4 ? mix('#3f7f86', '#5a9a9c', 0.5 + 0.5 * Math.sin(p.z * 120)) : new THREE.Color('#e6d8b4')),
    { of: 'cloth' },
  );
  const cloth = new THREE.Mesh(c.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide }));
  cloth.position.set(SHADE.x, SHADE.y, 0);
  cloth.castShadow = cloth.receiveShadow = true;
  cloth.frustumCulled = false;
  group.add(cloth);

  /* What he hears and what he sees, drawn: rings that close in on him, and a window that glares. */
  const rings = NOISE.flatMap((from, i) =>
    [0, 1, 2].map((n) => {
      const q = new THREE.Mesh(
          new THREE.TorusGeometry(1, 0.045, 6, 44),
          new THREE.MeshBasicMaterial({ color: i % 2 ? '#ffb04a' : '#ff7a52', transparent: true, opacity: 0, depthWrite: false }),
        ),
        a = new THREE.Vector3(...from),
        b = new THREE.Vector3(...EARS);
      q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), b.clone().sub(a).normalize());
      q.renderOrder = 5;
      q.frustumCulled = false;
      group.add(q);
      return { q, a, b, i, phase: n / 3 + i * 0.13 };
    }),
  );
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
  const glare = [add('#fff0cc', 1.5, [-0.4, 1.1, 0.36]), add('#ffe2a0', 0.7, [-0.38, 1.2, 0.02])];

  let turn = 0,
    spin = 1,
    down = 0,
    hush = 0,
    apart = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'tutul', at: [0, 0, 0], turn: 0, pose: 'gaze' },
      { id: 'near', who: 'salma', at: [0.46, 0, 0], turn: 0, pose: 'toRight' },
      { id: 'dadi', who: 'dadi', at: [1.24, 0, 0], turn: 0, pose: 'toRight' },
      { id: 'boy', who: 'rakib', at: [0.46, 0, -0.8], turn: 0, pose: 'phone' },
      {
        id: 'girl',
        who: 'mitu',
        at: [0, 0, -1.6],
        turn: 0,
        pose: 'gaze',
        extra: true,
        look: { tint: { cloth: '#d98f9e', scarf: '#9fc0d8' } },
      },
      // Those who stand in the aisle, and his teacher, who happens to ride the same bus.
      { id: 'far', who: 'karim', at: [0.86, 0, 0.62], turn: -128, pose: 'wonder' },
      { id: 'farther', who: 'jamila', at: [1.2, 0, 0.98], turn: -132, pose: 'wonder', extra: true },
      { id: 'by', who: 'arif', at: [0.86, 0, 0.3], turn: -78, pose: 'standing' },
      { id: 'driver', who: 'chacha', at: [0.12, 0, 2.42], turn: 0, pose: 'sit', extra: true, look: { tint: { cloth: '#a9bccb' } } },
    ],
    light: base.light,
    shots: {
      wide: { target: [0.18, 0.88, 0.02], dir: [0.36, 0.16, 1], radius: 0.72, fov: 46, tall: [0.12, 0.9, 0.02] },
      face: { target: [0.0, 0.97, 0.05], dir: [0.26, 0.02, 1], radius: 0.24, fov: 34 },
      body: { target: [0.0, 0.82, 0.1], dir: [0.34, 0.06, 1], radius: 0.4, fov: 38 },
      wheel: { target: [-0.17, 0.98, 0.34], dir: [0.42, 0.04, 1], radius: 0.24, fov: 38 },
      window: { target: [-0.12, 0.98, 0.12], dir: [0.7, 0.05, 1], radius: 0.42, fov: 42 },
      noise: { target: [0.1, 1.05, -0.2], dir: [0.3, 0.12, 1], radius: 0.78, fov: 52, tall: [0.02, 1.05, -0.2] },
      pair: { target: [0.24, 0.95, 0.04], dir: [0.06, 0.06, 1], radius: 0.46, fov: 40 },
      near: { target: [0.46, 1.1, 0.06], dir: [-0.24, 0.02, 1], radius: 0.27, fov: 36 },
      dadi: { target: [1.24, 1.06, 0.06], dir: [-0.42, 0.04, 1], radius: 0.3, fov: 38 },
      // Over his shoulder, up at the people who look down.
      crowd: { target: [0.92, 1.3, 0.72], dir: [-0.8, -0.12, -0.62], radius: 0.6, fov: 50 },
      by: { target: [0.84, 1.38, 0.3], dir: [-0.86, -0.04, 0.5], radius: 0.36, fov: 40 },
      three: { target: [0.42, 0.98, 0.12], dir: [0.02, 0.12, 1], radius: 0.82, fov: 50, tall: [0.42, 1.0, 0.12] },
      from: { target: [0.02, 0.9, 0.04], dir: [1, 0.3, 0.7], radius: 0.6, fov: 44 },
      touch: { target: [0.1, 1.05, -0.02], dir: [0.34, 0.1, 1], radius: 0.74, fov: 50, tall: [0.06, 1.06, -0.02] },
    },
    marks: {
      wheel: [WHEEL[0], WHEEL[1], WHEEL[2] + 0.04],
      speaker: [SPEAKER[0] + 0.1, SPEAKER[1], SPEAKER[2]],
      shade: [SHADE.x + 0.04, 1.36, 0.24],
      near: [0.46, 1.0, 0.12],
      window: [-0.36, 1.1, 0.2],
      'hot-ear': [-0.09, 1.03, 0.08],
      'hot-ear-other': [0.09, 1.03, 0.08],
      'hot-neck': [0.03, 0.88, 0.1],
      'hot-chest': [0, 0.78, 0.15],
      lap: [0, 0.62, 0.28],
      door: [1.95, 0.8, 1.65],
    },
    update(t, dt, moving, stretch, s, still) {
      base.update(t, dt, moving, 0, s, still);
      const ease = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.75 * u.uDim.value;
      // A helping thing stays undone while its question is asked; before the question nothing has been done, and after it all of it has.
      const done = (id: string) =>
        (s.touch.length > 0 ? !s.touch.includes(id) : s.glow.includes(id)) || (s.touch.length === 0 && s.poses.hero === 'toLeft');
      down = ease(down, done('shade') ? 1 : 0, 1.8);
      hush = ease(hush, done('speaker') ? 1 : 0, 2);
      apart = ease(apart, done('near') ? 1 : 0, 2);
      cloth.scale.set(1, 0.09 + (SHADE.drop - 0.09) * down, 1);
      // The wind turns the wheel. What rises inside him makes it run.
      const held = s.glow.includes('wheel') || done('wheel');
      spin = ease(spin, held ? 0.8 : 1.6 + 20 * stretch ** 2, 1.6);
      if (moving) turn -= dt * spin;
      wheel.rotation.z = still ? -0.5 : turn;
      const blur = THREE.MathUtils.smoothstep(spin, 9, 17);
      const d = disc.material as THREE.ShaderMaterial;
      d.uniforms.uOn!.value = blur * dim;
      d.uniforms.uT!.value = moving ? t * 1.5 : 0;
      disc.visible = blur > 0.01;
      const cover = s.poses.hero === 'cover' ? 0.75 : 1;
      for (const { q, a, b, i, phase } of rings) {
        const loud = Math.max(0, stretch - 0.08) * (i === 0 ? 1 - 0.95 * hush : i === 3 ? 1 - 0.8 * apart : 1),
          at = ((moving ? t * (0.22 + 0.14 * stretch) : 0.2) + phase) % 1;
        q.position.lerpVectors(a, b, at * 0.9);
        q.scale.setScalar(0.04 + 0.15 * at + 0.1 * at * stretch);
        const mat = q.material as THREE.MeshBasicMaterial;
        mat.opacity = 0.8 * loud * Math.sin(Math.PI * at) ** 0.8 * dim * cover;
        q.visible = mat.opacity > 0.01;
      }
      // The glare swells slowly, under one wave in three seconds, for eyes that cannot take flicker.
      const swell = 0.8 + (moving ? 0.2 * Math.sin(t * 1.7) : 0.1);
      glare.forEach((g, i) => {
        g.material.opacity = [0.85, 0.5][i]! * stretch * swell * (1 - 0.92 * down) * dim;
      });
    },
  };
};
