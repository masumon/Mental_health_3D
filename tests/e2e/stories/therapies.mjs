import assert from 'node:assert/strict';

export default async ({ lesson, at, btn, engine, until, step, clean, ready, LITE }) => {
  // What happens in each kind of treatment. Every scene is drawn, and what can be touched answers.
  const p = await lesson({ id: 'therapies', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  const n = await p.locator('.steps button').count();
  assert.equal(n, 11);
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
    [
      9,
      '“এখন তো ভালো আছি, ওষুধটা আর খাব না।” কী বলবেন?',
      'ভালো আছ, খুব ভালো কথা। চলো, ডাক্তারকে জিজ্ঞেস করে নিই।',
      'ঠিক। কখন, কীভাবে থামবে, সেটা ডাক্তারের সঙ্গে ঠিক হয়।',
      'th-fit',
    ],
    [10, 'কীভাবে বলবেন?', 'আপা, মনে হচ্ছে এই পথটা আমার কাজে আসছে না।', 'তিনি পথ বদলাতে পারেন, বা অন্য কারও কাছে পাঠাতে পারেন।', 'th-close'],
  ]) {
    await step(p, at_);
    await p.getByText(ask).waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: pick }).click();
    await p.getByText(reply).waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, next);
  }
  await step(p, 2);
  await p.getByText('একটা একটা সুতা স্পর্শ করে দেখুন').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  for (const [mark, name] of Object.entries({ 'shuta-chinta': 'ভাবনা', 'shuta-kaj': 'কাজ', 'shuta-shorir': 'শরীর', 'shuta-mon': 'মন' })) {
    const canvas = await p.locator('.stage canvas').boundingBox(),
      panel = await p.locator('.ask').boundingBox();
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    await btn(p, name).click();
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('একটা ঢিলা হলে বাকিগুলোও ঢিলা হয়।').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'th-ladder');
  await step(p, 3);
  await p.getByText('দোকানে যাওয়ার ভয়। একটা একটা ধাপ স্পর্শ করে নামুন').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  for (const [mark, name] of Object.entries({
    'dhap-ek': 'দরজায় দাঁড়ানো',
    'dhap-dui': 'গলি পর্যন্ত',
    'dhap-tin': 'দোকান দেখা',
    'dhap-char': 'কারও সঙ্গে ঢোকা',
    'dhap-pach': 'একা একটা কিছু কেনা',
  })) {
    const canvas = await p.locator('.stage canvas').boundingBox(),
      panel = await p.locator('.ask').boundingBox();
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    await btn(p, name).click();
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
    await until(p, (e) => !e.cameraState().moving);
  }
  await p.getByText('পাঁচ দিনে নয়, নিজের গতিতে।').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'th-trauma');
  clean(p);
};
