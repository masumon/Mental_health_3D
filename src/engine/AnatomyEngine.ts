import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MeshBVH, acceleratedRaycast } from 'three-mesh-bvh';
import { LabelLayer } from './labels';
import { buildForm } from './forms';
import { createSharedUniforms, createTissueMaterial, type PartUniforms } from './material';
import { frameMarks } from './frameMarks';
import { FlowPath } from './paths';
import { worn } from './shape';
import { Lens, OVERLAY } from './lens';
import { chipDone, drawn, pause, shadersReady, some } from './ready';
import { LAID, Stage } from '../stage/Stage';
import type { PlaceId } from '../stage/places/ids';
import type { Casting } from '../stage/places/types';
import type { AssetId, EngineStats, PartMode, PartSpec, PathSpec, SceneState, Tier, ViewSpec } from './types';
import { Governor, STEPS } from './governor';
import { ROOM, RoomCache } from './roomCache';
import { isTouch, keepSpeed, savedSpeed } from './speed';

export interface EngineOptions {
  canvas: HTMLCanvasElement;
  labelRoot: HTMLElement;
  assetBase: string;
  tier: Tier;
  reducedMotion: boolean;
  parts: PartSpec[];
  paths: PathSpec[];
  views: Record<string, ViewSpec>;
  labelText: (id: string) => string;
  onSelect: (id: string | null) => void;
  /** Something in the place that answers to a touch just now. */
  onTouch?: (mark: string) => void;
  onProgress?: (fraction: number) => void;
  onContextLost?: () => void;
  /** The drawn heart contracts: seconds a full beat takes, and how far inside the body the picture is, 0..1. */
  /** Called before every picture with the place it is in, so that the page can put on the body of the person who is there. */
  onPlace?: (place?: PlaceId) => void;
  onBeat?: (seconds: number, inside: number) => void;
}

interface Part {
  spec: PartSpec;
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  u: PartUniforms;
  mode: PartMode;
  alpha: number;
  ghost: number;
  hi: number;
}

const damp = THREE.MathUtils.damp;
const HILITE = new THREE.Color('#f3c88a');
const SELECT = new THREE.Color('#a9d3c0');

/** How far a drag may take the camera, and how far it may step back to show every thing to touch. */
const FAR = 4.2,
  FAR_FOR_TOUCH = 9;

