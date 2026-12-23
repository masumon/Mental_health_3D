import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { PART, loadLesson } from '../content';
import family from '../content/family.json';
import type { AnatomyEngine } from '../engine/AnatomyEngine';
import type { PartMode, Physiology } from '../engine/types';
import { LessonPlayer } from '../lesson/player';
import { askState, resolveState } from '../lesson/resolve';
import type { Cue, Lesson } from '../lesson/schema';
import { hush, say } from '../narration/say';
import { createVoices, onVoicesChanged } from '../narration/voices';
import type { PlaceId } from '../stage/places/ids';
import { duckAmbient, setPlaceSound, setTone } from '../world/ambient';
import type { Nature } from '../world/sound';
import { LayerSheet, PartCard, ReviewNote, SettingsSheet, Sheet, SoundChoices, SourceList, VoiceHelp } from './common';
import { Icon } from './icons';
import { Ask } from './Interactions';
import { keepPlace } from './place';
import { SceneView } from './SceneView';
import { bn, getSettings, updateSettings, useSettings } from './settings';

const LOOP = ['শরীরের অনুভূতি', 'ভয়ংকর অর্থ করা', 'ভয় বাড়ে', 'শরীরের সাড়া বাড়ে'];
const SPEEDS = [0.75, 1, 1.25, 1.5];
/** What the place itself sounds like. The room of a mess at night has crickets outside, a tea stall has morning birds. */
const SOUND: Record<PlaceId, Nature | null> = { mess: 'night', tong: 'morning', stall: 'morning', chamber: 'off', bus: 'off', uthan: 'morning', raat: 'night', aal: 'morning', campus: 'morning', ghor: 'morning', bela: 'morning', shopno: 'night', khat: 'night', khata: 'morning', kone: 'morning', bhara: 'off', ghupchi: 'off', rodela: 'morning', kol: 'night', mor: 'off', baranda: 'morning', nishi: 'night', akika: 'morning', sanjh: 'night', ranna: 'morning', bikel: 'night', boighor: 'off', badh: 'off', brishti: 'rain', sokal: 'morning', atur: 'night', bhor: 'morning', tuni: 'night', dawa: 'morning', shekal: 'morning', chhauni: 'off', heshel: 'morning', nishut: 'night', bidesh: 'off', bojha: 'night', ghat: 'night', sondhya: 'night', porar: 'night', maath: 'morning', dokan: 'off', khola: 'morning' };

export function LessonPage({ id, from }: { id: string; from?: string }) {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true;
    setError(false);
    loadLesson(id).then((l) => live && setLesson(l), (e) => { console.error(e); if (live) setError(true); });
    return () => { live = false; };
  }, [id, attempt]);

  if (error) return <main className="page" tabIndex={-1}><div role="alert"><h1>পাঠটি আনা যায়নি</h1><p>ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।</p><button className="btn" onClick={() => setAttempt((n) => n + 1)}>আবার চেষ্টা</button></div></main>;
  if (!lesson) return <main className="page" role="status"><p>পাঠ আসছে…</p></main>;
  return <Stage lesson={lesson} from={from} />;
}

