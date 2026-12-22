/**
 * Quiet background sound made by the phone itself from filtered noise. No recording is used,
 * so there is nothing to license. It only plays after the person turns it on.
 */
type Kind = 'off' | 'water' | 'breeze';
let ctx: AudioContext | null = null;
let out: GainNode | null = null;
let kind: Kind = 'off';
let low = false;
let stopNow: (() => void) | null = null;

const level = () => (low ? 0.05 : 0.16);

function build(k: Exclude<Kind, 'off'>) {
  const c = ctx!;
  const len = c.sampleRate * 7;
  const buf = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let b = 0;
    for (let i = 0; i < len; i++) { b = 0.985 * b + 0.15 * (Math.random() * 2 - 1); d[i] = b; }
    // Blend the end into the start so the loop has no click.
    const n = c.sampleRate;
    for (let i = 0; i < n; i++) { const t = i / n; d[len - n + i] = d[len - n + i]! * (1 - t) + d[i]! * t; }
  }
  const gain = c.createGain();
  gain.gain.value = 0;
  gain.connect(c.destination);
  const nodes: (AudioScheduledSourceNode)[] = [];
  const layers = k === 'water' ? [[420, 0.6, 0.9, 0.09], [1300, 1.4, 0.35, 0.17]] : [[260, 0.4, 1, 0.05], [620, 0.7, 0.35, 0.08]];
  layers.forEach(([freq, q, amount, rate], i) => {
    const src = c.createBufferSource(); src.buffer = buf; src.loop = true; src.loopStart = 1; src.loopEnd = 7; src.playbackRate.value = 1 - i * 0.13;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq!; f.Q.value = q!;
    const g = c.createGain(); g.gain.value = amount!;
    const lfo = c.createOscillator(); lfo.frequency.value = rate!;
    const depth = c.createGain(); depth.gain.value = amount! * 0.45;
    const sweep = c.createGain(); sweep.gain.value = freq! * 0.25;
    lfo.connect(depth).connect(g.gain); lfo.connect(sweep).connect(f.frequency);
    src.connect(f).connect(g).connect(gain);
    src.start(0, i * 2.3); lfo.start();
    nodes.push(src, lfo);
  });
  gain.gain.setTargetAtTime(level(), c.currentTime, 1.2);
  return { gain, stop: () => { gain.gain.setTargetAtTime(0, c.currentTime, 0.4); setTimeout(() => { nodes.forEach((n) => n.stop()); gain.disconnect(); }, 2200); } };
}

export function setAmbient(next: Kind) {
  if (next === kind) return;
  stopNow?.(); stopNow = null; out = null;
  kind = next;
  if (next === 'off') { void ctx?.suspend(); return; }
  ctx ??= new AudioContext();
  void ctx.resume();
  const b = build(next);
  out = b.gain; stopNow = b.stop;
}
/** Softer while a lesson is speaking. */
export function duckAmbient(on: boolean) { low = on; if (ctx && out) out.gain.setTargetAtTime(level(), ctx.currentTime, 0.8); }

/** A saved choice starts with the first touch, because browsers hold sound until then. */
export function armAmbient(get: () => Kind) {
  const go = () => { setAmbient(get()); removeEventListener('pointerdown', go); removeEventListener('keydown', go); };
  addEventListener('pointerdown', go); addEventListener('keydown', go);
  document.addEventListener('visibilitychange', () => { if (ctx && kind !== 'off') void (document.hidden ? ctx.suspend() : ctx.resume()); });
}
