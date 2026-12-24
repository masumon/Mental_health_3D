import { describe, expect, it } from 'vitest';
import raw from '../../../src/content/lessons/childless.json';
import { lessonSchema } from '../../../src/lesson/schema';

const story = lessonSchema.parse(raw);

const lines = story.scenes.flatMap((s) => s.segments),
  said = lines.map((g) => g.text).join(' ');
const all = JSON.stringify(story);

describe('a story for those who wait for a child, or have lost one', () => {
  it('never leaves the blame on her: what the relative says is answered, and both are tested', () => {
    expect(all).toContain('কারণ নারীর হতে পারে, পুরুষের হতে পারে, দুজনেরও হতে পারে। পরীক্ষা দুজনের।');
    for (const g of lines.filter((x) => /দোষ নিশ্চয়|আরেকটা বিয়ে/.test(x.text))) expect((g as { who?: string }).who, g.id).toBe('by');
    expect(said).toContain('পরীক্ষা দুজনেরই');
  });
  it('promises no child and names no treatment, and says that treatment can fail', () => {
    for (const w of ['নিশ্চয়ই হবে', 'সন্তান হবে', 'মা হবেন', 'টেস্টটিউব', 'আইভিএফ', 'IVF', 'গ্যারান্টি', 'বন্ধ্যা নারী', 'বাঁজা', 'অপয়া'])
      expect(all).not.toContain(w);
    expect(said).toContain('চিকিৎসাও সব সময় সফল হয় না');
  });
  it('sends danger after a loss to hospital, and opens the way for someone who does not want to live', () => {
    const danger = lines.find((g) => g.text.includes('৯৯৯'))!,
      alone = lines.find((g) => g.text.includes('বাঁচতে ইচ্ছে'))!;
    expect(danger.cue).toMatchObject({ overlay: 'emergency' });
    for (const w of ['রক্ত', 'ব্যথা', 'জ্বর', 'হাসপাতাল']) expect(danger.text).toContain(w);
    expect(alone).toMatchObject({
      text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
      cue: { overlay: 'alone' },
      evidence: ['nhs-suicidal-thoughts'],
    });
  });
  it('says only numbers that are in the help list', () => {
    for (const n of said.match(/[০-৯]{3,}/g)!) expect(['৯৯৯', '১৬২৬৩', '৩০০'], n).toContain(n);
  });
});
