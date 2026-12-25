import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { aloud, PACE, Paced, sentences } from '../../src/narration/pace';
import type { SpeakOptions, VoiceProvider } from '../../src/narration/voices';

/** A phone whose voice says so many words a second at rate 1. */
const phone = (natural: number) => {
  const said: { text: string; rate: number }[] = [];
  let timer: ReturnType<typeof setTimeout>;
  const voice: VoiceProvider = {
    id: 'android',
    canSpeak: () => true,
    stop: () => clearTimeout(timer),
    speak(o) {
      said.push({ text: o.text, rate: o.rate });
      o.onStart();
      timer = setTimeout(o.onEnd, (o.text.split(/\s+/).length / (natural * o.rate)) * 1000);
    },
  };
  return { voice, said };
};
const line = 'আপনি একা নন এখন। কোনো তাড়া নেই আজ। আস্তে শ্বাস ছাড়ুন এবার। আরাম করে বসুন এখানে।';
const speak = async (p: Paced, o: Partial<SpeakOptions> = {}) => {
  const from = Date.now();
  let end = 0;
  p.speak({
    text: line,
    audio: null,
    rate: 1,
    pace: 'calm',
    pitch: 1,
    volume: 1,
    onStart() {},
    onEnd() {
      end = Date.now();
    },
    onError() {},
    ...o,
  });
  await vi.runAllTimersAsync();
  return (end - from) / 1000;
};

describe('the emergency number', () => {
  it('is said digit by digit, and only when it stands alone', () => {
    expect(aloud('এখনই ৯৯৯।')).toBe('এখনই নয় নয় নয়।');
    expect(aloud('৯৯৯৯')).toBe('৯৯৯৯');
  });
});

describe('the pace people are spoken to in', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });
  it('says one sentence at a time', () => {
    expect(sentences('এক। দুই? তিন')).toEqual(['এক।', 'দুই?', 'তিন']);
  });
  it.each([2, 2.5, 3.2])('comes to about 70 words a minute on a phone that says %f words a second', async (natural) => {
    const { voice, said } = phone(natural),
      p = new Paced(voice, () => Date.now());
    await speak(p);
    await speak(p);
    const wpm = (line.split(/\s+/).length / (await speak(p))) * 60;
    expect(wpm).toBeGreaterThan(60);
    expect(wpm).toBeLessThan(80);
    expect(said).toHaveLength(12);
  });
  it('never drags a voice so slow that it breaks up', () => {
    const p = new Paced(phone(4).voice);
    expect(p.rate('calm', 1)).toBe(0.75);
    expect(p.rate('story', 1)).toBe(0.82);
  });
  it('keeps stories moving, and still slower than the phone would', () => {
    const p = new Paced(phone(2.5).voice);
    expect(p.rate('story', 1)).toBeGreaterThan(p.rate('calm', 1));
    expect(p.rate('story', 1)).toBeLessThan(0.9);
    expect(PACE.story.gap).toBeLessThan(PACE.calm.gap);
  });
  it('falls silent at once when it is stopped between two sentences', async () => {
    const { voice, said } = phone(2.5),
      p = new Paced(voice, () => Date.now());
    let ended = false;
    p.speak({
      text: line,
      audio: null,
      rate: 1,
      pace: 'calm',
      pitch: 1,
      volume: 1,
      onStart() {},
      onEnd() {
        ended = true;
      },
      onError() {},
    });
    await vi.advanceTimersByTimeAsync(2600);
    p.stop();
    await vi.runAllTimersAsync();
    expect(said).toHaveLength(1);
    expect(ended).toBe(false);
  });
});
