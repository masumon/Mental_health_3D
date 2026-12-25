// The body in layers, and one feeling followed through it. Both use the one 3D body.
import { bn, choice, data, h, icon, modal, pressed, set, settings } from './util.js';
import { HIDDEN_UNLESS, STOPS } from './body-data.js';
import { legend, momentOf, useBody } from './inner.js';
import { around, heart, quiet, readingTime, say } from './sound.js';

const PEOPLE = [['man', 'পুরুষ', 'adult'], ['woman', 'নারী', 'adult', 'woman'], ['teen', 'কিশোর', 'teen', 'teen'], ['girl', 'কিশোরী', 'teen', 'girl'], ['child', 'শিশু', 'child', 'child'], ['older', 'বয়স্ক', 'older'], ['expecting', 'গর্ভবতী', 'adult', 'expecting']];
const personOf = (id) => PEOPLE.find((p) => p[0] === id) ?? PEOPLE[0];

/** The same three ways to move it that fingers have, as buttons too. */
function tools(body, more) {
  const b = (name, label, fn) => h('button.ic', { 'aria-label': label, onclick: () => body.body?.engine && fn(body.body.engine) }, icon(name));
  return h('div.tools', b('plus', 'কাছে আনুন', (e) => e.zoomBy(0.78)), b('minus', 'দূরে নিন', (e) => e.zoomBy(1.28)), b('left', 'বাঁয়ে ঘোরান', (e) => e.rotateBy(-0.5, 0)), b('right', 'ডানে ঘোরান', (e) => e.rotateBy(0.5, 0)), b('reset', 'আগের মতো', (e) => e.resetView()), more);
}

