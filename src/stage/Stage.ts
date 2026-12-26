import * as THREE from 'three';
import type { GLTFLoader, GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Figure } from './Figure';
import { facePictures, type FacePictures } from './surface';
import { partLeaves, placeUniforms } from './kit';
import { PLACES } from './places';
import { BORROWED } from './young';
import type { PlaceId } from './places/ids';
import { EMPTY_STAGE, type StageState } from './state';
import type { CastMember, Casting, Place } from './places/types';
import { OVERLAY } from '../engine/lens';
import { ROOM } from '../engine/roomCache';
import { isTouch } from '../engine/speed';
import { shadersReady } from '../engine/ready';
import { isLying, isStanding, type PoseId } from './poses';

export interface StageDrive {
  breath: number;
  beat: number;
  tremor: number;
  camera: THREE.PerspectiveCamera;
}
/** Eye point of the anatomy, which never moves. The place is laid around it. */
const ANATOMY_EYE = new THREE.Vector3(0, 1.592, 0.068);
/** Seconds between two things that are named one after another. */
const GAP = 1.15;
export const STAGE_SCALE = 1.066;
/** Marks that sit on the shell of a room and move with it. */
const WALLS = new Set(['door', 'window', 'fan']);
/** Things that show it themselves when they are named: water boils over, a leaf falls. */
const OWN = new Set([
  'pot',
  'leaf',
  'weight',
  'mind',
  'body',
  'curtain',
  'belly',
  'bird',
  'cloud',
  'ember',
  'bell',
  'hollow',
  'wet',
  'sounds',
  'whisper',
  'shut',
  'dark',
  'open',
]);
/** Turns a standing body onto its back, head away from the front. */
export const LAID = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
const damp = THREE.MathUtils.damp;
/** How strongly the surroundings light things. */
const AROUND = 1.1;

interface Mark {
  at: readonly [number, number, number];
  sprite: THREE.Sprite;
  ring: THREE.Mesh | null;
  now: number;
}
interface Thought {
  sprite: THREE.Sprite;
  now: number;
  text: string;
}

/** The camera keeps this far, in metres, from a wall behind it. */
const WALL_ROOM = 0.14;

export class Stage {
  readonly group = new THREE.Group();
  private readonly places = new Map<PlaceId, Built>();
  private current: Built | null = null;
  private state: StageState | null = null;
  private readonly u = placeUniforms();
  private readonly gltf = new Map<string, Promise<GLTF>>();
  private pictures: Promise<FacePictures> | null = null;
  private readonly halo = haloTexture();
  private readonly sun = new THREE.DirectionalLight();
  private readonly fill = new THREE.HemisphereLight();
  private readonly thoughts: Thought[] = [];
  private gone = false;
  private readonly loading = new Map<PlaceId, Promise<void>>();
  private stretch = 0;
  private glowKey = '';
  private glowAt = 0;
  private time = 0;
  /** 0..1, how much of the light belongs to the place rather than to the anatomy view. */
  presence = 0;
  /** How much of the studio light the place keeps; less at night. */
  air = 1;

  constructor(private readonly o: { loader: GLTFLoader; assetBase: string; high: boolean; renderer: THREE.WebGLRenderer }) {
    this.group.scale.setScalar(STAGE_SCALE);
    this.sun.castShadow = o.high;
    const shadowSize = isTouch() ? 1024 : 2048;
    this.sun.shadow.mapSize.set(shadowSize, shadowSize);
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.012;
    this.sun.shadow.radius = 4;
    const c = this.sun.shadow.camera;
    c.left = -2.6;
    c.right = 2.6;
    c.top = 2.6;
    c.bottom = -2.6;
    c.near = 0.5;
    c.far = 12;
    this.sun.layers.enable(OVERLAY);
    this.fill.layers.enable(OVERLAY);
    this.sun.layers.enable(ROOM);
    this.fill.layers.enable(ROOM);
    this.group.add(this.sun, this.sun.target, this.fill);
  }

