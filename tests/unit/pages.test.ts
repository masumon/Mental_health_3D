import { describe, expect, it } from 'vitest';
import evidence from '../../src/content/evidence.json';
import family from '../../src/content/family.json';
import practice from '../../src/content/practice.json';
import { TOPICS } from '../../src/content';
import { P, THINGS } from '../../src/ui/icons';
import { faceOf, FEEL, FOR_ALL, groupsOf } from '../../src/ui/pick';

describe('pages', () => {
  it('a list names only signs that can be drawn', () => {
    const named = [...practice.sets, ...family.asks, ...family.poster.steps].map((x) => x.icon);
    for (const name of named) expect([...THINGS, ...Object.keys(P)], name).toContain(name);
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
  it('the notes of the sources are in the words of a reader', () => {
    for (const s of evidence.sources)
      expect(`${s.supports} ${s.limits}`, s.id).not.toMatch(/(?<![A-Za-z])app(?![A-Za-z])|clinical review register|এই পাঠ(?![ঀ-৿])/);
  });
});
