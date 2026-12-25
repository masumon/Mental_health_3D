import assert from 'node:assert/strict';

export default async ({ LITE, lesson, btn, engine, until, step, clean, ready }) => {
  // Shafiq's bus stand: the five bars of the crossing can be reached by touch, and the gate opens.
  const p = await lesson({ id: 'coming-back', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 7);
  await p.getByText('সাদা দাগগুলো স্পর্শ করে').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const mark of ['doctor', 'talk', 'family', 'work', 'again']) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
  }
  for (const name of ['ডাক্তারের সঙ্গে শুরু', 'কাউন্সেলিং', 'ঘরের মানুষ', 'কাজ আর রুটিন', 'লম্বা সময়ের দেখা']) await btn(p, name).click();
  await p.getByText('গেট খুলে গেল').waitFor();
  clean(p);
};
