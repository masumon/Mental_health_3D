import { useState } from 'react';
import type { Inside } from '../content/inside';
import { Icon } from './icons';
import { Listen } from './Listen';
import { useInside } from './useInside';

/** The place last looked at, until the app is closed: coming back finds the list as it was. */
let kept = '';

/** Every feeling in people's own words, then the ways through the body. `#/inside` */
export function InsideList() {
  const { data, failed } = useInside();
  const [group, setGroup] = useState(kept);
  const [now, setNow] = useState('');
  const signs = data?.signs.filter((s) => !group || s.group === group) ?? [];
  const pick = (id: string) => { kept = id === group ? '' : id; setGroup(kept); };
  return (
    <main className="page list" tabIndex={-1}>
      <h1>আমার ভেতরে কী হচ্ছে?</h1>
      <p className="lead line">যেটা মেলে, সেটা ছুঁন। শরীরের ভেতরে গিয়ে দেখাব।</p>
      {data && <Listen lines={signs.map((s) => ({ id: `ui-inside-${s.id}`, text: `${[s.name, ...s.words].join('। ')}।` }))} onLine={(i) => setNow(signs[i]?.id ?? '')} />}
      <div className="nowrow">
        <a className="btn big first" href="#/calm"><Icon name="leaf" /><span><b>এখনই হচ্ছে?</b><i>আগে শান্ত হই</i></span></a>
        <a className="urgent" href="#/help/danger"><Icon name="emergency" />বুকে ব্যথা, এক পাশ অবশ বা জ্ঞান হারালে</a>
      </div>
      <p className="row"><a className="btn quiet" href="#/body"><Icon name="body" />শরীরে ছুঁয়ে দেখাই</a></p>
      {failed && <p role="alert">এই অংশটা আনা গেল না। ইন্টারনেট দেখে আবার চেষ্টা করুন।</p>}
      {data && (
        <>
          <div className="tabs" role="group" aria-label="কোথায় লাগে">
            {data.groups.map((g) => <button key={g.id} aria-pressed={g.id === group} onClick={() => pick(g.id)}>{g.name}</button>)}
          </div>
          <Rows of={signs} stills={data.stills} now={now} />
          {!group && data.paths.map((p) => (
            <section key={p.id} aria-labelledby={`in-${p.id}`}>
              <h2 id={`in-${p.id}`}>{p.name}</h2>
              <Rows of={data.journeys.filter((j) => j.group === p.id)} stills={data.stills} />
            </section>
          ))}
        </>
      )}
      <p className="review">এটা রোগ মাপে না। মিল পেলেই রোগ আছে, এমন নয়। কী হয়েছে, তা ডাক্তার দেখে বলবেন।</p>
    </main>
  );
}

const Rows = ({ of, stills, now }: { of: Inside[]; stills: Record<string, string>; now?: string }) => (
  <ul className="insides">
    {of.map((s) => {
      const face = s.steps.find((t) => t.kind === 'organ' || t.kind === 'feel') ?? s.steps[0]!;
      return <li key={s.id}><a href={`#/body/${s.id}`} data-now={now === s.id}><img src={`${import.meta.env.BASE_URL}fallback/${stills[face.moment]}.webp`} alt="" loading="lazy" /><span><b>{s.name}</b>{s.words[0] && <i>“{s.words[0]}”</i>}</span></a></li>;
    })}
  </ul>
);
