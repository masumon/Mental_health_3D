import assert from 'node:assert/strict';

export default async ({ lesson, btn, engine, until, step, clean, ready, LITE }) => {
  // Hasan's junction: the five things of this moment can be reached by touch, and each one brings colour back.
  const p = await lesson({ id: 'after-trauma', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 11);
  await step(p, 8);
  await p.getByText('হাসানকে এখনকার জিনিসগুলো').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const mark of ['sign', 'bell', 'guava', 'rail', 'feet']) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
  }
  for (const name of ['লাল সাইনবোর্ড', 'রিকশার ঘণ্টা', 'কাটা পেয়ারা', 'লোহার রেলিং', 'পায়ের নিচের মাটি']) await btn(p, name).click();
  await p.getByText('ঘড়িতে আবার চারটা কুড়ি').waitFor();
  clean(p);
};
