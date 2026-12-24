import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import { BODY, TOPICS } from '../../src/content';
import { SOURCE } from '../../src/content/sources';
import type { InsideData, Problem } from '../../src/content/inside';
import within from '../../src/content/inside.json';
import list from '../../src/content/problems.json';
import { stopsOf } from '../../src/ui/frames';

const problems = (list as unknown as { problems: Problem[] }).problems;
const data = within as unknown as InsideData;

describe('each problem on the body', () => {
  it('is written from its source, and the table on GitHub is up to date', () => {
    expect(() => execFileSync('node', ['tools/content/problems.mjs', '--check'], { stdio: 'pipe' })).not.toThrow();
  });
  it('has a page for every problem people come with', () => {
    const without = TOPICS.map((t) => t.id).filter((id) => !problems.some((p) => p.id === id));
    expect(without.sort(), 'stories about help itself have no signs of their own').toEqual([
      'first-visit',
      'recovery',
      'therapies',
      'who-helps',
    ]);
  });
  it.each(problems.map((p) => [p.id, p] as const))('%s: every step is sourced, and leads in from outside', (_, p) => {
    const stops = stopsOf(p, data);
    expect(stops).toHaveLength(p.signs.length + 1);
    for (const { shots } of stops)
      for (const s of shots) {
        expect(s.evidence.length && s.evidence.every((e) => SOURCE.has(e)), `${s.key} ${s.evidence}`).toBeTruthy();
        expect(s.moment in BODY.moments, s.moment).toBe(true);
        expect(s.text.length, s.text).toBeLessThanOrEqual(90);
      }
    if (p.place) expect(p.pose, 'a way to sit').toBeTruthy();
    for (const s of stops.filter((x) => x.id !== 'start')) expect(s.shots.map((x) => x.key)).toEqual(['out', 'in', 'feel', 'doctor']);
  });
  it('never blames one chemical, and keeps the hard words out', () => {
    for (const w of ['পাগল', '—', 'ভারসাম্যহীন', 'মানিয়ে নি', 'সেরে যাবে']) expect(JSON.stringify(list)).not.toContain(w);
  });
});
