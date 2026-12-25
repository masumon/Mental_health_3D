import { useLayoutEffect, useRef, type ReactNode } from 'react';
import site from '../config/site.config.json';
import { canGoBack } from './back';
import { hide } from './hide';
import { Icon, Pic } from './icons';
import { updateSettings, useSettings } from './settings';

/** What goes when the letters are large or the phone is narrow: first the word on the left, then the sound, which is in the settings too. Hide and help never go. */
const STEPS = 2;
function useFit() {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const bar = ref.current!;
    const fit = () => {
      for (let n = 0; n <= STEPS; n++) {
        bar.dataset.fit = String(n);
        if (bar.scrollWidth <= bar.clientWidth) return;
      }
    };
    // The watcher speaks once as soon as the page is laid out, before it is painted. Measuring here as well would lay the
    // whole page out inside React's own task, which made it the longest block on the 3D pages.
    const watch = new ResizeObserver(fit);
    // The bar for the width of the screen; what is in it for the size of the letters, and for what a story adds.
    for (const e of [bar, ...bar.children]) watch.observe(e);
    return () => watch.disconnect();
  });
  return ref;
}

/** One bar on every page: on the left the name or the way back, on the right the small jobs in one frame, then help in full colour. */
export function Bar({ up, sound, settings, help }: { up: string | null; sound: boolean; settings: (() => void) | null; help: boolean }) {
  const ref = useFit();
  const { sound: on } = useSettings();
  let left: ReactNode;
  if (up === null)
    left = (
      <span className="brand" role="img" aria-label={site.appName}>
        <Pic name="lily" />
        <span className="word">{site.appName}</span>
      </span>
    );
  else
    left = (
      <a
        className="brand"
        href={`#/${up}`}
        aria-label="পেছনে"
        onClick={(e) => {
          if (!canGoBack()) return;
          e.preventDefault();
          window.history.back();
        }}
      >
        <Icon name="back" />
        <span className="word">পেছনে</span>
      </a>
    );
  return (
    <header className="top" ref={ref}>
      {left}
      <nav aria-label="দ্রুত পথ">
        <div className="set">
          <button className="icon" onClick={hide} aria-label="পাতা লুকান">
            <Icon name="calendar" />
          </button>
          {sound && (
            <button className="icon tune" onClick={() => updateSettings({ sound: !on })} aria-pressed={on} aria-label="পেছনের শব্দ">
              <Icon name={on ? 'sound' : 'nosound'} />
            </button>
          )}
          {settings && (
            <button className="icon" onClick={settings} aria-label="আরামের সেটিংস">
              <Icon name="settings" />
            </button>
          )}
        </div>
        {help && (
          <a className="sos" href="#/help">
            <Icon name="phone" />
            সাহায্য
          </a>
        )}
      </nav>
    </header>
  );
}
