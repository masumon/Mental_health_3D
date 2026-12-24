import * as THREE from 'three';
import { Kit, mix, placeMaterial, seeded, smooth, type P3 } from '../kit';
import { softDot } from './ghor';
import { khabar } from './khabar';
import type { PlaceMaker } from './types';

/** The table's height, her plate, the clay bowl her mother puts between them, and the board game on the other side. */
const TOP = 0.66,
  PLATE: P3 = [0, TOP, 0.6],
  BOWL: P3 = [0.385, TOP, 0.59],
  BOARD: P3 = [-0.385, TOP + 0.004, 0.585];
/** Where each word comes from, where it lies on her plate, and where it lies when it has been put down. */
const WORDS: { id: string; from: P3; on: P3; off: P3; at: number }[] = [
  { id: 'goron', from: [-0.72, 1.04, 0.18], on: [-0.088, 0.03, -0.052], off: [-0.035, 0.034, -0.028], at: 0.16 },
  { id: 'tulona', from: [1.36, 1.06, 0.56], on: [0.088, 0.03, -0.055], off: [0.036, 0.034, -0.026], at: 0.36 },
  { id: 'rong', from: [-0.72, 1.04, 0.18], on: [-0.082, 0.032, 0.07], off: [0.002, 0.036, 0.038], at: 0.56 },
  { id: 'biye', from: [1.36, 1.06, 0.56], on: [0.082, 0.034, 0.072], off: [0.004, 0.072, -0.004], at: 0.76 },
];
const LUDO = ['#c9483c', '#3f8f5a', '#e3b13c', '#3d79a8'];

/**
 * The same evening meal, from the seat of a girl of sixteen. What the grown-ups say about her body falls on her plate as pebbles.
 * `stretch` is how much has been said: one pebble, two, three, four, and a shadow that lies over the plate and nobody else sees.
 * While the pebbles are touched each goes into the clay bowl by itself. `glow: ['kept']` leaves all of them there; `glow: ['ludo']` brings out the board game.
 * The food is never the point of a picture: no amount is shown to change, and there is no mirror in this room.
 */
