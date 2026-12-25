import { useEffect, useMemo, useRef, useState } from 'react';
import body from '../content/body.json';
import { BODY, LAYERS, PATHS, TOPICS, moment } from '../content';
import type { AnatomyEngine } from '../engine/AnatomyEngine';
import type { PartMode, SceneState } from '../engine/types';
import { hush, say } from '../narration/say';
import { SourceList } from './common';
import { Icon } from './icons';
import { SceneView } from './SceneView';
import { useSettings } from './settings';
import { useInside } from './useInside';

type Spot = (typeof body.spots)[number];
const layer = (id: string) => LAYERS.find((l) => l.id === id)!.parts;
const all = (mode: PartMode, ids: string[]) => Object.fromEntries(ids.map((id) => [id, mode]));
const EVERY = ['heart', 'breath', 'stress', 'cortex', 'deep', 'muscle'].flatMap(layer);
/** Which place on the body each touchable part belongs to. */
const SPOT_OF = new Map(body.spots.flatMap((s) => s.parts.flatMap(layer).map((id) => [id, s.id] as const)));
SPOT_OF.set('skull', 'head').set('ribcage', 'chest').set('shoulder-girdle', 'shoulders').set('spine', 'shoulders');

const WHOLE: SceneState = {
  view: 'person',
  highlight: [],
  labels: [],
  paths: [],
  cut: 0,
  physiology: { heartRate: 74, breathRate: 14, breathDepth: 0.5, tension: 0.1 },
  parts: {
    ...all('ghost', ['skin', 'ribcage', 'muscle']),
    ...all(
      'solid',
      EVERY.filter((id) => !layer('muscle').includes(id)),
    ),
    ...all('ghost', layer('muscle')),
  },
};
const near = (s: Spot): SceneState => {
  const own = s.parts.flatMap(layer);
  return {
    ...WHOLE,
    view: s.view,
    highlight: own,
    paths: s.path ? [s.path] : [],
    physiology: { heartRate: 104, breathRate: 21, breathDepth: 0.6, tension: s.id === 'shoulders' ? 0.6 : 0.3 },
    parts: { ...all('ghost', ['skin', ...EVERY]), ...all('solid', own) },
  };
};