  /** Fetches the people and builds the rooms a lesson needs. */
  async load(ids: PlaceId[], casting: Partial<Record<PlaceId, Casting>> = {}, onStep?: () => void): Promise<void> {
    const pictures = await (this.pictures ??= facePictures(this.o.assetBase));
    for (const id of ids) {
      if (this.gone) return;
      if (this.places.has(id)) continue;
      // Asked for twice at once, a room is still built only once.
      const pending = this.loading.get(id);
      if (pending) {
        await pending;
        continue;
      }
      const job = this.build(id, casting, pictures, onStep);
      this.loading.set(id, job);
      try {
        await job;
      } finally {
        this.loading.delete(id);
      }
    }
  }

  private async build(id: PlaceId, casting: Partial<Record<PlaceId, Casting>>, pictures: FacePictures, onStep?: () => void): Promise<void> {
    const place = PLACES[id]({ high: this.o.high, u: this.u });
    partLeaves(place.group);
    await new Promise((go) => setTimeout(go));
    const parts = casting[id] ?? {};
    const cast = place.cast
      .filter((c) => (this.o.high || !c.extra) && parts[c.id] !== null)
      .map((c) => ({ ...c, who: parts[c.id] ?? c.who }));
    const people = new Map<string, { figure: Figure; spec: CastMember }>();
    await Promise.all(
      cast.map(async (c, i) => {
        const lent = BORROWED[c.who],
          g = await this.person(lent?.from ?? c.who);
        const figure = new Figure(g, { ...lent?.look, ...c.look }, i + 1, this.o.high, c.pose, pictures);
        figure.root.position.set(...c.at);
        figure.root.rotation.y = c.turn * THREE.MathUtils.DEG2RAD;
        await figure.lighten();
        people.set(c.id, { figure, spec: c });
        onStep?.();
      }),
    );
    const root = new THREE.Group();
    root.visible = false;
    root.add(place.group, ...[...people.values()].map((p) => p.figure.root));
    const marks = new Map<string, Mark>();
    for (const [k, at] of Object.entries(place.marks)) {
      const flat = k === 'feet';
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.halo,
          color: k.startsWith('hot') ? '#ff5f3c' : '#ffd89a',
          transparent: true,
          opacity: 0,
          depthWrite: false,
          depthTest: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      sprite.position.set(...at);
      sprite.renderOrder = 20;
      sprite.visible = false;
      sprite.layers.set(OVERLAY);
      let ring: THREE.Mesh | null = null;
      if (flat) {
        ring = new THREE.Mesh(
          new THREE.RingGeometry(0.16, 0.3, 48, 1).rotateX(-Math.PI / 2),
          new THREE.MeshBasicMaterial({
            color: '#ffd89a',
            transparent: true,
            opacity: 0,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        );
        ring.position.set(...at);
        ring.renderOrder = 6;
        root.add(ring);
      }
      root.add(sprite);
      marks.set(k, { sprite, ring, now: 0, at });
    }
    this.group.add(root);
    const b: Built = { id, place, root, people, marks };
    this.align(b);
    // Glass is drawn once, not back and front: it needs one shader instead of three.
    place.group.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.Material | undefined;
      if (m && !Array.isArray(m)) m.forceSinglePass = true;
    });
    // A place is drawn before the body, so that looking inside can wipe the room's depth away between them.
    root.traverse((o) => {
      if ((o as THREE.Group).isGroup) o.renderOrder = -1;
    });
    // The page was left while this room was on its way: what was made for it is let go, not kept in memory.
    if (this.gone) {
      this.group.remove(root);
      free(root);
      return;
    }
    this.places.set(id, b);
    if (this.state?.place === id) this.apply(this.state, true);
  }

  private person(who: string) {
    let g = this.gltf.get(who);
    if (!g) {
      g = this.o.loader.loadAsync(`${this.o.assetBase}models/people/${who}.glb`);
      this.gltf.set(who, g);
    }
    return g;
  }

