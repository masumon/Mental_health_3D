import * as THREE from 'three';
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as cloneRig } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { HOLDS, POSES, WRAPPED, type Held, type Pose, type PoseId, type V3 } from './poses';

const RAD = THREE.MathUtils.DEG2RAD;
const damp = THREE.MathUtils.damp;
const v = (a: V3) => new THREE.Vector3(a[0], a[1], a[2]);
type Side = 'L' | 'R';
const SIDES: Side[] = ['L', 'R'];
/** Walking pace, radians a second; places slide past at the matching speed. */
export const STEP = 4.1;

export interface FigureLook {
  /** Colour multipliers per part, so one figure can be several people. */
  tint?: Partial<Record<'cloth' | 'pants' | 'scarf' | 'hair' | 'skin', string>>;
}
export interface FigureDrive { breath: number; tremor: number; time: number; still: boolean; }

/** Shared by all people: the x-ray look when the lesson goes inside someone. */
const XRAY = {
  head: 'uniform float uXray, uFade;\nuniform vec3 uGlow;',
  body: /* glsl */ `
  float ndv = abs(dot(normalize(normal), normalize(vViewPosition)));
  float rim = pow(1. - ndv, 2.2);
  outgoingLight += diffuseColor.rgb * uGlow * (.35 + .8 * rim);
  outgoingLight = mix(outgoingLight, diffuseColor.rgb * .35 + vec3(.60,.78,.86) * (.06 + .5 * rim), uXray);
  diffuseColor.a *= mix(1., .03 + .42 * rim, uXray);
  diffuseColor.a *= 1. - uFade;
  #include <opaque_fragment>`,
};
const SURFACE: Record<string, { roughness: number; sheen?: number }> = {
  skin: { roughness: 0.6 }, cloth: { roughness: 0.92, sheen: 0.35 }, coat: { roughness: 0.9 }, pants: { roughness: 0.94 }, scarf: { roughness: 0.88, sheen: 0.4 }, wrap: { roughness: 0.7, sheen: 0.3 }, hair: { roughness: 0.68 }, eye: { roughness: 0.12 },
};

export class Figure {
  readonly root = new THREE.Group();
  private readonly bones = new Map<string, THREE.Bone>();
  private readonly rest = new Map<string, THREE.Vector3>();
  private readonly ends: Record<string, THREE.Vector3> = {};
  private readonly meshes: THREE.Mesh[] = [];
  private readonly faces: THREE.Mesh[] = [];
  private readonly materials: THREE.MeshStandardMaterial[] = [];
  private readonly uniforms = { uXray: { value: 0 }, uFade: { value: 0 }, uGlow: { value: new THREE.Color(0) } };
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
  private readonly seed: number;
  /** Speaking just now. */
  talk = false;

  private held: Record<Held, THREE.Mesh> | null = null;
  holds: Held | null = null;
  /** Cloth on the head, shown only in the poses that ask for it. */
  private wrap: THREE.Mesh[] = [];

