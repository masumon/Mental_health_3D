import assert from 'node:assert/strict';

export default async ({ lesson, at, engine, step, clean, ready, LITE }) => {
  // Farhana in the kitchen and in the library of her head: every scene is drawn, and each answer moves on.
  const p = await lesson({ id: 'memory', settings: { ...LITE, muted: true, speed: 1.5 } });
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
    [5, 'আপনি বেশি কী ভুলে যান?', 'চাবি বা চশমা কোথায়', /খোঁজা কমে/, 'me-belief'],
    [7, 'দাদি একই কথা আবার জিজ্ঞেস করলে কী বলবেন?', 'খেয়েছি দাদি। তুমি খেয়েছ?', /শান্ত গলায় আবার উত্তর/, 'me-steps'],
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
