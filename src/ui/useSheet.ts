import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react';

/** How much of the page the sheet takes: its names only, a third, or most of it. The heights stand in styles.css. */
export type Height = 'low' | 'mid' | 'high';
const UP: Height[] = ['low', 'mid', 'high'];
const SHARE = { mid: 0.34, high: 0.7 };

/**
 * A sheet that is pulled up or down by its head, or opened by touch. While a finger holds it the picture behind keeps its size
 * (a margin takes up the difference), because a 3D picture that is measured anew at every step of the finger would stumble.
 */
export function useSheet() {
  const [at, setAt] = useState<Height>('mid');
  const sheet = useRef<HTMLElement>(null);
  const pull = useRef<{ y: number; from: number; now: number; moved: boolean } | null>(null);
  /** The touch that ended a pull is not also a press on a name. */
  const pulled = useRef(false);
  const before = useRef(0);

  const settle = (from: number) => {
    const el = sheet.current!;
    el.style.height = el.style.marginTop = '';
    const to = el.offsetHeight;
    before.current = to;
    if (!from || from === to || document.documentElement.dataset.motion === 'reduced') return;
    el.animate(
      [
        { height: `${from}px`, marginTop: `${to - from}px` },
        { height: `${to}px`, marginTop: '0px' },
      ],
      { duration: 240, easing: 'ease-out' },
    );
  };
  useLayoutEffect(() => settle(before.current), [at]);

  const end = () => {
    const p = pull.current;
    pull.current = null;
    if (!p?.moved) return;
    pulled.current = true;
    setTimeout(() => (pulled.current = false), 60);
    const el = sheet.current!;
    const all = el.parentElement!.clientHeight;
    const head = (el.firstElementChild as HTMLElement).offsetHeight;
    const tall = { low: head, mid: all * SHARE.mid, high: all * SHARE.high };
    // A short pull is enough: it goes one height the way the finger went. A long one goes to the nearest.
    const by = p.now - p.from;
    const near = UP.reduce((a, b) => (Math.abs(tall[b] - p.now) < Math.abs(tall[a] - p.now) ? b : a));
    const step = UP[Math.max(0, Math.min(2, UP.indexOf(at) + Math.sign(by)))]!;
    const to = near === at && Math.abs(by) > 28 ? step : near;
    before.current = p.now;
    if (to === at) settle(p.now);
    else setAt(to);
  };
  const head = {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      const el = sheet.current!;
      // Lying down, the sheet stands beside the picture and has one height.
      if (e.button || getComputedStyle(el.parentElement!).flexDirection === 'row') return;
      // Held by what was touched: a quick pull leaves the head at once, and a mere press still reaches its name.
      (e.target as Element).setPointerCapture(e.pointerId);
      pull.current = { y: e.clientY, from: el.offsetHeight, now: el.offsetHeight, moved: false };
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      const p = pull.current;
      if (!p) return;
      const by = p.y - e.clientY;
      if (!p.moved && Math.abs(by) < 8) return;
      p.moved = true;
      const el = sheet.current!;
      const low = (el.firstElementChild as HTMLElement).offsetHeight;
      p.now = Math.max(low, Math.min(el.parentElement!.clientHeight * SHARE.high, p.from + by));
      el.style.height = `${p.now}px`;
      el.style.marginTop = `${p.from - p.now}px`;
    },
    onPointerUp: end,
    onPointerCancel: end,
    onClickCapture: (e: { stopPropagation: () => void }) => {
      if (pulled.current) e.stopPropagation();
    },
  };
  /** The name that is open already, touched again: names only, a third, most of it, and around. */
  const turn = () => setAt(UP[(UP.indexOf(at) + 1) % 3]!);
  return { at, setAt, turn, sheet, head };
}
