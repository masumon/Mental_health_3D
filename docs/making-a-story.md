# Making a story

For whoever builds the next story. The format is in [content-format.md](content-format.md); this page is how to do it well.

## What a story must do

- The 3D scene is the lesson. A line says only what the picture cannot. Most lines are 4 to 12 words. 9 or 10 scenes, 3 to 4.5 minutes.
- It answers the [main focus](../AGENTS.md#the-main-focus-49) by picture: what happens inside, why, how it shows outside, how the family misreads it. And the seven questions: what set it off, what happens inside, what it feels like, what others see, how they get it wrong, what helps now, when a doctor.
- At least once the same event is seen through two people: the one who suffers, and one who does not understand yet. Someone who is well notices, and does one right thing.
- One line each, if a source holds it: how it differs in a child and an adult, what society adds to it, what waiting can lead to (never a way of self-harm).
- One person in one real Bangladeshi place, seen from inside and from outside. Before the first body scene the viewer should think "এটা তো আমার কথা".
- Scene ids start with two letters of your own (`vo-onset`, `vo-body`). Take a pair no other story has (`grep -ho '"id": "[a-z]*-onset"' src/content/lessons/*.json`): still pictures and recorded lines of all stories lie in one folder and are filed by this name, so a shared pair shows the wrong person.
- The order that works: what happens (onset), the body, the thoughts in their own words, what the brain does, how others see it, the common belief and its answer, what helps by hand, who sits beside them, when to see a doctor and why not to wait, a quieter ending.
- One physical thing in the place carries the idea, and the viewer touches it: the kettle in the courtyard, the two switches in the bedroom. It must be made of the place, not a diagram.
- At least three interactions, of different kinds, one of them a hand on the scene (`touch`).
- Speech is what people in Bangladesh say. No translated sentences, no counselling jargon, no lecture. English words only where people use them.
- Never: a cure or a promise, a diagnosis of the viewer, a method of self harm, violence on screen, blame, "মানিয়ে নিন", a composed line shown as a real person's testimony, "chemical imbalance".
- If low mood, trauma or abuse is in the story, one line opens the way for someone who does not want to live, with evidence `nhs-suicidal-thoughts`.
- Every fact is read again at its original page, then entered in `evidence.json` with what it supports and its limits. The id of a line without a fact goes in `noFact` in its `meta.json`.
- If the story has the line "আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।", give it `overlay: 'alone'`, which puts one button to the help page on the picture. A warning that ends in ৯৯৯ gets `overlay: 'emergency'`.
- A line taken out of a finished story leaves `null` in its place, and one put between two others gets its own `id`, so that no picture or recording loses its line.
- Phone numbers only from `src/config/emergency.json`, and never an hour or price that file does not give.

## The body inside

Go inside the person with `moment('nerve-rush')` from `tools/content/body.mjs`, not with your own list of organs. One name gives camera, organs, nerve or hormone, heart and breath, for any age. All names and examples: [body-scene.md](body-scene.md).

Never frame someone in very low mood together with a ceiling fan, rope, a noose-like cloth, a railing, a railway, deep water, a blade or strips of medicine ([AGENTS.md](../AGENTS.md), "Never").

## The steps

Start from the topic's page in [topics](topics/README.md). Hold the result to the [quality bar](quality-bar.md).

1. `src/stage/places/<place>.ts` only if no place fits; then one new line, just before the closing bracket, in each of `ids.ts`, `index.ts` (its import and its maker) and `sound.ts`, all in `src/stage/places/`. Never join those lists into one long line: two branches then clash, and a clash there stopped the build once. People already in the cast can play a part through `casting`. A new person goes in `WHO` and in `tools/people/people.mjs`.
2. `tools/content/<id>.source.mjs`, then `npm run content`. Read `tension.source.mjs` and `sleep-paralysis.source.mjs` first.
3. `tools/content/<id>.meta.json`: `names` (who is who, for the review file) and `noFact` (ids of lines that state no fact and so have no source).
4. `src/content/evidence.json` (add your sources at the end), `src/content/topics.json` (a ready topic carries the lesson id, `PROTOTYPE`, a `still`, and `feels`: two or three things people say when it hurts, without the name of the condition), questions for the expert at the end of `tools/review/questions.json`, one browser suite in `tests/e2e/stories/<id>.mjs` (below). Tests, stills and the review file find the story by themselves.
5. `npm run check -- quick`, then `npm run e2e -- <id>`.
6. Look at every scene, close and wide, on a phone-shaped picture too. A face cut by the frame, a hand through a table or two lines that contradict the picture is a fault.

### The browser suite

Everything it uses comes in the argument, `LITE` too (the light setting for a machine without a graphics card). Forgetting it there stops the suite before the first step.

```js
import assert from 'node:assert/strict';

export default async ({ LITE, lesson, btn, engine, until, step, clean, ready }) => {
  const p = await lesson({ id: '<id>', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  // …
};
```

A finished one to copy: `tests/e2e/stories/after-flood.mjs`.

### Let people find it

A story appears in `#/feel` and `#/topics` through its entry in `src/content/topics.json` (`feels`, `still`). Two more files, both written by hand:

- `src/content/near.json`, for whoever stands beside someone: two things one can **see**, in everyday words, never what they mean; what it is mistaken for ("ঢং নয়"); a still; evidence ids. Without it the story is only missing from `#/near`.
- `src/content/search-words.json`: what people would type, also in English and with the wrong word ("জিন" for a fit). Never for an adult topic.

A lesson marked `sensitive` also goes into `never` in `src/content/family.json`.

### Names already used

One name, one person. Taken: Rakib, Mitu, Rahima, Nabila, Sohel, Salma, Jamila, Imran, Tuli, Farhana, Oyon, Tania, Arif, Naim, Hasan, Hasina, Shahida, Mamun, Sufia, Rasel, Nuru, Nazma, Selim, Rozina, Rafiq, Tuni, Abdul Haque, Nabil, Runa, Shafiq, Rifat, Mizan, Jahangir, Kamal, Nasrin, Rehana, Tanvir, Arko, Himel, Babul, Rowshan, Hena, Rafi, Anis, Lipi, Tuhin, Munni, Shiuli, Asif, Ayan, Shaon, Tareq, Shefali, Rina, Badol, Laboni.
One name, one person. Taken: Rakib, Mitu, Rahima, Nabila, Sohel, Salma, Jamila, Imran, Tuli, Farhana, Oyon, Tania, Arif, Naim, Hasan, Hasina, Shahida, Mamun, Sufia, Rasel, Nuru, Nazma, Selim, Rozina, Rafiq, Tuni, Abdul Haque, Nabil, Runa, Shafiq, Rifat, Mizan, Jahangir, Kamal, Nasrin, Rehana, Tanvir, Arko, Himel, Babul, Rowshan, Hena, Rafi, Shefali, Rina.
One name, one person. Taken: Rakib, Mitu, Rahima, Nabila, Sohel, Salma, Jamila, Imran, Tuli, Farhana, Oyon, Tania, Arif, Naim, Hasan, Hasina, Shahida, Mamun, Sufia, Rasel, Nuru, Nazma, Selim, Rozina, Rafiq, Tuni, Abdul Haque, Nabil, Runa, Badol, Laboni, Shafiq, Rifat, Mizan, Jahangir, Kamal, Nasrin, Rehana, Tanvir, Arko, Himel, Babul, Rowshan, Hena, Rafi.

## The places

A place is `({high, u}) => {group, cast, hero, light, shots, marks, warp?, pull?, update, carry?}` (`types.ts`). Build with the kits in `kit.ts` (`box, soft, rod, ring, ball, turned, sheet, pipe, add, merge`), then one `placeMaterial(u, {grain, side, color, roughness})` for each finished group. `Matter` gives the surface: plain, plaster, wood, earth, cloth, leaf, metal, brick, floor, foliage, straw, mud. `outside.ts` has the sky, `ghor.ts` the curtain and the soft light sprite. No point lights: they are slow on phones; use a glow sprite and the place's own sun, sky and ground light.

Shots are `{target, dir, radius, tall?, fov?}`; `tall` is for phones held upright. Marks are named points for the camera's touch targets; a name beginning `hot` is drawn red. `mood` 0..1 takes colour out of the world, `pale` and `stretch` belong to unreality and panic. `carry` lets a place answer to its own touched thing.

Poses are in `poses.ts`. Lying people use `lie` and `roll`. People are always clothed.

## Limits the tests hold

Line 110 characters, thought 18 characters and 4 at once, closing card 60, ids `a-z` and `-`.
