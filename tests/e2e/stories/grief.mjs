import assert from 'node:assert/strict';

export default async ({ LITE, lesson, btn, engine, until, step, clean, ready }) => {
  // Zohra's yard: the five things of the man who died can each be reached, and the light ends among the living.
  const p = await lesson({ id: 'grief', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 7);
  await p.getByText('প্রতিটায় একটা গল্প').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const mark of ['cup', 'cap', 'umbrella', 'sandals', 'chair']) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
  }
  for (const name of ['চায়ের কাপ', 'সাদা টুপি', 'কালো ছাতা', 'স্যান্ডেল', 'খালি চেয়ার']) await btn(p, name).click();
  await p.getByText('আলোটা এখন মানুষের মাঝখানে').waitFor();
  clean(p);
};
