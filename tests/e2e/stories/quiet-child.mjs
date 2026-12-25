import assert from 'node:assert/strict';

/** Toya's paper birds: the four small steps can be reached, and each lets one bird down. */
export default async ({ LITE, lesson, btn, engine, until, step, clean, ready }) => {
  const p = await lesson({ id: 'quiet-child', settings: { ...LITE, muted: true, speed: 1.5 } });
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
  await answer(6, 'তোয়াকে কী বললে ভালো হয়?', 'মাথা নাড়লেও চলবে, হাত তুললেও।', 'মুখে না বলেও বোঝানো যায়। সেটাও উত্তর।');
  await answer(9, 'আপনার চেনা কোনো শিশুর কি এমন হয়?', 'শব্দের শুরুতে আটকায়', 'শেষ করে দেবেন না। নিজে ধীরে কথা বলুন।');
  const marks = { card: 'পানির কার্ড', nod: 'মাথা নাড়া', whisper: 'বন্ধুর কানে', alone: 'ফাঁকা ক্লাস' };
  await step(p, 8);
  await p.getByText('কোন ধাপে কোন পাখি নামে? একে একে স্পর্শ করুন।').waitFor({ timeout: 240000 });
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
  await p.getByText('কেউ তাড়া দেয়নি। পাখিগুলো একটা একটা করে নামল।').waitFor();
  clean(p);
};
