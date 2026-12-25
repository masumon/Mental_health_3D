import assert from 'node:assert/strict';

// Sabbir's yard: every scene is drawn, both questions answer and go on, the lantern, the jug and the phone each calm a third of the storm.
export default async ({ LITE, lesson, at, btn, engine, until, step, clean, ready }) => {
  const p = await lesson({ id: 'storm-inside', settings: { ...LITE, muted: true, speed: 1.5 } });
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
    [5, 'আপনার বা কাছের কারও সঙ্গে কোনটা মেলে?', 'পরে লজ্জা লাগে', /শান্ত হলে ফিরে গিয়ে/, 'ji-hands'],
    [7, 'আপনার কাছের মানুষটা এখন চিৎকার করছে। কী বলবেন?', 'আধা ঘণ্টা পরে ফিরছি। তখন কথা বলি।', /কথা দিলে ফিরবেন/, 'ji-help'],
  ]) {
    await step(p, scene);
    await p.getByText(ask).waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: pick }).click();
    await p.getByText(reply).waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, next);
  }
  await step(p, 6);
  await p.getByText('বাতির চাবি, পানির জগ আর ফোন স্পর্শ করে').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({ wick: 'নাম দিন: “আমি ভয় পেয়েছি”', jug: 'সরে গিয়ে পানি খান', phone: 'এখন পাঠাব না' })) {
    if (mark === 'wick') {
      const spot = await engine(p, (e, m) => e.screenPoint(m), mark);
      assert.ok(
        spot.x > canvas.x && spot.x < canvas.x + canvas.width && spot.y > canvas.y && spot.y < panel.y,
        `${mark} can be reached: ${JSON.stringify(spot)}`,
      );
    }
    await btn(p, name).click();
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true');
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('বৃষ্টি থেমেছে').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'ji-stay');
  await step(p, 8);
  await p.locator('a[href="tel:999"]').first().waitFor({ timeout: 240000 });
  clean(p);
};
