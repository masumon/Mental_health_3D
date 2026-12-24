# Cloud Agent Full Audit Brief (2026-12-24)

> **ক্লাউড এজেন্টের জন্য নির্দেশনা:** এই পাতা এবং [docs/now.md](now.md) পড়ে পুরো কোডবেস, ৬২টি গল্প, ৩ডি/এনাটমি, ভয়েস ও UI/UX-এর একটি **পূর্ণাঙ্গ সার্জিক্যাল অডিট** করুন। মালিক জানতে চান: **এখনো কী কী সমস্যা/বাগ আছে এবং মূল চাহিদা অনুযায়ী কী কী বাকি আছে।**

## 1. What is already completed on PC (2026-12-24, up to `1efacd1d` / `main` `6c8b142f`)

Do **not** redo these; audit and verify them:

1. **Source fixes & content:** All remaining open fixes from `source-check-1` and `source-check-2` applied; `tools/review/source-fixes.{mjs,json}` removed; `bd-smokeless-2016` added to `tension`; content, specs, sheets, register, and `problems.json` rebuilt.
2. **Stills fix:** `tools/stills.mjs` fixed to render `bs-*` moments from `#/body/pounding` so enlarged parts (`skin-slice`, `blood-flow`, `nerve-gap`, `night-pool`) load; all 13 missing `bs-*` + 4 `fv-outdoor-*` + 4 safety/pose stills drawn.
3. **Safety & pose fixes:** `hm-small-3` pose set to `low` (`seats.test.ts` `KNOWN` cleared); `lo-close-3` moved from railing to `lit`; `af-brain-4` & `af-close-5` moved from `river` to `yard`; `AnatomyEngine.ts` `heartPhase` now varies with `breathPhase`.
4. **Job ৮ (bundle weight):** `evidence.json` split into lazy chunk (`src/content/sources.ts`, `src/ui/sources.tsx`); `index.js` dropped from `1,105 KB` to `557 KB` (`159 KB` gzip).
5. **Job ১০ additions:** `fv-outdoor` (government hospital outdoor queue) added to `first-visit`; `navigator.vibrate` in `PracticePage.tsx`; "পাশে থাকলে কী বলবেন" on `LessonPage.tsx` end screen; print-only `#/plan` (`src/ui/PlanPage.tsx`).
6. **Job ৪ (all 54 characters):** `FEELS` enabled for all 54 characters in `tools/people/build.mjs` and every `.glb` rebuilt from MakeHuman CC0 with 18 expression units + lip-sync (`people.test.ts` & `figure.test.ts` updated and passing).
7. **Job ৯খ (Libra-TTS Bengali voice):** `tools/voice/say_as.json` completed (0 missing in `make.py list`); `tools/voice/libra.py` updated for `onnx/` subfolder and `tokenizers 1.0` `.compile()`; 100 human-like Bengali lines (`calm` 18 + `panic-inside` 82, 3 MB) generated and packed into `public/voice/` & `src/content/voice-pack.json` with owner's permission recorded in `docs/assets-and-licences.md`.
8. **Real-phone surgical audit fixes (Vivo V2317, Android 15):**
   - Fixed 3D memory leak (`window.__engine = null` on `SceneView` unmount + `renderer.forceContextLoss()` in `AnatomyEngine.dispose()`).
   - Fixed `#/plan` contrast & full-width inputs (`PlanPage.tsx`, `poster.css`).
   - Added `user-select: none` on buttons/nav controls and calm glass/shadow/motion/typography polish (`styles.css`).
   - Moved `.stage-msg` loading overlay to top so it never overlaps story titles.
   - Capped mobile `pixelRatio` (`1.5` high / `1.25` lite) in `AnatomyEngine.ts`, enhanced tissue subsurface rim & clearcoat (`material.ts`), and lifted stage fill light (`0.55`) & floating thought contrast (`Stage.ts`).
9. **Job ১১ prep & formatting:** 62-lesson `docs/review/clinical-review.docx` (5,302 lines, 689 sources, 72 MB) generated; full Prettier format (`npm run format:check` green); `npm run typecheck`, `npm run build`, and `npm test` (43 files, 1,191 tests) all green; Debug APK built (`158.2 MB`, `app-debug.apk`).

## 2. What the Cloud Agent must audit now (do not skip any item)

1. **Code, tests & browser E2E audit:**
   - Run `npm run typecheck`, `npm test`, `npm run build`, and browser E2E suites (especially `first-visit`, `panic-inside`, `hurt-at-home`, `low-mood`, `after-flood`, `calm`, `practice`, `body`, `inside`, `voice`, `access`, `offline`, `failure`).
   - Check if any test, route (`#/plan`, `#/sources`), lazy chunk, or newly rebuilt 54-character `.glb` has regressions, console errors, or visual defects.
2. **Requirements & Vision gap audit:**
   - Cross-check every row of [docs/requirements.md](requirements.md), [docs/vision.md](vision.md), [docs/pc-agent-work-list.md](pc-agent-work-list.md), and [docs/how-to-finish.md](how-to-finish.md) against the actual current code.
   - List every requirement that is still **open**, **partial**, or **not verified** (e.g., remaining 60 stories' Libra-TTS voice lines, `yusuf`/`meem` seated cloth gaps, `sakib`/`emon` own bodies, Job ৫ side-by-side calm vs fear bodies, Job ৬ remaining visual fixes in `docs/review/pictures.md` + full stills redraw, Job ৭ Blender realism, Job ১০ missing hospital phone-verified details & separate counsellor/imam characters, Job ১১ clinician review).
3. **3D, Anatomy & UX audit:**
   - Check `docs/review/pictures.md` against the current code (mark what is already fixed vs still broken).
   - Check safety rules in [AGENTS.md](../AGENTS.md#never) across all 62 stories and places (no ceiling fan / rope / railing / deep water / pills in low-mood frames, no promises of cure, no diagnosis, `REVIEW REQUIRED` intact).
   - Check bundle weight & mobile performance risks (`AnatomyEngine` chunk size, 54 `.glb` sizes — note `tanvir`, `chacha`, `karim`, `badol`, `imam` grew to ~1.4–1.5 MB after 18 morph units and may need hair/morph simplification for cheap phones!).
4. **Deliverable:**
   - Write a clear Bengali + English summary in `docs/review/cloud-audit-report.md` (grouped into: **Critical Bugs**, **3D/Visual & Performance Issues**, **Remaining Requirements by Priority**, and **Exact Next Action Plan**), link it at the top of `docs/now.md`, and push to `feature/work`.
