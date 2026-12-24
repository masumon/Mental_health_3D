import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Tuli's dream is rewritten by hand: four things are touched and the endless stair gets a door.
  const p = await lesson({ id: 'nightmares', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 3);
  await p.getByText('আপনি মিতুর জায়গায় হলে').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'এটা স্বপ্ন ছিল' }).click();
  await p.getByText('মনে করিয়ে দেওয়া').waitFor();
  await step(p, 5);
  await p.getByText('এবার স্বপ্নটা বদলান').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({ door: 'দরজা', lamp: 'হারিকেন', papers: 'পরীক্ষার খাতা', pond: 'পানি' })) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    if (mark === 'pond') await btn(p, name).click();
    else await p.mouse.click(at_.x, at_.y);
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('একই স্বপ্ন, নতুন শেষ').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'dr-night');
  clean(p);
};
