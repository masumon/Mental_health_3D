# The living body, for every story

One 3D body that any story, page or test can call by name. A name is a **moment**: "adrenaline", "breath-fast", "settled". The moment sets the camera, which organs are clear and which are glass, what glows, which nerve or hormone runs, and how heart, breath and tension go. No story builds its own body scene.

Status: written, never run. Clinical review: REVIEW REQUIRED. What to look at first is at the end.

## In a story

```js
import { moment, sourcesOf, leave } from './body.mjs';

segments: [
  { text: 'স্নায়ুর ডাক পৌঁছাল প্রায় সঙ্গে সঙ্গে।', ev: sourcesOf('nerve-rush'), cue: moment('nerve-rush') },
  { text: 'হৃৎপিণ্ড জোরে চলে।', ev: sourcesOf('heart-race'), cue: moment('heart-race', { age: 'teen' }) },
  { text: 'আস্তে শ্বাস ছাড়ে।', ev: sourcesOf('slow-breath'), cue: moment('slow-breath', { ease: 14 }) },
  { text: 'উঠানে ফিরে আসে।', cue: leave('wide', { light: 0.6 }) },
]
```

- `moment(name, {age, stage, ...})`: `age` is `child`, `teen`, `adult` or `older`. `stage` is added to the story's stage. Anything else (`ease`, `labels`, `overlay`, `view`) replaces the moment's own.
- `sourcesOf(name)`: the sources of the picture. A line that claims more than the picture needs its own source.
- `leave(view, stage)`: back out to the place, with every organ put away. `back` from `shared.mjs` puts them away too; `leave` also sets the calm body of the right age.
- `labels: []` keeps the picture clean when the line already names the organ.

## In the app

```ts
import { moment } from '../content';
const picture = moment('belly-knot', 'child'); // the same picture, as state for SceneView
```

## The moments

| To show | Moments |
|---|---|
| A thought becomes a feeling | `a-thought` `alarm-brain` `nerve-rush` `adrenaline` `slow-hormones` `cortisol` |
| What each organ does | `heart-race` `breath-fast` `belly-knot` `muscles-tight` `shaking` `throat-tight` `head-tight` |
| What it feels like | `light-head` `hands-tingle` `thinking-dims` `body-watched` `fear-loop` `far-away` `on-guard` |
| Anger, low days, wanting | `anger-rises` `low-energy` `little-pull` `pull` `fond` |
| Memory, night, dreams | `memory-rings` `asleep` `dreaming` `night-pool` `wide-awake` |
| Pain | `pain-comes` `pain-loud` `pain-eases` |
| How it settles again | `slow-breath` `vagus-heart` `second-look` `own-brake` `gut-wakes` `leaning-close` `settled` |
| The still body | `at-rest` |

For attraction and craving use `fond`, `pull`, `cortisol` and `second-look`. Dopamine is drawn as wanting, not as pleasure, and nothing says that love is a hormone.

## A feeling, a road, a doctor

`src/content/inside.json` holds 46 feelings (`sign`), 23 roads through the body (`journey`: worry, being judged, low mood, craving, attraction, a memory, a dream, settling, the stages of life, the way back) and 20 physical causes. Every step names a moment above and its sources. The app shows them at `#/inside` (all feelings by place) and `#/body/<id>` (one, step by step). A story uses the same steps:

```js
import { sign, journey, doctorOf } from './body.mjs';

segments: [
  ...sign('dizzy', { only: ['messenger', 'organ', 'feel'], age: 'teen' }),
  ...journey('craving'),
]
const { first, alarms, ev } = doctorOf('chest-tight'); // what goes to a doctor first, and what is an emergency
```

- Step kinds: `off` what set it off, `brain`, `messenger`, `organ`, `feel`, `shows` what others see, `passes`, `now` what to do, `body` a physical cause, `time`.
- A sign with `check: true` (chest, breath, numbness and the like) shows the alarm signs and 999 before any explanation. Never change that order.
- To add a feeling, copy the nearest one in `inside.json`. Fill `sure` and `unsure`, `family` and `doctor`, and give each step its `evidence`. Then `npm run content && npm test`.
- Still pictures: `npm run stills -- --missing` also draws `bs-<moment>`. Once they exist, point `stills` in `inside.json` at them.

What is known, what is disputed and what to build next: [the body guide](body-guide.md).

## One problem on one body: `#/body/of-<lesson>`

58 of the 62 stories have a page of their own in "শরীর": the story's own person, in the story's own room. It opens on the first sign as others see it, goes in **through the same spot**, says what the mind feels, and gives the doctor's part. Then the head (brain, then nerves and hormones), then the other signs. If one of its signs can be a physical emergency, the danger signs and ৯৯৯ come before anything else.

- **What belongs to which problem:** `tools/content/problems.mjs`, one row a problem, every sign with its source. `node tools/content/problems.mjs` writes `src/content/problems.json` (what the page reads) and [body-coverage](body-coverage.md) (the table). A test fails when they are out of date.
- **Where the camera stands:** `around()` in `src/ui/frames.ts` works it out from the room's own `face` picture. If a pose holds the head elsewhere, give that row `head: [sideways, up]` in metres.
- **To add a sign to a problem:** write the sign in `inside.json` if it is new, then its id and source in the row. Nothing else.

