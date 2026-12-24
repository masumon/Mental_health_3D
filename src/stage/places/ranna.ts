import * as THREE from 'three';
import { Kit, colour, mix, placeMaterial, smooth, type P3 } from '../kit';
import { city } from './city';
import { softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';

/** A narrow kitchen in a Dhaka flat. She stands at the origin with the counter behind her and faces the camera. */
const X0 = -1.95,
  X1 = 1.95,
  BACK = -1.2,
  FRONT = 1.7,
  H = 2.62;
const TOP = 0.86,
  DEEP = 0.56;
/** Window over the counter, and the door to the rest of the flat. */
const W0 = -1.5,
  W1 = -0.5,
  WY0 = 1.2,
  WY1 = 2.02,
  D0 = 1.12,
  D1 = 1.84,
  DH = 2.04;
const COOKER: P3 = [-0.98, TOP + 0.09, -0.9],
  PHONE: P3 = [0.36, TOP + 0.075, -0.78],
  LIST: P3 = [0.66, 1.44, BACK + 0.012],
  HOOKS = 1.14;
const TIMBER = '#70503a',
  STEEL = '#c3c8c4';

/** Noon: the cooker whistles, the phone rings, someone calls. The same kitchen in the evening has a list on the wall and a hook for the keys. */
const make =
  (evening: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      k = new Kit(high),
      m = new Kit(high).of('metal');
    const lit = evening ? '#ffcf8c' : '#fff1cf';
    // Walls: oil paint up to the shoulder, limewash above, a little soot over the stove.
    const paint = (p: THREE.Vector3) => {
      const c =
        p.y < 1.12
          ? mix('#8fb3a6', '#7b9d92', smooth(0.5, 0, p.y))
          : p.y < 1.15
            ? new THREE.Color('#5f8379')
            : mix('#e6dcc0', '#d3c7a6', 0.5 + 0.5 * Math.sin(p.x * 1.9 + p.y * 2.3 + p.z));
      if (p.z < BACK + 0.02)
        c.lerp(new THREE.Color('#77705f'), 0.42 * smooth(0.55, 0.05, Math.abs(p.x + 0.78)) * smooth(1.0, 1.7, p.y) * smooth(2.5, 1.9, p.y));
      return c.lerp(new THREE.Color(lit), 0.22 * smooth(1.5, 0.3, Math.hypot(p.x + 1, p.y - 1.5)));
    };
    const wall = (x0: number, x1: number, y0: number, y1: number) =>
      k.add(
        new THREE.PlaneGeometry(x1 - x0, y1 - y0, Math.max(2, Math.round((x1 - x0) * 12)), Math.max(2, Math.round((y1 - y0) * 12))),
        paint,
        { at: [(x0 + x1) / 2, (y0 + y1) / 2, BACK] },
      );
    k.of('plaster');
    wall(X0, W0, 0, H);
    wall(W0, W1, 0, WY0);
    wall(W0, W1, WY1, H);
    wall(W1, D0, 0, H);
    wall(D0, D1, DH, H);
    wall(D1, X1, 0, H);
    for (const s of [-1, 1])
      k.add(new THREE.PlaneGeometry(FRONT - BACK, H, 24, 20).rotateY((-s * Math.PI) / 2), paint, {
        at: [s * X1, H / 2, (FRONT + BACK) / 2],
      });
    k.add(new THREE.PlaneGeometry(X1 - X0, FRONT - BACK, 4, 4).rotateX(Math.PI / 2), '#e9e2cd', { at: [0, H, (FRONT + BACK) / 2] });
    // Red oxide floor, polished by years of wiping.
    k.of('floor').add(
      new THREE.PlaneGeometry(X1 - X0, FRONT - BACK, 40, 30).rotateX(-Math.PI / 2),
      (p) =>
        mix('#8f4a3a', '#a65e48', 0.5 + 0.35 * Math.sin(p.x * 2.7) * Math.sin(p.z * 3.1)).lerp(
          new THREE.Color('#6d3a30'),
          0.4 * smooth(-0.35, -0.7, p.z),
        ),
      { at: [0, 0, (FRONT + BACK) / 2] },
    );

    // Counter: a cast slab on brick legs, white tiles behind it.
    const cz = BACK + DEEP / 2,
      cx0 = X0,
      cx1 = 0.98;
    k.of('plain').box([cx1 - cx0, 0.07, DEEP], (p) => mix('#6f7a78', '#8b9592', 0.5 + 0.5 * Math.sin(p.x * 11 + p.z * 17)), {
      at: [(cx0 + cx1) / 2, TOP - 0.035, cz],
    });
    for (const x of [X0 + 0.05, -0.36, cx1 - 0.05])
      k.of('plaster').box([0.09, TOP - 0.07, DEEP - 0.04], '#c9c1a8', { at: [x, (TOP - 0.07) / 2, cz] });
    k.of('plain');
    const tile = 0.14;
    for (let x = cx0 + tile / 2; x < cx1; x += tile)
      for (let y = 0; y < 2; y++)
        k.box([tile - 0.008, tile - 0.008, 0.012], (Math.round(x * 31) + y) % 5 ? '#eceee4' : '#dbe4dc', {
          at: [x, TOP + 0.075 + y * tile, BACK + 0.008],
        });
    // Under the slab: gas cylinder, a basket of potatoes and onions, a jute bag of rice.
    m.turned(
      [
        [0, 0],
        [0.13, 0],
        [0.15, 0.04],
        [0.15, 0.42],
        [0.1, 0.5],
        [0, 0.52],
      ],
      '#b84a35',
      { at: [-1.38, 0.02, cz] },
    )
      .ring(0.075, 0.012, '#8d3626', { at: [-1.38, 0.58, cz], turn: [90, 0, 0] })
      .rod([-1.38, 0.52, cz], [-1.38, 0.63, cz], 0.02, '#b7a25a');
    k.pipe(
      [
        [-1.36, 0.6, cz],
        [-1.2, 0.68, cz + 0.12],
        [-1.06, 0.62, cz - 0.1],
        [-1.02, 0.84, BACK + 0.08],
      ],
      0.009,
      '#3c4245',
      16,
    );
    k.of('straw').turned(
      [
        [0, 0],
        [0.15, 0],
        [0.2, 0.17],
        [0.188, 0.17],
        [0.14, 0.012],
      ],
      '#b08c55',
      { at: [-0.1, 0, cz + 0.03] },
    );
    for (let i = 0; i < 13; i++)
      k.of('plain').ball(0.036 + (i % 3) * 0.006, i % 3 ? '#b48a5b' : '#a14c5a', {
        at: [
          -0.1 + 0.1 * Math.cos(i * 2.4) * ((i % 4) / 4 + 0.2),
          0.13 + (i % 3) * 0.03,
          cz + 0.03 + 0.1 * Math.sin(i * 2.4) * ((i % 4) / 4 + 0.2),
        ],
        scale: [1, 0.85, 1],
      });
    k.of('cloth').soft([0.34, 0.42, 0.26], 0.09, (p) => mix('#b9986a', '#a17f50', 0.5 + 0.5 * Math.sin(p.y * 70) * Math.sin(p.x * 70)), {
      at: [0.55, 0.21, cz],
    });

    // Two burners; the cooker on one, a karai of dal on the other.
    m.soft([0.74, 0.07, 0.36], 0.015, STEEL, { at: [-0.78, TOP + 0.035, -0.9] });
    for (const x of [-0.98, -0.58]) {
      m.ring(0.085, 0.008, '#4a4d4d', { at: [x, TOP + 0.082, -0.9], turn: [90, 0, 0] });
      m.rod([x, TOP + 0.03, -0.72], [x, TOP + 0.03, -0.7], 0.022, '#2f3335');
    }
    m.turned(
      [
        [0, 0],
        [0.105, 0],
        [0.118, 0.02],
        [0.118, 0.13],
        [0.124, 0.135],
        [0.124, 0.15],
        [0.09, 0.172],
        [0.02, 0.18],
        [0, 0.18],
      ],
      '#cfd3cf',
      { at: COOKER },
    )
      .rod([COOKER[0], TOP + 0.225, -0.79], [COOKER[0] + 0.02, TOP + 0.235, -0.56], 0.013, '#25282a')
      .rod([COOKER[0], TOP + 0.265, -0.9], [COOKER[0], TOP + 0.285, -0.9], 0.009, '#8f938f');
    m.turned(
      [
        [0, 0],
        [0.05, 0.005],
        [0.115, 0.045],
        [0.14, 0.085],
        [0.133, 0.087],
        [0.1, 0.045],
        [0, 0.014],
      ],
      '#6c6f6e',
      { at: [-0.58, TOP + 0.09, -0.9] },
    ).turned(
      [
        [0, 0],
        [0.118, 0],
      ],
      '#d9a441',
      { at: [-0.58, TOP + 0.15, -0.9] },
    );
    k.of('wood').rod([-0.6, TOP + 0.14, -0.88], [-0.44, TOP + 0.31, -0.72], 0.008, '#8b5f3c');
    // Steel jug, two glasses, a board with half an onion.
    m.turned(
      [
        [0, 0],
        [0.06, 0],
        [0.07, 0.03],
        [0.066, 0.14],
        [0.042, 0.19],
        [0.05, 0.22],
        [0.045, 0.22],
        [0.037, 0.19],
      ],
      STEEL,
      { at: [0.4, TOP, -1.0] },
    );
    for (const x of [0.52, 0.6])
      m.turned(
        [
          [0, 0],
          [0.027, 0],
          [0.034, 0.1],
          [0.032, 0.1],
          [0.025, 0.004],
        ],
        STEEL,
        { at: [x, TOP, -0.98] },
      );
    k.of('wood').soft([0.32, 0.022, 0.2], 0.008, '#a9764a', { at: [-0.12, TOP + 0.011, -0.82], turn: [0, 9, 0] });
    k.of('plain')
      .ball(0.036, '#d8b7c4', { at: [-0.18, TOP + 0.04, -0.82], scale: [1, 0.75, 1] })
      .ball(0.034, '#b3576c', { at: [-0.06, TOP + 0.045, -0.85] });

    // Shelf of tins and jars, spoons on a rail, a calendar, a clock.
    k.of('wood').box([1.05, 0.025, 0.2], TIMBER, { at: [0.2, 1.72, BACK + 0.1] });
    for (let i = 0; i < 9; i++) {
      const c = ['#c9803a', '#a93f33', '#d9b44a', '#6f7f46', '#e3dac0', '#8a4f2e'][i % 6]!,
        x = -0.24 + i * 0.11,
        h = 0.13 + (i % 3) * 0.02;
      k.of('plain').turned(
        [
          [0, 0],
          [0.038, 0],
          [0.04, 0.01],
          [0.04, h],
          [0.034, h + 0.01],
          [0, h + 0.01],
        ],
        c,
        { at: [x, 1.733, BACK + 0.1] },
      );
      m.turned(
        [
          [0.036, 0],
          [0.036, 0.022],
          [0, 0.025],
        ],
        i % 2 ? '#b5503f' : '#d7d3c4',
        { at: [x, 1.743 + h, BACK + 0.1] },
      );
    }
    m.rod([-0.36, 1.54, BACK + 0.03], [0.34, 1.54, BACK + 0.03], 0.006, STEEL);
    for (let i = 0; i < 5; i++) {
      const x = -0.28 + i * 0.13;
      m.rod([x, 1.53, BACK + 0.035], [x, 1.33, BACK + 0.035], 0.005, STEEL).ball(0.026, STEEL, {
        at: [x, 1.31, BACK + 0.04],
        scale: [1, i % 2 ? 1.3 : 0.9, 0.3],
      });
    }
    k.of('plain')
      .add(new THREE.CylinderGeometry(0.12, 0.12, 0.03, 26).rotateX(Math.PI / 2), '#f3ecd9', { at: [0.88, 2.24, BACK + 0.02] })
      .ring(0.12, 0.012, '#a44a3a', { at: [0.88, 2.24, BACK + 0.034] });
    k.box([0.008, evening ? 0.05 : 0.055, 0.004], '#2f3436', {
      at: [0.88 + (evening ? -0.018 : 0.014), 2.24 + (evening ? -0.02 : 0.024), BACK + 0.04],
      turn: [0, 0, evening ? 160 : -32],
    }).box([0.007, 0.085, 0.004], '#2f3436', { at: [0.88, 2.28, BACK + 0.042] });

    // Her answer scripts: a leaning tower with a red pen on top. By evening they are in a bag by the door.
    for (let i = 0; i < 12; i++)
      if (!evening)
        k.of('plain').box([0.21, 0.014, 0.28], i % 4 ? '#ece6d3' : '#a9bfc4', {
          at: [-1.62 + 0.012 * Math.sin(i * 1.9), TOP + 0.008 + i * 0.0145, -0.87 + 0.01 * Math.cos(i * 2.3)],
          turn: [0, 7 * Math.sin(i * 1.3), 0],
        });
    if (!evening) k.rod([-1.68, TOP + 0.187, -0.82], [-1.56, TOP + 0.187, -0.9], 0.005, '#b8352c');
    else
      k.of('cloth')
        .soft([0.32, 0.27, 0.12], 0.035, '#546f77', { at: [0.98, 0.135, -1.06], turn: [-6, 0, 0] })
        .pipe(
          [
            [0.88, 0.26, -1.06],
            [0.9, 0.4, -1.1],
            [1.06, 0.4, -1.1],
            [1.08, 0.26, -1.06],
          ],
          0.01,
          '#3f555c',
          12,
        );

    // A rail with three hooks. At noon it is empty.
    k.of('wood').box([0.3, 0.05, 0.02], TIMBER, { at: [LIST[0], HOOKS, BACK + 0.012] });
    for (const x of [-0.1, 0, 0.1])
      m.pipe(
        [
          [LIST[0] + x, HOOKS + 0.005, BACK + 0.022],
          [LIST[0] + x, HOOKS - 0.01, BACK + 0.05],
          [LIST[0] + x, HOOKS + 0.012, BACK + 0.055],
        ],
        0.004,
        '#c9a75c',
        8,
      );
    if (evening) {
      m.ring(0.018, 0.0025, '#c9a75c', { at: [LIST[0], HOOKS - 0.022, BACK + 0.05] });
      for (const [x, a] of [
        [-0.008, 10],
        [0.012, -12],
      ] as const)
        m.box([0.011, 0.055, 0.003], x < 0 ? '#c9a75c' : '#b9bfba', {
          at: [LIST[0] + x, HOOKS - 0.065, BACK + 0.05],
          turn: [0, 0, a],
        }).ring(0.011, 0.003, x < 0 ? '#c9a75c' : '#b9bfba', { at: [LIST[0] + x, HOOKS - 0.036, BACK + 0.05] });
      // Glasses in a case, on the same rail's end of the counter.
      k.of('plain').soft([0.15, 0.035, 0.06], 0.012, '#7c4a3a', { at: [0.8, TOP + 0.018, -0.86], turn: [0, -14, 0] });
    }

    // The door leaf stands open to a corridor with a lamp.
    k.of('wood');
    for (const x of [D0, D1]) k.box([0.07, DH, 0.12], TIMBER, { at: [x, DH / 2, BACK] });
    k.box([D1 - D0 + 0.07, 0.07, 0.12], TIMBER, { at: [(D0 + D1) / 2, DH, BACK] });
    k.of('plaster')
      .add(
        new THREE.PlaneGeometry(1.7, H, 10, 12),
        (p) => mix(evening ? '#f0cf97' : '#dfd3b5', '#b7a884', smooth(0.3, 1.4, Math.hypot(p.x - 1.5, p.y - 1.8))),
        { at: [1.5, H / 2, BACK - 1.5] },
      )
      .add(new THREE.PlaneGeometry(1.5, H).rotateY(Math.PI / 2), '#cbbd99', { at: [0.72, H / 2, BACK - 0.75] })
      .add(new THREE.PlaneGeometry(1.5, H).rotateY(-Math.PI / 2), '#c3b48f', { at: [2.3, H / 2, BACK - 0.75] })
      .add(new THREE.PlaneGeometry(1.6, 1.5).rotateX(Math.PI / 2), '#cfc4a6', { at: [1.5, H, BACK - 0.75] });
    k.of('floor').add(new THREE.PlaneGeometry(1.6, 1.5).rotateX(-Math.PI / 2), '#80463a', { at: [1.5, 0, BACK - 0.75] });
    // Window: wooden frame, iron bars, a pot of coriander on the sill.
    k.of('wood');
    for (const x of [W0, W1]) k.box([0.05, WY1 - WY0 + 0.05, 0.09], TIMBER, { at: [x, (WY0 + WY1) / 2, BACK] });
    for (const y of [WY0, WY1]) k.box([W1 - W0 + 0.05, 0.05, 0.11], TIMBER, { at: [(W0 + W1) / 2, y, BACK] });
    for (let i = 1; i < 8; i++)
      m.rod([W0 + (i * (W1 - W0)) / 8, WY0, BACK - 0.02], [W0 + (i * (W1 - W0)) / 8, WY1, BACK - 0.02], 0.006, '#4d5a5c');
    k.of('earth').turned(
      [
        [0, 0],
        [0.045, 0],
        [0.06, 0.08],
        [0.054, 0.08],
        [0.04, 0.065],
      ],
      '#b86f4c',
      { at: [-0.62, WY0 + 0.025, BACK + 0.06] },
    );
    for (let i = 0; i < 16; i++)
      k.of('leaf').ball(0.016, i % 2 ? '#5f8f47' : '#84ad58', {
        at: [-0.62 + 0.045 * Math.cos(i * 2.4), WY0 + 0.13 + (i % 5) * 0.018, BACK + 0.06 + 0.04 * Math.sin(i * 2.4)],
        scale: [1, 0.4, 0.8],
        turn: [18 * Math.sin(i), i * 50, 0],
      });

    // The mother-in-law's chair, and her betel box on a low stool.
    const chair = new Kit(high).of('plain');
    chair
      .soft([0.44, 0.06, 0.42], 0.025, '#a8503f', { at: [0, 0.375, 0] })
      .soft([0.42, 0.42, 0.05], 0.025, '#a8503f', { at: [0, 0.76, -0.225], turn: [-7, 0, 0] });
    for (const s of [-0.19, 0.19])
      chair.rod([s, 0, 0.18], [s, 0.36, 0.17], 0.016, '#8d4133').rod([s, 0, -0.2], [s, 0.6, -0.21], 0.016, '#8d4133');
    k.add(chair.merge(), null, { at: [-1.12, 0, 0.3], turn: [0, 48, 0] });
    k.of('wood').turned(
      [
        [0, 0],
        [0.13, 0],
        [0.12, 0.3],
        [0.15, 0.32],
        [0.15, 0.35],
        [0, 0.35],
      ],
      TIMBER,
      { at: [-1.62, 0, 0.42] },
    );
    m.turned(
      [
        [0, 0],
        [0.075, 0],
        [0.08, 0.05],
        [0.05, 0.075],
        [0, 0.08],
      ],
      '#c2a35a',
      { at: [-1.62, 0.35, 0.42] },
    );

    const room = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide })),
      metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.32, metalness: 0.5, grain: 0 }));
    for (const x of [room, metal]) {
      x.castShadow = x.receiveShadow = true;
      x.frustumCulled = false;
      group.add(x);
    }

    // The list the boy wrote, in the evening only. Strokes of a pen, not words to read.
    if (evening) {
      const l = new Kit(high).of('plain'),
        hand = seededLines;
      l.box([0.27, 0.37, 0.003], '#fbf4df', { at: LIST, turn: [0, 0, -1.2] }).box([0.05, 0.02, 0.006], '#c9a75c', {
        at: [LIST[0], LIST[1] + 0.18, LIST[2] + 0.003],
      });
      hand.forEach((w, i) => {
        const y = LIST[1] + 0.125 - i * 0.056;
        l.ring(0.011, 0.002, '#2f6a5a', { at: [LIST[0] - 0.1, y, LIST[2] + 0.004] }).box([w, 0.007, 0.002], '#33424a', {
          at: [LIST[0] - 0.075 + w / 2, y, LIST[2] + 0.004],
          turn: [0, 0, i % 2 ? 0.7 : -0.5],
        });
        if (i < 3)
          l.rod([LIST[0] - 0.106, y, LIST[2] + 0.006], [LIST[0] - 0.1, y - 0.007, LIST[2] + 0.006], 0.0022, '#2f6a5a').rod(
            [LIST[0] - 0.1, y - 0.007, LIST[2] + 0.006],
            [LIST[0] - 0.087, y + 0.012, LIST[2] + 0.006],
            0.0022,
            '#2f6a5a',
          );
      });
      const paper = new THREE.Mesh(l.merge(), placeMaterial(u, { grain: 0.02 }));
      paper.frustumCulled = false;
      group.add(paper);
    }

    // The phone leans on the jug at noon and rings; in the evening it lies face down in a bowl.
    const body = new Kit(high).of('plain');
    body.soft([0.078, 0.15, 0.009], 0.004, '#23282b');
    const phone = new THREE.Mesh(body.merge(), placeMaterial(u, { roughness: 0.3, grain: 0 })),
      glass = new THREE.Mesh(new THREE.PlaneGeometry(0.068, 0.138), new THREE.MeshBasicMaterial({ color: '#8fe0c8' }));
    phone.add(glass);
    glass.position.z = 0.0052;
    phone.position.set(...PHONE);
    phone.rotation.set(-0.24, 0.1, 0);
    if (evening) {
      phone.position.set(0.14, TOP + 0.03, -0.86);
      phone.rotation.set(Math.PI / 2, 0, 0.4);
    }
    group.add(phone);

    // The weight on the cooker, and steam. Light behind the window and from the corridor.
    const cap = new Kit(high).of('metal');
    cap.turned(
      [
        [0, 0],
        [0.015, 0],
        [0.018, 0.02],
        [0.012, 0.035],
        [0, 0.036],
      ],
      '#3a3f41',
    );
    const weight = new THREE.Mesh(cap.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.5, grain: 0 }));
    weight.position.set(COOKER[0], TOP + 0.285, COOKER[2]);
    group.add(weight);
    const dot = softDot(),
      glow = (at: P3, size: number, color: string, opacity: number) => {
        const s = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: dot, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }),
        );
        s.position.set(...at);
        s.scale.setScalar(size);
        group.add(s);
        return s;
      };
    const lamp = glow([1.5, 2.15, BACK - 1.1], 1.7, '#ffd08a', evening ? 0.6 : 0.25);
    if (evening) glow([-0.1, 2.35, -0.5], 1.5, '#ffd79a', 0.45);
    const ring = glow([PHONE[0], PHONE[1] + 0.02, PHONE[2] + 0.05], 0.42, '#8fe0c8', 0);
    const puffs = evening
      ? []
      : Array.from({ length: high ? 14 : 8 }, () => {
          const s = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: dot, color: '#f4f1e6', transparent: true, opacity: 0, depthWrite: false }),
          );
          s.renderOrder = 7;
          group.add(s);
          return s;
        });

    const dome = sky(
      u,
      evening
        ? { top: '#3b4a78', low: '#e0a27a', glow: '#ffb070', sun: new THREE.Vector3(-0.5, 0.08, -1), cloud: 0.6 }
        : { top: '#7fb2cf', low: '#e9e2c6', glow: '#fff0c8', sun: new THREE.Vector3(-0.6, 0.9, -0.7), cloud: 0.6 },
    );
    const town = city(u, {
      high,
      night: evening,
      seed: 31,
      count: high ? 9 : 6,
      base: -10,
      at: (i, r) => ({ x: -9 + i * 2.6 + r(), z: -11 - r() * 9, turn: (r() - 0.5) * 0.3, w: 3.6 + r() * 2, h: 9 + r() * 9 }),
    });
    group.add(dome, town);

    // A spot only where its thing is at that time of day: the scripts at noon, the list and the keys in the evening, the phone in its bowl then.
    const marks: Record<string, P3> = {
      cooker: [COOKER[0], TOP + 0.24, -0.86],
      son: [1.47, 1.35, BACK + 0.14],
      near: [0.7, 1.2, 0.14],
      ma: [-1.08, 1.02, 0.36],
      window: [-0.95, 1.55, BACK],
      'hot-neck': [0.05, 1.27, 0.03],
      phone: evening ? [phone.position.x, phone.position.y + 0.03, phone.position.z] : [PHONE[0], PHONE[1] + 0.03, PHONE[2] + 0.03],
    };
    if (evening) {
      marks.list = [LIST[0], LIST[1], LIST[2] + 0.03];
      marks.keys = [LIST[0], HOOKS - 0.05, BACK + 0.07];
    } else marks.khata = [-1.62, TOP + 0.2, -0.84];
    return {
      group,
      hero: 'hero',
      cast: [
        { id: 'hero', who: 'jamila', at: [0, 0, 0], turn: 4, pose: evening ? 'free' : 'wonder' },
        // The boy: first a call from the door, later beside her. A scene shows one of the two.
        { id: 'door', who: 'rafi', at: [1.47, 0, BACK + 0.02], turn: -40, pose: 'lost' },
        { id: 'near', who: 'rafi', at: [0.72, 0, 0.02], turn: -32, pose: evening ? 'free' : 'standing' },
        { id: 'ma', who: 'dadi', at: [-1.12, 0, 0.3], turn: 48, pose: 'sit' },
      ],
      light: evening
        ? { sun: '#ffd09a', sunAt: [-1.6, 2.9, 3.2], sunPower: 2.4, sky: '#c4b8b4', ground: '#8a6650', fill: 1.35 }
        : { sun: '#fff0d2', sunAt: [-2.4, 2.8, 3.1], sunPower: 2.8, sky: '#dbe6e2', ground: '#9a7360', fill: 1.55 },
      shots: {
        wide: { target: [0.06, 1.1, -0.25], tall: [0.02, 1.1, -0.2], dir: [0.1, 0.13, 1], radius: 1.04, fov: 48 },
        face: { target: [0, 1.38, 0.05], dir: [-0.36, 0.02, 1], radius: 0.27, fov: 34 },
        neck: { target: [0, 1.22, 0.02], dir: [0.52, 0.12, 1], radius: 0.38, fov: 38 },
        stove: { target: [-0.82, 1.04, -0.88], dir: [-0.16, 0.3, 1], radius: 0.38, fov: 40 },
        phone: { target: [0.4, 0.98, -0.85], dir: [0.3, 0.24, 1], radius: 0.24, fov: 36 },
        list: { target: [0.62, 1.32, -1.14], dir: [0.12, 0.03, 1], radius: 0.34, fov: 38 },
        door: { target: [1.42, 1.14, -1.08], dir: [-0.3, 0.06, 1], radius: 0.6, fov: 42 },
        pair: { target: [0.36, 1.2, 0], dir: [-0.04, 0.07, 1], radius: 0.6, fov: 42 },
        ma: { target: [-1.08, 0.88, 0.32], dir: [0.5, 0.1, 1], radius: 0.42, fov: 40 },
        three: { target: [-0.2, 1.04, 0], tall: [-0.24, 1.02, 0], dir: [0.06, 0.1, 1], radius: 1.12, fov: 48 },
        window: { target: [-0.95, 1.5, -1.15], dir: [0.34, 0.02, 1], radius: 0.6, fov: 44 },
      },
      marks,
      update(t, _dt, moving, _stretch, s, still) {
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        const live = moving && !still;
        lamp.material.opacity = (evening ? 0.6 : 0.25) * (live ? 0.94 + 0.06 * Math.sin(t * 1.3) : 1);
        if (evening) {
          ring.material.opacity = 0;
          return;
        }
        // The cooker gathers and lets go every seven seconds or so.
        const beat = still ? 0.72 : (t % 7) / 7,
          hiss = THREE.MathUtils.smoothstep(beat, 0.5, 0.62) * (1 - THREE.MathUtils.smoothstep(beat, 0.86, 0.98));
        weight.position.y = TOP + 0.285 + 0.006 * hiss * (live ? 0.5 + 0.5 * Math.sin(t * 31) : 1);
        weight.rotation.y = t * 2.2 * hiss;
        puffs.forEach((p, i) => {
          const q = still ? (i + 0.5) / puffs.length : (t * 0.75 + i / puffs.length) % 1;
          p.position.set(
            COOKER[0] + 0.05 * Math.sin(i * 2.1 + t * 0.6) * (0.3 + q),
            TOP + 0.32 + 0.62 * q,
            COOKER[2] + 0.04 * Math.cos(i * 1.7) * q,
          );
          p.scale.setScalar(0.05 + 0.24 * q);
          p.material.opacity = 0.34 * hiss * (1 - q) * smooth(0, 0.12, q);
        });
        // A call comes in: the screen breathes slowly and the phone trembles on the slab.
        const call = s.glow.includes('phone') || s.poses.hero === undefined ? 1 : 0.35,
          wave = still ? 0.8 : 0.5 + 0.5 * Math.sin(t * 2.6);
        ring.material.opacity = 0.55 * call * wave;
        glass.material.color.copy(colour('#2c4a44')).lerp(colour('#9ff0d8'), 0.25 + 0.75 * call * wave);
        phone.position.x = PHONE[0] + (live ? 0.0012 * call * wave * Math.sin(t * 47) : 0);
      },
    };
  };
/** Lengths of the lines on the list, as a boy's quick hand leaves them. */
const seededLines = [0.13, 0.16, 0.11, 0.15, 0.09];
export const ranna = make(false);
export const bikel = make(true);
