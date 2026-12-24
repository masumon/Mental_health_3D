import * as THREE from 'three';
import { Kit, hut, mix, palm, placeMaterial, seeded, smooth, tree, grass, type P3, type PlaceUniforms } from '../kit';
import { isStanding } from '../poses';
import { chicken, type Chicken } from './hens';
import { fields, sky } from './outside';
import { radio } from './radio';
import { threads } from './threads';
import type { PlaceMaker } from './types';

const BAMBOO = '#b99c62',
  WOOD = '#7a5a3e',
  CLAY = '#a57455',
  MUD = '#b08b66';
const STOVE: P3 = [-0.66, 0, 0.66],
  GUARD: P3 = [1.18, 0, 0.98];

/** The yard of a tin house in a village near Manikganj: in the afternoon, and awake in the middle of the night. */
const yard =
  (night: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      r = seeded(33),
      k = new Kit(high),
      m = new Kit(high).of('metal');
    const bamboo = (a: P3, b: P3, q = 0.03) => {
      k.rod(a, b, q, BAMBOO, q * 0.92);
      const A = new THREE.Vector3(...a),
        B = new THREE.Vector3(...b),
        n = Math.floor(A.distanceTo(B) / 0.34);
      for (let i = 1; i < n; i++)
        k.rod(
          A.clone()
            .lerp(B, i / n)
            .toArray() as P3,
          A.clone()
            .lerp(B, i / n + 0.012)
            .toArray() as P3,
          q * 1.13,
          '#9a7e48',
        );
    };
    // Raised clay floor in front of the house: this is where people sit.
    const mud = (p: THREE.Vector3) =>
      mix(p.y < 0.13 ? '#8f6b4d' : MUD, '#c7a37b', 0.35 + 0.35 * Math.sin(p.x * 3.3 + p.z * 5) * Math.sin(p.x * 1.1));
    k.soft([5.6, 0.45, 1.4], 0.05, mud, { at: [0.3, 0.185, -0.53], of: 'mud' });
    k.soft([0.9, 0.2, 0.36], 0.04, mud, { at: [1.55, 0.09, 0.34], of: 'mud' });
    // Tin wall with a door and a window.
    const wall: P3[][] = [];
    for (let i = 0; i <= 6; i++)
      wall.push(Array.from({ length: 141 }, (_, j) => [-2.6 + j * 0.042, 0.4 + i * 0.37, -1.19 + (j % 2) * 0.026] as P3));
    k.sheet(
      wall,
      (p) => mix('#6f9794', '#8a6a4f', 0.62 * smooth(0.9, 0.38, p.y) * (0.5 + 0.5 * Math.sin(p.x * 7)) + 0.12 * Math.sin(p.x * 2.1)),
      { of: 'metal' },
    );
    const frame = (x: number, y: number, w: number, h: number, inside: string) => {
      k.box([w, h, 0.03], inside, { at: [x, y, -1.16] });
      for (const s of [-1, 1]) k.box([0.07, h + 0.12, 0.06], WOOD, { at: [x + (s * (w + 0.05)) / 2, y, -1.14] });
      k.box([w + 0.18, 0.07, 0.06], WOOD, { at: [x, y + h / 2 + 0.03, -1.14] });
    };
    frame(1.55, 1.25, 0.82, 1.7, night ? '#1d1a1c' : '#3a2c22');
    k.box([0.42, 1.68, 0.035], (p) => mix('#3f7780', '#2f5d66', 0.5 + 0.5 * Math.sin(p.y * 14)), {
      at: [2.1, 1.25, -0.98],
      turn: [0, 62, 0],
    });
    frame(-1.05, 1.42, 0.62, 0.66, night ? '#c98b45' : '#40322a');
    for (let i = 0; i < 5; i++) k.rod([-1.28 + i * 0.115, 1.1, -1.12], [-1.28 + i * 0.115, 1.74, -1.12], 0.009, '#4b4038');
    k.box([0.72, 0.05, 0.12], WOOD, { at: [-1.05, 1.06, -1.11] });
    // Roof over the clay floor.
    for (const x of [-2.2, 2.75]) bamboo([x, 0.3, 0.08], [x, 2.24, 0.1], 0.04);
    bamboo([-2.6, 2.25, 0.1], [3.2, 2.25, 0.1]);
    const roof: P3[][] = [];
    for (let i = 0; i <= 2; i++)
      roof.push(Array.from({ length: 151 }, (_, j) => [-2.8 + j * 0.0413, 2.76 - i * 0.29 + (j % 2) * 0.024, -1.45 + i * 1.02] as P3));
    k.sheet(roof, (p) => mix('#a4aaa7', '#a56a47', 0.6 * smooth(0.35, 0.8, 0.5 + 0.5 * Math.sin(p.x * 2.7 + 1) * Math.sin(p.z * 4.3))), {
      of: 'metal',
    });
    // What stands about: water pot, winnowing tray, a lantern, a basket.
    m.turned(
      [
        [0, 0],
        [0.1, 0.01],
        [0.17, 0.1],
        [0.165, 0.18],
        [0.09, 0.26],
        [0.06, 0.29],
        [0.09, 0.33],
      ],
      '#9aa19c',
      { at: [-1.62, 0.41, -0.3] },
    );
    k.turned(
      [
        [0, 0],
        [0.12, 0],
        [0.19, 0.16],
        [0.2, 0.17],
      ],
      (p) => mix('#b08f52', '#8d6f3c', 0.5 + 0.5 * Math.sin(p.y * 160)),
      { at: [-1.95, 0.41, -0.75] },
    );
    k.ring(0.24, 0.014, '#a98a57', { at: [0.55, 1.62, -1.12] }).add(
      new THREE.CircleGeometry(0.235, 24),
      (p) => mix('#cdb077', '#a98a57', 0.5 + 0.5 * Math.sin(p.x * 90) * Math.sin(p.y * 90)),
      { at: [0.55, 1.62, -1.125] },
    );
    // The stove: a clay mound with a mouth for wood, and the rice pot on it.
    const [sx, , sz] = STOVE;
    k.turned(
      [
        [0, 0],
        [0.3, 0],
        [0.31, 0.07],
        [0.27, 0.2],
        [0.2, 0.265],
        [0.155, 0.27],
        [0.14, 0.2],
      ],
      (p) => mix(CLAY, '#3b2a22', smooth(0.17, 0.27, p.y) * 0.8),
      { at: STOVE, of: 'mud' },
    );
    k.ball(0.115, '#1c1210', { at: [sx + 0.1, 0.1, sz + 0.225], scale: [1, 0.86, 0.62], turn: [0, 24, 0] });
    for (const [a, b, y] of [
      [0.02, 0.62, 0.05],
      [0.17, 0.66, 0.045],
      [0.1, 0.6, 0.085],
    ] as const)
      k.rod([sx + 0.07, y + 0.02, sz + 0.2], [sx + a + 0.16, y - 0.015, sz + b], 0.018, '#6b4d34', 0.014);
    for (let i = 0; i < 7; i++)
      k.rod(
        [sx - 0.62 + i * 0.05, 0.03 + (i % 3) * 0.04, sz + 0.12],
        [sx - 0.52 + i * 0.05, 0.035 + (i % 3) * 0.04, sz + 0.75],
        0.02,
        i % 2 ? '#7a5a3e' : '#8d6b4a',
      );
    m.turned(
      [
        [0, 0],
        [0.12, 0],
        [0.185, 0.05],
        [0.2, 0.12],
        [0.18, 0.19],
        [0.155, 0.215],
        [0.175, 0.235],
        [0.172, 0.24],
        [0.15, 0.22],
        [0.15, 0.19],
        [0, 0.185],
      ],
      (p) => mix('#a9b0ad', '#3d3733', smooth(0.42, 0.27, p.y)),
      { at: [sx, 0.262, sz] },
    );
    k.rod([sx + 0.05, 0.45, sz - 0.02], [sx + 0.31, 0.72, sz - 0.2], 0.011, '#8d6b45', 0.009);
    // Trodden earth, swept every morning.
    const soil: P3[][] = [];
    for (let i = 0; i <= 28; i++)
      soil.push(
        Array.from({ length: 31 }, (_, j) => {
          const x = -8 + j * 0.6,
            z = -6 + i * 0.6;
          return [x, -0.03 + 0.014 * Math.sin(x * 2.3) * Math.sin(z * 1.9), z] as P3;
        }).reverse(),
      );
    k.sheet(
      soil,
      (p) =>
        mix(Math.sin(p.x * 1.7 + p.z) > 0 ? '#b7966c' : '#ae8c63', '#6f7d3f', smooth(4.6, 7, Math.hypot(p.x - 1.2, (p.z - 1.4) * 0.95))),
      { of: 'earth' },
    );
    for (let i = 0; i < (high ? 170 : 70); i++) {
      const a = r() * 6.28,
        d = 4.8 + r() * 4,
        x = 1.2 + Math.cos(a) * d,
        z = 1.4 + Math.sin(a) * d;
      if (z < 0.4 && x > -3 && x < 3.4) continue;
      const h = 0.08 + r() * 0.17;
      grass(k, [x, -0.03, z], h * 1.15, r, '#6f8a42', '#86994b');
    }
    // Haystack round its pole, tube well, fence with an open gate.
    k.turned(
      [
        [1.15, 0],
        [1.3, 0.5],
        [1.2, 1.2],
        [0.75, 1.9],
        [0.12, 2.5],
        [0, 2.52],
      ],
      (p) => mix('#c9a75c', '#a8853f', 0.5 + 0.5 * Math.sin(p.y * 46 + Math.atan2(p.x - 5.6, p.z + 0.4) * 9)),
      { at: [5.6, -0.03, -0.4], of: 'straw' },
      28,
    );
    k.rod([5.6, 2.3, -0.4], [5.6, 3.1, -0.4], 0.035, WOOD);
    k.soft([1.1, 0.07, 0.9], 0.03, '#9f9a90', { at: [3.7, 0, 3.5], of: 'floor' });
    k.rod([3.7, 0, 3.5], [3.7, 0.62, 3.5], 0.055, '#4d7a63').turned(
      [
        [0, 0],
        [0.085, 0],
        [0.09, 0.2],
        [0.05, 0.24],
      ],
      '#4d7a63',
      { at: [3.7, 0.62, 3.5] },
    );
    k.pipe(
      [
        [3.7, 0.72, 3.5],
        [3.5, 0.72, 3.46],
        [3.44, 0.6, 3.45],
      ],
      0.032,
      '#4d7a63',
    ).pipe(
      [
        [3.7, 0.86, 3.5],
        [3.86, 0.96, 3.53],
        [4.12, 0.82, 3.6],
      ],
      0.02,
      '#3c5f4e',
    );
    for (let x = -5; x <= 8; x += 0.24) {
      if (x > 0.2 && x < 1.9) continue;
      k.rod([x, -0.03, 6.4], [x + 0.02, 0.95 + 0.1 * Math.sin(x * 9), 6.4], 0.016, (x * 10) % 3 > 1 ? '#a98a57' : '#b99a66');
    }
    for (const y of [0.35, 0.75]) {
      k.rod([-5, y, 6.42], [0.2, y, 6.42], 0.016, '#9a7e48');
      k.rod([1.9, y, 6.42], [8, y, 6.42], 0.016, '#9a7e48');
    }
    // Washing on a line.
    for (const z of [-1.4, 2.5]) bamboo([3.75, 0, z], [3.75, 1.75, z], 0.028);
    k.rod([3.75, 1.66, -1.4], [3.75, 1.66, 2.5], 0.006, '#ded3bb');
    const solid = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.1, side: THREE.DoubleSide })),
      metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.32, metalness: 0.35, grain: 0, side: THREE.DoubleSide }));
    const hang = [
      cloth(3.75, -1.2, 1.35, ['#b5626a', '#ecc98c'], high),
      cloth(3.75, 0.35, 0.8, ['#dcd6c4', '#7fa39a'], high),
      cloth(3.75, 1.35, 0.95, ['#4c6b8a', '#d9cfae'], high),
    ].map((g) => new THREE.Mesh(g, placeMaterial(u, { side: THREE.DoubleSide, grain: 0.03 })));
    for (const x of [solid, metal, ...hang]) {
      x.castShadow = x.receiveShadow = true;
      x.frustumCulled = false;
      group.add(x);
    }

    /* Beyond the fence */
    const far = new Kit(high);
    const at = (d0: number, d1: number): P3 => {
      let x = 0,
        z = 0;
      do {
        const a = r() * 6.283,
          d = d0 + (d1 - d0) * r();
        x = 1 + Math.cos(a) * d;
        z = 1 + Math.sin(a) * d;
      } while (Math.abs(x - 1) < 1.6 && z > 0);
      return [x, -0.05, z];
    };
    for (let i = 0; i < (high ? 13 : 8); i++) palm(far, at(9, 28), 5 + r() * 3.5, r);
    for (let i = 0; i < (high ? 18 : 10); i++) tree(far, at(8.5, 32), 3.4 + r() * 3, r);
    for (const p of [
      [4.7, -0.03, -2.6],
      [6.7, -0.03, 2.9],
      [-4.6, -0.03, 1.2],
      [-4.1, -0.03, 3.6],
    ] as P3[])
      banana(far, p, r);
    hut(far, [9.8, -0.03, -2.2], -75, '#a9b0ae', r);
    hut(far, [-8.4, -0.03, 4.5], 70, '#b0705a', r);
    hut(far, [6.8, -0.03, 11], 190, '#a9b0ae', r);
    const mat = placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }),
      base = mat.onBeforeCompile;
    const haze = night ? 'vec3(.055,.085,.14)' : 'vec3(.66,.46,.27)';
    mat.onBeforeCompile = (s, x) => {
      base.call(mat, s, x);
      s.fragmentShader = s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `outgoingLight = mix(outgoingLight, ${haze}, smoothstep(8., 55., vViewPosition.z) * .78);\n#include <opaque_fragment>`,
      );
    };
    mat.customProgramCacheKey = () => `place-far-yard-${night}`;
    const trees = new THREE.Mesh(far.merge(), mat);
    trees.frustumCulled = false;
    const dome = night
      ? sky(u, { top: '#0f1b36', low: '#34486a', glow: '#39507a', sun: new THREE.Vector3(0.45, 0.42, 1), cloud: 0.3 })
      : sky(u, { top: '#7ba0b0', low: '#f0c890', glow: '#ffa95c', sun: new THREE.Vector3(1, 0.3, 0.25), cloud: 0.9 });
    const land = fields(
      u,
      night
        ? { from: -75, to: 75, y: -0.07, near: '#24392f', far: '#2f4038', wet: '#4a6183', haze: '#33476a' }
        : { from: -75, to: 75, y: -0.07, near: '#6a8a38', far: '#9b9640', wet: '#dcae7c', haze: '#e3b581' },
    );
    group.add(trees, dome, land);
    if (night) group.add(stars(r), moon());

    /* Things that move */
    const fire = glow('#ff9a3c'),
      flame = [glow('#ffb347'), glow('#ff7a2e'), glow('#ffd98a')],
      steam = Array.from({ length: high ? 12 : 7 }, () => puff(u));
    fire.position.set(sx + 0.12, 0.12, sz + 0.34);
    if (!night) group.add(fire, ...flame, ...steam);
    const foam = froth(u);
    foam.position.set(sx, 0.262, sz);
    if (!night) group.add(foam);
    const birds: Chicken[] = night
      ? []
      : [chicken(u, 'hen', 1), chicken(u, 'rooster', 2), ...[3, 4, 5, 6].map((s) => chicken(u, 'chick', s))];
    const ground: [number, number, number][] = [
      [0.95, 1.12, 40],
      [2.5, 1.5, -120],
      [0.72, 1.3, 10],
      [1.15, 1.42, -60],
      [0.86, 1.52, 150],
      [1.35, 1.2, 100],
    ];
    birds.forEach((b, i) => {
      b.group.position.set(ground[i]![0], -0.02, ground[i]![1]);
      b.group.rotation.y = (ground[i]![2] * Math.PI) / 180;
      group.add(b.group);
    });
    const lamp = lantern(u),
      lampGlow = glow('#ffb765');
    if (night) {
      lamp.position.set(-0.42, 0.41, -0.12);
      lampGlow.position.set(-0.42, 0.56, -0.1);
      lampGlow.scale.setScalar(2.1);
      group.add(lamp, lampGlow);
    }
    const book = passbook(u),
      phone = new THREE.Mesh(
        new Kit(high)
          .soft([0.05, 0.016, 0.115], 0.006, '#2b3338')
          .box([0.036, 0.003, 0.035], '#7fa39a', { at: [0, 0.009, -0.03] })
          .box([0.036, 0.003, 0.05], '#59646a', { at: [0, 0.009, 0.025] })
          .merge(),
        placeMaterial(u, { grain: 0 }),
      );
    phone.position.set(-0.29, 0.42, 0.06);
    phone.rotation.y = 0.4;
    group.add(book, phone);
    const REST = new THREE.Vector3(0.29, 0.418, 0.04),
      LAP = new THREE.Vector3(0, 0.715, 0.315),
      HERS = new THREE.Vector3(0.6, 0.845, 0.335);
    book.position.copy(REST);
    // Her tea of the morning, red and sweet once, gone cold beside her with a skin on it.
    const mug = new THREE.Mesh(
      new Kit(high)
        .turned(
          [
            [0, 0],
            [0.034, 0],
            [0.038, 0.006],
            [0.0385, 0.078],
            [0.041, 0.082],
            [0.0375, 0.083],
            [0.0355, 0.076],
          ],
          (p) => (p.y > 0.0795 ? new THREE.Color('#2f2a33') : mix('#b3322c', '#c9473a', 0.5 + 0.5 * Math.sin(p.x * 160))),
          { of: 'metal' },
        )
        .add(
          new THREE.CircleGeometry(0.0365, 24).rotateX(-Math.PI / 2),
          (p) => mix('#7a4a2a', '#a9764a', smooth(0.012, 0.034, Math.hypot(p.x, p.z))),
          { at: [0, 0.062, 0] },
        )
        .pipe(
          [
            [-0.037, 0.066, 0],
            [-0.062, 0.062, 0],
            [-0.064, 0.03, 0],
            [-0.038, 0.02, 0],
          ],
          0.0048,
          '#a92e29',
          12,
        )
        .merge(),
      placeMaterial(u, { roughness: 0.42, grain: 0.03, side: THREE.DoubleSide }),
    );
    mug.position.set(-0.41, 0.41, 0.03);
    mug.rotation.y = -0.5;
    mug.castShadow = mug.receiveShadow = true;
    if (!night) group.add(mug);
    // Karim's afternoon: a radio that is well inside but stuck at its loudest, and a thick file of reports in place of the passbook.
    const set = radio(u, high),
      file = night ? null : reports(u);
    if (file) {
      set.group.position.set(-0.52, 0.41, -0.04);
      set.group.scale.setScalar(1.3);
      set.group.rotation.y = 0.32;
      file.position.copy(REST);
      group.add(set.group, file);
    }

    const knot = threads(
      [
        { mark: 'thread-money', color: '#e0503f', seed: 1.3, from: [0.29, 0.43, 0.04] },
        { color: '#c9bfae', seed: 7.7, from: [1.55, 0.5, -1.0] },
        { mark: 'thread-son', color: '#4a93d6', seed: 3.1, from: [-0.29, 0.43, 0.06] },
        { color: '#9aa7a4', seed: 9.2, from: [-0.62, 0.5, 0.6] },
        { mark: 'thread-illness', color: '#efab33', seed: 5.4, from: [0.0, 0.86, 0.17] },
        { color: '#b9a9b4', seed: 11.6, from: [2.6, 1.6, 0.6] },
        { color: '#d8cdb8', seed: 13.9, from: [-1.05, 1.1, -1.05] },
      ],
      new THREE.Vector3(0.0, 1.225, 0.045),
    );
    group.add(knot.group);

    // The watchman's things: a cane stool, a torch beam, one falling leaf.
    const stool = new THREE.Mesh(
      new Kit(high)
        .turned(
          [
            [0, 0],
            [0.17, 0],
            [0.18, 0.03],
            [0.125, 0.2],
            [0.17, 0.36],
            [0.18, 0.385],
            [0.16, 0.41],
            [0, 0.41],
          ],
          (p) => mix('#b9925a', '#8a6a3e', 0.5 + 0.5 * Math.sin(Math.atan2(p.x, p.z) * 14 + p.y * 40)),
          { of: 'straw' },
        )
        .merge(),
      placeMaterial(u, { grain: 0.05 }),
    );
    stool.castShadow = true;
    const beam = new THREE.Mesh(
      new THREE.ConeGeometry(0.2, 1, 24, 1, true).translate(0, -0.5, 0).rotateX(-Math.PI / 2),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: { uOn: { value: 0 } },
        vertexShader:
          'varying float vZ, vS; void main(){ vZ = position.z; vec4 e = modelViewMatrix * vec4(position, 1.); vS = abs(dot(normalize(normalMatrix * normal), normalize(e.xyz))); gl_Position = projectionMatrix * e; }',
        fragmentShader:
          'uniform float uOn; varying float vZ, vS; void main(){ gl_FragColor = vec4(vec3(1., .9, .66) * uOn * .34 * vS * (1. - vZ) * (1. - vZ * .3) * smoothstep(0., .06, vZ), 1.); }',
      }),
    );
    const leaf = new THREE.Mesh(
      new Kit(high)
        .sheet(
          [0, 0.25, 0.5, 0.75, 1].map((q) =>
            [-1, 0, 1].map(
              (s) => [s * 0.05 * Math.sin(Math.PI * Math.min(1, q * 0.94 + 0.06)), Math.abs(s) * 0.012, (q - 0.5) * 0.21] as P3,
            ),
          ),
          '#dcae4c',
        )
        .merge(),
      placeMaterial(u, { side: THREE.DoubleSide, grain: 0 }),
    );
    const calls = [0, 1, 2].map(
      () =>
        new THREE.Mesh(
          new THREE.TorusGeometry(1, 0.035, 8, 40, 1.5).rotateZ(-0.75),
          new THREE.MeshBasicMaterial({ color: '#ffe2a8', transparent: true, depthWrite: false }),
        ),
    );
    if (night) group.add(stool, beam, leaf, ...calls);
    let leafAt = -1,
      boil = 0,
      on = 0;
    const spot = new THREE.Vector3(),
      spin = new THREE.Euler();

    return {
      group,
      hero: 'hero',
      cast: night
        ? [
            { id: 'hero', who: 'rahima', at: [0, 0, 0], turn: 0, pose: 'awake' },
            { id: 'guard', who: 'pahara', at: GUARD, turn: -12, pose: 'guard' },
          ]
        : [
            { id: 'hero', who: 'rahima', at: [0, 0, 0], turn: 0, pose: 'stir' },
            { id: 'near', who: 'shiuli', at: [0.6, 0, 0], turn: -8, pose: 'toRight' },
            { id: 'by', who: 'karim', at: [1.42, 0, 0.72], turn: -104, pose: 'wonder' },
          ],
      light: night
        ? { sun: '#ffb877', sunAt: [-2.0, 1.25, 2.6], sunPower: 1.45, sky: '#5872c4', ground: '#3c3a52', fill: 0.72, air: 0.22 }
        : { sun: '#ffcf96', sunAt: [3.4, 2.4, 2.6], sunPower: 4.1, sky: '#c8d3d4', ground: '#a07c54', fill: 0.95 },
      shots: {
        wide: { target: [0.12, 0.78, 0.35], dir: [-0.5, 0.2, 1], radius: 1.12, fov: 48, tall: [-0.1, 0.8, 0.35] },
        yard: { target: [0.9, 0.7, 0.9], dir: [-1, 0.24, 0.12], radius: 1.35, fov: 54, tall: [0.4, 0.72, 0.7] },
        stove: { target: [-0.5, 0.55, 0.55], dir: [0.42, 0.5, 1], radius: 0.5, fov: 40 },
        face: { target: [0.02, 1.13, 0.06], dir: [0.42, 0.02, 1], radius: 0.25, fov: 34 },
        body: { target: [0.02, 0.96, 0.06], dir: [-0.42, 0.06, 1], radius: 0.4, fov: 38 },
        neck: { target: [0.0, 1.08, 0.0], dir: [-0.85, 0.12, 0.75], radius: 0.32, fov: 36 },
        book: { target: [0.02, 0.74, 0.26], dir: [0.3, 0.72, 1], radius: 0.28, fov: 38 },
        knot: { target: [0.02, 1.12, 0.05], dir: [0.14, 0.04, 1], radius: 0.52, fov: 40 },
        pair: { target: [0.3, 0.92, 0.05], dir: [-0.18, 0.08, 1], radius: 0.58, fov: 44 },
        three: { target: [0.62, 0.98, 0.3], dir: [-0.3, 0.1, 1], radius: 0.95, fov: 46, tall: [0.8, 0.98, 0.3] },
        near: { target: [0.6, 1.08, 0.06], dir: [-0.42, 0.03, 1], radius: 0.28, fov: 36 },
        by: { target: [1.36, 1.36, 0.7], dir: [-1, 0.02, 0.42], radius: 0.34, fov: 38 },
        out: { target: [2.6, 1.0, 1.6], dir: [-1, 0.14, -0.62], radius: 1.7, fov: 52 },
        hens: { target: [1.05, 0.22, 1.32], dir: [-0.4, 0.5, 1], radius: 0.5, fov: 44 },
        guard: { target: [1.36, 1.12, 1.05], dir: [-0.16, 0.02, 1], radius: 0.7, fov: 44 },
        watch: { target: [0.66, 0.98, 0.5], dir: [-0.24, 0.1, 1], radius: 1.05, fov: 48, tall: [0.72, 1.0, 0.5] },
        radio: { target: [-0.5, 0.55, 0], dir: [0.45, 0.3, 1], radius: 0.27, fov: 38 },
        file: { target: [0.1, 0.64, 0.16], dir: [0.3, 0.62, 1], radius: 0.36, fov: 40 },
        turn: { target: [0.46, 0.74, 0.08], dir: [0.14, 0.2, 1], radius: 1.16, fov: 58 },
        sky: { target: [1.1, 1.75, 3.1], dir: [-0.24, -0.16, -1], radius: 1.45, fov: 56 },
      },
      marks: {
        'hot-head': [0, 1.22, 0.1],
        'hot-neck': [0.0, 1.03, -0.03],
        'hot-belly': [0, 0.76, 0.16],
        'thread-money': [0.29, 0.45, 0.04],
        'thread-son': [-0.29, 0.45, 0.06],
        'thread-illness': [0, 0.9, 0.16],
        pot: [sx, 0.5, sz],
        book: [0, 0.75, 0.3],
        phone: [-0.29, 0.45, 0.06],
        leaf: [1.7, 1.4, 1.25],
        radio: [-0.5, 0.56, 0.02],
        file: [0.29, 0.47, 0.06],
        feet: [0, 0.012, 0.42],
        lap: [0, 0.62, 0.28],
        near: [0.6, 0.98, 0.1],
        door: [1.55, 1.1, -1.0],
      },
      update(t, dt, moving, stretch, s, still) {
        const k = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt));
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        const played = !night && s.glow.includes('radio'),
          told = played || (!night && s.glow.includes('file'));
        if (file) {
          set.group.visible = told;
          if (told) set.update(moving ? t : 1.3, stretch, played);
          file.visible = told;
          book.visible = !told;
          phone.visible = mug.visible = !told;
        }
        knot.update(t, told ? 0 : stretch, s.glow.find((g) => g.startsWith('thread-')) ?? null, k);
        hang.forEach((c, i) => {
          c.rotation.x = 0.012 * Math.sin(t * 0.9 + i);
        });
        const away = s.away,
          p = s.poses;
        const goal = p.hero === 'count' ? LAP : p.near === 'read' && !away.includes('near') ? HERS : REST;
        if (still) book.position.copy(goal);
        else book.position.lerp(goal, 1 - Math.exp(-dt * 5));
        const held = THREE.MathUtils.clamp((book.position.y - REST.y) / 0.28, 0, 1);
        book.rotation.set(0.62 * held, 0.5 * (1 - held), 0);
        if (file) {
          file.position.copy(book.position);
          file.position.y += 0.012;
          file.rotation.copy(book.rotation);
        }
        if (!night) {
          boil = k(boil, s.glow.includes('pot') ? 1 : 0, 1.6);
          foam.visible = boil > 0.02;
          (foam.userData.set as (b: number, t: number) => void)(boil, t);
          const f = 0.8 + 0.2 * Math.sin(t * 11) * Math.sin(t * 7.3),
            out = 1 - 0.55 * u.uDim.value;
          fire.scale.setScalar(0.44 + 0.06 * f);
          fire.material.opacity = 0.42 * f * out;
          flame.forEach((q, i) => {
            const w = Math.sin(t * (9 + i * 2.7) + i * 2);
            q.position.set(sx + 0.1 + (i - 1) * 0.045, 0.1 + 0.018 * w + i * 0.008, sz + 0.27);
            q.scale.set(0.085, 0.13 + 0.045 * w, 1);
            q.material.opacity = 0.95 * out;
          });
          steam.forEach((q, i) => {
            const c = (t * (0.24 + 0.16 * boil) + i / steam.length) % 1,
              w = Math.sin(t * 0.8 + i * 2.1);
            q.position.set(sx + 0.05 * w + c * 0.12, 0.5 + c * (0.52 + 0.2 * boil), sz + 0.03 * Math.cos(i * 1.7));
            q.scale.setScalar(0.1 + c * (0.24 + 0.14 * boil));
            q.material.opacity = Math.sin(Math.PI * c) * (0.2 + 0.32 * boil) * out;
          });
          birds.forEach((b) => b.update(moving ? t : 1.3));
        } else {
          const f = moving ? 0.94 + 0.06 * Math.sin(t * 6.1) * Math.sin(t * 3.7) : 1;
          lampGlow.material.opacity = 0.62 * f * (1 - 0.6 * u.uDim.value);
          const pose = p.guard ?? 'guard',
            here = !away.includes('guard') && s.inside < 0.5;
          stool.visible = !away.includes('guard');
          stool.position.set(GUARD[0], 0, k(stool.position.z || GUARD[2], isStanding(pose) ? GUARD[2] - 0.62 : GUARD[2], 6));
          const asked = s.glow.includes('leaf');
          if (!asked) leafAt = -1;
          else if (leafAt < 0) leafAt = t;
          const c = still || !moving ? 2 : t - leafAt,
            sway = Math.sin(c * 2.6);
          leaf.visible = asked;
          // It drops off the tree and the night wind keeps it up for a while.
          leaf.position.set(1.76 + 0.09 * sway, 1.42 + 0.1 * Math.sin(c * 1.7) + 0.7 * Math.exp(-c * 1.6), 1.22 + 0.05 * Math.cos(c * 1.9));
          leaf.rotation.copy(spin.set(0.9 + 0.6 * sway, 0.7 + 0.8 * Math.sin(c * 1.3), 0.5 * Math.cos(c * 2.6)));
          calls.forEach((c, i) => {
            const q = moving ? (t * 1.1 + i / 3) % 1 : (i + 0.6) / 3;
            c.visible = here && pose === 'whistle';
            c.position.set(GUARD[0] + 0.06, 1.45, GUARD[2] + 0.2);
            c.scale.setScalar(0.12 + 0.34 * q);
            (c.material as THREE.MeshBasicMaterial).opacity = 0.75 * (1 - q) * Math.min(1, q * 5);
          });
          on = k(on, here && pose === 'guard' ? 1 : 0, 5);
          (beam.material as THREE.ShaderMaterial).uniforms.uOn!.value = on;
          beam.visible = on > 0.01;
          if (asked) spot.copy(leaf.position);
          else spot.set(2.1 + 0.35 * Math.sin(t * 0.7), 0.35, 2.5);
          beam.scale.set(1.3, 1.3, asked ? 1.05 : 1.7);
        }
      },
      carry(torch) {
        const to = group.localToWorld(spot.clone());
        group.worldToLocal(beam.position.copy(torch).addScaledVector(to.clone().sub(torch).normalize(), 0.09));
        beam.lookAt(to);
        return to;
      },
    };
  };

