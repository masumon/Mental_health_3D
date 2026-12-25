import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Four things are touched and the river in the mirror grows calm, after somebody has chosen what to say.
  const p = await lesson({ id: 'two-mirrors', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 7);
  await p.getByText('বোন বা বন্ধুকে কোনটা').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'আমারও এমন হয়েছিল' }).click();
  await p.getByText('এমন শুধু তার নয়').waitFor();
  await step(p, 8);
  await p.getByText('চারটা জিনিস স্পর্শ করো').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({
    kapor: 'পরিষ্কার প্যাড বা কাপড়',
    diary: 'তারিখের খাতা',
    plate: 'পেট ভরে খাবার',
    ball: 'খেলা আর বন্ধু',
  })) {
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
  await p.getByText('নদীটা এখন শান্ত').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'kb-help');
  clean(p);
};
