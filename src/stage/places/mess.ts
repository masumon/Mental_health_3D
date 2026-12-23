import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, smooth, type P3 } from '../kit';
import { city } from './city';
import { sky } from './outside';
import type { PlaceMaker } from './types';

const X0 = -1.45, X1 = 2.55, Z0 = -0.98, Z1 = 2.7, H = 2.75;
const WOOD = '#7a573c', STEEL = '#9aa09c';

/** The regulator of the fan stands for a mood that can be turned up and down: its middle, and where each number sits around it. */
const DIAL: P3 = [0.62, 1.72, Z0 + 0.02];
const turnOf = (level: number) => THREE.MathUtils.degToRad(-125 + 50 * level);
const dialAt = (level: number): P3 => [DIAL[0] + Math.sin(turnOf(level)) * 0.18, DIAL[1] + Math.cos(turnOf(level)) * 0.18, DIAL[2] + 0.06];
const SHEETS = 10;

/**
 * A shared room in a Dhaka mess at night: two beds, a small table with a lamp, a fan that never stops.
 * When a lesson lights one of `dial-0` to `dial-5`, the fan's regulator hangs on the wall and stands at that number, the fan
 * turns as fast as it says, and loose papers lift near the top. `stretch` then adds speed instead of making the room long.
 */
