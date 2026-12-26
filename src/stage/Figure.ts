import * as THREE from 'three';
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as cloneRig } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { surface, type ClothNotes, type FaceNotes, type FacePictures } from './surface';
import { Face, UNITS } from './face';
import { lighter } from './lod';
import { HOLDS, POSES, WRAPPED, type Held, type Pose, type PoseId, type V3 } from './poses';

const RAD = THREE.MathUtils.DEG2RAD;
const damp = THREE.MathUtils.damp;
/**
 * Points and turns that are needed for one drawing only. A person takes some four hundred of them; made anew sixty times a second for
 * six people, they keep the phone busy clearing up, and the picture stumbles. So they are lent out in order and all come back when
 * the next person is posed: nothing lent here may be kept.
 */
const POINTS: THREE.Vector3[] = [],
  TURNS: THREE.Quaternion[] = [];
let points = 0,
  turns = 0;
const vec = () => (POINTS[points++] ??= new THREE.Vector3());
const quat = () => (TURNS[turns++] ??= new THREE.Quaternion());
const v = (a: V3) => vec().set(a[0], a[1], a[2]);
const EULER = new THREE.Euler();
const q = (x: number, y: number, z: number) => quat().setFromEuler(EULER.set(x * RAD, y * RAD, z * RAD, 'YXZ'));
type Side = 'L' | 'R';
const SIDES: Side[] = ['L', 'R'];
/** The names of the bones and pose fields of each side, joined once. */
const named = <S extends Side>(s: S) =>
  ({
    eye: `eye${s}`,
    clavicle: `clavicle${s}`,
    arm: `arm${s}`,
    fore: `fore${s}`,
    hand: `hand${s}`,
    thigh: `thigh${s}`,
    shin: `shin${s}`,
    foot: `foot${s}`,
    toe: `toe${s}`,
    tip: `tip${s}`,
    palm: `palm${s}`,
    aim: `aim${s}`,
    elbow: `elbow${s}`,
    curl: `curl${s}`,
    digs: [1, 2, 3, 4, 5].map((f) => [`dig${f}a${s}`, `dig${f}b${s}`] as const),
  }) as const;
const NAMES = { L: named('L'), R: named('R') };
/** Walking pace, radians a second; places slide past at the matching speed. */
export const STEP = 4.1;

export interface FigureLook {
  /** Colour multipliers per part, so one figure can be several people. */
  tint?: Partial<Record<'cloth' | 'pants' | 'scarf' | 'hair' | 'skin', string>>;
  /** Someone younger than the figure they borrow: the whole person smaller, the head less so, the trunk and arms slimmer. */
  young?: { size: number; head: number; slim: number };
  /** A lower leg lost below the knee: a short stump stays, and the trouser leg closes over it. Only for figures in trousers. */
  lost?: 'L' | 'R';
}
export interface FigureDrive {
  breath: number;
  tremor: number;
  time: number;
  still: boolean;
}

export class Figure {
  readonly root = new THREE.Group();
  private readonly body: THREE.Group;
  private readonly bones = new Map<string, THREE.Bone>();
  private readonly rest = new Map<string, THREE.Vector3>();
  private readonly ends: Record<string, THREE.Vector3> = {};
  private readonly meshes: THREE.Mesh[] = [];
  private readonly faces: THREE.Mesh[] = [];
  /** Where each unit of a feeling face sits in its mesh; null for the people who still have the four old looks. */
  private readonly units: (number[] | null)[] = [];
  private readonly face: Face;
  /** Clothes that fall into other folds when the person sits. */
  private readonly folds: THREE.Mesh[] = [];
  private readonly materials: THREE.MeshStandardMaterial[] = [];
  private readonly uniforms = {
    uXray: { value: 0 },
    uFade: { value: 0 },
    uDrain: { value: 0 },
    uShut: { value: 0 },
    uCrease: { value: new THREE.Vector3() },
    uGlow: { value: new THREE.Color(0) },
  };
  private now: Pose;
  private goal: Pose;
  private xray = 0;
  xrayGoal = 0;
  glowGoal = 0;
  private glow = 0;
  /** Where to look, in degrees, on top of the pose. Used when passengers seem to stare. */
  stare = 0;
  /** 0..1: how much `stare` replaces the pose's own gaze. */
  stareUp = 0;
  private stareNow = 0;
  private stareMix = 0;
  /** 1 holds the trunk and head upright, so the anatomy inside fits. */
  straight = 0;
  /** People around the main person fade while the lesson is inside. */
  fade = 0;
  fadeNow = 0;
  private readonly unit: number;
  private readonly young: NonNullable<FigureLook['young']>;
  private readonly seed: number;
  /** 0..1: colour drained from the person, for days when the world looks unreal. */
  drain = 0;
  drainGoal = 0;
  /** Speaking just now. */
  talk = false;

