import { useEffect, useState } from 'react';
import type { Physiology } from '../engine/types';
import type { Cue, Interaction } from '../lesson/schema';
import { hush, say, type Line } from '../narration/say';
import { Icon, Pic } from './icons';
import { bn, useSettings } from './settings';
import { live } from './spoken';

interface Props {
  id: string;
  task: Interaction;
  /** For "find": what the learner touched. */
  found: 'no' | 'yes' | 'wrong';
  foundName?: string;
  /** For "find": the parts named in the picture, so that each can be chosen without touching the picture. */
  parts?: { id: string; name: string }[];
  onFind?: (id: string) => void;
  /** For "touch": the latest thing touched in the picture. */
  touched: { mark: string } | null;
  onCue: (c: Cue | undefined) => void;
  onBody: (p: Partial<Physiology> | null) => void;
  onNext: () => void;
}

/** A question is asked aloud and answered by touch. The picture answers first, the voice second, writing last. */
export function Ask({ id, task, found, foundName, parts = [], onFind, touched, onCue, onBody, onNext }: Props) {
  const { captions } = useSettings();
  const [lit, setLit] = useState(-1);
  const [picked, setPicked] = useState<number | null>(null);
  const [heard, setHeard] = useState(false);
  const [taps, setTaps] = useState(0);
  const [felt, setFelt] = useState<string[]>([]);
  const [side, setSide] = useState<number | null>(null);
  const speak = (lines: Line[], on: Parameters<typeof say>[1] = {}) => setHeard(say(lines, on));
  const options = task.type === 'recognise' || task.type === 'say' ? task.options : [];

  useEffect(() => {
    speak([{ id: `${id}-ask`, text: task.prompt }, ...options.map((o, i) => ({ id: `${id}-opt-${i + 1}`, text: o.text, pitch: 0.94 }))], {
      line: (i) => setLit(i - 1),
      done: () => setLit(-1),
    });
    return hush;
  }, [id]);
  const feel = (mark: string) => {
    if (task.type !== 'touch') return;
    const i = task.spots.findIndex((s) => s.mark === mark),
      all = felt.includes(mark) ? felt : [...felt, mark];
    if (i < 0) return;
    const left = 1 - all.length / task.spots.length,
      spot = task.spots[i]!;
    const levels = Object.fromEntries(Object.entries(task.from).map(([k, v]) => [k, (v as number) * left]));
    setFelt(all);
    setPicked(i);
    navigator.vibrate?.(18);
    onCue({ ...spot.cue, stage: { ...spot.cue?.stage, ...levels, touch: task.spots.map((s) => s.mark).filter((m) => !all.includes(m)) } });
    speak([{ id: `${id}-reply-${i + 1}`, text: spot.reply }, ...(left ? [] : [{ id: `${id}-done`, text: task.done }])]);
  };
  useEffect(() => {
    if (touched) feel(touched.mark);
  }, [touched]);
  useEffect(() => {
    if (task.type === 'find' && found === 'yes') speak([{ id: `${id}-done`, text: task.success }]);
  }, [found]);
  useEffect(() => {
    if (task.type === 'find' && found === 'wrong' && foundName) speak([{ id: `${id}-wrong`, text: `এটি ${foundName}। আবার চেষ্টা করুন।` }]);
  }, [found, foundName]);

  const pick = (i: number) => {
    setPicked(i);
    setLit(-1);
    onCue(options[i]!.cue);
    speak([{ id: `${id}-reply-${i + 1}`, text: options[i]!.reply }]);
  };
  const reply = picked === null ? null : options[picked]!;
  const words = captions === 'on' || !heard;

  if (task.type === 'settle') {
    const end = taps >= task.rates.length - 1;
    const tap = () => {
      const n = Math.min(taps + 1, task.rates.length - 1),
        t = n / (task.rates.length - 1);
      setTaps(n);
      onBody({ heartRate: task.rates[n]!, breathRate: 18 - 11 * t, breathDepth: 0.6 - 0.15 * t, tension: 0.5 * (1 - t) });
      navigator.vibrate?.(18);
      if (n === task.rates.length - 1) speak([{ id: `${id}-done`, text: task.done }]);
    };
    return (
      <section className="ask" aria-live={live()}>
        <p>{end ? task.done : task.prompt}</p>
        {end ? (
          <button className="btn" onClick={onNext}>
            এগিয়ে যান
          </button>
        ) : (
          <>
            <button className="settle" onClick={tap} style={{ '--n': taps / (task.rates.length - 1) } as React.CSSProperties}>
              <Pic name="lily" />
              <span>ছাড়ছি</span>
            </button>
            <button className="link" onClick={onNext}>
              এড়িয়ে যান
            </button>
          </>
        )}
        <small>{task.note}</small>
      </section>
    );
  }
  if (task.type === 'recognise' || task.type === 'say') {
    return (
      <section className="ask" aria-live={live()}>
        <p>{reply && words ? reply.reply : task.prompt}</p>
        <div className="picks" data-kind={task.type}>
          {options.map((o, i) => (
            <button
              key={o.text}
              aria-pressed={picked === i}
              data-lit={lit === i}
              data-fits={picked === i && task.type === 'say' ? o.fits : undefined}
              onClick={() => pick(i)}
            >
              {picked === i && task.type === 'say' && <Icon name={o.fits ? 'check' : 'close'} />}
              {o.text}
            </button>
          ))}
        </div>
        <button className="btn" onClick={onNext}>
          এগিয়ে যান
        </button>
        {task.type === 'recognise' && <small>{task.note}</small>}
      </section>
    );
  }
  if (task.type === 'touch') {
    const all = felt.length === task.spots.length;
    return (
      <section className="ask" aria-live={live()}>
        <p>
          {picked === null
            ? task.prompt
            : all && !words
              ? task.done
              : words
                ? `${task.spots[picked]!.reply}${all ? ` ${task.done}` : ''}`
                : task.prompt}
        </p>
        <div className="picks" data-kind="touch">
          {task.spots.map((s) => (
            <button key={s.mark} aria-pressed={felt.includes(s.mark)} onClick={() => feel(s.mark)}>
              {s.name}
            </button>
          ))}
        </div>
        <button className="btn" onClick={onNext}>
          এগিয়ে যান
        </button>
        <small>{task.note}</small>
      </section>
    );
  }
  if (task.type === 'compare') {
    return (
      <section className="ask" aria-live={live()}>
        <p>{task.prompt}</p>
        <div className="picks">
          {[task.a, task.b].map((o, i) => (
            <button
              key={o.label}
              aria-pressed={side === i}
              onClick={() => {
                setSide(i);
                onBody(o.physiology);
              }}
            >
              {o.label}: {bn(o.physiology.heartRate)}
            </button>
          ))}
        </div>
        <button className="btn" onClick={onNext}>
          এগিয়ে যান
        </button>
      </section>
    );
  }
  return (
    <section className="ask" aria-live={live()}>
      <p>{found === 'yes' ? task.success : task.prompt}</p>
      {found === 'wrong' && <p className="hint">এটি {foundName}। আবার চেষ্টা করুন।</p>}
      {found !== 'yes' && parts.length > 0 && (
        <div className="picks" data-kind="touch">
          {parts.map((o) => (
            <button key={o.id} onClick={() => onFind?.(o.id)}>
              {o.name}
            </button>
          ))}
        </div>
      )}
      <button className="btn" onClick={onNext}>
        {found === 'yes' ? 'এগিয়ে যান' : 'এড়িয়ে যান'}
      </button>
    </section>
  );
}
