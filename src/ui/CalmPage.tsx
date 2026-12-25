import { useEffect, useRef, useState } from 'react';
import calm from '../content/calm.json';
import { hush, say } from '../narration/say';
import { setGuide } from '../world/guide';
import { Again } from './Again';
import { Icon } from './icons';
import { Head } from './Listen';
import { SourceList } from './common';
import { getPlace } from './place';
import { bn, updateSettings, useSettings, type Settings } from './settings';
import { live } from './spoken';
import { steady } from './twice';

const STEPS = calm.steps;
const PACES: { value: Settings['pace']; label: string }[] = [
  { value: 4, label: 'আরামের গতি' },
  { value: 5, label: 'আরও ধীর' },
  { value: 0, label: 'নিজের গতি' },
];

/** For someone unsettled right now: one thing at a time, spoken, no choices to make first, and a way out on every step. */
export function CalmPage() {
  const [i, setI] = useState(0);
  const [on] = useState(() => steady());
  const [back] = useState(() => steady());
  const to = (n: number) => (n > i ? on : back)(() => setI(n));
  const step = STEPS[i]!;
  const lines = [
    { id: `${step.id}-a`, text: step.text },
    { id: `${step.id}-b`, text: step.more },
  ];
  const last = i === STEPS.length - 1;
  const place = getPlace();
  useEffect(() => {
    say(lines, {}, 'calm');
    return hush;
  }, [step]);
  return (
    <main className="calm" tabIndex={-1} data-step={step.id}>
      {step.kind === 'breath' ? (
        <Breath text={step.text} more={step.more} onSkip={() => to(i + 1)} />
      ) : (
        <div className="say" aria-live={live()}>
          <Head mid listen={<Again lines={lines} />}>
            <h1 className="rise" key={`${step.id}-a`}>
              {step.text}
            </h1>
          </Head>
          <p className="rise" key={`${step.id}-b`}>
            {step.more}
          </p>
          {'count' in step && <Tally key={step.id} n={step.count as number} />}
        </div>
      )}
      <div className="acts">
        {i === 0 && (
          <p className="first">
            বুকে চাপ, তীব্র শ্বাসকষ্ট বা জ্ঞান হারালে {' '}
            <a href="#/help/danger">
              <Icon name="emergency" /> আগে জরুরি সাহায্য
            </a>
          </p>
        )}
        <div className="dots" role="group" aria-label={`ধাপ ${bn(i + 1)}, মোট ${bn(STEPS.length)}`}>
          {STEPS.map((s, n) => (
            <button key={s.id} aria-label={`ধাপ ${bn(n + 1)}: ${s.text}`} aria-current={n === i ? 'step' : undefined} onClick={() => to(n)}>
              <i />
            </button>
          ))}
        </div>
        {last ? (
          <>
            <a className="btn" href={place ? `#/lesson/${place.lesson}/${place.scene}` : '#/'}>
              {place ? 'যেখানে ছিলেন, সেখানে' : 'শেষ করুন'}
            </a>
            <div className="pair">
              <button className="btn glass" onClick={() => to(0)}>
                আবার শুরু
              </button>
              <a className="btn glass" href="#/help/talk">
                কারও সঙ্গে কথা বলুন
              </a>
            </div>
          </>
        ) : (
          /* The first step has one button only: there is nothing to go back to. */
          <div className={i === 0 ? 'pair one' : 'pair'}>
            {i > 0 && (
              <button className="btn glass" onClick={() => to(i - 1)}>
                আগেরটা
              </button>
            )}
            <button className="btn" onClick={() => to(i + 1)}>
              পরেরটা <Icon name="next" fill />
            </button>
          </div>
        )}
        <details className="about">
          <summary>এই ধাপগুলো নিয়ে</summary>
          {last && (
            <p>
              <a href="#/practice">ভালো দিনের জন্য আরও চর্চা</a>
            </p>
          )}
          <p>
            এগুলো চিকিৎসা নয়, আর সবার ক্ষেত্রে সমান কাজ করে না। এই অ্যাপ আপনার শ্বাস বা হৃৎস্পন্দন মাপে না। বারবার এমন হলে চিকিৎসকের সঙ্গে কথা বলুন।
          </p>
          <SourceList ids={STEPS.flatMap((s) => s.evidence)} />
        </details>
      </div>
    </main>
  );
}

