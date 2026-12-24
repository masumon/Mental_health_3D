import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Tania's first year: a mother's answer on the phone is chosen, then five small acts write the names on five jars.
  const p = await lesson({ id: 'first-year', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 4);
  await p.getByText('আপনি মা হলে কী বলতেন').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'আমি শুনছি' }).click();
  await p.getByText('আগে শোনা, পরে কথা').waitFor();
  await step(p, 8);
  await p.getByText('পাঁচটা বয়াম, পাঁচটা ছোট কাজ').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({
    'jar-work': 'কাজ ভাগ',
    'jar-side': 'পাশে থাকা',
    'jar-talk': 'একান্ত কথা',
    'jar-home': 'মায়ের ফোন',
    'jar-self': 'নিজের সময়',
  })) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    if (mark === 'jar-self') await btn(p, name).click();
    else await p.mouse.click(at_.x, at_.y);
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('তাকটা আর অচেনা নয়').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'fy-help');
  clean(p);
};
