import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PART } from '../../src/content';
import { askState } from '../../src/lesson/resolve';
import type { Lesson } from '../../src/lesson/schema';
import { choices } from '../../src/ui/choices';

const dir = 'src/content/lessons';
const finds = readdirSync(dir).flatMap((f) => {
  const l = JSON.parse(readFileSync(`${dir}/${f}`, 'utf8')) as Lesson;
  return l.scenes.flatMap((s) =>
    s.interaction?.type === 'find' ? [{ name: `${l.id} ${s.id}`, scene: s, target: s.interaction.target }] : [],
  );
});

describe('finding a part without touching the picture', () => {
  it('has such questions to check', () => expect(finds.length).toBeGreaterThan(0));
  it.each(finds)('$name offers the answer among others, each with a name', ({ scene, target }) => {
    const state = askState(scene, undefined),
      ids = choices(target, state.labels, state.parts, PART.keys());
    expect(ids).toContain(target);
    expect(ids.length).toBeGreaterThan(1);
    for (const id of ids) expect(PART.get(id)?.name).toBeTruthy();
  });
  it('does not put the answer first by itself', () => {
    expect(choices('c', [], { a: 'solid', b: 'hidden', c: 'solid', d: 'solid' } as never, ['a', 'b', 'c', 'd'])).toEqual(['a', 'c', 'd']);
  });
});
