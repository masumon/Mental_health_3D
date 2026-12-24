import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import control from '../../../src/content/lessons/control-at-home.json';
import { lessonSchema } from '../../../src/lesson/schema';

describe('a story that is not safe to be found with', () => {
  it('is marked sensitive, says how to hide the page, and names both helplines', () => {
    expect(lessonSchema.parse(control).sensitive).toBe(true);
    const said = control.scenes.flatMap((s) => s.segments.map((g) => g.text)).join(' ');
    for (const w of ['ক্যালেন্ডার', '৯৯৯', '১০৯', '১৬৬৯৯']) expect(said).toContain(w);
    for (const n of said.match(/[০-৯]{3,}/g)!) expect(['৯৯৯', '১০৯', '১৬৬৯৯', '১০০'], n).toContain(n);
  });
  it('leaves no trace on the phone: every place that is kept or cleared asks first', () => {
    const page = readFileSync('src/ui/LessonPage.tsx', 'utf8'),
      calls = page.split(/;|\n\n/).filter((l) => /keepPlace\(/.test(l));
    expect(calls).toHaveLength(2);
    for (const l of calls) expect(l).toContain('!lesson.sensitive');
    for (const f of ['App', 'CalmPage', 'Interactions'])
      expect(readFileSync(`src/ui/${f}.tsx`, 'utf8')).not.toMatch(/keepPlace|localStorage/);
  });
  it('never sends her back to be patient, to settle it together, or out of the door', () => {
    const told = control.scenes.flatMap((s) => s.segments.filter((g) => g.id !== 'co-belief-1').map((g) => g.text)).join(' ');
    for (const w of ['ধৈর্য', 'মিটমাট', 'মীমাংসা', 'সহ্য', 'মেনে নিন', 'ঘর ছাড়ুন', 'চলে যান', 'বেরিয়ে যান']) expect(told).not.toContain(w);
  });
});
