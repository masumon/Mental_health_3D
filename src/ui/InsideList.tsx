import { useEffect, useMemo, useState } from 'react';
import { GROUPS, TOPICS } from '../content';
import { loadProblems, type Inside } from '../content/inside';
import { Icon } from './icons';
import { More, useShelf } from './lists';
import { Head, Listen } from './Listen';
import { mixed, SPOTS } from './pick';
import { Nothing, Now, Places, usePlace } from './Places';
import { useInside } from './useInside';

/** Every feeling in people's own words, then the ways through the body. `#/inside` */
export function InsideList() {
  const { data, failed } = useInside();
  const { place, pick } = usePlace();
  const [now, setNow] = useState('');
  const all = useMemo(() => {
    const by = (id: string) => data?.signs.filter((s) => s.group === id) ?? [];
    return place ? by(place) : mixed(SPOTS.map((s) => by(s.id)));
  }, [data, place]);
  const { shown: signs, more } = useShelf(`inside-${place}`, all);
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
      <Now />
      <Places place={place} pick={pick} />
      {failed && <p role="alert">এই অংশটা আনা গেল না। ইন্টারনেট দেখে আবার চেষ্টা করুন।</p>}
      {data && (
        <>
          <Rows of={signs} stills={data.stills} now={now} />
          <More onClick={more} />
          <a className="btn quiet wide" href="#/feel">
            <Icon name="book" />
            আমার মতো কারও গল্প
          </a>
          {!place && (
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
      <Nothing />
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
