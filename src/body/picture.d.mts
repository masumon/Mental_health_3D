import type { PartMode, Physiology } from '../engine/types';

export type AgeId = 'child' | 'teen' | 'adult' | 'older';
export interface Look { note: string; solid: string[]; ghost: string[] }
export interface Moment {
  name: string; look: string; view: string; body: string;
  highlight: string[]; labels: string[]; paths: string[]; ease: number;
  solid?: string[]; ghost?: string[]; hidden?: string[]; cut?: number; narrow?: number;
  /** What the picture simplifies, or what is still disputed. Shown to the viewer. */
  simple: string; evidence: string[];
}
export interface Age { id: AgeId; name: string; rest: number; breath: number; rise: number; topDown: number; lines: string[]; evidence: string[]; simple: string }
export interface Messenger { id: string; name: string; from: string; speed: string; does: string; not: string; moment: string; evidence: string[] }
export interface BodyScenes {
  version: string; note: string;
  looks: Record<string, Look>; bodies: Record<string, Physiology>; moments: Record<string, Moment>;
  ages: Age[]; messengers: Messenger[];
}
export interface BodyPicture {
  view: string; parts: Record<string, PartMode>; highlight: string[]; labels: string[]; paths: string[];
  physiology: Physiology; cut: number; ease: number; narrow: number;
}
export function forAge(scenes: BodyScenes, physiology: Physiology, ageId?: AgeId): Physiology;
export function picture(scenes: BodyScenes, partIds: string[], id: string, ageId?: AgeId): BodyPicture;
