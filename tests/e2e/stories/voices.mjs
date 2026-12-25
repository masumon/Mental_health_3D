import assert from 'node:assert/strict';

export default async ({ LITE, lesson, at, btn, engine, until, step, clean, ready }) => {
  // Badol's shop: what a stranger can notice, what to say to someone who hears it, and six things that bring the tea stall back.
  const p = await lesson({ id: 'voices', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 11);

  await step(p, 5);
  await p.getByText('কাছের কারও মধ্যে এমন কিছু দেখছেন?').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'যা নেই, তার উত্তর দেয়' }).click();
  await p.getByText('দেরি নয়। শান্তভাবে').waitFor();

  await step(p, 7);
  await p.getByText('আপনি লাবনীর জায়গায় হলে কী বলতেন?').waitFor({ timeout: 240000 });
  await p.locator('.ask').getByRole('button', { name: 'আমি শুনছি না, কিন্তু তোমার ভয়টা বুঝি।' }).click();
  await p.getByText('সত্যিটাও বলা হলো').waitFor();

  await step(p, 10);
  await p.getByText('ছয়টা জিনিস স্পর্শ করুন').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  const things = { near: 'লাবনী', medicine: 'ওষুধ', clock: 'ঘড়ি', tool: 'স্ক্রু ড্রাইভার', tea: 'চা', phone: 'ফোন' };
  for (const [mark, name] of Object.entries(things)) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
    await btn(p, name).click();
    await p.waitForTimeout(150);
    assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true');
  }
  await p.getByText('দোকানটা আবার রাস্তার ওপারেই').waitFor();
  await p.locator('.ask .btn').last().click();
  assert.equal((await at(p)).scene, 'vo-close');
  clean(p);
};