export async function bodyPage(page, arg, app) {
  app.stagePage(true);
  if (PEOPLE.some((p) => p[0] === arg)) set({ sex: arg });
  const [scenes, inside] = await Promise.all([data('body-scenes'), data('inside')]);
  if (!page.isConnected) return;
  const stage = h('div.stage'), sheet = h('section.sheet', { 'aria-label': 'শরীরের পাতা' }), key = h('div');
  const body = useBody(stage);
  const cover = h('button.ic', { 'aria-label': 'ঢেকে দিন', title: 'ঢেকে দিন', onclick: () => open('layer', 0) }, icon('hide'));
  stage.append(key, tools(body, cover));
  page.append(h('div.bodypage', stage, sheet));

  let tab = 'layer', stop = 3, feel = null, at = 0, path = scenes.messengers[1], picked = null, alone = null, over = {};
  const person = () => personOf(settings.sex);
  const pathOf = (id) => body.path(id);

  const picture = () => {
    const [who, , age] = person();
    if (tab === 'layer') {
      const s = STOPS[stop], clothed = who === 'man' || who === 'older';
      // Only the grown man's figure wears clothes in this demo. Everyone else is drawn like glass, never as bare skin.
      const solid = s.id === 'skin' && !clothed ? ['eyes', 'irises'] : s.solid, ghost = s.id === 'skin' && !clothed ? ['skin'] : s.ghost;
      return { name: s.name, view: 'full', solid: who === 'expecting' && stop === 3 ? [...solid, 'womb'] : solid, ghost, highlight: [], labels: [], paths: s.paths, cut: 0, physiology: momentOf(scenes, 'at-rest', age).physiology };
    }
    return momentOf(scenes, tab === 'feel' ? (feel ? steps()[at].moment : 'at-rest') : path.moment, age);
  };
  const steps = () => feel.steps.filter((x) => ['brain', 'messenger', 'organ', 'feel', 'passes'].includes(x.kind));
  function draw() {
    const p = picture();
    body.wear(person()[3], scenes);
    const e = body.body?.engine;
    e?.setLayerOverrides(over);
    body.show(p);
    key.replaceChildren(legend(p.paths, pathOf));
    heart(tab !== 'layer' ? p.physiology.heartRate : 0);
  }
  const clear = () => {
    picked = alone = null;
    over = {};
    const e = body.body?.engine;
    if (e) {
      e.setLayerOverrides({});
      e.isolate(null);
      e.select(null);
    }
  };
  function pick(id) {
    const e = body.body?.engine;
    picked = id;
    if (!id) alone = null;
    else if (over[id] === 'hidden' || !partShown(id)) over = { ...over, [id]: 'solid' };
    e?.setLayerOverrides(over);
    e?.select(id);
    if (alone && id) e?.isolate((alone = id));
    fill();
    sheet.scrollTop = 0;
  }
  const partShown = (id) => {
    const p = picture();
    return p.solid.includes(id) || p.ghost.includes(id);
  };
  const open = (t, s) => {
    clear();
    tab = t;
    if (s != null) stop = s;
    sheet.classList.remove('low');
    draw();
    fill();
  };
  const tabButton = (id, name) => h('button', { role: 'tab', 'aria-selected': String(tab === id), onclick: () => (tab === id && !picked ? sheet.classList.toggle('low') : open(id)) }, name);

  function card(id) {
    const part = body.body.parts.get(id), e = body.body.engine;
    return h('div.stack', h('div.row', h('h2.grow', part.name), h('button.ic', { 'aria-label': 'বন্ধ করুন', onclick: () => (alone && e.isolate(null), (alone = null), pick(null)) }, icon('close'))),
      h('p', part.info), part.enlarged && h('p.small.dim', 'দেখার সুবিধার জন্য একটু বড় করে আঁকা।'),
      h('div.chips',
        h('button.chip', { 'aria-pressed': String(alone === id), onclick: () => (e.isolate((alone = alone === id ? null : id)), fill()) }, 'শুধু এটা'),
        h('button.chip', { onclick: () => (alone && e.isolate((alone = null)), (over = { ...over, [id]: 'hidden' }), e.setLayerOverrides(over), pick(null)) }, 'লুকান'),
        h('button.chip', { onclick: () => (clear(), draw(), fill()) }, 'সব ফিরিয়ে আনুন')));
  }
  function layerTab() {
    const s = STOPS[stop];
    const go = (n) => ((stop = Math.max(0, Math.min(4, n))), clear(), draw(), fill());
    const list = body.body?.parts ? [...new Set([...s.solid, ...(person()[0] === 'expecting' && stop === 3 ? ['womb'] : [])])].filter((id) => body.body.parts.has(id) && (id !== 'womb' || person()[0] === 'expecting') && id !== 'male-organs') : [];
    return [
      h('div.stops', h('button.ic', { 'aria-label': 'বাইরের স্তর', disabled: stop === 0, onclick: () => go(stop - 1) }, icon('prev')), h('div.mid', { 'aria-live': 'polite' }, h('b', s.name), h('span.small.dim', s.say)), h('button.ic', { 'aria-label': 'ভেতরের স্তর', disabled: stop === 4, onclick: () => go(stop + 1) }, icon('next'))),
      h('input', { type: 'range', min: 0, max: 4, step: 1, value: stop, 'aria-label': 'কোন স্তর', 'aria-valuetext': s.name, onchange: (e) => go(+e.target.value) }),
      !!Object.keys(over).length && h('button.btn.line', { onclick: () => (clear(), draw(), fill()) }, icon('eye'), 'সব ফিরিয়ে আনুন'),
      h('div', h('b.small', 'ছুঁয়ে দেখুন, বা নাম বেছে নিন'), h('div.chips.scrollx', { style: { marginTop: '6px' } }, list.map((id) => h('button.chip', { onclick: () => pick(id) }, body.body.parts.get(id).name)))),
      people(),
    ];
  }
  const people = () => h('div', h('b.small', 'কার শরীর'), h('div', { style: { height: '6px' } }), choice('কার শরীর', PEOPLE.map(([v, n]) => [v, n]), person()[0], (v) => {
    set({ sex: v });
    clear();
    draw();
    fill();
  }, true), person()[0] !== 'man' && person()[0] !== 'older' && tab === 'layer' && stop === 0 && h('p.small.dim', 'এই শরীরটা কাচের মতো আঁকা, খোলা গা দেখানো হয় না।'));
  function feelTab() {
    const signs = inside.signs.filter((x) => !['desire', 'body-guard'].includes(x.id));
    const group = feel?.group ?? 'chest';
    const pickFeel = (x) => ((feel = x), (at = 0), draw(), fill());
    const list = h('div.chips.scrollx', signs.filter((x) => x.group === group).map((x) => h('button.chip', { 'aria-pressed': String(x === feel), onclick: () => pickFeel(x) }, x.name)));
    const groups = choice('কোথায়', inside.groups.map((g) => [g.id, g.name]), feel ? group : null, (g) => pickFeel(signs.find((x) => x.group === g)), true);
    if (!feel) return [h('b', 'কোথায় টের পান?'), groups];
    const all = steps(), st = all[at];
    return [groups, list,
      h('div', { 'aria-live': 'polite' }, h('b.small.dim', `${bn(at + 1)}/${bn(all.length)} · ${inside.kinds[st.kind]}`), h('p', { style: { fontWeight: 600, fontSize: '1.12rem', lineHeight: 1.5, minHeight: '3.4rem' } }, st.text)),
      h('div.two', h('button.btn.line', { disabled: at === 0, onclick: () => (at--, draw(), fill()) }, 'আগেরটা'), at < all.length - 1 ? h('button.btn.main', { onclick: () => (at++, draw(), fill()) }, 'তারপর?') : h('a.btn.main', { href: '#calm' }, 'শান্ত হই')),
      h('a.btn.line', { href: `#inside-${feel.id}` }, 'পুরোটা দেখি'),
      feel.check && h('a.btn.wide', { href: '#help-danger', style: { background: 'var(--help-bg)', color: 'var(--help)' } }, icon('phone'), 'কখন দেরি নয়, ৯৯৯')];
  }
  const pathTab = () => [
    choice('কোন বার্তা', scenes.messengers.map((m) => [m.id, m.name]), path.id, (id) => ((path = scenes.messengers.find((m) => m.id === id)), draw(), fill()), true),
    h('div', { 'aria-live': 'polite' }, h('h2', path.name), h('p', `${path.does}।`)),
    h('div.small', h('p', h('b', 'কোথা থেকে: '), path.from), path.speed && h('p', h('b', 'কত দ্রুত: '), path.speed), h('p', h('b', 'মনে রাখুন: '), path.not)),
    h('p.small.dim', 'আঁকা পথ, বোঝানোর জন্য। আসল হরমোন চোখে দেখা যায় না।'),
  ];
  function fill() {
    const x = sheet.querySelector('.chips.scrollx')?.scrollLeft ?? 0, scroll = [...sheet.querySelectorAll('.scrollx')].map((e) => e.scrollLeft), had = document.activeElement?.getAttribute?.('aria-label') ?? document.activeElement?.textContent;
    sheet.replaceChildren(h('button.grab', { 'aria-label': 'তথ্য ছোট বা বড় করুন', onclick: () => sheet.classList.toggle('low') }), h('div.tabs', { role: 'tablist' }, tabButton('layer', 'স্তর'), tabButton('feel', 'অনুভূতি'), tabButton('path', 'বার্তা')),
      ...(picked && body.body?.parts ? [card(picked)] : tab === 'layer' ? layerTab() : tab === 'feel' ? feelTab() : pathTab()).filter(Boolean));
    [...sheet.querySelectorAll('.scrollx')].forEach((e, i) => {
      e.scrollLeft = scroll[i] ?? 0;
      const on = e.querySelector('[aria-pressed="true"]');
      if (on && (on.offsetLeft + on.offsetWidth > e.scrollLeft + e.clientWidth || on.offsetLeft < e.scrollLeft)) e.scrollLeft = on.offsetLeft - 40;
    });
    // The control that was used keeps the focus, so a keyboard or a screen reader is not thrown back to the start.
    if (had) [...sheet.querySelectorAll('button, input')].find((e) => (e.getAttribute('aria-label') ?? e.textContent) === had)?.focus({ preventScroll: true });
  }
  app.leave(() => {
    clear();
    body.wear(undefined, scenes);
    body.close();
    heart(0);
  });
  around('story');
  draw();
  fill();
  await body.open();
  if (!page.isConnected) return;
  if (body.body) body.body.onSelect = (id) => (tab === 'layer' && id !== picked ? pick(HIDDEN_UNLESS.includes(id) && person()[0] !== 'expecting' ? null : id) : null);
  draw();
  fill();
}

