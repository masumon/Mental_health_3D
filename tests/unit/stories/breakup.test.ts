import { describe, expect, it } from 'vitest';
import raw from '../../../src/content/lessons/breakup.json';
import { lessonSchema } from '../../../src/lesson/schema';

const story = lessonSchema.parse(raw);

const lines = story.scenes.flatMap((s) => s.segments),
  said = lines.map((g) => g.text).join(' ');
const answers = story.scenes.flatMap(
  (s) => (s as { interaction?: { options?: { text: string; reply: string; fits?: boolean }[] } }).interaction?.options ?? [],
);

describe('Shaon after the breakup', () => {
  it('answers following and revenge as wrong, wherever they are said', () => {
    const chase = lines.findIndex((g) => g.text.includes('বারবার ফোন দে'));
    expect((lines[chase] as { who?: string }).who).toBe('near');
    expect(lines[chase + 1]!.text).toContain('ভালোবাসা নয়');
    expect(answers.find((o) => o.text.includes('দেখে নিচ্ছি'))).toMatchObject({ fits: false });
  });
  it('promises neither a return nor a day on which it is over', () => {
    for (const w of ['ফিরে আসবে', 'ভুলে যাবেন', 'দিনে ঠিক হবে।']) expect(said).not.toContain(w);
  });
  it('sends danger to hospital, and opens the way for someone who does not want to live', () => {
    const danger = lines.find((g) => g.text.includes('৯৯৯'))!,
      alone = lines.find((g) => g.text.includes('বাঁচতে ইচ্ছে'))!;
    expect(danger.cue).toMatchObject({ overlay: 'emergency' });
    expect(alone).toMatchObject({
      text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
      cue: { overlay: 'alone' },
      evidence: ['nhs-suicidal-thoughts'],
    });
  });
  it('says only numbers that are in the help list, or in a study it names', () => {
    for (const n of said.match(/[০-৯]{3,}/g)!) expect(['৯৯৯', '১৬২৬৩', '০৯৬১২', '১১৯৯১১', '৪৬৪'], n).toContain(n);
  });
});
