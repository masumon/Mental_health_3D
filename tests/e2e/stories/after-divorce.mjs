import assert from 'node:assert/strict';

// Mousumi's room: every scene is drawn, both questions answer and go on, the wall, the rack and the window each take one new thing.
export default async ({ LITE, lesson, at, btn, engine, until, step, clean, ready }) => {
  const p = await lesson({ id: 'after-divorce', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  const n = await p.locator('.steps button').count();
  assert.equal(n, 11);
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
    [3, 'আপনার সঙ্গে কোনটা মেলে?', 'আমার বাবা মা আলাদা থাকেন', /তোমার কোনো দোষ নেই/, 'tl-tap'],
    [7, 'পরিচিত একজনের সংসার ভেঙেছে। কী বলবেন?', 'কাল বাচ্চাটাকে স্কুলে আমি দিয়ে আসি?', /ছোট, সত্যিকারের কাজ/, 'tl-places'],
  ]) {
    await step(p, scene);
    await p.getByText(ask).waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: pick }).click();
    await p.getByText(reply).waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, next);
  }
  await step(p, 8);
  await p.getByText('দেয়ালের দাগ, তাক আর জানালা স্পর্শ করে').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({
    square: 'মেয়ের আঁকা ছবি টাঙান',
    rack: 'নিজের সেলাইয়ের বাক্স রাখুন',
    sill: 'একটা চারা রাখুন, একজনকে ডাকুন',
  })) {
    if (mark === 'square') {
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
  await p.getByText('মৌসুমীর মতো হচ্ছে').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'tl-help');
  await step(p, 9);
  await p.locator('a[href="tel:999"]').first().waitFor({ timeout: 240000 });
  clean(p);
};
