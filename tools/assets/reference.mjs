/**
 * Organs the BodyParts3D atlas does not hold as whole meshes, taken from the HuBMAP Human Reference
 * Atlas (3D Reference Object Library, Visible Human male and female, CC BY 4.0) and set into the
 * BodyParts3D chest and pelvis. Every change is listed in docs/assets-and-licences.md.
 */
import { join } from 'node:path';
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);

async function nodes(file) {
  const doc = await io.read(file);
  return doc
    .getRoot()
    .listNodes()
    .filter((n) => n.getMesh())
    .map((n) => {
      const m = new THREE.Matrix4().fromArray(n.getWorldMatrix());
      return {
        name: n.getName(),
        parts: n
          .getMesh()
          .listPrimitives()
          .map((p) => {
            const pos = Float32Array.from(p.getAttribute('POSITION').getArray()),
              q = new THREE.Vector3();
            for (let i = 0; i < pos.length; i += 3) q.fromArray(pos, i).applyMatrix4(m).toArray(pos, i);
            return { pos, idx: Uint32Array.from(p.getIndices().getArray()) };
          }),
      };
    });
}
function geometry(parts) {
  const g = new THREE.BufferGeometry(),
    pos = [],
    idx = [];
  for (const p of parts) {
    const o = pos.length / 3;
    for (const v of p.pos) pos.push(v);
    for (const v of p.idx) idx.push(v + o);
  }
  g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(pos), 3));
  g.setIndex(idx);
  return g;
}
function withNormals(parts) {
  return parts.map((p) => {
    const g = geometry([p]);
    g.computeVertexNormals();
    return { ...p, nor: g.getAttribute('normal').array };
  });
}
function directions(n) {
  const g = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: n }, (_, i) => {
    const z = 1 - (2 * i + 1) / n,
      r = Math.sqrt(1 - z * z);
    return new THREE.Vector3(Math.cos(g * i) * r, Math.sin(g * i) * r, z);
  });
}
/** Keeps only the faces the open air can see: the walls between segments inside the organ are not needed. */
function outer(parts) {
  const all = geometry(parts),
    bvh = new MeshBVH(all),
    dirs = directions(60),
    ray = new THREE.Ray();
  const a = new THREE.Vector3(),
    b = new THREE.Vector3(),
    c = new THREE.Vector3(),
    n = new THREE.Vector3();
  return parts.map((p) => {
    const keep = [];
    for (let t = 0; t < p.idx.length; t += 3) {
      a.fromArray(p.pos, p.idx[t] * 3);
      b.fromArray(p.pos, p.idx[t + 1] * 3);
      c.fromArray(p.pos, p.idx[t + 2] * 3);
      n.copy(b).sub(a).cross(c.clone().sub(a)).normalize();
      ray.origin.copy(a).add(b).add(c).divideScalar(3).addScaledVector(n, 4e-4);
      let seen = 0;
      for (const d of dirs) {
        if (d.dot(n) <= 0.05) continue;
        ray.direction.copy(d);
        if (!bvh.raycastFirst(ray, THREE.DoubleSide) && ++seen > 1) break;
      }
      if (seen > 1) keep.push(p.idx[t], p.idx[t + 1], p.idx[t + 2]);
    }
    return { ...p, idx: Uint32Array.from(keep) };
  });
}

const LOBES = [
  ['l-up', /left_(lingula|posterior_b|anterior_b|apical)/],
  ['l-low', /left_.*(basal|superior)_bronchopulmonary/],
  ['r-mid', /right_(lateral|medial)_bronchopulmonary/],
  ['r-low', /right_.*(basal|superior)_bronchopulmonary/],
  ['r-up', /right_(apical|posterior|anterior)_bronchopulmonary/],
];

