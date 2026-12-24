import assert from 'node:assert/strict';

export default async ({ LITE, lesson, at, btn, engine, until, step, clean, ready }) => {
  // Rozina's room at three in the night: words are chosen, then four things are touched and the lamp opens until it holds the mother too.
  const p = await lesson({ id: 'postpartum', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 5);
  await p.getByText('রাতে উঠে দেখলেন').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'তুমি কেমন আছ' }).click();
  await p.getByText('এই প্রথম কেউ মায়ের কথা').waitFor();
  await step(p, 7);
  await p.getByText('মায়ের দিকেও আনুন').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({ ghum: 'ঘুম', khabar: 'খাবার', kaj: 'কাজ', kotha: 'কথা' })) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    if (mark === 'kotha') await btn(p, name).click();
    else await p.mouse.click(at_.x, at_.y);
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('আলো এবার মায়ের গায়েও').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'pp-help');
  clean(p);
};
