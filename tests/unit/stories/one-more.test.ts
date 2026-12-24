import { describe, expect, it } from 'vitest';
import raw from '../../../src/content/lessons/one-more.json';
import { lessonSchema } from '../../../src/lesson/schema';

const story = lessonSchema.parse(raw);

type Ask = { interaction?: { type: string; options?: { text: string; fits?: boolean }[]; spots?: { mark: string }[] } };
const lines = story.scenes.flatMap((s) => s.segments),
  said = lines.map((g) => g.text).join(' '),
  all = JSON.stringify(story);
const asks = story.scenes.map((s) => (s as Ask).interaction);

describe('one more, then sleep', () => {
  it('does not call every player an addict, and blames neither the boy nor the game', () => {
    expect(said).toContain('অল্প কজনেরই');
    expect(said).toContain('খেলা দোষের নয়');
    const lazy = lines.findIndex((g) => g.text.includes('অলস'));
    expect(lines[lazy + 1]!.text).toContain('দরজাগুলো দেখেন না');
  });
  it('never offers breaking or taking the phone as help', () => {
    const say = asks.flatMap((a) => (a?.type === 'say' ? (a.options ?? []) : []));
    expect(say.find((o) => o.text.includes('ভেঙে ফেলব'))).toMatchObject({ fits: false });
    expect(say.filter((o) => o.fits).length).toBe(2);
  });
  it('sends the frightened child to a person and a number, and leaves nobody alone', () => {
    const line = lines.find((g) => g.text.includes('১০৯৮'))!;
    expect(line.text).toContain('দোষ তোমার নয়');
    expect(line.evidence).toContain('bd-1098');
    const over = lines.map((g) => (g as { cue?: { overlay?: string } }).cue?.overlay);
    expect(over).toContain('alone');
    expect(over).toContain('emergency');
  });
  it('names no real game', () => {
    expect(all).not.toMatch(/free ?fire|pubg|ফ্রি ?ফায়ার|পাবজি|roblox|minecraft/i);
  });
});
