import { useEffect, useRef, useState, type ReactNode } from 'react';
import { hush, say, type Line } from '../narration/say';
import { onVoicesChanged } from '../narration/voices';
import { Icon } from './icons';
import { getSettings, isReduced, updateSettings } from './settings';

/** The top of a page: its title, at most one line under it, and beside them the one round button that reads the page aloud. */
export const Head = ({ children, listen, mid }: { children: ReactNode; listen?: ReactNode; mid?: boolean }) => (
  <div className={mid ? 'head mid' : 'head'}>
    <div>{children}</div>
    {listen}
  </div>
);

/** Reads a page's choices one by one, so that nobody has to be able to read. `onLine` says which one is being read, -1 for none. */
export function Listen({ lines, onLine }: { lines: Line[]; onLine?: (i: number) => void }) {
  const [on, setOn] = useState(false);
  const [none, setNone] = useState(false);
  const tell = useRef(onLine);
  tell.current = onLine;
  const light = (i: number) => {
    tell.current?.(i);
    // The one being read comes into sight by itself, for eyes that follow the voice.
    if (i >= 0)
      setTimeout(
        () =>
          document
            .querySelector('[data-now="true"]')
            ?.scrollIntoView({ block: 'nearest', behavior: isReduced(getSettings()) ? 'auto' : 'smooth' }),
        60,
      );
  };
  const stop = () => {
    hush();
    setOn(false);
    light(-1);
  };
  const start = () => {
    // Pressing "listen" is asking for the voice, so silence chosen earlier gives way.
    if (getSettings().muted) updateSettings({ muted: false });
    const ok = say(
      lines,
      {
        line: light,
        done: () => {
          setOn(false);
          light(-1);
        },
      },
      'calm',
    );
    setOn(ok);
    setNone(!ok);
    waiting.current = !ok;
  };
  const waiting = useRef(false),
    again = useRef(start);
  again.current = start;
  useEffect(() => {
    if (getSettings().easy && !getSettings().muted) start();
    // Chrome fills its list of voices a moment after the page opens: what found no voice then is tried again when it does.
    const off = onVoicesChanged(() => {
      if (waiting.current) again.current();
    });
    return () => {
      off();
      hush();
    };
  }, []);
  // A list that was narrowed is another list: reading on would light the wrong card.
  const key = lines.map((l) => l.id).join();
  const first = useRef(key);
  useEffect(() => {
    if (first.current !== key) {
      first.current = key;
      if (on) stop();
    }
  }, [key]);
  return (
    <>
      <button className="hear" onClick={on ? stop : start} data-on={on} aria-label={on ? 'থামান' : 'শুনুন'}>
        <Icon name={on ? 'pause' : 'volume'} />
      </button>
      {none && (
        <p className="fine" role="status">
          এই ফোনে বাংলা কণ্ঠ পাওয়া যায়নি। কীভাবে যোগ করবেন, তা "শোনা" সেটিংসে আছে।
        </p>
      )}
    </>
  );
}
