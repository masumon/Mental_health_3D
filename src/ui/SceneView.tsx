import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import type { ShapeId } from '../body/picture.mjs';
import type { AnatomyEngine } from '../engine/AnatomyEngine';
import { wear } from '../engine/shape';
import type { PartMode, SceneState } from '../engine/types';
import { BODY, PARTS, PATHS, VIEWS, partName, viewOf } from '../content';
import type { PlaceId } from '../stage/places/ids';
import type { Casting } from '../stage/places/types';
import { heartBeat } from '../world/ambient';
import { hasWebGL, isReduced, pickTier, useSettings } from './settings';
import { Icon } from './icons';

interface Props {
  state: SceneState;
  motion: boolean;
  speed: number;
  selected: string | null;
  isolated: string | null;
  overrides: Record<string, PartMode>;
  cut: number | null;
  /** Still image to use when 3D is unavailable. */
  still: string;
  onSelect: (id: string | null) => void;
  onTouch?: (mark: string) => void;
  onLayers?: () => void;
  /** Places the story visits, first one first, and who plays which part there. */
  places?: PlaceId[];
  casting?: Partial<Record<PlaceId, Casting>>;
  /** Whose body is drawn inside at a place of a story (nothing for a grown man). Left out where the page dresses the body itself (`useBody`). */
  outline?: (place?: PlaceId) => ShapeId | undefined;
  /** Pixels at the bottom covered by words and buttons; the picture is composed above them. */
  inset?: number;
  /** Pixels at the top covered by a bar; things to touch are kept below it. */
  roof?: number;
  /** The drawn heart is heard while the picture is inside the body. */
  beats?: boolean;
  /** Buttons for turning the model by hand. A lesson keeps them in its menu. */
  tools?: boolean;
  engine: RefObject<AnatomyEngine | null>;
  /** The picture, live or still, is on screen. */
  onReady?: () => void;
}
type Phase = 'loading' | 'ready' | 'error' | 'fallback';

