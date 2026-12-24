import * as THREE from 'three';
import { Kit, blob, mix, placeMaterial, type P3, type PlaceUniforms } from '../kit';

export interface Chicken {
  group: THREE.Group;
  update(t: number): void;
}
const LOOK = { hen: ['#a8673a', '#d9a566', 1], rooster: ['#8d3f2a', '#e0a040', 1.18], chick: ['#e3c26a', '#f2dc9a', 0.36] } as const;

/** Hen, rooster and chicks that scratch about the yard. */
export function chicken(u: PlaceUniforms, kind: keyof typeof LOOK, seed: number): Chicken {
  const [dark, light, size] = LOOK[kind],
    group = new THREE.Group(),
    body = new THREE.Group(),
    neck = new THREE.Group(),
    young = kind === 'chick',
    cock = kind === 'rooster';
  const shape = (r: number, f: (v: THREE.Vector3) => void) => {
    const g = blob(r, 3),
      p = g.attributes.position!,
      v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      f(v);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    return g;
  };
  const feather = (p: THREE.Vector3, n: THREE.Vector3) =>
    mix(dark, light, 0.35 + 0.3 * n.y + 0.22 * Math.sin(p.z * 70 + Math.abs(p.x) * 40));
  const b = new Kit(true);
  // Body: full in front, rising to the tail.
  b.add(
    shape(0.1, (v) => {
      const back = Math.max(0, -v.z / 0.1);
      v.x *= 0.82 - back * 0.22;
      v.y *= 0.92 - back * 0.2;
      v.y += back * back * 0.05;
      v.z *= 1.32;
    }),
    feather,
    { at: [0, 0.2, 0] },
  );
  for (const s of [-1, 1])
    b.add(
      shape(0.07, (v) => {
        v.x *= 0.3;
        v.y *= 0.75;
        v.z *= 1.25;
      }),
      (p) => mix(dark, '#5a3524', 0.4 + 0.3 * Math.sin(p.z * 110)),
      { at: [s * 0.075, 0.205, -0.02], turn: [-10, s * 6, 0] },
    );
  if (!young)
    for (let i = 0; i < 7; i++) {
      const a = (i - 3) * 0.13,
        L = cock ? 0.2 : 0.085,
        rows: P3[][] = [];
      for (let j = 0; j <= 5; j++) {
        const q = j / 5;
        rows.push(
          [-1, 1].map(
            (s) =>
              [
                Math.sin(a) * L * q * 0.7 + s * 0.013 * (1 - q * 0.6),
                0.235 + Math.sin(0.9 + (cock ? q * 0.9 : 0)) * L * q * 1.15 - (cock ? q * q * 0.13 : 0),
                -0.1 - L * q * (cock ? 0.85 : 0.6),
              ] as P3,
          ),
        );
      }
      b.sheet(rows, cock ? (i % 2 ? '#1f3f3a' : '#2f5a4c') : i % 2 ? '#5f3a24' : '#7a4a2c');
    }
  const h = new Kit(true);
  h.add(
    shape(0.045, (v) => {
      v.y *= 1.5;
      v.x *= 0.82 + Math.max(0, -v.y) * 3;
    }),
    feather,
    { at: [0, 0.045, 0.02], turn: [18, 0, 0] },
  );
  h.ball(young ? 0.045 : 0.034, light, { at: [0, 0.115, 0.045] });
  h.add(new THREE.ConeGeometry(0.012, 0.04, 6), '#d99a3a', { at: [0, 0.108, 0.092], turn: [96, 0, 0] });
  for (const s of [-1, 1]) h.ball(0.0065, '#1c1310', { at: [s * 0.03, 0.122, 0.06] });
  if (!young) {
    for (let i = 0; i < 4; i++)
      h.ball(cock ? 0.016 : 0.01, '#c23a30', {
        at: [0, 0.152 + (cock ? 0.012 : 0) - Math.abs(i - 1.4) * 0.006, 0.07 - i * 0.017],
        scale: [0.4, 1.2, 1],
      });
    h.ball(0.013, '#c23a30', { at: [0, 0.082, 0.078], scale: [0.6, 1.4, 0.6] });
  }
  const l = new Kit(true);
  for (const s of [-1, 1]) {
    l.rod([s * 0.035, 0.14, 0], [s * 0.035, 0.008, 0.01], 0.006, '#c99a44');
    for (const a of [-0.5, 0, 0.5])
      l.rod([s * 0.035, 0.008, 0.01], [s * 0.035 + Math.sin(a) * 0.045, 0.004, 0.01 + Math.cos(a) * 0.045], 0.0045, '#c99a44');
  }
  const mat = placeMaterial(u, { side: THREE.DoubleSide, grain: 0.04 }),
    add = (g: THREE.Group, k: Kit) => {
      const m = new THREE.Mesh(k.merge(), mat);
      m.castShadow = m.receiveShadow = true;
      m.frustumCulled = false;
      g.add(m);
    };
  add(body, b);
  add(neck, h);
  add(group, l);
  neck.position.set(0, 0.235, 0.095);
  body.add(neck);
  group.add(body);
  group.scale.setScalar(size);
  let base: { x: number; z: number; a: number } | null = null;
  return {
    group,
    update(t) {
      base ??= { x: group.position.x, z: group.position.z, a: group.rotation.y };
      const q = t * (young ? 1.5 : 0.8) + seed * 2.7,
        down = Math.max(0, Math.sin(q)) ** 0.6,
        peck = down * (0.86 + 0.14 * Math.sin(t * 17 + seed));
      body.position.y = 0.012 * Math.sin(t * 2 + seed) * (1 - down);
      body.position.z = -0.03 * peck;
      body.rotation.x = 0.42 * peck;
      neck.rotation.set(1.5 * peck, (1 - down) * 0.5 * Math.sin(t * 0.7 + seed), 0);
      // Little steps between one spot and the next.
      const w = (young ? 0.16 : 0.12) * Math.sin(t * 0.21 + seed * 3),
        v = Math.cos(t * 0.17 + seed);
      group.position.set(base.x + w, group.position.y, base.z + 0.1 * v);
      group.rotation.y = base.a + 0.7 * Math.sin(t * 0.19 + seed * 5);
    },
  };
}
