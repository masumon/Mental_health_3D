import assert from 'node:assert/strict';

/** Halima's room: the four jobs that somebody else can take can be reached, and the cold cups go. */
export default async ({ LITE, lesson, btn, engine, until, step, clean, ready }) => {
  const p = await lesson({ id: 'carer', settings: { ...LITE, muted: true, speed: 1.5 } });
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
  await answer(
    7,
    'আপনি বা চেনা কেউ কি কারও সেবা করেন? কোনটা মেলে?',
    'বিরতি নিলে অপরাধী লাগে',
    'বিরতি নেওয়া মানে ফেলে যাওয়া নয়। নিজের জন্য সময় চাওয়া স্বার্থপরতাও নয়।',
  );
  await answer(9, 'সকালে বোনকে কী বললে সত্যিই কাজে লাগে?', 'প্রতি শুক্রবারের রাতটা আমার।', 'একটা নির্দিষ্ট কাজ, নির্দিষ্ট দিনে। কাপ কমল।');
  const marks = { bag: 'ওষুধের ব্যাগ', tiffin: 'দুপুরের খাবার', basin: 'গোসল করানো', lamp: 'শুক্রবারের রাত' };
  await step(p, 8);
  await p.getByText('কোন কাজটা অন্য কেউ নিতে পারে? একে একে স্পর্শ করুন।').waitFor({ timeout: 240000 });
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
  await p.getByText('চারটা কাজ চারভাবে ভাগ হলো। জানালার কাপগুলো কমে গেল।').waitFor();
  clean(p);
};
