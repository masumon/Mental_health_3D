import { describe, expect, it } from 'vitest';
import lesson from '../../../src/content/lessons/before-marriage.json';

const asked = lesson.scenes.find((s) => s.id === 'bm-asked')!;
const said = asked.segments.map((g) => g.text).join(' ');

describe('asked the same thing at every wedding', () => {
  it('is told of a man and of a woman', () => {
    expect(said).toContain('মাসুদ');
    expect(said).toContain('আমাকেও');
    expect(said).toContain('ছেলে বলে কেউ ভাবে না');
  });
  it('gives no figure, since no good study was found', () => {
    expect(said).not.toMatch(/[০-৯0-9]|শতাংশ|গবেষণা/);
  });
  it('calls being unmarried neither a fault nor an illness, and shows two kinder things to say', () => {
    expect(said).toContain('কোনো দোষ নয়, কোনো অসুখও নয়');
    const ask = asked.interaction as unknown as { options: { fits: boolean }[] };
    expect(ask.options.filter((o) => o.fits)).toHaveLength(2);
  });
});
