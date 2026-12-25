import type { SceneState } from '../engine/types';
import { EMPTY_STAGE } from '../stage/state';
import type { PlaceId } from '../stage/places/ids';
import type { Cue, Lesson, LessonScene } from './schema';

export interface ResolvedState extends SceneState {
  loop: number | null;
  overlay: 'emergency' | 'alone' | null;
  narrow: number;
}

/** A picture with one cue laid over it. What the cue leaves out stays as it was. */
export function withCue(state: ResolvedState, cue: Cue | undefined): ResolvedState {
  if (!cue) return { ...state, overlay: null };
  const { parts, loop, overlay, stage, ...rest } = cue;
  const out: ResolvedState = { ...state, ...rest, parts: { ...state.parts, ...parts }, loop: loop ?? state.loop, overlay: overlay ?? null };
  if (state.stage && stage) {
    const from =
      stage.place && stage.place !== state.stage.place
        ? { ...EMPTY_STAGE, stretch: state.stage.stretch, mood: state.stage.mood }
        : state.stage;
    out.stage = { ...from, inTurn: false, ...stage, place: stage.place ?? state.stage.place, poses: { ...from.poses, ...stage.poses } };
  }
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
/**
 * Every place a lesson shows, in the order it first needs them: each scene's own place, then the places a sentence
 * or a question moves to in the middle of it. A place that is never loaded shows an empty stage.
 */
export function placesOf(lesson: Lesson, first?: PlaceId): PlaceId[] {
  const moved = (c: Cue | undefined) => c?.stage?.place ?? [];
  const all = lesson.scenes.flatMap((s) => {
    const x = s.interaction;
    const asks = !x
      ? []
      : [x.cue, ...('options' in x ? x.options.map((o) => o.cue) : []), ...(x.type === 'touch' ? x.spots.map((o) => o.cue) : [])];
    return [...(s.state.stage ? [s.state.stage.place] : []), ...s.segments.flatMap((g) => moved(g.cue)), ...asks.flatMap(moved)];
  });
  return [...new Set(first ? [first, ...all] : all)];
}

/**
 * The story's own look inside that stands nearest to this sentence, after it or before it: whoever asks to look inside
 * sees what this story shows there, with its camera and its organs.
 */
export function insideNear(lesson: Lesson, scene: number, segment: number): ResolvedState | undefined {
  const all = lesson.scenes.flatMap((s, i) => s.segments.map((_, j) => ({ s, i, j })));
  const here = all.findIndex((x) => x.i === scene && x.j === segment);
  for (let d = 0; d < all.length; d++)
    for (const x of [all[here + d], all[here - d]]) {
      if (!x) continue;
      const picture = resolveState(x.s, x.j);
      if ((picture.stage?.inside ?? 0) >= 0.5) return picture;
    }
  return undefined;
}

/** The picture while the learner is asked something. */
export function askState(scene: LessonScene, picked: Cue | undefined): ResolvedState {
  let out = resolveState(scene, scene.segments.length - 1);
  const ask = scene.interaction;
  if (ask?.cue) out = withCue(out, ask.cue);
  // Everything that can be touched waits, lit, with what the touches will bring back still missing.
  if (ask?.type === 'touch' && !picked) out = withCue(out, { stage: { ...ask.from, touch: ask.spots.map((s) => s.mark), glow: [] } });
  if (picked) out = withCue(out, picked);
  if (out.stage) out.stage = { ...out.stage, talk: null };
  return out;
}
