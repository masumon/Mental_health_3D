import { MathUtils, type Vector3 } from 'three';
import type { Pose, PoseId } from './poses';

const { damp } = MathUtils;
/** The single movements a feeling face is made of (tools/people/build.mjs, UNITS). L and R are the person's own left and right. */
export const UNITS = ['blink', 'wide', 'browUp', 'down', 'press', 'spread', 'part', 'jaw', 'squintL', 'browInL', 'browDownL', 'cheekL', 'smileL', 'squintR', 'browInR', 'browDownR', 'cheekR', 'smileR'] as const;
export type Unit = (typeof UNITS)[number];
type Look = Partial<Record<'lid' | 'wide' | 'browUp' | 'down' | 'press' | 'spread' | 'part' | 'jaw' | 'squint' | 'browIn' | 'browDown' | 'cheek' | 'smile', number>>;

/** What a worry is made of when it is this feeling and not another; the pose's own `worry` says how strong. */
const FEAR: Look = { browIn: 1.15, browUp: 0.4, browDown: 0.4, wide: 1.1, spread: 0.75, down: 0.3 };
const SHAME: Look = { browIn: 1, browDown: 0.25, press: 0.9, down: 0.55, cheek: 0.25, squint: 0.1 };
const CARE: Look = { browIn: 1, browDown: 0.4, press: 0.3, squint: 0.12, down: 0.15 };
/** Tiredness is the face letting go, whatever the pose says of worry. */
const TIRED: Look = { lid: 0.2, browIn: 0.12, down: 0.18, part: 0.22, jaw: 0.03 };
const EASE: Look = { smile: 0.45, squint: 0.3, cheek: 0.35 };

const FEELS: Partial<Record<PoseId, Look>> = {
  startle: FEAR, storm: FEAR, flee: FEAR, brace: FEAR, jolt: FEAR, rooted: FEAR, lost: FEAR, frozen: FEAR, guard: FEAR, whistle: FEAR,
  ashamed: SHAME, huddle: SHAME, huddleLook: SHAME, paper: SHAME,
};
const WEARY = new Set<PoseId>(['tired', 'absent', 'abed', 'cradleAway']);

/** Seconds a movement takes to come; letting go takes twice as long. Lids are quick, brows slower, the mouth slowest. */
const comes = (u: Unit) => (u === 'wide' || u.startsWith('squint') || u === 'blink' ? 0.12 : u.startsWith('brow') || u.startsWith('cheek') ? 0.3 : 0.4);
const RATE = UNITS.map((u) => 3 / comes(u)), LEFT = UNITS.map((u) => u.endsWith('L')), N = UNITS.length;
const PLACE = Object.fromEntries(UNITS.map((u, i) => [u, i])) as Record<Unit, number>;
const { blink: BLINK, wide: WIDE, part: PART, jaw: JAW, browInL: IN_L, browInR: IN_R } = PLACE;
const lidUnits = [WIDE, PLACE.squintL, PLACE.squintR];

/** What one face does: where it is going, where it is, and the unevenness that is this person's own. */
export class Face {
  /** How far each unit is on, in the order of UNITS; `blink` holds only how heavy the lids are. */
  readonly now = new Float32Array(N);
  private readonly goal = new Float32Array(N);
  private readonly next = new Float32Array(N);
  /** The body turns first and the face follows; one side of it a moment before the other. Fear waits for nobody. */
  private since = 9;
  private wait = 0;
  private readonly first: boolean;
  private readonly uneven: number;

  constructor(seed: number) {
    this.first = Math.sin(seed * 12.9) > 0;
    this.uneven = 0.035 + 0.015 * Math.abs(Math.sin(seed * 7.7));
  }

