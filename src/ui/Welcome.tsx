import { useEffect, useRef, useState } from 'react';
import { hush, say } from '../narration/say';
import { Choice } from './common';
import { Icon, Pic } from './icons';
import { Head, Listen } from './Listen';
import { markSeen } from './seen';
import { updateSettings, useSettings } from './settings';

const STEPS = [
  ['এখানে কোনো তাড়া নেই।', 'কিছু ভুল হবে না। যখন খুশি থামা যায়।'],
  ['কীভাবে দেখতে আরাম লাগে?', 'বড় ও সহজ বাছলে লেখা আর বোতাম বড় হয়, আর পাতাগুলো নিজেই পড়ে শোনায়।'],
  [
    'এটা শুধু আপনার জন্য।',
    'কেউ কাছে এলে ওপরের ক্যালেন্ডার চিহ্ন স্পর্শ করুন। পাতাটা সাধারণ ক্যালেন্ডার হয়ে যাবে।',
    'ফিরতে চাইলে আজকের তারিখে পরপর দুবার স্পর্শ করুন।',
    'কী দেখলেন, তা এই ফোন থেকে কোথাও যায় না। কোনো অ্যাকাউন্টও লাগে না।',
  ],
];

/** The first page waits in silence. Whoever cannot read touches "listen", and hears which button is which. */
const FIRST = [
  ...STEPS[0]!,
  'এখন অস্থির লাগলে এই বোতামটি স্পর্শ করুন।',
  'গল্প কণ্ঠসহ দেখতে চাইলে এটি।',
  'চুপচাপ দেখতে চাইলে এটি। তখন কথাগুলো লেখা থাকে।',
].map((text, i) => ({ id: `ui-welcome-1-${i + 1}`, text }));

/**
 * The first time only, three short steps, each of which can be passed over.
 * Whether there is sound is asked before there is any, because others may be in the room.
 */
export function Welcome({ onDone }: { onDone: () => void }) {
  const [at, setAt] = useState(0);
  const { easy, muted } = useSettings();
  const [now, setNow] = useState(-1);
  const head = useRef<HTMLHeadingElement>(null);
  const leave = () => {
    markSeen();
    hush();
    onDone();
  };
  useEffect(() => {
    if (!at) return;
    head.current?.focus();
    say(
      STEPS[at]!.map((text, i) => ({ id: `ui-welcome-${at + 1}-${i + 1}`, text })),
      { line: setNow, done: () => setNow(-1) },
      'calm',
    );
    return () => {
      hush();
      setNow(-1);
    };
  }, [at, muted]);
  const start = (quiet: boolean) => {
    updateSettings({ muted: quiet, sound: !quiet });
    setAt(1);
  };
  return (
    <main className="home welcome" tabIndex={-1}>
      <section className="arrive">
        <div className="say">
          <Head mid listen={at === 0 && <Listen lines={FIRST} onLine={setNow} />}>
            <h1 ref={head} tabIndex={-1}>
              {STEPS[at]![0]!.replace(/।$/, '')}
            </h1>
          </Head>
          {at < 2 && <p>{STEPS[at]![1]}</p>}
        </div>
        {at === 0 && (
          <div className="acts">
            <a className="btn big first" href="#/calm" data-now={now === 2} onClick={leave}>
              <Pic name="lily" />
              <span>
                <b>এখন অস্থির লাগছে</b>
              </span>
            </a>
            <button className="tile" data-now={now === 3} onClick={() => start(false)}>
              <Icon name="volume" />
              <span>
                <b>কণ্ঠসহ দেখুন</b>
              </span>
            </button>
            <button className="tile" data-now={now === 4} onClick={() => start(true)}>
              <Icon name="mute" />
              <span>
                <b>চুপচাপ দেখুন</b>
              </span>
            </button>
            <button className="btn quiet wide" onClick={leave}>
              <Icon name="next" /> বাদ দিই
            </button>
          </div>
        )}
        {at === 1 && (
          <div className="acts">
            <button className="tile" aria-pressed={!easy} onClick={() => updateSettings({ easy: false })}>
              <span className="small" aria-hidden="true">
                অ
              </span>
              <span>
                <b>সাধারণ</b>
              </span>
            </button>
            <button className="tile" aria-pressed={easy} data-now={now === 1} onClick={() => updateSettings({ easy: true })}>
              <span className="large" aria-hidden="true">
                অ
              </span>
              <span>
                <b>বড় ও সহজ</b>
              </span>
            </button>
            <div className="wide card">
              <Choice
                name="world"
                legend="কোন আলো ভালো লাগে?"
                options={[
                  { value: 'auto', label: 'সময়ের সঙ্গে' },
                  { value: 'dawn', label: 'ভোর' },
                  { value: 'dusk', label: 'গোধূলি' },
                  { value: 'night', label: 'রাত' },
                ]}
              />
            </div>
            <button className="btn big wide" onClick={() => setAt(2)}>
              এটাই ভালো
            </button>
            <button className="btn quiet wide" onClick={leave}>
              <Icon name="next" /> বাদ দিই
            </button>
          </div>
        )}
        {at === 2 && (
          <div className="acts">
            <ul className="card wide plain">
              <li>
                <Pic name="calendar" />
                <span>{STEPS[2]![1]}</span>
              </li>
              <li>
                <Icon name="replay" />
                <span>{STEPS[2]![2]}</span>
              </li>
              <li>
                <Icon name="eye" />
                <span>
                  {STEPS[2]![3]}
                  {!window.MindVoice && ' তবে ব্রাউজারের নিজের ইতিহাস থেকে যায়, সেটা ব্রাউজারে মুছতে হয়।'}
                </span>
              </li>
            </ul>
            <button className="btn big wide" onClick={leave}>
              এবার দেখুন
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
