import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Breathing out slowly stills the quilt; a grown-up chooses what to say at night; then five things beside a bed get their colour back.
  const p = await lesson({ id: 'child-away', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 5);
  await p.getByText('আপনার কাছে এমন একটা শিশু থাকে').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'মাকে একটা ফোন করি' }).click();
  await p.getByText('কাঁধ নামল').waitFor();
  await step(p, 7);
  await p.getByText('ইউসুফের জিনিসগুলো স্পর্শ করুন').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({
    lamp: 'ছোট বাতি',
    chobi: 'বাড়ির ছবি',
    chithi: 'মায়ের চিঠি',
    kantha: 'মায়ের কাঁথা',
    phone: 'হুজুরের ফোন',
  })) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    if (mark === 'phone') await btn(p, name).click();
    else await p.mouse.click(at_.x, at_.y);
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('রং ফিরেছে').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'cw-help');
  clean(p);
};
