import assert from 'node:assert/strict';

export default async ({ LITE, lesson, at, btn, engine, until, step, clean, ready }) => {
  // Two empty chairs and two voices: four small things touched bring them face to face.
  const p = await lesson({ id: 'marriage-health', adult: true, settings: { ...LITE, muted: true, speed: 1.5 } });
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
    [2, 'কোন কথাটা আপনার চেনা?', 'ব্যথা হয়, বলি না', /চেপে রাখার জিনিস নয়/, 'mh-brain'],
    [6, 'আপনি হলে কীভাবে শুরু করতেন?', 'পাশে বসি', /চাপ সরলে/, 'mh-yes'],
  ]) {
    await step(p, at_);
    await p.getByText(ask).waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: pick }).click();
    await p.getByText(reply).waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, next);
  }
  await step(p, 8);
  await p.getByText('টেবিলের চারটা জিনিস').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({ clock: 'ঘড়ি', cups: 'চায়ের কাপ', lamps: 'দুটো প্রদীপ', file: 'ডাক্তারের কাগজ' })) {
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
  await p.getByText('এখন মুখোমুখি').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'mh-help');
  clean(p);
};
