// Shared detail of the face: where each skin vertex lies on a flat map of an average face, and the map itself.
import { Vector3 } from 'three';
import { clamp01, lerp, smooth } from './mesh.mjs';

const RACE = { caucasian: 0.5, asian: 0.27, african: 0.23 };
/** Half width and height of the map, in metres on the average face. The stored coordinate leaves a margin of half a map on each side. */
export const FIELD = { w: 0.105, up: 0.075, down: 0.115 };
const AXIS = 0.07; // how far behind the eyes the face is unrolled from

export function faceMap(mh) {
  const mix = {};
  for (const sex of ['female', 'male']) {
    for (const [r, w] of Object.entries(RACE)) mix[`${r}-${sex}-young`] = w / 2;
  }
  const raw = mh.shape(mix),
    eyeL = mh.joint(raw, 'eye.L'),
    eyeR = mh.joint(raw, 'eye.R'),
    mid = eyeL.clone().add(eyeR).multiplyScalar(0.5);
  /** Metres to the left and up from the point between the eyes, along the skin; null behind the head. */
  const flat = (i) => {
    const [x, y, z] = raw[i],
      dz = z - (mid.z - AXIS),
      a = Math.atan2(x - mid.x, dz);
    return { x: a * (AXIS + 0.012), y: y - mid.y, back: Math.abs(a) > 1.75, z: z - mid.z };
  };
  const uv = raw.map((_, i) => {
    const f = flat(i),
      u = 0.5 + f.x / (2 * FIELD.w),
      v = (f.y + FIELD.down) / (FIELD.up + FIELD.down);
    return f.back ? [f.x > 0 ? 1 : 0, 1] : [clamp01(u * 0.5 + 0.25), clamp01(v * 0.5 + 0.25)];
  });
  return { raw, uv, flat, eyeL, eyeR, mid };
}

/** A steady stream of numbers, so every build paints the same face. */
const dice = (seed) => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const curve = (pts, t) => {
  const n = pts.length - 1,
    x = Math.min(n - 1e-6, Math.max(0, t * n)),
    i = Math.floor(x),
    u = x - i,
    at = (k) => pts[Math.min(n, Math.max(0, k))];
  const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
  return a.map(
    (_, k) =>
      0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3),
  );
};

/**
 * Four grey pictures of an average face, drawn here in centimetres from the point between the eyes:
 * hair of the brows with the lines of age around them, lips, height (pores and fine lines), and the dark of creases.
 */
