// Measures the 3D of the debug APK on the connected phone or emulator, so that two runs can be compared.
// Needs: the app installed, adb. Run:  node tools/measure-android.mjs [seconds] [serial]   (ONLY=body,body/muscle for some scenes)
// Writes test-results/measure-android.json. Numbers from an emulator are never phone numbers.
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createServer } from 'vite';
import { root } from '../tests/e2e/lib.mjs';

const seconds = Number(process.argv[2] ?? 60);
const APP = 'io.github.masumon.mentalhealth3d';
const PORT = 9333;
const sdk = process.env.ANDROID_HOME;
const adbPath = sdk ? join(sdk, 'platform-tools', 'adb') : 'adb';
const serial = process.argv[3];
const adb = (...a) => execFileSync(adbPath, [...(serial ? ['-s', serial] : []), ...a], { encoding: 'utf8' }).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// The scenes of docs/implementation-plan.md, step 0.
const vite = await createServer({ root, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
const { resolveState } = await vite.ssrLoadModule('/src/lesson/resolve.ts');
const lesson = async (id) => JSON.parse(await readFile(join(root, `src/content/lessons/${id}.json`), 'utf8'));
const scenes = [];
const line = async (id, pick) => {
  for (const s of (await lesson(id)).scenes) {
    for (let i = 0; i < s.segments.length; i++) {
      const state = resolveState(s, i);
      if (pick(s.segments[i], state)) return scenes.push({ name: s.segments[i].id, hash: `#/lesson/${id}`, state });
    }
  }
  throw new Error(`no such line in ${id}`);
};
await line('panic-inside', (g) => g.id === 'in-onset-1');
await line('panic-inside', (g) => g.id === 'in-avoid-3');
await line('anger', (g) => g.id === 'an-line-1');
await line('first-visit', (_, state) => state.stage?.place === 'chamber');
scenes.push(
  { name: 'body', hash: '#/body' },
  { name: 'body/pounding', hash: '#/body/pounding' },
  { name: 'body/muscle', hash: '#/body', muscle: true },
);
const only = process.env.ONLY?.split(',');
if (only) scenes.splice(0, scenes.length, ...scenes.filter((s) => only.includes(s.name)));
await vite.close();

adb('shell', 'am', 'force-stop', APP);
adb('shell', 'monkey', '-p', APP, '-c', 'android.intent.category.LAUNCHER', '1');
adb('shell', 'svc', 'power', 'stayon', 'true');
let pid = '';
for (let i = 0; i < 30 && !pid; i++) {
  await sleep(1000);
  pid = adb('shell', `pidof ${APP} || true`);
}
if (!pid) throw new Error('the app did not start: is it installed?');
adb('forward', `tcp:${PORT}`, `localabstract:webview_devtools_remote_${pid}`);

let target;
for (let i = 0; i < 30 && !target; i++) {
  await sleep(1000);
  target = await fetch(`http://127.0.0.1:${PORT}/json`)
    .then((r) => r.json())
    .then((list) => list.find((t) => t.type === 'page'))
    .catch(() => undefined);
}
if (!target) throw new Error('no WebView to inspect: only a debug build can be measured');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((ok, no) => {
  ws.onopen = ok;
  ws.onerror = no;
});
let id = 0;
const waiting = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  waiting.get(m.id)?.(m);
  waiting.delete(m.id);
};
const run = async (expression) => {
  const m = await new Promise((ok) => {
    waiting.set(++id, ok);
    ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } }));
  });
  if (m.error || m.result.exceptionDetails) throw new Error(JSON.stringify(m.error ?? m.result.exceptionDetails.exception));
  return m.result.result.value;
};

const device = {
  model: adb('shell', 'getprop', 'ro.product.model'),
  android: adb('shell', 'getprop', 'ro.build.version.release'),
  avd: adb('shell', 'getprop', 'ro.boot.qemu.avd_name'),
  renderer: await run(
    "(g => g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL))(document.createElement('canvas').getContext('webgl2'))",
  ),
};
console.log(device);

const results = [];
await mkdir(join(root, 'test-results'), { recursive: true });
for (const quality of ['lite', 'high']) {
  for (const scene of scenes) {
    // A fresh page each time: the engine lowers its own resolution when slow, and that must not carry over.
    await run(
      `localStorage.removeItem('mind3d.speed.v1'); localStorage.setItem('mind3d.settings.v2', JSON.stringify({ quality: '${quality}', keep: false })); location.hash = '#/'; location.reload()`,
    ).catch(() => {});
    await sleep(3000);
    const started = Date.now();
    await run(`location.hash = '${scene.hash}'`);
    await run(`new Promise((ok, no) => { const end = Date.now() + 120000; (function wait() {
      if (window.__engine) return ok(true);
      if (Date.now() > end) return no(new Error('no 3D after 120 s'));
      setTimeout(wait, 100); })(); })`);
    const firstPicture = (Date.now() - started) / 1000;
    await run('window.__engine.complete.then(() => true)');
    // Put the cards away, so that what is measured is what a viewer watches: the story's opening card, then the page is paused.
    const press = (finder) => run(`(() => { const b = ${finder}; b?.click(); return !!b; })()`);
    const byText = (t) => `[...document.querySelectorAll('button')].find((b) => b.textContent.includes('${t}'))`;
    await sleep(500);
    if (scene.muscle) {
      if (!(await press(`document.querySelector('.bodysheet [role="tab"]')`))) throw new Error('no tabs on the body page');
      await run('window.__engine.add("layers").then(() => true)');
      for (let i = 0; i < 2; i++) {
        await sleep(1500);
        if (!(await press(`document.querySelector('[aria-label="বাইরের স্তর"]')`))) throw new Error('no layer button');
      }
    }
    if (scene.state) {
      if (!(await press(byText('শুরু করি')))) throw new Error(`no start button on ${scene.hash}`);
      await sleep(1000);
      if (!(await press(`document.querySelector('[aria-label="থামান"]')`))) throw new Error(`no pause button on ${scene.hash}`);
      await sleep(500);
      await run(`window.__engine.applyState(${JSON.stringify(scene.state)}, true)`);
    } else await press(byText('এমন কিছু নেই'));
    await sleep(5000);
    const samples = [];
    for (let i = 0; i < seconds; i++) {
      await sleep(1000);
      samples.push(await run('window.__engine.stats()'));
    }
    const fps = samples.map((s) => s.fps).sort((a, b) => a - b);
    const last = samples.at(-1);
    const r = {
      scene: scene.name,
      quality,
      fps: fps[Math.floor(fps.length / 2)],
      fpsLowest: fps[0],
      firstPictureSeconds: Number(firstPicture.toFixed(1)),
      triangles: last.triangles,
      calls: last.calls,
      pixelRatio: Number(last.pixelRatio.toFixed(2)),
      tier: last.tier,
    };
    console.log(JSON.stringify(r));
    results.push(r);
    // One picture of each, to see that the scene asked for was really on the screen.
    const png = execFileSync(adbPath, [...(serial ? ['-s', serial] : []), 'exec-out', 'screencap', '-p'], { maxBuffer: 64 * 1024 * 1024 });
    await writeFile(join(root, `test-results/measure-${quality}-${scene.name.replace('/', '-')}.png`), png);
    await writeFile(
      join(root, 'test-results/measure-android.json'),
      JSON.stringify({ date: new Date().toISOString(), seconds, device, results }, null, 2),
    );
  }
}
ws.close();
adb('forward', '--remove', `tcp:${PORT}`);
adb('shell', 'svc', 'power', 'stayon', 'false');
