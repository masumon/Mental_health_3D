// Walks the whole debug app on a connected phone and writes down what a machine can find: speed, stalls, errors, cut words, small or nameless buttons.
// node tools/phone-audit.mjs <serial> pages            every page reached by a link, stories left out
// node tools/phone-audit.mjs <serial> stories [id ...] every step of every story, a picture of each, a sheet a story
// node tools/phone-audit.mjs <serial> more            without the internet, with the phone's large letters, the body's speed, memory
//   (switches mobile data and Wi-Fi off and the letter size up for a few minutes, and puts back what it found)
// node tools/phone-audit.mjs <serial> look story:step ...   one step at three moments, to tell an empty picture from a moving camera
// Writes test-results/phone/. The app's own memory (settings, places) is kept aside and put back at the end. It never touches a telephone link.
import { execFileSync } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const [serial, what = 'pages', ...pick] = process.argv.slice(2);
if (!serial) throw new Error('name the serial that adb devices shows');
const APP = 'io.github.masumon.mentalhealth3d';
const PORT = 9334;
const OUT = 'test-results/phone';
mkdirSync(OUT, { recursive: true });
const adb = (...a) => execFileSync('adb', ['-s', serial, ...a], { encoding: 'utf8' }).trim();
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
const say = (o) => {
  appendFileSync(`${OUT}/${what}.jsonl`, JSON.stringify(o) + '\n');
};

adb('shell', 'am', 'force-stop', APP);
adb('shell', 'monkey', '-p', APP, '-c', 'android.intent.category.LAUNCHER', '1');
await sleep(5000);
adb('forward', `tcp:${PORT}`, `localabstract:webview_devtools_remote_${adb('shell', 'pidof', APP)}`);
const page = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((ok, no) => ((ws.onopen = ok), (ws.onerror = no)));
let id = 0;
const waiting = new Map();
let errors = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id) waiting.get(m.id)?.(m), waiting.delete(m.id);
  else if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description?.slice(0, 200) ?? m.params.exceptionDetails.text);
  else if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) errors.push(m.params.args.map((a) => a.value ?? a.description).join(' ').slice(0, 200));
  else if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push(`${m.params.entry.text} ${m.params.entry.url ?? ''}`.slice(0, 200));
};
const send = (method, params = {}) =>
  new Promise((ok, no) => {
    const n = ++id;
    const late = setTimeout(() => no(new Error(`no answer: ${method}`)), 60000);
    waiting.set(n, (m) => (clearTimeout(late), ok(m)));
    ws.send(JSON.stringify({ id: n, method, params }));
  });
const run = async (expression) => {
  const m = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (m.error || m.result.exceptionDetails) throw new Error(JSON.stringify(m.error ?? m.result.exceptionDetails.exception?.description).slice(0, 300));
  return m.result.result.value;
};
await send('Runtime.enable');
await send('Log.enable');
await send('Page.enable');
await send('Page.addScriptToEvaluateOnNewDocument', {
  source: `window.__long = []; new PerformanceObserver((l) => l.getEntries().forEach((e) => __long.push(Math.round(e.duration)))).observe({ type: 'longtask', buffered: true });`,
});

const kept = `${OUT}/kept-${serial}.json`;
if (!existsSync(kept)) writeFileSync(kept, await run('JSON.stringify({ ...localStorage })'));
// As the app is on a new phone, past the welcome, without its voice.
const clean = () => run(`localStorage.clear(); localStorage.setItem('mind3d.settings.v2', JSON.stringify({ keep: false }))`);
const restore = () => run(`localStorage.clear(); for (const [k, v] of Object.entries(${readFileSync(kept, 'utf8')})) localStorage.setItem(k, v)`);

