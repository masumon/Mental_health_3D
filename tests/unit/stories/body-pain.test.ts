import { describe, expect, it } from 'vitest';
import story from '../../../src/content/lessons/body-pain.json';

const lines = (id: string) => story.scenes.find((s) => s.id === id)!.segments;
const said = (id: string) =>
  lines(id)
    .map((g) => g.text)
    .join(' ');

describe('pain with normal reports', () => {
  it('sends the body to a doctor before it speaks of the mind', () => {
    const order = story.scenes.map((s) => s.id);
    expect(order.indexOf('bp-first')).toBeLessThan(order.indexOf('bp-inside'));
    for (const w of ['কী কী খোঁজা হয়নি', 'রক্তশূন্যতা', 'থাইরয়েড', 'কীটনাশক', 'গিলতে কষ্ট', 'বুকে চাপ', '৯৯৯'])
      expect(said('bp-first')).toContain(w);
    expect(lines('bp-first').at(-1)!.cue).toMatchObject({ overlay: 'emergency' });
    expect(said('bp-child')).toContain('আগে ডাক্তার পেটটা দেখুন');
    expect(lines('bp-close').some((g) => (g.cue as { overlay?: string }).overlay === 'alone')).toBe(true);
  });
  it('never says the pain is made up', () => {
    expect(said('bp-onset')).toContain('কষ্টটা সত্যি');
    expect(said('bp-inside')).toContain('ব্যথাটা বানানো নয়');
  });
  it('turns the radio down by what is touched', () => {
    const x = story.scenes.find((s) => s.id === 'bp-turn')!.interaction as unknown as {
      type: string;
      from: { stretch: number };
      cue: { stage: { glow: string[] } };
      spots: { mark: string }[];
    };
    expect(x.type).toBe('touch');
    expect(x.from.stretch).toBe(1);
    expect(x.cue.stage.glow).toEqual(['radio']);
    expect(x.spots.map((s) => s.mark)).toEqual(['file', 'feet', 'door', 'near', 'radio']);
  });
  it('gives no other phone number', () => {
    for (const n of JSON.stringify(story.scenes).match(/[০-৯]{3,}/g) ?? []) expect(n).toBe('৯৯৯');
  });
});