  private held: Record<Held, THREE.Mesh> | null = null;
  holds: Held | null = null;
  /** Cloth on the head, shown only in the poses that ask for it. */
  private wrap: THREE.Mesh[] = [];

  constructor(gltf: GLTF, look: FigureLook, seed: number, high: boolean, pose: PoseId, pictures: FacePictures) {
    const scene = cloneRig(gltf.scene) as THREE.Group;
    this.body = scene;
    this.seed = seed;
    this.face = new Face(seed);
    this.face.set(pose, POSES[pose], true);
    this.young = look.young ?? { size: 1, head: 1, slim: 1 };
    this.now = structuredClone(POSES[pose]);
    this.goal = POSES[pose];
    scene.traverse((o) => {
      if ((o as THREE.Bone).isBone) this.bones.set(o.name, o as THREE.Bone);
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      const part = (m.material as THREE.Material).name;
      const mat = surface(part, high, (m.material as THREE.Material).userData as Partial<FaceNotes & ClothNotes>, pictures, this.uniforms);
      mat.side = (m.material as THREE.Material).side;
      const tint = look.tint?.[part as 'cloth'];
      if (tint) mat.color.set(tint);
      m.material = mat;
      m.geometry = ownIndex(m.geometry);
      m.frustumCulled = false;
      m.castShadow = part !== 'eye';
      m.receiveShadow = part !== 'eye';
      this.materials.push(mat);
      this.meshes.push(m);
      this.parts.set(m, part);
      if (part === 'wrap') {
        this.wrap.push(m);
        m.visible = WRAPPED.has(pose);
      }
      if (m.morphTargetDictionary?.sit !== undefined) this.folds.push(m);
      else if (m.morphTargetInfluences) {
        const at = m.morphTargetDictionary!;
        this.faces.push(m);
        this.units.push(at.browInL === undefined ? null : UNITS.map((u) => at[u]!));
      }
    });
    scene.updateMatrixWorld(true);
    for (const [n, b] of this.bones) {
      this.rest.set(n, b.getWorldPosition(new THREE.Vector3()));
      this.world.set(n, new THREE.Quaternion());
    }
    const ends = this.findEnds(gltf);
    for (const [k, p] of Object.entries(ends)) this.ends[k] = new THREE.Vector3(...p);
    this.unit = this.ends.crown!.y / 1.6;
    // A phone or a pen, laid in the right palm while the hand is at rest and carried by the hand from then on.
    const hand = this.rest.get('handR')!,
      tip = this.ends.tipR!,
      palm = this.restPalm('R'),
      aim = tip.clone().sub(hand).normalize();
    const lay = (size: V3, color: string, along: number, out: number, tilt: number) => {
      const o = new THREE.Mesh(new THREE.BoxGeometry(...size), new THREE.MeshStandardMaterial({ color, roughness: 0.4 }));
      o.position
        .copy(hand)
        .lerp(tip, along)
        .addScaledVector(palm, out * this.unit);
      o.quaternion.copy(frame(aim, palm)).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), tilt));
      o.visible = false;
      o.castShadow = true;
      scene.add(o);
      this.bones.get('handR')!.attach(o);
      this.materials.push(o.material);
      return o;
    };
    this.held = {
      phone: lay([0.145, 0.009, 0.07], '#20282c', 0.75, 0.024, 0),
      pen: lay([0.15, 0.008, 0.008], '#3a5f9a', 0.72, 0.03, -0.9),
      torch: lay([0.19, 0.036, 0.036], '#a9b0ae', 0.85, 0.03, 0),
    };
    // Set last, so that every length above is that of the grown figure. The head gives back what the slimmer chest would take from it.
    const { size, head, slim } = this.young;
    this.bones.get('head')!.scale.set(head / slim, head, head / slim);
    if (look.lost) {
      this.bones.get(`shin${look.lost}`)!.scale.set(0.82, 0.3, 0.82);
      this.bones.get(`foot${look.lost}`)!.scale.setScalar(0.02);
    }
    this.root.scale.setScalar(size);
    this.root.add(scene);
  }

  private readonly levels: [THREE.BufferGeometry, THREE.BufferAttribute[]][] = [];
  private level = 0;
  /** Works out the lighter versions of every part. */
  async lighten() {
    for (const m of this.meshes) {
      this.levels.push([m.geometry, await lighter(this.parts.get(m)!, m.geometry)]);
      // One part at a time, with a breath between: the page stays awake while a person is made ready.
      await new Promise((go) => setTimeout(go));
    }
  }
  private readonly parts = new Map<THREE.Mesh, string>();
  /** Chooses how finely the person is drawn from how tall they stand on the screen, in pixels. A little slack keeps it from flickering. */
  detail(tall: number) {
    const at = (l: number) => (tall > 620 * l ? 0 : tall > 260 * l ? 1 : 2),
      next = at(1) > this.level ? at(1) : at(1.15) < this.level ? at(1.15) : this.level;
    this.level = next;
    for (const [g, l] of this.levels) if (g.index !== l[next]) g.setIndex(l[next]!);
  }

  private findEnds(gltf: GLTF): Record<string, V3> {
    let ends: Record<string, V3> | undefined;
    gltf.scene.traverse((o) => {
      ends ??= (o.userData as { ends?: Record<string, V3> }).ends;
    });
    ends ??= (gltf.userData as { ends?: Record<string, V3> }).ends;
    if (!ends) throw new Error('figure has no limb ends');
    return ends;
  }

  /** Eye height and forward offset for a pose, in metres from the figure's own feet. */
  eyeAt(): THREE.Vector3 {
    this.root.updateMatrixWorld(true);
    const a = this.bones.get('eyeL')!.getWorldPosition(new THREE.Vector3());
    return this.root
      .worldToLocal(a.add(this.bones.get('eyeR')!.getWorldPosition(new THREE.Vector3())).multiplyScalar(0.5))
      .multiplyScalar(this.young.size);
  }

  setPose(id: PoseId, instant: boolean) {
    if (this.goal !== POSES[id] || instant) this.face.set(id, POSES[id], instant);
    this.goal = POSES[id];
    this.holds = HOLDS[id] ?? null;
    for (const m of this.wrap) m.visible = WRAPPED.has(id);
    if (instant) this.now = structuredClone(this.goal);
  }

  /** A child with a body of their own sits on the same chair as a grown person: the hips go up to its seat and the legs hang. Grown people are left as they are. */
  private chairLift(sat: number, hip: number) {
    return this.unit < 0.9 ? sat * THREE.MathUtils.smoothstep(hip, 0.3, 0.42) * 0.47 * (1 - this.unit) : 0;
  }

  settle() {
    this.now = structuredClone(this.goal) as Pose;
    this.face.settle();
    this.xray = this.xrayGoal;
    this.glow = this.glowGoal;
    this.stareNow = this.stare;
    this.stareMix = this.stareUp;
    this.straight = Math.min(1, this.xray * 1.6);
    this.fadeNow = this.fade;
    this.drain = this.drainGoal;
  }

  update(dt: number, d: FigureDrive) {
    const g = this.goal as unknown as Record<string, number | number[]>,
      n = this.now as unknown as Record<string, number | number[]>;
    for (const k in g) {
      const a = g[k]!;
      // Eyes lead, the head follows, the body last: that is what makes a turn look alive.
      const rate = k === 'eyes' ? 7 : k === 'look' || k === 'nod' ? 3.2 : 2.3;
      if (typeof a === 'number') n[k] = damp(n[k] as number, a, rate, dt);
      else {
        const b = n[k] as number[];
        for (let i = 0; i < a.length; i++) b[i] = damp(b[i]!, a[i]!, rate, dt);
      }
    }
    this.face.step(dt);
    this.xray = damp(this.xray, this.xrayGoal, 2.6, dt);
    if (Math.abs(this.xray - this.xrayGoal) < 0.004) this.xray = this.xrayGoal;
    this.glow = damp(this.glow, this.glowGoal, 3, dt);
    this.stareNow = damp(this.stareNow, this.stare, 2, dt);
    this.stareMix = damp(this.stareMix, this.stareUp, 2, dt);
    // Gone before the camera has really set off: it flies past them, and a half-clear body showed the main person's face through itself.
    this.fadeNow = damp(this.fadeNow, this.fade, 10, dt);
    this.drain = damp(this.drain, this.drainGoal, 1.1, dt);
    if (dt > 0) this.straight = damp(this.straight, this.xrayGoal > 0.02 ? 1 : 0, 3.4, dt);
    this.pose(d);
    this.shade();
  }

  /** Turns the torch in the hand to what it should light. */
  shine(aim: (at: THREE.Vector3) => THREE.Vector3) {
    const o = this.held?.torch;
    if (!o) return;
    this.root.updateWorldMatrix(true, true);
    const at = o.getWorldPosition(TORCH_AT),
      dir = TORCH_DIR.copy(aim(at)).sub(at).normalize();
    o.quaternion.copy(o.parent!.getWorldQuaternion(TORCH_Q).invert()).multiply(TORCH_TURN.setFromUnitVectors(ALONG, dir));
  }

  /** Puts on the look of the inner view for a moment, so that its shaders exist before they are needed; null puts back what was. */
  preview(inside: boolean | null) {
    if (inside !== null) {
      this.kept ??= this.xray;
      this.xray = inside ? 1 : 0;
    } else if (this.kept !== null) {
      this.xray = this.kept;
      this.kept = null;
    }
    this.shade();
  }
  private kept: number | null = null;

  private shade() {
    this.uniforms.uXray.value = this.xray;
    this.uniforms.uDrain.value = this.drain;
    this.uniforms.uFade.value = this.fadeNow;
    this.uniforms.uGlow.value.setRGB(1, 0.78, 0.5).multiplyScalar(this.glow * 0.55);
    if (this.held)
      for (const k of ['phone', 'pen', 'torch'] as const) this.held[k].visible = this.holds === k && this.xray < 0.25 && this.fadeNow < 0.4;
    const through = this.xray > 0 || this.fadeNow > 0.01;
    for (const m of this.meshes) {
      const part = this.parts.get(m);
      if (part === 'eye' || part === 'lash') {
        m.visible = this.xray < 0.45 && this.fadeNow < 0.95;
        if (!m.visible) continue;
      }
      const mat = m.material as THREE.MeshStandardMaterial;
      if (mat.transparent !== through) {
        mat.transparent = through;
        const hair = mat.blendEquationAlpha !== null;
        mat.blending = through ? THREE.NormalBlending : hair ? THREE.CustomBlending : THREE.NoBlending;
        if (hair) {
          mat.alphaToCoverage = !through;
          mat.needsUpdate = true;
        }
      }
      mat.depthWrite = this.xray < 0.5 && this.fadeNow < 0.6;
      m.renderOrder = through ? 14 : 0;
      m.castShadow = this.xray < 0.5 && mat.roughness > 0.2;
    }
  }

  /** How each bone stands in the figure, kept from parent to child while a pose is laid on. */
  private readonly world = new Map<string, THREE.Quaternion>();
  private place(name: string, q: THREE.Quaternion) {
    const b = this.bones.get(name)!;
    const parent = this.world.get(b.parent!.name);
    if (parent) b.quaternion.copy(parent).invert().multiply(q);
    else b.quaternion.copy(q);
    this.world.get(name)!.copy(q);
  }
  private at(name: string): THREE.Vector3 {
    // Position of a bone in figure space from the already placed parents.
    const b = this.bones.get(name)!,
      p = vec().copy(b.position);
    const parent = b.parent as THREE.Bone;
    if (!(parent as THREE.Bone).isBone) return p;
    return p.applyQuaternion(this.world.get(parent.name)!).add(this.at(parent.name));
  }

  private pose(d: FigureDrive) {
    const p = this.now,
      u = this.unit,
      still = d.still,
      t = d.time + this.seed * 7.3;
    points = turns = 0;
    const seed = this.seed,
      sway = still ? 0 : 1 - 0.85 * p.lie;
    const hips = this.bones.get('hips')!;
    hips.position.set(p.hip[0] * u, (p.hip[1] - 0.012 * p.walk * (1 + Math.cos(t * STEP * 2))) * u, p.hip[2] * u);
    // Standing, the weight goes from one leg to the other now and then; sitting, it only moves on the seat.
    const upright = THREE.MathUtils.smoothstep(p.hip[1], 0.6, 0.8) * (1 - p.lie) * (1 - Math.min(1, p.walk * 3)) * (1 - this.straight),
      shift = still ? 0 : settle(t / 6.5 + this.seed * 2.1);
    hips.position.x += shift * (0.004 + 0.02 * upright) * (1 - p.lie) * u;
    hips.position.y -= Math.abs(shift) * 0.004 * upright * u;
    // Lying down is standing, laid on the back or the side: front up, head away.
    const roll = p.roll * RAD * (1 - this.straight);
    this.body.rotation.set((-Math.PI / 2) * p.lie, roll * p.lie, 0, 'XYZ');
    this.body.position.y = p.lie * u * (0.105 + 0.085 * Math.abs(Math.sin(roll)));
    // Chairs are made for grown people: someone small sits as high as they do, and their feet reach the floor only if the legs are long enough.
    const sat = (1 - THREE.MathUtils.smoothstep(p.hip[1], 0.5, 0.8)) * (1 - p.lie),
      raise = sat * 0.47 * u * (1 / this.young.size - 1) + this.chairLift(sat, p.hip[1]),
      reach = raise * THREE.MathUtils.smoothstep(this.young.size, 0.8, 0.92);
    this.body.position.y += raise;
    const shake = still ? 0 : d.tremor;
    const free = 1 - this.straight,
      m = this.stareMix;
    const lean = (p.lean + wob(t, seed, 0.5, 0.5) * sway) * free,
      turn = (p.turn + wob(t, seed, 0.37, 0.6) * sway) * free;
    this.place('hips', q(lean * 0.15, turn * 0.1 + shift * 1.6 * upright, -shift * 2.4 * upright));
    this.place('belly', q(lean * 0.55, turn * 0.45, p.tilt * 0.5 * free + shift * 0.6 * upright));
    const chest = q(lean - d.breath * 1.3 * free, turn, p.tilt * free + shift * 1.5 * upright);
    this.place('chest', chest);
    this.bones.get('chest')!.scale.set(this.young.slim * (1 + 0.012 * d.breath), 1, this.young.slim * (1 + 0.03 * d.breath));
    // Words are carried by small nods and by the hands.
    const said = this.talk && !still ? 0.5 + 0.5 * settle(t * 0.9 + this.seed) : 0;
    if (still) GAZE[0] = GAZE[1] = 0;
    else glance(t + seed * 13);
    const gaze = GAZE;
    const look = (p.look * (1 - m) + this.stareNow * m + wob(t, seed, 0.31, 1.1) * sway + gaze[0] * 0.35 * (1 - m) * (1 - p.lie)) * free;
    const nod =
      (p.nod * (1 - m) +
        3 * m +
        wob(t, seed, 0.43, 0.7) * sway +
        said * (1.7 * Math.sin(t * 2.7) + 0.9 * Math.sin(t * 4.3)) +
        shake * Math.sin(t * 43) * 0.25) *
      free;
    this.place('neck', q(lean * 0.6 + nod * 0.35, turn + (look - turn) * 0.45, p.headTilt * 0.4 * free));
    this.place('head', q(nod, look, p.headTilt * free + wob(t, seed, 0.27, 0.8) * sway - shift * 0.9 * upright));
    const calm = 1 - 0.65 * m;
    for (const s of SIDES)
      this.place(
        NAMES[s].eye,
        quat()
          .copy(this.world.get('head')!)
          .multiply(q(-(p.eyes[1] * (1 - m) + gaze[1] * calm), p.eyes[0] * (1 - m) + gaze[0] * calm, 0)),
      );
    const up = p.shoulders * u + d.breath * 0.004;
    for (const s of SIDES) {
      const side = s === 'L' ? 1 : -1,
        N = NAMES[s];
      const len = this.rest.get(N.arm)!.distanceTo(this.rest.get(N.clavicle)!);
      this.place(
        N.clavicle,
        quat()
          .copy(chest)
          .multiply(q(0, 0, (side * Math.asin(Math.min(0.5, up / len))) / RAD)),
      );
      const go = Math.sin(t * STEP + (side > 0 ? 0 : Math.PI)) * p.walk,
        lift = Math.max(0, Math.cos(t * STEP + (side > 0 ? 0 : Math.PI))) * p.walk;
      const jig = shake * 0.0035 * Math.sin(t * 47 + side);
      const to = p[N.hand];
      const word = said * THREE.MathUtils.smoothstep(to[1], 0.66, 0.78) * (side < 0 ? 1 : 0.45),
        beatHand = word * 0.014 * Math.sin(t * 2.7 + 0.6);
      const follow = to[1] > 0.7 && p.hip[1] < 0.6 ? d.breath * 0.006 : 0;
      // Hands on the lap lie on the cloth, whatever its thickness.
      const lap = 0.018 * u * sat * (1 - THREE.MathUtils.smoothstep(to[1], 0.62, 0.7)) * THREE.MathUtils.smoothstep(to[2], 0, 0.1);
      this.limb(
        N.arm,
        N.fore,
        N.hand,
        v(to)
          .multiplyScalar(u)
          .add(vec().set(jig, jig * 0.7 + 0.02 * go * go + lap + beatHand, follow - 0.09 * go + beatHand * 0.6)),
        v(p[N.elbow]),
      );
      this.hand(s, v(p[N.aim]).normalize(), v(p[N.palm]).normalize(), p[N.curl], t, still);
      const ankle = v(p[N.foot]).multiplyScalar(u),
        sole = this.rest.get(N.foot)!,
        toe = this.ends[N.toe]!;
      ankle.y += sole.y + 0.055 * lift - reach;
      ankle.z += 0.14 * go;
      this.limb(N.thigh, N.shin, N.foot, ankle, vec().set(side * 0.12, 0.4, 1));
      // The sole stays flat; toes point a little outwards.
      this.place(N.foot, q(38 * p.lie, side * 6 - Math.atan2(toe.x - sole.x, toe.z - sole.z) / RAD + side * 6, 0));
    }
    const blink = still ? 0 : lids(t + this.seed * 4.7);
    // The lid follows the eye down; it closes only when the eyes do.
    const own = this.units[0],
      heavy = own ? this.face.heavy : 0,
      torn = own ? this.face.torn : 0;
    const down = -p.eyes[1] * (1 - m),
      shut = Math.max(
        blink,
        (0.05 + 0.2 * THREE.MathUtils.smoothstep(down, 2, 16)) * (1 - torn) + heavy,
        THREE.MathUtils.smoothstep(down, 18, 27),
      );
    // Lips follow a syllable-paced Bengali cadence with natural word pauses, vowel width, and brief bilabial closures.
    let speak = 0,
      lipWide = 0,
      lipPress = 0;
    if (this.talk && !still) {
      const syl = t * 4.4,
        si = Math.floor(syl),
        sf = syl - si;
      const pause = chance(Math.floor(si / 4) * 3.1 + this.seed) < 0.22;
      if (!pause) {
        const shape = Math.sin(sf * Math.PI);
        const kind = chance(si * 5.7 + this.seed * 2.3);
        if (kind < 0.18 && sf < 0.45) {
          lipPress = Math.sin((sf / 0.45) * Math.PI);
        } else {
          const amp = 0.45 + 0.55 * chance(si * 7.3 + this.seed);
          speak = shape * amp;
          if (kind > 0.62) lipWide = shape * amp;
        }
      }
    }
    const breathe = Math.max(p.mouth * (0.5 + 0.5 * d.breath), speak);
    this.uniforms.uShut.value = shut;
    if (own) this.face.creases(this.uniforms.uCrease.value);
    for (const f of this.folds) f.morphTargetInfluences![0] = sat;
    const worry = Math.max(0, p.worry + (still ? 0 : 0.05 * settle(t * 0.23 + 4) + 0.12 * said * Math.sin(t * 1.9))),
      ease = Math.max(0, p.ease + (still ? 0 : 0.05 * settle(t * 0.19 + 9)));
    for (let j = 0; j < this.faces.length; j++) {
      const f = this.faces[j]!,
        i = f.morphTargetDictionary!,
        w = f.morphTargetInfluences!,
        at = this.units[j];
      if (!at) {
        w[i.blink!] = shut;
        w[i.worry!] = worry;
        w[i.ease!] = ease;
        w[i.breath!] = breathe;
      } else this.face.write(at, w, shut, speak, still ? 0 : 0.06 * settle(t * 0.23 + 4) + 0.1 * said * Math.sin(t * 1.9), lipWide, lipPress);
    }
  }

  private limb(a: string, b: string, c: string, target: THREE.Vector3, pole: THREE.Vector3) {
    const A = this.at(a),
      ra = this.rest.get(a)!,
      rb = this.rest.get(b)!,
      rc = this.rest.get(c)!;
    const l1 = ra.distanceTo(rb),
      l2 = rb.distanceTo(rc);
    const dir = vec().copy(target).sub(A);
    const len = THREE.MathUtils.clamp(dir.length(), Math.abs(l1 - l2) + 0.01, (l1 + l2) * 0.998);
    dir.normalize();
    const side = vec().copy(pole).addScaledVector(dir, -pole.dot(dir)).normalize();
    const cos = (l1 * l1 + len * len - l2 * l2) / (2 * l1 * len);
    const mid = vec()
      .copy(A)
      .addScaledVector(dir, cos * l1)
      .addScaledVector(side, Math.sqrt(Math.max(0, 1 - cos * cos)) * l1);
    const end = vec().copy(A).addScaledVector(dir, len);
    const restDir = vec().copy(rc).sub(ra).normalize(),
      restBend = vec().copy(rb).sub(ra);
    restBend.addScaledVector(restDir, -restBend.dot(restDir));
    if (restBend.lengthSq() < 1e-6) restBend.copy(pole);
    restBend.normalize();
    this.place(a, bend(ra, rb, vec().copy(mid).sub(A).normalize(), side, restBend));
    this.place(b, bend(rb, rc, vec().copy(end).sub(mid).normalize(), side, restBend));
  }

  private hand(s: Side, aim: THREE.Vector3, palm: THREE.Vector3, curl: number, t: number, still: boolean) {
    const N = NAMES[s],
      w = this.rest.get(N.hand)!,
      n = this.restPalm(s),
      restAim = vec().copy(this.ends[N.tip]!).sub(w).normalize();
    const q = frame(aim, palm).multiply(frame(restAim, n).invert());
    this.place(N.hand, q);
    // Each finger bends at the knuckle and at the middle joint, more towards the little finger, and they lie closer than at rest.
    const mid = this.digit(s, 3);
    for (let f = 1; f <= 5; f++) {
      const d = this.digit(s, f),
        across = vec().copy(d).cross(n).normalize(),
        own = Math.sin(this.seed * 11 + f * 2.7 + (s === 'L' ? 1 : 0)) * 0.05,
        live = still ? 0 : Math.sin(t * (0.5 + f * 0.07) + f * 1.3) * 0.018;
      const g = FINGERS[f - 1]!,
        name = N.digs[f - 1]!;
      const apart = Math.atan2(vec().copy(d).cross(mid).dot(n), d.dot(mid));
      const qa = quat()
        .copy(q)
        .multiply(spin(n, apart * g[4]))
        .multiply(spin(across, g[0] + g[1] * curl + own + live));
      this.place(name[0], qa);
      this.place(
        name[1],
        quat()
          .copy(qa)
          .multiply(spin(across, g[2] + g[3] * curl + own + live)),
      );
    }
  }
  /** Which way a finger points at rest. */
  private digit(s: Side, f: number) {
    const d = NAMES[s].digs[f - 1]!;
    return vec().copy(this.rest.get(d[1])!).sub(this.rest.get(d[0])!).normalize();
  }
  private restPalm(s: Side) {
    return this.ends[NAMES[s].palm]!;
  }

  dispose() {
    for (const m of this.materials) m.dispose();
  }
}

