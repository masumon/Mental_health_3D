import { describe, expect, it } from 'vitest';
import story from '../../../src/content/lessons/autism.json';
import { lessonSchema } from '../../../src/lesson/schema';

const lesson = lessonSchema.parse(story),
  all = JSON.stringify(story);
const said = lesson.scenes.flatMap((s) => s.segments.map((g) => g.text)).join(' ');

describe('a child whose world is too loud', () => {
  it("calls autism neither an illness to cure nor anyone's fault", () => {
    expect(said).toContain('জন্ম থেকেই');
    expect(said).toContain('মায়ের ভুল থেকেও নয়');
    for (const w of ['স্বাভাবিক কর', 'স্বাভাবিক হয়ে', 'সেরে', 'প্রতিবন্ধী', 'অটিজমে আক্রান্ত', 'অটিজমের রোগী']) expect(all).not.toContain(w);
  });
  it('changes the surroundings and never strikes, shames or films the child', () => {
    expect(said).toContain('শিশুকে নয়, চারপাশটাকে বদলান');
    const say = lesson.scenes.flatMap((s) => (s.interaction?.type === 'say' ? s.interaction.options : []));
    for (const w of ['চড়', 'ভিডিও']) expect(say.find((o) => o.text.includes(w))!.fits).toBe(false);
  });
  it('sends lost words to a doctor without delay, and names no medicine as an answer', () => {
    expect(said).toMatch(/হারিয়ে গেলে একদম দেরি নয়/);
    expect(said).toContain('ওষুধ অটিজম সরায় না');
  });
});
