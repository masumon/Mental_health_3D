---
name: phone-speed
description: Measures and fixes slow 3D on a phone. Use when a scene is slow, hot, or freezes, or after adding anything to a scene.
---

# Phone speed

Plan: [step 1](../../../docs/implementation-plan.md).

1. Measure first: same phone (no phone: the same emulator, marked "emulator", see [test-on-phone](../test-on-phone/SKILL.md)), same line, 60 seconds, both qualities. Write it in docs/scene-measure.md.
2. Look for the cause in this order: resolution, triangles in frame, draw calls, shadows, new shaders compiled mid-scene.
3. Change one thing. Measure again. No gain, put it back.
4. Never switch `shadowMap.enabled` or the model files while a scene plays.

**Done when** the same line runs at 30 frames a second or more on a real phone, and the number is written down. With the emulator only: it is faster than before on the same emulator, and the phone line stands in docs/not-tested.md.
