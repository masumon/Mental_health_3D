import type { Who } from './ids';
import type * as THREE from 'three';
import type { FigureLook } from '../Figure';
import type { PoseId } from '../poses';
import type { P3, PlaceUniforms } from '../kit';
import type { StageState } from '../state';

export type { Who } from './ids';
/** Who plays each part of a place in one lesson; null leaves the seat empty. */
export type Casting = Record<string, Who | null>;
export interface CastMember {
  id: string;
  who: Who;
  /** Floor point under the hips, and which way the person faces in degrees (0 = +z). */
  at: P3;
  turn: number;
  pose: PoseId;
  look?: FigureLook;
  /** Left out on weak phones. */
  extra?: boolean;
}
export interface Shot {
  /** Same meaning as a view of the anatomy, but in the place's own metres. */
  target: P3;
  dir: P3;
  radius: number;
  /** Where to look on a tall screen, when a wide aim would leave the person at the edge. */
  tall?: P3;
  /** On a tall screen, a place of its own for the camera, when stepping back is not enough: nobody may be cut in half. */
  onTall?: { target: P3; dir: P3; radius: number };
  /** Lens in degrees. */
  fov?: number;
  /** The thing looked at is far behind a person: nothing is left out of focus, or the face would be a smudge. */
  deep?: boolean;
}
export interface PlaceLight {
  sun: string;
  sunAt: P3;
  sunPower: number;
  sky: string;
  ground: string;
  fill: number;
  /** How much of the studio light stays, 1 unless it is night outside. */
  air?: number;
}
export interface Place {
  group: THREE.Group;
  cast: CastMember[];
  /** The person the lesson goes inside. Stands or sits at the place's origin. */
  hero: string;
  light: PlaceLight;
  shots: Record<string, Shot>;
  /** Spots that can light up. */
  marks: Record<string, P3>;
  /** How fear bends the room: scale of its shell along x, y and z. */
  warp?: (stretch: number) => P3;
  /** How far the other people move away with that stretch. */
  pull?: number;
  /** `s` is what the lesson asks for just now; `still` is set when a single picture is drawn. */
  update(t: number, dt: number, moving: boolean, stretch: number, s: StageState, still: boolean): void;
  /** Called with where a lit torch is in the world; answers the world point it shines at. */
  carry?: (torch: THREE.Vector3) => THREE.Vector3;
}
export type PlaceMaker = (o: { high: boolean; u: PlaceUniforms }) => Place;