/** One feeling, start to end. What could be dangerous is asked first. */
export async function insidePage(page, id, app) {
  const [scenes, d] = await Promise.all([data('body-scenes'), data('inside')]);
  const x = d.signs.find((s) => s.id === id) ?? d.journeys.find((j) => j.id === id);
  if (!x || !page.isConnected) return x || app.go('inside');
  if (['desire', 'body-guard'].includes(id) && !app.adult) return app.go('adults');
  app.immerse(true);
  app.title(x.name);
  const frames = x.steps.map((s) => ({ kind: s.kind, label: d.kinds[s.kind], moment: s.moment, lines: [[null, s.text]] }));
  if (x.doctor) frames.push({ kind: 'doctor', label: 'কখন ডাক্তার', moment: 'second-look', lines: [[null, x.doctor.first]] });
  if (x.say) frames.push({ kind: 'say', label: 'নিজেকে বলুন', moment: 'settled', lines: [...(x.doctor ? [[null, d.lead]] : []), [null, `“${x.say}”`]] });
  if (x.family) frames.push({ kind: 'family', label: 'বাড়ির মানুষের জন্য', moment: 'leaning-close', lines: [['যা দেখেন', x.family.sees], ['যা বলে ফেলেন', `“${x.family.says}”`], ['যা বলতে পারেন', `“${x.family.better}”`]] });
  const alarms = (x.doctor?.alarms ?? []).filter((a) => a !== 'harm').map((a) => d.alarms[a].text), harm = x.doctor?.alarms.includes('harm');
  let at = 0, asked = !x.check, age = x.age ?? 'adult', playing = false, timer = 0;
  const shape = () => (x.body && x.body !== 'man' ? x.body : age === 'teen' ? 'teen' : age === 'child' ? 'child' : undefined);
  const stage = h('div.stage'), key = h('div'), body = useBody(stage), words = h('div.talk');
  stage.append(key, tools(body));
  page.append(h('div.player', stage, words));
  const call = () => h('a.btn.main', { href: 'tel:999' }, icon('phone'), '৯৯৯');
  const list = (all) => h('ul.dots', { style: { lineHeight: 1.5 } }, all.map((t) => h('li', t)));

  function draw() {
    const p = momentOf(scenes, asked ? frames[at].moment : 'at-rest', age);
    body.wear(scenes.shapes[shape()] ? shape() : undefined, scenes);
    body.show(p);
    key.replaceChildren(legend(p.paths, (i) => body.path(i)));
    heart(asked ? p.physiology.heartRate : 0);
  }
  function show() {
    clearTimeout(timer);
    draw();
    if (!asked) {
      quiet();
      return words.replaceChildren(h('div.stepname', 'আগে এটুকু দেখুন'), list(alarms), h('p.small', 'এমন হলে দেরি নয়।'),
        h('div.two', call(), h('button.btn', { onclick: () => ((asked = true), show()) }, 'এমন কিছু নেই, দেখি')));
    }
    const f = frames[at], last = at === frames.length - 1;
    const text = f.lines.map((l) => l.filter(Boolean).join(': ')).join(' ');
    words.replaceChildren(...[
      h('div.stepname', h('span', `${bn(at + 1)}/${bn(frames.length)} · ${f.label}`), h('button.chip', { onclick: more }, 'আরও জানি')),
      h('div.saying', { 'aria-live': 'polite' }, f.lines.map(([tag, t], i) => [tag && h('div.who', tag), h('p', { style: f.lines.length > 1 && (tag || i === 0) ? { fontSize: '1.08rem' } : null }, t)]), f.kind === 'doctor' && !x.check && !!alarms.length && list(alarms), f.kind === 'doctor' && harm && h('p', { style: { fontSize: '1.08rem' } }, d.alarms.harm.text)),
      f.kind === 'doctor' && (alarms.length || harm) && h('div.two', call(), harm ? h('a.btn', { href: '#help-alone' }, 'একা থাকবেন না') : h('a.btn', { href: '#help-doctor' }, 'ডাক্তার দেখাই')),
      last && h('div.two', h('a.btn.main', { href: '#calm' }, icon('leaf'), 'শান্ত হই'), h('a.btn', { href: '#inside' }, 'আর কী মেলে?')),
      h('div.eight', { role: 'group', 'aria-label': 'ধাপ' }, frames.map((g, i) => h('button', { 'aria-label': `${bn(i + 1)}: ${g.label}`, 'aria-current': i === at ? 'step' : null, onclick: () => ((at = i), show()) }, h('i', { style: { '--f': i <= at ? 1 : 0 } })))),
      h('div.ctl', h('button.ic', { 'aria-label': 'আগের ধাপ', disabled: at === 0, onclick: () => (at--, show()) }, icon('prev')),
        h('button.btn.main', { onclick: () => ((playing = !playing), show()) }, icon(playing ? 'pause' : 'play', !playing), playing ? 'থামুন' : 'নিজে চলুক'),
        h('button.ic', { 'aria-label': 'পরের ধাপ', disabled: last, onclick: () => (at++, show()) }, icon('next'))),
    ].filter(Boolean));
    const next = () => (playing && at < frames.length - 1 ? (at++, show()) : ((playing = false), show()));
    const spoken = say(text, () => playing && (timer = setTimeout(next, 800)));
    if (playing && !spoken) timer = setTimeout(next, readingTime(text));
  }
  const more = () => {
    playing = false;
    clearTimeout(timer);
    quiet();
    const m = scenes.moments[frames[at].moment], who = scenes.ages.find((a) => a.id === age), causes = d.causes.filter((c) => c.signs.includes(x.id));
    const ages = !x.age && x.group !== 'life' && !x.body;
    modal(x.name, h('div.stack',
      ages && h('div', h('b', 'কার শরীর'), h('div', { style: { height: '8px' } }), choice('কার শরীর', scenes.ages.map((a) => [a.id, a.name]), age, (v) => ((age = v), draw(), (about.textContent = scenes.ages.find((a) => a.id === v).lines.join(' '))))),
      h('p.small', { id: 'about-age' }, who.lines.join(' ')),
      !!causes.length && h('div.stack', h('h3', 'শরীরের কারণও হতে পারে'), h('p.small.dim', 'এটা রোগ মাপে না। ডাক্তার দেখে, দরকারে পরীক্ষা করে বলবেন।'), causes.map((c) => h('details.fold', h('summary', c.name), h('p', c.feels), h('p', c.why), h('p', h('b', 'ডাক্তারের কাছে: '), c.asks))), h('b', d.sooner.title), list(d.sooner.lines)),
      h('div.stack', h('h3', 'কতটা জানা'), h('p', h('b', 'ভালো জানা: '), x.known.sure), h('p', h('b', 'পুরো জানা নেই: '), x.known.unsure), h('p', h('b', 'এই ছবিতে সরল করা: '), m.simple)),
      h('p.small.dim', 'কোনো মনোরোগ বিশেষজ্ঞ বা মনোবিজ্ঞানী এখনো এটা দেখে দেননি।')), { onclose: show });
    const about = document.getElementById('about-age');
  };
  app.leave(() => {
    clearTimeout(timer);
    quiet();
    heart(0);
    body.wear(undefined, scenes);
    body.close();
  });
  app.pause(() => playing && ((playing = false), show()));
  around('story');
  show();
  await body.open();
  if (page.isConnected) draw();
}
export { pressed };
