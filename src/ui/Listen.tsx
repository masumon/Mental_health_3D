import { useEffect, useRef, useState } from 'react';
import { hush, say, type Line } from '../narration/say';
import { Icon } from './icons';
import { getSettings, updateSettings } from './settings';

/** Reads a page's choices one by one, so that nobody has to be able to read. `onLine` says which one is being read, -1 for none. */
export function Listen({ lines, onLine }: { lines: Line[]; onLine?: (i: number) => void }) {
  const [on, setOn] = useState(false);
  const [none, setNone] = useState(false);
  const tell = useRef(onLine);
  tell.current = onLine;
  const stop = () => { hush(); setOn(false); tell.current?.(-1); };
  const start = () => {
    // Pressing "listen" is asking for the voice, so silence chosen earlier gives way.
    if (getSettings().muted) updateSettings({ muted: false });
    const ok = say(lines, { line: (i) => tell.current?.(i), done: () => { setOn(false); tell.current?.(-1); } }, 'calm');
    setOn(ok);
    setNone(!ok);
  };
  useEffect(() => {
    if (getSettings().easy && !getSettings().muted) start();
    return hush;
  }, []);
  // A list that was narrowed is another list: reading on would light the wrong card.
  const key = lines.map((l) => l.id).join();
  const first = useRef(key);
  useEffect(() => { if (first.current !== key) { first.current = key; if (on) stop(); } }, [key]);
  return (
    <div className="listen">
      <button className="btn quiet" onClick={on ? stop : start} aria-pressed={on}><Icon name={on ? 'pause' : 'volume'} />{on ? 'থামান' : 'শুনুন'}</button>
      {none && <p className="fine" role="status">এই ফোনে বাংলা কণ্ঠ পাওয়া যায়নি। কীভাবে যোগ করবেন, তা "শোনা" সেটিংসে আছে।</p>}
    </div>
  );
}
