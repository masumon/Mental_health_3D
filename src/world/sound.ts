/**
 * The sound of the place, made by the phone itself: water, leaves, birds, rain on a tin roof and a slow tune.
 * No recording is used, so there is nothing to license and nothing to download.
 */
export type Nature = 'off' | 'morning' | 'river' | 'rain' | 'night';
export interface Mix {
  nature: number;
  music: number;
  heart: number;
  tone: number;
}

/** Sa Re Ga Pa Dha over two octaves, from a low D. A tune on these five notes cannot clash. */
const SCALE = [293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.26, 739.99, 880];
const TAU = Math.PI * 2;
/** Hz. */
export const LOWEST = 190;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

/** Blends the end of a loop into its start, so it has no click and no seam. */
function seal(d: Float32Array, n: number) {
  const len = d.length - n;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    d[i] = d[i]! * Math.sqrt(t) + d[len + i]! * Math.sqrt(1 - t);
  }
}

export class SoundWorld {
  private readonly out: GainNode;
  private readonly duckBus: GainNode;
  private readonly heartDuck: GainNode;
  private readonly natureBus: GainNode;
  private readonly musicBus: GainNode;
  private readonly wet: ConvolverNode;
  private readonly heartBus: GainNode;
  private readonly toneBus: GainNode;
  private nature: Nature = 'off';
  private bed: { gain: GainNode; nodes: AudioScheduledSourceNode[] } | null = null;
  private pad: { gain: GainNode; nodes: AudioScheduledSourceNode[] } | null = null;
  private tones: OscillatorNode[] | null = null;
  private readonly loops = new Map<string, AudioBuffer>();
  private nextNote = 0;
  private nextFlute = 0;
  private nextBird = 0;
  private step = 3;

  constructor(
    private readonly c: BaseAudioContext,
    readonly mix: Mix,
  ) {
    const limit = c.createDynamicsCompressor();
    limit.threshold.value = -14;
    limit.ratio.value = 12;
    limit.attack.value = 0.004;
    limit.release.value = 0.3;
    this.out = this.bus(1, limit);
    limit.connect(c.destination);
    this.duckBus = this.bus(1, this.out);
    // A phone's small speaker only rattles at the low notes, so place and tune are cut below them.
    const low = c.createBiquadFilter();
    low.type = 'highpass';
    low.frequency.value = LOWEST;
    low.Q.value = 0.7;
    low.connect(this.duckBus);
    this.natureBus = this.bus(mix.nature, low);
    this.musicBus = this.bus(mix.music, low);
    this.heartDuck = this.bus(1, this.out);
    this.heartBus = this.bus(mix.heart, this.heartDuck);
    this.toneBus = this.bus(0, this.duckBus);
    this.wet = c.createConvolver();
    this.wet.buffer = this.room();
    const send = this.bus(0.5, this.musicBus);
    this.wet.connect(send);
  }

  private bus(v: number, to: AudioNode) {
    const g = this.c.createGain();
    g.gain.value = v;
    g.connect(to);
    return g;
  }
  private ease(p: AudioParam, v: number, s: number) {
    p.cancelScheduledValues(this.c.currentTime);
    p.setTargetAtTime(v, this.c.currentTime, s);
  }

  setMix(m: Partial<Mix>) {
    Object.assign(this.mix, m);
    this.ease(this.natureBus.gain, this.mix.nature, 0.3);
    this.ease(this.musicBus.gain, this.mix.music, 0.3);
    this.ease(this.heartBus.gain, this.mix.heart, 0.3);
    if (this.tones) this.ease(this.toneBus.gain, this.toneLevel(), 0.4);
  }
  /** Quiet enough that a whispering voice is still clear. */
  duck(on: boolean) {
    this.ease(this.duckBus.gain, on ? 0.3 : 1, on ? 0.35 : 1.4);
    // The drawn heart is part of the story, so it only steps back: still heard, never over the words.
    this.ease(this.heartDuck.gain, on ? 0.5 : 1, on ? 0.35 : 1.4);
  }
  /** Everything fades away at once, for the quick way out of a page. */
  silence(s = 0.05) {
    this.ease(this.out.gain, 0, s);
  }

