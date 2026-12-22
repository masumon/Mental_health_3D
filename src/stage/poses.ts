/**
 * How a person holds themselves. Lengths are metres for a person 1.6 m tall, measured from the
 * floor point under the hips; +z is the person's front, +x the person's left. Hands and feet are
 * reached with two-bone IK, so a pose is a set of places, not a list of joint angles.
 */
export type V3 = [number, number, number];
export interface Pose {
  hip: V3;
  /** Degrees. Lean forward, turn to the left, tilt to the left. */
  lean: number; turn: number; tilt: number;
  nod: number; look: number; headTilt: number;
  /** Eyes only, degrees: to the left, up. */
  eyes: [number, number];
  /** Metres the shoulders are pulled up. */
  shoulders: number;
  handL: V3; handR: V3; palmL: V3; palmR: V3; aimL: V3; aimR: V3; elbowL: V3; elbowR: V3;
  footL: V3; footR: V3;
  curlL: number; curlR: number;
  worry: number; ease: number; mouth: number;
}

const sit: Pose = {
  hip: [0, 0.47, 0], lean: 1, turn: 0, tilt: 0, nod: 4, look: 0, headTilt: 0, eyes: [0, -4], shoulders: 0,
  handL: [0.095, 0.605, 0.235], handR: [-0.1, 0.595, 0.225], palmL: [-0.1, -1, -0.15], palmR: [0.1, -1, -0.15], aimL: [-0.8, -0.22, 0.55], aimR: [0.75, -0.2, 0.62], elbowL: [1, -0.5, -0.8], elbowR: [-1, -0.5, -0.8],
  footL: [0.1, 0, 0.42], footR: [-0.1, 0, 0.4], curlL: 0.45, curlR: 0.4, worry: 0, ease: 0.35, mouth: 0,
};
const stand: Pose = {
  ...sit, hip: [0, 0.83, 0], nod: 2, handL: [0.27, 0.73, 0.06], handR: [-0.27, 0.73, 0.06], palmL: [-1, 0, 0], palmR: [1, 0, 0], aimL: [0, -1, 0.15], aimR: [0, -1, 0.15], elbowL: [0.6, 0, -1], elbowR: [-0.6, 0, -1],
  footL: [0.09, 0, 0.03], footR: [-0.09, 0, -0.02], curlL: 0.35, curlR: 0.35,
};
const of = (base: Pose, p: Partial<Pose>): Pose => ({ ...base, ...p });