const LOOK = `(() => {
  const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && +s.opacity > 0.05 && e.checkVisibility(); };
  const name = (e) => (e.getAttribute('aria-label') || e.textContent || e.alt || '').trim().slice(0, 40);
  const box = [...document.querySelectorAll('button, a[href], summary, input, select, textarea, [role=button], [role=tab]')].filter(vis);
  const out = {};
  const put = (k, v) => { if (v.length) out[k] = [...new Set(v)].slice(0, 12); };
  put('small', box.filter((e) => { const r = (e.closest('label') ?? e).getBoundingClientRect(); return r.height < 44 || r.width < 44; }).map((e) => { const r = e.getBoundingClientRect(); return name(e) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height); }));
  put('nameless', box.filter((e) => !name(e) && !e.labels?.length && !e.title && !e.querySelector('img[alt]:not([alt=""])')).map((e) => e.outerHTML.slice(0, 80)));
  const leaf = [...document.querySelectorAll('main *, nav *, header *')].filter((e) => vis(e) && [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()));
  put('cut', leaf.filter((e) => { const s = getComputedStyle(e); return s.overflow !== 'visible' && (e.scrollWidth > e.clientWidth + 2 || e.scrollHeight > e.clientHeight + 4) && !/auto|scroll/.test(s.overflow + s.overflowX + s.overflowY); }).map(name));
  put('outside', leaf.filter((e) => { const r = e.getBoundingClientRect(); return (r.left < -2 || r.right > innerWidth + 2) && !e.closest('.skip'); }).map(name));
  put('tiny', leaf.filter((e) => parseFloat(getComputedStyle(e).fontSize) < 13).map((e) => name(e) + ' ' + getComputedStyle(e).fontSize));
  put('english', leaf.map((e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join(' ').trim()).filter((t) => /[A-Za-z]{4,}/.test(t)).map((t) => t.slice(0, 60)));
  put('broken', [...document.images].filter((i) => i.complete && !i.naturalWidth && i.src).map((i) => i.src.slice(-50)));
  const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
  put('twice', ids.filter((x, i) => ids.indexOf(x) !== i));
  if (document.scrollingElement.scrollWidth > innerWidth + 1) out.sideways = document.scrollingElement.scrollWidth - innerWidth;
  if (!document.querySelector('h1')) out.noTitle = true;
  return out; })()`;
const long = () => run('(() => { const m = Math.max(0, ...__long); __long.length = 0; return m; })()');
const fresh = async (hash) => {
  errors = [];
  await run(`location.hash = '${hash}'; setTimeout(() => location.reload(), 30); 1`);
  await sleep(1200);
};
const heat = () => Number(/temperature: (\d+)/.exec(adb('shell', 'dumpsys', 'battery'))[1]) / 10;
// Only the app's own page is taken, never the phone's screen: a notice that comes down there is the owner's own.
const shot = async () => {
  // The 3D is read from its own canvas straight after it is drawn: a page picture leaves it empty.
  const url = await run(`new Promise((ok) => { let n = 0; (function next() { requestAnimationFrame(() => {
    const c = document.querySelector('.stage canvas'); if (!c) return ok('');
    const small = document.createElement('canvas'); small.width = 216; small.height = Math.round((216 * c.height) / c.width);
    const g = small.getContext('2d'); g.drawImage(c, 0, 0, small.width, small.height);
    const d = g.getImageData(0, 0, small.width, small.height).data; let sum = 0; for (let i = 3; i < d.length; i += 400) sum += d[i];
    if (sum || ++n > 40) return ok(small.toDataURL('image/jpeg', 0.85));
    setTimeout(next, n % 7); }); })(); })`);
  if (url) return Buffer.from(url.split(',')[1], 'base64');
  const m = await send('Page.captureScreenshot', { format: 'jpeg', quality: 85 });
  return Buffer.from(m.result.data, 'base64');
};
const until = (test, ms) => run(`new Promise((ok) => { const t = performance.now(); (function w() { let v = false; try { v = ${test}; } catch {} if (v) return ok(Math.round(performance.now() - t)); if (performance.now() - t > ${ms}) return ok(-1); setTimeout(w, 50); })(); })`);

