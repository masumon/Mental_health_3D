// Turns lesson authoring sources into versioned lesson JSON with subtitle timestamps.
// Timing is an estimate for silent playback: 11 Bengali code points per second plus a pause, near the pace the voice is brought to (src/narration/pace.ts).
// A line that was taken out leaves `null` behind, and one put in between gets its own `id`, so that every other line keeps its name.
// When a voice speaks, the player follows the voice and these times only pace the silent mode.
import { readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const round = (n) => Math.round(n * 10) / 10;
for (const file of readdirSync(here).filter((f) => f.endsWith('.source.mjs'))) {
  const { default: src } = await import(pathToFileURL(join(here, file)).href);
  const lesson = {
    ...src,
    scenes: src.scenes.map((scene) => {
      let t = 0,
        extra = 0;
      const segments = scene.segments.flatMap((line, i) => {
        if (!line) return [];
        const { text, ev, cue, voice, who, example, id = `${scene.id}-${i + 1 - extra}` } = line;
        if (line.id) extra++;
        const start = t;
        t = round(t + Math.max(3, [...text].length / 11 + 1.1));
        return {
          id,
          text,
          start,
          end: t,
          evidence: ev,
          ...(cue ? { cue } : {}),
          ...(voice ? { voice } : {}),
          ...(who ? { who } : {}),
          ...(example ? { example } : {}),
          audio: null,
        };
      });
      return { ...scene, segments, duration: t };
    }),
  };
  lesson.duration = round(lesson.scenes.reduce((a, s) => a + s.duration, 0));
  writeFileSync(join(here, '../../src/content/lessons', `${src.id}.json`), JSON.stringify(lesson, null, 1) + '\n');
  console.log(src.id, `${Math.round(lesson.duration / 6) / 10} min`, lesson.scenes.length, 'scenes');
}
