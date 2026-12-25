/**
 * Builds the web-ready anatomy GLBs from BodyParts3D 4.0 geometry.
 *
 * Usage: node tools/assets/build-assets.mjs <dir with atlas.json and body-*.bin> <dir with the HuBMAP .glb files> [brain|body|layers]
 *
 * Input buffers: github.com/ashemag/human-atlas public/models (BodyParts3D 4.0
 * repacked, CC BY 4.0). Every change made here is listed in docs/assets-and-licences.md.
 * Lungs, womb and ovaries: HuBMAP Human Reference Atlas (Visible Human), CC BY 4.0; see tools/assets/reference.mjs.
 * Steps: select meshes -> merge per teaching structure -> weld -> clip skin ->
 * simplify -> bake vertex ambient occlusion -> quantise -> meshopt compress.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { Document, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { quantize, reorder } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';
import { covered, lungi } from './cloth.mjs';
import { chest, lungs, pupils, vessel, womb } from './reference.mjs';

const src = process.argv[2];
if (!src) throw new Error('usage: build-assets.mjs <atlas model dir>');
const reference = process.argv[3];
if (!reference) throw new Error('the second folder, with the HuBMAP files, is missing');
const root = resolve(import.meta.dirname, '../..');
const out = join(root, 'public/models');
mkdirSync(out, { recursive: true });

const cfg = JSON.parse(readFileSync(join(root, 'tools/assets/groups.json'), 'utf8'));
const atlas = JSON.parse(readFileSync(join(src, 'atlas.json'), 'utf8'));
const byId = new Map(atlas.parts.map((p) => [p.id, p]));
const chunks = atlas.chunks.map((c) => readFileSync(join(src, c.url.split('/').pop())));
await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready, MeshoptSimplifier.ready]);

const AO_RAYS = 48;
const TIERS = { full: 1, lite: 0.38 };

function readPart(id) {
  const p = byId.get(id);
  if (!p) throw new Error(`mesh ${id} is not in the source atlas`);
  const b = chunks[p.chunk];
  const slice = (off, len) => b.buffer.slice(b.byteOffset + off, b.byteOffset + off + len);
  return {
    pos: new Float32Array(slice(p.positions, p.vertexCount * 12)),
    nor: Float32Array.from(new Int16Array(slice(p.normals, p.vertexCount * 6)), (v) => v / 32767),
    idx: new Uint32Array(slice(p.indices, p.indexCount * 4)),
  };
}

function merge(parts, clipBelow, hidden) {
  const pos = [],
    nor = [],
    idx = [],
    key = new Map();
  for (const m of parts) {
    const remap = new Uint32Array(m.pos.length / 3);
    for (let i = 0; i < remap.length; i++) {
      const x = m.pos[i * 3],
        y = m.pos[i * 3 + 1],
        z = m.pos[i * 3 + 2];
      const k = `${Math.round(x * 2e4)},${Math.round(y * 2e4)},${Math.round(z * 2e4)}`;
      let j = key.get(k);
      if (j === undefined) {
        j = pos.length / 3;
        key.set(k, j);
        pos.push(x, y, z);
        nor.push(0, 0, 0);
      }
      for (let c = 0; c < 3; c++) nor[j * 3 + c] += m.nor[i * 3 + c];
      remap[i] = j;
    }
    for (let t = 0; t < m.idx.length; t += 3) {
      const a = remap[m.idx[t]],
        b = remap[m.idx[t + 1]],
        c = remap[m.idx[t + 2]];
      if (a === b || b === c || a === c) continue;
      if (clipBelow !== undefined && Math.min(pos[a * 3 + 1], pos[b * 3 + 1], pos[c * 3 + 1]) < clipBelow) continue;
      if (hidden && [a, b, c].every((v) => hidden(pos[v * 3], pos[v * 3 + 1]))) continue;
      idx.push(a, b, c);
    }
  }
  for (let i = 0; i < nor.length; i += 3) {
    const l = Math.hypot(nor[i], nor[i + 1], nor[i + 2]) || 1;
    nor[i] /= l;
    nor[i + 1] /= l;
    nor[i + 2] /= l;
  }
  return compact(Float32Array.from(pos), Float32Array.from(nor), Uint32Array.from(idx));
}

function compact(pos, nor, idx) {
  const map = new Int32Array(pos.length / 3).fill(-1);
  const p = [],
    n = [],
    out = new Uint32Array(idx.length);
  for (let i = 0; i < idx.length; i++) {
    const v = idx[i];
    if (map[v] < 0) {
      map[v] = p.length / 3;
      p.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]);
      n.push(nor[v * 3], nor[v * 3 + 1], nor[v * 3 + 2]);
    }
    out[i] = map[v];
  }
  return { pos: Float32Array.from(p), nor: Float32Array.from(n), idx: out };
}

function simplify(m, ratio) {
  if (ratio >= 1) return m;
  const target = Math.floor((m.idx.length * ratio) / 3) * 3;
  const [idx] = MeshoptSimplifier.simplify(m.idx, m.pos, 3, target, 0.02);
  return compact(m.pos, m.nor, idx);
}

/** The inner layer of a part: the same shape drawn in by `by` metres. */
function inset(m, by) {
  if (!by) return m;
  return { ...m, pos: m.pos.map((v, i) => v - m.nor[i] * by) };
}

