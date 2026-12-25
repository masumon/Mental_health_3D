import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Tithi's lift: every scene is drawn, the answers move the hall, and all five steps can be reached with a finger.
  const p = await lesson({ id: 'phobia', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  for (const [at_, ask, pick, reply, next] of [
    [4, 'এমন ভয় আপনার কিসে?', 'কুকুর বা অন্য প্রাণী', /১৫ মিনিট সাবান-পানিতে/, 'ph-mock'],
    [8, 'বন্ধু বলল, “আমি লিফটে উঠতে পারি না।” আপনি কী বলবেন?', 'কী করলে তোমার সুবিধা হয়?', /জিজ্ঞেস করাটাই সম্মান/, 'ph-ladder'],
  ]) {
    await step(p, at_);
    await p.getByText(ask).waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: pick }).click();
    await p.getByText(reply).waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, next);
  }
  await step(p, 9);
  await p.getByText('তিথির সঙ্গে ধাপে ধাপে এগোন। পাঁচটা জায়গা স্পর্শ করুন।').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  const spots = Object.entries({ car: 'দূর থেকে দেখা', button: 'বোতাম টেপা', sill: 'খোলা দরজায় দাঁড়ানো', 'f-1': 'এক তলা', 'f-9': 'নয়তলা' });
  for (const [i, [mark, name]] of spots.entries()) {
    const spot = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      spot.x > canvas.x && spot.x < canvas.x + canvas.width && spot.y > canvas.y && spot.y < panel.y,
      `${mark} is in the picture, above the words`,
    );
    if (i === spots.length - 1) await btn(p, name).click();
    else await p.mouse.click(spot.x, spot.y);
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} is touched`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('লিফটটা আগের মাপেই ছিল। এখন তিথির চোখেও।').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'ph-close');
  clean(p);
};
