import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { PART, TOPICS, loadLesson } from '../content';
import { examples } from '../content/examples.json';
import family from '../content/family.json';
import type { AnatomyEngine } from '../engine/AnatomyEngine';
import type { PartMode, Physiology } from '../engine/types';
import { LessonPlayer } from '../lesson/player';
import { askState, insideNear, placesOf, resolveState } from '../lesson/resolve';
import type { Cue, Lesson } from '../lesson/schema';
import { hush, say } from '../narration/say';
import { createVoices, onVoicesChanged } from '../narration/voices';
import type { PlaceId } from '../stage/places/ids';
import { SOUND } from '../stage/places/sound';
import { duckAmbient, setPlaceSound, setTone } from '../world/ambient';
import { LayerSheet, PartCard, ReviewNote, SettingsSheet, Sheet, SoundChoices, SourceList, Toggle, AddVoice, NoVoice } from './common';
import { loadProblems } from '../content/inside';
import { choices } from './choices';
import { Icon, Pic, Sign } from './icons';
import { Ask } from './Interactions';
import { Head, Listen } from './Listen';
import { MiniBody } from './MiniBody';
import { outlineOf } from './outline';
import { keepPlace } from './place';
import { REGIONS, regionsOf } from './regions';
import { SceneView } from './SceneView';
import { bn, getSettings, updateSettings, useSettings } from './settings';
import { Missing } from './States';
import { live } from './spoken';
import { steady } from './twice';

const LOOP = ['শরীরের অনুভূতি', 'ভয়ংকর অর্থ করা', 'ভয় বাড়ে', 'শরীরের সাড়া বাড়ে'];
const SPEEDS = [0.75, 1, 1.25, 1.5];

export function LessonPage({ id, from }: { id: string; from?: string }) {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true;
    setError(false);
    loadLesson(id).then(
      (l) => live && setLesson(l),
      (e) => {
        console.error(e);
        if (live) setError(true);
      },
    );
    return () => {
      live = false;
    };
  }, [id, attempt]);

  // The dark stage is there from the first moment, so that neither the light nor the height of the page jumps when the story comes.
  useLayoutEffect(() => {
    document.documentElement.dataset.place = error ? 'page' : 'stage';
  }, [error]);
  if (error)
    return (
      <main className="page" tabIndex={-1}>
        <Missing what="গল্পটা আসেনি" again={() => setAttempt((n) => n + 1)} />
      </main>
    );
  if (!lesson)
    return (
      <main className="lesson where" tabIndex={-1}>
        <div className="over">
          <p className="heard" role="status">
            গল্প আসছে…
          </p>
        </div>
      </main>
    );
  return <Stage lesson={lesson} from={from} />;
}

