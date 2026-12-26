# What nobody has run or looked at yet

The honest list. The code is written on a machine without a graphics card, a speaker, a phone or Google's downloads; testing, running and building are done by the owner on a real PC. Every merge updates this page. How to do each job: [pc-and-phone-work](pc-and-phone-work.md).

When something passes, write the date, device and commit beside it. When it fails, fix it or open an issue and link it.

## ফোন হাতে এলে

- **সারি ফ১:** নতুন APK বসিয়ে (`install -r`) আবার মাপা: শুরুর পাতা scroll (আগে ১৬৭ ms), `#/body/low` (আগে ১.৯ সেকেন্ড), `#/explore`, প্রথম গল্প খোলা (আগে ২.৬ সেকেন্ড): `node tools/phone-audit.mjs <serial>`। চোখে: ডাক্তারের ঘরে তিনজন পুরো দেখা যায় (`adhd` ৯), `first-visit` ৪-এ ভেতরে ঢোকার সময় শরীর মেশে না

- **সারি ন১ (নতুন চেহারা):** আসল ফোনে নতুন রং, খোলার সময় রং লাফায় কি না, আর "খুব মৃদু"-তে 3D-র গতি (পরতটা এখন 3D-র ঘরের ভেতরে)। TalkBack-এ "আরাম"
- **সারি ন২:** আসল ফোনে শুরুর তিন ছবির sheet আর ফোনের পেছনের বোতাম, সূত্রের তালিকা TalkBack-এ (নতুন APK বানানো হয়নি)
- **সারি ন৪:** আসল ফোনে শরীরের sheet টানা মসৃণ কি না আর ছাড়ার মুহূর্তে 3D থমকায় কি না, এক হাতে; গল্প শুরুর পর্দা, নিজে ঘুরে দেখার নতুন dock (নতুন APK বানানো হয়নি)
- **সারি ন৩:** আসল ফোনে শান্ত হই আর চর্চার ধাপ (এক হাতে "পরেরটা", শ্বাসের ছন্দে কাঁপুনি), সাহায্যের বড় বোতাম থেকে ডায়াল খোলা, TalkBack-এ ধাপের ফোঁটা আর শ্বাসের কথা; নোট কাগজে ছাপা

- **সারি ক৬ (ui-audit ৫৯, ৬০):** আসল ফোনে সিস্টেমের অক্ষর বড় রেখে নতুন করে বসালে অ্যাপ বড় অক্ষরে খোলে কি না, তাতে গল্প ও শরীরের পাতার কিছু ঢাকা পড়ে কি না; ছোট করা (minify) release build আসল ফোনে (release key মালিকের)

- সারি ক৪: ভেতরে দেখার ছবিতে ঘরের জিনিস সামনে না থাকা, আসল ফোনের GPU-তে (PC-র Chrome-এ ১৭৫ দেখায় পাস)

- **ক৩ (২৫ ডিসেম্বর):** ধীর চার দৃশ্য আর low-mood-এর fps (লক্ষ্য ৩০); গল্প খোলার সময় আর সবচেয়ে লম্বা আটকে থাকা; ঘরের ধরে রাখা ছবিতে ঝিলিক বা মানুষের কিনারায় খুঁত; ঘরের নতুন noise আগের মতো দেখায় কি না (Adreno); শব্দ "জের জের" গেল কি না

