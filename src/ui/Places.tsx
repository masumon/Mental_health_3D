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

/** The card of danger: one shape on every page that has it. Seen at once, never an alarm: no red light, nothing that blinks. */
export function Danger({
  now,
  to = '#/help/danger',
  sign = 'emergency',
  title = 'এখনই বিপদ?',
  text = 'বুকে ব্যথা, শরীরের এক পাশ অবশ, জ্ঞান হারানো',
}: {
  now?: boolean;
  to?: string;
  sign?: 'emergency' | 'talk';
  title?: string;
  text?: string;
}) {
  return (
    <a className="urgent" href={to} data-now={now}>
      <span className="mark">
        <Icon name={sign} />
      </span>
      <span>
        <b>{title}</b>
        {text && <i>{text}</i>}
      </span>
      <Icon name="back" />
    </a>
  );
}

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
    <Danger />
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
        খুঁজুন
      </a>
      <a className="btn quiet" href="#/help/talk">
        <Pic name="talk" />
        কথা বলুন
      </a>
    </p>
  </section>
);
