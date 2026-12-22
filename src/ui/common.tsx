import { useEffect, useRef, type ReactNode } from 'react';
import emergency from '../config/emergency.json';
import { LAYERS, SOURCE, type AnatomyPart } from '../content';
import type { PartMode } from '../engine/types';
import { setAmbient } from '../world/ambient';
import { Icon } from './icons';
import { updateSettings, useSettings, type Settings } from './settings';

/** Bottom sheet built on the native dialog, which brings focus trapping and Escape with it. */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog ref={ref} className="sheet" aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      <div className="sheet-in">
        <header><h2>{title}</h2><button className="icon" onClick={onClose} aria-label="বন্ধ করুন"><Icon name="close" /></button></header>
        {children}
      </div>
    </dialog>
  );
}

export const ReviewNote = () => (
  <p className="review"><b>REVIEW REQUIRED</b> বিশেষজ্ঞ চিকিৎসকের পর্যালোচনা এখনো হয়নি। এটি পরীক্ষামূলক সংস্করণ।</p>
);

export function EmergencyBlock() {
  const e = emergency.emergency;
  return (
    <section className="danger" aria-labelledby="danger-h">
      <h2 id="danger-h">এগুলোকে প্যানিক ধরে নিয়ে অপেক্ষা করবেন না</h2>
      <ul>{emergency.dangerSigns.items.map((s) => <li key={s}>{s}</li>)}</ul>
      <p>নিজে গাড়ি চালিয়ে যাবেন না। কাউকে পাশে থাকতে বলুন।</p>
      <a className="btn call" href={`tel:${e.dial}`}><Icon name="phone" /> {e.number} এ ফোন করুন</a>
      <small>{e.name}: {e.detail}</small>
    </section>
  );
}

export const SourceList = ({ ids }: { ids: string[] }) => (
  <ul className="sources">
    {[...new Set(ids)].map((id) => {
      const s = SOURCE.get(id)!;
      return <li key={id}><a href={s.url} target="_blank" rel="noreferrer noopener">{s.org}: {s.title}{s.year && ` (${s.year})`}</a>{s.limits && <span>সীমাবদ্ধতা: {s.limits}</span>}</li>;
    })}
  </ul>
);

export function PartCard({ part, isolated, onIsolate, onClose, onSpeak }: { part: AnatomyPart; isolated: boolean; onIsolate: () => void; onClose: () => void; onSpeak: (() => void) | null }) {
  return (
    <section className="part" aria-live="polite" aria-label={part.name}>
      <header>
        <div><h2>{part.name}</h2><span lang="en">{part.term}</span></div>
        <button className="icon" onClick={onClose} aria-label="তথ্য বন্ধ করুন"><Icon name="close" /></button>
      </header>
      <p>{part.info}</p>
      <div className="row">
        <button className="btn quiet" aria-pressed={isolated} onClick={onIsolate}><Icon name="eye" />{isolated ? 'সব দেখান' : 'শুধু এটি দেখুন'}</button>
        {onSpeak && <button className="btn quiet" onClick={onSpeak}><Icon name="volume" />শুনুন</button>}
      </div>
      <details><summary>সূত্র</summary><SourceList ids={part.evidence} /></details>
    </section>
  );
}

const MODES: { value: PartMode; label: string }[] = [{ value: 'solid', label: 'পুরো' }, { value: 'ghost', label: 'স্বচ্ছ' }, { value: 'hidden', label: 'লুকানো' }];

