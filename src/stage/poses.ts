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
  /** 0..1: feet and arms swing as in an easy walk. */
  walk: number;
  /** 1 lies on the back with the head away from the front; the rest of the pose stays as if standing. */
  lie: number;
  /** Degrees turned onto the left side while lying. */
  roll: number;
}

const sit: Pose = {
  hip: [0, 0.47, 0], lean: 1, turn: 0, tilt: 0, nod: 4, look: 0, headTilt: 0, eyes: [0, -4], shoulders: 0,
  handL: [0.095, 0.605, 0.235], handR: [-0.1, 0.595, 0.225], palmL: [-0.1, -1, -0.15], palmR: [0.1, -1, -0.15], aimL: [-0.8, -0.22, 0.55], aimR: [0.75, -0.2, 0.62], elbowL: [1, -0.5, -0.8], elbowR: [-1, -0.5, -0.8],
  footL: [0.1, 0, 0.42], footR: [-0.1, 0, 0.4], curlL: 0.45, curlR: 0.4, worry: 0, ease: 0.35, mouth: 0, walk: 0, lie: 0, roll: 0,
};
const stand: Pose = {
  ...sit, hip: [0, 0.83, 0], nod: 2, handL: [0.27, 0.73, 0.06], handR: [-0.27, 0.73, 0.06], palmL: [-1, 0, 0], palmR: [1, 0, 0], aimL: [0, -1, 0.15], aimR: [0, -1, 0.15], elbowL: [0.6, 0, -1], elbowR: [-0.6, 0, -1],
  footL: [0.09, 0, 0.03], footR: [-0.09, 0, -0.02], curlL: 0.35, curlR: 0.35,
};
/** On the back in bed, arms beside the body, head on a pillow. */
const lie: Pose = {
  ...stand, lie: 1, nod: 10, handL: [0.27, 0.77, 0.0], handR: [-0.27, 0.76, 0.0], palmL: [-0.3, 0, -1], palmR: [0.3, 0, -1], aimL: [0.1, -1, 0.05], aimR: [-0.1, -1, 0.05], elbowL: [1, 0, -0.35], elbowR: [-1, 0, -0.35],
  footL: [0.11, 0, 0.0], footR: [-0.12, 0, 0.0], curlL: 0.4, curlR: 0.35, ease: 0,
};
/** Arms around a swaddled baby. */
const HOLDING: Partial<Pose> = { handL: [-0.03, 0.665, 0.265], palmL: [0.1, 1, -0.25], aimL: [-0.92, -0.05, 0.38], elbowL: [1, -0.9, -0.2], curlL: 0.45, handR: [-0.17, 0.7, 0.305], palmR: [0.7, 0.25, -0.65], aimR: [0.68, 0.05, 0.5], elbowR: [-1, -0.8, -0.2], curlR: 0.4 };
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
  belly: of(sit, { lean: 0, nod: 7, eyes: [0, -16], worry: 0.05, ease: 0.45, handR: [-0.1, 0.65, 0.2], palmR: [0.2, 0, -1], aimR: [1, 0.12, 0.15], elbowR: [-1, -0.6, -0.2], curlR: 0.1, handL: [0.1, 0.7, 0.22], palmL: [-0.2, 0, -1], aimL: [-1, 0.15, 0.05], elbowL: [1, -0.7, 0], curlL: 0.1 }),
  /** Studying at the table on the right, pen in hand. */
  write: of(sit, { lean: 10, turn: -20, look: -40, nod: 22, eyes: [-4, -12], ease: 0.2, handR: [-0.42, 0.71, 0.34], palmR: [0.5, -0.9, 0.1], aimR: [-0.25, -0.2, 1], elbowR: [-1, -0.4, -0.5], curlR: 0.75, handL: [-0.02, 0.62, 0.26] }),
  /** On the phone, the other hand resting. */
  call: of(sit, { nod: 6, look: 8, headTilt: -5, eyes: [4, -6], ease: 0.25, worry: 0.15, handR: [-0.1, 1.0, 0.115], palmR: [0.9, 0.1, -0.35], aimR: [-0.02, 0.86, -0.5], elbowR: [-0.7, -1, 0.35], curlR: 0.45 }),
  /** Half laughing it off, not yet understanding. */
  shrug: of(sit, { lean: -3, nod: -3, look: 4, ease: 0.6, handR: [-0.24, 0.8, 0.28], palmR: [0, 1, 0.1], aimR: [-0.6, 0.15, 1], elbowR: [-0.8, -1, -0.2], curlR: 0.2 }),
  /** Sits up: something is wrong with the friend. */
  notice: of(sit, { lean: 14, nod: 2, ease: 0, worry: 0.7, mouth: 0.3, handL: [0.12, 0.62, 0.32], handR: [-0.12, 0.62, 0.32], aimL: [-0.12, -0.12, 1], aimR: [0.12, -0.12, 1] }),
  tired: of(sit, { lean: 7, nod: 13, headTilt: 4, eyes: [0, -10], ease: 0.2, worry: 0.15 }),
  /** Laughed at, or sure that it is their own fault: made small, turned a little away, the eyes on the floor, the hands holding each other. */
  ashamed: of(sit, { lean: 9, turn: -5, look: -9, nod: 17, headTilt: -5, eyes: [-7, -13], shoulders: 0.022, worry: 0.8, ease: 0, handL: [0.035, 0.625, 0.255], handR: [-0.035, 0.62, 0.26], palmL: [-1, -0.35, 0], palmR: [1, -0.35, 0], aimL: [-0.65, -0.05, 0.75], aimR: [0.65, -0.05, 0.75], elbowL: [0.6, -1, -0.3], elbowR: [-0.6, -1, -0.3], curlL: 0.7, curlR: 0.75, footL: [0.07, 0, 0.33], footR: [-0.07, 0, 0.31] }),
  /** Turned to someone on the left, talking or listening. */
  toLeft: of(sit, { turn: 16, look: 40, eyes: [6, 0], nod: 3, ease: 0.4 }),
  toRight: of(sit, { turn: -16, look: -40, eyes: [-6, 0], nod: 3, ease: 0.4 }),
  tellLeft: of(sit, { turn: 14, look: 38, eyes: [6, -2], nod: 6, ease: 0.3, worry: 0.25, handR: [-0.07, 0.79, 0.22], palmR: [0.15, 0, -1], aimR: [0.9, 0.45, 0.1], elbowR: [-1, -0.7, 0], curlR: 0.2 }),
  /** Leaning in to the person on the right, one open hand offered but not touching. */
  offerRight: of(sit, { lean: 7, turn: -22, look: -40, eyes: [-6, -2], nod: 6, ease: 0.45, worry: 0.2, handR: [0.0, 0.7, 0.35], palmR: [0.1, 1, 0.1], aimR: [-0.2, 0.15, 1], elbowR: [-0.8, -1, -0.3], curlR: 0.15 }),
  // On a bed with the knees drawn up: bent over a phone, and with the phone put away.
  late: of(sit, { hip: [0, 0.11, 0], lean: 13, nod: 25, headTilt: 2, eyes: [0, -13], shoulders: 0.01, ease: 0.1, handR: [-0.05, 0.53, 0.33], palmR: [0.2, 0.75, -0.75], aimR: [0.4, 0.8, 0.5], handL: [0.08, 0.46, 0.38], palmL: [-0.2, 0.3, -0.9], aimL: [-0.75, 0.1, 0.35], elbowL: [1, -0.7, 0], elbowR: [-0.8, -1, 0], footL: [0.12, 0, 0.5], footR: [-0.12, 0, 0.47], curlL: 0.5, curlR: 0.8 }),
  knees: of(sit, { hip: [0, 0.11, 0], lean: 7, nod: 3, eyes: [0, -2], ease: 0.3, handL: [0.02, 0.42, 0.5], handR: [-0.05, 0.43, 0.49], palmL: [0, -0.75, 0.55], palmR: [0, -0.75, 0.55], aimL: [-0.75, -0.55, 0.35], aimR: [0.8, -0.5, 0.35], elbowL: [1, -0.5, 0], elbowR: [-1, -0.5, 0], footL: [0.12, 0, 0.5], footR: [-0.12, 0, 0.47], curlL: 0.4, curlR: 0.4 }),
  /** On a mattress on the floor, back against the wall, feet over its edge: knees up, arms hung over them, eyes on nothing; and beside someone, turned to them with the hands at rest. */
  huddle: of(sit, { hip: [0, 0.11, 0], lean: 9, nod: 17, look: -7, headTilt: 5, eyes: [-2, -9], shoulders: 0.012, worry: 0.45, ease: 0, mouth: 0.1, handL: [0.03, 0.44, 0.5], handR: [-0.06, 0.45, 0.5], palmL: [0, -0.75, 0.55], palmR: [0, -0.75, 0.55], aimL: [-0.75, -0.55, 0.35], aimR: [0.8, -0.5, 0.35], elbowL: [1, -0.5, 0], elbowR: [-1, -0.5, 0], footL: [0.12, -0.12, 0.5], footR: [-0.12, -0.12, 0.47], curlL: 0.4, curlR: 0.4 }),
  huddleLook: of(sit, { hip: [0, 0.11, 0], lean: 9, nod: 21, look: 34, headTilt: 5, eyes: [6, -10], shoulders: 0.014, worry: 0.6, ease: 0, mouth: 0.15, handL: [0.03, 0.44, 0.5], handR: [-0.06, 0.45, 0.5], palmL: [0, -0.75, 0.55], palmR: [0, -0.75, 0.55], aimL: [-0.75, -0.55, 0.35], aimR: [0.8, -0.5, 0.35], elbowL: [1, -0.5, 0], elbowR: [-1, -0.5, 0], footL: [0.12, -0.12, 0.5], footR: [-0.12, -0.12, 0.47], curlL: 0.4, curlR: 0.4 }),
  floorBy: of(sit, { hip: [0, 0.11, 0], lean: 5, turn: -10, nod: 7, look: -34, headTilt: 3, eyes: [-6, -3], ease: 0.3, worry: 0.15, handL: [0.12, 0.44, 0.44], handR: [-0.12, 0.45, 0.42], aimL: [-0.35, -0.4, 0.85], aimR: [0.35, -0.4, 0.85], palmL: [0, -1, -0.3], palmR: [0, -1, -0.3], elbowL: [1, -0.4, 0], elbowR: [-1, -0.4, 0], footL: [0.13, -0.12, 0.55], footR: [-0.12, -0.12, 0.5] }),
  /** Wiping something on the left, one arm out to it. */
  dust: of(sit, { lean: 11, turn: 18, look: 30, nod: 15, eyes: [6, -10], ease: 0.4, handL: [0.4, 0.74, 0.36], palmL: [-0.3, -0.95, -0.1], aimL: [0.45, -0.15, 0.9], elbowL: [1, -0.4, -0.5], curlL: 0.55, handR: [-0.08, 0.61, 0.27] }),
  /** Passengers. */
  doze: of(sit, { nod: 26, headTilt: 9, eyes: [0, -26], ease: 0.1, lean: 3 }),
  phone: of(sit, { nod: 24, eyes: [0, -16], handR: [-0.06, 0.77, 0.3], palmR: [0.2, 0.75, -0.75], aimR: [0.4, 0.8, 0.5], elbowR: [-0.8, -1, 0], curlR: 0.8 }),
  read: of(sit, { nod: 22, eyes: [0, -14], handR: [-0.1, 0.8, 0.29], palmR: [0.6, 0.5, -0.5], aimR: [0.3, 0.6, 0.8], elbowR: [-1, -1, 0], handL: [0.12, 0.8, 0.29], palmL: [-0.6, 0.5, -0.5], aimL: [-0.3, 0.6, 0.8], elbowL: [1, -1, 0], curlL: 0.6, curlR: 0.6 }),
  /** The doctor, listening with a pen in hand. */
  listen: of(sit, { lean: 8, nod: 3, ease: 0.5, handL: [0.13, 0.79, 0.36], palmL: [0, -1, 0], aimL: [-0.8, 0, 0.6], elbowL: [1, -0.6, -0.2], handR: [-0.12, 0.79, 0.37], palmR: [0.3, -1, 0], aimR: [0.6, -0.05, 0.8], elbowR: [-1, -0.6, -0.2], curlL: 0.4, curlR: 0.55 }),
  /** Standing at the stall, pouring tea. */
  pour: of(stand, { nod: 16, eyes: [0, -12], ease: 0.4, handR: [-0.15, 1.02, 0.36], palmR: [1, 0, 0], aimR: [0.2, 0.1, 1], elbowR: [-1, -0.7, 0], curlR: 0.85, handL: [0.1, 0.92, 0.36], palmL: [-1, 0, 0], aimL: [-0.2, 0.1, 1], elbowL: [1, -0.7, 0], curlL: 0.6 }),
  /** Cooking at a clay stove on the right. */
  stir: of(sit, { lean: 12, turn: -14, look: -24, nod: 18, eyes: [-6, -12], ease: 0.15, handR: [-0.36, 0.68, 0.44], palmR: [0.5, -0.8, 0.2], aimR: [-0.35, -0.35, 1], elbowR: [-1, -0.5, -0.4], curlR: 0.8, handL: [0.08, 0.61, 0.27] }),
  /** Eyes on a small book on the lap, the mind somewhere else. */
  count: of(sit, { lean: 9, nod: 22, look: 3, eyes: [0, -9], shoulders: 0.018, worry: 0.7, ease: 0, handL: [0.115, 0.655, 0.27], palmL: [-0.7, -0.6, -0.1], aimL: [-0.35, 0.1, 1], elbowL: [1, -0.7, -0.4], curlL: 0.5, handR: [-0.115, 0.655, 0.27], palmR: [0.7, -0.6, -0.1], aimR: [0.35, 0.1, 1], elbowR: [-1, -0.7, -0.4], curlR: 0.5 }),
  /** A wet cloth held to a hot head. */
  press: of(sit, { lean: 7, nod: 15, look: 5, headTilt: 5, eyes: [0, -13], shoulders: 0.028, worry: 0.95, ease: 0, mouth: 0.25, handL: [0.12, 1.1, 0.19], palmL: [-0.75, -0.25, -0.65], aimL: [-0.7, 0.75, -0.1], elbowL: [0.8, -1, 0.5], curlL: 0.2 }),
  /** Rubbing a stiff neck. */
  neck: of(sit, { lean: 6, nod: 12, look: -10, headTilt: -8, eyes: [0, -12], shoulders: 0.03, worry: 0.85, ease: 0, handL: [0.115, 1.0, -0.045], palmL: [-0.8, 0.1, 0.35], aimL: [-0.45, 0.25, -0.9], elbowL: [1, -0.2, 0.7], curlL: 0.35 }),
  /** The stomach turns: both arms around it. */
  cramp: of(sit, { lean: 14, nod: 14, eyes: [0, -13], shoulders: 0.02, worry: 0.95, ease: 0, mouth: 0.2, handR: [-0.06, 0.69, 0.235], palmR: [0.2, 0, -1], aimR: [1, 0.05, 0.15], elbowR: [-1, -0.5, 0], curlR: 0.25, handL: [0.07, 0.64, 0.235], palmL: [-0.2, 0, -1], aimL: [-1, 0.1, 0.12], elbowL: [1, -0.5, 0], curlL: 0.25 }),
  /** Wide awake at night, looking at nothing. */
  awake: of(sit, { lean: 4, nod: 1, look: 12, eyes: [5, 3], shoulders: 0.016, worry: 0.6, ease: 0, handL: [0.05, 0.63, 0.27], handR: [-0.05, 0.64, 0.275], palmL: [-1, -0.4, 0], palmR: [1, -0.4, 0], aimL: [-0.7, -0.05, 0.7], aimR: [0.7, -0.05, 0.7], curlL: 0.6, curlR: 0.6 }),
  /** Looking at one's own hand as if it were someone else's. */
  strange: of(sit, { lean: 6, nod: 15, look: -3, headTilt: 3, eyes: [-3, -8], shoulders: 0.012, worry: 0.6, ease: 0, mouth: 0.2, handR: [-0.055, 0.87, 0.33], palmR: [0.12, 0.25, -1], aimR: [0.1, 1, 0.12], elbowR: [-0.8, -1, 0], curlR: 0.18, handL: [0.12, 0.6, 0.25] }),
  /** Very low for weeks: the back gives way, the head hangs, the eyes stay down, the hands lie where they fell. No tears, no drama: a face that hardly moves. */
  low: of(sit, { lean: 12, nod: 14, look: -9, headTilt: 5, eyes: [-2, -11], shoulders: -0.012, worry: 0.42, ease: 0, mouth: 0, handL: [0.09, 0.6, 0.27], handR: [-0.05, 0.605, 0.265], palmL: [-0.35, 0.9, 0.1], palmR: [0.1, -1, 0], aimL: [-0.75, -0.1, 0.6], aimR: [0.7, -0.15, 0.7], curlL: 0.4, curlR: 0.35 }),
  /** Awake but not quite here: the eyes rest on nothing. */
  absent: of(sit, { lean: 2, nod: 3, look: -7, eyes: [-2, 1], worry: 0.2, ease: 0, mouth: 0.15, handL: [0.11, 0.6, 0.25], handR: [-0.11, 0.6, 0.24], aimL: [-0.3, -0.2, 1], aimR: [0.3, -0.2, 1], curlL: 0.3, curlR: 0.3 }),
  /** Both hands around something cold, held at the chest. */
  hold: of(sit, { lean: 4, nod: 14, eyes: [0, -10], worry: 0.15, ease: 0.3, handL: [0.05, 0.745, 0.285], palmL: [-1, 0, -0.25], aimL: [-0.45, 0.1, 1], elbowL: [1, -0.9, -0.1], curlL: 0.45, handR: [-0.05, 0.745, 0.285], palmR: [1, 0, -0.25], aimR: [0.45, 0.1, 1], elbowR: [-1, -0.9, -0.1], curlR: 0.45 }),
  /** Someone may be at the door behind: the shoulders rise, the hands lock, the ear and the eyes go there and the rest keeps still. */
  brace: of(sit, { lean: 3, turn: 11, look: 52, nod: 5, eyes: [15, -3], shoulders: 0.046, worry: 0.85, ease: 0, mouth: 0.12, handL: [0.035, 0.665, 0.265], handR: [-0.035, 0.66, 0.27], palmL: [-1, -0.3, 0], palmR: [1, -0.3, 0], aimL: [-0.65, 0.1, 0.75], aimR: [0.65, 0.1, 0.75], elbowL: [0.7, -1, -0.2], elbowR: [-0.7, -1, -0.2], curlL: 0.85, curlR: 0.85, footL: [0.07, 0, 0.32], footR: [-0.07, 0, 0.3] }),
  /** Standing people: wondering at someone, and a night guard with his torch. */
  wonder: of(stand, { nod: 7, headTilt: 7, look: 5, worry: 0.4, ease: 0, eyes: [2, -5], handR: [-0.05, 0.93, 0.2], palmR: [0.1, 0.2, -1], aimR: [0.95, 0.2, 0.1], elbowR: [-1, -0.6, 0], curlR: 0.4 }),
  standing: of(stand, { nod: 5, look: -4, worry: 0.3, ease: 0.05, handL: [0.05, 0.8, 0.19], handR: [-0.05, 0.79, 0.2], palmL: [-0.6, 0, -0.7], palmR: [0.6, 0, -0.7], aimL: [-0.7, -0.6, 0.3], aimR: [0.7, -0.6, 0.3], curlL: 0.55, curlR: 0.55 }),
  guard: of(stand, { nod: -1, look: 16, eyes: [9, 2], shoulders: 0.022, worry: 0.65, ease: 0, handR: [-0.2, 0.98, 0.36], palmR: [0.8, -0.5, 0], aimR: [0.05, 0, 1], elbowR: [-0.9, -1, 0], curlR: 0.95, handL: [0.27, 1.02, 0.24], palmL: [-1, 0, 0], aimL: [-0.1, 0.1, 1], elbowL: [0.8, -1, 0], curlL: 0.95 }),
  whistle: of(stand, { nod: -4, look: 24, eyes: [10, 4], shoulders: 0.03, worry: 0.8, ease: 0, mouth: 0.4, handR: [-0.035, 1.325, 0.2], palmR: [0.35, 0.1, -0.9], aimR: [0.85, 0.5, 0.05], elbowR: [-1, -0.9, 0.2], curlR: 0.8, handL: [0.27, 1.02, 0.24], palmL: [-1, 0, 0], aimL: [-0.1, 0.1, 1], elbowL: [0.8, -1, 0], curlL: 0.95 }),
  /** Small before something that goes on for ever; and the same person when it has let go. */
  lost: of(stand, { nod: -9, look: 4, eyes: [2, 6], shoulders: 0.03, worry: 0.85, ease: 0, mouth: 0.3, handL: [0.04, 0.93, 0.2], handR: [-0.04, 0.92, 0.21], palmL: [-0.7, 0, -0.7], palmR: [0.7, 0, -0.7], aimL: [-0.7, 0.4, 0.2], aimR: [0.7, 0.4, 0.2], elbowL: [1, -0.6, 0], elbowR: [-1, -0.6, 0], curlL: 0.6, curlR: 0.6 }),
  free: of(stand, { nod: -4, look: 5, eyes: [2, 3], shoulders: 0, worry: 0, ease: 0.7, handL: [0.25, 0.74, 0.05], handR: [-0.25, 0.74, 0.04] }),
  /** Washing at a tap: both hands under the water, eyes on them. And the same person turned to someone on the left. */
  wash: of(stand, { lean: 7, nod: 19, look: 1, eyes: [0, -13], shoulders: 0.014, worry: 0.6, ease: 0, mouth: 0.1, handL: [0.05, 0.9, 0.36], palmL: [-0.9, 0.1, -0.2], aimL: [-0.35, -0.12, 1], elbowL: [1, -0.6, -0.3], curlL: 0.4, handR: [-0.035, 0.915, 0.35], palmR: [0.8, -0.45, -0.1], aimR: [0.55, -0.05, 1], elbowR: [-1, -0.6, -0.3], curlR: 0.35 }),
  heed: of(stand, { turn: 14, look: 36, eyes: [6, -1], nod: 4, ease: 0.25, worry: 0.15, handL: [0.12, 0.92, 0.22], palmL: [-0.8, 0, -0.5], aimL: [-0.5, -0.1, 1], elbowL: [1, -0.6, -0.4], curlL: 0.45, handR: [-0.1, 0.9, 0.22], palmR: [0.8, 0, -0.5], aimR: [0.5, -0.1, 1], elbowR: [-1, -0.6, -0.4], curlR: 0.45 }),
  /** An easy morning walk. */
  stroll: of(stand, { nod: 1, look: 3, ease: 0.45, walk: 1, handL: [0.24, 0.75, 0.05], handR: [-0.24, 0.75, 0.05] }),
  /** Damp palms: one is wiped with the other, sitting on the edge of the bed or standing at the mirror. */
  wipe: of(sit, { lean: 7, nod: 17, look: 2, eyes: [0, -11], shoulders: 0.022, worry: 0.7, ease: 0, mouth: 0.1, handL: [0.05, 0.665, 0.285], palmL: [-0.25, 1, 0.05], aimL: [-0.62, 0.05, 0.8], elbowL: [1, -0.8, -0.3], curlL: 0.2, handR: [-0.055, 0.712, 0.29], palmR: [0.2, -1, -0.05], aimR: [0.75, 0.02, 0.65], elbowR: [-1, -0.6, -0.3], curlR: 0.28, footL: [0.075, 0, 0.38], footR: [-0.075, 0, 0.36] }),
  ready: of(stand, { nod: 4, eyes: [0, -1], shoulders: 0.022, worry: 0.65, ease: 0, handL: [0.05, 0.9, 0.2], palmL: [-0.25, 1, 0.05], aimL: [-0.62, 0.05, 0.8], elbowL: [1, -0.6, -0.3], curlL: 0.2, handR: [-0.055, 0.947, 0.205], palmR: [0.2, -1, -0.05], aimR: [0.75, 0.02, 0.65], elbowR: [-1, -0.5, -0.3], curlR: 0.28 }),
  /** A dry throat: the fingers rest below the neck. */
  throat: of(sit, { lean: 4, nod: 6, look: 4, eyes: [2, -4], shoulders: 0.022, worry: 0.75, ease: 0, mouth: 0.25, handR: [-0.055, 0.9, 0.185], palmR: [0.1, -0.1, -1], aimR: [0.6, 0.8, -0.1], elbowR: [-1, -0.8, 0.1], curlR: 0.28 }),
  /** It is too loud: both hands over the ears, the eyes nearly shut. */
  cover: of(sit, { lean: 11, nod: 20, look: 2, eyes: [0, -19], shoulders: 0.034, worry: 0.95, ease: 0, mouth: 0.15,
    handL: [0.118, 1.045, 0.07], palmL: [-0.96, 0.05, -0.1], aimL: [-0.05, 0.92, -0.32], elbowL: [0.9, -0.8, 0.5], curlL: 0.16, handR: [-0.118, 1.045, 0.07], palmR: [0.96, 0.05, -0.1], aimR: [0.05, 0.92, -0.32], elbowR: [-0.9, -0.8, 0.5], curlR: 0.16 }),
  /** Close beside someone on the left, one hand laid over theirs. */
  holdLeft: of(sit, { lean: 7, turn: 20, look: 38, eyes: [5, -3], nod: 7, ease: 0.55, handL: [0.4, 0.69, 0.3], palmL: [-0.05, -1, 0], aimL: [0.75, -0.08, 0.5], elbowL: [0.3, -1, -0.5], curlL: 0.3 }),
  /** A small baby lies in the left arm, the head in the crook of the elbow: with eyes for it, with eyes for nothing, close to tears, and on one's feet. */
  cradle: of(sit, { lean: 5, nod: 21, look: 13, headTilt: 5, eyes: [5, -13], ease: 0.5, ...HOLDING }),
  cradleAway: of(sit, { lean: 4, nod: 6, look: -24, headTilt: -3, eyes: [-7, -5], worry: 0.35, ease: 0, mouth: 0.12, ...HOLDING }),
  cradleWeep: of(sit, { lean: 8, nod: 23, look: -6, eyes: [0, -16], shoulders: 0.022, worry: 0.95, ease: 0, mouth: 0.3, ...HOLDING }),
  cradleStand: of(stand, { ...HOLDING, lean: 2, nod: 19, look: 13, headTilt: 5, eyes: [5, -12], ease: 0.45, handL: [-0.03, 1.025, 0.215], handR: [-0.17, 1.06, 0.255] }),
  /** In bed: asleep on the back, awake but unable to move, asleep on one side, and stretched out at ease. */
  asleep: of(lie, { eyes: [0, -28], ease: 0.35, headTilt: 5, handR: [-0.07, 0.95, 0.205], palmR: [0.1, -0.1, -1], aimR: [0.95, 0.1, -0.02], elbowR: [-1, -0.3, -0.35] }),
  frozen: of(lie, { eyes: [0, -1], worry: 0.8, ease: 0, mouth: 0.25, nod: 8, handL: [0.29, 0.76, 0.0], handR: [-0.29, 0.75, 0.0] }),
  side: of(lie, { roll: 72, eyes: [0, -28], ease: 0.5, nod: 14, handL: [0.15, 1.3, 0.2], palmL: [-0.9, 0.1, -0.3], aimL: [-0.15, 1, -0.1], elbowL: [0.3, -1, 0.5], handR: [0.13, 1.1, 0.2], palmR: [0.9, 0, -0.3], aimR: [0.5, 0.7, 0.15], elbowR: [-0.2, -1, 0.35], curlR: 0.5, footL: [0.05, 0.03, -0.1], footR: [-0.06, 0.06, -0.05] }),
  /** On one side, eyes open, with no reason to get up. */
  abed: of(lie, { roll: 72, eyes: [-2, -7], worry: 0.35, ease: 0, mouth: 0.1, nod: 14, handL: [0.15, 1.3, 0.2], palmL: [-0.9, 0.1, -0.3], aimL: [-0.15, 1, -0.1], elbowL: [0.3, -1, 0.5], handR: [0.13, 1.1, 0.2], palmR: [0.9, 0, -0.3], aimR: [0.5, 0.7, 0.15], elbowR: [-0.2, -1, 0.35], curlR: 0.5, footL: [0.05, 0.03, -0.1], footR: [-0.06, 0.06, -0.05] }),
  rested: of(lie, { eyes: [0, -28], ease: 0.7, handL: [0.07, 0.93, 0.21], palmL: [-0.1, -0.1, -1], aimL: [-0.95, 0.1, -0.02], elbowL: [1, -0.3, -0.35], handR: [-0.08, 1.0, 0.215], palmR: [0.1, -0.1, -1], aimR: [0.95, 0.1, -0.02], elbowR: [-1, -0.3, -0.35] }),
  /** Standing on a road: a jolt, then held to the spot; a hand on a rail, looking round; eyes on one's own feet; turned to a friend. */
  jolt: of(stand, { hip: [0, 0.81, -0.03], lean: 5, nod: 8, look: 22, eyes: [10, 0], shoulders: 0.045, worry: 0.95, ease: 0, mouth: 0.45, handL: [0.2, 1.06, 0.24], palmL: [-0.3, -0.3, 1], aimL: [-0.25, 0.9, 0.35], elbowL: [1, -0.8, -0.3], curlL: 0.3, handR: [-0.13, 1.1, 0.23], palmR: [0.3, -0.2, -0.9], aimR: [0.6, 0.75, 0.1], elbowR: [-1, -0.8, -0.2], curlR: 0.35, footL: [0.11, 0, 0.08], footR: [-0.11, 0, -0.07] }),
  rooted: of(stand, { lean: 3, nod: 5, look: 5, eyes: [2, 0], shoulders: 0.035, worry: 0.85, ease: 0, mouth: 0.2, handL: [0.23, 0.77, 0.08], handR: [-0.23, 0.77, 0.08], curlL: 0.95, curlR: 0.95, footL: [0.075, 0, 0.01], footR: [-0.075, 0, 0] }),
  rail: of(stand, { nod: 1, look: -18, eyes: [-8, 1], worry: 0.3, ease: 0.1, handR: [-0.4, 0.935, 0.15], palmR: [0.05, -1, 0.05], aimR: [-0.1, -0.15, 1], elbowR: [-1, -0.2, -0.8], curlR: 0.6 }),
  footing: of(stand, { lean: 4, nod: 27, eyes: [0, -16], shoulders: 0.01, worry: 0.3, ease: 0.1, footL: [0.1, 0, 0.05], footR: [-0.1, 0, 0.04] }),
  hearLeft: of(stand, { turn: 14, look: 34, eyes: [7, 0], nod: 3, ease: 0.45, worry: 0.1 }),
  stayRight: of(stand, { lean: 3, turn: -12, look: -26, eyes: [-7, -1], nod: 5, ease: 0.4, worry: 0.15, handR: [-0.13, 0.95, 0.31], palmR: [0.2, 1, 0.1], aimR: [-0.3, 0.1, 1], elbowR: [-0.9, -1, -0.3], curlR: 0.2 }),
  /** On both knees beside someone on the ground, hands held out over them; and the same with one hand on their shoulder. */
  kneel: of(stand, { hip: [0, 0.47, 0], lean: 24, nod: 20, eyes: [0, -12], worry: 0.35, ease: 0.15, handL: [0.16, 0.36, 0.42], palmL: [-0.2, -1, 0.1], aimL: [0.1, -0.35, 1], elbowL: [1, -0.1, -0.6], curlL: 0.25, handR: [-0.16, 0.34, 0.4], palmR: [0.2, -1, 0.1], aimR: [-0.1, -0.35, 1], elbowR: [-1, -0.1, -0.6], curlR: 0.25, footL: [0.11, 0, -0.36], footR: [-0.11, 0, -0.36] }),
  kneelCalm: of(stand, { hip: [0, 0.42, -0.02], lean: 14, nod: 16, eyes: [0, -10], worry: 0.05, ease: 0.45, handL: [0.12, 0.33, 0.42], palmL: [-0.2, -1, 0.1], aimL: [0.1, -0.35, 1], elbowL: [1, -0.1, -0.6], curlL: 0.15, handR: [-0.1, 0.42, 0.2], palmR: [0.1, -1, 0], aimR: [0.4, -0.2, 1], elbowR: [-1, -0.2, -0.6], curlR: 0.3, footL: [0.11, 0, -0.34], footR: [-0.11, 0, -0.34] }),
  /** Fallen: half on one side, eyes shut, face at rest. How a fit looks is told, not shown. */
  fallen: of(lie, { roll: 24, eyes: [0, -28], ease: 0.1, nod: 6, handL: [0.24, 0.98, 0.14], palmL: [-0.6, -0.3, -0.6], aimL: [-0.6, 0.6, 0.3], elbowL: [1, -0.6, 0.2], curlL: 0.7, handR: [-0.2, 0.92, 0.17], palmR: [0.6, -0.3, -0.6], aimR: [0.6, 0.6, 0.3], elbowR: [-1, -0.6, 0.2], curlR: 0.7, footL: [0.1, 0.05, 0.02], footR: [-0.1, 0.02, 0] }),
  /** A sheet of paper in both hands, before a class: the eyes hide in it, the knees are close; and later the head is up and the voice comes. */
  paper: of(stand, { lean: 4, nod: 20, eyes: [0, -12], shoulders: 0.034, worry: 0.75, ease: 0, mouth: 0.12, handL: [0.115, 1.03, 0.28], palmL: [-0.8, 0.2, -0.5], aimL: [-0.35, 0.55, 0.8], elbowL: [1, -1, 0], curlL: 0.6, handR: [-0.115, 1.03, 0.28], palmR: [0.8, 0.2, -0.5], aimR: [0.35, 0.55, 0.8], elbowR: [-1, -1, 0], curlR: 0.6, footL: [0.07, 0, 0.01], footR: [-0.07, 0, 0] }),
  recite: of(stand, { nod: 1, look: 3, eyes: [2, 1], shoulders: 0.008, worry: 0.2, ease: 0.25, mouth: 0.4, handL: [0.115, 0.99, 0.28], palmL: [-0.8, 0.2, -0.5], aimL: [-0.35, 0.55, 0.8], elbowL: [1, -1, 0], curlL: 0.6, handR: [-0.115, 0.99, 0.28], palmR: [0.8, 0.2, -0.5], aimR: [0.35, 0.55, 0.8], elbowR: [-1, -1, 0], curlR: 0.6 }),
  /** Muscle relaxation: fists shut for a few seconds, then everything let go. */
  tense: of(sit, { nod: 6, eyes: [0, -12], shoulders: 0.045, worry: 0.15, ease: 0.05, handL: [0.12, 0.625, 0.25], handR: [-0.12, 0.625, 0.25], aimL: [-0.12, -0.05, 1], aimR: [0.12, -0.05, 1], curlL: 1, curlR: 1, footL: [0.1, 0, 0.36], footR: [-0.1, 0, 0.36] }),
  loosen: of(sit, { lean: -1, nod: 9, eyes: [0, -18], shoulders: -0.006, worry: 0, ease: 0.6, handL: [0.13, 0.59, 0.25], handR: [-0.13, 0.59, 0.25], palmL: [0.1, 1, 0.1], palmR: [-0.1, 1, 0.1], aimL: [-0.1, -0.1, 1], aimR: [0.1, -0.1, 1], curlL: 0.28, curlR: 0.28, footL: [0.11, 0, 0.4], footR: [-0.11, 0, 0.4] }),
  /** Listening with the whole body: hands at rest in the lap, nothing being written. */
  hear: of(sit, { lean: 7, nod: 4, headTilt: 3, ease: 0.5, handL: [0.05, 0.615, 0.29], handR: [-0.045, 0.63, 0.3], aimL: [-0.85, -0.1, 0.5], aimR: [0.85, -0.1, 0.5], curlL: 0.5, curlR: 0.5 }),
  /** Showing something with an open hand while explaining. */
  explain: of(sit, { lean: 6, nod: 5, ease: 0.5, mouth: 0.25, handR: [-0.15, 0.78, 0.33], palmR: [0.25, 1, 0.1], aimR: [-0.2, 0.15, 1], elbowR: [-0.9, -1, -0.2], curlR: 0.2 }),
  /** A child bent over a low table, both hands busy. */
  play: of(sit, { lean: 14, nod: 20, eyes: [0, -14], ease: 0.35, handL: [0.12, 0.6, 0.42], handR: [-0.1, 0.6, 0.44], aimL: [-0.25, -0.3, 1], aimR: [0.25, -0.3, 1], curlL: 0.55, curlR: 0.6 }),
  /** His voice has slipped: a hand goes to the throat, standing. */
  voice: of(stand, { lean: 2, nod: 5, look: 3, eyes: [2, -2], shoulders: 0.016, worry: 0.55, ease: 0, mouth: 0.18, handR: [-0.055, 1.26, 0.19], palmR: [0.1, -0.1, -1], aimR: [0.6, 0.8, -0.1], elbowR: [-1, -0.8, 0.1], curlR: 0.28 }),
  /** A school bag held before the chest with both arms, standing and on a seat. */
  bagHeld: of(stand, { lean: 3, nod: 8, eyes: [0, -6], shoulders: 0.028, worry: 0.5, ease: 0, handL: [-0.07, 1.06, 0.3], palmL: [0.1, 0, -1], aimL: [-0.96, 0.18, 0.1], elbowL: [1, -0.7, 0.1], curlL: 0.35, handR: [0.07, 0.96, 0.31], palmR: [-0.1, 0, -1], aimR: [0.96, 0.12, 0.1], elbowR: [-1, -0.8, 0.1], curlR: 0.35, footL: [0.075, 0, 0.01], footR: [-0.075, 0, 0] }),
  bagSit: of(sit, { lean: 2, nod: 9, eyes: [0, -7], shoulders: 0.03, worry: 0.6, ease: 0, handL: [-0.06, 0.9, 0.3], palmL: [0.1, 0, -1], aimL: [-0.96, 0.18, 0.1], elbowL: [1, -0.7, 0.1], curlL: 0.35, handR: [0.06, 0.81, 0.31], palmR: [-0.1, 0, -1], aimR: [0.96, 0.12, 0.1], elbowR: [-1, -0.8, 0.1], curlR: 0.35 }),
  /** In a small boat, an oar on the right side, or on the left. */
  row: of(sit, { lean: 6, turn: -8, nod: 2, look: 4, ease: 0.45, handL: [-0.075, 0.985, 0.27], palmL: [0.2, -0.9, -0.3], aimL: [-0.9, 0.05, 0.35], elbowL: [1, -0.5, 0.1], curlL: 0.8, handR: [-0.335, 0.665, 0.315], palmR: [0.6, 0.2, -0.75], aimR: [0.75, 0.1, 0.6], elbowR: [-1, -0.6, -0.3], curlR: 0.85 }),
  rowLeft: of(sit, { lean: 6, turn: 8, nod: 2, look: -4, ease: 0.45, handR: [0.075, 0.985, 0.27], palmR: [-0.2, -0.9, -0.3], aimR: [0.9, 0.05, 0.35], elbowR: [-1, -0.5, 0.1], curlR: 0.8, handL: [0.335, 0.665, 0.315], palmL: [-0.6, 0.2, -0.75], aimL: [-0.75, 0.1, 0.6], elbowL: [1, -0.6, -0.3], curlL: 0.85 }),
  /** A child who holds on to the cloth of somebody at her left, with both hands. */
  cling: of(stand, { lean: 2, turn: 24, look: 14, eyes: [-8, 6], nod: -4, shoulders: 0.026, worry: 0.8, ease: 0, handL: [0.24, 1.0, 0.13], palmL: [0.7, 0, -0.7], aimL: [0.6, 0.4, 0.7], curlL: 0.8, handR: [0.18, 0.88, 0.2], palmR: [0.7, 0, -0.7], aimR: [0.8, 0.2, 0.6], elbowR: [-0.7, -1, 0.1], curlR: 0.8 }),
  /** Down on the knees to be as low as a child in front, one hand on the child's arm. */
  atEye: of(stand, { hip: [0, 0.42, -0.02], lean: 4, nod: 4, eyes: [0, -2], ease: 0.6, worry: 0.02, handR: [-0.1, 0.8, 0.38], palmR: [0.5, -0.8, 0.1], aimR: [0.1, 0.05, 1], elbowR: [-1, -0.8, -0.2], curlR: 0.25, handL: [0.13, 0.45, 0.2], palmL: [-0.1, -1, 0], aimL: [-0.3, -0.2, 1], elbowL: [1, -0.2, -0.6], curlL: 0.3, footL: [0.11, 0, -0.34], footR: [-0.11, 0, -0.34] }),
  /** One hand up to wave, from a little way off. */
  bye: of(stand, { nod: 3, look: 2, ease: 0.75, worry: 0, handR: [-0.3, 1.5, 0.16], palmR: [0.1, 0, 1], aimR: [-0.05, 1, 0.05], elbowR: [-1, -0.8, 0], curlR: 0.1 }),
} satisfies Record<string, Pose>;
export type PoseId = keyof typeof POSES;
export const POSE_IDS = Object.keys(POSES) as PoseId[];
/** What is in the right hand. */
export type Held = 'phone' | 'pen' | 'torch';
export const HOLDS: Partial<Record<PoseId, Held>> = { phone: 'phone', late: 'phone', call: 'phone', write: 'pen', listen: 'pen', guard: 'torch' };
/** Poses in which a cloth lies on the head, for people who carry one. */
export const WRAPPED = new Set<PoseId>(['press', 'neck', 'cramp']);
export const isLying = (id: PoseId) => (POSES[id] as Pose).lie > 0.5;
export const isStanding = (id: PoseId) => (POSES[id] as Pose).hip[1] > 0.6;
