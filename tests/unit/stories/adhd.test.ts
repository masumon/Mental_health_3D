import { describe, expect, it } from 'vitest';
import story from '../../../src/content/lessons/adhd.json';
import { lessonSchema } from '../../../src/lesson/schema';

const lesson = lessonSchema.parse(story),
  all = JSON.stringify(story);
const said = lesson.scenes.flatMap((s) => s.segments.map((g) => g.text)).join(' ');

describe('a mind like a kite', () => {
  it('answers "lazy" in the same story and blames nobody', () => {
    expect(said).toContain('অলসতা নয়');
    expect(said).toContain('সে সারাক্ষণ চেষ্টাই করছে');
    for (const w of ['সেরে', 'মায়ের দোষ', 'বেয়াদব মেয়ে', 'প্রতিবন্ধী']) expect(all).not.toContain(w);
  });
  it('never offers striking or comparing as help', () => {
    const say = lesson.scenes.flatMap((s) => (s.interaction?.type === 'say' ? s.interaction.options : []));
    for (const w of ['দুই ঘা', 'জুঁই পারে']) expect(say.find((o) => o.text.includes(w))!.fits).toBe(false);
    expect(say.filter((o) => o.fits).length).toBe(2);
  });
  it('looks for sleep, worry and hearing first, names no medicine, and does not leave anyone alone', () => {
    expect(said).toContain('কানে কম শোনা');
    expect(said).toContain('নিজে শুরু বা বন্ধ নয়');
    expect(all).not.toMatch(/মিথাইলফেনিডেট|রিটালিন|methylphenidate/i);
    expect(lesson.scenes.flatMap((s) => s.segments).some((g) => g.cue?.overlay === 'alone')).toBe(true);
  });
});
