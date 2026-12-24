import * as THREE from 'three';
import { Kit, colour, board, mix, placeMaterial, seeded, tree, type P3 } from '../kit';
import { cup, mora } from './bedside';
import { softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';
import { drawn, frame, halo, wall, type Wall } from './walls';

const X0 = -1.9,
  X1 = 1.9,
  Z0 = -1.3,
  Z1 = 2.4,
  H = 2.7,
  WOOD = '#8a6242',
  STREET = -0.16;
const BACK: Wall = { foot: [0, 0, Z0], turn: 0, w: X1 - X0, h: H },
  LEFT: Wall = { foot: [X0, 0, (Z0 + Z1) / 2], turn: 90, w: Z1 - Z0, h: H },
  RIGHT: Wall = { foot: [X1, 0, (Z0 + Z1) / 2], turn: -90, w: Z1 - Z0, h: H };
/** The way in from the street, under the shutter. */
const DOOR = { x0: 0.02, x1: 1.68, h: 2.12 },
  MID = (DOOR.x0 + DOOR.x1) / 2;
/** Where he stands on his crutches, the stool for whoever sits down with him, the small table between them, the sewing table on his right. */
const UP: P3 = [0.84, 0, -0.62],
  STOOL: P3 = [1.06, 0, 0.36],
  TABLE: P3 = [0.52, 0.46, 0.56],
  SEW = { x: -0.7, y: 0.68, z: 0.44 };
const BOOK: P3 = [TABLE[0] - 0.1, TABLE[1] + 0.008, TABLE[2] + 0.02],
  PHONE: P3 = [-0.45, SEW.y + 0.008, 0.2],
  CUPS: P3[] = [
    [TABLE[0] + 0.12, TABLE[1], TABLE[2] - 0.07],
    [TABLE[0] + 0.17, TABLE[1], TABLE[2] + 0.09],
  ];

/** A pair of wooden crutches, standing at a person's own feet: the tips a little in front, the hand rests at hip height. */
function crutches(high: boolean) {
  const k = new Kit(high);
  for (const a of [-1, 1]) {
    const tip: P3 = [a * 0.31, 0.03, 0.17],
      fork: P3 = [a * 0.29, 0.5, 0.1],
      top: P3 = [a * 0.2, 1.2, -0.01];
    k.rod(tip, fork, 0.013, '#b98a56').rod([a * 0.31, 0, 0.175], tip, 0.019, '#3b3a38');
    for (const b of [-1, 1])
      k.pipe(
        [fork, [a * 0.288, 0.62, 0.08 + b * 0.028], [a * 0.265, 0.8, 0.055 + b * 0.034], [top[0], top[1], top[2] + b * 0.05]],
        0.0095,
        '#b98a56',
        14,
      );
    k.rod([a * 0.272, 0.765, 0.025], [a * 0.272, 0.765, 0.1], 0.016, '#6f4a30');
    k.soft([0.05, 0.045, 0.15], 0.02, '#54707c', { at: [top[0], top[1] + 0.012, top[2]], of: 'cloth' });
  }
  return k.merge();
}

/**
 * A tailor's shop on a small-town street, by day and by night. The shutter behind him comes down as `stretch` rises: how far he has closed himself off.
 * The pile of cloth that waits grows with it. Each thing that lets somebody in lifts the shutter a little.
 * No scissors, no tape and no hanging cloth are in the room: a man in very low mood sits here.
 * His notebook has a tick for each day the sugar was looked at. Later it has one more column: how he himself was that day.
 */
const make =
  (night: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      r = seeded(49),
      shell = new Kit(high),
      k = new Kit(high),
      m = new Kit(high).of('metal');

    /* Limewash gone a little uneven, a dado in warm blue. */
    const wash = (p: THREE.Vector3) =>
      p.y < 0.98
        ? mix('#6f93a8', '#61859b', 0.5 + 0.5 * Math.sin(p.x * 2.3 + p.y * 3 + p.z * 1.7))
        : mix('#f2e6cc', '#e3d3b0', 0.5 + 0.5 * Math.sin(p.x * 1.7 + p.y * 2.1 + p.z));
    wall(shell, wash, BACK, [DOOR.x0, DOOR.x1, 0, DOOR.h]);
    wall(shell, wash, LEFT);
    wall(shell, wash, RIGHT);
    frame(shell, '#7b878a', BACK, [DOOR.x0, DOOR.x1, 0, DOOR.h]);
    shell.add(
      new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 36, 34).rotateX(-Math.PI / 2),
      (p) => mix('#a39a88', '#8f8776', 0.5 + 0.5 * Math.sin(p.x * 2.7 + Math.sin(p.z * 2.2))),
      { at: [0, 0, (Z0 + Z1) / 2], of: 'floor' },
    );
    shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 4, 4).rotateX(Math.PI / 2), '#e4d8bd', {
      at: [0, H, (Z0 + Z1) / 2],
      of: 'plaster',
    });
    // One step up from the street. It is only sixteen centimetres, and it is a wall for some.
    shell.box([DOOR.x1 - DOOR.x0 + 0.3, 0.16, 0.34], '#9a9082', { at: [MID, STREET / 2, Z0 - 0.16], of: 'brick' });

    /* Bolts of cloth on three shelves. */
    const COLOURS = ['#c95f4c', '#e4b04e', '#3f7f93', '#e9dcc0', '#7f9f6a', '#a9567a', '#d98a4e', '#5f6fa0', '#f0e6d2', '#4f8f7f'];
    for (const [i, y] of [1.06, 1.46, 1.86].entries()) {
      k.box([1.5, 0.03, 0.3], WOOD, { at: [-0.98, y, Z0 + 0.17], of: 'wood' });
      for (let j = 0; j < 9; j++) {
        const c = COLOURS[(i * 3 + j) % COLOURS.length]!,
          x = -1.62 + j * 0.16,
          w = 0.05 + 0.015 * r();
        k.rod([x, y + w + 0.014, Z0 + 0.05], [x, y + w + 0.014, Z0 + 0.3 + 0.03 * r()], w, (p) =>
          mix(c, '#ffffff', 0.06 + 0.08 * Math.sin(p.x * 160 + p.y * 130)),
        );
      }
    }
    for (const x of [-1.73, -0.23]) k.box([0.03, 0.98, 0.3], WOOD, { at: [x, 1.48, Z0 + 0.17], of: 'wood' });

    /* The sewing table and the machine, black with a gold line, as in half the houses of the country. */
    k.box([0.72, 0.035, 0.78], WOOD, { at: [SEW.x, SEW.y - 0.018, SEW.z], of: 'wood' });
    for (const x of [-0.32, 0.32])
      for (const z of [-0.35, 0.35])
        k.box([0.045, SEW.y - 0.035, 0.045], WOOD, { at: [SEW.x + x, (SEW.y - 0.035) / 2, SEW.z + z], of: 'wood' });
    const black = (p: THREE.Vector3) =>
      Math.abs(p.y - SEW.y - 0.262) < 0.004 || Math.abs(p.y - SEW.y - 0.05) < 0.003
        ? new THREE.Color('#d8b25a')
        : new THREE.Color('#1f2628');
    const mx = SEW.x - 0.02;
    m.soft([0.19, 0.055, 0.44], 0.012, black, { at: [mx, SEW.y + 0.028, SEW.z], of: 'metal' });
    m.soft([0.075, 0.2, 0.085], 0.022, black, { at: [mx, SEW.y + 0.145, SEW.z - 0.15], of: 'metal' });
    m.soft([0.07, 0.075, 0.36], 0.026, black, { at: [mx, SEW.y + 0.262, SEW.z - 0.01], of: 'metal' });
    m.soft([0.062, 0.13, 0.07], 0.018, black, { at: [mx, SEW.y + 0.225, SEW.z + 0.15], of: 'metal' });
    m.rod([mx, SEW.y + 0.3, SEW.z - 0.03], [mx, SEW.y + 0.35, SEW.z - 0.03], 0.004, '#c8cfcc');
    k.turned(
      [
        [0, 0],
        [0.018, 0],
        [0.014, 0.006],
        [0.014, 0.05],
        [0.018, 0.056],
        [0, 0.056],
      ],
      '#e0a53c',
      { at: [mx, SEW.y + 0.3, SEW.z - 0.03], of: 'cloth' },
    );
    // The small table, his own stool and the one that waits for company.
    k.box([0.54, 0.026, 0.36], WOOD, { at: [TABLE[0], TABLE[1] - 0.013, TABLE[2]], of: 'wood' });
    for (const x of [-0.23, 0.23])
      for (const z of [-0.14, 0.14]) k.rod([TABLE[0] + x, 0, TABLE[2] + z], [TABLE[0] + x, TABLE[1] - 0.02, TABLE[2] + z], 0.015, WOOD);
    mora(k, 0, 0);
    mora(k, STOOL[0], STOOL[2]);
    // A low bench on the right for the cloth that waits.
    k.box([0.42, 0.03, 0.9], WOOD, { at: [X1 - 0.24, 0.4, 1.2], of: 'wood' });
    for (const z of [0.82, 1.58]) k.box([0.38, 0.38, 0.03], WOOD, { at: [X1 - 0.24, 0.19, z], of: 'wood' });

    const cloth = placeMaterial(u, { grain: 0.08, side: THREE.DoubleSide }),
      iron = placeMaterial(u, { roughness: 0.3, metalness: 0.5, grain: 0 }),
      white = placeMaterial(u, { grain: 0.01, roughness: 0.35 });
    const add = (g: THREE.BufferGeometry, mat: THREE.Material, cast = true) => {
      const x = new THREE.Mesh(g, mat);
      x.castShadow = cast;
      x.receiveShadow = true;
      x.frustumCulled = false;
      group.add(x);
      return x;
    };
    add(shell.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }), false);
    add(k.merge(), cloth);
    add(m.merge(), iron);
    const sign = board('হাশেম টেইলার্স', 1.1, 0.24, '#fff3d0', '#a8443a', u);
    sign.position.set(-0.98, 2.3, Z0 + 0.03);
    group.add(sign);

    /* A child's yellow frock under the needle. The wheel turns and the needle goes while he sews. */
    const rows: P3[][] = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10,
        x = SEW.x + 0.02 + 0.36 * t;
      rows.push(
        Array.from({ length: 13 }, (_, j) => {
          const q = j / 12,
            fall = Math.max(0, t - 0.86) * 0.9;
          return [
            x,
            SEW.y + 0.06 - 0.05 * Math.min(1, t * 1.6) + 0.008 * Math.sin(q * 13 + t * 7) - fall,
            SEW.z - 0.02 + (q - 0.32) * 0.3,
          ] as P3;
        }),
      );
    }
    add(
      new Kit(high)
        .sheet(rows, (p) => (Math.abs(((p.z + 3) % 0.07) - 0.035) < 0.006 ? new THREE.Color('#fff6da') : new THREE.Color('#f0bf3e')), {
          of: 'cloth',
        })
        .merge(),
      cloth,
    );
    const wk = new Kit(high).of('metal');
    wk.ring(0.062, 0.011, '#c3cac7');
    for (let i = 0; i < 3; i++) {
      const a = i * 2.094;
      wk.rod([0, 0, 0], [Math.cos(a) * 0.06, Math.sin(a) * 0.06, 0], 0.005, '#c3cac7');
    }
    const wheel = add(wk.merge(), iron);
    wheel.position.set(mx, SEW.y + 0.255, SEW.z - 0.215);
    const needle = add(new Kit(high).of('metal').rod([0, 0, 0], [0, 0.1, 0], 0.003, '#dfe5e2').merge(), iron);
    needle.position.set(mx, SEW.y + 0.07, SEW.z + 0.16);

    /* The shutter: one ribbed sheet that slides up behind the wall over the door. */
    const sk = new Kit(high);
    for (let i = 0; i < 24; i++)
      sk.soft([DOOR.x1 - DOOR.x0 + 0.06, 0.082, 0.022], 0.01, (p) => mix('#8fa3a6', '#7a8d90', 0.5 + 0.5 * Math.sin(p.x * 3 + i)), {
        at: [0, i * 0.0885 + 0.044, 0],
        of: 'metal',
      });
    sk.soft([DOOR.x1 - DOOR.x0 + 0.06, 0.05, 0.045], 0.012, '#c9793f', { at: [0, 0.02, 0.006], of: 'metal' });
    const shutter = add(sk.merge(), placeMaterial(u, { roughness: 0.5, metalness: 0.25, grain: 0.06 }), false);
    shutter.position.set(MID, DOOR.h, Z0 - 0.05);
    const glare = drawn(
      1.9,
      1.9,
      (g, w, h) => {
        const q = g.createLinearGradient(0, 0, 0, h);
        q.addColorStop(0, 'rgba(255,238,196,.95)');
        q.addColorStop(1, 'rgba(255,238,196,0)');
        g.fillStyle = q;
        g.beginPath();
        g.moveTo(w * 0.06, 0);
        g.lineTo(w * 0.94, 0);
        g.lineTo(w * 0.8, h);
        g.lineTo(0, h);
        g.fill();
      },
      128,
    );
    glare.rotation.x = -Math.PI / 2;
    glare.position.set(MID - 0.06, 0.006, Z0 + 0.95);
    glare.renderOrder = 2;
    (glare.material as THREE.MeshBasicMaterial).blending = THREE.AdditiveBlending;
    (glare.material as THREE.MeshBasicMaterial).depthWrite = false;
    group.add(glare);

    /* The street: a tea stall across the way, a tree, the road. And one plank that somebody lays over the step. */
    const far = new Kit(high);
    far.box(
      [14, 0.1, 9],
      (p) => mix(night ? '#3c4148' : '#b8a888', night ? '#31363d' : '#a5967a', 0.5 + 0.5 * Math.sin(p.x * 3 + p.z * 4)),
      { at: [0.6, STREET - 0.05, -5.8], of: 'earth' },
    );
    far
      .box([2.0, 1.0, 0.7], '#7f9f8a', { at: [1.3, STREET + 0.5, -5.4], of: 'wood' })
      .box([2.3, 0.05, 1.3], '#a9b0ac', { at: [1.3, 2.1, -5.4], turn: [8, 0, 0], of: 'metal' })
      .box([2.0, 1.9, 0.05], '#c7a878', { at: [1.3, 0.8, -6.0], of: 'wood' });
    for (const x of [0.32, 2.28]) far.rod([x, STREET, -5.05], [x, 2.05, -5.05], 0.035, '#7a5a3c');
    far.turned(
      [
        [0, 0],
        [0.13, 0],
        [0.16, 0.1],
        [0.1, 0.2],
        [0.03, 0.23],
        [0, 0.23],
      ],
      '#aab3b0',
      { at: [1.0, STREET + 1.0, -5.3], of: 'metal' },
    );
    tree(far, [-1.4, STREET, -7.2], 4.8, r, 2);
    tree(far, [3.9, STREET, -7.8], 5.2, r, 2);
    add(far.merge(), placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }), false);
    const stall = board('ইদ্রিসের চা', 1.3, 0.3, '#5a2f1c', '#ffd98a', u);
    stall.position.set(1.3, 1.82, -4.98);
    group.add(stall);
    const dome = sky(
      u,
      night
        ? { top: '#141b36', low: '#2f3a5a', glow: '#8fa6d8', sun: new THREE.Vector3(0.4, 0.5, -1), cloud: 0.3 }
        : { top: '#8bbdd4', low: '#f2e4c4', glow: '#ffdf9e', sun: new THREE.Vector3(0.3, 0.4, -1), cloud: 0.6 },
    );
    group.add(dome);
    const plank = add(
      new Kit(high)
        .soft(
          [0.86, 0.035, 1.0],
          0.01,
          (p) =>
            Math.abs(((p.x + 3) % 0.215) - 0.107) < 0.004
              ? new THREE.Color('#6f4a2c')
              : mix('#c99a5e', '#b5854c', 0.5 + 0.5 * Math.sin(p.x * 30 + p.z * 4)),
          { of: 'wood' },
        )
        .merge(),
      cloth,
    );
    plank.position.set(MID, STREET / 2 + 0.03, Z0 - 0.72);
    plank.rotation.x = 0.17;

    /* Crutches: by the wall while he sits, under his arms when he stands. */
    const stick = add(crutches(high), cloth);

    /* The sugar notebook: a row for each day. Days with a tick, days left empty, and later one more column. */
    const page = (more: boolean) =>
      drawn(
        0.25,
        0.18,
        (g, w, h) => {
          g.fillStyle = '#fbf4e0';
          g.fillRect(0, 0, w, h);
          g.fillStyle = '#d8c8a4';
          g.fillRect(w * 0.495, 0, w * 0.01, h);
          g.strokeStyle = '#b9c9cf';
          g.lineWidth = 1.5;
          for (let i = 1; i < 8; i++) {
            g.beginPath();
            g.moveTo(0, (h * i) / 8);
            g.lineTo(w, (h * i) / 8);
            g.stroke();
          }
          g.strokeStyle = '#2f6f8f';
          g.lineWidth = 5;
          g.lineCap = 'round';
          for (let i = 0; i < 7; i++) {
            const y = (h * (i + 1)) / 8 + h * 0.055;
            if (more || i < 4) {
              g.beginPath();
              g.moveTo(w * 0.32, y);
              g.lineTo(w * 0.35, y + h * 0.03);
              g.lineTo(w * 0.41, y - h * 0.045);
              g.stroke();
            }
            g.fillStyle = '#8a6f52';
            g.fillRect(w * 0.06, y - 3, w * 0.14, 5);
          }
          if (more) {
            g.lineWidth = 3.5;
            for (let i = 0; i < 7; i++) {
              const y = (h * (i + 1)) / 8 + h * 0.05,
                bend = [-1, -0.4, 0.3, -0.7, 0.5, 0.2, 0.8][i]!;
              g.strokeStyle = '#c9603f';
              g.beginPath();
              g.arc(w * 0.7, y, h * 0.042, 0, 7);
              g.moveTo(w * 0.685, y + h * 0.012);
              g.quadraticCurveTo(w * 0.7, y + h * (0.012 + 0.018 * bend), w * 0.715, y + h * 0.012);
              g.stroke();
            }
          }
        },
        420,
      );
    const pages = [page(false), page(true)];
    for (const q of pages) {
      q.rotation.set(-Math.PI / 2, 0, 0.12);
      q.position.set(BOOK[0], BOOK[1] + 0.006, BOOK[2]);
      group.add(q);
    }
    add(
      new Kit(high)
        .soft([0.262, 0.012, 0.19], 0.004, '#9a4a42', { at: [BOOK[0], BOOK[1] - 0.002, BOOK[2]], turn: [0, 6.9, 0], of: 'plain' })
        .merge(),
      cloth,
    );

    /* The phone, and two cups that come only with somebody. */
    add(new Kit(high).soft([0.074, 0.01, 0.15], 0.005, '#23282b', { at: PHONE, of: 'plain' }).merge(), iron);
    const face = drawn(
      0.064,
      0.136,
      (g, w, h) => {
        g.fillStyle = '#e8f4ea';
        g.fillRect(0, 0, w, h);
        g.fillStyle = '#c98a5e';
        g.beginPath();
        g.arc(w * 0.5, h * 0.3, w * 0.2, 0, 7);
        g.fill();
        g.fillStyle = '#4f7f93';
        g.beginPath();
        g.ellipse(w * 0.5, h * 0.62, w * 0.34, h * 0.17, 0, Math.PI, 0);
        g.fill();
        g.fillStyle = '#4fae6a';
        g.beginPath();
        g.arc(w * 0.5, h * 0.83, w * 0.13, 0, 7);
        g.fill();
      },
      140,
    );
    face.rotation.x = -Math.PI / 2;
    face.position.set(PHONE[0], PHONE[1] + 0.0065, PHONE[2]);
    const shine = halo('#c8f0d0', 0.4, [PHONE[0], PHONE[1] + 0.03, PHONE[2]]);
    group.add(face, shine);
    const china = cup(high, '#c9603f'),
      tea = new THREE.MeshStandardMaterial({ color: '#b86f34', roughness: 0.2 }),
      cups = CUPS.map((at) => {
        const g = new THREE.Group(),
          a = new THREE.Mesh(china, white),
          b = new THREE.Mesh(new THREE.CircleGeometry(0.0355, 20).rotateX(-Math.PI / 2), tea);
        a.castShadow = true;
        b.position.y = 0.054;
        g.add(a, b);
        g.position.set(...at);
        group.add(g);
        return g;
      });
    const dots = softDot(),
      steam = Array.from({ length: 6 }, () => {
        const q = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: dots, color: '#fff8ea', transparent: true, opacity: 0, depthWrite: false }),
        );
        group.add(q);
        return q;
      });

    /* The leg that is gone and still felt: grains of light where the shin and the foot would be. */
    const way: P3[] = [];
    for (let i = 0; i < 12; i++) way.push([-0.108, 0.36 - i * 0.026, 0.43 - i * 0.002]);
    for (let i = 0; i < 7; i++) way.push([-0.112 - i * 0.002, 0.05 - i * 0.003, 0.42 + i * 0.027]);
    const grains = way.flatMap((p) =>
      [-1, 1].map((a) => {
        const q = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: dots,
            color: '#ffdf9a',
            transparent: true,
            opacity: 0,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        );
        q.position.set(p[0] + a * 0.022, p[1], p[2]);
        group.add(q);
        return q;
      }),
    );

    /* Cloth that waits to be sewn. */
    const pile = Array.from({ length: 12 }, (_, i) => {
      const q = add(new Kit(high).soft([0.32, 0.055, 0.28], 0.02, COLOURS[(i * 7 + 2) % COLOURS.length]!, { of: 'cloth' }).merge(), cloth);
      q.position.set(X1 - 0.24 + 0.012 * Math.sin(i * 2.3), 0.445 + (i % 6) * 0.054, i < 6 ? 0.98 : 1.4);
      q.rotation.y = 0.09 * Math.sin(i * 1.7);
      return { q, now: 0 };
    });

    /* The night lamp on the sewing table. */
    const LAMP: P3 = [SEW.x - 0.24, SEW.y + 0.2, SEW.z + 0.26];
    if (night)
      add(
        new Kit(high)
          .turned(
            [
              [0, 0],
              [0.055, 0],
              [0.055, 0.014],
              [0.012, 0.03],
              [0.012, 0.15],
              [0, 0.15],
            ],
            '#54707c',
            { at: [LAMP[0], SEW.y, LAMP[2]], of: 'plain' },
          )
          .merge(),
        white,
      );
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.04, 18, 14), new THREE.MeshBasicMaterial({ color: '#ffdf9e' })),
      glow = halo('#ffc068', 1.8, LAMP);
    bulb.position.set(...LAMP);
    bulb.visible = night;
    group.add(bulb, glow);

    let down = 0.2,
      phone = 0,
      felt = 0,
      laid = 0,
      warm = 0;
    return {
      group,
      hero: 'hero',
      cast: night
        ? [
            { id: 'hero', who: 'hashem', at: [0, 0, 0], turn: 0, pose: 'awake' },
            { id: 'near', who: 'khala', at: [1.12, 0, 0.0], turn: -86, pose: 'standing', look: { tint: { cloth: '#c9a0b8' } } },
          ]
        : [
            { id: 'hero', who: 'hashem', at: [0, 0, 0], turn: 0, pose: 'stir' },
            { id: 'up', who: 'hashem', at: UP, turn: -10, pose: 'stand' },
            { id: 'customer', who: 'arif', at: [1.44, 0, -0.1], turn: -92, pose: 'standing', look: { tint: { cloth: '#f0d8c0' } } },
            { id: 'by', who: 'chacha', at: STOOL, turn: -66, pose: 'toRight', look: { tint: { cloth: '#cfe3d4' } } },
            { id: 'near', who: 'khala', at: [1.0, 0, -0.08], turn: -86, pose: 'standing', look: { tint: { cloth: '#c9a0b8' } } },
          ],
      light: night
        ? { sun: '#ffc27a', sunAt: [-1.6, 1.9, 1.8], sunPower: 1.6, sky: '#5a6a96', ground: '#4a4048', fill: 0.62, air: 0.3 }
        : { sun: '#fff0cf', sunAt: [1.5, 3.0, 2.4], sunPower: 2.5, sky: '#dde6e4', ground: '#988c76', fill: 1.05 },
      shots: {
        wide: { target: [0.2, 0.94, -0.2], dir: [0.1, 0.13, 1], radius: 1.4, fov: 50, tall: [0.28, 0.94, -0.2] },
        face: { target: [0, 1.14, 0.06], dir: [-0.36, 0.0, 1], radius: 0.27, fov: 34 },
        body: { target: [0, 0.94, 0.08], dir: [-0.32, 0.03, 1], radius: 0.44, fov: 38 },
        legs: { target: [-0.04, 0.46, 0.34], dir: [0.42, 0.12, 1], radius: 0.4, fov: 38 },
        pair: { target: [0.5, 0.92, 0.12], dir: [-0.14, 0.1, 1], radius: 0.86, fov: 46, tall: [0.52, 0.92, 0.12] },
        customer: { target: [1.44, 1.44, -0.1], dir: [-1, 0.0, 0.8], radius: 0.32, fov: 38 },
        by: { target: [1.04, 1.12, 0.38], dir: [-0.8, 0.0, 1], radius: 0.32, fov: 38 },
        near: { target: [night ? 1.12 : 1.0, 1.36, -0.08], dir: [-1, 0.0, 0.9], radius: 0.32, fov: 38 },
        door: { target: [UP[0], 0.98, UP[2]], dir: [-0.22, 0.03, 1], radius: 1.0, fov: 44 },
        stand: { target: [UP[0], 1.42, UP[2] + 0.06], dir: [-0.4, 0.0, 1], radius: 0.32, fov: 36 },
        shutter: { target: [MID, 1.12, Z0], dir: [-0.16, 0.04, 1], radius: 1.18, fov: 46 },
        book: { target: BOOK, dir: [0.06, 1, 0.75], radius: 0.18, fov: 34 },
        tea: { target: [TABLE[0] + 0.08, TABLE[1] + 0.05, TABLE[2]], dir: [0.0, 0.5, 1], radius: 0.22, fov: 34 },
        sew: { target: [SEW.x + 0.1, SEW.y + 0.12, SEW.z + 0.06], dir: [0.72, 0.5, 0.9], radius: 0.3, fov: 38 },
        step: { target: [MID, 0.1, Z0 - 0.3], dir: [-0.18, 0.5, 1], radius: 0.72, fov: 42 },
        touch: { target: [0.34, 0.74, -0.2], dir: [0.06, 0.3, 1], radius: 1.24, fov: 48, tall: [0.4, 0.74, -0.2] },
      },
      marks: {
        gone: [-0.11, 0.18, 0.45],
        book: [BOOK[0], BOOK[1] + 0.04, BOOK[2]],
        phone: [PHONE[0], PHONE[1] + 0.05, PHONE[2]],
        stool: [STOOL[0], 0.44, STOOL[2]],
        plank: [MID, 0.02, Z0 - 0.3],
        tea: [TABLE[0] + 0.14, TABLE[1] + 0.07, TABLE[2]],
        shutter: [MID, 1.1, Z0],
      },
      update(t, dt, moving, stretch, s, still) {
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        const to = (n: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(n, want, rate, dt)),
          clock = moving ? t : 1.3,
          dim = 1 - 0.85 * u.uDim.value;
        // While a touch step runs, a thing is there once it has been touched; otherwise the lesson names it, or `lifted` for all.
        const there = (id: string) => (s.touch.length > 0 ? !s.touch.includes(id) : s.glow.includes(id) || s.glow.includes('lifted'));
        const here = (id: string) => !s.away.includes(id);
        // His notebook with the second column: `mind` says it, or the notebook has been touched.
        const more = s.touch.length > 0 ? !s.touch.includes('book') : s.glow.includes('mind') || s.glow.includes('lifted'),
          poured = s.touch.length > 0 ? !s.touch.includes('stool') : s.glow.includes('tea') || s.glow.includes('lifted');
        down = to(down, 0.06 + 0.8 * stretch, 1.6);
        shutter.position.y = DOOR.h * (1 - down);
        (glare.material as THREE.MeshBasicMaterial).opacity = night ? 0 : 0.42 * (1 - down) * dim;
        glare.scale.y = 1 - 0.5 * down;
        const up = !night && here('up');
        if (up) {
          stick.position.set(UP[0], 0, UP[2]);
          stick.rotation.set(0, -10 * THREE.MathUtils.DEG2RAD, 0);
        } else {
          stick.position.set(-0.02, 0, Z0 + 0.34);
          stick.rotation.set(-0.19, 0, 0);
        }
        const sewing = here('hero') && s.poses.hero === 'stir';
        wheel.rotation.z = sewing ? -clock * 5 : 0;
        needle.position.y = SEW.y + 0.07 + (sewing ? 0.016 * Math.sin(clock * 15) : 0.012);
        pages[0]!.visible = !more;
        pages[1]!.visible = more;
        for (const q of [...pages, face]) (q.material as THREE.MeshBasicMaterial).color.setScalar((night ? 0.55 : 0.95) * dim);
        phone = to(phone, there('phone') ? 1 : 0, 5);
        (face.material as THREE.MeshBasicMaterial).color.setScalar((0.06 + 0.94 * phone) * dim);
        shine.material.opacity = 0.45 * phone * dim;
        warm = to(warm, poured ? 1 : 0, 3);
        for (const c of cups) {
          c.visible = warm > 0.02;
          c.scale.setScalar(0.001 + warm);
        }
        steam.forEach((q, i) => {
          const c = (clock * 0.2 + i / 3) % 1,
            at = CUPS[i % 2]!;
          q.position.set(at[0] + 0.014 * Math.sin(clock + i * 2.1), at[1] + 0.075 + c * 0.2, at[2]);
          q.scale.setScalar(0.03 + 0.08 * c);
          q.material.opacity = 0.4 * warm * Math.sin(Math.PI * c) * dim;
        });
        laid = to(laid, there('plank') ? 1 : 0, 3);
        plank.visible = laid > 0.02;
        plank.position.z = Z0 - 0.72 - 0.9 * (1 - laid);
        felt = to(felt, s.glow.includes('gone') && here('hero') ? 1 : 0, 2.4);
        grains.forEach((q, i) => {
          q.scale.setScalar(0.03 + 0.012 * Math.sin(clock * 3 + i * 1.7));
          q.material.opacity = felt * (0.42 + 0.3 * Math.sin(clock * 2.6 + i * 2.4)) * dim;
        });
        const many = Math.round(stretch * pile.length);
        pile.forEach((c, i) => {
          c.now = to(c.now, i < many ? 1 : 0, 3.5);
          c.q.scale.setScalar(0.001 + c.now);
          c.q.visible = c.now > 0.02;
        });
        glow.material.opacity = night ? 0.6 * (1 + 0.03 * Math.sin(clock * 7)) * dim : 0;
        bulb.material.color.copy(colour('#ffdf9e')).multiplyScalar(dim);
      },
    };
  };
export const dorji = make(false);
export const dorjiraat = make(true);
