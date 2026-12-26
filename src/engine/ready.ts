import type * as THREE from 'three';

const line = typeof MessageChannel === 'undefined' ? null : new MessageChannel(),
  waiting: (() => void)[] = [];
if (line) line.port1.onmessage = () => waiting.shift()?.();
let since = 0;

/** Lets the page breathe when the work since the last breath has taken longer than one picture may. Asked for often, it costs next to nothing. */
export async function pause(limit = 10): Promise<void> {
  if (performance.now() - since < limit) return;
  // A timer sleeps for a second in a tab nobody looks at; a message does not.
  await new Promise<void>((go) => {
    if (!line) return void setTimeout(go);
    waiting.push(go);
    line.port2.postMessage(0);
  });
  since = performance.now();
}

/** A few things handed to the renderer as if they were one group, so that their shaders are asked for in small helpings. */
export const some = (list: THREE.Object3D[]) =>
  ({ traverse: (f: (o: THREE.Object3D) => void) => list.forEach(f), traverseVisible: () => undefined }) as unknown as THREE.Object3D;

export const drawn = (root: THREE.Object3D) => {
  const list: THREE.Object3D[] = [];
  root.traverse((o) => {
    const k = o as THREE.Mesh & THREE.Points & THREE.Line & THREE.Sprite;
    if (k.isMesh || k.isPoints || k.isLine || k.isSprite) list.push(o);
  });
  return list;
};

/** Waits, with the page awake, until the graphics chip has done all it was asked so far. */
export async function chipDone(renderer: THREE.WebGLRenderer, alive: () => boolean, longest = 20000): Promise<void> {
  const gl = renderer.getContext() as WebGL2RenderingContext,
    sign = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0),
    until = performance.now() + longest;
  gl.flush();
  while (sign && alive() && performance.now() < until && gl.clientWaitSync(sign, 0, 0) === gl.TIMEOUT_EXPIRED)
    await new Promise((ok) => setTimeout(ok, 10));
  if (sign) gl.deleteSync(sign);
}

type Program = { isReady(): boolean; getUniforms(): unknown };
const settled = new WeakSet<object>();

/**
 * Waits for every shader asked for so far, one at a time. Many phones cannot say whether a shader is done (seen on the
 * owner's), and the first question then stands still for all of them together. So the chip is left to finish first.
 */
export async function shadersReady(renderer: THREE.WebGLRenderer, alive: () => boolean): Promise<void> {
  const until = performance.now() + 20000;
  await chipDone(renderer, alive);
  for (const p of [...((renderer.info.programs ?? []) as unknown as Program[])]) {
    if (settled.has(p)) continue;
    // A tab in the background may never hear that it is done; the story does not wait for that.
    while (alive() && !p.isReady() && performance.now() < until) await new Promise((ok) => setTimeout(ok, 10));
    if (!alive() || performance.now() >= until) return;
    p.getUniforms();
    settled.add(p);
    await pause();
  }
}
