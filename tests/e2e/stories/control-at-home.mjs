import assert from 'node:assert/strict';

export default async ({ site, START, lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // Salma's room: three signs are touched and named. Nothing of the visit stays on the phone, and another story's place is left alone.
  const kept = JSON.stringify({ lesson: 'tension', scene: 'te-knot' });
  const p = await lesson({
    id: 'control-at-home',
    settings: { ...LITE, muted: true, speed: 1.5 },
    init: `if (!sessionStorage.t) { sessionStorage.t = '1'; localStorage.setItem('mind3d.place.v1', ${JSON.stringify(kept)}); }`,
  });
  const trace = async (when) => {
    const store = await p.evaluate(() => JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage }) + document.cookie);
    assert.doesNotMatch(store, /control-at-home|co-/, `${when}: nothing about this story is stored`);
    assert.equal(await p.evaluate(() => localStorage.getItem('mind3d.place.v1')), kept, `${when}: the other story is still where it was`);
  };
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  assert.equal(await btn(p, 'পাতা লুকান').isVisible(), true, 'the way out is in sight');
  await trace('at the start');
  await step(p, 3);
  await p.getByText('ঘরের তিনটা চিহ্ন').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const [mark, name] of Object.entries({ door: 'ছিটকিনি', tin: 'টাকার কৌটা', empty: 'ফোনের জায়গা' })) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    if (mark === 'door')
      assert.ok(
        at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
        `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
      );
    if (mark === 'door') await p.mouse.click(at_.x, at_.y);
    else await btn(p, name).click();
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('এটা সংসারের নিয়ম নয়। এটা নিয়ন্ত্রণ।').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'co-room');
  await step(p, 7);
  await p.getByText('আপনি হেনার জায়গায় হলে').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'মিটমাট' }).click();
  await p.getByText('পরে তাঁর বিপদ বাড়তে পারে').waitFor();
  await step(p, 9);
  await p.locator('a[href="tel:999"]').first().waitFor({ timeout: 240000 });
  await trace('in the middle');
  // One tap and it is only a calendar.
  await btn(p, 'পাতা লুকান').click();
  await p.locator('main.calendar').waitFor();
  assert.doesNotMatch((await p.title()) + p.url() + (await p.locator('body').innerText()), /নির্যাতন|সালমা|control/);
  // And the last page, reached to the end, does not write or clear anything either.
  await p.goto(`${site.url}#/lesson/control-at-home/co-close`);
  await p.reload();
  await p.getByRole('button', { name: START }).click();
  await p.getByRole('heading', { name: 'আজ এটুকুই যথেষ্ট' }).waitFor({ timeout: 240000 });
  await trace('at the end');
  await p.goto(`${site.url}#/`);
  assert.equal(await p.getByRole('link', { name: 'আগের গল্পটা চালিয়ে যান' }).getAttribute('href'), '#/lesson/tension/te-knot');
  await p.goto(`${site.url}#/help/danger`);
  for (const n of ['999', '109', '16699'])
    assert.ok(await p.locator(`a[href="tel:${n}"]`).count(), `${n} can be called from the danger page`);
  clean(p);
};
