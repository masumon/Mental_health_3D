---
name: next-step
description: Does the next unfinished piece of the app from docs/implementation-plan.md, end to end, with few tokens. Use when the owner writes /next-step, "নির্দেশনা পড়ুন", "কাজ শুরু করুন" or "চালিয়ে যান", or opens a new chat with nothing else.
---

# Next step

One chat does one piece. Answer the owner in short, plain Bengali.

## 1. Find it

1. `git status --short`. If the owner has changes of their own, keep them and say so. Then `git switch feature/work` and `git pull --ff-only`.
2. `npm ci` only if `node_modules` is missing or `package-lock.json` changed.
3. In `docs/implementation-plan.md`, search for "☐" and take the first row of the "অগ্রগতি" table. Read any "চলছে" line under the table: it says where the last chat stopped.
4. Find that step's heading by line number (`^## `) and read **only that section**. If it names one more page, read only the part it names.
5. Choose one numbered part of the step that fits one chat.

## 2. Tools: use what is there, install only what is missing

Look at the row for this step only. Run the check; if it answers, use it and install nothing.

| Step | Needs | Check | If missing (Windows) |
|---|---|---|---|
| all | Node 22+ | `node -v` | `winget install --id OpenJS.NodeJS.LTS` |
| all | Git | `git --version` | `winget install --id Git.Git` |
| all | Chrome or Edge | `npm run doctor` | Edge comes with Windows |
| 0, 1, 4, 6 | adb, Android Studio, SDK 36 | `npm run doctor` | `winget install --id Google.AndroidStudio`; the owner accepts Google's terms and installs SDK Platform 36 in its window |
| 6, 7 | Blender | `npm run doctor`, or look in `C:\Program Files\Blender Foundation` | `winget install --id BlenderFoundation.Blender.LTS.4.5` |
| 6 | FFmpeg | `ffmpeg -version` | `winget search ffmpeg`, then the build that the FFmpeg site links to |
| 7 | MPFB | Blender, Preferences, Get Extensions | the owner adds it there |

- **The owner says Blender and FFmpeg are already installed (25 December 2026).** If a check does not find one, look for its folder and use the full path before thinking of installing.
- The owner has allowed installing what a step needs, free programs only. Say in one line what goes in. A licence window, an account or anything that costs money is the owner's: stop and ask.
- No extra plugin, extension or MCP server. The browser tests and the stills are already in this repository.

## 3. Do it

1. Write the plan in five lines at most: what, which files, how it is proved. Then begin, without waiting.
2. Open the one skill that fits: `phone-speed`, `test-on-phone`, `body-layers`, `body`, `make-story`, `plate-scene`, `make-place`, `make-person`, `polish-scene`, `fix-checks`.
3. For a page or a control, `docs/prototype/` is the final look and behaviour, and wins over the plan where they differ. Search its README for that page and read only that part. Compare at 390 x 844 (`npx vite docs/prototype --port 5199`).
4. Smallest change that does the job. A picture before, one after, from the same place.

## 4. Prove it

1. The tests you touched, then `npm run check -- quick`, then `npm run e2e -- <the suites you touched>` after a build.
2. Look at the before and after pictures: eyes, face, hands, weight on the feet, cloth, light. Not better: put it back.
3. For speed: a number from the owner's phone, 30 frames a second or more. No phone connected: write "not measured".
4. Run every line of the step's "পাস হবে যখন". Tick ☑ with the date only when all of them were run and passed. Otherwise write one "চলছে" line under the table: what is done, what is next, in which file.

## 5. Save it

1. In the same commit: one short entry in `docs/work-log.md`, anything untested in `docs/not-tested.md`, any outside file's licence in `docs/assets-and-licences.md`.
2. Commit, then push `feature/work`. `main` moves only when a whole step is ticked and typecheck, tests, build and the touched browser suites are green, and only by fast-forward. Never force-push.
3. Answer in six lines at most: what changed, what the owner can see and where, what was run and its result, what was not tested, what is next. End with: "`/clear` দিন, তারপর `/next-step`"।

## Spend few tokens

- Search first, then read the lines you need. Do not read whole: `docs/implementation-plan.md`, `docs/now.md`, `docs/evidence-register.md`, `src/content/lessons/*.json`, `src/content/evidence.json`, `docs/voice/`, model files, `dist/`.
- Send long output to a file in `test-results/` and read only the errors or the last 40 lines.
- No subagents, agent teams or background agents. At most four pictures a chat.
- Do not repeat a check that passed when nothing it covers has changed.
- The same thing failed three times: stop, and give the cause and two ways out.

## Stop and ask the owner only for

money; accounts; terms or a licence; release or a signing key; a new recorded voice; carrying the drawn rooms from step 6 to all stories in step 8; what only their eye, ear or phone can judge. Ask once, go on with what does not depend on it.
