import { describe, expect, it } from 'vitest';
import story from '../../../src/content/lessons/jinn-or-fit.json';
import { lessonSchema } from '../../../src/lesson/schema';

const lesson = lessonSchema.parse(story),
  all = JSON.stringify(story);
const said = lesson.scenes.flatMap((s) => s.segments.map((g) => g.text)).join(' ');

describe('a fit that people call possession', () => {
  it('sends a first fit to hospital, a long one to 999, and says that a look cannot rule out epilepsy', () => {
    expect(said).toMatch(/প্রথমবার হলে, এখনই হাসপাতাল/);
    expect(
      lesson.scenes
        .flatMap((s) => s.segments)
        .some((g) => g.cue?.overlay === 'emergency' && g.text.includes('৯৯৯') && g.text.includes('পাঁচ মিনিটের বেশি')),
    ).toBe(true);
    expect(said).toContain('চোখে দেখে আলাদা করা যায় না');
  });
  it('says no to holding down, to things in the mouth, and to tying and beating', () => {
    expect(said).toMatch(/মুখে কিছু দেবেন না/);
    expect(said).toMatch(/বাঁধা, মারা/);
    const say = lesson.scenes.flatMap((s) => (s.interaction?.type === 'say' ? s.interaction.options : []));
    expect(say.find((o) => o.text.includes('ধরে রাখো'))!.fits).toBe(false);
  });
  it('never judges the belief, and lets prayer and doctor go together', () => {
    expect(said).toContain('দোয়া অনেকের মনে শক্তি দেয়');
    for (const w of ['কুসংস্কার', 'অন্ধবিশ্বাস', 'ভণ্ড', 'জিন বলে কিছু নেই']) expect(all).not.toContain(w);
  });
});
