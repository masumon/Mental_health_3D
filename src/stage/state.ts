import type { PlaceId } from './places/ids';
import type { PoseId } from './poses';

export interface StageState {
  place: PlaceId;
  /** 0: the person as others see them. 1: skin and clothes turn to glass and the room steps back. */
  inside: number;
  /** Poses by cast id; whoever is not named keeps the place's own pose. */
  poses: Record<string, PoseId>;
  /** 0..1: how strongly everyone seems to be looking. */
  stare: number;
  /** 0..1: the way out seems further and further off. */
  stretch: number;
  /** 0..1: colour and warmth drain from the room. */
  mood: number;
  /** 0..1: everything looks pale and far, people included, though the light is the same. */
  pale: number;
  /** Spots that light up. */
  glow: string[];
  /** Spots that answer to a touch just now. */
  touch: string[];
  /** Light them one after another instead of together. */
  inTurn: boolean;
  /** Who is speaking. */
  talk: string | null;
  /** Thoughts that circle the head, a few words each. */
  thoughts: string[];
  /** People who are left out of this scene. */
  away: string[];
}
export const EMPTY_STAGE: Omit<StageState, 'place'> = {
  inside: 0,
  poses: {},
  stare: 0,
  stretch: 0,
  mood: 0,
  pale: 0,
  glow: [],
  touch: [],
  inTurn: false,
  talk: null,
  thoughts: [],
  away: [],
};
