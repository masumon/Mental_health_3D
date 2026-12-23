import { talkOpen } from './dates';
import { useEffect, useMemo, useState } from 'react';
import emergency from '../config/emergency.json';
import help from '../content/help.json';
import { hush, say } from '../narration/say';
import { SourceList } from './common';
import { Icon } from './icons';
import { bn } from './settings';

const E = emergency.emergency;
const helpline = (door: string) => emergency.helplines.filter((h) => h.door === door);
const DOORS = help.doors;

const Call = ({ name, number, dial, detail, note, main, open }: { name: string; number: string; dial: string; detail: string; note?: string; main?: boolean; open?: boolean }) => (
  <li>
    <a className={main ? 'call-card main' : 'call-card'} href={`tel:${dial}`}><Icon name="phone" /><span><b>{number}</b><span>{name}</span></span></a>
    <p>{detail}{open !== undefined && <b className="open"> {open ? 'এখন খোলা।' : 'এখন বন্ধ, বেলা ৩টায় খুলবে।'}</b>}{note && <small>{note}</small>}</p>
  </li>
);

/** Five doors first, then one thing behind each. Every number was read on its owner's own page on the date shown. */
export function HelpPage({ door }: { door?: string }) {
  const at = (['danger', 'talk', 'doctor', 'alone'] as const).find((d) => d === door);
  const [line, setLine] = useState(-1);
  const lines = at ? DOORS[at].lines : [help.ask.text];
  useEffect(() => { setLine(-1); say(lines.map((text, i) => ({ id: `help-${at ?? 'all'}-${i + 1}`, text })), { line: setLine, done: () => setLine(-1) }, 'calm'); return hush; }, [at]);
  const ids = useMemo(() => [...emergency.dangerSigns.evidence, E.evidence, ...emergency.helplines.map((h) => h.evidence), ...emergency.places.flatMap((p) => p.evidence), ...DOORS.alone.evidence], []);

  if (!at) return (
    <main className="help" tabIndex={-1}>
      <h1>{help.ask.text}</h1>
      <nav className="doors" aria-label="কোন সাহায্য">
        <a href="#/help/danger"><Icon name="emergency" /><b>এখনই বিপদ</b></a>
        <a href="#/help/alone"><Icon name="together" /><b>{DOORS.alone.ask}</b></a>
        <a href="#/help/talk"><Icon name="talk" /><b>কারও সঙ্গে কথা বলতে চাই</b></a>
        <a href="#/help/doctor"><Icon name="doctor" /><b>ডাক্তার দেখাতে চাই</b></a>
        <a href="#/family"><Icon name="show" /><b>কাছের মানুষকে দেখাতে চাই</b></a>
      </nav>
    </main>
  );
  return (
    <main className="help" tabIndex={-1} data-door={at}>
      <h1>{DOORS[at].title}</h1>
      {at === 'alone' && <p className="lead">{lines.slice(1).map((t, i) => <span key={t} data-now={line === i + 1}>{t}</span>)}</p>}
      <ul className="calls">
        {(at === 'danger' || at === 'alone') && <Call {...E} main />}
        {at === 'danger' && helpline('danger').map((h) => <Call key={h.dial} {...h} />)}
        {(at === 'talk' || at === 'alone') && helpline('talk').map((h) => <Call key={h.dial} {...h} open={talkOpen()} main={at === 'talk'} />)}
        {at === 'doctor' && helpline('doctor').map((h) => <Call key={h.dial} {...h} main />)}
        {at === 'doctor' && emergency.places.map((p) => <li key={p.name} className="spot"><Icon name="doctor" /><p><b>{p.name}</b><span>{p.detail}</span></p></li>)}
        {at === 'alone' && helpline('danger').filter((h) => h.dial === '1098').map((h) => <Call key={h.dial} {...h} detail={DOORS.alone.child} />)}
        {at === 'alone' && <li className="spot"><Icon name="doctor" /><p><b>{DOORS.alone.place.name}</b><span>{DOORS.alone.place.detail}</span></p></li>}
      </ul>
      {at === 'danger' && <details open><summary>{DOORS.danger.list.title}</summary><ul>{emergency.dangerSigns.items.map((s) => <li key={s}>{s}</li>)}</ul><p>{DOORS.danger.list.end}</p></details>}
      {at === 'alone' && <details><summary>{DOORS.alone.list.title}</summary><ul>{DOORS.alone.list.items.map((t) => <li key={t}>{t}</li>)}</ul></details>}
      {at === 'doctor' && <details><summary>{DOORS.doctor.list.title}</summary><ul>{DOORS.doctor.list.items.map((t) => <li key={t}>{t}</li>)}</ul></details>}
      {at === 'danger' && <a className="btn glass" href="#/lesson/first-minutes">পাশের মানুষ কী করবেন, দেখি</a>}
      {at === 'doctor' && <a className="btn glass" href="#/lesson/first-visit">প্রথম দিন কী হয়, দেখি</a>}
      {at === 'talk' && <a className="btn glass" href="#/help/alone">{DOORS.alone.ask}</a>}
      <details className="tiny"><summary>নম্বরগুলো কোথা থেকে</summary>
        <p>প্রতিটি নম্বর {bn(emergency.verified.split('-').reverse().join('-'))} তারিখে মূল পাতায় মিলিয়ে দেখা হয়েছে। এই অ্যাপ কাউকে খবর পাঠায় না।</p>
        <SourceList ids={ids} />
      </details>
    </main>
  );
}
