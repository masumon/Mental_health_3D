import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import evidence from '../../src/content/evidence.json';
import family from '../../src/content/family.json';
import practice from '../../src/content/practice.json';
import { TOPICS } from '../../src/content';
import { P, THINGS } from '../../src/ui/icons';
import { orgOf, yearOf } from '../../src/content/orgs';
import { SOURCES } from '../../src/content/sources';
import { faceOf, FEEL, FOR_ALL, groupsOf } from '../../src/ui/pick';

describe('pages', () => {
  it('a list names only signs that can be drawn', () => {
    const named = [...family.asks, ...family.poster.steps].map((x) => x.icon);
    for (const name of named) expect([...THINGS, ...Object.keys(P)], name).toContain(name);
  });
  it('a way in shows a picture that is there', () => {
    const named = [
      ...practice.sets.map((s) => s.still),
      ...['HelpPage.tsx', 'PracticePage.tsx', 'Home.tsx', 'ways.ts'].flatMap((f) =>
        [...readFileSync(`src/ui/${f}`, 'utf8').matchAll(/still: '([\w-]+)'/g)].map((m) => m[1]!),
      ),
    ];
    expect(named.length).toBeGreaterThan(12);
    for (const still of named) expect(existsSync(`public/fallback/${still}.webp`), still).toBe(true);
  });
  it('every phrase of the family card stands in one group', () => {
    const offered = new Set(FEEL.filter((t) => t.group === 'mind' && !family.never.includes(t.id)).flatMap((t) => t.feels!));
    const grouped = family.groups.flatMap((g) => g.of);
    expect([...grouped].sort()).toEqual([...offered].sort());
  });
  it('each group of stories has a picture of its own', () => {
    const faces = groupsOf(FOR_ALL).map((g) => faceOf(g.id));
    expect(faces.every(Boolean)).toBe(true);
    expect(new Set(faces).size).toBe(faces.length);
    expect(TOPICS.length).toBeGreaterThan(0);
  });
  it('every source says who stands behind it, and when, in Bengali', () => {
    for (const s of SOURCES) {
      expect(orgOf(s), s.id).toMatch(/[ঀ-৿]/);
      expect(`${orgOf(s)} ${yearOf(s)}`, s.id).not.toMatch(/[A-Za-z0-9]/);
    }
    expect(orgOf({ org: 'NHS', kind: 'guideline' })).toContain('যুক্তরাজ্য');
    expect(orgOf({ org: 'NIMH, Bangladesh', kind: 'study' })).toContain('ঢাকা');
    expect(yearOf({ year: '2011, updated 2020' })).toBe('২০১১, হালনাগাদ ২০২০');
  });
  it('the notes of the sources are in the words of a reader', () => {
    for (const s of evidence.sources)
      expect(`${s.supports} ${s.limits}`, s.id).not.toMatch(/(?<![A-Za-z])app(?![A-Za-z])|clinical review register|এই পাঠ(?![ঀ-৿])/);
  });
});
