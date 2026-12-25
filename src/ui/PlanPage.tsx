import { useState } from 'react';
import { Icon } from './icons';
import './poster.css';

/** A plain sheet someone can fill in and print for themselves. Nothing typed here is ever saved or sent anywhere. */
export function PlanPage() {
  const [signs, setSigns] = useState('');
  const [helps, setHelps] = useState('');
  const [who, setWho] = useState('');
  return (
    <main className="page plan" tabIndex={-1}>
      <h1>আমার নিজের নোট</h1>
      <p className="lead">নিজের জন্য লিখে ছাপিয়ে রাখুন। এখানে যা লিখবেন তা ফোনে বা কোথাও জমা থাকে না। পাতা ছাড়লেই মুছে যাবে।</p>
      <div className="poster-actions">
        <button className="btn" onClick={() => window.print()}>
          <Icon name="print" />
          ছাপুন বা PDF করুন
        </button>
        <a className="btn quiet" href="#/practice">
          চর্চার পাতায় ফিরুন
        </a>
      </div>
      <section className="plan-card">
        <label className="plan-field">
          <b>কী দেখলে বুঝি চাপ বাড়ছে (আমার চিহ্ন)</b>
          <textarea
            rows={3}
            value={signs}
            onChange={(e) => setSigns(e.target.value)}
            placeholder="যেমন: ঘুম কমে যাওয়া, বুক ধড়ফড়, কথা বলতে ইচ্ছে না করা"
          />
        </label>
        <label className="plan-field">
          <b>আগে কোনটা একটু সাহায্য করেছিল</b>
          <textarea
            rows={3}
            value={helps}
            onChange={(e) => setHelps(e.target.value)}
            placeholder="যেমন: ধীর শ্বাস, ঠান্ডা পানি, হাঁটা, কাছের কারও সঙ্গে কথা"
          />
        </label>
        <label className="plan-field">
          <b>কষ্ট বাড়লে কাকে ফোন করব বা কার কাছে যাব</b>
          <textarea
            rows={3}
            value={who}
            onChange={(e) => setWho(e.target.value)}
            placeholder="আপনজনের নাম ও নম্বর, কাছের হাসপাতাল, জরুরি হলে ৯৯৯"
          />
        </label>
      </section>
      <p className="fine">এটি চিকিৎসার কাগজ নয়। এখনই বিপদ হলে ৯৯৯।</p>
    </main>
  );
}
