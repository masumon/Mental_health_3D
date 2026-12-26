import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { LAYERS, PART, type AnatomyPart } from '../content';
import type { PartMode } from '../engine/types';
import { onTone, setTone } from '../world/ambient';
import { holdBack } from './back';
import { Icon } from './icons';
import { Coming, Safe } from './States';
import { clearTraces } from './seen';
import { updateSettings, useSettings, type Settings } from './settings';
import { STRAY, TWICE } from './twice';

/** Where the last touch was, from the left. A sheet opens from there. */
let touched = '';
if (typeof window !== 'undefined') window.addEventListener('pointerdown', (e) => (touched = `${e.clientX}px`), true);
/** Where and when the last click was, before the one now. */
let clicked = { x: 0, y: 0, t: -Infinity };
if (typeof window !== 'undefined')
  window.addEventListener('click', (e) => (clicked = { x: e.clientX, y: e.clientY, t: e.timeStamp }), true);

/** Bottom sheet built on the native dialog, which brings focus trapping and Escape with it. */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const leave = useRef(onClose);
  leave.current = onClose;
  const opener = useRef(clicked);
  useEffect(() => {
    const d = ref.current!;
    if (touched) d.style.setProperty('--from', `calc(${touched} - (100vw - min(100vw, 40rem)) / 2)`);
    d.showModal();
    // The phone's back button closes the sheet, not the page under it.
    const release = holdBack(() => leave.current());
    return () => {
      release();
      d.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClickCapture={(e) => {
        // The second touch of a trembling hand, still where the first one opened this: it neither shuts the sheet nor presses what came up.
        const o = opener.current;
        if (!e.detail || e.timeStamp - o.t >= TWICE || Math.hypot(e.clientX - o.x, e.clientY - o.y) >= STRAY) return;
        e.preventDefault();
        e.stopPropagation();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="sheet-in">
        <header>
          <h2>{title}</h2>
          <button className="icon" onClick={onClose} aria-label="বন্ধ করুন">
            <Icon name="close" />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}

/** The one plain notice that no clinician has checked this yet. It comes off only when a named reviewer is in the data. */
export const ReviewNote = () => (
  <p className="review card">
    কোনো মনোরোগ বিশেষজ্ঞ বা মনোবিজ্ঞানী এখনো এই অ্যাপ দেখে দেননি। শেখার জন্য দেখুন, চিকিৎসার সিদ্ধান্ত ডাক্তারের সঙ্গে নিন।
  </p>
);

const LazySourceList = lazy(() => import('./sources').then((m) => ({ default: m.SourceList })));

export const SourceList = ({ ids }: { ids: string[] }) => (
  <Safe>
    <Suspense fallback={<Coming rows={ids.length} what="সূত্র আসছে…" />}>
      <LazySourceList ids={ids} />
    </Suspense>
  </Safe>
);

export function PartCard({
  part,
  isolated,
  onIsolate,
  onClose,
  onSpeak,
}: {
  part: AnatomyPart;
  isolated: boolean;
  onIsolate: () => void;
  onClose: () => void;
  onSpeak: (() => void) | null;
}) {
  return (
    <section className="part" aria-live="polite" aria-label={part.name}>
      <header>
        <div>
          <h2>{part.name}</h2>
          <span lang="en">{part.term}</span>
        </div>
        {onSpeak && (
          <button className="hear" onClick={onSpeak} aria-label={`শুনুন: ${part.name}`}>
            <Icon name="volume" />
            শুনুন
          </button>
        )}
        <button className="icon" onClick={onClose} aria-label="তথ্য বন্ধ করুন">
          <Icon name="close" />
        </button>
      </header>
      <p>{part.info}</p>
      <div className="row">
        <button className="btn quiet" aria-pressed={isolated} onClick={onIsolate}>
          <Icon name="eye" />
          {isolated ? 'সব দেখান' : 'শুধু এটি দেখুন'}
        </button>
      </div>
      <details>
        <summary>সূত্র</summary>
        <SourceList ids={part.evidence} />
      </details>
    </section>
  );
}

const MODES: { value: PartMode; label: string }[] = [
  { value: 'solid', label: 'পুরো' },
  { value: 'ghost', label: 'স্বচ্ছ' },
  { value: 'hidden', label: 'লুকানো' },
];

export function LayerSheet({
  parts,
  overrides,
  cut,
  onChange,
  onCut,
  onReset,
  onClose,
}: {
  parts: Record<string, PartMode>;
  overrides: Record<string, PartMode>;
  cut: number;
  onChange: (o: Record<string, PartMode>) => void;
  onCut: (v: number) => void;
  onReset: () => void;
  onClose: () => void;
}) {
  return (
    <Sheet title="ভেতরে দেখুন" onClose={onClose}>
      {/* Layers of the whole body live on the body page; their file is not here. */}
      {LAYERS.filter((l) => PART.get(l.parts[0]!)?.asset !== 'layers').map((l) => {
        const modes = new Set(l.parts.map((id) => overrides[id] ?? parts[id] ?? 'hidden'));
        return (
          <fieldset key={l.id} className="seg">
            <legend>{l.name}</legend>
            {MODES.map((m) => (
              <label key={m.value}>
                <input
                  type="radio"
                  name={`layer-${l.id}`}
                  checked={modes.size === 1 && modes.has(m.value)}
                  onChange={() => onChange({ ...overrides, ...Object.fromEntries(l.parts.map((id) => [id, m.value])) })}
                />
                <span>{m.label}</span>
              </label>
            ))}
          </fieldset>
        );
      })}
      <label className="range">
        মস্তিষ্কের এক পাশ সরিয়ে ভেতরটা দেখুন
        <input type="range" min={0} max={1} step={0.05} value={cut} onChange={(e) => onCut(Number(e.target.value))} />
      </label>
      <button className="btn quiet" onClick={onReset}>
        শুরুর অবস্থায় আনুন
      </button>
    </Sheet>
  );
}

export function Choice<K extends keyof Settings>({
  name,
  legend,
  options,
}: {
  name: K;
  legend: string;
  options: { value: Settings[K]; label: string }[];
}) {
  const s = useSettings();
  return (
    <fieldset className="seg">
      <legend>{legend}</legend>
      {options.map((o) => (
        <label key={String(o.value)}>
          <input type="radio" name={name} checked={s[name] === o.value} onChange={() => updateSettings({ [name]: o.value })} />
          <span>{o.label}</span>
        </label>
      ))}
    </fieldset>
  );
}

const Level = ({ name, label }: { name: 'volume' | 'natureLevel' | 'musicLevel'; label: string }) => {
  const s = useSettings();
  return (
    <label className="range">
      {label}
      <input
        type="range"
        min={0}
        max={1}
        step={0.05}
        value={s[name]}
        onChange={(e) => updateSettings({ [name]: Number(e.target.value) })}
      />
    </label>
  );
};
export const Toggle = ({ name, label }: { name: 'sound' | 'music' | 'heart' | 'easy' | 'buzz' | 'keep' | 'stops'; label: string }) => {
  const s = useSettings();
  return (
    <label className="toggle">
      <input type="checkbox" role="switch" checked={s[name]} onChange={(e) => updateSettings({ [name]: e.target.checked })} />
      <span>{label}</span>
    </label>
  );
};

/** `tone` is the settings sheet, where the switch itself already stands at the top. */
export function SoundChoices({ tone }: { tone?: boolean }) {
  const s = useSettings();
  return (
    <>
      {!tone && <Toggle name="sound" label="পেছনের শব্দ" />}
      {s.sound && (
        <>
          <Choice
            name="nature"
            legend="কোন জায়গার শব্দ"
            options={[
              { value: 'auto', label: 'আলোর সঙ্গে' },
              { value: 'morning', label: 'ভোরের পাখি' },
              { value: 'river', label: 'নদী' },
              { value: 'rain', label: 'টিনের চালে বৃষ্টি' },
              { value: 'night', label: 'রাতের ঝিঁঝিঁ' },
              { value: 'off', label: 'শুধু সুর' },
            ]}
          />
          <Level name="natureLevel" label="প্রকৃতির শব্দ" />
          <Toggle name="music" label="শান্ত সুর" />
          {s.music && <Level name="musicLevel" label="সুরের জোর" />}
          <Toggle name="heart" label="ছবির হৃৎপিণ্ডের শব্দ" />
        </>
      )}
      {tone && <Tones />}
    </>
  );
}

/** Off every time the app opens. It makes no promise, and says who should leave it alone. */
function Tones() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    onTone(setOn);
    return () => onTone(null);
  }, []);
  return (
    <details className="tone">
      <summary>হেডফোনে দুই কানে দুই সুর (নতুন, সবার ভালো না-ও লাগতে পারে)</summary>
      <p>দুই কানে সামান্য আলাদা দুটো সুর বাজে। কারও শুনতে আরাম লাগে, কারও লাগে না। মন বা মস্তিষ্ক বদলে দেয়, এমন প্রমাণ পাকা নয়।</p>
      <p>
        আওয়াজ কম রাখুন। গাড়ি চালানো বা রাস্তা পার হওয়ার সময় শুনবেন না। খিঁচুনি, কানে ভোঁ ভোঁ বা শব্দে কষ্ট থাকলে আগে ডাক্তারকে জিজ্ঞেস করুন। খারাপ লাগলে
        থামান।
      </p>
      <div className="row">
        <button className="btn quiet" aria-pressed={on} onClick={() => setTone(on ? null : 6)}>
          {on ? 'থামান' : 'হেডফোন পরে শুনুন'}
        </button>
      </div>
      <p className="fine">১০ মিনিট পর নিজেই থামে। গল্প শুরু হলেও থামে।</p>
    </details>
  );
}

const TABS = [
  { id: 'see', name: 'দেখা', icon: 'eye' },
  { id: 'hear', name: 'শোনা', icon: 'volume' },
  { id: 'own', name: 'গোপনীয়তা', icon: 'calendar' },
  { id: 'phone', name: 'ফোন', icon: 'mobile' },
] as const;

/** Four short pages instead of one long one. Every change shows at once behind the sheet, so there is nothing to save. */
export function SettingsSheet({ onClose, voice }: { onClose: () => void; voice?: boolean }) {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>(voice === false ? 'hear' : 'see');
  const { easy } = useSettings();
  const canBuzz = 'vibrate' in navigator;
  return (
    <Sheet title="আরাম" onClose={onClose}>
      <Toggle name="sound" label="পেছনের শব্দ" />
      <div className="tabs" role="group" aria-label="কোন সেটিংস">
        {TABS.map((t) => (
          <button key={t.id} aria-pressed={tab === t.id} onClick={() => setTab(t.id)}>
            <Icon name={t.icon} />
            {t.name}
          </button>
        ))}
      </div>
      {tab === 'see' && (
        <>
          <Toggle name="easy" label="বড় ও সহজ: বড় লেখা, বড় বোতাম, পাতা নিজে পড়ে শোনায়" />
          <Choice
            name="world"
            legend="রং ও আলো"
            options={[
              { value: 'auto', label: 'সময়ের সঙ্গে' },
              { value: 'dawn', label: 'ভোর' },
              { value: 'dusk', label: 'গোধূলি' },
              { value: 'night', label: 'রাত' },
            ]}
          />
          <Choice
            name="light"
            legend="পর্দার উজ্জ্বলতা"
            options={[
              { value: 1, label: 'পুরো' },
              { value: 0.85, label: 'একটু কম' },
              { value: 0.7, label: 'মৃদু' },
              { value: 0.55, label: 'খুব মৃদু' },
            ]}
          />
          <Choice
            name="textScale"
            legend={easy ? 'লেখার আকার (“বড় ও সহজ” চালু, তাই অন্তত “আরও বড়”)' : 'লেখার আকার'}
            options={[
              { value: 1, label: 'সাধারণ' },
              { value: 1.15, label: 'বড়' },
              { value: 1.3, label: 'আরও বড়' },
              { value: 1.5, label: 'সবচেয়ে বড়' },
            ]}
          />
          <Choice
            name="motion"
            legend="নড়াচড়া"
            options={[
              { value: 'auto', label: 'ফোনের মতো' },
              { value: 'full', label: 'চালু' },
              { value: 'reduced', label: 'কম' },
            ]}
          />
        </>
      )}
      {tab === 'hear' && (
        <>
          {voice === false && <VoiceHelp />}
          <Choice
            name="muted"
            legend="কণ্ঠ"
            options={[
              { value: false, label: 'চালু' },
              { value: true, label: 'চুপচাপ' },
            ]}
          />
          <Choice
            name="captions"
            legend="কথার লেখা"
            options={[
              { value: 'on', label: 'সব সময়' },
              { value: 'auto', label: 'কণ্ঠ না থাকলে' },
              { value: 'off', label: 'বন্ধ' },
            ]}
          />
          <Toggle name="stops" label="প্রতিটা ধাপের শেষে থামুক" />
          <SoundChoices tone />
          {canBuzz && <Toggle name="buzz" label="শ্বাসের ছন্দে ফোন আলতো কাঁপবে" />}
          {voice !== false && (
            <details>
              <summary>কণ্ঠ শোনা না গেলে</summary>
              <VoiceHelp />
            </details>
          )}
        </>
      )}
      {tab === 'own' && <Own />}
      {tab === 'phone' && (
        <>
          <Choice
            name="quality"
            legend="ছবি কত পরিষ্কার"
            options={[
              { value: 'auto', label: 'নিজে বাছবে' },
              { value: 'high', label: 'খুব পরিষ্কার' },
              { value: 'lite', label: 'হালকা' },
              { value: 'off', label: 'শুধু ছবি' },
            ]}
          />
          <p>পুরোনো ফোন, কম চার্জ বা ধীর ইন্টারনেটে “হালকা” বা “শুধু ছবি” বাছুন। “শুধু ছবি” বাছলে গল্প থামা ছবি আর কণ্ঠ দিয়ে চলে। কিছু বাদ যায় না।</p>
          <p>একবার খোলা অংশ পরে ইন্টারনেট ছাড়াও চলে।</p>
        </>
      )}
    </Sheet>
  );
}

/** What stays on the phone, and how to take it away. Said plainly, because someone may be watching over a shoulder. */
function Own() {
  const [state, setState] = useState<'no' | 'sure' | 'done'>('no');
  const asked = useRef(0);
  const press = () => {
    if (state !== 'sure') {
      asked.current = Date.now();
      setState('sure');
      return;
    }
    // The second touch of a trembling double tap is not an answer.
    if (Date.now() - asked.current < 400) return;
    void clearTraces().then(() => setState('done'));
  };
  return (
    <>
      <p className="note">
        <span>
          <b>পাতা লুকানো:</b> ওপরের ক্যালেন্ডার চিহ্ন স্পর্শ করলে অ্যাপটি সাধারণ ক্যালেন্ডার হয়ে যায়, শব্দও থামে। ফিরতে আজকের তারিখে পরপর দুবার স্পর্শ
          করুন।
        </span>
      </p>
      <Toggle name="keep" label="কোথায় থেমেছিলাম, মনে রাখুক" />
      <p>
        এই ফোনে থাকে শুধু এই পছন্দগুলো, শেষ কোথায় থেমেছিলেন, আর ইন্টারনেট ছাড়া চলার ফাইল। কী দেখলেন তার কোনো তালিকা রাখা হয় না। কোথাও কিছু পাঠানো
        হয় না।
      </p>
      <button className="btn quiet" onClick={press}>
        {state === 'sure' ? 'হ্যাঁ, সব মুছুন' : 'ছাপ মুছুন'}
      </button>
      <p className="fine" role="status">
        {state === 'done'
          ? 'মোছা হয়েছে। এরপর ইন্টারনেট ছাড়া চালাতে হলে একবার ইন্টারনেটসহ খুলতে হবে।'
          : state === 'sure'
            ? 'পছন্দ আর থামার জায়গা মুছে যাবে।'
            : ''}
      </p>
      {!window.MindVoice && <p className="fine">ব্রাউজারের নিজের ইতিহাস এখান থেকে মোছা যায় না। সেটা ব্রাউজারের সেটিংস থেকে মুছুন।</p>}
    </>
  );
}

/** What is missing, in one line, and how to add it. In a story's sheet the second part waits in a fold. */
export const NoVoice = () => (
  <p>
    <b>এই যন্ত্রে বাংলা কণ্ঠ পাওয়া যায়নি।</b> গল্প চলবে, কথাগুলো লেখায় আসবে।
  </p>
);
export const AddVoice = () => (
  <p>
    Android ফোনে কণ্ঠ যোগ করতে Settings থেকে Text-to-speech output খুলুন। Google-এর engine-এর পাশের সেটিংসে Install voice data স্পর্শ করুন, শেষে
    বাংলা বাছুন। ফোনভেদে নামগুলো একটু আলাদা হতে পারে।
  </p>
);
export const VoiceHelp = () => (
  <div className="note">
    <NoVoice />
    <AddVoice />
  </div>
);
