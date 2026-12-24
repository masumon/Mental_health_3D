import type { ShapeId } from '../body/picture.mjs';
import type { PlaceId, Who } from '../stage/places/ids';
import type { Casting } from '../stage/places/types';

/**
 * Whose body a story goes into: the main person of the place, as `tools/people/people.mjs` builds them. A grown man is the
 * plain model and has no line. tests/unit/outline.test.ts holds both lists against the people and the places themselves.
 */
const WHO: Record<ShapeId, readonly Who[]> = {
  woman: [
    'mitu',
    'khala',
    'rahima',
    'shiuli',
    'nabila',
    'tithi',
    'moyna',
    'dadi',
    'tuli',
    'jamila',
    'tania',
    'salma',
    'shashuri',
    'laboni',
    'daktar',
    'tunirma',
    'sajeda',
    'kajol',
    'keya',
    'asma',
    'bilkis',
  ],
  expecting: ['nazma'],
  girl: ['meem', 'nusrat', 'jui', 'moni', 'shefali', 'parul', 'mim'],
  teen: ['raju', 'arko', 'shihab', 'nayeem', 'labib', 'himel', 'sajib'],
  child: ['tuni', 'tutul', 'roton', 'chotoroton', 'jhumur', 'toya', 'samir', 'yusuf', 'titli', 'jhuma', 'shanto', 'pakhi'],
};
/** The same for a place where the story gives the part to nobody else. */
const LIVES: Record<ShapeId, readonly PlaceId[]> = {
  woman: [
    'stall',
    'chamber',
    'bus',
    'uthan',
    'raat',
    'aal',
    'campus',
    'shopno',
    'khat',
    'khata',
    'kone',
    'bhara',
    'baranda',
    'nishi',
    'akika',
    'sanjh',
    'ranna',
    'bikel',
    'boighor',
    'badh',
    'atur',
    'bhor',
    'heshel',
    'nishut',
    'sondhya',
    'pukur',
    'karkhana',
    'kash',
    'gada',
    'chup',
    'korridor',
    'poth',
    'lift',
    'cabin',
    'biye',
    'janala',
    'adha',
    'sebaghor',
    'sebaraat',
    'ward',
    'duighor',
    'dialysis',
    'dughori',
    'nirjhum',
    'bosti',
    'flat',
  ],
  expecting: ['brishti', 'sokal'],
  girl: ['khela', 'chula', 'maaghor', 'shreni', 'thala', 'meje', 'klas', 'bichana'],
  teen: ['porar', 'maath', 'tiffin', 'ayna', 'nouka'],
  child: ['tuni', 'chorki', 'hostel', 'matirghor', 'bencho', 'golpoghor', 'iskul', 'chador'],
};
const turned = <T extends string>(l: Record<ShapeId, readonly T[]>) =>
  new Map(Object.entries(l).flatMap(([shape, ids]) => ids.map((id) => [id, shape as ShapeId] as const)));
const byWho = turned(WHO),
  byPlace = turned(LIVES);

/** The outline for the person seen in this place; nothing for a grown man. */
export function outlineOf(place: PlaceId | undefined, casting?: Partial<Record<PlaceId, Casting>>): ShapeId | undefined {
  const who = place && casting?.[place]?.hero;
  return who ? byWho.get(who) : place && byPlace.get(place);
}