  /** Moves the whole place so that the main person's eyes meet the eyes of the anatomy. */
  private align(b: Built) {
    const hero = b.people.get(b.place.hero)!.figure,
      pose = b.place.cast.find((c) => c.id === b.place.hero)!.pose;
    b.laid = isLying(pose);
    hero.setPose(b.laid ? 'asleep' : isStanding(pose) ? 'stand' : 'sit', true);
    hero.straight = 1;
    hero.update(0, { breath: 0, tremor: 0, time: 0, still: true });
    const eye = hero.eyeAt().add(hero.root.position);
    hero.straight = 0;
    b.offset = (b.laid ? ANATOMY_EYE.clone().applyQuaternion(LAID) : ANATOMY_EYE.clone()).sub(eye.multiplyScalar(STAGE_SCALE));
  }

  /** Whether the main person of this place lies down, so that the anatomy has to lie down too. */
  laid(place?: PlaceId) {
    return (place ? this.places.get(place) : this.current)?.laid ?? false;
  }

  get views() {
    return this.current?.place.shots;
  }
  /** A shot in the coordinates of the anatomy scene, or null when the id is not one. */
  shot(id: string, place?: PlaceId, tall = false): { target: THREE.Vector3; dir: THREE.Vector3; radius: number; fov: number; deep: boolean } | null {
    const b = place ? this.places.get(place) : this.current;
    const s = b?.place.shots[id];
    if (!b || !s) return null;
    return {
      target: new THREE.Vector3(...((tall && (s.onTall?.target ?? s.tall)) || s.target)).multiplyScalar(STAGE_SCALE).add(b.offset!),
      dir: new THREE.Vector3(...((tall && s.onTall?.dir) || s.dir)),
      radius: ((tall && s.onTall?.radius) || s.radius) * STAGE_SCALE,
      fov: s.fov ?? 30,
      deep: s.deep ?? false,
    };
  }

  /**
   * How far the camera may stand from `target` along `dir` and still be in the room. On a tall screen a shot steps back,
   * and a few centimetres too many put it behind the near wall: the picture is then nothing but plaster.
   * A wall is what three rays side by side all meet, near the camera's end; a thing somebody holds is not.
   */
  indoors(target: THREE.Vector3, dir: THREE.Vector3, distance: number): number {
    const b = this.current;
    if (!b) return distance;
    const figures = new Set<THREE.Object3D>([...b.people.values()].map((p) => p.figure.root));
    const solid: THREE.Mesh[] = [];
    const walk = (o: THREE.Object3D) => {
      if (figures.has(o) || !o.visible) return;
      const m = o as THREE.Mesh;
      if (m.isMesh && !(m as unknown as THREE.SkinnedMesh).isSkinnedMesh && !(m.material as THREE.Material).transparent) solid.push(m);
      o.children.forEach(walk);
    };
    walk(b.root);
    b.root.updateWorldMatrix(true, true);
    const d = dir.clone().normalize(),
      side = new THREE.Vector3(d.z, 0, -d.x).normalize().multiplyScalar(0.3),
      ray = new THREE.Raycaster();
    ray.near = distance * 0.7;
    ray.far = distance + WALL_ROOM;
    let near = Infinity;
    for (const k of [0, -1, 1]) {
      ray.set(target.clone().addScaledVector(side, k), d);
      const hit = ray.intersectObjects(solid, false)[0];
      if (!hit) return distance;
      near = Math.min(near, hit.distance);
    }
    return near - WALL_ROOM;
  }

  apply(state: StageState | null, instant: boolean) {
    this.state = state;
    const next = state ? (this.places.get(state.place) ?? null) : null;
    if (next !== this.current) {
      if (this.current) this.current.root.visible = false;
      this.current = next;
      if (next) {
        next.root.visible = true;
        this.group.position.copy(next.offset!);
        this.light(next);
        if (!next.around) this.surround(next);
      }
      instant = true;
    }
    // The lamps stay in the scene, dark, when no place is shown: the number of lights is part of every shader.
    if (!next || !state) {
      this.sun.intensity = this.fill.intensity = 0;
      for (const t of this.thoughts) t.sprite.visible = false;
      return;
    }
    for (const [id, p] of next.people) {
      p.figure.root.visible = !state.away.includes(id);
      p.figure.setPose(state.poses[id] ?? p.spec.pose, instant);
      const hero = id === next.place.hero;
      p.figure.xrayGoal = hero ? state.inside : 0;
      p.figure.fade = hero ? 0 : state.inside;
      p.figure.stare = hero ? 0 : state.stare * this.towardsHero(p.spec, state.poses[id] ?? p.spec.pose);
      p.figure.stareUp = hero ? 0 : state.stare;
      p.figure.glowGoal = state.glow.includes(id) ? 1 : 0;
      p.figure.talk = state.talk === id;
      p.figure.drainGoal = state.pale;
      if (instant) p.figure.settle();
    }
    if (this.glowKey !== state.glow.join()) {
      this.glowKey = state.glow.join();
      this.glowAt = this.time;
    }
    this.think(state.thoughts, instant);
    if (instant) {
      this.u.uDim.value = state.inside;
      this.u.uMood.value = state.mood;
      this.u.uPale.value = state.pale;
      this.stretch = state.stretch;
      for (const [k, m] of next.marks) m.now = state.glow.includes(k) ? 1 : 0;
      for (const t of this.thoughts) t.now = state.thoughts.includes(t.text) ? 1 : 0;
    }
  }

