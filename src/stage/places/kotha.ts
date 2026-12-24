import * as THREE from 'three';
import { Kit, board, mix, palm, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

const X0 = -1.9,
  X1 = 2.5,
  Z0 = -1.6,
  Z1 = 2.9,
  H = 2.7;
/** The low table everyone sits around, and the height of its top. */
const TX = 0.64,
  TZ = 0.62,
  TOP = 0.462;
/** The four threads of a hard moment: thought, feeling, body, what one does. */
const THREADS: { color: string; at: [number, number] }[] = [
  { color: '#3f7fa6', at: [-0.09, -0.07] },
  { color: '#c4574a', at: [0.07, -0.1] },
  { color: '#d8a23c', at: [0.1, 0.06] },
  { color: '#5f8f52', at: [-0.06, 0.09] },
];
const spot = (i: number): P3 => [TX + THREADS[i]!.at[0], TOP + 0.02, TZ + THREADS[i]!.at[1]];
/** Wound up neatly. */
const coil = (i: number): P3[] => {
  const [x, , z] = spot(i);
  return Array.from({ length: 34 }, (_, j) => {
    const a = j * 0.62,
      d = 0.012 + j * 0.0011;
    return [x + Math.cos(a) * d, TOP + 0.006 + (j % 2) * 0.001, z + Math.sin(a) * d] as P3;
  });
};
/** The same thread, in one ball with the other three. */
const tangled = (i: number): P3[] => {
  const r = seeded(31 + i * 7);
  return Array.from({ length: 34 }, (_, j) => {
    const a = i * 1.6 + j * 1.35,
      up = Math.asin(2 * r() - 1),
      d = 0.055 + 0.045 * r();
    return [TX + Math.cos(a) * Math.cos(up) * d, TOP + 0.09 + Math.sin(up) * d * 0.85, TZ + Math.sin(a) * Math.cos(up) * d] as P3;
  });
};

/**
 * A counsellor's room: chairs at an angle, no desk in between, the door shut, water and paper handkerchiefs within reach.
 * With `stretch` the four threads on the table lie in one tangle; as it falls they come apart, all together,
 * because loosening any one of them loosens the rest. For a child the table holds clay animals and colours instead.
 */
const room =
  (child: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      r = seeded(child ? 9 : 5),
      k = new Kit(high),
      m = new Kit(high).of('metal');
    k.add(
      new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 40, 40).rotateX(-Math.PI / 2),
      (p) => mix('#b9a58c', '#c6b59c', 0.5 + 0.5 * Math.sin(p.x * 9) * Math.sin(p.z * 9)),
      { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2] },
    );
    const paint = (p: THREE.Vector3) =>
      p.y < 0.9 ? new THREE.Color('#b7c4a6') : p.y < 0.93 ? new THREE.Color('#8fa07e') : mix('#efe7d5', '#ddd3bd', smooth(1.6, 2.7, p.y));
    const wall = (w: number, h: number, at: P3, turn: number) =>
      k.add(new THREE.PlaneGeometry(w, h, 8, Math.max(2, Math.round(h * 40))), paint, { at, turn: [0, turn, 0] });
    // The window, with a thin curtain on each side.
    const wz0 = 0.1,
      wz1 = 1.6,
      wy0 = 0.9,
      wy1 = 2.05,
      wm = (wz0 + wz1) / 2,
      frame = '#8a6446';
    wall(wz0 - Z0, H, [X0, H / 2, (Z0 + wz0) / 2], 90);
    wall(Z1 - wz1, H, [X0, H / 2, (wz1 + Z1) / 2], 90);
    wall(wz1 - wz0, wy0, [X0, wy0 / 2, wm], 90);
    wall(wz1 - wz0, H - wy1, [X0, (H + wy1) / 2, wm], 90);
    k.box([0.2, 0.05, wz1 - wz0 + 0.1], '#d8cdb6', { at: [X0 + 0.04, wy0, wm] }).box([0.05, 0.05, wz1 - wz0], frame, { at: [X0, wy1, wm] });
    for (const z of [wz0, wm, wz1]) k.box([0.05, wy1 - wy0, 0.05], frame, { at: [X0, (wy0 + wy1) / 2, z] });
    for (let i = 1; i < 10; i++) m.rod([X0, wy0, wz0 + (i * (wz1 - wz0)) / 10], [X0, wy1, wz0 + (i * (wz1 - wz0)) / 10], 0.006, '#8f948f');
    for (const [z, w] of [
      [wz0 - 0.04, 0.4],
      [wz1 + 0.04, -0.4],
    ] as const) {
      const rows: P3[][] = [];
      for (let i = 0; i <= 10; i++)
        rows.push(
          Array.from(
            { length: 25 },
            (_, j) =>
              [
                X0 + 0.08 + 0.025 * Math.sin(j * 1.35),
                wy1 + 0.12 - i * 0.15,
                z + ((w * j) / 24) * (1 - 0.1 * Math.sin((i / 10) * Math.PI)),
              ] as P3,
          ),
        );
      k.sheet(rows, '#e6cf9f');
    }
    m.rod([X0 + 0.08, wy1 + 0.13, wz0 - 0.3], [X0 + 0.08, wy1 + 0.13, wz1 + 0.3], 0.012, '#9a8f7c');
    wall(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z0], 0);
    wall(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z1], 180);
    wall(Z1 - Z0, H, [X1, H / 2, (Z0 + Z1) / 2], -90);
    k.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(Math.PI / 2), '#e9e2d2', { at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2] });
    // The door is shut: what is said here stays here.
    const dx = 1.5,
      dh = 2.05,
      leaf = (p: THREE.Vector3) =>
        Math.abs(Math.abs(p.y - 1.02) - 0.48) < 0.36 && Math.abs(p.x - dx) < 0.29 ? new THREE.Color('#9c7a58') : new THREE.Color('#85643f');
    k.box([0.86, dh, 0.05], leaf, { at: [dx, dh / 2, Z0 + 0.03] });
    for (const s of [-0.46, 0.46]) k.box([0.07, dh + 0.06, 0.09], '#6f5237', { at: [dx + s, dh / 2, Z0 + 0.03] });
    k.box([1.0, 0.07, 0.09], '#6f5237', { at: [dx, dh + 0.05, Z0 + 0.03] });
    m.rod([dx - 0.33, 1.0, Z0 + 0.09], [dx - 0.22, 1.0, Z0 + 0.09], 0.011, '#b58a45').ball(0.017, '#b58a45', {
      at: [dx - 0.33, 1.0, Z0 + 0.07],
    });
    // A mat of woven reed under the chairs, and a plant by the window.
    k.of('straw').box(
      [2.5, 0.012, 2.2],
      (p) =>
        Math.abs(p.x - 0.55) > 1.16 || Math.abs(p.z - 0.55) > 1.01
          ? new THREE.Color('#a4553f')
          : mix('#c9ab74', '#b9975d', 0.5 + 0.5 * Math.sin(p.x * 70) * Math.sin(p.z * 70)),
      { at: [0.55, 0.006, 0.55] },
    );
    k.of(null);
    k.turned(
      [
        [0, 0],
        [0.11, 0],
        [0.15, 0.24],
        [0.14, 0.26],
        [0.1, 0.2],
        [0, 0.2],
      ],
      '#b86f4c',
      { at: [-1.55, 0, -0.55] },
    );
    for (let i = 0; i < 13; i++) {
      const a = i * 0.93,
        d = 0.1 + (i % 4) * 0.045,
        y = 0.62 + (i % 5) * 0.11,
        x = -1.55,
        z = -0.55,
        wide = 0.045;
      const across = (q: number, h: number, w: number) =>
        [-1, 0, 1].map((s) => [x + Math.cos(a) * q - Math.sin(a) * s * w, h, z + Math.sin(a) * q + Math.cos(a) * s * w] as P3);
      k.sheet(
        [across(0.01, 0.22, 0.006), across(d * 0.7, y * 0.8, 0.012), across(d * 1.5, y, wide), across(d * 2.3, y - 0.03, 0.002)],
        i % 2 ? '#5f8f52' : '#7ba561',
        { of: 'leaf' },
      );
    }
    const chair = (x: number, z: number, turn: number, c: string, low = 0) => {
      const g = new Kit(high);
      g.soft([0.5, 0.08, 0.46], 0.03, c, { at: [0, 0.365 - low, 0] }).soft([0.48, 0.46, 0.07], 0.03, c, {
        at: [0, 0.76 - low, -0.24],
        turn: [-8, 0, 0],
      });
      for (const s of [-0.21, 0.21]) {
        g.rod([s, 0, 0.19], [s, 0.34 - low, 0.18], 0.017, '#7a5a3e');
        g.rod([s, 0, -0.21], [s, 0.6 - low, -0.22], 0.017, '#7a5a3e');
      }
      k.add(g.merge(), null, { at: [x, 0, z], turn: [0, turn, 0] });
    };
    chair(0, 0, 35, '#7f9c86');
    chair(-0.68, 0, 45, '#c79a62');
    chair(1.3, 1.2, 227, '#6f8fa0');
    // The table, with a tray, water and paper handkerchiefs.
    const wood = (p: THREE.Vector3) => mix('#8a6446', '#a67d58', 0.5 + 0.5 * Math.sin(p.z * 55 + Math.sin(p.x * 6) * 2));
    k.add(new THREE.CylinderGeometry(0.3, 0.3, 0.032, high ? 40 : 24), wood, { at: [TX, TOP - 0.016, TZ] });
    for (const a of [0.4, 2.5, 4.6])
      k.rod(
        [TX + Math.cos(a) * 0.2, TOP - 0.03, TZ + Math.sin(a) * 0.2],
        [TX + Math.cos(a) * 0.26, 0, TZ + Math.sin(a) * 0.26],
        0.018,
        '#74533a',
      );
    const gx = TX + 0.02,
      gz = TZ - 0.22;
    m.turned(
      [
        [0.026, 0],
        [0.034, 0.1],
        [0.032, 0.1],
        [0.024, 0.006],
        [0, 0.006],
      ],
      '#cfe0df',
      { at: [gx, TOP, gz] },
    );
    if (!child)
      k.soft([0.13, 0.055, 0.09], 0.008, '#8fb0ab', { at: [TX - 0.02, TOP + 0.028, TZ + 0.235] }).sheet(
        [0, 1, 2].map((i) =>
          [-1, 0, 1].map(
            (s) => [TX - 0.02 + s * (0.03 - i * 0.006), TOP + 0.055 + i * 0.022, TZ + 0.235 + 0.01 * Math.sin(i + s * 2)] as P3,
          ),
        ),
        '#f6f2e8',
      );
    // A shelf of books on the far wall.
    k.box([0.22, 0.03, 1.1], wood, { at: [X1 - 0.12, 1.45, 0.9] });
    for (let i = 0; i < 15; i++)
      k.box([0.15, 0.19 + (i % 4) * 0.022, 0.034 + (i % 3) * 0.008], ['#8c4f45', '#3f6f78', '#c9a45a', '#5f7f58', '#d9cdb2'][i % 5]!, {
        at: [X1 - 0.12, 1.56 + (i % 4) * 0.011, 0.46 + i * 0.05],
      });
    if (child) toys(k, high);

    const body = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.04 })),
      metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0 }));
    for (const x of [body, metal]) {
      x.castShadow = x.receiveShadow = true;
      x.frustumCulled = false;
      group.add(x);
    }
    const plate = board('এখানে আস্তে কথা বলা যায়', 0.98, 0.22, '#4b5a3c', '#f1e8d2', u);
    plate.position.set(0.15, 1.72, Z0 + 0.015);
    group.add(plate);

    // The threads know two shapes; between them they are drawn on the way.
    const loops = child
      ? []
      : THREADS.map(({ color }, i) => {
          const make = (pts: P3[]) => new Kit(high).of('cloth').pipe(pts, 0.0052, color, 130).merge();
          const g = make(tangled(i)),
            a = g.attributes.position!.clone(),
            an = g.attributes.normal!.clone(),
            b = make(coil(i));
          const mesh = new THREE.Mesh(g, placeMaterial(u, { grain: 0.02 }));
          mesh.castShadow = true;
          mesh.frustumCulled = false;
          group.add(mesh);
          return { g, a, an, b };
        });
    const draw = (level: number) => {
      for (const { g, a, an, b } of loops) {
        const p = g.attributes.position!,
          n = g.attributes.normal!,
          q = b.attributes.position!,
          qn = b.attributes.normal!;
        for (let i = 0; i < p.count; i++) {
          p.setXYZ(
            i,
            THREE.MathUtils.lerp(q.getX(i), a.getX(i), level),
            THREE.MathUtils.lerp(q.getY(i), a.getY(i), level) + 0.05 * level * (1 - level),
            THREE.MathUtils.lerp(q.getZ(i), a.getZ(i), level),
          );
          n.setXYZ(
            i,
            THREE.MathUtils.lerp(qn.getX(i), an.getX(i), level),
            THREE.MathUtils.lerp(qn.getY(i), an.getY(i), level) + 1e-4,
            THREE.MathUtils.lerp(qn.getZ(i), an.getZ(i), level),
          );
        }
        p.needsUpdate = n.needsUpdate = true;
      }
    };

    const far = new Kit(high);
    for (let i = 0; i < 9; i++) {
      const a = -0.6 + r() * 1.2,
        d = 7 + r() * 16;
      (i % 2 ? palm : tree)(far, [-Math.cos(a) * d, -0.4, 0.9 + Math.sin(a) * d], 4.5 + r() * 2.5, r);
    }
    const trees = new THREE.Mesh(far.merge(), placeMaterial(u, { roughness: 1, side: THREE.DoubleSide }));
    trees.frustumCulled = false;
    const dome = sky(u, { top: '#7fb0c9', low: '#e6e2cd', glow: '#ffd9a0', sun: new THREE.Vector3(-1, 0.55, 0.3), cloud: 0.8 });
    group.add(trees, dome, fields(u, { from: -75, to: 75, y: -0.42, near: '#66893c', far: '#8d9a48', wet: '#c9c7a6', haze: '#d9d6bd' }));

    let level = -1;
    return {
      group,
      hero: 'hero',
      cast: [
        { id: 'hero', who: child ? 'mim' : 'rafi', at: [0, 0, 0], turn: 35, pose: 'sit' },
        { id: 'near', who: child ? 'jamila' : 'khala', at: [-0.68, 0, 0], turn: 45, pose: 'sit' },
        { id: 'apa', who: 'tithi', at: [1.3, 0, 1.2], turn: 227, pose: 'hear' },
      ],
      light: { sun: '#ffe6c2', sunAt: [-4, 3.1, 1.6], sunPower: 4.2, sky: '#eceae0', ground: '#b9a88e', fill: 2.4 },
      shots: {
        wide: { target: [0.45, 0.85, 0.55], dir: [-0.62, 0.3, 1], radius: 1.24, fov: 48 },
        talk: { target: [0.62, 0.92, 0.6], dir: [-0.72, 0.16, 0.75], radius: 1.05, fov: 50, tall: [0.4, 0.92, 0.4] },
        apa: { target: [1.28, 1.1, 1.17], dir: [-1, 0.06, -0.3], radius: 0.3, fov: 36 },
        face: { target: [0.03, 1.13, 0.05], dir: [0.14, 0.03, 1], radius: 0.26, fov: 34 },
        pair: { target: [-0.32, 0.95, 0.05], dir: [0.12, 0.12, 1], radius: 0.58, fov: 42 },
        table: { target: [TX, TOP + 0.05, TZ], dir: [-0.45, 0.85, 0.9], radius: 0.32, fov: 38 },
        hands: { target: [0.16, 0.66, 0.2], dir: [-0.1, 0.5, 1], radius: 0.26, fov: 38 },
        door: { target: [dx - 0.05, 1.1, Z0 + 0.1], dir: [-0.5, 0.05, 1], radius: 0.95, fov: 50 },
        window: { target: [X0 + 0.1, 1.4, wm], dir: [1, 0.03, 0.12], radius: 0.8, fov: 46 },
      },
      marks: {
        'shuta-chinta': spot(0),
        'shuta-mon': spot(1),
        'shuta-shorir': spot(2),
        'shuta-kaj': spot(3),
        khelna: [TX + 0.13, TOP + 0.06, TZ - 0.02],
        chobi: [TX - 0.09, TOP + 0.02, TZ + 0.04],
        rong: [TX + 0.02, TOP + 0.02, TZ + 0.2],
        door: [dx, 1.1, Z0 + 0.1],
        lap: [0.16, 0.62, 0.23],
        near: [-0.62, 0.98, 0.08],
        apa: [1.22, 0.98, 1.12],
        pani: [gx, TOP + 0.08, gz],
      },
      update(t, dt, _moving, stretch, _s, still) {
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        const want = THREE.MathUtils.clamp(stretch, 0, 1),
          next = still || level < 0 ? want : THREE.MathUtils.damp(level, want, 1.4, dt);
        if (loops.length && Math.abs(next - level) > 0.0005) draw(next);
        level = next;
      },
    };
  };

