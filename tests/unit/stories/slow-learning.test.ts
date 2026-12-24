import { describe, expect, it } from 'vitest';
import story from '../../../src/content/lessons/slow-learning.json';

const lines = (id: string) => story.scenes.find((s) => s.id === id)!.segments;

describe('a boy who learns slowly', () => {
  it('says at which age to have a child seen, and that lost skills never wait', () => {
    const said = lines('lt-small')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['কানের পরীক্ষা', 'দুই বছরেও', 'তিন বছরেও', 'যে বয়সেই হোক, দেরি নয়']) expect(said).toContain(w);
  });
  it('promises no cure, and calls it no mental illness', () => {
    const said = lines('lt-doctor')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['মানসিক রোগ নয়', 'এ কথা দিতে পারি না', 'নিজের গতিতে']) expect(said).toContain(w);
  });
  it('does not blame the mother', () => {
    const said = lines('lt-belief')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['মাকে দোষ দিয়ে লাভ নেই']) expect(said).toContain(w);
  });
  it('opens the way for a mother who does not want to live', () => {
    const said = lines('lt-mother')
      .map((g) => g.text)
      .join(' ');
    for (const w of ['একা থাকবেন না']) expect(said).toContain(w);
    expect(lines('lt-mother').some((g) => (g.cue as { overlay?: string } | undefined)?.overlay === 'alone')).toBe(true);
  });
  it('lets the viewer do it by hand', () => {
    const x = story.scenes.find((s) => s.id === 'lt-hands')!.interaction as unknown as { type: string; spots: { mark: string }[] };
    expect(x.type).toBe('touch');
    expect(x.spots.map((s) => s.mark)).toEqual(['seeds', 'clay', 'hen', 'plant']);
  });
  it('names no medicine and no other phone number', () => {
    const all = JSON.stringify(story.scenes);
    expect(all).not.toMatch(/মি\.?গ্রা|ট্যাবলেট/);
    // Not phone numbers: how many parents a study asked. Named one by one, so that any other number still fails.
    for (const n of all.match(/[০-৯]{3,}/g) ?? []) expect(['৯৯৯', '১৬২৬৩', '৯০৬']).toContain(n);
  });
});
