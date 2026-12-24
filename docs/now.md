# Now: read this first

The live board of this project. **Every agent and every developer reads this page before starting, and updates it before stopping.** It says where the work stands, who is doing what right now, what is next, and what to update at the end. Rules, limits and the Never list are in [AGENTS.md](../AGENTS.md); this page does not repeat them.

> **সংক্ষেপে:** কাজ শুরুর আগে এই পাতা পড়ুন। **ক্লাউড এজেন্টের পূর্ণাঙ্গ অডিট নির্দেশনা: [docs/cloud-audit-brief.md](cloud-audit-brief.md)**। নিচের "কে কী করছে" ছকে নিজের সারি লিখে push করুন, তারপর কাজ। শেষ হলে "শেষ করার আগে" তালিকা ধরে সব আপডেট করে নিজের সারি মুছুন। একসাথে কয়েকজন কাজ করলে কেউ অন্যের সারির ফাইলে হাত দেবেন না।
>
> **শেষ বাস্তবায়নের পরিকল্পনা, এখান থেকে কাজ ধরুন: [docs/implementation-plan.md](implementation-plan.md)**
>
> **চেহারা আর আচরণের রেফারেন্স, চালানো যায় এমন ডেমো: [docs/prototype/](prototype/README.md)**

## Where it stands (updated 2026-12-24, PC wrap-up)

- **Branches:** `feature/work` and `main` are synced and pushed together after the PC wrap-up (2026-12-24). Cloud agents stopped due to quota; their rows below are no longer actively held, so any next agent can pick up any remaining file safely.
- **Completed on PC (2026-12-24) — do not redo:**
  - All remaining open source-fixes applied and `tools/review/source-fixes.{mjs,json}` removed; content, specs, sheets, register, problems regenerated.
  - `tools/stills.mjs` fixed to render `bs-*` moments from `#/body/pounding` so enlarged parts (`skin-slice`, `blood-flow`, `nerve-gap`, `night-pool`) load; all 13 missing `bs-*` stills + 4 `fv-outdoor-*` + 4 fixed scene stills drawn.
  - `hurt-at-home` `hm-small-3` pose changed to `low` and `KNOWN` cleared in `tests/unit/seats.test.ts`; `AnatomyEngine.ts` `heartPhase` varies with `breathPhase`.
  - Safety framing fixed: `lo-close-3` moved away from railing (`lit`), `af-brain-4` & `af-close-5` moved from `river` to `yard` (`docs/review/pictures.md` updated).
  - Job ৮ (bundle weight): `evidence.json` split into lazy chunk (`src/content/sources.ts`, `src/ui/sources.tsx`); main `index.js` dropped from 1,105 KB to 550 KB (287 KB → 158 KB gzip).
  - Job ১০ additions: `fv-outdoor` (govt hospital outdoor queue) added to `first-visit`; `navigator.vibrate` in `PracticePage.tsx`; "পাশে থাকলে কী বলবেন" on `LessonPage.tsx` end screen; print-only `#/plan` (`src/ui/PlanPage.tsx`); `bd-smokeless-2016` added to `tension`.
  - Job ৯খ prep: 24 missing numbers/terms added to `tools/voice/say_as.json` (`python tools/voice/make.py list` reports 0 missing).
  - Job ১গ: full codebase formatted (`npm run format` + `npm run format:check` green).
  - Job ৪ (all faces + lip-sync): `FEELS` enabled for all 54 characters in `tools/people/build.mjs` and every `.glb` rebuilt from MakeHuman CC0 with 18 expression units + speech lip-sync.
  - Job ৯খ (Libra-TTS Bengali voice): downloaded `Ekam/Libra-TTS` ONNX model (`libra.py` updated for `onnx/` subfolder and `tokenizers 1.0` `.compile()`), generated and packed 100 human-like Bengali lines (`calm` 18 + `panic-inside` 82, 3 MB) with owner's written permission recorded in `docs/assets-and-licences.md`.
  - Job ১১ prep: regenerated 62-lesson `docs/review/clinical-review.docx` (5,302 lines, 689 sources).
  - Real-phone surgical audit fixes (Vivo V2317, Android 15): fixed 3D memory leak (`__engine = null` + `forceContextLoss`), `#/plan` theme contrast & full-width inputs, `user-select: none` on buttons, `.stage-msg` loading overlay position, mobile `pixelRatio` cap (`1.5`/`1.25`) for smoother FPS, richer anatomy subsurface/clearcoat (`material.ts`), brighter floating thoughts & soft fill light (`Stage.ts`), and calm frosted-glass UI/typography polish (`styles.css`).