const chance = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
/** Between -1 and 1: rests on a value for most of a step, then eases over to the next. */
const settle = (x: number) => {
  const i = Math.floor(x);
  return (chance(i) + (chance(i + 1) - chance(i)) * THREE.MathUtils.smootherstep(x - i, 0.45, 1)) * 2 - 1;
};
/** Nobody holds perfectly still, and nobody sways like a clock: the body rests, shifts a little, and rests again. */
const wob = (t: number, seed: number, f: number, a: number) =>
  (0.45 * Math.sin(t * f + seed * 5) + 0.8 * settle(t * f * 0.55 + seed * 3 + f * 9)) * a;
const GAZE: [number, number] = [0, 0];
const leap = (n: number, q: number, a: number) => {
  const c = chance(n * 3.7 + q) * 2 - 1;
  return c * Math.abs(c) * a;
};
/** Where the eyes jump to, in degrees: they stand still, leap in a twentieth of a second, and stand still again. */
function glance(t: number) {
  const x = t * 0.85 + 0.35 * Math.sin(t * 0.61),
    i = Math.floor(x),
    k = Math.min(1, (x - i) / 0.045);
  GAZE[0] = leap(i - 1, 0, 6) * (1 - k) + leap(i, 0, 6) * k + Math.sin(t * 9) * 0.06;
  GAZE[1] = leap(i - 1, 5, 3) * (1 - k) + leap(i, 5, 3) * k;
}
const lid = (d: number) => (d < 0 || d > 0.3 ? 0 : d < 0.08 ? d / 0.08 : d < 0.12 ? 1 : 1 - (d - 0.12) / 0.18);
/** A blink every two to six seconds: quick to close, slower to open, sometimes twice. */
function lids(t: number): number {
  const S = 3.9,
    i = Math.floor(t / S),
    s = t - i * S,
    at = 0.3 + chance(i * 1.3) * (S - 1.2);
  return Math.max(lid(s - at), chance(i * 2.9) > 0.8 ? lid(s - at - 0.36) : 0);
}
/**
 * The same points with an index of its own. Two figures of one person (sitting, and on their feet) share every array,
 * but each is drawn as finely as its own size on the screen asks: with one index, the last to choose chose for both.
 */
