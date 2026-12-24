import { useEffect, useState } from 'react';
import { enlarged } from '../content';
import { loadInside, type InsideData } from '../content/inside';

/** The signs and journeys, or null while they load. If they cannot be fetched, the page around them still works. */
export function useInside(): { data: InsideData | null; failed: boolean } {
  const [data, setData] = useState<InsideData | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    loadInside().then((d) => { if (live) setData(d); }, () => { if (live) setFailed(true); });
    return () => { live = false; };
  }, []);
  return { data, failed };
}

// The app starts without them.
enlarged.off();
/** The enlarged views (blood, skin, a nerve gap) are loaded with the body while a page that may show them is open. */
export function useEnlarged() {
  useState(enlarged.on);
  useEffect(() => { enlarged.on(); return enlarged.off; }, []);
}
