import { useState } from 'react';
import { say, type Line } from '../narration/say';
import { Icon } from './icons';
import { getSettings, updateSettings } from './settings';
import './again.css';

/** On the pages that speak by themselves: hear it once more, for whoever cannot read it back. */
export function Again({ lines, onLine }: { lines: Line[]; onLine?: (i: number) => void }) {
  const [none, setNone] = useState(false);
  const go = () => {
    // Asking for the voice undoes a silence chosen earlier, as "listen" does.
    if (getSettings().muted) updateSettings({ muted: false });
    setNone(!say(lines, { line: onLine, done: () => onLine?.(-1) }, 'calm'));
  };
  return (
    <>
      <button className="hear" onClick={go} aria-label="আবার শুনুন">
        <Icon name="volume" />
        শুনুন
      </button>
      {none && (
        <small className="fine" role="status">
          এই ফোনে বাংলা কণ্ঠ পাওয়া যায়নি।
        </small>
      )}
    </>
  );
}
