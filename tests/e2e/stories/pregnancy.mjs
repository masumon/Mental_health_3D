import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Nazma's room: a husband's answer is chosen, breath is let out, then six things are touched and the van comes to the door.
  const p = await lesson({ id: 'pregnancy', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 11);
  await step(p, 5);
  await p.getByText('আপনি সেলিমের জায়গায় হলে').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'আমাকে বলো' }).click();
  await p.getByText('প্রশ্নটাই দরজা খুলে দেয়').waitFor();
  await step(p, 8);
  await p.getByText('ছয়টা জিনিস স্পর্শ করুন').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({
    near: 'সঙ্গের মানুষ',
    bag: 'ব্যাগ',
    van: 'গাড়ি',
    phone: 'ফোন নম্বর',
    bank: 'টাকা',
    card: 'চেকআপের কার্ড',
  })) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    // The things on the trunk stand close together: a finger may take its neighbour, so these go by name.
    if (['phone', 'bank', 'card'].includes(mark)) await btn(p, name).click();
    else await p.mouse.click(at_.x, at_.y);
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('ভ্যানটাও দরজায়').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'pr-help');
  clean(p);
};
