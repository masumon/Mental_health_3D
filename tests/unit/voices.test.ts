import { afterEach, describe, expect, it } from 'vitest';
import { createVoices } from '../../src/narration/voices';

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
