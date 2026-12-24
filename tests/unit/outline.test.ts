import { expect, it, vi } from 'vitest';
import { shapeOf } from '../../src/body/picture.mjs';
import { BORROWED } from '../../src/stage/young';
import { outlineOf } from '../../src/ui/outline';
// @ts-expect-error a plain script without types
import { PEOPLE as BUILT } from '../../tools/people/people.mjs';
import { WHO, type PlaceId, type Who } from '../../src/stage/places/ids';

/** Inside a person, the drawn body is that person's: a girl never has a man's outline around her heart. */
interface Spec {
  sex: 'male' | 'female';
  tall?: number;
  age: { child?: number };
  shape?: object;
}
const PEOPLE = BUILT as Record<string, Spec>;
const really = (who: Who) => {
  const p = PEOPLE[BORROWED[who]?.from ?? who]!;
  if (p.shape && 'stomach-pregnant-incr' in p.shape) return 'expecting';
  return shapeOf((p.tall ?? 9) < 1.45 ? 'child' : (p.age.child ?? 0) > 0.5 ? 'teen' : 'adult', p.sex === 'female' ? 'woman' : 'man');
};

it('every person has the outline they were built with', () => {
  for (const who of WHO) expect(outlineOf('uthan', { uthan: { hero: who } }), who).toBe(really(who));
});

it('every place has the outline of the one who lives there', async () => {
  const pen: object = new Proxy(
    {},
    {
      get: (_, k) =>
        k === 'measureText'
          ? () => ({ width: 10 })
          : k === 'getImageData' || k === 'createImageData'
            ? (_a: number, _b: number, w = 1, h = 1) => ({ data: new Uint8ClampedArray(4 * Math.max(1, w * h)), width: w, height: h })
            : String(k).startsWith('create')
              ? () => ({ addColorStop: () => undefined })
              : () => undefined,
      set: () => true,
    },
  );
  vi.stubGlobal('window', globalThis);
  vi.stubGlobal('document', {
    createElement: () => ({ width: 1, height: 1, style: {}, getContext: () => pen }),
    fonts: { load: async () => [], ready: Promise.resolve() },
  });
  const { PLACES } = await import('../../src/stage/places'),
    { placeUniforms } = await import('../../src/stage/kit');
  const wrong: string[] = [];
  for (const [id, make] of Object.entries(PLACES)) {
    const place = make({ high: false, u: placeUniforms() }),
      who = place.cast.find((c) => c.id === place.hero)!.who;
    if (outlineOf(id as PlaceId) !== really(who)) wrong.push(`${id}: ${really(who) ?? 'no line, a grown man'}`);
  }
  expect(wrong, 'put these into LIVES in src/ui/outline.ts').toEqual([]);
  vi.unstubAllGlobals();
}, 60_000);
