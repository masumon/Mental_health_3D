import * as THREE from 'three';
import { Kit, mix, placeMaterial, seeded, type P3, type PlaceUniforms } from '../kit';

/** Where a folded bird should be, which way it looks in degrees, how much it beats its wings and how much it trembles. */
export interface Perch {
  at: P3;
  turn?: number;
  fly?: number;
  shake?: number;
  show?: boolean;
}
export interface Flock {
  group: THREE.Group;
  update(want: (i: number) => Perch, o: { t: number; dt: number; moving: boolean; still: boolean }): void;
}

/** One bird is about seven centimetres long: a folded keel, a neck, a tail and two wings on hinges. */
const LONG = 0.07;

/**
 * Small birds folded from paper. In the story of Toya and Samir they stand for words, never for a person:
 * they fly, land, wait or tremble, and nobody is made to say a broken word aloud.
 */
export function flock(u: PlaceUniforms, papers: string[], high: boolean, seed = 7): Flock {
  const group = new THREE.Group(),
    r = seeded(seed),
    mat = placeMaterial(u, { side: THREE.DoubleSide, grain: 0.03, roughness: 0.92 });
  const fold = (a: P3, b: P3, tip: P3): P3[][] =>
    [0, 1, 2, 3].map((i) => {
      const q = i / 3,
        on = (p: P3): P3 => p.map((x, j) => THREE.MathUtils.lerp(x, tip[j]!, q)) as P3;
      const A = on(a),
        B = on(b);
      return [A, [0, 1, 2].map((j) => (A[j]! + B[j]!) / 2) as P3, B];
    });
  const birds = papers.map((paper) => {
    const root = new THREE.Group(),
      body = new Kit(high),
      l = LONG * (0.92 + r() * 0.16),
      crease = (p: THREE.Vector3) => mix(paper, '#ffffff', 0.22 + 0.2 * Math.sin(p.z * 210 + p.y * 160));
    for (const s of [-1, 1])
      body.sheet(fold([0, 0.16 * l, -0.34 * l], [0, 0.16 * l, 0.3 * l], [s * 0.1 * l, -0.02 * l, 0.02 * l]), crease, { of: 'plain' });
    body
      .sheet(fold([0, 0.02 * l, 0.12 * l], [0, 0.2 * l, 0.26 * l], [0, 0.5 * l, 0.46 * l]), crease, { of: 'plain' })
      .sheet(
        fold([0, 0.5 * l, 0.46 * l], [0, 0.4 * l, 0.41 * l], [0, 0.4 * l, 0.62 * l]),
        (p) => mix(paper, '#8a4a32', p.z > 0.55 * l ? 0.4 : 0.12),
        { of: 'plain' },
      );
    body.sheet(fold([0, 0.02 * l, -0.16 * l], [0, 0.18 * l, -0.3 * l], [0, 0.44 * l, -0.66 * l]), crease, { of: 'plain' });
    const mesh = new THREE.Mesh(body.merge(), mat);
    mesh.castShadow = true;
    mesh.frustumCulled = false;
    root.add(mesh);
    const wings = [-1, 1].map((s) => {
      const w = new THREE.Group(),
        q = new Kit(high);
      q.sheet(
        fold([0, 0, -0.3 * l], [0, 0, 0.26 * l], [s * 0.66 * l, 0.02 * l, -0.2 * l]),
        (p) => mix(paper, '#ffffff', 0.12 + 0.35 * Math.min(1, Math.abs(p.x) / (0.66 * l))),
        { of: 'plain' },
      );
      const m = new THREE.Mesh(q.merge(), mat);
      m.castShadow = true;
      m.frustumCulled = false;
      w.add(m);
      w.position.y = 0.16 * l;
      root.add(w);
      return w;
    });
    group.add(root);
    return { root, wings, at: new THREE.Vector3(), turn: 0, beat: 0, seen: false, own: 0.75 + r() * 0.5, phase: r() * 6.283 };
  });
  const goal = new THREE.Vector3();
  return {
    group,
    update(want, { t, dt, moving, still }) {
      birds.forEach((b, i) => {
        const p = want(i),
          jump = still || !b.seen,
          clock = moving ? t : i * 0.7;
        goal.set(...p.at);
        const far = jump ? 0 : b.at.distanceTo(goal);
        // A bird that has a way to go rises over it, so nothing slides through a table or a face.
        goal.y += THREE.MathUtils.clamp((far - 0.14) * 0.6, 0, 0.3);
        if (jump) b.at.copy(goal);
        else
          b.at.set(
            THREE.MathUtils.damp(b.at.x, goal.x, 2.6 * b.own, dt),
            THREE.MathUtils.damp(b.at.y, goal.y, 3 * b.own, dt),
            THREE.MathUtils.damp(b.at.z, goal.z, 2.6 * b.own, dt),
          );
        b.seen = p.show !== false;
        const beat = Math.max(p.fly ?? 0, Math.min(1, far * 5)),
          turn = (p.turn ?? 0) * THREE.MathUtils.DEG2RAD,
          step = Math.atan2(Math.sin(turn - b.turn), Math.cos(turn - b.turn));
        b.beat = jump ? beat : THREE.MathUtils.damp(b.beat, beat, 6, dt);
        b.turn += jump ? step : step * (1 - Math.exp(-4 * dt));
        const tremble = (p.shake ?? 0) * Math.sin(clock * 41 + b.phase);
        b.root.visible = b.seen;
        b.root.position.copy(b.at);
        b.root.position.x += tremble * 0.0022;
        b.root.rotation.set(-0.1 * b.beat, b.turn + tremble * 0.05, 0);
        // At rest the wings are folded up. In the air they beat, each bird in its own time.
        const wing = THREE.MathUtils.lerp(
          1.12 + 0.05 * Math.sin(clock * 1.3 + b.phase) + tremble * 0.12,
          0.22 + 0.62 * Math.sin(clock * 9.5 * b.own + b.phase),
          b.beat,
        );
        b.wings[0]!.rotation.z = -wing;
        b.wings[1]!.rotation.z = wing;
      });
    },
  };
}
