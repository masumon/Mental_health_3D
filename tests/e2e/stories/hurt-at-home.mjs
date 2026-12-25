import assert from 'node:assert/strict';

export default async ({ site, START, lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Faruk's room: four things are touched and named. Nothing of the visit stays on the phone.
  const kept = JSON.stringify({ lesson: 'tension', scene: 'te-knot' });
  const p = await lesson({
    id: 'hurt-at-home',
    settings: { ...LITE, muted: true, speed: 1.5 },
    init: `if (!sessionStorage.t) { sessionStorage.t = '1'; localStorage.setItem('mind3d.place.v1', ${JSON.stringify(kept)}); }`,
  });
  const trace = async (when) => {
    const store = await p.evaluate(() => JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage }) + document.cookie);
    assert.doesNotMatch(store, /hurt-at-home|hm-/, `${when}: nothing about this story is stored`);
    assert.equal(await p.evaluate(() => localStorage.getItem('mind3d.place.v1')), kept, `${when}: the other story is still where it was`);
  };
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  const n = await p.locator('.steps button').count();
  assert.equal(n, 11);
  assert.equal(await btn(p, 'পাতা লুকান').isVisible(), true, 'the way out is in sight');
  await trace('at the start');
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
    [6, 'চেনা কোনো পুরুষের মধ্যে কোনটা চোখে পড়েছে?', 'আড্ডায় আর আসেন না', /আবার ডাকুন, একা দেখা করুন/, 'hm-friend'],
    [7, 'আপনি সজলের জায়গায় হলে কী বলতেন?', 'সামনে বসিয়ে', /পরে বিপদ বাড়তে পারে/, 'hm-steps'],
  ]) {
    await step(p, at_);
    await p.getByText(ask).waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: pick }).click();
    await p.getByText(reply).waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, next);
  }
  await step(p, 4);
  await p.getByText('ঘরের চারটা জিনিস স্পর্শ করে দেখুন').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({ phone: 'ফোন', wallet: 'মানিব্যাগ', frame: 'উল্টানো ছবি', toy: 'ছেলের খেলনা' })) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    if (mark === 'phone')
      assert.ok(
        at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
        `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
      );
    await btn(p, name).click();
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('গায়ে হাত না তুললেও এটা নির্যাতন।').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'hm-mock');
  await step(p, 10);
  await p.locator('a[href="tel:999"]').first().waitFor({ timeout: 240000 });
  await trace('in the middle');
  await btn(p, 'পাতা লুকান').click();
  await p.locator('main.calendar').waitFor();
  assert.doesNotMatch((await p.title()) + p.url() + (await p.locator('body').innerText()), /নির্যাতন|ফারুক|hurt/);
  await p.goto(`${site.url}#/lesson/hurt-at-home/hm-close`);
  await p.reload();
  await p.getByRole('button', { name: START }).click();
  await p.getByRole('heading', { name: 'নিজের মাপে' }).waitFor({ timeout: 240000 });
  await trace('at the end');
  clean(p);
};
