import { SOURCE, SOURCES } from '../content/sources';

export const SourceList = ({ ids }: { ids: string[] }) => (
  <ul className="sources">
    {[...new Set(ids)].map((id) => {
      const s = SOURCE.get(id)!;
      return (
        <li key={id}>
          <a href={s.url} target="_blank" rel="noreferrer noopener">
            {s.org}: {s.title}
            {s.year && ` (${s.year})`}
          </a>
          {s.limits && <span>সীমাবদ্ধতা: {s.limits}</span>}
        </li>
      );
    })}
  </ul>
);

export const AllSources = () => (
  <ul className="sources full">
    {SOURCES.map((s) => (
      <li key={s.id}>
        <a href={s.url} target="_blank" rel="noreferrer noopener">
          {s.org}: {s.title}
          {s.year && ` (${s.year})`}
        </a>
        <span>যা সমর্থন করে: {s.supports}</span>
        {s.limits && <span>সীমাবদ্ধতা: {s.limits}</span>}
      </li>
    ))}
  </ul>
);