export const POSES = {
  sit, stand,
  /** Looking out of the window on the person's right. */
  gaze: of(sit, { look: -46, turn: -9, nod: 2, eyes: [-12, 2], headTilt: 3 }),
  /** The first jolt: a hand goes to the chest. */
  startle: of(sit, { lean: 5, nod: 14, look: 6, eyes: [0, -14], shoulders: 0.02, worry: 0.7, ease: 0, mouth: 0.5,
    handR: [-0.085, 0.79, 0.225], palmR: [0.15, 0, -1], aimR: [0.85, 0.5, 0.12], elbowR: [-1, -0.7, 0.1], curlR: 0.1 }),
  /** Deep in it: shoulders up, both arms close, knees together. */
  storm: of(sit, { lean: 8, nod: 12, look: -4, eyes: [8, 2], shoulders: 0.04, worry: 1, ease: 0, mouth: 0.8,
    handR: [-0.08, 0.8, 0.245], palmR: [0.15, 0, -1], aimR: [0.8, 0.6, 0.14], elbowR: [-1, -0.8, 0.1], curlR: 0.55,
    handL: [0.09, 0.62, 0.27], curlL: 0.95, elbowL: [1, -0.2, -0.6], footL: [0.075, 0, 0.36], footR: [-0.075, 0, 0.34] }),
  /** Ready to run: weight forward, eyes on the door. */
  flee: of(sit, { lean: 17, turn: 14, nod: -8, look: 34, eyes: [14, 0], shoulders: 0.035, worry: 1, ease: 0, mouth: 0.7,
    handL: [0.23, 0.53, 0.16], palmL: [0, -1, 0], aimL: [0.1, -0.1, 1], elbowL: [1, 0.4, -0.9], curlL: 0.8, handR: [-0.16, 0.6, 0.27], curlR: 0.9,
    footL: [0.12, 0, 0.2], footR: [-0.11, 0, 0.3] }),
  /** Thoughts will not line up: hand to the forehead. */
  blank: of(sit, { lean: 9, nod: 20, look: 4, eyes: [0, -10], shoulders: 0.025, worry: 0.9, ease: 0, mouth: 0.3,
    handL: [0.135, 1.03, 0.235], palmL: [-0.75, 0.1, -0.7], aimL: [-0.55, 0.95, -0.1], elbowL: [0.7, -1, 0.5], curlL: 0.25, curlR: 0.8 }),
  /** Both feet pressed to the floor, hands open on the lap. */
  ground: of(sit, { lean: 3, nod: 8, eyes: [0, -10], shoulders: 0.01, worry: 0.35, ease: 0.1, footL: [0.1, 0, 0.36], footR: [-0.1, 0, 0.36], handL: [0.11, 0.6, 0.27], handR: [-0.11, 0.6, 0.27], aimL: [-0.12, -0.12, 1], aimR: [0.12, -0.12, 1], curlL: 0.3, curlR: 0.3 }),
  /** Looking around, naming what is there. */
  around: of(sit, { lean: 1, nod: -2, look: 24, eyes: [14, 4], worry: 0.25, ease: 0.15, footL: [0.1, 0, 0.36], footR: [-0.1, 0, 0.36] }),
  /** One hand on the belly, following the breath. */
  belly: of(sit, { lean: 0, nod: 7, eyes: [0, -16], worry: 0.05, ease: 0.45, handR: [-0.1, 0.65, 0.2], palmR: [0.2, 0, -1], aimR: [1, 0.12, 0.15], elbowR: [-1, -0.6, -0.2], curlR: 0.1, handL: [0.1, 0.78, 0.215], palmL: [-0.2, 0, -1], aimL: [-1, 0.3, 0.05], elbowL: [1, -0.7, 0], curlL: 0.1 }),
  /** Studying at the table on the right, pen in hand. */
  write: of(sit, { lean: 10, turn: -20, look: -40, nod: 22, eyes: [-4, -12], ease: 0.2, handR: [-0.42, 0.71, 0.34], palmR: [0.5, -0.9, 0.1], aimR: [-0.25, -0.2, 1], elbowR: [-1, -0.4, -0.5], curlR: 0.75, handL: [-0.02, 0.62, 0.26] }),
  /** On the phone, the other hand resting. */
  call: of(sit, { nod: 6, look: 8, headTilt: -5, eyes: [4, -6], ease: 0.25, worry: 0.15, handR: [-0.1, 1.0, 0.115], palmR: [0.9, 0.1, -0.35], aimR: [-0.02, 0.86, -0.5], elbowR: [-0.7, -1, 0.35], curlR: 0.45 }),
  /** Half laughing it off, not yet understanding. */
  shrug: of(sit, { lean: -3, nod: -3, look: 4, ease: 0.6, handR: [-0.24, 0.8, 0.28], palmR: [0, 1, 0.1], aimR: [-0.6, 0.15, 1], elbowR: [-0.8, -1, -0.2], curlR: 0.2 }),
  /** Sits up: something is wrong with the friend. */
  notice: of(sit, { lean: 14, nod: 2, ease: 0, worry: 0.7, mouth: 0.3, handL: [0.12, 0.62, 0.32], handR: [-0.12, 0.62, 0.32], aimL: [-0.12, -0.12, 1], aimR: [0.12, -0.12, 1] }),
  tired: of(sit, { lean: 7, nod: 13, headTilt: 4, eyes: [0, -10], ease: 0.2, worry: 0.15 }),
  /** Turned to someone on the left, talking or listening. */
  toLeft: of(sit, { turn: 16, look: 40, eyes: [6, 0], nod: 3, ease: 0.4 }),
  toRight: of(sit, { turn: -16, look: -40, eyes: [-6, 0], nod: 3, ease: 0.4 }),
  tellLeft: of(sit, { turn: 14, look: 38, eyes: [6, -2], nod: 6, ease: 0.3, worry: 0.25, handR: [-0.07, 0.79, 0.22], palmR: [0.15, 0, -1], aimR: [0.9, 0.45, 0.1], elbowR: [-1, -0.7, 0], curlR: 0.2 }),
  /** Leaning in to the person on the right, one open hand offered but not touching. */
  offerRight: of(sit, { lean: 7, turn: -22, look: -40, eyes: [-6, -2], nod: 6, ease: 0.45, worry: 0.2, handR: [-0.13, 0.78, 0.34], palmR: [0.2, 1, 0.1], aimR: [-0.45, 0.2, 1], elbowR: [-0.8, -1, -0.3], curlR: 0.15 }),
  /** Passengers. */
  doze: of(sit, { nod: 26, headTilt: 9, eyes: [0, -26], ease: 0.1, lean: 3 }),
  phone: of(sit, { nod: 24, eyes: [0, -16], handR: [-0.06, 0.77, 0.3], palmR: [0.2, 0.75, -0.75], aimR: [0.4, 0.8, 0.5], elbowR: [-0.8, -1, 0], curlR: 0.8 }),
  read: of(sit, { nod: 22, eyes: [0, -14], handR: [-0.1, 0.8, 0.29], palmR: [0.6, 0.5, -0.5], aimR: [0.3, 0.6, 0.8], elbowR: [-1, -1, 0], handL: [0.12, 0.8, 0.29], palmL: [-0.6, 0.5, -0.5], aimL: [-0.3, 0.6, 0.8], elbowL: [1, -1, 0], curlL: 0.6, curlR: 0.6 }),
  /** The doctor, listening with a pen in hand. */
  listen: of(sit, { lean: 8, nod: 3, ease: 0.5, handL: [0.13, 0.79, 0.36], palmL: [0, -1, 0], aimL: [-0.8, 0, 0.6], elbowL: [1, -0.6, -0.2], handR: [-0.12, 0.79, 0.37], palmR: [0.3, -1, 0], aimR: [0.6, -0.05, 0.8], elbowR: [-1, -0.6, -0.2], curlL: 0.4, curlR: 0.55 }),
  /** Standing at the stall, pouring tea. */
  pour: of(stand, { nod: 16, eyes: [0, -12], ease: 0.4, handR: [-0.15, 1.02, 0.36], palmR: [1, 0, 0], aimR: [0.2, 0.1, 1], elbowR: [-1, -0.7, 0], curlR: 0.85, handL: [0.1, 0.92, 0.36], palmL: [-1, 0, 0], aimL: [-0.2, 0.1, 1], elbowL: [1, -0.7, 0], curlL: 0.6 }),
} satisfies Record<string, Pose>;
export type PoseId = keyof typeof POSES;
export const POSE_IDS = Object.keys(POSES) as PoseId[];
/** What is in the right hand. */
export const HOLDS: Partial<Record<PoseId, 'phone' | 'pen'>> = { phone: 'phone', call: 'phone', write: 'pen', listen: 'pen' };
