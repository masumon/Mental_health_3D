import { describe, expect, it } from 'vitest';
import story from '../../../src/content/lessons/food-and-body.json';
import { lessonSchema } from '../../../src/lesson/schema';

const lesson = lessonSchema.parse(story);
const segments = lesson.scenes.flatMap((s) => s.segments),
  said = segments.map((g) => g.text).join(' ');
/** All that a viewer can read or hear. The notes for the reviewer name what is kept out, so they are not in it. */
const shown = JSON.stringify([
  lesson.title,
  lesson.subtitle,
  lesson.contentNote,
  lesson.scenes,
  lesson.keyTerms,
  lesson.checks,
  lesson.summary,
]);

describe('the pebbles on the plate', () => {
  it('gives no weight, amount, target, rule or way of eating less or more', () => {
    for (const w of ['ওজন', 'কেজি', 'ক্যালরি', 'ক্যালোরি', 'ডায়েট', 'ব্যায়াম', 'বমি', 'জোলাপ', 'উপোস', 'রোগা', 'চিকন', 'স্লিম', 'কমানো'])
      expect(shown).not.toContain(w);
    expect(shown).not.toMatch(/calorie|diet|BMI|\bkg\b/i);
  });
  it('offers neither pressing nor praise of her looks as help', () => {
    const say = lesson.scenes.flatMap((s) => (s.interaction?.type === 'say' ? s.interaction.options : []));
    for (const w of ['উঠতে পারবি না', 'সুন্দর লাগছে']) expect(say.find((o) => o.text.includes(w))!.fits).toBe(false);
    expect(say.filter((o) => o.fits).length).toBe(2);
  });
  it('answers "a whim" in the same scene, keeps the prayer, and promises no cure', () => {
    expect(said).toContain('শখ নয়, ইচ্ছাও নয়');
    expect(said).toContain('দোয়া মনে শান্তি দেয়');
    for (const w of ['সেরে যাবে', 'মায়ের দোষ', 'ঢং করে']) expect(shown).not.toContain(w);
  });
  it('says the body first, when it is an emergency, and leaves nobody alone', () => {
    expect(said).toContain('তাই আগে ডাক্তার');
    for (const o of ['emergency', 'alone']) expect(segments.some((g) => g.cue?.overlay === o)).toBe(true);
  });
  it('never has the aunt and the cousin in one seat', () => {
    for (const s of lesson.scenes.filter((x) => x.state.stage?.place === 'thala')) {
      const away = s.state.stage!.away ?? [];
      expect(away.includes('by') || away.includes('apu')).toBe(true);
    }
  });
});
