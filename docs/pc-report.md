# What the PC ran, and what waits for it

The meeting place of the cloud agent and the PC agent ([cloud-agent.md](cloud-agent.md)). Newest on top. No personal details: anyone can read this repository.

## Last commit the PC tested

**`a8cb5e08`** (2026-12-24). The PC agent starts each session with `git fetch && git log --oneline a8cb5e08..origin/feature/work` to see what others did since, then runs what is waiting below. It changes this number after every test round.

## Waiting for the PC

The cloud agent adds a line here for each thing to run; the PC agent moves it to its results when done.

- [ ] `npm run build`, then `sh tools/e2e-each.sh ways body` (fixed in 6b3ca8ab, not rerun)
- [ ] `npm run stills` (all): the shader fix of 4d2dae9f changes every scene with the light beam; then `python tools/review/changed.py <copy of the old stills>` and look at the changed ones
- [ ] Gradle: `cd android`, `.\gradlew.bat assembleDebug`, alone, with nothing else running

## For the owner

- GitHub Actions stays off until the card on the account passes its check (Settings → Billing → Payment information). The plan is Free and nothing is owed. The owner will look later.

## Cloud results

### 2026-12-24 · Rakib's face (Linux, Chromium with software 3D)

- typecheck 0 errors, unit tests 1029 passed, build green, browser suite `panic-inside` passed; no other suite was run for this change
- stills redrawn: `in-onset-3`, `in-onset-5`, `in-thoughts-4b`, `in-companion-2`, `in-companion-3`, `in-steps-7`. The other stills that show Rakib are from before; the full redraw covers them

## PC results

### 2026-12-24 · Windows 11, Chrome 158 · `feature/work` at 6b3ca8ab

How: one suite at a time, `sh tools/e2e-each.sh <names>`; each log in `test-results/e2e/<name>.txt` (not committed).

- **Passed (70):** every suite except those below. `after-divorce` and `child-away` passed after their fixes.
- **Fixed on the PC this round:** the player stood still after a question when another step was chosen (7f48ff3f); things to touch fell off a phone screen (cb0a94e3, 6c83243f); the madrasa hostel logged an `add()` error (4aedff80); four tests looked for old words (6b3ca8ab).
- **Still failing:**
  - `two-mirrors`: `kapor can be reached at {"x":-2.8,"y":202.5}, the panel starts at 498.5`
  - `hurt-at-home`: `waiting for getByRole('heading', { name: 'নিজের মাপে' })` after a deep link to `hm-close`
  - `voice`: `page.waitForFunction: Timeout 20000ms exceeded` at `run.mjs:132` (`window.said.length > 0`)
- **Not yet rerun after the fixes:** `ways`, `body` (the run was stopped for the day)
