import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Karim's radio: every scene is drawn, the answers move the yard, and all five things can be reached with a finger.
  const p = await lesson({ id: 'body-pain', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  for (const [at_, ask, pick, reply, next] of [
    [2, 'আপনার কষ্টটা কোথায় বেশি?', 'গলায় দলা', /ছোট চুমুকে পানি/, 'bp-outside'],
    [
      8,
      'কাছের কেউ বললেন, “আমার বড় কোনো রোগ হয়নি তো?” আপনি কী বলবেন?',
      'কষ্টটা সত্যি। চলো, একজন ডাক্তারকেই সবটা বলি।',
      /বিশ্বাসও হলো, পথও হলো/,
      'bp-turn',
    ],
  ]) {
    await step(p, at_);
    await p.getByText(ask).waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: pick }).click();
    await p.getByText(reply).waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, next);
  }
  await step(p, 9);
  await p.getByText('করিমের রেডিওর আওয়াজ কমান। পাঁচটা জিনিস স্পর্শ করুন।').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  const spots = Object.entries({ file: 'এক ফাইল', feet: 'একটু হাঁটা', door: 'ঘুমের সময়', near: 'মনের কথা', radio: 'শরীর থেকে মন সরানো' });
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
  await p.getByText('আওয়াজ নেমেছে। রেডিওটা আগের মতোই, শুধু এখন বাকি সবও শোনা যায়।').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'bp-close');
  clean(p);
};
