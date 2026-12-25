import { describe, expect, it } from 'vitest';
import story from '../../../src/content/lessons/carer.json';

const lines = (id: string) => story.scenes.find((s) => s.id === id)!.segments;

describe('the one who cares for everyone', () => {
  it('says what anger is, and leaves the room only when the mother is safe', () => {
    const said = lines('cg-snap')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['রাগ মানে ভালোবাসা নেই, তা নয়', 'মা নিরাপদে থাকলে']) expect(said).toContain(w);
  });
  it('lets the mother speak for herself', () => {
    const said = lines('cg-list')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['মা, তোমার কোনটা কেমন চাই?', 'গোসলটা তুই করাস']) expect(said).toContain(w);
  });
  it('does not call burn-out an illness, and does not leave it to the nurse alone', () => {
    const said = lines('cg-nurse')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['এটাকে রোগ ধরা হয় না', 'হাসপাতালেরও দায়িত্ব']) expect(said).toContain(w);
  });
  it('looks at the body first, and names 999', () => {
    const said = lines('cg-doctor')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['সব ক্লান্তি মনের নয়', 'এখনই ৯৯৯']) expect(said).toContain(w);
    expect(lines('cg-doctor').some((g) => (g.cue as { overlay?: string } | undefined)?.overlay === 'emergency')).toBe(true);
  });
  it('tells nobody to be alone with the wish to die', () => {
    const said = lines('cg-doctor')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['একা থাকবেন না']) expect(said).toContain(w);
    expect(lines('cg-doctor').some((g) => (g.cue as { overlay?: string } | undefined)?.overlay === 'alone')).toBe(true);
  });
  it('ends with work still to do', () => {
    const said = lines('cg-close')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['মা এখনো অসুস্থ']) expect(said).toContain(w);
  });
  it('lets the viewer do it by hand', () => {
    const x = story.scenes.find((s) => s.id === 'cg-list')!.interaction as unknown as { type: string; spots: { mark: string }[] };
    expect(x.type).toBe('touch');
    expect(x.spots.map((s) => s.mark)).toEqual(['bag', 'tiffin', 'basin', 'lamp']);
  });
  it('names no medicine and no other phone number', () => {
    const all = JSON.stringify(story.scenes);
    expect(all).not.toMatch(/মি\.?গ্রা|ট্যাবলেট/);
    // Not phone numbers: the year of a survey, in a note. Named one by one, so that any other number still fails.
    for (const n of all.match(/[০-৯]{3,}/g) ?? []) expect(['৯৯৯', '১৬২৬৩', '২০২১']).toContain(n);
  });
});
