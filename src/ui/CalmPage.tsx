import { useEffect, useState } from 'react';
import calm from '../content/calm.json';
import { setGuide } from '../world/guide';
import { SourceList } from './common';
import { bn, updateSettings, useSettings, type Settings } from './settings';

const STEPS = calm.steps;
const PACES: { value: Settings['pace']; label: string }[] = [{ value: 4, label: 'আরামের গতি' }, { value: 5, label: 'আরও ধীর' }, { value: 0, label: 'নিজের গতি' }];

/** For someone unsettled right now: one thing at a time, no choices to make first, and a way out on every step. */
export function CalmPage() {
  const [i, setI] = useState(0);
  const step = STEPS[i]!;
  const last = i === STEPS.length - 1;
  return (
    <main className="calm" tabIndex={-1} data-step={step.id}>
      <p className="first">বুকে চেপে ধরা বা ছড়িয়ে পড়া ব্যথা, তীব্র শ্বাসকষ্ট, জ্ঞান হারানো: <a href="#/safety">আগে জরুরি সাহায্য</a></p>
      {step.kind === 'breath' ? <Breath text={step.text} more={step.more} /> : (
        <div className="say rise" key={step.id} aria-live="polite"><h1>{step.text}</h1><p>{step.more}</p></div>
      )}
      <div className="acts">
        <ol className="dots" aria-label={`ধাপ ${bn(i + 1)}, মোট ${bn(STEPS.length)}`}>{STEPS.map((s, n) => <li key={s.id} aria-current={n === i ? 'step' : undefined} />)}</ol>
        {last ? (
          <>
            <a className="btn" href="#/">শেষ করুন</a>
            <div className="pair"><button className="btn glass" onClick={() => setI(0)}>আবার শুরু</button><a className="btn glass" href="#/safety">কারও সঙ্গে কথা বলুন</a></div>
          </>
        ) : (
          <div className="pair"><button className="btn glass" disabled={i === 0} onClick={() => setI(i - 1)}>আগেরটা</button><button className="btn" onClick={() => setI(i + 1)}>পরেরটা</button></div>
        )}
        <details className="first"><summary>এই ধাপগুলো নিয়ে</summary>
          <p>এগুলো চিকিৎসা নয়, আর সবার ক্ষেত্রে সমান কাজ করে না। এই app আপনার শ্বাস বা হৃদস্পন্দন মাপে না। বারবার এমন হলে চিকিৎসকের সঙ্গে কথা বলুন। <b>REVIEW REQUIRED</b></p>
          <SourceList ids={STEPS.flatMap((s) => s.evidence)} />
        </details>
      </div>
    </main>
  );
}

function Breath({ text, more }: { text: string; more: string }) {
  const { pace } = useSettings();
  const [run, setRun] = useState(false);
  const [phase, setPhase] = useState<'in' | 'out'>('out');
  useEffect(() => {
    if (!run || pace === 0) return;
    let up = true;
    const turn = () => { setPhase(up ? 'in' : 'out'); setGuide({ to: up ? 1 : 0.12, seconds: pace }); up = !up; };
    turn();
    const t = setInterval(turn, pace * 1000);
    return () => clearInterval(t);
  }, [run, pace]);
  useEffect(() => { if (!run) setGuide(null); }, [run]);
  useEffect(() => () => setGuide(null), []);
  // In "own pace" the person's own taps open and close the flower.
  const own = () => { const next = phase === 'in' ? 'out' : 'in'; setPhase(next); setGuide({ to: next === 'in' ? 1 : 0.12, seconds: 3.5 }); };
  return (
    <div className="say breath" data-run={run} data-phase={phase}>
      {run ? <h1 className="guide" role="status">{phase === 'in' ? 'আরামে নিন' : 'ধীরে ছাড়ুন'}</h1> : <><h1>{text}</h1><p>{more}</p></>}
      {run && <p>মাথা ঘুরলে বা ঝিনঝিন করলে থামুন, স্বাভাবিকভাবে শ্বাস নিন।</p>}
      <div className="row">
        {run && pace === 0 && <button className="btn" onClick={own}>{phase === 'in' ? 'এখন ছাড়ছি' : 'এখন নিচ্ছি'}</button>}
        <button className={run ? 'btn glass' : 'btn'} onClick={() => { setPhase('out'); setRun(!run); }}>{run ? 'থামান' : 'ছন্দ চালান'}</button>
      </div>
      {!run && (
        <fieldset className="seg"><legend className="sr">শ্বাসের গতি</legend>
          {PACES.map((p) => <label key={p.value}><input type="radio" name="pace" checked={pace === p.value} onChange={() => updateSettings({ pace: p.value })} /><span>{p.label}</span></label>)}
        </fieldset>
      )}
    </div>
  );
}