  private light(b: Built) {
    const l = b.place.light;
    this.sun.color.set(l.sun);
    this.sun.position.set(...l.sunAt);
    this.sun.target.position.set(0.4, 0.7, 0);
    this.fill.color.set(l.sky);
    this.fill.groundColor.set(l.ground);
    this.air = l.air ?? 1;
  }

  /** Works out the light around a place before anyone sees it. */
  async prepare(id: PlaceId): Promise<void> {
    const b = this.places.get(id);
    if (!b || b.around) return;
    // Its few plain shaders first, so that taking the picture does not make the page wait for them.
    const { renderer } = this.o,
      speck = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });
    this.aside(b, () =>
      this.plainly(b, (top) => {
        const was = renderer.getRenderTarget();
        renderer.setRenderTarget(speck);
        renderer.compile(top, new THREE.PerspectiveCamera());
        renderer.setRenderTarget(was);
      }),
    );
    speck.dispose();
    await shadersReady(renderer, () => !this.gone);
    // The story may have come here meanwhile, and taken the picture itself.
    if (this.gone || b.around) return;
    this.aside(b, () => this.surround(b));
  }

  /** Does something with a place as if it were the one shown, and leaves the one that is shown as it was. */
  private aside(b: Built, run: () => void) {
    const now = this.current;
    if (now === b) return run();
    const at = this.group.position.clone(),
      power = [this.sun.intensity, this.fill.intensity],
      air = this.air;
    if (now) now.root.visible = false;
    b.root.visible = true;
    this.group.position.copy(b.offset!);
    this.light(b);
    run();
    b.root.visible = false;
    this.group.position.copy(at);
    this.air = air;
    [this.sun.intensity, this.fill.intensity] = power as [number, number];
    if (now) {
      now.root.visible = true;
      this.light(now);
    }
  }

  /** Shows every single thing of a place at once, and nothing else, for the first secret drawing. Returns the way back. */
  showAll(id: PlaceId, inside: boolean): () => void {
    const b = this.places.get(id);
    if (!b) return () => undefined;
    const was: [THREE.Object3D, boolean, boolean][] = [],
      now = this.current,
      at = this.group.position.clone();
    b.root.traverse((o) => {
      was.push([o, o.visible, o.frustumCulled]);
      o.visible = true;
      o.frustumCulled = false;
    });
    const others = [...this.places.values()].filter((x) => x !== b).map((x) => [x.root, x.root.visible] as const);
    for (const [r] of others) r.visible = false;
    b.root.visible = true;
    this.group.position.copy(b.offset!);
    for (const p of b.people.values()) p.figure.preview(inside);
    if (now !== b) this.light(b);
    return () => {
      for (const [o, v, f] of was) {
        o.visible = v;
        o.frustumCulled = f;
      }
      for (const [r, v] of others) r.visible = v;
      for (const p of b.people.values()) p.figure.preview(null);
      this.group.position.copy(at);
      if (now && now !== b) this.light(now);
    };
  }

  /** Shows a place without its people and in plain colours for as long as `run` takes, for the picture taken all round. */
  private plainly(b: Built, run: (top: THREE.Scene) => void) {
    const l = b.place.light,
      hidden = [...b.people.values()].map((p) => p.figure.root),
      was = hidden.map((h) => h.visible),
      top = new THREE.Scene(),
      up = this.group.parent,
      was3 = [this.u.uDim.value, this.u.uMood.value, this.u.uPale.value];
    for (const h of hidden) h.visible = false;
    for (const m of b.marks.values()) {
      m.sprite.visible = false;
      if (m.ring) m.ring.visible = false;
    }
    this.u.uDim.value = this.u.uMood.value = this.u.uPale.value = 0;
    this.sun.intensity = l.sunPower;
    this.fill.intensity = l.fill;
    b.place.update(0, 0, false, 0, this.state?.place === b.id ? this.state : { ...EMPTY_STAGE, place: b.id }, true);
    // For this blurred picture things need their colours, not their grain: one short shader instead of a second set of long ones.
    const real: [THREE.Mesh, THREE.Material][] = [],
      plain = (b.plain ??= new Map());
    b.root.traverse((o) => {
      const mesh = o as THREE.Mesh,
        m = mesh.material as THREE.MeshStandardMaterial | undefined;
      if (!m?.isMeshStandardMaterial) return;
      real.push([mesh, m]);
      const have = plain.get(m);
      if (have) {
        mesh.material = have;
        return;
      }
      const p = new THREE.MeshLambertMaterial({
        color: m.color.clone().multiplyScalar(0.92),
        vertexColors: m.vertexColors,
        map: m.map,
        emissive: m.emissive,
        emissiveIntensity: m.emissiveIntensity,
        emissiveMap: m.emissiveMap,
        side: m.side,
        transparent: m.transparent,
        opacity: m.opacity,
        depthWrite: m.depthWrite,
      });
      plain.set(m, p);
      mesh.material = p;
    });
    top.add(this.group);
    top.updateMatrixWorld(true);
    run(top);
    up?.add(this.group);
    for (const [mesh, m] of real) mesh.material = m;
    hidden.forEach((h, i) => {
      h.visible = was[i]!;
    });
    [this.u.uDim.value, this.u.uMood.value, this.u.uPale.value] = was3 as [number, number, number];
  }

  /** Takes a picture all round from where the main person is, so that walls, ground and sky light the people as they would. */
  private surround(b: Built) {
    const { renderer } = this.o;
    this.plainly(b, (top) => {
      const eye = b.people.get(b.place.hero)!.figure.root.localToWorld(new THREE.Vector3(0, b.laid ? 0.9 : 1.15, 0.45)),
        maker = new THREE.PMREMGenerator(renderer);
      renderer.shadowMap.needsUpdate = true;
      b.around = maker.fromScene(top, 0.03, 0.05, 160, { size: isTouch() ? 64 : 128, position: eye });
      maker.dispose();
    });
    for (const p of b.plain?.values() ?? []) p.dispose();
    b.plain = undefined;
    b.lit = [];
    b.root.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
      if (m?.isMeshStandardMaterial) {
        m.envMap = b.around!.texture;
        m.needsUpdate = true;
        b.lit!.push(m);
      }
    });
  }

  /** Height of a grown person at this spot, in pixels of the drawing. */
  private tall(o: THREE.Object3D, cam: THREE.PerspectiveCamera) {
    const far = Math.max(0.3, o.getWorldPosition(this.spare).add(this.up).distanceTo(cam.position) - 0.4);
    return (this.o.renderer.domElement.height * (this.o.high ? 1 : 0.8) * 1.65) / (2 * Math.tan((cam.fov * Math.PI) / 360) * far);
  }
  private readonly spare = new THREE.Vector3();
  private readonly up = new THREE.Vector3(0, 0.9, 0);

  private towardsHero(c: CastMember, _pose: PoseId) {
    const [x, , z] = c.at;
    let a = Math.atan2(-x, -z) * THREE.MathUtils.RAD2DEG - c.turn;
    a = ((a + 540) % 360) - 180;
    return THREE.MathUtils.clamp(a, -68, 68);
  }

  private think(words: string[], instant: boolean) {
    for (const w of words)
      if (!this.thoughts.some((t) => t.text === w)) {
        const sprite = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: wordTexture(w), transparent: true, opacity: 0, depthWrite: false, depthTest: false }),
        );
        const img = sprite.material.map!.image as HTMLCanvasElement;
        sprite.userData.ratio = img.width / img.height;
        sprite.renderOrder = 30;
        sprite.layers.set(OVERLAY);
        this.group.add(sprite);
        this.thoughts.push({ sprite, now: 0, text: w });
      }
    if (instant) for (const t of this.thoughts) t.sprite.visible = words.includes(t.text);
  }

  private readonly frustum = new THREE.Frustum();
  private readonly view = new THREE.Matrix4();
  private readonly ball = new THREE.Sphere(new THREE.Vector3(), 1.6);
  private inPicture(root: THREE.Object3D, camera: THREE.Camera): boolean {
    this.view.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    this.frustum.setFromProjectionMatrix(this.view);
    root.getWorldPosition(this.ball.center).y += 0.8;
    return this.frustum.intersectsSphere(this.ball);
  }

  /** Returns whether anything is on stage. */
  update(dt: number, d: StageDrive, moving: boolean, instant: boolean): boolean {
    const b = this.current,
      s = this.state;
    const goal = b && s ? 1 : 0;
    this.presence = instant ? goal : damp(this.presence, goal, 3, dt);
    if (!b || !s) return false;
    if (moving) this.time += dt;
    const t = this.time,
      k = (now: number, want: number, rate: number) => (instant ? want : damp(now, want, rate, dt));
    this.u.uDim.value = k(this.u.uDim.value, s.inside, 2.4);
    this.u.uMood.value = k(this.u.uMood.value, s.mood, 1.4);
    this.u.uPale.value = k(this.u.uPale.value, s.pale, 1.1);
    if (moving) this.u.uTime.value = t;
    this.stretch = k(this.stretch, s.stretch, 0.8);
    const l = b.place.light,
      open = 1 - this.u.uDim.value * 0.75;
    this.sun.intensity = l.sunPower * open * (1 - 0.45 * this.u.uMood.value);
    // Half of the soft light comes evenly from above, the rest from the picture taken all round.
    this.fill.intensity = l.fill * open * 0.55;
    for (const m of b.lit ?? []) m.envMapIntensity = AROUND * open;
    b.place.update(t, dt, moving, this.stretch, s, instant);
    for (const { figure, spec } of b.people.values()) {
      figure.root.position.z = spec.at[2] * (1 + this.stretch * (b.place.pull ?? 0));
      if (!figure.root.visible) continue;
      // Someone wholly outside the picture is not posed: nobody sees it, and a phone has less to do.
      // The ball round them is generous (arms out, lying down, an inward-turned warp), so nobody is left half still.
      if (!instant && !this.inPicture(figure.root, d.camera)) continue;
      figure.detail(this.tall(figure.root, d.camera));
      const hero = spec.id === b.place.hero;
      figure.update(instant ? 10 : dt, {
        breath: hero || s.glow.includes('together') ? d.breath : 0.5 - 0.5 * Math.cos(t * 1.4 + spec.at[0] * 5),
        tremor: hero ? d.tremor : 0,
        time: t,
        still: !moving,
      });
      if (b.place.carry && figure.holds === 'torch') figure.shine(b.place.carry);
      figure.root.visible = figure.fadeNow < 0.98;
    }
    for (const [name, m] of b.marks) {
      const turn = s.glow.indexOf(name),
        since = this.time - this.glowAt - turn * GAP;
      const lit = s.touch.includes(name) ? 1 : turn < 0 ? 0 : !s.inTurn || instant || !moving ? 1 : since < 0 ? 0 : since < GAP ? 1 : 0.35;
      m.now = k(m.now, lit, 4);
      if (b.place.warp && !m.ring && WALLS.has(name)) {
        const w = b.place.warp(this.stretch);
        m.sprite.position.set(m.at[0] * w[0], m.at[1] * w[1], m.at[2] * w[2]);
      }
      const pulse = moving ? 0.86 + 0.14 * Math.sin(t * 2.2) : 1;
      m.sprite.visible = m.now > 0.01 && !OWN.has(name);
      const hot = name.startsWith('hot'),
        size = (m.ring ? 0.3 : hot ? 0.5 : 0.42) * (0.7 + 0.3 * m.now) * pulse;
      m.sprite.scale.set(size, size, 1);
      m.sprite.material.opacity = m.now * (m.ring ? 0.12 : hot ? 0.85 : 0.6);
      if (m.ring) {
        const r = moving ? (t * 0.35) % 1 : 0.4;
        m.ring.visible = m.now > 0.01;
        m.ring.scale.setScalar(0.7 + r * 0.9);
        (m.ring.material as THREE.MeshBasicMaterial).opacity = m.now * 0.55 * (1 - r) * Math.min(1, r * 6 + (moving ? 0 : 1));
      }
    }
    const hero = b.people.get(b.place.hero)!.figure,
      head = this.group.localToWorld(hero.eyeAt().add(hero.root.position)),
      cam = d.camera;
    const depth = Math.max(0.2, -head.applyMatrix4(cam.matrixWorldInverse).z),
      tall = cam.aspect < 1,
      view = 2 * Math.tan((cam.fov * Math.PI) / 360) * depth;
    // Words start below the buttons and the note at the top of the screen.
    const v = cam.view?.enabled ? cam.view : null,
      high = v ? Math.min(tall ? 0.62 : 0.5, 1 - (2 * (v.offsetY + 146)) / v.fullHeight) : tall ? 0.6 : 0.5;
    // A word is never over the face: one that would be goes above the hair, or under the chin when there is no room there.
    const face = { x: (2 * head.x) / (view * cam.aspect), y: (2 * head.y) / view },
      r = (0.15 * STAGE_SCALE * 2) / view;
    const beside = (x: number, y: number, w: number, h: number, slot: number) => {
      const hw = w / (view * cam.aspect),
        hh = h / view;
      if (Math.abs(x - face.x) > hw + r / cam.aspect || Math.abs(y - face.y) > hh + r) return y;
      const above = face.y + r + hh + 0.02;
      return above <= high + 0.02 && slot < 2 ? above : face.y - r * 1.25 - hh - 0.02 - (slot >> 1) * hh * 2.4;
    };
    for (const th of this.thoughts) {
      const i = s.thoughts.indexOf(th.text);
      th.now = k(th.now, i >= 0 ? 1 : 0, 2.2);
      th.sprite.visible = th.now > 0.01;
      if (!th.sprite.visible) continue;
      if (i >= 0) th.sprite.userData.slot = i;
      // Laid out on the screen, so that a word is always whole and beside the face, on any phone.
      const slot = th.sprite.userData.slot as number,
        side = slot % 2 ? 1 : -1,
        sway = Math.sin(t * 0.7 + slot * 2);
      const ratio = th.sprite.userData.ratio as number,
        h = Math.min(view * (tall ? 0.056 : 0.1), (view * cam.aspect * 0.86) / ratio);
      const edge = 0.95 - (h * ratio) / (view * cam.aspect);
      const x = THREE.MathUtils.clamp(side * (tall ? 0.5 : 0.62) + sway * 0.03, -edge, edge),
        y = beside(x, high - slot * (tall ? 0.15 : 0.24), ratio * h, h, slot) + Math.sin(t * 1.1 + slot) * 0.015;
      this.group.worldToLocal(th.sprite.position.set((x * view * cam.aspect) / 2, (y * view) / 2, -depth).applyMatrix4(cam.matrixWorld));
      const size = (h / STAGE_SCALE) * (0.94 + 0.06 * d.beat);
      th.sprite.scale.set(size * ratio, size, 1);
      th.sprite.material.opacity = th.now * (0.85 + 0.15 * sway);
    }
    return true;
  }

  /** Where a spot is in the world, or null when this place has none of that name. */
  spot(id: string): THREE.Vector3 | null {
    const m = this.current?.marks.get(id);
    return m ? this.group.localToWorld(m.sprite.position.clone()) : null;
  }

  /** The spot nearest to a touch on the screen, of those that answer to one now. `x` and `y` run from -1 to 1. */
  touched(x: number, y: number, camera: THREE.Camera, aspect: number, reach: number): string | null {
    const b = this.current;
    if (!b) return null;
    let best: string | null = null,
      near = reach;
    for (const id of this.state?.touch ?? []) {
      // A name this place does not have is passed over: one wrong word in a story must not stop the whole picture.
      const at = this.spot(id);
      if (!at) continue;
      const p = at.project(camera),
        d = Math.hypot((p.x - x) * aspect, p.y - y);
      if (p.z < 1 && d < near) {
        near = d;
        best = id;
      }
    }
    return best;
  }

  /** The still part of the place in view may be kept as a picture. */
  get room(): THREE.Object3D | null {
    return this.current?.place.group ?? null;
  }
  /** Everything about the light of the place that a kept picture of it depends on. */
  lightNow(): number[] {
    const u = this.u;
    return [u.uDim.value, u.uMood.value, u.uPale.value, this.sun.intensity, this.fill.intensity, this.air];
  }

  triangles() {
    let n = 0;
    this.current?.root.traverse((o) => {
      const g = (o as THREE.Mesh).geometry as THREE.BufferGeometry | undefined;
      if (g && o.visible) n += (g.index?.count ?? g.attributes.position?.count ?? 0) / 3;
    });
    return Math.round(n);
  }

  has(id: PlaceId) {
    return this.places.has(id);
  }

  dispose() {
    this.gone = true;
    free(this.group);
    void this.pictures?.then(
      (p) => {
        p.face.dispose();
        p.eye.dispose();
      },
      () => undefined,
    );
    this.halo.dispose();
    this.u.uNoise.value.dispose();
    for (const b of this.places.values()) {
      b.around?.dispose();
      for (const p of b.plain?.values() ?? []) p.dispose();
    }
    this.places.clear();
    this.loading.clear();
    this.gltf.clear();
    this.sun.dispose();
  }
}
interface Built {
  id: PlaceId;
  place: Place;
  root: THREE.Group;
  people: Map<string, { figure: Figure; spec: CastMember }>;
  marks: Map<string, Mark>;
  offset?: THREE.Vector3;
  laid?: boolean;
  around?: THREE.WebGLRenderTarget;
  /** Its surfaces in plain colours, only until the picture all round is taken. */
  plain?: Map<THREE.Material, THREE.Material>;
  lit?: THREE.MeshStandardMaterial[];
}