/** Two real lungs, five lobes. Air passages are left out: the airways part already draws them. */
export async function lungs({ dir, near, merge }) {
  const file = '3d-vh-m-lung.glb',
    all = await nodes(join(dir, file));
  const lobes = LOBES.map(([id, re]) => ({
    id,
    left: id[0] === 'l',
    parts: all
      .filter((n) => /bronchopulmonary_segment/.test(n.name) && LOBES.find(([, r]) => r.test(n.name))[1] === re)
      .flatMap((n) => n.parts),
  }));
  const place = (p) => {
    p[0] = p[0] * 0.93 - Math.sign(p[0]) * 0.001;
    p[1] = p[1] * 0.98 + 0.846;
    if (p[1] > 1.225) p[1] = 1.225 + (p[1] - 1.225) * 0.86;
    p[2] = p[2] * 0.86 + 0.002;
  };
  // How far the ribs let a lung reach, by height and direction, and how high the diaphragm stands.
  const ribs = near(RIBS.ribs),
    dome = near(RIBS.dome),
    wall = new Map(),
    centre = (s, y) => [s * (0.06 - 0.026 * THREE.MathUtils.smoothstep(y, 1.31, 1.41)), 0];
  for (let i = 0; i < ribs.pos.length; i += 3) {
    const [x, y, z] = ribs.pos.subarray(i, i + 3),
      s = Math.sign(x),
      [cx, cz] = centre(s, y);
    const a = Math.round((Math.atan2(z - cz, (x - cx) * s) / Math.PI) * 12),
      k = `${s},${Math.round(y / 0.016)},${a}`,
      r = Math.hypot(x - cx, z - cz);
    if (Math.abs(a) <= 8) wall.set(k, Math.min(wall.get(k) ?? 9, r));
  }
  // The ribs stand apart, so the wall between them is filled in and made even; otherwise the lung takes on their steps.
  const Y0 = 60,
    YN = 40,
    even = {};
  for (const s of [1, -1]) {
    let g = Array.from({ length: YN }, (_, j) =>
      Array.from({ length: 17 }, (_, i) => {
        let r = 9;
        for (const dy of [-1, 0, 1]) r = Math.min(r, wall.get(`${s},${Y0 + j + dy},${i - 8}`) ?? 9);
        return r;
      }),
    );
    const at = (j, i) => g[Math.max(0, Math.min(YN - 1, j))][Math.max(0, Math.min(16, i))];
    for (let n = 0; n < 60; n++)
      g = g.map((row, j) =>
        row.map((r, i) => {
          if (r < 9) return r;
          const k = [at(j - 1, i), at(j + 1, i), at(j, i - 1), at(j, i + 1)].filter((v) => v < 9);
          return k.length ? k.reduce((a, b) => a + b) / k.length : 9;
        }),
      );
    for (let n = 0; n < 5; n++)
      g = g.map((row, j) =>
        row.map((r, i) => Math.min(r + 0.004, (2 * r + at(j - 1, i) + at(j + 1, i) + 0.5 * (at(j, i - 1) + at(j, i + 1))) / 5)),
      );
    // Above its widest level a lung only narrows, up to the tip behind the collar bone.
    for (let j = 1; j < YN; j++)
      if ((Y0 + j) * 0.016 > 1.27) g[j] = g[j].map((r, i) => Math.min(r, g[j - 1][i])).map((r) => ((Y0 + j) * 0.016 > 1.415 ? r * 0.8 : r));
    const last = g;
    even[s] = (j, i) => last[Math.max(0, Math.min(YN - 1, j))][Math.max(0, Math.min(16, i))];
  }
  const reach = (s, y, a) => {
    const j = y / 0.016 - Y0,
      i = a + 8,
      j0 = Math.floor(j),
      i0 = Math.floor(i),
      f = j - j0,
      h = i - i0,
      e = even[s];
    return (e(j0, i0) * (1 - h) + e(j0, i0 + 1) * h) * (1 - f) + (e(j0 + 1, i0) * (1 - h) + e(j0 + 1, i0 + 1) * h) * f;
  };
  const domeBvh = new MeshBVH(geometry([dome])),
    down = new THREE.Ray(new THREE.Vector3(), new THREE.Vector3(0, -1, 0));
  let pulled = 0,
    lifted = 0;
  const fit = (p) => {
    place(p);
    const s = Math.sign(p[0]) || 1,
      [cx, cz] = centre(s, p[1]),
      dx = (p[0] - cx) * s,
      dz = p[2] - cz,
      r = Math.hypot(dx, dz),
      a = (Math.atan2(dz, dx) / Math.PI) * 12;
    if (Math.abs(a) < 7.5) {
      const lim = reach(s, p[1], a) - 0.0035,
        knee = lim * 0.82;
      // Eases into the wall instead of being cut off by it.
      if (r > knee && lim > 0.01) {
        const to = knee + (lim - knee) * Math.tanh((r - knee) / (lim - knee));
        p[0] = cx + ((dx * to) / r) * s;
        p[2] = cz + (dz * to) / r;
        pulled++;
      }
    }
    down.origin.set(p[0], 1.6, p[2]);
    const h = domeBvh.raycastFirst(down, THREE.DoubleSide);
    if (h && p[1] < h.point.y + 0.003) {
      p[1] = h.point.y + 0.003;
      lifted++;
    }
  };
  let count = 0;
  for (const l of lobes)
    for (const p of l.parts)
      for (let i = 0; i < p.pos.length; i += 3) {
        fit(p.pos.subarray(i, i + 3));
        count++;
      }
  const shells = [];
  for (const left of [true, false]) {
    const own = lobes.filter((l) => l.left === left),
      kept = outer(own.flatMap((l) => l.parts));
    shells.push(...withNormals(kept));
  }
  const near2 = lobes.map((l) => ({ left: l.left, bvh: new MeshBVH(geometry(l.parts)) })),
    q = new THREE.Vector3();
  // The lines between the lobes, seen as a dark thread because the lobes only touch there.
  const shade = (p) => {
    q.fromArray(p);
    const d = near2.map((l) => l.bvh.closestPointToPoint(q).distance).sort((x, y) => x - y);
    return 0.42 + 0.58 * THREE.MathUtils.smoothstep(d[1], 0.0006, 0.0038);
  };
  const mesh = merge(shells);
  console.log('lungs', mesh.idx.length / 3, 'triangles;', pulled, 'points held inside the ribs,', lifted, 'above the diaphragm, of', count);
  return { mesh, shade, source: [file] };
}
const RIBS = { ribs: [], dome: [] };
export const chest = (ribs, dome) => {
  RIBS.ribs = ribs;
  RIBS.dome = dome;
};

