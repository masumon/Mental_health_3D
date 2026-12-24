import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, seeded, smooth, tree, type P3, type PlaceUniforms } from '../kit';
import { city } from './city';
import { softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';

/** Both rooms, in their own metres. The child sits at the origin on a thin bed on the floor and faces us; lying down, the head is on the right. */
const MAT = 0.1,
  H = 2.6,
  HEAD_X = 0.62,
  WOOD = '#7d583b',
  FADED = new THREE.Color('#77777c'),
  WHITE = new THREE.Color('#ffffff');
/** Where Yusuf's five things are: a night lamp and a drawing on a box, a letter, his quilt and the warden's phone on the bed. */
const THINGS = {
  lamp: [-1.28, 0.24, -0.04] as P3,
  chobi: [-1.1, 0.24, -0.1] as P3,
  chithi: [-0.72, MAT + 0.012, 0.25] as P3,
  kantha: [-0.44, MAT, 0.0] as P3,
  phone: [0.3, MAT + 0.012, 0.31] as P3,
};

/** A quilt made of a mother's old sarees: soft ground, a border in one colour, rows of running stitch, a lotus in the middle. */
function stitched(border: string, ground: string, name: string) {
  const W = 420,
    L = 620,
    c = document.createElement('canvas');
  c.width = W;
  c.height = L;
  const g = c.getContext('2d')!;
  g.fillStyle = ground;
  g.fillRect(0, 0, W, L);
  g.globalAlpha = 0.35;
  g.fillStyle = '#c98f7a';
  for (let i = 0; i < 7; i++) g.fillRect(44 + i * 50, 0, 12, L);
  g.globalAlpha = 1;
  g.fillStyle = border;
  for (const [x, y, w, h] of [
    [0, 0, W, 38],
    [0, L - 38, W, 38],
    [0, 0, 38, L],
    [W - 38, 0, 38, L],
  ] as const)
    g.fillRect(x, y, w, h);
  g.fillStyle = '#f0d9a0';
  for (let i = 0; i < 30; i++)
    for (const y of [19, L - 19]) {
      g.beginPath();
      g.arc(14 + i * 14, y, 3.6, 0, 7);
      g.fill();
    }
  for (let i = 0; i < 44; i++)
    for (const x of [19, W - 19]) {
      g.beginPath();
      g.arc(x, 14 + i * 14, 3.6, 0, 7);
      g.fill();
    }
  g.setLineDash([9, 8]);
  g.lineWidth = 2.2;
  g.strokeStyle = 'rgba(70,60,70,.5)';
  for (let y = 50; y < L - 44; y += 12) {
    g.beginPath();
    g.moveTo(46, y);
    g.lineTo(W - 46, y);
    g.stroke();
  }
  g.setLineDash([12, 5]);
  g.lineWidth = 5;
  for (const [r, col] of [
    [34, '#c2483c'],
    [64, '#2f7a72'],
    [96, border],
  ] as const)
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      g.strokeStyle = col;
      g.beginPath();
      g.ellipse(W / 2 + Math.cos(a) * r, L / 2 + Math.sin(a) * r, 26, 12, a, 0, 7);
      g.stroke();
    }
  for (const [x, y] of [
    [92, 104],
    [W - 92, 104],
    [92, L - 104],
    [W - 92, L - 104],
  ] as const)
    for (let i = 0; i < 4; i++) {
      g.strokeStyle = i % 2 ? '#2f7a72' : '#c2483c';
      g.beginPath();
      g.ellipse(x + Math.cos(i * 1.57) * 18, y + Math.sin(i * 1.57) * 18, 16, 8, i * 1.57, 0, 7);
      g.stroke();
    }
  g.setLineDash([]);
  g.fillStyle = border;
  g.textAlign = 'center';
  g.font = '600 40px "Noto Sans Bengali Variable", "Noto Sans Bengali", sans-serif';
  g.fillText(name, W / 2, L - 164);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
/** Cloth from a flat sheet: `at` says where each point of it lies. */
function cloth(nx: number, nz: number, at: (s: number, t: number) => P3) {
  const g = new THREE.PlaneGeometry(1, 1, nx, nz),
    p = g.attributes.position as THREE.BufferAttribute,
    uv = g.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) p.setXYZ(i, ...at(uv.getX(i), 1 - uv.getY(i)));
  g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3).fill(1), 3));
  g.setAttribute('grain', new THREE.BufferAttribute(new Float32Array(p.count * 4), 4));
  g.computeVertexNormals();
  return g;
}
const fold = (x: number, z: number) => Math.abs(0.012 * Math.sin(x * 30 + z * 11) + 0.01 * Math.sin(z * 37 + x * 15));
/** The quilt over someone who lies on one side, in the metres of a grown sleeper: feet at z 0, head at -z. `hidden` covers the head too. */
const cover = (high: boolean, hidden: boolean) =>
  cloth(high ? 44 : 28, high ? 40 : 26, (s, t) => {
    const z = 0.16 - t * (hidden ? 1.96 : 1.14),
      x = (s - 0.5) * 0.96,
      a = Math.abs(x - 0.01) / 0.36,
      dome = a < 1 ? Math.pow(Math.cos(a * Math.PI * 0.5), 0.45) : 0;
    const h = hidden
      ? smooth(0, 0.07, t) * (0.32 + 0.14 * smooth(0.18, 0.4, t) - 0.08 * smooth(0.7, 0.84, t)) * (1 - smooth(0.93, 1, t))
      : smooth(0, 0.09, t) * (0.33 + 0.13 * smooth(0.25, 0.6, t));
    return [x + 0.03, 0.012 + h * dome + fold(x, z), z];
  });
