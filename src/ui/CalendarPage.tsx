import { useEffect, useRef, useState } from 'react';
import { banglaDate } from './dates';
import { firstHide, show } from './hide';
import { bn } from './settings';

const MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
const DAYS = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহ', 'শুক্র', 'শনি'];
/** What anyone looking over a shoulder sees. It is a real, working calendar. */
export function CalendarPage() {
  const now = new Date();
  const [at, setAt] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const last = useRef(0);
  const main = useRef<HTMLElement>(null);
  const [tip, setTip] = useState(firstHide);
  useEffect(() => {
    const t = setTimeout(() => setTip(false), 9000);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    main.current?.focus();
    window.scrollTo(0, 0);
  }, []);
  const b = banglaDate(now),
    lead = new Date(at.y, at.m, 1).getDay(),
    n = new Date(at.y, at.m + 1, 0).getDate();
  const move = (by: number) => {
    const d = new Date(at.y, at.m + by, 1);
    setAt({ y: d.getFullYear(), m: d.getMonth() });
  };
  const twice = () => {
    const t = performance.now();
    if (t - last.current < 700) show();
    last.current = t;
  };
  const this_ = at.y === now.getFullYear() && at.m === now.getMonth();
  return (
    <main className="calendar" tabIndex={-1} ref={main}>
      <h1>
        {bn(now.getDate())} {MONTHS[now.getMonth()]}
      </h1>
      <p>
        {bn(b.day)} {b.month} {bn(b.year)}, {b.season}কাল
      </p>
      {tip && (
        <p className="cal-tip" role="status">
          ফিরতে আজকের তারিখে পরপর দুবার স্পর্শ করুন।
        </p>
      )}
      <div className="cal-head">
        <button onClick={() => move(-1)} aria-label="আগের মাস">
          ‹
        </button>
        <h2>
          {MONTHS[at.m]} {bn(at.y)}
        </h2>
        <button onClick={() => move(1)} aria-label="পরের মাস">
          ›
        </button>
      </div>
      <div className="cal-grid">
        {DAYS.map((d) => (
          <b key={d}>{d}</b>
        ))}
        {Array.from({ length: lead }, (_, i) => (
          <i key={i} />
        ))}
        {Array.from({ length: n }, (_, i) =>
          this_ && i + 1 === now.getDate() ? (
            <button key={i} aria-current="date" onClick={twice}>
              {bn(i + 1)}
            </button>
          ) : (
            <span key={i}>{bn(i + 1)}</span>
          ),
        )}
      </div>
    </main>
  );
}
