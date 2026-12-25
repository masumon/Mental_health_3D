import assert from 'node:assert/strict';

export default async ({ lesson, engine, step, clean, ready, LITE }) => {
  // The story every other check borrows: here each of its own steps is opened once and must be drawn.
  const p = await lesson({ id: 'panic-attack', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  const n = await p.locator('.steps button').count();
  assert.equal(n, 11);
  for (let i = 1; i <= n; i++) {
    await step(p, i);
    await p.waitForTimeout(250);
    const seen = await p.evaluate(() => {
      const c = document.querySelector('.stage canvas');
      return c.width > 0 && getComputedStyle(c).visibility;
    });
    assert.equal(seen, 'visible', `scene ${i} is drawn`);
  }
  clean(p);
};
