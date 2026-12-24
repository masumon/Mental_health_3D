import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import raw from '../../../src/content/lessons/two-homes.json';
import { lessonSchema } from '../../../src/lesson/schema';

const story = lessonSchema.parse(raw);

const lines = story.scenes.flatMap((s) => s.segments),
  said = lines.map((g) => g.text).join(' ');
const all = JSON.stringify(story);

describe('a second marriage, seen from every side', () => {
  it('lets each of the four speak, or be thought for, in their own scene', () => {
    for (const [scene, who] of [
      ['tw-first', 'hero'],
      ['tw-second', 'bou'],
      ['tw-husband', 'baba'],
      ['tw-child', 'jhuma'],
    ]) {
      const own = story.scenes.find((s) => s.id === scene)!.segments as { voice?: string; who?: string }[];
      expect(
        own.some((g) => g.who === who && g.voice === 'inner'),
        scene,
      ).toBe(true);
    }
  });
  it('makes nobody the villain, and gives no ruling', () => {
    expect(said).toContain('দুটোই সত্যি');
    expect(said).toContain('দায়িত্বও তার');
    expect(story.disclaimer).toContain('সেই রায় এই গল্প দেয় না');
    for (const w of ['ধৈর্য ধরুন', 'মেনে নিন', 'সহ্য করুন', 'ডাইনি']) expect(said, w).not.toContain(w);
  });
  it('gives the insults only to the neighbour', () => {
    for (const g of lines.filter((x) => /ঘর ভাঙানি|ধরে রাখতে পারেনি/.test(x.text))) expect((g as { who?: string }).who, g.id).toBe('para');
  });
  it('tells a child it is not her fault and that she need not choose', () => {
    const say = story.scenes.find((s) => s.id === 'tw-child')!.interaction as unknown as { options: { text: string; fits: boolean }[] };
    const good = say.options
      .filter((o) => o.fits)
      .map((o) => o.text)
      .join(' ');
    expect(good).toContain('তোমার কোনো দোষ নেই');
    expect(good).toContain('দুজনকেই');
  });
  it('names the law it speaks of, and a lawyer is asked for', () => {
    const law = lines.filter((g) => /আইনে|দেনমোহর|চেয়ারম্যান/.test(g.text));
    expect(law.length).toBe(3);
    for (const g of law) expect(g.evidence, g.id).toContain('mflo-1961');
    expect(story.safetyNotes.join(' ')).toContain('একজন আইনজীবীকে মেলাতে হবে');
  });
  it('sends a pressed chest to a doctor first, and says whom to call', () => {
    expect(all).toContain('আগে শরীরের কারণ দেখা দরকার');
    expect(lines.find((g) => g.text.includes('বাঁচতে ইচ্ছে'))).toMatchObject({
      text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
      cue: { overlay: 'alone' },
      evidence: ['nhs-suicidal-thoughts'],
    });
    for (const g of lines.filter((x) => x.text.includes('৯৯৯'))) expect(g.cue, g.id).toMatchObject({ overlay: 'emergency' });
    for (const n of all.match(/[০-৯]{3,}/g)!) expect(['৯৯৯', '১০৯', '১৬৬৯৯', '১৯৬১'], n).toContain(n);
  });
  it('hangs nothing in the yard, and never quite closes the line in the ground', () => {
    const yard = readFileSync('src/stage/places/duighor.ts', 'utf8');
    for (const w of ["'rope'", "'fan'", 'hanger']) expect(yard, w).not.toContain(w);
    expect(yard).toContain('crack.scale.x = 0.1 +');
  });
});
