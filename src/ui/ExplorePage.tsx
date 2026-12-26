import { useMemo, useRef, useState } from 'react';
import type { AnatomyEngine } from '../engine/AnatomyEngine';
import type { PartMode, SceneState } from '../engine/types';
import { LAYERS, PART, PARTS } from '../content';
import { LayerSheet, PartCard, SettingsSheet, Sheet } from './common';
import { Icon } from './icons';
import { Some } from './lists';
import { SceneView } from './SceneView';

const all = (mode: PartMode, ids: string[]) => Object.fromEntries(ids.map((id) => [id, mode]));
const layer = (id: string) => LAYERS.find((l) => l.id === id)!.parts;
const calm = { heartRate: 70, breathRate: 14, breathDepth: 0.45, tension: 0 };
const alarm = { heartRate: 124, breathRate: 27, breathDepth: 0.75, tension: 0.8 };

const PRESETS: { id: string; name: string; still: string; state: Omit<SceneState, 'physiology'> }[] = [
  {
    id: 'body',
    name: 'পুরো শরীর',
    still: 'what-1',
    state: {
      view: 'person',
      highlight: [],
      labels: ['heart-ventricles', 'diaphragm', 'adrenals'],
      paths: [],
      cut: 0,
      parts: {
        ...all('ghost', ['skin', 'ribcage']),
        ...all('solid', [...layer('heart'), ...layer('breath'), ...layer('stress'), ...layer('cortex'), ...layer('deep'), 'spine']),
      },
    },
  },
  {
    id: 'brain',
    name: 'মস্তিষ্ক',
    still: 'brain-3',
    state: {
      view: 'brain',
      highlight: [],
      labels: ['amygdala', 'insula', 'thalamus', 'brainstem'],
      paths: [],
      cut: 1,
      parts: all('solid', [...layer('cortex'), ...layer('deep')]),
    },
  },
  {
    id: 'heart',
    name: 'হৃৎপিণ্ড',
    still: 'heart-1',
    state: {
      view: 'heart',
      highlight: [],
      labels: ['heart-ventricles', 'heart-atria', 'coronary-arteries'],
      paths: [],
      cut: 0,
      parts: all('solid', layer('heart')),
    },
  },
  {
    id: 'breath',
    name: 'শ্বাস',
    still: 'breath-1',
    state: {
      view: 'breathing',
      highlight: [],
      labels: ['airways', 'diaphragm'],
      paths: [],
      cut: 0,
      parts: { ...all('ghost', ['skin', 'ribcage']), ...all('solid', layer('breath')) },
    },
  },
];

export function ExplorePage() {
  const engine = useRef<AnatomyEngine | null>(null);
  const [preset, setPreset] = useState(PRESETS[0]!);
  const [excited, setExcited] = useState(false);
  const [moving, setMoving] = useState(true);
  const [selected, setSelected] = useState<string | null>(null);
  const [isolated, setIsolated] = useState<string | null>(null);
  const [overrides, setOverrides] = useState<Record<string, PartMode>>({});
  const [cut, setCut] = useState<number | null>(null);
  const [sheet, setSheet] = useState<'layers' | 'settings' | 'more' | null>(null);
  const state = useMemo<SceneState>(
    () => ({ ...preset.state, physiology: excited ? alarm : calm, paths: excited && preset.id === 'body' ? ['sympathetic'] : [] }),
    [preset, excited],
  );
  const part = selected ? PART.get(selected) : undefined;
  const select = (id: string | null) => {
    setSelected(id);
    if (!id) setIsolated(null);
    else if (isolated) setIsolated(id);
    if (id && (overrides[id] ?? state.parts[id] ?? 'hidden') === 'hidden') setOverrides({ ...overrides, [id]: 'solid' });
  };
  return (
    <main className="lab" tabIndex={-1} data-scene="explore">
      <h1 className="sr">3D মডেল নিজে ঘুরে দেখুন</h1>
      <div className="lab-view">
        <SceneView
          state={state}
          motion={moving}
          speed={1}
          selected={selected}
          isolated={isolated}
          overrides={overrides}
          cut={cut}
          still={preset.still}
          onSelect={select}
          onLayers={() => setSheet('layers')}
          engine={engine}
          inset={'big' in document.documentElement.dataset ? 28 : 16}
          beats
        />
        <p className="stage-tag">সরল করা ছবি</p>
      </div>
      <div className="panel">
        <div className="tabs" role="group" aria-label="কোন অংশ দেখবেন">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              aria-pressed={p === preset}
              onClick={() => {
                setPreset(p);
                setOverrides({});
                setCut(null);
                setSelected(null);
                setIsolated(null);
              }}
            >
              {p.name}
            </button>
          ))}
        </div>
        {part ? (
          <PartCard
            part={part}
            isolated={isolated !== null}
            onIsolate={() => setIsolated(isolated ? null : part.id)}
            onClose={() => select(null)}
            onSpeak={null}
          />
        ) : (
          <p className="caption">আঙুল দিয়ে ঘোরান, দুই আঙুলে কাছে আনুন। যেকোনো অংশ স্পর্শ করলে তার নাম আর কাজ জানা যায়।</p>
        )}
        <div className="dock" role="group" aria-label="মডেল চালানো ও থামানো">
          <button
            className="icon"
            data-on={excited}
            onClick={() => setExcited(!excited)}
            aria-label={excited ? 'সতর্ক অবস্থা' : 'শান্ত অবস্থা'}
          >
            <Icon name="heart" />
            <small>{excited ? 'সতর্ক' : 'শান্ত'}</small>
          </button>
          <button className="icon main" onClick={() => setMoving(!moving)} aria-label={moving ? 'নড়াচড়া থামান' : 'নড়াচড়া চালান'}>
            <Icon name={moving ? 'pause' : 'play'} fill={!moving} />
            <small>{moving ? 'থামান' : 'চালান'}</small>
          </button>
          <button className="icon" onClick={() => setSheet('more')} aria-label="সব অংশ ও আরও">
            <Icon name="more" />
            <small>আরও</small>
          </button>
        </div>
      </div>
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
      {sheet === 'more' && (
        <Sheet title="সব অংশ" onClose={() => setSheet(null)}>
          <p className="fine">আসল মানুষের শরীরের তথ্য থেকে বানানো আদর্শ মডেল। এটি কারও স্ক্যান নয়। একেকজনের গড়ন একেক রকম।</p>
          <div className="signs" role="group" aria-label="সব অংশ">
            <Some
              id="explore"
              of={PARTS.filter((p) => p.asset !== 'layers').map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setSheet(null);
                    select(p.id);
                  }}
                >
                  {p.name}
                </button>
              ))}
            />
          </div>
          <h3>ছবি কাছে বা দূরে</h3>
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
          <button className="link" onClick={() => setSheet('settings')}>
            সব সেটিংস
          </button>
        </Sheet>
      )}
      {sheet === 'settings' && <SettingsSheet onClose={() => setSheet(null)} />}
    </main>
  );
}
