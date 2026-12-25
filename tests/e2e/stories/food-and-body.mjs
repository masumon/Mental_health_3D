import assert from 'node:assert/strict';

/** Zara's plate: every pebble can be reached above the panel, and the plate is only a plate again when all are touched. */
export default async ({ lesson, btn, engine, until, step, clean, ready, LITE }) => {
  const p = await lesson({ id: 'food-and-body', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 7);
  await p.getByText('জারার থালা থেকে পাথরগুলো নামান। একে একে স্পর্শ করুন।').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  const marks = { goron: 'শরীরের কথা', tulona: 'তুলনা', rong: 'রঙের কথা', biye: 'বিয়ের কথা' };
  for (const mark of Object.keys(marks)) {
    const at = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at.x > canvas.x && at.x < canvas.x + canvas.width && at.y > canvas.y && at.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at)}, the panel starts at ${panel.y}`,
    );
  }
  for (const name of Object.values(marks)) await btn(p, name).click();
  await p.getByText('থালাটা এখন আবার শুধুই থালা।').waitFor();
  clean(p);
};