- **সারি ক২ (ui-audit ৫, ৩০, ৩১):** শুরুর পাতা scroll (এখন scroll-এর সময় পেছনের 3D থামে; PC-তে আগে-পরে দুটোই ১৭ ms, তাই PC-তে প্রমাণ হয় না)। `#/explore`, `#/body`, `#/calm` খোলার সবচেয়ে লম্বা আটকে থাকা (লক্ষ্য ≤ ১০০, ≤ ৫০ ms); PC-তে CPU চার ভাগে explore ৬০০–১,০০০, body ৫০০, calm ৩৫০ ms, বেশির ভাগ GPU-র কাজ। React-এর ভেতরে পাতা মাপা বন্ধ (`Bar.tsx`), ফোনে প্রভাব মাপা হয়নি। অনুপস্থিত: নতুন সেটিংস, শোয়ানো পাশের bar, `field-sizing` আসল WebView-এ
মালিকের ফোন কাছে নেই (২৫ ডিসেম্বর ২০২৬), তাই [পরিকল্পনার](implementation-plan.md#অগ্রগতি) এই লাইনগুলো জমা থাকছে; বাকি কাজ ইমুলেটরে চলছে। ফোন এলে এক বসায় ওপর থেকে নিচে, যে ধাপের কাজ হয়ে গেছে শুধু সেগুলো। পাস হলে তারিখ, ফোনের model আর commit লিখুন; এক ধাপের সব লাইন পাস হলে ছকে ◐ থেকে ☑।

- [ ] **ধাপ ০:** ছয় দৃশ্য, দুই মানে, প্রতিটা ৬০ সেকেন্ড: ১২টা fps, আর প্রথম ছবি আসতে কত সেকেন্ড
- [ ] **ধাপ ০:** টানা গল্পে ব্যাটারি কত কমে (USB খুলে মাপতে হবে)। **গরম হওয়া: পাস**, ২৬ ডিসেম্বর ২০২৬, vivo V2317, Android 15, commit 88de94b8: ৪৮ মিনিট টানা গল্পে ২৬.৯ থেকে ২৮.৭ °C, Android-এর গরমের সতর্কতা ০, শেষের দিকেও গতি পড়েনি (USB লাগানো, ঘরের ভেতর)
- [ ] **ধাপ ১:** একই ছয় দৃশ্যে অন্তত ৩০ fps, বা কোনটা পারেনি আর কেন; দৃশ্য খোলার পরে ২০০ ms-এর বেশি আটকানো নেই
- [ ] **ধাপ ৩:** নিচের bar আঙুলে আর TalkBack-এ; শোয়ানো ফোনে শরীরের পাতা; শরীরের পাতার tab ("অনুভূতি", "ভেতরে", "খবর") আর ঘোরানোর বোতাম TalkBack-এ; "খবর" tab-এর কথা পড়ে শোনানো হয় না
- [ ] **ধাপ ৩:** ফোনের কণ্ঠে "প্রতিটা ধাপের শেষে থামুক" চালু রেখে একটা গল্প; শান্ত হই-এর আট দাগ আর গোল ঘর আঙুলে আর TalkBack-এ
- [ ] **আসল মানুষ দিয়ে পরীক্ষা হয়নি** (মালিক ২৫ ডিসেম্বর ২০২৬-এ ঠিক করেছেন, বদলে agent ১২ ভূমিকায় চালাবে আর তিনি review দেবেন, [ui-plan.md](ui-plan.md) ৭; তাতে এই লাইন টিক হয় না)। যা দেখার ছিল: তিনজন মানুষ (একজন বয়স্ক, একজন কম পড়তে পারেন), না বলে দিলে ৩০ সেকেন্ডে "শান্ত হই" আর একটা গল্প খুঁজে পান কি না
- [ ] **ধাপ ২:** ফোনে কোন বাংলা কণ্ঠ বাছা হলো তা log-এ; মালিক কানে শুনে তিনটার একটা বাছেন; কথার সময় হৃৎস্পন্দন অর্ধেকে নামানো ঠিক শোনায় কি না
- [ ] **ধাপ ৪:** `lite` মানে পেশির থামে ৩০ fps; অঙ্গে আঙুলের ছোঁয়া ঠিক জায়গায় লাগে; "ভেতরে" প্রথমবার ছুঁলে কত সেকেন্ডে আসে; TalkBack-এ স্তরের দাগ আর তীর
- [ ] **ধাপ ৬:** `panic-inside` টানা অন্তত ৩০ fps, আর ১৫ মিনিট পরেও গরমে fps পড়ে না; আঁকা ঘরের ছবি বা ভিডিও আটকায় না
- [ ] **দ্রুত পথ ৩:** শাপলার আইকন (গোল, চারকোনা, আর Android-এর রং-মেলানো রূপ), খোলার পর্দা থেকে পাতায় মসৃণ আসা, আর ফোনের দিন-রাত বদলালে অ্যাপের রং
- [ ] **দ্রুত পথ ৪:** `panic-inside`, `low-mood`, `anger`, `tension` শব্দসহ পুরো দেখা; শরীরের পাশের চেনা উদাহরণের ছবি আর শুরুর তিন লাইনের কার্ড ছোট পর্দায়, আঙুলে আর TalkBack-এ
- [ ] **ধাপ ৮:** প্রতি ১০ গল্পের APK ফোনে মাপা, মালিককে দেখানো
- শুরুর নতুন পাতা (ধাপ ৩.২): ইমুলেটরে (Pixel_6, Android 15, ২০২৬-১২-২৫) TalkBack দিয়ে শুরু থেকে গল্প চলে; "আরও" ভাঁজ আর আসল ফোন বাকি, কানে শোনা হয়নি।
- [ ] **ভাগ ২, নম্বর ৩:** "শুনুন" / "থামান" বোতাম, শুরুর "আরও"-র তিন দল আর অনুভূতির দুই পাতার সাত জায়গা TalkBack-এ; গল্পের "আরও" ঘরের চার ভাঁজও
- [ ] **ভাগ ২, নম্বর ৪–৬:** "পেছনে", "পুরুষ" / "নারী" আর "আরও দেখি" TalkBack-এ; sheet খোলার নড়াচড়া ফোনে মসৃণ কি না
- [ ] **ধাপ ৩.৩:** আট ছবির ঘর আর "কেমন লাগছে" TalkBack দিয়ে চালানো; "শুনুন" কানে শোনা
- [ ] **ধাপ ৩.৫:** গল্প চলার সময় ছোট শরীর আঙুলে আর TalkBack-এ; "ভেতরে দেখুন" ছুঁলে ফোনে আটকায় কি না। শুধু ব্রাউজারে দেখা, ইমুলেটরেও নয়

## Do this first, on the PC

```powershell
git pull
npm ci
npm run check
```

`npm run doctor` first says what the PC has and lacks. `npm run check` is the whole list, in the right order: lessons from their sources, types, build, the missing pictures, build again, tests, browser suites. It goes on after a fault, and writes everything to `test-results/check.txt`. `npm run check -- quick` leaves out the browser suites. Drawing the pictures needs Chrome or Edge and takes the longest.

Then tell the coding agent "নির্দেশনা পড়ুন": it starts from here by itself. If it does not:

> Read AGENTS.md and docs/not-tested.md. Then open test-results/check.txt and fix what it shows, one cause at a time, with the smallest change. Do not skip or weaken a test. Run `npm run check -- quick` after each fix. When it is clean, go through "Not looked at" with me and update docs/not-tested.md.

**Still pictures:** all 3,637 were drawn again on 2026-12-25 at 512 px (`npm run stills -- --old` takes up a stopped run). One line of each of the 634 scenes was looked at; the other lines, and any of them on a real phone, were not.

## What was checked, and when

| What | Last time | On |
|---|---|---|
| Types, build | 2026-12-23, about 03:40 UTC, clean | the first ten lessons |
| Unit tests | the same time: 109 of 112 passed; the other 3 only missed pictures | the same |
| Browser suites, all | 2026-12-22 | `7e51c83`, **much older than the current code** |
| Home, help and credits pages looked at, phone and wide | 2026-12-23 | before the later merges |
| Debug APK built with Debian's tools | 2026-12-22 | `7e51c83` |
| **Everything merged after that** | **never run, only read** | `after-trauma` and every row below it, `tools/check.mjs`, the later changes in `src/stage`, the new lines in older stories. Only the generators that write the lessons, the topic pages and the registers were used |

## Found and fixed on the PC, 2026-12-24 (Windows 11, Node 24.18, Chrome)

Jobs 1 and 1খ, branches `fix/job-1-checks` and `fix/job-1b-code-reading`. Each fault below was proved first, most of them by a test that fails on the old code. What is still not seen or not heard:

- [ ] **Places a scene moves to in the middle** (`placesOf` in `src/lesson/resolve.ts`): `attraction` → `mess`, `first-visit` → `aal`, `low-mood` → `raat`, `old-age` → `shekal` were never loaded and showed an empty stage there. Now loaded; the four moments not yet looked at in 3D
- [ ] **The seller in `mor` and the father in `thala`** now stay on weak phones because they speak. One more person in each: its cost on a cheap phone is for job 8
- [ ] **`bencho`'s boy at the back** is `roton` (the old name `shaon` broke the build). Not looked at beside the others
- [ ] **Android voice numbering** (`src/narration/voices.ts`): proved by a unit test with a stand-in for `MindVoice`, never on a phone
- [ ] **Listen tries again when Chrome's voices arrive late**: not tried in a browser with "সহজ" on
- [ ] **Each figure keeps its own level of detail** (`ownIndex` in `src/stage/Figure.ts`): two figures of one person (`bencho`: Samir sitting and standing) not looked at from near and far (the split itself is tested in `tests/unit/figure.test.ts`; the look from near and far is not)
- [ ] **Rakib's feeling face** (`src/stage/face.ts`, 2026-12-24): looked at as still pictures only, in software 3D. Not looked at: the change from one mood to the next while it runs, a real phone, his other stories (`campus`, `chhauni`, `chorki`, `hall`, `karkhana` and the mess: he has the same face there), whether a stranger tells fear, tiredness and shame apart with no words
- [ ] **Per-frame work still left in `Figure.update`**: every bone still clones a matrix or a quaternion each frame. Not rewritten without a measurement: measure in job 8 first
- [ ] **Suspected, not proved**: `Stage.align` stops if a place's main person is left out. No story leaves one out today (checked: every `casting` null and every `extra`), so nothing was changed
- [ ] **For the expert**: in `gambling`, a thin sheet of water runs over the shop floor and carries the notes away (`dokan`, view `stream`), also while the mood is very low. It is shallow and inside his mind, not a pond or a river; the rule in AGENTS.md names deep water. A clinician should say whether it may stay
- [ ] **28 places nobody has read line by line** (list in [the work list, ১খ](pc-agent-work-list.md#১খ-code-পড়ে-ভুল-খোঁজা)): they are now held by tests for names, views, places that load, people who speak, very low mood and empty camera lists, and searched for per-frame allocations; not read for anything else
  - Read so far for safety and memory: `shreni` lost two pictures to the GPU on every visit (held by a shader, not `.map`); `free()` in `Stage.ts` now disposes them. Checked and left: the `dughori` fan is a hand fan; the `ghor` fan stands on a table; the `ghupchi` balcony rail is seen only at mood 0.08 with the camera turned to the room; the `shopno` dark water stays under mood 0.35 (fear, not very low mood). Still to read for sizes and logic: the other places on the list.

## Not run

- [ ] **Lines changed by the source check** (2026-12-24, [source-check-2](research/source-check-2.md#changed-at-once-2026-12-24)): eight stories and ten body cards. Types, unit tests and build pass; no browser suite was run and nobody has seen whether the longer lines fit a small phone. The new lines have not been heard
- [ ] Words corrected against their sources, 2026-12-24 (`0afad3f` and the commits after it): the browser suites of `after-flood`, `body-pain`, `breakup`, `gambling`, `grief`, `attraction`, `first-minutes`, `coming-back`, `online-threat`, `storm-inside`, `voices`, `when-to-go`, `wife-left-home`, `two-mirrors`, `hurt-at-home`, and `inside`. Only words, sources and the call button on five lines changed
- [ ] Words changed by the second reading, 2026-12-24: the browser suites of `therapies`, `panic-inside`, `postpartum`, `childless`, `voices`, `after-flood`, `body-pain`, `first-minutes`, `online-threat`, `two-mirrors`, `when-to-go` were not run after it, and nobody has seen whether the longer lines fit a small phone. Types, unit tests and build pass
- [ ] **`npm run e2e` on the current code**, partly done 2026-12-24 (Windows 11, Chrome 158, branch `fix/job-1b-code-reading`). Run one at a time with `sh tools/e2e-each.sh <names>`; results in `test-results/e2e-status.txt`. Passed after the player and touch fixes: most suites up to `food-and-body`. Still failing: `storm-inside`, `two-mirrors`, `after-trauma`, `after-divorce`, `child-away`, `voice`, `ways`, `body`. Not yet run on the fixed build: `hurt-at-home` to `quiet-child` (12 suites)
- [ ] **Touch framing on a phone** (`src/engine/frameMarks.ts`): worked out exactly since 110fef3; six unit tests and the suite `two-mirrors` pass. Not run: the suites of the other stories with things to touch. Not looked at on a real phone
- [ ] **25 children's own bodies** (`public/models/people/<name>.glb`): used by the app since f6799e9. Seen in 28 stills in the cloud (2026-12-24), front view only. Not seen: moving, from every side, their hands on things (string, paper, plate, spoon), on a phone; their browser suites. Known: torn clothes on `yusuf` and `meem` when seated
- [ ] **The shader NaN fix** (the light beam in `ghor` and four other `pow` calls): checked in the cloud on `f6799e9`: 7 of the worst stills redrawn, all clean. The stills in the repo, `lo-act-1` too, keep the old blue patch until `npm run stills` is run again
- [ ] The body work (`#/inside`, `#/body/<id>`, the living body), all on `main`: types, build, the unit tests "what is happening inside" and the living body, the browser suite `inside`, and `npm run content` with `sign()` and `journey()`. Only the syntax of the tool scripts and the links between the data files were checked
- [ ] `npm run doctor` (`tools/doctor.mjs`): written and read only. On Windows look at whether it finds Android Studio, the SDK and Blender where they really are
- [ ] The project after formatting: not done on `main`, it is [job ১গ](pc-agent-work-list.md#১গ-পুরো-project-এক-নিয়মে-সাজানো). On a separate copy Prettier compared each file and found the same program; no test was run
- [ ] Whether each agent in VS Code picks up `AGENTS.md` and the skills in `.agents/skills` by itself. If one does not, say "AGENTS.md পড়ুন"
- [ ] Anything on Windows or macOS: `npm ci`, tests, build, browser suites with the installed Chrome or Edge
- [ ] The Gradle build, in Android Studio or with `gradlew`. `android/app/build.gradle` has only been read, never executed
- [ ] The app on any phone or emulator, and Android's own Bengali voice through `MindVoice`
- [ ] GitHub Actions: the account is locked for billing, only its owner can settle that
- [ ] Safari, iPhone, Firefox

## Not looked at

- [ ] In motion, job ১খ of 2026-12-24 (c2a4e00, eb8e261, 12dee80): the changed poses and views in thirteen stories, the tailor's shop, the veranda on the embankment (`badh`), and the open cracks in plaster. Single pictures were looked at, movement was not
- [ ] All sixty-two lessons played from start to end by a person, at the calm pace, with sound
- [ ] Movement between poses and scene changes in real time (only still pictures were looked at)
- [ ] Rebuilt people from every side while they move: hair edge, cloth through cloth, hands on things
- [ ] The new "এখনই সাহায্য" button on the picture, at 150% text and on a phone held sideways
- [ ] The living body with its new real organs (2026-12-24): 20 moments looked at in the cloud on a drawn phone screen, both qualities. **Not on a real phone**, where the thin glass skin, the enlarged blood, skin and nerve views, and the frame rate of `body` are the things to look at
- [ ] `#/inside` and all 69 pages at `#/body/<id>` (15 signs are new since 2026-12-24): the picture under each step, whether the words cover it on a small phone, the alarm signs that come first, the age buttons, the voice moving the steps on
- [ ] The five other bodies in "শরীর" (2026-12-24): about 20 pictures looked at in the cloud, both qualities. **Not on a real phone:** the change from one body to another (0.8 seconds), and a tap on an organ, which is still found by the man's outline and may miss by a finger's width on a child
- [ ] The `bs-…` still of each body moment: not drawn yet, older stills stand in
- [ ] Start page and end page of each story after the text changes
- [ ] The lines added to older stories, with the picture under each: `in-thoughts-3b`, `in-thoughts-4b`, `in-belief-6`, `te-outside-5`, `te-help-5b`, `un-help-5b`, `sl-help-5a`, `dr-wake-5`, `dr-help-4b`, `lo-help-2b`, `lo-help-5b`, `oc-doctor-6b`, `at-help-3b`, `co-help-3b`
- [ ] TalkBack with a person: one whole story with the screen covered, one of them with a "find it" question (`#/lesson/slow-learning`, step 3). In Chromium the order of focus and the buttons were checked, not what TalkBack says
- [ ] A deaf person through one story with "চুপচাপ", and one with the words always on
- [ ] A hand that shakes, on a real phone: "next" and "previous" take a second touch within 0.4 s as one. Whether 0.4 s is right is for such a person to say
- [ ] Someone who cannot read, alone from the first page to the end of a story, with "শুনুন"
- [ ] A ten-year-old, alone, without help
- [ ] The colours through other eyes on a phone's own screen in sunlight; only simulated on stills
- [ ] The page for the wall on real paper, from two steps away (`#/poster`)
- [ ] On a phone: the bars behind the clock follow the light; the picture among the recent apps is empty
- [ ] Whether the end of each of the fourteen sensitive stories feels soft enough: a person, then an expert
- [ ] The ABO ENTERPRISE link in the first page's foot and on the About page: whether it opens the right page. The site could not be reached from the cloud; only the address on the link was checked

## Not heard

- [ ] The voice, its pace, and words said wrongly
- [ ] `tools/voice` over the app's own lines, on Windows, and `pack` into the app; the voices of grown people other than Nina and Omar were chosen by measures, not by ear
- [ ] The children's 38 lines (`girl`, `boy`): three were made here as a check, not heard; the owner heard five of Tuni's and five of Tutul's as samples; each line's mood was chosen by an agent
- [ ] Every sound and the music

## Not measured

- [ ] Frames a second, first picture, heat, battery, on any real device

## Not judged by an expert

- [ ] The seven points at the top of [source-check-2](research/source-check-2.md#for-the-expert-first): stopping alcohol, low sugar, confidentiality and the 2018 Act (a lawyer too), muscle exercise with back trouble, foot wounds, medicine for children, papers read only in summary
- [ ] Everything clinical: [register](clinical-review-register.md), [self-review](review/self-review.md)
- [ ] The Bengali, by an editor

## Merged from story and design branches

| Merged | What | Checked before the merge | Left for the PC |
|---|---|---|---|
| 2026-12-23 | `before-marriage` (Tania and Arif) | types, unit tests, build, all 49 still pictures looked at | its browser suite `before-marriage`, sound, a phone; the law lines by a lawyer |
| 2026-12-23 | `control-at-home` (Salma) | types, unit tests, build | its browser suite `control-at-home`, sound, a phone; the law and safety lines by a lawyer and a women's support organisation |
| 2026-12-24 | The shared places `chamber`, `tong`, `mess`, `bela`, `campus`, `aal`, `pukur`, `uthan` (d132538 to eb0d090) | types, unit tests, build, browser suites: low-mood, adhd, first-visit, practice, unreality, bipolar, panic-inside, sleep-paralysis, child-fear (all pass); about 60 scenes looked at (4 in a phone's shape), software 3D | the browser suites of the other stories that use them, a real phone and its speed (`aal` and `campus` have more leaves now); the pictures in `public/fallback/` still show the old rooms until the full redraw |
| 2026-12-24 | `low-mood`, after its polish | types, unit tests, build, its browser suite `low-mood`, the changed scenes looked at in a square and in a phone's shape, on software 3D | sound, a real phone, a psychiatrist's look at the pose `low` and the views inside |
| 2026-12-23 | `ocd` | types, unit tests, build | its browser suite `ocd`, sound, a phone; the lines on prayer and faith by a religious scholar |
| 2026-12-23 | `after-trauma` | read only, not run | its browser suite `after-trauma`, sound, a phone; its 47 still pictures; hearing by someone who has lived through a crash |
| 2026-12-23 | `children-away` | read only, not run | its browser suite `children-away`, sound, a phone; its 49 still pictures; the medical lines by a gynaecologist |
| 2026-12-23 | `childless` | read only, not run | its browser suite `childless`, sound, a phone; its still pictures. Look at: her hands on the quilt, the needle and the threads that pull; the medical lines by a gynaecologist |
| 2026-12-23 | `memory` | read only, not run | its browser suite `memory`, sound, a phone; its still pictures; two new places, the kitchen and the library in the head |
| 2026-12-23 | `after-flood` | read only, not run | its browser suite `after-flood`, sound, a phone; its still pictures; the new yard under the embankment |
| 2026-12-23 | `pregnancy` | read only, not run | its browser suite `pregnancy`, sound, a phone; its still pictures. Look at: her hand on the belly, the quilts, the light in the belly, the bowl and its drops, the van at the door, all six things within reach of a finger on a phone; the danger signs by an obstetrician |
| 2026-12-23 | `postpartum` | read only, not run | its browser suite `postpartum`, sound, a phone; see "Look here first: postpartum"; its still pictures; the urgent and medicine lines by a psychiatrist |
| 2026-12-24 | `child-fear`, after its polish | types, unit tests, build, its browser suite `child-fear`, the changed scenes looked at in a square, on software 3D | sound, a real phone, the phone's shape of the changed scenes, a child specialist's word on showing a small child's heart and stomach from inside |
| 2026-12-23 | `first-visit` | read only, not run | its browser suite `first-visit`, sound, a phone; its 49 still pictures; the privacy lines by a lawyer; the hospital hours and ticket by phone |
| 2026-12-23 | `first-minutes` | read only, not run | its browser suite `first-minutes`, sound, a phone; its 56 still pictures; the fit, faint and drink scenes by a first-aid trainer; the scene about not wanting to live by a psychiatrist |
| 2026-12-23 | `when-to-go` | read only, not run | its browser suite `when-to-go`, sound, a phone; its 43 still pictures; the new mother and the old person by a psychiatrist and a physician; the line on early death by the reviewer |
| 2026-12-23 | `therapies` | read only, not run | its browser suite `therapies`, sound, a phone; its 49 still pictures; a psychologist for the talking treatments, a psychiatrist for the two scenes on medicine |
| 2026-12-23 | `old-age` | read only, not run | its browser suite `old-age`, sound, a phone; its still pictures; the yard now and fifty years ago, the five windows that shut and open |
| 2026-12-23 | `coming-back` | read only, not run | its browser suite `coming-back`, sound, a phone; its still pictures; the bus stand and its touch targets; the cold light with its closing rings beside him (does it read as a pull, is it calm enough) and the warm light at the hands |
| 2026-12-23 | `first-year` (Tania's first year) | read only, not run | types, unit tests, build, its browser suite `first-year`, sound, a phone; its still pictures. Look at: the five names on the jars from the `touch` view, the shadow on the night wall beside the partition, the hands on the pots, Arif's two places (at the door and at the stove) never both showing. The line between the strain of a new home and abuse by a specialist |
| 2026-12-23 | `men` | read only, not run | its browser suite `men`, sound, a phone; its still pictures; the sack that grows on his shoulder, the seat under the banyan (`bottola`) with the lit tea stall across the road, and the shared room abroad |
| 2026-12-23 | `jinn-or-fit` (Rehana; new place `sondhya` built on `uthan`) | read only, not run | types, tests and build; its browser suite `jinn-or-fit`, sound, a phone; its still pictures; look at Rehana on her side on the mat (nothing passes through the floor, the shawl is under her head), at the three wires and the bulb, at whether her mother hides her from the camera, and measure that the bulb never flashes more than three times a second; the medical lines by a neurologist, the lines on belief by a religious scholar |
| 2026-12-23 | `bipolar` | read only, not run | types, unit tests, build, its browser suite `bipolar`, sound, a phone; its 53 still pictures (`npm run stills -- --missing`). Look at: the regulator's six numbers and its pointer (0 to 5 must match the line), the papers around the fan and on the floor, whether they pass through the lamp or a face, the fan at nought really stopped, all five touch spots inside `steady` on a tall phone, and that the mess in `panic-inside` and `ocd` looks as before |
| 2026-12-24 | `exam-bullying`, after its polish | types, unit tests, build, its browser suite `exam-bullying`, the changed scenes looked at in a square, on software 3D | sound, a real phone, the phone's shape of the changed scenes, a teacher's and a doctor's look |
| 2026-12-23 | `gambling` | read only, not run | its browser suite `gambling`, sound, a phone; types, tests, build; its suite; its pictures; the stream through the shop floor, the shelves going empty and filling, the five sandbags in reach of a finger; the lines on debt and on not wanting to live by a specialist; the line on the law by a lawyer |
| 2026-12-23 | `practice` | read only, not run | its browser suite `practice`, sound, a phone; its 42 still pictures; a psychologist or physiotherapist for the breathing and muscle scenes |
| 2026-12-23 | `who-helps` | read only, not run | its browser suite `who-helps`, sound, a phone; its 44 still pictures; a psychiatrist and an imam for the scenes on faith and on harmful cures |
| 2026-12-23 | `recovery` | read only, not run | its browser suite `recovery`, sound, a phone; its 38 still pictures; a psychiatrist for relapse, a lawyer for the scene on rights |
| 2026-12-23 | `caught-between` | read only, not run | its browser suite `caught-between`, sound, a phone; its still pictures. Look at: the new yard `bansh`, the shirt pressed between the two cloths and how the bamboo pole bends (does the shirt read as a shirt when it is crushed, do the ends of the pole stay in the posts), the heads of the standing people against the cloths, all five things within reach of a finger on a phone; the anger lines and the two-week line by a psychiatrist |
| 2026-12-23 | `anger` | read only, not run | its browser suite `anger`, sound, a phone; its still pictures. Look at: the lid when it lifts, the child's face in `an-home`, the lock and the tiffin box; the lines on harassment and unpaid wages by someone who knows labour law |
| 2026-12-23 | `body-pain` | read only, not run | types, unit tests, build, its browser suite `body-pain`, sound, a phone; its 49 still pictures (`npm run stills -- --missing`). Look at: the radio and its rings by Karim, the thick file on the floor and in his lap (it must not cut through his hands or knees), that the worry threads are off in this story and still there in `tension`, that the radio in `campus` looks as before, and all five touch spots inside `turn` on a tall phone |
| 2026-12-24 | `autism` 0.2.0 (heart, breath and alarm from inside, back to Ayan each time) | types, unit tests, build, browser suite `autism`, changed scenes looked at (square shape), software 3D | sound, a phone's shape and speed; a specialist; the stills in `public/fallback/` still show the old scenes, except the two new lines |
| 2026-12-23 | `breakup` | read only, not run | its browser suite `breakup`, sound, a phone; its still pictures; the new hall room `hall`. Look at: the three cards beside him at phone size and that none covers his face, the threads to his chest, the morning in the window, the friend beside him on the bed; the two-week line by a psychiatrist |
| 2026-12-23 | `child-bride` (Shefali; new places `chula` and `maaghor`, one file) | read only, not run | types, unit tests and build; its browser suite `child-bride`, sound, a phone; its 60 still pictures; look at: her size beside the grown-ups (she must look fifteen, in ordinary modest clothes), the big pot and her hands on the spoon, the empty nail and the bag on it at the end, the school behind the window, all five touch spots inside `touch` on a tall phone; the lines on the risk of an early birth by a doctor, the law lines by a lawyer |
| 2026-12-23 | `voices` (Badol, Laboni, an imam; new places `bazar` and `meramat`) | read only, not run | types, tests, build; its browser suite `voices`, sound, a phone; its 67 still pictures. Look at: the tea stall sliding away and back (nothing tears, nobody floats), the rings of sound and the thread of light at the ear, the cap on the imam's hair, Badol beside the cooking pot in the yard, the six things on the counter in reach of a finger, `eyes` and `across` with no post or shelf in the way. The scene of the sounds goes to a psychiatrist and to families before anyone else |
| 2026-12-23 | `epilepsy` (Sajib, Moni, Ruby apa; new place `tiffin`, new poses `kneel`, `kneelCalm`, `fallen`) | read only, not run | types, unit tests, build; its browser suite `epilepsy`, sound, a phone; its still pictures (`npm run stills -- --missing`). Look at: Sajib on the ground (nothing passes through the earth, the cloth is under his head, his face is seen), her knees beside him, the rings of light on the ground (slow, never a flicker), the four touch targets on an upright phone |
| 2026-12-23 | `marriage-health` (Two chairs, 18+) | read through only: the owner runs everything on their own computer | types, unit tests, build, every scene by eye, still pictures (`npm run stills -- --missing`), its browser suite `marriage-health`, sound, a phone |
| 2026-12-23 | `shame-cycle` (Wheel of four rooms, 18+) | read through only: the owner runs everything on their own computer | types, unit tests, build, every scene by eye, still pictures (`npm run stills -- --missing`), its browser suite `shame-cycle`, sound, a phone |
| 2026-12-23 | `hurt-at-home` | read only, not run | its browser suite and unit test `hurt-at-home`, sound, a phone; its still pictures. Look at: the new room `tul` as it grows (walls, door and chair must not cut into the people), the shadow under the door, the photo standing up, the Bengali letters on the phone, all four things within reach of a finger; the four relatives together in `hm-family`; a lawyer for the 16699 and 2010 law lines |
| 2026-12-23 | `grief` | read only, not run | its browser suite `grief`, sound, a phone |
| 2026-12-23 | `food-and-body` (Zara; new place `thala`, the meal of `khabar` from a girl's seat) | read only, not run | types, tests and build; its browser suite `food-and-body`, sound, a phone; its still pictures; look at the pebbles: do they come from the mouth of the one who speaks, lie on the plate and not in it, and read as stones and not as food; whether the four can be touched on an upright phone (`touch`); whether `hers` looks down past her own head; whether the aunt and the cousin are never there together; whether the ludo board touches the glass beside it; that no picture makes a body the subject; the medical lines by a clinician who treats eating disorders |
| 2026-12-23 | every screen around the stories, and the Android look | read only, not run | types, build, `npm test` (new: `design.test.ts`), suites `ways`, `quiet`, `sound`, `lesson`, `access`, `accessLesson`, `accessWorlds`, `failure`, `offline`; see "Look here first: the screens" |
| 2026-12-23 | the page `#/practice`, `#/topics/care`, links from the help and calm pages, four addresses | read only, not run | types, build, `npm test`, suites `quiet` and `access` (both now open them), a phone; the hospital times by phone |
| 2026-12-24 | `adhd` 0.3.0 (restless feet, the drifting brain and the pounding heart from inside) | types, unit tests, build, browser suite `adhd`, changed scenes looked at (square shape), software 3D | sound, a phone's shape and speed; a specialist; the stills in `public/fallback/` still show the old scenes, except the two new lines |
| 2026-12-23 | `child-away` (Parul and Yusuf; new places `meje` and `hostel`, one file `meje.ts`) | read only, not run | types, unit tests and build; its browser suite `child-away`, sound, a phone; its 62 still pictures; look at: the quilt over a hidden child (it must read as someone small asleep or crying, never as a covered body: the pillow and the breath have to show), both children beside a grown-up (they must look twelve and nine), the lying child with the quilt to the chest, the hidden parts of the flat behind `bed`, the lantern of the teacher, all five touch spots inside `touch` on a tall phone; the lines on bed-wetting and belly ache by a doctor |
| 2026-12-23 | `attraction` | read only, not run | its browser suite `attraction`, sound, a phone |
| 2026-12-23 | `phobia` | read only, not run | types, unit tests, build, its browser suite `phobia`, sound, a phone; its 58 still pictures (`npm run stills -- --missing`). Look at: both new places: `lift` (the leaves slide in front of the lift and not through its frame, the lift shrinks and grows with `stretch` without a gap at the door, the row of floors reads from ০ to ৯ the right way round and is not hidden by a head, the glass front and the street behind it, the guard's hand on the plate by the door) and `cabin` (the leaves and the wall over them, the power cut with one small lamp, the walls coming closer without cutting through her arms, the ninth-floor window with its grille and the town below), all seven new camera places on a tall phone, and all five touch spots inside `front` |
| 2026-12-23 | `all-eyes` (Nusrat, Jui, Nayeem, Labib, Shirin; new places `klas` and `biye`, new poses `paper` and `recite`) | read only, not run | types, tests and build; its browser suite `all-eyes`, sound, a phone; its 56 still pictures; look at the painted eyes over the benches (soft, never frightening), the paper in her hands, the clouds over the heads, the chalk river when it runs, the three chalk steps, the ring of light on the wedding carpet, the plate in Shirin's hands |
| 2026-12-23 | `online-threat` | read only, not run | its browser suite `online-threat`, sound, a phone; its still pictures; the new room `janala`. Look at: the three shutters and which way each opens, the curtain and the lifting pages, that the lamp dims and comes back, the window she opens herself; the law line by a lawyer, the words for a girl of sixteen by a child specialist |
| 2026-12-23 | `slow-learning` (Roton (seven, and three), Morzina, Jhumur; new place `matirghor`; no new pose) | read only, not run | types, unit tests, build; its browser suite `slow-learning`, sound, a phone; its still pictures (`npm run stills -- --missing`). Look at: the small seedling (it bends at each joint and never leaves the pot), the seeds in a row, the lump that becomes a clay bird, the two charcoal marks on the wall, the feet of the boy above the low step, the boy at three beside the hen |
| 2026-12-23 | `storm-inside` | read only, not run | its browser suite `storm-inside`, sound, a phone; its still pictures; the new yard `jhor`. Look at: the palm and the rain at full strength, that the soot really hides what is behind the glass and clears again, the mat on its way to the fence and back, that the empty yard is quiet and not frightening; the words by a psychiatrist, since the story names no disorder on purpose |
| 2026-12-23 | `after-divorce` | read only, not run | its browser suite `after-divorce`, sound, a phone; its still pictures; the new room and yard `adha`. Look at: that the outlines of the missing things read as memory and not as ghosts, that the camera at the tubewell stays outside the wall on a tall screen, that Titli (a smaller copy of an older girl) sits right on the bed, that the drawing on the wall is clear; the child's scene by a child specialist |
| 2026-12-24 | `quiet-child` 0.3.0 (Toya sits frozen and visible, Samir's hands, no repeated pictures) | types, unit tests, build, browser suite `quiet-child`, changed scenes looked at (square shape), software 3D | sound, a phone's shape and speed; a specialist; the stills in `public/fallback/` still show the old scenes |
| 2026-12-23 | `two-homes` (Sajeda, Kajol, Motin, Jhuma; new place `duighor`) | read only, not run | types, unit tests and build; its browser suite `two-homes`, sound, a phone; its 63 still pictures; look at: hands of those on the mat against the plates, the line under the mat and its width at `stretch` 0 and 1, whether the two houses read as old and new at a glance, the shoes (his at the new door, two small pairs at the old one), the girl on the line in `dag` and `majhe`, the light in the doors, all five plates inside `touch` on a tall phone above the panel; the law lines by a lawyer |
| 2026-12-23 | `one-more` (Sakib, his little brother Mahin, their mother, Emon; new places `moshari` and `dupur` from one file, new poses `late` and `knees`) | read only, not run | types, tests and build; its browser suite `one-more`, sound, a phone; its 59 still pictures; look at the net (thin, not a wall), the doors out of the phone over his shoulder and from the side, the running hands of the clock, the window turning pale, the hand on the phone with drawn-up knees, the cover over the sleeping boy, the phone on the shelf in the passage |
| 2026-12-23 | `carer` (Halima, her mother Rokeya, her brother Malek, Firoza next door, the nurse Lubna (all with figures that were there); new places `sebaghor`, `sebaraat`, `ward`; new helper `bedside.ts` (bed, quilt, cane stool, cup); no new pose) | read only, not run | types, unit tests, build; its browser suite `carer`, sound, a phone; its still pictures (`npm run stills -- --missing`). Look at: the cold cups on the window sill (they grow with the load and go as each job is taken), the spoon that taps the steel glass with rings to see, the skin on the cold tea and the steam on the warm one, the quilt over the mother in both ways of lying, her brother in her chair by night while she sleeps next door, the phone on the nurse's trolley |
| 2026-12-23 | `two-mirrors` (Raju, Meem, their mother and father, an aunt; new places `ayna` and `bichana` from one file and `nouka`, new poses `voice`, `bagHeld`, `bagSit`, `row` and `rowLeft`, a school bag on the lap in `bus`) | read only, not run | types, tests and build; its browser suite `two-mirrors`, sound, a phone; its 63 still pictures; look at both faces through the two frames, the river in the glass, the clothed chalk drawing as it grows, the arms round the school bag standing and sitting, the hands on the oars, the tipping of the world on a small phone (it must not make anyone sick), the man across the aisle |
| 2026-12-23 | `long-illness` (Hashem (the `pahara` figure with his right leg gone below the knee), his wife Dilara, Idris from the tea stall, Parvin on dialysis (figures that were there); new places `dorji`, `dorjiraat`, `dialysis`; new field `lost` in `FigureLook`; no new pose) | read only, not run | types, unit tests, build; its browser suite `long-illness`, sound, a phone; its still pictures (`npm run stills -- --missing`). Look at: the stump in the folded trouser leg, sitting and standing; the crutches under his arms and against the wall; the shutter that comes down with the mood and the light on the floor; the grains of light where the foot was; the notebook and its second column; the plank over the step; the blanket over the lap and the lines from the machine that go under it; that no blood, scissors, tape or hanging cloth is seen |
| 2026-12-23 | eight lines added to `epilepsy` (fits with fever, wanting a child, fire and water), `slow-learning` (dyslexia), `quiet-child` (grown people who stammer) and `carer` (children who care, when caring ends) | read only, not run | types, unit tests, build; the four browser suites, sound, a phone; the stills of these lines. Look at: that each line stands long enough on its view |
| 2026-12-23 | `wife-left-home` (Asma, two clocks and the windows that come close; figures from ones that were there; new places `dughori` and `nirjhum` from one file; no new pose; look at: the three windows leaving their wall as `stretch` rises, the four things to touch above the panel on a phone, the fan and the notebook on the bed, the sleeping child under the quilt) | read through only: the owner runs everything on their own computer | types, unit tests, build, every scene by eye, still pictures (`npm run stills -- --missing`), its browser suite `wife-left-home`, sound, a phone |

## Look here first: the screens

Nobody has seen these drawn. The contrast in the tables has been chosen, not measured: `tests/unit/design.test.ts` works it out.

| Look at | Where | If it is wrong |
|---|---|---|
| The first visit: three steps, silence chosen before any sound | a private window, `#/` | `src/ui/Welcome.tsx`, `src/ui/seen.ts` |
| On 320 × 640, the calm button and both picture tiles without scrolling | `#/` | `.arrive`, `.acts`, `.tile` in `src/ui/styles.css` |
| Words on the picture tiles readable on every picture | `#/`, `#/topics` | the shade in `.pic` and `.ways` |
| The bottom bar hides nothing, also with letters at 150% and a phone lying down | `#/feel`, `#/topics` | `.tabs-bar` and the room under `.page` |
| The five words under the dock fit on one line | any story, 320 px | `.dock` |
| The phone's back button closes a sheet first, and never needs two presses for one step | settings, "আরও", the family card, on Android too | `src/ui/back.ts` |
| Reading aloud lights up the right part | "শুনুন" on every page | `src/ui/Listen.tsx`, `data-now` |
| Large and simple: nothing cut off, nothing sideways | every page | `[data-easy]` |
| The poster fits one sheet | print `#/poster` | `@media print` |
| Splash, icon, one-colour icon, bars | Android 8, 12 and newer | `android/app/src/main/res` |
| The phone hums with the breath | `#/calm` on a phone, after switching it on | `buzz` in `src/ui/CalmPage.tsx`, `VIBRATE` in the manifest |

## Look here first: help and recovery

| Look at | Where | If it is wrong |
|---|---|---|
| The water climbs over the steps and falls, no gap at the edge, the lamps stand on the steps | `pc-onset`, `rc-onset`, `th-ladder` | `LOW`, `HIGH`, `tread` in `src/stage/places/pukur.ts` |
| Nobody stands or sits in the water | every scene at `pukur` | the spots in `pukur.ts` |
| Four threads: in one ball, then four neat coils, lying on the table | `fv-room`, `th-onset`, `th-cbt`, `th-close` | `coil`, `tangled` in `src/stage/places/kotha.ts` |
| Two people on the counsellor's chairs, knees not through the table, both faces seen | `fv-room`, `fv-asked` | chairs and spots in `kotha.ts` |
| The child on the mat, toys at the right size | `fv-child`, `th-child`, `rc-child` | `khela` in `kotha.ts` |
| Hands close and open; shoulders rise and fall | `pc-muscle` | `src/stage/poses.ts` |
| Lying on one side looks like rest, not like death | `fm-drunk`, `fm-fit` | the pose, and the light of the scene |
| The seated circle: nobody inside another | `th-family`, `wh-close` | casting and spots |
| The flower closes for 5 seconds and opens for 10 | `#/practice/muscle` | `Squeeze` in `src/ui/PracticePage.tsx` |
| The first door on `#/practice` is not red | `#/practice` | `.doors.soft` in `src/ui/styles.css` |

## Look here first: `postpartum`

New code that nobody has seen drawn. `npm run check`, then open `#/lesson/postpartum`, and look at these:

| Look at | Where | If it is wrong |
|---|---|---|
| The baby lies in the arms, no hand goes through it, its face is up | `pp-body-2`, `pp-lamp-2` (Rafiq), `pp-onset-3` (standing) | `ARMS` in `src/stage/places/atur.ts` (feet, head, which way it faces) and `HOLDING` in `src/stage/poses.ts` |
| At first the lamp holds only the baby; after four touches it holds the mother too | `pp-lamp`, the touch | `hole`, `BEAM` and `mask` in `atur.ts`. With low quality there are no shadows, and only the cone of light shows it |
| Rozina asleep under the quilt, her head on the pillow | `pp-lamp-3`, `pp-close-1` | `LIE`, `PILLOW` and `spread` in `atur.ts` |
| Rafiq in the corner is not inside the wall or the table | `pp-father-1` | the `far` entry in `cast` |
| The four things can be touched on an upright phone and are not under the panel | `pp-lamp` | the `touch` shot in `atur.ts` |
| Faces are not lost in the dark | every night scene | `light` in `atur.ts`: `fill` first |

`low-mood`: 19 of its pictures are in `public/fallback`; `npm run stills -- --missing` draws the rest, and all of `postpartum`.
