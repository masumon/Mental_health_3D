import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Four things are touched and the doors close, after somebody has chosen what to say to him.
  const p = await lesson({ id: 'one-more', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 7);
  await p.getByText('রাত জেগে ফোনে ডুবে থাকে').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'কোনটা খেলতে ভালো লাগে' }).click();
  await p.getByText('সে কী খুঁজছে').waitFor();
  await step(p, 8);
  await p.getByText('চারটা জিনিস ছুঁয়ে দাও').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({ ping: 'ফোনের ডাকাডাকি', charge: 'ঘরের বাইরে চার্জার', alarm: 'লাল ঘড়ি', ball: 'ফুটবল' })) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    if (mark === 'ball') await btn(p, name).click();
    else await p.mouse.click(at_.x, at_.y);
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('সব দরজা বন্ধ').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'om-help');
  clean(p);
};
