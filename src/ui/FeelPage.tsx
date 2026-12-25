import { useMemo, useState } from 'react';
import near from '../content/near.json';
import type { Topic } from '../content';
import { SourceList } from './common';
import { Pic } from './icons';
import { Head, Listen } from './Listen';
import { More, StoryCard, useShelf } from './lists';
import { FEEL, mixed, NEAR, OPEN, seenIn, SPOTS } from './pick';
import { Danger, Nothing, Now, Places, usePlace } from './Places';

const feltIn = (place: string) => FEEL.filter((t) => SPOTS.find((s) => s.id === place)!.of.includes(t.place!));

/**
 * The way in without a name. For oneself: where in the body it is felt, then what it feels like. For someone beside another
 * person (`near`): what can be seen. No illness is named here, because a name frightens some people and most do not know it.
 */
export function FeelPage({ near: beside = false }: { near?: boolean }) {
  const key = beside ? 'near' : 'feel';
  const { place, pick } = usePlace();
  const [now, setNow] = useState(-1);
  const list = useMemo(() => {
    if (beside) return NEAR;
    if (!place) return mixed(SPOTS.map((s) => feltIn(s.id)));
    const also = SPOTS.find((s) => s.id === place)!.also ?? {};
    return [...FEEL.filter((t) => t.id in also), ...feltIn(place)];
  }, [beside, place]);
  const { shown, more } = useShelf(beside ? key : `${key}-${place}`, list);
  const said = (t: Topic) => t.feels![SPOTS.find((s) => s.id === place)?.also?.[t.id] ?? 0]!;
  const words = (t: Topic) => (beside ? seenIn(t.id)!.sees : [said(t)]);
  // The card of someone beside shows one thing seen; "listen" and the story say the rest.
  const card = (t: Topic) => (beside ? words(t).slice(0, 1) : words(t).map((w) => `“${w}”`));
  const title = beside ? near.title : 'কেমন লাগছে?';
  const lead = beside ? near.lead : 'যেটা মেলে, সেটা স্পর্শ করুন।';
  const lines = [
    { id: `ui-${key}-0`, text: `${title} ${lead}` },
    ...shown.map((t) => ({ id: `ui-${key}-${t.id}`, text: `${words(t).join('। ')}।` })),
  ];
  const main = OPEN.find((t) => t.main)!;
  return (
    <main className="page list" tabIndex={-1}>
      <Head listen={<Listen lines={lines} onLine={setNow} />}>
        <h1>{title}</h1>
        <p className="lead line">{lead}</p>
      </Head>
      {beside ? (
        <div className="nowrow">
          <a className="btn big first" href={`#/lesson/${main.id}/${main.beside}`}>
            <Pic name="together" />
            <span>
              <b>এখনই তার খুব খারাপ লাগছে</b>
              <i>পাশে থেকে কী করবেন</i>
            </span>
          </a>
          <Danger text="জ্ঞান নেই, শ্বাসকষ্ট, বুকে ব্যথা" />
        </div>
      ) : (
        <>
          <Now />
          <Places place={place} pick={pick} />
        </>
      )}
      <ul className={beside ? 'feels beside-cards' : 'feels'}>
        {shown.map((t, i) => (
          <StoryCard
            key={t.id}
            t={t}
            say={card(t)}
            under={beside ? seenIn(t.id)!.taken : undefined}
            still={beside ? seenIn(t.id)!.still : t.still}
            where={false}
            time={!beside}
            now={now === i + 1}
          />
        ))}
      </ul>
      <More onClick={more} />
      {beside ? (
        <section aria-labelledby="none">
          <h2 id="none">কেউ অসুস্থ নয়, শুধু জানতে চাই</h2>
          <p>মন আর শরীর কীভাবে কাজ করে, ঘুরে দেখতে পারেন।</p>
          <p className="pairs">
            <a className="btn quiet" href="#/body">
              <Pic name="body" />
              শরীরে স্পর্শ করে দেখুন
            </a>
            <a className="btn quiet" href="#/topics">
              <Pic name="book" />
              সব গল্প
            </a>
          </p>
        </section>
      ) : (
        <>
          <a className="btn quiet wide" href="#/inside">
            <Pic name="body" />
            শরীরে কী হয়, দেখুন
          </a>
          <Nothing />
        </>
      )}
      <p className="review">এটা রোগ মাপে না। মিল পেলেই রোগ আছে, এমন নয়। কী হয়েছে, তা ডাক্তার দেখে বলবেন।</p>
      {beside && (
        <details>
          <summary>এগুলোর সূত্র</summary>
          <SourceList ids={NEAR.flatMap((t) => seenIn(t.id)!.evidence)} />
        </details>
      )}
    </main>
  );
}
