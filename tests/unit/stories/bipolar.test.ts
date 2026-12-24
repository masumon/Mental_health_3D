import { describe, expect, it } from 'vitest';
import story from '../../../src/content/lessons/bipolar.json';

const lines = (id: string) => story.scenes.find((s) => s.id === id)!.segments;

describe('very high, very low', () => {
  it('asks to tell the doctor about both sides, and never to stop a medicine alone', () => {
    const said = lines('bi-help')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['উঁচু দিনগুলোর কথাও', 'নিজে থেকে ওষুধ বন্ধ করবেন না', 'আজই ডাক্তার', '৯৯৯']) expect(said).toContain(w);
    expect(lines('bi-help').at(-1)!.cue).toMatchObject({ overlay: 'emergency' });
    expect(lines('bi-down').at(-1)!.cue).toMatchObject({ overlay: 'alone' });
  });
  it('brings the fan back to three by what is touched', () => {
    const x = story.scenes.find((s) => s.id === 'bi-steady')!.interaction as unknown as {
      type: string;
      from: { stretch: number };
      cue: { stage: { glow: string[] } };
      spots: { mark: string }[];
    };
    expect(x.type).toBe('touch');
    expect(x.from.stretch).toBeGreaterThan(0.8);
    expect(x.cue.stage.glow).toEqual(['dial-3']);
    expect(x.spots.map((s) => s.mark)).toEqual(['lamp', 'glass', 'lap', 'near', 'dial']);
  });
  it('names no medicine and no other phone number', () => {
    const all = JSON.stringify(story.scenes);
    expect(all).not.toMatch(/মি\.?গ্রা|ট্যাবলেট|বড়ি|লিথিয়াম/);
    for (const n of all.match(/[০-৯]{3,}/g) ?? []) expect(n).toBe('৯৯৯');
  });
});
