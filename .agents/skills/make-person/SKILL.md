---
name: make-person
description: 'Builds or improves a 3D person: a true child or teenager''s body, face, hands, clothes, hair, expressions. Use for jobs 3, 4 and 7 of the work list, src/stage/young.ts, or tools/people.'
---

# Make a person

Pages: [3D technology](../../../docs/3d-technology.md) §1 to §8, [visual direction](../../../docs/visual-direction.md), what to install: [needs](../../../docs/needs.md).

1. One person at a time. Picture before, from a named `shot`.
2. The source files of MakeHuman stay outside this repository. `node tools/people/build.mjs <folder> <name>` builds one.
3. Describe the person in `tools/people/people.mjs`: age, build, clothes, face. Resemble nobody real, use no photograph.
4. When a child has a body of their own, take their row out of `BORROWED` in `src/stage/young.ts`.
5. Check beside a grown person, seated and standing, from the side, in their own story.
6. Under about 30,000 triangles, no texture above 1024 px.

**Never:** an unclothed figure of anyone in any file, folder or picture, children above all. The body under the clothes is removed by the build; keep it so.

**Done when** the owner, shown before and after unlabelled, picks the after, and speed has not dropped.