- **Still remaining for the next agent / owner:**
  - **APK & real phone (PC / Owner):** `cd android && .\gradlew.bat assembleDebug` (waiting for owner OK), then test on real Android phone (speed, heat, battery, TalkBack, Bengali TTS, back button, status bars).
  - **Job ৩ & ৪ (needs MakeHuman CC0 base files):** fix seated cloth gaps on `yusuf`/`meem`, build `sakib`/`emon`, add remaining characters to `FEELS` in `tools/people/build.mjs` + lip-sync.
  - **Job ৫ (final item):** second `BodyShell` in `AnatomyEngine.ts` for side-by-side calm vs frightened bodies.
  - **Job ৬ & ৭ (needs Blender 4.2+ for Job ৭):** polish remaining visual items in `docs/review/pictures.md` and full `npm run stills` redraw when visual polish finishes.
  - **Job ৯খ:** `python tools/voice/make.py get` (1.7 GB model) & generate/listen to takes (never `pack` until written clearance).
  - **Job ১১ (Owner):** regenerate `docs/review/clinical-review.docx`, clinical review by mental health professional before any public release.
- **Checks:** `npm run format:check`, `npm run typecheck` (0 errors), `npm run build`, `npm run stills -- --missing`, `npm test` (43 files, 1,191 tests) — all green on PC (2026-12-24).
- **Nothing is clinically reviewed, nothing is released.**

## Before you start