/** One circle for each thing found, touched when it is found. Nothing is counted or kept. */
function Tally({ n }: { n: number }) {
  const [found, setFound] = useState<number[]>([]);
  return (
    <div className="tally" role="group" aria-label="একটা করে স্পর্শ করুন">
      {Array.from({ length: n }, (_, k) => (
        <button
          key={k}
          aria-pressed={found.includes(k)}
          onClick={() => setFound(found.includes(k) ? found.filter((x) => x !== k) : [...found, k])}
        >
          {bn(k + 1)}
        </button>
      ))}
    </div>
  );
}

/** Spoken for the first breaths, then left to the flower. */
const VOICED = 3;
function Breath({ text, more, onSkip }: { text: string; more: string; onSkip: () => void }) {
  const { pace, buzz } = useSettings();
  const [run, setRun] = useState(false);
  const [phase, setPhase] = useState<'in' | 'out'>('out');
  const count = useRef(0);
  const cue = (inward: boolean) => {
    if (count.current++ < VOICED * 2)
      say([{ id: inward ? 'breath-in' : 'breath-out', text: inward ? 'হালকা করে নিন' : 'ধীরে ছাড়ুন' }], {}, 'calm');
  };
  /** One long touch for in, two short ones for out, so that the rhythm needs neither eyes nor ears. */
  const feel = useRef(buzz);
  feel.current = buzz;
  const touch = (inward: boolean) => {
    if (feel.current && 'vibrate' in navigator) navigator.vibrate(inward ? 140 : [50, 110, 50]);
  };
  useEffect(() => {
    if (!run) {
      setGuide(null);
      return;
    }
    count.current = 0;
    if (pace === 0) return;
    let up = true,
      t = 0;
    // Breathing out takes a little longer than breathing in.
    const turn = () => {
      const s = up ? pace : pace * 1.35;
      setPhase(up ? 'in' : 'out');
      setGuide({ to: up ? 1 : 0.12, seconds: s });
      cue(up);
      touch(up);
      up = !up;
      t = window.setTimeout(turn, s * 1000);
    };
    turn();
    return () => clearTimeout(t);
  }, [run, pace]);
  useEffect(() => () => setGuide(null), []);
  // In "own pace" the person's own taps open and close the flower.
  const own = () => {
    const next = phase === 'in' ? 'out' : 'in';
    setPhase(next);
    setGuide({ to: next === 'in' ? 1 : 0.12, seconds: 3.5 });
  };
  return (
    <div className="say breath" data-run={run} data-phase={phase}>
      {run ? (
        <h1 className="guide" role="status">
          {phase === 'in' ? 'হালকা করে নিন' : 'ধীরে ছাড়ুন'}
        </h1>
      ) : (
        <>
          <h1>{text}</h1>
          <p>{more}</p>
        </>
      )}
      {run && <p>মাথা ঘুরলে থামুন, স্বাভাবিক শ্বাস নিন।</p>}
      <div className="row">
        {run && pace === 0 && (
          <button className="btn" onClick={own}>
            {phase === 'in' ? 'এখন ছাড়ছি' : 'এখন নিচ্ছি'}
          </button>
        )}
        <button
          className={run ? 'btn glass' : 'btn'}
          onClick={() => {
            hush();
            setPhase('out');
            setRun(!run);
          }}
        >
          {run ? 'থামান' : 'ছন্দ চালান'}
        </button>
        {!run && (
          <button className="btn glass" onClick={onSkip}>
            এই ধাপ বাদ
          </button>
        )}
      </div>
      {run && (
        <fieldset className="seg">
          <legend className="sr">শ্বাসের গতি</legend>
          {PACES.map((p) => (
            <label key={p.value}>
              <input type="radio" name="pace" checked={pace === p.value} onChange={() => updateSettings({ pace: p.value })} />
              <span>{p.label}</span>
            </label>
          ))}
        </fieldset>
      )}
    </div>
  );
}
