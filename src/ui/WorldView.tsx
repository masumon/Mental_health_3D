import { useEffect, useRef, useState } from 'react';
import { onGuide } from '../world/guide';
import type { World } from '../world/World';
import { hasWebGL, isReduced, pickTier, pickWorld, useSettings } from './settings';

/** Background only: with no 3D the painted sky in the stylesheet stays, and nothing else changes. */
export function WorldView({ place }: { place: 'home' | 'calm' }) {
  const s = useSettings();
  const canvas = useRef<HTMLCanvasElement>(null);
  const world = useRef<World | null>(null);
  const [on, setOn] = useState(false);
  const off = s.quality === 'off';
  const still = isReduced(s);
  const lite = pickTier(s) === 'lite';
  const name = pickWorld(s);

  useEffect(() => {
    if (off || !hasWebGL()) return;
    let live = true;
    let end = () => {};
    import('../world/World')
      .then(({ World }) => {
        if (!live) return;
        const w = new World({ canvas: canvas.current!, world: name, place, lite, still });
        world.current = w;
        w.onLost = () => setOn(false);
        const unguide = onGuide((g) => w.guide(g));
        let rest = 0;
        // Not between two strokes of a thumb: starting the drawing again is what made the page stop (seen on a phone, 26 December 2026).
        const scroll = () => {
          w.stop();
          clearTimeout(rest);
          rest = window.setTimeout(() => window.scrollY <= window.innerHeight * 1.05 && w.start(), 800);
        };
        const move = (e: PointerEvent) => w.tilt((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
        window.addEventListener('scroll', scroll, { passive: true });
        window.addEventListener('pointermove', move, { passive: true });
        end = () => {
          unguide();
          clearTimeout(rest);
          window.removeEventListener('scroll', scroll);
          window.removeEventListener('pointermove', move);
          w.dispose();
          world.current = null;
        };
        if (still) setOn(true);
        else w.onReady = () => live && setOn(true);
      })
      .catch((e) => console.warn('living scene unavailable', e));
    return () => {
      live = false;
      end();
      setOn(false);
    };
  }, [off, still, lite]);
  useEffect(() => {
    world.current?.setWorld(name);
  }, [name]);
  useEffect(() => {
    world.current?.setPlace(place);
  }, [place]);
  return (
    <div className="world" aria-hidden="true">
      {!off && <canvas key={`${lite}${still}`} ref={canvas} data-on={on} />}
    </div>
  );
}