/** The same quilt thrown off, a soft heap. */
const heap = (high: boolean) =>
  cloth(high ? 40 : 24, high ? 40 : 24, (s, t) => {
    const x = (s - 0.5) * 0.5,
      z = (t - 0.5) * 0.62,
      e = Math.max(0, 1 - Math.pow(Math.abs(x) / 0.25, 3)) * Math.max(0, 1 - Math.pow(Math.abs(z) / 0.31, 3));
    return [
      x + 0.02 * Math.sin(z * 19),
      0.006 +
        Math.sqrt(e) * (0.085 + 0.028 * Math.sin(x * 26 + z * 11) + 0.03 * Math.sin(z * 23 - x * 14) + 0.012 * Math.sin(x * 60 + z * 33)),
      z + 0.02 * Math.sin(x * 23),
    ];
  });
/** A picture on paper, drawn by a child or written by a mother. */
function paper(u: PlaceUniforms, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = Math.round((320 * h) / w);
  const g = c.getContext('2d')!;
  g.fillStyle = '#fbf5e4';
  g.fillRect(0, 0, 320, c.height);
  draw(g);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  const geo = new THREE.PlaneGeometry(w, h);
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(12).fill(1), 3));
  geo.setAttribute('grain', new THREE.BufferAttribute(new Float32Array(16), 4));
  const m = new THREE.Mesh(geo, placeMaterial(u, { map: t, grain: 0, side: THREE.DoubleSide }));
  m.castShadow = true;
  return m;
}
/** Home, in crayon: a hut, a tree, a mother and a goat. */
const home = (g: CanvasRenderingContext2D) => {
  g.lineWidth = 7;
  g.lineJoin = g.lineCap = 'round';
  g.fillStyle = '#8fbf5a';
  g.fillRect(12, 186, 296, 40);
  g.fillStyle = '#d98a3a';
  g.fillRect(48, 112, 104, 78);
  g.strokeStyle = '#b2332c';
  g.fillStyle = '#c9574a';
  g.beginPath();
  g.moveTo(34, 114);
  g.lineTo(100, 58);
  g.lineTo(166, 114);
  g.closePath();
  g.fill();
  g.stroke();
  g.fillStyle = '#6b4a30';
  g.fillRect(86, 142, 28, 48);
  g.fillStyle = '#4f8f46';
  g.beginPath();
  g.arc(258, 82, 38, 0, 7);
  g.fill();
  g.strokeStyle = '#7d583b';
  g.beginPath();
  g.moveTo(258, 116);
  g.lineTo(258, 190);
  g.stroke();
  g.strokeStyle = '#7a4a9a';
  g.fillStyle = '#a86fc4';
  g.beginPath();
  g.moveTo(196, 132);
  g.lineTo(178, 190);
  g.lineTo(214, 190);
  g.closePath();
  g.fill();
  g.stroke();
  g.fillStyle = '#8a5a3c';
  g.beginPath();
  g.arc(196, 118, 13, 0, 7);
  g.fill();
};
const letter = (g: CanvasRenderingContext2D) => {
  g.fillStyle = '#33405c';
  g.font = '500 30px "Noto Sans Bengali Variable", "Noto Sans Bengali", sans-serif';
  g.fillText('বাবা ইউসুফ,', 24, 48);
  g.strokeStyle = '#7f8db0';
  g.lineWidth = 5;
  g.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    g.beginPath();
    g.moveTo(26, 86 + i * 32);
    for (let x = 26; x < (i === 5 ? 170 : 290); x += 9) g.lineTo(x, 86 + i * 32 + (x % 2 ? -5 : 4));
    g.stroke();
  }
  g.fillText('তোর মা', 200, 292);
};

/**
 * Two rooms on one night. A corner of a kitchen floor in a city flat, where Parul, twelve, works and sleeps; and a hostel of a madrasa,
 * a long row of beds, where Yusuf, nine, has been for three weeks. Each has a quilt sewn from a mother's saree, and cries only under it.
 * `stretch` is how far away home feels: the quilt loses its colour, and shakes. `over` in the glow: the child is under it, head and all. `gone`: she has left, and so has all that was hers.
 */
