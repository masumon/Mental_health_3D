import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, seeded, smooth, tree, type P3, type PlaceUniforms } from '../kit';
import { softDot } from './ghor';
import { fields, sky } from './outside';
import type { PlaceMaker } from './types';

/** Both rooms, in their own metres. She sits at the origin and faces us: on a high wooden stool in one, on her old bed in the other. */
const X0 = -1.9,
  X1 = 2.0,
  Z0 = -1.25,
  Z1 = 2.3,
  H = 2.45,
  SEAT = 0.41,
  WOOD = '#7d583b';
/** Window of the kitchen, on her right; through it stands the school. */
const wx0 = -1.28,
  wx1 = -0.4,
  wy0 = 1.02,
  wy1 = 1.74;
/** The nail with nothing on it, the hearth, and where the bag hangs in her mother's room. */
const NAIL: P3 = [0.26, 1.62, Z0 + 0.03],
  STOVE: P3 = [-0.68, 0, 0.66],
  HOOK: P3 = [-0.62, 1.66, Z0 + 0.03];
/** What she left behind, each on its own nail or shelf. */
const LEFT = {
  shirt: [-1.2, 1.7, Z0 + 0.05] as P3,
  book: [0.04, 1.475, Z0 + 0.12] as P3,
  plan: [0.52, 1.56, Z0 + 0.02] as P3,
  ludo: [0.98, 1.66, Z0 + 0.03] as P3,
};
const FADED = new THREE.Color('#8b8a88'),
  WHITE = new THREE.Color('#ffffff');

/** A school bag that hangs from its own loop: the origin is the nail. */
function satchel(high: boolean) {
  const k = new Kit(high).of('cloth');
  k.soft(
    [0.3, 0.35, 0.13],
    0.045,
    (p) => (p.y < -0.4 ? new THREE.Color('#d8893c') : mix('#3c6da6', '#335f94', 0.5 + 0.5 * Math.sin(p.x * 40))),
    { at: [0, -0.33, 0.07] },
  );
  k.soft([0.23, 0.15, 0.05], 0.02, '#4a7db8', { at: [0, -0.4, 0.145] }).pipe(
    [
      [-0.1, -0.335, 0.172],
      [0, -0.33, 0.176],
      [0.1, -0.335, 0.172],
    ],
    0.004,
    '#e9dcc0',
    8,
  );
  k.pipe(
    [
      [-0.05, -0.17, 0.05],
      [0, -0.005, 0.012],
      [0.05, -0.17, 0.05],
    ],
    0.009,
    '#2b4a72',
    12,
  );
  for (const s of [-1, 1])
    k.pipe(
      [
        [s * 0.09, -0.17, 0.02],
        [s * 0.15, -0.26, 0.0],
        [s * 0.13, -0.5, 0.02],
      ],
      0.012,
      '#2b4a72',
      12,
    );
  // A small cloth bird tied to the zip, made by a friend.
  k.of('plain')
    .rod([0.1, -0.335, 0.175], [0.105, -0.39, 0.18], 0.0022, '#e9dcc0')
    .ball(0.02, '#e2574a', { at: [0.106, -0.41, 0.182], scale: [1.2, 0.9, 0.6] })
    .ball(0.012, '#f0c04e', { at: [0.124, -0.398, 0.184] });
  return k.merge();
}
/** Her exam timetable: ruled by hand, some days ticked, the rest left. */
function plan(u: PlaceUniforms) {
  const c = document.createElement('canvas');
  c.width = 300;
  c.height = 400;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fbf5e4';
  g.fillRect(0, 0, 300, 400);
  g.fillStyle = '#b5432f';
  g.textAlign = 'center';
  g.font = '600 40px "Noto Sans Bengali Variable", "Noto Sans Bengali", sans-serif';
  g.fillText('পড়ার রুটিন', 150, 54);
  g.strokeStyle = '#6f86a8';
  g.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    g.beginPath();
    g.moveTo(24, 84 + i * 48);
    g.lineTo(276, 84 + i * 48);
    g.stroke();
  }
  for (const x of [24, 200, 276]) {
    g.beginPath();
    g.moveTo(x, 84);
    g.lineTo(x, 372);
    g.stroke();
  }
  g.font = '500 30px "Noto Sans Bengali Variable", "Noto Sans Bengali", sans-serif';
  g.fillStyle = '#33405c';
  for (const [i, w] of ['বাংলা', 'গণিত', 'বিজ্ঞান', 'ইংরেজি', 'ভূগোল', 'আঁকা'].entries()) g.fillText(w, 112, 118 + i * 48);
  g.strokeStyle = '#2f8a5c';
  g.lineWidth = 6;
  for (let i = 0; i < 2; i++) {
    g.beginPath();
    g.moveTo(222, 108 + i * 48);
    g.lineTo(234, 120 + i * 48);
    g.lineTo(256, 94 + i * 48);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  const geo = new THREE.PlaneGeometry(0.27, 0.36);
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(12).fill(1), 3));
  geo.setAttribute('grain', new THREE.BufferAttribute(new Float32Array(16), 4));
  return new THREE.Mesh(geo, placeMaterial(u, { map: t, grain: 0 }));
}

