/**
 * A wall's marks are worked out pixel by pixel, the dearest thing in a story, and a wall does not move. While the eye
 * stands still the still part of the room is painted once and laid down again as a picture; only its depth is drawn
 * each time, so that people still sit behind their tables. Whatever in the room moves or lets light through is drawn
 * live, and while the camera travels so is everything.
 */
import * as THREE from 'three';

/** The layer of the still part of a room. Its lamps are on it too. */
export const ROOM = 2;

/** What of one mesh can change its look. Null: never kept as a picture (it has its own shader, or light passes it). */
export function lookOf(mesh: THREE.Mesh): number[] | null {
  const m = mesh.material as THREE.MeshStandardMaterial;
  if (Array.isArray(mesh.material) || m.transparent || !m.depthWrite || !m.depthTest) return null;
  if (!(m.isMeshStandardMaterial || (m as { isMeshBasicMaterial?: boolean }).isMeshBasicMaterial)) return null;
  // Leaves are blown about by the shader itself.
  if (m.defines?.FOLIAGE) return null;
  const e = mesh.matrixWorld.elements,
    at = mesh.geometry.attributes.position as THREE.BufferAttribute | undefined,
    crowd = mesh as Partial<THREE.InstancedMesh>;
  let seen = true;
  for (let o: THREE.Object3D | null = mesh; o; o = o.parent) seen &&= o.visible;
  return [
    ...e,
    seen && m.visible ? 1 : 0,
    m.color?.r ?? 0,
    m.color?.g ?? 0,
    m.color?.b ?? 0,
    m.emissive?.r ?? 0,
    m.emissive?.g ?? 0,
    m.emissive?.b ?? 0,
    m.emissiveIntensity ?? 0,
    m.map?.version ?? 0,
    m.map?.offset.x ?? 0,
    m.map?.offset.y ?? 0,
    at?.version ?? 0,
    crowd.instanceMatrix?.version ?? 0,
    crowd.instanceColor?.version ?? 0,
  ];
}

export const differs = (a: ArrayLike<number>, b: ArrayLike<number>, by = 1e-4) => {
  if (a.length !== b.length) return true;
  for (let i = 0; i < a.length; i++) if (Math.abs(a[i]! - b[i]!) > by) return true;
  return false;
};

interface Kept {
  mesh: THREE.Mesh;
  look: number[] | null;
}

export class RoomCache {
  private group: THREE.Object3D | null = null;
  private kept: Kept[] = [];
  /** Seen to move once: drawn live from then on. */
  private readonly restless = new WeakSet<THREE.Mesh>();
  private view: number[] = [];
  private picture: THREE.FramebufferTexture | null = null;
  private ready = false;
  private still = 0;
  private readonly size = new THREE.Vector2();
  private readonly flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly back = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: null } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: 'uniform sampler2D uMap; varying vec2 vUv; void main(){ gl_FragColor = texture2D(uMap, vUv); }',
    blending: THREE.NoBlending,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
  });
  private readonly quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.back);
  private readonly depth = [THREE.FrontSide, THREE.BackSide, THREE.DoubleSide].map(
    (side) => new THREE.MeshBasicMaterial({ colorWrite: false, side }),
  );
  private readonly none = new THREE.MeshBasicMaterial({ visible: false });

  /** `light` is everything outside the room's own meshes that changes how it looks. */
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, room: THREE.Object3D, light: number[]) {
    if (room !== this.group) this.take(room);
    let moved = false;
    for (const k of this.kept) {
      if (this.restless.has(k.mesh)) continue;
      // What was never part of the picture stays out of it.
      if (!k.look) continue;
      const now = lookOf(k.mesh);
      if (!now || differs(k.look, now)) {
        this.restless.add(k.mesh);
        k.mesh.layers.disable(ROOM);
        moved = true;
      }
      k.look = now;
    }
    renderer.getDrawingBufferSize(this.size);
    const view = [...camera.matrixWorld.elements, ...camera.projectionMatrix.elements, ...light, this.size.x, this.size.y];
    if (moved || differs(this.view, view)) {
      this.still = 0;
      this.ready = false;
      this.view = view;
    } else this.still++;
    // A picture that is thrown away at once costs more than it saves.
    if (this.still < 2) {
      renderer.render(scene, camera);
      return;
    }
    const still = this.kept.filter((k) => k.look && !this.restless.has(k.mesh));
    const mine = still.map((k) => k.mesh.material);
    const mask = camera.layers.mask,
      auto = renderer.autoClear;
    renderer.autoClear = false;
    if (!this.ready) {
      renderer.clear();
      camera.layers.set(ROOM);
      renderer.render(scene, camera);
      camera.layers.mask = mask;
      this.copy(renderer);
      this.ready = true;
    }
    renderer.clear();
    renderer.render(this.quad, this.flat);
    for (const k of still) k.mesh.material = this.depth[(k.mesh.material as THREE.Material).side]!;
    camera.layers.set(ROOM);
    renderer.render(scene, camera);
    camera.layers.mask = mask;
    for (const k of still) k.mesh.material = this.none;
    renderer.render(scene, camera);
    still.forEach((k, i) => {
      k.mesh.material = mine[i]!;
    });
    renderer.autoClear = auto;
  }

  private take(room: THREE.Object3D) {
    for (const k of this.kept) k.mesh.layers.disable(ROOM);
    this.group = room;
    this.kept = [];
    this.view = [];
    room.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const look = lookOf(mesh);
      if (look && !this.restless.has(mesh)) mesh.layers.enable(ROOM);
      this.kept.push({ mesh, look });
    });
  }

  private copy(renderer: THREE.WebGLRenderer) {
    const { x, y } = this.size,
      was = this.picture?.image as { width: number; height: number } | undefined;
    if (!this.picture || was!.width !== x || was!.height !== y) {
      this.picture?.dispose();
      this.picture = new THREE.FramebufferTexture(x, y);
      this.back.uniforms.uMap!.value = this.picture;
    }
    renderer.copyFramebufferToTexture(this.picture);
  }

  dispose() {
    this.picture?.dispose();
    this.back.dispose();
    this.quad.geometry.dispose();
    for (const m of this.depth) m.dispose();
    this.none.dispose();
  }
}