/** "Where does it hurt?" People point to a place on a living body; nobody has to know the name of a problem. */
export function BodyPage() {
  const engine = useRef<AnatomyEngine | null>(null);
  const [tab, setTab] = useState<'feel' | 'path'>('feel');
  /** The sheet is folded down to its two names, so the body has the screen. */
  const [low, setLow] = useState(false);
  const [sent, setSent] = useState(BODY.messengers[0]!);
  const [id, setId] = useState<string | null>(null);
  const [line, setLine] = useState(0);
  const { muted } = useSettings();
  const spot = body.spots.find((s) => s.id === id);
  const state = useMemo(() => (tab === 'path' ? moment(sent.moment) : spot ? near(spot) : WHOLE), [tab, sent, spot]);
  const { data } = useInside();
  const signs = data?.signs.filter((s) => s.group === id) ?? [];
  const story = TOPICS.find((t) => t.main)!.id;
  // While the voice speaks, only the line being said is shown. Without a voice, or after it, all three stay.
  const [spoken, setSpoken] = useState(false);
  useEffect(() => {
    setLine(0);
    if (tab !== 'feel') return hush();
    setSpoken(
      say(spot ? spot.lines.map((text, i) => ({ id: `where-${spot.id}-${i + 1}`, text })) : [body.ask], {
        line: setLine,
        done: () => setSpoken(false),
      }),
    );
    return hush;
  }, [spot, muted, tab]);
  const touch = (part: string | null) => {
    const s = part && SPOT_OF.get(part);
    if (!s) return;
    setId(s);
    open('feel');
  };
  const open = (to: 'feel' | 'path') => {
    setTab(to);
    setLow(false);
  };
  return (
    <main className="lesson where bodypage" tabIndex={-1} data-scene="body" data-spot={id ?? ''}>
      <h1 className="sr">কোথায় কষ্ট?</h1>
      <SceneView
        state={state}
        motion
        speed={1}
        selected={null}
        isolated={null}
        overrides={{}}
        cut={null}
        still={(tab === 'feel' && spot?.still) || 'what-1'}
        onSelect={touch}
        engine={engine}
        beats
      />
      <p className="stage-tag">সরল করা দৃশ্য</p>
      <section className="bodysheet" data-low={low} aria-label="শরীরের তথ্য">
        <div className="bodysheet-tabs" role="tablist">
          {(
            [
              ['feel', 'অনুভূতি'],
              ['path', 'বার্তা'],
            ] as const
          ).map(([to, name]) => (
            <button key={to} role="tab" aria-selected={tab === to} onClick={() => (tab === to ? setLow(!low) : open(to))}>
              {name}
            </button>
          ))}
        </div>
        {tab === 'feel' ? (
          <>
            <div className="heard" aria-live="polite">
              {spot ? (spoken ? [spot.lines[line]!] : spot.lines).map((t) => <p key={t}>{t}</p>) : <p>{body.ask.text}</p>}
            </div>
            <div className="spots" role="group" aria-label="শরীরের জায়গা">
              {body.spots.map((s) => (
                <button key={s.id} aria-pressed={s.id === id} onClick={() => setId(s.id === id ? null : s.id)}>
                  {s.name}
                </button>
              ))}
            </div>
            {spot && (
              <div className="then">
                {spot.urgent && (
                  <a className="btn call" href="tel:999">
                    <Icon name="phone" /> ৯৯৯
                  </a>
                )}
                <a className="btn" href="#/calm">
                  <Icon name="leaf" /> একটু শান্ত হই
                </a>
                <a className="btn quiet" href={`#/lesson/${spot.story ?? story}/${spot.scene}`}>
                  <Icon name="play" fill /> ভেতরে দেখি
                </a>
              </div>
            )}
            {signs.length > 0 ? (
              <nav className="signs" aria-label="কোনটা মেলে?">
                {signs.map((s) => (
                  <a key={s.id} href={`#/body/${s.id}`}>
                    {s.name}
                  </a>
                ))}
                <a href="#/feel">কোনোটাই মেলে না</a>
              </nav>
            ) : (
              <nav className="signs" aria-label="সব অনুভূতি">
                <a href="#/inside">কেমন লাগছে, কথা থেকে বাছি</a>
              </nav>
            )}
          </>
        ) : (
          <>
            <div className="signs" role="group" aria-label="কোন বার্তা">
              {BODY.messengers.map((m) => (
                <button key={m.id} aria-pressed={m === sent} onClick={() => setSent(m)}>
                  {m.name}
                </button>
              ))}
            </div>
            <div className="sent" aria-live="polite">
              <p>
                <b>{sent.name}</b>: {sent.does}।
              </p>
              <p>
                <b>কোথা থেকে:</b> {sent.from}
              </p>
              <p>
                <b>কত দ্রুত:</b> {sent.speed}
              </p>
              <p>
                <b>মনে রাখুন:</b> {sent.not}
              </p>
              <ul className="key">
                {PATHS.filter((x) => state.paths.includes(x.id)).map((x) => (
                  <li key={x.id}>
                    <i style={{ background: x.color }} /> {x.name}
                  </li>
                ))}
              </ul>
              <p className="fine">আঁকা পথ, বোঝানোর জন্য। আসল হরমোন চোখে দেখা যায় না।</p>
            </div>
          </>
        )}
        <details>
          <summary>এটা রোগ মাপে না</summary>
          <p>এটি শুধু শরীরের সাড়া দেখায়। কী হয়েছে, তা ডাক্তারই দেখে বলতে পারেন। কোথায় ছুঁলেন, সেটা কোথাও রাখা হয় না।</p>
          <SourceList ids={tab === 'path' ? sent.evidence : (spot ? [spot] : body.spots).flatMap((s) => s.evidence)} />
        </details>
      </section>
    </main>
  );
}