export const mess: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(), room = new THREE.Group();
  const shell = new Kit(high), k = new Kit(high), m = new Kit(high).of('metal');
  const grain = (p: THREE.Vector3) => mix(WOOD, '#9a7450', 0.5 + 0.5 * Math.sin(p.z * 46 + Math.sin(p.x * 6) * 2));

  /* The shell can grow long and low around the person. */
  shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 24, 24).rotateX(-Math.PI / 2), (p) => mix('#8b7f74', '#6b625b', 0.4 + 0.35 * Math.sin(p.x * 2.1 + 1) * Math.sin(p.z * 2.7)), { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2] });
  // Lime-washed walls: a worn green band below, damp patches above, a warm pool near the lamp.
  const paint = (p: THREE.Vector3) => {
    const c = p.y < 1.05 ? mix('#7fa08d', '#6a8b7b', smooth(0.5, 0, p.y)) : mix('#ccd0c2', '#aeb5a8', 0.5 + 0.5 * Math.sin(p.x * 2.3 + p.y * 3.1) * Math.cos(p.z * 1.9 + p.y));
    return c.lerp(new THREE.Color('#ffc983'), 0.4 * smooth(1.15, 0.1, Math.hypot(p.x + 0.95, p.y - 1.05, (p.z - 0.45) * 0.9)));
  };
  const wall = (w: number, h: number, at: P3, turn: number) => shell.add(new THREE.PlaneGeometry(w, h, Math.max(2, Math.round(w * 14)), Math.max(2, Math.round(h * 16))), paint, { at, turn: [0, turn, 0] });
  const wz0 = 0.75, wz1 = 1.95, wy0 = 0.95, wy1 = 2.05, zm = (wz0 + wz1) / 2;
  wall(wz0 - Z0, H, [X0, H / 2, (Z0 + wz0) / 2], 90); wall(Z1 - wz1, H, [X0, H / 2, (wz1 + Z1) / 2], 90); wall(wz1 - wz0, wy0, [X0, wy0 / 2, zm], 90); wall(wz1 - wz0, H - wy1, [X0, (H + wy1) / 2, zm], 90);
  wall(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z0], 0);
  wall(Z1 - Z0, H, [X1, H / 2, (Z0 + Z1) / 2], -90);
  for (const y of [wy0, wy1]) shell.box([0.08, 0.05, wz1 - wz0 + 0.06], WOOD, { at: [X0, y, zm] });
  for (const z of [wz0, zm, wz1]) shell.box([0.06, wy1 - wy0, 0.05], WOOD, { at: [X0, (wy0 + wy1) / 2, z] });
  for (let i = 1; i < 9; i++) shell.rod([X0, wy0, wz0 + (i * (wz1 - wz0)) / 9], [X0, wy1, wz0 + (i * (wz1 - wz0)) / 9], 0.008, '#6f7674');
  shell.box([0.008, 0.012, wz1 - wz0], '#6f7674', { at: [X0, 1.5, zm] });
  // A thin curtain, tied to one side.
  const cur: P3[][] = [];
  for (let i = 0; i <= 12; i++) { const y = i / 12, w = 0.5 * (1 - 0.55 * Math.sin(Math.min(1, y * 1.5) * Math.PI)); cur.push(Array.from({ length: 23 }, (_, j) => [X0 + 0.06 + 0.018 * Math.sin(j * 1.5), wy1 + 0.08 - y * 1.25, wz1 + 0.06 - (w * j) / 22] as P3)); }
  shell.sheet(cur, '#a8705c'); shell.rod([X0 + 0.06, wy1 + 0.09, wz0 - 0.15], [X0 + 0.06, wy1 + 0.09, wz1 + 0.15], 0.008, STEEL);
  // The door, at the far end, a hand's width open to the light of the corridor.
  const d0 = 0.55, d1 = 1.4, dh = 2.0;
  wall(d0 - X0, H, [(X0 + d0) / 2, H / 2, Z1], 180); wall(X1 - d1, H, [(d1 + X1) / 2, H / 2, Z1], 180); wall(d1 - d0, H - dh, [(d0 + d1) / 2, (H + dh) / 2, Z1], 180);
  for (const x of [d0, d1]) shell.box([0.07, dh, 0.1], WOOD, { at: [x, dh / 2, Z1] }); shell.box([d1 - d0, 0.07, 0.1], WOOD, { at: [(d0 + d1) / 2, dh, Z1] });
  shell.box([d1 - d0 - 0.1, dh - 0.04, 0.04], (p) => { const x = p.x, y = p.y; return Math.abs(Math.abs(y - 1) - 0.47) < 0.36 && Math.abs(x) < 9 ? mix('#5f7f8a', '#6c8d97', 0.5 + 0.5 * Math.sin(x * 40)) : new THREE.Color('#517079'); }, { at: [d1 - 0.36, dh / 2, Z1 + 0.13], turn: [0, 22, 0] });
  shell.rod([d0 + 0.14, 0.98, Z1 - 0.02], [d0 + 0.14, 1.1, Z1 - 0.02], 0.012, '#c9a45a');
  shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(Math.PI / 2), '#b9b7a6', { at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2] });
  // On the walls: a month calendar, clothes on a line, a mosquito net tied up in the corner.
  shell.box([0.34, 0.46, 0.006], (p) => (p.y > 1.62 ? new THREE.Color('#4f8a7c') : new THREE.Color('#efe9d6')), { at: [-0.35, 1.55, Z1 - 0.012] });
  for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) shell.box([0.022, 0.022, 0.003], j === 5 ? '#b9584a' : '#8a918f', { at: [-0.48 + j * 0.043, 1.55 - i * 0.043, Z1 - 0.018] });
  shell.pipe([[X1 - 0.03, 1.92, -0.7], [X1 - 0.12, 1.83, 0.6], [X1 - 0.03, 1.9, 1.9]], 0.004, '#d8d2c0', 12);
  const hang = (z: number, w: number, h: number, c: string, stripe?: string) => { const rows: P3[][] = []; for (let i = 0; i <= 8; i++) rows.push(Array.from({ length: 13 }, (_, j) => [X1 - 0.1 + 0.02 * Math.sin(j * 1.2 + i * 0.3), 1.86 - (i / 8) * h, z + (j / 12 - 0.5) * w * (1 - 0.1 * (i / 8))] as P3)); shell.sheet(rows, (p) => (stripe && Math.floor(p.y * 22) % 3 === 0 ? new THREE.Color(stripe) : new THREE.Color(c))); };
  hang(-0.1, 0.36, 0.62, '#c2504a', '#e8dcc3'); hang(0.42, 0.44, 0.58, '#6f8fae'); hang(1.15, 0.4, 0.66, '#d8c9a4');
  const net: P3[][] = [];
  for (let i = 0; i <= 10; i++) { const t = i / 10, q = 0.05 + 0.13 * Math.sin(Math.PI * Math.min(1, t * 1.1)) * (1 - 0.3 * t); net.push(Array.from({ length: 17 }, (_, j) => { const a = (j / 16) * Math.PI * 2; return [2.3 + Math.cos(a) * q * (1 + 0.2 * Math.sin(j * 2.4)), 2.25 - t * 0.7, -0.78 + Math.sin(a) * q * (1 + 0.2 * Math.cos(j * 2.4))] as P3; })); }
  shell.sheet(net, '#bcd3cf'); shell.rod([2.3, 2.25, -0.78], [2.3, H, -0.94], 0.004, '#d8d2c0');
  // Bed behind the person, along the wall.
  k.box([2.1, 0.05, 0.88], grain, { at: [0.12, 0.29, -0.4] });
  for (const x of [-0.88, 1.12]) for (const z of [-0.8, -0.02]) k.box([0.06, 0.3, 0.06], WOOD, { at: [x, 0.15, z] });
  k.soft([2.04, 0.085, 0.86], 0.035, (p) => { const a = Math.floor((p.x + 9) * 5) % 2, b = Math.floor((p.z + 9) * 5) % 2; return mix('#5f86a0', a !== b ? '#7fa3b5' : '#d9cdb0', a && b ? 0.55 : 0.4); }, { at: [0.12, 0.352, -0.4] });
  k.soft([0.36, 0.12, 0.56], 0.055, '#e6dcc4', { at: [0.94, 0.45, -0.5], turn: [0, 6, 0] });
  k.soft([0.5, 0.05, 0.4], 0.022, (p) => (Math.floor(p.x * 18) % 2 ? new THREE.Color('#b9604f') : new THREE.Color('#d08f5e')), { at: [-0.62, 0.42, -0.6], turn: [0, 12, 0] });
  // Tin trunk and shoes below the bed.
  k.soft([0.62, 0.22, 0.42], 0.01, (p) => (p.y > 0.2 ? new THREE.Color('#4f7c8c') : new THREE.Color('#436b7a')), { at: [0.55, 0.125, -0.42] });
  // The room mate's bed, by the other wall.
  k.box([0.86, 0.05, 1.9], grain, { at: [2.08, 0.29, 0.55] });
  for (const x of [1.7, 2.46]) for (const z of [-0.34, 1.44]) k.box([0.06, 0.3, 0.06], WOOD, { at: [x, 0.15, z] });
  k.soft([0.84, 0.085, 1.86], 0.035, (p) => (Math.floor((p.z + 9) * 7) % 2 ? new THREE.Color('#a78a64') : new THREE.Color('#c2a87e')), { at: [2.08, 0.352, 0.55] });
  k.soft([0.54, 0.12, 0.36], 0.055, '#cfd8d0', { at: [2.12, 0.45, -0.14] });
  // Study table on the person's right: lamp, open book, a pile of exam guides, a glass of water.
  k.soft([0.62, 0.035, 0.5], 0.008, (p) => grain(p).lerp(new THREE.Color('#ffd79a'), 0.5 * smooth(0.42, 0.05, Math.hypot(p.x + 0.66, p.z - 0.5))), { at: [-0.72, 0.655, 0.46] });
  for (const x of [-0.98, -0.46]) for (const z of [0.26, 0.66]) k.box([0.04, 0.64, 0.04], WOOD, { at: [x, 0.32, z] });
  const page = (s: 1 | -1) => { const rows: P3[][] = []; for (let i = 0; i <= 1; i++) rows.push(Array.from({ length: 9 }, (_, j) => { const t = j / 8; return [-0.54 + s * t * 0.13, 0.681 + 0.022 * Math.sin(Math.PI * Math.min(1, t * 1.3)) * (1 - t * 0.4), 0.32 + i * 0.2] as P3; })); k.sheet(s > 0 ? rows.map((q) => [...q].reverse()).reverse() : rows, '#f6efdc'); k.sheet(s > 0 ? rows : rows.map((q) => [...q].reverse()).reverse(), '#f6efdc'); };
  page(1); page(-1);
  for (const s of [1, -1]) for (let i = 0; i < 9; i++) k.box([0.085 - (i % 4 === 3 ? 0.03 : 0), 0.0012, 0.003], '#8a8478', { at: [-0.54 + s * 0.07, 0.7035, 0.345 + i * 0.019] });
  const books: [string, number][] = [['#b9584a', 0.036], ['#4f7f8c', 0.044], ['#d8a94f', 0.03], ['#6d8a5a', 0.04]];
  let y = 0.673;
  books.forEach(([c, h], i) => { k.box([0.17, h, 0.24], (p) => (p.x > -0.9 + 0.084 || Math.abs(p.z - 0.62) > 0.117 ? new THREE.Color('#efe7d2') : new THREE.Color(c)), { at: [-0.9, y + h / 2, 0.62], turn: [0, i * 7 - 9, 0] }); y += h + 0.001; });
  m.turned([[0, 0], [0.03, 0], [0.034, 0.1], [0.031, 0.1], [0.027, 0.006]], '#a9c0c2', { at: [-0.5, 0.673, 0.62] });
  m.turned([[0, 0], [0.065, 0], [0.065, 0.014], [0.01, 0.02]], '#3f5d63', { at: [-0.86, 0.673, 0.36] });
  m.pipe([[-0.86, 0.69, 0.36], [-0.89, 0.84, 0.36], [-0.86, 0.98, 0.38], [-0.77, 1.02, 0.4]], 0.007, '#5c6f72', 14);
  k.turned([[0.022, 0.06], [0.03, 0.05], [0.082, -0.03], [0.079, -0.03], [0.026, 0.045]], '#c86f4d', { at: [-0.76, 1.0, 0.4], turn: [0, 0, 18] });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 8), new THREE.MeshBasicMaterial({ color: '#ffe9b8' }));
  bulb.position.set(-0.752, 0.985, 0.4);
  // Things on the floor.
  k.turned([[0, 0], [0.1, 0], [0.13, 0.2], [0.125, 0.2], [0.095, 0.01]], '#4d86a8', { at: [1.95, 0, 2.3] });
  k.turned([[0, 0], [0.034, 0], [0.036, 0.02], [0.036, 0.13], [0.02, 0.165], [0.016, 0.17], [0.018, 0.19], [0, 0.192]], (p) => (p.y > 0.165 ? new THREE.Color('#3b7fb0') : new THREE.Color('#b8d3da')), { at: [0.36, 0, 0.3] });
  for (const [x, a] of [[0.72, 8], [0.84, -4]] as const) k.soft([0.085, 0.03, 0.24], 0.012, '#5d4032', { at: [x, 0.016, 2.34], turn: [0, a, 0] });
  k.sheet([0, 1].map((i) => Array.from({ length: 9 }, (_, j) => [-0.3 + j * 0.16, 0.006, 0.55 + i * 0.75] as P3)), (p) => (Math.floor((p.x + 5) * 12.5) % 2 ? new THREE.Color('#a4604e') : new THREE.Color('#c59a62')));

  const mat = placeMaterial(u, { grain: 0.09, side: THREE.DoubleSide });
  const walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.09 })), things = new THREE.Mesh(k.merge(), mat), metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.35, metalness: 0.45, grain: 0 }));
  for (const x of [walls, things, metal]) { x.castShadow = x !== walls; x.receiveShadow = true; x.frustumCulled = false; }
  room.add(walls);
  group.add(room, things, metal, bulb);
  // Light in the gap of the door.
  const gap = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 2), new THREE.MeshBasicMaterial({ color: '#e9b877', transparent: true, opacity: 0.85 }));
  gap.position.set((d0 + d1) / 2, 1, Z1 + 0.5); gap.rotation.y = Math.PI;
  const plan = board('পরীক্ষা: ২১ দিন বাকি', 0.5, 0.16, '#7d2f28', '#f0e7cf', u);
  plan.position.set(X0 + 0.02, 1.72, 0.18); plan.rotation.y = Math.PI / 2;
  room.add(gap, plan);

  // Ceiling fan.
  const fk = new Kit(high), fan = new THREE.Group();
  fk.turned([[0, 0.05], [0.07, 0.045], [0.09, 0], [0.07, -0.045], [0, -0.05]], '#cfc7ae');
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; fk.box([0.5, 0.008, 0.12], '#ddd5bd', { at: [Math.cos(a) * 0.33, 0, -Math.sin(a) * 0.33], turn: [7, i * 120, 0] }); }
  const blades = new THREE.Mesh(fk.merge(), placeMaterial(u, { grain: 0 })); blades.frustumCulled = false; blades.castShadow = true;
  const stem = new Kit(high).of('metal'); stem.rod([0, 0.05, 0], [0, 0.42, 0], 0.012, '#cfc7ae');
  const rod = new THREE.Mesh(stem.merge(), placeMaterial(u, { grain: 0 })); rod.frustumCulled = false;
  fan.position.set(0.7, H - 0.42, 0.9); fan.add(blades, rod); group.add(fan);

  // The regulator, larger than life so that it can be read, and the exam papers the wind picks up.
  const dial = new THREE.Group(), dk = new Kit(high), kk = new Kit(high), pk = new Kit(high);
  dk.soft([0.54, 0.54, 0.03], 0.05, (p) => mix('#e9e0c8', '#cdbf9f', smooth(0.05, 0.27, Math.hypot(p.x, p.y))));
  dk.turned([[0, 0.012], [0.115, 0.012], [0.115, 0.03], [0, 0.03]], '#8d8570', { turn: [90, 0, 0] });
  kk.turned([[0, 0.02], [0.09, 0.02], [0.084, 0.05], [0.07, 0.072], [0, 0.075]], '#4b4139', { turn: [90, 0, 0] });
  kk.box([0.02, 0.085, 0.012], '#f3ead0', { at: [0, 0.042, 0.08] });
  const plate = new THREE.Mesh(dk.merge(), placeMaterial(u, { grain: 0.05 })), knob = new THREE.Mesh(kk.merge(), placeMaterial(u, { grain: 0, roughness: 0.5 }));
  plate.castShadow = true; plate.frustumCulled = knob.frustumCulled = false;
  dial.position.set(...DIAL); dial.add(plate, knob);
  ['০', '১', '২', '৩', '৪', '৫'].forEach((n, i) => {
    const b = board(n, 0.075, 0.075, '#3d342b', ['#a9bccb', '#c6d0cf', '#efe6cb', '#efe6cb', '#eabf97', '#de8f70'][i]!, u), [x, y] = dialAt(i);
    b.position.set(x - DIAL[0], y - DIAL[1], 0.022); dial.add(b);
  });
  pk.box([0.15, 0.0015, 0.21], '#f4ecd6'); for (let i = 0; i < 7; i++) pk.box([0.11 - (i % 3 === 2 ? 0.04 : 0), 0.0022, 0.004], '#8f897c', { at: [0, 0, -0.075 + i * 0.024] });
  const leaf = pk.merge(), paper = placeMaterial(u, { grain: 0, side: THREE.DoubleSide }), loose = new THREE.Group();
  for (let i = 0; i < SHEETS; i++) { const p = new THREE.Mesh(leaf, paper); p.castShadow = true; loose.add(p); }
  dial.visible = loose.visible = false;
  room.add(dial); group.add(loose);

  // Night outside.
  const dome = sky(u, { top: '#14213d', low: '#46466a', glow: '#8a5f45', sun: new THREE.Vector3(-1, 0.02, 0.5), cloud: 0.35 });
  const town = city(u, { high, night: true, seed: 5, count: high ? 20 : 12, base: -9, at: (i, q) => { const row = i < 8 ? 0 : 1, a = -0.95 + ((i % 8) / 7) * 1.9 + q() * 0.1, d = row ? 26 + q() * 16 : 11 + q() * 4; return { x: -Math.cos(a) * d, z: 1.3 + Math.sin(a) * d, turn: a + (q() - 0.5) * 0.4, w: 4.5 + q() * 2.5, h: row ? 14 + q() * 8 : 8 + q() * 5 }; } });
  group.add(dome, town);
  let spin = 0, level = -1, dialled = false;
  return {
    group, hero: 'hero',
    cast: [
      { id: 'hero', who: 'rakib', at: [0, 0, 0], turn: 0, pose: 'write' },
      // The same person twice: first on his own bed, later close by. A lesson shows one of the two.
      { id: 'mate', who: 'tanvir', at: [1.66, 0, 0.62], turn: -90, pose: 'phone' },
      { id: 'near', who: 'tanvir', at: [0.7, 0, 0.04], turn: -14, pose: 'offerRight' },
    ],
    light: { sun: '#ffdfb0', sunAt: [-2.4, 2.9, 2.6], sunPower: 2.0, sky: '#8ea6d0', ground: '#4f4650', fill: 1.0 },
    shots: {
      wide: { target: [0.35, 0.98, 0.1], tall: [0.02, 0.92, 0.1], dir: [0.3, 0.2, 1], radius: 1.12, fov: 68 },
      desk: { target: [-0.28, 0.86, 0.22], dir: [0.42, 0.2, 1], radius: 0.56, fov: 40 },
      face: { target: [0, 1.15, 0.06], dir: [0.42, 0.02, 1], radius: 0.25, fov: 34 },
      chest: { target: [0, 0.92, 0.06], dir: [0.3, 0.05, 1], radius: 0.32, fov: 36 },
      door: { target: [0.62, 0.95, 1.5], dir: [-0.5, 0.2, -1], radius: 0.95, fov: 56 },
      pair: { target: [0.35, 0.92, 0.08], dir: [0.1, 0.1, 1], radius: 0.64, fov: 42 },
      mate: { target: [1.6, 1.0, 0.62], dir: [-1, 0.08, 0.28], radius: 0.4, fov: 42 },
      // The person, the regulator and the fan together; the regulator alone; and everything that can be touched.
      fan: { target: [0.35, 1.45, 0.1], tall: [0.35, 1.45, 0.1], dir: [0.12, -0.1, 1], radius: 1.2, fov: 66 },
      dial: { target: [DIAL[0], DIAL[1] - 0.02, DIAL[2]], dir: [-0.16, 0.02, 1], radius: 0.36, fov: 38 },
      steady: { target: [0.02, 1.12, 0.05], dir: [0.06, 0.12, 1], radius: 1.02, fov: 62 },
      back: { target: [0.2, 0.92, 0.2], dir: [1, 0.2, 0.42], radius: 0.8, fov: 50 },
      from: { target: [0.05, 0.95, 0.04], dir: [1, 0.2, 0.55], radius: 0.6, fov: 44 },
      feet: { target: [0.05, 0.3, 0.2], dir: [0.55, 0.62, 1], radius: 0.48, fov: 40 },
      window: { target: [X0, 1.45, 1.35], dir: [1, 0.02, -0.32], radius: 0.9, fov: 48 },
    },
    marks: { door: [0.97, 1.05, Z1 - 0.05], window: [X0 + 0.05, 1.5, 1.35], lamp: [-0.75, 0.96, 0.4], book: [-0.54, 0.72, 0.42], bottle: [0.36, 0.1, 0.3], fan: [0.7, H - 0.45, 0.9], net: [2.3, 1.9, -0.78], near: [0.7, 0.98, 0.12], feet: [0, 0.012, 0.42], lap: [0, 0.62, 0.28],
      glass: [-0.5, 0.78, 0.62], dial: [DIAL[0], DIAL[1], DIAL[2] + 0.08], 'dial-0': dialAt(0), 'dial-1': dialAt(1), 'dial-2': dialAt(2), 'dial-3': dialAt(3), 'dial-4': dialAt(4), 'dial-5': dialAt(5) },
    warp: (s) => (dialled ? [1, 1, 1] : [1 - 0.12 * s, 1 - 0.17 * s, 1 + 0.95 * s]),
    update(t, dt, moving, stretch, s, still) {
      const set = s.glow.find((g) => g.startsWith('dial-'));
      dialled = !!set; dial.visible = loose.visible = dialled;
      const goal = set ? Math.min(5, Number(set.slice(5)) + 2.2 * stretch) : 3;
      level = still || level < 0 || !set ? goal : level + (goal - level) * Math.min(1, dt * 1.4);
      if (moving) spin += dt * 2.5 * level;
      blades.rotation.y = spin;
      if (dialled) {
        knob.rotation.z = -turnOf(level);
        // Below four the papers lie on the floor and the bed; above it the wind has them.
        const lift = smooth(3.9, 4.9, level);
        loose.children.forEach((p, i) => {
          const a = spin * 0.16 + i * 2.4, wide = 0.42 + 0.05 * (i % 6), up = 1.35 + 0.075 * i + 0.05 * Math.sin(t * 1.7 + i);
          const x = -0.35 + 0.19 * i, z = 0.75 + 0.13 * ((i * 7) % 5);
          p.position.set(x + (0.7 + Math.cos(a) * wide - x) * lift, 0.012 + 0.002 * i + (up - 0.012) * lift, z + (0.9 + Math.sin(a) * wide - z) * lift);
          p.rotation.set(lift * (0.7 + 0.5 * Math.sin(t * 2.1 + i * 1.3)), i * 1.9 - a * lift, lift * 0.6 * Math.cos(t * 1.8 + i));
        });
      }
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      // Fear pulls the door away and lets the walls and the ceiling come closer.
      room.scale.fromArray(this.warp!(stretch));
      fan.position.y = (H - 0.42) * (dialled ? 1 : 1 - 0.17 * stretch);
      gap.position.z = Z1 + 0.5;
    },
  };
};
