import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Anis's yard: the shirt is pressed from both sides, and five things touched say what each person is afraid of.
  const p = await lesson({ id: 'caught-between', settings: { ...LITE, muted: true, speed: 1.5 } });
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
    [6, 'চেনা কারও মধ্যে কোনটা দেখেছেন?', 'অল্পেই রেগে যান', /ভয় লাগলে আগে নিজে নিরাপদ/, 'aj-belief'],
    [8, 'আনিস কী বলতে পারেন?', 'লিপি রাজি না', /দোষটা লিপির ঘাড়ে গেল/, 'aj-family'],
    [9, 'ভাই বা বোন হলে কোনটা বলবেন?', 'তোমাকে আগের মতো লাগছে না', /দোষ দেওয়া নেই, খেয়াল আছে/, 'aj-help'],
  ]) {
    await step(p, at_);
    await p.getByText(ask).waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: pick }).click();
    await p.getByText(reply).waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, next);
  }
  await step(p, 4);
  await p.getByText('উঠানের জিনিসগুলো স্পর্শ করে দেখুন').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({
    gitma: 'মায়ের শাড়ি',
    gitbou: 'লিপির শাড়ি',
    mora: 'বাবার মোড়া',
    bag: 'কলেজের ব্যাগ',
    shirt: 'আনিসের শার্ট',
  })) {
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
  await p.getByText('তবে বাঁশটা একটু সোজা হলো').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'aj-snap');
  clean(p);
};