  setNature(next: Nature) {
    if (next === this.nature) return;
    this.nature = next;
    const { c } = this,
      old = this.bed;
    if (old) {
      this.ease(old.gain.gain, 0, 0.9);
      old.nodes.forEach((n) => n.stop(c.currentTime + 5));
      this.bed = null;
    }
    if (next === 'off') return;
    const gain = this.bus(0, this.natureBus),
      nodes: AudioScheduledSourceNode[] = [];
    const layer = (buf: AudioBuffer, level: number, type: BiquadFilterType, freq: number, q: number, rate = 0, sweep = 0) => {
      const s = c.createBufferSource();
      s.buffer = buf;
      s.loop = true;
      const f = c.createBiquadFilter();
      f.type = type;
      f.frequency.value = freq;
      f.Q.value = q;
      const g = c.createGain();
      g.gain.value = level;
      s.connect(f).connect(g).connect(gain);
      s.start(0, rnd(0, buf.duration));
      nodes.push(s);
      if (rate) {
        const o = c.createOscillator();
        o.frequency.value = rate;
        const a = c.createGain();
        a.gain.value = level * 0.5;
        o.connect(a).connect(g.gain);
        const b = c.createGain();
        b.gain.value = sweep;
        o.connect(b).connect(f.frequency);
        o.start();
        nodes.push(o);
      }
    };
    const soft = this.loop('noise', 9, (l, r) => this.brown(l, r));
    if (next === 'rain') {
      layer(
        this.loop('rain', 13, (l, r) => this.rain(l, r)),
        1.4,
        'lowpass',
        6500,
        0.4,
      );
      layer(soft, 0.16, 'lowpass', 420, 0.4, 0.045, 90);
    } else if (next === 'river') {
      layer(soft, 0.62, 'bandpass', 430, 0.5, 0.083, 130);
      layer(soft, 0.46, 'bandpass', 1150, 0.9, 0.17, 300);
    } else if (next === 'night') {
      layer(
        this.loop('crickets', 11, (l, r) => this.crickets(l, r)),
        0.34,
        'lowpass',
        5200,
        0.4,
      );
      layer(soft, 0.24, 'lowpass', 340, 0.4, 0.05, 90);
    } else {
      layer(soft, 0.5, 'bandpass', 560, 0.5, 0.06, 170);
      layer(soft, 0.14, 'lowpass', 260, 0.4, 0.041, 60);
    }
    gain.gain.setTargetAtTime(1, c.currentTime, 1.6);
    this.bed = { gain, nodes };
    this.nextBird = c.currentTime + 2;
  }

  setMusic(on: boolean) {
    const { c } = this;
    if (on === !!this.pad) return;
    if (!on) {
      const p = this.pad!;
      this.ease(p.gain.gain, 0, 0.8);
      p.nodes.forEach((n) => n.stop(c.currentTime + 5));
      this.pad = null;
      return;
    }
    const gain = this.bus(0, this.musicBus),
      nodes: AudioScheduledSourceNode[] = [];
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 620;
    f.Q.value = 0.3;
    f.connect(gain);
    f.connect(this.wet);
    [
      [73.42, 0.16],
      [110, 0.12],
      [146.83, 0.1],
      [220.4, 0.05],
      [293.2, 0.03],
    ].forEach(([hz, level], i) => {
      for (const side of [-1, 1]) {
        const o = c.createOscillator();
        o.type = i < 2 ? 'triangle' : 'sine';
        o.frequency.value = hz!;
        o.detune.value = side * 3.5;
        const g = c.createGain();
        g.gain.value = level! * 0.5;
        const p = c.createStereoPanner();
        p.pan.value = side * 0.5;
        const lfo = c.createOscillator();
        lfo.frequency.value = 0.031 + i * 0.013 + side * 0.004;
        const d = c.createGain();
        d.gain.value = level! * 0.28;
        lfo.connect(d).connect(g.gain);
        o.connect(g).connect(p).connect(f);
        o.start();
        lfo.start();
        nodes.push(o, lfo);
      }
    });
    gain.gain.setTargetAtTime(1, c.currentTime, 2.5);
    this.pad = { gain, nodes };
    this.nextNote = c.currentTime + 2.5;
    this.nextFlute = c.currentTime + 9;
  }

  /** One beat of the heart that is drawn on the screen. It is never the listener's own. */
  beat(seconds: number, level: number) {
    const at = this.c.currentTime + 0.01;
    this.thump(at, 58, 0.5 * level);
    this.thump(at + Math.min(0.32, seconds * 0.34), 74, 0.32 * level);
  }

