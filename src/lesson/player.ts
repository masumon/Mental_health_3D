import type { VoiceProvider } from '../narration/voices';
import type { Lesson, Segment } from './schema';

export type PlayerStatus = 'paused' | 'playing' | 'interaction' | 'ended';
export interface PlayerSnapshot {
  scene: number;
  segment: number;
  status: PlayerStatus;
  /** 0..1 progress inside the scene, coarse enough for the UI. */
  progress: number;
  speed: number;
  muted: boolean;
  volume: number;
  /** Stopped at the end of a step, because the person asked for that. Playing goes on with the next one. */
  between: boolean;
  /** Which voice is speaking, or null when subtitles run on the silent clock. */
  voice: VoiceProvider['id'] | null;
}

/** Small differences only: a device has one Bengali voice, and it should still sound like a person. */
export function tone(voice: Segment['voice'], who: string | undefined, speed: number) {
  if (voice === 'inner') return { rate: speed * 0.97, pitch: 0.9 };
  if (voice === 'companion') return { rate: speed * 0.96, pitch: 0.84 };
  if (voice === 'other') return { rate: speed * 1.03, pitch: who === 'hero' || who === 'mate' ? 0.86 : 1.08 };
  return { rate: speed, pitch: 1 };
}

const START_TIMEOUT = 3500;

/**
 * Drives a lesson. One clock owns the position; a voice, when there is one, holds that
 * clock at the end of a subtitle until the sentence is finished. Subtitles, animation
 * and voice therefore cannot drift apart.
 */
export class LessonPlayer {
  private listeners = new Set<() => void>();
  private snap: PlayerSnapshot;
  private t = 0;
  private speaking: VoiceProvider | null = null;
  private spoken = false;
  private speakAt = 0;
  private started = false;
  /** Counts sentences, so a late callback from an earlier one is ignored. */
  private turn = 0;
  private failed = new Set<string>();

