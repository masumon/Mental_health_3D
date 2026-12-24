---
name: polish-scene
description: 'Makes an existing scene look real and alive: light, pose, camera, faces, cloth, movement. Use for job 6 of the work list, or when someone says a scene looks fake, stiff, empty or like a doll.'
---

# Polish a scene

Pages: [the look of each scene](../../../docs/scene-look/README.md), [visual direction, ten questions](../../../docs/visual-direction.md#একটা-দৃশ্য-শেষ-করার-আগে-দশটা-প্রশ্ন).

1. Watch the story once without touching anything. Write the three weakest scenes in [the work log](../../../docs/work-log.md).
2. Picture before: `npm run stills -- <line id>`, and keep a copy outside `public/`.
3. Ask why it looks false, in this order: where the eyes look, the hands, the light, what the body does with its weight, then surfaces.
4. Change one thing. Picture after, same line. Side by side: keep it or put it back.
5. A pose, camera or light change goes into `tools/content/<story>.source.mjs` or the place's file, never into generated JSON.
6. Three scenes a story, then the next story.

**Done when** the owner picks the after picture without being told which it is.
