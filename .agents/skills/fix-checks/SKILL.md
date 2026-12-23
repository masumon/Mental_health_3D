---
name: fix-checks
description: Runs every check on the owner's PC and repairs what is red. Use when npm run check, typecheck, tests, build or a browser suite fails, for job 1 of the work list, or when the owner pastes test-results/check.txt.
---

# Fix the checks

Pages: [testing](../../../docs/testing.md), [not-tested](../../../docs/not-tested.md).

1. `npm run check -- quick`. Read `test-results/check.txt` from the top: the first fault often causes the rest.
2. Take them in this order: `content`, `typecheck`, `build`, `test`, missing pictures, browser suites.
3. For each: find the cause, make the smallest change, run only that step again.
4. A wrong line in `src/content/lessons/*.json` is mended in `tools/content/<story>.source.mjs`, then `npm run content`.
5. "No picture" faults are not code faults: `npm run stills -- --missing`.
6. When quick is green: `npm run check` whole.

Never weaken, skip or delete a test to get green. If a test is wrong, say why in the commit.

**Done when** `npm run check` is green and [not-tested](../../../docs/not-tested.md) has the date and the machine.
