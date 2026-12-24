import { describe, expect, it } from 'vitest';
import hurt from '../../../src/content/lessons/hurt-at-home.json';
import family from '../../../src/content/family.json';
import { lessonSchema } from '../../../src/lesson/schema';

const lines = hurt.scenes.flatMap((s) => s.segments.map((g) => g.text));

describe('a man who is hurt at home', () => {
  it('is marked sensitive, says how to hide the page, and is never offered as a card to show at home', () => {
    expect(lessonSchema.parse(hurt).sensitive).toBe(true);
    expect(lines.join(' ')).toContain('ক্যালেন্ডার');
    expect(family.never).toContain('hurt-at-home');
  });
  it('gives only numbers that work in this country', () => {
    const said = lines.join(' ');
    for (const w of ['৯৯৯', '১৬৬৯৯', '১০৯']) expect(said).toContain(w);
    for (const n of said.match(/[০-৯]{3,}/g)!) expect(['৯৯৯', '১০৯', '১৬৬৯৯', '১০০'], n).toContain(n);
  });
  it('tells him neither to bear it, nor to settle it together, nor to go', () => {
    for (const w of ['ধৈর্য', 'মিটমাট', 'মীমাংসা', 'সহ্য', 'মেনে নিন', 'ঘর ছাড়ুন', 'চলে যান', 'বেরিয়ে যান', 'তালাক'])
      expect(lines.join(' ')).not.toContain(w);
  });
  it('does not weigh his pain against hers, or let it excuse hurting anyone', () => {
    expect(lines.join(' ')).toContain('নারীর ওপর নির্যাতন অনেক বেশি হয়');
    expect(lines.join(' ')).toContain('আঘাত করার ছাড় দেয় না');
  });
});
