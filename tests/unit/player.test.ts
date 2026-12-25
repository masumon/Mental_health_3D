import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import raw from '../../src/content/lessons/panic-attack.json';
import { LessonPlayer } from '../../src/lesson/player';
import { lessonSchema } from '../../src/lesson/schema';
import type { SpeakOptions, VoiceProvider } from '../../src/narration/voices';

const lesson = lessonSchema.parse(raw);
class FakeVoice implements VoiceProvider {
  readonly id = 'browser';
  said: SpeakOptions[] = [];
  stops = 0;
  canSpeak = () => true;
  speak(o: SpeakOptions) {
    this.said.push(o);
  }
  stop() {
    this.stops++;
  }
}
const make = (voices: VoiceProvider[] = [], o = {}) => new LessonPlayer(lesson, voices, { speed: 1, muted: false, volume: 1, ...o });
const run = (p: LessonPlayer, seconds: number) => {
  for (let i = 0; i < seconds * 20; i++) {
    vi.advanceTimersByTime(50);
    p.tick(0.05);
  }
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['performance'] });
});
afterEach(() => {
  vi.useRealTimers();
});

describe('lesson player', () => {
  it('runs on the silent clock without a voice and stops at an interaction', () => {
    const p = make();
    p.play();
    run(p, lesson.scenes[0]!.duration + 0.2);
    expect(p.getSnapshot().scene).toBe(1);
    run(p, lesson.scenes[1]!.duration + 1);
    expect(p.getSnapshot()).toMatchObject({ scene: 1, status: 'interaction' });
    p.next();
    expect(p.getSnapshot()).toMatchObject({ scene: 2, status: 'playing' });
  });
  it('waits at the end of each step when asked, and goes on from there', () => {
    const p = make([], { stops: true });
    p.play();
    run(p, lesson.scenes[0]!.duration + 2);
    expect(p.getSnapshot()).toMatchObject({ scene: 0, status: 'paused', between: true, progress: 1 });
    p.play();
    expect(p.getSnapshot()).toMatchObject({ scene: 1, segment: 0, status: 'playing', between: false });
  });
  it('goes on playing when the next step is chosen at such a stop', () => {
    const p = make([], { stops: true });
    p.play();
    run(p, lesson.scenes[0]!.duration + 2);
    p.next();
    expect(p.getSnapshot()).toMatchObject({ scene: 1, status: 'playing', between: false });
  });
  it('plays a step chosen while a question is open, instead of waiting there paused', () => {
    const p = make();
    p.play();
    run(p, lesson.scenes[0]!.duration + lesson.scenes[1]!.duration + 1.2);
    expect(p.getSnapshot()).toMatchObject({ scene: 1, status: 'interaction' });
    p.goTo(3);
    expect(p.getSnapshot()).toMatchObject({ scene: 3, segment: 0, status: 'playing' });
    run(p, lesson.scenes[3]!.segments[0]!.end - lesson.scenes[3]!.segments[0]!.start + 0.2);
    expect(p.getSnapshot().segment).toBe(1);
  });
  it('plays the whole lesson to its end in its stated time', () => {
    const p = make();
    let t = 0;
    p.play();
    while (p.getSnapshot().status !== 'ended' && t < 900) {
      run(p, 1);
      t++;
      if (p.getSnapshot().status === 'interaction') p.next();
    }
    expect(p.getSnapshot().status).toBe('ended');
    expect(Math.abs(t - lesson.duration)).toBeLessThan(12);
  });
  it('waits for a slow voice, then moves on with the subtitle', () => {
    const v = new FakeVoice();
    const p = make([v]);
    p.play();
    const g = lesson.scenes[0]!.segments[0]!;
    expect(v.said[0]!.text).toBe(g.text);
    v.said[0]!.onStart();
    run(p, g.end + 4);
    expect(p.getSnapshot().segment).toBe(0);
    v.said[0]!.onEnd();
    run(p, 0.1);
    expect(p.getSnapshot().segment).toBe(1);
    expect(v.said[1]!.text).toBe(lesson.scenes[0]!.segments[1]!.text);
  });
  it('moves on early when a fast voice is done', () => {
    const v = new FakeVoice();
    const p = make([v]);
    p.play();
    v.said[0]!.onStart();
    run(p, 1);
    v.said[0]!.onEnd();
    run(p, 0.1);
    expect(p.getSnapshot().segment).toBe(1);
  });
  it('keeps going silently when the voice never starts or reports an error', () => {
    for (const fail of [(p: LessonPlayer) => run(p, 4), (_: LessonPlayer, v: FakeVoice) => v.said[0]!.onError()]) {
      const v = new FakeVoice();
      const p = make([v]);
      p.play();
      fail(p, v);
      expect(p.getSnapshot().voice).toBeNull();
      expect(p.hasVoice()).toBe(false);
      run(p, 30);
      expect(p.getSnapshot().segment + p.getSnapshot().scene).toBeGreaterThan(0);
    }
  });
  it('stays silent when muted and speaks again from the sentence start when unmuted', () => {
    const v = new FakeVoice();
    const p = make([v], { muted: true });
    p.play();
    expect(v.said).toHaveLength(0);
    p.setMuted(false);
    expect(v.said).toHaveLength(1);
    p.setVolume(0);
    expect(p.getSnapshot().muted).toBe(true);
  });
  it('stops the voice on pause and on moving to another step', () => {
    const v = new FakeVoice();
    const p = make([v]);
    p.play();
    p.pause();
    expect(v.stops).toBe(1);
    p.play();
    p.goTo(3);
    expect(v.stops).toBe(2);
    expect(p.getSnapshot()).toMatchObject({ scene: 3, segment: 0, status: 'playing' });
  });
  it('ignores a late callback from a voice that was stopped', () => {
    const v = new FakeVoice();
    const p = make([v]);
    p.play();
    p.goTo(2);
    v.said[0]!.onError();
    expect(p.getSnapshot().voice).toBe('browser');
    v.said[0]!.onEnd();
    run(p, 0.1);
    expect(p.getSnapshot()).toMatchObject({ scene: 2, segment: 0 });
  });
  it('changes pace with speed', () => {
    const a = make();
    const b = make([], { speed: 1.5 });
    a.play();
    b.play();
    run(a, 4);
    run(b, 4);
    expect(b.time).toBeCloseTo(a.time * 1.5, 1);
  });
});
