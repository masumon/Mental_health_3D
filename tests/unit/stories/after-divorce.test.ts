import { describe, expect, it } from 'vitest';
import raw from '../../../src/content/lessons/after-divorce.json';
import { lessonSchema } from '../../../src/lesson/schema';

const story = lessonSchema.parse(raw);

type Pick = { text: string; reply: string; fits?: boolean };
type Ask = { interaction?: { options?: Pick[]; spots?: { name: string; reply: string }[] } };
const lines = story.scenes.flatMap((s) => s.segments),
  said = lines.map((g) => g.text).join(' ');
const asks = story.scenes.map((s) => (s as Ask).interaction),
  answers = asks.flatMap((a) => a?.options ?? []),
  spots = asks.flatMap((a) => a?.spots ?? []);
const line = (part: string) => lines.find((g) => g.text.includes(part));

describe('the room with half its things gone', () => {
  it('tells nobody to go back and nobody to leave', () => {
    expect(answers.find((o) => o.text === 'বাচ্চার মুখ চেয়ে ফিরে যাও।')).toMatchObject({ fits: false });
    expect(answers.find((o) => o.text.startsWith('একদম ঠিক করেছ'))).toMatchObject({ fits: false });
    for (const w of ['মানিয়ে', 'ফিরে যান', 'ছেড়ে দিন', 'তালাক দিন']) expect(said).not.toContain(w);
  });
  it('gives no reason and no fault', () => {
    expect(line('দোষ কার, এ গল্প তা বিচার করে না')).toBeTruthy();
    for (const w of ['পরকীয়া', 'যৌতুক', 'মারত']) expect(said).not.toContain(w);
  });
  it('tells the child that it was not her doing, and that both love her', () => {
    expect(line('তোমার কোনো দোষ নেই')).toMatchObject({ who: 'hero', evidence: ['healthdirect-divorce', 'better-health-children'] });
    expect(said).toContain('বারবার বলতে হয়');
    expect(said).toContain('অন্য বাড়ির খোঁজ নেবেন না');
  });
  it('fills three empty places with small things, not with a cure', () => {
    expect(spots.map((s) => s.name)).toEqual(['মেয়ের আঁকা ছবি টাঙান', 'নিজের সেলাইয়ের বাক্স রাখুন', 'একটা চারা রাখুন, একজনকে ডাকুন']);
    expect(said).toContain('দেয়ালের দাগ এখনো আছে');
    expect(said).not.toContain('সেরে যাবে');
  });
  it('keeps this story off the device', () => {
    expect((story as { sensitive?: boolean }).sensitive).toBe(true);
  });
  it('opens every door for help', () => {
    for (const n of ['১৬২৬৩', '১৬৬৯৯', '১০৯', '০৯৬১২-১১৯৯১১']) expect(said).toContain(n);
    expect(line('৯৯৯')!.cue).toMatchObject({ overlay: 'emergency' });
    expect(line('বাঁচতে ইচ্ছে')).toMatchObject({
      text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
      cue: { overlay: 'alone' },
      evidence: ['nhs-suicidal-thoughts'],
    });
  });
});