const volume = /volume is (\d+)/.exec(adb('shell', 'cmd', 'media_session', 'volume', '--stream', '3', '--get'))?.[1];
adb('shell', 'cmd', 'media_session', 'volume', '--stream', '3', '--set', '0');
adb('shell', 'svc', 'power', 'stayon', 'usb');
try {
  await clean();
  if (what === 'more') {
    const get = (space, key) => adb('shell', 'settings', 'get', space, key);
    const was = { wifi: get('global', 'wifi_on'), data: get('global', 'mobile_data'), font: get('system', 'font_scale') };
    writeFileSync(`${OUT}/phone-was.json`, JSON.stringify(was));
    const snap = async (name) => writeFileSync(`${OUT}/more-${name}.jpg`, await sharp(await shot()).resize(360).jpeg({ quality: 72 }).toBuffer());
    const press = (find) => run(`(() => { const b = ${find}; b?.click(); return !!b; })()`);
    const drawnBody = () => until(`document.querySelector('.stage')?.dataset.phase === 'ready' && window.__engine`, 40000);
    const story = async (name, tag) => {
      await fresh(`#/lesson/${name}`);
      const ms = await drawnBody();
      await sleep(600);
      const intro = await run(LOOK);
      await snap(`${tag}-${name}-intro`);
      await press(`[...document.querySelectorAll('.intro button')].find((b) => /শুরু করুন|এখান থেকে দেখুন/.test(b.textContent))`);
      await sleep(1200);
      await run(`document.querySelectorAll('.steps button')[1]?.click()`);
      await sleep(2800);
      await snap(`${tag}-${name}`);
      return { ms, say: await run(`document.querySelector('.caption')?.textContent ?? ''`), intro, playing: await run(LOOK) };
    };
    const PAGES = ['#/', '#/help', '#/help/danger', '#/help/talk', '#/calm', '#/body', '#/feel', '#/topics', '#/practice', '#/plan', '#/poster', '#/about', '#/body/pounding'];
    const walk = async (tag) => {
      for (const hash of PAGES) {
        await fresh(hash);
        await sleep(1500);
        say({ part: tag, hash, title: await run(`document.querySelector('h1')?.textContent ?? ''`), note: await run(`document.querySelector('.offline')?.textContent ?? ''`), tel: await run(`document.querySelectorAll('a[href^="tel:"]').length`), ...(await run(LOOK)), errors: [...new Set(errors)].filter((e) => !/KHR_par/.test(e)) });
        await snap(`${tag}-${hash.slice(2).replace('/', '-') || 'home'}`);
      }
      for (const name of ['panic-inside', 'low-mood']) say({ part: tag, story: name, ...(await story(name, tag)), errors: [...new Set(errors)].filter((e) => !/KHR_par/.test(e)) });
    };
    const again = async () => {
      // The letter size is read when the app starts.
      await run('location.reload()').catch(() => {});
      await sleep(2500);
    };
    try {
      if (!pick.length || pick.includes('body')) {
        const fps = async () => Math.round(await run('window.__engine.stats().fps'));
        for (const hash of ['#/body', '#/body/pounding', '#/body/low', '#/explore']) {
          await fresh(hash);
          const first = await drawnBody();
          await sleep(3000);
          const open = await long();
          const still = await fps();
          await run(`window.__gap = []; { let a = performance.now(); const end = a + 2500; (function f(t) { __gap.push(t - a); a = t; if (t < end) requestAnimationFrame(f); })(a); } 1`);
          for (let i = 0; i < 4; i++) adb('shell', 'input', 'swipe', i % 2 ? '800' : '250', '750', i % 2 ? '250' : '800', '780', '400');
          await sleep(500);
          const g = (await run('__gap')).slice(1).sort((a, b) => a - b);
          const r = { part: 'body', hash, first, open, still, turning: { fps: Math.round((1000 * g.length) / g.reduce((a, b) => a + b, 0)), worst: Math.round(g.at(-1)) }, turnStall: await long() };
          if (hash === '#/body') {
            r.layers = [];
            await press(`document.querySelector('.bodysheet [role="tab"]')`);
            await sleep(2500);
            r.tabStall = await long();
            for (let i = 0; i < 12; i++) {
              if (!(await run(`(() => { const b = document.querySelector('[aria-label^="আরও বা"]'); if (!b || b.disabled) return false; b.click(); return true; })()`))) break;
              await sleep(1800);
              r.layers.push([await fps(), await long()]);
            }
          }
          await snap(`body-${hash.slice(2).replace('/', '-')}`);
          say(r);
        }
      }
      if (!pick.length || pick.includes('memory')) {
        const pss = () => Math.round(/TOTAL PSS:\s+(\d+)/.exec(adb('shell', 'dumpsys', 'meminfo', APP))[1] / 1024);
        await send('HeapProfiler.enable');
        const settle = async () => { await send('HeapProfiler.collectGarbage'); await sleep(1500); return { mb: pss(), heap: Math.round((await run('performance.memory.usedJSHeapSize')) / 1048576) }; };
        await fresh('#/feel');
        await sleep(1500);
        say({ part: 'memory', at: 'list, before', ...(await settle()) });
        for (const name of ['panic-inside', 'low-mood', 'anger', 'tension', 'grief', 'ocd', 'panic-inside']) {
          await run(`location.hash = '#/lesson/${name}'`);
          await sleep(800);
          await drawnBody();
          await sleep(1500);
          const inside = pss();
          await run(`location.hash = '#/feel'`);
          await sleep(1200);
          say({ part: 'memory', at: `after ${name}`, inside, ...(await settle()) });
        }
      }
      if (!pick.length || pick.includes('offline')) {
        adb('shell', 'svc', 'data', 'disable');
        adb('shell', 'svc', 'wifi', 'disable');
        await sleep(2500);
        say({ part: 'offline', net: adb('shell', 'dumpsys connectivity | grep -m1 "Active default network"'), online: await run('navigator.onLine') });
        await walk('offline');
        adb('shell', 'svc', 'data', was.data === '1' ? 'enable' : 'disable');
        if (was.wifi === '1') adb('shell', 'svc', 'wifi', 'enable');
      }
      if (!pick.length || pick.includes('large'))
        for (const size of ['1.3', '1.5']) {
          adb('shell', 'settings', 'put', 'system', 'font_scale', size);
          await sleep(1500);
          await clean();
          await again();
          say({ part: `large${size}`, phone: await run('window.MindShell?.textScale?.()'), app: await run(`getComputedStyle(document.documentElement).getPropertyValue('--scale')`) });
          await walk(`large${size}`);
        }
    } finally {
      adb('shell', 'settings', 'put', 'system', 'font_scale', was.font);
      adb('shell', 'svc', 'data', was.data === '1' ? 'enable' : 'disable');
      if (was.wifi === '1') adb('shell', 'svc', 'wifi', 'enable');
      await sleep(1500);
      console.log('phone put back:', JSON.stringify({ was, now: { wifi: get('global', 'wifi_on'), data: get('global', 'mobile_data'), font: get('system', 'font_scale') } }));
    }
  } else if (what === 'look') {
    // The same step at 1.2, 4 and 8 seconds: is the picture empty for good, or was the camera on its way?
    for (const one of pick) {
      const [story, step] = one.split(':');
      await fresh(`#/lesson/${story}`);
      await until(`document.querySelector('.stage')?.dataset.phase === 'ready' && window.__engine`, 40000);
      await run(`[...document.querySelectorAll('.intro button, main button')].find((b) => /শুরু করুন|এখান থেকে দেখুন/.test(b.textContent))?.click()`);
      await sleep(900);
      await run(`document.querySelectorAll('.steps button')[${step - 1}].click()`);
      const lines = [];
      for (const [i, ms] of [1200, 2600, 3800].entries()) {
        await sleep(ms);
        lines.push(await run(`document.querySelector('main.lesson').dataset.segment`));
        writeFileSync(`${OUT}/look-${story}-${step}-${i}.jpg`, await sharp(await shot()).resize(150).jpeg({ quality: 80 }).toBuffer());
      }
      say({ one, lines });
    }
  } else if (what === 'pages') {
    const todo = ['#/', '#/feel', '#/near', '#/topics', '#/family', '#/plan', '#/poster', '#/explore', '#/body', '#/inside', '#/calm', '#/practice', '#/help', '#/safety', '#/sources', '#/about', '#/adults', '#/nothing'];
    const seen = new Set(todo);
    while (todo.length) {
      const hash = todo.shift();
      try {
        // Sub-pages of one kind are the same page with other words: no reload, so that it goes quickly.
        const first = hash.split('/').length < 3;
        if (first) await fresh(hash);
        else {
          errors = [];
          await run(`__long.length = 0; location.hash = '${hash}'`);
        }
        await sleep(first ? 3500 : 1600);
        const r = { hash, longest: await long(), title: await run(`document.querySelector('h1')?.textContent ?? ''`), ...(await run(LOOK)) };
        const links = await run(`[...document.querySelectorAll('a[href^="#/"]')].map((a) => a.getAttribute('href'))`);
        for (const l of links) if (!l.startsWith('#/lesson') && !l.startsWith('#/calendar') && !seen.has(l)) seen.add(l), todo.push(l);
        if (first) {
          writeFileSync(`${OUT}/page-${hash.slice(2) || 'home'}.jpg`, await sharp(await shot()).resize(360).jpeg({ quality: 70 }).toBuffer());
          await run(`window.__gap = []; { let a = performance.now(); const end = a + 2600; (function f(t) { __gap.push(t - a); a = t; if (t < end) requestAnimationFrame(f); })(a); } 1`);
          for (let i = 0; i < 3; i++) adb('shell', 'input', 'swipe', '540', '1700', '540', '700', '250');
          await sleep(800);
          const g = (await run('__gap')).sort((a, b) => a - b);
          r.scroll = { middle: Math.round(g[g.length >> 1]), p95: Math.round(g[Math.floor(g.length * 0.95)]), worst: Math.round(g.at(-1)) };
          await long();
        }
        if (errors.length) r.errors = [...new Set(errors)].slice(0, 5);
        say(r);
      } catch (e) {
        say({ hash, failed: e.message });
      }
    }
  } else {
    const all = readdirSync('src/content/lessons').map((f) => f.replace('.json', ''));
    for (const story of pick.length ? pick : all) {
      const cells = [];
      try {
        await fresh(`#/lesson/${story}`);
        // The door for adults has one question.
        const door = await run(`(() => { const b = !document.querySelector('.intro, main.lesson') && [...document.querySelectorAll('main button')].find((b) => /আঠারো|১৮|হ্যাঁ|প্রাপ্ত/.test(b.textContent)); b && b.click(); return !!b; })()`);
        const intro = await until(`document.querySelector('.intro')`, 15000);
        const drawn = await until(`document.querySelector('.stage')?.dataset.phase === 'ready' && window.__engine`, 60000);
        const opening = await long();
        const look = await run(LOOK);
        await run(`[...document.querySelectorAll('.intro button, main button')].find((b) => /শুরু করুন|এখান থেকে দেখুন/.test(b.textContent))?.click()`);
        await sleep(1500);
        const n = await run(`document.querySelectorAll('.steps button').length`);
        say({ story, door, intro, drawn, opening, steps: n, tempC: heat(), errors: [...new Set(errors)].slice(0, 5), ...look });
        for (let i = 0; i < n; i++) {
          errors = [];
          await long();
          await run(`document.querySelectorAll('.steps button')[${i}].click()`);
          await sleep(2600);
          const change = await long();
          await sleep(900);
          const s = await run(`(() => { const s = window.__engine.stats(); return { fps: Math.round(s.fps), ratio: +s.pixelRatio.toFixed(2), tier: s.tier, tri: s.triangles, calls: s.calls }; })()`);
          const at = await run(`(() => { const m = document.querySelector('main.lesson'); return { line: m.dataset.segment, status: m.dataset.status, say: document.querySelector('.caption')?.textContent.slice(0, 60) }; })()`);
          cells.push(await sharp(await shot()).resize(216).jpeg({ quality: 72 }).toBuffer());
          say({ story, step: i + 1, ...at, ...s, change, still: await long(), ...(await run(LOOK)), ...(errors.length ? { errors: [...new Set(errors)].slice(0, 5) } : {}) });
        }
      } catch (e) {
        say({ story, failed: e.message });
      }
      if (cells.length) {
        const h = (await sharp(cells[0]).metadata()).height;
        await sharp({ create: { width: 216 * Math.min(6, cells.length), height: h * Math.ceil(cells.length / 6), channels: 3, background: '#fff' } })
          .composite(cells.map((input, i) => ({ input, left: 216 * (i % 6), top: h * Math.floor(i / 6) })))
          .jpeg({ quality: 72 })
          .toFile(`${OUT}/story-${story}.jpg`);
      }
    }
  }
} finally {
  await restore().catch((e) => console.log('NOT PUT BACK', e.message));
  if (volume) adb('shell', 'cmd', 'media_session', 'volume', '--stream', '3', '--set', volume);
  adb('shell', 'svc', 'power', 'stayon', 'false');
  adb('forward', '--remove', `tcp:${PORT}`);
  ws.close();
}
console.log('done');
