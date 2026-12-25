import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { insideNear, resolveState } from '../../src/lesson/resolve';
import type { Lesson } from '../../src/lesson/schema';
import { regionsOf } from '../../src/ui/regions';

/** The small body on a story lights only what the story says. */
const all = readdirSync('src/content/lessons').map((f) => JSON.parse(readFileSync(`src/content/lessons/${f}`, 'utf8')) as Lesson);
const panic = all.find((l) => l.id === 'panic-attack')!;
const at = (scene: string) => regionsOf(resolveState(panic.scenes.find((s) => s.id === scene)!, 0));

it('lights the organ a picture names', () => {
  expect(at('brain')).toContain('brain');
  expect(at('heart')).toContain('heart');
});

it('lights the place a story marks on the person, and nothing in a calm picture', () => {
  const calm = resolveState(panic.scenes.find((s) => s.state.stage)!, 0);
  const still = { ...calm, view: 'person', labels: [], highlight: [], physiology: { heartRate: 70, breathRate: 12, breathDepth: 0.5, tension: 0 } };
  expect(regionsOf(still)).toEqual([]);
  expect(regionsOf({ ...still, stage: { ...calm.stage!, glow: ['hot-chest', 'lamp'] } })).toEqual(['heart', 'lungs']);
});

it('every story has a way in from its first sentence', () => {
  const shut = all.filter((l) => !insideNear(l, 0, 0));
  expect(shut.map((l) => l.id)).toEqual([]);
});

it('nearly every story has a picture that lights something', () => {
  const dark = all.filter((l) => !l.scenes.some((s) => s.segments.some((_, i) => regionsOf(resolveState(s, i)).length)));
  expect(dark.map((l) => l.id)).toEqual([]);
});
