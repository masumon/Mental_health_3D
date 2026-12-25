import near from '../content/near.json';
import search from '../content/search-words.json';
import { GROUPS, TOPICS, type Topic } from '../content';

/** Which stories are offered where. No screen and no storage in here, so that it can be tested by itself. */
export const isOpen = (t: Topic) => t.status !== 'NOT STARTED';
/** Everything a teenager may meet. Topics for adults stand only behind their own door. */
export const FOR_ALL = TOPICS.filter((t) => !t.adultOnly);
export const ADULT = TOPICS.filter((t) => t.adultOnly);
export const OPEN = FOR_ALL.filter(isOpen);
export const LATER = FOR_ALL.filter((t) => !isOpen(t));
export const FEEL = OPEN.filter((t) => t.feels?.length);

/** The body parts a story can be felt in, as said on its card. */
export const PLACE: Record<string, string> = {
  head: 'মাথায়',
  face: 'মুখে',
  neck: 'ঘাড়ে, গলায়',
  chest: 'বুকে',
  belly: 'পেটে',
  back: 'পিঠে',
  hands: 'হাতে',
  whole: 'সারা শরীরে',
};
/**
 * The places asked on both pages of feelings, with one name and one order on each: here the stories a place covers, in inside.json
 * its signs. `also` is a story felt there too, and which of its own words say so.
 */
export const SPOTS: { id: string; name: string; of: string[]; also?: Record<string, number> }[] = [
  { id: 'head', name: 'মাথা', of: ['head'] },
  { id: 'breath', name: 'শ্বাস, গলা', of: ['neck'], also: { 'panic-inside': 1 } },
  { id: 'chest', name: 'বুক', of: ['chest'] },
  { id: 'belly', name: 'পেট', of: ['belly'] },
  { id: 'shoulders', name: 'কাঁধ, হাত', of: ['hands'] },
  { id: 'whole', name: 'সারা শরীর', of: ['whole', 'back'] },
  { id: 'mind', name: 'মন', of: ['face'] },
];
/** The first of each place, then the second of each: the first cards cover the whole body. */
export const mixed = <T>(by: T[][]): T[] =>
  Array.from({ length: Math.max(0, ...by.map((of) => of.length)) }, (_, i) => by.flatMap((of) => of[i] ?? [])).flat();
/**
 * The picture that stands for a group: a face that can be seen, no words in the scene, and no two alike.
 * A group not named here shows its first story that has a picture.
 */
const FACE: Record<string, string> = {
  mind: 'in-onset-2',
  home: 'pp-lamp-2',
  mistaken: 'ep-onset-3',
  work: 'an-road-2',
  young: 'cf-torch-1',
  habit: 'om-mother-4',
  loss: 'oa-onset-2',
  care: 'wh-friend-3',
};
export const faceOf = (group: string) => FACE[group] ?? OPEN.find((t) => t.group === group && t.still)?.still;

export interface Seen {
  sees: string[];
  taken: string;
  still: string;
  evidence: string[];
}
const seen = near.stories as Record<string, Seen>;
export const seenIn = (id: string): Seen | undefined => seen[id];
export const NEAR = OPEN.filter((t) => seen[t.id]);
export const groupsOf = (list: Topic[]) => GROUPS.filter((g) => list.some((t) => t.group === g.id));

/** Letters that sound alike count as the same, because people write what they hear. */
const SAME: Record<string, string> = {
  ণ: 'ন',
  ষ: 'স',
  শ: 'স',
  'ী': 'ি',
  'ূ': 'ু',
  য: 'জ',
  ৎ: 'ত',
  ঈ: 'ই',
  ঊ: 'উ',
  'ঁ': '',
  '\u09bc': '',
  '\u200c': '',
  '\u200d': '',
};
export const fold = (text: string) =>
  [...text.normalize('NFC').toLowerCase()]
    .map((c) => SAME[c] ?? c)
    .join('')
    .replace(/[\s,.।?!-]+/g, ' ')
    .trim();
const words = search.words as Record<string, string[]>;
const haystack = (t: Topic) => fold([t.title, t.line, ...(t.feels ?? []), ...(words[t.id] ?? [])].join(' '));
/** Every word typed has to be found somewhere in the topic. Nothing typed means everything. */
export function find(text: string, list: Topic[] = FOR_ALL): Topic[] {
  const parts = fold(text).split(' ').filter(Boolean);
  return parts.length
    ? list.filter((t) => {
        const h = haystack(t);
        return parts.every((p) => h.includes(p));
      })
    : list;
}

/** Words of someone who may be in danger: people come before stories. Read after `fold`, so that spellings count as one. */
const GRAVE = /(^| )(মর(ে|ত|ব|া|ন|ি)|বাচ(ত|ব|া|ি)|আত্মহ|সেস কর|সুইসাইড|suicide)/;
export const grave = (text: string) => GRAVE.test(fold(text));
