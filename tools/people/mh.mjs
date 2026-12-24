// Reads MakeHuman's CC0 base mesh, shape targets, skeleton and weights.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Quaternion, Vector3 } from 'three';

export class MakeHuman {
  constructor(dir) {
    this.dir = dir;
    const V = [],
      groups = new Map();
    let g = null;
    for (const line of readFileSync(join(dir, 'base.obj'), 'utf8').split('\n')) {
      if (line.startsWith('v ')) V.push(line.slice(2).trim().split(/\s+/).map(Number));
      else if (line.startsWith('g ')) {
        const n = line.slice(2).trim();
        if (!groups.has(n)) groups.set(n, []);
        g = groups.get(n);
      } else if (line.startsWith('f '))
        g.push(
          line
            .slice(2)
            .trim()
            .split(/\s+/)
            .map((s) => parseInt(s) - 1),
        );
    }
    this.base = V;
    this.groups = groups;
    const sk = JSON.parse(readFileSync(join(dir, 'default.mhskel'), 'utf8'));
    this.bones = sk.bones;
    this.joints = sk.joints;
    this.weights = JSON.parse(readFileSync(join(dir, 'default_weights.mhw'), 'utf8')).weights;
  }
  target(name) {
    return readFileSync(join(this.dir, 't', `${name}.target`), 'utf8')
      .split('\n')
      .filter((l) => l && l[0] !== '#')
      .map((l) => l.trim().split(/\s+/).map(Number));
  }
  /** Mixes shape targets. Returns vertices in metres. */
  shape(mix) {
    const v = this.base.map((p) => [...p]);
    for (const [name, w] of Object.entries(mix))
      for (const [i, x, y, z] of this.target(name)) {
        v[i][0] += x * w;
        v[i][1] += y * w;
        v[i][2] += z * w;
      }
    return v.map((p) => p.map((c) => c * 0.1));
  }
  delta(mix) {
    const d = new Map();
    for (const [name, w] of Object.entries(mix))
      for (const [i, x, y, z] of this.target(name)) {
        const o = d.get(i) ?? [0, 0, 0];
        o[0] += x * w * 0.1;
        o[1] += y * w * 0.1;
        o[2] += z * w * 0.1;
        d.set(i, o);
      }
    return d;
  }
  joint(v, bone, end = 'head') {
    const ids = this.joints[this.bones[bone][end]];
    const p = new Vector3();
    for (const i of ids) p.add(new Vector3(...v[i]));
    return p.multiplyScalar(1 / ids.length);
  }
  /** Bends the last joint of each finger a little; the other joints move at run time. */
  relaxHands(v, amount = 1) {
    const out = v.map((p) => new Vector3(...p));
    for (const s of ['L', 'R']) {
      const mid = this.joint(v, `finger3-1.${s}`),
        wrist = this.joint(v, `wrist.${s}`);
      const across = this.joint(v, `finger2-1.${s}`)
        .sub(this.joint(v, `finger5-1.${s}`))
        .normalize();
      const along = mid.clone().sub(wrist).normalize();
      const palm = new Vector3().crossVectors(across, along).normalize();
      // The palm looks down and inwards in the rest pose.
      if (palm.y + (s === 'L' ? -palm.x : palm.x) > 0) palm.negate();
      const spin = new Map(); // bone -> {q, p} world transform
      const angle = { 1: [0, 0, 0.16], 2: [0, 0, 0.2], 3: [0, 0, 0.24], 4: [0, 0, 0.26], 5: [0, 0, 0.26] };
      for (let f = 1; f <= 5; f++) {
        let q = new Quaternion(),
          shift = new Vector3();
        for (let k = 1; k <= 3; k++) {
          const b = `finger${f}-${k}.${s}`;
          const head = this.joint(v, b),
            dir = this.joint(v, b, 'tail').sub(head).normalize();
          const axis = new Vector3().crossVectors(dir, palm).normalize();
          const at = head.clone().applyQuaternion(q).add(shift);
          q = q.clone().multiply(new Quaternion().setFromAxisAngle(axis, angle[f][k - 1] * amount));
          shift = at.sub(head.clone().applyQuaternion(q));
          spin.set(b, { q: q.clone(), t: shift.clone() });
        }
      }
      const acc = new Map();
      for (const [b, { q, t }] of spin)
        for (const [i, w] of this.weights[b] ?? []) {
          const p = new Vector3(...v[i]);
          const r = p.clone().applyQuaternion(q).add(t).sub(p).multiplyScalar(w);
          acc.set(i, (acc.get(i) ?? new Vector3()).add(r));
        }
      for (const [i, d] of acc) out[i].add(d);
      // Joint markers of the fingers are not needed after this.
    }
    return out.map((p) => p.toArray());
  }
}
