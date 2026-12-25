import { readdirSync, readFileSync } from 'node:fs';
import { afterEach, describe, expect, it } from 'vitest';
import type { Lesson } from '../../src/lesson/schema';
import { createVoices } from '../../src/narration/voices';
import cast from '../../tools/voice/cast.json';

const world = globalThis as { window?: unknown };

describe('the Android voice', () => {
  afterEach(() => {
    delete world.window;
  });

  it('never gives two lines the same name, though a new voice is made for each set of lines', () => {
    // A "done" that Android sends late for a stopped line must not end the line that follows it.
    const names: string[] = [];
    world.window = { MindVoice: { hasBengali: () => true, speak: (id: string) => names.push(id), stop() {} } };
    const speak = () =>
      createVoices()
        .find((v) => v.id === 'android')!
        .speak({ text: 'এক।', audio: null, rate: 1, pitch: 1, volume: 1, onStart() {}, onEnd() {}, onError() {} });
    speak();
    speak();
    expect(names).toHaveLength(2);
    expect(new Set(names).size).toBe(2);
  });
});

describe('who speaks with which voice', () => {
  it('has a minute to listen to: six kinds of voice, each with lines that are in the app and need no number read out', () => {
    const all = new Map(
      readdirSync('src/content/lessons').flatMap((f) =>
        (JSON.parse(readFileSync(`src/content/lessons/${f}`, 'utf8')) as Lesson).scenes.flatMap((s) =>
          s.segments.map((g) => [g.id, g.text] as const),
        ),
      ),
    );
    expect(Object.keys(cast.samples)).toEqual(['woman', 'man', 'girl', 'boy', 'old-woman', 'old-man']);
    for (const [who, [voice, ...ids]] of Object.entries(cast.samples)) {
      if (who.startsWith('old')) expect(Object.keys(cast.elders)).toContain(voice);
      if (/girl|boy/.test(who)) expect(Object.keys(cast.children)).toContain(voice);
      expect(ids.length, who).toBeGreaterThan(1);
      for (const id of ids) expect(all.get(id), id).toMatch(/^[^০-৯0-9]+$/);
    }
  });
});
