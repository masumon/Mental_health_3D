import assert from 'node:assert/strict';

export default async ({ lesson, at, engine, step, clean, ready, LITE }) => {
  // What each person can do, and what mockery does. Every scene is drawn, and what can be touched answers.
  const p = await lesson({ id: 'who-helps', settings: { ...LITE, muted: true, speed: 1.5 } });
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
    [2, 'তানভীরের জায়গায় আপনি হলে কী বলতেন?', 'শুনলাম ডাক্তার দেখাচ্ছিস। ভালো করেছিস।', 'এক লাইনেই দরজাটা খোলা থাকল।', 'wh-friend'],
    [7, 'কোন কথাটা শুনেছেন?', 'বিয়ে দিলে সব সেরে যায়', 'না। বিয়ে চিকিৎসা নয়, চাপে কষ্ট বাড়তেও পারে। আগে চিকিৎসা।', 'wh-doctor'],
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
