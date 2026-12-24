const BANGLA = ['বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র'];
const SEASONS = ['গ্রীষ্ম', 'বর্ষা', 'শরৎ', 'হেমন্ত', 'শীত', 'বসন্ত'];
const leap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

/** The calendar used in Bangladesh since 2019: the year starts on 14 April, and Falgun carries the leap day. */
export function banglaDate(d: Date) {
  const y = d.getFullYear(),
    start = Date.UTC(y, 3, 14),
    today = Date.UTC(y, d.getMonth(), d.getDate()),
    first = today >= start ? y : y - 1;
  let left = Math.round((today - Date.UTC(first, 3, 14)) / 86400000),
    m = 0;
  const len = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, leap(first + 1) ? 30 : 29, 30];
  while (left >= len[m]!) left -= len[m++]!;
  return { day: left + 1, month: BANGLA[m]!, year: first - 593, season: SEASONS[Math.floor(m / 2)]! };
}

/** Kaan Pete Roi answers from 3 pm to 3 am, Dhaka time. */
export function talkOpen(now = new Date()) {
  const h = (now.getUTCHours() + 6) % 24;
  return h >= 15 || h < 3;
}
