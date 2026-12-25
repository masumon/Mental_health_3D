// The living body for any story, in one word. How to use it: docs/body-scene.md.
import { readFileSync } from 'node:fs';
import { forAge, picture } from '../../src/body/picture.mjs';

const read = (name) => JSON.parse(readFileSync(new URL(`../../src/content/${name}.json`, import.meta.url), 'utf8'));
const scenes = read('body-scenes'),
  { examples } = read('examples');
// The parts of the `layers` file are hidden unless a moment names them, so a story does not have to list them.
const PARTS = read('anatomy')
  .parts.filter((p) => p.asset !== 'layers')
  .map((p) => p.id);

/** The cue that goes inside the person and shows one moment: `cue: moment('nerve-rush')`. `more` changes any of it. */
export const moment = (id, { age = 'adult', stage = {}, ...more } = {}) => ({
  ...picture(scenes, PARTS, id, age),
  ...more,
  stage: { inside: 1, thoughts: [], ...stage },
});
/** The sources that carry the moment's picture. A line that claims more needs its own. */
export const sourcesOf = (id) => {
  if (!scenes.moments[id]) throw new Error(`Unknown body moment: ${id}`);
  return [...scenes.moments[id].evidence];
};
/** Back outside to the place: everything inside is put away again. */
export const leave = (view, stage = {}, { age = 'adult', body = 'rest', ...more } = {}) => ({
  view,
  parts: Object.fromEntries(PARTS.map((p) => [p, 'hidden'])),
  highlight: [],
  labels: [],
  paths: [],
  cut: 0,
  narrow: 0,
  physiology: forAge(scenes, scenes.bodies[body], age),
  ...more,
  stage: { inside: 0, ...stage },
});
export const MOMENTS = Object.keys(scenes.moments);
/**
 * The familiar thing that stands for one organ, the same in every story: `{ id: 'te-body-6b', ...like('pot') }`.
 * It explains and proves nothing; its sources are those of the bodily side. One story uses one. src/content/examples.json.
 */
export const like = (id) => {
  const x = examples[id];
  if (!x) throw new Error(`Unknown example: ${id}`);
  return { text: x.text, ev: [...x.evidence], example: id };
};

const inside = read('inside');
const steps =
  (list, what) =>
  (id, { only, age, stage, ...more } = {}) => {
    const x = inside[list].find((s) => s.id === id);
    if (!x) throw new Error(`Unknown ${what}: ${id}`);
    const chosen = x.steps.filter((s) => !only || only.includes(s.kind));
    if (!chosen.length) throw new Error(`${what} ${id} has none of the steps ${only}`);
    return chosen.map((s) => ({ text: s.text, ev: [...s.evidence], cue: moment(s.moment, { age: age ?? x.age, stage, ...more }) }));
  };
/**
 * One feeling, step by step, ready to stand among a story's segments: `...sign('dizzy', { only: ['messenger', 'organ', 'feel'] })`.
 * Steps: off brain messenger organ feel shows passes now. A story that uses a sign with `check` says when to see a doctor as well: `doctorOf('dizzy')`.
 */
export const sign = steps('signs', 'sign');
/** One way through the body, the same way: `...journey('craving', { age: 'teen' })`. Steps can also be body and time. */
export const journey = steps('journeys', 'journey');
/** What a doctor has to look at first, and the signs that cannot wait, with their sources. */
export const doctorOf = (id) => {
  const d = inside.signs.find((s) => s.id === id)?.doctor;
  if (!d) throw new Error(`Unknown sign: ${id}`);
  return {
    first: d.first,
    alarms: d.alarms.map((a) => inside.alarms[a].text),
    ev: [...new Set([...d.evidence, ...d.alarms.flatMap((a) => inside.alarms[a].evidence)])],
  };
};