## Where it lives

| File | What is in it |
|---|---|
| `src/content/body-scenes.json` | looks, bodies (heart, breath, tension), moments, ages, messengers. Change pictures here. |
| `src/body/picture.mjs` | turns a name into a full picture. The app and the story tools both use it, so they cannot differ. |
| `tools/content/body.mjs` | the helpers above |
| `src/content/inside.json` | the feelings, roads and physical causes |
| `src/ui/InsidePage.tsx`, `InsideList.tsx`, `frames.ts` | the two pages that show them |
| `src/content/scenes.json` | camera views and the paths of nerves and hormones |
| `src/content/anatomy.json` | every part: name, colour, surface, movement, source |
| `src/engine/shape.ts` | other bodies out of one: `wear()`, `warp()` |
| `src/engine/forms.ts` | the thyroid, and the many-times-enlarged views: inside a blood vessel, a cut slice of skin, two nerve cells and the gap |
| `tools/assets/reference.mjs` | the organs BodyParts3D lacks (lungs, womb and ovaries), set into its chest and pelvis; the pupils; the neck arteries joined |
| `src/engine/material.ts` | tissue and movement: 9 is the filling lung, 10 the squeezing bowel, 11 flowing blood, 12 messengers crossing the gap, 13 a swelling drop of sweat, 14 a hair that stands up, 15 a filling bladder; surface 5 is spongy lung; `wet` in `anatomy.json` is how moist a part shines |

A new moment: copy the nearest one in `body-scenes.json`, change it, write in `simple` what the picture simplifies, give sources that are in `evidence.json`. The tests check the rest.

## Real organs and drawn ones

The engine uses a mesh from the model file whenever it finds a node with the part's id, and draws the form only when it does not. Real since 2026-12-24: lungs with five lobes, bowel, striatum, arm and hand bones, eyes, nose, voice box, bladder, womb and ovaries, pelvis, the core of the adrenal. Drawn in code: the thyroid (no free mesh with a licence we can use) and the enlarged views, which exist nowhere at that size.

- **Enlarged parts** (group `small`: blood, skin, nerve gap) sit inside the chest at a size no body has, so they are off every page but the two inside pages: `useEnlarged()` in `useInside.ts`. A page of your own that shows such a moment must call it too.
- **Building the models:** `node tools/assets/build-assets.mjs <atlas folder> <HuBMAP folder> body`. The lungs are eased into the ribs by a smoothed wall made from the rib cage itself, so they never cut through it.
- Each model file stays under 1 MB; a test holds that. `body.glb` has 5 KB left: give a new organ a `ratio` before you add it.

## Other bodies

One set of organs, six outlines. `shapes` in `body-scenes.json` holds the child, teenager, girl, woman and pregnant woman; a man is the plain model. A shape is at most eight slices, `[height, wide, deep, tall]` against the man's body, and at most two soft rises of the skin on the front. `src/engine/shape.ts` bends all of space by them, the same sum on the graphics card and in code, so skin, organs, nerve routes, labels and the camera (`viewOf(view, shape)`) move together.

- **Who wears what:** in "শরীর" the age buttons and "নারী" (`useBody()` in `useInside.ts`); a sign or road may set `"body": "woman"` in `inside.json`; the page of a problem takes it from its own person, or from `body:` in its row in `problems.mjs`.
- **Not drawn:** the womb and child of a pregnancy (the picture says so); any chest outline on a child or teenager, on purpose.
- **In the stories:** `src/ui/outline.ts` says whose body a place shows; the engine asks for it before every picture (`onPlace`), so the app and the stills agree. A new person or place that is not a grown man gets one word there; `tests/unit/outline.test.ts` says which. A finger finds the organs where this body holds them (`hit()`).

## Never run: look here first

1. `npx tsc --noEmit -p . && npm test`. `src/body/picture.d.mts` gives the types of `picture.mjs`.
2. Body page, moment `at-rest`: do the lungs sit inside the ribs, on the diaphragm, without cutting the heart? Shape and place are in `lungs()` in `tools/assets/reference.mjs`. (Looked at in the cloud, both qualities, 2026-12-24: yes; a small piece of the lung artery shows through the left lung.)
3. `breath-fast` and `slow-breath`: lungs and diaphragm must move together. The amounts are under `MOTION == 9` in `material.ts`.
4. `belly-knot`: the bowel must stay behind the skin. `shaking` and `hands-tingle`: the arm bones must stay inside the arms, and the two hand nerves on them.
5. A cheap phone: `body` is the heaviest look. If it drops frames, take `bowel` and `arm-bones` out of its `ghost` list.

**In a story, not these four:** `blood-flow`, `dry-skin`, `nerve-gap` and `night-pool` are drawn as small scenes of their own (`PART_VIEWS` in `src/content/index.ts`). Beside a person in a place the camera misses them: `blood-flow` came out empty in `tension` on 25 December 2026. The other three were not tried there.
