import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Sohel's room by day: four things are touched and it turns into night. Then the help scene names the emergency number.
  const p = await lesson({ id: 'sleep-paralysis', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 4);
  await p.getByText('আপনি ময়নার জায়গায় হলে').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'আস্তে ডেকে' }).click();
  await p.getByText('শরীর জেগে ওঠে').waitFor();
  await step(p, 7);
  await p.getByText('ঘরের জিনিসগুলো স্পর্শ করুন').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  const names = { window: 'জানালা', phone: 'ফোন', tea: 'চা', fan: 'ফ্যান' };
  for (const [mark, name] of Object.entries(names)) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    if (mark === 'fan') await btn(p, name).click();
    else await p.mouse.click(at_.x, at_.y);
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('ঘর তৈরি').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'sl-worse');
  clean(p);
};
