import { useState } from 'react';
import near from '../content/near.json';
import type { Topic } from '../content';
import { SourceList } from './common';
import { Icon } from './icons';
import { Head, Listen } from './Listen';
import { More, StoryCard, useShelf } from './lists';
import { FEEL, NEAR, OPEN, seenIn, SPOTS } from './pick';

/** The place last looked at, until the app is closed: coming back from a story finds the list as it was. */
const last = { spot: 'chest' };

/**
 * The way in without a name. For oneself: where in the body it is felt, then what it feels like. For someone beside another
 * person (`near`): what can be seen. No illness is named here, because a name frightens some people and most do not know it.
 */
export function FeelPage({ near: beside = false }: { near?: boolean }) {
  const key = beside ? 'near' : 'feel';
  const [spot, setSpot] = useState(last.spot);
  const [now, setNow] = useState(-1);
  const places = SPOTS.find((s) => s.id === spot)!.of;
  const list = beside ? NEAR : FEEL.filter((t) => places.includes(t.place!));
  const { shown, more } = useShelf(beside ? key : `${key}-${spot}`, list);
  const words = (t: Topic) => (beside ? seenIn(t.id)!.sees : t.feels!.slice(0, 1));
  const title = beside ? near.title : 'কেমন লাগছে?';
  const lead = beside ? near.lead : 'যেটা মেলে, সেটা ছুঁন।';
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
      <div className="nowrow">
        {beside ? (
          <a className="btn big first" href={`#/lesson/${main.id}/${main.beside}`}>
            <Icon name="together" />
            <span>
              <b>এখনই তার খুব খারাপ লাগছে</b>
              <i>পাশে থেকে কী করবেন</i>
            </span>
          </a>
        ) : (
          <a className="btn big first" href="#/calm">
            <Icon name="leaf" />
            <span>
              <b>এখনই হচ্ছে?</b>
              <i>আগে শান্ত হই</i>
            </span>
          </a>
        )}
        <a className="urgent" href="#/help/danger">
          <Icon name="emergency" />
          {beside ? 'জ্ঞান নেই, শ্বাসকষ্ট, বুকে ব্যথা হলে' : 'বুকে ব্যথা, এক পাশ অবশ বা জ্ঞান হারালে'}
        </a>
      </div>
      {!beside && (
        <div className="groups" role="group" aria-label="কোথায় টের পান">
          {SPOTS.map((s) => (
            <button key={s.id} aria-pressed={spot === s.id} onClick={() => setSpot((last.spot = s.id))}>
              {s.name}
            </button>
          ))}
        </div>
      )}
      <ul className="feels">
        {shown.map((t, i) => (
          <StoryCard
            key={t.id}
            t={t}
            say={beside ? words(t) : words(t).map((w) => `“${w}”`)}
            under={beside ? seenIn(t.id)!.taken : undefined}
            still={beside ? seenIn(t.id)!.still : t.still}
            where={false}
            now={now === i + 1}
          />
        ))}
      </ul>
      <More onClick={more} />
      <section aria-labelledby="none">
        <h2 id="none">{beside ? 'কেউ অসুস্থ নয়, শুধু জানতে চাই' : 'কোনোটাই মেলে না?'}</h2>
        <p>{beside ? 'মন আর শরীর কীভাবে কাজ করে, ঘুরে দেখতে পারেন।' : 'তাতেও ঠিক আছে। কষ্টের সব সময় নাম থাকে না।'}</p>
        <p className="pairs">
          {beside ? (
            <>
              <a className="btn quiet" href="#/body">
                <Icon name="body" />
                শরীরে ছুঁয়ে দেখি
              </a>
              <a className="btn quiet" href="#/topics">
                <Icon name="book" />
                সব গল্প
              </a>
            </>
          ) : (
            <>
              <a className="btn quiet" href="#/inside">
                <Icon name="body" />
                শরীরের লক্ষণ থেকে বাছি
              </a>
              <a className="btn quiet" href="#/topics">
                <Icon name="search" />
                নিজের কথায় খুঁজি
              </a>
              <a className="btn quiet" href="#/topics/care">
                <Icon name="together" />
                সাহায্য নিতে দ্বিধা
              </a>
              <a className="btn quiet" href="#/help/talk">
                <Icon name="talk" />
                কারও সঙ্গে কথা বলি
              </a>
            </>
          )}
        </p>
      </section>
      <p className="review">এটা রোগ মাপে না। মিল পেলেই রোগ আছে, এমন নয়। কী হয়েছে, তা ডাক্তার দেখে বলবেন।</p>
      {beside && (
        <details>
          <summary>এগুলো কোথা থেকে</summary>
          <SourceList ids={NEAR.flatMap((t) => seenIn(t.id)!.evidence)} />
        </details>
      )}
    </main>
  );
}
