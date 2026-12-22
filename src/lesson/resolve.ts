import type { SceneState } from '../engine/types';
import { EMPTY_STAGE } from '../stage/state';
import type { Cue, LessonScene } from './schema';

export interface ResolvedState extends SceneState {
  loop: number | null;
  overlay: 'emergency' | null;
  narrow: number;
}

/** A picture with one cue laid over it. What the cue leaves out stays as it was. */
export function withCue(state: ResolvedState, cue: Cue | undefined): ResolvedState {
  if (!cue) return { ...state, overlay: null };
  const { parts, loop, overlay, stage, ...rest } = cue;
  const out: ResolvedState = { ...state, ...rest, parts: { ...state.parts, ...parts }, loop: loop ?? state.loop, overlay: overlay ?? null };
  if (state.stage && stage) out.stage = { ...state.stage, inTurn: false, ...stage, poses: { ...state.stage.poses, ...stage.poses } };
  return out;
}

/**
 * State for a segment is the scene's base state plus every cue up to that segment.
 * It depends only on the position, so seeking, replaying and still images always
 * give the same picture as playing through.
 */
export function resolveState(scene: LessonScene, segment: number): ResolvedState {
  const base = scene.state.stage ? { ...EMPTY_STAGE, ...scene.state.stage } : null;
  let out: ResolvedState = { ...scene.state, loop: null, overlay: null, narrow: scene.state.narrow ?? 0, stage: base };
  // A slow change belongs to the sentence that asks for it, hence the reset.
  for (let i = 0; i <= segment && i < scene.segments.length; i++) out = withCue({ ...out, ease: scene.state.ease }, scene.segments[i]!.cue);
  if (out.stage) out.stage = { ...out.stage, talk: scene.segments[segment]?.who ?? null };
  return out;
}
/** The picture while the learner is asked something. */
export function askState(scene: LessonScene, picked: Cue | undefined): ResolvedState {
  let out = resolveState(scene, scene.segments.length - 1);
  if (scene.interaction?.cue) out = withCue(out, scene.interaction.cue);
  if (picked) out = withCue(out, picked);
  if (out.stage) out.stage = { ...out.stage, talk: null };
  return out;
}
