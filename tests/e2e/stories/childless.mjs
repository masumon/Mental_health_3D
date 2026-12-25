import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Shahida's quilt: three questions pull at its threads, and three touches let them go.
  const p = await lesson({ id: 'childless', settings: { ...LITE, muted: true, speed: 1.5 } });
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
    [4, 'আপনার কোনটা চেনা লাগে?', 'নিজেকে দোষ দেওয়া', /দোষ আপনার/, 'ch-tugs'],
    [8, 'আপনি মামুনের জায়গায় হলে', 'আজ থাক', /দুজনের হয়ে বলা/, 'ch-help'],
  ]) {
    await step(p, at_);
    await p.getByText(ask).waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: pick }).click();
    await p.getByText(reply).waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, next);
  }
  await step(p, 5);
  await p.getByText('তিনটা সুতা একটা একটা করে').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({ 'tug-ask': 'সুখবর কবে?', 'tug-blame': 'দোষ বউয়ের', 'tug-quiet': 'মামুনের চুপ থাকা' })) {
    if (mark === 'tug-ask') {
      const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
      assert.ok(
        at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
        `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
      );
    }
    await btn(p, name).click();
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('কাঁথাটা ছেঁড়েনি').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'ch-outside');
  await step(p, 9);
  await p.locator('a[href="tel:999"]').first().waitFor({ timeout: 240000 });
  clean(p);
};
