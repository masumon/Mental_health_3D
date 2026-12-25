import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, seeded, tree, type P3 } from '../kit';
import { city as town } from './city';
import { sky } from './outside';
import type { PlaceMaker } from './types';

const BACK = -1.2,
  SIDE = 2.25,
  HIGH = 2.72,
  WOOD = '#7b5a3c',
  SHELF = [0.5, 0.98, 1.44, 1.88] as const;
/** The five things that stand in the stream, one behind the other from bank to bank, so that a finger finds each. */
const STONES = { truth: [-0.84, 0.76], money: [-0.42, 1.1], lure: [0, 0.76], debts: [0.42, 1.1], counsel: [0.84, 0.76] } as const;
type Stone = keyof typeof STONES;
const STONE_IDS = Object.keys(STONES) as Stone[];
/** Where the middle of the stream lies at x, and how it swells a little on its way. */
const bed = (x: number) => 0.93 + 0.1 * Math.sin(x * 1.3 + 0.4);

/** A sheet of water that runs over a floor from right to left. Its light comes from the lamp above and is made here, not taken from the scene. */
function stream(high: boolean) {
  const nx = high ? 96 : 48,
    nz = 8,
    W = 6.2,
    at: number[] = [],
    uv: number[] = [],
    index: number[] = [];
  for (let i = 0; i <= nx; i++)
    for (let j = 0; j <= nz; j++) {
      const x = W * (0.5 - i / nx),
        q = j / nz;
      at.push(x, 0, bed(x) + (q - 0.5) * (0.78 + 0.08 * Math.sin(x * 2.1)));
      uv.push(i / nx, q);
    }
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < nz; j++) {
      const a = i * (nz + 1) + j,
        b = a + nz + 1;
      index.push(a, a + 1, b, b, a + 1, b + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  const m = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uT: { value: 0 },
      uFlow: { value: 0 },
      uWarm: { value: new THREE.Color('#ffd9a0') },
      uDeep: { value: new THREE.Color('#20343c') },
    },
    vertexShader: `uniform float uT, uFlow; varying vec2 vUv; varying vec3 vP;
      void main() { vUv = uv; vec3 p = position; p.y += .006 * uFlow * (sin(p.x * 9. + uT * 5.2) + .6 * sin(p.z * 17. - p.x * 6. + uT * 4.1)); vP = p; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
    fragmentShader: `uniform float uT, uFlow; uniform vec3 uWarm, uDeep; varying vec2 vUv; varying vec3 vP;
      float h(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
      void main() {
        float run = uT * .85, a = n(vec2(vP.x * 5. + run * 5., vP.z * 13.)), b = n(vec2(vP.x * 13. + run * 11., vP.z * 27. + 4.));
        // The water draws in from both banks as it falls, and its edge is never a straight line.
        float bank = abs(vUv.y - .5) * 2., edge = smoothstep(uFlow, uFlow - .22, bank + .13 * (a - .5));
        float line = smoothstep(.58, .8, a * .62 + b * .38), foam = smoothstep(.3, .02, abs(bank - uFlow + .12)) * smoothstep(.45, .75, b);
        vec3 c = mix(uDeep, uWarm * .55, .22 + .3 * a) + uWarm * (.55 * line + .3 * foam);
        float ends = smoothstep(0., .06, vUv.x) * smoothstep(1., .94, vUv.x);
        gl_FragColor = vec4(c, edge * ends * (.62 + .3 * line + .2 * foam) * smoothstep(0., .1, uFlow));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.position.y = 0.022;
  mesh.frustumCulled = false;
  mesh.visible = false;
  mesh.renderOrder = 2;
  return { mesh, u: m.uniforms };
}

/**
 * A village grocer's shop after closing time, or open again in the morning. When his mind returns to what he lost,
 * a stream runs over the floor before his feet: a paper note drifts away on it, he sends others after it, now and
 * then one comes back shining, and behind him the shelves grow empty. What he plays on is never here: a telephone
 * lies on its face with some light under it, and that is all that is ever seen of it. On the day of the instalment
 * the shutters shake from outside.
 */
const shop =
  (day: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      r = seeded(57),
      k = new Kit(high),
      m = new Kit(high).of('metal');

    /* The room: a cement floor, limewashed walls, shelves of planks along the back and the left. */
    k.box([4.7, 0.1, 4.4], (p) => mix('#a49a8a', '#837869', 0.5 + 0.5 * Math.sin(p.x * 2.9 + 1) * Math.sin(p.z * 3.3)), {
      at: [0, -0.05, 0.95],
      of: 'floor',
    });
    k.box([4.7, HIGH, 0.12], (p) => mix('#8fb0a2', '#6d9184', p.y < 0.9 ? 0.6 : 0.1 + 0.1 * Math.sin(p.x * 3)), {
      at: [0, HIGH / 2, BACK - 0.06],
      of: 'plaster',
    });
    k.box([0.12, HIGH, 4.4], (p) => mix('#8fb0a2', '#6d9184', p.y < 0.9 ? 0.6 : 0.12), {
      at: [-SIDE - 0.06, HIGH / 2, 0.95],
      of: 'plaster',
    });
    k.box([4.7, 0.1, 4.4], '#8d7a60', { at: [0, HIGH + 0.05, 0.95], of: 'wood' });
    for (let i = 0; i < 6; i++) k.box([0.09, 0.12, 4.3], '#6e5238', { at: [-2 + i * 0.8, HIGH - 0.06, 0.95] });
    for (const y of SHELF) {
      k.box([3.3, 0.028, 0.3], (p) => mix(WOOD, '#97734f', 0.5 + 0.5 * Math.sin(p.x * 31 + p.z * 9)), { at: [-0.35, y, BACK + 0.16] });
      k.box([0.3, 0.028, 1.5], (p) => mix(WOOD, '#97734f', 0.5 + 0.5 * Math.sin(p.z * 31)), { at: [-SIDE + 0.16, y, 0.0] });
    }
    for (const x of [-2.0, -0.9, 0.2, 1.3]) k.box([0.035, 1.98, 0.28], '#6b4e34', { at: [x, 1.0, BACK + 0.16] });
    // The front to the lane is on the right: a frame, and iron shutters that roll up.
    k.box([0.14, HIGH, 0.5], '#8fb0a2', { at: [SIDE + 0.06, HIGH / 2, BACK + 0.25], of: 'plaster' }).box([0.14, 0.42, 4.4], '#8fb0a2', {
      at: [SIDE + 0.06, HIGH - 0.21, 0.95],
      of: 'plaster',
    });
    const drop = day ? 0.34 : 2.3,
      iron = new Kit(high).of('metal');
    for (let i = 0; i < Math.round(drop / 0.085); i++)
      iron.box([0.03 + 0.012 * (i % 2), 0.08, 3.9], (p) => mix('#7d8f94', '#a06a4b', 0.18 * (1 + Math.sin(p.z * 5 + i))), {
        at: [SIDE + 0.03, 2.27 - i * 0.085, 1.2],
      });
    m.turned(
      [
        [0, 0],
        [0.14, 0],
        [0.14, 3.9],
        [0, 3.9],
      ],
      '#6d7f84',
      { at: [SIDE - 0.04, 2.42, -0.75], turn: [90, 0, 0] },
    );

    /* What always stays: his stool, a low counter with a pair of scales, sacks of rice, a broom, the lamp's wire. */
    k.turned(
      [
        [0, 0.36],
        [0.2, 0.36],
        [0.21, 0.38],
        [0.2, 0.4],
        [0, 0.4],
      ],
      '#8c6844',
      { at: [0, 0, 0] },
    );
    for (let i = 0; i < 4; i++)
      k.rod(
        [Math.cos(i * 1.57 + 0.78) * 0.12, 0.37, Math.sin(i * 1.57 + 0.78) * 0.12],
        [Math.cos(i * 1.57 + 0.78) * 0.19, 0, Math.sin(i * 1.57 + 0.78) * 0.19],
        0.018,
        WOOD,
      );
    k.soft([0.42, 0.38, 0.4], 0.09, (p) => mix('#d9cba6', '#c1ad82', 0.5 + 0.5 * Math.sin(p.x * 60) * Math.sin(p.y * 60)), {
      at: [0.72, 0.19, -0.02],
    });
    k.box([0.62, 0.5, 0.44], (p) => mix(WOOD, '#9a7650', 0.5 + 0.5 * Math.sin(p.y * 38 + p.x * 3)), { at: [-0.78, 0.25, -0.06] }).box(
      [0.7, 0.03, 0.5],
      '#93704c',
      { at: [-0.78, 0.515, -0.06] },
    );
    const sack = (g: Kit, at: P3, turn: number, c = '#d8caa6') =>
      g
        .soft([0.5, 0.26, 0.36], 0.11, (p) => mix(c, '#b7a47b', 0.35 + 0.35 * Math.sin(p.x * 55) * Math.sin(p.z * 55)), {
          at,
          turn: [0, turn, 0],
        })
        .pipe(
          [
            [at[0] - 0.1, at[1] + 0.13, at[2]],
            [at[0], at[1] + 0.15, at[2] + 0.02],
            [at[0] + 0.1, at[1] + 0.13, at[2]],
          ],
          0.006,
          '#7d6640',
          6,
        );
    sack(k, [1.68, 0.13, -0.82], 6);
    sack(k, [1.72, 0.38, -0.84], -8);
    sack(k, [1.16, 0.13, -0.86], -4, '#cbb88e');
    k.rod([1.98, 0.02, -0.4], [2.12, 1.05, -0.62], 0.012, '#a98d58').turned(
      [
        [0.03, 0],
        [0.09, -0.02],
        [0.13, -0.3],
        [0.0, -0.3],
      ],
      '#b89a58',
      { at: [1.99, 0.3, -0.41] },
    );
    // Scales: a pillar, a beam, two brass pans, and a few iron weights.
    const px = -0.78,
      py = 0.53,
      pz = -0.16;
    m.turned(
      [
        [0, 0],
        [0.07, 0],
        [0.07, 0.015],
        [0.014, 0.03],
        [0.012, 0.34],
        [0, 0.36],
      ],
      '#b08a45',
      { at: [px, py, pz] },
    ).rod([px - 0.2, py + 0.33, pz], [px + 0.2, py + 0.33, pz], 0.008, '#b08a45');
    for (const s of [-1, 1]) {
      const x = px + s * 0.2;
      for (let i = 0; i < 3; i++)
        m.rod([x, py + 0.33, pz], [x + 0.075 * Math.cos(i * 2.09), py + 0.12, pz + 0.075 * Math.sin(i * 2.09)], 0.0022, '#c7b98f');
      m.turned(
        [
          [0, 0],
          [0.05, 0.004],
          [0.085, 0.022],
          [0.08, 0.024],
          [0, 0.008],
        ],
        '#c69c4e',
        { at: [x, py + 0.1, pz] },
      );
    }
    for (let i = 0; i < 3; i++)
      m.turned(
        [
          [0, 0],
          [0.024 - i * 0.004, 0],
          [0.024 - i * 0.004, 0.03],
          [0.008, 0.036],
          [0.01, 0.046],
          [0, 0.047],
        ],
        '#4b4d4e',
        { at: [px + 0.2 + i * 0.055, py, pz + 0.16] },
      );
    k.rod([0.32, HIGH, 0.42], [0.32, 2.14, 0.42], 0.005, '#2f2d2b').turned(
      [
        [0.012, 0],
        [0.03, 0],
        [0.03, 0.06],
        [0.012, 0.07],
      ],
      '#3a3733',
      { at: [0.32, 2.08, 0.42] },
    );

    /* What he sells, in five loads mixed over all the shelves, so that they thin out everywhere at once. */
    const loads = Array.from({ length: 5 }, () => new Kit(high)),
      tins = ['#c1553f', '#3f7f77', '#d9a441', '#4f74a0', '#8a5a7d', '#e3d3a6', '#6d8f4c'];
    const goods = (at: (q: number) => P3, n: number, row: number) => {
      for (let i = 0; i < n; i++) {
        const g = loads[(i * 3 + row * 2 + ((r() * 2) | 0)) % 5]!,
          [x, y, z] = at((i + 0.5) / n),
          c = tins[(i + row * 3 + ((r() * 3) | 0)) % tins.length]!,
          h = 0.13 + r() * 0.12,
          kind = (i + row) % 4;
        if (kind === 0)
          g.turned(
            [
              [0, 0],
              [0.045, 0],
              [0.047, h],
              [0.04, h + 0.01],
              [0, h + 0.012],
            ],
            (p) => (p.y > h * 0.25 && p.y < h * 0.72 ? new THREE.Color('#efe6cc') : new THREE.Color(c)),
            { at: [x, y, z] },
            12,
          );
        else if (kind === 1)
          g.soft([0.085, h, 0.06], 0.008, (p) => mix(c, '#f4ead0', Math.abs(p.y - y - h * 0.55) < 0.025 ? 0.8 : 0), {
            at: [x, y + h / 2, z],
          });
        else if (kind === 2)
          g.turned(
            [
              [0, 0],
              [0.032, 0],
              [0.034, h * 0.7],
              [0.012, h * 0.92],
              [0.013, h + 0.03],
              [0, h + 0.032],
            ],
            (p) => mix(c, '#5d3a24', p.y > h * 0.9 ? 0.7 : 0.1),
            { at: [x, y, z] },
            12,
          );
        else
          for (let j = 0; j < 3; j++)
            g.soft([0.09, 0.042, 0.075], 0.006, j % 2 ? c : tins[(i + j) % tins.length]!, { at: [x, y + 0.022 + j * 0.044, z] });
      }
    };
    SHELF.forEach((y, row) => {
      goods((q) => [-1.94 + 3.16 * q, y + 0.015, BACK + 0.17 + 0.03 * Math.sin(q * 40)], high ? 25 : 18, row);
      goods((q) => [-SIDE + 0.17, y + 0.015, -0.62 + 1.28 * q], high ? 10 : 7, row + 1);
    });
    // Small packets hang in strings from the edge of the top shelf.
    for (let c = 0; c < 7; c++)
      for (let i = 0; i < 5; i++)
        loads[(c + i) % 5]!.box([0.07, 0.08, 0.012], tins[(c + 2 * i) % 7]!, {
          at: [0.36 + c * 0.13, 1.8 - i * 0.092, BACK + 0.34],
          turn: [0, ((c * 13 + i * 7) % 24) - 12, 0],
        });
    const stock = loads.map((g) => {
      const x = new THREE.Mesh(g.merge(), placeMaterial(u, { grain: 0.03, roughness: 0.6, transparent: true }));
      x.castShadow = x.receiveShadow = true;
      x.frustumCulled = false;
      group.add(x);
      return { x, now: 1 };
    });

    const solid = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.08, side: THREE.DoubleSide })),
      metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.34, metalness: 0.4, grain: 0, side: THREE.DoubleSide }));
    const shutter = new THREE.Mesh(
      iron.merge(),
      placeMaterial(u, { roughness: 0.45, metalness: 0.35, grain: 0.02, side: THREE.DoubleSide }),
    );
    for (const x of [solid, metal, shutter]) {
      x.castShadow = x.receiveShadow = true;
      x.frustumCulled = false;
      group.add(x);
    }
    const name = board('বাবুল স্টোর', 1.2, 0.22, '#f3ead0', '#7a3a2c', u);
    name.position.set(-0.35, 2.3, BACK + 0.02);
    group.add(name);

    /* The lane outside, seen past the shutters when they are up. */
    const lane = new Kit(high);
    lane.box([14, 0.06, 40], (p) => mix('#a78c67', '#8c7352', 0.5 + 0.5 * Math.sin(p.x * 1.4) * Math.sin(p.z * 0.9)), {
      at: [9.6, -0.14, 0],
      of: 'earth',
    });
    for (const [x, z, h] of [
      [6.2, -3.8, 3.6],
      [7.6, 2.9, 4.1],
      [5.6, 6.2, 3.4],
    ] as const)
      tree(lane, [x, -0.1, z], h, r);
    const out = new THREE.Mesh(lane.merge(), placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }));
    out.frustumCulled = false;
    const dome = day
      ? sky(u, { top: '#7fb0c9', low: '#f0dcb0', glow: '#ffd08a', sun: new THREE.Vector3(1, 0.4, 0.45), cloud: 0.7 })
      : sky(u, { top: '#0f1a34', low: '#2f3c5c', glow: '#4f5c80', sun: new THREE.Vector3(1, 0.1, 0.2), cloud: 0.3 });
    const homes = town(u, {
      high,
      night: !day,
      seed: 12,
      count: high ? 12 : 7,
      base: -0.2,
      at: (i, q) => ({ x: 13 + q() * 12, z: -16 + i * 3 + q() * 2, turn: (q() - 0.5) * 0.4, w: 4 + q() * 2, h: 4 + q() * 5 }),
    });
    group.add(out, dome, homes);

    /* Lamp and telephone: soft light only. */
    const soft = (r0: number, color: string, at: P3, flat = false) => {
      const x = new THREE.Mesh(
        new THREE.PlaneGeometry(r0, r0),
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms: { uC: { value: new THREE.Color(color) }, uO: { value: 0 } },
          vertexShader:
            'varying vec2 v; void main(){ v = uv - .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
          fragmentShader:
            'uniform vec3 uC; uniform float uO; varying vec2 v; void main(){ float d = smoothstep(.5, 0., length(v)); gl_FragColor = vec4(uC, d * d * uO); }',
        }),
      );
      x.position.set(...at);
      if (flat) x.rotation.x = -Math.PI / 2;
      x.renderOrder = 6;
      group.add(x);
      return (x.material as THREE.ShaderMaterial).uniforms.uO!;
    };
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.036, 16, 12),
      new THREE.MeshBasicMaterial({ color: day ? '#cfccbe' : '#fff0c8' }),
    );
    bulb.position.set(0.32, 2.05, 0.42);
    group.add(bulb);
    const lamp = soft(1.1, '#ffcf82', [0.32, 2.05, 0.47]),
      leak = soft(0.62, '#9fc4ff', [-0.62, 0.54, 0.08], true),
      under = soft(1.5, '#ffb36b', [SIDE - 0.35, 0.03, 1.2], true);
    const lay = (g: Kit) => {
      const x = new THREE.Mesh(g.merge(), placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide }));
      x.castShadow = true;
      group.add(x);
      return x;
    };
    const handset = (g: Kit) =>
      g
        .soft([0.078, 0.011, 0.156], 0.005, '#23282c', { at: [0, 0.006, 0] })
        .ring(0.009, 0.003, '#59646a', { at: [-0.022, 0.0125, -0.055], turn: [90, 0, 0] });
    const phone = lay(handset(new Kit(high)));
    phone.position.set(-0.62, 0.533, 0.08);
    phone.rotation.y = 0.35;

    /* The stream and the paper that it carries. Plain slips with a border, no real banknote. */
    const run = stream(high);
    group.add(run.mesh);
    const slip = (c: string) => {
      const g = new Kit(high),
        w = 0.15,
        h = 0.066;
      g.sheet(
        [-1, 0, 1].map((i) => Array.from({ length: 7 }, (_, j) => [(j / 6 - 0.5) * w, 0.004 * Math.sin(j * 1.2), (i * h) / 2] as P3)),
        (p) => mix(c, '#efe8d2', Math.max(Math.abs(p.x) / (w / 2), Math.abs(p.z) / (h / 2)) > 0.86 ? 0.75 : 0.1),
      );
      g.turned(
        [
          [0, 0],
          [0.018, 0],
          [0.018, 0.0012],
          [0, 0.0014],
        ],
        '#efe8d2',
        { at: [0, 0.004, 0] },
      );
      return g;
    };
    const paper = Array.from({ length: high ? 10 : 7 }, (_, i) => ({
      x: lay(slip(i % 3 ? '#a9839a' : '#8aa07c')),
      seed: r(),
      lane: (r() - 0.5) * 0.4,
    }));
    const tossed = [0, 1, 2].map((i) => lay(slip(i % 2 ? '#a9839a' : '#8aa07c'))),
      lucky = lay(slip('#e0b456')),
      shine = soft(0.5, '#ffd27a', [0, 0.06, 0.7], true);
    const shineAt = group.children[group.children.length - 1]!;

    /* Five sacks of rice that can stand in the stream, each with what it means on top. */
    const stones = Object.fromEntries(
      STONE_IDS.map((id) => {
        const g = new Kit(high),
          [x, z] = STONES[id];
        sack(g, [0, 0.0, 0], x * 14 + z * 10);
        if (id === 'truth')
          for (const s of [-1, 1])
            g.turned(
              [
                [0, 0],
                [0.028, 0],
                [0.038, 0.06],
                [0.034, 0.06],
                [0.026, 0.008],
              ],
              s < 0 ? '#e7dfc9' : '#d9cfae',
              { at: [s * 0.07, 0.14, 0.02] },
              14,
            ).turned(
              [
                [0, 0.045],
                [0.032, 0.045],
              ],
              '#8a4b26',
              { at: [s * 0.07, 0.14, 0.02] },
              14,
            );
        else if (id === 'money')
          g.box([0.2, 0.1, 0.15], '#8b4a36', { at: [0, 0.19, 0] })
            .box([0.21, 0.025, 0.16], '#a4593f', { at: [0, 0.25, 0] })
            .box([0.026, 0.04, 0.01], '#d7b25c', { at: [0, 0.225, 0.082] });
        else if (id === 'lure') {
          const p = handset(new Kit(high)).merge();
          g.add(p, null, { at: [0, 0.145, 0], turn: [0, 20, 0], scale: 1.35 });
        } else if (id === 'debts')
          g.box([0.17, 0.022, 0.23], '#9c3b32', { at: [0, 0.155, 0], turn: [0, -14, 0] })
            .box([0.16, 0.012, 0.222], '#efe6ce', { at: [0.002, 0.171, 0], turn: [0, -14, 0] })
            .rod([0.04, 0.186, 0.08], [0.1, 0.19, -0.06], 0.005, '#2f5f8a');
        else
          for (const s of [-1, 1]) {
            g.turned(
              [
                [0, 0.1],
                [0.06, 0.1],
                [0.062, 0.115],
                [0, 0.118],
              ],
              '#a9784a',
              { at: [s * 0.1, 0.135, 0] },
              14,
            );
            for (let i = 0; i < 3; i++)
              g.rod(
                [s * 0.1 + 0.05 * Math.cos(i * 2.09), 0.13, 0.05 * Math.sin(i * 2.09)],
                [s * 0.1 + 0.035 * Math.cos(i * 2.09), 0.24, 0.035 * Math.sin(i * 2.09)],
                0.007,
                WOOD,
              );
          }
        const mesh = lay(g);
        mesh.position.set(x, 0, z);
        mesh.visible = false;
        return [id, mesh];
      }),
    ) as unknown as Record<Stone, THREE.Mesh>;
    const rims = STONE_IDS.map((id) => {
      const x = new THREE.Mesh(
        new THREE.TorusGeometry(0.17, 0.012, 8, 44),
        new THREE.MeshBasicMaterial({ color: '#ffd890', transparent: true, opacity: 0, depthWrite: false }),
      );
      x.rotation.x = Math.PI / 2;
      x.position.set(STONES[id][0], 0.045, STONES[id][1]);
      x.renderOrder = 4;
      group.add(x);
      return x;
    });

    const stand: Record<string, number> = {};
    let flow = 0,
      gone = 0,
      pull = 0,
      knock = 0,
      busy = false;
    return {
      group,
      hero: 'hero',
      cast: [
        { id: 'hero', who: 'tanvir', at: [0, 0, 0], turn: 0, pose: 'sit', look: { tint: { cloth: '#9fb6a4' } } },
        { id: 'near', who: 'jamila', at: [0.72, 0, 0], turn: -10, pose: 'toRight' },
        { id: 'by', who: 'imran', at: [-1.42, 0, 0.42], turn: 62, pose: 'stand' },
      ],
      light: day
        ? { sun: '#ffe6bd', sunAt: [3.0, 1.9, 2.3], sunPower: 3.5, sky: '#cfdcdd', ground: '#94785a', fill: 1.05, air: 0.85 }
        : { sun: '#ffc27c', sunAt: [0.75, 2.4, 2.3], sunPower: 2.2, sky: '#7486b4', ground: '#564640', fill: 0.95, air: 0.4 },
      shots: {
        wide: { target: [0.05, 1.05, 0], dir: [0.12, 0.12, 1], radius: 1.5, fov: 50, tall: [0.1, 1.08, 0] },
        hero: { target: [0.02, 0.92, 0.1], dir: [-0.26, 0.06, 1], radius: 0.6, fov: 42 },
        face: { target: [0.02, 1.13, 0.06], dir: [0.42, 0.02, 1], radius: 0.25, fov: 34 },
        pair: { target: [0.36, 0.95, 0.05], dir: [0.1, 0.07, 1], radius: 0.66, fov: 44 },
        near: { target: [0.7, 1.12, 0.05], dir: [-0.44, 0.02, 1], radius: 0.28, fov: 36 },
        by: { target: [-1.2, 1.3, 0.4], dir: [0.7, 0.03, 1], radius: 0.42, fov: 40 },
        hands: { target: [0, 0.66, 0.26], dir: [0.14, 0.42, 1], radius: 0.36, fov: 38 },
        phone: { target: [-0.56, 0.6, 0.06], dir: [0.2, 0.55, 1], radius: 0.34, fov: 38 },
        shelves: { target: [-0.35, 1.25, BACK + 0.2], dir: [0.16, 0.02, 1], radius: 0.95, fov: 46, deep: true },
        stream: { target: [0, 0.42, 0.62], dir: [0.16, 0.5, 1], radius: 0.95, fov: 48 },
        path: { target: [0, 0.14, 0.9], dir: [0.02, 1.0, 1], radius: 1.25, fov: 46 },
        door: { target: [SIDE - 0.2, 1.2, 0.9], dir: [-1, 0.03, 0.34], radius: 1.0, fov: 50 },
      },
      marks: {
        truth: [STONES.truth[0], 0.12, STONES.truth[1]],
        money: [STONES.money[0], 0.12, STONES.money[1]],
        lure: [STONES.lure[0], 0.12, STONES.lure[1]],
        debts: [STONES.debts[0], 0.12, STONES.debts[1]],
        counsel: [STONES.counsel[0], 0.12, STONES.counsel[1]],
        phone: [-0.62, 0.56, 0.08],
        lap: [0, 0.62, 0.28],
        shelves: [-0.35, 1.2, BACK + 0.35],
      },
      pull: 0.25,
      update(t, dt, moving, stretch, s, still) {
        const go = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
          lit = 1 - u.uDim.value,
          on = (id: string) => s.glow.includes(id),
          T = moving ? t : 2.6;
        const air = (dome.material as THREE.ShaderMaterial).uniforms;
        air.uT!.value = t;
        const running = on('stream') || on('throw') || on('back');
        if (s.touch.length) busy = true;
        else if (running || on('phone') || on('dry')) busy = false;
        const done = busy ? STONE_IDS.filter((id) => !s.touch.includes(id)).length : 0;
        flow = go(flow, busy ? 1 - done / STONE_IDS.length : running ? 1 : 0, 1.4);
        run.mesh.visible = flow > 0.02 && lit > 0.02;
        run.u.uT!.value = T * (1 + 0.5 * stretch);
        run.u.uFlow!.value = flow * lit * 1.05;
        // Shelves: as bare as the line says, and otherwise as bare as the mood. Nothing comes back only because he has talked.
        gone = go(gone, on('bare') ? 0.92 : on('thin') || busy ? 0.55 : 0.9 * THREE.MathUtils.smoothstep(s.mood, 0.12, 0.8), 0.9);
        stock.forEach((q, i) => {
          q.now = 1 - THREE.MathUtils.smoothstep(gone * 5 - i, 0, 0.9);
          q.x.visible = q.now > 0.02;
          (q.x.material as THREE.Material).opacity = q.now;
          q.x.castShadow = q.now > 0.5;
        });
        // Paper goes by and does not return.
        const show = flow * lit;
        paper.forEach(({ x, seed, lane: off }, i) => {
          const q = (T * 0.085 + seed + i / paper.length) % 1,
            X = 2.5 - 5 * q;
          x.visible = show > 0.25 && Math.abs(off) < 0.42 * flow;
          x.position.set(X, 0.036 + 0.008 * Math.sin(T * 3 + i * 2), bed(X) + off * flow + 0.03 * Math.sin(T * 0.9 + i));
          x.rotation.set(0.12 * Math.sin(T * 2.1 + i), seed * 6 + T * (i % 2 ? 0.35 : -0.28), 0.1 * Math.sin(T * 1.7 + i));
          x.scale.setScalar(THREE.MathUtils.smoothstep(show, 0.25, 0.6));
        });
        // He sends more after it, from his own hand.
        tossed.forEach((x, i) => {
          const q = moving ? (t * 0.36 + i / 3) % 1 : (i + 0.55) / 3,
            a = Math.min(1, q / 0.55),
            X = 0.1 + 0.2 * (i - 1) * a - 1.7 * Math.max(0, q - 0.55);
          x.visible = on('throw') && lit > 0.02;
          x.position.set(X, 0.72 * (1 - a) + 0.04 + 0.2 * Math.sin(Math.PI * a), 0.3 + (bed(X) - 0.3) * a);
          x.rotation.set(1.6 * (1 - a), q * 4 + i, 1.1 * (1 - a) * Math.sin(q * 9));
        });
        // One in many turns round and comes shining to his feet. That is what holds him.
        pull = go(pull, on('back') ? 1 : 0, 1.6);
        const c = moving ? THREE.MathUtils.smoothstep((t * 0.16) % 1, 0.05, 0.75) : 0.9,
          bx = -1.5 + 1.42 * c;
        lucky.visible = pull > 0.02 && lit > 0.02;
        lucky.position.set(bx, 0.05, bed(bx) - 0.24 * c);
        lucky.rotation.y = 0.5 + 1.2 * (1 - c);
        lucky.scale.setScalar(1.25 * pull);
        shineAt.position.set(bx, 0.055, bed(bx) - 0.24 * c);
        shine.value = 0.85 * pull * lit;
        STONE_IDS.forEach((id, i) => {
          const p = (stand[id] = go(stand[id] ?? 0, on('dam') || (busy && !s.touch.includes(id)) ? 1 : 0, 2.4)),
            it = stones[id];
          it.visible = p > 0.02;
          it.position.y = -0.24 + 0.37 * p;
          (rims[i]!.material as THREE.MeshBasicMaterial).opacity =
            lit * (s.touch.includes(id) ? 0.55 + 0.25 * Math.sin(T * 2 - i * 0.7) : 0);
        });
        // The lender's man at the shutters: three knocks and a rest. Nobody is seen, only the iron that shakes and the light of a torch under it.
        const beat = (T * 0.42) % 1,
          hit = on('knock') ? [0.06, 0.18, 0.3].reduce((a, b) => a + (beat > b && beat < b + 0.09 ? Math.exp(-(beat - b) * 40) : 0), 0) : 0;
        shutter.position.x = 0.022 * hit * Math.sin(T * 70);
        knock = go(knock, on('knock') ? 1 : 0, 2.2);
        under.value = lit * knock * (0.5 + 0.3 * hit);
        const dim = lit * (1 - 0.3 * u.uMood.value);
        lamp.value = day ? 0 : 0.62 * dim;
        phone.visible = !busy && !on('dam') && !day;
        leak.value = phone.visible ? lit * (on('phone') ? 0.75 + 0.25 * Math.sin(T * 2.3) : 0.16) : 0;
      },
    };
  };

export const dokan = shop(false);
/** The same shop in the morning, with the shutters up. */
export const khola = shop(true);
