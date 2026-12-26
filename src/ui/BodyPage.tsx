import { useEffect, useMemo, useRef, useState } from 'react';
import body from '../content/body.json';
import type { AgeId } from '../body/picture.mjs';
import { shapeOf } from '../body/picture.mjs';
import { BODY, LAYERS, PART, PATHS, TOPICS, moment } from '../content';
import { MORE, STOPS, stopParts, withLayers } from '../content/bodyLayers';
import type { AnatomyEngine } from '../engine/AnatomyEngine';
import type { PartMode, SceneState } from '../engine/types';
import { hush, say } from '../narration/say';
import { PartCard, SourceList } from './common';
import { Icon, Pic } from './icons';
import { Some } from './lists';
import { SceneView } from './SceneView';
import { useSettings } from './settings';
import { Who } from './Who';
import { useSheet, type Height } from './useSheet';
import { useBody, useInside, useLayers, useSex } from './useInside';

type Tab = 'layer' | 'feel' | 'path';
type Spot = (typeof body.spots)[number];
const layer = (id: string) => LAYERS.find((l) => l.id === id)!.parts;
const all = (mode: PartMode, ids: string[]) => Object.fromEntries(ids.map((id) => [id, mode]));
const EVERY = ['heart', 'breath', 'stress', 'cortex', 'deep', 'muscle'].flatMap(layer);
/** Which place on the body each touchable part belongs to. */
const SPOT_OF = new Map(body.spots.flatMap((s) => s.parts.flatMap(layer).map((id) => [id, s.id] as const)));
SPOT_OF.set('skull', 'head').set('ribcage', 'chest').set('shoulder-girdle', 'shoulders').set('spine', 'shoulders');

