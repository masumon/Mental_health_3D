import assert from 'node:assert/strict';

export default async ({ site, lesson, at, btn, engine, step, clean, ready, LITE }) => {
  // The story of one night: every place loads, people stand in it, and each scene can be asked for by address.
  const p = await lesson({ id: 'panic-inside', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  const n = await p.locator('.steps button').count();
  assert.equal(n, 10);
  for (let i = 1; i <= n; i++) {
    await step(p, i);
    await p.waitForTimeout(250);
    const box = await p.locator('.stage canvas').boundingBox();
    const seen = await p.evaluate(() => {
      const c = document.querySelector('.stage canvas');
      return c.width > 0 && getComputedStyle(c).visibility;
    });
    assert.ok(box.height > 800 && seen === 'visible', `scene ${i} fills the screen`);
  }
  await step(p, 5);
  await p.getByText('আপনি পাশে থাকলে কী বলতেন?').waitFor({ timeout: 240000 });
  await btn(p, /আমি এখানেই আছি/).click();
  await p.getByText('ছোট, সত্যি, আর ভরসা দেয়।').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'in-steps');
  await p.locator('.settle').waitFor({ timeout: 240000 });
  for (
    let i = 0;
    i < 6 &&
    (await p
      .locator('.settle')
      .isEnabled()
      .catch(() => false));
    i++
  ) {
    await p.locator('.settle').click();
    await p.waitForTimeout(120);
  }
  await p.getByText('এই তো, ঢেউটা নেমে গেছে').waitFor();
  // Leaving and coming back finds the same scene.
  await p.goto(`${site.url}#/`);
  await p.locator('main a[href="#/lesson/panic-inside/in-steps"]').first().waitFor();
  clean(p);
};
