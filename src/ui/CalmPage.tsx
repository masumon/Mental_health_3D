import { useEffect, useState } from 'react';
import { SourceList } from './common';
import { bn } from './settings';

const SENSES = [
  { n: 5, text: 'পাঁচটি জিনিস দেখুন', more: 'রং, আকার বা আলো খেয়াল করুন।' },
  { n: 4, text: 'চারটি জিনিস ছুঁয়ে দেখুন', more: 'কাপড়, চেয়ার, দেয়াল বা নিজের হাত।' },
  { n: 3, text: 'তিনটি শব্দ শুনুন', more: 'কাছের আর দূরের শব্দ আলাদা করুন।' },
  { n: 2, text: 'দুটি গন্ধ খেয়াল করুন', more: 'কিছু না পেলে পছন্দের দুটি গন্ধ মনে করুন।' },
  { n: 1, text: 'একটি স্বাদ খেয়াল করুন', more: 'এক চুমুক পানি খেতে পারেন।' },
];

export function CalmPage() {
  const [run, setRun] = useState(false);
  const [sec, setSec] = useState(0);
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!run) return;
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [run]);
  const phase = Math.floor(sec / 4) % 2 === 0 ? 'in' : 'out';
  const s = SENSES[step]!;
  return (
    <main className="page" tabIndex={-1}>
      <h1>শ্বাস ও গ্রাউন্ডিং</h1>
      <div className="note warn"><p>বুকে চাপ বা ছড়িয়ে পড়া ব্যথা, তীব্র শ্বাসকষ্ট বা জ্ঞান হারানোর মতো কিছু হলে এটি করবেন না। <a href="#/safety">জরুরি সাহায্য নিন</a>।</p></div>
      <section>
        <h2>আরামে শ্বাস</h2>
        <p>জোর করবেন না। আলোটা শুধু একটা ধীর ছন্দ দেখায়, আপনার আরামের গতিই ঠিক গতি।</p>
        <div className="breath" data-run={run} data-phase={phase} role="img" aria-label={run ? (phase === 'in' ? 'শ্বাস নিন' : 'শ্বাস ছাড়ুন') : 'শ্বাসের ছন্দ থেমে আছে'}><i /><span>{run ? (phase === 'in' ? 'আরামে নিন' : 'ধীরে ছাড়ুন') : 'প্রস্তুত'}</span></div>
        <div className="row"><button className="btn" onClick={() => { setRun(!run); setSec(0); }}>{run ? 'থামান' : 'ছন্দ চালান'}</button></div>
        <p>মাথা ঘুরলে, ঝিনঝিন বাড়লে বা অস্বস্তি হলে থামিয়ে স্বাভাবিকভাবে শ্বাস নিন। শ্বাসের দিকে মন দিলে কারও কারও অস্বস্তি বাড়ে। তখন নিচের অনুশীলনটি বেছে নিন।</p>
      </section>
      <section>
        <h2>মনোযোগ আশপাশে আনুন</h2>
        <div className="sense" aria-live="polite"><b>{bn(s.n)}</b><div><p>{s.text}</p><small>{s.more}</small></div></div>
        <div className="row">
          <button className="btn quiet" disabled={step === 0} onClick={() => setStep(step - 1)}>আগেরটি</button>
          {step < 4 ? <button className="btn" onClick={() => setStep(step + 1)}>পরেরটি</button> : <button className="btn" onClick={() => setStep(0)}>আবার শুরু</button>}
        </div>
      </section>
      <p>এগুলো চিকিৎসা নয় এবং সবার ক্ষেত্রে কাজ করে না। বারবার এমন হলে চিকিৎসক বা মানসিক স্বাস্থ্য পেশাজীবীর সঙ্গে কথা বলুন।</p>
      <details><summary>সূত্র</summary><SourceList ids={['nhs-breathing', 'nhsinform-grounding', 'meuret-ritz-2010']} /></details>
    </main>
  );
}