function rays() {
  const r = [];
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < AO_RAYS; i++) {
    const z = Math.sqrt(1 - (i + 0.5) / AO_RAYS),
      s = Math.sqrt(1 - z * z);
    r.push(new THREE.Vector3(Math.cos(g * i) * s, Math.sin(g * i) * s, z));
  }
  return r;
}
const DIRS = rays();

function occluder(meshes) {
  const g = new THREE.BufferGeometry();
  const m = meshes.reduce(
    (a, b) => {
      a.off.push(a.v);
      a.v += b.pos.length / 3;
      a.i += b.idx.length;
      return a;
    },
    { off: [], v: 0, i: 0 },
  );
  const pos = new Float32Array(m.v * 3),
    idx = new Uint32Array(m.i);
  let k = 0;
  meshes.forEach((b, n) => {
    pos.set(b.pos, m.off[n] * 3);
    for (const v of b.idx) idx[k++] = v + m.off[n];
  });
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeBoundingSphere();
  return { bvh: new MeshBVH(g), size: g.boundingSphere.radius };
}

function bakeAO(m, occ, shade, dark) {
  const n = m.pos.length / 3,
    ao = new Uint8Array(n * 4).fill(255);
  if (!occ) {
    if (dark) for (let i = 0; i < n; i++) if (dark(m.pos.subarray(i * 3, i * 3 + 3))) ao[i * 4] = ao[i * 4 + 1] = ao[i * 4 + 2] = 0;
    return ao;
  }
  const far = occ.size * 0.45,
    eps = occ.size * 0.004;
  const q = new THREE.Quaternion(),
    up = new THREE.Vector3(0, 0, 1);
  const N = new THREE.Vector3(),
    ray = new THREE.Ray();
  for (let i = 0; i < n; i++) {
    N.fromArray(m.nor, i * 3);
    q.setFromUnitVectors(up, N);
    let open = 0;
    for (const d of DIRS) {
      ray.direction.copy(d).applyQuaternion(q);
      ray.origin.fromArray(m.pos, i * 3).addScaledVector(N, eps);
      const h = occ.bvh.raycastFirst(ray, THREE.DoubleSide);
      open += !h || h.distance > far ? 1 : Math.min(1, (h.distance / far) ** 0.7);
    }
    const v = Math.round(255 * Math.max(0.12, (open / DIRS.length) * (shade ? shade(m.pos.subarray(i * 3, i * 3 + 3)) : 1)));
    ao[i * 4] = ao[i * 4 + 1] = ao[i * 4 + 2] = v;
  }
  return ao;
}

/** Meshes that come from the second source. Each returns { mesh, shade?(position) } in body metres. */
const FROM = { lungs, womb, lungi };
const inPupil =
  ({ at, radius }) =>
  (p) =>
    Math.hypot(Math.abs(p[0]) - at[0], p[1] - at[1]) < radius * 1.02;
const idsOf = (g) =>
  g.ids ??
  atlas.parts
    .filter((p) => p.system === g.match.system && new RegExp(g.match.name, 'i').test(p.name))
    .map((p) => p.id)
    .concat(g.extra ?? []);
