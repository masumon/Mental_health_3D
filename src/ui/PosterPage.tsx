import { useState } from 'react';
import emergency from '../config/emergency.json';
import family from '../content/family.json';
import { SourceList } from './common';
import { Icon, Sign } from './icons';
import { Head, Listen } from './Listen';
import './poster.css';

const talk = emergency.helplines.filter((h) => h.door === 'talk');

/** One page for a wall in a school, a clinic or a union office. It names no illness. Printing it hides everything else. */
export function PosterPage() {
  const p = family.poster;
  const [now, setNow] = useState(-1);
  const lines = [p.title, ...p.steps.map((s) => s.text), p.danger].map((text, i) => ({ id: `ui-poster-${i}`, text }));
  return (
    <main className="page" tabIndex={-1}>
      <section className="poster" aria-labelledby="poster">
        <Head listen={<Listen lines={lines} onLine={setNow} />}>
          <h1 id="poster">{p.title}</h1>
        </Head>
        <ol>
          {p.steps.map((s, i) => (
            <li key={s.text} data-now={now === i + 1}>
              <Sign name={s.icon} />
              <b>{s.text}</b>
            </li>
          ))}
        </ol>
        <p className="last">{p.danger}</p>
        <p className="numbers">
          <span>
            <b>{emergency.emergency.number}</b> {emergency.emergency.name}
          </span>
          {talk.map((h) => (
            <span key={h.dial}>
              <b>{h.number}</b> {h.name}. {h.detail}
            </span>
          ))}
        </p>
        <small>
          নম্বর মিলিয়ে দেখা: {new Date(emergency.verified).toLocaleDateString('bn-BD', { dateStyle: 'long' })}। কোনো বিশেষজ্ঞ এখনো এই পাতা
          দেখে দেননি।
        </small>
      </section>
      {window.MindVoice ? (
        <p className="note">ছাপতে চাইলে এই পাতাটি কম্পিউটারে বা ফোনের ব্রাউজারে ওয়েবসাইট থেকে খুলুন।</p>
      ) : (
        <button className="btn" onClick={() => window.print()}>
          <Icon name="print" />
          ছাপুন
        </button>
      )}
      <p className="fine">দেয়ালে লাগানোর আগে একজন মানসিক স্বাস্থ্য পেশাজীবীকে দেখিয়ে নিন, আর নম্বরগুলো নিজে একবার মিলিয়ে নিন।</p>
      <details>
        <summary>সূত্র</summary>
        <SourceList
          ids={[
            ...family.asks.flatMap((a) => a.evidence),
            ...family.danger.evidence,
            emergency.emergency.evidence,
            ...talk.map((h) => h.evidence),
          ]}
        />
      </details>
    </main>
  );
}