/** Clay animals from a village fair, a drawing of a house and a tree, and the colours it was made with. */
function toys(k: Kit, high: boolean) {
  const clay = '#b5673f',
    band = '#f0e2c4',
    y = TOP;
  // A horse.
  const g = new Kit(high).of('earth');
  g.ball(0.036, clay, { at: [0, 0.075, 0], scale: [0.75, 0.8, 1.35] });
  for (const x of [-0.016, 0.016]) for (const z of [-0.03, 0.03]) g.rod([x, 0, z], [x * 0.9, 0.065, z * 0.9], 0.008, clay);
  g.rod([0, 0.08, 0.035], [0, 0.135, 0.062], 0.014, clay, 0.011)
    .ball(0.016, clay, { at: [0, 0.137, 0.075], scale: [0.8, 0.8, 1.4] })
    .rod([0, 0.085, -0.045], [0, 0.05, -0.068], 0.006, clay, 0.003);
  g.ring(0.03, 0.003, band, { at: [0, 0.076, 0.012] }).ring(0.013, 0.002, band, { at: [0, 0.112, 0.05], turn: [60, 0, 0] });
  k.add(g.merge(), null, { at: [TX + 0.13, y, TZ - 0.05], turn: [0, -140, 0] });
  // A bird.
  const b = new Kit(high).of('earth');
  b.ball(0.026, '#c98f4a', { at: [0, 0.028, 0], scale: [0.85, 0.9, 1.4] })
    .ball(0.015, '#c98f4a', { at: [0, 0.055, 0.03] })
    .rod([0, 0.054, 0.042], [0, 0.052, 0.056], 0.004, '#8c3f34', 0.001)
    .box([0.018, 0.006, 0.04], '#8c3f34', { at: [0, 0.032, -0.045], turn: [18, 0, 0] });
  k.add(b.merge(), null, { at: [TX + 0.16, y, TZ + 0.08], turn: [0, -100, 0] });
  // The drawing, and crayons beside it.
  const paper = new Kit(high);
  paper
    .box([0.2, 0.002, 0.15], '#f7f2e4')
    .box([0.06, 0.0016, 0.045], '#d98f5a', { at: [-0.035, 0.0014, 0.01] })
    .sheet(
      [
        [
          [0.005, 0.0026, -0.012],
          [-0.035, 0.0026, -0.045],
          [-0.075, 0.0026, -0.012],
        ],
        [
          [0.005, 0.0026, -0.0115],
          [-0.035, 0.0026, -0.0115],
          [-0.075, 0.0026, -0.0115],
        ],
      ],
      '#8c4f45',
    );
  paper
    .box([0.007, 0.0016, 0.04], '#7a5a3e', { at: [0.05, 0.0014, 0.015] })
    .add(new THREE.CircleGeometry(0.024, 16).rotateX(-Math.PI / 2), '#5f8f52', { at: [0.05, 0.0026, -0.015] })
    .add(new THREE.CircleGeometry(0.012, 14).rotateX(-Math.PI / 2), '#e8b23c', { at: [0.08, 0.0026, -0.055] });
  k.add(paper.merge(), null, { at: [TX - 0.09, y + 0.001, TZ + 0.02], turn: [0, 40, 0] });
  ['#c4574a', '#3f7fa6', '#5f8f52', '#e8b23c'].forEach((c, i) =>
    k.rod(
      [TX - 0.03 + i * 0.022, y + 0.006, TZ + 0.18 + (i % 2) * 0.012],
      [TX - 0.01 + i * 0.022, y + 0.006, TZ + 0.24 + (i % 2) * 0.012],
      0.0055,
      c,
    ),
  );
}

/** Where a grown person talks with a counsellor. */
export const kotha = room(false);
/** The same room set for a child. */
export const khela = room(true);
