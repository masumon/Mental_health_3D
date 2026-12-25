import assert from 'node:assert/strict';

// Lina's window: every scene is drawn, both questions answer and go on, the three shutters can be touched and closed.
export default async ({ LITE, lesson, at, btn, engine, until, step, clean, ready }) => {
  const p = await lesson({ id: 'online-threat', settings: { ...LITE, muted: true, speed: 1.5 } });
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
    [4, 'আপনার বা কাছের কারও সঙ্গে কোনটা মেলে?', 'কাউকে বলিনি', /দোষ আপনার নয়/, 'ot-wind'],
    [7, 'কেউ আপনাকে এমন কথা বললে, এরপর কী বলবেন?', 'বলে ভালো করেছ। একসঙ্গে দেখছি।', /দোষ না দেওয়া/, 'ot-steps'],
  ]) {
    await step(p, scene);
    await p.getByText(ask).waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: pick }).click();
    await p.getByText(reply).waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, next);
  }
  await step(p, 5);
  await p.getByText('পাল্লা তিনটা স্পর্শ করে বন্ধ করুন').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({ pay: 'এখনই টাকা দাও', erase: 'সব মুছে ফেলি', hush: 'কাউকে বললে শেষ' })) {
    if (mark === 'pay') {
      const spot = await engine(p, (e, m) => e.screenPoint(m), mark);
      assert.ok(
        spot.x > canvas.x && spot.x < canvas.x + canvas.width && spot.y > canvas.y && spot.y < panel.y,
        `the shutter ${mark} can be reached: ${JSON.stringify(spot)}`,
      );
    }
    await btn(p, name).click();
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true');
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('হাওয়া থেমেছে').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'ot-outside');
  await step(p, 9);
  await p.locator('a[href="tel:999"]').first().waitFor({ timeout: 240000 });
  clean(p);
};
