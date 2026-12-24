---
name: body-layers
description: Adds or changes a layer, organ, muscle, bone, vessel or hormone path in the 3D body. Use for step 4 of the implementation plan or when a feeling needs an organ the app does not show.
---

# Body layers

Plan: [step 4](../../../docs/implementation-plan.md). Facts: [body guide](../../../docs/body-guide.md).

1. Is it in BodyParts3D? Add its ids to a group in tools/assets/groups.json, asset `layers`, and build.
2. If it is not there, draw a path with `FlowPath` and say in its info that it is drawn.
3. Name, term, info and a source opened today go in src/content/anatomy.json.
4. Look at it in all four body ages, front and back, light quality.

**Done when** the part sits right in four ages, has a source, and the home page still does not load the file.