function cloth(x: number, z: number, w: number, [a, b]: [string, string], high: boolean) {
  const rows: P3[][] = [],
    n = 16,
    k = new Kit(high),
    h = 0.62 + w * 0.32;
  for (let i = 0; i <= 8; i++)
    rows.push(
      Array.from({ length: n + 1 }, (_, j) => {
        const q = i / 8;
        return [
          x + 0.055 * q * Math.sin(j * 1.35 + z) + 0.03 * q * Math.sin(j * 0.5 + 1),
          1.67 - q * h - 0.02 * Math.sin((j / n) * Math.PI),
          z + (j / n) * w,
        ] as P3;
      }),
    );
  return k
    .sheet(rows, (p) => (p.y < 1.67 - h * 0.86 || p.y > 1.61 ? new THREE.Color(b) : mix(a, '#ffffff', 0.05 + 0.05 * Math.sin(p.z * 30))))
    .merge();
}
export function banana(k: Kit, at: P3, r: () => number) {
  for (let s = 0; s < 3; s++) {
    const h = 1.3 + r() * 0.9,
      x = at[0] + (r() - 0.5) * 1.1,
      z = at[2] + (r() - 0.5) * 1.1;
    k.rod([x, at[1], z], [x + 0.06, at[1] + h, z], 0.1, '#8c9a5a', 0.06);
    for (let i = 0; i < 7; i++) {
      const a = i * 0.93 + r(),
        L = 1.1 + r() * 0.5,
        dx = Math.cos(a),
        dz = Math.sin(a),
        rows: P3[][] = [];
      for (let j = 0; j <= 7; j++) {
        const t = j / 7,
          w = 0.24 * Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.09));
        rows.push(
          [-1, 0, 1].map(
            (q) =>
              [
                x + 0.06 + dx * L * t * 0.85 - dz * w * q,
                at[1] + h + 1.0 * t - 1.35 * t * t - Math.abs(q) * 0.06 * (1 + (j % 2)),
                z + dz * L * t * 0.85 + dx * w * q,
              ] as P3,
          ),
        );
      }
      k.sheet(rows, (p) => mix(i % 2 ? '#7a9a48' : '#5f8642', '#c3cc72', smooth(at[1] + h - 0.3, at[1] + h + 0.3, p.y) * 0.4));
    }
  }
}
const soft = (() => {
  let t: THREE.CanvasTexture | null = null;
  return () => {
    if (t) return t;
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d')!,
      q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    q.addColorStop(0, 'rgba(255,255,255,1)');
    q.addColorStop(0.4, 'rgba(255,255,255,.45)');
    q.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = q;
    g.fillRect(0, 0, 64, 64);
    return (t = new THREE.CanvasTexture(c));
  };
})();
const glow = (color: string) =>
  new THREE.Sprite(
    new THREE.SpriteMaterial({ map: soft(), color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
const puff = (_: PlaceUniforms) =>
  new THREE.Sprite(new THREE.SpriteMaterial({ map: soft(), color: '#f4ece0', transparent: true, depthWrite: false, opacity: 0 }));

/** Rice water that climbs over the rim and runs down the pot. */
function froth(u: PlaceUniforms) {
  const g = new THREE.Group(),
    mat = placeMaterial(u, { roughness: 0.7, grain: 0.02 }),
    ball = new THREE.SphereGeometry(1, 10, 7),
    N = 190,
    IN = 110,
    r = seeded(5);
  ball.setAttribute(
    'color',
    new THREE.BufferAttribute(
      new Float32Array(ball.attributes.position!.count * 3).map((_, i) => [0.78, 0.74, 0.66][i % 3]!),
      3,
    ),
  );
  const all = new THREE.InstancedMesh(ball, mat, N + 1),
    M = new THREE.Matrix4(),
    Q = new THREE.Quaternion(),
    P = new THREE.Vector3(),
    S = new THREE.Vector3();
  // Bubbles on top, and streaks of them that follow each other down the side.
  const spec = Array.from({ length: N }, (_, i) => {
    const streak = Math.floor((i - IN) / 8);
    return i < IN
      ? { a: r() * 6.28, d: 0.172 * Math.sqrt((i + 0.5) / IN), s: 0.011 + r() * 0.013, low: -1, w: r() * 6 }
      : {
          a: streak * 0.63 + (r() - 0.5) * 0.16,
          d: 0.176,
          s: 0.013 + r() * 0.012,
          low: (((i - IN) % 8) / 7) * (0.45 + 0.55 * Math.abs(Math.sin(streak * 2.4))),
          w: r() * 6,
        };
  });
  all.frustumCulled = false;
  all.castShadow = true;
  g.add(all);
  g.userData.set = (b: number, t: number) => {
    all.setMatrixAt(N, M.compose(P.set(0, 0.185, 0), Q, S.set(0.168, 0.012 + 0.075 * b, 0.168)));
    spec.forEach((p, i) => {
      const swell = b * (1 + 0.16 * Math.sin(t * 5 + p.w)),
        out = p.low < 0 ? 0 : Math.max(0, b * 1.25 - 0.25) * p.low * 0.2;
      const y = p.low < 0 ? 0.185 + (0.012 + 0.075 * b) * Math.sqrt(Math.max(0, 1 - (p.d / 0.176) ** 2)) : 0.238 - out,
        d = p.low < 0 ? p.d : p.d + 0.024 * Math.sin(Math.min(1, out * 8) * Math.PI * 0.55);
      all.setMatrixAt(
        i,
        M.compose(
          P.set(Math.sin(p.a) * d, y, Math.cos(p.a) * d),
          Q,
          S.set(p.s * swell, p.s * swell * (p.low < 0 ? 0.8 : 1.5), p.s * swell),
        ),
      );
    });
    all.instanceMatrix.needsUpdate = true;
  };
  return g;
}
/** The small book in which each instalment is ticked. */
function passbook(u: PlaceUniforms) {
  const k = new Kit(true);
  k.soft([0.225, 0.008, 0.16], 0.003, '#a83a34')
    .box([0.105, 0.006, 0.148], '#efe6cf', { at: [-0.055, 0.007, 0], turn: [0, 0, -4] })
    .box([0.105, 0.006, 0.148], '#efe6cf', { at: [0.055, 0.007, 0], turn: [0, 0, 4] });
  for (const x of [-0.055, 0.055]) {
    for (let i = 0; i < 7; i++) k.box([0.09, 0.001, 0.0016], '#7d8a99', { at: [x, 0.0128, -0.058 + i * 0.019] });
    k.box([0.0016, 0.001, 0.128], '#b5645c', { at: [x + 0.018, 0.0128, 0] });
  }
  for (let i = 0; i < 4; i++) k.box([0.014, 0.001, 0.004], '#2f5f8a', { at: [-0.022, 0.0134, -0.05 + i * 0.019], turn: [0, 30, 0] });
  const b = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.02, side: THREE.DoubleSide }));
  b.rotation.order = 'YXZ';
  b.castShadow = true;
  return b;
}
/** Years of test reports in one cardboard file, tied with a tape. */
function reports(u: PlaceUniforms) {
  const k = new Kit(true),
    r = seeded(9);
  k.soft([0.25, 0.006, 0.32], 0.002, '#7d9a86').soft([0.25, 0.006, 0.32], 0.002, '#8aa892', { at: [0, 0.058, 0], turn: [0, 1.5, 1.2] });
  for (let i = 0; i < 13; i++)
    k.box([0.22, 0.0022, 0.295], i % 3 ? '#f4ecd8' : '#e3ecef', {
      at: [(r() - 0.5) * 0.016, 0.007 + i * 0.0037, (r() - 0.5) * 0.02],
      turn: [0, (r() - 0.5) * 5, 0],
    });
  k.box([0.012, 0.064, 0.326], '#b5485a', { at: [0.05, 0.029, 0] }).box([0.09, 0.002, 0.05], '#f3ead6', {
    at: [-0.045, 0.0625, -0.09],
    turn: [0, 1.5, 1.2],
  });
  const f = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.04, side: THREE.DoubleSide }));
  f.rotation.order = 'YXZ';
  f.castShadow = f.receiveShadow = true;
  return f;
}
function lantern(u: PlaceUniforms) {
  const k = new Kit(true),
    g = new THREE.Group();
  k.turned(
    [
      [0, 0],
      [0.07, 0],
      [0.075, 0.03],
      [0.05, 0.05],
      [0.04, 0.06],
    ],
    '#7d4a34',
  ).turned(
    [
      [0.045, 0.19],
      [0.06, 0.2],
      [0.03, 0.24],
      [0, 0.245],
    ],
    '#7d4a34',
  );
  for (const s of [-1, 1])
    k.pipe(
      [
        [s * 0.06, 0.04, 0],
        [s * 0.075, 0.12, 0],
        [s * 0.055, 0.2, 0],
      ],
      0.005,
      '#5d3b2c',
      8,
    );
  k.pipe(
    [
      [-0.055, 0.21, 0],
      [-0.04, 0.3, 0],
      [0, 0.325, 0],
      [0.04, 0.3, 0],
      [0.055, 0.21, 0],
    ],
    0.0035,
    '#4b4038',
    14,
  );
  g.add(new THREE.Mesh(k.merge(), placeMaterial(u, { roughness: 0.4, grain: 0 })));
  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.046, 16, 12).scale(1, 1.5, 1), new THREE.MeshBasicMaterial({ color: '#ffcf86' }));
  glass.position.y = 0.125;
  g.add(glass);
  return g;
}
function stars(r: () => number) {
  const n = 420,
    p = new Float32Array(n * 3),
    v = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    v.set(r() - 0.5, r() * 0.7 + 0.06, r() - 0.5)
      .normalize()
      .multiplyScalar(66)
      .toArray(p, i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const s = new THREE.Points(
    g,
    new THREE.PointsMaterial({
      color: '#dfe8ff',
      size: 1.6,
      sizeAttenuation: false,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      fog: false,
    }),
  );
  s.renderOrder = -9;
  s.frustumCulled = false;
  return s;
}
function moon() {
  const g = new THREE.Group(),
    disc = new THREE.Mesh(
      new THREE.CircleGeometry(1.7, 40),
      new THREE.MeshBasicMaterial({ color: '#f3ecd6', fog: false, depthWrite: false }),
    ),
    h = glow('#9fb6e6');
  h.scale.setScalar(15);
  h.material.opacity = 0.5;
  g.add(h, disc);
  g.position.set(24, 23, 54);
  g.lookAt(0, 1, 0);
  disc.renderOrder = h.renderOrder = -8;
  return g;
}

export const uthan = yard(false);
export const raat = yard(true);
