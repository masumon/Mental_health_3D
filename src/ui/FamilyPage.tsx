import { useEffect, useRef, useState } from 'react';
import family from '../content/family.json';
import { holdBack } from './back';
import { SourceList } from './common';
import { Icon, Pic } from './icons';
import { Head, Listen } from './Listen';
import { FEEL } from './pick';

const OFFERED = new Set(FEEL.filter((t) => t.group === 'mind' && !family.never.includes(t.id)).flatMap((t) => t.feels!));

/** Said aloud it is often too hard, so the phone says it. What is touched here lives only while the page is open. */
export function FamilyPage({ id }: { id?: string }) {
  const topic = FEEL.find((t) => t.id === id && !family.never.includes(t.id));
  // With no story chosen there are many: they stand in groups, so that someone who is struggling finds their own.
  const groups = topic
    ? [{ name: '', of: topic.feels! }]
    : family.groups.map((g) => ({ ...g, of: g.of.filter((w) => OFFERED.has(w)) })).filter((g) => g.of.length);
  const choices = groups.flatMap((g) => g.of);
  const [picked, setPicked] = useState<string[]>([]);
  const [show, setShow] = useState(false);
  const [now, setNow] = useState(-1);
  const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!show) return;
    window.scrollTo(0, 0);
    head.current?.focus();
    return holdBack(() => setShow(false));
  }, [show]);
  const toggle = (w: string) => setPicked((p) => (p.includes(w) ? p.filter((x) => x !== w) : [...p, w]));
  const evidence = [...family.asks.flatMap((a) => a.evidence), ...family.danger.evidence];

  if (!show)
    return (
      <main className="page" tabIndex={-1}>
        <Head
          listen={
            <Listen
              lines={[
                { id: 'ui-family-0', text: `${family.pick} স্পর্শ করে বাছুন। তারপর ফোনটা কাছের মানুষের হাতে দিন।` },
                ...choices.map((w, i) => ({ id: `ui-family-${topic?.id ?? 'any'}-${i + 1}`, text: `${w}।` })),
              ]}
              onLine={setNow}
            />
          }
        >
          <h1>{family.pick}</h1>
          <p className="lead line">স্পর্শ করে বাছুন। তারপর ফোনটা কাছের মানুষের হাতে দিন।</p>
        </Head>
        {groups.map((g) => (
          <section key={g.name} aria-label={g.name || family.pick}>
            {g.name && <h2>{g.name}</h2>}
            <div className="phrases">
              {g.of.map((w) => (
                <button key={w} aria-pressed={picked.includes(w)} data-now={now === choices.indexOf(w) + 1} onClick={() => toggle(w)}>
                  <Icon name={picked.includes(w) ? 'check' : 'plus'} />
                  {w}
                </button>
              ))}
            </div>
          </section>
        ))}
        <button className="btn big show-now" onClick={() => setShow(true)}>
          <Icon name="show" />
          এবার দেখান
        </button>
        <p className="note warn">{family.warn}</p>
        <p className="fine">যা বাছলেন, তা কোথাও রাখা বা পাঠানো হয় না।</p>
      </main>
    );
  const lines = [
    family.say,
    ...(picked.length ? [`${picked.join('। ')}।`] : []),
    family.real,
    ...family.asks.map((a) => a.text),
    family.danger.text,
  ].map((text, i) => ({ id: `ui-card-${i}`, text }));
  const first = picked.length ? 3 : 2;
  return (
    <main className="page showing" tabIndex={-1}>
      <Head listen={<Listen lines={lines} onLine={setNow} />}>
        <h1 ref={head} tabIndex={-1}>
          {family.say}
        </h1>
      </Head>
      {picked.length > 0 && (
        <ul className="mine" data-now={now === 1}>
          {picked.map((w) => (
            <li key={w}>“{w}”</li>
          ))}
        </ul>
      )}
      <p className="lead" data-now={now === first - 1}>
        {family.real}
      </p>
      <h2>{family.askTitle}</h2>
      <ul className="asks">
        {family.asks.map((a, i) => (
          <li key={a.text} data-now={now === first + i}>
            <Icon name={a.icon} />
            {a.text}
          </li>
        ))}
      </ul>
      <p className="note warn" data-now={now === first + family.asks.length}>
        <b>{family.danger.text}</b> <a href="#/help/alone">{family.danger.link}</a>
      </p>
      {topic && (
        <a className="btn quiet" href={`#/lesson/${topic.id}`}>
          <Pic name="together" />
          গল্পটা একসঙ্গে দেখুন
        </a>
      )}
      <button className="btn quiet" onClick={() => setShow(false)}>
        <Icon name="back" />
        বদলান
      </button>
      <p className="fine">{family.not} কোনো বিশেষজ্ঞ এখনো এই লেখা দেখে দেননি।</p>
      <details>
        <summary>সূত্র</summary>
        <SourceList ids={evidence} />
      </details>
    </main>
  );
}
