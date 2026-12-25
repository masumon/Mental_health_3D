import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // A grown-up answers a child who asks whether it was her fault; then five plates, one for each, say what their owners need.
  const p = await lesson({ id: 'two-homes', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 6);
  await p.getByText('ঝুমা এসে জিজ্ঞেস করল').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'এটা বড়দের ব্যাপার' }).click();
  await p.getByText('বারবার বলতে হয়').waitFor();
  await step(p, 8);
  await p.getByText('একটা একটা থালা স্পর্শ করুন').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({
    ma: 'সাজেদার থালা',
    meye: 'ঝুমার থালা',
    chhele: 'শান্তর থালা',
    baba: 'মতিনের থালা',
    bou: 'কাজলের থালা',
  })) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    if (mark === 'chhele') await btn(p, name).click();
    else await p.mouse.click(at_.x, at_.y);
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('দাগটা সরু হলো').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'tw-help');
  clean(p);
};
