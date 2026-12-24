import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, seeded, tree, type P3 } from '../kit';
import { isLying } from '../poses';
import { bedFrame, quilt, type Bed } from './bedside';
import { sky } from './outside';
import type { PlaceMaker } from './types';
import { drawn, frame, halo, wall, type Wall } from './walls';

const X0 = -4.4,
  X1 = 4.4,
  Z0 = -1.35,
  Z1 = 3.0,
  H = 3.1;
const LEFT: Wall = { foot: [X0, 0, (Z0 + Z1) / 2], turn: 90, w: Z1 - Z0, h: H },
  RIGHT: Wall = { foot: [X1, 0, (Z0 + Z1) / 2], turn: -90, w: Z1 - Z0, h: H };
const bed = (x: number): Bed => ({ x, top: 0.6, feet: 0.74, w: 0.86 });
/** The bed the story stops at, and its neighbours. */
const HERE = bed(-1.02),
  NEXT = bed(1.32),
  ENDS = [bed(-3.1), bed(3.2)];
const TROLLEY: P3 = [0.52, 0.86, 0.34],
  PHONE: P3 = [TROLLEY[0] - 0.02, TROLLEY[1] + 0.012, TROLLEY[2] + 0.06];

/**
 * A row of beds in a public hospital in the morning, each with its number on the wall. A nurse stands between two of them.
 * The number over the bed is how many people she has already smiled at today. On her trolley a phone lights up, and she has nothing left for it.
 */
