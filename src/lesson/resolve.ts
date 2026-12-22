import type { SceneState } from '../engine/types';
import type { LessonScene } from './schema';

export interface ResolvedState extends SceneState {
  loop: number | null;
  overlay: 'emergency' | null;
}

/**
 * State for a segment is the scene's base state plus every cue up to that segment.
 * It depends only on the position, so seeking, replaying and still images always
 * give the same picture as playing through.
 */
export function resolveState(scene: LessonScene, segment: number): ResolvedState {
  const out: ResolvedState = { ...scene.state, parts: { ...scene.state.parts }, loop: null, overlay: null };
  for (let i = 0; i <= segment && i < scene.segments.length; i++) {
    const cue = scene.segments[i]!.cue;
    if (!cue) {
      out.overlay = null;
      continue;
    }
    const { parts, loop, overlay, ...rest } = cue;
    Object.assign(out, rest);
    if (parts) Object.assign(out.parts, parts);
    if (loop) out.loop = loop;
    out.overlay = overlay ?? null;
  }
  return out;
}