/** The scene fills the screen. Voice explains it; writing appears only where it is needed. */
function Stage({ lesson, from }: { lesson: Lesson; from?: string }) {
  const settings = useSettings();
  const player = useMemo(() => {
    const s = getSettings();
    const p = new LessonPlayer(lesson, createVoices(), { speed: s.speed, muted: s.muted, volume: s.volume });
    const at = lesson.scenes.findIndex((x) => x.id === from);
    if (at > 0) p.goTo(at);
    return p;
  }, [lesson]);
  const snap = useSyncExternalStore(player.subscribe, player.getSnapshot);
  const engine = useRef<AnatomyEngine | null>(null);
  const over = useRef<HTMLDivElement>(null);
  const [inset, setInset] = useState(0);
  const [begun, setBegun] = useState(false);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [isolated, setIsolated] = useState<string | null>(null);
  const [overrides, setOverrides] = useState<Record<string, PartMode>>({});
  const [cut, setCut] = useState<number | null>(null);
  const [sheet, setSheet] = useState<'more' | 'layers' | 'settings' | 'sources' | null>(null);
  const [body, setBody] = useState<Partial<Physiology> | null>(null);
  const [cue, setCue] = useState<Cue | undefined>();
  const [found, setFound] = useState<'no' | 'yes' | 'wrong'>('no');
  const [touched, setTouched] = useState<{ mark: string } | null>(null);
  const [voiceOk, setVoiceOk] = useState(() => player.hasVoice());

  const scene = lesson.scenes[snap.scene]!;
  const segment = scene.segments[snap.segment]!;
  const task = snap.status === 'interaction' ? scene.interaction : undefined;
  const base = useMemo(() => (task ? askState(scene, cue) : resolveState(scene, snap.segment)), [scene, snap.segment, task, cue]);
  const state = useMemo(() => (body ? { ...base, physiology: { ...base.physiology, ...body }, ease: 2 } : base), [base, body]);
  const places = useMemo(() => {
    const all = lesson.scenes.flatMap((s) => s.state.stage?.place ?? []);
    const first = lesson.scenes[snap.scene]!.state.stage?.place;
    return [...new Set(first ? [first, ...all] : all)];
  }, [lesson]);
  const playing = snap.status === 'playing';
  const place = scene.state.stage?.place;
  const part = selected && !task ? PART.get(selected) : undefined;
  const caption = base.overlay !== null || settings.captions === 'on' || (settings.captions === 'auto' && (!snap.voice || snap.muted));

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      player.tick(Math.min(0.25, (now - last) / 1000));
      last = now;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const away = () => { if (document.hidden) player.pause(); };
    document.addEventListener('visibilitychange', away);
    const off = onVoicesChanged(() => { player.retryVoices(); setVoiceOk(player.hasVoice()); });
    const late = setTimeout(() => setVoiceOk(player.hasVoice()), 1500);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(late);
      document.removeEventListener('visibilitychange', away);
      off();
      hush();
      player.dispose();
    };
  }, [player]);
  useEffect(() => {
    document.documentElement.dataset.place = snap.status === 'ended' ? 'page' : 'stage';
    return () => { document.documentElement.dataset.place = 'page'; };
  }, [snap.status === 'ended']);
  useEffect(() => { if (place) setPlaceSound(SOUND[place]); return () => setPlaceSound(null); }, [place]);
  useEffect(() => { if (!snap.voice) return; duckAmbient(true); return () => duckAmbient(false); }, [snap.voice !== null]);
  useEffect(() => { player.setVolume(settings.volume); }, [settings.volume]);
  useEffect(() => { player.setMuted(settings.muted); }, [settings.muted]);

  // Each step starts from the author's framing; personal layer choices last for one step.
  useEffect(() => { setOverrides({}); setCut(null); setBody(null); setCue(undefined); setFound('no'); setTouched(null); setSelected(null); setIsolated(null); }, [snap.scene]);
  useEffect(() => { if (begun && !lesson.sensitive) keepPlace({ lesson: lesson.id, scene: scene.id }); }, [begun, scene]);
  // Closing a part, or moving on, also ends the reading of that part.
  useEffect(() => () => { if (selected) hush(); }, [selected]);

  // The picture is composed in the part of the screen that words and buttons leave free.
  useEffect(() => {
    const el = over.current;
    if (!el) return;
    let t = 0;
    const see = new ResizeObserver(() => { clearTimeout(t); t = window.setTimeout(() => setInset(Math.round(el.offsetHeight / 12) * 12), 120); });
    see.observe(el);
    return () => { clearTimeout(t); see.disconnect(); };
  }, [begun, snap.status === 'ended']);

  useEffect(() => {
    if (!begun) return;
    const key = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('button, input, a, summary, dialog')) return;
      if (e.key === ' ') { e.preventDefault(); player.toggle(); }
      if (e.key === 'n') player.next();
      if (e.key === 'p') player.previous();
      if (e.key === 'm') toggleMute();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  const start = () => { setTone(null); setBegun(true); if (ready) player.play(); };
  const toggleMute = () => { player.setMuted(!snap.muted); updateSettings({ muted: !snap.muted }); };
  const onSelect = (id: string | null) => {
    if (!begun) return;
    if (task?.type === 'find' && id) { setFound(id === task.target ? 'yes' : 'wrong'); setSelected(id); return; }
    if (task) return;
    if (id) player.pause();
    setSelected(id);
    if (!id) setIsolated(null);
  };
  const setSpeed = (v: number) => { player.setSpeed(v); updateSettings({ speed: v }); };

  if (snap.status === 'ended') return <End lesson={lesson} onScene={(id) => { player.goTo(lesson.scenes.findIndex((s) => s.id === id)); setReady(false); }} />;

  return (
    <main className="lesson" tabIndex={-1} data-status={begun ? snap.status : 'intro'} data-scene={scene.id} data-segment={segment.id}>
      <h1 className="sr">{lesson.title}</h1>
      <SceneView state={state} motion={!begun || playing || !!task} speed={snap.speed} selected={selected} isolated={isolated} overrides={overrides} cut={cut} still={segment.id}
        places={places} casting={lesson.casting} inset={inset} beats={begun} tools={false} onSelect={onSelect} onTouch={(mark) => setTouched({ mark })} engine={engine}
        onReady={() => { setReady(true); if (begun) player.play(); }} />
      <div className="edges" style={{ opacity: state.narrow }} aria-hidden="true" />
      <div className="chapter" key={scene.id} aria-hidden="true">{begun && <span>{scene.title}</span>}</div>
      <p className="stage-tag">সরল করা দৃশ্য</p>
      <div className="over" ref={over} data-intro={!begun}>
        {!begun ? (
          <section className="intro">
            <h2>{lesson.subtitle}</h2>
            <p>{lesson.contentNote}</p>
            <button className="btn big" onClick={start}><Icon name="play" fill /> {from ? 'এখান থেকে দেখি' : 'শুরু করি'}</button>
            <a className="before" href="#/calm"><Icon name="leaf" />এখন এমন হচ্ছে? আগে শান্ত হই</a>
            {from && <ReviewNote />}
            <small>{bn(Math.round(lesson.duration / 60))} মিনিট। যেকোনো সময় থামা বা কোনো দৃশ্য এড়িয়ে যাওয়া যায়।</small>
          </section>
        ) : (
          <>
            {part ? (
              <PartCard part={part} isolated={isolated === part.id} onIsolate={() => setIsolated(isolated ? null : part.id)} onClose={() => onSelect(null)}
                onSpeak={voiceOk && !snap.muted ? () => say([{ id: `part-${part.id}`, text: `${part.name}। ${part.info}` }]) : null} />
            ) : task ? (
              <Ask key={scene.id} id={scene.id} task={task} found={found} touched={touched} foundName={selected ? PART.get(selected)?.name : undefined} onCue={setCue} onBody={setBody} onNext={() => player.next()} />
            ) : (
              <>
                {base.overlay === 'emergency' && <a className="btn call" href="tel:999"><Icon name="phone" /> ৯৯৯</a>}
                {base.overlay === 'alone' && <a className="btn call" href="#/help/alone"><Icon name="together" /> এখনই সাহায্য</a>}
                {state.loop && <ol className="loop" aria-label="ভয়ের চক্র">{LOOP.map((t, i) => <li key={t} aria-current={state.loop === i + 1 ? 'step' : undefined}>{t}</li>)}</ol>}
                {caption && <p className="caption" data-voice={segment.voice ?? 'narrator'} aria-live="off">{segment.text}</p>}
                {snap.status === 'paused' && ready && <p className="rest"><span>থেমে থাকাও ঠিক আছে।</span> <a href="#/calm">একটু শান্ত হই</a> <a href="#/">আজ এটুকুই</a></p>}
              </>
            )}
            <ol className="steps" aria-label="পাঠের ধাপ">
              {lesson.scenes.map((s, i) => (
                <li key={s.id}>
                  <button aria-label={`ধাপ ${bn(i + 1)}: ${s.title}`} aria-current={i === snap.scene ? 'step' : undefined} onClick={() => player.goTo(i)}>
                    <i style={{ transform: `scaleX(${i < snap.scene ? 1 : i === snap.scene ? snap.progress : 0})` }} />
                  </button>
                </li>
              ))}
            </ol>
            <div className="dock" role="group" aria-label="পাঠ নিয়ন্ত্রণ">
              <a className="icon" href="#/calm" aria-label="একটু শান্ত হই"><Icon name="leaf" /><small>শান্ত</small></a>
              <button className="icon" onClick={() => player.previous()} aria-label="আগের ধাপ"><Icon name="prev" fill /><small>আগের</small></button>
              <button className="icon main" onClick={() => { setSelected(null); setIsolated(null); player.toggle(); }} aria-label={playing ? 'থামান' : 'চালান'}><Icon name={playing ? 'pause' : 'play'} fill={!playing} /><small>{playing ? 'থামান' : 'চালান'}</small></button>
              <button className="icon" onClick={() => player.next()} aria-label="পরের ধাপ"><Icon name="next" fill /><small>পরের</small></button>
              <button className="icon" onClick={() => setSheet('more')} aria-label="আরও"><Icon name="more" /><small>আরও</small></button>
            </div>
          </>
        )}
      </div>
      {sheet === 'more' && (
        <Sheet title="আরও" onClose={() => setSheet(null)}>
          <div className="row">
            <button className="btn quiet" onClick={toggleMute} aria-pressed={snap.muted}><Icon name={snap.muted ? 'mute' : 'volume'} />{snap.muted ? 'কণ্ঠ বন্ধ আছে' : 'কণ্ঠ চালু আছে'}</button>
            <button className="btn quiet" onClick={() => updateSettings({ captions: caption ? 'off' : 'on' })} aria-pressed={caption}><Icon name="captions" />কথার লেখা</button>
            <button className="btn quiet" onClick={() => { setSheet(null); player.replayScene(); }}><Icon name="replay" />এই ধাপ আবার</button>
          </div>
          {!voiceOk && <VoiceHelp />}
          <fieldset className="seg"><legend>কথার গতি</legend>
            {SPEEDS.map((v) => <label key={v}><input type="radio" name="speed" checked={snap.speed === v} onChange={() => setSpeed(v)} /><span>{v === 1 ? 'সাধারণ' : `${bn(v)}×`}</span></label>)}
          </fieldset>
          <label className="range">কণ্ঠের জোর<input type="range" min={0} max={1} step={0.1} value={snap.muted ? 0 : snap.volume} onChange={(e) => { const v = Number(e.target.value); updateSettings({ volume: v || 1, muted: v === 0 }); if (v) { player.setVolume(v); player.setMuted(false); } else player.setMuted(true); }} /></label>
          <fieldset className="seg"><legend>দৃশ্যটা কাছে বা দূরে</legend>
            <button className="btn quiet" onClick={() => engine.current?.zoomBy(0.8)} aria-label="কাছে আনুন"><Icon name="plus" /></button>
            <button className="btn quiet" onClick={() => engine.current?.zoomBy(1.25)} aria-label="দূরে নিন"><Icon name="minus" /></button>
            <button className="btn quiet" onClick={() => engine.current?.resetView()} aria-label="আগের দৃশ্যে ফিরুন"><Icon name="reset" /></button>
            <button className="btn quiet" onClick={() => setSheet('layers')}><Icon name="layers" />স্তর</button>
          </fieldset>
          <SoundChoices />
          <div className="row"><button className="link" onClick={() => setSheet('sources')}>এই ধাপের সূত্র</button><button className="link" onClick={() => setSheet('settings')}>সব সেটিংস</button></div>
          <p className="fine">{scene.note} {lesson.disclaimer}</p>
        </Sheet>
      )}
      {sheet === 'layers' && <LayerSheet parts={state.parts} overrides={overrides} cut={cut ?? state.cut} onChange={setOverrides} onCut={setCut} onReset={() => { setOverrides({}); setCut(null); }} onClose={() => setSheet(null)} />}
      {sheet === 'settings' && <SettingsSheet voice={voiceOk} onClose={() => setSheet(null)} />}
      {sheet === 'sources' && <Sheet title={`সূত্র: ${scene.title}`} onClose={() => setSheet(null)}><SourceList ids={scene.segments.flatMap((g) => g.evidence)} /></Sheet>}
    </main>
  );
}

