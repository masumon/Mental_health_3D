import assert from 'node:assert/strict';

export default async ({ LITE, lesson, btn, engine, until, step, clean, ready }) => {
  // Sufia's yard: the five things for the bag can be reached by touch, and the yard grows quiet.
  const p = await lesson({ id: 'after-flood', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 7);
  await p.getByText('সুফিয়ার ব্যাগে জিনিসগুলো').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const mark of ['papers', 'food', 'medicine', 'torch', 'numbers']) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
  }
  for (const name of ['দরকারি কাগজ', 'শুকনো খাবার', 'রোজকার ওষুধ', 'টর্চ', 'ফোন নম্বরের কাগজ']) await btn(p, name).click();
  await p.getByText('এখন মেঘ দেখলে আগে খবর শুনব').waitFor();
  clean(p);
};