export function LayerSheet({ parts, overrides, cut, onChange, onCut, onReset, onClose }: {
  parts: Record<string, PartMode>; overrides: Record<string, PartMode>; cut: number;
  onChange: (o: Record<string, PartMode>) => void; onCut: (v: number) => void; onReset: () => void; onClose: () => void;
}) {
  return (
    <Sheet title="স্তর" onClose={onClose}>
      {LAYERS.map((l) => {
        const modes = new Set(l.parts.map((id) => overrides[id] ?? parts[id] ?? 'hidden'));
        return (
          <fieldset key={l.id} className="seg">
            <legend>{l.name}</legend>
            {MODES.map((m) => (
              <label key={m.value}>
                <input type="radio" name={`layer-${l.id}`} checked={modes.size === 1 && modes.has(m.value)}
                  onChange={() => onChange({ ...overrides, ...Object.fromEntries(l.parts.map((id) => [id, m.value])) })} />
                <span>{m.label}</span>
              </label>
            ))}
          </fieldset>
        );
      })}
      <label className="range">মস্তিষ্কের এক পাশ সরিয়ে ভেতর দেখুন
        <input type="range" min={0} max={1} step={0.05} value={cut} onChange={(e) => onCut(Number(e.target.value))} />
      </label>
      <button className="btn quiet" onClick={onReset}>পাঠের সাজে ফিরুন</button>
    </Sheet>
  );
}

function Choice<K extends keyof Settings>({ name, legend, options }: { name: K; legend: string; options: { value: Settings[K]; label: string }[] }) {
  const s = useSettings();
  return (
    <fieldset className="seg">
      <legend>{legend}</legend>
      {options.map((o) => (
        <label key={String(o.value)}>
          <input type="radio" name={name} checked={s[name] === o.value} onChange={() => { updateSettings({ [name]: o.value }); if (name === 'ambient') setAmbient(o.value as Settings['ambient']); }} />
          <span>{o.label}</span>
        </label>
      ))}
    </fieldset>
  );
}

export function SettingsSheet({ onClose, voice }: { onClose: () => void; voice?: boolean }) {
  return (
    <Sheet title="আরামের সেটিংস" onClose={onClose}>
      <Choice name="world" legend="রং ও আলো" options={[{ value: 'auto', label: 'সময়ের সঙ্গে' }, { value: 'dawn', label: 'ভোর' }, { value: 'dusk', label: 'গোধূলি' }, { value: 'night', label: 'রাত' }]} />
      <Choice name="light" legend="পর্দার উজ্জ্বলতা" options={[{ value: 1, label: 'পুরো' }, { value: 0.85, label: 'একটু কম' }, { value: 0.7, label: 'মৃদু' }, { value: 0.55, label: 'খুব মৃদু' }]} />
      <Choice name="ambient" legend="পেছনের শব্দ" options={[{ value: 'off', label: 'নীরব' }, { value: 'water', label: 'পানি' }, { value: 'breeze', label: 'বাতাস' }]} />
      <Choice name="textScale" legend="লেখার আকার" options={[{ value: 1, label: 'সাধারণ' }, { value: 1.15, label: 'বড়' }, { value: 1.3, label: 'আরও বড়' }, { value: 1.5, label: 'সবচেয়ে বড়' }]} />
      <Choice name="motion" legend="নড়াচড়া" options={[{ value: 'auto', label: 'ফোনের মতো' }, { value: 'full', label: 'চালু' }, { value: 'reduced', label: 'কম' }]} />
      <Choice name="quality" legend="3D মান" options={[{ value: 'auto', label: 'নিজে বাছবে' }, { value: 'high', label: 'উঁচু' }, { value: 'lite', label: 'হালকা' }, { value: 'off', label: '3D ছাড়া' }]} />
      {voice === false && <VoiceHelp />}
      <p className="fine">এই পছন্দগুলো শুধু আপনার যন্ত্রেই থাকে। আপনার কোনো তথ্য কোথাও পাঠানো হয় না।</p>
    </Sheet>
  );
}

export const VoiceHelp = () => (
  <div className="note">
    <p><b>এই যন্ত্রে বাংলা কণ্ঠ পাওয়া যায়নি।</b> পাঠটি সাবটাইটেলসহ ঠিকমতো চলবে।</p>
    <p>Android ফোনে কণ্ঠ যোগ করতে: Settings, তারপর Text-to-speech output, Google-এর engine-এর পাশে সেটিংস, Install voice data, শেষে বাংলা বাছুন। ফোনভেদে নামগুলো একটু আলাদা হতে পারে।</p>
  </div>
);
