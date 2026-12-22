import { useEffect, useMemo, useState } from 'react';
import emergency from '../config/emergency.json';
import { hush, say } from '../narration/say';
import { ReviewNote, SourceList } from './common';
import { Icon } from './icons';
import { bn } from './settings';

type Door = 'danger' | 'talk' | 'doctor' | 'alone';
const E = emergency.emergency;
const helpline = (door: string) => emergency.helplines.filter((h) => h.door === door);
const SAY: Record<Door | 'all', string[]> = {
  all: ['কোন সাহায্যটা লাগবে?'],
  danger: ['এখনই বিপদ হলে ৯৯৯ নম্বরে ফোন করুন।', 'বুকে চাপ, তীব্র শ্বাসকষ্ট, বা কেউ জ্ঞান হারালে প্যানিক ধরে নিয়ে অপেক্ষা করবেন না।'],
  talk: ['কথা বললে বোঝা একটু হালকা লাগতে পারে।', 'কাছের একজনকেও বলতে পারেন।'],
  doctor: ['মনের কষ্টেও ডাক্তার দেখানো যায়।', 'কাছের সরকারি হাসপাতাল দিয়ে শুরু করতে পারেন। একা যেতে না চাইলে কাউকে সঙ্গে নিন।'],
  alone: ['আপনি একা নন।', 'এই কষ্টটা এখনই কাউকে বলুন।', 'কাছের একজনকে ডাকুন, পাশে থাকতে বলুন।'],
};
/** Kaan Pete Roi answers from 3 pm to 3 am, Dhaka time. */
export function talkOpen(now = new Date()) { const h = (now.getUTCHours() + 6) % 24; return h >= 15 || h < 3; }

const Call = ({ name, number, dial, detail, note, main, open }: { name: string; number: string; dial: string; detail: string; note?: string; main?: boolean; open?: boolean }) => (
  <li>
    <a className={main ? 'call-card main' : 'call-card'} href={`tel:${dial}`}><Icon name="phone" /><span><b>{number}</b><span>{name}</span></span></a>
    <p>{detail}{open !== undefined && <b className="open"> {open ? 'এখন খোলা।' : 'এখন বন্ধ, বেলা ৩টায় খুলবে।'}</b>}{note && <small>{note}</small>}</p>
  </li>
);

/** Three doors first, then one thing behind each. Every number was read on its owner's own page on the date shown. */
export function HelpPage({ door }: { door?: string }) {
  const at = (['danger', 'talk', 'doctor', 'alone'] as const).find((d) => d === door);
  const [line, setLine] = useState(-1);
  const lines = SAY[at ?? 'all'];
  useEffect(() => { setLine(-1); say(lines.map((text, i) => ({ id: `help-${at ?? 'all'}-${i + 1}`, text })), { line: setLine, done: () => setLine(-1) }); return hush; }, [at]);
  const ids = useMemo(() => [...emergency.dangerSigns.evidence, E.evidence, ...emergency.helplines.map((h) => h.evidence), ...emergency.places.map((p) => p.evidence)], []);

  if (!at) return (
    <main className="help" tabIndex={-1}>
      <h1>কোন সাহায্যটা লাগবে?</h1>
      <nav className="doors" aria-label="সাহায্যের তিন দরজা">
        <a href="#/help/danger"><Icon name="emergency" /><b>এখনই বিপদ</b></a>
        <a href="#/help/talk"><Icon name="talk" /><b>কারও সঙ্গে কথা বলতে চাই</b></a>
        <a href="#/help/doctor"><Icon name="doctor" /><b>ডাক্তার দেখাতে চাই</b></a>
      </nav>
      <a className="btn glass" href="#/help/alone">আর বাঁচতে ইচ্ছে করছে না</a>
    </main>
  );
  return (
    <main className="help" tabIndex={-1} data-door={at}>
      <h1>{at === 'danger' ? 'এখনই ফোন করুন' : at === 'talk' ? 'কথা বলুন' : at === 'doctor' ? 'ডাক্তার দেখান' : lines[0]}</h1>
      {at === 'alone' && <p className="lead">{lines.slice(1).map((t, i) => <span key={t} data-now={line === i + 1}>{t}</span>)}</p>}
      <ul className="calls">
        {(at === 'danger' || at === 'alone') && <Call {...E} main />}
        {at === 'danger' && helpline('danger').map((h) => <Call key={h.dial} {...h} />)}
        {(at === 'talk' || at === 'alone') && helpline('talk').map((h) => <Call key={h.dial} {...h} open={talkOpen()} main={at === 'talk'} />)}
        {at === 'doctor' && helpline('doctor').map((h) => <Call key={h.dial} {...h} main />)}
        {at === 'doctor' && emergency.places.map((p) => <li key={p.name} className="spot"><Icon name="doctor" /><p><b>{p.name}</b><span>{p.detail}</span></p></li>)}
        {at === 'alone' && <li className="spot"><Icon name="doctor" /><p><b>কাছের হাসপাতাল</b><span>জরুরি বিভাগে যান। কাউকে সঙ্গে নিন।</span></p></li>}
      </ul>
      {at === 'danger' && <details open><summary>কোনগুলো বিপদচিহ্ন</summary><ul>{emergency.dangerSigns.items.map((s) => <li key={s}>{s}</li>)}</ul><p>নিজে গাড়ি চালিয়ে যাবেন না।</p></details>}
      {at === 'doctor' && <details><summary>ডাক্তারকে কী বলবেন</summary><ul><li>কবে থেকে, কতবার এমন হয়</li><li>তখন শরীরে ও মনে কী হয়</li><li>কী ওষুধ খান, ঘুম কেমন হয়</li></ul></details>}
      {at === 'talk' && <a className="btn glass" href="#/help/alone">আর বাঁচতে ইচ্ছে করছে না</a>}
      <details className="tiny"><summary>নম্বরগুলো কোথা থেকে</summary>
        <p>প্রতিটি নম্বর {bn(emergency.verified.split('-').reverse().join('-'))} তারিখে মূল পাতায় মিলিয়ে দেখা হয়েছে। এই app কাউকে খবর পাঠায় না।</p>
        <SourceList ids={ids} /><ReviewNote />
      </details>
    </main>
  );
}
