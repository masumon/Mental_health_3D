import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Things to practise by yourself. Every scene is drawn, and what can be touched answers.
  const p = await lesson({ id: 'practice', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  const n = await p.locator('.steps button').count();
  assert.equal(n, 11);
  for (let i = 1; i <= n; i++) {
    await step(p, i);
    await p.waitForTimeout(250);
    assert.equal(
      await p.evaluate(() => {
        const c = document.querySelector('.stage canvas');
        return c.width > 0 && getComputedStyle(c).visibility;
      }),
      'visible',
      `scene ${i} is drawn`,
    );
  }
  for (const [at_, ask, pick, reply, next] of [
    [10, 'এখন কোনটা সবচেয়ে বেশি লাগছে?', 'বুক ধড়ফড়, ভয়', 'ধীরে শ্বাস ছাড়া। না পারলে চারপাশ দেখে এখানে ফেরা।', 'pc-close'],
  ]) {
    await step(p, at_);
    await p.getByText(ask).waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: pick }).click();
    await p.getByText(reply).waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, next);
  }
  await step(p, 5);
  await p.getByText('ঘাটে যা আছে, স্পর্শ করে দেখুন').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  for (const [mark, name] of Object.entries({ phul: 'দেখি', gamcha: 'ছুঁই', pani: 'শুনি', feet: 'পায়ের নিচে' })) {
    const canvas = await p.locator('.stage canvas').boundingBox(),
      panel = await p.locator('.ask').boundingBox();
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    await btn(p, name).click();
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('মন এখন একটু এখানে।').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'pc-worry');
  clean(p);
};
