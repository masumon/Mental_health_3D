import assert from 'node:assert/strict';

/** Hashem's shop: the four small things can be reached, and the shutter goes up. */
export default async ({ LITE, lesson, btn, engine, until, step, clean, ready }) => {
  const p = await lesson({ id: 'long-illness', settings: { ...LITE, muted: true, speed: 1.5 } });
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
  await answer(5, 'দোকানে ঢুকে হাশেমকে কী বলবেন?', 'সাহায্য লাগবে? কীভাবে করব?', 'আগে জিজ্ঞেস, তারপর তিনি যেভাবে বলেন। “না” বললেও ঠিক আছে।');
  await answer(
    8,
    'আপনার বা চেনা কারও বহুদিনের অসুখ আছে? কোনটা মেলে?',
    'সবাইকে বলি, “ভালো আছি”',
    'কষ্ট না দিতে অনেকেই লুকান। আজ একজনকে সত্যিটা বলুন।',
  );
  const marks = { book: 'সুগারের খাতা', phone: 'ফোন', stool: 'খালি মোড়া', plank: 'দোকানের ধাপ' };
  await step(p, 9);
  await p.getByText('কোন ছোট জিনিসটা শাটার একটু তোলে? একে একে স্পর্শ করুন।').waitFor({ timeout: 240000 });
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
  await p.getByText('চারটা ছোট জিনিস। শাটার উঠে আলো ঢুকল।').waitFor();
  clean(p);
};