export function drawFace(size) {
  const W = FIELD.w * 200,
    H = (FIELD.up + FIELD.down) * 100,
    X = (x) => (((x + W / 2) / W) * size).toFixed(2),
    Y = (y) => (((FIELD.up * 100 - y) / H) * size).toFixed(2),
    px = size / W;
  const both = (f) => f(1) + f(-1);
  const line = (pts, w, a, q = 1) =>
    `<path d="${Array.from({ length: 25 }, (_, i) => {
      const [x, y] = curve(pts, i / 24);
      return `${i ? 'L' : 'M'}${X(q * x)} ${Y(y)}`;
    }).join(
      '',
    )}" fill="none" stroke="#fff" stroke-opacity="${a}" stroke-width="${(w * px).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const area = (pts, a, q = 1) =>
    `<path d="${pts.map(([x, y], i) => `${i ? 'L' : 'M'}${X(q * x)} ${Y(y)}`).join('')}Z" fill="#fff" fill-opacity="${a}"/>`;
  const spot = (x, y, rx, ry, a, q = 1) =>
    `<ellipse cx="${X(q * x)}" cy="${Y(y)}" rx="${(rx * px).toFixed(2)}" ry="${(ry * px).toFixed(2)}" fill="#fff" fill-opacity="${a}"/>`;
  const soft = (r, s) => `<g filter="url(#b${String(r).replace('.', '_')})">${s}</g>`;
  const blurs = [0.02, 0.05, 0.1, 0.2, 0.35, 0.6]
    .map(
      (r) =>
        `<filter id="b${String(r).replace('.', '_')}" x="-20%" y="-20%" width="140%" height="140%" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="${(r * px).toFixed(2)}"/></filter>`,
    )
    .join('')
    .replaceAll('x="-20%" y="-20%" width="140%" height="140%"', `x="0" y="0" width="${size}" height="${size}"`);
  const page = (base, s) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><defs>${blurs}</defs><rect width="100%" height="100%" fill="${base}"/>${s}</svg>`;

  // Brows: single hairs, standing at the nose and lying down towards the temple. Outer hairs are fainter, so a thin brow keeps only the middle.
  const arch = [
      [1.2, 1.55],
      [2.3, 1.86],
      [3.5, 2.06],
      [4.6, 1.82],
      [5.3, 1.42],
    ],
    brow = both((q) => {
      const r = dice(q > 0 ? 11 : 12);
      let s = soft(0.2, line(arch.slice(0, 4), 0.42, 0.3, q));
      for (let i = 0; i < 620; i++) {
        const t = r() ** 0.92,
          [x, y] = curve(arch, t),
          [x2, y2] = curve(arch, Math.min(1, t + 0.03)),
          wide = 0.4 * (1 - 0.8 * t ** 2.2) * (0.55 + 0.45 * smooth(0, 0.18, t)),
          o = r() + r() - 1,
          along = Math.atan2(y2 - y, x2 - x);
        const a = along + lerp(1.05, -0.12, smooth(0, 0.5, t)) + o * -0.55 * smooth(0.2, 0.7, t) + (r() - 0.5) * 0.35,
          l = lerp(0.42, 0.6, smooth(0, 0.4, t)) * (0.7 + 0.5 * r());
        const bx = x - Math.sin(along) * o * wide - Math.cos(a) * l * 0.4,
          by = y + Math.cos(along) * o * wide - Math.sin(a) * l * 0.4;
        s += line(
          [
            [bx, by],
            [bx + Math.cos(a) * l * 0.5, by + Math.sin(a) * l * 0.5 + 0.015],
            [bx + Math.cos(a - 0.18) * l, by + Math.sin(a - 0.18) * l],
          ],
          0.032 + 0.02 * r(),
          (0.95 - 0.55 * Math.abs(o) ** 0.7) * (t < 0.06 ? 0.6 : 1),
          q,
        );
      }
      return s;
    });
  const age = [
    ...[
      [3.5, 0.5],
      [4.35, 0.62],
      [5.25, 0.5],
    ].map(([y, a], i) =>
      soft(
        0.05,
        line(
          [
            [-4.2 + i * 0.4, y - 0.3],
            [-2.2, y + 0.12],
            [-0.6, y - 0.1],
            [0.9, y - 0.04],
            [2.4, y + 0.14],
            [4.1 - i * 0.3, y - 0.28],
          ],
          0.09,
          a,
        ),
      ),
    ),
    both(
      (q) =>
        soft(
          0.05,
          line(
            [
              [4.5, -0.05],
              [5.1, 0.25],
              [5.75, 0.75],
            ],
            0.06,
            0.6,
            q,
          ) +
            line(
              [
                [4.55, -0.25],
                [5.2, -0.28],
                [5.95, -0.12],
              ],
              0.06,
              0.6,
              q,
            ) +
            line(
              [
                [4.45, -0.45],
                [5.05, -0.8],
                [5.6, -1.15],
              ],
              0.06,
              0.5,
              q,
            ) +
            line(
              [
                [1.6, -0.75],
                [2.3, -1.25],
                [3.2, -1.4],
                [4.1, -1.05],
              ],
              0.08,
              0.55,
              q,
            ) +
            line(
              [
                [1.75, -1.2],
                [2.5, -1.75],
                [3.4, -1.85],
              ],
              0.07,
              0.3,
              q,
            ) +
            line(
              [
                [0.42, 1.35],
                [0.5, 1.9],
                [0.42, 2.5],
              ],
              0.07,
              0.55,
              q,
            ),
        ) +
        soft(
          0.1,
          line(
            [
              [1.75, -4.0],
              [2.35, -4.9],
              [2.8, -5.9],
              [2.9, -6.8],
            ],
            0.16,
            0.95,
            q,
          ) +
            line(
              [
                [2.35, -7.0],
                [2.55, -7.8],
                [2.5, -8.6],
              ],
              0.12,
              0.6,
              q,
            ),
        ),
    ),
  ].join('');

  // Lips: the red with its bow, a little uneven at the rim.
  const upper = [
      [-2.06, -6.74],
      [-1.5, -6.32],
      [-0.85, -5.98],
      [-0.36, -5.82],
      [0, -5.93],
      [0.36, -5.82],
      [0.85, -5.98],
      [1.5, -6.32],
      [2.06, -6.74],
    ],
    lower = [
      [2.06, -6.74],
      [1.45, -7.25],
      [0.75, -7.6],
      [0, -7.68],
      [-0.75, -7.6],
      [-1.45, -7.25],
      [-2.06, -6.74],
    ];
  const trace = (p) => Array.from({ length: 41 }, (_, i) => curve(p, i / 40)),
    lips = soft(0.05, area([...trace(upper), ...trace(lower)], 1));

  // Height: pores by noise, the cracks of the lips, the fold of the lid.
  const r = dice(5);
  let fine = '';
  for (let i = 0; i < 15000; i++) {
    const x = (r() - 0.5) * 17,
      y = lerp(6.8, -10.5, r()),
      near = Math.exp(-((Math.abs(x) - 1.6) ** 2) / 5 - (y + 2.6) ** 2 / 6),
      a = 0.12 + 0.3 * near,
      d = 0.02 + 0.018 * r() * (0.5 + near);
    fine += `<circle cx="${X(x)}" cy="${Y(y)}" r="${(d * px).toFixed(2)}" fill="#000" fill-opacity="${a.toFixed(2)}"/>`;
  }
  for (let i = 0; i < 54; i++) {
    const x = (r() - 0.5) * 3.5,
      top = i % 2 === 0,
      k = 1 - Math.abs(x) / 2.06;
    fine += line(
      top
        ? [
            [x, -6.62],
            [x * 1.03 + 0.03, -6.62 + 0.55 * k],
          ]
        : [
            [x, -6.78],
            [x * 1.03 + 0.02, -6.78 - 0.72 * k],
          ],
      0.035,
      0.4,
    ).replace('stroke="#fff"', 'stroke="#000"');
  }
  const height =
    soft(0.02, fine) +
    soft(
      0.05,
      both((q) =>
        line(
          [
            [1.75, 0.1],
            [2.2, 0.55],
            [2.9, 0.78],
            [3.6, 0.6],
            [4.25, 0.05],
          ],
          0.05,
          0.6,
          q,
        ),
      ).replaceAll('stroke="#fff"', 'stroke="#000"'),
    );

  // Creases: where light hardly gets in.
  const dark =
    both(
      (q) =>
        soft(
          0.02,
          line(
            [
              [1.62, -0.14],
              [2.05, 0.18],
              [2.72, 0.38],
              [3.4, 0.26],
              [4.1, -0.12],
            ],
            0.13,
            1,
            q,
          ) +
            line(
              [
                [3.6, 0.17],
                [4.1, -0.12],
                [4.28, -0.12],
              ],
              0.12,
              0.8,
              q,
            ),
        ) +
        soft(
          0.05,
          line(
            [
              [1.75, -0.38],
              [2.4, -0.54],
              [3.2, -0.52],
              [3.95, -0.2],
            ],
            0.07,
            0.42,
            q,
          ) +
            line(
              [
                [1.75, 0.12],
                [2.2, 0.56],
                [2.9, 0.78],
                [3.6, 0.6],
                [4.35, 0.0],
              ],
              0.06,
              0.55,
              q,
            ) +
            spot(0.8, -4.22, 0.42, 0.2, 1, q) +
            line(
              [
                [1.5, -3.4],
                [1.68, -3.9],
                [1.45, -4.45],
              ],
              0.09,
              0.45,
              q,
            ) +
            spot(2.08, -6.76, 0.13, 0.1, 0.7, q),
        ) +
        soft(
          0.2,
          line(
            [
              [1.75, -4.1],
              [2.3, -5.0],
              [2.65, -5.8],
            ],
            0.2,
            0.17,
            q,
          ) +
            line(
              [
                [1.7, -0.8],
                [2.5, -1.15],
                [3.4, -1.1],
              ],
              0.4,
              0.22,
              q,
            ) +
            line(
              [
                [1.5, 0.6],
                [1.35, 0.1],
                [1.3, -0.5],
              ],
              0.35,
              0.2,
              q,
            ),
        ) +
        soft(0.35, spot(2.9, 0.7, 1.2, 0.35, 0.2, q)),
    ) +
    soft(
      0.02,
      line(
        [
          [-2.0, -6.74],
          [-1.0, -6.56],
          [-0.3, -6.6],
          [0, -6.66],
          [0.3, -6.6],
          [1.0, -6.56],
          [2.0, -6.74],
        ],
        0.075,
        0.95,
      ),
    ) +
    soft(
      0.2,
      line(
        [
          [-0.8, -7.95],
          [0, -8.05],
          [0.8, -7.95],
        ],
        0.3,
        0.32,
      ),
    ) +
    soft(
      0.1,
      line(
        [
          [0, -4.8],
          [0, -5.6],
        ],
        0.2,
        0.12,
      ),
    );
  return { sheets: [page('#000', brow + age), page('#000', lips), page('#808080', height), page('#000', dark)] };
}

