import { useState } from 'react';
import { ReviewNote, Sheet } from './common';
import { Credit } from './Foot';
import { Icon, Pic } from './icons';
import { Danger } from './Places';
import { Head, Listen } from './Listen';
import { getPlace } from './place';
import { seeWelcomeAgain } from './seen';
import { WAYS, picture, type Way } from './ways';

const LINES = [
  'এখানে কোনো তাড়া নেই।',
  'এখন অস্থির লাগলে সবচেয়ে বড় বোতামটি স্পর্শ করুন। আস্তে শ্বাস নেব, পাশে একটা নরম কণ্ঠ থাকবে।',
  'শরীরে কী হচ্ছে, তা ঘুরিয়ে আর স্পর্শ করে দেখতে পারেন।',
  'আমার মতো কেউ, এই বোতামে গল্প আছে। রোগের নাম জানতে হবে না।',
  'কাছের কাউকে বুঝতে চাইলে, পাশের মানুষের জন্য বোতামটি স্পর্শ করুন।',
  'খুব বিপদ মনে হলে ওপরের ডান কোণে সাহায্য আছে।',
].map((text, i) => ({ id: `ui-home-${i + 1}`, text }));

const DOORS = [
  { href: '#/body', still: 'what-1', title: 'শরীরে কী হচ্ছে', line: 'ঘুরিয়ে, স্পর্শ করে দেখুন' },
  { href: '#/topics', still: 'in-onset-2', title: 'আমার মতো কেউ', line: 'ভেতর থেকে দেখা' },
  { href: '#/near', still: 'in-companion-4', title: 'পাশের মানুষের জন্য', line: 'তাকে বুঝতে চাই' },
];

/** What waits below: three pictures, each opening its own sheet. */
const MORE = [
  { id: 'today', still: 'pc-breath-1', name: 'আজকের জন্য', title: 'আজকের জন্য' },
  { id: 'look', still: 'heart-1', name: 'দেখুন', title: 'দেখুন ও জানুন' },
  { id: 'show', still: 'oa-record-1', name: 'দেখান', title: 'দেখান ও জানান' },
] as const;

/**
 * Whoever feels worst comes first and never has to scroll. Then three ways in that need no name: the body,
 * somebody like me, somebody beside me. Everything else waits below, in three.
 */
export function Home() {
  const [now, setNow] = useState(-1);
  const [open, setOpen] = useState<(typeof MORE)[number] | null>(null);
  const place = getPlace();
  return (
    <main className="home" tabIndex={-1}>
      <section className="arrive">
        <div className="say">
          <Head mid listen={<Listen lines={LINES} onLine={setNow} />}>
            <h1>এখানে কোনো তাড়া নেই</h1>
          </Head>
          <p>যেটা দরকার, স্পর্শ করুন।</p>
        </div>
        <div className="acts start">
          <a className="btn big first" href="#/calm" data-now={now === 1}>
            <Pic name="lily" />
            <span>
              <b>এখনই শান্ত হতে চাই</b>
              <i>আস্তে শ্বাস, নরম কণ্ঠ</i>
            </span>
          </a>
          <div className="trio">
            {DOORS.map((d, i) => (
              <a key={d.href} className="door" href={d.href} data-now={now === i + 2}>
                <img src={picture(d.still)} alt="" />
                <span>
                  <b>{d.title}</b>
                  <i>{d.line}</i>
                </span>
              </a>
            ))}
          </div>
          {place && (
            <a className="btn bare wide" href={`#/lesson/${place.lesson}/${place.scene}`}>
              <Icon name="play" fill /> আগের গল্পটা চালিয়ে যান
            </a>
          )}
          <Danger now={now === 5} />
        </div>
      </section>
      <div className="below">
        <div className="page">
          <section aria-labelledby="home-more">
            <h2 id="home-more">আরও</h2>
            <div className="trio">
              {MORE.map((m) => (
                <button key={m.id} className="door" aria-haspopup="dialog" onClick={() => setOpen(m)}>
                  <img src={picture(m.still)} alt="" loading="lazy" />
                  <span>
                    <b>{m.name}</b>
                  </span>
                </button>
              ))}
            </div>
          </section>
          <ReviewNote />
          <footer className="foot">
            <Credit />
          </footer>
        </div>
      </div>
      {open && (
        <Sheet title={open.title} onClose={() => setOpen(null)}>
          {open.id === 'today' && <Today />}
          <Pictures of={WAYS[open.id]} />
          {open.id === 'today' && (
            <a className="btn quiet wide" href="#/plan">
              আমার নিজের নোট
            </a>
          )}
          {open.id === 'look' && (
            <a className="btn quiet wide" href="#/adults">
              বড়দের কথা
            </a>
          )}
          {open.id === 'show' && (
            <p className="pairs">
              <a className="btn quiet" href="#/poster">
                দেয়ালে লাগানোর পাতা
              </a>
              <a className="btn quiet" href="#/sources">
                সূত্র ও প্রমাণ
              </a>
              <a className="btn quiet" href="#/about">
                পরিচিতি ও লাইসেন্স
              </a>
              <button className="btn quiet" onClick={seeWelcomeAgain}>
                শুরুর তিনটা কথা আবার
              </button>
            </p>
          )}
        </Sheet>
      )}
    </main>
  );
}

const Pictures = ({ of }: { of: Way[] }) => (
  <ul className="ways">
    {of.map((w) => (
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
);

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
      ['#/feel', 'কেমন লাগছে, দেখুন'],
    ],
  },
  {
    id: 'low',
    name: 'ভালো না',
    say: 'বলতে পেরেছেন, এটাই যথেষ্ট। আপনাকে একা সামলাতে হবে না।',
    to: [
      ['#/calm', 'একটু শান্ত হই'],
      ['#/help/talk', 'কারও সঙ্গে কথা বলুন'],
      ['#/help/alone', 'আর বাঁচতে ইচ্ছে করছে না'],
    ],
  },
] as const;

/** A greeting, not a measurement: no score, no history, nothing kept. The answer only opens a door. */
function Today() {
  const [id, setId] = useState<string | null>(null);
  const face = FACES.find((f) => f.id === id);
  return (
    <div className="today">
      <h3 id="today">আজ কেমন আছেন?</h3>
      <div className="faces" role="group" aria-labelledby="today">
        {FACES.map((f) => (
          <button key={f.id} aria-pressed={f.id === id} onClick={() => setId(f.id === id ? null : f.id)}>
            <Pic name={f.id} />
            {f.name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {face && (
          <>
            <p>{face.say}</p>
            <p className="pairs">
              {face.to.map(([href, name]) => (
                <a key={href} className="btn quiet" href={href}>
                  {name}
                </a>
              ))}
            </p>
          </>
        )}
      </div>
      <p className="fine">যা স্পর্শ করলেন, তা কোথাও রাখা হয় না।</p>
    </div>
  );
}
