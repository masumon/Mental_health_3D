import type { Who } from './ids';
import type * as THREE from 'three';
import type { FigureLook } from '../Figure';
import type { PoseId } from '../poses';
import type { P3, PlaceUniforms } from '../kit';

export type { Who } from './ids';
/** Who plays each part of a place in one lesson; null leaves the seat empty. */
export type Casting = Record<string, Who | null>;
export interface CastMember {
  id: string; who: Who;
  /** Floor point under the hips, and which way the person faces in degrees (0 = +z). */
  at: P3; turn: number; pose: PoseId; look?: FigureLook;
  /** Left out on weak phones. */
  extra?: boolean;
}
export interface Shot {
  /** Same meaning as a view of the anatomy, but in the place's own metres. */
  target: P3; dir: P3; radius: number;
  /** Where to look on a tall screen, when a wide aim would leave the person at the edge. */
  tall?: P3;
  /** Lens in degrees. */
  fov?: number;
}
export interface PlaceLight { sun: string; sunAt: P3; sunPower: number; sky: string; ground: string; fill: number; }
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
  /** Longest direction, pulled out when the place seems to stretch. */
  /** How far the other people move away with that stretch. */
  pull?: number;
  update(t: number, dt: number, moving: boolean, stretch: number): void;
}
export type PlaceMaker = (o: { high: boolean; u: PlaceUniforms }) => Place;
