import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Three heads are opened, after somebody has chosen what to say to the one who is stuck.
  const p = await lesson({ id: 'all-eyes', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 7);
  await p.getByText('কেউ সবার সামনে আটকে গেলে').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'সময় নাও' }).click();
  await p.getByText('কাগজটা একটু স্থির').waitFor();
  await step(p, 4);
  await p.getByText('তিনটা মাথা স্পর্শ করে দেখো').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({ plate: 'নাঈমের মাথা', turn: 'হিমেলের মাথা', boat: 'জুঁইয়ের মাথা' })) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    if (mark === 'boat') await btn(p, name).click();
    else await p.mouse.click(at_.x, at_.y);
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('কেউ তার ভুল গুনছিল না').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'ae-outside');
  clean(p);
};
