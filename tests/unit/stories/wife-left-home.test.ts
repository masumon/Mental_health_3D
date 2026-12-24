import { describe, expect, it } from 'vitest';
import raw from '../../../src/content/lessons/wife-left-home.json';
import { lessonSchema } from '../../../src/lesson/schema';

const story = lessonSchema.parse(raw);

type Ask = { interaction?: { type: string; options?: { text: string; fits?: boolean }[]; spots?: { mark: string }[] } };
const lines = story.scenes.flatMap((s) => s.segments),
  said = lines.map((g) => g.text).join(' '),
  all = JSON.stringify(story);
const scene = (id: string) => story.scenes.find((s) => s.id === id)!;

describe('two clocks', () => {
  it('answers what the neighbours say with a source, and lays no fault on her', () => {
    const at = lines.findIndex((g) => g.text.includes('কষ্ট কিসের'));
    expect(at).toBeGreaterThan(0);
    expect(lines[at + 1]).toMatchObject({ evidence: ['rmmru-2020'] });
    expect(
      scene('wl-windows')
        .segments.map((g) => g.text)
        .join(' '),
    ).toContain('বাজারে যাওয়া দোষ নয়');
  });
  it('never says that every wife left at home breaks down', () => {
    expect(said).toContain('অনেকে দিনে দিনে শক্তও হন');
    expect(said).not.toMatch(/সব প্রবাসীর স্ত্রী|প্রত্যেক প্রবাসীর/);
  });
  it('shows the same night from his side, and offers no questioning or watching as an answer', () => {
    expect(JSON.stringify(scene('wl-his').state.stage)).toContain('bidesh');
    const say = (scene('wl-his') as Ask).interaction?.options ?? [];
    expect(say.filter((o) => o.fits).length).toBeGreaterThan(0);
    expect(say.filter((o) => o.fits === false).length).toBeGreaterThan(0);
    expect(say.find((o) => o.text.includes('রোজ একটা সময়'))).toMatchObject({ fits: true });
  });
  it('has four things to touch, and each of them is a thing she can do', () => {
    expect(((scene('wl-steps') as Ask).interaction?.spots ?? []).map((s) => s.mark).sort()).toEqual(['clock', 'khata', 'mora', 'pakha']);
  });
  it('sends headache and tiredness to a doctor first, names abuse, and leaves nobody alone', () => {
    expect(scene('wl-help').segments[0]!.text).toContain('আগে শরীরটা দেখি');
    expect(said).toContain('১০৯');
    expect(said).toContain('৯৯৯');
    const over = lines.map((g) => (g as { cue?: { overlay?: string } }).cue?.overlay);
    expect(over).toContain('alone');
    expect(over).toContain('emergency');
  });
  it('promises no cure and calls nobody mad', () => {
    expect(all).not.toMatch(/সেরে যাবে|পাগল/);
  });
});
