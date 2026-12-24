import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Three things are put away for the night, after a grown-up has chosen the words.
  const p = await lesson({ id: 'exam-bullying', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 6);
  await p.getByText('পরীক্ষার আগের রাতে কোনটা বলবেন').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'আমি আছি' }).click();
  await p.getByText('ভয়টা একা বইতে হলো না').waitFor();
  await step(p, 7);
  await p.getByText('অর্কের রাতটা গুছিয়ে দাও').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({ book: 'খোলা বই', pouch: 'কলম আর প্রবেশপত্র', lamp: 'টেবিলের বাতি' })) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    if (mark === 'lamp') await btn(p, name).click();
    else await p.mouse.click(at_.x, at_.y);
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('সব গোছানো').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'eb-friend');
  clean(p);
};
