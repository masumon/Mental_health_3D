import * as THREE from 'three';
import type { Kit, P3 } from '../kit';

type Paint = (p: THREE.Vector3) => THREE.Color;
/** A wall seen from inside the room. `foot` is the middle of its lower edge, `turn` the way it faces in degrees (0 = +z). */
export interface Wall {
  foot: P3;
  turn: number;
  w: number;
  h: number;
}
/** An opening in it: from and to along the wall, then its lower and upper edge. */
export type Gap = [number, number, number, number];

/** A point on a wall, `out` metres into the room. */
export const on = ({ foot, turn }: Wall, x: number, y: number, out = 0): P3 => {
  const a = turn * THREE.MathUtils.DEG2RAD;
  return [foot[0] + x * Math.cos(a) + out * Math.sin(a), foot[1] + y, foot[2] - x * Math.sin(a) + out * Math.cos(a)];
};

/** One wall, whole or with one opening, as up to four pieces with enough points to be painted. */
export function wall(k: Kit, paint: Paint, w: Wall, gap?: Gap) {
  const piece = (x0: number, x1: number, y0: number, y1: number) => {
    if (x1 - x0 < 0.005 || y1 - y0 < 0.005) return;
    k.add(
      new THREE.PlaneGeometry(x1 - x0, y1 - y0, Math.max(2, Math.round((x1 - x0) * 14)), Math.max(2, Math.round((y1 - y0) * 16))),
      paint,
      { at: on(w, (x0 + x1) / 2, (y0 + y1) / 2), turn: [0, w.turn, 0] },
    );
  };
  const a = -w.w / 2,
    b = w.w / 2;
  if (!gap) return piece(a, b, 0, w.h);
  const [x0, x1, y0, y1] = gap;
  piece(a, x0, 0, w.h);
  piece(x1, b, 0, w.h);
  piece(x0, x1, 0, y0);
  piece(x0, x1, y1, w.h);
}

/** Frame around an opening, with upright bars if asked. */
export function frame(k: Kit, colour: string, w: Wall, [x0, x1, y0, y1]: Gap, bars = 0, iron = '#6f7674') {
  const xm = (x0 + x1) / 2,
    ym = (y0 + y1) / 2,
    turn: P3 = [0, w.turn, 0];
  for (const x of [x0, x1]) k.box([0.05, y1 - y0 + 0.05, 0.08], colour, { at: on(w, x, ym), turn });
  for (const y of y0 > 0.05 ? [y0, y1] : [y1]) k.box([x1 - x0 + 0.06, 0.05, 0.09], colour, { at: on(w, xm, y), turn });
  for (let i = 1; i <= bars; i++) {
    const x = x0 + (i * (x1 - x0)) / (bars + 1);
    k.rod(on(w, x, y0), on(w, x, y1), 0.007, iron);
  }
}

let round: THREE.CanvasTexture | null = null;
/** A soft round light that adds itself to what is behind it. No lamp is spent on it. */
export function halo(color: string, size: number, at: P3) {
  if (!round) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d')!,
      q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    q.addColorStop(0, 'rgba(255,255,255,1)');
    q.addColorStop(0.4, 'rgba(255,255,255,.35)');
    q.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = q;
    g.fillRect(0, 0, 64, 64);
    round = new THREE.CanvasTexture(c);
  }
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: round, color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  s.position.set(...at);
  s.scale.setScalar(size);
  return s;
}

/** A small picture drawn on a canvas, for a card, a poster or a screen. */
export function drawn(w: number, h: number, paint: (g: CanvasRenderingContext2D, w: number, h: number) => void, px = 256) {
  const c = document.createElement('canvas');
  c.width = px;
  c.height = Math.round((px * h) / w);
  paint(c.getContext('2d')!, c.width, c.height);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide }));
}
