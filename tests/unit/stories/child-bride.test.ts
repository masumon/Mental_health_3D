import { describe, expect, it } from 'vitest';
import raw from '../../../src/content/lessons/child-bride.json';
import { lessonSchema } from '../../../src/lesson/schema';

const story = lessonSchema.parse(raw);

const lines = story.scenes.flatMap((s) => s.segments),
  said = lines.map((g) => g.text).join(' ');
const all = JSON.stringify(story),
  shown = JSON.stringify(story.scenes);

describe('a story of a child who was made a wife', () => {
  it('keeps her a child: no husband on the stage, no marriage bed, no romance, no hint', () => {
    for (const w of ['বাসর', 'ফুলশয্যা', 'সহবাস', 'মিলন', 'আদর', 'ভালোবাসা', 'প্রেম', 'ঘনিষ্ঠ', 'বিছানা', 'সুন্দরী', 'লজ্জা'])
      expect(shown, w).not.toContain(w);
    expect(lines.filter((g) => g.text.includes('স্বামী')).map((g) => g.text)).toEqual(['স্বামী কাজে দূরে থাকে। শেফালি থাকে এই রান্নাঘরে।']);
    expect(
      lines
        .map((g) => (g as { who?: string }).who)
        .filter(Boolean)
        .every((w) => ['hero', 'near', 'jaa', 'miss', 'doctor'].includes(w!)),
    ).toBe(true);
    expect(said).toContain('বিয়ে হলেও ওর বয়স পনেরোই');
  });
  it('does not call the marriage right in the end, and shows the way to stop the next one', () => {
    for (const w of ['১০৯৮', 'ইউএনও', 'থানা', 'এটা থামানো যায়', 'কষ্ট এক দিনে যায়নি']) expect(said).toContain(w);
    for (const g of lines.filter((x) => /দেমাগ!|পড়ে কী হবে|চুলা নিভল/.test(x.text))) expect((g as { who?: string }).who, g.id).toBe('near');
    for (const w of ['কপালে ছিল', 'সব ঠিক হয়ে যায়', 'মেনে নাও']) expect(said).not.toContain(w);
  });
  it('opens the way for someone who does not want to live, and for one who is hurt', () => {
    expect(lines.find((g) => g.text.includes('বাঁচতে ইচ্ছে'))).toMatchObject({
      text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
      cue: { overlay: 'alone' },
      evidence: ['nhs-suicidal-thoughts'],
    });
    expect(lines.find((g) => g.text.includes('৯৯৯'))!.cue).toMatchObject({ overlay: 'emergency' });
  });
  it('says only numbers that are in the help list', () => {
    for (const n of all.match(/[০-৯]{3,}/g)!) expect(['৯৯৯', '১০৯', '১০৯৮'], n).toContain(n);
  });
});
