// The living body for any story, in one word. How to use it: docs/body-scene.md.
import { readFileSync } from 'node:fs';
import { forAge, picture } from '../../src/body/picture.mjs';

const read = (name) => JSON.parse(readFileSync(new URL(`../../src/content/${name}.json`, import.meta.url), 'utf8'));
const scenes = read('body-scenes');
const PARTS = read('anatomy').parts.map((p) => p.id);

/** The cue that goes inside the person and shows one moment: `cue: moment('nerve-rush')`. `more` changes any of it. */
export const moment = (id, { age = 'adult', stage = {}, ...more } = {}) => ({ ...picture(scenes, PARTS, id, age), ...more, stage: { inside: 1, thoughts: [], ...stage } });
/** The sources that carry the moment's picture. A line that claims more needs its own. */
export const sourcesOf = (id) => {
  if (!scenes.moments[id]) throw new Error(`Unknown body moment: ${id}`);
  return [...scenes.moments[id].evidence];
};
/** Back outside to the place: everything inside is put away again. */
export const leave = (view, stage = {}, { age = 'adult', body = 'rest', ...more } = {}) => ({
  view, parts: Object.fromEntries(PARTS.map((p) => [p, 'hidden'])), highlight: [], labels: [], paths: [], cut: 0, narrow: 0,
  physiology: forAge(scenes, scenes.bodies[body], age), ...more, stage: { inside: 0, ...stage },
});
export const MOMENTS = Object.keys(scenes.moments);
