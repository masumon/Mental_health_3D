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
