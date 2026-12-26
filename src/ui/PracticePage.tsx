import { useEffect, useState } from 'react';
import practice from '../content/practice.json';
import { hush, say, type Line } from '../narration/say';
import { setGuide } from '../world/guide';
import { Again } from './Again';
import { SourceList } from './common';
import { Head, Listen } from './Listen';
import { useSettings } from './settings';
import { live } from './spoken';
import { Dots, Moves } from './Steps';
import { steady } from './twice';
import { picture } from './ways';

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
  still: string;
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
      <nav aria-label={practice.title}>
        <ul className="ways">
          {[{ href: '#/calm', still: 'pc-breath-1', title: FLOWER }, ...SETS.map((s) => ({ ...s, href: `#/practice/${s.id}` }))].map(
            (s, i) => (
              <li key={s.href}>
                <a href={s.href} data-now={now === i + 1}>
                  <img src={picture(s.still)} alt="" />
                  <span>
                    <b>{s.title}</b>
                  </span>
                </a>
              </li>
            ),
          )}
        </ul>
      </nav>
      <div className="pairs">
        <a className="btn quiet" href="#/lesson/practice">
          গল্পে দেখুন, কোনটা কীভাবে
        </a>
        <a className="btn quiet" href="#/plan">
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
        <Squeeze key={step.id} step={step} lines={lines} />
      ) : (
        <div className="say" aria-live={live()}>
          {i === 0 && <p className="first">{practice.warn}</p>}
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
        <Dots i={i} n={set.steps.length} />
        {last ? (
          <>
            <a className="btn" href="#/">
              আজ এটুকুই
            </a>
            <div className="pair">
              <button className="btn bare" onClick={() => to(0)}>
                আবার শুরু
              </button>
              <a className="btn quiet" href="#/practice">
                আরেকটা চর্চা
              </a>
            </div>
          </>
        ) : (
          <Moves i={i} own={!!step.hold} to={to} />
        )}
        {last && <About ids={[...practice.evidence, ...set.steps.flatMap((s) => s.evidence)]} />}
      </div>
    </main>
  );
}

/** One round: the flower closes while the muscle is held and opens, more slowly, as it is let go. It never starts by itself. */
function Squeeze({ step, lines }: { step: Step; lines: Line[] }) {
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
      <Head mid listen={!phase && <Again lines={lines} />}>
        <h1 className={phase ? 'guide' : undefined} aria-live="polite">
          {phase === 'hold' ? 'আস্তে শক্ত করুন' : phase === 'let' ? 'এবার ছেড়ে দিন' : step.text}
        </h1>
      </Head>
      <p>{phase ? 'ব্যথা হলে থামুন।' : step.more}</p>
      <div className="row">
        <button
          className={phase ? 'btn quiet' : 'btn'}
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
