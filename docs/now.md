# Now: read this first

The live board of this project. **Every agent and every developer reads this page before starting, and updates it before stopping.** It says where the work stands, who is doing what right now, what is next, and what to update at the end. Rules, limits and the Never list are in [AGENTS.md](../AGENTS.md); this page does not repeat them.

> **সংক্ষেপে:** কাজ শুরুর আগে এই পাতা পড়ুন। **ক্লাউড এজেন্টের পূর্ণাঙ্গ অডিট নির্দেশনা: [docs/cloud-audit-brief.md](cloud-audit-brief.md)**। নিচের "কে কী করছে" ছকে নিজের সারি লিখে push করুন, তারপর কাজ। শেষ হলে "শেষ করার আগে" তালিকা ধরে সব আপডেট করে নিজের সারি মুছুন। একসাথে কয়েকজন কাজ করলে কেউ অন্যের সারির ফাইলে হাত দেবেন না।
>
> **শেষ বাস্তবায়নের পরিকল্পনা, এখান থেকে কাজ ধরুন: [docs/implementation-plan.md](implementation-plan.md)**
>
> **PC-তে Claude Code: `/next-step` লিখলেই পরের কাজ শুরু হয় ([skill](../.agents/skills/next-step/SKILL.md)); এক chat-এ এক টুকরা, তারপর `/clear`।** ক্লাউড এজেন্টরা থেমে আছে, নিচের "Next" তালিকার **C** সারিও এখন PC-র; ক্রম পরিকল্পনার।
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

Rules when several work at once:

1. `git pull` before you write your row; if someone holds the files you need, take another job.
2. Work on `feature/work` only, in small commits. `git pull --rebase` before every push. Never force-push, never push to `main` except as [Rounds to main](#rounds-to-main) says.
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

Changed by the owner, 2026-12-24 05:33: finished work goes to `main` too, safely. **`main` moves only as a fast-forward to a commit of `feature/work`** (since 25 December by the PC agent, when a whole step of the plan is ticked; the cloud agents have stopped). Each round, at exactly that commit: `npm run typecheck`, `npm test` and `npm run build` are green, and every browser suite touched since the last `main` passes. If one fails, `main` stays where it is and the failing line goes to "Next" for whoever holds the file. `main` is fetched first each time.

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
