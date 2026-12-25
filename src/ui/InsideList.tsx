import { useEffect, useMemo, useState } from 'react';
import { GROUPS, TOPICS } from '../content';
import { loadProblems, type Inside, type InsideData } from '../content/inside';
import { Icon } from './icons';
import { More, useShelf } from './lists';
import { Head, Listen } from './Listen';
import { useInside } from './useInside';

/** The place last looked at, until the app is closed: coming back finds the list as it was. */
let kept = '';

/** The first of each place, then the second of each: the first six cards cover the whole body. */
const mixed = ({ groups, signs }: InsideData) => {
  const by = groups.map((g) => signs.filter((s) => s.group === g.id));
  return signs.flatMap((_, i) => by.flatMap((of) => of[i] ?? []));
};

/** Every feeling in people's own words, then the ways through the body. `#/inside` */
export function InsideList() {
  const { data, failed } = useInside();
  const [group, setGroup] = useState(kept);
  const [now, setNow] = useState('');
  const all = useMemo(() => (!data ? [] : group ? data.signs.filter((s) => s.group === group) : mixed(data)), [data, group]);
  const { shown: signs, more } = useShelf(`inside-${group}`, all);
  const pick = (id: string) => {
    kept = id === group ? '' : id;
    setGroup(kept);
  };
  return (
    <main className="page list" tabIndex={-1}>
      <Head
        listen={
          data && (
            <Listen
              lines={signs.map((s) => ({ id: `ui-inside-${s.id}`, text: `${[s.name, ...s.words].join('। ')}।` }))}
              onLine={(i) => setNow(signs[i]?.id ?? '')}
            />
          )
        }
      >
        <h1>আমার ভেতরে কী হচ্ছে?</h1>
        <p className="lead line">যেটা মেলে, সেটা ছুঁন।</p>
      </Head>
      <div className="nowrow">
        <a className="btn big first" href="#/calm">
          <Icon name="leaf" />
          <span>
            <b>এখনই হচ্ছে?</b>
            <i>আগে শান্ত হই</i>
          </span>
        </a>
        <a className="urgent" href="#/help/danger">
          <Icon name="emergency" />
          বুকে ব্যথা, এক পাশ অবশ বা জ্ঞান হারালে
        </a>
      </div>
      {failed && <p role="alert">এই অংশটা আনা গেল না। ইন্টারনেট দেখে আবার চেষ্টা করুন।</p>}
      {data && (
        <>
          <div className="groups" role="group" aria-label="কোথায় লাগে">
            {data.groups.map((g) => (
              <button key={g.id} aria-pressed={g.id === group} onClick={() => pick(g.id)}>
                {g.name}
              </button>
            ))}
          </div>
          <Rows of={signs} stills={data.stills} now={now} />
          <More onClick={more} />
          <a className="btn quiet wide" href="#/body">
            <Icon name="body" />
            শরীরে ছুঁয়ে দেখাই
          </a>
          {!group && (
            <div className="folds">
              {data.paths.map((p) => (
                <details key={p.id}>
                  <summary>{p.name}</summary>
                  <Rows of={data.journeys.filter((j) => j.group === p.id)} stills={data.stills} />
                </details>
              ))}
              <Problems />
            </div>
          )}
        </>
      )}
      <p className="review">এটা রোগ মাপে না। মিল পেলেই রোগ আছে, এমন নয়। কী হয়েছে, তা ডাক্তার দেখে বলবেন।</p>
      <p className="review">
        শরীরের ৩D: BodyParts3D, © The Database Center for Life Science; ফুসফুস, জরায়ু ও ডিম্বাশয়: HuBMAP Human Reference Atlas। দুটোই CC BY 4.0,
        আমরা বদলে নিয়েছি।
      </p>
    </main>
  );
}

/** Every problem, and what it does in the body. Adult topics are not named here, as on the page of topics. */
function Problems() {
  const [ids, setIds] = useState<Set<string>>(new Set());
  useEffect(() => {
    let live = true;
    loadProblems().then(
      (all) => {
        if (live) setIds(new Set(all.map((p) => p.id)));
      },
      () => {},
    );
    return () => {
      live = false;
    };
  }, []);
  return (
    <details>
      <summary>কোন সমস্যায় শরীরে কী হয়</summary>
      {GROUPS.map((g) => {
        const of = TOPICS.filter((t) => t.group === g.id && !t.adultOnly && ids.has(t.id));
        return (
          of.length > 0 && (
            <details key={g.id}>
              <summary>{g.name}</summary>
              <ul className="problems">
                {of.map((t) => (
                  <li key={t.id}>
                    <a href={`#/body/of-${t.id}`}>{t.title}</a>
                  </li>
                ))}
              </ul>
            </details>
          )
        );
      })}
    </details>
  );
}

const Rows = ({ of, stills, now }: { of: Inside[]; stills: Record<string, string>; now?: string }) => (
  <ul className="insides">
    {of.map((s) => {
      const face = s.steps.find((t) => t.kind === 'organ' || t.kind === 'feel') ?? s.steps[0]!;
      return (
        <li key={s.id}>
          <a href={`#/body/${s.id}`} data-now={now === s.id}>
            <img src={`${import.meta.env.BASE_URL}fallback/${stills[face.moment]}.webp`} alt="" loading="lazy" />
            <span>
              <b>{s.name}</b>
              {s.words[0] && <i>“{s.words[0]}”</i>}
            </span>
          </a>
        </li>
      );
    })}
  </ul>
);