export const ward: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(40),
    shell = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal');

  const wash = (p: THREE.Vector3) =>
    p.y < 1.32
      ? mix('#a9cfc8', '#99c0ba', 0.5 + 0.5 * Math.sin(p.x * 1.9 + p.y * 3 + p.z * 1.3))
      : mix('#f3f1e6', '#e6e4d6', 0.5 + 0.5 * Math.sin(p.x * 1.3 + p.y * 2 + p.z));
  const WIN = [
    [-2.5, -1.62],
    [-0.36, 0.52],
    [1.86, 2.7],
  ] as const;
  // Three high windows in one wall: the wall is laid in three lengths, one window in each.
  for (const [i, [a, b]] of WIN.entries()) {
    const x0 = X0 + ((X1 - X0) * i) / 3,
      w = (X1 - X0) / 3,
      mid = x0 + w / 2,
      part: Wall = { foot: [mid, 0, Z0], turn: 0, w, h: H };
    wall(shell, wash, part, [a - mid, b - mid, 1.62, 2.62]);
    frame(shell, '#dfe6e2', part, [a - mid, b - mid, 1.62, 2.62], high ? 5 : 3);
  }
  wall(shell, wash, LEFT);
  wall(shell, wash, RIGHT, [-0.3, 0.75, 0, 2.1]);
  frame(shell, '#dfe6e2', RIGHT, [-0.3, 0.75, 0, 2.1]);
  // Grey mosaic, worn along the way she walks.
  shell.add(
    new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 60, 30).rotateX(-Math.PI / 2),
    (p) =>
      mix('#b9b8ae', '#c9c8be', 0.5 + 0.5 * Math.sin(p.x * 23 + Math.sin(p.z * 19) * 2)).lerp(
        new THREE.Color('#dedccf'),
        0.5 * Math.exp(-(((p.z - 1.5) / 0.45) ** 2)),
      ),
    { at: [0, 0, (Z0 + Z1) / 2], of: 'floor' },
  );
  shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 4, 4).rotateX(Math.PI / 2), '#e8e6da', { at: [0, H, (Z0 + Z1) / 2], of: 'plaster' });

  for (const b of [HERE, NEXT, ...ENDS]) {
    bedFrame(k, b, '#e3e8e6', '#eef3f1', '#8fb8c4', '#ffffff');
    // A small locker at each bed: a water bottle, a food box from home.
    const lx = b.x + (b.x < 0 ? -0.66 : 0.66),
      lz = Z0 + 0.24;
    k.soft([0.36, 0.7, 0.34], 0.012, (p) => (Math.abs(p.y - 0.42) < 0.006 ? new THREE.Color('#6f8f96') : new THREE.Color('#bcd0d0')), {
      at: [lx, 0.35, lz],
      of: 'plain',
    });
    k.turned(
      [
        [0, 0],
        [0.035, 0],
        [0.037, 0.13],
        [0.016, 0.17],
        [0.016, 0.19],
        [0, 0.19],
      ],
      (p) => (p.y > 0.87 ? new THREE.Color('#4f86c0') : new THREE.Color('#cfe6ec')),
      { at: [lx - 0.08, 0.7, lz], of: 'plain' },
    );
    k.soft([0.13, 0.07, 0.1], 0.014, ['#e0a84c', '#d9705a', '#7fa86a'][Math.floor(r() * 3)]!, {
      at: [lx + 0.07, 0.736, lz + 0.03],
      of: 'plain',
    });
  }
  // The trolley she pushes: a register, folded gauze, a bowl.
  for (const y of [0.34, TROLLEY[1]]) k.soft([0.5, 0.02, 0.36], 0.008, '#dbe3e2', { at: [TROLLEY[0], y - 0.01, TROLLEY[2]], of: 'metal' });
  for (const x of [-0.23, 0.23])
    for (const z of [-0.16, 0.16]) {
      m.rod([TROLLEY[0] + x, 0.07, TROLLEY[2] + z], [TROLLEY[0] + x, TROLLEY[1] + 0.03, TROLLEY[2] + z], 0.011, '#b4bfbd');
      k.ball(0.032, '#4a4f52', { at: [TROLLEY[0] + x, 0.034, TROLLEY[2] + z] });
    }
  k.soft(
    [0.2, 0.03, 0.27],
    0.006,
    (p) => (Math.abs(p.y - TROLLEY[1] - 0.015) < 0.008 ? new THREE.Color('#f6f0dd') : new THREE.Color('#9a4a42')),
    { at: [TROLLEY[0] + 0.14, TROLLEY[1] + 0.015, TROLLEY[2] - 0.01], turn: [0, 6, 0], of: 'plain' },
  );
  m.turned(
    [
      [0, 0],
      [0.05, 0],
      [0.07, 0.035],
      [0.066, 0.035],
      [0.047, 0.006],
      [0, 0.005],
    ],
    '#c8d0ce',
    { at: [TROLLEY[0] - 0.15, TROLLEY[1], TROLLEY[2] - 0.09] },
  );
  k.soft([0.09, 0.05, 0.09], 0.016, '#fdfdf8', { at: [TROLLEY[0] - 0.15, TROLLEY[1] + 0.03, TROLLEY[2] - 0.09], of: 'cloth' });
  // A stool for whoever came with the patient.
  k.turned(
    [
      [0, 0],
      [0.17, 0],
      [0.17, 0.03],
      [0, 0.032],
    ],
    '#5f8f9a',
    { at: [-0.2, 0.42, -0.78], of: 'wood' },
  );
  for (let i = 0; i < 4; i++) {
    const a = i * 1.571 + 0.785;
    m.rod(
      [-0.2 + Math.cos(a) * 0.17, 0, -0.78 + Math.sin(a) * 0.17],
      [-0.2 + Math.cos(a) * 0.13, 0.42, -0.78 + Math.sin(a) * 0.13],
      0.01,
      '#a9b4b2',
    );
  }

  const cloth = placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide });
  const add = (g: THREE.BufferGeometry, mat: THREE.Material, cast = true) => {
    const x = new THREE.Mesh(g, mat);
    x.castShadow = cast;
    x.receiveShadow = true;
    x.frustumCulled = false;
    group.add(x);
    return x;
  };
  add(shell.merge(), placeMaterial(u, { grain: 0.04 }), false);
  add(k.merge(), cloth);
  add(m.merge(), placeMaterial(u, { roughness: 0.3, metalness: 0.45, grain: 0 }));
  const RED = ['#b8574c', '#b8574c', '#d9d4c6'],
    flat = add(quilt(high, HERE, false, RED, '#8a3f38'), cloth),
    turned = add(quilt(high, HERE, true, RED, '#8a3f38'), cloth),
    other = add(quilt(high, NEXT, false, ['#5f86a0', '#5f86a0', '#d9d4c6'], '#3f5f78'), cloth);

  (
    [
      [HERE.x, '৪০'],
      [NEXT.x, '৪১'],
      [ENDS[0]!.x, '৩৯'],
      [ENDS[1]!.x, '৪২'],
    ] as const
  ).forEach(([x, n]) => {
    const b = board(n, 0.26, 0.17, '#1f5560', '#fbf8ea', u);
    b.position.set(x, 1.62, Z0 + 0.02);
    group.add(b);
  });

  const far = new Kit(high);
  tree(far, [-1.8, -1.2, -5.4], 5.6, r, 2);
  tree(far, [2.6, -1.2, -6.0], 5.2, r, 2);
  add(far.merge(), placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }), false);
  const dome = sky(u, { top: '#8fc0d8', low: '#eef0e4', glow: '#ffedc4', sun: new THREE.Vector3(0.4, 0.6, -0.7), cloud: 0.8 });
  group.add(dome);

  /* The phone: a call from home, with a child's drawing as its picture. */
  const kit = new Kit(high).soft([0.074, 0.01, 0.15], 0.006, '#23282b', { of: 'plain' }),
    shellPhone = add(kit.merge(), placeMaterial(u, { roughness: 0.3, grain: 0 }));
  shellPhone.position.set(PHONE[0], PHONE[1] - 0.004, PHONE[2]);
  shellPhone.rotation.y = 0.2;
  const screen = drawn(
    0.066,
    0.138,
    (g, w, h) => {
      g.fillStyle = '#fdf3d8';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#ffb84a';
      g.beginPath();
      g.arc(w * 0.74, h * 0.16, w * 0.11, 0, 7);
      g.fill();
      g.strokeStyle = '#4f7fb0';
      g.lineWidth = w * 0.035;
      g.lineCap = 'round';
      for (const [x, s] of [
        [0.36, 1],
        [0.64, 0.62],
      ] as const) {
        const y = h * 0.62;
        g.beginPath();
        g.arc(w * x, y - h * 0.27 * s, w * 0.1 * s, 0, 7);
        g.moveTo(w * x, y - h * 0.21 * s);
        g.lineTo(w * x, y - h * 0.08 * s);
        g.lineTo(w * (x - 0.08 * s), y);
        g.moveTo(w * x, y - h * 0.08 * s);
        g.lineTo(w * (x + 0.08 * s), y);
        g.moveTo(w * (x - 0.12 * s), y - h * 0.15 * s);
        g.lineTo(w * (x + 0.12 * s), y - h * 0.15 * s);
        g.stroke();
      }
      g.fillStyle = '#4fae6a';
      g.beginPath();
      g.arc(w * 0.72, h * 0.86, w * 0.1, 0, 7);
      g.fill();
      g.fillStyle = '#d95f4f';
      g.beginPath();
      g.arc(w * 0.28, h * 0.86, w * 0.1, 0, 7);
      g.fill();
    },
    160,
  );
  screen.rotation.set(-Math.PI / 2, 0, 0.2);
  screen.position.set(PHONE[0], PHONE[1] + 0.003, PHONE[2]);
  group.add(screen);
  const face = screen.material as THREE.MeshBasicMaterial,
    shine = halo('#ffe6a8', 0.42, [PHONE[0], PHONE[1] + 0.03, PHONE[2]]);
  group.add(shine);
  let call = 0;

  return {
    group,
    hero: 'nurse',
    cast: [
      {
        id: 'nurse',
        who: 'salma',
        at: [0, 0, 0],
        turn: -6,
        pose: 'stayRight',
        look: { tint: { cloth: '#f2f5f4', scarf: '#dfeaf0', pants: '#eef2f1' } },
      },
      {
        id: 'patient',
        who: 'chacha',
        at: [HERE.x, HERE.top - 0.07, HERE.feet - 0.03],
        turn: 0,
        pose: 'abed',
        look: { tint: { cloth: '#dfe8e4' } },
      },
      {
        id: 'other',
        who: 'selim',
        at: [NEXT.x, NEXT.top - 0.07, NEXT.feet - 0.03],
        turn: 0,
        pose: 'asleep',
        extra: true,
        look: { tint: { cloth: '#dfe8e4' } },
      },
    ],
    light: { sun: '#fff4da', sunAt: [2.2, 3.4, 2.6], sunPower: 2.5, sky: '#e2ecee', ground: '#a7a79a', fill: 1.15 },
    shots: {
      wide: { target: [0.05, 1.05, -0.2], dir: [0.26, 0.2, 1], radius: 1.5, fov: 50, tall: [-0.3, 1.05, -0.2] },
      row: { target: [0, 1.1, -0.4], dir: [-0.5, 0.18, 1], radius: 2.0, fov: 54, tall: [-0.4, 1.1, -0.3] },
      pair: { target: [-0.46, 1.08, -0.2], dir: [0.5, 0.2, 1], radius: 0.86, fov: 46 },
      face: { target: [0, 1.45, 0.06], dir: [0.3, 0.02, 1], radius: 0.26, fov: 34 },
      patient: { target: [-0.94, 0.8, -0.82], dir: [1, 0.4, 0.66], radius: 0.28, fov: 36 },
      number: { target: [HERE.x, 1.5, Z0 + 0.1], dir: [0.4, 0.06, 1], radius: 0.5, fov: 40 },
      phone: { target: [PHONE[0], PHONE[1], PHONE[2]], dir: [0.06, 1, 0.8], radius: 0.17, fov: 34 },
    },
    marks: { phone: [PHONE[0], PHONE[1] + 0.03, PHONE[2]], number: [HERE.x, 1.62, Z0 + 0.05], bed: [HERE.x, HERE.top + 0.25, -0.2] },
    update(t, dt, moving, _stretch, s, still) {
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      const clock = moving ? t : 1.2,
        dim = 1 - 0.85 * u.uDim.value,
        pose = s.poses.patient ?? 'abed',
        over = pose === 'side' || pose === 'abed',
        here = !s.away.includes('patient');
      flat.visible = here && isLying(pose) && !over;
      turned.visible = here && over;
      other.visible = !s.away.includes('other');
      const want = s.glow.includes('phone') ? 1 : 0;
      call = still ? want : THREE.MathUtils.damp(call, want, 5, dt);
      face.color.setScalar(0.12 + 0.88 * call * dim);
      shine.material.opacity = 0.5 * call * (0.7 + 0.3 * Math.sin(clock * 5)) * dim;
    },
  };
};
