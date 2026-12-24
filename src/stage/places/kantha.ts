import * as THREE from 'three';
import { placeMaterial, smooth, type P3, type PlaceUniforms } from '../kit';

const NX = 40,
  NZ = 28,
  SEG = 26,
  SIDES = 5;
/** Where the lap is, how high, and where the knees end. */
const TOP = 0.612,
  Z0 = 0.13,
  KNEE = 0.47,
  LONG = 0.5,
  HALF = 0.46,
  WHOLE = 0.94;
/** How far beside her the other lap is, over which the cloth can be opened. */
const OTHER = 0.62;

export interface Tug {
  mark: string;
  at: [number, number];
  to: P3;
}
export interface Kantha {
  group: THREE.Group;
  /** `pulls`: 0..1 for each thread. `lift`: held up between two hands. `open`: unfolded over two laps. */
  update(t: number, pulls: number[], lift: number, open: number, lit: number): void;
}

/**
 * A small stitched quilt on the lap. A thread that is pulled gathers the cloth around it;
 * let go, the cloth lies flat again. Nothing tears: what was stitched stays.
 */
export function kantha(u: PlaceUniforms, tugs: Tug[]): Kantha {
  const group = new THREE.Group(),
    geo = new THREE.PlaneGeometry(1, 1, NX, NZ);
  const pos = geo.attributes.position as THREE.BufferAttribute,
    uv = geo.attributes.uv as THREE.BufferAttribute;
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(pos.count * 3).fill(1), 3));
  geo.setAttribute('grain', new THREE.BufferAttribute(new Float32Array(pos.count * 4), 4));
  const cloth = new THREE.Mesh(geo, placeMaterial(u, { map: stitched(), grain: 0, roughness: 0.95, side: THREE.DoubleSide }));
  cloth.castShadow = cloth.receiveShadow = true;
  cloth.frustumCulled = false;
  group.add(cloth);

  const red = placeMaterial(u, { grain: 0, roughness: 0.6, emissive: new THREE.Color('#5a0f0b') });
  const lines = tugs.map(() => {
    const m = new THREE.Mesh(tube(), red);
    m.castShadow = true;
    m.frustumCulled = false;
    group.add(m);
    return m;
  });

  const side = (d: number) => 0.24 * smooth(0.17, 0.33, d);
  const height = (x: number, z: number, open: number) => {
    let drop = side(Math.abs(x));
    if (open > 0.01) {
      drop = Math.min(drop, side(Math.abs(x - OTHER)) + (1 - open));
      if (x > 0 && x < OTHER) drop = Math.min(drop, 0.06 * Math.sin((Math.PI * x) / OTHER) + (1 - open));
    }
    const over = Math.max(0, z - KNEE);
    return TOP - drop - over * 0.9 + 0.007 * (Math.exp(-(((x - 0.09) / 0.05) ** 2)) + Math.exp(-(((x + 0.09) / 0.05) ** 2)));
  };
  let last = '';
  return {
    group,
    update(t, pulls, lift, open, lit) {
      red.emissiveIntensity = 0.6 + 1.6 * lit;
      const key = [...pulls, lift, open].map((x) => x.toFixed(3)).join();
      if (key !== last) {
        last = key;
        const w = HALF + (WHOLE - HALF) * open,
          cx = (OTHER / 2) * open;
        for (let j = 0, n = 0; j <= NZ; j++)
          for (let i = 0; i <= NX; i++, n++) {
            const q = i / NX - 0.5,
              z0 = Z0 + (j / NZ) * LONG;
            let x = cx + q * w,
              z = z0;
            let y = height(x, z, open) + 0.0035 * Math.sin(x * 37 + z * 11) + 0.0025 * Math.sin(z * 43 - x * 9);
            y += lift * 0.125 * Math.exp(-((x / 0.1) ** 2) - ((z - 0.285) / 0.09) ** 2);
            for (let p = 0; p < tugs.length; p++) {
              const a = pulls[p]!;
              if (a < 0.004) continue;
              const dx = x - tugs[p]!.at[0],
                dz = z - tugs[p]!.at[1],
                d = Math.hypot(dx, dz),
                f = 0.5 * a * Math.exp(-((d / 0.1) ** 2));
              y +=
                a *
                (0.05 * Math.exp(-((d / 0.036) ** 2)) +
                  0.013 * Math.sin(Math.atan2(dz, dx) * 8 + p) * Math.exp(-((d / 0.1) ** 2)) * smooth(0.005, 0.035, d));
              x -= dx * f;
              z -= dz * f;
            }
            // Past the knees it hangs down instead of running on.
            if (z > KNEE) z = KNEE + 0.05 * (1 - Math.exp(-(z - KNEE) / 0.05));
            pos.setXYZ(n, x, y, z);
            // Folded in half when it lies on one lap: only the middle shows.
            uv.setXY(n, 0.5 + q * (w / WHOLE), 1 - j / NZ);
          }
        pos.needsUpdate = uv.needsUpdate = true;
        geo.computeVertexNormals();
      }
      lines.forEach((m, p) => {
        const a = pulls[p]!;
        m.visible = a > 0.02;
        if (!m.visible) return;
        const { at, to } = tugs[p]!,
          y = height(at[0], at[1], open) + 0.05 * a;
        // Let go, the far end comes home and the thread lies down.
        run(
          m.geometry,
          [at[0], y, at[1]],
          [at[0] + (to[0] - at[0]) * a, y + (to[1] - y) * a, at[1] + (to[2] - at[1]) * a],
          0.16 * (1 - a) + 0.012,
          0.0035 * a * Math.sin(t * 9 + p * 2),
        );
      });
    },
  };
}

