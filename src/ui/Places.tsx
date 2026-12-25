import { useState } from 'react';
import { Icon, Pic } from './icons';
import { SPOTS } from './pick';

/** The place last looked at, until the app is closed. One for both pages: whoever goes from stories to the body is not asked again. */
let kept = '';

/** Where it is felt: nothing chosen shows a little of everything, and a second touch lets go. */
export function usePlace() {
  const [place, setPlace] = useState(kept);
  const pick = (id: string) => {
    kept = id === place ? '' : id;
    setPlace(kept);
  };
  return { place, pick };
}

export const Places = ({ place, pick }: ReturnType<typeof usePlace>) => (
  <div className="groups" role="group" aria-label="কোথায় টের পান">
    {SPOTS.map((s) => (
      <button key={s.id} aria-pressed={s.id === place} onClick={() => pick(s.id)}>
        {s.name}
      </button>
    ))}
  </div>
);

/** First calm, then danger: the same two at the top of both pages. */
export const Now = () => (
  <div className="nowrow">
    <a className="btn big first" href="#/calm">
      <Pic name="lily" />
      <span>
        <b>এখনই হচ্ছে?</b>
        <i>আগে শান্ত হই</i>
      </span>
    </a>
    <a className="urgent" href="#/help/danger">
      <Icon name="emergency" />
      বুকে ব্যথা, এক পাশ অবশ বা জ্ঞান হারালে
    </a>
  </div>
);

/** The end of both pages: words for whoever found nothing. */
export const Nothing = () => (
  <section aria-labelledby="none">
    <h2 id="none">কোনোটাই মেলে না?</h2>
    <p>তাতেও ঠিক আছে। কষ্টের সব সময় নাম থাকে না।</p>
    <p className="pairs">
      <a className="btn quiet" href="#/topics">
        <Icon name="search" />
        খুঁজি
      </a>
      <a className="btn quiet" href="#/help/talk">
        <Icon name="talk" />
        কথা বলি
      </a>
    </p>
  </section>
);
