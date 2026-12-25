import assert from 'node:assert/strict';

export default async ({ lesson, at, engine, step, clean, ready, LITE }) => {
  // The first visit: behind the counsellor's and the psychiatrist's door. Every scene is drawn, and what can be touched answers.
  const p = await lesson({ id: 'first-visit', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  const n = await p.locator('.steps button').count();
  assert.equal(n, 10);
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
    [2, 'এখন কোনটা আপনার কাছাকাছি?', 'শরীরেও কষ্ট', 'আগে সাধারণ ডাক্তার। শরীরের কারণ আছে কি না, দেখে নেওয়া দরকার।', 'fv-room'],
    [
      6,
      'হাতে দুই মিনিট। শুরুতে কী বলবেন?',
      'তিন মাস ঘুম নেই, পড়তে পারছি না।',
      'কী কষ্ট, কবে থেকে, কী আটকে গেছে। এই তিনটাতেই অনেকটা বলা হয়।',
      'fv-child',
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