/** The scene fills the screen. Voice explains it; writing appears only where it is needed. */
function Stage({ lesson, from }: { lesson: Lesson; from?: string }) {
  const settings = useSettings();
  const player = useMemo(() => {
    const s = getSettings();
    const p = new LessonPlayer(lesson, createVoices(), { speed: s.speed, muted: s.muted, volume: s.volume, stops: s.stops });
    const at = lesson.scenes.findIndex((x) => x.id === from);
    if (at > 0) p.goTo(at);
    return p;
  }, [lesson]);
  const snap = useSyncExternalStore(player.subscribe, player.getSnapshot);
  const engine = useRef<AnatomyEngine | null>(null);
  const over = useRef<HTMLDivElement>(null);
  const [inset, setInset] = useState(0);
  const [roof, setRoof] = useState(0);
  const [begun, setBegun] = useState(false);
  // Stopping is welcomed once in a story; the next times the picture is left alone.
  const [rested, setRested] = useState(false);
  const stopped = useRef(false);
  const [ready, setReady] = useState(false);
  // The story plays once the picture is there and the button was pressed, whichever comes first. Read from here, because
  // a quick finger can press between the two before the page is drawn again, and each would then wait for the other.
  const pair = useRef({ begun: false, ready: false });
  const [selected, setSelected] = useState<string | null>(null);
  const [isolated, setIsolated] = useState<string | null>(null);
  const [overrides, setOverrides] = useState<Record<string, PartMode>>({});
  const [cut, setCut] = useState<number | null>(null);
  const [sheet, setSheet] = useState<'more' | 'layers' | 'settings' | null>(null);
  const [cited, setCited] = useState(false);
  const [body, setBody] = useState<Partial<Physiology> | null>(null);
  const [cue, setCue] = useState<Cue | undefined>();
  const [found, setFound] = useState<'no' | 'yes' | 'wrong'>('no');
  const [touched, setTouched] = useState<{ mark: string } | null>(null);
  // Looking inside the person for a moment, without leaving the sentence.
  const [peek, setPeek] = useState(false);
  const [intro, setIntro] = useState(-1);
  const title = useRef<HTMLHeadingElement>(null);
  const [bar, setBar] = useState<Element | null>(null);
  useEffect(() => setBar(document.querySelector('.top .set')), []);
  // A hand that shakes moves one step, not two, by button, key or question. Each way has its own guard, so a wrong press can be taken back at once.
  const [on] = useState(() => steady());
  const [back] = useState(() => steady());
  const next = () => on(() => player.next());
  const previous = () => back(() => player.previous());
  const [voiceOk, setVoiceOk] = useState(() => player.hasVoice());

  const scene = lesson.scenes[snap.scene]!;
  const segment = scene.segments[snap.segment]!;
  const task = snap.status === 'interaction' ? scene.interaction : undefined;
  const base = useMemo(() => (task ? askState(scene, cue) : resolveState(scene, snap.segment)), [scene, snap.segment, task, cue]);
  // The people are outside to begin with; a picture that is already inside needs no way in.
  const way = useMemo(
    () => (!task && base.stage && base.stage.inside < 0.5 ? insideNear(lesson, snap.scene, snap.segment) : undefined),
    [lesson, base, task, snap.scene, snap.segment],
  );
  const state = useMemo(() => {
    const s = body ? { ...base, physiology: { ...base.physiology, ...body }, ease: 2 } : base;
    if (!peek || !way || !s.stage) return s;
    const { view, parts, highlight, labels, paths, cut } = way;
    return { ...s, view, parts, highlight, labels, paths, cut, stage: { ...s.stage, inside: 1, thoughts: [] } };
  }, [base, body, peek, way]);
  const lit = regionsOf(peek && way ? state : base);
  const places = useMemo(() => placesOf(lesson, lesson.scenes[snap.scene]!.state.stage?.place), [lesson]);
  const parts = useMemo(
    () =>
      task?.type === 'find'
        ? choices(task.target, state.labels, state.parts, PART.keys()).map((id) => ({ id, name: PART.get(id)!.name }))
        : undefined,
    [task, scene],
  );
  const playing = snap.status === 'playing';
  const go = playing ? 'থামান' : snap.between ? 'পরের ধাপ' : 'চালান';
  const place = scene.state.stage?.place;
  // A picture that is only the body is still the body of whoever the story is about.
  const outline = (at?: PlaceId) => outlineOf(at ?? place ?? places[0], lesson.casting);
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
    const away = () => {
      if (document.hidden) player.pause();
    };
    document.addEventListener('visibilitychange', away);
    const off = onVoicesChanged(() => {
      player.retryVoices();
      setVoiceOk(player.hasVoice());
    });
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
  useLayoutEffect(() => {
    document.documentElement.dataset.place = snap.status === 'ended' ? 'page' : 'stage';
    return () => {
      document.documentElement.dataset.place = 'page';
    };
  }, [snap.status === 'ended']);
  useEffect(() => {
    if (place) setPlaceSound(SOUND[place]);
    return () => setPlaceSound(null);
  }, [place]);
  useEffect(() => {
    if (!snap.voice) return;
    duckAmbient(true);
    return () => duckAmbient(false);
  }, [snap.voice !== null]);
  useEffect(() => {
    player.setVolume(settings.volume);
  }, [settings.volume]);
  useEffect(() => {
    player.setMuted(settings.muted);
  }, [settings.muted]);
  useEffect(() => {
    player.setStops(settings.stops);
  }, [settings.stops]);

  // Each step starts from the author's framing; personal layer choices last for one step.
  useEffect(() => {
    setOverrides({});
    setCut(null);
    setBody(null);
    setCue(undefined);
    setFound('no');
    setTouched(null);
    setPeek(false);
    setSelected(null);
    setIsolated(null);
  }, [snap.scene]);
  useEffect(() => {
    if (begun && !lesson.sensitive) keepPlace({ lesson: lesson.id, scene: scene.id });
  }, [begun, scene]);
  useEffect(() => {
    // Before the picture is there the story waits without having been stopped.
    if (!begun || !ready) return;
    if (snap.status === 'paused') stopped.current = true;
    else if (snap.status === 'playing' && stopped.current) setRested(true);
  }, [begun, ready, snap.status]);
  // Closing a part, or moving on, also ends the reading of that part.
  useEffect(
    () => () => {
      if (selected) hush();
    },
    [selected],
  );

  // The picture is composed in the part of the screen that words and buttons leave free.
  useEffect(() => {
    const el = over.current;
    if (!el) return;
    let t = 0;
    const see = new ResizeObserver(() => {
      clearTimeout(t);
      t = window.setTimeout(() => {
        setInset(Math.round(el.offsetHeight / 12) * 12);
        setRoof(Math.round(document.querySelector('.top')?.getBoundingClientRect().bottom ?? 0));
      }, 120);
    });
    see.observe(el);
    return () => {
      clearTimeout(t);
      see.disconnect();
    };
  }, [begun, snap.status === 'ended']);

  useEffect(() => {
    if (!begun) return;
    const key = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('button, input, a, summary, dialog')) return;
      if (e.key === ' ') {
        e.preventDefault();
        player.toggle();
      }
      if (e.key === 'n') next();
      if (e.key === 'p') previous();
      if (e.key === 'm') toggleMute();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  // The story arrives after its page: without this the focus would be left on nothing.
  useEffect(() => {
    if (document.activeElement === document.body) title.current?.focus({ preventScroll: true });
  }, []);
  // A question that the app does not say aloud is read out by the screen reader, if there is one.
  useEffect(() => {
    const p = task && live() === 'polite' ? over.current?.querySelector<HTMLElement>('.ask p') : null;
    if (p) {
      p.tabIndex = -1;
      p.focus({ preventScroll: true });
    }
  }, [task]);

  const start = () => {
    hush();
    // The button that was pressed is about to go.
    title.current?.focus({ preventScroll: true });
    setTone(null);
    pair.current.begun = true;
    setBegun(true);
    if (pair.current.ready) player.play();
  };
  const toggleMute = () => {
    player.setMuted(!snap.muted);
    updateSettings({ muted: !snap.muted });
  };
  const onSelect = (id: string | null) => {
    if (!begun) return;
    if (task?.type === 'find' && id) {
      setFound(id === task.target ? 'yes' : 'wrong');
      setSelected(id);
      return;
    }
    if (task) return;
    if (id) player.pause();
    setSelected(id);
    if (!id) setIsolated(null);
  };
  const setSpeed = (v: number) => {
    player.setSpeed(v);
    updateSettings({ speed: v });
  };

  if (snap.status === 'ended')
    return (
      <End
        lesson={lesson}
        onScene={(id) => {
          player.goTo(lesson.scenes.findIndex((s) => s.id === id));
          pair.current.ready = false;
          setReady(false);
        }}
      />
    );

  return (
    <main className="lesson" tabIndex={-1} data-status={begun ? snap.status : 'intro'} data-scene={scene.id} data-segment={segment.id}>
      <h1 className="sr" ref={title} tabIndex={-1}>
        {lesson.title}
      </h1>
      <SceneView
        state={state}
        motion={!begun || playing || !!task}
        speed={snap.speed}
        selected={selected}
        isolated={isolated}
        overrides={overrides}
        cut={cut}
        still={segment.id}
        places={places}
        casting={lesson.casting}
        outline={outline}
        inset={inset}
        roof={roof}
        beats={begun}
        tools={false}
        onSelect={onSelect}
        onTouch={(mark) => setTouched({ mark })}
        engine={engine}
        onReady={() => {
          pair.current.ready = true;
          setReady(true);
          if (pair.current.begun) player.play();
        }}
      />
      <div className="edges" style={{ opacity: state.narrow }} aria-hidden="true" />
      {/* The name of the scene fades from sight and stays for a screen reader. */}
      <div className="chapter" key={scene.id}>
        {begun && <h2>{scene.title}</h2>}
      </div>
      {begun && !task && !part && (way || lit.length > 0) && (
        <div className="mini" style={{ '--above': `${inset + 8}px` } as CSSProperties}>
          {way ? (
            <button className="minibody" aria-pressed={peek} onClick={() => setPeek(!peek)}>
              <MiniBody lit={lit} />
              <small>{peek ? 'বাইরে আসুন' : 'ভেতরে দেখুন'}</small>
              <span className="sr">{lit.map((r) => `, ${REGIONS[r]}`).join('')}</span>
            </button>
          ) : (
            <span className="minibody" role="img" aria-label={`শরীরের কোথায়: ${lit.map((r) => REGIONS[r]).join(', ')}`}>
              <MiniBody lit={lit} />
            </span>
          )}
        </div>
      )}
      {begun && !task && !part && <Beside lesson={lesson} line={segment} above={inset + 8} />}
      <div className="over" ref={over} data-intro={!begun}>
        <p className="stage-tag">সরল করা ছবি</p>
        {!begun ? (
          <section className="intro">
            <Head
              mid
              listen={
                <Listen
                  lines={[
                    { id: `ui-${lesson.id}-sub`, text: lesson.subtitle },
                    { id: `ui-${lesson.id}-for`, text: `কার জন্য: ${lesson.audience}।` },
                    { id: `ui-${lesson.id}-why`, text: `কী বুঝবেন: ${lesson.objectives[0]}।` },
                    { id: `ui-${lesson.id}-note`, text: lesson.contentNote },
                    { id: 'ui-start', text: from ? 'এখান থেকে দেখুন' : 'শুরু করুন' },
                  ]}
                  onLine={setIntro}
                />
              }
            >
              <h2 data-now={intro === 0}>{lesson.subtitle}</h2>
            </Head>
            {/* Who it is for, what it shows, how long: taken from what the story already says of itself. */}
            <dl className="why">
              <div data-now={intro === 1}>
                <dt>কার জন্য</dt>
                <dd>{lesson.audience}</dd>
              </div>
              <div data-now={intro === 2}>
                <dt>কী বুঝবেন</dt>
                <dd>{lesson.objectives[0]}</dd>
              </div>
              <div>
                <dt>সময়</dt>
                <dd>{bn(Math.round(lesson.duration / 60))} মিনিট</dd>
              </div>
            </dl>
            <p data-now={intro === 3}>{lesson.contentNote}</p>
            <button className="btn big" onClick={start} data-now={intro === 4}>
              <Icon name="play" fill /> {from ? 'এখান থেকে দেখুন' : 'শুরু করুন'}
            </button>
            <a className="before" href="#/calm">
              <Pic name="lily" />
              এখন এমন হচ্ছে? আগে শান্ত হই
            </a>
            {from && <ReviewNote />}
            <small>যেকোনো সময় থামা বা কোনো ধাপ বাদ দেওয়া যায়।</small>
          </section>
        ) : (
          <>
            {part ? (
              <PartCard
                part={part}
                isolated={isolated === part.id}
                onIsolate={() => setIsolated(isolated ? null : part.id)}
                onClose={() => onSelect(null)}
                onSpeak={voiceOk && !snap.muted ? () => say([{ id: `part-${part.id}`, text: `${part.name}। ${part.info}` }]) : null}
              />
            ) : task ? (
              <Ask
                key={scene.id}
                id={scene.id}
                task={task}
                found={found}
                touched={touched}
                foundName={selected ? PART.get(selected)?.name : undefined}
                parts={parts}
                onFind={onSelect}
                onCue={setCue}
                onBody={setBody}
                onNext={next}
              />
            ) : (
              <>
                {base.overlay === 'emergency' && (
                  <a className="btn call" href="tel:999">
                    <Icon name="phone" /> ৯৯৯
                  </a>
                )}
                {base.overlay === 'alone' && (
                  <a className="btn call" href="#/help/alone">
                    <Icon name="together" /> এখনই সাহায্য
                  </a>
                )}
                {state.loop && (
                  <ol className="loop" aria-label="ভয়ের চক্র">
                    {LOOP.map((t, i) => (
                      <li key={t} aria-current={state.loop === i + 1 ? 'step' : undefined}>
                        {t}
                      </li>
                    ))}
                  </ol>
                )}
                {snap.status === 'paused' && ready && !rested && (
                  <p className="rest">
                    <span>থেমে থাকাও ঠিক আছে।</span> <a href="#/calm">একটু শান্ত হই</a> <a href="#/">আজ এটুকুই</a>
                  </p>
                )}
                {caption && (
                  <p className="caption" data-voice={segment.voice ?? 'narrator'} aria-live={snap.voice && !snap.muted ? 'off' : 'polite'}>
                    {segment.text}
                  </p>
                )}
              </>
            )}
            <ol className="steps" aria-label="গল্পের ধাপ">
              {lesson.scenes.map((s, i) => (
                <li key={s.id}>
                  <button
                    aria-label={`ধাপ ${bn(i + 1)}: ${s.title}`}
                    aria-current={i === snap.scene ? 'step' : undefined}
                    onClick={() => player.goTo(i)}
                  >
                    <i style={{ transform: `scaleX(${i < snap.scene ? 1 : i === snap.scene ? snap.progress : 0})` }} />
                  </button>
                </li>
              ))}
            </ol>
            <div className="dock" role="group" aria-label="গল্প চালানো ও থামানো">
              <button className="icon" onClick={previous} aria-label="আগের ধাপ">
                <Icon name="prev" fill />
                <small>আগের</small>
              </button>
              <button
                className="icon main"
                onClick={() => {
                  setSelected(null);
                  setIsolated(null);
                  player.toggle();
                }}
                // A screen reader hears this one apart from the button beside it.
                aria-label={snap.between ? `${go} চালান` : go}
              >
                <Icon name={playing ? 'pause' : 'play'} fill={!playing} />
                <small>{go}</small>
              </button>
              <button className="icon" onClick={next} aria-label="পরের ধাপ">
                <Icon name="next" fill />
                <small>পরের</small>
              </button>
            </div>
          </>
        )}
      </div>
      {/* In the top bar, so that the row under the words holds only the three that move the story. */}
      {begun &&
        bar &&
        createPortal(
          <button className="icon dots" onClick={() => setSheet('more')} aria-label="আরও">
            <Icon name="more" />
          </button>,
          bar,
        )}
      {sheet === 'more' && (
        <Sheet title="আরও" onClose={() => setSheet(null)}>
          <div className="pairs four">
            <a className="btn quiet" href="#/calm">
              <Pic name="lily" />
              একটু শান্ত হই
            </a>
            <button className="btn quiet" onClick={toggleMute}>
              <Icon name={snap.muted ? 'mute' : 'volume'} />
              {snap.muted ? 'কণ্ঠ বন্ধ আছে' : 'কণ্ঠ চালু আছে'}
            </button>
            <button className="btn quiet" onClick={() => updateSettings({ captions: caption ? 'off' : 'on' })} aria-pressed={caption}>
              <Icon name="captions" />
              কথার লেখা
            </button>
            <button
              className="btn quiet"
              onClick={() => {
                setSheet(null);
                player.replayScene();
              }}
            >
              <Icon name="replay" />
              এই ধাপ আবার
            </button>
          </div>
          {!voiceOk && <NoVoice />}
          {/* One fold open at a time, so that the sheet never grows long in the middle of a story. */}
          <div className="more-folds">
            <details name="more">
              <summary>কণ্ঠ ও গতি</summary>
              {!voiceOk && <AddVoice />}
              <fieldset className="seg">
                <legend>কথার গতি</legend>
                {SPEEDS.map((v) => (
                  <label key={v}>
                    <input type="radio" name="speed" checked={snap.speed === v} onChange={() => setSpeed(v)} />
                    <span>{v === 1 ? 'সাধারণ' : `${bn(v)}×`}</span>
                  </label>
                ))}
              </fieldset>
              <label className="range">
                কণ্ঠের জোর
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.1}
                  value={snap.muted ? 0 : snap.volume}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    updateSettings({ volume: v || 1, muted: v === 0 });
                    if (v) {
                      player.setVolume(v);
                      player.setMuted(false);
                    } else player.setMuted(true);
                  }}
                />
              </label>
              <Toggle name="stops" label="প্রতিটা ধাপের শেষে থামুক" />
            </details>
            <details name="more">
              <summary>ছবি কাছে বা দূরে</summary>
              <div className="pairs">
                <button className="btn quiet" onClick={() => engine.current?.zoomBy(0.8)}>
                  <Icon name="plus" />
                  কাছে আনুন
                </button>
                <button className="btn quiet" onClick={() => engine.current?.zoomBy(1.25)}>
                  <Icon name="minus" />
                  দূরে নিন
                </button>
                <button className="btn quiet" onClick={() => engine.current?.resetView()}>
                  <Icon name="reset" />
                  শুরুর অবস্থায়
                </button>
                <button className="btn quiet" onClick={() => setSheet('layers')}>
                  <Icon name="layers" />
                  ভেতরে দেখুন
                </button>
              </div>
            </details>
            <details name="more">
              <summary>পেছনের শব্দ</summary>
              <SoundChoices />
            </details>
            <details name="more" onToggle={(e) => setCited(e.currentTarget.open)}>
              <summary>এই ধাপের সূত্র</summary>
              {/* The list is a large piece of its own: it is fetched when someone asks for it. */}
              {cited && <SourceList ids={scene.segments.flatMap((g) => g.evidence)} />}
              <p className="fine">
                {scene.note} {lesson.disclaimer}
              </p>
            </details>
          </div>
          <button className="link" onClick={() => setSheet('settings')}>
            সব সেটিংস
          </button>
        </Sheet>
      )}
      {sheet === 'layers' && (
        <LayerSheet
          parts={state.parts}
          overrides={overrides}
          cut={cut ?? state.cut}
          onChange={setOverrides}
          onCut={setCut}
          onReset={() => {
            setOverrides({});
            setCut(null);
          }}
          onClose={() => setSheet(null)}
        />
      )}
      {sheet === 'settings' && <SettingsSheet voice={voiceOk} onClose={() => setSheet(null)} />}
    </main>
  );
}

