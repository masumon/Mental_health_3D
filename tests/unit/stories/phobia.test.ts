import { describe, expect, it } from 'vitest';
import story from '../../../src/content/lessons/phobia.json';

const lines = (id: string) => story.scenes.find((s) => s.id === id)!.segments;
const said = (id: string) =>
  lines(id)
    .map((g) => g.text)
    .join(' ');

describe('the strong fear of one thing', () => {
  it('never calls a real danger a fear', () => {
    expect(lines('ph-body').at(-1)!.cue).toMatchObject({ overlay: 'emergency' });
    expect(said('ph-body')).toContain('শুধু ভয় ভাববেন না');
    const x = story.scenes.find((s) => s.id === 'ph-avoid')!.interaction as unknown as { options: { reply: string; evidence: string[] }[] };
    expect(x.options[0]!.reply).toContain('সাবান-পানিতে');
    expect(x.options[0]!.evidence).toContain('who-rabies');
  });
  it('answers force with her own pace', () => {
    expect(said('ph-mock')).toContain('জোর করলে বা চমকে দিলে ভয় আরও বাড়তে পারে');
    expect(said('ph-beside')).toContain('আপনি যখন চান, তখন');
    const say = story.scenes.find((s) => s.id === 'ph-beside')!.interaction as unknown as { options: { text: string; fits: boolean }[] };
    expect(say.options.find((o) => o.text.includes('টেনে তুলছি'))!.fits).toBe(false);
  });
  it('says that a way to hold the blood pressure exists, and leaves the teaching to a trained person', () => {
    expect(said('ph-needle')).toContain('প্রশিক্ষিত কেউ');
    expect(said('ph-needle')).not.toMatch(/সেকেন্ড|পাঁচবার/);
  });
  it('gives the lift its size back, one small step after another', () => {
    const x = story.scenes.find((s) => s.id === 'ph-ladder')!.interaction as unknown as {
      type: string;
      note: string;
      from: { stretch: number };
      spots: { mark: string }[];
    };
    expect(x.type).toBe('touch');
    expect(x.note).toContain('একা নয়');
    expect(x.from.stretch).toBe(1);
    expect(x.spots.map((s) => s.mark)).toEqual(['car', 'button', 'sill', 'f-1', 'f-9']);
  });
  it('gives no other phone number', () => {
    for (const n of JSON.stringify(story.scenes).match(/[০-৯]{3,}/g) ?? []) expect(n).toBe('৯৯৯');
  });
});
