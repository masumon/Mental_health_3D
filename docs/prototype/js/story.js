// One story, eight steps: who, what happened, the thought, the brain, the message, the body, the people around, and help.
import { PLACE, bn, cover, data, h, icon, memory, modal, save, set, settings, still } from './util.js';
import { figure, regions } from './figure.js';
import { fromLine, legend, momentOf, partsOf, useBody } from './inner.js';
import { hasWebGL, loadLib, makeRoom } from './scene3d.js';
import { around, heart, quiet, readingTime, say } from './sound.js';

const WHO = { doctor: 'ডাক্তার', nurse: 'নার্স', teacher: 'শিক্ষক', miss: 'শিক্ষক', ma: 'মা', maa: 'মা', baba: 'বাবা', dadi: 'দাদি', friend: 'বন্ধু', saas: 'শাশুড়ি' };

/** Before the story: whose it is, how long, what may be hard to see. Nothing starts by itself. */
export async function storyDoor(page, id, app) {
  const all = await data('stories'), s = all.find((x) => x.id === id);
  if (!s) return app.go('stories');
  if (s.adult && !app.adult) return app.go('adults');
  const inside = await data('inside');
  app.title(s.title);
  const half = memory.last?.id === id && memory.last.at > 0;
  page.append(h('div.pad',
    cover(all.indexOf(s), { role: 'img', 'aria-label': s.title }),
    h('div', h('h1', s.title), h('p.dim', s.by)),
    h('div.meta', h('span', icon('clock'), `প্রায় ${bn(s.min)} মিনিট`), PLACE[s.place] && h('span', icon('body'), `টের পাওয়া যায় ${PLACE[s.place]}`), s.live && h('span', icon('layers'), 'মানুষটা জীবন্ত 3D')),
    half && h('button.btn.big.main', { onclick: () => player(page, s, app, memory.last.at) }, icon('play', true), 'যেখানে ছিলেন, সেখান থেকে'),
    h(`button.btn.big${half ? '.line' : '.main'}`, { onclick: () => player(page, s, app, 0) }, icon(half ? 'replay' : 'play', !half), half ? 'শুরু থেকে দেখি' : 'দেখা শুরু'),
    s.note && h('div.card.small', h('b', 'দেখার আগে'), h('p', s.note)),
    !!s.signs?.length && h('div.stack', h('h2', 'এতে শরীরে যা যা হয়'), h('div.chips', s.signs.slice(0, 8).map((x) => {
      const sign = inside.signs.find((y) => y.id === x);
      return sign && h('a.chip', { href: `#inside-${x}`, style: { textDecoration: 'none', color: 'inherit' } }, sign.name);
    }))),
    s.left > 0 && h('p.small.dim', `এই ডেমোতে মূল গল্পের ${bn(s.left)}টা দৃশ্য বাদ আছে।`),
  ));
}

