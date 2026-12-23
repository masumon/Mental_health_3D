# Requirements and their state

Everything the owner has asked for, in one list. Update the state in the same change that alters it. The original brief is [here](brief/master-instruction-bn.md), in Bengali; where this list is newer or stricter, this list wins.

**done** = built and checked here. **part** = begun. **open** = not begun. **owner** = waits for the owner. "Done" never means clinically reviewed.

## The owner's own words (43)

*Said on 23 December 2026. This comes before every summary below it. Read 42 together with it.*

> "মূল উদ্দেশ্য এই ধরনের মানুষকে বুঝানো। … লেখা কম, বাস্তব 3D … যাতে মানুষ বুঝতে পারে কেন হয়, কীভাবে হয়, কোনটির জন্য কী দায়ী, কী মনে হয়, পরিবেশ কী রকম ফিল হয়, বাস্তবতা-অবাস্তবতা, কষ্ট, মানুষের উপহাস, সঠিক চিকিৎসা … 3D জীবন্ত গল্প … একদম বৈজ্ঞানিক এবং সাইকোলজিক্যালভাবে।"

(Spelling tidied, "…" where words were left out.) What it asks for:

| # | Asked | Where it is answered |
|---|---|---|
| 43.1 | Every mental health problem people have now; usable by anyone | [topics](topics/README.md), T34 to T42 added for it |
| 43.2 | 3D like real events, few words | every story, [quality bar](quality-bar.md) |
| 43.3 | For each problem: why, how, what is to blame, what it feels like, the surroundings, real and unreal, the pain, the mockery, behaviour, thoughts, bodily signs, right treatment | every story, checked in [the owner's points](review/five-points.md#the-owners-points) |
| 43.4 | The part of the family, the doctor and society; addiction; that it can end in death, told safely and without any method | every story; T17 to T20; `#/help/alone` |
| 43.5 | The human body in 3D: brain, bones, heart; which thought does what, which hormone works where | `#/body`, branch `feature/body` |
| 43.6 | How it differs in adults and children, how people recover, when a doctor, when an emergency | every story, T14 to T17, T38, T39 |
| 43.7 | Counselling, therapy, methods, techniques, breathing | `#/calm`, branch `feature/care` |
| 43.8 | Research in forums, articles, blogs, stories and medicine, for Bangladesh | [research](research/README.md), [what was missing](research/gaps.md) |
| 43.9 | World class, something not made before | [quality bar](quality-bar.md) |
| 43.10 | All code finished and pushed; for whatever is not, written steps to finish it | [how to finish](how-to-finish.md) |
| 43.11 | The agents think as the product's owner and share out the work. Money, accounts, terms and public release stay with the owner | [AGENTS.md](../AGENTS.md) |

## Added after it (44 to 47)

| # | Asked | State | Where it is answered |
|---|---|---|---|
| 44 | Write code only; run nothing here. The owner runs, tests and fixes on their own PC. Fast, a clear structure, results of the research turned into code, and nothing said so far left out | done, and kept to | `npm run check`, [not-tested](not-tested.md), [architecture](architecture.md), this list |
| 45 | Men's unspoken distress, as real stories: earning yet hurt at home by a wife, family politics, saving one and hurting another, unable to decide for himself, humiliation, short temper, "he changed after marriage"; what he can do, and how his wife, mother, father, brothers and sisters can understand him | open | T41 (branch `story/caught-between`), T42 (branch `story/men-abuse`); work, debt, going abroad and new fatherhood in T11, temper in T27 |
| 46 | It is also for people who have no problem themselves: to understand, to notice someone near them, and to know the way out | part | rule 10 in [AGENTS.md](../AGENTS.md), checked in [the owner's points](review/five-points.md#the-owners-points) |
| 47 | Separate instruction pages, so that the agent on the owner's PC knows the vision, how the finished app must look, and how to draw the right pictures and 3D; the design (UI, UX, accessibility, colour, type, shape) for everyone: not technical, unable to read, educated, child, middle-aged, old | part | branch `docs/vision-and-look` (vision, final result, visual direction, look of each scene, ordered work list) and branch `design/ui-ux` (design and accessibility guide) |

## Goal (42)

*This is an agent's summary of what the owner has said. The owner has seen it and has not yet confirmed it; their word replaces it.*

**Nobody should suffer quietly and alone.** For someone in distress the app does five things, in this order:

1. **Lets them in** by what they feel ("বুক ধড়ফড়", "ঘুম আসে না"), without knowing any illness by name.
2. **Calms first.** If it hurts right now: one touch, a soft voice, slow breath, before any story.
3. **Lets them see themselves**: someone like them in 3D, then inside the body and the brain.
4. **Lets them understand**: I am not mad, I am not alone, there is help. Never "you will be cured".
5. **Shows the way**: what to do now, what to show the family, when and where to get help. Beliefs about jinn, evil eye and "madness" are answered without belittling faith.

Every story is held to these five: [how the finished ones do, and what is missing](review/five-points.md).

## Core

| # | Wanted | State | Where, or what is missing |
|---|---|---|---|
| 0 | 3D is the teacher; people understand by watching; as little text as possible; the inside and the outside both shown | done for 6 stories | holds for every new one |
| 1 | Built new, as a website and an APK from one codebase | done | never run on a real phone |
| 2 | Natural Bangladeshi voice, woman and man, that calms | part | phone's own voice now; places for recordings are ready |
| 3 | Bengali type, colours and layout that feel comfortable | done | [design system](design-system.md) |
| 4 | A living 3D world, as if it happens before your eyes | part | see 31 |
| 5 | Light, colour, sound, pace, text size and motion can be changed | done | settings page |
| 6 | Never boring | part | short scenes and things to touch; not tried with real people |
| 7 | Soothing sounds, optional headphone tone | done | tone is off, labelled experimental, claims nothing |

## Content

| # | Wanted | State | Topics |
|---|---|---|---|
| 8 | Panic attack first, then all the others | part | the finished ones are listed, see [topics](topics/README.md) |
| 9 | The inner experience: thoughts, hope, wanting to flee, why the brain fails then, what to do, who can help how | done for 6 | every story |
| 10 | Bangladesh: village, city, surroundings, food, society, state services, today's life | part | all |
| 11 | All ages from childhood on, girls and boys | part | T14 to T16, T26, T17, T29, T31 |
| 12 | Addiction: phone, pornography, drugs | open | T17, T18, T19, T20 |
| 13 | Social and family trouble, trauma | part | T09, T06, T21, T22 |
| 14 | Superstition and belief in the supernatural, answered with respect | part | in every story; T03, T30 |
| 15 | Before marriage, settling after it, married life and its strain | part | T05, T06, T12 |
| 16 | Pregnancy and its fears | part | T07, T08, T10 |
| 17 | Sexual and psychological matters, as education, 18+ | open | T12, T18 |
| 18 | The mental health of women in Bangladesh | part | T02, T06 to T10, T28 |
| 19 | Moving from one stage of life to the next, and preparing for it | part | T05, T06, T08, T15, T28, T29 |
| 20 | Attraction, dopamine, cortisol | open | T13 |
| 21 | For each: what it is, what happens when, what helps, what does not | done for 6 | every story |
| 22 | Told in scenes and dialogue, by category, never only in text | done for 6 | every story |
| 26 | Memory, dreams, real and unreal, hearing what is not there | part | T33 and T32 done, T30, T31 |
| 27 | What people dismissed as "mad" really need | part | T30 |
| 28 | When to see a doctor, and why not to neglect it | done for 6 | every story, help page |

## Research, review and release

| # | Wanted | State | Where |
|---|---|---|---|
| 23 | Wide research, and a plan of what goes where | done | [research](research/README.md) |
| 24 | A finished version to try | part | review builds so far; all topics not yet |
| 25 | A professional's review first, then the owner's final yes; no release before | owner | [clinical register](clinical-review-register.md) |
| 29 | Bangladesh first, international later | done | |
| 30 | What is irrelevant or unproven is left out, with the reason | done | [roadmap](risks-and-roadmap.md#roadmap) |
| 31 | People, places and movement more real, alive and professional, in old stories too | part | 19 people rebuilt; [quality bar](quality-bar.md) says what is still short |
| 32 | A strict check of bugs, clinical and narrative faults | part | [self-review](review/self-review.md); not by a clinician |
| 33 | The expert sees the finished app at the very end | owner | |
| 34 | All topics visible in the app, unfinished ones marked | done | home page |
| 35 | Free voices first | part | |
| 36 | A voice that sounds like a real person: tender, clear, soft, unhurried; no mechanical tone; never a copy of someone's voice | open | needs a cleared voice |
| 37 | Zero cost in total | done so far | no paid tool, asset or service is used |
| 38 | Calm parts at about 70 words a minute, pauses counted, whichever voice speaks | done | `src/narration/pace.ts`, tested |
| 39 | Professional polish throughout | part | [quality bar](quality-bar.md) |
| 40 | All code is written and pushed here; the owner tests, runs and builds on their own PC. The repository alone tells an agent everything | done | [AGENTS.md](../AGENTS.md), [not-tested](not-tested.md) |
| 41 | Web and Android design grounded in psychology, researched first: what goes where and why, for every button, card and grid | part | on the design branch, [design system](design-system.md) |

## Voice, when one is cleared

A recording may be bundled only when all three are in writing: the licence covers an app that teenagers may use, the speaker has agreed, and it costs nothing. The script must have passed the clinical review first, because each change means recording again. The best free path is two volunteers, a woman and a man, who sign a consent form. Files go in `public/voice/` and are listed by line id in `src/content/voice-pack.json`; no lesson changes.