/**
 * Two rooms of one girl of fifteen. In the kitchen of her husband's family every shelf, pot and person is higher than she is,
 * a nail in the wall has nothing on it, and a school stands in the window. In her mother's room the school bag still hangs.
 * `stretch` is how far away her own life feels. The husband is never here.
 */
const make =
  (hers: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      shell = new Kit(high),
      k = new Kit(high),
      m = new Kit(high).of('metal'),
      r = seeded(hers ? 73 : 72);
    const grain = (p: THREE.Vector3) => mix(WOOD, '#a07850', 0.5 + 0.5 * Math.sin(p.x * 40 + Math.sin(p.z * 6) * 2));

    /* Walls: blue wash and soot in the kitchen; pale ochre in her mother's room. */
    const wall = (p: THREE.Vector3) => {
      if (hers)
        return p.y < 0.6
          ? mix('#b5785a', '#a4694e', smooth(0, 0.6, p.y))
          : p.y < 0.63
            ? new THREE.Color('#e7cf9a')
            : mix('#ecd9b2', '#dfc79a', 0.5 + 0.5 * Math.sin(p.x * 1.5 + p.y * 2.1));
      const c =
        p.y < 0.72
          ? mix('#4f7a8c', '#446b7c', smooth(0, 0.7, p.y))
          : mix('#a9c6cd', '#97b6bf', 0.5 + 0.5 * Math.sin(p.x * 1.7 + p.y * 1.9));
      return c.lerp(new THREE.Color('#5f5a50'), 0.55 * smooth(1.5, 0.2, Math.abs(p.x + 1.5)) * smooth(0.9, 2.4, p.y));
    };
    const side = (w: number, h: number, at: P3, turn: number) =>
      shell.add(new THREE.PlaneGeometry(w, h, Math.max(2, Math.round(w * 6)), Math.max(2, Math.round(h * 12))), wall, {
        at,
        turn: [0, turn, 0],
        of: 'plaster',
      });
    if (hers) side(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z0], 0);
    else {
      side(wx0 - X0, H, [(X0 + wx0) / 2, H / 2, Z0], 0);
      side(X1 - wx1, H, [(wx1 + X1) / 2, H / 2, Z0], 0);
      side(wx1 - wx0, wy0, [(wx0 + wx1) / 2, wy0 / 2, Z0], 0);
      side(wx1 - wx0, H - wy1, [(wx0 + wx1) / 2, (H + wy1) / 2, Z0], 0);
    }
    side(Z1 - Z0, H, [X0, H / 2, (Z0 + Z1) / 2], 90);
    side(Z1 - Z0, H, [X1, H / 2, (Z0 + Z1) / 2], -90);
    shell.add(
      new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 16, 16).rotateX(-Math.PI / 2),
      (p) =>
        hers
          ? mix('#9a8f7e', '#81776a', 0.5 + 0.3 * Math.sin(p.x * 2.3) * Math.sin(p.z * 2.9))
          : mix('#8a7f74', '#6d645c', 0.5 + 0.35 * Math.sin(p.x * 2.9 + 1) * Math.sin(p.z * 2.3)),
      { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2], of: 'floor' },
    );
    const n = Math.round(((X1 - X0) / 0.09) * 4),
      tin = new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, n, 1),
      tp = tin.attributes.position!;
    for (let i = 0; i < tp.count; i++) tp.setZ(i, 0.012 * Math.sin((tp.getX(i) / 0.09) * Math.PI * 2));
    tin.computeVertexNormals();
    tin.rotateX(Math.PI / 2);
    shell.add(tin, (p) => mix(hers ? '#a7a594' : '#75797a', hers ? '#8f8f82' : '#5e6364', 0.5 + 0.5 * Math.sin(p.z * 3)), {
      at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2],
      of: 'metal',
    });
    for (let i = 0; i < 5; i++) shell.rod([X0, H - 0.05, Z0 + 0.25 + i * 0.8], [X1, H - 0.05, Z0 + 0.25 + i * 0.8], 0.028, '#a98a55');

    const dots = softDot(),
      glowing = (color: string, size: number, order = 6) => {
        const q = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: dots,
            color,
            transparent: true,
            opacity: 0,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        );
        q.scale.setScalar(size);
        q.renderOrder = order;
        group.add(q);
        return q;
      };
    /** The things of her own life, one mesh each, so that each can lose its colour and get it back. */
    const own: { id: string; g: THREE.Object3D; mats: THREE.MeshStandardMaterial[]; now: number; sway: number }[] = [];
    const mine = (id: string, geo: THREE.BufferGeometry, at: P3, sway: number, ...more: THREE.Mesh[]) => {
      const mat = placeMaterial(u, { grain: 0.04, side: THREE.DoubleSide }),
        body = new THREE.Mesh(geo, mat),
        g = new THREE.Group();
      body.castShadow = body.receiveShadow = true;
      body.frustumCulled = false;
      g.add(body, ...more);
      g.position.set(...at);
      group.add(g);
      own.push({ id, g, mats: [mat, ...more.map((q) => q.material as THREE.MeshStandardMaterial)], now: 0, sway });
    };
    mine('bag', satchel(high), hers ? HOOK : NAIL, 0.05);
    m.rod(
      [(hers ? HOOK : NAIL)[0], (hers ? HOOK : NAIL)[1], Z0],
      [(hers ? HOOK : NAIL)[0], (hers ? HOOK : NAIL)[1] + 0.006, Z0 + 0.055],
      0.0045,
      '#6a6f6e',
    ).ball(0.009, '#7d8280', { at: [(hers ? HOOK : NAIL)[0], (hers ? HOOK : NAIL)[1] + 0.006, Z0 + 0.056] });

    const flames: THREE.Sprite[] = [],
      steam: THREE.Sprite[] = [];
    let ember: THREE.Sprite | null = null,
      ghost: THREE.Mesh | null = null,
      flag: THREE.Mesh | null = null,
      dome: THREE.Mesh | null = null,
      screen: THREE.MeshBasicMaterial | null = null;
    const [sx, , sz] = STOVE;
    if (!hers) {
      /* The window, with bars. */
      for (const y of [wy0, wy1]) k.box([wx1 - wx0 + 0.08, 0.05, 0.1], WOOD, { at: [(wx0 + wx1) / 2, y, Z0] });
      for (const x of [wx0, wx1]) k.box([0.05, wy1 - wy0, 0.1], WOOD, { at: [x, (wy0 + wy1) / 2, Z0] });
      for (let i = 1; i < 8; i++) m.rod([wx0 + (i * (wx1 - wx0)) / 8, wy0, Z0], [wx0 + (i * (wx1 - wx0)) / 8, wy1, Z0], 0.0065, '#535c5e');

      /* A shelf set for grown women: she would have to climb to reach it. */
      k.box([1.5, 0.03, 0.26], grain, { at: [1.12, 1.92, Z0 + 0.13] });
      for (const x of [0.5, 1.74]) k.box([0.03, 0.2, 0.2], WOOD, { at: [x, 1.81, Z0 + 0.1] });
      for (let i = 0; i < 4; i++) {
        const x = 0.52 + i * 0.35,
          q = 0.115 + (i % 2) * 0.02;
        m.turned(
          [
            [0, 0],
            [q * 0.8, 0],
            [q, 0.05],
            [q, 0.17],
            [q * 1.12, 0.175],
            [q * 1.12, 0.185],
            [q * 0.6, 0.205],
            [0.015, 0.215],
            [0.015, 0.235],
            [0, 0.235],
          ],
          i % 2 ? '#b9bdb8' : '#c9cbc4',
          { at: [x, 1.935, Z0 + 0.14] },
        );
      }
      // Ladles on a rail, brass pitchers on the floor, a grinding stone.
      m.rod([0.62, 1.74, Z0 + 0.04], [1.66, 1.74, Z0 + 0.04], 0.006, '#8d938f');
      for (let i = 0; i < 6; i++) {
        const x = 0.7 + i * 0.17;
        m.rod([x, 1.735, Z0 + 0.045], [x, 1.46, Z0 + 0.045], 0.006, '#aab0ab').ball(0.036, '#aab0ab', {
          at: [x, 1.43, Z0 + 0.05],
          scale: [1, 1, 0.4],
        });
      }
      for (const [x, s] of [
        [1.42, 1],
        [1.74, 0.86],
      ] as const)
        m.turned(
          (
            [
              [0, 0],
              [0.09, 0],
              [0.165, 0.09],
              [0.17, 0.17],
              [0.1, 0.27],
              [0.07, 0.31],
              [0.1, 0.35],
              [0.088, 0.352],
              [0.058, 0.31],
            ] as [number, number][]
          ).map(([a, b]) => [a * s, b * s] as [number, number]),
          '#b98b45',
          { at: [x, 0, -0.96] },
        );
      k.of('earth')
        .soft([0.3, 0.07, 0.44], 0.03, '#6f716e', { at: [0.92, 0.035, 0.86], turn: [0, 24, 0] })
        .rod([0.79, 0.105, 0.82], [1.05, 0.105, 0.94], 0.034, '#5f615f')
        .of(null);

      /* A double hearth of clay, high enough to cook at from a stool, and a pot too wide for her arms. */
      k.of('mud').soft([0.56, 0.32, 0.86], 0.07, (p) => mix('#a5744f', '#8a5d3f', smooth(0.05, 0.3, p.y)), { at: [sx, 0.16, sz - 0.12] });
      for (const z of [sz, sz - 0.4]) k.ring(0.145, 0.03, '#6d4933', { at: [sx, 0.32, z], turn: [90, 0, 0] });
      k.box([0.17, 0.15, 0.03], '#1d1410', { at: [sx + 0.13, 0.11, sz + 0.3] }).of(null);
      m.turned(
        [
          [0, 0],
          [0.1, 0.004],
          [0.185, 0.07],
          [0.195, 0.14],
          [0.165, 0.19],
          [0.19, 0.205],
          [0.182, 0.212],
          [0.15, 0.19],
          [0, 0.185],
        ],
        '#8f9692',
        { at: [sx, 0.32, sz] },
      ).turned(
        [
          [0, 0],
          [0.13, 0.01],
          [0.17, 0.08],
          [0.155, 0.15],
          [0.172, 0.16],
          [0, 0.17],
        ],
        '#6f7572',
        { at: [sx, 0.32, sz - 0.4] },
      );
      for (let i = 0; i < 9; i++)
        k.rod(
          [sx + 0.16 + r() * 0.12, 0.02 + (i % 3) * 0.028, sz + 0.34 + r() * 0.04],
          [sx + 0.5 + r() * 0.16, 0.02 + (i % 3) * 0.028, sz + 0.62 + r() * 0.12],
          0.011 + r() * 0.006,
          i % 2 ? '#8a6a44' : '#73553a',
        );
      // Her stool: planks, made for someone taller.
      k.box([0.5, 0.045, 0.36], grain, { at: [0, SEAT - 0.022, -0.02] });
      for (const x of [-0.2, 0.2]) k.box([0.04, SEAT - 0.04, 0.3], WOOD, { at: [x, (SEAT - 0.04) / 2, -0.02] });
      k.box([0.4, 0.05, 0.03], WOOD, { at: [0, 0.16, -0.02] });
      // A winnowing tray of rice she has been picking over.
      k.of('straw')
        .turned(
          [
            [0, 0],
            [0.2, 0.004],
            [0.24, 0.05],
            [0.232, 0.052],
            [0.195, 0.012],
            [0, 0.01],
          ],
          (p) => (Math.sin(Math.atan2(p.z - 0.62, p.x - 0.34) * 40) > 0 ? new THREE.Color('#c9a566') : new THREE.Color('#ab8648')),
          { at: [0.34, 0.02, 0.62] },
        )
        .of('plain')
        .turned(
          [
            [0, 0.03],
            [0.12, 0.022],
            [0.16, 0.014],
          ],
          (p) => mix('#efe7d2', '#ddd2b4', 0.5 + 0.5 * Math.sin(p.x * 210) * Math.sin(p.z * 190)),
          { at: [0.34, 0.02, 0.62] },
        )
        .of(null);

      /* The pale mark on the wall where nothing hangs. */
      const s = new THREE.Shape(),
        w = 0.15;
      s.moveTo(-w, -0.5);
      s.lineTo(w, -0.5);
      s.quadraticCurveTo(w + 0.02, -0.17, w - 0.05, -0.16);
      s.lineTo(-w + 0.05, -0.16);
      s.quadraticCurveTo(-w - 0.02, -0.17, -w, -0.5);
      ghost = new THREE.Mesh(
        new THREE.ShapeGeometry(s, 10),
        new THREE.MeshBasicMaterial({ color: '#e8f4ff', transparent: true, opacity: 0, depthWrite: false }),
      );
      ghost.position.set(NAIL[0], NAIL[1], Z0 + 0.006);
      ghost.renderOrder = 3;
      group.add(ghost);

      /* Outside: fields in the morning, trees, and a long school with a flag. */
      dome = sky(u, { top: '#7fb0d0', low: '#f4e3c0', glow: '#ffd79a', sun: new THREE.Vector3(-0.5, 0.35, -1), cloud: 0.5 });
      const far = new Kit(high),
        SC: P3 = [-6.1, -0.05, -16];
      far
        .of('plaster')
        .box(
          [6.4, 2.5, 1.6],
          (p) =>
            p.y < 0.55
              ? new THREE.Color('#a8573f')
              : Math.abs(((p.x + 40) % 1.28) - 0.64) < 0.3 && p.y > 0.95 && p.y < 1.95
                ? new THREE.Color('#3f6b62')
                : new THREE.Color('#f0e6c8'),
          { at: [SC[0], SC[1] + 1.25, SC[2]] },
        );
      for (let i = 0; i < 5; i++) far.box([0.6, 1.0, 0.04], '#3f6b62', { at: [SC[0] - 2.56 + i * 1.28, SC[1] + 1.42, SC[2] + 0.81] });
      far
        .of('metal')
        .box([6.8, 0.08, 1.5], '#b5523c', { at: [SC[0], SC[1] + 2.86, SC[2] + 0.62], turn: [24, 0, 0] })
        .box([6.8, 0.08, 1.2], '#9c4633', { at: [SC[0], SC[1] + 2.88, SC[2] - 0.6], turn: [-24, 0, 0] });
      far.rod([SC[0] + 1.5, 0, SC[2] + 2.4], [SC[0] + 1.5, 4.0, SC[2] + 2.4], 0.035, '#d9d4c4').of(null);
      for (let i = 0; i < 6; i++) tree(far, [-13 + i * 3.1 + r(), -0.1, -20 - r() * 4], 4.2 + r() * 1.4, r, 1);
      const land = new THREE.Mesh(far.merge(), placeMaterial(u, { grain: 0.04, side: THREE.DoubleSide }));
      land.frustumCulled = false;
      const cloth = new Kit(high)
        .of('cloth')
        .sheet(
          Array.from({ length: 7 }, (_, i) => Array.from({ length: 11 }, (_, j) => [j * 0.11, -i * 0.11, 0] as P3)),
          (p) => (Math.hypot(p.x - 0.5, p.y + 0.33) < 0.21 ? new THREE.Color('#d8323c') : new THREE.Color('#12704f')),
        )
        .merge();
      flag = new THREE.Mesh(cloth, placeMaterial(u, { side: THREE.DoubleSide, grain: 0 }));
      flag.position.set(SC[0] + 1.53, 3.98, SC[2] + 2.4);
      flag.frustumCulled = false;
      group.add(
        dome,
        land,
        flag,
        fields(u, { from: -75, to: 75, y: -0.09, near: '#7fa348', far: '#a9ad62', wet: '#cfe0df', haze: '#e6dcbd' }),
      );

      for (let i = 0; i < 3; i++) flames.push(glowing(['#ff9a3a', '#ffbf5a', '#ff7a2a'][i]!, 0.12));
      ember = glowing('#ff8a3c', 0.5);
      for (let i = 0; i < 5; i++) {
        const q = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: dots, color: '#f3efe6', transparent: true, opacity: 0, depthWrite: false }),
        );
        q.renderOrder = 5;
        group.add(q);
        steam.push(q);
      }
    } else {
      /* Her old bed: a thin mattress, one pillow, the quilt her mother stitched. */
      k.box([2.1, 0.06, 1.1], grain, { at: [0.2, 0.29, -0.44] });
      for (const x of [-0.8, 1.2]) for (const z of [-0.94, 0.06]) k.box([0.07, 0.3, 0.07], WOOD, { at: [x, 0.15, z] });
      k.box([0.05, 0.5, 1.1], grain, { at: [1.26, 0.44, -0.44] });
      k.soft(
        [2.04, 0.1, 1.08],
        0.04,
        (p) => {
          const a = Math.abs(((p.x + 9) % 0.2) - 0.1),
            b = Math.abs(((p.z + 9) % 0.2) - 0.1);
          return Math.min(a, b) < 0.01 ? new THREE.Color('#5f8f8a') : mix('#e9dfc8', '#dccfb2', 0.5 + 0.5 * Math.sin(p.x * 4 + p.z * 5));
        },
        { at: [0.2, SEAT - 0.05, -0.44] },
      );
      k.soft([0.3, 0.1, 0.44], 0.045, '#d9a9a0', { at: [1.04, SEAT + 0.045, -0.55], turn: [0, 0, 8] });
      k.soft(
        [0.46, 0.1, 0.5],
        0.04,
        (p) => {
          const a = ((p.x + 5) % 0.12) - 0.06,
            b = ((p.z + 5) % 0.12) - 0.06,
            d = Math.hypot(a, b);
          return d < 0.05 && Math.sin(d * 230) > 0.3 ? new THREE.Color('#b2443c') : new THREE.Color('#efe4ca');
        },
        { at: [-0.58, SEAT + 0.05, -0.6] },
      );
      // A mat, a trunk, slippers of two sizes.
      k.sheet(
        [0, 1].map((i) => Array.from({ length: 15 }, (_, j) => [-0.8 + j * 0.12, 0.006, 0.42 + i * 0.95] as P3)),
        (p) => (Math.floor((p.x + 5) * 10) % 3 ? new THREE.Color('#d0ae73') : new THREE.Color('#3f7f78')),
        { of: 'straw' },
      );
      m.soft(
        [0.62, 0.34, 0.4],
        0.02,
        (p) => (Math.abs(((p.x + 5) % 0.2) - 0.1) < 0.012 ? new THREE.Color('#8f6a3a') : new THREE.Color('#4a7a70')),
        { at: [1.62, 0.17, -0.86] },
      );
      // A shelf for the book, a drying line for the uniform, a phone face up on the quilt.
      k.box([0.4, 0.024, 0.2], grain, { at: [LEFT.book[0], LEFT.book[1] - 0.012, Z0 + 0.1] });
      k.of('plain')
        .soft([0.078, 0.01, 0.155], 0.004, '#23282b', { at: [0.27, SEAT + 0.007, 0.0], turn: [0, 14, 0] })
        .of(null);
      screen = new THREE.MeshBasicMaterial({ color: '#bfe6ff', transparent: true, opacity: 0.1 });
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.066, 0.138).rotateX(-Math.PI / 2), screen);
      face.position.set(0.27, SEAT + 0.0135, 0.0);
      face.rotation.y = 14 * THREE.MathUtils.DEG2RAD;
      group.add(face);

      /* The uniform on its hanger: blue tunic, white scarf folded into a V. */
      const c = new Kit(high).of('cloth');
      for (const z of [0.0, 0.03])
        c.sheet(
          Array.from({ length: 15 }, (_, i) =>
            Array.from({ length: 15 }, (_, j) => {
              const t = i / 14,
                q = (j / 14) * 2 - 1,
                w = 0.15 + 0.07 * smooth(0.25, 1, t) - 0.015 * smooth(0.1, 0.35, t);
              return [
                q * w,
                -0.06 - 0.66 * t - 0.035 * Math.abs(q) * (1 - t),
                z + 0.02 * Math.cos(q * 1.5) + 0.014 * t * Math.sin(q * 13),
              ] as P3;
            }),
          ),
          (p) => mix('#3f6ea6', '#34608f', 0.5 + 0.5 * Math.sin(p.x * 60)),
        );
      for (const s of [-1, 1]) {
        c.sheet(
          Array.from({ length: 5 }, (_, i) =>
            Array.from(
              { length: 5 },
              (_, j) =>
                [
                  s * (0.13 + 0.1 * (i / 4) + 0.02 * (j / 4)),
                  -0.08 - 0.13 * (i / 4) - 0.09 * (j / 4) * (1 - 0.3 * (i / 4)),
                  0.02 + 0.015 * Math.sin((j / 4) * 3.1),
                ] as P3,
            ),
          ),
          '#3f6ea6',
        );
        c.pipe(
          [
            [s * 0.13, -0.08, 0.055],
            [s * 0.06, -0.25, 0.07],
            [0, -0.36, 0.068],
          ],
          0.017,
          '#f2f2ee',
          10,
        );
      }
      c.of('plain')
        .rod([-0.16, -0.08, 0.015], [0.16, -0.08, 0.015], 0.007, '#a07850')
        .pipe(
          [
            [0, -0.08, 0.015],
            [0, -0.03, 0.015],
            [0.018, -0.008, 0.012],
            [0, 0.004, 0.006],
          ],
          0.0032,
          '#8d938f',
          10,
        );
      mine('shirt', c.merge(), LEFT.shirt, 0.045);
      /* A maths book that stopped at one page, a pencil still in it. */
      const b = new Kit(high).of('plain');
      for (const s of [-1, 1]) {
        b.sheet(
          Array.from({ length: 5 }, (_, i) =>
            Array.from({ length: 9 }, (_, j) => {
              const t = j / 8;
              return [s * t * 0.135, 0.03 + 0.018 * Math.sin(t * 2.6) + 0.055 * (i / 4), -0.02 + 0.17 * (1 - i / 4) - 0.085] as P3;
            }),
          ),
          (p) => (Math.abs(((p.z + 5) % 0.024) - 0.012) < 0.003 ? new THREE.Color('#8a94a8') : new THREE.Color('#f7f0dc')),
        );
        b.box([0.14, 0.012, 0.2], '#b5432f', { at: [s * 0.07, 0.03, -0.02], turn: [-18, 0, 0] });
      }
      b.rod([-0.02, 0.062, 0.05], [0.03, 0.108, -0.06], 0.0045, '#e8b13c');
      mine('book', b.merge(), LEFT.book, 0);
      const sheet = plan(u),
        back = new Kit(high)
          .of('plain')
          .box([0.285, 0.375, 0.003], '#cbb78c', { at: [0, -0.18, 0] })
          .merge();
      sheet.position.set(0, -0.18, 0.004);
      mine('plan', back, LEFT.plan, 0.012, sheet);
      /* Her ludo board, stood against the wall. No rope hangs in this room, whatever it is for. */
      const p = new Kit(high).of('plain').box([0.3, 0.3, 0.008], '#8a6238', { at: [0, -0.2, 0.004] }),
        HOME = ['#c8473c', '#3f8f5c', '#e3b23f', '#3f78a8'];
      p.sheet(
        Array.from({ length: 31 }, (_, i) =>
          Array.from({ length: 31 }, (_, j) => [-0.14 + (j / 30) * 0.28, -0.06 - (i / 30) * 0.28, 0.0095] as P3),
        ),
        (q) => {
          const x = q.x / 0.14,
            y = (q.y + 0.2) / 0.14,
            ax = Math.abs(x),
            ay = Math.abs(y),
            home = HOME[(x > 0 ? 1 : 0) + (y > 0 ? 0 : 2)]!;
          if (ax > 0.22 && ay > 0.22) return new THREE.Color(Math.max(Math.abs(ax - 0.61), Math.abs(ay - 0.61)) < 0.22 ? '#f6efdc' : home); // the four homes
          if (ax < 0.22 && ay < 0.22) return new THREE.Color(ax > ay ? HOME[x > 0 ? 1 : 2]! : HOME[y > 0 ? 0 : 3]!); // the middle
          return new THREE.Color(Math.min(ax, ay) < 0.07 ? home : '#f6efdc');
        },
      );
      for (const [x, y, c] of [
        [-0.085, -0.115, 0],
        [0.085, -0.285, 3],
      ] as const)
        p.ball(0.012, HOME[c]!, { at: [x, y, 0.016] });
      mine('ludo', p.merge(), LEFT.ludo, 0);
      const name = board('শেফালি, নবম শ্রেণি', 0.2, 0.042, '#33405c', '#fbf5e4', u);
      name.position.set(0, -0.265, 0.14);
      own[0]!.g.add(name);
    }

    const mat = placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide });
    const walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.05 })),
      things = new THREE.Mesh(k.merge(), mat),
      metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0 }));
    for (const x of [walls, things, metal]) {
      x.castShadow = x !== walls;
      x.receiveShadow = true;
      x.frustumCulled = false;
      group.add(x);
    }

    const at = (id: 'shirt' | 'book' | 'plan' | 'ludo', y: number, z = 0.08): P3 => [LEFT[id][0], LEFT[id][1] + y, LEFT[id][2] + z];
    let empty = 0,
      lit = 0;
    return {
      group,
      hero: 'hero',
      cast: hers
        ? [
            { id: 'hero', who: 'shefali', at: [0, 0, 0], turn: 0, pose: 'toLeft' },
            { id: 'near', who: 'jamila', at: [0.52, 0, 0], turn: -8, pose: 'toRight' },
            {
              id: 'miss',
              who: 'salma',
              at: [1.12, 0, 0.62],
              turn: -66,
              pose: 'hearLeft',
              look: { tint: { cloth: '#ffd9b8', scarf: '#ffe9cf' } },
            },
          ]
        : [
            { id: 'hero', who: 'shefali', at: [0, 0, 0], turn: 0, pose: 'stir' },
            { id: 'near', who: 'shashuri', at: [0.78, 0, -0.36], turn: -34, pose: 'wonder' },
            {
              id: 'jaa',
              who: 'moyna',
              at: [1.34, 0, 0.2],
              turn: -62,
              pose: 'standing',
              look: { tint: { cloth: '#c9d8b0', scarf: '#e8e0b8' } },
            },
            { id: 'elder', who: 'chacha', at: [1.62, 0, -0.62], turn: -44, pose: 'standing', extra: true },
          ],
      light: hers
        ? { sun: '#ffdca6', sunAt: [-2.4, 2.9, 3.2], sunPower: 3.6, sky: '#dfe3dc', ground: '#a98a68', fill: 1.25, air: 0.85 }
        : { sun: '#ffd6a0', sunAt: [-1.6, 2.7, 3.4], sunPower: 3.1, sky: '#c3d6e0', ground: '#8d7460', fill: 1.05, air: 0.8 },
      // One list for both rooms: the kitchen's views first, then those of her mother's room.
      shots: {
        wide: { target: [0.24, 0.98, -0.1], dir: [0.1, 0.1, 1], radius: 1.2, fov: 50, tall: [0.2, 1.0, -0.1] },
        small: { target: [0.36, 1.12, -0.1], dir: [-0.28, -0.14, 1], radius: 1.02, fov: 50, tall: [0.4, 1.1, -0.1] },
        stove: { target: [-0.44, 0.5, 0.56], dir: [0.4, 0.5, 1], radius: 0.5, fov: 42 },
        face: { target: [0, 1.1, 0.08], dir: [0.34, 0.02, 1], radius: 0.25, fov: 34 },
        body: { target: [0, 0.94, 0.08], dir: [-0.28, 0.06, 1], radius: 0.42, fov: 38 },
        school: { target: [-0.6, 1.24, -0.7], dir: [0.36, 0.0, 1], radius: 0.74, fov: 44 },
        nail: { target: [0.22, 1.34, -0.9], dir: [0.12, 0.0, 1], radius: 0.6, fov: 42 },
        near: { target: [0.76, 1.4, -0.32], dir: [-0.36, -0.02, 1], radius: 0.3, fov: 36 },
        jaa: { target: [1.3, 1.36, 0.24], dir: [-0.8, 0.0, 0.8], radius: 0.32, fov: 38 },
        three: { target: [0.64, 1.04, -0.02], dir: [-0.12, 0.08, 1], radius: 1.0, fov: 48, tall: [0.66, 1.05, -0.02] },
        home: { target: [0.06, 1.06, -0.4], dir: [0.14, 0.08, 1], radius: 1.16, fov: 50 },
        bag: { target: [-0.62, 1.36, Z0 + 0.1], dir: [0.3, 0.0, 1], radius: 0.4, fov: 38 },
        touch: { target: [-0.1, 1.22, -0.8], dir: [0.04, 0.06, 1], radius: 1.08, fov: 48 },
        pair: { target: [0.27, 1.0, 0.05], dir: [-0.12, 0.08, 1], radius: 0.54, fov: 42 },
        mother: { target: [0.52, 1.13, 0.06], dir: [-0.38, 0.02, 1], radius: 0.28, fov: 36 },
        phone: { target: [0.25, 0.55, 0.08], dir: [0.14, 0.7, 1], radius: 0.3, fov: 38 },
        miss: { target: [1.08, 1.38, 0.62], dir: [-0.85, 0.02, 0.7], radius: 0.34, fov: 38 },
        all: { target: [0.52, 1.0, 0.2], dir: [-0.16, 0.12, 1], radius: 0.98, fov: 48, tall: [0.56, 1.0, 0.2] },
      },
      marks: {
        'hot-head': [0, 1.22, 0.1],
        'hot-throat': [0, 1.0, 0.1],
        'hot-eyes': [0, 1.13, 0.17],
        'hot-chest': [0, 0.92, 0.14],
        'hot-belly': [0, 0.74, 0.16],
        stove: [sx, 0.5, sz],
        nail: [NAIL[0], NAIL[1] - 0.02, NAIL[2] + 0.06],
        school: [(wx0 + wx1) / 2, 1.4, Z0 + 0.02],
        feet: [0, 0.012, 0.42],
        bag: hers ? [HOOK[0], HOOK[1] - 0.32, HOOK[2] + 0.18] : [NAIL[0], NAIL[1] - 0.32, NAIL[2] + 0.18],
        shirt: at('shirt', -0.36),
        book: at('book', 0.07),
        plan: at('plan', -0.18),
        ludo: at('ludo', -0.2),
        phone: [0.27, SEAT + 0.05, 0.0],
      },
      update(t, dt, moving, stretch, s, still) {
        const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
          dim = 1 - 0.85 * u.uDim.value,
          on = (id: string) => s.glow.includes(id);
        if (dome) (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        // Her things are grey while they are out of reach. Each gets its colour back when it is touched, and all of them when she is near them again.
        for (const [i, q] of own.entries()) {
          const back = on(q.id) || (s.touch.length > 0 ? !s.touch.includes(q.id) : stretch < 0.3);
          q.now = to(q.now, back ? 1 : 0, 2.4);
          for (const x of q.mats) x.color.copy(FADED).lerp(WHITE, q.now);
          q.g.rotation.z = q.sway * (moving ? Math.sin(t * 1.4 + i * 1.3) * (0.35 + 0.65 * q.now) : 0.2);
        }
        if (hers) {
          lit = to(lit, on('phone') ? 1 : 0, 4);
          screen!.opacity = (0.1 + 0.85 * lit) * dim;
          return;
        }
        // In the kitchen the bag is there only once someone has hung it up.
        const hung = on('bag');
        own[0]!.g.visible = hung;
        empty = to(empty, on('nail') && !hung ? 1 : hung ? 0 : 0.3, 2);
        (ghost!.material as THREE.MeshBasicMaterial).opacity = 0.3 * empty * dim;
        flag!.rotation.y = 0.35 + (moving ? 0.22 * Math.sin(t * 1.9) : 0);
        flag!.scale.x = 1 - 0.08 * (moving ? Math.sin(t * 2.7) : 0);
        const f = 0.8 + 0.2 * Math.sin(t * 11) * Math.sin(t * 7.3);
        ember!.position.set(sx + 0.14, 0.13, sz + 0.34);
        ember!.material.opacity = 0.42 * f * dim;
        flames.forEach((q, i) => {
          const w = Math.sin(t * (9 + i * 2.7) + i * 2);
          q.position.set(sx + 0.13 + (i - 1) * 0.045, 0.11 + 0.016 * w + i * 0.008, sz + 0.325);
          q.scale.set(0.08, 0.125 + 0.04 * w, 1);
          q.material.opacity = 0.95 * dim;
        });
        steam.forEach((q, i) => {
          const c = ((moving ? t * 0.22 : 0.3) + i / steam.length) % 1,
            w = Math.sin(t * 0.8 + i * 2.1);
          q.position.set(sx + 0.05 * w + c * 0.1, 0.55 + c * 0.6, sz + 0.03 * Math.cos(i * 1.7));
          q.scale.setScalar(0.1 + 0.26 * c);
          q.material.opacity = 0.26 * Math.sin(Math.PI * c) * dim;
        });
      },
    };
  };

/** The kitchen of her husband's family. */
export const chula = make(false);
/** Her mother's room, where her school things wait. */
export const maaghor = make(true);