/** Womb and ovaries from the female body, set between bladder and rectum. The two thin tubes are drawn. */
export async function womb({ dir, merge }) {
  const files = ['VH_F_Uterus.glb', 'VH_F_Ovary_L.glb', 'VH_F_Ovary_R.glb'],
    parts = [];
  for (const f of files) {
    const own = (await nodes(join(dir, f)))
      .filter((n) => !/ostium|_os$|cornua|posterior_wall|anterior_wall/.test(n.name))
      .flatMap((n) => n.parts);
    for (const p of own)
      for (let i = 0; i < p.pos.length; i += 3) {
        p.pos[i] += 0.012;
        p.pos[i + 1] += 0.878;
        p.pos[i + 2] += 0.034;
      }
    parts.push(...outer(own));
  }
  for (const s of [1, -1]) {
    const way = [
      [0.018, 0.9215, -0.008],
      [0.03, 0.931, -0.006],
      [0.044, 0.937, -0.006],
      [0.056, 0.932, -0.01],
      [0.0585, 0.924, -0.012],
    ].map(([x, y, z]) => new THREE.Vector3(x * s, y, z));
    const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(way), 28, 0.0021, 8);
    parts.push({ pos: g.getAttribute('position').array, idx: Uint32Array.from(g.getIndex().array) });
  }
  const mesh = merge(withNormals(parts));
  console.log('womb', mesh.idx.length / 3, 'triangles');
  return { mesh, source: files };
}

/** A vessel drawn along points, for a gap the atlas leaves between two pieces. Mirrored for the other side. */
export function vessel(way, from, to) {
  return withNormals(
    [1, -1].map((s) => {
      const curve = new THREE.CatmullRomCurve3(way[s === 1 ? 'left' : 'right'].map((p) => new THREE.Vector3(...p))),
        g = new THREE.TubeGeometry(curve, 24, 1, 10),
        pos = Float32Array.from(g.getAttribute('position').array);
      for (let i = 0; i < pos.length / 3; i++) {
        const t = Math.floor(i / 11) / 24,
          c = curve.getPointAt(t),
          r = from + (to - from) * t;
        for (const [k, m] of [
          [0, c.x],
          [1, c.y],
          [2, c.z],
        ])
          pos[i * 3 + k] = m + (pos[i * 3 + k] - m) * r;
      }
      return { pos, idx: Uint32Array.from(g.getIndex().array) };
    }),
  );
}

/** The atlas iris is a ring; the opening in it is a dark, slightly domed disc. */
export function pupils({ at, radius }) {
  return withNormals(
    [1, -1].map((s) => {
      const pos = [at[0] * s, at[1], at[2] + 0.0003],
        idx = [],
        n = 24;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        pos.push(at[0] * s + Math.cos(a) * radius, at[1] + Math.sin(a) * radius, at[2]);
        idx.push(0, i + 1, ((i + 1) % n) + 1);
      }
      return { pos: Float32Array.from(pos), idx: Uint32Array.from(idx) };
    }),
  );
}
