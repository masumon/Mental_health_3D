import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Tanvir's fan: every scene is drawn, the answers move the room, and all five things can be reached with a finger.
  const p = await lesson({ id: 'bipolar', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  for (const [at_, ask, pick, reply, next] of [
    [2, 'আপনার বা কাছের কারও কি এমন হয়?', 'কয়েক রাত প্রায় না ঘুমিয়েও শক্তি কমে না', /এটা ফেলে রাখার নয়/, 'bi-thoughts'],
    [7, 'আপনি রাকিবের জায়গায় হলে কী বলতেন?', 'কাল সকালে আমি তোর সঙ্গে ডাক্তারের কাছে যাব।', /রাজি হওয়া সহজ/, 'bi-help'],
  ]) {
    await step(p, at_);
    await p.getByText(ask).waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: pick }).click();
    await p.getByText(reply).waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, next);
  }
  await step(p, 9);
  await p.getByText('রেগুলেটর আবার উঠছে। ঘরের পাঁচটা জিনিস স্পর্শ করুন।').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  const spots = Object.entries({ lamp: 'আলো নেভানো', glass: 'ওষুধের পানি', lap: 'ফোন আর টাকা', near: 'রাকিব', dial: 'রোজ একটা নম্বর' });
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
  await p.getByText('পাখা আবার তিনে। একটা জিনিসে নয়, সব মিলিয়ে।').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'bi-close');
  clean(p);
};