function tube() {
  const g = new THREE.BufferGeometry(),
    n = (SEG + 1) * SIDES,
    idx: number[] = [];
  for (const [name, size] of [
    ['position', 3],
    ['normal', 3],
    ['color', 3],
    ['grain', 4],
  ] as const)
    g.setAttribute(name, new THREE.BufferAttribute(new Float32Array(n * size), size));
  const c = new THREE.Color('#d0392d'),
    col = g.attributes.color as THREE.BufferAttribute;
  for (let i = 0; i < n; i++) col.setXYZ(i, c.r, c.g, c.b);
  for (let i = 0; i < SEG; i++)
    for (let j = 0; j < SIDES; j++) {
      const a = i * SIDES + j,
        b = i * SIDES + ((j + 1) % SIDES);
      idx.push(a, b, a + SIDES, b, b + SIDES, a + SIDES);
    }
  g.setIndex(idx);
  return g;
}
const P = new THREE.Vector3(),
  Q = new THREE.Vector3(),
  T = new THREE.Vector3(),
  A = new THREE.Vector3(),
  B = new THREE.Vector3(),
  UP = new THREE.Vector3(0, 1, 0);
/** Lays the thread from one point to the other, with some slack and a small tremble in the middle. */
function run(g: THREE.BufferGeometry, from: P3, to: P3, sag: number, shake: number) {
  const pos = g.attributes.position as THREE.BufferAttribute,
    nor = g.attributes.normal as THREE.BufferAttribute;
  const at = (s: number, out: THREE.Vector3) =>
    out.set(
      from[0] + (to[0] - from[0]) * s,
      from[1] + (to[1] - from[1]) * s + (shake - sag) * 4 * s * (1 - s),
      from[2] + (to[2] - from[2]) * s,
    );
  for (let i = 0; i <= SEG; i++) {
    const s = i / SEG;
    at(s, P);
    at(Math.min(1, s + 0.01), Q);
    at(Math.max(0, s - 0.01), T);
    T.subVectors(Q, T).normalize();
    A.crossVectors(T, UP);
    if (A.lengthSq() < 1e-6) A.set(1, 0, 0);
    A.normalize();
    B.crossVectors(A, T);
    for (let j = 0; j < SIDES; j++) {
      const w = (j / SIDES) * Math.PI * 2,
        c = Math.cos(w),
        d = Math.sin(w),
        n = i * SIDES + j;
      const nx = A.x * c + B.x * d,
        ny = A.y * c + B.y * d,
        nz = A.z * c + B.z * d;
      nor.setXYZ(n, nx, ny, nz);
      pos.setXYZ(n, P.x + nx * 0.0032, P.y + ny * 0.0032, P.z + nz * 0.0032);
    }
  }
  pos.needsUpdate = nor.needsUpdate = true;
}

