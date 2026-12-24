import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, seeded, tree, type P3 } from '../kit';
import { city as town } from './city';
import { softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';

const POST = '#c9c4b4',
  PAINT = '#4d8796',
  ROAD_NEAR = -1.9,
  ROAD_FAR = -6.3,
  GATE = -8.6;
/** The five steps across the road, each a white bar of the crossing: where it lies, a little to the left or right. */
const STEPS = { doctor: [0.42, -2.45], talk: [-0.34, -3.25], family: [0.42, -4.05], work: [-0.34, -4.85], again: [0.42, -5.65] } as const;
type Step = keyof typeof STEPS;
const STEP_IDS = Object.keys(STEPS) as Step[];

/** A person known only by outline: what is left in his eyes of somebody who has stopped coming. */
function outline(high: boolean, h: number, saree: boolean) {
  const k = new Kit(high),
    s = h / 1.65,
    dark = '#1f2c36';
  if (saree)
    k.turned(
      [
        [0, 0.02],
        [0.2, 0.02],
        [0.17, 0.5],
        [0.16, 0.85],
        [0.13, 1.02],
        [0.17, 1.25],
        [0.12, 1.4],
        [0.05, 1.45],
      ],
      dark,
      { scale: [s, s, s * 0.72] },
    );
  else {
    for (const x of [-0.08, 0.08]) k.rod([x * s, 0.02, 0], [x * s, 0.86 * s, 0], 0.062 * s, dark, 0.085 * s);
    k.turned(
      [
        [0, 0.8],
        [0.16, 0.82],
        [0.15, 1.02],
        [0.2, 1.3],
        [0.14, 1.42],
        [0.05, 1.46],
      ],
      dark,
      { scale: [s, s, s * 0.62] },
    );
  }
  for (const x of [-1, 1])
    k.pipe(
      [
        [x * 0.18 * s, 1.34 * s, 0],
        [x * 0.25 * s, 1.08 * s, 0.01],
        [x * 0.24 * s, 0.8 * s, 0.05],
      ],
      0.042 * s,
      dark,
      8,
    );
  k.rod([0, 1.4 * s, 0], [0, 1.52 * s, 0], 0.048 * s, dark).ball(0.105 * s, dark, { at: [0, 1.6 * s, 0.01], scale: [0.86, 1.12, 0.98] });
  if (saree) k.ball(0.125 * s, dark, { at: [0, 1.59 * s, -0.03], scale: [0.95, 1.1, 0.95] });
  return k.merge();
}

/** A soft ring of light, thin at its edge, for what closes in on the thing that calls him. */
function ringDot() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!,
    q = g.createRadialGradient(64, 64, 34, 64, 64, 62);
  q.addColorStop(0, 'rgba(255,255,255,0)');
  q.addColorStop(0.62, 'rgba(255,255,255,.75)');
  q.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = q;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/**
 * A passenger shed by a bus stand, and across the road the gate of a government hospital. The people around
 * him turn into outlines one after another; a cold light at the dark end of the bench draws him to it, and a warm
 * one lies where his mother holds his hand;
 * and the white bars of the crossing become five steps to the gate. Nothing that he took is ever here.
 */
export const chhauni: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(83),
    k = new Kit(high),
    m = new Kit(high).of('metal');

  // The bench, a concrete floor and a low painted wall behind, open above it so that the road can be seen.
  k.soft([2.5, 0.06, 0.38], 0.015, (p) => mix('#8a6a4a', '#a98561', 0.5 + 0.5 * Math.sin(p.x * 34 + p.z * 5)), { at: [0.3, 0.38, 0] });
  for (const x of [-0.8, 1.4]) k.box([0.12, 0.36, 0.32], POST, { at: [x, 0.17, 0], of: 'plaster' });
  k.box([5.2, 0.14, 2.9], (p) => mix('#a8a296', '#918a7e', 0.5 + 0.5 * Math.sin(p.x * 2.6) * Math.sin(p.z * 3.7)), {
    at: [0.3, -0.07, 0.3],
    of: 'floor',
  });
  k.box([4.7, 0.5, 0.1], (p) => mix(p.y < 0.2 ? '#6c8d92' : PAINT, '#d8d2bd', p.y > 0.44 ? 0.8 : 0.12 * (1 + Math.sin(p.x * 7))), {
    at: [0.3, 0.25, -0.72],
    of: 'plaster',
  });
  for (const x of [-2.05, 2.65])
    for (const z of [-0.72, 1.25])
      k.box([0.18, 2.6, 0.18], (p) => mix(POST, '#8f897b', p.y < 0.3 ? 0.5 : 0.1), { at: [x, 1.25, z], of: 'plaster' });
  // A bus standing at the kerb, the road, the pavement on the far side.
  k.box([70, 0.06, ROAD_NEAR - ROAD_FAR], (p) => mix('#5d5f61', '#6d6d6a', 0.5 + 0.5 * Math.sin(p.x * 1.3) * Math.sin(p.z * 2.7)), {
    at: [0, -0.13, (ROAD_NEAR + ROAD_FAR) / 2],
    of: 'floor',
  });
  k.box([70, 0.12, 0.85], '#a39d90', { at: [0, -0.09, ROAD_NEAR + 0.44], of: 'floor' }).box([70, 0.12, 2.4], '#a59f92', {
    at: [0, -0.09, ROAD_FAR - 1.2],
    of: 'floor',
  });
  k.box([70, 0.1, 9], (p) => mix('#a08d72', '#8b7a62', 0.5 + 0.5 * Math.sin(p.x * 1.9 + p.z)), { at: [0, -0.1, 6.2], of: 'earth' });
  for (const x of [STEPS.doctor, STEPS.talk, STEPS.family, STEPS.work, STEPS.again])
    k.box([2.1, 0.012, 0.42], (p) => mix('#e7e3d6', '#b9b5a8', 0.3 + 0.3 * Math.sin(p.x * 9 + p.z * 4)), {
      at: [0.04, -0.094, x[1]],
      of: 'floor',
    });
  const bus = (g: Kit, x: number, z: number, c: string) => {
    g.soft(
      [5.4, 1.5, 1.7],
      0.12,
      (p) => (p.y > 0.86 && p.y < 0.98 ? new THREE.Color('#e6dfc8') : mix(c, '#3b3a38', p.y < 0.42 ? 0.5 : 0.06 * (1 + Math.sin(p.x * 9)))),
      { at: [x, 1.05, z] },
    );
    g.soft([5.2, 0.62, 1.62], 0.1, '#e4dcc6', { at: [x, 1.95, z] });
    for (let i = 0; i < 7; i++)
      for (const s of [-1, 1]) g.box([0.56, 0.46, 0.03], '#39474d', { at: [x - 2.12 + i * 0.7, 1.55, z + s * 0.86], of: 'metal' });
    for (const q of [-1.7, 1.6])
      for (const s of [-0.75, 0.75])
        g.turned(
          [
            [0, -0.1],
            [0.32, -0.1],
            [0.38, -0.06],
            [0.38, 0.06],
            [0.32, 0.1],
            [0, 0.1],
          ],
          '#2b2c2d',
          { at: [x + q, 0.28, z + s], turn: [90, 0, 0] },
        );
  };
  bus(k, -6.4, -3.1, '#3f7d6d');
  // The gate: two posts, a wall, a cross of green on white, and a yard that leads to the building.
  for (const s of [-1, 1]) {
    k.box([0.46, 2.7, 0.46], '#e3dcc6', { at: [s * 1.55, 1.3, GATE], of: 'plaster' }).box([0.58, 0.12, 0.58], '#4f8a72', {
      at: [s * 1.55, 2.7, GATE],
      of: 'plaster',
    });
    k.box([7, 1.5, 0.18], (p) => mix('#d9d0b6', '#4f8a72', p.y > 1.34 ? 0.85 : 0), { at: [s * 5.3, 0.7, GATE], of: 'plaster' });
  }
  k.box([3.6, 0.62, 0.16], '#f1ecdc', { at: [0, 3.0, GATE], of: 'plaster' });
  k.box([3.1, 0.03, 9], (p) => mix('#b8ae99', '#a0967f', 0.5 + 0.5 * Math.sin(p.z * 3)), { at: [0, -0.04, GATE - 4.5], of: 'floor' });
  const back = GATE - 9.5;
  k.box([13, 6.4, 5], (p) => mix('#e5dcc0', '#cfc3a4', 0.5 + 0.5 * Math.sin(p.x * 0.8) * Math.sin(p.y)), {
    at: [0, 3.1, back],
    of: 'plaster',
  });
  for (let f = 0; f < 2; f++) {
    k.box([13.4, 0.18, 1.1], '#4f8a72', { at: [0, 3.2 + f * 3.1, back + 2.8], of: 'plaster' });
    for (let i = 0; i < 8; i++)
      if (f || Math.abs(i - 3.5) > 1)
        k.box([0.95, 1.25, 0.05], '#4d6068', { at: [-5.4 + i * 1.543, 1.7 + f * 3.1, back + 2.53], of: 'metal' });
  }
  k.box([1.9, 2.3, 0.06], '#7fa3a0', { at: [0, 1.12, back + 2.54] });
  for (const [x, z, h] of [
    [-3.4, GATE - 2.6, 3.6],
    [3.7, GATE - 3.4, 4.2],
    [7.4, -7.6, 3.8],
    [-9.6, -8, 4.4],
    [5.2, 4.6, 3.8],
  ] as const)
    tree(k, [x, -0.05, z], h, r);
  for (const x of [-3.2, 4.4]) {
    m.rod([x, 0, ROAD_FAR - 0.3], [x, 5.2, ROAD_FAR - 0.3], 0.06, '#8d9290').rod(
      [x, 5.1, ROAD_FAR - 0.3],
      [x, 5.3, ROAD_FAR + 0.8],
      0.035,
      '#8d9290',
    );
  }
  const solid = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.1, side: THREE.DoubleSide })),
    metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0 }));
  // The roof is a thing of its own: it steps aside while the way across the road is looked at from above.
  const lid = new THREE.Group(),
    top = new THREE.Mesh(
      new Kit(high)
        .box([5.4, 0.16, 2.7], (p) => mix('#cfc9b8', '#9d978a', 0.5 + 0.5 * Math.sin(p.x * 2) * Math.sin(p.z * 3)), {
          at: [0.3, 2.62, 0.27],
          of: 'plaster',
        })
        .box([5.44, 0.3, 0.06], PAINT, { at: [0.3, 2.6, 1.63] })
        .merge(),
      placeMaterial(u, { grain: 0.1 }),
    );
  const name = board('বাসস্ট্যান্ড', 1.3, 0.24, '#f3ead0', '#2f6472', u);
  name.position.set(0.3, 2.6, 1.67);
  lid.add(top, name);
  const sign = board('সরকারি হাসপাতাল', 2.6, 0.4, '#2c6b52', '#f1ecdc', u);
  sign.position.set(0.28, 3.0, GATE + 0.09);
  const cross = new THREE.Mesh(
    new Kit(high)
      .box([0.34, 0.11, 0.03], '#2f8a62', { at: [0, 0, 0] })
      .box([0.11, 0.34, 0.03], '#2f8a62', { at: [0, 0, 0] })
      .merge(),
    placeMaterial(u, { grain: 0 }),
  );
  cross.position.set(-1.42, 3.0, GATE + 0.1);
  // Two leaves of iron bars: shut while nobody has asked, open as soon as somebody does.
  const leaves = [-1, 1].map((s) => {
    const g = new Kit(high).of('metal');
    for (let i = 0; i < 9; i++)
      g.rod([-s * (0.06 + i * 0.158), 0.08, 0], [-s * (0.06 + i * 0.158), 1.85 + 0.12 * Math.sin((i / 8) * 1.57), 0], 0.016, '#3f7a68');
    for (const y of [0.16, 1.0, 1.8]) g.rod([0, y, 0], [-s * 1.33, y, 0], 0.02, '#3f7a68');
    const x = new THREE.Mesh(g.merge(), placeMaterial(u, { roughness: 0.5, metalness: 0.3, grain: 0 }));
    x.position.set(s * 1.32, 0, GATE);
    return x;
  });
  for (const x of [solid, metal, top, cross, ...leaves]) {
    x.castShadow = x.receiveShadow = true;
    x.frustumCulled = false;
  }
  group.add(solid, metal, lid, sign, cross, ...leaves);
  const dome = sky(u, { top: '#7da3b8', low: '#ead9b6', glow: '#ffcf94', sun: new THREE.Vector3(0.8, 0.45, 0.4), cloud: 0.75 });
  const homes = town(u, {
    high,
    night: false,
    seed: 31,
    count: high ? 22 : 12,
    base: -0.2,
    at: (i, q) => {
      const s = i % 2 ? 1 : -1;
      return { x: s * (13 + q() * 26), z: -14 - q() * 22, turn: (q() - 0.5) * 0.3, w: 5 + q() * 3, h: 7 + q() * 12 };
    },
  });
  group.add(dome, homes);

  // Outlines, each where a person of his stands; they show only when that person has gone.
  const people = { friend: [-1.2, 0, 0.12, 38], sister: [1.72, 0, -0.1, -34], boss: [-1.72, 0, -0.2, 52] } as const;
  const shades = (Object.keys(people) as (keyof typeof people)[]).map((id) => {
    const [x, y, z, turn] = people[id],
      mat = new THREE.MeshBasicMaterial({ color: '#22313b', transparent: true, opacity: 0, depthWrite: false });
    const g = outline(high, id === 'sister' ? 1.56 : 1.68, id === 'sister');
    g.deleteAttribute('color');
    const mesh = new THREE.Mesh(g, mat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = (turn * Math.PI) / 180;
    mesh.visible = false;
    group.add(mesh);
    return { id, mesh, mat, now: 0 };
  });

  // What pulls: a cold, pretty light at the dark end of the bench. Rings close in on it, and specks of his own warmth drift
  // away to it. Nothing is tied to him and nothing goes round him. Where his mother holds his hand there is a warm light.
  const LURE: P3 = [-0.98, 0.98, 0.7],
    HOLD: P3 = [0.3, 0.68, 0.3],
    FLECKS = high ? 34 : 18,
    RINGS = 4;
  const soft = softDot(),
    ring = ringDot();
  const light = (map: THREE.Texture, color: string, at: P3, size: number) => {
    const x = new THREE.Sprite(
      new THREE.SpriteMaterial({ map, color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    x.position.set(...at);
    x.scale.setScalar(size);
    x.visible = false;
    group.add(x);
    return x;
  };
  const lure = light(soft, '#86aefc', LURE, 1.1),
    core = light(soft, '#e4edff', LURE, 0.3),
    warm = light(soft, '#ffb27c', HOLD, 0.72);
  const rings = Array.from({ length: RINGS }, () => light(ring, '#a9c4ff', LURE, 0.6));
  const start = Array.from({ length: FLECKS }, () => [-0.06 + (r() - 0.5) * 0.24, 0.72 + r() * 0.34, 0.24 + r() * 0.08, r()] as const);
  const specks = new THREE.Points(
    new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(FLECKS * 3), 3)),
    new THREE.PointsMaterial({
      map: soft,
      color: '#cfe0ff',
      size: 0.045,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  specks.frustumCulled = false;
  specks.visible = false;
  group.add(specks);
  const drift = specks.geometry.attributes.position as THREE.BufferAttribute;
  const murk = [0, 1, 2].map((i) => {
    const x = new THREE.Mesh(
      new THREE.SphereGeometry(0.4 + i * 0.16, 24, 16),
      new THREE.MeshBasicMaterial({ color: '#1c232c', transparent: true, opacity: 0, depthWrite: false }),
    );
    x.position.set(LURE[0] - 0.5 - i * 0.05, 0.8, LURE[2] - 0.35);
    x.visible = false;
    group.add(x);
    return x;
  });

  // What each step stands for, waiting under the bar and coming up when it is touched.
  const lay = (g: Kit) => {
    const x = new THREE.Mesh(g.merge(), placeMaterial(u, { grain: 0.03, side: THREE.DoubleSide }));
    x.castShadow = true;
    x.visible = false;
    group.add(x);
    return x;
  };
  const things: Record<Step, THREE.Mesh> = {
    doctor: lay(
      new Kit(high)
        .pipe(
          [
            [-0.12, 0.42, 0],
            [-0.13, 0.28, 0],
            [0, 0.17, 0],
            [0.13, 0.28, 0],
            [0.12, 0.42, 0],
          ],
          0.012,
          '#2f4a56',
          24,
        )
        .pipe(
          [
            [0, 0.17, 0],
            [0.01, 0.07, 0.04],
            [0.1, 0.03, 0.08],
            [0.2, 0.05, 0.05],
          ],
          0.012,
          '#2f4a56',
          18,
        )
        .turned(
          [
            [0, 0],
            [0.045, 0],
            [0.045, 0.025],
            [0, 0.03],
          ],
          '#c9ced0',
          { at: [0.22, 0.03, 0.05] },
        ),
    ),
    talk: lay(
      [-0.2, 0.2].reduce((g, x) => {
        g.turned(
          [
            [0, 0.24],
            [0.12, 0.24],
            [0.125, 0.27],
            [0, 0.28],
          ],
          '#b9824f',
          { at: [x, 0, 0] },
        );
        for (let i = 0; i < 3; i++)
          g.rod(
            [x + Math.cos(i * 2.1) * 0.12, 0, Math.sin(i * 2.1) * 0.12],
            [x + Math.cos(i * 2.1) * 0.07, 0.25, Math.sin(i * 2.1) * 0.07],
            0.014,
            '#8a5f38',
          );
        return g;
      }, new Kit(high)),
    ),
    family: lay(
      [0, 1, 2]
        .reduce(
          (g, i) =>
            g.turned(
              [
                [0, 0],
                [0.12, 0],
                [0.125, 0.09],
                [0.12, 0.1],
                [0, 0.1],
              ],
              i % 2 ? '#d5dad9' : '#c3c9c8',
              { at: [0, i * 0.105, 0] },
            ),
          new Kit(high),
        )
        .pipe(
          [
            [-0.135, 0.02, 0],
            [-0.135, 0.34, 0],
            [0, 0.42, 0],
            [0.135, 0.34, 0],
            [0.135, 0.02, 0],
          ],
          0.011,
          '#8b9291',
          24,
        ),
    ),
    work: lay(
      new Kit(high)
        .rod([-0.16, 0.05, 0], [0.1, 0.27, 0], 0.022, '#8d959a')
        .ring(0.05, 0.018, '#8d959a', { at: [0.14, 0.3, 0] })
        .ring(0.036, 0.016, '#8d959a', { at: [-0.19, 0.03, 0] }),
    ),
    again: lay(
      [0, 1, 2, 3].reduce(
        (g, i) => {
          for (let j = 0; j < 5; j++)
            g.box([0.045, 0.045, 0.006], (i * 5 + j) % 7 === 3 ? '#d98a3d' : '#9fb4ae', { at: [-0.12 + j * 0.06, 0.3 - i * 0.06, 0.012] });
          return g;
        },
        new Kit(high).box([0.36, 0.42, 0.014], '#f3ecd8', { at: [0, 0.22, 0] }).box([0.36, 0.07, 0.018], '#3f7a68', { at: [0, 0.4, 0] }),
      ),
    ),
  };
  const bars = STEP_IDS.map((id) => {
    const x = new THREE.Mesh(
      new THREE.PlaneGeometry(2.1, 0.42),
      new THREE.MeshBasicMaterial({ color: '#ffd890', transparent: true, opacity: 0, depthWrite: false }),
    );
    x.rotation.x = -Math.PI / 2;
    x.position.set(0.04, -0.082, STEPS[id][1]);
    group.add(x);
    return x;
  });
  const lit: Record<string, number> = {};
  const glowOf = (x: THREE.Mesh) => x.material as THREE.MeshBasicMaterial;

  let tug = 0,
    hold = 0,
    open = 0,
    busy = false;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'sohel', at: [0, 0, 0], turn: 0, pose: 'sit' },
      { id: 'near', who: 'khala', at: [0.66, 0, 0], turn: -10, pose: 'toRight' },
      { id: 'friend', who: 'rakib', at: [people.friend[0], 0, people.friend[2]], turn: people.friend[3], pose: 'stand' },
      { id: 'sister', who: 'shiuli', at: [people.sister[0], 0, people.sister[2]], turn: people.sister[3], pose: 'standing' },
      { id: 'boss', who: 'karim', at: [people.boss[0], 0, people.boss[2]], turn: people.boss[3], pose: 'stand' },
    ],
    light: { sun: '#ffe0b4', sunAt: [2.8, 2.6, 2.7], sunPower: 3.4, sky: '#c3d2d8', ground: '#8f8472', fill: 0.95 },
    shots: {
      wide: { target: [0.2, 1.02, 0.1], dir: [0.34, 0.12, 1], radius: 1.4, fov: 50, tall: [0.12, 1.0, 0.1] },
      crowd: { target: [0.0, 1.05, 0], dir: [-0.1, 0.08, 1], radius: 1.6, fov: 52, tall: [0.05, 1.05, 0] },
      hero: { target: [0.02, 0.92, 0.1], dir: [-0.28, 0.06, 1], radius: 0.6, fov: 42 },
      face: { target: [0.02, 1.13, 0.06], dir: [0.42, 0.02, 1], radius: 0.25, fov: 34 },
      pair: { target: [0.33, 0.95, 0.05], dir: [0.1, 0.07, 1], radius: 0.64, fov: 44 },
      near: { target: [0.64, 1.1, 0.05], dir: [-0.46, 0.02, 1], radius: 0.28, fov: 36 },
      hands: { target: [0.1, 0.68, 0.24], dir: [0.12, 0.42, 1], radius: 0.4, fov: 38 },
      pull: { target: [-0.36, 0.82, 0.25], dir: [0.3, 0.14, 1], radius: 0.95, fov: 48, tall: [-0.14, 0.85, 0.2] },
      road: { target: [0.1, 1.5, -6], dir: [0.18, 0.14, 1], radius: 2.6, fov: 54 },
      path: { target: [0.04, 0.1, -4.2], dir: [0.02, 0.72, 1], radius: 1.75, fov: 48 },
      gate: { target: [0, 1.75, GATE], dir: [0.2, 0.02, 1], radius: 2.1, fov: 48 },
    },
    marks: {
      doctor: [STEPS.doctor[0], 0.05, STEPS.doctor[1]],
      talk: [STEPS.talk[0], 0.05, STEPS.talk[1]],
      family: [STEPS.family[0], 0.05, STEPS.family[1]],
      work: [STEPS.work[0], 0.05, STEPS.work[1]],
      again: [STEPS.again[0], 0.05, STEPS.again[1]],
      gate: [0, 1.3, GATE + 0.2],
      lap: [0, 0.62, 0.28],
    },
    pull: 0.3,
    update(t, dt, moving, stretch, s, still) {
      const go = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        out = 1 - u.uDim.value,
        on = (id: string) => s.glow.includes(id);
      const air = (dome.material as THREE.ShaderMaterial).uniforms;
      air.uT!.value = t;
      air.uCloud!.value = 0.75 + 0.25 * Math.max(stretch, s.mood * 0.6);
      for (const x of shades) {
        x.now = go(x.now, s.away.includes(x.id) && s.mood > 0.3 ? 1 : 0, 1.3);
        x.mesh.visible = x.now > 0.01 && out > 0.02;
        x.mat.opacity = 0.62 * x.now * out;
      }
      // The cold light swells and sinks like a tide; the warm one stays.
      tug = go(tug, on('pull') ? 1 : on('eased') ? 0.38 : 0, 1.5);
      hold = go(hold, on('hold') ? 1 : 0, 1.5);
      const tide = moving && !still ? 0.5 + 0.5 * Math.sin(t * 0.9) : 0.7,
        clock = still ? 2.1 : t,
        shown = tug > 0.01 && out > 0.02;
      for (const x of [lure, core, specks, ...rings, ...murk]) x.visible = shown;
      warm.visible = hold > 0.01 && out > 0.02;
      warm.material.opacity = 0.5 * hold * out * (0.94 + 0.06 * Math.sin(clock * 0.8));
      if (shown) {
        lure.material.opacity = tug * out * (0.42 + 0.22 * tide);
        lure.scale.setScalar(1 + 0.22 * tide);
        core.material.opacity = tug * out * (0.6 + 0.3 * tide);
        // Each ring is wide and faint at first, then small and bright: the world closing in on one thing.
        rings.forEach((x, i) => {
          const p = (clock * 0.16 + i / RINGS) % 1;
          x.scale.setScalar(0.16 + 0.62 * (1 - p) ** 1.4);
          x.material.opacity = tug * out * 0.5 * Math.sin(Math.PI * p) * (0.5 + 0.5 * p);
        });
        start.forEach(([x, y, z, q], i) => {
          const p = (clock * (0.09 + 0.05 * q) + q) % 1,
            e = p * p;
          drift.setXYZ(i, x + (LURE[0] - x) * e, y + (LURE[1] - y) * e + 0.05 * Math.sin(p * 9 + i) * (1 - p), z + (LURE[2] - z) * e);
        });
        drift.needsUpdate = true;
        specks.material.opacity = tug * out * 0.7;
        murk.forEach((x, i) => {
          glowOf(x).opacity = 0.16 * tug * out;
          x.scale.setScalar(1 + 0.05 * Math.sin(clock * 0.8 + i));
        });
      }
      // What has been touched stays lit while the task is open, and 'path' shows the whole way at once.
      if (s.touch.length) busy = true;
      else if (on('pull') || s.mood > 0.5) busy = false;
      const way = on('path') || s.touch.length > 0 || busy;
      lid.visible = !(on('path') || s.touch.length > 0);
      STEP_IDS.forEach((id, i) => {
        const p = (lit[id] = go(lit[id] ?? 0, on('path') || (busy && !s.touch.includes(id)) ? 1 : 0, 2.6)),
          it = things[id],
          [x, z] = STEPS[id];
        it.visible = p > 0.02;
        it.position.set(x, -0.08 + 0.05 * (1 - p) + 0.02 * Math.sin(t * 1.2 + i), z);
        it.scale.setScalar(0.4 + 0.9 * p);
        glowOf(bars[i]!).opacity = out * (0.66 * p + (way ? 0.1 + 0.05 * Math.sin(t * 1.6 - i * 0.7) : 0));
      });
      open = go(open, on('gate') || on('path') || (busy && !s.touch.length) ? 1 : 0, 1.1);
      leaves.forEach((x, i) => {
        x.rotation.y = (i ? 1 : -1) * 1.35 * open;
      });
    },
  };
};
