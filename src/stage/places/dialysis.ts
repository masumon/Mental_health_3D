import * as THREE from 'three';
import { Kit, colour, mix, placeMaterial, seeded, tree, type P3 } from '../kit';
import { sky } from './outside';
import type { PlaceMaker } from './types';
import { drawn, frame, halo, wall, type Wall } from './walls';

const X0 = -2.6,
  X1 = 2.6,
  Z0 = -1.3,
  Z1 = 2.6,
  H = 2.9;
const BACK: Wall = { foot: [0, 0, Z0], turn: 0, w: X1 - X0, h: H },
  LEFT: Wall = { foot: [X0, 0, (Z0 + Z1) / 2], turn: 90, w: Z1 - Z0, h: H },
  RIGHT: Wall = { foot: [X1, 0, (Z0 + Z1) / 2], turn: -90, w: Z1 - Z0, h: H };
/** The machine at her left, its screen, the empty chair further on, and the visitor's stool. */
const BOX: P3 = [0.66, 0, -0.3],
  SCREEN: P3 = [BOX[0] - 0.02, 1.36, BOX[2] + 0.225],
  PUMP: P3 = [BOX[0] - 0.05, 0.98, BOX[2] + 0.2],
  CLOCK: P3 = [-0.62, 2.2, Z0 + 0.04],
  NEXT = -1.62;

/**
 * The room where a kidney machine is a morning's work, three days a week. A woman sits beside hers and waits for four hours.
 * `stretch` is how much of the session has gone: the ring round the clock fills with it. The screen with her numbers is lit all the time. Nobody has a screen for the rest of her.
 * Blood is not shown: the lines are plain and go under her blanket.
 */