export class AnatomyEngine {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(30, 1, 0.03, 160);
  private readonly controls: OrbitControls;
  private readonly labels: LabelLayer;
  private readonly shared = createSharedUniforms();
  private readonly parts = new Map<string, Part>();
  private readonly paths = new Map<string, FlowPath>();
  private readonly raycaster = new THREE.Raycaster();
  private readonly resizeObserver: ResizeObserver;
  private readonly timer = new THREE.Timer();
  private envTarget: THREE.WebGLRenderTarget | null = null;
  private readonly key = new THREE.DirectionalLight('#fff1dd', 2.1);
  private readonly rim = new THREE.DirectionalLight('#8fc7ff', 1.3);
  private stage: Stage | null = null;
  /** Corner shadows, focus and glow; only on devices that keep up. */
  private lens: Lens | null = null;
  private readonly roomCache = new RoomCache();
  /** Drawn between the room and the body: once we look inside, no table, book or mattress stays in front of it. */
  private overRoom = new THREE.Mesh(
    new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(9), 3)),
    new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }),
  );
  /** The anatomy itself. It lies down when the person of the story does. */
  private readonly body = new THREE.Group();

  private state: SceneState | null = null;
  private selected: string | null = null;
  private isolated: string | null = null;
  private overrides: Record<string, PartMode> = {};
  private cutOverride: number | null = null;
  private motionOn = true;
  private speed = 1;
  private reduced: boolean;
  private viewId = '';
  /** The shot looks past a person at something far behind: the lens keeps all of it sharp. */
  private deep = false;
  private placeId = '';
  private touchKey = '';
  private inset = 0;
  private roof = 0;
  private tween: {
    fromT: THREE.Vector3;
    fromO: THREE.Spherical;
    toT: THREE.Vector3;
    toO: THREE.Spherical;
    fromF: number;
    toF: number;
    t: number;
  } | null = null;
  private heartPhase = 0;
  private breathPhase = 0;
  private hr = 70;
  private br = 14;
  private depth = 0.4;
  private tension = 0;
  private cut = 0;
  private dirty = true;
  private disposed = false;
  /** Being made ready behind the loading picture: nothing to draw yet. */
  private busy = false;
  private still = false;
  private frames = 0;
  private fps = 0;
  private fpsAt = performance.now();
  private pixelRatio = 1;
  private readonly governor: Governor;
  /** When the last picture was drawn, if the frame before this one drew one. */
  private drewAt: number | null = null;
  private shadowCount = 0;
  private shadowDue = true;
  private shadowLater = 0;
  private down: { x: number; y: number; t: number; id: number } | null = null;
  private pointers = new Set<number>();
  private triangles = 0;

  constructor(private readonly o: EngineOptions) {
    this.reduced = o.reducedMotion;
    this.renderer = new THREE.WebGLRenderer({ canvas: o.canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    const speed = savedSpeed();
    this.governor = new Governor(speed.at, speed.ceiling);
    this.setRatio();
    // Asking the chip how each shader compiled makes the page wait for it; only a developer needs the answer.
    this.renderer.debug.checkShaderErrors = import.meta.env.DEV;
    this.renderer.info.autoReset = false; // the lens draws several passes; all of them are one picture
    this.renderer.setClearColor(0, 0);
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.35;
    this.camera.layers.enable(OVERLAY);
    if (o.tier === 'high') {
      this.lens = new Lens(this.renderer);
      this.lens.light = !STEPS[this.governor.at]!.lens;
    }
    const { key, rim } = this;
    key.position.set(0.8, 1.2, 1.6);
    rim.position.set(-1.4, 0.6, -1.2);
    // Words are drawn apart from the scene; lights count there too, or half the shaders would exist twice.
    key.layers.enable(OVERLAY);
    rim.layers.enable(OVERLAY);
    key.layers.enable(ROOM);
    rim.layers.enable(ROOM);
    // Lights ride with the camera so the lit side always faces the learner.
    this.camera.add(key, rim, key.target, rim.target);
    key.target.position.set(0, 0, -1);
    rim.target.position.set(0, 0, -1);
    this.scene.add(this.camera, this.body, this.overRoom);
    this.overRoom.visible = false;
    this.overRoom.frustumCulled = false;
    this.overRoom.renderOrder = -1;
    this.overRoom.onBeforeRender = (r) => r.clearDepth();

    this.controls = new OrbitControls(this.camera, o.canvas);
    this.controls.enableDamping = !this.reduced;
    this.controls.dampingFactor = 0.09;
    this.controls.minDistance = 0.09;
    this.controls.maxDistance = FAR;
    this.controls.zoomSpeed = 0.8;
    this.controls.addEventListener('change', () => {
      this.dirty = true;
    });
    this.controls.addEventListener('start', () => {
      this.tween = null;
    });

    this.labels = new LabelLayer(o.labelRoot, (id) => this.pick(id));
    this.bindInput();
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(o.canvas.parentElement ?? o.canvas);
    this.resize();
    this.renderer.setAnimationLoop(this.frame);
  }

  /** Everything asked for has arrived, the later places included. */
  complete: Promise<void> = Promise.resolve();

  /** Resolves once the first place and the body can be shown; later places follow while the lesson runs. */
  async load(assets: AssetId[], places: PlaceId[] = [], casting: Partial<Record<PlaceId, Casting>> = {}): Promise<void> {
    // Nothing is drawn until everything has been asked for: a picture drawn half way makes the page wait for each shader.
    this.busy = true;
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const done = assets.map(() => 0);
    let people = 0;
    const steps = assets.length + (places.length ? 2 : 0);
    const report = () =>
      this.o.onProgress?.(Math.min(1, (done.reduce((a, b) => a + b, 0) + Math.min(places.length ? 2 : 0, people * 0.6)) / steps));
    if (places.length) {
      if (this.o.tier === 'high') {
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFShadowMap;
      }
      this.stage = new Stage({ loader, assetBase: this.o.assetBase, high: this.o.tier === 'high', renderer: this.renderer });
      this.scene.add(this.stage.group);
    }
    await Promise.all([
      this.studio(),
      this.flows(),
      this.stage?.load(places.slice(0, 1), casting, () => {
        people++;
        report();
      }),
      ...assets.map(async (asset, i) => {
        await this.fetchParts(loader, asset, (f) => {
          done[i] = f * 0.9;
          report();
        });
        done[i] = 1;
        report();
      }),
    ]);
    if (this.disposed) return;
    try {
      await this.warm(places[0]);
    } finally {
      this.busy = false;
    }
    if (this.disposed) return;
    if (this.state) this.applyState(this.state, true);
    this.dirty = true;
    this.complete = (async () => {
      for (const id of places.slice(1)) {
        await new Promise((r) => setTimeout(r, 250));
        if (this.disposed) return;
        await this.stage!.load([id], casting);
        if (this.disposed) return;
        await this.warm(id);
        if (this.disposed) return;
        if (this.state?.stage?.place === id) this.applyState(this.state, true);
      }
    })();
  }

  /** The soft light of the studio, made while the files are on their way. */
  private async studio() {
    const r = this.renderer,
      room = new RoomEnvironment(),
      speck = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });
    // The studio is only a soft glow from its lamps; plain matt walls give the same light from a far shorter shader.
    room.traverse((o) => {
      const m = o as THREE.Mesh,
        was = m.material as THREE.MeshStandardMaterial | undefined;
      if (was?.isMeshStandardMaterial) {
        m.material = new THREE.MeshLambertMaterial({
          color: was.color,
          side: was.side,
          emissive: was.emissive,
          emissiveIntensity: was.emissiveIntensity,
        });
        was.dispose();
      }
    });
    r.setRenderTarget(speck);
    r.compile(room, new THREE.PerspectiveCamera());
    r.setRenderTarget(null);
    speck.dispose();
    await shadersReady(r, () => !this.disposed);
    if (!this.disposed) {
      const pmrem = new THREE.PMREMGenerator(r);
      this.envTarget = pmrem.fromScene(room, 0.04);
      this.scene.environment = this.envTarget.texture;
      this.scene.environmentIntensity = 0.55;
      pmrem.dispose();
    }
    room.dispose();
  }

  private async flows() {
    for (const p of this.o.paths) {
      await pause();
      if (this.disposed) return;
      const path = new FlowPath(p);
      this.paths.set(p.id, path);
      this.body.add(path.group);
    }
  }

  private async fetchParts(loader: GLTFLoader, asset: AssetId, onProgress?: (f: number) => void) {
    const file = `${this.o.assetBase}models/${asset}${this.o.tier === 'lite' ? '.lite' : ''}.glb`;
    const gltf = await loader.loadAsync(file, (e) => onProgress?.(e.total ? e.loaded / e.total : 0.45));
    if (this.disposed) return;
    for (const spec of this.o.parts.filter((p) => p.asset === asset)) {
      const node = gltf.scene.getObjectByName(spec.id);
      const found =
        node &&
        ((node as THREE.Mesh).isMesh
          ? (node as THREE.Mesh)
          : (node.children.find((c) => (c as THREE.Mesh).isMesh) as THREE.Mesh | undefined));
      // A real mesh always wins over one drawn in code.
      const source = found ?? (spec.form ? buildForm(spec.form, this.o.tier) : undefined);
      if (!source) throw new Error(`3D part missing in asset: ${spec.id}`);
      this.addPart(spec, source);
      await pause();
      if (this.disposed) return;
    }
  }

  private readonly more = new Map<AssetId, Promise<void>>();
  /** Brings one more model file to a body that is already on the screen. Asked twice, it is fetched once; after a failure it may be asked again. */
  add(asset: AssetId): Promise<void> {
    let job = this.more.get(asset);
    if (!job) {
      job = (async () => {
        await this.fetchParts(new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), asset);
        if (this.disposed) return;
        // The shaders are made before the parts are shown, so the picture does not stop when they come.
        await this.ask(drawn(this.scene));
        if (this.disposed) return;
        this.refresh();
      })();
      this.more.set(asset, job);
      job.catch(() => this.more.delete(asset));
    }
    return job;
  }

  /** Asks for the shaders of these things in small helpings and waits until the chip has made them. `dress` puts the stage as it will be, and gives the way back. */
  private async ask(all: THREE.Object3D[], dress?: () => (() => void) | null) {
    const r = this.renderer;
    for (let i = 0; i < all.length; i += 6) {
      const was = r.getRenderTarget();
      if (this.lens) r.setRenderTarget(this.lens.canvas);
      const undo = dress?.();
      r.compile(some(all.slice(i, i + 6)), this.camera, this.scene);
      undo?.();
      r.setRenderTarget(was);
      await pause();
      if (this.disposed) return;
    }
    await shadersReady(r, () => !this.disposed);
  }

  /**
   * Has the graphics chip make everything ready for a place before it is shown: the light around it, every shader that
   * will be needed, looking inside included, and one drawing too small to see, so that nothing stops when a story plays.
   */
  private async warm(place?: PlaceId) {
    const { renderer: r, stage, scene, camera } = this;
    const quietly = (run: () => void) => {
      const was = r.getRenderTarget();
      if (this.lens) r.setRenderTarget(this.lens.canvas);
      run();
      r.setRenderTarget(was);
    };
    if (place) await stage?.prepare(place);
    if (this.disposed) return;
    // In small helpings, with a breath between: asked for all at once, the page stood still for a second and more.
    const all = drawn(scene),
      looks = place ? [false, true] : [false];
    for (const inside of looks) {
      await this.ask(all, () => (place && stage ? stage.showAll(place, inside) : null));
      if (this.disposed) return;
    }
    // Each new kind of shadow stops the page once; few at a time while they are new, many when they are not.
    let few = 4;
    for (const inside of looks)
      for (let i = 0, n = few; i < all.length; i += n, n = few) {
        const from = performance.now();
        quietly(() => {
          const undo = place && stage ? stage.showAll(place, inside) : null,
            hidden = [...this.parts.values()].map((p) => p.mesh).filter((m) => !m.visible),
            now = new Set(all.slice(i, i + n)),
            masks = all.map((o) => o.layers.mask);
          if (!inside) for (const m of hidden) m.visible = true;
          for (const o of all) if (!now.has(o)) o.layers.mask = 0;
          const whole = r.getViewport(new THREE.Vector4());
          if (this.lens) this.lens.canvas.viewport.set(0, 0, 8, 8);
          else r.setViewport(0, 0, 8, 8);
          if (this.lens) r.setRenderTarget(this.lens.canvas);
          r.shadowMap.needsUpdate = true;
          r.render(scene, camera);
          if (this.lens) this.lens.canvas.viewport.set(0, 0, this.lens.canvas.width, this.lens.canvas.height);
          else r.setViewport(whole);
          all.forEach((o, k) => (o.layers.mask = masks[k]!));
          for (const m of hidden) m.visible = false;
          undo?.();
        });
        // A picture of the story may be drawn before the next helping: with its own shadows, not with these few.
        this.shadowDue = true;
        few = performance.now() - from < 8 ? Math.min(32, few * 2) : Math.max(2, few >> 1);
        await pause();
        if (this.disposed) return;
      }
    if (this.lens) this.lens.render(scene, camera, 0);
    // Everything has been asked for; the loading picture stays until the chip has really done it.
    await chipDone(r, () => !this.disposed, 30000);
    // Time spent on getting ready says nothing about how fast the phone draws.
    this.frames = 0;
    this.fpsAt = performance.now();
    this.governor.settle();
    this.drewAt = null;
    this.shadowDue = true;
    this.dirty = true;
  }

  private addPart(spec: PartSpec, source: THREE.Mesh) {
    source.updateWorldMatrix(true, false);
    const src = source.geometry;
    const pos = src.getAttribute('position');
    const world = new Float32Array(pos.count * 3);
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++)
      v.fromBufferAttribute(pos, i)
        .applyMatrix4(source.matrixWorld)
        .toArray(world, i * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(world, 3));
    geometry.setAttribute('normal', src.getAttribute('normal'));
    geometry.setAttribute('color', src.getAttribute('color'));
    geometry.setIndex(src.getIndex());
    geometry.computeBoundingSphere();
    const { material, uniforms } = createTissueMaterial(spec, this.shared, this.o.tier);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = spec.id;
    mesh.visible = false;
    mesh.frustumCulled = false;
    mesh.raycast = acceleratedRaycast;
    this.body.add(mesh);
    this.triangles += (geometry.index?.count ?? 0) / 3;
    this.parts.set(spec.id, { spec, mesh, u: uniforms, mode: 'hidden', alpha: 0, ghost: 0, hi: 0 });
    // Authors give a rough spot; the label dot then sits on the nearest real surface point.
    for (const a of spec.anchors) {
      let best = Infinity;
      const [x, y, z] = a;
      for (let i = 0; i < world.length; i += 3) {
        const d = (world[i]! - x) ** 2 + (world[i + 1]! - y) ** 2 + (world[i + 2]! - z) ** 2;
        if (d < best) {
          best = d;
          a[0] = world[i]!;
          a[1] = world[i + 1]!;
          a[2] = world[i + 2]!;
        }
      }
    }
    this.labels.set(spec.id, this.o.labelText(spec.id), spec.anchors);
  }

  applyState(state: SceneState, instant = false) {
    // A new shot: its first pictures say nothing about speed, and its shadows are drawn now and once more when people have moved.
    this.governor.settle();
    this.shadowDue = true;
    this.shadowLater = performance.now() + 1500;
    this.o.onPlace?.(state.stage?.place);
    this.state = state;
    for (const part of this.parts.values()) part.mode = this.modeOf(part.spec.id);
    for (const [id, path] of this.paths) path.target = state.paths.includes(id) && !this.isolated ? 1 : 0;
    const labels = this.isolated ? [this.isolated] : state.labels.filter((id) => this.modeOf(id) !== 'hidden');
    if (this.selected && !labels.includes(this.selected) && this.modeOf(this.selected) !== 'hidden') labels.push(this.selected);
    this.labels.show(labels, this.selected);
    const before = this.stage?.presence ?? 0;
    this.stage?.apply(this.isolated ? null : (state.stage ?? null), instant || (before < 0.01 && !!state.stage));
    // The same name in another place is another view. A place still on its way counts as none, so its camera is set when it comes.
    const place = state.stage && this.stage?.has(state.stage.place) ? state.stage.place : '';
    const moved = place !== this.placeId;
    this.placeId = place;
    if (this.stage?.laid()) this.body.quaternion.copy(LAID);
    else this.body.quaternion.identity();
    this.body.updateMatrixWorld();
    // When the things to touch light up, the view widens until every one of them can be reached.
    const touchKey = state.stage?.touch?.join() ?? '';
    const asked = touchKey !== '' && this.touchKey === '';
    this.touchKey = touchKey;
    if (moved || state.view !== this.viewId || asked) this.setView(state.view, instant || (moved && !!place));
    if (instant) this.settle();
    this.dirty = true;
  }

  private modeOf(id: string): PartMode {
    if (this.isolated) return id === this.isolated ? 'solid' : 'hidden';
    return this.overrides[id] ?? this.state?.parts[id] ?? 'hidden';
  }

  private refresh() {
    if (this.state) this.applyState(this.state);
  }

  setLayerOverrides(overrides: Record<string, PartMode>) {
    this.overrides = { ...overrides };
    this.refresh();
  }

  setCutOverride(value: number | null) {
    this.cutOverride = value;
    this.dirty = true;
  }

  select(id: string | null) {
    this.selected = id;
    this.refresh();
  }

  isolate(id: string | null) {
    this.isolated = id;
    this.refresh();
    if (id) this.frameBounds(id);
    else this.setView(this.state?.view ?? this.viewId, false);
  }

  setMotion(on: boolean) {
    this.motionOn = on;
    this.dirty = true;
  }

  setSpeed(speed: number) {
    this.speed = speed;
  }

  setReducedMotion(on: boolean) {
    this.reduced = on;
    this.controls.enableDamping = !on;
    this.dirty = true;
  }

  /**
   * Height at the bottom of the picture that words and buttons cover. The subject moves up by half of it.
   * `roof` is the bar over the top: nothing to touch may end up under it.
   */
  setInset(px: number, roof = this.roof) {
    if (px === this.inset && roof === this.roof) return;
    this.inset = px;
    this.roof = roof;
    this.offsetView();
    // The words came up over things to touch: frame them again for the room that is left.
    if (this.touchKey && this.viewId && !this.isolated) this.setView(this.viewId, false);
    this.dirty = true;
  }

  private offsetView() {
    const { clientWidth: w, clientHeight: h } = this.o.canvas.parentElement ?? this.o.canvas;
    if (this.inset && h > this.inset) this.camera.setViewOffset(w, h, 0, this.inset / 2, w, h);
    else this.camera.clearViewOffset();
  }

  resetView() {
    this.setView(this.state?.view ?? this.viewId, false);
  }

  zoomBy(factor: number) {
    this.tween = null;
    const offset = this.camera.position.clone().sub(this.controls.target);
    offset.setLength(THREE.MathUtils.clamp(offset.length() * factor, this.controls.minDistance, this.controls.maxDistance));
    this.camera.position.copy(this.controls.target).add(offset);
    this.dirty = true;
  }

  rotateBy(dTheta: number, dPhi: number) {
    this.tween = null;
    const s = new THREE.Spherical().setFromVector3(this.camera.position.clone().sub(this.controls.target));
    s.theta += dTheta;
    s.phi = THREE.MathUtils.clamp(s.phi + dPhi, 0.08, Math.PI - 0.08);
    this.camera.position.setFromSpherical(s).add(this.controls.target);
    this.dirty = true;
  }

  private fitDistance(radius: number, fov: number) {
    const v = THREE.MathUtils.degToRad(fov / 2);
    const h = Math.atan(Math.tan(v) * this.camera.aspect);
    return radius / Math.sin(Math.min(v, h));
  }

  /**
   * On a tall screen a room cannot be seen by stepping back, there is a wall in the way.
   * The lens widens first, and only then does the camera move, by a little.
   */
  private fitShot(radius: number, fov: number) {
    const near = radius / Math.sin(THREE.MathUtils.degToRad(fov / 2)),
      want = radius * 0.8,
      a = this.camera.aspect;
    if (a >= 1) return { fov, distance: near };
    const half = Math.min(Math.atan(Math.tan(Math.asin(want / near)) / a), THREE.MathUtils.degToRad(Math.max(fov, 74) / 2));
    const seen = Math.atan(Math.tan(half) * a);
    return { fov: THREE.MathUtils.radToDeg(half) * 2, distance: Math.min(near * 1.2, Math.max(near * 0.9, want / Math.sin(seen))) };
  }

  /**
   * On a narrow screen a shot can leave a thing to touch just past the edge, or under the words. Then the camera moves
   * sideways and steps back, no more than it must, until each one is in the open part of the picture. `target` is moved
   * in place; the new distance is returned.
   */
  private fitMarks(target: THREE.Vector3, dir: THREE.Vector3, fov: number, distance: number) {
    const ids = this.touchKey ? this.touchKey.split(',') : [];
    const at = ids.map((id) => this.stage?.spot(id)).filter((v): v is THREE.Vector3 => !!v);
    const h = (this.o.canvas.parentElement ?? this.o.canvas).clientHeight || 1;
    // The words cover `inset` pixels at the bottom; the view offset already lifts the picture by half of that.
    const words = h > this.inset ? Math.min(0.8, this.inset / h) : 0;
    // Half a finger below the bar, so that the whole finger lands on the picture.
    const bar = Math.min(0.4, (2 * (this.roof + 24)) / h);
    return frameMarks(
      target,
      dir,
      at,
      fov,
      this.camera.aspect,
      { side: 0.86, low: -0.92 + words, top: 1 - Math.max(0.1, bar) - words },
      distance,
      FAR_FOR_TOUCH,
    );
  }

  private setView(id: string, instant: boolean) {
    const shot = this.stage?.shot(id, undefined, this.camera.aspect < 1);
    const view = this.o.views[id];
    if (!shot && !view) return;
    this.viewId = id;
    this.deep = shot?.deep ?? false;
    if (shot) {
      const f = this.fitShot(shot.radius, shot.fov);
      const d = this.fitMarks(shot.target, shot.dir, f.fov, f.distance);
      // A wide scene of things to touch may need the camera further back than a drag may take it.
      this.controls.maxDistance = this.touchKey ? Math.max(FAR, d * 1.02) : FAR;
      // Never behind the near wall. What the shorter way loses at the edges, a wider lens gives back.
      const inside = Math.min(d, this.stage!.indoors(shot.target, shot.dir, d));
      const fov = inside < d ? Math.min(Math.max(f.fov, 84), THREE.MathUtils.radToDeg(2 * Math.atan((Math.tan(THREE.MathUtils.degToRad(f.fov / 2)) * d) / inside))) : f.fov;
      return this.moveTo(shot.target, shot.dir, 0, instant, fov, inside);
    }
    if (!view) return;
    const target = new THREE.Vector3(...view.target).applyQuaternion(this.body.quaternion),
      dir = new THREE.Vector3(...view.dir).applyQuaternion(this.body.quaternion);
    // From straight above, the head of a lying person belongs at the top of the picture.
    if (this.stage?.laid()) dir.z = Math.max(dir.z, 0.12 * Math.abs(dir.y));
    this.controls.maxDistance = Math.max(FAR, this.fitDistance(view.radius, 30) * 1.02);
    this.moveTo(target, dir, view.radius, instant);
  }

  private frameBounds(id: string) {
    const sphere = this.parts.get(id)?.mesh.geometry.boundingSphere;
    if (sphere)
      this.moveTo(
        new THREE.Vector3().fromArray(worn([sphere.center.x, sphere.center.y, sphere.center.z])).applyQuaternion(this.body.quaternion),
        this.camera.position.clone().sub(this.controls.target),
        sphere.radius * 1.12,
        false,
      );
  }

  private moveTo(
    target: THREE.Vector3,
    dir: THREE.Vector3,
    radius: number,
    instant: boolean,
    fov = 30,
    distance = this.fitDistance(radius, fov),
  ) {
    // Spend whatever spin is left from the last drag, or it would push the view off its mark.
    this.controls.enableDamping = false;
    this.controls.update();
    this.controls.enableDamping = !this.reduced;
    const toO = new THREE.Spherical().setFromVector3(dir.setLength(distance));
    if (instant || this.reduced) {
      this.tween = null;
      this.setFov(fov);
      this.controls.target.copy(target);
      this.camera.position.setFromSpherical(toO).add(target);
      this.controls.update();
    } else {
      const fromO = new THREE.Spherical().setFromVector3(this.camera.position.clone().sub(this.controls.target));
      let d = toO.theta - fromO.theta;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      toO.theta = fromO.theta + d;
      this.tween = { fromT: this.controls.target.clone(), fromO, toT: target, toO, fromF: this.camera.fov, toF: fov, t: 0 };
    }
    this.dirty = true;
  }

  private setFov(fov: number) {
    this.camera.fov = fov;
    this.camera.updateProjectionMatrix();
  }

  /** Jumps every eased value to its target. Used for scrubbing, reduced motion and still images. */
  settle() {
    for (const part of this.parts.values()) this.easePart(part, 0, true);
    for (const path of this.paths.values()) path.update(0, false, true);
    const p = this.state?.physiology;
    if (p) {
      this.hr = p.heartRate;
      this.br = p.breathRate;
      this.depth = p.breathDepth;
      this.tension = p.tension;
    }
    this.cut = this.cutOverride ?? this.state?.cut ?? 0;
  }

  private easePart(part: Part, dt: number, instant: boolean): boolean {
    const wantA = part.mode === 'hidden' ? 0 : 1;
    const wantG = part.mode === 'ghost' ? 1 : part.mode === 'solid' ? 0 : part.ghost;
    const isSel = part.spec.id === this.selected;
    const wantH = isSel ? 0.8 : this.state?.highlight.includes(part.spec.id) && !this.isolated ? 1 : 0;
    const a = instant ? wantA : damp(part.alpha, wantA, 6, dt);
    const g = instant ? wantG : damp(part.ghost, wantG, 6, dt);
    const h = instant ? wantH : damp(part.hi, wantH, 6, dt);
    const moved = Math.abs(a - part.alpha) + Math.abs(g - part.ghost) + Math.abs(h - part.hi) > 1e-4;
    part.alpha = Math.abs(a - wantA) < 0.004 ? wantA : a;
    part.ghost = Math.abs(g - wantG) < 0.004 ? wantG : g;
    part.hi = h;
    part.u.uAlpha.value = part.alpha;
    part.u.uGhost.value = part.ghost;
    part.u.uHi.value = part.hi;
    part.u.uHiColor.value.copy(isSel ? SELECT : HILITE);
    const { mesh } = part;
    mesh.visible = part.alpha > 0.003;
    const opaque = part.alpha === 1 && part.ghost === 0 && part.spec.id !== 'skin';
    if (mesh.material.transparent === opaque) {
      // Same shader either way, only the way it is laid on the picture changes.
      mesh.material.transparent = !opaque;
      mesh.material.blending = opaque ? THREE.NoBlending : THREE.NormalBlending;
    }
    mesh.material.depthWrite = part.ghost < 0.5 && part.alpha > 0.5;
    mesh.renderOrder = part.spec.motion === 'skin' ? 12 : part.ghost > 0.5 ? 10 : 0;
    return moved;
  }

  private readonly frame = (now: number) => {
    if (this.disposed) return;
    this.timer.update(now);
    if (this.busy) return;
    if (!this.step(Math.min(this.timer.getDelta(), 0.1))) {
      this.drewAt = null;
      return;
    }
    this.draw();
    if (this.still) return;
    this.measure(now);
    // Only the gap between two pictures drawn one after the other says how fast this phone is.
    const gap = this.drewAt === null ? null : now - this.drewAt;
    this.drewAt = now;
    if (gap === null) return;
    if (gap > 1000)
      this.governor.settle(); // the app was away
    else if (this.governor.frame(gap)) this.applyStep();
  };

  /** Moves everything forward by dt seconds. Returns whether the picture changed. */
  private step(dt: number): boolean {
    const p = this.state?.physiology;
    let active = this.dirty;
    this.dirty = false;

    for (const part of this.parts.values()) active = this.easePart(part, dt, this.reduced) || active;
    const animate = this.motionOn && !this.reduced;
    const mdt = dt * this.speed;
    for (const path of this.paths.values()) active = path.update(mdt, animate, this.reduced) || active;

    if (p) {
      const rate = this.state?.ease ? 3 / this.state.ease : 1.6;
      this.hr = damp(this.hr, p.heartRate, rate, dt);
      this.br = damp(this.br, p.breathRate, rate, dt);
      this.depth = damp(this.depth, p.breathDepth, rate, dt);
      this.tension = damp(this.tension, p.tension, rate, dt);
      const cut = this.cutOverride ?? this.state!.cut;
      const c = this.reduced ? cut : damp(this.cut, cut, 5, dt);
      if (Math.abs(c - this.cut) > 1e-4) active = true;
      this.cut = c;
    }
    if (animate) {
      const was = this.heartPhase;
      const hr = this.hr * (1 + 0.05 * Math.sin(this.breathPhase * Math.PI * 2));
      this.heartPhase = (was + (mdt * hr) / 60) % 1;
      if (was < 0.17 && this.heartPhase >= 0.17) this.o.onBeat?.(60 / hr / this.speed, this.state?.stage ? this.state.stage.inside : 1);
      this.breathPhase = (this.breathPhase + (mdt * this.br) / 60) % 1;
      this.shared.uTime.value += mdt;
      active = true;
    }
    const bump = (x: number, a: number, b: number) =>
      THREE.MathUtils.smoothstep(x, a, a + 0.09) * (1 - THREE.MathUtils.smoothstep(x, b - 0.16, b));
    // Atria contract first, ventricles a moment later.
    this.shared.uBeatA.value = this.reduced ? 0 : bump(this.heartPhase, 0.02, 0.26);
    this.shared.uBeatV.value = this.reduced ? 0 : bump(this.heartPhase, 0.17, 0.55);
    this.shared.uBreath.value = this.reduced ? 0.3 : (0.5 - 0.5 * Math.cos(this.breathPhase * Math.PI * 2)) * this.depth * 1.6;
    this.shared.uTension.value = this.tension;
    this.shared.uTremor.value = animate ? this.tension : 0;
    for (const part of this.parts.values()) part.u.uCut.value = this.cut;
    if (this.stage) {
      const on = this.stage.update(
        dt,
        { breath: this.shared.uBreath.value, beat: this.shared.uBeatV.value, tremor: this.shared.uTremor.value, camera: this.camera },
        animate,
        this.reduced,
      );
      // A place brings its own light; the studio light of the anatomy steps back for it.
      const away = this.stage.presence * (1 - (this.state?.stage?.inside ?? 0) * 0.6);
      const air = 1 - (1 - this.stage.air) * away;
      this.key.intensity = 2.1 * (1 - 0.78 * away) * air;
      this.rim.intensity = 1.3 * (1 - 0.8 * away) * air;
      this.scene.environmentIntensity = 0.55 * (1 - 0.68 * away) * air;
      this.overRoom.visible = on && (this.state?.stage?.inside ?? 0) > 0.02;
      active = active || on;
    }

    if (this.tween) {
      const tw = this.tween;
      tw.t = Math.min(1, tw.t + dt / 2.4);
      const e = tw.t < 0.5 ? 4 * tw.t ** 3 : 1 - (-2 * tw.t + 2) ** 3 / 2;
      this.controls.target.lerpVectors(tw.fromT, tw.toT, e);
      const s = new THREE.Spherical(
        THREE.MathUtils.lerp(tw.fromO.radius, tw.toO.radius, e),
        THREE.MathUtils.lerp(tw.fromO.phi, tw.toO.phi, e),
        THREE.MathUtils.lerp(tw.fromO.theta, tw.toO.theta, e),
      );
      this.camera.position.setFromSpherical(s).add(this.controls.target);
      if (tw.fromF !== tw.toF) this.setFov(THREE.MathUtils.lerp(tw.fromF, tw.toF, e));
      if (tw.t >= 1) this.tween = null;
      active = true;
    }
    this.controls.update();
    return active || this.dirty;
  }

  private draw() {
    // People move slowly; their shadows may follow at every second picture, which halves that work.
    const shadow = this.renderer.shadowMap;
    const every = STEPS[this.governor.at]!.shadowEvery;
    shadow.autoUpdate = false;
    this.shadowCount++;
    const later = this.shadowLater > 0 && performance.now() > this.shadowLater;
    if (later) this.shadowLater = 0;
    shadow.needsUpdate = this.still || this.shadowDue || later || (every > 0 && this.shadowCount % every === 0);
    this.shadowDue = false;
    this.renderer.info.reset();
    if (this.lens) {
      const there = this.stage?.presence ?? 0,
        inside = this.state?.stage?.inside ?? 0;
      this.lens.how.set(0.9, this.deep ? 0 : there * (1 - THREE.MathUtils.smoothstep(inside, 0.1, 0.6)), 0.045);
      this.lens.focus = this.camera.position.distanceTo(this.controls.target);
      this.lens.render(this.scene, this.camera, this.shared.uTime.value);
    } else {
      const room = !this.still && this.stage?.room;
      if (room)
        this.roomCache.render(this.renderer, this.scene, this.camera, room, [
          ...this.stage!.lightNow(),
          this.key.intensity,
          this.rim.intensity,
          this.scene.environmentIntensity,
          (this.state?.stage?.inside ?? 0) > 0.02 ? 1 : 0,
        ]);
      else this.renderer.render(this.scene, this.camera);
    }
    const size = this.o.canvas;
    this.labels.layout(this.camera, size.clientWidth, size.clientHeight, this.body.quaternion, this.inset, this.roof);
  }

  /** Stops live playback and draws one exact moment of a state. Used to make the still images. */
  freeze(state: SceneState, seconds: number) {
    this.renderer.setAnimationLoop(null);
    this.still = true;
    this.setMotion(true);
    this.applyState(state, true);
    for (let t = 0; t < seconds; t += 1 / 30) this.step(1 / 30);
    this.draw();
  }

  /** Counts pictures a second, for stats(). */
  private measure(now: number) {
    this.frames++;
    if (now - this.fpsAt < 1000) return;
    this.fps = (this.frames * 1000) / (now - this.fpsAt);
    this.frames = 0;
    this.fpsAt = now;
  }

  private setRatio() {
    const step = STEPS[this.governor.at]!;
    // A desk screen at the top step keeps its full sharpness.
    const cap = !isTouch() && this.governor.at === STEPS.length - 1 ? 2 : step.ratio;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, cap);
    this.renderer.setPixelRatio(this.pixelRatio);
  }

  /** The governor moved: a lighter or a richer picture from now on. */
  private applyStep() {
    this.setRatio();
    if (this.lens) this.lens.light = !STEPS[this.governor.at]!.lens;
    this.resize();
    this.shadowDue = true;
    this.dirty = true;
    keepSpeed(this.governor.save());
  }

  private resize() {
    const box = this.o.canvas.parentElement ?? this.o.canvas;
    const w = Math.max(1, box.clientWidth);
    const h = Math.max(1, box.clientHeight);
    const before = this.camera.aspect;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.offsetView();
    if (Math.abs(before - this.camera.aspect) > 0.01 && this.viewId && !this.isolated) this.setView(this.viewId, true);
    this.dirty = true;
  }

  private pick(id: string | null) {
    this.selected = id;
    this.refresh();
    this.o.onSelect(id);
  }

  private hit(clientX: number, clientY: number): string | null {
    const r = this.o.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    this.raycaster.setFromCamera(ndc, this.camera);
    const targets: THREE.Object3D[] = [];
    for (const part of this.parts.values()) {
      // Ghost parts are see-through, so touches pass through them to what the learner sees.
      if (part.mode !== 'solid') continue;
      const g = part.mesh.geometry as THREE.BufferGeometry & { boundsTree?: MeshBVH };
      g.boundsTree ??= new MeshBVH(g, { indirect: true });
      // The graphics card draws the part where this body holds it, so the finger looks for it there too.
      const c = (g.boundingSphere ?? (g.computeBoundingSphere(), g.boundingSphere!)).center,
        [x, y, z, sx, sz, sy] = worn([c.x, c.y, c.z]);
      part.mesh.updateWorldMatrix(true, false);
      part.mesh.matrixWorld.multiply(new THREE.Matrix4().makeScale(sx, sy, sz).setPosition(x - c.x * sx, y - c.y * sy, z - c.z * sz));
      targets.push(part.mesh);
    }
    const hits = this.raycaster.intersectObjects(targets, false);
    for (const t of targets) t.updateWorldMatrix(false, false);
    for (const h of hits) {
      const part = this.parts.get(h.object.name)!;
      if (part.spec.cuttable && h.point.x > THREE.MathUtils.lerp(0.085, 0.0015, this.cut)) continue;
      return part.spec.id;
    }
    return null;
  }

  /** A finger is wide, so the nearest spot within about a thumb's width counts. */
  private touched(clientX: number, clientY: number): string | null {
    const r = this.o.canvas.getBoundingClientRect();
    return (
      this.stage?.touched(
        ((clientX - r.left) / r.width) * 2 - 1,
        -((clientY - r.top) / r.height) * 2 + 1,
        this.camera,
        r.width / r.height,
        84 / r.height,
      ) ?? null
    );
  }

  private readonly onDown = (e: PointerEvent) => {
    this.pointers.add(e.pointerId);
    this.down = this.pointers.size === 1 ? { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId } : null;
  };

  private readonly onUp = (e: PointerEvent) => {
    this.pointers.delete(e.pointerId);
    const d = this.down;
    this.down = null;
    if (
      e.type !== 'pointerup' ||
      !d ||
      d.id !== e.pointerId ||
      performance.now() - d.t > 500 ||
      Math.hypot(e.clientX - d.x, e.clientY - d.y) > 9
    )
      return;
    const mark = this.touched(e.clientX, e.clientY);
    if (mark) this.o.onTouch?.(mark);
    else this.pick(this.hit(e.clientX, e.clientY));
  };

  private readonly onKey = (e: KeyboardEvent) => {
    const r = 0.16;
    const act: Record<string, () => void> = {
      ArrowLeft: () => this.rotateBy(-r, 0),
      ArrowRight: () => this.rotateBy(r, 0),
      ArrowUp: () => this.rotateBy(0, -r),
      ArrowDown: () => this.rotateBy(0, r),
      '+': () => this.zoomBy(0.86),
      '=': () => this.zoomBy(0.86),
      '-': () => this.zoomBy(1.16),
      '0': () => this.resetView(),
      Home: () => this.resetView(),
      Escape: () => this.pick(null),
    };
    const fn = act[e.key];
    if (!fn) return;
    e.preventDefault();
    e.stopPropagation();
    fn();
  };

  private readonly onLost = (e: Event) => {
    e.preventDefault();
    this.o.onContextLost?.();
  };

  private bindInput() {
    const c = this.o.canvas;
    c.addEventListener('pointerdown', this.onDown);
    c.addEventListener('pointerup', this.onUp);
    c.addEventListener('pointercancel', this.onUp);
    c.addEventListener('keydown', this.onKey);
    c.addEventListener('webglcontextlost', this.onLost);
  }

  /** Where a part's label anchor, or a spot in the place, is on screen; used by automated tests to touch the real thing. */
  screenPoint(id: string): { x: number; y: number } | null {
    const part = this.parts.get(id),
      v = part ? new THREE.Vector3(...part.spec.anchors[0]!).applyQuaternion(this.body.quaternion) : this.stage?.spot(id);
    if (!v) return null;
    const r = this.o.canvas.getBoundingClientRect();
    v.project(this.camera);
    return { x: r.left + (v.x * 0.5 + 0.5) * r.width, y: r.top + (-v.y * 0.5 + 0.5) * r.height };
  }

  cameraState() {
    return { position: this.camera.position.toArray(), target: this.controls.target.toArray(), moving: this.tween !== null };
  }

  partState(id: string) {
    const p = this.parts.get(id);
    return p ? { mode: p.mode, alpha: p.alpha, highlight: p.hi } : null;
  }

  stats(): EngineStats {
    const i = this.renderer.info;
    return {
      tier: this.o.tier,
      triangles: this.triangles + (this.stage?.triangles() ?? 0),
      calls: i.render.calls,
      geometries: i.memory.geometries,
      textures: i.memory.textures,
      fps: Math.round(this.fps),
      pixelRatio: this.pixelRatio,
    };
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.renderer.setAnimationLoop(null);
    this.resizeObserver.disconnect();
    const c = this.o.canvas;
    c.removeEventListener('pointerdown', this.onDown);
    c.removeEventListener('pointerup', this.onUp);
    c.removeEventListener('pointercancel', this.onUp);
    c.removeEventListener('keydown', this.onKey);
    c.removeEventListener('webglcontextlost', this.onLost);
    this.controls.dispose();
    this.labels.dispose();
    for (const part of this.parts.values()) {
      part.mesh.geometry.dispose();
      part.mesh.material.dispose();
    }
    for (const path of this.paths.values()) path.dispose();
    this.stage?.dispose();
    this.lens?.dispose();
    this.roomCache.dispose();
    this.parts.clear();
    this.envTarget?.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}
