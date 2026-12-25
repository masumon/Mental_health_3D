import assert from 'node:assert/strict';

/** Roton learns with seeds and clay: the four small things can be reached, and his plant straightens. */
export default async ({ LITE, lesson, btn, engine, until, step, clean, ready }) => {
  const p = await lesson({ id: 'slow-learning', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  for (let i = 1; i <= 10; i++) {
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
  const answer = async (n, prompt, pick, reply) => {
    await step(p, n);
    await p.getByText(prompt).waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: pick }).click();
    await p.getByText(reply).waitFor();
  };
  await answer(4, 'আপনার চেনা কোনো শিশুর কি এমন হয়?', 'ডাকলে অনেক সময় ফেরে না', 'কানে কম শুনলেও এমন হয়।');
  await answer(5, 'দাদিকে কী বললে ভালো হয়?', 'দোয়া করুন আম্মা।', 'দোয়া আর ডাক্তার পাশাপাশি চলে।');
  const marks = { seeds: 'তেঁতুলবিচি', clay: 'মাটির দলা', hen: 'উঠানের মুরগি', plant: 'রতনের চারা' };
  await step(p, 7);
  await p.getByText('রতনের সঙ্গে শিখুন। একে একে স্পর্শ করুন।').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const mark of Object.keys(marks)) {
    const at = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at.x > canvas.x && at.x < canvas.x + canvas.width && at.y > canvas.y && at.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at)}, the panel starts at ${panel.y}`,
    );
  }
  for (const name of Object.values(marks)) await btn(p, name).click();
  await p.getByText('চারাটা একটু সোজা হলো। রতনও।').waitFor();
  clean(p);
};