export const dialysis: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(490),
    shell = new Kit(high),
    k = new Kit(high),
    m = new Kit(high).of('metal');

  const wash = (p: THREE.Vector3) =>
    p.y < 1.2
      ? mix('#b9d3cf', '#a9c6c2', 0.5 + 0.5 * Math.sin(p.x * 1.9 + p.y * 3 + p.z * 1.3))
      : mix('#f4f0e4', '#e8e3d3', 0.5 + 0.5 * Math.sin(p.x * 1.3 + p.y * 2 + p.z));
  wall(shell, wash, BACK, [0.95, 2.05, 1.15, 2.25]);
  frame(shell, '#dfe6e2', BACK, [0.95, 2.05, 1.15, 2.25], high ? 5 : 3);
  wall(shell, wash, LEFT);
  wall(shell, wash, RIGHT);
  shell.add(
    new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 48, 34).rotateX(-Math.PI / 2),
    (p) =>
      Math.abs(((p.x + 9) % 0.6) - 0.3) > 0.293 || Math.abs(((p.z + 9) % 0.6) - 0.3) > 0.293
        ? new THREE.Color('#b7b6aa')
        : mix('#d6d3c6', '#cac7b9', 0.5 + 0.5 * Math.sin(p.x * 3 + p.z * 2)),
    { at: [0, 0, (Z0 + Z1) / 2], of: 'floor' },
  );
  shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 4, 4).rotateX(Math.PI / 2), '#ece9dc', { at: [0, H, (Z0 + Z1) / 2], of: 'plaster' });

  /* Two padded chairs. Hers, and one more that is free this morning. */
  for (const [x, tone] of [
    [0, '#5f8f9a'],
    [NEXT, '#7f9f8a'],
  ] as const) {
    k.soft([0.56, 0.1, 0.56], 0.03, tone, { at: [x, 0.41, 0.06], of: 'plain' })
      .soft([0.54, 0.74, 0.1], 0.035, tone, { at: [x, 0.82, -0.27], turn: [-10, 0, 0], of: 'plain' })
      .soft([0.4, 0.17, 0.09], 0.035, () => mix(tone, '#ffffff', 0.25), { at: [x, 1.24, -0.33], turn: [-10, 0, 0], of: 'plain' });
    for (const a of [-1, 1]) {
      k.soft([0.09, 0.05, 0.5], 0.018, tone, { at: [x + a * 0.33, 0.645, 0.02], of: 'plain' });
      m.rod([x + a * 0.33, 0.06, -0.18], [x + a * 0.33, 0.62, -0.18], 0.014, '#b4bfbd')
        .rod([x + a * 0.33, 0.06, 0.24], [x + a * 0.33, 0.62, 0.24], 0.014, '#b4bfbd')
        .rod([x + a * 0.33, 0.07, -0.26], [x + a * 0.33, 0.07, 0.3], 0.016, '#b4bfbd');
    }
  }
  /* The visitor's stool. */
  k.turned(
    [
      [0, 0],
      [0.17, 0],
      [0.17, 0.03],
      [0, 0.032],
    ],
    '#c9793f',
    { at: [-0.74, 0.42, 0.5], of: 'wood' },
  );
  for (let i = 0; i < 4; i++) {
    const a = i * 1.571 + 0.785;
    m.rod(
      [-0.74 + Math.cos(a) * 0.17, 0, 0.5 + Math.sin(a) * 0.17],
      [-0.74 + Math.cos(a) * 0.13, 0.42, 0.5 + Math.sin(a) * 0.13],
      0.01,
      '#a9b4b2',
    );
  }

  /* The machines: a tall cabinet on wheels, a screen on top, a round pump on the front, a clear bag on a pole. */
  for (const [x, on] of [
    [BOX[0], 1],
    [NEXT + 0.66, 0],
  ] as const) {
    k.soft([0.42, 1.02, 0.4], 0.03, (p) => (p.y > 0.82 ? new THREE.Color('#cfdcdc') : new THREE.Color('#eef2ef')), {
      at: [x, 0.66, BOX[2]],
      of: 'plain',
    });
    k.soft([0.4, 0.3, 0.09], 0.024, '#dbe4e2', { at: [x - 0.02, 1.36, BOX[2] + 0.17], of: 'plain' });
    m.rod([x, 1.15, BOX[2] + 0.12], [x, 1.3, BOX[2] + 0.14], 0.03, '#b4bfbd');
    k.add(new THREE.CylinderGeometry(0.095, 0.1, 0.05, high ? 32 : 18).rotateX(Math.PI / 2), '#9fb4b6', {
      at: [x - 0.05, PUMP[1], PUMP[2] + 0.005],
      of: 'plain',
    });
    for (const a of [-0.16, 0.16]) for (const b of [-0.15, 0.15]) k.ball(0.04, '#4a4f52', { at: [x + a, 0.05, BOX[2] + b] });
    m.rod([x + 0.17, 1.1, BOX[2] - 0.14], [x + 0.17, 1.98, BOX[2] - 0.14], 0.01, '#b4bfbd').rod(
      [x + 0.17, 1.96, BOX[2] - 0.14],
      [x + 0.06, 1.96, BOX[2] - 0.14],
      0.008,
      '#b4bfbd',
    );
    if (on) k.soft([0.12, 0.2, 0.03], 0.014, '#e6f0f0', { at: [x + 0.08, 1.84, BOX[2] - 0.14], of: 'plain' });
  }
  // Two plain lines from the machine go down and under the blanket.
  const lines = new Kit(high);
  for (const a of [-1, 1])
    lines.pipe(
      [
        [PUMP[0] + a * 0.06, PUMP[1] + a * 0.05, PUMP[2] + 0.04],
        [PUMP[0] - 0.05, 0.8, PUMP[2] + 0.16 + a * 0.02],
        [0.42, 0.72, 0.1 + a * 0.02],
        [0.3, 0.7, 0.13 + a * 0.02],
        [0.2, 0.635, 0.15 + a * 0.015],
      ],
      0.0055,
      '#e8d9c8',
      26,
    );

  const cloth = placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide }),
    iron = placeMaterial(u, { roughness: 0.3, metalness: 0.45, grain: 0 });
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
  add(m.merge(), iron);
  add(lines.merge(), placeMaterial(u, { roughness: 0.25, grain: 0 }));

  /* A blanket brought from home, over her lap and down to the shins. */
  const rows: P3[][] = [];
  for (let i = 0; i <= 14; i++) {
    const q = i / 14,
      z = q < 0.62 ? 0.04 + (q / 0.62) * 0.47 : 0.51 + 0.035 * Math.sin(((q - 0.62) / 0.38) * 1.57),
      y = q < 0.62 ? 0.635 : 0.635 - ((q - 0.62) / 0.38) * 0.36;
    rows.push(
      Array.from({ length: 17 }, (_, j) => {
        const w = j / 8 - 1,
          side = Math.max(0, Math.abs(w) - 0.72) / 0.28;
        return [w * 0.29, y - 0.085 * side * side + 0.007 * Math.sin(w * 9 + q * 7), z + (q > 0.62 ? 0.014 * Math.sin(w * 11) : 0)] as P3;
      }),
    );
  }
  add(
    new Kit(high)
      .sheet(
        rows,
        (p) => {
          const a = Math.abs(((p.x + 3) % 0.12) - 0.06),
            b = Math.abs(((p.z + p.y + 3) % 0.12) - 0.06);
          return a < 0.012 || b < 0.012 ? new THREE.Color('#fff0cc') : mix('#d97f5f', '#cf6f58', 0.5 + 0.5 * Math.sin(p.x * 26));
        },
        { of: 'cloth' },
      )
      .merge(),
    cloth,
  );

  const wheel = add(
    new Kit(high)
      .add(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 20).rotateX(Math.PI / 2), '#e8eeec', { of: 'plain' })
      .box([0.118, 0.022, 0.036], '#5f8f9a', { of: 'plain' })
      .box([0.022, 0.118, 0.036], '#5f8f9a', { of: 'plain' })
      .merge(),
    iron,
  );
  wheel.position.set(PUMP[0], PUMP[1], PUMP[2] + 0.04);

  /* The screen: lines that rise and fall, and lamps. No figure is written, so that nobody reads one as their own. */
  const screen = drawn(
    0.34,
    0.24,
    (g, w, h) => {
      g.fillStyle = '#173a44';
      g.fillRect(0, 0, w, h);
      g.lineWidth = 5;
      g.lineCap = g.lineJoin = 'round';
      (['#7fe0b0', '#ffd27a', '#9fd0ff'] as const).forEach((c, i) => {
        const y = h * (0.24 + i * 0.25);
        g.strokeStyle = c;
        g.beginPath();
        for (let j = 0; j <= 40; j++) {
          const x = w * (0.05 + 0.6 * (j / 40));
          g.lineTo(x, y + h * 0.06 * Math.sin(j * (0.55 - i * 0.12) + i));
        }
        g.stroke();
        g.fillStyle = c;
        for (let j = 0; j < 4; j++) {
          const q = h * (0.03 + 0.03 * ((j * 7 + i * 3) % 4));
          g.fillRect(w * (0.72 + j * 0.06), y + h * 0.06 - q, w * 0.036, q);
        }
      });
    },
    420,
  );
  screen.position.set(...SCREEN);
  group.add(screen);
  const lit = halo('#8fe0c0', 0.8, [SCREEN[0], SCREEN[1], SCREEN[2] + 0.05]);
  group.add(lit);

  /* The clock, with a ring that fills as the hours go. */
  const dial = drawn(
    0.4,
    0.4,
    (g, w) => {
      const c = w / 2;
      g.fillStyle = '#fbf7ea';
      g.beginPath();
      g.arc(c, c, c * 0.72, 0, 7);
      g.fill();
      g.lineWidth = w * 0.02;
      g.strokeStyle = '#4a5f66';
      g.stroke();
      g.fillStyle = '#4a5f66';
      for (let i = 0; i < 12; i++) {
        g.beginPath();
        g.arc(c + Math.sin(i * 0.5236) * c * 0.58, c - Math.cos(i * 0.5236) * c * 0.58, i % 3 ? w * 0.012 : w * 0.022, 0, 7);
        g.fill();
      }
    },
    256,
  );
  dial.position.set(...CLOCK);
  group.add(dial);
  const hand = (len: number, w: number) => {
      const g = new THREE.PlaneGeometry(w, len).translate(0, len * 0.42, 0),
        q = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#33474e' }));
      q.position.set(CLOCK[0], CLOCK[1], CLOCK[2] + 0.006);
      group.add(q);
      return q;
    },
    hour = hand(0.075, 0.012),
    minute = hand(0.11, 0.008);
  const beads = Array.from({ length: 24 }, (_, i) => {
    const q = new THREE.Mesh(new THREE.CircleGeometry(0.0085, 12), new THREE.MeshBasicMaterial({ color: '#e0803f' })),
      a = (i / 24) * 6.283;
    q.position.set(CLOCK[0] + Math.sin(a) * 0.17, CLOCK[1] + Math.cos(a) * 0.17, CLOCK[2] + 0.008);
    group.add(q);
    return q;
  });

  const far = new Kit(high);
  tree(far, [1.0, -1.0, -5.0], 5.4, r, 2);
  tree(far, [3.2, -1.0, -6.0], 5.0, r, 2);
  add(far.merge(), placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }), false);
  const dome = sky(u, { top: '#8fc0d8', low: '#f2ead2', glow: '#ffe6b0', sun: new THREE.Vector3(0.5, 0.5, -0.8), cloud: 0.7 });
  group.add(dome);
  let gone = 0,
    look = 0;

  return {
    group,
    hero: 'patient',
    cast: [
      { id: 'patient', who: 'laboni', at: [0, 0, 0], turn: 0, pose: 'gaze', look: { tint: { cloth: '#f2c98a', scarf: '#f7e6c4' } } },
      {
        id: 'nurse',
        who: 'salma',
        at: [0.74, 0, 0.52],
        turn: -128,
        pose: 'standing',
        look: { tint: { cloth: '#f2f5f4', scarf: '#dfeaf0', pants: '#eef2f1' } },
      },
    ],
    light: { sun: '#fff2d2', sunAt: [2.0, 3.2, 2.6], sunPower: 2.4, sky: '#e4edec', ground: '#aaa99c', fill: 1.12 },
    shots: {
      wide: { target: [0.12, 0.98, -0.1], dir: [-0.24, 0.16, 1], radius: 1.24, fov: 48, tall: [0.22, 0.98, -0.1] },
      face: { target: [0, 1.17, 0.06], dir: [-0.34, 0.02, 1], radius: 0.27, fov: 34 },
      body: { target: [0, 0.94, 0.08], dir: [-0.3, 0.06, 1], radius: 0.46, fov: 38 },
      screen: { target: [SCREEN[0] - 0.08, 1.2, SCREEN[2]], dir: [-0.3, 0.06, 1], radius: 0.42, fov: 38 },
      clock: { target: [CLOCK[0], CLOCK[1], CLOCK[2]], dir: [0.1, -0.12, 1], radius: 0.34, fov: 36 },
      nurse: { target: [0.72, 1.42, 0.5], dir: [-1, 0.0, -0.1], radius: 0.32, fov: 38 },
      pair: { target: [0.34, 1.12, 0.2], dir: [-0.62, 0.1, 1], radius: 0.74, fov: 44 },
    },
    marks: { screen: [SCREEN[0], SCREEN[1], SCREEN[2] + 0.04], clock: [CLOCK[0], CLOCK[1], CLOCK[2] + 0.05] },
    update(t, dt, moving, stretch, s, still) {
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      const clock = moving ? t : 1.2,
        dim = 1 - 0.85 * u.uDim.value,
        to = (n: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(n, want, rate, dt));
      gone = to(gone, stretch, 1.4);
      look = to(look, s.glow.includes('screen') ? 1 : 0, 4);
      wheel.rotation.z = -clock * 1.6;
      hour.rotation.z = -((8 + 4 * gone) / 12) * 6.283;
      minute.rotation.z = -4 * gone * 6.283;
      beads.forEach((q, i) => {
        q.visible = i < gone * 24;
        (q.material as THREE.MeshBasicMaterial).color.copy(colour('#e0803f')).multiplyScalar(dim);
      });
      for (const q of [dial, screen]) (q.material as THREE.MeshBasicMaterial).color.setScalar(0.95 * dim);
      for (const q of [hour, minute]) (q.material as THREE.MeshBasicMaterial).color.copy(colour('#33474e')).multiplyScalar(dim);
      lit.material.opacity = (0.12 + 0.4 * look) * (0.9 + 0.1 * Math.sin(clock * 2)) * dim;
    },
  };
};
