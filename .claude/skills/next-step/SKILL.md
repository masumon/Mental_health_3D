---
name: next-step
description: Does the next unfinished piece of the app from docs/plan.md, end to end, with few tokens. Use when the owner writes /next-step, "নির্দেশনা পড়ুন", "কাজ শুরু করুন" or "চালিয়ে যান", or opens a new chat with nothing else.
---

# Next step

One chat does one piece. Answer the owner in short, plain Bengali.

## 1. Find it

1. `git status --short`. If the owner has changes of their own, keep them and say so. Then `git switch feature/work` and `git pull --ff-only`.
2. `npm ci` only if `node_modules` is missing or `package-lock.json` changed.
3. In `docs/plan.md`, take the first row of the "দ্রুত পথ" table marked ☐ (it goes before the "অগ্রগতি" table, which only keeps the state of each part). Skip ☑ (done) and ◐ (only the real-phone lines are left; it counts as done for the steps that need it). Read any "চলছে" line under the table: it says where the last chat stopped.
4. Find that step's heading by line number (`^## `) and read **only that section**. If it names one more page, read only the part it names.
5. Do the whole row in this chat. If it does not fit, stop at a clean commit and write the "চলছে" line. Follow "কম token, দ্রুত কাজ" under the table: no planning-only commits, scripts instead of reading, questions kept for the owner's two looks.
6. **A real phone in `adb devices` comes first** (the owner, 25 December 2026, evening): test there, not on the emulator, by the rules in `CLAUDE.md`, and take the waiting lines of `docs/not-tested.md`, "ফোন হাতে এলে", that belong to the step. No phone: the emulator, and never stop or wait for a phone.

## 2. Tools: use what is there, install only what is missing

Look at the row for this step only. Run the check; if it answers, use it and install nothing.

| Step | Needs | Check | If missing (Windows) |
|---|---|---|---|
| all | Node 22+ | `node -v` | `winget install --id OpenJS.NodeJS.LTS` |
| all | Git | `git --version` | `winget install --id Git.Git` |
| all | Chrome or Edge | `npm run doctor` | Edge comes with Windows |
| 0, 1, 4, 6 | adb, Android Studio, SDK 36 | `npm run doctor` | `winget install --id Google.AndroidStudio`; the owner accepts Google's terms and installs SDK Platform 36 in its window |
| 0, 1, 2, 4, 6, 8 | an emulator (the owner has one) | `emulator -list-avds` | see `test-on-phone`; a new system image has a licence, so the owner adds it |
| 6, 7 | Blender | `npm run doctor`, or look in `C:\Program Files\Blender Foundation` | `winget install --id BlenderFoundation.Blender.LTS.4.5` |
| 6 | FFmpeg | `ffmpeg -version` | `winget search ffmpeg`, then the build that the FFmpeg site links to |
| 7 | MPFB | Blender, Preferences, Get Extensions | the owner adds it there |

- **The owner says Blender and FFmpeg are already installed (25 December 2026).** If a check does not find one, look for its folder and use the full path before thinking of installing.
- The owner has allowed installing what a step needs, free programs only. Say in one line what goes in. A licence window, an account or anything that costs money is the owner's: stop and ask.
- A free library or tool that is clearly better may come in; write its licence in `docs/assets-and-licences.md`. Plugins, extensions and MCP servers spend tokens in every chat, so add none: the browser tests and the stills are already in this repository.

## 3. Do it

1. Write the plan in five lines at most: what, which files, how it is proved. Then begin, without waiting.
2. Open the one skill that fits: `phone-speed`, `test-on-phone`, `body-layers`, `body`, `make-story`, `plate-scene`, `make-place`, `make-person`, `polish-scene`, `fix-checks`.
3. For a page or a control, `docs/new-look.md` is the final look, layout and sizes, and wins wherever pages differ; read its part 2 and the row of your page. For behaviour it does not cover, use `docs/prototype/`: search its README for that page and read only that part. Compare at 390 x 844 (`npx vite docs/prototype --port 5199`).
4. The smallest change that gives the best result, by the plan's way or a better one (below). A picture before, one after, from the same place.

### A better way is welcome

The owner said on 25 December 2026: use better technology or a better plan freely, and fix or improve any gap you find, without asking, as long as the app's aim holds. The plan's method is a starting point, not a limit.

- Say in one or two lines why it is better. Prove it with a before and after: picture, number or test. Not better: keep the old way.
- Write the new way into the plan and `docs/work-log.md`, so that the next chat follows it. Too big for this chat: add a ☐ row to the "অগ্রগতি" table in the right place, and go on.
- Look and behaviour: improve freely inside `docs/new-look.md`. A change to the navigation or overall look is shown to the owner as before and after pictures.
- Not changed by this: "Never" in `CLAUDE.md`, zero cost, and what is asked of the owner below.

## 4. Prove it

1. The tests you touched, then `npm run check -- quick`, then `npm run e2e -- <the suites you touched>` after a build.
2. Look at the before and after pictures: eyes, face, hands, weight on the feet, cloth, light. For a page: nothing cut, crooked, blurred or pale on pale, by day and by night; it should calm. Not better: put it back.
3. For speed: measure before and after on the emulator and write "emulator" beside each number. It only compares; it never proves 30 frames a second on a phone. That line waits for the phone.
4. Run every line of the step's "পাস হবে যখন". Tick ☑ with the date only when all of them were run and passed. Mark ◐ with the date when all but the real-phone lines were run and passed, and see that those lines stand in `docs/not-tested.md`, "ফোন হাতে এলে". Otherwise write one "চলছে" line under the table: what is done, what is next, in which file.

**While the browser suites run, do not sit and wait** (the owner, 25 December 2026): commit the finished piece without pushing, start the suites in the background, and begin the code of the next number. What may and may not be touched meanwhile is in `docs/plan.md`, "পরীক্ষা পেছনে, code সামনে". Green: push the first commit. Red: put the new work aside and repair that first. Report the two pieces separately, and never let the first one's result stand for the second.

## 5. Save it

1. In the same commit: one short entry in `docs/work-log.md`, anything untested in `docs/not-tested.md`, any outside file's licence in `docs/assets-and-licences.md`.
2. Commit, then push `feature/work`. `main` moves only when a whole step is ticked and typecheck, tests, build and the touched browser suites are green, and only by fast-forward. A ◐ step stays on `feature/work`. Never force-push.
3. Answer in six lines at most: what changed, what the owner can see and where, what was run and its result, what was not tested, what is next. End with: "`/clear` দিন, তারপর `/next-step`"।

## Spend few tokens

- Search first, then read the lines you need. Tests: small ones while working, the big ones once at the end of a part (`docs/plan.md`, "কাজের নিয়ম"). Work that is not in the plan goes to its "পরামর্শ" table, not into the code.
- Do not read whole: `docs/implementation-plan.md`, `docs/now.md`, `docs/evidence-register.md`, `src/content/lessons/*.json`, `src/content/evidence.json`, `docs/voice/`, model files, `dist/`.
- Send long output to a file in `test-results/` and read only the errors or the last 40 lines.
- No subagents, agent teams or background agents. At most four pictures a chat.
- Do not repeat a check that passed when nothing it covers has changed.
- The same thing failed three times: stop, and give the cause and two ways out.

## Stop and ask the owner only for

money; accounts; terms or a licence; release or a signing key; a new recorded voice; carrying the drawn rooms from step 6 to all stories in step 8 (say then if the phone's number is still missing); what only their eye or ear can judge. Lines that need the real phone are not asked for: they wait in the list. Ask once, go on with what does not depend on it.