const bodyIds = (node) => [...new Set(idsOf(cfg.assets.body.find((g) => g.node === node)))];
chest(bodyIds('ribcage'), bodyIds('diaphragm'));
const report = {};
const only = process.argv[4];
for (const [name, groups] of Object.entries(cfg.assets)) {
  if (only && name !== only) continue;
  const base = new Map();
  for (const g of groups) {
    if (g.from) {
      const near = (ids) => merge(ids.map(readPart));
      const { mesh, shade, source } = await FROM[g.from]({ dir: reference, g, near, merge });
      base.set(g.node, { g: { ...g, shade }, ids: source, mesh: simplify(mesh, g.ratio ?? 1) });
      continue;
    }
    const uniq = [...new Set(idsOf(g))];
    base.set(g.node, {
      g,
      ids: uniq,
      mesh: simplify(
        inset(
          merge(
            [...uniq.map(readPart), ...(g.join ? vessel(g.join.way, ...g.join.radius) : []), ...(g.pupil ? pupils(g.pupil) : [])],
            g.clipBelow,
            g.underCloth && covered,
          ),
          g.inset,
        ),
        g.ratio ?? 1,
      ),
    });
  }
  const occs = new Map();
  const occFor = (g) => {
    if (g.occ === 'none') return null;
    if (!occs.has(g.occ === 'self' ? g.node : g.occ)) {
      const nodes = g.occ === 'self' ? [g.node] : cfg.occluderSets[g.occ];
      occs.set(g.occ === 'self' ? g.node : g.occ, occluder(nodes.map((n) => base.get(n).mesh)));
    }
    return occs.get(g.occ === 'self' ? g.node : g.occ);
  };
  for (const [tier, k] of Object.entries(TIERS)) {
    const doc = new Document();
    doc.getRoot().getAsset().copyright =
      'BodyParts3D, (c) The Database Center for Life Science licensed under CC Attribution 4.0 International. Lungs, womb and ovaries: HuBMAP Human Reference Atlas, CC BY 4.0. Modified.';
    const buf = doc.createBuffer(),
      scene = doc.createScene(name);
    let tris = 0;
    for (const { g, ids, mesh } of base.values()) {
      const m = simplify(mesh, k);
      const ao = bakeAO(m, occFor(g), g.shade, g.pupil && inPupil(g.pupil));
      const acc = (type, arr, norm) => doc.createAccessor().setType(type).setArray(arr).setNormalized(!!norm).setBuffer(buf);
      const prim = doc
        .createPrimitive()
        .setIndices(acc('SCALAR', m.pos.length / 3 < 65535 ? Uint16Array.from(m.idx) : m.idx))
        .setAttribute('POSITION', acc('VEC3', m.pos))
        .setAttribute('NORMAL', acc('VEC3', m.nor))
        .setAttribute('COLOR_0', acc('VEC4', ao, true));
      scene.addChild(doc.createNode(g.node).setMesh(doc.createMesh(g.node).addPrimitive(prim)));
      tris += m.idx.length / 3;
      if (tier === 'full') report[`${name}/${g.node}`] = { source: ids, triangles: m.idx.length / 3 };
      else report[`${name}/${g.node}`].liteTriangles = m.idx.length / 3;
    }
    await doc.transform(
      reorder({ encoder: MeshoptEncoder, target: 'size' }),
      quantize({ quantizePosition: 14, quantizeNormal: 8, quantizeColor: 8, quantizationVolume: 'mesh' }),
    );
    doc.createExtension(KHRMeshQuantization).setRequired(true);
    doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER });
    const io = new NodeIO()
      .registerExtensions([EXTMeshoptCompression, KHRMeshQuantization])
      .registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
    const bin = await io.writeBinary(doc);
    const file = `${name}${tier === 'lite' ? '.lite' : ''}.glb`;
    writeFileSync(join(out, file), bin);
    console.log(file, `${(bin.length / 1024).toFixed(0)} KB`, `${tris} triangles`);
  }
}
const reportFile = join(root, 'tools/assets/build-report.json');
if (only) Object.assign(report, { ...JSON.parse(readFileSync(reportFile, 'utf8')), ...report });
writeFileSync(reportFile, JSON.stringify(report, null, 1) + '\n');
