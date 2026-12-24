---
name: plate-scene
description: Turns the room of a story scene into a drawn picture with depth, with the people still live 3D over it. Use for step 6 and 8 of the implementation plan, or when a place is too heavy for a phone.
---

# Plate scene

Plan: [step 6](../../../docs/implementation-plan.md).

1. `node tools/plates.mjs <place>` draws colour and depth for every view the stories use.
2. Set `picture: 'plate'` in tools/content/<story>.source.mjs, then `npm run content`.
3. Put live and plate side by side, tall phone frame. Check: feet touch the floor, a table in front hides the legs, light comes from the same side.
4. Keep `live` when the room bends, is touched, or the camera walks.

**Done when** the owner cannot tell which is which, or likes the plate better.
