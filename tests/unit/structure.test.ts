import { existsSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import examples from '../../src/content/examples.json';
import { SOURCE } from '../../src/content/sources';
import { P } from '../../src/ui/icons';
import { LESSONS, shapeOf } from '../../tools/story-shape.mjs';

/** Stories that do not follow the eight steps yet (docs/plan.md, ৩.৩). A name may leave this list and none may come in. */
const KNOWN = new Set(
  `adhd after-divorce after-flood after-trauma all-eyes attraction autism before-marriage bipolar body-pain breakup carer caught-between
  child-away child-bride child-fear childless children-away coming-back control-at-home epilepsy exam-bullying first-minutes first-visit
  first-year food-and-body gambling grief hurt-at-home jinn-or-fit long-illness marriage-health memory men nightmares ocd old-age one-more
  online-threat panic-attack phobia postpartum practice pregnancy quiet-child recovery shame-cycle sleep-paralysis slow-learning
  storm-inside therapies two-homes two-mirrors unreality voices when-to-go who-helps wife-left-home`.split(/\s+/),
);

const stories = LESSONS();
const words = (t: string) => t.trim().split(/\s+/).length;

describe('the shape of a story', () => {
  it('knows every story, and lets none back into the old ways', () => {
    expect(KNOWN.size).toBeLessThanOrEqual(58);
    const ids = readdirSync('src/content/lessons').map((f) => f.replace('.json', ''));
    for (const id of KNOWN) expect(ids, id).toContain(id);
  });
  it.each(stories.map((s) => [s.id, s] as const))('%s', (id, story) => {
    const { wrong } = shapeOf(story);
    if (KNOWN.has(id)) expect(wrong.length, `${id} follows every rule now: take it out of KNOWN`).toBeGreaterThan(0);
    else expect(wrong, 'node tools/story-shape.mjs shows it scene by scene').toEqual([]);
  });
});

describe('what a story is for', () => {
  it.each(stories.map((s) => [s.id, s] as const))('%s says who it is for, what it shows and one thing to do', (_, s) => {
    expect(s.audience.length).toBeGreaterThan(5);
    expect(s.objectives[0]!.length).toBeLessThanOrEqual(75);
    // The first line of the summary is what was understood, so the thing to do is another one.
    expect(s.today).toBeGreaterThan(0);
    expect(s.summary[s.today]).toBeTruthy();
  });
  it('gives no two stories the same purpose', () => {
    expect(new Set(stories.map((s) => s.objectives[0])).size).toBe(stories.length);
  });
  it('shows what the person wants in three words, while a line of the story is said', () => {
    for (const s of stories)
      if (s.want) {
        expect(words(s.want.text), s.id).toBeLessThanOrEqual(3);
        expect(s.want.icon in P, s.want.icon).toBe(true);
        expect(
          s.scenes.some((x) => x.segments.some((g) => g.id === s.want!.at)),
          s.want.at,
        ).toBe(true);
      }
  });
});

describe('the familiar thing beside the body', () => {
  const all = examples.examples as Record<string, { name: string; text: string; not: string; evidence: string[] }>;
  it.each(Object.entries(all))('%s: few words, a picture, a source for the bodily side, and where it does not fit', (id, x) => {
    expect(words(x.text)).toBeLessThanOrEqual(12);
    expect(x.not.length).toBeGreaterThan(5);
    expect(x.evidence.length && x.evidence.every((e) => SOURCE.has(e))).toBeTruthy();
    expect(existsSync(`public/icons/like-${id}.webp`)).toBe(true);
  });
  it('says the same words in every story, and never beside a warning', () => {
    for (const g of stories.flatMap((s) => s.scenes.flatMap((x) => x.segments)))
      if (g.example) {
        expect(all[g.example], g.example).toBeTruthy();
        expect(g.text, g.id).toBe(all[g.example]!.text);
        expect(g.text).not.toMatch(/৯৯৯/);
      }
  });
});
