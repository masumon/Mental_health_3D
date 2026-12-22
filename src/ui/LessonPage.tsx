import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import type { AnatomyEngine } from '../engine/AnatomyEngine';
import type { PartMode, Physiology } from '../engine/types';
import { PART, loadLesson } from '../content';
import type { Lesson } from '../lesson/schema';
import { LessonPlayer } from '../lesson/player';
import { resolveState } from '../lesson/resolve';
import { createVoices, onVoicesChanged } from '../narration/voices';
import { EmergencyBlock, LayerSheet, PartCard, ReviewNote, SettingsSheet, Sheet, SourceList, VoiceHelp } from './common';
import { Icon } from './icons';
import { SceneView } from './SceneView';
import { bn, getSettings, updateSettings, useSettings } from './settings';

const LOOP = ['শরীরের অনুভূতি', 'ভয়ংকর অর্থ করা', 'ভয় বাড়ে', 'শরীরের সাড়া আরও বাড়ে'];
const SPEEDS = [0.75, 1, 1.25, 1.5];

export function LessonPage({ id }: { id: string }) {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [begun, setBegun] = useState(false);
  useEffect(() => {
    let live = true;
    setError(false);
    loadLesson(id).then((l) => live && setLesson(l), (e) => { console.error(e); if (live) setError(true); });
    return () => { live = false; };
  }, [id, attempt]);

  if (error) return <main className="page" tabIndex={-1}><div role="alert"><h1>পাঠটি আনা যায়নি</h1><p>internet সংযোগ দেখে আবার চেষ্টা করুন।</p><button className="btn" onClick={() => setAttempt((n) => n + 1)}>আবার চেষ্টা</button></div></main>;
  if (!lesson) return <main className="page" role="status"><p>পাঠ আসছে…</p></main>;
  return begun ? <LessonPlayerView lesson={lesson} /> : <LessonIntro lesson={lesson} onStart={() => setBegun(true)} />;
}

