// The two 3D worlds: the body in layers, and a living person inside a drawn room.
// Both use the app's own engine (js/engine.js, built from src/engine and src/stage). It is fetched only when first needed.
import { FAR_OF, GROUPS_OF, MORE_PARTS, MORE_PATHS, MORE_VIEWS } from './body-data.js';

let lib = null;
/** Two frames on: what was just asked for is on the screen by then. A page that is not seen draws no frames, so there is a way out. */
export const drawn = () => Promise.race([new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(ok)))), new Promise((ok) => setTimeout(ok, 4000))]);
export const loadLib = () => (lib ??= import('./engine.js'));

export function hasWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

const host = (name) => {
  const box = document.createElement('div');
  box.className = `world ${name}`;
  box.innerHTML = '<canvas></canvas><div class="labels"></div>';
  return box;
};

/** Sleeps while it is on no page, so that a hidden scene costs no battery. */
const sleep = (engine, on) => {
  if (engine) engine.busy = on;
};

/* ---------- the body ---------- */

let body = null;

/** One body for the whole prototype: it moves from page to page and keeps what it has loaded. */
export function getBody(settings) {
  body ??= makeBody(settings);
  return body;
}

function makeBody(settings) {
  const box = host('body-world');
  const b = { box, engine: null, L: null, ready: null, onSelect: null, progress: null, looks: [] };
  b.ready = (async () => {
    const L = (b.L = await loadLib());
    const parts = [
      ...L.PARTS.filter((p) => p.group !== 'small').map((p) => (p.id === 'skin' ? { ...p, asset: 'layers', color: '#94664c' } : p)),
      ...MORE_PARTS,
    ];
    b.parts = new Map(parts.map((p) => [p.id, p]));
    b.paths = new Map([...L.PATHS, ...MORE_PATHS].map((p) => [p.id, p]));
    Object.assign(L.VIEWS, MORE_VIEWS);
    b.engine = new L.AnatomyEngine({
      canvas: box.querySelector('canvas'),
      labelRoot: box.querySelector('.labels'),
      assetBase: './',
      tier: 'lite',
      reducedMotion: settings.still,
      parts,
      paths: [...b.paths.values()],
      views: L.VIEWS,
      labelText: (id) => b.parts.get(id)?.name ?? id,
      onSelect: (id) => b.onSelect?.(id),
      onProgress: (f) => b.progress?.(f),
      onContextLost: () => box.dispatchEvent(new CustomEvent('lost')),
    });
    b.engine.controls.maxDistance = 6;
    b.engine.applyState(b.state('full', {}), true);
    await b.engine.load(['brain', 'body', 'layers']);
    b.engine.controls.maxDistance = 6;
    return b;
  })();
  /** One picture of the body. What is not named is hidden. */
  b.state = (view, { solid = [], ghost = [], highlight = [], labels = [], paths = [], physiology, cut = 0 }) => {
    const all = Object.fromEntries([...(b.parts?.keys() ?? [])].map((id) => [id, 'hidden']));
    for (const id of ghost) if (id in all) all[id] = 'ghost';
    for (const id of solid) if (id in all) all[id] = 'solid';
    return {
      view, parts: all, highlight, labels, cut,
      paths: paths.flatMap((p) => (FAR_OF[p] ? [p, FAR_OF[p]] : [p])).filter((p) => b.paths.has(p)),
      physiology: physiology ?? { heartRate: 70, breathRate: 13, breathDepth: 0.45, tension: 0 },
    };
  };
  b.show = (state, instant = false) => b.engine?.applyState(state, instant);
  b.mount = (el) => {
    el.prepend(box);
    sleep(b.engine, false);
  };
  b.park = () => {
    box.remove();
    sleep(b.engine, true);
  };
  return b;
}

/* ---------- a living person in a drawn room ---------- */

let placesGiven = null;
const getPlaces = (L) =>
  (placesGiven ??= fetch('./data/places.json')
    .then((r) => r.json())
    .then((d) => {
      L.givePlaces(d);
      return d;
    }));

/**
 * The room is a picture (img/rooms/<place>-<view>.webp). The person is live 3D in front of it.
 * A second, unseen picture (…-z.webp) says how far away each thing is, so a table can still stand before the knees.
 */
