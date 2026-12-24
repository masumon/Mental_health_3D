import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import raw from '../../../src/content/lessons/child-away.json';
import { lessonSchema } from '../../../src/lesson/schema';

const story = lessonSchema.parse(raw);

const lines = story.scenes.flatMap((s) => s.segments),
  said = lines.map((g) => g.text).join(' ');
const all = JSON.stringify(story);

describe('a story of two children who live far from home', () => {
  it('blames no madrasa and no hostel, and shows no blow', () => {
    for (const w of ['বেত', 'চড় মার', 'লাঠি', 'শিকল']) expect(said, w).not.toContain(w);
    expect(said).toContain('হুজুর রোজ রাতে সারিটা একবার ঘুরে দেখেন');
    for (const g of lines.filter((x) => x.text.includes('মাদ্রাসা'))) expect(g.text, g.id).not.toMatch(/মারে|ভয়|নির্যাতন/);
  });
  it('does not call a child at work in a home right', () => {
    expect(story.disclaimer).toContain('শিশুকে কাজে রাখা ঠিক, এমন কথা এই গল্প বলে না');
    expect(said).toContain('পারুল বাড়ি গেছে। নিজের স্কুলে');
  });
  it('says not every tear is homesickness, whose fault it is not, and whom to call', () => {
    for (const w of ['সব কান্না মন পোড়ার কান্না নয়', 'দোষ তোমার নয়', 'আগে বিশ্বাস করুন', '১০৯৮']) expect(said).toContain(w);
    expect(lines.find((g) => g.text.includes('বাঁচতে ইচ্ছে'))).toMatchObject({
      text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
      cue: { overlay: 'alone' },
      evidence: ['nhs-suicidal-thoughts'],
    });
    for (const g of lines.filter((x) => x.text.includes('৯৯৯'))) expect(g.cue, g.id).toMatchObject({ overlay: 'emergency' });
  });
  it('sends a belly that hurts to a doctor first', () => {
    const help = story.scenes
      .find((s) => s.id === 'cw-help')!
      .segments.map((g) => g.text)
      .join(' ');
    expect(help.indexOf('আগে পেটটা দেখি')).toBeGreaterThan(-1);
    expect(help.indexOf('আগে পেটটা দেখি')).toBeLessThan(help.indexOf('মনের কথা শুনব'));
  });
  it('says only numbers that are in the help list', () => {
    for (const n of all.match(/[০-৯]{3,}/g)!) expect(['৯৯৯', '১০৯৮'], n).toContain(n);
  });
  it('hangs nothing in either room', () => {
    const room = readFileSync('src/stage/places/meje.ts', 'utf8');
    for (const w of ["'rope'", "'fan'", 'hanger']) expect(room, w).not.toContain(w);
  });
});
