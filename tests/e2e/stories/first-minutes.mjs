import assert from 'node:assert/strict';

export default async ({ lesson, at, engine, step, clean, ready, LITE }) => {
  // The first few minutes beside someone in distress. Every scene is drawn, and what can be touched answers.
  const p = await lesson({ id: 'first-minutes', settings: { ...LITE, muted: true, speed: 1.5 } });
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
    [2, 'এখন কী বলবেন?', 'আমি আছি। পা দুটো মাটিতে রাখো।', 'ঠিক। ছোট একটা কাজ, আর পাশে একজন মানুষ।', 'fm-frozen'],
    [4, 'সে জিজ্ঞেস করল, "শুনছ না তুমি?"', 'আমি শুনছি না। তবে তোমার ভয় লাগছে, বুঝছি।', 'সত্যিটা বললেন, আর কষ্টটাও মেনে নিলেন।', 'fm-angry'],
    [
      8,
      'কেউ একজন চামচ নিয়ে ছুটে এলেন। কী বলবেন?',
      'মুখে কিছু দেবেন না। কাত করে দিই।',
      'ঠিক। মুখে কিছু দিলে দাঁত বা চোয়ালে আঘাত লাগতে পারে।',
      'fm-faint',
    ],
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