function LessonIntro({ lesson, onStart }: { lesson: Lesson; onStart: () => void }) {
  return (
    <main className="page" tabIndex={-1}>
      <h1>{lesson.title}</h1>
      <p className="lead">{lesson.subtitle}</p>
      <p className="meta">{bn(Math.round(lesson.duration / 60))} মিনিট, {bn(lesson.scenes.length)}টি ধাপ</p>
      <div className="note"><p>{lesson.contentNote}</p></div>
      <div className="row"><button className="btn" onClick={onStart}><Icon name="play" fill /> পাঠ শুরু করুন</button><a className="btn quiet" href="#/safety"><Icon name="emergency" /> জরুরি সাহায্য</a></div>
      <h2>যা জানবেন</h2>
      <ul>{lesson.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
      <p>{lesson.disclaimer}</p>
      <ReviewNote />
    </main>
  );
}

function LessonPlayerView({ lesson }: { lesson: Lesson }) {
  const settings = useSettings();
  const player = useMemo(() => {
    const s = getSettings();
    return new LessonPlayer(lesson, createVoices(), { speed: s.speed, muted: s.muted, volume: s.volume });
  }, [lesson]);
  const snap = useSyncExternalStore(player.subscribe, player.getSnapshot);
  const engine = useRef<AnatomyEngine | null>(null);
  const opened = useRef(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [isolated, setIsolated] = useState<string | null>(null);
  const [overrides, setOverrides] = useState<Record<string, PartMode>>({});
  const [cut, setCut] = useState<number | null>(null);
  const [sheet, setSheet] = useState<'layers' | 'settings' | 'sources' | null>(null);
  const [compare, setCompare] = useState<Physiology | null>(null);
  const [found, setFound] = useState<'no' | 'yes' | 'wrong'>('no');
  const [voiceOk, setVoiceOk] = useState(() => player.hasVoice());

  const partVoice = useRef<ReturnType<typeof createVoices>[number] | null>(null);
  // Closing a part, or moving on, also ends the reading of that part.
  useEffect(() => () => { partVoice.current?.stop(); partVoice.current = null; }, [selected]);

  const scene = lesson.scenes[snap.scene]!;
  const segment = scene.segments[snap.segment]!;
  const base = useMemo(() => resolveState(scene, snap.segment), [scene, snap.segment]);
  const state = useMemo(() => (compare ? { ...base, physiology: compare } : base), [base, compare]);
  const playing = snap.status === 'playing';
  const interaction = snap.status === 'interaction' ? scene.interaction : undefined;

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      player.tick(Math.min(0.25, (now - last) / 1000));
      last = now;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const hidden = () => { if (document.hidden) player.pause(); };
    document.addEventListener('visibilitychange', hidden);
    const off = onVoicesChanged(() => { player.retryVoices(); setVoiceOk(player.hasVoice()); });
    const late = setTimeout(() => setVoiceOk(player.hasVoice()), 1500);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(late);
      document.removeEventListener('visibilitychange', hidden);
      off();
      player.dispose();
    };
  }, [player]);

  // Each step starts from the author's framing; personal layer choices last for one step.
  useEffect(() => { setOverrides({}); setCut(null); setCompare(null); setFound('no'); setSelected(null); setIsolated(null); }, [snap.scene]);

  useEffect(() => {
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

  const toggleMute = () => { player.setMuted(!snap.muted); updateSettings({ muted: !snap.muted }); };
  const onSelect = (id: string | null) => {
    if (interaction?.type === 'find' && id) {
      setFound(id === interaction.target ? 'yes' : 'wrong');
      setSelected(id);
      return;
    }
    if (id) player.pause();
    setSelected(id);
    if (!id) setIsolated(null);
  };
  const cycleSpeed = () => {
    const next = SPEEDS[(SPEEDS.indexOf(snap.speed) + 1) % SPEEDS.length]!;
    player.setSpeed(next);
    updateSettings({ speed: next });
  };
  const part = selected && !interaction ? PART.get(selected) : undefined;

  if (snap.status === 'ended') return <LessonEnd lesson={lesson} onScene={(id) => player.goTo(lesson.scenes.findIndex((s) => s.id === id))} />;

  return (
    <main className="lesson" tabIndex={-1} data-status={snap.status} data-scene={scene.id} data-segment={segment.id}>
      <h1 className="sr">{lesson.title}</h1>
      <SceneView state={state} motion={playing || snap.status === 'interaction' || compare !== null} speed={snap.speed} selected={selected} isolated={isolated}
        overrides={overrides} cut={cut} still={segment.id} onSelect={onSelect} onLayers={() => setSheet('layers')} engine={engine}
        onReady={() => { if (!opened.current) { opened.current = true; player.play(); } }} />
      <div className="panel">
        <ol className="steps" aria-label="পাঠের ধাপ">
          {lesson.scenes.map((s, i) => (
            <li key={s.id}>
              <button aria-label={`ধাপ ${bn(i + 1)}: ${s.title}`} aria-current={i === snap.scene ? 'step' : undefined} onClick={() => player.goTo(i)}>
                <i style={{ transform: `scaleX(${i < snap.scene ? 1 : i === snap.scene ? snap.progress : 0})` }} />
              </button>
            </li>
          ))}
        </ol>
        {part ? (
          <PartCard part={part} isolated={isolated === part.id} onIsolate={() => setIsolated(isolated ? null : part.id)} onClose={() => onSelect(null)}
            onSpeak={voiceOk && !snap.muted ? () => {
              partVoice.current?.stop();
              partVoice.current = createVoices().find((x) => x.canSpeak({ audio: null })) ?? null;
              partVoice.current?.speak({ text: `${part.name}। ${part.info}`, audio: null, rate: snap.speed, volume: snap.volume, onStart() {}, onEnd() {}, onError() {} });
            } : null} />
        ) : interaction ? (
          <section className="ask" aria-live="polite">
            <h2>নিজে দেখুন</h2>
            <p>{interaction.type === 'find' && found === 'yes' ? interaction.success : interaction.prompt}</p>
            {interaction.type === 'find' && found === 'wrong' && <p className="hint">এটি {PART.get(selected!)?.name}। আবার চেষ্টা করুন, মডেলের পাশের নামগুলোও স্পর্শ করা যায়।</p>}
            <div className="row">
              {interaction.type === 'compare' && [interaction.a, interaction.b].map((o) => (
                <button key={o.label} className="btn quiet" aria-pressed={compare === o.physiology} onClick={() => setCompare(o.physiology)}>{o.label}: {bn(o.physiology.heartRate)}</button>
              ))}
              <button className="btn" onClick={() => player.next()}>{interaction.type === 'find' && found !== 'yes' ? 'এড়িয়ে এগোন' : 'পরের ধাপ'}</button>
            </div>
          </section>
        ) : (
          <section className="speech">
            <h2><span>{bn(snap.scene + 1)}</span>{scene.title}</h2>
            {state.overlay === 'emergency' && <a className="btn call" href="tel:999"><Icon name="phone" /> জরুরি হলে ৯৯৯</a>}
            {state.loop && (
              <ol className="loop" aria-label="ভয়ের চক্র">
                {LOOP.map((t, i) => <li key={t} data-on={state.loop! > i} aria-current={state.loop === i + 1 ? 'step' : undefined}>{t}</li>)}
              </ol>
            )}
            {settings.captions && <p className="caption" aria-live="off">{segment.text}</p>}
            {scene.note && <p className="fine">{scene.note}</p>}
          </section>
        )}
        <div className="dock">
        <div className="transport" role="group" aria-label="পাঠ নিয়ন্ত্রণ">
          <button className="icon" onClick={() => player.previous()} aria-label="আগের ধাপ"><Icon name="prev" fill /></button>
          <button className="icon" onClick={() => player.replayScene()} aria-label="এই ধাপ আবার চালান"><Icon name="replay" /></button>
          <button className="icon main" onClick={() => { setSelected(null); setIsolated(null); player.toggle(); }} aria-label={playing ? 'থামান' : 'চালান'}><Icon name={playing ? 'pause' : 'play'} fill={!playing} /></button>
          <button className="icon text" onClick={cycleSpeed} aria-label={`গতি ${bn(snap.speed)} গুণ, বদলাতে চাপুন`}>{bn(snap.speed)}×</button>
          <button className="icon" onClick={() => player.next()} aria-label="পরের ধাপ"><Icon name="next" fill /></button>
        </div>
        <div className="minor">
          <button className="icon" onClick={toggleMute} aria-pressed={snap.muted} aria-label={snap.muted ? 'কণ্ঠ চালু করুন' : 'কণ্ঠ বন্ধ করুন'}><Icon name={snap.muted ? 'mute' : 'volume'} /></button>
          <input type="range" min={0} max={1} step={0.1} value={snap.muted ? 0 : snap.volume} aria-label="কণ্ঠের জোর"
            onChange={(e) => { const v = Number(e.target.value); player.setVolume(v); updateSettings({ volume: v, muted: v === 0 }); }} />
          <button className="icon" aria-pressed={settings.captions} onClick={() => updateSettings({ captions: !settings.captions })} aria-label="সাবটাইটেল"><Icon name="captions" /></button>
          <button className="icon" onClick={() => setSheet('settings')} aria-label="সেটিংস"><Icon name="settings" /></button>
          <button className="link" onClick={() => setSheet('sources')}>সূত্র</button>
        </div>
        </div>
        {!voiceOk && <details className="fine voice"><summary>বাংলা কণ্ঠ নেই, সাবটাইটেল চলছে</summary><VoiceHelp /></details>}
        <p className="fine">{lesson.disclaimer} <b>REVIEW REQUIRED</b></p>
      </div>
      {sheet === 'layers' && <LayerSheet parts={state.parts} overrides={overrides} cut={cut ?? state.cut} onChange={setOverrides} onCut={setCut} onReset={() => { setOverrides({}); setCut(null); }} onClose={() => setSheet(null)} />}
      {sheet === 'settings' && <SettingsSheet voice={voiceOk} onClose={() => setSheet(null)} />}
      {sheet === 'sources' && <SourcesSheet ids={scene.segments.flatMap((g) => g.evidence)} title={scene.title} onClose={() => setSheet(null)} />}
    </main>
  );
}

const SourcesSheet = ({ ids, title, onClose }: { ids: string[]; title: string; onClose: () => void }) => (
  <Sheet title={`সূত্র: ${title}`} onClose={onClose}><SourceList ids={ids} /></Sheet>
);

function LessonEnd({ lesson, onScene }: { lesson: Lesson; onScene: (id: string) => void }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const top = useRef<HTMLHeadingElement>(null);
  useEffect(() => { top.current?.focus(); window.scrollTo(0, 0); }, []);
  return (
    <main className="page" tabIndex={-1}>
      <h1 ref={top} tabIndex={-1}>পাঠ শেষ</h1>
      <h2>মনে রাখার কথা</h2>
      <ul>{lesson.summary.map((s) => <li key={s}>{s}</li>)}</ul>
      <h2>বুঝলেন কি না দেখুন</h2>
      <p className="fine">এটি শুধু শেখার জন্য। এখান থেকে কোনো রোগ বা মানসিক অবস্থা মাপা হয় না, উত্তরও কোথাও রাখা হয় না।</p>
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
            <div aria-live="polite">{a !== undefined && <p><b>{a === c.answer ? 'ঠিক।' : 'আরেকবার ভাবুন।'}</b> {c.explain} <button className="link" onClick={() => onScene(c.scene)}>ধাপটি আবার দেখুন</button></p>}</div>
          </fieldset>
        );
      })}
      <h2>পরিভাষা</h2>
      <dl>{lesson.keyTerms.map((k) => <div key={k.term}><dt>{k.term} <span lang="en">{k.en}</span></dt><dd>{k.meaning}</dd></div>)}</dl>
      <EmergencyBlock />
      <div className="row"><a className="btn" href="#/explore">নিজে ঘুরে দেখুন</a><a className="btn quiet" href="#/calm">শ্বাস ও গ্রাউন্ডিং</a><button className="btn quiet" onClick={() => onScene(lesson.scenes[0]!.id)}>পাঠ আবার দেখুন</button></div>
      <h2>সব সূত্র</h2>
      <SourceList ids={lesson.scenes.flatMap((s) => s.segments.flatMap((g) => g.evidence))} />
      <ReviewNote />
    </main>
  );
}
