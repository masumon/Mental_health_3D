import assert from 'node:assert/strict';

export default async ({ LITE, lesson, at, btn, engine, until, step, clean, ready }) => {
  // Three things make the night ready, after a grown-up has chosen the words.
  const p = await lesson({ id: 'child-fear', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 12);
  await step(p, 7);
  await p.getByText('শিশু ভয় পেলে কোনটা বলবেন').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'আমি আছি' }).click();
  await p.getByText('শিশু একা রইল না').waitFor();
  await step(p, 8);
  await p.getByText('টুনিকে ঘুমের জন্য তৈরি করো').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({ box: 'চিন্তার বাক্স', doll: 'কাপড়ের পুতুল', lantern: 'হারিকেন' })) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    if (mark === 'lantern') await btn(p, name).click();
    else await p.mouse.click(at_.x, at_.y);
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('ঘর তৈরি').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'cf-gate');
  clean(p);
};
