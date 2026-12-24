import assert from 'node:assert/strict';

export default async ({ LITE, lesson, btn, engine, until, step, clean, ready }) => {
  // Babul's shop: the five places in the stream can be reached by touch, and the floor falls dry.
  const p = await lesson({ id: 'gambling', settings: { ...LITE, muted: true, speed: 1.5 } });
  await ready(p);
  assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
  assert.equal(await p.locator('.steps button').count(), 10);
  await step(p, 8);
  await p.getByText('স্রোতে বাঁধ দিন').waitFor({ timeout: 240000 });
  await until(p, (e) => !e.cameraState().moving);
  const canvas = await p.locator('.stage canvas').boundingBox(),
    panel = await p.locator('.ask').boundingBox();
  for (const mark of ['truth', 'money', 'lure', 'debts', 'counsel']) {
    const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
    assert.ok(
      at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y,
      `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`,
    );
  }
  for (const name of ['একজনকে পুরো সত্যি', 'টাকার ভার অন্যের হাতে', 'অ্যাপ মুছে ফেলা', 'দেনার তালিকা', 'কাউন্সেলিং']) await btn(p, name).click();
  await p.getByText('মেঝে শুকাল').waitFor();
  clean(p);
};
