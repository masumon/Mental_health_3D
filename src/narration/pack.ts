import raw from '../content/voice-pack.json';
import type { Lesson } from '../lesson/schema';

/**
 * Recorded voices live apart from the lessons. A pack maps the id of a line to a sound file,
 * so a new voice is a new pack: no lesson, picture or subtitle has to be touched.
 */
export interface VoicePack {
  id: string;
  label: string;
  licence: string;
  source: string;
  files: Record<string, { src: string; seconds: number }>;
}
export const PACK = raw as VoicePack;
const base = import.meta.env?.BASE_URL ?? './';

export const lineAudio = (id: string, pack = PACK) => (pack.files[id] ? base + pack.files[id].src : null);

/** Puts the recordings under their lines, and lets each subtitle last as long as its recording. */
export function applyPack(lesson: Lesson, pack = PACK): Lesson {
  if (!Object.keys(pack.files).length) return lesson;
  const round = (n: number) => Math.round(n * 10) / 10;
  const scenes = lesson.scenes.map((s) => {
    let t = 0;
    const segments = s.segments.map((g) => {
      const f = pack.files[g.id],
        start = t;
      t = round(t + (f ? f.seconds + 0.6 : g.end - g.start));
      return { ...g, start, end: t, audio: f ? base + f.src : g.audio };
    });
    return { ...s, segments, duration: t };
  });
  return { ...lesson, scenes, duration: round(scenes.reduce((n, s) => n + s.duration, 0)) };
}