/** Beside the picture, for as long as the line lasts: a familiar thing that stands for the organ, or what the person wants. */
function Beside({ lesson, line, above }: { lesson: Lesson; line: Lesson['scenes'][number]['segments'][number]; above: number }) {
  const like = line.example ? examples[line.example as keyof typeof examples] : undefined;
  const want = lesson.want?.at === line.id ? lesson.want : undefined;
  if (!like && !want) return null;
  return (
    <figure className="beside" key={line.id} style={{ '--above': `${above}px` } as CSSProperties}>
      {like ? (
        <img src={`${import.meta.env.BASE_URL}icons/like-${line.example}.webp`} width="96" height="96" alt="" />
      ) : (
        <Icon name={want!.icon} />
      )}
      <figcaption>
        <small>{like ? 'চেনা উদাহরণ' : 'সে চায়'}</small>
        {like ? like.name : want!.text}
      </figcaption>
    </figure>
  );
}

type Door = { to: string; icon?: string; say: string };
function End({ lesson, onScene }: { lesson: Lesson; onScene: (id: string) => void }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [now, setNow] = useState(-1);
  const top = useRef<HTMLHeadingElement>(null);
  // Nearly every story also has a page of what happens in the body. The link stands there only when the page does.
  const [inside, setInside] = useState(false);
  useEffect(() => {
    let here = true;
    loadProblems().then(
      (all) => {
        if (here) setInside(all.some((x) => x.id === lesson.id));
      },
      () => {},
    );
    return () => {
      here = false;
    };
  }, [lesson.id]);
  const more = TOPICS.find((t) => t.id === lesson.id)?.more;
  useEffect(() => {
    if (!lesson.sensitive) keepPlace(null);
    top.current?.focus();
    window.scrollTo(0, 0);
  }, []);
  const calm: Door = { to: '#/calm', say: 'একটু শান্ত হই' };
  const doors: Door[] = [
    // After a hard story the soft place comes first.
    ...(lesson.sensitive ? [calm] : []),
    { to: '#/help/doctor', icon: 'doctor', say: 'ডাক্তার দেখাতে চাই' },
    { to: '#/help/talk', icon: 'talk', say: 'কারও সঙ্গে কথা বলুন' },
    ...(lesson.sensitive
      ? [{ to: '#/help/danger', icon: 'emergency', say: 'এখনই বিপদ হলে' } as Door]
      : family.never.includes(lesson.id)
        ? []
        : [{ to: `#/family/${lesson.id}`, icon: 'show', say: 'কাছের মানুষকে দেখান' } as Door]),
    ...(lesson.sensitive ? [] : [calm]),
    ...(more ? [more] : []),
  ];
  const beside = lesson.scenes.filter((s) => s.beat === 'companion').flatMap((s) => s.segments.map((g) => g.text));
  const said = lesson.summary.length + 2;
  // One thing understood, one thing to do. The rest is there to keep, and asks for nothing.
  const two = [
    { ...lesson.summary[0]!, head: 'যা বুঝলাম' },
    { ...lesson.summary[lesson.today]!, head: 'এবার একটা কাজ' },
  ];
  const keep = lesson.summary.filter((_, i) => i > 0 && i !== lesson.today);
  const lines = [
    'আজ এটুকুই যথেষ্ট',
    ...two.map((s) => `${s.head}: ${s.text}`),
    ...keep.map((s) => s.text),
    'আপনি একা নন। সাহায্য আছে।',
    ...doors.map((d) => d.say),
  ].map((text, i) => ({ id: `ui-end-${lesson.id}-${i}`, text }));
  return (
    <main className="page end" tabIndex={-1}>
      <Head listen={<Listen lines={lines} onLine={setNow} />}>
        <h1 ref={top} tabIndex={-1}>
          আজ এটুকুই যথেষ্ট
        </h1>
      </Head>
      <ul className="cards two">
        {two.map((s, i) => (
          <li key={s.head} data-now={now === i + 1}>
            <img src={`${import.meta.env.BASE_URL}fallback/${s.still}.webp`} alt="" loading="lazy" />
            <h2>{s.head}</h2>
            <span>{s.text}</span>
          </li>
        ))}
      </ul>
      {keep.length > 0 && (
        <ul className="keep" aria-label="মনে রাখার কথা">
          {keep.map((s, i) => (
            <li key={s.text} data-now={now === i + 3}>
              <Icon name="check" />
              {s.text}
            </li>
          ))}
        </ul>
      )}
      <section className="then-what" aria-labelledby="then">
        <h2 id="then">আপনি একা নন। সাহায্য আছে।</h2>
        <ul className="tiles">
          {doors.map((d, i) => (
            <li key={d.to}>
              <a className="tile" href={d.to} data-now={now === said + i}>
                {d.icon ? <Sign name={d.icon} /> : <Pic name="lily" />}
                <b>{d.say}</b>
              </a>
            </li>
          ))}
        </ul>
        <p className="pairs">
          <button className="btn quiet" onClick={() => onScene(lesson.scenes[0]!.id)}>
            <Icon name="replay" />
            আবার দেখুন
          </button>
          {inside && (
            <a className="btn quiet" href={`#/body/of-${lesson.id}`}>
              <Pic name="body" />
              শরীরে কী হয়
            </a>
          )}
        </p>
      </section>
      <a className="lowline" href="#/help/alone">
        আর বাঁচতে ইচ্ছে করছে না? এখানে স্পর্শ করুন
      </a>
      <details>
        <summary>কতটা বুঝলাম</summary>
        <p className="fine">এটি শুধু শেখার জন্য। এখান থেকে কোনো রোগ মাপা হয় না, উত্তরও কোথাও রাখা হয় না।</p>
        {lesson.checks.map((c) => {
          const a = answers[c.id];
          return (
            <fieldset key={c.id} className="quiz">
              <legend>{c.question}</legend>
              {c.options.map((o, i) => (
                <label key={o} data-state={a === undefined ? '' : i === c.answer ? 'right' : i === a ? 'wrong' : ''}>
                  <input type="radio" name={c.id} checked={a === i} onChange={() => setAnswers({ ...answers, [c.id]: i })} />
                  {o}
                </label>
              ))}
              <div aria-live="polite">
                {a !== undefined && (
                  <p>
                    <b>{a === c.answer ? 'ঠিক।' : 'আরেকবার ভাবুন।'}</b> {c.explain}{' '}
                    <button className="link" onClick={() => onScene(c.scene)}>
                      ওই ধাপটা আবার দেখুন
                    </button>
                  </p>
                )}
              </div>
            </fieldset>
          );
        })}
      </details>
      {beside.length > 0 && (
        <details>
          <summary>পাশে থাকলে কী বলবেন</summary>
          <ul>
            {beside.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </details>
      )}
      <details>
        <summary>শব্দের মানে</summary>
        <dl>
          {lesson.keyTerms.map((k) => (
            <div key={k.term}>
              <dt>
                {k.term} <span lang="en">{k.en}</span>
              </dt>
              <dd>{k.meaning}</dd>
            </div>
          ))}
        </dl>
      </details>
      <details>
        <summary>সূত্র</summary>
        <SourceList ids={lesson.scenes.flatMap((s) => s.segments.flatMap((g) => g.evidence))} />
      </details>
      <p className="fine">{lesson.disclaimer}</p>
    </main>
  );
}