async function player(page, s, app, from) {
  page.replaceChildren();
  app.immerse(true);
  app.title(s.title);
  const [story, scenes, places, all, family] = await Promise.all([data('story-lines').then((d) => d[s.id]), data('body-scenes'), data('places'), data('stories'), data('family')]);
  // Where someone stopped is not kept for the stories that another hand on the phone should not find.
  const remembers = !s.adult && !family.never.includes(s.id);
  if (!page.isConnected) return;
  const steps = story.steps, flat = steps.flatMap((step, si) => step.lines.map((line, li) => ({ ...line, si, li })));
  let at = Math.min(from, flat.length - 1), playing = true, peek = false, timer = 0, gone = false, shownStep = -1;

  /* the picture */
  const stage = h('div.stage');
  const layers = [h('div.still', h('div')), h('div.still', h('div'))];
  const cloud = h('div.cloudsay', { hidden: true }), mini = h('div.mini', { hidden: true }), key = h('div', { hidden: true });
  const sos = h('a.btn.wide.sosline', { href: '#help-danger', hidden: true, style: { background: 'var(--help-bg)', color: 'var(--help)' } }, icon('phone'), 'এখনই বিপদ হলে ৯৯৯');
  stage.append(...layers, key, mini, cloud, sos);
  const body = useBody(stage);
  // `first`: the room is on its way. `pictured`: the picture of this line is on its way. No line is read out before its picture is there.
  let room = null, roomReady = false, first = null, pictured = null, tick = 0;
  const live = s.live && hasWebGL() ? [...new Set(flat.filter((o) => o.s && places[o.s.g.place]).map((o) => o.s.g.place))] : [];
  if (live.length) {
    const bar = h('i'), wait = h('div.wait', cover(all.indexOf(s), { 'aria-hidden': 'true' }), h('div', `${s.by} আসছে…`), h('div.bar', bar));
    wait.firstChild.style.width = '180px';
    stage.append(wait);
    room = makeRoom(settings, live, story.cast);
    room.progress = (f) => (bar.style.transform = `scaleX(${Math.max(0.04, f)})`);
    room.lost = () => (roomReady = false);
    room.box.hidden = true;
    stage.prepend(room.box);
    first = room.ready.then(() => loadLib()).then((L) => {
      L.wear(undefined, true);
      roomReady = true;
      if (!gone) draw();
      return pictured;
    }).catch((e) => console.warn('3D', e)).finally(() => {
      first = null;
      wait.classList.add('gone');
      setTimeout(() => wait.remove(), 600);
      if (!gone && !roomReady) draw();
    });
  } else if (flat.some((o) => o.m || (o.b && !('i' in o)))) {
    // The body is fetched while the first lines are on, so that it is there when the story goes inside.
    setTimeout(() => !gone && loadLib().catch(() => {}), 600);
  }
  const fit = () => {
    const w = stage.clientWidth, ht = stage.clientHeight, side = Math.max(w, ht);
    for (const l of layers) l.firstChild.style.width = l.firstChild.style.height = `${side}px`;
    room?.box.style.setProperty('--w', `${Math.max(w, ht * 0.75)}px`);
  };
  const seen = new ResizeObserver(fit);
  seen.observe(stage);

  const showStill = (i) => {
    const k = `${i}`;
    if (layers[0].dataset.k === k && layers[0].classList.contains('on')) return;
    layers.reverse();
    const [a, b] = layers, p = still(s.id, i, s.sheet);
    Object.assign(a.firstChild.style, { backgroundImage: p.style.backgroundImage, backgroundSize: p.style.backgroundSize, backgroundPosition: p.style.backgroundPosition });
    a.dataset.k = k;
    a.classList.add('on');
    b.classList.remove('on');
  };
  /** The nearest picture of the inside for a line that shows the outside. */
  const insideFor = (n) => {
    for (let d = 0; d < flat.length; d++) for (const q of [flat[n + d], flat[n - d]]) if (q && (q.b || q.m)) return q;
    return null;
  };
  const stateFor = (n) => {
    for (let d = 0; d < flat.length; d++) for (const q of [flat[n - d], flat[n + d]]) if (q?.s && room?.has(q.s)) return q.s;
    return null;
  };
  function draw() {
    pictured = null;
    const o = flat[at], inner = o.b || o.m ? o : peek ? insideFor(at) : null;
    const pic = inner && (inner.m ? momentOf(scenes, inner.m, s.age) : fromLine(inner.b));
    const s3 = roomReady && (o.s ? (room.has(o.s) ? o.s : null) : inner ? stateFor(at) : null);
    const useRoom = !!s3 && !(pic && inner.m && !stateFor(at));
    if (useRoom) {
      room.box.hidden = false;
      room.pause(!1);
      pictured = room.show(s3, pic ? partsOf(pic) : null);
    } else if (room) {
      room.box.hidden = true;
      if (roomReady) room.pause(true);
    }
    const useAnatomy = pic && !useRoom;
    if (useAnatomy) {
      pictured = body.open();
      if (body.body) body.body.box.hidden = false;
      body.wear(s.shape, scenes);
      body.show(pic);
    } else if (body.on) body.close();
    for (const l of layers) l.style.visibility = pic || useRoom ? 'hidden' : '';
    if (!pic && !useRoom) showStill(o.i ?? 0);
    mini.hidden = !pic;
    if (pic) mini.innerHTML = figure(regions(pic));
    const look = (p) => (useRoom ? room.engine && lib?.PATHS.find((x) => x.id === p) : body.path(p) ?? lib?.PATHS.find((x) => x.id === p));
    key.hidden = !pic;
    if (pic) key.replaceChildren(legend(pic.paths, look));
    cloud.hidden = !o.th || !!pic;
    cloud.textContent = o.th ?? '';
    sos.hidden = !o.sos;
    const rate = pic ? pic.physiology.heartRate : o.s?.f.heartRate;
    heart(pic || (rate ?? 0) > 95 ? rate : 0);
  }
  let lib = null;
  loadLib().then((L) => {
    lib = L;
    if (!gone && !key.hidden) draw();
  }).catch(() => {});

  /* the words and the buttons */
  const name = h('button', { onclick: () => list() }), who = h('div.who'), text = h('p');
  const eye = h('button.chip', { 'aria-pressed': 'false', onclick: () => ((peek = !peek), eye.setAttribute('aria-pressed', String(peek)), draw()) }, 'ভেতরে দেখুন');
  const dots = h('div.eight', { role: 'group', 'aria-label': 'ধাপ' }, steps.map((step, i) => h('button', { 'aria-label': `${bn(i + 1)}: ${step.name}`, title: step.name, onclick: () => jump(i) }, h('i'))));
  const play = h('button.btn.main', { onclick: () => toggle() });
  const talk = h('div.talk', h('div.stepname', name, eye), h('div.saying', { 'aria-live': 'polite' }, who, text), dots,
    h('div.ctl', h('button.ic', { 'aria-label': 'আগের কথা', onclick: () => step(-1) }, icon('prev')), play, h('button.ic', { 'aria-label': 'পরের কথা', onclick: () => step(1) }, icon('next'))));
  page.append(h('div.player', stage, talk));

  const label = () => play.replaceChildren(icon(playing ? 'pause' : 'play', !playing), playing ? 'থামুন' : settings.stops && flat[at + 1] && flat[at + 1].si !== flat[at].si ? 'পরের ধাপ' : 'চালান');
  function show() {
    clearTimeout(timer);
    const o = flat[at], st = steps[o.si];
    if (shownStep !== o.si) {
      shownStep = o.si;
      name.replaceChildren(icon('list'), h('span', `${bn(o.si + 1)}/${bn(steps.length)} · ${st.name}`));
    }
    who.textContent = o.w ? `${WHO[o.w] ?? 'পাশের মানুষ'} বলছেন` : o.th ? 'মনে মনে' : '';
    who.hidden = !who.textContent;
    text.textContent = o.t;
    eye.hidden = !!(o.b || o.m) || !insideFor(at) || o.si >= steps.length - 1;
    [...dots.children].forEach((d, i) => {
      d.firstChild.style.setProperty('--f', i < o.si ? 1 : i > o.si ? 0 : (o.li + 1) / st.lines.length);
      i === o.si ? d.setAttribute('aria-current', 'step') : d.removeAttribute('aria-current');
    });
    memory.last = remembers ? { id: s.id, at } : null;
    save();
    draw();
    label();
    if (playing) {
      const next = () => {
        if (gone || !playing) return;
        if (settings.stops && flat[at + 1] && flat[at + 1].si !== o.si) {
          playing = false;
          return label();
        }
        step(1, true);
      };
      const mine = ++tick;
      quiet();
      Promise.race([first ?? pictured, new Promise((ok) => setTimeout(ok, 15000))]).then(() => {
        if (gone || !playing || mine !== tick) return;
        if (!say(o.t, () => mine === tick && (timer = setTimeout(next, 700)))) timer = setTimeout(next, readingTime(o.t));
      });
    } else quiet();
  }
  const step = (d, auto) => {
    if (!auto && d > 0 && !playing && settings.stops) playing = false;
    if (at + d >= flat.length) return finish();
    at = Math.max(0, at + d);
    show();
  };
  const jump = (i) => {
    at = flat.findIndex((o) => o.si === i);
    show();
  };
  const toggle = () => {
    if (!playing && settings.stops && flat[at + 1] && flat[at + 1].si !== flat[at].si) at++;
    playing = !playing;
    playing ? show() : (clearTimeout(timer), quiet(), label());
  };
  const list = () => {
    const was = playing;
    if (playing) toggle();
    const shut = modal('আটটা ধাপ', h('div.stack', h('div.steplist', steps.map((st, i) => h('button', { 'aria-current': i === flat[at].si ? 'step' : null, onclick: () => (shut(), (playing = was), jump(i)) }, h('span.n', bn(i + 1)), st.name))),
      h('button.switch', { role: 'switch', 'aria-checked': String(settings.stops), onclick: (e) => (set({ stops: !settings.stops }), e.currentTarget.setAttribute('aria-checked', String(settings.stops)), label()) }, 'প্রতিটা ধাপের শেষে থামুক', h('i'))));
  };
  const leave = () => {
    gone = true;
    clearTimeout(timer);
    quiet();
    heart(0);
    seen.disconnect();
    body.close();
    room?.leave();
  };
  app.leave(leave);
  app.pause(() => playing && toggle());
  const finish = () => {
    leave();
    memory.last = null;
    save();
    ending(page, s, story, app);
  };
  around('story');
  fit();
  show();
}

