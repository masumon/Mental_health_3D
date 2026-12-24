import { describe, expect, it } from 'vitest';
import story from '../../../src/content/lessons/postpartum.json';

const lines = (id: string) => story.scenes.find((s) => s.id === id)!.segments;

describe('the weeks after a birth', () => {
  it('says what cannot wait, that someone stays with mother and baby, and that it is not her fault', () => {
    const said = lines('pp-urgent')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['হঠাৎ', 'দোষ নয়', 'মা আর বাচ্চার সঙ্গে থাকুন', 'এখনই হাসপাতালে', '৯৯৯']) expect(said).toContain(w);
    expect(lines('pp-urgent').at(-1)!.cue).toMatchObject({ overlay: 'emergency' });
    expect(lines('pp-help').at(-1)!.cue).toMatchObject({ overlay: 'alone' });
  });
  it('tells an exhausted parent what to do with anger, and never to shake the baby', () => {
    const said = lines('pp-father')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['নিরাপদ জায়গায় শুইয়ে', 'কখনো ঝাঁকাবেন না']) expect(said).toContain(w);
  });
  it('opens the lamp to the mother by what others do for her', () => {
    const x = story.scenes.find((s) => s.id === 'pp-lamp')!.interaction as unknown as {
      type: string;
      from: { stretch: number };
      spots: { mark: string }[];
    };
    expect(x.type).toBe('touch');
    expect(x.from.stretch).toBeGreaterThan(0.8);
    expect(x.spots.map((s) => s.mark)).toEqual(['ghum', 'khabar', 'kaj', 'kotha']);
  });
  it('names no medicine and no other phone number', () => {
    const all = JSON.stringify(story.scenes);
    expect(all).not.toMatch(/মি\.?গ্রা|ট্যাবলেট|বড়ি/);
    for (const n of all.match(/[০-৯]{3,}/g) ?? []) expect(n).toBe('৯৯৯');
  });
});
