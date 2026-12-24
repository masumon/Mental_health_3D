import assert from 'node:assert/strict';

export default async ({ lesson, at, engine, step, clean, ready, LITE }) => {
  // When to see a doctor, and when it cannot wait. Every scene is drawn, and what can be touched answers.
  const p = await lesson({ id: 'when-to-go', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  const n = await p.locator('.steps button').count();
  assert.equal(n, 9);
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
    [
      2,
      'কোনটা আপনার বা কাছের কারও সঙ্গে মেলে?',
      'কয়েক দিন ধরে মন ভালো নেই',
      'কাউকে বলুন, ঘুম আর খাওয়া ঠিক রাখুন। দুই সপ্তাহ পেরোলে ডাক্তার।',
      'wg-body',
    ],
    [4, 'ঘরে সবাই ভয় পেয়ে গেছেন। কী বলবেন?', 'গাড়ি ডাকি। আজই হাসপাতালে যাব।', 'ঠিক। দোয়া গাড়িতেও করা যায়।', 'wg-old'],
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
