import { useState } from 'react';
import { ReviewNote } from './common';
import { Foot } from './Foot';
import { Icon } from './icons';
import { Listen } from './Listen';
import { getPlace } from './place';
import { WAYS, picture } from './ways';

const LINES = [
  'এখানে কোনো তাড়া নেই।',
  'এখন অস্থির লাগলে সবচেয়ে বড় বোতামটি ছুঁন। আস্তে শ্বাস নেব, পাশে একটা নরম কণ্ঠ থাকবে।',
  'কোথায় কষ্ট, তা শরীরের ছবিতে ছুঁয়ে দেখাতে পারেন।',
  'কেমন লাগছে, তা ছবি দেখে বেছে নিতে পারেন। রোগের নাম জানতে হবে না।',
  'কাছের কাউকে বুঝতে চাইলে, আমি পাশে আছি, এই বোতামটি ছুঁন।',
  'খুব বিপদ মনে হলে ওপরের ডান কোণে সাহায্য আছে।',
].map((text, i) => ({ id: `ui-home-${i + 1}`, text }));

/**
 * Whoever feels worst comes first and never has to scroll. Then the two ways in without any name:
 * a place on the body, or a feeling. Then whoever stands beside someone.
 */
export function Home() {
  const [now, setNow] = useState(-1);
  const place = getPlace();
  return (
    <main className="home" tabIndex={-1}>
      <section className="arrive">
        <div className="say">
          <h1>এখানে কোনো তাড়া নেই</h1>
          <Listen lines={LINES} onLine={setNow} />
        </div>
        <div className="acts">
          <a className="btn big first" href="#/calm" data-now={now === 1}>
            <Icon name="leaf" />
            <span>
              <b>এখন অস্থির লাগছে</b>
              <i>আস্তে শ্বাস, নরম কণ্ঠ</i>
            </span>
          </a>
          <a className="tile pic" href="#/body" data-now={now === 2}>
            <img src={picture('what-1')} alt="" />
            <span>
              <b>কোথায় কষ্ট?</b>
              <i>শরীরে ছুঁয়ে দেখান</i>
            </span>
          </a>
          <a className="tile pic" href="#/feel" data-now={now === 3}>
            <img src={picture('te-knot-4')} alt="" />
            <span>
              <b>কেমন লাগছে?</b>
              <i>ছবি দেখে বাছুন</i>
            </span>
          </a>
          <a className="tile" href="#/near" data-now={now === 4}>
            <Icon name="together" />
            <span>
              <b>আমি পাশে আছি</b>
              <i>কাছের কাউকে বুঝতে চাই</i>
            </span>
          </a>
          {place && (
            <a className="btn glass wide" href={`#/lesson/${place.lesson}/${place.scene}`}>
              <Icon name="play" fill /> যেখানে থেমেছিলেন
            </a>
          )}
          <a className="urgent wide" href="#/help/danger" data-now={now === 5}>
            <Icon name="emergency" />
            বুকে ব্যথা, এক পাশ অবশ বা জ্ঞান হারালে
          </a>
        </div>
      </section>
      <div className="below">
        <div className="page">
          <Today />
          <h2>চাইলে ঘুরে দেখুন</h2>
          <ul className="ways">
            {WAYS.map((w) => (
              <li key={w.href}>
                <a href={w.href}>
                  <img src={picture(w.still)} alt="" loading="lazy" />
                  <span>
                    <b>{w.title}</b>
                    <i>{w.line}</i>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <ReviewNote />
          <Foot />
        </div>
      </div>
    </main>
  );
}

const FACES = [
  {
    id: 'well',
    name: 'ভালো',
    say: 'শুনে ভালো লাগল। কেউ কষ্টে থাকলে তাকে বুঝতে চাইলে এগুলো দেখতে পারেন।',
    to: [
      ['#/near', 'কাউকে বুঝতে চাই'],
      ['#/topics', 'সব বিষয়'],
    ],
  },
  {
    id: 'soso',
    name: 'মাঝামাঝি',
    say: 'এমন দিনও থাকে। একটু জিরিয়ে নিতে পারেন, বা দেখতে পারেন কী হচ্ছে।',
    to: [
      ['#/calm', 'একটু শান্ত হই'],
      ['#/feel', 'কেমন লাগছে, দেখি'],
    ],
  },
  {
    id: 'low',
    name: 'ভালো না',
    say: 'বলতে পেরেছেন, এটাই যথেষ্ট। আপনাকে একা সামলাতে হবে না।',
    to: [
      ['#/calm', 'একটু শান্ত হই'],
      ['#/help/talk', 'কারও সঙ্গে কথা বলি'],
      ['#/help/alone', 'আর বাঁচতে ইচ্ছে করছে না'],
    ],
  },
] as const;

/** A greeting, not a measurement: no score, no history, nothing kept. The answer only opens a door. */
function Today() {
  const [id, setId] = useState<string | null>(null);
  const face = FACES.find((f) => f.id === id);
  return (
    <section className="today" aria-labelledby="today">
      <h2 id="today">আজ কেমন আছেন?</h2>
      <div className="faces" role="group" aria-labelledby="today">
        {FACES.map((f) => (
          <button key={f.id} aria-pressed={f.id === id} onClick={() => setId(f.id === id ? null : f.id)}>
            <Icon name={f.id} />
            {f.name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {face && (
          <>
            <p>{face.say}</p>
            <p className="row">
              {face.to.map(([href, name]) => (
                <a key={href} className="btn quiet" href={href}>
                  {name}
                </a>
              ))}
            </p>
          </>
        )}
      </div>
      <p className="fine">যা ছুঁলেন, তা কোথাও রাখা হয় না।</p>
    </section>
  );
}
