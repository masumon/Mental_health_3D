import assert from 'node:assert/strict';

export default async ({ LITE, lesson, at, btn, engine, until, step, clean, ready }) => {
  // A wooden wheel with four tiny rooms: four small things touched slow it down.
  const p = await lesson({ id: 'shame-cycle', adult: true, settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  const n = await p.locator('.steps button').count();
  assert.equal(n, 10);
  for (let i = 1; i <= n; i++) {
    await step(p, i);
    await p.waitForTimeout(250);
    assert.equal(
      await p.evaluate(() => {
        const c = document.querySelector('.stage canvas');
        return c.width > 0 && getComputedStyle(c).visibility;
      }),
      'visible',
      `scene ${i} is drawn`,
    );
  }
  for (const [at_, ask, pick, reply, next] of [
    [2, 'কোন ঘরটা আপনার চেনা?', 'থামতে চাই, পারি না', /সাহায্য নেওয়ার সময়/, 'sc-brain'],
    [6, 'বন্ধু এ কথা বললে আপনি কী বলতেন?', 'আমি শুনছি', /বিচার নয়/, 'sc-law'],
  ]) {
    await step(p, at_);
    await p.getByText(ask).waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: pick }).click();
    await p.getByText(reply).waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, next);
  }
  await step(p, 8);
  await p.getByText('সামনের চারটা জিনিস').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({ note: 'খাতা', basket: 'ঝুড়ি', ball: 'ফুটবল', seed: 'চারা' })) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    await btn(p, name).click();
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('চাকাটা এখন ধীর').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'sc-help');
  clean(p);
};
