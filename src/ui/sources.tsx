import { useState } from 'react';
import { loadLesson, TOPICS } from '../content';
import { orgOf, yearOf } from '../content/orgs';
import { SOURCE, SOURCES, type EvidenceSource } from '../content/sources';
import { Icon } from './icons';
import { fold, isOpen } from './pick';
import { bn } from './settings';

/** The name in its own letters, so that a screen reader says it in its own tongue. */
const Name = ({ of: s }: { of: EvidenceSource }) => (
  <span lang={/[ঀ-৿]/.test(s.org + s.title) ? undefined : 'en'}>
    {s.org}: {s.title}
  </span>
);

/** Under a page: two lines here can read, then the way to the page itself. The original names stand on `#/sources`. */
export const SourceList = ({ ids }: { ids: string[] }) => (
  <ul className="sources">
    {[...new Set(ids)].map((id) => {
      const s = SOURCE.get(id)!;
      return (
        <li key={id}>
          <b>{[orgOf(s), yearOf(s)].filter(Boolean).join(', ')}</b>
          <span>যা সমর্থন করে: {s.supports}</span>
          {s.limits && <span>সীমাবদ্ধতা: {s.limits}</span>}
          <a href={s.url} target="_blank" rel="noreferrer noopener">
            সূত্র দেখুন
            <span className="sr">
              : <Name of={s} />
            </span>
          </a>
        </li>
      );
    })}
  </ul>
);

const Full = ({ of }: { of: EvidenceSource[] }) => (
  <ul className="sources full">
    {of.map((s) => (
      <li key={s.id}>
        <b>{[orgOf(s), yearOf(s)].filter(Boolean).join(', ')}</b>
        <a href={s.url} target="_blank" rel="noreferrer noopener">
          <Name of={s} />
        </a>
        <span>যা সমর্থন করে: {s.supports}</span>
        {s.limits && <span>সীমাবদ্ধতা: {s.limits}</span>}
      </li>
    ))}
  </ul>
);

/** Every list of sources named anywhere inside a lesson. */
const named = (v: unknown, out: string[] = []): string[] => {
  if (v && typeof v === 'object')
    for (const [k, x] of Object.entries(v)) {
      if (k === 'evidence' && Array.isArray(x)) out.push(...x.filter((id) => SOURCE.has(id)));
      else named(x, out);
    }
  return out;
};

function OfStory({ id, title }: { id: string; title: string }) {
  const [ids, setIds] = useState<string[] | null>(null);
  return (
    <details onToggle={(e) => e.currentTarget.open && !ids && void loadLesson(id).then((l) => setIds([...new Set(named(l))]))}>
      <summary>{title}</summary>
      {ids && <Full of={ids.map((i) => SOURCE.get(i)!)} />}
    </details>
  );
}

const SHOWN = 20;

/** A search, then each story folded, then the whole list folded: nobody has to scroll past hundreds. */
export function AllSources() {
  const [text, setText] = useState('');
  const [all, setAll] = useState(false);
  const words = fold(text).split(' ').filter(Boolean);
  const found = words.length
    ? SOURCES.filter((s) => {
        const h = fold(`${s.org} ${orgOf(s)} ${s.title} ${s.year} ${s.supports}`);
        return words.every((w) => h.includes(w));
      })
    : [];
  return (
    <>
      <label className="find">
        <span className="sr">সূত্র খুঁজুন</span>
        <Icon name="search" />
        <input
          type="search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="যেমন: ঘুম, NHS, রাগ"
          enterKeyHint="search"
        />
      </label>
      {words.length > 0 ? (
        <>
          <p role="status">
            {bn(found.length)}টা সূত্র পাওয়া গেছে{found.length > SHOWN && `, প্রথম ${bn(SHOWN)}টা দেখানো হলো`}
          </p>
          <Full of={found.slice(0, SHOWN)} />
        </>
      ) : (
        <div className="folds">
          <h2>গল্প ধরে</h2>
          {TOPICS.filter((t) => isOpen(t) && !t.adultOnly).map((t) => (
            <OfStory key={t.id} id={t.id} title={t.title} />
          ))}
          <details onToggle={(e) => setAll(e.currentTarget.open)}>
            <summary>সব সূত্র একসঙ্গে ({bn(SOURCES.length)}টা)</summary>
            {all && <Full of={SOURCES} />}
          </details>
        </div>
      )}
    </>
  );
}
