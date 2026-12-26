import { talkOpen } from './dates';
import { useEffect, useMemo, useState } from 'react';
import emergency from '../config/emergency.json';
import help from '../content/help.json';
import { hush, say } from '../narration/say';
import { Again } from './Again';
import { Head } from './Listen';
import { SourceList } from './common';
import { Icon, Pic } from './icons';
import { Danger } from './Places';
import { bn } from './settings';
import { picture } from './ways';

const E = emergency.emergency;
const helpline = (door: string) => emergency.helplines.filter((h) => h.door === door);
const DOORS = help.doors;

const Call = ({
  name,
  number,
  dial,
  detail,
  note,
  main,
  open,
  now,
}: {
  now?: boolean;
  name: string;
  number: string;
  dial: string;
  detail: string;
  note?: string;
  main?: boolean;
  open?: boolean;
}) => (
  <li data-now={now}>
    <a className={main ? 'call-card main' : 'call-card'} href={`tel:${dial}`}>
      {main ? <Icon name="phone" /> : <Pic name="phone" />}
      <span>
        <b>{number}</b>
        <span>{name}</span>
      </span>
    </a>
    <p>
      {detail}
      {open !== undefined && <b className="open"> {open ? 'এখন খোলা।' : 'এখন বন্ধ, বেলা ৩টায় খুলবে।'}</b>}
      {note && <small>{note}</small>}
    </p>
  </li>
);

/** Danger first and in its own colour; the others are the picture cards of every page. */
const ASKS = [
  { href: '#/help/danger', still: '', text: 'এখনই বিপদ' },
  { href: '#/help/alone', still: 'fm-crying-5', text: DOORS.alone.ask },
  { href: '#/help/talk', still: 'fv-who-3', text: 'কারও সঙ্গে কথা বলতে চাই' },
  { href: '#/help/doctor', still: 'fv-doctor-2', text: 'ডাক্তার দেখাতে চাই' },
  { href: '#/family', still: 'oa-record-1', text: 'কাছের মানুষকে দেখাতে চাই' },
];

/** Five doors first, then one thing behind each. Every number was read on its owner's own page on the date shown. */
export function HelpPage({ door }: { door?: string }) {
  const at = (['danger', 'talk', 'doctor', 'alone'] as const).find((d) => d === door);
  const [line, setLine] = useState(-1);
  const texts = at ? DOORS[at].lines : [help.ask.text, ...ASKS.map((a) => a.text)];
  const own = at === 'talk' || at === 'doctor' ? helpline(at) : [];
  // Whoever cannot read hears which number is which, and sees it lit while it is named.
  const lines = [
    ...texts.map((text, i) => ({ id: `help-${at ?? 'all'}-${i + 1}`, text })),
    ...own.map((h) => ({ id: `ui-help-${h.dial}`, text: `${h.name}। ${h.detail}` })),
  ];
  const lit = (dial: string) => line >= 0 && lines[line]?.id === `ui-help-${dial}`;
  useEffect(() => {
    setLine(-1);
    say(lines, { line: setLine, done: () => setLine(-1) }, 'calm');
    return hush;
  }, [at]);
  const ids = useMemo(
    () => [
      ...emergency.dangerSigns.evidence,
      E.evidence,
      ...emergency.helplines.map((h) => h.evidence),
      ...emergency.places.flatMap((p) => p.evidence),
      ...DOORS.alone.evidence,
    ],
    [],
  );

  if (!at)
    return (
      <main className="help" tabIndex={-1}>
        <Head mid listen={<Again lines={lines} onLine={setLine} />}>
          <h1>{help.ask.text}</h1>
        </Head>
        <nav className="doors" aria-label="কোন সাহায্য">
          <Danger to={ASKS[0]!.href} title={ASKS[0]!.text} text="" now={line === 1} />
          <ul className="ways">
            {ASKS.slice(1).map((a, i) => (
              <li key={a.href}>
                <a href={a.href} data-now={line === i + 2}>
                  <img src={picture(a.still)} alt="" />
                  <span>
                    <b>{a.text}</b>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </main>
    );
  return (
    <main className="help" tabIndex={-1} data-door={at}>
      <Head mid listen={<Again lines={lines} onLine={setLine} />}>
        <h1>{DOORS[at].title}</h1>
      </Head>
      <ul className="calls">
        {(at === 'danger' || at === 'alone') && <Call {...E} main />}
        {at === 'alone' && (
          <li className="lead">
            {texts.slice(1).map((t, i) => (
              <span key={t} data-now={line === i + 1}>
                {t}
              </span>
            ))}
          </li>
        )}
        {at === 'danger' && helpline('danger').map((h) => <Call key={h.dial} {...h} />)}
        {(at === 'talk' || at === 'alone') &&
          helpline('talk').map((h) => <Call key={h.dial} {...h} open={talkOpen()} now={lit(h.dial)} main={at === 'talk'} />)}
        {at === 'doctor' && helpline('doctor').map((h) => <Call key={h.dial} {...h} now={lit(h.dial)} main />)}
        {at === 'doctor' &&
          emergency.places.map((p) => (
            <li key={p.name} className="spot">
              <Pic name="doctor" />
              <p>
                <b>{p.name}</b>
                <span>{p.detail}</span>
              </p>
            </li>
          ))}
        {at === 'alone' &&
          helpline('danger')
            .filter((h) => h.dial === '1098')
            .map((h) => <Call key={h.dial} {...h} detail={DOORS.alone.child} />)}
        {at === 'alone' && (
          <li className="spot">
            <Pic name="doctor" />
            <p>
              <b>{DOORS.alone.place.name}</b>
              <span>{DOORS.alone.place.detail}</span>
            </p>
          </li>
        )}
      </ul>
      {at === 'danger' && (
        <details open>
          <summary>{DOORS.danger.list.title}</summary>
          <ul>
            {emergency.dangerSigns.items.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p>{DOORS.danger.list.end}</p>
        </details>
      )}
      {at === 'alone' && (
        <details>
          <summary>{DOORS.alone.list.title}</summary>
          <ul>
            {DOORS.alone.list.items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </details>
      )}
      {at === 'doctor' && (
        <details>
          <summary>{DOORS.doctor.list.title}</summary>
          <ul>
            {DOORS.doctor.list.items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </details>
      )}
      {at === 'danger' && (
        <a className="btn quiet" href="#/lesson/first-minutes">
          পাশের মানুষ কী করবেন, দেখুন
        </a>
      )}
      {at === 'doctor' && (
        <a className="btn quiet" href="#/lesson/first-visit">
          প্রথম দিন কী হয়, দেখুন
        </a>
      )}
      {at === 'talk' && (
        <a className="btn quiet" href="#/help/alone">
          {DOORS.alone.ask}
        </a>
      )}
      <details className="tiny">
        <summary>নম্বরগুলোর সূত্র</summary>
        <p>
          প্রতিটি নম্বর {bn(emergency.verified.split('-').reverse().join('-'))} তারিখে মূল পাতায় মিলিয়ে দেখা হয়েছে। এই অ্যাপ কাউকে খবর পাঠায় না।
        </p>
        <SourceList ids={ids} />
      </details>
    </main>
  );
}
