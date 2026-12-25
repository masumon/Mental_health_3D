import assert from 'node:assert/strict';

/** Sajib falls at the tiffin break: the four first-aid things can be reached, and the scene ends calm. */
export default async ({ LITE, lesson, btn, engine, until, step, clean, ready }) => {
  const p = await lesson({ id: 'epilepsy', settings: { ...LITE, muted: true, speed: 1.5 } });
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
  await answer(6, 'করিম চাচাকে কী বললে ভালো হয়?', 'চাচা, গামছাটা দিন।', 'তাঁর হাতে একটা সত্যিকারের কাজ এল।');
  await answer(7, 'আপনার বা চেনা কারও কি এমন হয়?', 'হুঁশ ফিরলে মাথা ধরে, ঘুম পায়', 'খিঁচুনির পরে এমন হয়।');
  const marks = { bag: 'শক্ত বইয়ের ব্যাগ', cloth: 'ভাঁজ করা ওড়না', clock: 'আপার হাতঘড়ি', crowd: 'ভিড়' };
  await step(p, 4);
  await p.getByText('রুবি আপার সঙ্গে হাত লাগান। একে একে স্পর্শ করুন।').waitFor({ timeout: 240000 });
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
  await p.getByText('সজীব নিরাপদ। ঝড়টা নিজেই থামছে।').waitFor();
  clean(p);
};
