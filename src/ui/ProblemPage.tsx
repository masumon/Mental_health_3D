import { useEffect, useMemo, useRef, useState } from 'react';
import { loadLesson, moment, TOPICS } from '../content';
import { loadProblems, type InsideData, type Problem } from '../content/inside';
import type { AnatomyEngine } from '../engine/AnatomyEngine';
import type { SceneState } from '../engine/types';
import { hush, say } from '../narration/say';
import type { Stage } from '../stage/Stage';
import type { Casting } from '../stage/places/types';
import type { PlaceId } from '../stage/places/ids';
import type { PoseId } from '../stage/poses';
import { EMPTY_STAGE } from '../stage/state';
import { AdultDoor } from './Adults';
import { Sheet, SourceList } from './common';
import { around, LAID, stopsOf, type Spot } from './frames';
import { Icon, Pic } from './icons';
import { SceneView } from './SceneView';
import { bn, useSettings } from './settings';
import { useBody, useEnlarged, useInside } from './useInside';
import './problem.css';

type Cast = Partial<Record<PlaceId, Casting>>;

/** One problem on one person: how it looks from outside, then in through the same spot, then what it does to the mind. `#/body/of-<lesson>` */
export function ProblemPage({ id }: { id: string }) {
  useEnlarged();
  const { data, failed, again } = useInside();
  const [turn, setTurn] = useState(0);
  const [got, setGot] = useState<{ id: string; problem?: Problem; cast?: Cast } | null>(null);
  const topic = TOPICS.find((t) => t.id === id);
  useEffect(() => {
    let live = true;
    Promise.all([loadProblems(), topic ? loadLesson(id) : null]).then(
      ([all, lesson]) => {
        if (live) setGot({ id, problem: all.find((p) => p.id === id), cast: lesson?.casting as Cast | undefined });
      },
      () => {
        if (live) setGot({ id });
      },
    );
    return () => {
      live = false;
    };
  }, [id, topic, turn]);
  const problem = got?.id === id ? got.problem : undefined;
  if (data && problem && topic) {
    const page = <Player key={id} title={topic.title} problem={problem} data={data} cast={got!.cast} />;
    return topic.adultOnly ? <AdultDoor>{page}</AdultDoor> : page;
  }
  const wait = !failed && (!data || got?.id !== id);
  return (
    <main className="lesson where" tabIndex={-1} data-scene="inside">
      <div className="over">
        <div className="heard" aria-live="polite">
          <p>{wait ? 'আসছে…' : 'এই অংশটা আসেনি। ইন্টারনেট এলে আবার চেষ্টা করুন।'}</p>
          {!wait && (
            <p className="then">
              <button
                className="btn"
                onClick={() => {
                  setGot(null);
                  setTurn(turn + 1);
                  if (failed) again();
                }}
              >
                আবার চেষ্টা
              </button>
              <a className="btn quiet" href="#/inside">
                সব অনুভূতি
              </a>
              <a className="btn quiet" href="#/calm">
                একটু শান্ত হই
              </a>
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

/**
 * Learns where this person is once the room stands, and gives the engine a picture of each spot. Until then the room's own close picture is used.
 * (`stage` is the engine's own; the pictures go to its room.)
 */
function useSpots([dx, dy]: [number, number] = [0, 0], ready: () => void) {
  return useMemo(() => {
    let engine: AnatomyEngine | null = null;
    const names: { [K in Spot]?: string } = {};
    return {
      names,
      ref: {
        get current() {
          return engine;
        },
        set current(e: AnatomyEngine | null) {
          engine = e;
          const stage = (e as unknown as { stage?: Pick<Stage, 'views' | 'laid'> | null } | null)?.stage,
            shots = stage?.views,
            face = shots?.face;
          if (!stage || !shots || !face) return;
          const own = around({ dir: face.dir, target: [face.target[0] + dx, face.target[1] + dy, face.target[2]] });
          for (const spot of Object.keys(own) as Spot[]) {
            if (stage.laid()) names[spot] = LAID[spot];
            else shots[(names[spot] = `of-${spot}`)] = own[spot];
          }
          ready();
        },
      },
    };
  }, []);
}

function Player({ title, problem, data, cast }: { title: string; problem: Problem; data: InsideData; cast?: Cast }) {
  const [found, setFound] = useState(false);
  const spots = useSpots(problem.head, () => setFound(true));
  const over = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [inset, setInset] = useState(0);
  const stops = useMemo(() => stopsOf(problem, data), [problem, data]);
  const alarms = useMemo(
    () =>
      [
        ...new Set(
          problem.signs
            .map((s) => data.signs.find((x) => x.id === s.id))
            .filter((x) => x?.check)
            .flatMap((x) => x!.doctor!.alarms),
        ),
      ].filter((a) => a !== 'harm'),
    [problem, data],
  );
  const harm = problem.signs.some((s) => data.signs.find((x) => x.id === s.id)?.doctor?.alarms.includes('harm'));
  const [asked, setAsked] = useState(alarms.length === 0);
  const [at, setAt] = useState<[number, number]>([0, 0]);
  const [sheet, setSheet] = useState(false);
  const { muted } = useSettings();
  const stop = stops[at[0]]!,
    shot = stop.shots[at[1]]!;
  const last = at[0] === stops.length - 1 && at[1] === stop.shots.length - 1;
  const place = problem.place;
  const seen = useBody(problem.age ?? 'adult', 'man', problem.body);
  const state = useMemo<SceneState>(() => {
    const m = moment(asked ? shot.moment : 'at-rest', problem.age);
    if (!place) return { ...m, view: seen(m.view) };
    const inside = asked ? shot.inside : 0,
      pose = asked ? (shot.pose ?? problem.pose) : problem.pose;
    // From outside there is only the person. Bent forward, the body in front would leave the drawn organs behind.
    const parts = inside ? m.parts : Object.fromEntries(Object.keys(m.parts).map((k) => [k, 'hidden' as const]));
    return {
      ...m,
      parts,
      view: inside ? seen(m.view) : (spots.names[asked ? (shot.spot ?? 'whole') : 'whole'] ?? 'face'),
      highlight: inside ? m.highlight : [],
      labels: inside ? m.labels : [],
      paths: inside ? m.paths : [],
      stage: { ...EMPTY_STAGE, place, inside, poses: pose ? ({ hero: pose } as Record<string, PoseId>) : {} },
    };
  }, [asked, shot, place, problem, spots, found, seen]);
  const places = useMemo(() => (place ? [place] : undefined), [place]);

  useEffect(() => {
    const o = new ResizeObserver(() => setInset(Math.round((over.current?.offsetHeight ?? 0) / 12) * 12));
    if (over.current) o.observe(over.current);
    return () => o.disconnect();
  }, []);
  // Each shot is spoken when it comes; the next one waits for a tap, so there is time to look.
  useEffect(() => {
    say(
      asked
        ? [{ id: `of-${stop.id}-${shot.key}`, text: `${at[1] === 0 ? `${stop.name}। ` : ''}${shot.text}` }]
        : [{ id: 'of-check', text: `আগে এটুকু দেখুন। ${alarms.map((a) => data.alarms[a]!.text).join('। ')}। এমন হলে দেরি নয়, ৯৯৯।` }],
      {},
    );
    return hush;
  }, [asked, stop, shot, muted]);
  useEffect(() => {
    const b = row.current?.querySelector<HTMLElement>('[aria-pressed=true]');
    if (b) row.current!.scrollTo({ left: b.offsetLeft - (row.current!.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
  }, [asked, stop]);
  const go = (by: 1 | -1) =>
    setAt(([s, n]) => {
      if (by === 1) return n + 1 < stops[s]!.shots.length ? [s, n + 1] : [Math.min(s + 1, stops.length - 1), s + 1 < stops.length ? 0 : n];
      return n > 0 ? [s, n - 1] : s > 0 ? [s - 1, stops[s - 1]!.shots.length - 1] : [0, 0];
    });

  return (
    <main
      className="lesson where inside"
      tabIndex={-1}
      data-scene="inside"
      data-problem={problem.id}
      data-stop={stop.id}
      data-step={asked ? shot.key : 'check'}
    >
      <h1 className="sr">{title}: শরীরে যা হয়</h1>
      <SceneView
        state={state}
        motion
        speed={1}
        selected={null}
        isolated={null}
        overrides={{}}
        cut={null}
        still={data.stills[shot.moment] ?? 'what-1'}
        places={places}
        casting={cast}
        tools={false}
        inset={inset}
        onSelect={() => {}}
        engine={spots.ref}
        beats
      />
      <p className="stage-tag">
        <b>{title}</b>
        <span>সরল করা ছবি</span>
      </p>
      <div className="over" ref={over}>
        {!asked ? (
          <>
            <div className="heard" aria-live="polite">
              <p className="kind">আগে এটুকু দেখুন</p>
              <ul className="alarms">
                {alarms.map((a) => (
                  <li key={a}>{data.alarms[a]!.text}</li>
                ))}
              </ul>
            </div>
            <div className="then">
              <a className="btn call" href="tel:999">
                <Icon name="phone" /> ৯৯৯
              </a>
              <button className="btn glass" onClick={() => setAsked(true)}>
                এমন কিছু নেই, দেখান
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="heard" aria-live="polite" data-kind={shot.key}>
              <p className="kind">
                {stop.name} · {shot.label}
              </p>
              <p>{shot.text}</p>
              {shot.key === 'doctor' && last && harm && <p>{data.alarms.harm!.text}</p>}
            </div>
            {last && (
              <div className="then">
                {harm && (
                  <a className="btn" href="#/help/alone">
                    <Pic name="together" /> একা থাকবেন না
                  </a>
                )}
                <a className="btn" href={`#/lesson/${problem.id}`}>
                  <Icon name="play" fill /> গল্পে দেখুন, পথ কী
                </a>
                <a className="btn quiet" href="#/calm">
                  <Pic name="lily" /> একটু শান্ত হই
                </a>
              </div>
            )}
            <div className="spots in-row" ref={row} role="group" aria-label="কোথায় কী হয়">
              {stops.map((s, i) => (
                <button key={s.id} aria-pressed={i === at[0]} onClick={() => setAt([i, 0])}>
                  {s.name}
                </button>
              ))}
            </div>
            <ol className="steps" aria-label="ধাপ">
              {stop.shots.map((f, i) => (
                <li key={f.key}>
                  <button
                    aria-label={`ধাপ ${bn(i + 1)}: ${f.label}`}
                    aria-current={i === at[1] ? 'step' : undefined}
                    onClick={() => setAt([at[0], i])}
                  >
                    <i style={{ transform: `scaleX(${i <= at[1] ? 1 : 0})` }} />
                  </button>
                </li>
              ))}
            </ol>
            <div className="dock" role="group" aria-label="আগের ও পরের ধাপ">
              <button className="icon" onClick={() => go(-1)} disabled={at[0] === 0 && at[1] === 0} aria-label="আগের ধাপ">
                <Icon name="prev" fill />
                <small>আগের</small>
              </button>
              <button className="icon main" onClick={() => go(1)} disabled={last} aria-label="পরের ধাপ">
                <Icon name="next" fill />
              </button>
              <button
                className="icon"
                onClick={() => {
                  hush();
                  setSheet(true);
                }}
                aria-label="আরও জানুন"
              >
                <Icon name="more" />
                <small>আরও</small>
              </button>
            </div>
          </>
        )}
      </div>
      {sheet && (
        <Sheet title={title} onClose={() => setSheet(false)}>
          <p>সবার সব লক্ষণ থাকে না। একটা মিললেই এই সমস্যা, এমনও নয়। ডাক্তার দেখে বলবেন।</p>
          {data.signs.some((s) => s.id === stop.id) && (
            <p>
              <a className="btn quiet" href={`#/body/${stop.id}`}>
                {stop.name}: কেন হয়, কী করবেন
              </a>
            </p>
          )}
          <h3>এই ধাপের সূত্র</h3>
          <SourceList ids={[...new Set(shot.evidence)]} />
          <details>
            <summary>বাকি সব সূত্র</summary>
            <SourceList ids={[...new Set(stops.flatMap((s) => s.shots.flatMap((x) => x.evidence)))]} />
          </details>
          <p className="fine">কোনো মনোরোগ বিশেষজ্ঞ বা মনোবিজ্ঞানী এখনো এটা দেখে দেননি।</p>
        </Sheet>
      )}
    </main>
  );
}
