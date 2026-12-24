import { describe, expect, it } from 'vitest';
import story from '../../../src/content/lessons/quiet-child.json';

const lines = (id: string) => story.scenes.find((s) => s.id === id)!.segments;

describe('a child silent at school and a child who stammers', () => {
  it('says that the two troubles are not one', () => {
    const said = lines('qc-boy')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['দুটো আলাদা জিনিস']) expect(said).toContain(w);
  });
  it('blames no parent, and does not promise who will grow out of it', () => {
    const said = lines('qc-why')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['মা-বাবার কোনো কাজে তোতলামি হয় না', 'আগে বলা কঠিন']) expect(said).toContain(w);
  });
  it('sends a sudden slur to 999, and says when silence should be seen', () => {
    const said = lines('qc-when')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['এক মাসের বেশি চুপ', 'দেরি করবেন না', 'এখনই ৯৯৯']) expect(said).toContain(w);
    expect(lines('qc-when').some((g) => (g.cue as { overlay?: string } | undefined)?.overlay === 'emergency')).toBe(true);
  });
  it('ends with no cure', () => {
    const said = lines('qc-close')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['কাল হয়তো আবার চুপ থাকবে']) expect(said).toContain(w);
  });
  it('lets the viewer do it by hand', () => {
    const x = story.scenes.find((s) => s.id === 'qc-steps')!.interaction as unknown as { type: string; spots: { mark: string }[] };
    expect(x.type).toBe('touch');
    expect(x.spots.map((s) => s.mark)).toEqual(['card', 'nod', 'whisper', 'alone']);
  });
  it('names no medicine and no other phone number', () => {
    const all = JSON.stringify(story.scenes);
    expect(all).not.toMatch(/মি\.?গ্রা|ট্যাবলেট/);
    for (const n of all.match(/[০-৯]{3,}/g) ?? []) expect(['৯৯৯', '১৬২৬৩']).toContain(n);
  });
});
