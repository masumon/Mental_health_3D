import assert from 'node:assert/strict';

export default async ({ open, lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Tania and Arif: a mother's answer is chosen, then a plate of pebbles is made lighter at a wedding, then five talks open a window in the wall between two rooms.
  const p = await lesson({ id: 'before-marriage', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 12);
  await step(p, 4);
  await p.getByText('আপনি তানিয়ার মায়ের জায়গায় হলে').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'আমাকে বল' }).click();
  await p.getByText('আগে শোনা, পরে বলা').waitFor();
  await step(p, 6);
  await p.getByText('মাসুদ আর কেয়ার পাশে দাঁড়িয়ে').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'কাজ কেমন চলছে' }).click();
  await p.getByText('পাথর নামতে থাকে').waitFor();
  await step(p, 7);
  await p.getByText('তাকের পাঁচটা জিনিস').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({ books: 'পড়াশোনা', money: 'টাকা', child: 'সন্তান', home: 'কোথায় থাকব', work: 'কাজ' })) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    if (mark === 'work') await btn(p, name).click();
    else await p.mouse.click(at_.x, at_.y);
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('মাঝখানে বড় একটা জানালা').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'bm-mind');
  clean(p);
};