/** Lets the graphics chip forget every shape, surface and picture under a group. */
function free(group: THREE.Object3D) {
  group.traverse((o) => {
    const m = o as THREE.Mesh;
    m.geometry?.dispose();
    for (const x of Array.isArray(m.material) ? m.material : m.material ? [m.material] : []) {
      (x as THREE.MeshStandardMaterial).map?.dispose();
      // A picture held by a shader (the drifting chalk and ink in shreni) is not in .map; without this it stayed on the GPU after every visit.
      for (const u of Object.values((x as THREE.ShaderMaterial).uniforms ?? {}))
        if ((u.value as THREE.Texture | null)?.isTexture) (u.value as THREE.Texture).dispose();
      x.dispose();
    }
  });
}

function haloTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!,
    r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,.95)');
  r.addColorStop(0.25, 'rgba(255,255,255,.42)');
  r.addColorStop(0.6, 'rgba(255,255,255,.12)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}
function wordTexture(text: string) {
  const c = document.createElement('canvas'),
    g = c.getContext('2d')!,
    font = '600 64px "Hind Siliguri", sans-serif';
  g.font = font;
  c.width = Math.ceil(g.measureText(text).width) + 72;
  c.height = 124;
  g.font = font;
  g.textBaseline = 'middle';
  g.textAlign = 'center';
  g.fillStyle = 'rgba(18,28,40,.78)';
  g.beginPath();
  g.roundRect(4, 8, c.width - 8, c.height - 16, 54);
  g.fill();
  g.strokeStyle = 'rgba(246,236,218,.28)';
  g.lineWidth = 2.5;
  g.stroke();
  g.fillStyle = '#fff7e8';
  g.fillText(text, c.width / 2, c.height * 0.54);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
