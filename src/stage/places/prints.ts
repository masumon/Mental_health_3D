import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { placeMaterial, type P3, type PlaceUniforms } from '../kit';

type Draw = (g: CanvasRenderingContext2D, w: number, h: number) => void;
/** One printed thing on a wall: its size in metres, where its middle is, how it is turned, and what is on it. */
export interface Print {
  size: [number, number];
  at: P3;
  turn?: number;
  draw: Draw;
}

const FONT = '"Noto Sans Bengali Variable", "Noto Sans Bengali", sans-serif',
  DIGITS = '০১২৩৪৫৬৭৮৯';
const bn = (n: number) => String(n).replace(/\d/g, (d) => DIGITS[+d]!);
const text = (g: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, ink: string, room = Infinity) => {
  g.fillStyle = ink;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  do {
    g.font = `600 ${size}px ${FONT}`;
    size *= 0.94;
  } while (g.measureText(s).width > room);
  g.fillText(s, x, y);
};

/** All the prints of one room on one sheet and in one mesh, lit like the wall they hang on: one draw call, one texture. */
export function prints(list: Print[], u: PlaceUniforms, perMetre = 420): THREE.Mesh {
  const W = 1024,
    gap = 4,
    put: [number, number, number, number][] = [];
  let x = 0,
    y = 0,
    row = 0;
  for (const {
    size: [w, h],
  } of list) {
    const a = Math.round(w * perMetre),
      b = Math.round(h * perMetre);
    if (x + a > W) {
      x = 0;
      y += row + gap;
      row = 0;
    }
    put.push([x, y, a, b]);
    x += a + gap;
    row = Math.max(row, b);
  }
  const c = document.createElement('canvas'),
    H = y + row;
  c.width = W;
  c.height = H;
  const g = c.getContext('2d')!,
    parts = list.map((p, i) => {
      const [px, py, a, b] = put[i]!;
      g.save();
      g.translate(px, py);
      g.beginPath();
      g.rect(0, 0, a, b);
      g.clip();
      p.draw(g, a, b);
      g.restore();
      const geo = new THREE.PlaneGeometry(...p.size),
        uv = geo.attributes.uv!;
      for (let j = 0; j < 4; j++) uv.setXY(j, (px + uv.getX(j) * a) / W, 1 - (py + (1 - uv.getY(j)) * b) / H);
      geo.rotateY(((p.turn ?? 0) * Math.PI) / 180).translate(...p.at);
      geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(12).fill(1), 3));
      geo.setAttribute('grain', new THREE.BufferAttribute(new Float32Array(16), 4));
      return geo;
    });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  const mesh = new THREE.Mesh(mergeGeometries(parts)!, placeMaterial(u, { map: t, grain: 0 }));
  parts.forEach((p) => p.dispose());
  mesh.receiveShadow = true;
  return mesh;
}

/** A river, a boat and a low sun, as on the calendars that shops give away. */
const river: Draw = (g, w, h) => {
  const s = g.createLinearGradient(0, 0, 0, h);
  s.addColorStop(0, '#8fc0cf');
  s.addColorStop(0.5, '#f4d9a6');
  s.addColorStop(0.52, '#7fae9f');
  s.addColorStop(1, '#4f8c8a');
  g.fillStyle = s;
  g.fillRect(0, 0, w, h);
  g.fillStyle = '#f0a558';
  g.beginPath();
  g.arc(w * 0.72, h * 0.4, h * 0.09, 0, 7);
  g.fill();
  g.fillStyle = '#4b7f4a';
  for (let i = 0; i < 14; i++) {
    g.beginPath();
    g.arc((i / 13) * w, h * 0.53, h * (0.05 + 0.035 * Math.abs(Math.sin(i * 2.3))), Math.PI, 0);
    g.fill();
  }
  g.fillStyle = '#5a3a26';
  g.beginPath();
  g.moveTo(w * 0.2, h * 0.7);
  g.quadraticCurveTo(w * 0.42, h * 0.86, w * 0.66, h * 0.68);
  g.quadraticCurveTo(w * 0.42, h * 0.76, w * 0.2, h * 0.7);
  g.fill();
  g.fillStyle = '#c4633f';
  g.beginPath();
  g.moveTo(w * 0.42, h * 0.72);
  g.lineTo(w * 0.43, h * 0.36);
  g.quadraticCurveTo(w * 0.62, h * 0.5, w * 0.56, h * 0.7);
  g.fill();
};