function End({ lesson, onScene }: { lesson: Lesson; onScene: (id: string) => void }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const top = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (!lesson.sensitive) keepPlace(null); top.current?.focus(); window.scrollTo(0, 0); }, []);
  return (
    <main className="page end" tabIndex={-1}>
      <h1 ref={top} tabIndex={-1}>আজ এটুকুই যথেষ্ট</h1>
      <ul className="cards">{lesson.summary.map((s) => <li key={s.text}><img src={`${import.meta.env.BASE_URL}fallback/${s.still}.webp`} alt="" loading="lazy" /><span>{s.text}</span></li>)}</ul>
      <section className="then-what" aria-labelledby="then">
        <h2 id="then">আপনি একা নন। সাহায্য আছে।</h2>
        <ul className="tiles">
          <li><a className="tile" href="#/help/doctor"><Icon name="doctor" /><b>ডাক্তার দেখাতে চাই</b></a></li>
          <li><a className="tile" href="#/help/talk"><Icon name="talk" /><b>কারও সঙ্গে কথা বলি</b></a></li>
          {lesson.sensitive
            ? <li><a className="tile" href="#/help/danger"><Icon name="emergency" /><b>এখনই বিপদ হলে</b></a></li>
            : !family.never.includes(lesson.id) && <li><a className="tile" href={`#/family/${lesson.id}`}><Icon name="show" /><b>কাছের মানুষকে দেখাই</b></a></li>}
          <li><a className="tile" href="#/calm"><Icon name="leaf" /><b>একটু শান্ত হই</b></a></li>
        </ul>
        <p className="row"><button className="btn quiet" onClick={() => onScene(lesson.scenes[0]!.id)}><Icon name="replay" />আবার দেখি</button></p>
      </section>
      <a className="lowline" href="#/help/alone">আর বাঁচতে ইচ্ছে করছে না? এখানে চাপুন</a>
      <details><summary>কতটা বুঝলাম</summary>
        <p className="fine">এটি শুধু শেখার জন্য। এখান থেকে কোনো রোগ মাপা হয় না, উত্তরও কোথাও রাখা হয় না।</p>
        {lesson.checks.map((c) => {
          const a = answers[c.id];
          return (
            <fieldset key={c.id} className="quiz">
              <legend>{c.question}</legend>
              {c.options.map((o, i) => (
                <label key={o} data-state={a === undefined ? '' : i === c.answer ? 'right' : i === a ? 'wrong' : ''}>
                  <input type="radio" name={c.id} checked={a === i} onChange={() => setAnswers({ ...answers, [c.id]: i })} />{o}
                </label>
              ))}
              <div aria-live="polite">{a !== undefined && <p><b>{a === c.answer ? 'ঠিক।' : 'আরেকবার ভাবুন।'}</b> {c.explain} <button className="link" onClick={() => onScene(c.scene)}>দৃশ্যটা আবার দেখি</button></p>}</div>
            </fieldset>
          );
        })}
      </details>
      <details><summary>শব্দের মানে</summary><dl>{lesson.keyTerms.map((k) => <div key={k.term}><dt>{k.term} <span lang="en">{k.en}</span></dt><dd>{k.meaning}</dd></div>)}</dl></details>
      <details><summary>সূত্র</summary><SourceList ids={lesson.scenes.flatMap((s) => s.segments.flatMap((g) => g.evidence))} /></details>
      <p className="fine">{lesson.disclaimer}</p>
    </main>
  );
}
