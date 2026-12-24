# Requirements and their state

Everything the owner has asked for, in one list. Update the state in the same change that alters it. The original brief is [here](brief/master-instruction-bn.md), in Bengali; where this list is newer or stricter, this list wins.

**done** = written and on `main`. **part** = begun. **open** = not begun. **owner** = waits for the owner. "Done" never means clinically reviewed, and since item 44 it does not mean run: what was never run is in [not-tested](not-tested.md).

**Which job finishes what is left of each row:** one table in the [work list](pc-agent-work-list.md#মালিকের-কোন-চাওয়া-কোন-কাজে-শেষ-হবে). A row that is part, open, owner or not run and is not in that table is a mistake: add it there.

## The owner's own words (43)

*Said on 23 December 2026. This comes before every summary below it. Read 42 together with it.*

> "মূল উদ্দেশ্য এই ধরনের মানুষকে বুঝানো। … লেখা কম, বাস্তব 3D … যাতে মানুষ বুঝতে পারে কেন হয়, কীভাবে হয়, কোনটির জন্য কী দায়ী, কী মনে হয়, পরিবেশ কী রকম ফিল হয়, বাস্তবতা-অবাস্তবতা, কষ্ট, মানুষের উপহাস, সঠিক চিকিৎসা … 3D জীবন্ত গল্প … একদম বৈজ্ঞানিক এবং সাইকোলজিক্যালভাবে।"

(Spelling tidied, "…" where words were left out.) What it asks for:

| # | Asked | Where it is answered |
|---|---|---|
| 43.1 | Every mental health problem people have now; usable by anyone | [topics](topics/README.md), T34 to T55 added for it |
| 43.2 | 3D like real events, few words | every story, [quality bar](quality-bar.md) |
| 43.3 | For each problem: why, how, what is to blame, what it feels like, the surroundings, real and unreal, the pain, the mockery, behaviour, thoughts, bodily signs, right treatment | every story, checked in [the owner's points](review/five-points.md#the-owners-points) |
| 43.4 | The part of the family, the doctor and society; addiction; that it can end in death, told safely and without any method | every story; T17 to T20; `#/help/alone` |
| 43.5 | The human body in 3D: brain, bones, heart; which thought does what, which hormone works where | `#/body`, `#/inside`; written, not run |
| 43.6 | How it differs in adults and children, how people recover, when a doctor, when an emergency | every story, T14 to T17, T38, T39 |
| 43.7 | Counselling, therapy, methods, techniques, breathing | `#/calm`, `#/practice`, the seven lessons of help and recovery, on `main` |
| 43.8 | Research in forums, articles, blogs, stories and medicine, for Bangladesh | [research](research/README.md), [what was missing](research/gaps.md), [additions](research/additions.md) |
| 43.9 | World class, something not made before | [quality bar](quality-bar.md) |
| 43.10 | All code finished and pushed; for whatever is not, written steps to finish it | [how to finish](how-to-finish.md) |
| 43.11 | The agents think as the product's owner and share out the work. Money, accounts, terms and public release stay with the owner | [AGENTS.md](../AGENTS.md) |

## Added after it (44 to 60)

| # | Asked | State | Where it is answered, and who holds what is left |
|---|---|---|---|
| 44 | Write code only; run nothing here. The owner runs, tests and fixes on their own PC. Fast, a clear structure, results of the research turned into code, and nothing said so far left out | done, and kept to | `npm run check`, [not-tested](not-tested.md), [where new things go](architecture.md#where-new-things-go), this list |
| 45 | Men's unspoken distress, as real stories: earning yet hurt at home by a wife, family politics, saving one and hurting another, unable to decide for himself, humiliation, short temper, "he changed after marriage"; what he can do, and how his wife, mother, father, brothers and sisters can understand him | part | T41 `caught-between`, T42 `hurt-at-home`, both on `main`; work, debt, going abroad and new fatherhood in T11, temper in T27 |
| 46 | It is also for people who have no problem themselves: to understand, to notice someone near them, and to know the way out | part | `#/near`: what one can see in someone, in everyday words, with the way to stand by them; rule 10 in [AGENTS.md](../AGENTS.md), checked in [the owner's points](review/five-points.md#the-owners-points) |
| 47 | Separate instruction pages, so that the agent on the owner's PC knows the vision, how the finished app must look, and how to draw the right pictures and 3D; the design (UI, UX, accessibility, colour, type, shape) for everyone: not technical, unable to read, educated, child, middle-aged, old | done | on `main`: [vision](vision.md), [final result](final-result.md), [where each thing goes and why](ux-psychology.md), [design for everyone](design-for-everyone.md), [design system](design-system.md), [visual direction](visual-direction.md), [inner world](inner-world.md), [look of each scene](scene-look/README.md), [ordered work list](pc-agent-work-list.md) |
| 48 | Research the 3D technology, the anatomy, the brain, hormones, thoughts, dreams and imagined figures, and write it down for the PC's agent. That agent researches further by itself and puts in whatever is better. International standard, good rendering, any screen, feels like a living person, very easy to use | part | [3D technology](3d-technology.md), [inner world](inner-world.md) and the [body guide](body-guide.md) are written; nothing in them has been run |
| 49 | **The main focus.** People see what happens inside them and why: chemistry, brain, inner and outer organs, what one feels, how it shows (withdrawing, "I am dying", a dizzy or burning head), and that the family waves it off though it is a real sign. Whoever understands the cause is less afraid and can calm themselves | part | [the main focus](../AGENTS.md#the-main-focus-49); each story in [the owner's points](review/five-points.md#the-owners-points); the first screen begins with the body and with "কেমন লাগছে?"; 31 feelings step by step in one body at `#/inside` and `#/body/<id>`, explained in the [body guide](body-guide.md); the weak points in 29 older stories got a line on 2026-12-23; not run. Our own limit: signs that can be a physical illness say "doctor first", and nothing promises that no harm can come |
| 50 | The owner says things as they come to mind; put them in order, add them to the work, send them to the agents | done, and kept to | this list |
| 51 | He often says only a part. First find what is related and what gap is left, above all about the human body, which he does not know himself; research it, understand it, add it, and only then send it to the agents | part | [additions](research/additions.md): A the body (`#/inside`, [body guide](body-guide.md)), B help and family (`#/practice` and the group `care`), both on `main`; C the app (in the screens; the rest in [design for everyone](design-for-everyone.md#7-what-we-added-and-what-is-left-of-it)), D the stories. What nobody has reached yet: [how to finish](how-to-finish.md#2b-additions-not-placed-yet) |
| 52 | Find what was missed in all that has been said, and treat every later wish the same way | done, and kept to | [the five steps](../AGENTS.md#when-the-owner-asks-for-something-new-51-52) |
| 53 | Four free voices are his choice, by ear: Nina and Omar ("দুটোই স্বাভাবিক লাগছে"), Tuni for girls ("Girl ঠিক আছে") and Tutul 1 for boys ("টুটুল ১ ভালো") | part | how to make them on the PC is job 9খ of [the work list](pc-agent-work-list.md#৯খ-মানুষের-মতো-কণ্ঠ-বানানো); whose voices they are is stated nowhere, so none is in the app: [voice-making](voice-making.md) |
| 54 | "কোড ভিত্তিক সব ঠিক আছে কি??? সব কিছু লেখা এবং পরিকল্পনা কিভাবে আর কি করতে হবে, কোন কোন উন্নত প্রযুক্তি লাগতে হবে, আমার মূল চাহিদা কোনটি … সুন্দর করে ভালো করে লিখে GitHub এ পুশ করতে হবে।" A child's voice too, if a story needs one | done | one Bengali page: [start](start-bn.md). Whether the code is right: read, not run, [not-tested](not-tested.md). The children's voices are made, never a real child's, and chosen (row 53): [voice-making](voice-making.md#the-children) |
| 55 | "এআই এজেন্ট দিয়ে তাকে শুধু বলবো যে আপনি নির্দেশনা পড়ুন, তো সে সেই নির্দেশনা অনুযায়ী যা যা লাগে সব কিছু করবে … অথবা আমাকে জানাবে এইটা লাগবে … মূল ফোকাস সর্বোচ্চ আউটপুট।" And the whole project formatted professionally | written, not tried with an agent | [AGENTS.md](../AGENTS.md#when-the-owner-says-নির্দেশনা-পড়ুন), [what each job needs](needs.md), `npm run doctor`, skills in `.agents/skills`, `npm run format` |
| 56 | More agents at once, few tokens, fast, no conflicts. Whoever changes a thing runs it too, browser suites and stills included, and finished work goes safely to the feature branch and to `main`. This replaces the "run nothing here" of 44 | done, and kept to | [now.md](now.md): the board, and the rounds to `main` |
| 57 | "প্রতিটা গল্প একদম নিখুঁত হতে হবে বাস্তবতার সামনে মিলিয়ে, এবং সেই সাথে তাদের মনের ভিতরের, মস্তিষ্কের ভিতরের, শরীরে কিরকম শারীরিক মানসিক উপসর্গ, কিরকম মেজাজ, কিরকম সমস্যা, চারপাশের পরিবেশ, সবকিছু একদম ন্যাচারাল হতে হবে। … যে কেউ দেখলে মনে করবে যে সে রিয়েল দেখতেছে, এগুলা ফিল করবে, বুঝতে পারবে এবং মনে সাহস আনতে পারবে।" Added 05:55: "প্রত্যেকের বিষয়গুলা হচ্ছে তাদের এক্সপ্রেশন কি আছে সেই অনুযায়ী বাস্তব ভিত্তিক হবে … আমাকে দেখানোর প্রয়োজন নাই … অনলাইন থেকে বিভিন্ন সোর্স থেকে দেখে তারপর আপনি কনফার্ম করবেন"; so nobody waits for his look, each story is checked against several opened sources. Our own condition: the app says "you are not alone, there is a way", never "it is nothing" | part: one story of 62, `low-mood`, its three weakest scenes | [the measure of a scene](scene-measure.md); the rest is [job ৬](pc-agent-work-list.md#৬-প্রতি-গল্প-একবার-করে-পালিশ), the skin, hair, cloth and faces jobs ৪ and ৭ |
| 58 | The signs of each problem seen in the same moment from outside and from inside: hormones, brain, heart, lungs, nose, the outer body, the inner body, the mind | part: points 2 to 4 of the measure, shown in `low-mood` for sleep, appetite, pain and thoughts | [the measure](scene-measure.md), job ৬; which problem shows in which organ, with sources: job ৫ |
| 59 | Standing rule, said again: he cannot add everything himself; whatever he says is put in order, understood, completed and added | done, and kept to | with 50 to 52: [the five steps](../AGENTS.md#when-the-owner-asks-for-something-new-51-52) |
| 60 | Credit in the app: developer MUMAIN AHMED, powered by ABO ENTERPRISE, linking to https://www.aboenterprise.com | done: the first page's foot and the About page; name in `src/config/developer.ts` (locked by a test), business in `src/config/site.config.json` |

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
| 0 | 3D is the teacher; people understand by watching; as little text as possible; the inside and the outside both shown | part | in all 62 written stories; holds for every new one |
| 1 | Built new, as a website and an APK from one codebase | done | never run on a real phone |
| 2 | Natural Bangladeshi voice, woman and man, that calms | part | phone's own voice now; places for recordings are ready |
| 3 | Bengali type, colours and layout that feel comfortable | done | [design system](design-system.md) |
| 4 | A living 3D world, as if it happens before your eyes | part | see 31 |
| 5 | Light, colour, sound, pace, text size and motion can be changed | done | settings page |
| 6 | Never boring | part | short scenes and things to touch in every story; not tried with real people |
| 7 | Soothing sounds, optional headphone tone | done | tone is off, labelled experimental, claims nothing |

## Content

| # | Wanted | State | Topics |
|---|---|---|---|
| 8 | Panic attack first, then all the others | part | 62 lessons on `main`, every planned story written; Rohingya people wait for a community reader, see [topics](topics/README.md) |
| 9 | The inner experience: thoughts, hope, wanting to flee, why the brain fails then, what to do, who can help how | part | every written story; [the owner's points](review/five-points.md#the-owners-points) shows each point per story; one is still weak (how it goes after, in `before-marriage`) |
| 10 | Bangladesh: village, city, surroundings, food, society, state services, today's life | part | all |
| 11 | All ages from childhood on, girls and boys | part | T14 to T16, T17, T26, T29, T31, T38, T39, T44, T51 to T53 written |
| 12 | Addiction: phone, pornography, drugs | done | T17 `one-more`, T18 `shame-cycle` (18+), T19 `coming-back`, T20 `gambling` |
| 13 | Social and family trouble, trauma | done | T06, T09, T21, T22, T41, T42, T47, T50, T54 |
| 14 | Superstition and belief in the supernatural, answered with respect | part | in every story; T03, T30, T37 and T43 above all |
| 15 | Before marriage, settling after it, married life and its strain | done | T05, T06, T12 (18+), T41, T42, T50, T54 |
| 16 | Pregnancy and its fears | done | T07, T08, T10 |
| 17 | Sexual and psychological matters, as education, 18+ | done | T12 `marriage-health`, T18 `shame-cycle` |
| 18 | The mental health of women in Bangladesh | done | T02, T06 to T10, T28, T47, T50, T52, T54, and T15 for adolescent girls |
| 19 | Moving from one stage of life to the next, and preparing for it | part | T05, T06, T08, T15, T28, T29 written |
| 20 | Attraction, dopamine, cortisol | done | T13 `attraction`; the hormones themselves at `#/inside` |
| 21 | For each: what it is, what happens when, what helps, what does not | done | every written story |
| 22 | Told in scenes and dialogue, by category, never only in text | done | every written story |
| 26 | Memory, dreams, real and unreal, hearing what is not there | done | T30 to T33 |
| 27 | What people dismissed as "mad" really need | done | T30 `voices`, T34 `bipolar`, T37 `jinn-or-fit`, `#/help/doctor` |
| 28 | When to see a doctor, and why not to neglect it | done | every written story, help page |

## Research, review and release

| # | Wanted | State | Where |
|---|---|---|---|
| 23 | Wide research, and a plan of what goes where | done | [research](research/README.md) |
| 24 | A finished version to try | part | the owner builds it on the PC (40); every planned story is written, none of the later ones run |
| 25 | A professional's review first, then the owner's final yes; no release before | owner | [who looks at what](review/experts.md), [clinical register](clinical-review-register.md) |
| 29 | Bangladesh first, international later | done | |
| 30 | What is irrelevant or unproven is left out, with the reason | done | [roadmap](risks-and-roadmap.md#roadmap) |
| 31 | People, places and movement more real, alive and professional, in old stories too | part | 29 people made; [quality bar](quality-bar.md) says what is still short; the guides for it are [visual direction](visual-direction.md) and the [work list](pc-agent-work-list.md). The pass over all finished stories is jobs 6 and 7 of that work list, after true child bodies (3) and faces (4), on the PC, where the pictures can be seen |
| 32 | A strict check of bugs, clinical and narrative faults | part | [self-review](review/self-review.md) of the first six; the other 56 lessons were read while they were written, never checked line by line against their sources in this way: jobs 1খ and 6 of the [work list](pc-agent-work-list.md#৬-প্রতি-গল্প-একবার-করে-পালিশ); not by a clinician |
| 33 | The expert sees the finished app at the very end | owner | |
| 34 | All topics visible in the app, unfinished ones marked | done | `#/topics`, one touch from the home page |
| 35 | Free voices first | part | the phone's own voice; no recording is cleared. [Who reads which line](voice/README.md), woman or man, is written out for every story |
| 36 | A voice that sounds like a real person: tender, clear, soft, unhurried; no mechanical tone; never a copy of someone's voice | open | four voices chosen (row 53), made on the PC in job 9খ; none is cleared for the app |
| 37 | Zero cost in total | done so far | no paid tool, asset or service is used |
| 38 | Calm parts at about 70 words a minute, pauses counted, whichever voice speaks | done | `src/narration/pace.ts`, tested |
| 39 | Professional polish throughout | part | [quality bar](quality-bar.md) |
| 40 | All code is written and pushed here; the owner tests, runs and builds on their own PC. The repository alone tells an agent everything | done | [AGENTS.md](../AGENTS.md), [not-tested](not-tested.md) |
| 41 | Web and Android design grounded in psychology, researched first: what goes where and why, for every button, card and grid | written, not run | [the research and the rules](ux-psychology.md) are on `main`; every screen is written after them; [what to look at](not-tested.md) |

## Voice, when one is cleared

A recording may be bundled only when all three are in writing: the licence covers an app that teenagers may use, the speaker has agreed, and it costs nothing. The script must have passed the clinical review first, because each change means recording again. The best free path is two volunteers, a woman and a man, who sign a consent form. Files go in `public/voice/` and are listed by line id in `src/content/voice-pack.json`; no lesson changes.