const make =
  (flat: boolean): PlaceMaker =>
  ({ high, u }) => {
    const S = flat ? 0.88 : 0.79,
      BX = HEAD_X - 1.6 * S,
      y = (v: number) => MAT + v * S;
    const X0 = flat ? -2.2 : -3.6,
      X1 = flat ? 2.2 : 3.6,
      Z0 = flat ? -1.15 : -2.75,
      Z1 = 2.6;
    const group = new THREE.Group(),
      shell = new Kit(high),
      k = new Kit(high),
      m = new Kit(high).of('metal'),
      bedding = new Kit(high),
      bundle = new Kit(high),
      r = seeded(flat ? 81 : 82),
      dots = softDot();
    const grain = (p: THREE.Vector3) => mix(WOOD, '#a07850', 0.5 + 0.5 * Math.sin(p.x * 40 + Math.sin(p.z * 6) * 2));
    const glowing = (color: string, at: P3, w: number, h = w) => {
      const q = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: dots, color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      q.position.set(...at);
      q.scale.set(w, h, 1);
      q.renderOrder = 6;
      group.add(q);
      return q;
    };

    /* Walls with the windows left open: one over the counter, or two at the end of the hostel. */
    const holes: [number, number, number, number][] = flat
      ? [[-1.12, -0.2, 1.2, 1.86]]
      : [
          [-1.5, -0.6, 1.1, 1.9],
          [0.6, 1.5, 1.1, 1.9],
        ];
    const wall = (p: THREE.Vector3) => {
      if (flat)
        return p.y < 1.45 && p.z < Z0 + 0.05
          ? mix('#d5e0df', '#c6d4d4', 0.5 + 0.5 * Math.sin(p.x * 3.1 + p.y * 2))
          : mix('#d9d2c2', '#c7bfae', 0.5 + 0.5 * Math.sin(p.x * 1.7 + p.y * 2.2));
      return p.y < 1.0
        ? mix('#5f8f86', '#517d75', 0.5 + 0.5 * Math.sin(p.x * 2.1 + p.y * 3))
        : p.y < 1.03
          ? new THREE.Color('#3f655e')
          : mix('#e4dcc4', '#d2c8ac', 0.5 + 0.5 * Math.sin(p.x * 1.3 + p.y * 2));
    };
    const face = (x0: number, x1: number, y0: number, y1: number) =>
      shell.add(
        new THREE.PlaneGeometry(x1 - x0, y1 - y0, Math.max(2, Math.round((x1 - x0) * 6)), Math.max(2, Math.round((y1 - y0) * 20))),
        wall,
        { at: [(x0 + x1) / 2, (y0 + y1) / 2, Z0], of: 'plaster' },
      );
    let from = X0;
    for (const [a, b, c, d] of holes) {
      face(from, a, 0, H);
      face(a, b, 0, c);
      face(a, b, d, H);
      from = b;
    }
    face(from, X1, 0, H);
    const side = (x: number, turn: number, z0: number, z1: number, y0 = 0, y1 = H) =>
      shell.add(new THREE.PlaneGeometry(z1 - z0, y1 - y0, 12, 24), wall, {
        at: [x, (y0 + y1) / 2, (z0 + z1) / 2],
        turn: [0, turn, 0],
        of: 'plaster',
      });
    side(X0, 90, Z0, Z1);
    // In the flat a door stands ajar towards the lit rooms.
    if (flat) {
      side(X1, -90, Z0, -0.34);
      side(X1, -90, 0.52, Z1);
      side(X1, -90, -0.34, 0.52, 2.05, H);
    } else side(X1, -90, Z0, Z1);
    shell.add(
      new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 40, 30).rotateX(-Math.PI / 2),
      (p) => mix(flat ? '#b9b4a8' : '#8d8577', flat ? '#aaa497' : '#776f62', 0.5 + 0.35 * Math.sin(p.x * 2.3) * Math.sin(p.z * 2.9)),
      { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2], of: 'floor' },
    );
    shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(Math.PI / 2), '#c9c2b2', { at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2] });
    for (const [a, b, c, d] of holes) {
      for (const q of [c, d]) k.box([b - a + 0.08, 0.05, 0.1], flat ? '#6f7f86' : WOOD, { at: [(a + b) / 2, q, Z0] });
      for (const q of [a, b]) k.box([0.05, d - c, 0.1], flat ? '#6f7f86' : WOOD, { at: [q, (c + d) / 2, Z0] });
      for (let i = 1; i < 8; i++) m.rod([a + (i * (b - a)) / 8, c, Z0], [a + (i * (b - a)) / 8, d, Z0], 0.0065, '#535c5e');
    }

    /* The bed on the floor: a thin mattress, a sheet, a flat pillow. In the hostel there are nine alike. */
    const bed = (kit: Kit, x: number, z: number, sheet: string) => {
      kit
        .soft(
          [1.9, MAT - 0.01, 0.74],
          0.035,
          (p) =>
            p.y > 0.05
              ? Math.abs(((p.x + 9) % 0.19) - 0.095) < 0.01
                ? new THREE.Color('#7f9aa3')
                : new THREE.Color(sheet)
              : new THREE.Color('#8f8a80'),
          { at: [x, (MAT - 0.01) / 2, z] },
        )
        .soft([0.27, 0.075, 0.42], 0.034, '#d9cfb8', { at: [x + HEAD_X + 0.06, MAT + 0.026, z - 0.02], turn: [0, 5, 0] });
    };
    if (!flat) bundle.box([0.001, 0.001, 0.001], WOOD, { at: [0, -1, 0] });
    bed(bedding, -0.03, 0.02, flat ? '#cdc3ae' : '#d3d6cb');

    const lumps: { mesh: THREE.Mesh; boy: boolean; at: number }[] = [],
      deep = cover(high, true);
    let far: THREE.Mesh;
    const dome = sky(u, {
      top: '#121b36',
      low: flat ? '#3f4668' : '#35425f',
      glow: '#1f2a4c',
      sun: new THREE.Vector3(flat ? -0.2 : 0.17, 0.24, -1),
      cloud: 0.25,
    });
    if (flat) {
      // The joints of the tiles, on the floor and behind the counter.
      const [a, b, c, d] = holes[0]!,
        line = (x: number, py: number, w: number, h: number) => k.box([w, h, 0.004], '#a3b2b4', { at: [x, py, Z0 + 0.002] });
      for (let x = X0 + 0.2; x < X1; x += 0.2) {
        if (x > a && x < b) line(x, c / 2, 0.005, c);
        else line(x, 0.725, 0.005, 1.45);
      }
      for (let py = 0.2; py < d && py < 1.46; py += 0.2) {
        if (py < c) line(0, py, X1 - X0, 0.005);
        else {
          line((X0 + a) / 2, py, a - X0, 0.005);
          line((b + X1) / 2, py, X1 - b, 0.005);
        }
      }
      for (let x = X0 + 0.4; x < X1; x += 0.4) k.box([0.006, 0.002, Z1 - Z0], '#8f8c84', { at: [x, 0.001, (Z0 + Z1) / 2] });
      for (let z = Z0 + 0.4; z < Z1; z += 0.4) k.box([X1 - X0, 0.002, 0.006], '#8f8c84', { at: [0, 0.001, z] });
      /* A counter as high as her shoulder, a gas stove, a sink, pots; a fridge that hums. */
      k.box(
        [3.0, 0.82, 0.52],
        (p) =>
          p.y > 0.74
            ? new THREE.Color('#5a5f60')
            : Math.abs(((p.x + 9) % 0.6) - 0.3) > 0.29
              ? new THREE.Color('#4d3a2c')
              : grain(p).lerp(new THREE.Color('#5d4634'), 0.4),
        { at: [-0.68, 0.41, Z0 + 0.27] },
      ).box([3.04, 0.045, 0.57], (p) => mix('#3b4042', '#565c5e', 0.5 + 0.5 * Math.sin(p.x * 60) * Math.sin(p.z * 71)), {
        at: [-0.68, 0.845, Z0 + 0.285],
      });
      for (let i = 0; i < 5; i++) m.rod([-1.96 + i * 0.6, 0.62, Z0 + 0.54], [-1.8 + i * 0.6, 0.62, Z0 + 0.54], 0.008, '#a9b0ac');
      m.soft([0.62, 0.05, 0.36], 0.012, '#8d9590', { at: [0.32, 0.89, Z0 + 0.3] });
      for (const x of [0.18, 0.47]) m.ring(0.085, 0.01, '#33383a', { at: [x, 0.925, Z0 + 0.29], turn: [90, 0, 0] });
      m.turned(
        [
          [0, 0],
          [0.12, 0],
          [0.135, 0.03],
          [0.135, 0.14],
          [0.15, 0.15],
          [0, 0.16],
        ],
        '#b4bab5',
        { at: [0.18, 0.93, Z0 + 0.29] },
      );
      // The sink, full to the brim with other people's plates.
      m.box([0.5, 0.02, 0.36], '#7d8683', { at: [-1.5, 0.872, Z0 + 0.3] });
      for (let i = 0; i < 7; i++)
        m.turned(
          [
            [0, 0],
            [0.08, 0],
            [0.115, 0.016],
            [0.12, 0.02],
            [0, 0.006],
          ],
          i % 2 ? '#e4e8e4' : '#d5dad9',
          { at: [-1.55 + (i % 2) * 0.05, 0.885 + i * 0.014, Z0 + 0.29 + (i % 3) * 0.012], turn: [i % 3, 0, i % 2 ? 4 : -3] },
        );
      m.pipe(
        [
          [-1.24, 0.87, Z0 + 0.1],
          [-1.24, 1.12, Z0 + 0.1],
          [-1.34, 1.18, Z0 + 0.18],
          [-1.42, 1.1, Z0 + 0.24],
        ],
        0.012,
        '#c3c8c4',
        14,
      );
      m.rod([0.02, 1.62, Z0 + 0.04], [0.86, 1.62, Z0 + 0.04], 0.006, '#8d938f');
      for (let i = 0; i < 6; i++) {
        const x = 0.1 + i * 0.14;
        m.rod([x, 1.615, Z0 + 0.045], [x, 1.38, Z0 + 0.045], 0.006, '#aab0ab').ball(0.034, '#aab0ab', {
          at: [x, 1.35, Z0 + 0.05],
          scale: [1, 1, 0.4],
        });
      }
      k.box([1.5, 0.5, 0.3], grain, { at: [0.1, 2.12, Z0 + 0.15] });
      m.soft([0.62, 1.66, 0.6], 0.03, '#b9c9cc', { at: [1.34, 0.84, Z0 + 0.32] })
        .box([0.6, 0.012, 0.01], '#7f8d90', { at: [1.34, 1.2, Z0 + 0.625] })
        .rod([1.1, 1.28, Z0 + 0.645], [1.1, 1.52, Z0 + 0.645], 0.01, '#8a9698')
        .rod([1.1, 0.8, Z0 + 0.645], [1.1, 1.12, Z0 + 0.645], 0.01, '#8a9698');
      // On the fridge: the timetable of the daughter of the house, who is twelve too.
      const plan = board('রিমি, সপ্তম শ্রেণি', 0.3, 0.07, '#33405c', '#fbf5e4', u);
      plan.position.set(1.42, 1.42, Z0 + 0.632);
      group.add(plan);
      // A broom, a bucket, and all that is hers, tied in one cloth.
      k.of('straw').rod([-1.98, 0.02, -0.38], [-2.1, 0.86, -0.42], 0.022, '#b5935a', 0.012);
      for (let i = 0; i < 9; i++) k.rod([-1.98, 0.42, -0.38], [-1.98 + (i - 4) * 0.028, 0.01, -0.34 + (i % 3) * 0.03], 0.007, '#c9a566');
      k.of(null);
      k.turned(
        [
          [0, 0],
          [0.12, 0],
          [0.155, 0.23],
          [0.162, 0.235],
          [0.15, 0.235],
          [0.118, 0.012],
        ],
        '#b5473c',
        { at: [-1.72, 0, -0.32] },
      );
      bundle
        .of('cloth')
        .ball(
          0.16,
          (p) =>
            Math.sin(p.x * 60) * Math.sin(p.y * 60) * Math.sin(p.z * 60) > 0.35 ? new THREE.Color('#e9dcc0') : new THREE.Color('#3f7f78'),
          { at: [-1.24, 0.12, 0.04], scale: [1.1, 0.78, 1] },
        )
        .pipe(
          [
            [-1.24, 0.23, 0.04],
            [-1.2, 0.3, 0.05],
            [-1.13, 0.31, 0.06],
          ],
          0.02,
          '#3f7f78',
          8,
        )
        .pipe(
          [
            [-1.24, 0.23, 0.04],
            [-1.29, 0.3, 0.05],
            [-1.36, 0.29, 0.07],
          ],
          0.02,
          '#3f7f78',
          8,
        );
      k.box([0.05, 2.05, 0.06], '#6b5a4a', { at: [X1 - 0.01, 1.02, -0.34] })
        .box([0.05, 2.05, 0.06], '#6b5a4a', { at: [X1 - 0.01, 1.02, 0.52] })
        .box([0.04, 2.0, 0.7], grain, { at: [X1 + 0.32, 1.0, -0.18], turn: [0, 62, 0] });
      far = city(u, {
        high,
        night: true,
        seed: 31,
        count: high ? 22 : 13,
        base: -11,
        at: (i, q) => ({ x: -20 + i * 1.9 + q(), z: -13 - q() * 15, turn: (q() - 0.5) * 0.2, w: 3.6 + q() * 2, h: 8.6 + q() * 4.4 }),
      }) as THREE.Mesh;
    } else {
      /* Eight more beds, each with its trunk; a shelf for the Book and folded clothes. */
      const tints = ['#c9d6e6', '#e6cfb4', '#cfe0c4', '#e4c4c0', '#d6cbe4', '#e8deb0', '#bfd8d4', '#e0c9a0'];
      let n = 0;
      for (const z of [0.02, -0.94, -1.88])
        for (const x of [-2.48, -0.03, 2.42]) {
          m.soft(
            [0.3, 0.24, 0.44],
            0.015,
            (p) => (Math.abs(((p.z + 5) % 0.15) - 0.075) < 0.01 ? new THREE.Color('#8f6a3a') : new THREE.Color('#4a7a70')),
            { at: [x + 1.15, 0.12, z - 0.08] },
          );
          if (x === -0.03 && z > 0) continue;
          bed(k, x, z, '#d3d6cb');
          const q = new THREE.Mesh(deep, placeMaterial(u, { color: tints[n]!, grain: 0.05, side: THREE.DoubleSide })),
            s = 0.78 + r() * 0.1;
          q.castShadow = q.receiveShadow = true;
          q.frustumCulled = false;
          q.scale.setScalar(s);
          q.rotation.y = -Math.PI / 2;
          q.position.set(x + 0.65 - 1.6 * s, MAT, z);
          group.add(q);
          lumps.push({ mesh: q, boy: x < -1 && z > 0, at: r() * 6 });
          n++;
        }
      k.box([1.0, 0.03, 0.26], grain, { at: [0, 1.52, Z0 + 0.14] }).box([0.24, 0.05, 0.18], '#2f6b52', { at: [0.02, 1.62, Z0 + 0.14] });
      for (const s of [-1, 1]) k.box([0.22, 0.014, 0.18], grain, { at: [0.02, 1.565, Z0 + 0.14], turn: [0, 0, s * 26] });
      // White shirts folded in two piles, a cap on each: everyone's things look the same here. No fan above and nothing that hangs: this child is very sad.
      for (const x of [-0.34, 0.36]) {
        for (let i = 0; i < 4; i++)
          k.soft([0.2, 0.024, 0.17], 0.01, i % 2 ? '#eef0ea' : '#dfe5e2', {
            at: [x + (i % 2) * 0.008, 1.55 + i * 0.025, Z0 + 0.14],
            turn: [0, i * 3 - 4, 0],
          });
        k.of('cloth')
          .turned(
            [
              [0, 0.05],
              [0.05, 0.048],
              [0.075, 0.03],
              [0.08, 0],
            ],
            '#f6f6f0',
            { at: [x, 1.64, Z0 + 0.14] },
          )
          .of(null);
      }
      // The low box beside his bed.
      k.box([0.46, 0.03, 0.34], grain, { at: [-1.2, 0.222, -0.06] });
      for (const x of [-1.38, -1.02]) k.box([0.03, 0.21, 0.3], WOOD, { at: [x, 0.105, -0.06] });
      const land = new Kit(high);
      for (let i = 0; i < 8; i++) tree(land, [-11 + i * 3.1 + r(), -0.3, -10 - r() * 5], 3.4 + r() * 1.5, r, 1);
      far = new THREE.Mesh(land.merge(), placeMaterial(u, { color: '#5f7390', grain: 0.04, side: THREE.DoubleSide }));
    }
    far.frustumCulled = false;
    group.add(dome, far);
    const moon = new THREE.Mesh(new THREE.CircleGeometry(0.5, 28), new THREE.MeshBasicMaterial({ color: '#f6efd2' }));
    moon.position.set(...((flat ? [-4.6, 5.5, -30] : [3.9, 4.5, -22]) as P3));
    group.add(moon);
    const ring = glowing('#aebfe8', [moon.position.x, moon.position.y, moon.position.z + 0.4], 3.4);

    /* The quilt, three ways, one cloth. */
    const own = placeMaterial(u, {
      map: stitched(flat ? '#b2332c' : '#2f6b8a', '#ecdfc4', flat ? 'পারুল' : 'ইউসুফ'),
      grain: 0,
      roughness: 0.95,
      side: THREE.DoubleSide,
    });
    const quilt = (geo: THREE.BufferGeometry) => {
      const q = new THREE.Mesh(geo, own);
      q.castShadow = q.receiveShadow = true;
      q.frustumCulled = false;
      group.add(q);
      return q;
    };
    const over = quilt(deep),
      half = quilt(cover(high, false)),
      off = quilt(heap(high));
    for (const q of [over, half]) {
      q.scale.setScalar(S);
      q.rotation.y = -Math.PI / 2;
      q.position.set(BX, MAT, 0.02);
    }
    off.position.set(...THINGS.kantha);

    /* What makes a night easier, in the hostel: each thing grey until it is touched. */
    const things: { id: string; mats: THREE.MeshStandardMaterial[]; now: number }[] = [];
    const mine = (id: string, at: P3, turn: P3, kit: Kit | null, ...more: THREE.Mesh[]) => {
      const mat = placeMaterial(u, { grain: 0.02, side: THREE.DoubleSide }),
        g = new THREE.Group();
      if (kit) {
        const q = new THREE.Mesh(kit.merge(), mat);
        q.castShadow = q.receiveShadow = true;
        g.add(q);
      }
      if (more.length) g.add(...more);
      g.position.set(...at);
      g.rotation.set(...(turn.map((v) => v * THREE.MathUtils.DEG2RAD) as P3));
      group.add(g);
      things.push({ id, mats: [...(kit ? [mat] : []), ...more.map((q) => q.material as THREE.MeshStandardMaterial)], now: 0 });
    };
    let lampGlow: THREE.Sprite | null = null,
      screen: THREE.MeshBasicMaterial | null = null;
    if (!flat) {
      mine(
        'lamp',
        THINGS.lamp,
        [0, 0, 0],
        new Kit(high)
          .of('metal')
          .turned(
            [
              [0, 0],
              [0.055, 0],
              [0.06, 0.02],
              [0.03, 0.04],
              [0.03, 0.05],
            ],
            '#b98b45',
          )
          .of('plain')
          .turned(
            [
              [0.03, 0.05],
              [0.052, 0.09],
              [0.05, 0.14],
              [0.03, 0.19],
              [0.026, 0.2],
            ],
            '#ffe6b0',
          )
          .of('metal')
          .pipe(
            [
              [-0.055, 0.02, 0],
              [-0.075, 0.14, 0],
              [0, 0.26, 0],
              [0.075, 0.14, 0],
              [0.055, 0.02, 0],
            ],
            0.004,
            '#b98b45',
            20,
          ),
      );
      lampGlow = glowing('#ffb65c', [THINGS.lamp[0], THINGS.lamp[1] + 0.13, THINGS.lamp[2] + 0.06], 0.9);
      mine('chobi', [THINGS.chobi[0], THINGS.chobi[1] + 0.085, THINGS.chobi[2]], [-14, 12, 0], null, paper(u, 0.22, 0.17, home));
      mine('chithi', THINGS.chithi, [-86, 0, 14], null, paper(u, 0.16, 0.16, letter));
      mine(
        'phone',
        THINGS.phone,
        [0, -12, 0],
        new Kit(high)
          .of('plain')
          .soft([0.076, 0.012, 0.15], 0.005, '#2c3a4a')
          .soft([0.05, 0.004, 0.05], 0.002, '#cfd8dc', { at: [0, 0.008, 0.035] }),
      );
      screen = new THREE.MeshBasicMaterial({ color: '#bfe6ff', transparent: true, opacity: 0.1 });
      const q = new THREE.Mesh(new THREE.PlaneGeometry(0.056, 0.05).rotateX(-Math.PI / 2), screen);
      q.position.set(THINGS.phone[0], THINGS.phone[1] + 0.0105, THINGS.phone[2] - 0.036);
      q.rotation.y = -12 * THREE.MathUtils.DEG2RAD;
      group.add(q);
    }
    things.push({ id: 'kantha', mats: [own], now: 0 });
    // Light through the door that is not quite shut, or the lantern of someone who still walks the row.
    const leak = glowing('#ffcf8a', flat ? [X1 - 0.1, 1.0, 0.12] : [1.36, 0.62, 0.62], flat ? 1.5 : 0.8, flat ? 2.6 : 0.8);

    const walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.05 })),
      goods = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide })),
      metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.42, metalness: 0.35, grain: 0, side: THREE.DoubleSide })),
      mattress = new THREE.Mesh(bedding.merge(), placeMaterial(u, { grain: 0.06 })),
      hers = new THREE.Mesh(bundle.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide }));
    for (const q of [walls, goods, metal, mattress, hers]) {
      q.castShadow = q !== walls;
      q.receiveShadow = true;
      q.frustumCulled = false;
      group.add(q);
    }
    let come = 0,
      sob = 0;
    return {
      group,
      hero: 'hero',
      // The child is there twice, sitting up and lying down; a scene shows one of them, or neither when only the quilt is seen.
      cast: flat
        ? [
            { id: 'hero', who: 'parul', at: [0, MAT - 0.01, 0.02], turn: 0, pose: 'huddle' },
            { id: 'bed', who: 'parul', at: [BX, MAT - 0.06, 0.02], turn: -90, pose: 'abed' },
            {
              id: 'near',
              who: 'salma',
              at: [0.56, MAT - 0.01, 0.0],
              turn: -8,
              pose: 'floorBy',
              look: { tint: { cloth: '#ffdcc4', scarf: '#fff0e2' } },
            },
            {
              id: 'door',
              who: 'salma',
              at: [1.5, 0, 0.12],
              turn: -58,
              pose: 'standing',
              look: { tint: { cloth: '#ffdcc4', scarf: '#fff0e2' } },
            },
          ]
        : [
            { id: 'hero', who: 'yusuf', at: [0, MAT - 0.01, 0.02], turn: 0, pose: 'huddle' },
            { id: 'bed', who: 'yusuf', at: [BX, MAT - 0.06, 0.02], turn: -90, pose: 'abed' },
            { id: 'near', who: 'hujur', at: [0.56, MAT - 0.01, 0.0], turn: -8, pose: 'floorBy' },
            { id: 'door', who: 'hujur', at: [1.24, 0, 0.62], turn: -46, pose: 'standing' },
            { id: 'boy', who: 'labib', at: [-1.98, MAT - 0.01, 0.06], turn: 76, pose: 'floorBy' },
          ],
      light: {
        sun: flat ? '#ffd9a6' : '#c3d0f2',
        sunAt: flat ? [2.9, 2.2, 1.5] : [2.2, 2.5, 2.6],
        sunPower: 2.1,
        sky: '#8396c8',
        ground: '#5d5560',
        fill: 1.5,
        air: 0.5,
      },
      // One list for both rooms. The heights follow the size of the child.
      shots: {
        wide: { target: [0.12, 0.82, -0.2], dir: [0.12, 0.14, 1], radius: 1.24, fov: 52, tall: [0.1, 0.8, -0.2] },
        row: { target: [0.1, 0.62, -0.8], dir: [-0.42, 0.42, 1], radius: 1.9, fov: 54, tall: [0.1, 0.6, -0.8] },
        face: { target: [0, y(0.81), 0.08], dir: [0.36, 0.0, 1], radius: 0.24, fov: 34 },
        body: { target: [0.02, y(0.54), 0.18], dir: [-0.3, 0.12, 1], radius: 0.46, fov: 40 },
        over: { target: [-0.02, 0.26, 0.04], dir: [0.16, 0.42, 1], radius: 0.76, fov: 44 },
        pillow: { target: [0.52, 0.24, 0.1], dir: [0.1, 0.44, 1], radius: 0.3, fov: 36 },
        pair: { target: [0.27, 0.6, 0.12], dir: [-0.06, 0.12, 1], radius: 0.6, fov: 42 },
        near: { target: [0.56, 0.93, 0.08], dir: [-0.4, 0.02, 1], radius: 0.29, fov: 36 },
        door: { target: [flat ? 1.42 : 1.2, 1.38, flat ? 0.14 : 0.6], dir: [-0.62, -0.02, 1], radius: 0.36, fov: 38 },
        both: { target: [flat ? 0.78 : 0.62, 0.84, 0.1], dir: [-0.3, 0.1, 1], radius: 1.0, fov: 48, tall: [flat ? 0.8 : 0.64, 0.86, 0.1] },
        bundle: { target: [-1.24, 0.16, 0.04], dir: [0.24, 0.34, 1], radius: 0.34, fov: 38 },
        boy: { target: [-1.9, 0.78, 0.1], dir: [0.62, 0.04, 1], radius: 0.36, fov: 40 },
        touch: { target: [-0.42, 0.42, 0.1], dir: [0.1, 0.5, 1], radius: 0.96, fov: 46 },
        plan: { target: [1.4, 1.38, Z0 + 0.6], dir: [-0.3, 0, 1], radius: 0.3, fov: 38 },
        moon: { target: [flat ? -0.66 : 1.05, 1.5, Z0], dir: [flat ? 0.1 : -0.1, -0.12, 1], radius: 0.56, fov: 40 },
      },
      marks: {
        'hot-head': [0, y(0.98), 0.1],
        'hot-eyes': [0, y(0.84), 0.17],
        'hot-throat': [0, y(0.67), 0.12],
        'hot-chest': [0, y(0.55), 0.16],
        'hot-belly': [0, y(0.38), 0.2],
        kantha: [THINGS.kantha[0], MAT + 0.12, 0.06],
        lamp: [THINGS.lamp[0], THINGS.lamp[1] + 0.13, 0.04],
        chobi: [THINGS.chobi[0], THINGS.chobi[1] + 0.1, -0.04],
        chithi: [THINGS.chithi[0], MAT + 0.04, 0.25],
        phone: [THINGS.phone[0], MAT + 0.05, 0.31],
        bundle: [-1.24, 0.2, 0.16],
      },
      update(t, dt, moving, stretch, s, still) {
        const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
          dim = 1 - 0.85 * u.uDim.value,
          on = (id: string) => s.glow.includes(id);
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        (moon.material as THREE.MeshBasicMaterial).color.set('#f6efd2').multiplyScalar(dim);
        ring.material.opacity = 0.34 * dim;
        const hidden = on('over'),
          lies = !hidden && !s.away.includes('bed'),
          gone = on('gone');
        over.visible = hidden && !gone;
        half.visible = lies && !gone;
        off.visible = !hidden && !lies && !gone;
        mattress.visible = hers.visible = !gone;
        // Someone who cries without a sound: a few short shakes, then a long breath. When home feels nearer only the breath is left.
        const c = (t * 0.38) % 1,
          shake = moving && c < 0.55 ? Math.sin(t * 19) * Math.sin((c / 0.55) * Math.PI) : 0;
        sob = to(sob, smooth(0.35, 0.95, stretch), 1.6);
        const breath = moving ? Math.sin(t * 1.5) : 0;
        over.scale.set(S * (1 + 0.008 * sob * shake), S * (1 + 0.018 * breath + 0.045 * sob * shake), S);
        half.scale.y = S * (1 + 0.012 * breath);
        for (const q of lumps) {
          q.mesh.visible = !(q.boy && !s.away.includes('boy'));
          q.mesh.scale.y = q.mesh.scale.x * (1 + 0.012 * (moving ? Math.sin(t * 1.3 + q.at) : 0));
        }
        for (const q of things) {
          const back = on(q.id) || (s.touch.length > 0 ? !s.touch.includes(q.id) : stretch < 0.3);
          q.now = to(q.now, back ? 1 : 0, 2.2);
          for (const x of q.mats) x.color.copy(FADED).lerp(WHITE, q.now);
        }
        const lit = things.find((q) => q.id === 'lamp')?.now ?? 0;
        if (lampGlow) lampGlow.material.opacity = 0.62 * lit * (0.94 + 0.06 * Math.sin(t * 2.3)) * dim;
        if (screen) screen.opacity = (0.08 + 0.8 * (things.find((q) => q.id === 'phone')?.now ?? 0)) * dim;
        come = to(come, s.away.includes('door') ? (flat ? 0.35 : 0) : 1, 2.5);
        leak.material.opacity = 0.42 * come * dim;
      },
    };
  };

/** The corner of a kitchen floor in a flat, where a girl who works there sleeps. */
export const meje = make(true);
/** The hostel of a madrasa at night. */
export const hostel = make(false);
