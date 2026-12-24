import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, seeded, smooth, type P3 } from '../kit';
import { softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';

const W = 4.3,
  BACK = -3.4,
  FRONT = 4.6,
  H = 3.15;
/** The video man's lamp on its stand, and the largest circle it lights on the floor. */
const LAMP: P3 = [2.15, 2.42, 2.7],
  WIDE = 2.3,
  NARROW = 0.42;

/** A wedding tent in the evening: cloth, fairy lights, plates of sweets, and a circle of lamp light that gets smaller round the one who is asked the same thing by everybody.
 * `glow: ['nuri']` tells it by the plate instead: each question lays one more pebble on the food, all with the same mark on them, and `stretch` counts them. */
export const biye: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(62),
    shell = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal');
  const RED = '#b8343c',
    GOLD = '#e6b450',
    CREAM = '#f3e4c4';

  // A carpet laid on the ground, the cloth sky of the tent, and pleated cloth on three sides.
  shell.add(
    new THREE.PlaneGeometry(W * 2, FRONT - BACK, 40, 40).rotateX(-Math.PI / 2),
    (p) => {
      const e = Math.abs(p.x) > 3.5 || p.z > 4.1 || p.z < BACK + 0.4;
      return e
        ? mix(GOLD, '#c98f3e', 0.5 + 0.5 * Math.sin(p.x * 9 + p.z * 9))
        : mix('#8c2f35', '#a03c3f', 0.5 + 0.5 * Math.sin(p.x * 5) * Math.sin(p.z * 5));
    },
    { at: [0, 0, (BACK + FRONT) / 2], of: 'cloth' },
  );
  shell.add(new THREE.PlaneGeometry(40, 40, 4, 4).rotateX(-Math.PI / 2), '#4a4438', { at: [0, -0.03, 4], of: 'earth' });
  const roof: P3[][] = [];
  for (let i = 0; i <= 26; i++)
    roof.push(
      Array.from({ length: 53 }, (_, j) => {
        const x = -W + (j / 52) * W * 2,
          z = BACK + (i / 26) * (FRONT - BACK),
          sag = Math.abs(Math.sin((x / W) * Math.PI * 1.5)) * Math.abs(Math.sin(((z - BACK) / 2.67) * Math.PI));
        return [x, H + 0.55 - 0.13 * Math.abs(x) - 0.2 * sag, z] as P3;
      }),
    );
  shell.sheet(roof, (p) => {
    const q = Math.floor((p.x + 20) / 0.42) % 3;
    return new THREE.Color(q === 0 ? RED : q === 1 ? CREAM : GOLD).multiplyScalar(0.92);
  });
  const drape = (a: [number, number], b: [number, number], top: number, one: string, two: string) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.round(L * (high ? 26 : 15)),
      nx = -(b[1] - a[1]) / L,
      nz = (b[0] - a[0]) / L,
      rows: P3[][] = [];
    for (let i = 0; i <= 5; i++)
      rows.push(
        Array.from({ length: n + 1 }, (_, j) => {
          const q = j / n,
            d = 0.045 * Math.sin(q * L * 17) * (0.6 + 0.12 * i);
          return [a[0] + (b[0] - a[0]) * q + nx * d, top * (1 - i / 5), a[1] + (b[1] - a[1]) * q + nz * d] as P3;
        }),
      );
    shell.sheet(rows, (p) => {
      const q = (Math.abs(nx) > 0.5 ? p.z : p.x) + 20;
      return mix(one, two, smooth(0.35, 0.65, 0.5 + 0.5 * Math.sin(q * 3.6)));
    });
  };
  drape([-W, BACK], [W, BACK], H + 0.1, CREAM, '#e9c98c');
  drape([-W, FRONT], [-W, BACK], H, '#a93640', CREAM);
  drape([W, BACK], [W, FRONT], H, '#a93640', CREAM);
  // Bamboo posts wound with cloth, and scalloped edging along the top.
  for (const x of [-W + 0.12, W - 0.12])
    for (const z of [BACK + 0.12, -0.75, 1.95, FRONT - 0.1]) {
      k.rod([x, 0, z], [x, H + 0.05, z], 0.05, (p) =>
        Math.sin(p.y * 11 + Math.atan2(p.z - z, p.x - x)) > 0 ? new THREE.Color(RED) : new THREE.Color(GOLD),
      );
    }
  for (let i = 0; i < 20; i++) {
    const x = -W + 0.22 + i * 0.43;
    k.add(new THREE.CircleGeometry(0.21, 12, Math.PI, Math.PI), i % 2 ? RED : GOLD, { at: [x, H - 0.02, BACK + 0.09], of: 'cloth' });
  }

  // The bridal stage at the far end, empty just now: a red sofa, a round frame of flowers.
  k.box([3.4, 0.24, 1.25], '#7a2a30', { at: [0, 0.12, BACK + 0.85], of: 'cloth' })
    .soft([1.7, 0.3, 0.6], 0.09, '#c4404a', { at: [0, 0.44, BACK + 0.85] })
    .soft([1.7, 0.62, 0.17], 0.08, '#b2363f', { at: [0, 0.82, BACK + 0.57] });
  for (const s of [-1, 1]) k.soft([0.18, 0.46, 0.6], 0.07, GOLD, { at: [s * 0.9, 0.52, BACK + 0.85] });
  for (let i = 0; i < (high ? 120 : 64); i++) {
    const a = (i / (high ? 120 : 64)) * 6.283,
      d = 1.12 + (r() - 0.5) * 0.16;
    k.ball(0.055 + r() * 0.035, ['#f2a33a', '#f7e6da', '#d9485a', '#f4c64e', '#e9839a'][i % 5]!, {
      at: [Math.cos(a) * d, 1.42 + Math.sin(a) * d, BACK + 0.24 + r() * 0.05],
      scale: [1, 1, 0.6],
      of: 'leaf',
    });
  }
  for (let i = 0; i < 11; i++) {
    const x = -1.6 + i * 0.32;
    if (Math.abs(x) < 1.1) continue;
    for (let q = 0; q < 12; q++) k.ball(0.034, q % 3 ? '#f2a33a' : '#f7ecd8', { at: [x, H - 0.16 - q * 0.075, BACK + 0.16], of: 'leaf' });
  }

  // Chairs in white covers with a red sash, tables with cloth, plates and a jug.
  const chair = (x: number, z: number, turn: number) => {
    const a = (turn * Math.PI) / 180,
      at = (dx: number, y: number, dz: number): P3 => [x + Math.cos(a) * dx + Math.sin(a) * dz, y, z - Math.sin(a) * dx + Math.cos(a) * dz];
    k.soft([0.44, 0.44, 0.43], 0.035, '#efe9dc', { at: at(0, 0.23, 0), turn: [0, turn, 0] })
      .soft([0.43, 0.52, 0.07], 0.03, '#f4efe3', { at: at(0, 0.68, -0.2), turn: [-5, turn, 0] })
      .soft([0.45, 0.1, 0.085], 0.02, RED, { at: at(0, 0.66, -0.2), turn: [-5, turn, 0] });
  };
  const table = (x: number, z: number, q: number) => {
    k.turned(
      [
        [0, 0.76],
        [q, 0.76],
        [q + 0.012, 0.745],
        [q + 0.03, 0.4],
        [q + 0.06, 0.03],
        [q + 0.05, 0.02],
      ],
      (p) => mix('#f4ead4', '#e3d2ae', 0.5 + 0.5 * Math.sin(Math.atan2(p.z - z, p.x - x) * 16)),
      { at: [x, 0, z], of: 'cloth' },
      36,
    );
    for (let i = 0; i < 5; i++) {
      const a = i * 1.257 + 0.3,
        px = x + Math.cos(a) * q * 0.66,
        pz = z + Math.sin(a) * q * 0.66;
      k.turned(
        [
          [0, 0],
          [0.075, 0],
          [0.11, 0.014],
          [0.108, 0.018],
          [0, 0.007],
        ],
        '#f7f4ea',
        { at: [px, 0.764, pz] },
      );
      if (i % 2)
        k.ball(0.05, '#e9c56a', { at: [px, 0.775, pz], scale: [1, 0.5, 1] }).ball(0.022, '#8b4a2b', { at: [px + 0.03, 0.795, pz + 0.02] });
    }
    m.turned(
      [
        [0, 0],
        [0.055, 0],
        [0.07, 0.05],
        [0.06, 0.15],
        [0.035, 0.19],
        [0.042, 0.22],
      ],
      '#d4c79c',
      { at: [x, 0.764, z] },
    );
  };
  table(-2.75, -1.1, 0.62);
  for (const a of [20, 100, 170, 250])
    chair(-2.75 + 0.98 * Math.sin((a * Math.PI) / 180), -1.1 + 0.98 * Math.cos((a * Math.PI) / 180), a + 180);
  table(2.85, -1.35, 0.62);
  for (const a of [-20, -100, 175, 80])
    chair(2.85 + 0.98 * Math.sin((a * Math.PI) / 180), -1.35 + 0.98 * Math.cos((a * Math.PI) / 180), a + 180);
  chair(-3.35, 1.25, 80);
  chair(-3.35, 1.95, 86);
  chair(3.4, 0.9, -84);
  // A small side table right behind her with sweets, where a plate can be put down.
  table(0.62, -0.95, 0.34);
  for (let i = 0; i < 9; i++)
    k.ball(0.032, i % 2 ? '#f6efe0' : '#b5652f', {
      at: [0.56 + (i % 3) * 0.06, 0.8 + (i > 5 ? 0.03 : 0), -1.0 + Math.floor((i % 9) / 3) * 0.055],
    });

  // The lamp of the video man on a tripod. He himself has gone to eat.
  for (let i = 0; i < 3; i++) {
    const a = i * 2.094 + 0.4;
    m.rod([LAMP[0] + Math.sin(a) * 0.4, 0, LAMP[2] + Math.cos(a) * 0.4], [LAMP[0], 1.05, LAMP[2]], 0.012, '#4a4d50');
  }
  m.rod([LAMP[0], 0.9, LAMP[2]], [LAMP[0], LAMP[1] - 0.1, LAMP[2]], 0.014, '#5b5f62');
  const turnTo = (Math.atan2(-LAMP[0], -LAMP[2]) * 180) / Math.PI;
  m.box([0.3, 0.22, 0.1], '#33363a', { at: LAMP, turn: [32, turnTo, 0] });
  k.pipe(
    [
      [LAMP[0], LAMP[1] - 0.1, LAMP[2]],
      [LAMP[0] + 0.1, 1.2, LAMP[2] + 0.12],
      [LAMP[0] + 0.3, 0.02, LAMP[2] + 0.4],
      [LAMP[0] + 1.6, 0.02, LAMP[2] + 0.9],
    ],
    0.008,
    '#2c2c2e',
    26,
  );

  const cloth = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide })),
    things = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.32, metalness: 0.5, grain: 0 }));
  for (const x of [cloth, things, metal]) {
    x.castShadow = x !== cloth;
    x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
  }
  const sign = board('শুভ বিবাহ', 1.5, 0.36, '#fff0c8', '#a12f38', u);
  sign.position.set(0, H - 0.32, BACK + 0.2);
  group.add(sign);
  const dome = sky(u, { top: '#101a36', low: '#3a3558', glow: '#6b4a48', sun: new THREE.Vector3(0.3, 0.02, 1), cloud: 0.3 });
  group.add(dome);

  // Fairy lights in swinging strings, in two sets that breathe by turns.
  const spots: P3[] = [],
    wire = new Kit(high),
    string = (a: P3, b: P3, sag: number) => {
      const n = Math.round(Math.hypot(a[0] - b[0], a[2] - b[2]) * (high ? 7 : 4)),
        path: P3[] = [];
      for (let i = 0; i <= n; i++) {
        const q = i / n,
          p: P3 = [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q - sag * 4 * q * (1 - q), a[2] + (b[2] - a[2]) * q];
        path.push(p);
        spots.push(p);
      }
      wire.pipe(path, 0.003, '#3c3a30', n * 2);
    };
  for (const x of [-3.0, -1.0, 1.0]) string([x, H - 0.1, BACK + 0.14], [x + 2, H - 0.1, BACK + 0.14], 0.34);
  for (const s of [-1, 1])
    for (const z of [BACK + 0.2, -0.75, 1.95])
      string([s * (W - 0.14), H - 0.12, z], [s * (W - 0.14), H - 0.12, Math.min(FRONT - 0.1, z + 2.65)], 0.38);
  for (const z of [-1.7, 0.4, 2.4]) string([-W + 0.2, H - 0.05, z], [W - 0.2, H - 0.05, z], 0.22);
  const cable = new THREE.Mesh(wire.merge(), placeMaterial(u, { grain: 0 }));
  cable.frustumCulled = false;
  group.add(cable);
  const o = new THREE.Object3D(),
    sets = [0, 1].map((s) => {
      const mine = spots.filter((_, i) => i % 2 === s),
        q = new THREE.InstancedMesh(
          new THREE.SphereGeometry(0.017, 8, 6),
          new THREE.MeshBasicMaterial({ color: s ? '#ffd68a' : '#fff0c4' }),
          mine.length,
        );
      mine.forEach((p, i) => {
        o.position.set(p[0], p[1] - 0.02, p[2]);
        o.updateMatrix();
        q.setMatrixAt(i, o.matrix);
      });
      q.frustumCulled = false;
      group.add(q);
      return q;
    });
  const dots = softDot(),
    glowing = (at: P3, size: number, color: string) => {
      const q = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: dots, color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      q.position.set(...at);
      q.scale.setScalar(size);
      q.renderOrder = 6;
      group.add(q);
      return q;
    };
  const warm = (
      [
        [-2.6, 2.7, BACK + 0.4],
        [0, 2.4, BACK + 0.4],
        [2.6, 2.7, BACK + 0.4],
        [-3.9, 2.6, 0.6],
        [3.9, 2.6, 0.6],
      ] as P3[]
    ).map((at) => glowing(at, 2.1, '#ffb765')),
    flare = glowing([LAMP[0] - 0.08, LAMP[1] - 0.05, LAMP[2] - 0.1], 0.9, '#fff1d0');
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(0.26, 0.18),
    new THREE.MeshBasicMaterial({ color: '#fff6df', side: THREE.DoubleSide }),
  );
  glass.position.set(LAMP[0] - 0.036, LAMP[1] - 0.032, LAMP[2] - 0.045);
  glass.rotation.set(0.56, (turnTo * Math.PI) / 180, 0, 'YXZ');
  group.add(glass);

  // The circle: the place where she can still move. It closes with every question. Outside it the floor falls into shade.
  const ring = new THREE.Mesh(
    new THREE.PlaneGeometry(W * 2, FRONT - BACK).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uR: { value: WIDE }, uOn: { value: 0 }, uDimmed: { value: 1 } },
      vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform float uR, uOn, uDimmed; varying vec3 vP; void main(){ float d = length(vec2(vP.x, vP.z + ${((BACK + FRONT) / 2).toFixed(3)})), edge = smoothstep(uR - .1, uR + .16, d), line = exp(-pow((d - uR) / .05, 2.)), shade = edge * .62 * uOn; vec3 c = mix(vec3(1., .86, .58), vec3(.05, .03, .08), edge); float a = max(shade, max(line * .55, (1. - edge) * .16) * (.35 + .65 * uOn)) * uDimmed; gl_FragColor = vec4(mix(c, vec3(1., .84, .5), line), a); }`,
    }),
  );
  ring.position.set(0, 0.012, (BACK + FRONT) / 2);
  ring.renderOrder = 3;
  ring.frustumCulled = false;
  group.add(ring);
  // The light on its way from the lamp to that circle.
  const cone = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 1, 1, high ? 40 : 24, 1, true).translate(0, -0.5, 0),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { uOn: { value: 0 } },
      vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: 'uniform float uOn; varying vec2 vU; void main(){ gl_FragColor = vec4(1., .88, .64, uOn * .11 * pow(vU.y, 1.4)); }',
    }),
  );
  const down = new THREE.Vector3(-LAMP[0], -LAMP[1], -LAMP[2]),
    reach = down.length();
  cone.position.set(...LAMP);
  cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), down.clone().normalize());
  cone.renderOrder = 7;
  cone.frustumCulled = false;
  group.add(cone);

  // The plate in her hands: rice, a piece of meat, a sweet. She has not eaten.
  const plate = new THREE.Group(),
    pk = new Kit(high);
  pk.turned(
    [
      [0, 0],
      [0.08, 0],
      [0.115, 0.016],
      [0.113, 0.021],
      [0, 0.008],
    ],
    '#f8f5ec',
  )
    .ball(0.058, (p) => mix('#f1cf7c', '#e2b456', 0.5 + 0.5 * Math.sin(p.x * 210) * Math.sin(p.z * 190)), {
      at: [-0.018, 0.012, 0],
      scale: [1, 0.5, 0.95],
    })
    .ball(0.026, '#7c4326', { at: [0.05, 0.018, 0.02], scale: [1.3, 0.7, 1] })
    .ball(0.017, '#f7efe0', { at: [0.035, 0.018, -0.052] });
  plate.add(new THREE.Mesh(pk.merge(), placeMaterial(u, { grain: 0.03 })));
  plate.position.set(0.065, 0.925, 0.235);
  group.add(plate);
  // Seven pebbles, one for each time he was asked. The same question mark is chalked on every one.
  const pebbles = (
    [
      [-0.05, 0.04, 0.03],
      [0.03, 0.036, 0.05],
      [0.055, 0.044, -0.015],
      [0.0, 0.04, -0.055],
      [-0.062, 0.038, -0.03],
      [-0.008, 0.066, -0.004],
      [0.022, 0.087, 0.012],
    ] as P3[]
  ).map((at, i) => {
    const q = new Kit(high)
      .ball(
        0.027 + 0.004 * Math.sin(i * 2.1),
        (p) => mix('#7d8487', '#5c6266', 0.5 + 0.5 * Math.sin(p.x * 130 + i) * Math.sin(p.z * 110)),
        { scale: [1.12, 0.66, 0.9], of: 'plain' },
      )
      .pipe(
        [
          [-0.009, 0.0185, -0.009],
          [-0.004, 0.0205, -0.0145],
          [0.006, 0.0205, -0.013],
          [0.008, 0.021, -0.006],
          [0.001, 0.0225, 0.0],
          [0, 0.0215, 0.005],
        ],
        0.0019,
        '#f4f0e4',
        14,
      )
      .ball(0.0024, '#f4f0e4', { at: [0, 0.0205, 0.0105], of: 'plain' });
    const mesh = new THREE.Mesh(q.merge(), placeMaterial(u, { grain: 0.04 }));
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.rotation.y = 0.5 * Math.sin(i * 1.9);
    mesh.visible = false;
    plate.add(mesh);
    return { mesh, at, down: 0 };
  });
  // Petals that somebody has thrown for the couple still come down now and then.
  const n = high ? 26 : 14,
    petals = new THREE.InstancedMesh(
      new THREE.CircleGeometry(0.02, 6).scale(1, 0.65, 1),
      new THREE.MeshStandardMaterial({ color: '#e8586a', roughness: 0.9, side: THREE.DoubleSide }),
      n,
    ),
    falls = Array.from({ length: n }, () => ({
      x: (r() - 0.5) * 6,
      z: BACK + 0.6 + r() * 5.4,
      v: 0.05 + r() * 0.05,
      s: r() * 6.28,
      p: r(),
    }));
  petals.frustumCulled = false;
  group.add(petals);

  let size = WIDE;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'moyna', at: [0, 0, 0], turn: 0, pose: 'heed' },
      { id: 'near', who: 'nusrat', at: [-0.56, 0, 0.0], turn: 8, pose: 'hearLeft', look: { tint: { cloth: '#ff9ec4', scarf: '#ffa7b4' } } },
      { id: 'by', who: 'khala', at: [0.95, 0, 0.78], turn: 230, pose: 'wonder' },
      { id: 'two', who: 'shashuri', at: [-1.02, 0, 0.98], turn: 134, pose: 'standing' },
      { id: 'three', who: 'rahima', at: [1.62, 0, -0.05], turn: 268, pose: 'stand', extra: true },
    ],
    light: { sun: '#ffe2b2', sunAt: [2.6, 3.1, 3.0], sunPower: 2.7, sky: '#a99cc0', ground: '#6d463e', fill: 1.08, air: 0.6 },
    shots: {
      wide: { target: [0.05, 1.12, 0.35], dir: [-0.42, 0.26, 1], radius: 1.5, fov: 54, tall: [0, 1.15, 0.2] },
      front: { target: [0, 1.18, 0], dir: [0.06, 0.03, 1], radius: 1.0, fov: 46 },
      face: { target: [0, 1.44, 0.05], dir: [0.34, 0.01, 1], radius: 0.27, fov: 34 },
      circle: { target: [0, 0.42, 0.15], dir: [-0.3, 1, 1], radius: 1.15, fov: 50 },
      aunt: { target: [0.93, 1.38, 0.74], dir: [-0.32, 0.02, -1], radius: 0.3, fov: 40 },
      two: { target: [-1.0, 1.34, 0.94], dir: [0.55, 0.03, -1], radius: 0.3, fov: 40 },
      nuri: { target: [0.065, 0.97, 0.235], dir: [0.12, 0.95, 1], radius: 0.24, fov: 36 },
      pair: { target: [-0.27, 1.2, 0], dir: [0.1, 0.04, 1], radius: 0.74, fov: 42 },
      near: { target: [-0.56, 1.4, 0.03], dir: [0.5, 0.01, 1], radius: 0.27, fov: 36 },
      lights: { target: [0, 2.0, BACK], dir: [0.24, -0.06, 1], radius: 1.7, fov: 56 },
    },
    marks: { lamp: [LAMP[0] - 0.05, LAMP[1], LAMP[2] - 0.08], sweets: [0.62, 0.86, -0.95], plate: [0.06, 0.98, 0.24] },
    update(t, dt, moving, stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        dim = 1 - 0.85 * u.uDim.value,
        clock = moving ? t : 1;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      // The circle takes in the one who stands beside her, so there it can never be as small.
      const told = s.glow.includes('nuri'),
        tight = told ? 0 : stretch,
        room = s.away.includes('near') ? NARROW : 0.95;
      size = to(size, THREE.MathUtils.lerp(WIDE, room, smooth(0, 1, tight)), 1.5);
      const q = (ring.material as THREE.ShaderMaterial).uniforms;
      q.uR!.value = size + 0.012 * Math.sin(clock * 0.9);
      q.uOn!.value = smooth(0.05, 0.8, tight);
      q.uDimmed!.value = dim;
      cone.scale.set(size, reach, size);
      (cone.material as THREE.ShaderMaterial).uniforms.uOn!.value = (0.35 + 0.65 * smooth(0.1, 0.9, tight)) * dim;
      flare.material.opacity = (0.55 + 0.03 * Math.sin(clock * 1.7)) * dim;
      (glass.material as THREE.MeshBasicMaterial).color.set('#fff6df').multiplyScalar(dim);
      sets.forEach((x, i) =>
        (x.material as THREE.MeshBasicMaterial).color
          .set(i ? '#ffd68a' : '#fff0c4')
          .multiplyScalar((0.72 + 0.28 * Math.sin(clock * 0.8 + i * Math.PI)) * (1 - 0.35 * stretch) * dim),
      );
      warm.forEach((w, i) => {
        w.material.opacity = (0.2 + 0.035 * Math.sin(clock * 0.6 + i * 1.3)) * (1 - 0.4 * stretch) * dim;
      });
      plate.visible = (s.poses.hero ?? 'heed') === 'heed';
      // A pebble drops when it is asked and is lifted off when someone asks something else.
      pebbles.forEach((p, i) => {
        p.down = to(p.down, told && stretch * pebbles.length > i + 0.5 ? 1 : 0, 3.4);
        p.mesh.visible = p.down > 0.02;
        p.mesh.position.set(p.at[0], p.at[1] + 0.26 * (1 - p.down) ** 2, p.at[2]);
      });
      falls.forEach((p, i) => {
        const c = (p.p + clock * p.v) % 1;
        o.position.set(p.x + 0.16 * Math.sin(clock * 0.7 + p.s), (H - 0.3) * (1 - c) + 0.01, p.z + 0.1 * Math.cos(clock * 0.6 + p.s));
        o.rotation.set(clock * 0.9 + p.s, p.s, clock * 0.7);
        o.scale.setScalar(smooth(0, 0.05, c) * smooth(1, 0.93, c) + 0.001);
        o.updateMatrix();
        petals.setMatrixAt(i, o.matrix);
      });
      petals.instanceMatrix.needsUpdate = true;
    },
  };
};
