import type { Topic } from '../content';
import { Icon } from './icons';
import { groupsOf, isOpen } from './pick';
import { picture } from './ways';

const SIGN: Record<string, string> = {
  mind: 'low',
  home: 'home',
  mistaken: 'eye',
  work: 'work',
  young: 'young',
  habit: 'mobile',
  loss: 'loss',
  care: 'together',
};

/** Narrows a long list. A group with nothing in it is not shown, so no touch ends in an empty page. */
export function Groups({ of, at, onPick }: { of: Topic[]; at: string; onPick: (id: string) => void }) {
  const groups = groupsOf(of);
  if (groups.length < 2) return null;
  return (
    <div className="groups" role="group" aria-label="কোন দিকের কথা">
      <button aria-pressed={at === ''} onClick={() => onPick('')}>
        <Icon name="more" />
        সব
      </button>
      {groups.map((g) => (
        <button key={g.id} aria-pressed={at === g.id} onClick={() => onPick(g.id === at ? '' : g.id)}>
          <Icon name={SIGN[g.id] ?? 'more'} />
          {g.name}
        </button>
      ))}
    </div>
  );
}

/** Ready stories as pictures, then what is still being made as one quiet line each. */
export function Stories({ of, now }: { of: Topic[]; now?: number }) {
  const ready = of.filter(isOpen),
    later = of.filter((t) => !isOpen(t));
  return (
    <>
      {ready.length > 0 && (
        <ul className="ways even">
          {ready.map((t, i) => (
            <li key={t.id}>
              <a data-now={now === i} href={`#/lesson/${t.id}`}>
                {t.still && <img src={picture(t.still)} alt="" loading="lazy" />}
                <span>
                  <b>{t.title}</b>
                  <i>{t.line}</i>
                </span>
              </a>
            </li>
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
