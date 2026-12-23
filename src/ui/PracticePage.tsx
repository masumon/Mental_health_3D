import { useEffect, useState } from 'react';
import practice from '../content/practice.json';
import { hush, say } from '../narration/say';
import { setGuide } from '../world/guide';
import { SourceList } from './common';
import { Icon } from './icons';
import { bn } from './settings';

interface Step { id: string; kind: string; text: string; more: string; evidence: string[]; hold?: number; let?: number }
interface Practice { id: string; icon: string; title: string; steps: Step[] }
const SETS = practice.sets as Practice[];

/** For an ordinary day: one thing chosen, then one step at a time. Someone unsettled right now belongs on the calm page. */
export function PracticePage({ id }: { id?: string }) {
  const set = SETS.find((s) => s.id === id);
  return set ? <Guided set={set} /> : (
    <main className="help" tabIndex={-1}>
      <h1>{practice.title}</h1>
      <p className="lead"><span>{practice.lead}</span></p>
      <nav className="doors soft" aria-label={practice.title}>
        <a href="#/calm"><Icon name="leaf" /><b>শাপলার সঙ্গে শ্বাস</b></a>
        {SETS.map((s) => <a key={s.id} href={`#/practice/${s.id}`}><Icon name={s.icon} /><b>{s.title}</b></a>)}
      </nav>
      <a className="btn glass" href="#/lesson/practice">গল্পে দেখি, কোনটা কীভাবে</a>
      <About ids={[...practice.evidence, ...SETS.flatMap((s) => s.steps.flatMap((x) => x.evidence))]} />
    </main>
  );
}

const About = ({ ids }: { ids: string[] }) => <details className="about"><summary>এই চর্চাগুলো নিয়ে</summary><p>{practice.warn}</p><p>{practice.about}</p><SourceList ids={ids} /></details>;

function Guided({ set }: { set: Practice }) {
  const [i, setI] = useState(0);
  const step = set.steps[i]!;
  const last = i === set.steps.length - 1;
  useEffect(() => { say([{ id: `${step.id}-a`, text: step.text }, { id: `${step.id}-b`, text: step.more }], {}, 'calm'); return hush; }, [step]);
  return (
    <main className="calm" tabIndex={-1} data-step={step.id}>
      {step.hold ? <Squeeze key={step.id} step={step} /> : <div className="say rise" key={step.id} aria-live="polite"><h1>{step.text}</h1><p>{step.more}</p></div>}
      <div className="acts">
        {i === 0 && <p className="first">{practice.warn}</p>}
        <ol className="dots" aria-label={`ধাপ ${bn(i + 1)}, মোট ${bn(set.steps.length)}`}>{set.steps.map((s, n) => <li key={s.id} aria-current={n === i ? 'step' : undefined} />)}</ol>
        {last
          ? <><a className="btn" href="#/">আজ এটুকুই</a><div className="pair"><button className="btn glass" onClick={() => setI(0)}>আবার শুরু</button><a className="btn glass" href="#/practice">আরেকটা চর্চা</a></div></>
          : <div className="pair"><button className="btn glass" disabled={i === 0} onClick={() => setI(i - 1)}>আগেরটা</button><button className="btn" onClick={() => setI(i + 1)}>পরেরটা</button></div>}
        <About ids={[...practice.evidence, ...set.steps.flatMap((s) => s.evidence)]} />
      </div>
    </main>
  );
}

/** One round: the flower closes while the muscle is held and opens, more slowly, as it is let go. It never starts by itself. */
function Squeeze({ step }: { step: Step }) {
  const [phase, setPhase] = useState<'' | 'hold' | 'let'>('');
  useEffect(() => {
    if (!phase) { setGuide(null); return; }
    const hold = phase === 'hold', s = hold ? step.hold! : step.let!;
    setGuide({ to: hold ? 0.12 : 1, seconds: s });
    say([{ id: hold ? 'do-hold' : 'do-let', text: hold ? 'আস্তে শক্ত করুন' : 'এবার ছেড়ে দিন' }], {}, 'calm');
    const t = window.setTimeout(() => setPhase(hold ? 'let' : ''), s * 1000);
    return () => clearTimeout(t);
  }, [phase, step]);
  useEffect(() => () => setGuide(null), []);
  return (
    <div className="say breath" data-run={!!phase} data-phase={phase}>
      <h1 className={phase ? 'guide' : undefined} role="status">{phase === 'hold' ? 'আস্তে শক্ত করুন' : phase === 'let' ? 'এবার ছেড়ে দিন' : step.text}</h1>
      <p>{phase ? 'ব্যথা হলে থামুন।' : step.more}</p>
      <div className="row"><button className={phase ? 'btn glass' : 'btn'} onClick={() => { hush(); setPhase(phase ? '' : 'hold'); }}>{phase ? 'থামান' : 'একবার করি'}</button></div>
    </div>
  );
}
