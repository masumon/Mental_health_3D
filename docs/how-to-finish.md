# How to finish what is unfinished

One list of everything that is not done, with the steps to do it. Written for the owner and for the coding agent on the owner's PC. When something is finished, delete its row here and correct the page that describes it.

Checking what is built but never tried is a separate list: [not-tested](not-tested.md). Jobs that need a real PC or phone: [pc-and-phone-work](pc-and-phone-work.md). Which job of the PC agent takes which part of this page: section 2, 2a and 4 are [job ১০](pc-agent-work-list.md#১০-যা-এখনো-বাদ-আছে), section 3 is job ৫, section 5 job ৯খ, section 6 jobs ৩, ৪, ৬ and ৭, section 7 job ১১.

**Before starting anything:** `git pull`. All finished work is on `main`; no other branch holds anything that is needed. What a job needs on the PC: [needs](needs.md).

## 1. Topics without a story

Every planned topic is written: 62 lessons ([the table](topics/README.md)). Still without a story, on purpose, until a reader from that life has been found: Hindu, Buddhist and Christian homes, the hills, a haor, a tea garden, hijra people, Rohingya people. For one of those, or for a topic the owner adds:

1. Make a branch `story/<name>` from `main`.
2. Read its page `docs/topics/T__.md`. If it has none, write its outline first in `docs/research/topics.json`, in the shape of its neighbours, from two or more guidelines (WHO, NICE, NHS, DGHS) that you have opened, and add those to `docs/research/source-register.json`. Then `npm run specs`.
3. Follow [making-a-story](making-a-story.md) from step 1 to 6.
4. Hold it to [the owner's points and the five promises](review/five-points.md) and add its row there.
5. `npm run content`, then `npm run check -- quick`, then `npm run e2e -- <lesson id>`. Look at every new picture in `public/fallback/`.
6. Set `done` in `state.json`, `npm run specs`, `npm run sheets`, merge into `main`, push.

Some topics need more care than the rest:

- **T43 (epilepsy)**: first aid word for word from a current guideline, opened that day; a neurologist reads it before a line is recorded.
- **T47 (blackmail with pictures)**: never show the picture or how it is done; law and reporting only from an official page.
- **T48 (storm of feelings)**: no name of a personality disorder, no self-harm shown, told or hinted at.

## 2. Gaps in the stories that exist

Of the hundred weak places found by reading, ninety-nine are closed. One is left for want of a source: how it goes afterwards, in `before-marriage`. They are in [five-points](review/five-points.md#the-owners-points). To close one: change the line in `tools/content/<story>.source.mjs` (a new line between two others gets its own `id`, so that nothing else is renumbered), `npm run content`, `npm run build`, `npm run stills -- <the new ids>`, look at the pictures, delete the row.

## 2a. Small additions to stories that exist

From [gaps](research/gaps.md): a line or two, or one short scene. Whoever next touches the story adds it. **Emergencies first.** An addition needs its own source, opened that day.

| | What | Where | State |
|---|---|---|---|
| **1, emergency** | A new mother suddenly confused, sleepless, hearing or believing strange things: hospital today, not "আছর" | T08 | written: `pp-urgent` in `postpartum`. To be looked at, and read by a psychiatrist |
| **2, emergency** | An old person confused within hours or days: hospital now, often an infection or a medicine, not age | T31, T29 | written: `oa-help-4` in `old-age`; `me-doctor-5b` (why) and `me-doctor-6` (999) in `memory` |
| 3 | Child who cannot leave the mother; the school gate | T14 | in `child-fear`, scene `cf-gate` |
| 4 | Bed-wetting: never the child's fault, never punishment | T14 | in `child-fear`, scene `cf-wet` |
| 5 | The child who defies, breaks, lies: what happened to him first | T14, T27 | written: `cf-anger-3b`, `-3c` and `cf-doctor-5d` in `child-fear`; `an-help-3b`, `-3c` in `anger` |
| 6 | Sleeping pills, painkillers, tobacco, jarda; never stop sleeping pills suddenly | T19, T03, T02 | written: pills in `sleep-paralysis` (`sl-worse-4`), `after-flood`, `two-homes`, `therapies`; painkillers in `tension` (`te-belief-4`); jarda, gul, cigarettes in `tension` (`te-belief-4b`, `-4c`). A source from Dhaka is in the register now, `bd-smokeless-2016`: add it to those two lines |
| 7 | Hair pulling, skin picking, never throwing away | T25 | written, two lines: `oc-outside-5b`, `-5c` in `ocd` |
| 8 | Mood before the period | T15, T28 | written in `two-mirrors` (`kb-steps-2`, `-3`) and in `#/inside` (`cycle`) |
| 9 | Those a migrant worker leaves behind | T11, T28 | one line in `men` (`mn-abroad-3b`). A wife's own story at home is written: `wife-left-home` (T55); the one study we opened from Matlab ([West 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7440486)) found no clear difference in depression, so nothing on screen says there is one |
| 10 | Fear of going out at all | T36, T01 | written: `ph-avoid-4b` in `phobia`; `panic-attack` (`help-3`) |
| 11 | People who had to flee, Rohingya people | T21, T22 | open; someone from the community reads it first |
| 12 | Short, understandable distress after a change: "এটা রোগ না-ও হতে পারে। তবু একা থাকার দরকার নেই।" | T04, T00 | written: `lo-thoughts-6b` in `low-mood` |
| 13 | Needles and blood; skin colour; "ধাতু ক্ষয়"; a death by suicide in the family; hearing things after fever, no sleep or drugs | T36, T15, T40, T12, T23, T30 | written: `phobia`, `two-mirrors` and `food-and-body`, `marriage-health`, `grief`, `voices` (`vo-doctor-2`, `-2b`) |

## 2b. Additions not placed yet

[Additions](research/additions.md) is a longer list made for items 51 and 52: what the owner did not know to ask for. Its lines are ours, not the owner's, and most are leads whose source has not been opened. A line leaves this table when it is in the app, or dropped with the reason.

| Part | Holds it now | State |
|---|---|---|
| A1 physical causes that feel like a mental problem; A2 every feeling people name; A3 body systems; A4 the body over a life; A5 what changes on the way back; A6 honest limits | `#/inside`, `#/body`, [body guide](body-guide.md) | written, not run |
| B1 first minutes; B3 who is who and where; B4 medicines in pictures; B5 mistakes to avoid; B6 after getting better; B7 the one who cares; B8 rights | lessons `first-minutes`, `first-visit`, `when-to-go`, `therapies`, `who-helps`, `recovery` | written, not run. What is left: section 4 |
| B2 the two emergencies | stories, see 2a | written, not run |
| C1 cannot see, hear or read; C6 coming back; C7 choice before a hard scene; C8 showing it to someone; C10 under 18 | `main` | in the screens, read and not run. What is left of each: [design for everyone, 7](design-for-everyone.md#7-what-we-added-and-what-is-left-of-it) |
| C2 cheap phones, no internet; C5 privacy | `main` | offline, private, "হালকা" and "3D ছাড়া" in the settings; the welcome says aloud that nothing leaves the phone; traces can be taken away. Not measured on a phone |
| C3 regional speech, other languages | nobody | open. The text is data, one file per lesson, so a language is another set of files; each waits for a speaker of it |
| C4 different lives, faiths and places | PC agent, [work list](pc-agent-work-list.md) | part. By a word search over all 62 and the ticks in that list: no main story yet in a Hindu, Buddhist or Christian home, in the hills, a haor, a char or a tea garden, and none about a hijra person; each needs a reader from that life first |
| C9 who made it, what is checked, reporting a mistake | `main` ("পরিচিতি") | written, not run |
| D1 themes to place inside unfinished stories; D2 the seven questions; D3 the same event through two people; D4 someone who is well notices | the stories, on `main` | written, not run. Every theme of D1 was found again in a story by reading; ragging is one line only. D2 to D4 are checked story by story in [job ৬](pc-agent-work-list.md#৬-প্রতি-গল্প-একবার-করে-পালিশ) |

## 3. The body and the hormones

On `main`, not run: 31 feelings, 23 roads through the body and 20 bodily causes at `#/inside`, with four bodies from child to old age. What is left, in order: [body guide](body-guide.md), §১৫. Use: [body scene](body-scene.md). What it must end up showing: the brain, heart, lungs, gut, bones and muscles that a person can turn and touch; adrenaline, cortisol, dopamine, serotonin, oxytocin and melatonin, each with where it is made, where it goes, what one feels, and what is **not** known. Rules: never one hormone for one illness, never "chemical imbalance", never "dopamine detox"; every line has a source; say that it is a picture of an idea.

## 4. Treatment, counselling, exercises, the part others play

Written: the group `care`, seven lessons (`first-visit`, `first-minutes`, `when-to-go`, `therapies`, `practice`, `who-helps`, `recovery`), three places (`pukur`, `kotha`, `khela`), the page `#/practice`, four addresses on `#/help/doctor`. Nothing of it has been run, and no specialist has read it.

**First, on the PC, in this order:**

1. `npm ci`, `npm run content`, `npm run check`. Repair what types and tests find before anything else.
2. `npm run stills -- --missing`. The seven lessons and the tiles on the home, topic and "near" pages show empty pictures until this is done.
3. `npm run e2e -- <id>` for each of the seven, then the suites `quiet` and `access`.
4. Watch each on a phone with [its picture page](scene-look/care.md) beside you, and go through "Look here first: help and recovery" in [not-tested](not-tested.md).

**Then, what was looked for and not found.** Nothing was put in its place. Open the official page yourself, write the date, add it to `src/content/evidence.json`, and only then the line.

| Missing | Where to look | Where it goes |
|---|---|---|
| Mental health outdoors in Chattogram, Khulna, Barishal, Mymensingh; hours in Sylhet and Rangpur | Their pages do not say it (read 24 December 2026, [help in Bangladesh](research/help-in-bangladesh.md)). By phone | `places` in `src/config/emergency.json`, one entry each. If the list passes eight, let the person choose a division first in `HelpPage.tsx` |
| NIMH closing days and ticket price | The charter gives 8:30 to 14:00 but no date, days or price. By phone | `detail` of the first place; `fv-where-2`, `-3` |
| A line on licences for addiction centres | Found: 384 centres in the DNC list, `dnc-centres`. The words are in [help in Bangladesh](research/help-in-bangladesh.md) | `wh-harm` or `coming-back` |
| How often centres without a licence harm people | DNC, court or research pages | `wh-harm`, one line |
| How long an ambulance takes in Bangladesh | Searched 24 December 2026: no study, no official figure | `wg-now` stays: take the vehicle that comes first |
| A line on the law about beating or confining | Found: Penal Code 323 and 342 (`bd-penal-hurt`, `bd-penal-confine`). The words are in [help in Bangladesh](research/help-in-bangladesh.md). A lawyer reads them before release | `wh-harm`, `rc-rights` |
| Fees of the Dhaka University service, and other universities' services | Not on its page (24 December 2026). By phone | the same `places` |
| 16135 | Seen named elsewhere, never on its owner's own page | nowhere until it is |

**Then, what would make it better:**

| | What | How |
|---|---|---|
| 1 | A counsellor who is only a counsellor | `apa` plays her and also the teacher. Make a person with [making-a-story](making-a-story.md), step 3, and cast her in `kotha` |
| 2 | An imam of his own | `chacha` plays him in `wh-imam`. T37 may have one by then: use the same person |
| 3 | The outdoor of a government hospital: ticket window, bench, crowd, a volunteer | The place `outdoor` is built (24 December 2026). Left: a scene in it between `fv-where` and `fv-close` in `first-visit`. The real first visit is a queue |
| 4 | "কী বলবেন, কী বলবেন না" on the end page of every story | One small list per story in `src/content/say.json`, taken from its `beside` scene, shown by `LessonPage.tsx` |
| 5 | Practices that keep time in the pocket | `navigator.vibrate` at hold and let go in `PracticePage.tsx`, behind the same `buzz` setting as the breath |
| 6 | Practice for children | A set "ছোটদের জন্য" in `src/content/practice.json`: blow the flower, float like a leaf. Needs a source for children and a child psychologist |
| 7 | A paper to fill in: my signs, what helps, whom to ring | A page to print like `#/poster`. What is written stays on the screen, never stored |

**Rules that stay:** an exercise that can stir up distress is only shown as something done with a therapist; no medicine is named as advice, and nobody is told to begin, stop or change one; faith is never set against treatment; no lesson promises that someone gets well.

## 5. The voice

The phone's own Bengali voice speaks now. To put in recordings:

1. Get in writing: the licence covers an app that teenagers may use, the speaker agrees, it costs nothing. Until all three are there, add no voice file, not even as a sample.
2. The words must have passed the clinical review, or each change means recording again.
3. Record each line at the calm pace (about 70 words a minute, pauses counted). One file per line id.
4. Put the files in `public/voice/` and list them in `src/content/voice-pack.json`. The player takes a recording when there is one and the phone's voice when there is not. No lesson changes.

Voices made free on the PC, the four the owner chose, are job ৯খ of [the PC agent's work list](pc-agent-work-list.md#৯খ-মানুষের-মতো-কণ্ঠ-বানানো); point 1 holds for them too.

## 6. People and places that look less real than they should

The guides for it are [visual direction](visual-direction.md), [3D technology](3d-technology.md) and [the look of each scene](scene-look/README.md); the order to do it in, true child bodies first, is jobs 3, 4, 6 and 7 of [the PC agent's work list](pc-agent-work-list.md). The last section of the [quality bar](quality-bar.md) names the faults. People are made in `tools/people/people.mjs` and dressed in `tools/people`; places are in `src/stage/places`. Work on one person or one place at a time, take a picture before and after from the same `shot`, and keep to the limits under "Speed". Free sources that may be used with their licence written down in [assets-and-licences](assets-and-licences.md): Poly Haven (CC0), ambientCG (CC0), MakeHuman's own CC0 assets.

## 7. What only the owner can do

| What | How |
|---|---|
| A clinical review | [Who should look at which story](review/experts.md). Give a psychiatrist or clinical psychologist the finished app and [the review file](review/clinical-review.docx). The review file was last made for the first six lessons; make it again before giving it (`python tools/review/build.py`; the packages it needs are named at its top). Their remarks go line by line into the [clinical register](clinical-review-register.md), with their name and the date |
| GitHub Actions | It is off because the account has a billing problem. GitHub > Settings > Billing shows it. The app can be built on a PC without it |
| Release key, app id, web address, licence of the code | [setup-and-release](setup-and-release.md) |
| The final yes | After the review, in writing |
