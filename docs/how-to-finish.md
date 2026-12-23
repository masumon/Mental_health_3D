# How to finish what is unfinished

One list of everything that is not done, with the steps to do it. Written for the owner and for the coding agent on the owner's PC. When something is finished, delete its row here and correct the page that describes it.

Checking what is built but never tried is a separate list: [not-tested](not-tested.md). Jobs that need a real PC or phone: [pc-and-phone-work](pc-and-phone-work.md).

**Before starting anything:** `git pull`, then `git fetch && git branch -r`. Someone may have it on a branch already.

## 1. Topics without a story

[The table of topics](topics/README.md) says which are `done`, `building` and `open`. For each that is not done:

1. If a branch `story/<name>` exists, take that branch and finish it. Otherwise make one from `main`.
2. Read its page `docs/topics/T__.md`. If it has none (T37 to T42 came later; T43 to T51 are only named, in [gaps](research/gaps.md)), write its outline first in `docs/research/topics.json`, in the shape of its neighbours, from two or more guidelines (WHO, NICE, NHS, DGHS) that you have opened, and add those to `docs/research/source-register.json`. Then `npm run specs`.
3. Follow [making-a-story](making-a-story.md) from step 1 to 6.
4. Hold it to [the owner's points and the five promises](review/five-points.md) and add its row there.
5. `npm run content && npm test && npm run build && npm run stills -- --missing && npm run e2e -- <lesson id>`. Look at every new picture in `public/fallback/`.
6. Set `done` in `state.json`, `npm run specs`, merge into `main`, push.

Two topics need more care than the rest:

- **T40 (food and body)**: no weights, calories, targets, diets, before-and-after bodies or ways of losing weight, not even as a bad example. Show the worry, the family table, the help.
- **T38 (autism)**: a way of being, not an illness to be cured. Never "স্বাভাবিক করা". Early support, a kind school, a rested parent.

## 2. Gaps in the stories that exist

[five-points](review/five-points.md) lists them by letter. To close one: change the line in `tools/content/<story>.source.mjs` (a new line between two others gets its own `id`, so that nothing else is renumbered), `npm run content`, `npm run build`, `npm run stills -- <the new ids>`, look at the pictures, delete the row.

## 3. The body and the hormones

Branch `feature/body`. Until it is merged, `#/body` answers "where does it hurt?" for panic and worry only. What it must end up showing: the brain, heart, lungs, gut, bones and muscles that a person can turn and touch; adrenaline, cortisol, dopamine, serotonin, oxytocin and melatonin, each with where it is made, where it goes, what one feels, and what is **not** known. Rules: never one hormone for one illness, never "chemical imbalance", never "dopamine detox"; every line has a source; say that it is a picture of an idea.

## 4. Treatment, counselling, exercises, the part others play

Branch `feature/care`. Until it is merged, `#/calm` has slow breathing and grounding, and `#/help` has the helplines and when to see a doctor. What it must end up showing in 3D: what happens in a first visit, what talking therapy is (CBT, exposure with a therapist, family sessions), what medicine can and cannot do, exercises a person may do alone, and what the family, the doctor and society each do. Rules: an exercise that can stir up distress is only shown as something done with a therapist; no medicine is named as advice.

## 5. The voice

The phone's own Bengali voice speaks now. To put in recordings:

1. Get in writing: the licence covers an app that teenagers may use, the speaker agrees, it costs nothing. Until all three are there, add no voice file, not even as a sample.
2. The words must have passed the clinical review, or each change means recording again.
3. Record each line at the calm pace (about 70 words a minute, pauses counted). One file per line id.
4. Put the files in `public/voice/` and list them in `src/content/voice-pack.json`. The player takes a recording when there is one and the phone's voice when there is not. No lesson changes.

## 6. People and places that look less real than they should

The last section of the [quality bar](quality-bar.md) names the faults. People are made in `tools/people/people.mjs` and dressed in `tools/people`; places are in `src/stage/places`. Work on one person or one place at a time, take a picture before and after from the same `shot`, and keep to the limits under "Speed". Free sources that may be used with their licence written down in [assets-and-licences](assets-and-licences.md): Poly Haven (CC0), ambientCG (CC0), MakeHuman's own CC0 assets.

## 7. What only the owner can do

| What | How |
|---|---|
| A clinical review | Give a psychiatrist or clinical psychologist the finished app and [the review file](review/clinical-review.docx). Their remarks go line by line into the [clinical register](clinical-review-register.md), with their name and the date |
| GitHub Actions | It is off because the account has a billing problem. GitHub > Settings > Billing shows it. The app can be built on a PC without it |
| Release key, app id, web address, licence of the code | [setup-and-release](setup-and-release.md) |
| The final yes | After the review, in writing |
