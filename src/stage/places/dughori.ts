import * as THREE from 'three';
import { Kit, colour, board, grass, hut, mix, palm, placeMaterial, seeded, smooth, tree, type P3 } from '../kit';
import { fields, sky } from './outside';
import { drawn, frame, halo, wall, type Gap, type Wall } from './walls';
import type { PlaceMaker } from './types';

/** Back wall with one opening on each side of the clocks: the window that looks on the neighbours, and the door to the yard. */
const X0 = -2.1,
  X1 = 2.9,
  Z0 = -1.12,
  Z1 = 2.4,
  H = 2.62,
  YARD = -0.3,
  SEAT = 0.43;
const W0 = -1.16,
  W1 = -0.28,
  WY0 = 0.98,
  WY1 = 1.9,
  D0 = 1.86,
  D1 = 2.6,
  DH = 1.98;
const WOOD = '#6f4c34',
  MINT = '#4f8578';
/** The clock set to where he is, and the one set to home. */
const HIS: P3 = [0.08, 1.74, Z0 + 0.02],
  HOME: P3 = [0.56, 1.74, Z0 + 0.02],
  FACE = 0.13;
const KHATA: P3 = [0.35, SEAT + 0.012, -0.12],
  PAKHA: P3 = [-0.4, SEAT + 0.085, -0.02],
  MORA: P3 = [-1.02, 0, 0.72],
  PHONE: P3 = [0.24, SEAT + 0.014, 0.05],
  RICE: P3 = [0.5, 0.29, 0.82];
/** The neighbours' three windows: where they belong, and where they seem to be when every one of them is looking. */
const FAR: P3[] = [
    [-2.5, 1.2, -5.3],
    [-1.72, 1.2, -5.3],
    [-0.94, 1.2, -5.3],
  ],
  NEAR: P3[] = [
    [-1.12, 1.36, -1.86],
    [-0.8, 1.6, -2.1],
    [-0.46, 1.34, -1.8],
  ];

/**
 * The room of a woman whose husband works abroad. Two clocks hang side by side: home, and three hours behind. While they
 * talk, a thread of light runs from her phone through his clock and out of the window. `stretch` is how watched she feels: the neighbours'
 * windows open, leave their wall and come up to hers. Each thing touched (`clock`, `khata`, `mora`, `pakha`) shuts one of them.
 */