/** The front of an eye: dark brown iris with its fibres, a soft dark rim, and a white that is never quite white. */
export function drawEye(size) {
  const c = size / 2,
    r = dice(3),
    R = 0.44 * c,
    at = (a, q) => `${(c + Math.cos(a) * q).toFixed(1)} ${(c + Math.sin(a) * q).toFixed(1)}`;
  let fibres = '',
    veins = '';
  for (let i = 0; i < 260; i++) {
    const a = r() * Math.PI * 2,
      o = R * (0.4 + 0.12 * r()),
      q = R * (0.72 + 0.24 * r()),
      l = r();
    fibres += `<path d="M${at(a, o)}L${at(a + (r() - 0.5) * 0.09, q)}" stroke="${l > 0.45 ? '#9a6034' : '#24120a'}" stroke-opacity="${(0.16 + 0.34 * r()).toFixed(2)}" stroke-width="${(size / 260).toFixed(2)}"/>`;
  }
  for (let i = 0; i < 26; i++) {
    const side = i % 2 ? 0 : Math.PI,
      a = side + (r() - 0.5) * 1.1;
    let q = c * 0.98,
      b = a,
      d = `M${at(b, q)}`;
    for (let k = 0; k < 5; k++) {
      q -= c * 0.07;
      b += (r() - 0.5) * 0.12;
      d += `L${at(b, q)}`;
    }
    veins += `<path d="${d}" fill="none" stroke="#b0564a" stroke-opacity="${(0.1 + 0.16 * r()).toFixed(2)}" stroke-width="${(size / 300).toFixed(2)}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><defs>
<radialGradient id="w"><stop offset="0" stop-color="#e6ddd2"/><stop offset=".62" stop-color="#ddd1c5"/><stop offset=".85" stop-color="#c9ada0"/><stop offset="1" stop-color="#a87f72"/></radialGradient>
<radialGradient id="i"><stop offset="0" stop-color="#5d3219"/><stop offset=".45" stop-color="#6b3d20"/><stop offset=".75" stop-color="#4a2814"/><stop offset=".93" stop-color="#1f100a"/><stop offset="1" stop-color="#1f100a" stop-opacity="0"/></radialGradient>
<radialGradient id="p"><stop offset="0" stop-color="#050303"/><stop offset=".86" stop-color="#050303"/><stop offset="1" stop-color="#050303" stop-opacity="0"/></radialGradient>
<linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop offset=".28" stop-color="#1a0d08" stop-opacity=".62"/><stop offset=".47" stop-color="#1a0d08" stop-opacity="0"/></linearGradient></defs>
<rect width="100%" height="100%" fill="#a87f72"/><circle cx="${c}" cy="${c}" r="${c}" fill="url(#w)"/>${veins}<circle cx="${c}" cy="${c}" r="${R}" fill="url(#i)"/>${fibres}<circle cx="${c}" cy="${c}" r="${R * 0.42}" fill="url(#p)"/><rect width="100%" height="100%" fill="url(#l)"/></svg>`;
}