export function SceneView(p: Props) {
  const settings = useSettings();
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>('loading');
  const [progress, setProgress] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [lost, setLost] = useState(false);
  /** Pictures were chosen because the scene was slow to come. */
  const [skipped, setSkipped] = useState(false);
  const [slow, setSlow] = useState(false);
  const latest = useRef(p);
  latest.current = p;
  const reduced = isReduced(settings);
  // Fixed while this view lives: a speed learnt in the middle of a story changes the models only at the next one.
  const tier = useMemo(() => pickTier(settings), [settings.quality]); // eslint-disable-line react-hooks/exhaustive-deps
  const off = settings.quality === 'off';
  // The body belongs to the person in the picture. Another person comes with another place, which is a cut, so this is at once.
  const worn = useRef<ShapeId | undefined>(undefined);
  useEffect(
    () => () => {
      if (latest.current.outline) wear(undefined, true);
    },
    [],
  );

  /** The camera's list of views, each one where this body holds the thing. A shot of the place itself is asked for first and is never bent. */
  const views = useRef(new Proxy(VIEWS, { get: (all, id: string) => all[viewOf(id, worn.current)] }));

  useEffect(() => {
    if (off || lost || skipped || !hasWebGL()) {
      setPhase('fallback');
      return;
    }
    let live = true;
    let engine: AnatomyEngine | null = null;
    setPhase('loading');
    setProgress(0);
    (async () => {
      try {
        const { AnatomyEngine } = await import('../engine/AnatomyEngine');
        if (!live || !canvas.current || !labels.current) return;
        engine = new AnatomyEngine({
          canvas: canvas.current,
          labelRoot: labels.current,
          assetBase: import.meta.env.BASE_URL,
          tier,
          reducedMotion: reduced,
          parts: PARTS,
          paths: PATHS,
          views: views.current,
          labelText: partName,
          onSelect: (id) => latest.current.onSelect(id),
          onTouch: (mark) => latest.current.onTouch?.(mark),
          onProgress: (f) => live && setProgress(f),
          onContextLost: () => live && setLost(true),
          onPlace: (place) => {
            const { outline } = latest.current;
            if (!outline) return;
            const shape = outline(place);
            if (shape !== worn.current) wear(shape && BODY.shapes[shape], true);
            worn.current = shape;
          },
          onBeat: (s, inside) => {
            if (latest.current.beats && latest.current.motion) heartBeat(s, inside);
          },
        });
        engine.applyState(latest.current.state, true);
        engine.setInset(latest.current.inset ?? 0, latest.current.roof ?? 0);
        await engine.load(['brain', 'body'], latest.current.places, latest.current.casting);
        if (!live) return;
        const l = latest.current;
        engine.setLayerOverrides(l.overrides);
        engine.setCutOverride(l.cut);
        engine.setMotion(l.motion);
        engine.setSpeed(l.speed);
        engine.applyState(l.state, true);
        l.engine.current = engine;
        // Read-only handle for automated tests and for support on a real device.
        (window as unknown as Record<string, unknown>).__engine = engine;
        setPhase('ready');
      } catch (e) {
        console.error('3D scene failed', e);
        engine?.dispose();
        if (live) setPhase('error');
      }
    })();
    return () => {
      live = false;
      latest.current.engine.current = null;
      const win = window as unknown as Record<string, unknown>;
      if (win.__engine === engine) win.__engine = null;
      engine?.dispose();
    };
    // A quality change needs new assets and materials, so the engine is rebuilt for it.
  }, [tier, off, lost, skipped, attempt]);

  useEffect(() => {
    if (phase === 'ready' || phase === 'fallback') latest.current.onReady?.();
  }, [phase]);

  // Nobody has to wait for a slow phone or a weak line: the story is complete with pictures too.
  useEffect(() => {
    setSlow(false);
    if (phase !== 'loading') return;
    const t = setTimeout(() => setSlow(true), 8000);
    return () => clearTimeout(t);
  }, [phase]);

  const ready = phase === 'ready';
  const e = p.engine;
  useEffect(() => {
    if (ready) e.current?.applyState(p.state);
  }, [ready, p.state, e]);
  useEffect(() => {
    if (ready) e.current?.setMotion(p.motion);
  }, [ready, p.motion, e]);
  useEffect(() => {
    if (ready) e.current?.setSpeed(p.speed);
  }, [ready, p.speed, e]);
  useEffect(() => {
    if (ready) e.current?.select(p.selected);
  }, [ready, p.selected, e]);
  useEffect(() => {
    if (ready) e.current?.isolate(p.isolated);
  }, [ready, p.isolated, e]);
  useEffect(() => {
    if (ready) e.current?.setLayerOverrides(p.overrides);
  }, [ready, p.overrides, e]);
  useEffect(() => {
    if (ready) e.current?.setCutOverride(p.cut);
  }, [ready, p.cut, e]);
  useEffect(() => {
    if (ready) e.current?.setReducedMotion(reduced);
  }, [ready, reduced, e]);

  useEffect(() => {
    if (ready) e.current?.setInset(p.inset ?? 0, p.roof ?? 0);
  }, [ready, p.inset, p.roof, e]);

  const retry = useCallback(() => {
    setLost(false);
    setSkipped(false);
    setAttempt((n) => n + 1);
  }, []);
  const seen = p.state.labels.map(partName).join(', ');

  return (
    <div className="stage" data-phase={phase}>
      {/* A canvas that once lost or failed its context cannot be reused, hence the key. */}
      <canvas
        key={`${tier}-${attempt}-${off}-${lost}-${skipped}`}
        ref={canvas}
        tabIndex={ready ? 0 : -1}
        role="application"
        hidden={phase === 'fallback'}
        aria-label={`3D মডেল।${seen ? ` এখন চিহ্নিত: ${seen}।` : ''} তীর চিহ্ন দিয়ে ঘোরান, যোগ ও বিয়োগ দিয়ে কাছে বা দূরে আনুন, শূন্য দিয়ে আগের জায়গায় ফিরুন।`}
      />
      <div ref={labels} className="labels" hidden={!ready} />
      {phase === 'loading' && (
        <div className="stage-msg" role="status">
          <img className="soon-seen" src={`${import.meta.env.BASE_URL}fallback/${p.still}.webp`} alt="" />
          <div className="bar">
            <i style={{ transform: `scaleX(${Math.max(0.04, progress)})` }} />
          </div>
          <p>দৃশ্য আসছে</p>
          {slow && (
            <button className="btn quiet" onClick={() => setSkipped(true)}>
              ছবি দিয়ে দেখুন
            </button>
          )}
        </div>
      )}
      {phase === 'error' && (
        <div className="stage-msg" role="alert">
          <p>3D দৃশ্য আনা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন, অথবা ছবি দিয়ে পাঠটি চালিয়ে যান।</p>
          <div className="row">
            <button className="btn" onClick={retry}>
              আবার চেষ্টা
            </button>
            <button className="btn quiet" onClick={() => setPhase('fallback')}>
              ছবি দিয়ে দেখুন
            </button>
          </div>
        </div>
      )}
      {phase === 'fallback' && (
        <figure className="still">
          <img
            src={`${import.meta.env.BASE_URL}fallback/${p.still}.webp`}
            alt={seen ? `স্থির ছবি। চিহ্নিত অংশ: ${seen}` : 'এই ধাপের স্থির ছবি'}
          />
          <figcaption>
            {off
              ? 'আপনি 3D বন্ধ রেখেছেন, তাই স্থির ছবি দেখানো হচ্ছে।'
              : skipped
                ? 'ছবি দিয়ে চলছে।'
                : 'এই যন্ত্রে 3D চলছে না, তাই স্থির ছবি দেখানো হচ্ছে।'}
            {!off && (
              <button className="link" onClick={retry}>
                আবার 3D চেষ্টা
              </button>
            )}
          </figcaption>
        </figure>
      )}
      {ready && p.tools !== false && (
        <div className="tools" role="group" aria-label="3D নিয়ন্ত্রণ">
          <button onClick={() => e.current?.zoomBy(0.8)} aria-label="কাছে আনুন">
            <Icon name="plus" />
          </button>
          <button onClick={() => e.current?.zoomBy(1.25)} aria-label="দূরে নিন">
            <Icon name="minus" />
          </button>
          <button onClick={() => e.current?.rotateBy(Math.PI / 4, 0)} aria-label="ঘোরান">
            <Icon name="replay" />
          </button>
          <button onClick={() => e.current?.resetView()} aria-label="আগের দৃশ্যে ফিরুন">
            <Icon name="reset" />
          </button>
          {p.onLayers && (
            <button onClick={p.onLayers} aria-label="স্তর বাছাই">
              <Icon name="layers" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