  /**
   * Two tones a few hertz apart, one for each ear. Off unless asked for, level capped, never kept for next time.
   * The evidence for any effect is mixed, so the app claims none.
   */
  setTone(beat: number | null) {
    const { c } = this;
    if (this.tones) {
      const old = this.tones;
      this.ease(this.toneBus.gain, 0, 0.3);
      old.forEach((o) => o.stop(c.currentTime + 2));
      this.tones = null;
    }
    if (beat === null) return;
    this.tones = [-1, 1].map((side) => {
      const o = c.createOscillator();
      o.frequency.value = 200 + (side * beat) / 2;
      const p = c.createStereoPanner();
      p.pan.value = side;
      o.connect(p).connect(this.toneBus);
      o.start();
      return o;
    });
    this.ease(this.toneBus.gain, this.toneLevel(), 2);
  }
  private toneLevel() {
    return Math.min(0.045, this.mix.tone * 0.045);
  }

  /** Writes the next moments of tune, birds and heartbeat. Called about once a second. */
  schedule(until: number) {
    const now = this.c.currentTime;
    if (this.pad) {
      for (
        this.nextNote = Math.max(this.nextNote, now);
        this.nextNote < until;
        this.nextNote += [2.1, 2.8, 2.8, 3.5, 4.9][Math.floor(rnd(0, 5))]!
      ) {
        this.step = Math.max(0, Math.min(6, this.step + [-2, -1, -1, 0, 1, 1, 2][Math.floor(rnd(0, 7))]!));
        this.pluck(this.nextNote, SCALE[this.step]!, rnd(0.07, 0.12));
        if (Math.random() < 0.3) this.pluck(this.nextNote + 0.7, SCALE[Math.min(8, this.step + 2)]!, 0.04);
      }
      for (this.nextFlute = Math.max(this.nextFlute, now); this.nextFlute < until; this.nextFlute += rnd(19, 31))
        this.flute(this.nextFlute);
    }
    if (this.nature === 'morning' || this.nature === 'river') {
      for (
        this.nextBird = Math.max(this.nextBird, now);
        this.nextBird < until;
        this.nextBird += this.nature === 'morning' ? rnd(2.2, 7) : rnd(9, 20)
      )
        this.bird(this.nextBird);
    }
  }

  private env(at: number, attack: number, hold: number, release: number, level: number, to: AudioNode) {
    const g = this.c.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(level, at + attack);
    g.gain.setValueAtTime(level, at + attack + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, at + attack + hold + release);
    g.connect(to);
    return g;
  }
  /** A soft string, struck lightly. */
  private pluck(at: number, hz: number, level: number) {
    const p = this.c.createStereoPanner();
    p.pan.value = rnd(-0.35, 0.35);
    p.connect(this.musicBus);
    p.connect(this.wet);
    [
      [1, 1, 3.4],
      [2.003, 0.32, 1.7],
      [3.01, 0.1, 0.8],
    ].forEach(([m, a, r]) => {
      const o = this.c.createOscillator();
      o.frequency.value = hz * m!;
      o.connect(this.env(at, 0.018, 0, r!, level * a!, p));
      o.start(at);
      o.stop(at + r! + 0.1);
    });
  }
  /** A far bamboo flute: three or four slow notes, sliding from one to the next. */
  private flute(at: number) {
    const { c } = this,
      o = c.createOscillator(),
      n = Math.random() < 0.5 ? 3 : 4,
      len = 1.7;
    let i = Math.floor(rnd(2, 6));
    o.frequency.setValueAtTime(SCALE[i]! * 0.985, at);
    for (let k = 0; k < n; k++) {
      o.frequency.setTargetAtTime(SCALE[i]!, at + k * len, 0.09);
      i = Math.max(1, Math.min(7, i + [-1, 1, -2, 1][k]!));
    }
    const vib = c.createOscillator();
    vib.frequency.value = 4.6;
    const d = c.createGain();
    d.gain.setValueAtTime(0, at);
    d.gain.linearRampToValueAtTime(4.2, at + n * len);
    vib.connect(d).connect(o.frequency);
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 1500;
    const g = this.env(at, 0.7, n * len - 1.4, 2.2, 0.05, this.wet);
    f.connect(g);
    o.connect(f);
    o.start(at);
    vib.start(at);
    o.stop(at + n * len + 2);
    vib.stop(at + n * len + 2);
  }
  private bird(at: number) {
    const { c } = this,
      p = c.createStereoPanner();
    p.pan.value = rnd(-0.8, 0.8);
    const far = this.bus(rnd(0.25, 0.8), this.natureBus);
    p.connect(far);
    p.connect(this.wet);
    const base = rnd(1900, 3300),
      kind = Math.random(),
      n = kind < 0.4 ? 2 : kind < 0.75 ? 4 : 6,
      gap = kind < 0.4 ? 0.34 : 0.15;
    for (let i = 0; i < n; i++) {
      const t = at + i * gap * rnd(0.92, 1.08),
        len = gap * 0.68,
        o = c.createOscillator(),
        k = kind < 0.4 ? 1 - i * 0.16 : 1 + 0.12 * Math.sin(i * 1.9);
      o.frequency.setValueAtTime(base * k * 0.86, t);
      o.frequency.exponentialRampToValueAtTime(base * k * 1.1, t + len * 0.4);
      o.frequency.exponentialRampToValueAtTime(base * k * 0.92, t + len);
      o.connect(this.env(t, 0.02, len * 0.3, len * 0.8, 0.11, p));
      o.start(t);
      o.stop(t + len * 2);
    }
  }
  private thump(at: number, hz: number, level: number) {
    const o = this.c.createOscillator();
    o.frequency.setValueAtTime(hz * 1.7, at);
    o.frequency.exponentialRampToValueAtTime(hz, at + 0.05);
    o.connect(this.env(at, 0.012, 0.015, 0.16, level, this.heartBus));
    o.start(at);
    o.stop(at + 0.3);
  }

