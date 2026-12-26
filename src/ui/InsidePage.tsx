import { useEffect, useMemo, useRef, useState } from 'react';
import type { AgeId } from '../body/picture.mjs';
import { BODY, moment } from '../content';
import { MORE, withLayers } from '../content/bodyLayers';
import type { Cause, Inside, InsideData } from '../content/inside';
import type { AnatomyEngine } from '../engine/AnatomyEngine';
import type { SceneState } from '../engine/types';
import { hush, say } from '../narration/say';
import { Sheet, SourceList } from './common';
import { find, framesOf } from './frames';
import { Icon, Pic } from './icons';
import { Who } from './Who';
import { ProblemPage } from './ProblemPage';
import { SceneView } from './SceneView';
import { bn, useSettings } from './settings';
import { useBody, useEnlarged, useInside, useLayers, useSex } from './useInside';

/** "What is happening inside me, and why": one feeling, told by the moving body in a few short steps. `#/body/<id>` */
export const InsidePage = ({ id }: { id: string }) => (id.startsWith('of-') ? <ProblemPage id={id.slice(3)} /> : <Feeling id={id} />);

function Feeling({ id }: { id: string }) {
  useEnlarged();
  const { data, failed, again } = useInside();
  const x = data && find(data, id);
  if (data && x) return <Player x={x} data={data} />;
  return (
    <main className="lesson where" tabIndex={-1} data-scene="inside">
      <div className="over">
        <div className="heard" aria-live="polite">
          {failed ? <p>এই অংশটা আসেনি। ইন্টারনেট এলে আবার চেষ্টা করুন।</p> : data ? <p>এই পাতাটি নেই।</p> : <p>আসছে…</p>}
          {(failed || data) && (
            <p className="then">
              {failed && (
                <button className="btn" onClick={again}>
                  আবার চেষ্টা
                </button>
              )}
              <a className={failed ? 'btn quiet' : 'btn'} href="#/inside">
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

function Player({ x, data }: { x: Inside; data: InsideData }) {
  const engine = useRef<AnatomyEngine | null>(null);
  const over = useRef<HTMLDivElement>(null);
  const [inset, setInset] = useState(0);
  /** Signs that can also be an emergency ask about that first. */
  const [asked, setAsked] = useState(!x.check);
  const [age, setAge] = useState<AgeId>(x.age ?? 'adult');
  const [sex, setSex] = useSex();
  const seen = useBody(age, x.body ? 'woman' : sex, x.body);
  const [at, setAt] = useState(0);
  /** Where the voice was last asked to start. A new object starts it again, even at the same step. */
  const [start, setStart] = useState({ from: 0 });
  const [sheet, setSheet] = useState(false);
  const { muted } = useSettings();
  const frames = useMemo(() => framesOf(x, data), [x, data]);
  const frame = frames[at]!;
  const last = at === frames.length - 1;
  const shown = asked ? frame.moment : 'at-rest';
  const [live, setLive] = useState(0);
  const [layers] = useLayers(engine, asked && frames.some((f) => f.moment in MORE), live);
  const state = useMemo<SceneState>(() => {
    const m = layers === 'here' ? withLayers(shown, moment(shown, age)) : moment(shown, age);
    return { ...m, view: seen(m.view) };
  }, [shown, age, seen, layers]);
  const alarms = (x.doctor?.alarms ?? []).filter((a) => a !== 'harm').map((a) => data.alarms[a]!.text);
  const harm = x.doctor?.alarms.includes('harm');
  const who = BODY.ages.find((a) => a.id === age)!;

  useEffect(() => {
    const o = new ResizeObserver(() => setInset(over.current?.offsetHeight ?? 0));
    if (over.current) o.observe(over.current);
    return () => o.disconnect();
  }, []);
  // With a voice the steps go on by themselves. Without one, each waits for a tap, so nobody has to read fast.
  useEffect(() => {
    if (!asked) {
      say([{ id: `inside-${x.id}-check`, text: `আগে এটুকু দেখুন। ${alarms.join('। ')}। এমন হলে দেরি নয়, ৯৯৯।` }], {});
      return hush;
    }
    const rest = frames.slice(start.from);
    say(
      rest.map((f) => ({ id: `inside-${x.id}-${f.key}`, text: f.lines.map((l) => (l.tag ? `${l.tag}: ${l.text}` : l.text)).join(' ') })),
      { line: (i) => setAt(start.from + i) },
    );
    return hush;
    // The warning text is fixed for one sign.
  }, [asked, start, frames, muted, x.id]);
  const go = (i: number) => {
    const to = Math.max(0, Math.min(frames.length - 1, i));
    setAt(to);
    setStart({ from: to });
  };

  return (
    <main className="lesson where inside" tabIndex={-1} data-scene="inside" data-sign={x.id} data-step={asked ? frame.key : 'check'}>
      <h1 className="sr">{x.name}</h1>
      <SceneView
        state={state}
        motion
        speed={1}
        selected={null}
        isolated={null}
        overrides={{}}
        cut={null}
        still={data.stills[shown] ?? 'what-1'}
        tools={false}
        inset={inset}
        onSelect={() => {}}
        engine={engine}
        onReady={() => setLive((n) => n + 1)}
        beats
      />
      <p className="stage-name">{x.name}</p>
      <div className="over" ref={over}>
        <p className="stage-tag">সরল করা ছবি</p>
        {!asked ? (
          <>
            <div className="heard" aria-live="polite">
              <p className="kind">আগে এটুকু দেখুন</p>
              <ul className="alarms">
                {alarms.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="then">
              <a className="btn call" href="tel:999">
                <Icon name="phone" /> ৯৯৯
              </a>
              <button className="btn quiet" onClick={() => setAsked(true)}>
                এমন কিছু নেই, দেখান
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Whose body stands above, folded so that the picture keeps the screen; the words are right over the buttons that move them. */}
            {!x.age && at < x.steps.length && x.group !== 'life' && (
              <details className="whose">
                <summary>
                  কার শরীর: {who.name}
                  {!x.body && age !== 'child' && (sex === 'man' ? ', পুরুষ' : ', নারী')}
                </summary>
                <Who age={age} setAge={setAge} sex={x.body ? undefined : sex} setSex={setSex} />
              </details>
            )}
            {age !== 'adult' && at === 0 && (
              <p className="age-note" aria-live="polite">
                {who.lines[0]}
              </p>
            )}
            <div className="heard" aria-live="polite" data-kind={frame.kind}>
              <p className="kind">{frame.label}</p>
              {frame.lines.map((l) => (
                <p key={l.text}>
                  {l.tag && <small>{l.tag}</small>}
                  {l.text}
                </p>
              ))}
              {frame.kind === 'doctor' && alarms.length > 0 && !x.check && (
                <ul className="alarms">
                  {alarms.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
              {frame.kind === 'doctor' && harm && <p>{data.alarms.harm!.text}</p>}
            </div>
            {(frame.kind === 'doctor' || last) && (
              <div className="then">
                {frame.kind === 'doctor' && (alarms.length > 0 || harm) && (
                  <a className="btn call" href="tel:999">
                    <Icon name="phone" /> ৯৯৯
                  </a>
                )}
                {frame.kind === 'doctor' && harm && (
                  <a className="btn call" href="#/help/alone">
                    <Pic name="together" /> একা থাকবেন না
                  </a>
                )}
                {last && (
                  <a className="btn" href="#/calm">
                    <Pic name="lily" /> একটু শান্ত হই
                  </a>
                )}
                {last && (
                  <a className="btn quiet" href="#/inside">
                    আর কী মেলে?
                  </a>
                )}
              </div>
            )}
            <ol className="steps" aria-label="ধাপ">
              {frames.map((f, i) => (
                <li key={f.key}>
                  <button aria-label={`ধাপ ${bn(i + 1)}: ${f.label}`} aria-current={i === at ? 'step' : undefined} onClick={() => go(i)}>
                    <i style={{ transform: `scaleX(${i <= at ? 1 : 0})` }} />
                  </button>
                </li>
              ))}
            </ol>
            <div className="dock" role="group" aria-label="আগের ও পরের ধাপ">
              <button className="icon" onClick={() => go(at - 1)} disabled={at === 0} aria-label="আগের ধাপ">
                <Icon name="prev" fill />
                <small>আগের</small>
              </button>
              <button className="icon" onClick={() => go(at)} aria-label="এই ধাপ আবার">
                <Icon name="replay" />
                <small>আবার</small>
              </button>
              <button className="icon main" onClick={() => go(at + 1)} disabled={last} aria-label="পরের ধাপ">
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
      {sheet && <More x={x} data={data} age={age} momentId={frame.moment} evidence={frame.evidence} onClose={() => setSheet(false)} />}
    </main>
  );
}

/** Everything that would crowd the picture: other causes, what is certain and what is not, and where it comes from. */
function More({
  x,
  data,
  age,
  momentId,
  evidence,
  onClose,
}: {
  x: Inside;
  data: InsideData;
  age: AgeId;
  momentId: string;
  evidence: string[];
  onClose: () => void;
}) {
  const causes = data.causes.filter((c) => c.signs.includes(x.id));
  const sign = data.signs.includes(x);
  const m = BODY.moments[momentId]!;
  const who = BODY.ages.find((a) => a.id === age)!;
  return (
    <Sheet title={x.name} onClose={onClose}>
      {sign && (
        <section>
          <h3>শরীরের কারণও হতে পারে</h3>
          <p className="fine">এটা রোগ মাপে না। ডাক্তার দেখে, দরকারে পরীক্ষা করে বলবেন।</p>
          {causes.map((c) => (
            <CauseRow key={c.id} c={c} />
          ))}
          <h4>{data.sooner.title}</h4>
          <ul>
            {data.sooner.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>
      )}
      <section>
        <h3>কতটা জানা</h3>
        <p>
          <b>ভালো জানা:</b> {x.known.sure}
        </p>
        <p>
          <b>পুরো জানা নেই:</b> {x.known.unsure}
        </p>
        <p>
          <b>এই ছবিতে সরল করা:</b> {m.simple}
        </p>
      </section>
      <section>
        <h3>{who.name}</h3>
        {who.lines.map((l) => (
          <p key={l}>{l}</p>
        ))}
        <p className="fine">{who.simple}</p>
      </section>
      <details>
        <summary>এই ধাপের সূত্র</summary>
        <SourceList ids={[...new Set([...evidence, ...m.evidence, ...x.steps.flatMap((s) => MORE[s.moment ?? '']?.evidence ?? [])])]} />
      </details>
      <details>
        <summary>বাকি সব সূত্র</summary>
        <SourceList
          ids={[
            ...x.steps.flatMap((s) => s.evidence),
            ...(x.doctor?.evidence ?? []),
            ...(x.doctor?.alarms ?? []).flatMap((a) => data.alarms[a]!.evidence),
            ...(x.family?.evidence ?? []),
            ...who.evidence,
            ...(sign ? [...data.sooner.evidence, ...causes.flatMap((c) => c.evidence)] : []),
          ]}
        />
      </details>
      <p className="fine">কোনো মনোরোগ বিশেষজ্ঞ বা মনোবিজ্ঞানী এখনো এটা দেখে দেননি।</p>
    </Sheet>
  );
}

const CauseRow = ({ c }: { c: Cause }) => (
  <details className="cause">
    <summary>{c.name}</summary>
    <p>{c.feels}</p>
    <p>{c.why}</p>
    <p>
      <b>ডাক্তারের কাছে:</b> {c.asks}
    </p>
  </details>
);
