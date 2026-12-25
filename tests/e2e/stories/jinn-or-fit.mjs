import assert from 'node:assert/strict';

/** Rehana's yard: every mark of the two touch scenes can be reached, and both reach their end. */
export default async ({ LITE, lesson, btn, engine, until, step, clean, ready }) => {
  const p = await lesson({ id: 'jinn-or-fit', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  const touch = async (n, prompt, marks, done) => {
    await step(p, n);
    await p.getByText(prompt).waitFor({ timeout: 240000 });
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
    await p.getByText(done).waitFor();
  };
  await touch(
    7,
    'রেহানাকে নিরাপদ রাখুন। একে একে স্পর্শ করুন।',
    { cushion: 'ভাঁজ করা চাদর', jug: 'মাটির জগ', clock: 'দেয়ালের ঘড়ি', near: 'মায়ের হাত' },
    'বাতিটা আস্তে আস্তে ফিরছে। রেহানা একা নয়।',
  );
  await touch(
    10,
    'লাইনে কী কী ঝুলছে? স্পর্শ করে নামিয়ে দিন।',
    { 'load-bag': 'কলেজের ব্যাগ', 'load-book': 'কিস্তির খাতা', 'load-phone': 'বাজতে থাকা ফোন' },
    'বাতি জ্বলছে। তার আগেও ঠিক ছিল।',
  );
  clean(p);
};
