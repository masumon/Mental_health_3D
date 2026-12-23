import { useEffect, useState } from 'react';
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
