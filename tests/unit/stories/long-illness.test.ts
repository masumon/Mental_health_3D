import { describe, expect, it } from 'vitest';
import story from '../../../src/content/lessons/long-illness.json';

const lines = (id: string) => story.scenes.find((s) => s.id === id)!.segments;

describe('the one whose body everybody asks about', () => {
  it('calls the feeling in the lost foot real, and tells how small the study is', () => {
    const said = lines('lg-foot')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['মাথা ঠিকই আছে', 'তিনজনের এক গবেষণায়', 'ব্যথাটা সত্যি']) expect(said).toContain(w);
  });
  it('talks to the man himself, and calls it a right', () => {
    const said = lines('lg-street')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['কথাটা আমাকেই বলো', 'দয়া নয়, অধিকার']) expect(said).toContain(w);
  });
  it('asks how the person is, after the machine', () => {
    const said = lines('lg-dialysis')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['আপনার মনটা কেমন']) expect(said).toContain(w);
  });
  it('stops no medicine, and names 999', () => {
    const said = lines('lg-doctor')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['কোনো ওষুধ নিজে থেকে বন্ধ করবেন না', 'এখনই ৯৯৯']) expect(said).toContain(w);
    expect(lines('lg-doctor').some((g) => (g.cue as { overlay?: string } | undefined)?.overlay === 'emergency')).toBe(true);
  });
  it('tells nobody to be alone with the wish to die', () => {
    const said = lines('lg-doctor')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['একা থাকবেন না']) expect(said).toContain(w);
    expect(lines('lg-doctor').some((g) => (g.cue as { overlay?: string } | undefined)?.overlay === 'alone')).toBe(true);
  });
  it('ends with the illness still there', () => {
    const said = lines('lg-close')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['পা ফেরেনি']) expect(said).toContain(w);
  });
  it('lets the viewer do it by hand', () => {
    const x = story.scenes.find((s) => s.id === 'lg-steps')!.interaction as unknown as { type: string; spots: { mark: string }[] };
    expect(x.type).toBe('touch');
    expect(x.spots.map((s) => s.mark)).toEqual(['book', 'phone', 'stool', 'plank']);
  });
  it('names no medicine and no other phone number', () => {
    const all = JSON.stringify(story.scenes);
    expect(all).not.toMatch(/মি\.?গ্রা|ট্যাবলেট/);
    // Not phone numbers: the years of a law, a count and a survey, and how many people it asked. Named one by one, so that any other number still fails.
    for (const n of all.match(/[০-৯]{3,}/g) ?? []) expect(['৯৯৯', '১৬২৬৩', '২০১৩', '২০২০', '২০২২', '৩৯০']).toContain(n);
  });
});
