import { useState, type ReactNode } from 'react';
import type { Topic } from '../content';
import { Icon } from './icons';
import { isOpen } from './pick';
import { bn } from './settings';
import { picture } from './ways';

/** How far each long list was opened, until the app is closed: coming back from a story finds the list as it was. */
const opened = new Map<string, number>();
const STEP = 6;

/** Six at a time: a long list is work, and the tired see it first. */
export function useShelf<T>(id: string, list: T[]) {
  const [, again] = useState(0);
  const n = opened.get(id) ?? STEP;
  const more = () => {
    opened.set(id, n + STEP);
    again((x) => x + 1);
  };
  return { shown: list.slice(0, n), more: n < list.length ? more : undefined };
}

export const More = ({ onClick }: { onClick?: () => void }) =>
  onClick ? (
    <button className="btn quiet wide" onClick={onClick}>
      <Icon name="more" />
      আরও দেখুন
    </button>
  ) : null;

/** The same for names to choose from: six, and a button for the rest. Nothing is hidden past an edge. */
export function Some({ id, of }: { id: string; of: ReactNode[] }) {
  const { shown, more } = useShelf(id, of);
  return (
    <>
      {shown}
      {more && (
        <button onClick={more}>
          <Icon name="more" />
          আরও দেখুন
        </button>
      )}
    </>
  );
}

/** One story: its picture, its name and one small line. How long it is stands on its first screen, and here where there is no other line. */
export function StoryCard({
  t,
  say,
  under,
  still = t.still,
  time = true,
  now,
}: {
  t: Topic;
  say: string[];
  under?: string;
  still?: string;
  time?: boolean;
  now?: boolean;
}) {
  return (
    <li>
      <a href={`#/lesson/${t.id}`} data-now={now}>
        {still && <img src={picture(still)} alt="" loading="lazy" />}
        <span>
          {say.map((w) => (
            <b key={w}>{w}</b>
          ))}
          {under && <i>{under}</i>}
          {time && (
            <small>
              <span>
                <Icon name="clock" />
                {bn(t.min ?? 1)} মিনিট
              </span>
            </small>
          )}
        </span>
      </a>
    </li>
  );
}

/** Ready stories as pictures, then what is still being made as one quiet line each. */
export function Stories({ of, now }: { of: Topic[]; now?: number }) {
  const ready = of.filter(isOpen),
    later = of.filter((t) => !isOpen(t));
  return (
    <>
      {ready.length > 0 && (
        <ul className="feels">
          {ready.map((t, i) => (
            <StoryCard key={t.id} t={t} say={[t.title]} under={t.feels?.[0] ? `“${t.feels[0]}”` : t.line} time={false} now={now === i} />
          ))}
        </ul>
      )}
      {later.length > 0 && (
        <ul className="soon">
          {later.map((t) => (
            <li key={t.id}>
              <span>{t.title}</span>
              <small>আসছে</small>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