export const thala: PlaceMaker = (o) => {
  const { high, u } = o,
    base = khabar(o),
    group = base.group,
    k = new Kit(high),
    r = seeded(83);
  const things = placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide });
  const mesh = (g: Kit) => {
    const x = new THREE.Mesh(g.merge(), things);
    x.castShadow = x.receiveShadow = true;
    x.frustumCulled = false;
    return x;
  };

  /* The bowl: red clay from the potter, a little uneven, with one dark ring. */
  k.turned(
    [
      [0, 0.002],
      [0.045, 0.002],
      [0.05, 0.006],
      [0.082, 0.05],
      [0.087, 0.056],
      [0.08, 0.056],
      [0.05, 0.016],
      [0, 0.012],
    ],
    (p) =>
      p.y > TOP + 0.036 && p.y < TOP + 0.044
        ? new THREE.Color('#5d3222')
        : mix('#b5663f', '#94482a', 0.5 + 0.5 * Math.sin(p.x * 90 + p.y * 130)),
    { at: BOWL, of: 'plain' },
    high ? 36 : 20,
  );
  group.add(mesh(k));

  /* The pebbles, grey from the river, each with its own shape. */
  const stones = WORDS.map((w, i) => {
    const s = new Kit(high),
      g = new THREE.Group(),
      tone = ['#7f8583', '#6f7678', '#8a8780', '#74706c'][i]!;
    s.ball(0.034, (p) => mix(tone, '#4d5355', 0.35 + 0.35 * Math.sin(p.x * 210 + i) * Math.sin(p.z * 170 + i * 2)), {
      at: [0, 0, 0],
      scale: [1.08 + 0.12 * r(), 0.68 + 0.1 * r(), 0.9 + 0.12 * r()],
      turn: [r() * 18, r() * 180, r() * 14],
      of: 'plain',
    });
    g.add(mesh(s));
    g.visible = false;
    group.add(g);
    const v = (a: P3, b: P3) => new THREE.Vector3(a[0] + b[0], a[1] + b[1], a[2] + b[2]);
    return { ...w, g, a: 0, b: 0, v: 0, from: new THREE.Vector3(...w.from), on: v(PLATE, w.on), off: v(BOWL, w.off) };
  });
  /* The shadow over her plate. */
  const shade = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: softDot(), color: '#0b1220', transparent: true, opacity: 0, depthWrite: false }),
  );
  shade.position.set(PLATE[0], TOP + 0.075, PLATE[2]);
  shade.renderOrder = 3;
  group.add(shade);

  /* A ludo board, with its four houses, the crossing path and eight counters. */
  const ludo = new THREE.Group(),
    l = new Kit(high),
    S = 0.27;
  const cell = (p: THREE.Vector3) => {
    const x = p.x / S + 0.5,
      z = p.z / S + 0.5,
      a = Math.floor(x * 15),
      b = Math.floor(z * 15),
      house = (a < 6 || a > 8) && (b < 6 || b > 8),
      q = (a > 8 ? 1 : 0) + (b > 8 ? 2 : 0);
    if (house) {
      const m = a > 8 ? a - 9 : a,
        n = b > 8 ? b - 9 : b;
      return m > 0 && m < 5 && n > 0 && n < 5 ? new THREE.Color('#f4ecd6') : new THREE.Color(LUDO[q]!);
    }
    if (a > 5 && a < 9 && b > 5 && b < 9)
      return new THREE.Color(LUDO[Math.abs(x - 0.5) > Math.abs(z - 0.5) ? (x > 0.5 ? 1 : 2) : z > 0.5 ? 3 : 0]!);
    if (a === 7 && b > 0 && b < 14) return new THREE.Color(LUDO[b < 7 ? 1 : 2]!);
    if (b === 7 && a > 0 && a < 14) return new THREE.Color(LUDO[a < 7 ? 0 : 3]!);
    const fx = (x * 15) % 1,
      fz = (z * 15) % 1;
    return fx < 0.1 || fz < 0.1 ? new THREE.Color('#7b7466') : new THREE.Color('#f4ecd6');
  };
  l.box([S + 0.016, 0.006, S + 0.016], '#6b472e', { at: [0, 0, 0], of: 'plain' }).add(
    new THREE.PlaneGeometry(S, S, high ? 150 : 75, high ? 150 : 75).rotateX(-Math.PI / 2),
    cell,
    { at: [0, 0.0045, 0], of: 'plain' },
  );
  for (let i = 0; i < 8; i++) {
    const q = i % 4,
      x = (q % 2 ? 1 : -1) * 0.078 + (i > 3 ? 0.024 : -0.016),
      z = (q > 1 ? 1 : -1) * 0.078 + (i > 3 ? -0.02 : 0.018);
    l.turned(
      [
        [0, 0.012],
        [0.009, 0.012],
        [0.01, 0.004],
        [0.01, 0],
        [0, 0],
      ],
      () => mix(LUDO[q]!, '#3a2a20', 0.22),
      { at: [x, 0.005, z], of: 'plain' },
      high ? 18 : 10,
    );
  }
  l.soft([0.014, 0.014, 0.014], 0.003, '#fbf7ea', { at: [0.012, 0.0125, 0.052], turn: [0, 28, 0], of: 'plain' });
  ludo.add(mesh(l));
  ludo.position.set(...BOARD);
  ludo.rotation.y = 0.09;
  ludo.visible = false;
  group.add(ludo);

  let dark = 0,
    play = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'nusrat', at: [0, 0, 0], turn: 0, pose: 'sit' },
      { id: 'near', who: 'jamila', at: [0.72, 0, 0], turn: -6, pose: 'sit' },
      // Her aunt sits here at the meal. On another evening it is a cousin, who went through the same.
      { id: 'by', who: 'rahima', at: [-0.78, 0, 0.04], turn: 8, pose: 'sit' },
      { id: 'apu', who: 'nabila', at: [-0.78, 0, 0.04], turn: 8, pose: 'sit' },
      { id: 'father', who: 'selim', at: [1.5, 0, 0.52], turn: -72, pose: 'sit' },
    ],
    light: base.light,
    shots: {
      wide: { target: [0.2, 0.92, 0.2], dir: [0.02, 0.18, 1], radius: 1.3, fov: 50, tall: [0.05, 0.94, 0.2] },
      face: { target: [0.01, 1.09, 0.06], dir: [0.3, 0.05, 1], radius: 0.28, fov: 34 },
      body: { target: [0.01, 0.94, 0.16], dir: [0.26, 0.1, 1], radius: 0.44, fov: 40 },
      pair: { target: [0.36, 0.98, 0.12], dir: [-0.1, 0.12, 1], radius: 0.62, fov: 44 },
      near: { target: [0.71, 1.12, 0.06], dir: [-0.3, 0.05, 1], radius: 0.29, fov: 36 },
      over: { target: [-0.38, 0.98, 0.12], dir: [0.16, 0.14, 1], radius: 0.64, fov: 44 },
      by: { target: [-0.77, 1.12, 0.1], dir: [0.34, 0.05, 1], radius: 0.3, fov: 37 },
      father: { target: [1.45, 1.1, 0.54], dir: [-1, 0.08, 0.62], radius: 0.34, fov: 40 },
      plate: { target: [0.0, 0.74, 0.52], dir: [0.08, 0.62, 1], radius: 0.36, fov: 40 },
      // From her own eyes, down at the plate.
      hers: { target: [0, 0.68, 0.64], dir: [0.03, 1, -0.62], radius: 0.3, fov: 46 },
      bowl: { target: [0.2, 0.76, 0.5], dir: [0.02, 0.62, 1], radius: 0.4, fov: 42 },
      board: { target: [-0.38, 0.86, 0.36], dir: [0.12, 0.42, 1], radius: 0.56, fov: 44 },
      touch: { target: [0.1, 0.7, 0.62], dir: [0.02, 0.9, 1], radius: 0.36, fov: 42, tall: [0.09, 0.68, 0.68] },
    },
    marks: {
      goron: [WORDS[0]!.on[0], TOP + 0.06, PLATE[2] + WORDS[0]!.on[2]],
      tulona: [WORDS[1]!.on[0], TOP + 0.06, PLATE[2] + WORDS[1]!.on[2]],
      rong: [WORDS[2]!.on[0], TOP + 0.06, PLATE[2] + WORDS[2]!.on[2]],
      biye: [WORDS[3]!.on[0], TOP + 0.06, PLATE[2] + WORDS[3]!.on[2]],
      plate: [0, TOP + 0.06, 0.6],
      bati: [BOWL[0], TOP + 0.08, BOWL[2]],
      hands: [0, 0.72, 0.36],
      head: [0, 1.27, 0.08],
      'hot-chest': [0, 0.93, 0.13],
      near: [0.72, 1.0, 0.12],
    },
    update(t, dt, moving, stretch, s, still) {
      base.update(t, dt, moving, 0, s, still);
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.75 * u.uDim.value,
        asked = s.touch.length > 0,
        kept = s.glow.includes('kept');
      for (const w of stones) {
        // While the question is asked the untouched ones lie on the plate. Before it, they come one by one as more is said.
        const on = !kept && (asked ? s.touch.includes(w.id) : stretch >= w.at),
          off = kept || (asked && !on);
        // One that is no longer there grows small where it lies; it does not fly back to who said it, and at the end one that was put away earlier is found in the bowl.
        w.v = to(w.v, on || off ? 1 : 0, 3);
        if (w.v < 0.02) w.a = w.b = kept ? 1 : 0;
        if (on || off) {
          w.a = to(w.a, 1, 2.6);
          w.b = to(w.b, off ? 1 : 0, 2.4);
        }
        const a = smooth(0, 1, w.a),
          b = smooth(0, 1, w.b);
        w.g.visible = w.v > 0.02;
        if (!w.g.visible) continue;
        w.g.position.lerpVectors(w.from, w.on, a).lerp(w.off, b);
        w.g.position.y += 0.1 * Math.sin(Math.PI * a) + 0.12 * Math.sin(Math.PI * b);
        w.g.scale.setScalar(Math.max(0.001, w.v) * (1 - 0.12 * b));
        w.g.rotation.set(2.4 * (1 - a), 1.2 * b, 1.6 * (1 - a));
      }
      const lying = stones.reduce((n, w) => n + w.v * w.a * (1 - w.b), 0) / stones.length;
      dark = to(dark, lying, 1.4);
      shade.scale.setScalar(0.42 + 0.34 * dark);
      (shade.material as THREE.MeshBasicMaterial).opacity = 0.5 * dark * dim * (moving ? 0.94 + 0.06 * Math.sin(t * 1.1) : 1);
      shade.visible = dark > 0.02;
      play = to(play, s.glow.includes('ludo') ? 1 : 0, 3);
      ludo.visible = play > 0.02;
      ludo.scale.setScalar(Math.max(0.001, smooth(0, 1, play)));
    },
  };
};
