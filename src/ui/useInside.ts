import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { shapeOf, type AgeId, type SexId, type ShapeId } from '../body/picture.mjs';
import { BODY, enlarged, viewOf } from '../content';
import { loadInside, type InsideData } from '../content/inside';
import { wear } from '../engine/shape';
import { isReduced, useSettings } from './settings';

/** The signs and journeys, or null while they load. If they cannot be fetched, the page around them still works. */
export function useInside(): { data: InsideData | null; failed: boolean } {
  const [data, setData] = useState<InsideData | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    loadInside().then(
      (d) => {
        if (live) setData(d);
      },
      () => {
        if (live) setFailed(true);
      },
    );
    return () => {
      live = false;
    };
  }, []);
  return { data, failed };
}

// The app starts without them.
enlarged.off();
/** The enlarged views (blood, skin, a nerve gap) are loaded with the body while a page that may show them is open. */
export function useEnlarged() {
  useState(enlarged.on);
  useEffect(() => {
    enlarged.on();
    return enlarged.off;
  }, []);
}

/** Whose body it is on this visit, once someone has said so. Kept for the next page, never stored. */
let own: SexId = 'man';
export function useSex(): [SexId, (s: SexId) => void] {
  const [sex, set] = useState(own);
  return [
    sex,
    (s) => {
      own = s;
      set(s);
    },
  ];
}

/** Puts on the body of this person, and answers under which name the camera finds a view of it. */
export function useBody(age: AgeId, sex: SexId, given?: ShapeId): (view: string) => string {
  const shape = given ?? shapeOf(age, sex),
    first = useRef(true);
  const still = isReduced(useSettings());
  useLayoutEffect(() => {
    wear(shape && BODY.shapes[shape], first.current || still);
    first.current = false;
  }, [shape, still]);
  useEffect(() => () => wear(undefined, true), []);
  return useCallback((view) => viewOf(view, shape), [shape]);
}
