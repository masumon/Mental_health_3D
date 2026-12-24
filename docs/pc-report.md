# What the PC ran, and what waits for it

The meeting place of the cloud agent and the PC agent ([cloud-agent.md](cloud-agent.md)). Newest on top. No personal details: anyone can read this repository.

## Last commit the PC tested

**`a8cb5e08`** (2026-12-24). The PC agent starts each session with `git fetch && git log --oneline a8cb5e08..origin/feature/work` to see what others did since, then runs what is waiting below. It changes this number after every test round.

## Waiting for the PC

**Every browser suite and every still named below is run in the cloud by the test agent (the owner's word, 2026-12-24). For the PC only the APK (Gradle) and the phone lines are left.**

The cloud agent adds a line here for each thing to run; the PC agent moves it to its results when done.

- [ ] After the source check, second half (words only, no picture changes), browser suites, in the cloud by the test agent: `first-minutes first-visit long-illness online-threat practice recovery who-helps wife-left-home inside body`
- [ ] `npm run stills` (all): the shader fix of 4d2dae9f changes every scene with the light beam; then `python tools/review/changed.py <copy of the old stills>` and look at the changed ones
- [x] (all sixteen pass again in the cloud at `f7b59ae`, not for the PC) After job ৯ (easy for everyone), browser suites: `access`, `accessLesson`, `accessWorlds`, `lesson`, `tasks`, `quiet`, `ways`, `practice`, `sound`, `reduced`, `voice`, `attraction`, `carer`, `long-illness`, `quiet-child`, `slow-learning`. All sixteen passed in the cloud on 2026-12-24. `carer`, `long-illness`, `quiet-child` and `slow-learning` passed there only from an uncommitted copy of `run.mjs` that draws the 3D at a fifth of its size: without a graphics card the story's clock runs too slowly for the 240 s limit. Stills: none change
- [ ] After the new body models and the sixteen new moments: browser suites `inside`, `body`, `explore`, `access`. **Stills:** every one that shows the body or brain changes (`bs-…` and the inside scenes of the stories), and these are new: `npm run stills -- --missing`
- [ ] On a phone, after job ৯: the bars behind the clock and the phone's own buttons follow the light in dawn, dusk and night (`Shell.java`); the picture in the list of recent apps is empty, on an Android before 13 too (`MainActivity.java`). Both were compiled against the Android classes only
- [ ] After the page of one problem's body (`#/body/of-<lesson>`): browser suites `inside`, `body`, `access`. No still changes. Seen by eye in the cloud only
- [ ] After the other bodies (child, teenagers, woman, pregnant woman) and "কোনোটাই মেলে না" on the body page: browser suites `inside`, `body`, `access`, `explore`; one new still, `bs-carrying`
- [ ] After the 15 new signs in `inside.json` (sweat to growing) and the moment `dry-skin`: browser suites `inside`, `body`, `access`; one new still, `bs-dry-skin`
- [ ] After the road of pain and the pool of the night (moments `night-pool`, `pain-comes`, `pain-loud`, `pain-eases`, journey `pain`): browser suites `inside`, `body`, `access`; four new stills: `bs-night-pool`, `bs-pain-comes`, `bs-pain-loud`, `bs-pain-eases`
- [ ] After the touch framing, the start of a story and the children's bodies (4c5f42b, 110fef3, f6799e9), browser suites, in the cloud by the test agent: `voice`, `accessLesson`; the 19 stories with a child: `adhd after-divorce all-eyes anger autism before-marriage child-away child-bride child-fear epilepsy exam-bullying food-and-body grief one-more quiet-child slow-learning two-homes two-mirrors wife-left-home`; the other stories with things to touch: `after-flood after-trauma attraction bipolar body-pain breakup carer caught-between childless children-away coming-back control-at-home first-year gambling hurt-at-home jinn-or-fit long-illness low-mood marriage-health memory men nightmares ocd old-age online-threat phobia postpartum practice pregnancy recovery shame-cycle sleep-paralysis storm-inside therapies unreality voices`
- [ ] Stills after the same: every still of those 19 stories with a child, and the touch scenes of the others
- [ ] After job ১খ (c2a4e00, eb8e261, 12dee80), browser suites: `online-threat storm-inside gambling grief food-and-body voices wife-left-home body-pain first-minutes after-flood when-to-go long-illness breakup postpartum children-away low-mood`. None was run in the cloud for this change
- [ ] Stills after the same: `ot-thoughts-1..4 ot-wind-1..4 ot-outside-3/4 ot-told-1/2`, `ji-thoughts-1..4 ji-burst-4/6 ji-stay-1`, `gm-knock-3/4`, `gr-body-5 gr-people-2 gr-silence-3`, `fb-body-1/2 fb-thoughts-2..5 fb-brain-1..4 fb-outside-2`, `vo-belief-1..7 vo-close-3 vo-steps-3`, `wl-night-4..6`, `bp-fear-4/5 bp-close-1..6`, `fm-voices-1..5`, `wg-old-5/6`, `br-outside-1..6 br-morning-1..6`, all `af-*` with the son, all of `long-illness` in the tailor's shop, `pp-*` in `atur`, `ca-rooms-2`, and every still with a plastered wall (the crack). In short: the full redraw
- [ ] Gradle: `cd android`, `.\gradlew.bat assembleDebug`, alone, with nothing else running

## For the owner

- GitHub Actions stays off until the card on the account passes its check (Settings → Billing → Payment information). The plan is Free and nothing is owed. The owner will look later.

## Cloud results

### 2026-12-24 · Round 1 to main, `f7b59ae` (Linux, Chromium with software 3D)

- Pass: typecheck, build, 1,094 unit tests, and 50 browser suites: access, accessLesson, accessWorlds, adhd, after-divorce, all-eyes, anger, attraction, autism, before-marriage, bipolar, body, body-pain, breakup, carer, child-away, child-bride, child-fear, coming-back, epilepsy, exam-bullying, failure, first-minutes, food-and-body, grief, hurt-at-home, inside, lesson, long-illness, low-mood, men, model, offline, one-more, panic-inside, practice, quiet, quiet-child, reduced, slow-learning, sound, storm-inside, tasks, two-homes, two-mirrors, unreality, voice, ways, who-helps, wife-left-home.
- `child-bride`, `panic-inside` and `all-eyes` first failed on a wait only: a camera move is at least 24 drawn pictures, and without a graphics card that took longer than the 20 s allowed. The wait is now 90 s; what is waited for did not change. All three then passed.
- About half were drawn at 0.3 of the size (`E2E_SCALE`, see [testing](testing.md)); the checks are the same.
- Not run here: APK, phone, a real graphics card. How fast it runs here says nothing about a phone.

### 2026-12-24 · Eight shared places (Linux, Chromium with software 3D)

- Pass: typecheck, 1181 unit tests, build. Browser suites: low-mood, adhd, first-visit, practice, unreality, bipolar, panic-inside, sleep-paralysis, child-fear (all pass).
- Fixed on the way: blue bars across `bela` by day (the camera stood in the ridges of the tin wall).
- Every still in `public/fallback/` that shows one of these places (`chamber`, `tong`, `mess`, `bela`, `campus`, `aal`, `pukur`, `uthan`, `tuni`) is now older than the code. The full redraw is the test agent's; I did not draw any into the repo.
### 2026-12-24, cloud: `autism` 0.2.0

Types 0 errors, unit tests pass, build passes, browser suite `autism` PASS. Changed scenes looked at in a square frame only. Not run: phone, sound.

### 2026-12-24, cloud: `adhd` 0.3.0

Types 0 errors, unit tests pass, build passes, browser suite `adhd` PASS. Changed scenes looked at in a square frame only. Not run: phone, sound.

### 2026-12-24, cloud: `quiet-child` 0.3.0

Types 0 errors, unit tests pass, build passes, browser suite `quiet-child` PASS (375 s with drawings running beside it). Changed scenes looked at in a square frame only. Not run: phone, sound.

### 2026-12-24 · Shared places: `chamber` and `tong` (Linux, Chromium with software 3D)

### 2026-12-24 · `exam-bullying` polished, job ৬, and the source corrections of six stories (Linux, Chromium with software 3D)

- `npm run typecheck` 0, `npm test` 1097 passed, build done, browser suite `exam-bullying` passed
- stills new: `eb-recall-5b`. Changed and not redrawn, for the full redraw: `eb-page-2`; `eb-body-1`, `-5`; `eb-recall-2` to `-5`; `eb-field-5`; `eb-paths-3` to `-6`
- `node tools/review/source-fixes.mjs` for `child-fear exam-bullying quiet-child adhd autism slow-learning two-homes child-away child-bride attraction shame-cycle`: nothing left open; words changed in `child-away`, `child-bride`, `child-fear`, `exam-bullying`, `quiet-child`, `two-homes`

### 2026-12-24 · `child-fear` polished, job ৬ (Linux, Chromium with software 3D)

- `npm run typecheck` 0, `npm test` 1094 passed, `npm run build` done, browser suite `child-fear` passed on its second run; the first run timed out waiting for the camera while two other programs were drawing on the same machine
- stills new: `cf-body-3b`, `cf-body-4b`. Changed and not redrawn, for the full redraw: `cf-body-3`, `-4`, `-5`; `cf-torch-5`, `-6`; `cf-gate-2`; `cf-wet-8`, `-9`; `cf-doctor-4`, `-5`

### 2026-12-24 · Three failing suites and the 25 children (Linux, Chromium with software 3D)

- `voice` passed (26 s), `two-mirrors` passed (193 s), both on 110fef3. `hurt-at-home` passed (228 s) with the scene's heading but before the new touch framing: run it again.
- None of the three was run again with the children's own bodies.
- Seen by eye: 28 stills, one from each place where a child is, old beside new. The unit test `people.test.ts` reads all 25 models (every joint, face shape and height). In the stills the children look their age, stand right and are clothed; `chotoroton` and `titli` were looked at afterwards (his hands sank into his belly, now free at his sides); `jhumur` was in none of the pictures. Not kept: the test agent draws the full set.
- Found: torn trousers on `yusuf` when he hugs his knees, a small hole in `meem`'s dress when she sits ([now](now.md), item 7).

### 2026-12-24 · `low-mood` polished, job ৬ (Linux, Chromium with software 3D)

- `npm run typecheck` 0, `npm test` 1033 passed, `npm run build` done, browser suite `low-mood` passed; no other suite was run for this change
- stills new: `lo-body-2b`, `-3b`, `-4b`. Redrawn: `lo-onset-2`; `lo-body-3`, `-5`; `lo-thoughts-1`, `-3`, `-4`, `-5`, `-6b`; `lo-wheel-6`; `lo-outside-1`, `-2`; `lo-belief-2`, `-6`; `lo-beside-4`, `-5`; `lo-help-1` to `-5b`; `lo-close-3`, `-5`. The full redraw covers them again

### 2026-12-24 · Easy for everyone, job ৯ (Linux, Chromium with software 3D)

- `npm run typecheck` 0, `npm test` 1033 passed, `npm run build` done; suites `quiet`, `ways`, `practice`, `access` passed
- Looked at by eye: first page, help, practice, calm, age door, About, the wall page as an A4 PDF, colour sight in four kinds on three pages and one touch story

### 2026-12-24 · Rakib's face (Linux, Chromium with software 3D)

- typecheck 0 errors, unit tests 1029 passed, build green, browser suite `panic-inside` passed; no other suite was run for this change
- stills redrawn: `in-onset-3`, `in-onset-5`, `in-thoughts-4b`, `in-companion-2`, `in-companion-3`, `in-steps-7`. The other stills that show Rakib are from before; the full redraw covers them

## PC results

### 2026-12-24 · Real phone surgical audit (Vivo V2317, Android 15, 1080×2400)

- **Tested 21 routes/scenes on device via WebView DevTools:** home, body, body/sweat, body/pounding (child), panic-inside (outside, thoughts, inside body), child-fear, first-visit/fv-outdoor, hurt-at-home/hm-signs, calm, practice, plan, help, poster, sources, topics (dawn), family (dawn), calendar.
- **Passed:** 0 JS errors, 0 failed requests, 0 horizontal overflow, 0 clipped buttons, 0 broken images; `MindVoice` (`hasBengali: true`), `MindShell` (status bar adapts dark/light in dawn/night), Android 15 back button works.
- **Found and fixed on PC:**
  1. Memory leak across 3D pages (139 MB → 830 MB): cleared `window.__engine` on `SceneView` unmount and called `renderer.forceContextLoss()` in `AnatomyEngine.dispose()`.
  2. `#/plan` dark-on-dark contrast & narrow textareas: fixed with theme variables (`--surface`, `--text`, `--surface-2`) and print styles in `PlanPage.tsx` / `poster.css`.
  3. Button long-press `Copy / Select all` popup: disabled via `user-select: none` on buttons/nav controls in `styles.css`.
  4. Loading overlay (`.stage-msg`) overlapping story title: moved to top (`align-content: start`).
  5. Mobile 3D FPS & realism: capped mobile `pixelRatio` to `1.5` (`1.25` lite) in `AnatomyEngine.ts`; enhanced tissue subsurface rim & clearcoat wetness in `material.ts`; slightly lifted stage fill light (`0.55`) and added crisp border/contrast to floating thoughts (`wordTexture`) in `Stage.ts`.

### 2026-12-24 · Windows 11, Node 24.18, Chrome · `feature/work` (PC wrap-up before APK)

- **Passed:** `npm run format:check`, `npm run content`, `npm run typecheck` (0 errors), `npm run build` (`index.js` 1105 KB → 550 KB after lazy `sources` chunk), `npm run stills -- --missing` (all 13 missing `bs-*` + 4 `fv-outdoor-*` + 4 fixed scenes drawn), `npm test` (43 files, 1,191 tests passed).
- **Done on PC:** all open source-fixes applied and script removed; `tools/stills.mjs` fixed to use `#/body/pounding` for `bs-*` enlarged views; `hm-small-3` pose fixed (`seats.test.ts` `KNOWN` cleared); `heartPhase` breath variation; safety framing (`lo-close-3`, `af-brain-4`, `af-close-5`); lazy `evidence.json` chunk; `fv-outdoor` scene; `PracticePage` vibrate; end-page companion tips; `#/plan` print note; `bd-smokeless-2016` citation; `tools/voice/say_as.json` completed (`make.py list` 0 missing); full Prettier format.
- **Waiting for owner OK:** `cd android`, `.\gradlew.bat assembleDebug` (final APK build).

### 2026-12-24 · Windows 11, Chrome 158 · `feature/work` at 6b3ca8ab

How: one suite at a time, `sh tools/e2e-each.sh <names>`; each log in `test-results/e2e/<name>.txt` (not committed).

- **Passed (70):** every suite except those below. `after-divorce` and `child-away` passed after their fixes.
- **Fixed on the PC this round:** the player stood still after a question when another step was chosen (7f48ff3f); things to touch fell off a phone screen (cb0a94e3, 6c83243f); the madrasa hostel logged an `add()` error (4aedff80); four tests looked for old words (6b3ca8ab).
- **Still failing:**
  - `two-mirrors`: `kapor can be reached at {"x":-2.8,"y":202.5}, the panel starts at 498.5`
  - `hurt-at-home`: `waiting for getByRole('heading', { name: 'নিজের মাপে' })` after a deep link to `hm-close`
  - `voice`: `page.waitForFunction: Timeout 20000ms exceeded` at `run.mjs:132` (`window.said.length > 0`)
- **Not yet rerun after the fixes:** `ways`, `body` (the run was stopped for the day)
