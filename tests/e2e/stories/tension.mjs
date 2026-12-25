import assert from 'node:assert/strict';

export default async ({ lesson, at, engine, step, clean, ready, LITE }) => {
  // Rahima's courtyard: both looks of the place load, each answer moves the scene, and a thread can be picked.
  const p = await lesson({ id: 'tension', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  const n = await p.locator('.steps button').count();
  assert.equal(n, 10);
  for (let i = 1; i <= n; i++) {
    await step(p, i);
    await p.waitForTimeout(250);
    const seen = await p.evaluate(() => {
      const c = document.querySelector('.stage canvas');
      return c.width > 0 && getComputedStyle(c).visibility;
    });
    assert.equal(seen, 'visible', `scene ${i} is drawn`);
  }
  for (const [at_, ask, pick, reply, next] of [
    [3, 'আপনার কোথায় ধরে থাকে?', 'মাথা', /একবার ডাক্তার দেখান/, 'te-night'],
    [5, 'আপনি মেয়ের জায়গায় হলে কী বলতেন?', 'তোমার পাশে একটু বসি?', /আগে পাশে বসা/, 'te-belief'],
    [7, 'কোন সুতাটা আগে ধরবেন?', 'কিস্তির টাকা', /আজকের কাজ একটাই/, 'te-walk'],
  ]) {
    await step(p, at_);
    await p.getByText(ask).waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: pick }).click();
    await p.getByText(reply).waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, next);
  }
  clean(p);
};