export function makeRoom(settings, placeIds, casting) {
  const box = document.createElement('div');
  box.className = 'world room-world';
  box.innerHTML = '<div class="plate"></div><div class="plate"></div><div class="live"><canvas></canvas><div class="labels"></div></div>';
  const [a, z] = box.querySelectorAll('.plate');
  const live = box.querySelector('.live');
  let front = a, back = z, key = '', gone = false, engine = null, L = null, places = null, veil = null, turn = 0;
  const r = { box, ready: null, places: null };

  const depth = new Map();
  const depthOf = (id) =>
    new Promise((done) => {
      if (depth.has(id)) return done(depth.get(id));
      new L.TextureLoader().load(`./img/rooms/${id}-z.webp`, (t) => {
        t.colorSpace = L.NoColorSpace;
        t.minFilter = t.magFilter = L.NearestFilter;
        t.generateMipmaps = false;
        depth.set(id, t);
        done(t);
      }, undefined, () => done(null));
    });
  const pictureOf = (id) =>
    new Promise((done) => {
      const i = new Image();
      i.onload = i.onerror = () => done(i.src);
      i.src = `./img/rooms/${id}.webp`;
    });

  r.ready = (async () => {
    L = await loadLib();
    places = r.places = await getPlaces(L);
    if (gone) return;
    engine = r.engine = new L.AnatomyEngine({
      canvas: live.querySelector('canvas'), labelRoot: live.querySelector('.labels'), assetBase: './', tier: 'lite',
      reducedMotion: settings.still, parts: L.PARTS, paths: L.PATHS, views: L.VIEWS, labelText: L.partName,
      onSelect() {}, onProgress: (f) => r.progress?.(f), onContextLost: () => r.lost?.(),
    });
    engine.controls.enabled = false;
    live.querySelector('canvas').style.touchAction = 'pan-y';
    veil = new L.Mesh(
      new L.PlaneGeometry(2, 2),
      new L.ShaderMaterial({
        uniforms: { map: { value: null } }, colorWrite: false, depthWrite: true, depthTest: true, depthFunc: 519, glslVersion: L.GLSL3,
        vertexShader: 'out vec2 at; out vec2 far; void main() { at = uv; far = vec2(projectionMatrix[2][2], projectionMatrix[3][2]); gl_Position = vec4(position.xy, 0., 1.); }',
        fragmentShader: `uniform sampler2D map; in vec2 at; in vec2 far; out vec4 c;
          void main() { vec4 t = texture(map, at); float z = max(.05, (t.r * 255. + t.g) / 255. * 16.);
            gl_FragDepth = z > 15.9 ? 1. : clamp((far.x * -z + far.y) / z * .5 + .5, 0., 1.); c = vec4(0.); }`,
      }),
    );
    veil.frustumCulled = false;
    veil.renderOrder = -1000;
    veil.visible = false;
    engine.scene.add(veil);
    engine.applyState(blank(placeIds[0]), true);
    await engine.load(['brain', 'body'], placeIds, casting ?? {});
    if (gone) return engine.dispose();
    for (const id of placeIds) engine.stage.prepare(id);
    engine.scene.traverse((o) => {
      if (o.name === 'light-box') o.visible = false;
    });
    engine.controls.enabled = false;
  })();

  const hidden = () => Object.fromEntries(L.PARTS.map((p) => [p.id, 'hidden']));
  const blank = (place) => ({
    view: 'wide', parts: hidden(), highlight: [], labels: [], paths: [], cut: 0,
    physiology: { heartRate: 72, breathRate: 13, breathDepth: 0.45, tension: 0 },
    stage: { inside: 0, poses: {}, stare: 0, stretch: 0, mood: 0, pale: 0, glow: [], touch: [], inTurn: false, talk: null, thoughts: [], away: [], place },
  });

  r.has = (s) => !!places?.[s?.g.place] && placeIds.includes(s.g.place);

  /** `s`: view, physiology and stage of one line. `inside`: the organs to see through the person, or nothing. */
  r.show = async (s, inside) => {
    const now = ++turn;
    const place = places[s.g.place];
    const view = inside ? inside.view : place.views.includes(s.v) ? s.v : 'wide';
    const id = `${s.g.place}-${inside ? 'wide' : view}`;
    const state = blank(s.g.place);
    Object.assign(state, { view, physiology: s.f, stage: { ...s.g, thoughts: [], stretch: 0, inside: inside ? 1 : 0 } });
    if (inside) Object.assign(state, inside, { parts: { ...state.parts, ...inside.parts } });
    const next = `${id}|${inside ? view : ''}`;
    if (next !== key) {
      const [src, map] = await Promise.all([pictureOf(id), inside ? null : depthOf(id)]);
      if (gone || now !== turn) return;
      const cut = !inside || !key.endsWith('|') === false || key.split('-')[0] !== s.g.place;
      live.classList.add('away');
      if (cut) await new Promise((d) => setTimeout(d, settings.still ? 0 : 220));
      if (gone || now !== turn) return;
      veil.visible = !!map;
      veil.material.uniforms.map.value = map;
      engine.applyState(state, true);
      // The person and the room come together, never one without the other.
      await drawn();
      if (gone || now !== turn) return;
      back.style.backgroundImage = `url("${src}")`;
      [front, back] = [back, front];
      front.classList.add('on');
      back.classList.remove('on');
      key = next;
      box.classList.toggle('through', !!inside);
      live.classList.remove('away');
    } else engine.applyState(state, false);
    // Low mood drains the picture a little, as the light in the app does.
    box.style.setProperty('--mood', String(s.g.mood ?? 0));
  };
  r.pause = (on) => engine?.setMotion(!on);
  r.resize = () => {};
  r.leave = () => {
    gone = true;
    box.remove();
    if (engine) {
      for (const t of depth.values()) t?.dispose();
      engine.dispose();
    }
  };
  return r;
}
export { GROUPS_OF };