/** The picture is put lower by half of this, so that the head is seen whole under the bar: more where the picture is short. */
const underBar = (at: Height) => (at === 'high' || (at === 'mid' && window.innerHeight < 700) ? 92 : 48);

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
  const [tab, setTab] = useState<Tab>('feel');
  const [sent, setSent] = useState(BODY.messengers[0]!);
  /** How deep the layers are open, and whose body it is. */
  const [stop, setStop] = useState(3);
  const [age, setAge] = useState<AgeId>('adult');
  const [sex, setSex] = useSex();
  const seen = useBody(age, sex);
  const [picked, setPicked] = useState<string | null>(null);
  const [alone, setAlone] = useState(false);
  /** The layers come in a file of their own, asked for only when this tab is opened. */
  const [live, setLive] = useState(0);
  const [layers, fetchLayers] = useLayers(engine, tab === 'layer' || (tab === 'path' && sent.moment in MORE), live);
  const { at, setAt, turn, sheet, head } = useSheet();
  const [id, setId] = useState<string | null>(null);
  const [line, setLine] = useState(0);
  const { muted } = useSettings();
  const spot = body.spots.find((s) => s.id === id);
  const depth = STOPS[stop]!;
  const state = useMemo<SceneState>(() => {
    const s: SceneState =
      tab === 'layer'
        ? {
            ...moment('at-rest', age),
            view: 'full',
            highlight: [],
            labels: [],
            paths: depth.paths,
            parts: stopParts(depth, !shapeOf(age, sex)),
          }
        : tab === 'path'
          ? layers === 'here'
            ? withLayers(sent.moment, moment(sent.moment, age))
            : moment(sent.moment, age)
          : spot
            ? near(spot)
            : WHOLE;
    return { ...s, view: seen(s.view) };
  }, [tab, sent, spot, depth, age, sex, seen, layers]);
  useEffect(() => {
    setPicked(null);
    setAlone(false);
  }, [tab, stop, age, sex]);
  const { data } = useInside();
  const signs = data?.signs.filter((s) => s.group === id || (id === 'shoulders' && s.group === 'whole')) ?? [];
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
    if (tab === 'layer') {
      setPicked(part);
      if (!part) setAlone(false);
      return;
    }
    const s = part && SPOT_OF.get(part);
    if (!s) return;
    setId(s);
    open('feel');
  };
  const open = (to: Tab) => {
    setTab(to);
    if (at === 'low') setAt('mid');
  };
  return (
    <main className="lesson where bodypage" tabIndex={-1} data-scene="body" data-spot={id ?? ''}>
      <h1 className="sr">কোথায় কষ্ট?</h1>
      <SceneView
        state={state}
        motion
        speed={1}
        selected={picked}
        isolated={alone ? picked : null}
        overrides={{}}
        cut={null}
        still={(tab === 'feel' && spot?.still) || 'what-1'}
        onSelect={touch}
        engine={engine}
        inset={-underBar(at)}
        onReady={() => setLive((n) => n + 1)}
        beats
      />
      <section className="bodysheet" ref={sheet} data-at={at} aria-label="শরীরের তথ্য">
        <div className="bodysheet-head" {...head}>
          <p className="stage-tag">সরল করা ছবি</p>
          <div className="bodysheet-tabs" role="tablist">
            {(
              [
                ['layer', 'ভেতরে'],
                ['feel', 'অনুভূতি'],
                ['path', 'শরীরের বার্তা'],
              ] as const
            ).map(([to, name]) => (
              <button key={to} role="tab" aria-selected={tab === to} onClick={() => (tab === to ? turn() : open(to))}>
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="bodysheet-in">
          {tab === 'layer' ? (
            picked && PART.has(picked) ? (
              <PartCard
                part={PART.get(picked)!}
                isolated={alone}
                onIsolate={() => setAlone(!alone)}
                onClose={() => {
                  setPicked(null);
                  setAlone(false);
                }}
                onSpeak={
                  muted ? null : () => say([{ id: `part-${picked}`, text: `${PART.get(picked)!.name}। ${PART.get(picked)!.info}` }], {})
                }
              />
            ) : (
              <>
                <div className="stops">
                  <button className="icon" onClick={() => setStop(stop - 1)} disabled={stop === 0} aria-label="আরও বাইরে">
                    <Icon name="prev" fill />
                  </button>
                  <p aria-live="polite">
                    <b>{depth.name}</b>
                    <span>{depth.say}</span>
                  </p>
                  <button className="icon" onClick={() => setStop(stop + 1)} disabled={stop === STOPS.length - 1} aria-label="আরও ভেতরে">
                    <Icon name="next" fill />
                  </button>
                </div>
                <input
                  className="depth"
                  type="range"
                  min={0}
                  max={STOPS.length - 1}
                  step={1}
                  value={stop}
                  aria-label="কত ভেতরে"
                  aria-valuetext={depth.name}
                  onChange={(e) => setStop(Number(e.target.value))}
                />
                {layers === 'wait' && (
                  <p className="fine" role="status">
                    ভেতরের ছবি আসছে…
                  </p>
                )}
                {layers === 'fail' && (
                  <p className="fine" role="alert">
                    ভেতরের ছবি আসেনি।{' '}
                    <button className="link" onClick={fetchLayers}>
                      আবার চেষ্টা করুন
                    </button>
                  </p>
                )}
                {depth.paths.length > 0 && <p className="fine">স্নায়ুর পথ আঁকা, বোঝানোর জন্য।</p>}
                <details>
                  <summary>কার শরীর</summary>
                  <Who age={age} setAge={setAge} sex={sex} setSex={setSex} />
                </details>
                <details>
                  <summary>নাম ধরে খুঁজুন</summary>
                  <div className="signs" role="group" aria-label="এখানে যা যা আছে">
                    <Some
                      id={`body-${depth.name}`}
                      of={depth.solid.map((id) => (
                        <button key={id} onClick={() => setPicked(id)}>
                          {PART.get(id)!.name}
                        </button>
                      ))}
                    />
                  </div>
                </details>
              </>
            )
          ) : tab === 'feel' ? (
            <>
              <div className="heard" aria-live="polite">
                {spot ? (spoken ? [spot.lines[line]!] : spot.lines).map((t) => <p key={t}>{t}</p>) : <p>{body.ask.text}</p>}
              </div>
              <div className="spots five" role="group" aria-label="শরীরের জায়গা">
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
                    <Pic name="lily" /> একটু শান্ত হই
                  </a>
                  <a className="btn quiet" href={`#/lesson/${spot.story ?? story}/${spot.scene}`}>
                    <Icon name="play" fill /> ভেতরে দেখুন
                  </a>
                </div>
              )}
              {signs.length > 0 ? (
                <nav className="signs" aria-label="কোনটা মেলে?">
                  <Some
                    id={`body-${id}`}
                    of={signs.map((s) => (
                      <a key={s.id} href={`#/body/${s.id}`}>
                        {s.name}
                      </a>
                    ))}
                  />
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
                  <Icon name="clock" /> <b>কত দ্রুত:</b> {sent.speed}
                </p>
                <p>
                  <b>মনে রাখুন:</b> {sent.not}
                </p>
                <ul className="key">
                  {PATHS.filter((x) => state.paths.includes(x.id) && !x.id.endsWith('-far')).map((x) => (
                    <li key={x.id}>
                      <i style={{ background: x.color }} /> {x.name}
                    </li>
                  ))}
                </ul>
                <p className="fine">সরু রেখায় দ্রুত আলো স্নায়ুর খবর। মোটা নালিতে গোল দানা রক্তের হরমোন।</p>
                <p className="fine">আঁকা পথ, বোঝানোর জন্য। আসল হরমোন চোখে দেখা যায় না।</p>
              </div>
            </>
          )}
          <details>
            <summary>এটা রোগ মাপে না</summary>
            <p>এটি শুধু শরীরের সাড়া দেখায়। কী হয়েছে, তা ডাক্তারই দেখে বলতে পারেন। কোথায় স্পর্শ করলেন, সেটা কোথাও রাখা হয় না।</p>
            <SourceList
              ids={
                tab === 'layer'
                  ? ['bodyparts3d']
                  : tab === 'path'
                    ? [...new Set([...sent.evidence, ...(MORE[sent.moment]?.evidence ?? [])])]
                    : (spot ? [spot] : body.spots).flatMap((s) => s.evidence)
              }
            />
          </details>
        </div>
      </section>
    </main>
  );
}
