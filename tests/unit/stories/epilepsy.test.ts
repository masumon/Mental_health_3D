import { describe, expect, it } from 'vitest';
import story from '../../../src/content/lessons/epilepsy.json';

const lines = (id: string) => story.scenes.find((s) => s.id === id)!.segments;

describe('a fit at the tiffin break', () => {
  it('forbids what hurts', () => {
    const said = lines('ep-aid')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['চেপে ধরবেন না', 'মুখে কিছু দেবেন না']) expect(said).toContain(w);
  });
  it('says when to call at once', () => {
    const said = lines('ep-turn')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['প্রথমবার', 'পাঁচ মিনিটের বেশি', 'জ্ঞান না ফিরলে', 'গর্ভবতী', '৯৯৯', 'পানিও নয়']) expect(said).toContain(w);
    expect(lines('ep-turn').some((g) => (g.cue as { overlay?: string } | undefined)?.overlay === 'emergency')).toBe(true);
  });
  it('says that one fit is not epilepsy, and that treatment is not stopped alone', () => {
    const said = lines('ep-doctor')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['একবার খিঁচুনি মানেই মৃগী নয়', 'ওষুধ বন্ধ করবেন না']) expect(said).toContain(w);
  });
  it('opens the way for someone who does not want to live', () => {
    const said = lines('ep-class')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['একা থাকবেন না']) expect(said).toContain(w);
    expect(lines('ep-class').some((g) => (g.cue as { overlay?: string } | undefined)?.overlay === 'alone')).toBe(true);
  });
  it('lets the viewer do it by hand', () => {
    const x = story.scenes.find((s) => s.id === 'ep-aid')!.interaction as unknown as { type: string; spots: { mark: string }[] };
    expect(x.type).toBe('touch');
    expect(x.spots.map((s) => s.mark)).toEqual(['bag', 'cloth', 'clock', 'crowd']);
  });
  it('names no medicine and no other phone number', () => {
    const all = JSON.stringify(story.scenes);
    expect(all).not.toMatch(/মি\.?গ্রা|ট্যাবলেট/);
    for (const n of all.match(/[০-৯]{3,}/g) ?? []) expect(['৯৯৯', '১৬২৬৩']).toContain(n);
  });
});