  constructor(
    readonly lesson: Lesson,
    private readonly voices: VoiceProvider[],
    { stops = false, ...opts }: { speed: number; muted: boolean; volume: number; stops?: boolean },
  ) {
    this.snap = { scene: 0, segment: 0, status: 'paused', progress: 0, voice: null, between: false, ...opts };
    this.stops = stops;
  }
  private stops: boolean;

  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  };
  getSnapshot = () => this.snap;
  get time() {
    return this.t;
  }
  private get scene() {
    return this.lesson.scenes[this.snap.scene]!;
  }

  private set(p: Partial<PlayerSnapshot>) {
    const next = { ...this.snap, ...p };
    if ((Object.keys(next) as (keyof PlayerSnapshot)[]).every((k) => next[k] === this.snap[k])) return;
    this.snap = next;
    for (const fn of this.listeners) fn();
  }

  hasVoice() {
    return this.voices.some((v) => !this.failed.has(v.id) && v.canSpeak({ audio: this.scene.segments[this.snap.segment]!.audio }));
  }

  play() {
    if (this.snap.status === 'playing') return;
    if (this.snap.status === 'interaction' || this.snap.between) return this.next();
    if (this.snap.status === 'ended') this.goTo(0);
    this.set({ status: 'playing' });
    // A sentence cannot be resumed half way by most voices, so it is spoken again from its start.
    this.t = this.scene.segments[this.snap.segment]!.start;
    this.speak();
  }

  pause() {
    this.hush();
    if (this.snap.status === 'playing') this.set({ status: 'paused' });
  }

  toggle() {
    if (this.snap.status === 'playing') this.pause();
    else this.play();
  }

  goTo(scene: number, segment = 0) {
    const s = Math.max(0, Math.min(this.lesson.scenes.length - 1, scene));
    // Someone answering a question is watching, not resting: a step chosen then plays, as it does while playing.
    const playing = this.snap.status === 'playing' || this.snap.status === 'interaction';
    this.hush();
    const target = this.lesson.scenes[s]!;
    this.t = target.segments[segment]!.start;
    this.set({ scene: s, segment, progress: this.t / target.duration, status: playing ? 'playing' : 'paused', between: false });
    if (playing) this.speak();
  }

  /** Moves on and plays, also from an interaction. */
  next() {
    if (this.snap.scene >= this.lesson.scenes.length - 1) return this.finish();
    // Stopped by the app at the end of a step, not by the person: going on means playing.
    const resume = this.snap.status !== 'paused' || this.snap.between;
    this.set({ status: 'paused' });
    this.goTo(this.snap.scene + 1);
    if (resume) this.play();
  }

  previous() {
    this.goTo(this.t > 3 && this.snap.segment > 0 ? this.snap.scene : this.snap.scene - 1);
  }

  replayScene() {
    this.hush();
    this.set({ status: 'paused' });
    this.goTo(this.snap.scene);
    this.play();
  }

  setStops(stops: boolean) {
    this.stops = stops;
  }
  setSpeed(speed: number) {
    this.set({ speed });
    this.respeak();
  }
  setVolume(volume: number) {
    this.set({ volume, muted: volume === 0 });
    this.respeak();
  }
  setMuted(muted: boolean) {
    this.set({ muted, volume: !muted && this.snap.volume === 0 ? 1 : this.snap.volume });
    this.respeak();
  }

  private respeak() {
    if (this.snap.status !== 'playing') return;
    this.hush();
    this.t = this.scene.segments[this.snap.segment]!.start;
    this.speak();
  }

  private hush() {
    this.turn++;
    this.speaking?.stop();
    this.speaking = null;
    this.spoken = false;
    this.set({ voice: null });
  }

  private speak() {
    this.spoken = false;
    this.started = false;
    const seg = this.scene.segments[this.snap.segment]!;
    if (this.snap.muted) return;
    const voice = this.voices.find((v) => !this.failed.has(v.id) && v.canSpeak({ audio: seg.audio }));
    if (!voice) return;
    this.speaking = voice;
    this.speakAt = performance.now();
    this.set({ voice: voice.id });
    const turn = this.turn;
    const mine = (fn: () => void) => () => {
      if (turn === this.turn) fn();
    };
    voice.speak({
      text: seg.text,
      audio: seg.audio,
      ...tone(seg.voice, seg.who, this.snap.speed),
      ...(seg.audio ? { rate: this.snap.speed } : {}),
      volume: this.snap.volume,
      onStart: mine(() => {
        this.started = true;
      }),
      onEnd: mine(() => {
        this.spoken = true;
      }),
      onError: mine(() => this.voiceFailed(voice)),
    });
  }

  private voiceFailed(voice: VoiceProvider) {
    if (this.speaking !== voice) return;
    this.failed.add(voice.id);
    this.hush();
    if (this.snap.status === 'playing') this.speak();
  }

  /** Forget earlier voice failures, for example after a voice pack was installed. */
  retryVoices() {
    this.failed.clear();
  }

  tick(dt: number) {
    if (this.snap.status !== 'playing') return;
    const seg = this.scene.segments[this.snap.segment]!;
    this.t += dt * this.snap.speed;
    if (this.speaking) {
      const waited = performance.now() - this.speakAt;
      if (!this.started && !this.spoken && waited > START_TIMEOUT) this.voiceFailed(this.speaking);
      else if (this.spoken || waited > ((seg.end - seg.start) * 4000) / this.snap.speed + START_TIMEOUT) this.t = seg.end;
      else this.t = Math.min(this.t, seg.end - 0.01);
    }
    if (this.t >= seg.end) this.advance();
    this.set({ progress: Math.round((this.t / this.scene.duration) * 200) / 200 });
  }

  private advance() {
    this.hush();
    if (this.snap.segment < this.scene.segments.length - 1) {
      this.t = this.scene.segments[this.snap.segment + 1]!.start;
      this.set({ segment: this.snap.segment + 1 });
      this.speak();
    } else if (this.scene.interaction) {
      this.t = this.scene.duration;
      this.set({ status: 'interaction' });
    } else if (this.snap.scene >= this.lesson.scenes.length - 1) this.finish();
    else if (this.stops) {
      this.t = this.scene.duration;
      this.set({ status: 'paused', between: true });
    } else this.goTo(this.snap.scene + 1);
  }

  private finish() {
    this.hush();
    this.t = this.scene.duration;
    this.set({ status: 'ended', progress: 1 });
  }

  dispose() {
    this.hush();
    this.listeners.clear();
  }
}
