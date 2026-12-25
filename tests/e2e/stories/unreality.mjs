import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Nabila behind the glass: things in the picture itself are touched, and the colour comes back.
  const p = await lesson({ id: 'unreality', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 7);
  await p.getByText('ছবির জিনিসগুলো স্পর্শ করুন').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  const names = { feet: 'মাটি', water: 'ঠান্ডা পানি', brick: 'ইট', flower: 'কৃষ্ণচূড়া', friend: 'তিথির হাত' };
  for (const [mark, name] of Object.entries(names)) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    // The last one is touched on its name, as a person who cannot see the picture would.
    if (mark === 'friend') await btn(p, name).click();
    else await p.mouse.click(at_.x, at_.y);
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('রং ফিরেছে').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'un-worse');
  clean(p);
};