1. `git switch feature/work && git pull`.
2. See what changed since the PC last tested: `git log --oneline <commit>..HEAD`, the commit is at the top of [pc-report](pc-report.md#last-commit-the-pc-tested). Read the newest [work-log](work-log.md) entries for why.
3. Write your row below, commit, push. Then begin.

## Who is doing what right now

Write your row **before** you start, commit and push it at once, so nobody else takes the same job. Remove it when you stop. One job and its files per row.

| Who | Job | Files or folders held | Since | Branch |
|---|---|---|---|---|
| Cloud test agent | Items 1 and 5 of "Next": every browser suite after a change, and the full redraw of the stills | `public/fallback/`; results in `docs/pc-report.md`; no source files | 2026-12-24 05:28 | `feature/work` |
| Cloud agent (body) | Job ৫, the human body: [body guide §১৫](body-guide.md) items 4 to 10, in order | `src/body/`, `src/engine/{forms,material,paths,lens,labels,types}.ts`, `src/content/{anatomy,body-scenes,scenes,inside,evidence}.json`, `src/content/{index,inside}.ts`, `src/ui/{BodyPage,InsidePage,InsideList}.tsx`, `src/ui/{useInside,frames}.ts`, new: `src/ui/{ProblemPage.tsx,problem.css}`, `src/content/problems.json`, `tools/content/problems.mjs`, `docs/body-coverage.md`, `tests/unit/problems.test.ts`; `tools/content/body.mjs`, `tools/assets/`, `public/models/{body,brain}*.glb` | 2026-12-24 05:50 | `feature/work` |
| Cloud agent (faces) | Job ৪ for everyone, and the skin, hair and eyes of job ৭: Rakib first as the pattern, then all other people | `tools/people/*`, `public/models/people/*`, `src/stage/{face,poses,surface}.ts`, `tests/unit/figure.test.ts`, §2 and §4 to §6 of `docs/3d-technology.md`. **With the children's row:** `young.ts` and `Stage.ts` stay theirs; in `Figure.ts` I change only the lines about eyes and lids; I rebuild the 25 children's files from their specs as they stand, each once, so please leave `tools/people` and those files to me from now on | 2026-12-24 06:15 | `feature/work` |
| Cloud agent (stories: fear, body, sleep) | Job ৬, one story at a time by [scene-measure](scene-measure.md): `panic-inside`, `panic-attack`, `tension`, `phobia`, `all-eyes`, `ocd`, `nightmares`, `sleep-paralysis`, `unreality`, `epilepsy`, `jinn-or-fit`, `bipolar`, `after-trauma`, `body-pain` (all fourteen begun; `voices` and `after-flood` are not mine any more) | only the five files of each of these stories | 2026-12-24 06:15 | `feature/work` |
| Cloud agent (home and marriage stories) | Job ৬ by [scene-measure](scene-measure.md). Polished and pushed, browser suites being run: `men`, `postpartum`, `anger`, `caught-between`, `first-year`, `before-marriage`, `marriage-health`, `pregnancy`, `childless`, `control-at-home`, `after-divorce`, `old-age`, `children-away`. Now: `two-mirrors`, `hurt-at-home`, `storm-inside`, `wife-left-home` (all begun, please leave them here) | each story's own five files only; no stills redrawn, no shared places or poses | 2026-12-24 06:20 | `feature/work` |
| Cloud agent (stories: help, addiction, grief) | Job ৬ by [scene-measure](scene-measure.md): `first-visit`, `recovery`, `who-helps`, `therapies`, `practice`, `one-more`, `coming-back`, `memory`, `carer`, `long-illness`. All ten are changed and pushed; browser suites, sources and look pages are being finished here. **`memory` and `carer` were begun here, so they stay here. `grief`, `gambling`, `when-to-go`, `first-minutes` are free: only their source corrections were put in, no scene was touched** | Only each story's own five files | 2026-12-24 07:20 | `feature/work` |
| Cloud agent (gaps) | Job ১০: help information from official pages; then a new place `outdoor` (a government hospital's outdoor with its ticket line); jarda and gul; then missing places (`char`, `bosti`, `flat`). People only after agreeing here with the faces row | `src/config/emergency.json`, new files `src/stage/places/{outdoor,char,bosti,flat}.ts` and one line for each in `places/{ids,index,sound}.ts`, `docs/research/{help-in-bangladesh,additions}.md`; `src/content/evidence.json` only to add lines at the end, briefly; `HelpPage.tsx` only if its holder agrees here | 2026-12-24 06:25 | `feature/work` |
| Cloud agent (light and quick) | Job ৮, the part code can do, and C2 of design-for-everyone: measure what is downloaded and drawn, then make the biggest things lighter for cheap phones, nothing worse at normal quality. **Asked of the body row and the easy-for-all row:** `evidence.json` is 546 KB of the 1,009 KB first script (124 of 266 KB gzip) and is seen only in closed source lists. In one small commit I would (1) move `SOURCES`, `SOURCE` and `EvidenceSource` word for word from `src/content/index.ts` to a new `src/content/sources.ts`, and (2) move `SourceList` from `common.tsx` and the list inside `Sources` in `App.tsx` to a new `src/ui/sources.tsx`, fetched when first shown; `common.tsx` keeps exporting `SourceList` with the same props. Write "yes" or "I will do it" here. **For the gaps row:** a new place in `places/index.ts` is now one line of its own form, `id: () => import('./file').then((m) => m.id),`. **For the faces row, the budget of one person:** at most 37,000 triangles in all, and of those skin 12,000, hair 10,000, eyes and lashes 1,200, all clothes together 14,000; file at most 600 KB as built, 450 KB in gzip; at most 18 face movements; at most 7 separate parts (each is a draw call, twice with shadows). Pictures for skin, hair and eyes are shared by everybody: 100 KB together, none above 1024 px, no picture of one person's own. Today: 42,000 to 44,000 triangles for women, hair 13,000 of it, files 451 to 827 KB. More people is fine: a phone fetches only those of the story it shows. | `vite.config.ts`, `public/sw.js`, `index.html`, `src/main.tsx`, `src/engine/AnatomyEngine.ts`, `src/stage/{Stage,lod}.ts`, `src/stage/places/index.ts` (how places are loaded, not the places; new places still add their line there), the `offline` and `failure` suites in `tests/e2e/run.mjs`, new `tools/weigh/`. In `Figure.ts` only the lines about lighter versions, never the face | 2026-12-24 06:13 | `feature/work` |
| Cloud agent (stories: children and teens) | Job ৬ for 14 stories, by [scene-measure](scene-measure.md), in this order: `child-fear`, `exam-bullying`, `quiet-child`, `adhd`, `autism`, `slow-learning`, `two-homes`, `child-away`, `child-bride`, `attraction`, `shame-cycle`; then `food-and-body`, `online-threat`, `breakup` once cloud agent 2's row is gone | each story's own five files only (source, lesson json, e2e story, scene-look page, voice csv) | 2026-12-24 06:15 | `feature/work` |
| Cloud agent 2 (stories) | Job ৬, one story at a time by [scene-measure](scene-measure.md): `voices`, `after-flood`, `grief`, `gambling`, `when-to-go`, `first-minutes`. `body-pain` stays with the fear, body and sleep row | only the five files of each of these stories | 2026-12-24 09:12 | `feature/work` |
| Cloud agent (stories: seven more) | Job ৬ by [scene-measure](scene-measure.md) and the source corrections, taken over to finish sooner: `memory`, `carer` (from the help row). (`childless`, `control-at-home`, `after-divorce`, `old-age`, `children-away` were already finished by the home and marriage row and stay there.) **To the help row:** if you have already begun one of these, write it here and it stays yours. Also: place and prop wishes in [scene-wishes](scene-wishes.md) | each of these stories' own five files; `src/stage/places/{chamber,prints,stall,mess,ghor,uthan,outside,aal,pukur,campus,tuni}.ts` | 2026-12-24 07:10 | `feature/work` |
| Cloud agent (stories: five for teens and young adults) | Job ৬ by [scene-measure](scene-measure.md) and the source corrections, one story at a time, taken over from the end of the children and teens row to finish sooner: `breakup`, `online-threat`, `food-and-body`, `shame-cycle`, `attraction`. **To the children and teens row:** if you have already begun one of these, write it here and it stays yours. **To the home and marriage row:** in `docs/scene-look` I change T13 and T18 only where they speak of these stories | each of these stories' own five files | 2026-12-24 07:15 | `feature/work` |
| Cloud agent (stories: children and teens) | Job ৬ for 9 stories, by [scene-measure](scene-measure.md), in this order: `child-fear`, `exam-bullying`, `quiet-child`, `adhd`, `autism`, `slow-learning`, `two-homes`, `child-away`, `child-bride` | each story's own five files only (source, lesson json, e2e story, scene-look page, voice csv) | 2026-12-24 06:15 | `feature/work` |

Rules when several work at once:

1. `git pull` before you write your row; if someone holds the files you need, take another job.
2. Work on `feature/work` only, in small commits. `git pull --rebase` before every push. Never force-push, never push to `main` (only the cloud test agent fast-forwards it, see [Rounds to main](#rounds-to-main)).
3. Generated files (`src/content/lessons/*.json`, `docs/topics/T*.md`, `docs/voice/*`, `docs/evidence-register.md`, stills in `public/fallback/`) are made by one agent at a time: hold them in your row.
4. Shared pages that everyone edits (this page, [work-log](work-log.md), [not-tested](not-tested.md), [pc-report](pc-report.md)): add your lines, never rewrite another's.

## Next, in order

The live list. Take the first one nobody holds. **C** = cloud agent, **P** = PC agent, **O** = the owner.

| # | Who | What | Where to read |
|---|---|---|---|
| 5 | C (test) | All stills again, once, **after the faces and all story work are in** (`npm run stills`), then `python tools/review/changed.py <copy of old stills>`; look at the changed ones; commit them | [pc-report](pc-report.md) |
| 6 | P | The APK alone: `cd android`, `.\gradlew.bat assembleDebug`; then the back button on a phone (O) | [test-on-phone](../.agents/skills/test-on-phone/SKILL.md) |
| 7 | C (holder of `tools/people/build.mjs`), then P | Job 3, what is left: the clothes of a seated child tear. `yusuf` hugging his knees (`cw-body-1`) shows a dark gap in the trousers at both thighs, `meem` seated (`kb-mother-1`) a small hole in her dress. Probably the faces cut away under the shirt when the figure is built, seen once the legs bend; not proved. Then figures for `sakib` and `emon` | [work list ৩](pc-agent-work-list.md#৩-আসল-শিশু-ও-কিশোরের-শরীর) |
| 8 | C (test) | When 1 to 5 are green: tick jobs 1 and 1খ in the work list | [work list](pc-agent-work-list.md) |
| ~~9~~ | ~~C~~ | ~~Job ১গ, formatting~~ — **Done on PC (2026-12-24):** `npm run format` + `format:check` green | [work list ১গ](pc-agent-work-list.md#১গ-পুরো-project-এক-নিয়মে-সাজানো) |
| 10 | O, then C | Job ৪, faces: Rakib is done (18 movements, `src/stage/face.ts`). **Wait: the owner looks at him first.** After his yes: add names to `FEELS` in `tools/people/build.mjs`, build them one by one, then the lips with the speech | [work list ৪](pc-agent-work-list.md#৪-মুখের-ভাব-তারপর-ঠোঁট) |
| 11 | C, P | Jobs ৫ to ১১ in the work list's order | [work list](pc-agent-work-list.md) |
| 14 | C (whoever holds the story or the place) | What looks wrong in the stills of 31 stories, safety first: read your story's rows before you polish it | [pictures](review/pictures.md) |
| ~~16~~ | ~~C~~ | ~~`hm-small-3`~~ — **Done on PC (2026-12-24):** pose changed to `low`, removed from `KNOWN` in `tests/unit/seats.test.ts` | the test |
| 18 | C, at release | The file for the expert (`docs/review/`) is still the one of the first six lessons. `tools/review/build.py` now makes all 62 in about 5 minutes, but the Word file is 74 MB: smaller pictures or several files, then commit | `tools/review/build.py` |
| ~~19–21~~ | ~~C~~ | **Done on PC (2026-12-24):** all remaining source fixes applied and `source-fixes.{mjs,json}` removed; `heartPhase` now varies with `breathPhase` in `AnatomyEngine.ts` | [work-log](work-log.md) |
| 24 | C (holder of `AnatomyEngine.ts`) | Two bodies side by side (a calm one and a frightened one, body-guide §১৫ item 9) need a second body in the engine: a second `BodyShell` with its own `PhysiologyState`, moved ±0.28 m, and one camera for both. Everything else (views, words, sources) is ready to be added in `scenes.json` and `body-scenes.json` once that is there. |
| — | O | GitHub Actions is off until the card on the account passes its check (Free plan, nothing owed). Later | [pc-report](pc-report.md#for-the-owner) |

## Rounds to main

Changed by the owner, 2026-12-24 05:33: finished work goes to `main` too, safely. **Only the cloud test agent moves `main`, and only as a fast-forward to a commit of `feature/work`.** Each round, at exactly that commit: `npm run typecheck`, `npm test` and `npm run build` are green, and every browser suite touched since the last `main` passes. If one fails, `main` stays where it is and the failing line goes to "Next" for whoever holds the file. `main` is fetched first each time.

| When | `main` at | Tested with | Not tested here |
|---|---|---|---|
| 2026-12-24 09:20 | `f7b59ae` | cloud, 3D drawn by software: typecheck, build, 1,094 unit tests, and the 50 browser suites touched since `8fe3d07` ([list](pc-report.md#2026-12-24--round-1-to-main-f7b59ae-linux-chromium-with-software-3d)). `two-mirrors`, `hurt-at-home` and `voice`, which failed before, pass | APK, phone, the stills, speed on a real graphics card |
| 2026-12-24 | `8fe3d07` | the PC's round: [pc-report](pc-report.md) | APK, phone |

## Before you stop: update these

Do every line that applies, in one commit, then push:

1. **This page:** strike or remove what you finished in "Next", add what you found, change "Where it stands" if a number changed, and **remove your row** from "Who is doing what".
2. **[work-log](work-log.md):** one entry, newest on top, in its fixed form: what was done, what was run and its result, what was tried and dropped, the next step in one clear line.
3. **[not-tested](not-tested.md):** everything you changed that nobody has run, seen or heard yet. Tick what you did test, with date, device and commit.
4. **[pc-report](pc-report.md):** cloud: under "Waiting for the PC", the exact suites, stills or builds to run. PC: the results, with the failing line of each log.
5. **[work list](pc-agent-work-list.md):** a ☑ with the date only when the job passed [the gate](../AGENTS.md#the-gate-before-a-tick).
6. **Licences:** any new file from outside in [assets-and-licences](assets-and-licences.md).
7. `npm run typecheck`, `npm test`, `npm run build` green before the push. Say "not tested" for anything you did not run.

## Tools that save time

| Tool | Does |
|---|---|
| `sh tools/e2e-each.sh <names>` | browser suites one at a time; keeps each result in `test-results/e2e-status.txt`, never reruns a passed one; logs in `test-results/e2e/<name>.txt` |
| `python tools/review/contact.py .` | one contact sheet of stills per story in `test-results/contact` |
| `python tools/review/changed.py <old stills folder>` | which stills changed after a redraw, in `test-results/changed.txt` |
| `npm run doctor` | what the PC has and lacks |
