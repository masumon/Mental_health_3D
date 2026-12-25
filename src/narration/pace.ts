import type { SpeakOptions, VoiceProvider } from './voices';

/**
 * How fast people are spoken to. The calm pace was chosen by ear by the project's owner on 23 December 2026:
 * 33 words in 28 seconds, about 70 words a minute with its pauses. Stories run a little quicker, so a scene still moves.
 * `words` is words a second while a sentence is being said, `gap` the silence after it in milliseconds.
 */
export const PACE = { calm: { words: 1.65, gap: 1250 }, story: { words: 1.95, gap: 850 } } as const;
export type Pace = keyof typeof PACE;

/** What a phone's Bengali voice does at rate 1, until this phone has been heard. */
const USUAL = 2.5,
  FASTEST = 1.15;
/** A machine voice dragged slower than this breaks up and sounds like a machine. The rest of the slowness is silence. */
const SLOWEST = { calm: 0.75, story: 0.82 } as const;
const words = (s: string) => s.trim().split(/\s+/).length;
export const sentences = (s: string) =>
  s
    .match(/[^।?!]+[।?!]*/g)
    ?.map((x) => x.trim())
    .filter(Boolean) ?? [s];

/** The emergency number is known by its three digits; a device voice would read it as nine hundred and ninety-nine. */
export const aloud = (s: string) => s.replace(/(?<![০-৯])৯৯৯(?![০-৯])/g, 'নয় নয় নয়');

/** Every phone's voice has its own speed, so this one listens to how long a sentence took and corrects the next. */
export class Paced implements VoiceProvider {
  private usual = USUAL;
  private turn = 0;
  private wait: ReturnType<typeof setTimeout> | undefined;
  constructor(
    private readonly voice: VoiceProvider,
    private readonly now: () => number = () => performance.now(),
  ) {}
  get id() {
    return this.voice.id;
  }
  canSpeak(o: Pick<SpeakOptions, 'audio'>) {
    return this.voice.canSpeak(o);
  }
  rate(pace: Pace, speed: number) {
    return Math.min(FASTEST, Math.max(SLOWEST[pace], PACE[pace].words / this.usual)) * speed;
  }
  speak(o: SpeakOptions) {
    this.stop();
    const mine = this.turn,
      parts = sentences(o.text),
      pace = o.pace ?? 'story',
      speed = Math.max(0.5, o.rate);
    const say = (i: number) => {
      let from = 0;
      const text = parts[i]!,
        rate = this.rate(pace, o.rate);
      this.voice.speak({
        ...o,
        text: aloud(text),
        rate,
        onStart: () => {
          if (mine !== this.turn) return;
          from = this.now();
          if (i === 0) o.onStart();
        },
        onEnd: () => {
          if (mine !== this.turn) return;
          const took = (this.now() - from) / 1000,
            n = words(text);
          // Very short sentences are mostly silence at both ends, and say little about speed.
          if (from && n >= 4 && took > 0.4) this.usual = Math.min(5, Math.max(1.2, this.usual * 0.5 + (n / took / rate) * 0.5));
          // What the voice could not be slowed by is left as quiet after the sentence.
          const owed = Math.max(0, n / PACE[pace].words - n / (this.usual * this.rate(pace, 1)));
          this.wait = setTimeout(() => {
            if (mine !== this.turn) return;
            if (i + 1 < parts.length) say(i + 1);
            else o.onEnd();
          }, (PACE[pace].gap + owed * 1000) / speed);
        },
        onError: () => {
          if (mine === this.turn) o.onError();
        },
      });
    };
    say(0);
  }
  stop() {
    this.turn++;
    clearTimeout(this.wait);
    this.voice.stop();
  }
}
