import assert from 'node:assert/strict';

// Shaon's phone: every scene is drawn, the three questions answer and go on, the cards can be touched and put down.
export default async ({ LITE, lesson, at, btn, engine, until, step, clean, ready }) => {
  const p = await lesson({ id: 'breakup', settings: { ...LITE, muted: true, speed: 1.5 } });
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
  for (const [scene, ask, pick, reply, next] of [
    [4, 'আপনার কোনটা চেনা লাগে?', 'নিজেকেই দোষ দিই', /সম্পর্ক দুজনের/, 'br-cards'],
    [8, 'আপনি তারেকের জায়গায় হলে কী বলতেন?', 'ঘুম আসছে না? আমি আছি।', /কোনো উপদেশ নেই/, 'br-help'],
  ]) {
    await step(p, scene);
    await p.getByText(ask).waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: pick }).click();
    await p.getByText(reply).waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, next);
  }
  await step(p, 5);
  await p.getByText('কার্ড তিনটা একটা একটা স্পর্শ করে').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({ old: 'পুরোনো ছবি', seen: 'শেষ কখন এসেছিল', draft: 'না পাঠানো লেখা' })) {
    if (mark === 'old') {
      const spot = await engine(p, (e, m) => e.screenPoint(m), mark);
      assert.ok(
        spot.x > canvas.x && spot.x < canvas.x + canvas.width && spot.y > canvas.y && spot.y < panel.y,
        `the card ${mark} can be reached: ${JSON.stringify(spot)}`,
      );
    }
    await btn(p, name).click();
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true');
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('টান আলগা হলো').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'br-outside');
  await step(p, 9);
  await p.locator('a[href="tel:999"]').first().waitFor({ timeout: 240000 });
  clean(p);
};