/** The stitched picture: a lotus in the middle, birds and fish around it, rows of small stitches, a red border. */
function stitched() {
  const W = 1200,
    H = 640,
    c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f1e8d3';
  g.fillRect(0, 0, W, H);
  // Old saree cloth shows faintly through the layers.
  g.fillStyle = 'rgba(196,120,110,.10)';
  for (let x = 0; x < W; x += 150) g.fillRect(x, 0, 60, H);
  const stitch = (color: string, width: number, dash: [number, number]) => {
    g.strokeStyle = color;
    g.lineWidth = width;
    g.setLineDash(dash);
    g.lineCap = 'round';
  };
  stitch('rgba(150,128,96,.5)', 2.2, [9, 8]);
  for (let y = 14; y < H; y += 13) {
    g.lineDashOffset = (y * 7) % 17;
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(W, y);
    g.stroke();
  }
  g.lineDashOffset = 0;
  const petal = (r0: number, r1: number, wide: number, n: number, fill: string, line: string, turn = 0) => {
    for (let i = 0; i < n; i++) {
      g.save();
      g.rotate((i / n) * Math.PI * 2 + turn);
      g.beginPath();
      g.moveTo(0, -r0);
      g.quadraticCurveTo(wide, -(r0 + r1) / 2, 0, -r1);
      g.quadraticCurveTo(-wide, -(r0 + r1) / 2, 0, -r0);
      g.fillStyle = fill;
      g.globalAlpha = 0.75;
      g.fill();
      g.globalAlpha = 1;
      stitch(line, 3.4, [8, 6]);
      g.stroke();
      g.restore();
    }
  };
  g.save();
  g.translate(W / 2, H / 2);
  petal(70, 168, 46, 12, '#d9776a', '#a8322b');
  petal(30, 112, 34, 8, '#eab06a', '#b8602c', 0.39);
  g.fillStyle = '#c94a3d';
  g.beginPath();
  g.arc(0, 0, 30, 0, 7);
  g.fill();
  stitch('#f4e3b8', 3, [5, 5]);
  for (const q of [10, 20]) {
    g.beginPath();
    g.arc(0, 0, q, 0, 7);
    g.stroke();
  }
  stitch('#2f6f6a', 4, [10, 7]);
  g.beginPath();
  g.arc(0, 0, 190, 0, 7);
  g.stroke();
  g.restore();
  const bird = (x: number, y: number, s: number, body: string) => {
    g.save();
    g.translate(x, y);
    g.scale(s, Math.abs(s));
    g.fillStyle = body;
    g.beginPath();
    g.moveTo(-46, 6);
    g.quadraticCurveTo(-10, -34, 26, -16);
    g.quadraticCurveTo(44, -34, 56, -18);
    g.lineTo(70, -12);
    g.lineTo(55, -8);
    g.quadraticCurveTo(44, 26, -4, 22);
    g.lineTo(-62, 30);
    g.closePath();
    g.globalAlpha = 0.8;
    g.fill();
    g.globalAlpha = 1;
    stitch('#33413f', 3, [7, 5]);
    g.stroke();
    g.beginPath();
    g.moveTo(-22, 0);
    g.quadraticCurveTo(4, 16, 26, -2);
    g.stroke();
    g.setLineDash([]);
    g.fillStyle = '#2b2f2c';
    g.beginPath();
    g.arc(50, -18, 3.4, 0, 7);
    g.fill();
    g.restore();
  };
  bird(W / 2 - 235, 190, 1, '#3f8a86');
  bird(W / 2 + 235, 190, -1, '#3f8a86');
  bird(150, 330, 1, '#c97a3e');
  bird(W - 150, 330, -1, '#c97a3e');
  const fish = (x: number, y: number, s: number) => {
    g.save();
    g.translate(x, y);
    g.scale(s, 1);
    g.fillStyle = '#5c7fae';
    g.beginPath();
    g.ellipse(0, 0, 46, 19, 0, 0, 7);
    g.moveTo(-42, 0);
    g.lineTo(-72, -20);
    g.lineTo(-66, 0);
    g.lineTo(-72, 20);
    g.closePath();
    g.globalAlpha = 0.75;
    g.fill();
    g.globalAlpha = 1;
    stitch('#31486b', 3, [6, 5]);
    g.stroke();
    for (const q of [-16, 0, 16]) {
      g.beginPath();
      g.arc(q - 8, 0, 14, -1.1, 1.1);
      g.stroke();
    }
    g.restore();
  };
  fish(W / 2 - 235, 456, 1);
  fish(W / 2 + 235, 456, -1);
  for (const [x, y] of [
    [90, 150],
    [90, 500],
    [W - 90, 150],
    [W - 90, 500],
    [W / 2 - 320, 320],
    [W / 2 + 320, 320],
  ] as const) {
    g.save();
    g.translate(x, y);
    g.scale(0.28, 0.28);
    petal(20, 110, 40, 8, '#d9a441', '#a8322b');
    g.restore();
  }
  // Border: a red band with a running vine.
  g.setLineDash([]);
  g.strokeStyle = '#b23a30';
  g.lineWidth = 26;
  g.strokeRect(13, 13, W - 26, H - 26);
  stitch('#f3dfae', 4, [10, 8]);
  g.strokeRect(13, 13, W - 26, H - 26);
  stitch('#2f6f6a', 4, [9, 7]);
  g.strokeRect(38, 38, W - 76, H - 76);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