  set(id: PoseId, p: Pose, instant: boolean) {
    const kind = WEARY.has(id) ? TIRED : FEELS[id] ?? CARE, strong = kind === TIRED ? 1 : Math.min(1, p.worry), ease = kind === TIRED ? 0 : p.ease;
    for (let i = 0; i < N; i++) {
      const u = UNITS[i]!, side = /[LR]$/.test(u), k = (u === 'blink' ? 'lid' : side ? u.slice(0, -1) : u) as keyof Look;
      let x = (kind[k] ?? 0) * strong + (EASE[k] ?? 0) * ease;
      if (i === PART) x = Math.max(x, p.mouth * 0.8);
      if (i === JAW) x = Math.max(x, p.mouth * (kind === FEAR ? 0.2 : 0.12));
      this.next[i] = side ? x + (LEFT[i] === this.first ? this.uneven : -this.uneven) * Math.min(1, x) : x;
    }
    this.since = 0; this.wait = kind === FEAR ? 0.08 : 0.35;
    if (instant) this.settle();
  }

  settle() { this.goal.set(this.next); this.now.set(this.next); this.since = 9; }

  step(dt: number) {
    this.since += dt;
    for (let i = 0; i < N; i++) {
      const side = i >= PLACE.squintL, late = side && LEFT[i] !== this.first ? 0.06 : 0;
      if (this.since >= this.wait + late) this.goal[i] = this.next[i]!;
      const from = this.now[i]!, to = this.goal[i]!;
      this.now[i] = damp(from, to, to < from ? RATE[i]! / 2 : RATE[i]!, dt);
    }
  }

  /**
   * Lays the face on the influences of a mesh. `shut` is how far the lids are down, `speak` how far this moment's word opens the
   * mouth, `live` the small life of the brows. While someone else speaks the mouth does nothing at all: a lip that moves then
   * looks as if it were saying the words.
   */
  write(at: readonly number[], w: number[], shut: number, speak: number, live: number) {
    for (let i = 0; i < N; i++) w[at[i]!] = this.now[i]!;
    const open = 1 - shut;
    w[at[BLINK]!] = shut;
    for (const i of lidUnits) w[at[i]!]! *= open;
    w[at[IN_L]!]! += live; w[at[IN_R]!]! += live * 0.8;
    w[at[PART]!] = Math.max(this.now[PART]!, 0.5 * speak); w[at[JAW]!] = Math.max(this.now[JAW]!, 0.12 * speak);
  }

  /** The folds the skin makes of it, for the shader: across the forehead, between the brows, beside the mouth. */
  creases(out: Vector3) {
    const n = this.now, inner = (n[IN_L]! + n[IN_R]!) / 2, frown = (n[PLACE.browDownL]! + n[PLACE.browDownR]!) / 2, lift = (n[PLACE.smileL]! + n[PLACE.smileR]! + n[PLACE.cheekL]! + n[PLACE.cheekR]!) / 2;
    out.set(0.35 * n[PLACE.browUp]! + 0.25 * inner, 0.3 * inner + 0.9 * frown, 0.35 * lift + 0.25 * n[PLACE.spread]! + 0.2 * n[PLACE.down]!);
  }

  /** How heavy the lids hang by themselves, and how wide the eyes are torn open. */
  get heavy() { return this.now[BLINK]!; }
  get torn() { return Math.min(1, this.now[WIDE]!); }
}

/** The four old looks out of the same units, for someone who borrows this model and whose own face has not been made yet: to the last point what it was. */
export function plain(at: readonly number[], w: number[], shut: number, worry: number, ease: number, breath: number) {
  w.fill(0);
  w[at[BLINK]!] = shut;
  w[at[IN_L]!] = w[at[IN_R]!] = 0.9 * worry; w[at[PLACE.down]!] = 0.35 * worry; w[at[WIDE]!] = 0.25 * worry;
  w[at[PLACE.smileL]!] = w[at[PLACE.smileR]!] = 0.45 * ease; w[at[PLACE.squintL]!] = w[at[PLACE.squintR]!] = 0.18 * ease;
  w[at[PART]!] = 0.5 * breath; w[at[JAW]!] = 0.12 * breath;
}
