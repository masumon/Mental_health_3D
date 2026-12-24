import { describe, expect, it } from 'vitest';
import raw from '../../../src/content/lessons/two-mirrors.json';
import { lessonSchema } from '../../../src/lesson/schema';

const story = lessonSchema.parse(raw);

type Ask = { interaction?: { type: string; options?: { text: string; fits?: boolean }[]; spots?: { mark: string }[] } };
const lines = story.scenes.flatMap((s) => s.segments),
  said = lines.map((g) => g.text).join(' '),
  all = JSON.stringify(story);
const scene = (id: string) => story.scenes.find((s) => s.id === id)!;

describe('two mirrors', () => {
  it('answers the belief about periods with the mother and with a source', () => {
    const at = lines.findIndex((g) => g.text.includes('অপবিত্র'));
    expect(at).toBeGreaterThan(0);
    expect(lines[at + 1]!.text).toContain('আমারও এমন হয়েছিল');
    expect(lines[at + 2]).toMatchObject({ evidence: ['unicef-bd-periods-2022'] });
  });
  it('lays the fault for the harassment on the one who does it, shows no touch, and does not repeat the words', () => {
    const road = scene('kb-road')
      .segments.map((g) => g.text)
      .join(' ');
    expect(road).toContain('দোষ যে করে, তার');
    expect(road).not.toMatch(/ছুঁ|ছোঁ/);
    expect(road).toContain('একজনকে বলো');
    expect(JSON.stringify(scene('kb-road').state.stage)).toContain('near');
  });
  it('never offers a remark about weight or silence as help', () => {
    const say = story.scenes.map((s) => (s as Ask).interaction).flatMap((a) => (a?.type === 'say' ? (a.options ?? []) : []));
    expect(say.find((o) => o.text.includes('মোটা'))).toMatchObject({ fits: false });
    expect(say.find((o) => o.text.includes('মুখে আনতে নেই'))).toMatchObject({ fits: false });
    expect(say.filter((o) => o.fits).length).toBe(2);
  });
  it('gives the child a number and a person, and leaves nobody alone', () => {
    expect(said).toContain('১০৯৮');
    expect(said).toContain('তোমার দোষ নয়');
    const over = lines.map((g) => (g as { cue?: { overlay?: string } }).cue?.overlay);
    expect(over).toContain('alone');
    expect(over).toContain('emergency');
  });
  it('shows a body only as the line drawing, and promises no cure', () => {
    expect(all).toContain('"grow"');
    expect(all).not.toMatch(/সেরে যাবে|পাগল/);
  });
});
