// Sound without any file: rain, a soft drone and a heartbeat made on the phone, and the phone's own Bengali voice as a stand-in.
// In the real app the voice lines are recorded speech. Nothing sounds before the first touch.
import { settings } from './util.js';

let ctx = null, out = null, rain = null, hum = null, beat = 0, rate = 0, awake = false;

const start = () => {
  if (ctx) return ctx;
  const Ctx = window.AudioContext ?? window.webkitAudioContext;
  if (!Ctx) return null;
  ctx = new Ctx();
  out = ctx.createGain();
  out.gain.value = 0.9;
  out.connect(ctx.destination);
  return ctx;
};
/** Rain on leaves: soft noise through two filters, slowly swelling. */
function makeRain() {
  const n = ctx.sampleRate * 4, buf = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    let last = 0;
    for (let i = 0; i < n; i++) {
      last = last * 0.86 + (Math.random() * 2 - 1) * 0.14;
      d[i] = last * 1.7 * Math.min(1, i / 9000, (n - i) / 9000);
    }
  }
  const src = ctx.createBufferSource(), low = ctx.createBiquadFilter(), g = ctx.createGain(), lfo = ctx.createOscillator(), depth = ctx.createGain();
  src.buffer = buf;
  src.loop = true;
  low.type = 'lowpass';
  low.frequency.value = 1500;
  g.gain.value = 0;
  lfo.frequency.value = 0.07;
  depth.gain.value = 380;
  lfo.connect(depth).connect(low.frequency);
  src.connect(low).connect(g).connect(out);
  src.start();
  lfo.start();
  return g;
}
/** Two low, slightly apart tones, like a distant tanpura. */
function makeHum() {
  const g = ctx.createGain(), low = ctx.createBiquadFilter();
  low.type = 'lowpass';
  low.frequency.value = 420;
  g.gain.value = 0;
  for (const f of [130.8, 131.3, 196.2, 261.8]) {
    const o = ctx.createOscillator(), a = ctx.createGain();
    o.type = 'triangle';
    o.frequency.value = f;
    a.gain.value = f > 190 ? 0.1 : 0.2;
    o.connect(a).connect(low);
    o.start();
  }
  low.connect(g).connect(out);
  return g;
}
const to = (g, v, s = 1.6) => g?.gain.setTargetAtTime(v, ctx.currentTime, s / 3);

/** where: 'calm' | 'home' | 'story' | null */
let place = null;
export function around(where = place) {
  place = where;
  if (!awake || document.hidden) return;
  const on = settings.nature && where;
  if (!on && !ctx) return;
  if (!start()) return;
  ctx.resume?.();
  rain ??= makeRain();
  hum ??= makeHum();
  to(rain, on ? { calm: 0.5, home: 0.22, story: 0.16 }[where] ?? 0.16 : 0);
  to(hum, on ? { calm: 0.16, home: 0, story: 0.05 }[where] ?? 0 : 0);
}
const thump = (t, f, v) => {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(34, t + 0.13);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(v, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + 0.24);
};
/** The heart is heard at the speed the picture shows. 0 stops it. */
export function heart(bpm) {
  rate = bpm;
  if (!bpm || !settings.heart || !settings.nature || !awake) {
    clearTimeout(beat);
    beat = 0;
    return;
  }
  if (beat) return;
  const tick = () => {
    if (!rate || !settings.heart || !settings.nature || document.hidden || !start()) return void (beat = 0);
    thump(ctx.currentTime + 0.02, 78, 0.34);
    thump(ctx.currentTime + 0.02 + Math.min(0.3, 18 / rate), 62, 0.2);
    beat = setTimeout(tick, 60000 / rate);
  };
  tick();
}
/** A soft bowl at a turn of the breath. */
export function bowl(f = 392) {
  if (!awake || !settings.nature || !start()) return;
  const t = ctx.currentTime;
  for (const [m, v] of [[1, 0.09], [2.01, 0.03], [2.98, 0.012]]) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = f * m;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + 2.7);
  }
}
addEventListener('pointerup', () => {
  if (awake) return;
  awake = true;
  around();
}, { capture: true });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    ctx?.suspend?.();
    quiet();
  } else around();
});

/* ---------- the phone's own voice ---------- */
const synth = window.speechSynthesis;
let turn = 0;
export const bengali = () => synth?.getVoices().find((v) => /^bn/i.test(v.lang));
synth?.getVoices();
export const quiet = () => {
  turn++;
  synth?.cancel();
};
/** Says a line if the voice is on and the phone has a Bengali one. Returns false when it stays silent. */
export function say(text, done, force) {
  quiet();
  const voice = bengali();
  if (!(settings.voice || force) || !voice) return false;
  const me = turn, u = new SpeechSynthesisUtterance(text.replace(/["“”]/g, ''));
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = settings.speed;
  let over = false;
  const end = () => {
    if (over) return;
    over = true;
    clearTimeout(guard);
    if (me === turn) done?.();
  };
  // Some phones never report the end of a line.
  const guard = setTimeout(end, 2500 + text.length * 130);
  u.onend = u.onerror = end;
  synth.speak(u);
  return true;
}
/** How long a line stays when nobody speaks: about 70 words a minute, pauses counted. */
export const readingTime = (text) => Math.max(3200, (text.trim().split(/\s+/).length / 70) * 60000 + 900) / Math.max(0.7, settings.speed + 0.1);
