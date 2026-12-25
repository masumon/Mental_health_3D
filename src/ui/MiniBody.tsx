import type { Region } from './regions';

const SPOTS: Record<Region, string> = {
  brain: 'M39 17c0-8 6-12 12-12s11 5 11 12-4 10-10 11c-7 1-13-3-13-11z',
  face: 'M42 27c0 8 4 12 8 12s8-4 8-12z',
  throat: 'M46 42a4 4 0 0 1 8 0v4a4 4 0 0 1-8 0z',
  lungs: 'M47 56c-9 0-13 10-13 24 0 6 11 4 13-2zM53 56c9 0 13 10 13 24 0 6-11 4-13-2z',
  heart: 'M54 82c-6-4-10-8-10-12 0-6 7-7 9-3 2-4 10-3 10 3 0 5-4 8-9 12z',
  adrenal: 'M39 92c4-3 7-2 8 3-3 2-6 2-8-3zM61 92c-4-3-7-2-8 3 3 2 6 2 8-3z',
  belly: 'M39 97h22c3 8 3 17-2 22H41c-5-5-5-14-2-22z',
  shoulders: 'M29 53c8-5 14-6 21-6s13 1 21 6l-4 9c-10-5-24-5-34 0z',
  hands: 'M11 116a6 9 0 1 0 12 0 6 9 0 1 0-12 0zM77 116a6 9 0 1 0 12 0 6 9 0 1 0-12 0z',
  legs: 'M37 128h11l-2 62h-7zM63 128H52l2 62h7z',
};
const OUTLINE =
  'M50 3c-8 0-13 6-13 15 0 8 4 14 7 17v7c-3 4-15 5-20 9-5 4-6 13-8 27-2 13-6 24-7 34-1 7 1 14 6 14 4 0 6-5 7-12 2-12 5-22 7-33l3-13c1 14 1 28-1 40-2 16 1 32 3 48 1 14 0 27 1 38 0 4 11 4 11 0 2-13 2-28 3-42 0-10 1-16 2-16s2 6 2 16c1 14 1 29 3 42 0 4 11 4 11 0 1-11 0-24 1-38 2-16 5-32 3-48-2-12-2-26-1-40l3 13c2 11 5 21 7 33 1 7 3 12 7 12 5 0 7-7 6-14-1-10-5-21-7-34-2-14-3-23-8-27-5-4-17-5-20-9v-7c3-3 7-9 7-17 0-9-5-15-13-15z';

/** A drawing, not a model: it costs no graphics card, so it can stand over the live people. */
export function MiniBody({ lit }: { lit: Region[] }) {
  return (
    <svg viewBox="0 0 100 206" aria-hidden="true">
      <path className="skin" d={OUTLINE} />
      {Object.entries(SPOTS).map(([k, d]) => (
        <path key={k} className={lit.includes(k as Region) ? 'on' : 'off'} d={d} />
      ))}
    </svg>
  );
}