const room =
  (night: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      r = seeded(52),
      shell = new Kit(high),
      k = new Kit(high),
      m = new Kit(high).of('metal'),
      out = new Kit(high);
    const things = placeMaterial(u, { grain: 0.08, side: THREE.DoubleSide }),
      glossy = placeMaterial(u, { roughness: 0.38, metalness: 0.32, grain: 0, side: THREE.DoubleSide });
    const mesh = (g: Kit, mat: THREE.Material, cast = true) => {
      const x = new THREE.Mesh(g.merge(), mat);
      x.castShadow = cast;
      x.receiveShadow = true;
      x.frustumCulled = false;
      return x;
    };
    const grain = (p: THREE.Vector3) => mix(WOOD, '#94694a', 0.5 + 0.5 * Math.sin(p.x * 39 + Math.sin(p.z * 7) * 2));
    const mid = (X0 + X1) / 2,
      zm = (Z0 + Z1) / 2;

    /* The house his money built so far: plastered inside, the paint new and a little too bright, damp only at the foot. */
    const paint = (p: THREE.Vector3) =>
      mix('#a9cfc2', '#94bdb0', 0.5 + 0.5 * Math.sin(p.x * 1.7 + p.y * 2.3 + p.z)).lerp(
        new THREE.Color('#7f8f7f'),
        0.45 * smooth(0.4, 0, p.y + 0.05 * Math.sin(p.x * 7)),
      );
    const back: Wall = { foot: [mid, 0, Z0], turn: 0, w: X1 - X0, h: H },
      left: Wall = { foot: [X0, 0, zm], turn: 90, w: Z1 - Z0, h: H },
      right: Wall = { foot: [X1, 0, zm], turn: -90, w: Z1 - Z0, h: H };
    // The back wall has two openings, so it is made of two walls that meet between them.
    const SPLIT = 1.2,
      west: Wall = { foot: [(X0 + SPLIT) / 2, 0, Z0], turn: 0, w: SPLIT - X0, h: H },
      east: Wall = { foot: [(SPLIT + X1) / 2, 0, Z0], turn: 0, w: X1 - SPLIT, h: H };
    const pane: Gap = [W0 - west.foot[0], W1 - west.foot[0], WY0, WY1],
      way: Gap = [D0 - east.foot[0], D1 - east.foot[0], 0, DH];
    wall(shell, paint, west, pane);
    wall(shell, paint, east, way);
    wall(shell, paint, left);
    wall(shell, paint, right);
    frame(shell, WOOD, west, pane, 6);
    frame(shell, WOOD, east, way);
    shell.add(
      new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 26, 20).rotateX(-Math.PI / 2),
      (p) => mix('#a85f4c', '#8d4d3e', 0.5 + 0.5 * Math.sin(p.x * 2.2) * Math.sin(p.z * 2.6)),
      { at: [mid, 0, zm], of: 'floor' },
    );
    shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(Math.PI / 2), '#b9b3a2', { at: [mid, H, zm], of: 'plain' });
    shell.box([X1 - X0, 0.1, 0.02], '#4d7f74', { at: [mid, 0.05, back.foot[2] + 0.012], of: 'plain' });
    // Shutters folded back outside, and a door leaf that stands open.
    for (const [x, s] of [
      [W0, -1],
      [W1, 1],
    ] as const)
      shell.box([0.42, WY1 - WY0 - 0.04, 0.03], MINT, { at: [x + s * 0.24, (WY0 + WY1) / 2, Z0 - 0.06], of: 'wood' });
    shell.box([0.04, DH - 0.04, 0.72], MINT, { at: [D1 + 0.02, DH / 2, Z0 - 0.38], of: 'wood' });

    /* The bed she sits on: wide enough for three, two pillows. */
    k.box([2.62, 0.06, 1.12], grain, { at: [0.36, 0.33, -0.42], of: 'wood' });
    for (const x of [-0.9, 1.6]) for (const z of [-0.92, 0.08]) k.box([0.07, 0.33, 0.07], WOOD, { at: [x, 0.165, z], of: 'wood' });
    k.soft(
      [2.56, 0.08, 1.1],
      0.035,
      (p) => {
        const a = Math.sin(p.x * 24) * Math.sin(p.z * 24);
        return a > 0.6
          ? new THREE.Color('#b8504a')
          : a < -0.62
            ? new THREE.Color('#3f7a78')
            : mix('#ead9b4', '#dcc89e', 0.5 + 0.5 * Math.sin(p.x * 3));
      },
      { at: [0.36, 0.392, -0.42] },
    );
    k.soft([0.34, 0.1, 0.46], 0.045, '#eee4cf', { at: [-0.66, SEAT + 0.05, -0.62], turn: [0, 5, 0] }).soft(
      [0.34, 0.1, 0.42],
      0.045,
      '#c9dce0',
      { at: [night ? 0.44 : 0.3, SEAT + 0.045, -0.6], turn: [0, -4, 0] },
    );
    // At night a thin stitched quilt lies over the child's legs.
    if (night)
      k.sheet(
        Array.from({ length: 9 }, (_, i) =>
          Array.from({ length: 11 }, (_, j) => {
            const v = (j / 10) * 2 - 1;
            return [
              0.86 + (i / 8) * 0.68,
              SEAT + 0.02 + 0.13 * Math.sqrt(Math.max(0, 1 - v * v)) * (1 - 0.25 * (i / 8)) + 0.006 * Math.sin(i * 2.1 + j * 1.3),
              -0.56 + v * 0.27,
            ] as P3;
          }),
        ),
        (p) => (Math.sin(p.x * 60) > 0.7 ? new THREE.Color('#e7dcc0') : mix('#b65a4e', '#4a7a82', 0.5 + 0.5 * Math.sin(p.z * 26))),
        { of: 'cloth' },
      );
    // The low table with a covered plate, and a cane stool for whoever comes.
    k.box([0.44, 0.03, 0.32], grain, { at: [RICE[0], RICE[1] - 0.015, RICE[2]], of: 'wood' });
    for (const x of [-0.19, 0.19])
      for (const z of [-0.13, 0.13]) k.box([0.035, 0.27, 0.035], WOOD, { at: [RICE[0] + x, 0.13, RICE[2] + z], of: 'wood' });
    m.turned(
      [
        [0, 0.004],
        [0.095, 0.004],
        [0.122, 0.022],
        [0.126, 0.02],
        [0.098, 0],
        [0, 0],
      ],
      '#c3cbca',
      { at: RICE },
      high ? 32 : 18,
    );
    k.turned(
      [
        [0.085, 0],
        [0.066, 0.03],
        [0.03, 0.045],
        [0, 0.048],
      ],
      (p) => mix('#f5f0e2', '#e2dac4', 0.5 + 0.5 * Math.sin(p.x * 210) * Math.sin(p.z * 190)),
      { at: [RICE[0], RICE[1] + 0.006, RICE[2]], of: 'plain' },
    ).ball(0.024, '#c4872f', { at: [RICE[0] + 0.05, RICE[1] + 0.034, RICE[2] + 0.03], scale: [1, 0.6, 1] });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 6.283,
        b = a + 1.1;
      k.rod(
        [MORA[0] + Math.cos(a) * 0.17, 0.02, MORA[2] + Math.sin(a) * 0.17],
        [MORA[0] + Math.cos(b) * 0.17, 0.4, MORA[2] + Math.sin(b) * 0.17],
        0.007,
        '#c79a58',
      );
    }
    for (const y of [0.02, 0.21, 0.4]) k.ring(y === 0.21 ? 0.15 : 0.175, 0.011, '#a87c42', { at: [MORA[0], y, MORA[2]], turn: [90, 0, 0] });
    k.turned(
      [
        [0, SEAT],
        [0.16, SEAT - 0.004],
        [0.176, SEAT - 0.022],
        [0, SEAT - 0.024],
      ],
      (p) => (Math.sin(Math.atan2(p.z - MORA[2], p.x - MORA[0]) * 14) > 0 ? new THREE.Color('#b8504a') : new THREE.Color('#e3bf7a')),
      { at: [MORA[0], 0, MORA[2]], of: 'cloth' },
    );
    // The three of them, four years ago, in a frame. No face is drawn, only who stands where.
    const photo = drawn(0.24, 0.3, (g, w, h) => {
      g.fillStyle = '#8a5a34';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#e9ddc2';
      g.fillRect(w * 0.08, h * 0.065, w * 0.84, h * 0.87);
      g.fillStyle = '#a9c6bd';
      g.fillRect(w * 0.13, h * 0.11, w * 0.74, h * 0.78);
      for (const [x, y, s, c] of [
        [0.37, 0.4, 1, '#4b6f9c'],
        [0.64, 0.44, 0.94, '#c2566a'],
        [0.53, 0.66, 0.42, '#e3b04a'],
      ] as const) {
        g.fillStyle = c;
        g.beginPath();
        g.ellipse(w * x, h * (y + 0.27 * s), w * 0.15 * s, h * 0.19 * s, 0, 0, 7);
        g.fill();
        g.fillStyle = '#3a2820';
        g.beginPath();
        g.arc(w * x, h * y, w * 0.085 * s, 0, 7);
        g.fill();
        g.fillStyle = '#b98360';
        g.beginPath();
        g.arc(w * x, h * (y + 0.016 * s), w * 0.066 * s, 0, 7);
        g.fill();
      }
    });
    photo.position.set(0.98, 1.5, Z0 + 0.014);
    group.add(photo);
    const photoInk = photo.material as THREE.MeshBasicMaterial;

    /* His shirt on its nail, washed and ironed every month, and sandals nobody wears. They are gone from the wall when he is home. */
    const his = new THREE.Group(),
      hk = new Kit(high),
      rows: P3[][] = [];
    for (let i = 0; i <= 12; i++)
      rows.push(
        Array.from(
          { length: 15 },
          (_, j) =>
            [
              -1.6 + (j / 14 - 0.5) * 0.46 * (0.3 + 0.7 * smooth(0, 3, i)),
              1.88 - (i / 12) * 0.74,
              Z0 + 0.06 + 0.02 * Math.sin(j * 1.35) * (0.35 + i / 14),
            ] as P3,
        ),
      );
    hk.sheet(
      rows,
      (p) => (Math.sin(p.x * 90) > 0.86 ? new THREE.Color('#e8eef0') : mix('#7f9fc0', '#6a8bae', 0.5 + 0.5 * Math.sin(p.x * 30))),
      { of: 'cloth' },
    );
    for (const s of [-1, 1])
      hk.sheet(
        Array.from({ length: 5 }, (_, i) =>
          Array.from(
            { length: 4 },
            (_, j) =>
              [
                -1.6 + s * (0.2 + 0.05 * (i / 4) + 0.05 * (j / 3)),
                1.76 - i * 0.075 - j * 0.02,
                Z0 + 0.055 + 0.012 * Math.sin(j * 1.8),
              ] as P3,
          ),
        ),
        '#7495b8',
        { of: 'cloth' },
      );
    hk.rod([-1.6, 1.885, Z0], [-1.6, 1.895, Z0 + 0.075], 0.006, '#8c8f8e');
    for (const x of [1.62, 1.74])
      hk.soft([0.088, 0.024, 0.25], 0.011, '#5b4334', { at: [x, 0.014, Z0 + 0.24], turn: [0, x > 1.7 ? -4 : 3, 0] }).pipe(
        [
          [x - 0.036, 0.026, Z0 + 0.24],
          [x, 0.058, Z0 + 0.29],
          [x + 0.036, 0.026, Z0 + 0.24],
        ],
        0.007,
        '#2f2723',
        10,
      );
    his.add(mesh(hk, things));
    group.add(his);

    /* Two clocks. The hands are separate, so that time really passes on both. */
    const clock = (at: P3, rim: string, hour: number, minute: number, name: string) => {
      const g = new THREE.Group(),
        b = new Kit(high),
        hands = [new THREE.Group(), new THREE.Group()] as const;
      b.turned(
        [
          [0, 0],
          [FACE + 0.016, 0],
          [FACE + 0.018, 0.03],
          [FACE, 0.036],
          [FACE - 0.004, 0.028],
          [0, 0.028],
        ],
        (p) => (Math.hypot(p.x, p.y) > FACE - 0.006 ? new THREE.Color(rim) : new THREE.Color('#f7f1de')),
        { turn: [90, 0, 0], of: 'plain' },
        high ? 48 : 26,
      );
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        b.box([i % 3 ? 0.005 : 0.009, i % 3 ? 0.012 : 0.02, 0.003], '#3a332c', {
          at: [Math.sin(a) * (FACE - 0.022), Math.cos(a) * (FACE - 0.022), 0.031],
          turn: [0, 0, -i * 30],
          of: 'plain',
        });
      }
      g.add(mesh(b, things));
      for (const [i, l, w] of [
        [0, 0.06, 0.011],
        [1, 0.092, 0.007],
      ] as const) {
        const q = new Kit(high);
        q.box([w, l, 0.004], '#2d2824', { at: [0, l / 2 - 0.01, 0.036 + i * 0.004], of: 'plain' }).ball(0.008, '#2d2824', {
          at: [0, 0, 0.038],
        });
        hands[i].add(mesh(q, things, false));
        g.add(hands[i]);
      }
      const sign = board(name, 0.19, 0.06, '#3a332c', '#efe3c4', u);
      sign.position.set(0, -FACE - 0.06, 0.012);
      g.add(sign);
      g.position.set(...at);
      group.add(g);
      const from = hour * 60 + minute;
      return (extra: number) => {
        const now = from + extra;
        hands[0].rotation.z = (-now / 720) * Math.PI * 2;
        hands[1].rotation.z = (-(now % 60) / 60) * Math.PI * 2;
      };
    };
    // The Gulf is three hours behind: 5:20 here is 2:20 there, and ten past two at night is ten past eleven.
    const there = clock(HIS, '#c98a3a', night ? 11 : 2, night ? 10 : 20, 'রিয়াদ'),
      here = clock(HOME, '#3f7a78', night ? 2 : 5, night ? 10 : 20, 'বাড়ি');

    /* The thread: from her phone, through his clock, out of the window and over the roofs. */
    const path = new THREE.CatmullRomCurve3(
      [
        PHONE,
        [0.2, 0.9, -0.42],
        [0.1, 1.42, -0.9],
        [HIS[0], HIS[1], Z0 + 0.08],
        [-0.24, 1.8, Z0 + 0.1],
        [-0.6, 1.7, Z0 - 0.1],
        [-1.5, 2.3, -3.2],
        [-3.4, 4.6, -9],
      ].map((p) => new THREE.Vector3(...(p as P3))),
    );
    const line = new THREE.Mesh(
      new THREE.TubeGeometry(path, high ? 110 : 60, 0.0055, 6),
      new THREE.MeshBasicMaterial({ color: '#ffd48a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    line.frustumCulled = false;
    line.renderOrder = 5;
    const beads = [0, 1, 2].map(() => {
      const s = halo('#ffe2a6', 0.13, PHONE);
      group.add(s);
      return s;
    });
    group.add(line);

    /* The notebook of money, the hand fan she is stitching, a cup for a visitor, the phone. */
    const book = new THREE.Group(),
      bk = new Kit(high);
    bk.box([0.26, 0.014, 0.19], '#a33f3f', { at: [0, 0.007, 0], of: 'cloth' }).box([0.246, 0.008, 0.176], '#f4eddb', {
      at: [0, 0.017, 0],
      of: 'plain',
    });
    book.add(mesh(bk, things));
    const page = (two: boolean) => {
      const x = drawn(0.24, 0.17, (g, w, h) => {
        g.lineCap = 'round';
        g.lineWidth = 2;
        if (!two) {
          g.strokeStyle = '#a9b6bb';
          for (let i = 1; i < 9; i++) {
            g.beginPath();
            g.moveTo(8, (i * h) / 9);
            g.lineTo(w - 8, (i * h) / 9);
            g.stroke();
          }
          g.strokeStyle = '#c98a83';
          g.beginPath();
          g.moveTo(w / 2, 4);
          g.lineTo(w / 2, h - 4);
          g.stroke();
        }
        // Two hands have written in it: her blue, and then his green beside it.
        g.lineWidth = 5;
        g.strokeStyle = two ? '#2f7a4c' : '#2f4a86';
        const x0 = two ? w / 2 + 12 : 14;
        for (let i = 0; i < 7; i++) {
          const y = (i + 0.62) * (h / 8);
          g.beginPath();
          for (let q = 0; q < 8; q++) g.lineTo(x0 + q * (5 + ((i * 3) % 4)), y + (q % 2 ? -5 : 3));
          g.stroke();
          g.beginPath();
          g.moveTo(x0 + 72, y);
          g.lineTo(x0 + 72 + 14 + ((i * 7) % 12), y);
          g.stroke();
        }
      });
      x.rotation.x = -Math.PI / 2;
      x.position.y = two ? 0.0225 : 0.0218;
      return x;
    };
    const hers = page(false),
      both = page(true),
      ink = [hers, both].map((x) => x.material as THREE.MeshBasicMaterial);
    book.add(hers, both);
    book.position.set(...KHATA);
    book.rotation.y = 0.12;
    group.add(book);
    const fan = new THREE.Group(),
      fk = new Kit(high),
      bloom = new THREE.Group(),
      pk = new Kit(high);
    fk.turned(
      [
        [0, 0],
        [0.118, 0],
        [0.128, 0.003],
        [0.118, 0.006],
        [0, 0.006],
      ],
      (p) => (Math.hypot(p.x, p.z) > 0.112 ? new THREE.Color('#c2453f') : mix('#f3e6c6', '#e6d3a8', 0.5 + 0.5 * Math.sin(p.x * 300))),
      { of: 'cloth' },
      high ? 40 : 22,
    ).rod([-0.11, 0.003, 0], [-0.29, 0.003, 0], 0.008, '#b08a4c');
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * 6.283;
      fk.ball(0.011, '#c2453f', { at: [Math.cos(a) * 0.135, 0.003, Math.sin(a) * 0.135], scale: [1, 0.35, 1], of: 'cloth' });
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * 6.283;
      pk.ball(0.022, i % 2 ? '#d2527a' : '#e8953f', {
        at: [Math.cos(a) * 0.05, 0.007, Math.sin(a) * 0.05],
        turn: [0, (-a * 180) / Math.PI, 0],
        scale: [1.4, 0.16, 0.6],
        of: 'cloth',
      }).ball(0.013, '#4f8a4a', {
        at: [Math.cos(a + 0.39) * 0.086, 0.007, Math.sin(a + 0.39) * 0.086],
        turn: [0, ((-a - 0.39) * 180) / Math.PI, 0],
        scale: [1.5, 0.16, 0.5],
        of: 'cloth',
      });
    }
    pk.ball(0.015, '#f2c34e', { at: [0, 0.008, 0], scale: [1, 0.3, 1], of: 'cloth' });
    fan.add(mesh(fk, things));
    bloom.add(mesh(pk, things, false));
    fan.add(bloom);
    fan.position.set(...PAKHA);
    fan.rotation.set(0.62, 0.2, 0.25, 'YXZ');
    group.add(fan);
    const cup = new THREE.Group(),
      ck = new Kit(high);
    ck.turned(
      [
        [0, 0],
        [0.026, 0],
        [0.034, 0.06],
        [0.031, 0.06],
        [0.024, 0.006],
        [0, 0.006],
      ],
      '#e8dfcd',
      { of: 'plain' },
    ).turned(
      [
        [0, 0.05],
        [0.029, 0.05],
      ],
      '#a5602f',
      { of: 'plain' },
    );
    cup.add(mesh(ck, things));
    cup.position.set(MORA[0], SEAT, MORA[2]);
    group.add(cup);
    const steam = halo('#ffffff', 0.12, [MORA[0], SEAT + 0.12, MORA[2]]);
    group.add(steam);
    const phone = new THREE.Group(),
      nk = new Kit(high),
      face = new THREE.Mesh(new THREE.PlaneGeometry(0.056, 0.118).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#1c2529' }));
    nk.soft([0.068, 0.009, 0.138], 0.004, '#20282c', { of: 'plain' });
    face.position.y = 0.0052;
    phone.add(mesh(nk, glossy, false), face);
    phone.position.set(...PHONE);
    phone.rotation.y = 0.3;
    group.add(phone);

    /* Outside: a swept yard, the neighbours' long tin house, and the brick house that grows a little with every year's money. */
    {
      const g = new THREE.PlaneGeometry(22, 14, high ? 56 : 24, high ? 36 : 16).rotateX(-Math.PI / 2);
      out.add(g, (p) => mix('#ae8f68', '#8f724f', 0.5 + 0.5 * Math.sin(p.x * 1.3) * Math.sin(p.z * 1.7)), {
        at: [0.6, YARD, Z0 - 7.1],
        of: 'earth',
      });
    }
    for (let i = 0; i < 19; i++)
      out.box([0.3, 2.1, 0.03], i % 4 === 1 ? '#8f9c98' : '#7e918d', {
        at: [-4.4 + i * 0.31, YARD + 1.05, -5.44 + 0.02 * (i % 2)],
        of: 'metal',
      });
    out
      .box([6.3, 0.05, 1.5], '#a1564a', { at: [-1.6, YARD + 2.42, -5.9], turn: [16, 0, 0], of: 'metal' })
      .box([6, 0.22, 0.34], '#9b8161', { at: [-1.6, YARD + 0.11, -5.28], of: 'mud' });
    const [bx, bz] = [4.1, -7.4];
    for (const [x, z, w, turn, h] of [
      [bx, bz, 3, 0, 1.7],
      [bx - 1.5, bz - 1, 2, 90, 1.1],
      [bx + 1.5, bz - 1, 2, 90, 1.4],
    ] as const)
      for (let y = 0; y < Math.round(h / 0.17); y++)
        out.box([w, 0.155, 0.13], y % 2 ? '#b0573f' : '#a34e38', { at: [x, YARD + 0.08 + y * 0.17, z], turn: [0, turn, 0], of: 'brick' });
    for (const x of [bx - 1.5, bx, bx + 1.5]) {
      out.box([0.2, 2.1, 0.2], '#a29a8c', { at: [x, YARD + 1.05, bz], of: 'plaster' });
      for (const [a, b] of [
        [-0.05, -0.05],
        [0.05, 0.05],
        [-0.05, 0.05],
        [0.05, -0.05],
      ] as const)
        out.rod([x + a, YARD + 2.1, bz + b], [x + a * 1.5, YARD + 2.62, bz + b * 1.4], 0.009, '#7a4a35');
    }
    for (let i = 0; i < 26; i++)
      out.box([0.2, 0.06, 0.1], '#b4593f', {
        at: [2.6 + (i % 5) * 0.21, YARD + 0.03 + Math.floor(i / 5) * 0.062, -5.2 - 0.02 * (i % 3)],
        turn: [0, (i * 37) % 9, 0],
        of: 'brick',
      });
    for (const [x, z, h] of [
      [-5.4, -8.2, 5.6],
      [0.9, -9.6, 6.2],
      [6.8, -9, 5.2],
    ] as const)
      tree(out, [x, YARD, z], h, r, high ? 2 : 1);
    for (const [x, z, h] of [
      [-3.2, -9.4, 6.6],
      [2.1, -8.6, 5.8],
    ] as const)
      palm(out, [x, YARD, z], h, r);
    hut(out, [7.4, YARD, -11], -30, '#a9b0ae', r);
    for (let i = 0; i < (high ? 70 : 26); i++) grass(out, [-4 + r() * 10, YARD, -7.8 - r() * 1.6], 0.08 + r() * 0.15, r);
    const dome = night
      ? sky(u, { top: '#0f1b36', low: '#33476a', glow: '#8fa6cf', sun: new THREE.Vector3(-0.5, 0.5, -1), cloud: 0.3 })
      : sky(u, { top: '#86abb8', low: '#f3d6a6', glow: '#ffb670', sun: new THREE.Vector3(-0.7, 0.3, -1), cloud: 0.6 });
    const land = fields(
      u,
      night
        ? { from: -70, to: 70, y: YARD - 0.06, near: '#24392f', far: '#2f4038', wet: '#4a6183', haze: '#33476a' }
        : { from: -70, to: 70, y: YARD - 0.06, near: '#6f8f3c', far: '#a19a44', wet: '#dcb487', haze: '#e6bd8b' },
    );
    group.add(
      mesh(shell, things, false),
      mesh(k, things),
      mesh(m, glossy),
      mesh(out, placeMaterial(u, { grain: 0.1, side: THREE.DoubleSide }), false),
      dome,
      land,
    );

    /* The three windows, each with two shutters and somebody's outline in the light. */
    const eyes = FAR.map((at, i) => {
      const g = new THREE.Group(),
        f = new Kit(high),
        w = 0.44,
        h = 0.62;
      f.box([0.045, h, 0.05], WOOD, { at: [-w / 2, 0, 0], of: 'wood' })
        .box([0.045, h, 0.05], WOOD, { at: [w / 2, 0, 0], of: 'wood' })
        .box([w + 0.09, 0.045, 0.055], WOOD, { at: [0, h / 2, 0], of: 'wood' })
        .box([w + 0.09, 0.045, 0.055], WOOD, { at: [0, -h / 2, 0], of: 'wood' });
      g.add(mesh(f, things, false));
      const lamp = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: '#f2b45e' })),
        who = new Kit(high);
      lamp.position.z = -0.012;
      g.add(lamp);
      who
        .ball(0.078, '#3a2a24', { at: [0, 0.03, 0], scale: [0.9, 1.1, 0.3], of: 'plain' })
        .ball(0.16, i === 1 ? '#4a3346' : '#33403f', { at: [0, -0.2, 0], scale: [1, 0.8, 0.2], of: 'plain' });
      const person = mesh(who, things, false);
      g.add(person);
      const leaves = [-1, 1].map((s) => {
        const p = new THREE.Group(),
          q = new Kit(high);
        q.box([w / 2 - 0.008, h - 0.03, 0.022], ['#4f7f92', '#8a6a3e', '#5f8a5a'][i]!, { at: [(-s * w) / 4, 0, 0], of: 'wood' });
        for (const y of [-0.17, 0, 0.17]) q.box([w / 2 - 0.05, 0.02, 0.028], '#d9c9a4', { at: [(-s * w) / 4, y, 0], of: 'wood' });
        p.add(mesh(q, things, false));
        p.position.set((s * w) / 2, 0, 0.03);
        g.add(p);
        return p;
      });
      group.add(g);
      return { g, lamp: lamp.material, person, leaves, from: new THREE.Vector3(...at), to: new THREE.Vector3(...NEAR[i]!), open: 0 };
    });

    /* At night one shaded bulb by the bed keeps the room warm. */
    const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 14, 10),
        new THREE.MeshBasicMaterial({ color: '#ffeec2', transparent: true }),
      ),
      shine = halo('#ffca80', 1.3, [1.3, 1.95, Z0 + 0.12]);
    bulb.position.set(1.3, 1.95, Z0 + 0.07);
    if (night) group.add(bulb, shine);

    let link = 0,
      ring = 0,
      tied = 0,
      inked = 0,
      sewn = 0,
      tea = 0;
    return {
      group,
      hero: 'hero',
      cast: night
        ? [
            { id: 'hero', who: 'asma', at: [0, 0, 0], turn: 0, pose: 'awake' },
            { id: 'kid', who: 'pakhi', at: [1.44, SEAT - 0.06, -0.56], turn: 90, pose: 'asleep' },
          ]
        : [
            { id: 'hero', who: 'asma', at: [0, 0, 0], turn: 0, pose: 'sit' },
            { id: 'near', who: 'shashuri', at: [0.72, 0, 0], turn: -10, pose: 'toRight', look: { tint: { cloth: '#ead7c6' } } },
            { id: 'back', who: 'jasim', at: [0.72, 0, 0], turn: -10, pose: 'toRight' },
            { id: 'kid', who: 'pakhi', at: [-0.54, 0, 0.02], turn: 10, pose: 'sit' },
            { id: 'by', who: 'bilkis', at: MORA, turn: 100, pose: 'toLeft' },
          ],
      light: night
        ? { sun: '#ffc587', sunAt: [1.7, 2.3, 2.4], sunPower: 1.5, sky: '#5872c4', ground: '#3c3a52', fill: 0.74, air: 0.25 }
        : { sun: '#ffdcaa', sunAt: [-2.6, 2.1, 3.4], sunPower: 3.4, sky: '#d3dfdb', ground: '#a88468', fill: 1.05 },
      shots: {
        wide: { target: [0.2, 1.02, -0.05], dir: [0.1, 0.06, 1], radius: 1.16, fov: 52, tall: [0.16, 1.04, -0.05] },
        face: { target: [0.02, 1.13, 0.06], dir: [0.42, 0.02, 1], radius: 0.26, fov: 34 },
        body: { target: [0, 0.92, 0.08], dir: [-0.36, 0.05, 1], radius: 0.42, fov: 38 },
        clocks: { target: [0.32, 1.66, Z0 + 0.03], dir: [0.12, -0.05, 1], radius: 0.44, fov: 38 },
        shirt: { target: [-1.56, 1.46, Z0 + 0.05], dir: [0.3, 0.02, 1], radius: 0.52, fov: 42 },
        windows: { target: [-0.72, 1.42, Z0], dir: [0.12, 0.0, 1], radius: 0.56, fov: 42 },
        watched: { target: [-0.3, 1.3, -0.45], dir: [0.22, 0.02, 1], radius: 0.82, fov: 48, tall: [-0.36, 1.32, -0.45] },
        house: { target: [2.22, 1.05, Z0], dir: [-0.34, 0.03, 1], radius: 0.86, fov: 50 },
        money: { target: [0.34, SEAT + 0.03, -0.06], dir: [0.16, 0.95, 1], radius: 0.27, fov: 38 },
        rice: { target: [0.44, 0.36, 0.7], dir: [0.14, 0.66, 1], radius: 0.36, fov: 40 },
        touch: { target: [-0.32, 0.96, 0.0], dir: [0.06, 0.18, 1], radius: 1.04, fov: 50, tall: [-0.34, 0.92, 0.0] },
        pair: { target: [0.35, 0.94, 0.05], dir: [-0.16, 0.09, 1], radius: 0.62, fov: 44 },
        near: { target: [0.7, 1.12, 0.06], dir: [-0.46, 0.03, 1], radius: 0.29, fov: 36 },
        child: { target: [-0.3, 0.86, 0.06], dir: [0.16, 0.08, 1], radius: 0.54, fov: 42 },
        kid: { target: [-0.54, 0.84, 0.08], dir: [0.4, 0.04, 1], radius: 0.27, fov: 36 },
        visit: { target: [-0.46, 0.92, 0.35], dir: [0.34, 0.12, 1], radius: 0.82, fov: 48, tall: [-0.48, 0.92, 0.35] },
        sleeper: { target: [0.5, 0.66, -0.4], dir: [-0.2, 0.62, 1], radius: 0.56, fov: 42 },
      },
      marks: {
        clock: [HIS[0], HIS[1], HIS[2] + 0.05],
        clocks: [(HIS[0] + HOME[0]) / 2, HIS[1], Z0 + 0.06],
        khata: [KHATA[0], KHATA[1] + 0.05, KHATA[2]],
        mora: [MORA[0], SEAT + 0.08, MORA[2]],
        pakha: [PAKHA[0], PAKHA[1] + 0.02, PAKHA[2] + 0.02],
        phone: [PHONE[0], PHONE[1] + 0.03, PHONE[2]],
        shirt: [-1.6, 1.55, Z0 + 0.08],
        rice: [RICE[0], RICE[1] + 0.06, RICE[2]],
        window: [(W0 + W1) / 2, (WY0 + WY1) / 2, Z0],
        door: [(D0 + D1) / 2, 1.05, Z0],
        near: [0.72, 1.0, 0.12],
        lap: [0, 0.66, 0.28],
        'hot-head': [0, 1.24, 0.06],
        'hot-neck': [0, 1.03, 0.05],
        'hot-chest': [0, 0.92, 0.1],
      },
      update(t, dt, moving, stretch, s, still) {
        const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
          live = moving && !still,
          dim = 1 - 0.85 * u.uDim.value;
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        // `touch` holds what still waits. Before anything is asked every spot is as it was; a lesson says `kept` when all four have been done.
        const asked = s.touch.length > 0,
          done = (name: string) => (asked ? !s.touch.includes(name) : s.glow.includes('kept'));
        const minutes = live ? t / 60 : 0;
        there(minutes);
        here(minutes);
        tied = to(tied, done('clock') || s.glow.includes('thread') ? 1 : 0, 1.4);
        inked = to(inked, done('khata') ? 1 : 0, 1.6);
        sewn = to(sewn, done('pakha') ? 1 : 0, 1.6);
        tea = to(tea, done('mora') && s.away.includes('by') ? 1 : 0, 1.8);
        link = tied * (live ? 0.88 + 0.12 * Math.sin(t * 1.1) : 1);
        line.visible = link > 0.01;
        line.material.opacity = 0.55 * link * dim;
        beads.forEach((b, i) => {
          const q = live ? (t * 0.055 + i / 3) % 1 : (i + 0.5) / 3;
          path.getPoint(q, b.position);
          b.material.opacity = 0.8 * link * Math.sin(Math.PI * q) * dim;
        });
        ink[0]!.opacity = dim;
        ink[1]!.opacity = inked * dim;
        ink[1]!.visible = inked > 0.01;
        bloom.scale.setScalar(0.35 + 0.65 * sewn);
        fan.visible = !night && s.away.includes('kid');
        book.visible = !night;
        cup.visible = tea > 0.02;
        cup.scale.setScalar(0.6 + 0.4 * tea);
        steam.position.y = SEAT + 0.1 + (live ? 0.05 * ((t * 0.35) % 1) : 0.02);
        steam.material.opacity = 0.2 * tea * dim * (live ? 1 - ((t * 0.35) % 1) : 1);
        // He is home: the shirt and the sandals are on him.
        his.visible = night || s.away.includes('back');
        photoInk.color.setScalar(dim * (night ? 0.42 : 0.92));
        const held = s.poses.hero === 'phone' || s.poses.hero === 'call' || s.poses.hero === 'late';
        phone.visible = !held;
        ring = to(ring, s.glow.includes('phone') ? 1 : 0, 4);
        phone.rotation.y = 0.3 + (live ? 0.03 * ring * Math.sin(t * 34) * smooth(0.1, 0.5, Math.sin(t * 2.4)) : 0);
        (face.material as THREE.MeshBasicMaterial).color.copy(colour('#1c2529')).lerp(colour('#bfe0d2'), ring * dim);
        // Each spot that is done shuts one window; the last one sends them all back to their own wall.
        const shut = asked ? 4 - s.touch.length : 0;
        eyes.forEach((e, i) => {
          const want = asked ? (i < shut ? 0 : 1) : smooth(0.05 + i * 0.12, 0.4 + i * 0.2, stretch);
          e.open = to(e.open, want, 1.5);
          const near = e.open * smooth(0.15, 0.9, asked ? 1 : stretch);
          e.g.position.lerpVectors(e.from, e.to, near);
          if (live) e.g.position.y += 0.014 * near * Math.sin(t * 0.8 + i * 2.1);
          e.g.scale.setScalar(1 - 0.3 * near);
          e.leaves[0]!.rotation.y = -2.1 * e.open;
          e.leaves[1]!.rotation.y = 2.1 * e.open;
          e.person.visible = e.open > 0.05;
          e.person.rotation.y = live ? 0.16 * Math.sin(t * 0.5 + i) : 0;
          e.lamp.color.copy(colour('#2a2622')).lerp(colour('#f2b45e'), e.open).multiplyScalar(dim);
        });
        shine.material.opacity = 0.5 * dim * (1 - 0.3 * u.uMood.value);
        bulb.material.opacity = dim;
      },
    };
  };
export const dughori: PlaceMaker = room(false);
export const nirjhum: PlaceMaker = room(true);
