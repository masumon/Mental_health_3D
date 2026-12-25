import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Imran's room in the morning: a friend's words are chosen, then five tags on the wheel are touched and it slows down.
  const p = await lesson({ id: 'low-mood', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 7);
  await p.getByText('আপনি রাফির জায়গায় হলে').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'মন শক্ত করো' }).click();
  await p.getByText('এটা জোরের অভাব নয়').waitFor();
  await step(p, 8);
  await p.getByText('একটা করে কাগজ স্পর্শ করুন').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({
    'tag-ghum': 'ঘুম',
    'tag-shorir': 'শরীর',
    'tag-smriti': 'স্মৃতি',
    'tag-chap': 'চাপ',
    'tag-eka': 'একা',
  })) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    if (mark === 'tag-eka') await btn(p, name).click();
    else await p.mouse.click(at_.x, at_.y);
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('চাকা ধীর হয়ে এল').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'lo-help');
  clean(p);
};