  constructor(gltf: GLTF, look: FigureLook, seed: number, high: boolean, pose: PoseId) {
    const scene = cloneRig(gltf.scene) as THREE.Group;
    this.seed = seed;
    this.now = structuredClone(POSES[pose]);
    this.goal = POSES[pose];
    scene.traverse((o) => {
      if ((o as THREE.Bone).isBone) this.bones.set(o.name, o as THREE.Bone);
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      const part = (m.material as THREE.Material).name;
      const s = SURFACE[part] ?? { roughness: 0.9 };
      const mat = high && s.sheen ? new THREE.MeshPhysicalMaterial({ sheen: s.sheen, sheenRoughness: 0.7 }) : new THREE.MeshStandardMaterial();
      mat.roughness = s.roughness;
      mat.vertexColors = true;
      mat.side = (m.material as THREE.Material).side;
      const tint = look.tint?.[part as 'cloth'];
      if (tint) mat.color.set(tint);
      mat.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, this.uniforms);
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\n${XRAY.head}`).replace('#include <opaque_fragment>', XRAY.body);
      };
      mat.customProgramCacheKey = () => `person-${high && !!s.sheen}`;
      m.material = mat;
      m.frustumCulled = false;
      m.castShadow = part !== 'eye';
      m.receiveShadow = part !== 'eye';
      this.materials.push(mat);
      this.meshes.push(m);
      if (part === 'wrap') { this.wrap.push(m); m.visible = WRAPPED.has(pose); }
      if (m.morphTargetInfluences) this.faces.push(m);
    });
    scene.updateMatrixWorld(true);
    for (const [n, b] of this.bones) this.rest.set(n, b.getWorldPosition(new THREE.Vector3()));
    const ends = this.findEnds(gltf);
    for (const [k, p] of Object.entries(ends)) this.ends[k] = new THREE.Vector3(...p);
    this.unit = this.ends.crown!.y / 1.6;
    // A phone or a pen, laid in the right palm while the hand is at rest and carried by the hand from then on.
    const hand = this.rest.get('handR')!, tip = this.ends.tipR!, palm = this.restPalm('R'), aim = tip.clone().sub(hand).normalize();
    const lay = (size: V3, color: string, along: number, out: number, tilt: number) => {
      const o = new THREE.Mesh(new THREE.BoxGeometry(...size), new THREE.MeshStandardMaterial({ color, roughness: 0.4 }));
      o.position.copy(hand).lerp(tip, along).addScaledVector(palm, out * this.unit);
      o.quaternion.copy(frame(aim, palm)).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), tilt));
      o.visible = false; o.castShadow = true;
      scene.add(o); this.bones.get('handR')!.attach(o);
      this.materials.push(o.material);
      return o;
    };
    this.held = { phone: lay([0.145, 0.009, 0.07], '#20282c', 0.75, 0.024, 0), pen: lay([0.15, 0.008, 0.008], '#3a5f9a', 0.72, 0.03, -0.9), torch: lay([0.19, 0.036, 0.036], '#a9b0ae', 0.85, 0.03, 0) };
    this.root.add(scene);
  }

  private findEnds(gltf: GLTF): Record<string, V3> {
    let ends: Record<string, V3> | undefined;
    gltf.scene.traverse((o) => { ends ??= (o.userData as { ends?: Record<string, V3> }).ends; });
    ends ??= (gltf.userData as { ends?: Record<string, V3> }).ends;
    if (!ends) throw new Error('figure has no limb ends');
    return ends;
  }

  /** Eye height and forward offset for a pose, in the figure's own space. */
  eyeAt(): THREE.Vector3 {
    this.root.updateMatrixWorld(true);
    const a = this.bones.get('eyeL')!.getWorldPosition(new THREE.Vector3());
    return this.root.worldToLocal(a.add(this.bones.get('eyeR')!.getWorldPosition(new THREE.Vector3())).multiplyScalar(0.5));
  }

  setPose(id: PoseId, instant: boolean) {
    this.goal = POSES[id];
    this.holds = HOLDS[id] ?? null;
    for (const m of this.wrap) m.visible = WRAPPED.has(id);
    if (instant) this.now = structuredClone(this.goal);
  }

  settle() {
    this.now = structuredClone(this.goal) as Pose;
    this.xray = this.xrayGoal;
    this.glow = this.glowGoal;
    this.stareNow = this.stare;
    this.stareMix = this.stareUp;
    this.straight = Math.min(1, this.xray * 1.6);
    this.fadeNow = this.fade;
  }

  update(dt: number, d: FigureDrive) {
    const g = this.goal as unknown as Record<string, number | number[]>, n = this.now as unknown as Record<string, number | number[]>;
    for (const k in g) {
      const a = g[k]!;
      // Eyes lead, the head follows, the body last: that is what makes a turn look alive.
      const rate = k === 'eyes' ? 7 : k === 'look' || k === 'nod' ? 3.2 : 2.3;
      if (typeof a === 'number') n[k] = damp(n[k] as number, a, rate, dt);
      else { const b = n[k] as number[]; for (let i = 0; i < a.length; i++) b[i] = damp(b[i]!, a[i]!, rate, dt); }
    }
    this.xray = damp(this.xray, this.xrayGoal, 2.6, dt);
    if (Math.abs(this.xray - this.xrayGoal) < 0.004) this.xray = this.xrayGoal;
    this.glow = damp(this.glow, this.glowGoal, 3, dt);
    this.stareNow = damp(this.stareNow, this.stare, 2, dt);
    this.stareMix = damp(this.stareMix, this.stareUp, 2, dt);
    this.fadeNow = damp(this.fadeNow, this.fade, 3, dt);
    if (dt > 0) this.straight = damp(this.straight, this.xrayGoal > 0.02 ? 1 : 0, 3.4, dt);
    this.pose(d);
    this.shade();
  }

  /** Turns the torch in the hand to what it should light. */
  shine(aim: (at: THREE.Vector3) => THREE.Vector3) {
    const o = this.held?.torch;
    if (!o) return;
    this.root.updateWorldMatrix(true, true);
    const at = o.getWorldPosition(new THREE.Vector3()), dir = aim(at).clone().sub(at).normalize();
    o.quaternion.copy(o.parent!.getWorldQuaternion(new THREE.Quaternion()).invert()).multiply(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir));
  }

  private shade() {
    this.uniforms.uXray.value = this.xray;
    this.uniforms.uFade.value = this.fadeNow;
    this.uniforms.uGlow.value.setRGB(1, 0.78, 0.5).multiplyScalar(this.glow * 0.55);
    if (this.held) for (const k of ['phone', 'pen', 'torch'] as const) this.held[k].visible = this.holds === k && this.xray < 0.25 && this.fadeNow < 0.4;
    const through = this.xray > 0 || this.fadeNow > 0.01;
    for (const m of this.meshes) {
      const mat = m.material as THREE.MeshStandardMaterial;
      if (mat.transparent !== through) { mat.transparent = through; mat.needsUpdate = true; }
      mat.depthWrite = this.xray < 0.5 && this.fadeNow < 0.6;
      m.renderOrder = through ? 14 : 0;
      m.castShadow = this.xray < 0.5 && mat.roughness > 0.2;
    }
  }

  /** Turns bone `name` so that its rest direction `from` points along `to`; `spin` fixes the roll around it. */
  private readonly world = new Map<string, THREE.Quaternion>();
  private place(name: string, q: THREE.Quaternion) {
    const b = this.bones.get(name)!;
    const parent = this.world.get(b.parent!.name);
    b.quaternion.copy(parent ? parent.clone().invert().multiply(q) : q);
    this.world.set(name, q.clone());
  }
  private at(name: string): THREE.Vector3 {
    // Position of a bone in figure space from the already placed parents.
    const b = this.bones.get(name)!, p = b.position.clone();
    const parent = b.parent as THREE.Bone;
    if (!(parent as THREE.Bone).isBone) return p;
    return p.applyQuaternion(this.world.get(parent.name)!).add(this.at(parent.name));
  }

  private pose(d: FigureDrive) {
    const p = this.now, u = this.unit, still = d.still, t = d.time + this.seed * 7.3;
    const wob = (f: number, a: number) => (still ? 0 : Math.sin(t * f + this.seed * 5) * a);
    const e = new THREE.Euler();
    const q = (x: number, y: number, z: number) => new THREE.Quaternion().setFromEuler(e.set(x * RAD, y * RAD, z * RAD, 'YXZ'));
    this.world.clear();
    const hips = this.bones.get('hips')!;
    hips.position.set(p.hip[0] * u, (p.hip[1] - 0.012 * p.walk * (1 + Math.cos(t * STEP * 2))) * u, p.hip[2] * u);
    const shake = still ? 0 : d.tremor;
    const free = 1 - this.straight, m = this.stareMix;
    const lean = (p.lean + wob(0.5, 0.5)) * free, turn = (p.turn + wob(0.37, 0.6)) * free;
    this.place('hips', q(lean * 0.15, turn * 0.1, 0));
    this.place('belly', q(lean * 0.55, turn * 0.45, p.tilt * 0.5 * free));
    const chest = q(lean - d.breath * 1.3 * free, turn, p.tilt * free);
    this.place('chest', chest);
    this.bones.get('chest')!.scale.set(1 + 0.012 * d.breath, 1, 1 + 0.03 * d.breath);
    const look = (p.look * (1 - m) + this.stareNow * m + wob(0.31, 1.1)) * free;
    const nod = (p.nod * (1 - m) + 3 * m + wob(0.43, 0.7) + shake * Math.sin(t * 43) * 0.25) * free;
    this.place('neck', q(lean * 0.6 + nod * 0.35, turn + (look - turn) * 0.45, p.headTilt * 0.4 * free));
    this.place('head', q(nod, look, p.headTilt * free));
    const dart = still ? 0 : Math.sin(Math.floor(t * 0.9) * 12.9) * 2.2;
    for (const s of SIDES) this.place(`eye${s}`, this.world.get('head')!.clone().multiply(q(-p.eyes[1] * (1 - m), p.eyes[0] * (1 - m) + dart, 0)));
    const up = p.shoulders * u + d.breath * 0.004;
    for (const s of SIDES) {
      const side = s === 'L' ? 1 : -1;
      const len = this.rest.get(`arm${s}`)!.distanceTo(this.rest.get(`clavicle${s}`)!);
      this.place(`clavicle${s}`, chest.clone().multiply(q(0, 0, side * Math.asin(Math.min(0.5, up / len)) / RAD)));
      const go = Math.sin(t * STEP + (side > 0 ? 0 : Math.PI)) * p.walk, lift = Math.max(0, Math.cos(t * STEP + (side > 0 ? 0 : Math.PI))) * p.walk;
      const jig = shake * 0.0035 * Math.sin(t * 47 + side);
      const arm = { hand: p[`hand${s}`], palm: p[`palm${s}`], aim: p[`aim${s}`], pole: p[`elbow${s}`] };
      const follow = arm.hand[1] > 0.7 && p.hip[1] < 0.6 ? d.breath * 0.006 : 0;
      this.limb(`arm${s}`, `fore${s}`, `hand${s}`, v(arm.hand).multiplyScalar(u).add(new THREE.Vector3(jig, jig * 0.7 + 0.02 * go * go, follow - 0.09 * go)), v(arm.pole));
      this.hand(s, v(arm.aim).normalize(), v(arm.palm).normalize(), p[`curl${s}`]);
      const foot = p[`foot${s}`];
      const ankle = v(foot).multiplyScalar(u);
      ankle.y += this.rest.get(`foot${s}`)!.y + 0.055 * lift; ankle.z += 0.14 * go;
      this.limb(`thigh${s}`, `shin${s}`, `foot${s}`, ankle, new THREE.Vector3(side * 0.12, 0.4, 1));
      // The sole stays flat; toes point a little outwards.
      this.place(`foot${s}`, q(0, side * 6 - Math.atan2(this.ends[`toe${s}`]!.x - this.rest.get(`foot${s}`)!.x, this.ends[`toe${s}`]!.z - this.rest.get(`foot${s}`)!.z) / RAD + side * 6, 0));
    }
    const beat = (t * 0.21 + this.seed * 0.37) % 1;
    const blink = still ? 0 : Math.max(0, 1 - Math.abs(beat - 0.5) * 60);
    const shut = Math.max(blink, THREE.MathUtils.smoothstep(-p.eyes[1] * (1 - m), 18, 27));
    // Lips move in short uneven groups while the person speaks.
    const speak = this.talk && !still ? Math.max(0, Math.sin(t * 11) * 0.5 + Math.sin(t * 17.3) * 0.35 + 0.2) * (Math.sin(t * 2.3) > -0.7 ? 1 : 0.1) : 0;
    const breathe = Math.max(p.mouth * (0.5 + 0.5 * d.breath), speak);
    for (const f of this.faces) {
      const i = f.morphTargetDictionary!, w = f.morphTargetInfluences!;
      w[i.blink!] = shut; w[i.worry!] = p.worry; w[i.ease!] = p.ease; w[i.breath!] = breathe;
    }
  }

  private limb(a: string, b: string, c: string, target: THREE.Vector3, pole: THREE.Vector3) {
    const A = this.at(a), ra = this.rest.get(a)!, rb = this.rest.get(b)!, rc = this.rest.get(c)!;
    const l1 = ra.distanceTo(rb), l2 = rb.distanceTo(rc);
    const dir = target.clone().sub(A);
    const len = THREE.MathUtils.clamp(dir.length(), Math.abs(l1 - l2) + 0.01, (l1 + l2) * 0.998);
    dir.normalize();
    const side = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
    const cos = (l1 * l1 + len * len - l2 * l2) / (2 * l1 * len);
    const mid = A.clone().addScaledVector(dir, cos * l1).addScaledVector(side, Math.sqrt(Math.max(0, 1 - cos * cos)) * l1);
    const end = A.clone().addScaledVector(dir, len);
    // The bend plane fixes the roll, so sleeves and knees face the right way.
    const turn = (from1: THREE.Vector3, from2: THREE.Vector3, to: THREE.Vector3, bend: THREE.Vector3, restBend: THREE.Vector3) =>
      frame(to, bend).multiply(frame(from2.clone().sub(from1).normalize(), restBend).invert());
    const restDir = rc.clone().sub(ra).normalize();
    const restBend = rb.clone().sub(ra).addScaledVector(restDir, -rb.clone().sub(ra).dot(restDir));
    if (restBend.lengthSq() < 1e-6) restBend.copy(pole);
    restBend.normalize();
    this.place(a, turn(ra, rb, mid.clone().sub(A).normalize(), side, restBend));
    this.place(b, turn(rb, rc, end.clone().sub(mid).normalize(), side, restBend));
  }

  private hand(s: Side, aim: THREE.Vector3, palm: THREE.Vector3, curl: number) {
    const w = this.rest.get(`hand${s}`)!, restAim = this.ends[`tip${s}`]!.clone().sub(w).normalize();
    const q = frame(aim, palm).multiply(frame(restAim, this.restPalm(s)).invert());
    this.place(`hand${s}`, q);
    // Fingers close around the line across the knuckles.
    const across = restAim.clone().cross(this.restPalm(s)).normalize();
    this.place(`grip${s}`, q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(across, curl * 1.25)));
  }
  private restPalm(s: Side) { return this.ends[`palm${s}`]!; }

  dispose() {
    for (const m of this.materials) m.dispose();
  }
}

/** Rotation whose x axis is `x` and whose y axis lies towards `y`. */
function frame(x: THREE.Vector3, y: THREE.Vector3): THREE.Quaternion {
  const X = x.clone().normalize(), Z = X.clone().cross(y);
  if (Z.lengthSq() < 1e-8) Z.crossVectors(X, new THREE.Vector3(0.3, 0.5, 0.8));
  Z.normalize();
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Z.clone().cross(X), Z));
}
