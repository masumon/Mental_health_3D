// Pictures of the inside, by name. The names, looks and numbers are the app's own (data/body-scenes.json).
import { h } from './util.js';
import { figure, regions } from './figure.js';
import { drawn, getBody, hasWebGL } from './scene3d.js';
import { settings } from './util.js';

const keep = (n, lo, hi) => Math.round(Math.min(hi, Math.max(lo, n)) * 100) / 100;
/** The same sum as src/body/picture.mjs: how strongly the drawn body answers at each age. */
export function forAge(scenes, f, ageId = 'adult') {
  const age = scenes.ages.find((a) => a.id === ageId), rest = scenes.bodies.rest;
  return {
    heartRate: keep(rest.heartRate + age.rest + (f.heartRate - rest.heartRate) * age.rise, 40, 160),
    breathRate: keep(f.breathRate + age.breath, 4, 40), breathDepth: f.breathDepth, tension: keep(f.tension * Math.min(1.1, age.rise + 0.1), 0, 1),
  };
}
export function momentOf(scenes, id, age) {
  const m = scenes.moments[id], look = scenes.looks[m.look];
  const solid = new Set([...look.solid, ...(m.solid ?? [])]), ghost = new Set([...look.ghost, ...(m.ghost ?? [])]);
  for (const p of m.ghost ?? []) solid.delete(p);
  for (const p of solid) ghost.delete(p);
  for (const p of m.hidden ?? []) solid.delete(p), ghost.delete(p);
  return { name: m.name, simple: m.simple, view: m.view, solid: [...solid], ghost: [...ghost], highlight: m.highlight, labels: m.labels, paths: m.paths, cut: m.cut ?? 0, physiology: forAge(scenes, scenes.bodies[m.body], age) };
}
/** The short form in the story files, spelled out. */
export const fromLine = (b) => ({ view: b.v, solid: b.s, ghost: b.g, highlight: b.h, labels: b.l, paths: b.p, cut: b.c, physiology: b.f });
export const partsOf = (p) => ({ view: p.view, highlight: p.highlight, labels: p.labels, paths: p.paths, cut: p.cut, physiology: p.physiology, parts: Object.fromEntries([...p.solid.map((x) => [x, 'solid']), ...p.ghost.map((x) => [x, 'ghost'])]) });

const BLOOD = new Set(['adrenaline', 'cortisol', 'cortisol-brake', 'hpa', 'thyroid-call', 'cycle-call', 'night']);
const SLOW = new Set(['cortisol', 'cortisol-brake', 'hpa']);
const OTHER = new Set(['air', 'tears']);
/** Nerve: thin and at once. Hormone: soft, in the blood, and later. The words sit beside the picture, two at most. */
export function legend(paths, lookup) {
  return h('div.legend', paths.filter((p) => lookup(p)).slice(0, 2).map((id) => {
    const p = lookup(id), kind = OTHER.has(id) ? '' : SLOW.has(id) ? 'হরমোন, রক্তে, আস্তে' : BLOOD.has(id) ? 'হরমোন, রক্তে ভেসে' : 'স্নায়ু, প্রায় সঙ্গে সঙ্গে';
    return h('span', h(`i.${SLOW.has(id) ? 'slow' : BLOOD.has(id) ? 'blood' : 'nerve'}`, { style: { '--c': p.color } }), kind ? `${p.name} · ${kind}` : p.name);
  }));
}

/** Puts the one 3D body into `stage`. While it loads there is a calm wait; where there is no 3D, a drawn figure takes its place. */
export function useBody(stage) {
  const flat = h('div.wait', { style: { background: 'transparent' }, hidden: true });
  const bar = h('i'), wait = h('div.wait', h('div', 'শরীরটা আসছে…'), h('div.bar', bar));
  const u = { body: null, on: false, last: null, bad: !hasWebGL() };
  const showFlat = (p) => {
    flat.hidden = false;
    flat.innerHTML = `<div style="height:min(56vh,360px)">${figure(regions(p)).replace('<svg', '<svg style="height:100%"')}</div>`;
    if (p.name) flat.append(h('b', p.name));
  };
  u.open = () => (u.on ? u.ready : (u.ready = start()));
  const start = async () => {
    u.on = true;
    stage.prepend(flat);
    if (u.bad) return;
    const b = (u.body = getBody(settings));
    stage.prepend(b.box);
    stage.append(wait);
    if (b.loaded) wait.remove();
    b.progress = (f) => (bar.style.transform = `scaleX(${Math.max(0.04, f)})`);
    b.mount(stage);
    try {
      await b.ready;
      b.loaded = true;
      if (u.on && u.last) u.show(u.last, true);
      await drawn();
    } catch (e) {
      console.warn('3D', e);
      u.bad = true;
      b.box.remove();
      if (u.on && u.last) showFlat(u.last);
    }
    wait.classList.add('gone');
    setTimeout(() => wait.remove(), 600);
  };
  u.show = (p, instant) => {
    u.last = p;
    if (u.bad) return showFlat(p);
    if (!u.body?.loaded) return;
    u.body.show(u.body.state(p.view, p), instant || settings.still);
  };
  u.wear = (shape, scenes) => u.body?.ready.then(() => u.on && u.body.L.wear(shape ? scenes.shapes[shape] : undefined, true)).catch(() => {});
  u.close = () => {
    if (!u.on) return;
    u.on = false;
    wait.remove();
    flat.remove();
    if (u.body) {
      u.body.onSelect = u.body.progress = null;
      u.body.park();
    }
  };
  u.path = (id) => u.body?.paths?.get(id);
  return u;
}