function ownIndex(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const own = new THREE.BufferGeometry();
  for (const [k, a] of Object.entries(g.attributes)) own.setAttribute(k, a);
  own.morphAttributes = g.morphAttributes;
  own.morphTargetsRelative = g.morphTargetsRelative;
  own.setIndex(g.index);
  for (const x of g.groups) own.addGroup(x.start, x.count, x.materialIndex);
  own.boundingBox = g.boundingBox;
  own.boundingSphere = g.boundingSphere;
  own.userData = g.userData;
  return own;
}
/** Scratch for the torch, which is turned every frame. */
const TORCH_AT = new THREE.Vector3(),
  TORCH_DIR = new THREE.Vector3(),
  TORCH_Q = new THREE.Quaternion(),
  TORCH_TURN = new THREE.Quaternion(),
  ALONG = new THREE.Vector3(1, 0, 0);
const spin = (axis: THREE.Vector3, a: number) => quat().setFromAxisAngle(axis, a);
/** Turns what pointed from one joint to the next at rest to where it should point now. The bend plane fixes the roll, so sleeves and knees face the right way. */
const bend = (from1: THREE.Vector3, from2: THREE.Vector3, to: THREE.Vector3, plane: THREE.Vector3, restPlane: THREE.Vector3) =>
  frame(to, plane).multiply(frame(vec().copy(from2).sub(from1).normalize(), restPlane).invert());
/** Thumb to little finger: bend of knuckle and middle joint, open and per unit of curl, and how far the finger closes up to the middle one. */
const FINGERS: [number, number, number, number, number][] = [
  [0.02, 0.28, 0.06, 0.6, 0.12],
  [0.1, 0.92, 0.12, 1.0, 0.5],
  [0.13, 1.08, 0.16, 1.12, 0],
  [0.16, 1.16, 0.2, 1.16, 0.55],
  [0.2, 1.2, 0.2, 1.1, 0.6],
];

/** Rotation whose x axis is `x` and whose y axis lies towards `y`. */
const ASKEW = new THREE.Vector3(0.3, 0.5, 0.8),
  BASIS = new THREE.Matrix4(),
  FX = new THREE.Vector3(),
  FY = new THREE.Vector3(),
  FZ = new THREE.Vector3();
function frame(x: THREE.Vector3, y: THREE.Vector3): THREE.Quaternion {
  const X = FX.copy(x).normalize(),
    Z = FZ.copy(X).cross(y);
  if (Z.lengthSq() < 1e-8) Z.crossVectors(X, ASKEW);
  Z.normalize();
  return quat().setFromRotationMatrix(BASIS.makeBasis(X, FY.copy(Z).cross(X), Z));
}
