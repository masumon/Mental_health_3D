import { getSettings } from '../ui/settings';
import { duckAmbient } from '../world/ambient';
import { lineAudio } from './pack';
import { PACE, type Pace } from './pace';
import { createVoices, type VoiceProvider } from './voices';

/** Lines spoken outside a lesson's own timeline: answers, the calming steps, the help page. */
export interface Line {
  id: string;
  text: string;
  pitch?: number;
}
let turn = 0;
let voice: VoiceProvider | null = null;

export function hush() {
  turn++;
  voice?.stop();
  if (voice) duckAmbient(false);
  voice = null;
}
/** Reads the lines one after another. Returns false when no voice is available or sound is off. */
export function say(lines: Line[], on: { line?: (i: number) => void; done?: () => void } = {}, pace: Pace = 'story'): boolean {
  hush();
  const { muted, volume, speed } = getSettings();
  const usable = createVoices();
  if (muted || !lines.length || !usable.some((v) => v.canSpeak({ audio: lineAudio(lines[0]!.id) }))) return false;
  const mine = turn;
  duckAmbient(true);
  const go = (i: number) => {
    if (mine !== turn) return;
    const l = lines[i];
    if (!l) {
      hush();
      on.done?.();
      return;
    }
    const audio = lineAudio(l.id);
    voice = usable.find((v) => v.canSpeak({ audio })) ?? null;
    if (!voice) {
      hush();
      on.done?.();
      return;
    }
    on.line?.(i);
    const next = () => {
      if (mine === turn) setTimeout(() => go(i + 1), audio ? PACE[pace].gap : 0);
    };
    voice.speak({
      text: l.text,
      audio,
      rate: speed,
      pace,
      pitch: l.pitch ?? 1,
      volume,
      onStart() {},
      onEnd: next,
      onError: () => {
        if (mine === turn) {
          hush();
          on.done?.();
        }
      },
    });
  };
  go(0);
  return true;
}
