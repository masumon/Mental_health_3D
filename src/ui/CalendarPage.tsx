import { useEffect, useRef, useState } from 'react';
import { show } from './hide';
import { bn } from './settings';

const MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
const DAYS = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];
const BANGLA = ['বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র'];
const SEASONS = ['গ্রীষ্ম', 'বর্ষা', 'শরৎ', 'হেমন্ত', 'শীত', 'বসন্ত'];
const leap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

/** The calendar used in Bangladesh since 2019: the year starts on 14 April, and Falgun carries the leap day. */
export function banglaDate(d: Date) {
  const y = d.getFullYear(), start = Date.UTC(y, 3, 14), today = Date.UTC(y, d.getMonth(), d.getDate()), first = today >= start ? y : y - 1;
  let left = Math.round((today - Date.UTC(first, 3, 14)) / 86400000), m = 0;
  const len = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, leap(first + 1) ? 30 : 29, 30];
  while (left >= len[m]!) left -= len[m++]!;
  return { day: left + 1, month: BANGLA[m]!, year: first - 593, season: SEASONS[Math.floor(m / 2)]! };
}

/** What anyone looking over a shoulder sees. It is a real, working calendar. */
export function CalendarPage() {
  const now = new Date();
  const [at, setAt] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const last = useRef(0);
  const main = useRef<HTMLElement>(null);
  useEffect(() => { main.current?.focus(); window.scrollTo(0, 0); }, []);
  const b = banglaDate(now), lead = new Date(at.y, at.m, 1).getDay(), n = new Date(at.y, at.m + 1, 0).getDate();
  const move = (by: number) => { const d = new Date(at.y, at.m + by, 1); setAt({ y: d.getFullYear(), m: d.getMonth() }); };
  const twice = () => { const t = performance.now(); if (t - last.current < 700) show(); last.current = t; };
  const this_ = at.y === now.getFullYear() && at.m === now.getMonth();
  return (
    <main className="calendar" tabIndex={-1} ref={main}>
      <h1>{bn(now.getDate())} {MONTHS[now.getMonth()]}</h1>
      <p>{bn(b.day)} {b.month} {bn(b.year)}, {b.season}কাল</p>
      <div className="cal-head"><button onClick={() => move(-1)} aria-label="আগের মাস">‹</button><h2>{MONTHS[at.m]} {bn(at.y)}</h2><button onClick={() => move(1)} aria-label="পরের মাস">›</button></div>
      <div className="cal-grid">
        {DAYS.map((d) => <b key={d}>{d}</b>)}
        {Array.from({ length: lead }, (_, i) => <i key={i} />)}
        {Array.from({ length: n }, (_, i) => (this_ && i + 1 === now.getDate()
          ? <button key={i} aria-current="date" onClick={twice}>{bn(i + 1)}</button> : <span key={i}>{bn(i + 1)}</span>))}
      </div>
    </main>
  );
}
