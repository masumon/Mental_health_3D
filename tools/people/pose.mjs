// Puts a skeleton into one of the poses of the app, with the app's own code, so that cloth can be hung in it.
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { rolldown } from 'rolldown';
import { Matrix4 } from 'three';

let figure = null;
async function app() {
  if (figure) return figure;
  const dir = mkdtempSync(join(tmpdir(), 'pose-')),
    file = join(dir, 'figure.mjs');
  const b = await rolldown({ input: fileURLToPath(new URL('./app.mjs', import.meta.url)), platform: 'node' });
  await b.write({ file, format: 'esm' });
  return (figure = await import(pathToFileURL(file).href));
}
/** Returns, for each share 0..1 of the way from pose `from` to pose `to`, bone name -> matrix that carries a point from the resting body into it. */
export async function posed(bones, J, ends, from, to, shares) {
  const { Figure, POSES, THREE_: T } = await app(),
    scene = new T.Group(),
    made = new Map();
  for (const [n, parent] of bones) {
    const o = new T.Bone(),
      p = parent ? J[parent] : { x: 0, y: 0, z: 0 };
    o.name = n;
    o.position.set(J[n].x - p.x, J[n].y - p.y, J[n].z - p.z);
    (parent ? made.get(parent) : scene).add(o);
    made.set(n, o);
  }
  scene.userData.ends = ends;
  const f = new Figure({ scene, userData: { ends } }, {}, 1, false, from, null),
    A = POSES[from],
    B = POSES[to];
  const mix = (a, b, t) => (typeof a === 'number' ? a + (b - a) * t : a.map((x, i) => x + (b[i] - x) * t));
  return shares.map((t) => {
    const p = Object.fromEntries(Object.keys(A).map((k) => [k, mix(A[k], B[k], t)]));
    // On the way down the hips go back first, as they do when a person sits.
    p.hip[2] -= 0.05 * Math.sin(t * Math.PI);
    f.now = p;
    f.goal = p;
    f.update(0, { breath: 0, tremor: 0, time: 0, still: true });
    f.root.updateMatrixWorld(true);
    const out = new Map();
    f.root.traverse((o) => {
      if (o.isBone)
        out.set(
          o.name,
          new Matrix4().fromArray(o.matrixWorld.elements).multiply(new Matrix4().makeTranslation(-J[o.name].x, -J[o.name].y, -J[o.name].z)),
        );
    });
    return out;
  });
}
