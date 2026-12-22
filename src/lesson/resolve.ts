import type { SceneState } from '../engine/types';
import { EMPTY_STAGE, type StageState } from '../stage/state';
import type { LessonScene } from './schema';

export interface ResolvedState extends SceneState {
  loop: number | null;
  overlay: 'emergency' | null;
  narrow: number;
}

/**
 * State for a segment is the scene's base state plus every cue up to that segment.
 * It depends only on the position, so seeking, replaying and still images always
 * give the same picture as playing through.
 */
export function resolveState(scene: LessonScene, segment: number): ResolvedState {
  let stage: StageState | null = scene.state.stage ? { ...EMPTY_STAGE, ...scene.state.stage } : null;
  const out: ResolvedState = { ...scene.state, parts: { ...scene.state.parts }, loop: null, overlay: null, narrow: scene.state.narrow ?? 0, stage };
  for (let i = 0; i <= segment && i < scene.segments.length; i++) {
    const cue = scene.segments[i]!.cue;
    // A slow change belongs to the sentence that asks for it.
    out.ease = scene.state.ease;
    if (!cue) {
      out.overlay = null;
      continue;
    }
    const { parts, loop, overlay, stage: change, ...rest } = cue;
    Object.assign(out, rest);
    if (parts) Object.assign(out.parts, parts);
    if (loop) out.loop = loop;
    if (stage && change) stage = { ...stage, inTurn: false, ...change, poses: { ...stage.poses, ...change.poses } };
    out.overlay = overlay ?? null;
  }
  if (stage) out.stage = { ...stage, talk: scene.segments[segment]?.who ?? null };
  return out;
}