  private loop(id: string, seconds: number, fill: (l: Float32Array, r: Float32Array) => void) {
    let b = this.loops.get(id);
    if (b) return b;
    const rate = this.c.sampleRate,
      n = Math.floor(rate * 1.5),
      len = Math.floor(rate * seconds),
      raw = [new Float32Array(len + n), new Float32Array(len + n)] as const;
    fill(raw[0], raw[1]);
    b = this.c.createBuffer(2, len, rate);
    raw.forEach((d, ch) => {
      seal(d, n);
      b!.copyToChannel(d.subarray(0, len), ch);
    });
    this.loops.set(id, b);
    return b;
  }
  private brown(...sides: Float32Array[]) {
    for (const d of sides) {
      let b = 0;
      for (let i = 0; i < d.length; i++) {
        b = 0.985 * b + 0.05 * (Math.random() * 2 - 1);
        d[i] = b;
      }
    }
  }
  /** A steady hiss, and thousands of small drops that ring on tin. */
  private rain(l: Float32Array, r: Float32Array) {
    const rate = this.c.sampleRate;
    for (const d of [l, r]) {
      let a = 0,
        b = 0;
      for (let i = 0; i < d.length; i++) {
        const w = Math.random() * 2 - 1;
        a += 0.32 * (w - a);
        b += 0.035 * (a - b);
        d[i] = (a - b) * 0.05;
      }
    }
    const drops = Math.floor((l.length / rate) * 150);
    for (let k = 0; k < drops; k++) {
      const at = Math.floor(rnd(0, l.length - 3000)),
        hz = rnd(900, 4200),
        pan = Math.random(),
        amp = 0.03 + 0.2 * Math.random() ** 5,
        dec = rnd(0.002, 0.009) * rate,
        n = Math.floor(dec * 6),
        w = (TAU * hz) / rate;
      for (let i = 0; i < n && at + i < l.length; i++) {
        const v = amp * Math.sin(w * i) * Math.exp(-i / dec);
        l[at + i]! += v * (1 - pan);
        r[at + i]! += v * pan;
      }
    }
  }
  private crickets(l: Float32Array, r: Float32Array) {
    const rate = this.c.sampleRate;
    for (const [hz, every, pulses, pan, amp] of [
      [4150, 1.4, 2, 0.2, 0.06],
      [4480, 2.2, 3, 0.85, 0.04],
      [3870, 3.6, 3, 0.55, 0.028],
    ] as const) {
      for (let t = rnd(0, every); t < l.length / rate - 1; t += every * rnd(0.94, 1.06))
        for (let p = 0; p < pulses; p++) {
          const at = Math.floor((t + p * 0.085) * rate),
            n = Math.floor(0.055 * rate);
          for (let i = 0; i < n; i++) {
            const v = amp * Math.sin((TAU * hz * i) / rate) * Math.sin((Math.PI * i) / n) ** 2;
            l[at + i]! += v * (1 - pan);
            r[at + i]! += v * pan;
          }
        }
    }
  }
  private room() {
    const rate = this.c.sampleRate,
      len = Math.floor(rate * 1.6),
      b = this.c.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      let s = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        s += (0.5 - 0.42 * t) * (Math.random() * 2 - 1 - s);
        d[i] = s * (1 - t) ** 2.6 * Math.min(1, i / (rate * 0.012));
      }
    }
    return b;
  }
}