function ending(page, s, story, app) {
  app.immerse(false);
  const quiz = story.quiz?.length && h('details.fold.card', h('summary', 'কতটা বুঝলাম'), story.quiz.map((q) => {
    const note = h('p.small', { hidden: true, role: 'status' });
    const box = h('div.stack', q.options.map((o, i) => h('button.btn.line.wide', { onclick: (e) => {
      for (const b of box.children) b.className = 'btn line wide';
      e.currentTarget.className = 'btn wide';
      note.hidden = false;
      note.textContent = `${i === q.answer ? 'হ্যাঁ, এটাই।' : `আরেকবার ভাবা যাক। এখানে কাজের উত্তর: ${q.options[q.answer]}।`} ${q.explain}`;
    } }, o)));
    return h('div.stack', { style: { paddingTop: '10px' } }, h('b', q.question), box, note);
  }));
  page.replaceChildren(h('div.pad',
    h('div', h('h1', 'আজ এটুকুই যথেষ্ট'), h('p.dim', s.title)),
    h('div.tiles', story.sum.map((x) => h('div.card', { style: { padding: '10px' } }, still(s.id, x.i, s.sheet), h('p', { style: { lineHeight: 1.5, fontWeight: 600 } }, x.t)))),
    h('a.btn.big.main', { href: '#calm' }, icon('leaf'), 'একটু শান্ত হই'),
    h('div.two', h('button.btn.line', { onclick: () => app.again() }, icon('replay'), 'আবার দেখি'), h('a.btn.line', { href: `#stories-${s.adult ? 'mind' : s.group}` }, icon('book'), 'আরেকটা গল্প')),
    h('div.card.links', { style: { paddingBlock: '4px' } },
      s.more && h('a', { href: s.more.to.replace('#/lesson/', '#story-').replace('#/body/', '#body-') }, icon('body'), s.more.say),
      h('a', { href: '#help' }, icon('phone'), 'সাহায্য লাগলে'),
      h('a', { href: '#family' }, icon('together'), 'বাসায় কাউকে দেখাই')),
    quiz));
  scrollTo(0, 0);
}
