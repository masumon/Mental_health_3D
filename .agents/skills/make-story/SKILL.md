---
name: make-story
description: Writes a new 3D story, or changes the lines, scenes or choices of one. Use for a new topic, a gap in a story, a new sourced line, or when asked to edit what someone says in a lesson.
---

# Make or change a story

Pages: [making-a-story](../../../docs/making-a-story.md) has every step and every place to register; [content-format](../../../docs/content-format.md) the fields; [quality bar](../../../docs/quality-bar.md) the measure. Model to copy: `tools/content/tension.source.mjs`.

1. Read the topic page in `docs/topics/` and its look in `docs/scene-look/`.
2. Open every source at its original page. Enter it in `src/content/evidence.json` with its limits. No source, no line.
3. Write the scenes in `tools/content/<story>.source.mjs`. Answer the four questions of the [main focus](../../../AGENTS.md#the-main-focus-49) by picture first.
4. Lines: 4 to 12 words, 110 characters at most. An inserted line gets its own id with a letter, so that later ids do not move.
5. `npm run content`, register, `npm run typecheck`, `npm test`, `npm run build`.
6. Watch it whole, on a phone shape and a wide one. Then `npm run stills -- --missing`, `npm run specs`, `npm run sheets`.

Reread [Never](../../../AGENTS.md#never) before the first line and after the last picture.

**Done when** the checks are green, every scene was looked at, and what was not is in [not-tested](../../../docs/not-tested.md).