/** A wall calendar: a picture above, the days of a month below, Fridays in red. No month or year, so it is never out of date. */
export const calendar: Draw = (g, w, h) => {
  g.fillStyle = '#f6f1e4';
  g.fillRect(0, 0, w, h);
  g.save();
  g.translate(w * 0.05, h * 0.05);
  g.beginPath();
  g.rect(0, 0, w * 0.9, h * 0.45);
  g.clip();
  river(g, w * 0.9, h * 0.45);
  g.restore();
  g.fillStyle = '#6d5138';
  g.fillRect(0, 0, w, h * 0.018);
  ['শ', 'র', 'সো', 'ম', 'বু', 'বৃ', 'শু'].forEach((d, i) =>
    text(g, d, w * (0.11 + i * 0.13), h * 0.56, h * 0.045, i === 6 ? '#b5432f' : '#33595f'),
  );
  for (let d = 1; d <= 30; d++) {
    const i = d + 1,
      col = i % 7;
    text(g, bn(d), w * (0.11 + col * 0.13), h * (0.635 + Math.floor(i / 7) * 0.077), h * 0.05, col === 6 ? '#b5432f' : '#3b3f42');
  }
};

/** A health poster in pictures: an older hand holding a younger one, under a sun, and a few friendly words. */
export const care =
  (words: string, ground = '#e3efe4', ink = '#2f6b62'): Draw =>
  (g, w, h) => {
    g.fillStyle = ground;
    g.fillRect(0, 0, w, h);
    g.fillStyle = ink;
    g.fillRect(0, 0, w, h * 0.16);
    g.fillRect(0, h * 0.965, w, h * 0.035);
    text(g, words, w / 2, h * 0.085, h * 0.085, '#fbf6e8', w * 0.9);
    g.fillStyle = '#f3c877';
    g.beginPath();
    g.arc(w * 0.5, h * 0.47, w * 0.31, 0, 7);
    g.fill();
    const person = (x: number, y: number, s: number, cloth: string, hair: string, skin: string, scarf?: string) => {
      g.fillStyle = cloth;
      g.beginPath();
      g.moveTo(x - s * 1.15, h * 0.9);
      g.quadraticCurveTo(x - s * 1.2, y + s * 0.95, x, y + s * 0.9);
      g.quadraticCurveTo(x + s * 1.2, y + s * 0.95, x + s * 1.15, h * 0.9);
      g.fill();
      g.fillStyle = scarf ?? hair;
      g.beginPath();
      g.arc(x, y - s * 0.08, s * (scarf ? 0.78 : 0.66), 0, 7);
      g.fill();
      g.fillStyle = skin;
      g.beginPath();
      g.ellipse(x, y + s * 0.08, s * 0.5, s * 0.6, 0, 0, 7);
      g.fill();
      g.strokeStyle = '#4a2e22';
      g.lineWidth = s * 0.06;
      g.beginPath();
      g.arc(x, y + s * 0.2, s * 0.2, 0.3, Math.PI - 0.3);
      g.stroke();
      g.fillStyle = '#3a241b';
      for (const e of [-0.18, 0.18]) {
        g.beginPath();
        g.arc(x + e * s, y + s * 0.0, s * 0.05, 0, 7);
        g.fill();
      }
    };
    person(w * 0.35, h * 0.44, w * 0.17, '#b5533f', '#2a1d18', '#a8714f', '#d98a4c');
    person(w * 0.64, h * 0.4, w * 0.18, '#3f7f8c', '#2a1d18', '#95603f');
    person(w * 0.5, h * 0.62, w * 0.125, '#e0b04a', '#2a1d18', '#a8714f');
  };

/** A strip for measuring height, in centimetres, from `from` to `to`. */
export const height =
  (from: number, to: number): Draw =>
  (g, w, h) => {
    g.fillStyle = '#f4ecd2';
    g.fillRect(0, 0, w, h);
    for (let c = Math.ceil(from); c <= to; c++) {
      const y = h * (1 - (c - from) / (to - from)),
        ten = c % 10 === 0;
      g.fillStyle = ten ? '#b5533f' : '#5d6a6c';
      g.fillRect(0, y - 1, w * (ten ? 0.55 : c % 5 === 0 ? 0.38 : 0.22), ten ? 3 : 1.5);
      if (ten) text(g, bn(c), w * 0.74, y, w * 0.3, '#33595f');
    }
  };
