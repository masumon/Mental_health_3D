import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { FormId, Tier } from './types';

/**
 * Organs drawn in code, because the anatomy files hold no lungs, bowel, striatum or arm bones yet.
 * Each sits inside the real bones and vessels of BodyParts3D and is an honest simplification of shape.
 * As soon as a model file holds a node of the same name, the engine uses that and this file is not asked.
 * How to put real meshes in: docs/body-scene.md.
 */
type P3 = readonly [number, number, number];
const v = (p: P3) => new THREE.Vector3(...p);
const mirror = (ps: readonly P3[]): P3[] => ps.map(([x, y, z]) => [-x, y, z]);
const mix = THREE.MathUtils.lerp;
const step = THREE.MathUtils.smoothstep;

/** The baked shade that the model files carry in the red of their vertex colour. */
function shaded(g: THREE.BufferGeometry, shade: (p: THREE.Vector3, i: number) => number = () => 1) {
  const pos = g.getAttribute('position'), color = new Float32Array(pos.count * 4).fill(1), p = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) color[i * 4] = THREE.MathUtils.clamp(shade(p.fromBufferAttribute(pos, i), i), 0, 1);
  g.setAttribute('color', new THREE.BufferAttribute(color, 4));
  return g;
}
/** A closed skin without a seam, whose points are then moved by hand. */
function ball(across: number, down: number, place: (dir: THREE.Vector3) => THREE.Vector3) {
  const raw = new THREE.SphereGeometry(1, across, down);
  raw.deleteAttribute('uv'); raw.deleteAttribute('normal');
  const g = mergeVertices(raw, 1e-4), pos = g.getAttribute('position'), d = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) { const p = place(d.fromBufferAttribute(pos, i).normalize()); pos.setXYZ(i, p.x, p.y, p.z); }
  g.computeVertexNormals();
  return g;
}
const egg = (c: P3, r: P3, across = 18, down = 12) => shaded(ball(across, down, (d) => new THREE.Vector3(c[0] + d.x * r[0], c[1] + d.y * r[1], c[2] + d.z * r[2])), (p) => mix(0.62, 1, step(p.y, c[1] - r[1], c[1] + r[1] * 0.4)));
/** A tube whose thickness changes along its way. Ends are closed by drawing the last rings in. */
function tube(points: readonly P3[], rings: number, sides: number, radius: (t: number) => number, shade?: (t: number, around: number) => number) {
  const curve = new THREE.CatmullRomCurve3(points.map(v), false, 'centripetal');
  const { normals, binormals } = curve.computeFrenetFrames(rings, false);
  const pos: number[] = [], nor: number[] = [], col: number[] = [], index: number[] = [], c = new THREE.Vector3(), n = new THREE.Vector3();
  for (let i = 0; i <= rings; i++) {
    const t = i / rings, r = radius(t) * Math.sqrt(Math.min(1, Math.min(t, 1 - t) * rings / 3 + 0.02));
    curve.getPointAt(t, c);
    for (let j = 0; j < sides; j++) {
      const a = (j / sides) * Math.PI * 2;
      n.copy(normals[i]!).multiplyScalar(Math.cos(a)).addScaledVector(binormals[i]!, Math.sin(a)).normalize();
      pos.push(c.x + n.x * r, c.y + n.y * r, c.z + n.z * r); nor.push(n.x, n.y, n.z);
      col.push(shade ? shade(t, a) : 1, 1, 1, 1);
      if (i < rings) { const k = i * sides + j, m = i * sides + ((j + 1) % sides); index.push(k, m, k + sides, m, m + sides, k + sides); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
  g.setIndex(index);
  return g;
}

/** Two lungs that fill the ribcage: a narrow top above the collar bone, a hollow base on the diaphragm, room for the heart on the left. */
function lungs(fine: boolean) {
  const one = (side: 1 | -1) => {
    const g = ball(fine ? 56 : 32, fine ? 44 : 24, (d) => {
      const t = (d.y + 1) / 2, r = Math.hypot(d.x, d.z), full = r ** mix(0.42, 0.95, t);
      const nx = (d.x / (r || 1)) * side, nz = d.z / (r || 1);
      // Outside follows the ribs, inside is nearly flat against the heart and windpipe.
      let x = 0.067 + nx * full * mix(0.052, 0.03, t ** 1.6) * (nx < 0 ? 0.74 : 1) - 0.018 * t * t;
      let y = 1.314 + d.y * 0.112;
      const z = 0.004 + nz * full * mix(0.078, 0.034, t ** 1.5) - 0.022 * t;
      // The dome of the diaphragm pushes the base up; the outer rim hangs lower, behind most of all.
      y += (1 - step(t, 0, 0.34)) * (0.034 * (1 - full) - 0.016 * full * Math.max(0, nx) - 0.012 * full * Math.max(0, -nz));
      const heart = side > 0 ? step(-nx, -0.15, 0.75) * step(nz, -0.35, 0.6) * step(t, 0.02, 0.2) * (1 - step(t, 0.5, 0.72)) : 0.35 * step(-nx, 0.2, 0.9) * (1 - step(t, 0.4, 0.7));
      x += 0.021 * heart;
      return new THREE.Vector3(side * x, y, z);
    });
    // The lines between the lobes: one slanting on both sides, one level on the right.
    return shaded(g, (p) => {
      const slant = Math.abs(p.y - (1.318 - 0.62 * p.z)), level = side < 0 && p.z > 0.005 ? Math.abs(p.y - 1.322) : 1;
      return mix(0.5, 1, step(Math.min(slant, level), 0.0008, 0.005)) * mix(0.72, 1, step(Math.abs(p.x), 0.022, 0.05));
    });
  };
  return [one(1), one(-1)];
}
/** Small bowel folded in rows, with the large bowel around it like a frame. */
function bowel(fine: boolean) {
  const small: P3[] = [];
  for (let i = 0; i <= 96; i++) {
    const t = i / 96, a = t * Math.PI * 2;
    small.push([0.004 + 0.063 * Math.sin(a * 4.5) * mix(1, 0.8, t), 1.1 - 0.152 * t + 0.006 * Math.cos(a * 9), 0.05 + 0.017 * Math.sin(a * 7.3 + 1)]);
  }
  const large: P3[] = [[-0.092, 0.955, 0.018], [-0.1, 1.02, 0.014], [-0.098, 1.086, 0.012], [-0.082, 1.112, 0.038], [-0.036, 1.1, 0.07], [0.012, 1.094, 0.078], [0.06, 1.116, 0.058], [0.094, 1.134, 0.012], [0.1, 1.08, -0.004], [0.099, 1.01, 0], [0.088, 0.952, 0.02], [0.05, 0.93, 0.03], [0.018, 0.938, 0.002], [0.002, 0.915, -0.032]];
  const beads = (t: number) => Math.abs(Math.sin(t * Math.PI * 30));
  return [
    tube(small, fine ? 420 : 210, fine ? 12 : 7, (t) => 0.0098 + 0.0008 * Math.sin(t * 260), (_t, a) => mix(0.66, 1, (Math.sin(a) + 1) / 2)),
    tube(large, fine ? 240 : 120, fine ? 16 : 9, (t) => mix(0.0195, 0.0135, t) * (0.84 + 0.2 * beads(t)), (t) => 0.55 + 0.45 * beads(t)),
  ];
}
/** Caudate, putamen and the small accumbens under them: the deep parts for movement, habit and wanting. */
function striatum(fine: boolean) {
  const tail: P3[] = [[0.0115, 1.629, 0.02], [0.0135, 1.641, 0.011], [0.0165, 1.6485, -0.005], [0.022, 1.6475, -0.02], [0.029, 1.639, -0.032], [0.033, 1.627, -0.032], [0.0335, 1.619, -0.02]];
  const half = (s: 1 | -1) => [
    tube(s > 0 ? tail : mirror(tail), fine ? 48 : 26, fine ? 12 : 8, (t) => mix(0.0056, 0.0014, step(t, 0.08, 0.8)), (_t, a) => mix(0.72, 1, (Math.cos(a) + 1) / 2)),
    egg([s * 0.0255, 1.6345, -0.002], [0.0048, 0.0098, 0.0178]),
    egg([s * 0.0108, 1.6225, 0.0158], [0.0043, 0.0037, 0.0056]),
  ];
  return [...half(1), ...half(-1)];
}
/** Upper arm, radius and ulna, hanging from the real shoulder. */
function armBones(fine: boolean) {
  const shaft = (a: P3, mid: P3, b: P3, thin: number, top: number, foot: number) => tube([a, mid, b], fine ? 34 : 18, fine ? 14 : 9, (t) => thin + (top - thin) * (1 - step(t, 0, 0.2)) + (foot - thin) * step(t, 0.8, 1));
  const half = (s: 1 | -1) => {
    const at = (p: P3): P3 => [p[0] * s, p[1], p[2]];
    return [
      egg(at([0.171, 1.392, -0.024]), [0.0225, 0.0225, 0.0225], fine ? 22 : 14, fine ? 16 : 10),
      shaft(at([0.18, 1.39, -0.024]), at([0.205, 1.25, -0.027]), at([0.225, 1.112, -0.024]), 0.0105, 0.019, 0.0205),
      shaft(at([0.217, 1.127, -0.038]), at([0.226, 1.01, -0.018]), at([0.239, 0.888, 0.008]), 0.0068, 0.0125, 0.0075),
      shaft(at([0.236, 1.105, -0.014]), at([0.252, 1.0, -0.004]), at([0.262, 0.89, 0.013]), 0.0068, 0.0095, 0.0135),
    ];
  };
  return [...half(1), ...half(-1)];
}

const FORMS: Record<FormId, (fine: boolean) => THREE.BufferGeometry[]> = { lungs, bowel, striatum, 'arm-bones': armBones };

export function buildForm(form: FormId, tier: Tier): THREE.Mesh {
  const pieces = FORMS[form](tier === 'high');
  const geometry = mergeGeometries(pieces);
  if (!geometry) throw new Error(`Could not draw ${form}`);
  for (const p of pieces) p.dispose();
  return new THREE.Mesh(geometry);
}
