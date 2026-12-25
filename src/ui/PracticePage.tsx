import { useEffect, useState } from 'react';
import practice from '../content/practice.json';
import { hush, say } from '../narration/say';
import { setGuide } from '../world/guide';
import { Again } from './Again';
import { SourceList } from './common';
import { Icon, Pic, Sign } from './icons';
import { Head, Listen } from './Listen';
import { bn, useSettings } from './settings';
import { live } from './spoken';
import { steady } from './twice';

interface Step {
  id: string;
  kind: string;
  text: string;
  more: string;
  evidence: string[];
  hold?: number;
  let?: number;
}
interface Practice {
  id: string;
  icon: string;
  title: string;
  steps: Step[];
}
const SETS = practice.sets as Practice[];

/** For an ordinary day: one thing chosen, then one step at a time. Someone unsettled right now belongs on the calm page. */
export function PracticePage({ id }: { id?: string }) {
  const set = SETS.find((s) => s.id === id);
  return set ? <Guided set={set} /> : <Choose />;
}

const FLOWER = 'শাপলার সঙ্গে শ্বাস';
const LIST = [`${practice.title} ${practice.lead}`, FLOWER, ...SETS.map((s) => s.title)].map((text, i) => ({
  id: `ui-practice-${i}`,
  text,
}));
function Choose() {
  const [now, setNow] = useState(-1);
  return (
    <main className="help" tabIndex={-1}>
      <Head mid listen={<Listen lines={LIST} onLine={setNow} />}>
        <h1>{practice.title}</h1>
      </Head>
      <p className="lead">
        <span>{practice.lead}</span>
      </p>
      <nav className="doors soft" aria-label={practice.title}>
        <a href="#/calm" data-now={now === 1}>
          <Pic name="lily" />
          <b>{FLOWER}</b>
        </a>
        {SETS.map((s, i) => (
          <a key={s.id} data-now={now === i + 2} href={`#/practice/${s.id}`}>
            <Sign name={s.icon} />
            <b>{s.title}</b>
          </a>
        ))}
      </nav>
      <div className="pairs">
        <a className="btn glass" href="#/lesson/practice">
          গল্পে দেখুন, কোনটা কীভাবে
        </a>
        <a className="btn glass" href="#/plan">
          নিজের নোট লিখুন
        </a>
      </div>
      <About ids={[...practice.evidence, ...SETS.flatMap((s) => s.steps.flatMap((x) => x.evidence))]} />
    </main>
  );
}

const About = ({ ids }: { ids: string[] }) => (
  <details className="about">
    <summary>এই চর্চাগুলো নিয়ে</summary>
    <p>{practice.warn}</p>
    <p>{practice.about}</p>
    <SourceList ids={ids} />
  </details>
);

function Guided({ set }: { set: Practice }) {
  const [i, setI] = useState(0);
  const [on] = useState(() => steady());
  const [back] = useState(() => steady());
  const to = (n: number) => (n > i ? on : back)(() => setI(n));
  const step = set.steps[i]!;
  const lines = [
    { id: `${step.id}-a`, text: step.text },
    { id: `${step.id}-b`, text: step.more },
  ];
  const last = i === set.steps.length - 1;
  useEffect(() => {
    say(lines, {}, 'calm');
    return hush;
  }, [step]);
  return (
    <main className="calm" tabIndex={-1} data-step={step.id}>
      {step.hold ? (
        <Squeeze key={step.id} step={step} />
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
        </div>
      )}
      <div className="acts">
        {i === 0 && <p className="first">{practice.warn}</p>}
        <ol className="dots" aria-label={`ধাপ ${bn(i + 1)}, মোট ${bn(set.steps.length)}`}>
          {set.steps.map((s, n) => (
            <li key={s.id} aria-current={n === i ? 'step' : undefined} />
          ))}
        </ol>
        {last ? (
          <>
            <a className="btn" href="#/">
              আজ এটুকুই
            </a>
            <div className="pair">
              <button className="btn glass" onClick={() => to(0)}>
                আবার শুরু
              </button>
              <a className="btn glass" href="#/practice">
                আরেকটা চর্চা
              </a>
            </div>
          </>
        ) : (
          <div className="pair">
            <button className="btn glass" disabled={i === 0} onClick={() => to(i - 1)}>
              আগেরটা
            </button>
            <button className="btn" onClick={() => to(i + 1)}>
              পরেরটা <Icon name="next" fill />
            </button>
          </div>
        )}
        <About ids={[...practice.evidence, ...set.steps.flatMap((s) => s.evidence)]} />
      </div>
    </main>
  );
}

/** One round: the flower closes while the muscle is held and opens, more slowly, as it is let go. It never starts by itself. */
function Squeeze({ step }: { step: Step }) {
  const [phase, setPhase] = useState<'' | 'hold' | 'let'>('');
  const { buzz } = useSettings();
  useEffect(() => {
    if (!phase) {
      setGuide(null);
      return;
    }
    const hold = phase === 'hold',
      s = hold ? step.hold! : step.let!;
    setGuide({ to: hold ? 0.12 : 1, seconds: s });
    if (buzz) navigator.vibrate?.(hold ? 35 : [25, 40, 25]);
    say([{ id: hold ? 'do-hold' : 'do-let', text: hold ? 'আস্তে শক্ত করুন' : 'এবার ছেড়ে দিন' }], {}, 'calm');
    const t = window.setTimeout(() => setPhase(hold ? 'let' : ''), s * 1000);
    return () => clearTimeout(t);
  }, [phase, step, buzz]);
  useEffect(() => () => setGuide(null), []);
  return (
    <div className="say breath" data-run={!!phase} data-phase={phase}>
      <h1 className={phase ? 'guide' : undefined} role="status">
        {phase === 'hold' ? 'আস্তে শক্ত করুন' : phase === 'let' ? 'এবার ছেড়ে দিন' : step.text}
      </h1>
      <p>{phase ? 'ব্যথা হলে থামুন।' : step.more}</p>
      <div className="row">
        <button
          className={phase ? 'btn glass' : 'btn'}
          onClick={() => {
            hush();
            setPhase(phase ? '' : 'hold');
          }}
        >
          {phase ? 'থামান' : 'একবার করুন'}
        </button>
      </div>
    </div>
  );
}
