import { useState } from 'react';
import near from '../content/near.json';
import type { Topic } from '../content';
import { SourceList } from './common';
import { Icon } from './icons';
import { Listen } from './Listen';
import { Groups } from './lists';
import { FEEL, NEAR, OPEN, seenIn } from './pick';
import { picture } from './ways';

/** The group last looked at, until the app is closed: coming back from a story finds the list as it was. */
const last = { feel: '', near: '' };

/**
 * The way in without a name. For oneself: what it feels like. For someone beside another person (`near`): what can be seen.
 * No illness is named here, because a name frightens some people and most do not know it.
 */
export function FeelPage({ near: beside = false }: { near?: boolean }) {
  const key = beside ? 'near' : 'feel';
  const [group, setGroup] = useState(last[key]);
  const [now, setNow] = useState(-1);
  const all = beside ? NEAR : FEEL;
  const list = all.filter((t) => !group || t.group === group);
  const words = (t: Topic) => (beside ? seenIn(t.id)!.sees : t.feels!);
  const title = beside ? near.title : 'কেমন লাগছে?';
  const lead = beside ? near.lead : 'যেটা মেলে, সেটা ছুঁন। ভেতরে কী হচ্ছে, কেন হচ্ছে, দেখা যাবে।';
  const lines = [
    { id: `ui-${key}-0`, text: `${title} ${lead}` },
    ...list.map((t) => ({ id: `ui-${key}-${t.id}`, text: `${words(t).join('। ')}।` })),
  ];
  const main = OPEN.find((t) => t.main)!;
  return (
    <main className="page list" tabIndex={-1}>
      <h1>{title}</h1>
      <p className="lead line">{lead}</p>
      <div className="row">
        <Listen lines={lines} onLine={setNow} />
        {!beside && (
          <a className="btn quiet" href="#/topics">
            <Icon name="book" />
            সব বিষয়
          </a>
        )}
      </div>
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
        <p className="row">
          <a className="btn quiet" href="#/inside">
            <Icon name="body" />
            শরীরের লক্ষণ ধরে দেখি, কেন হয়
          </a>
        </p>
      )}
      <Groups
        of={all}
        at={group}
        onPick={(id) => {
          last[key] = id;
          setGroup(id);
        }}
      />
      <ul className="feels">
        {list.map((t, i) => (
          <li key={t.id}>
            <a href={`#/lesson/${t.id}`} data-now={now === i + 1}>
              <img src={picture(beside ? seenIn(t.id)!.still : t.still!)} alt="" loading="lazy" />
              <span>
                {words(t).map((w) => (
                  <b key={w}>{beside ? w : `“${w}”`}</b>
                ))}
                {beside && <i>{seenIn(t.id)!.taken}</i>}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <section aria-labelledby="none">
        <h2 id="none">{beside ? 'কেউ অসুস্থ নয়, শুধু জানতে চাই' : 'কোনোটাই মেলে না'}</h2>
        <p>{beside ? 'মন আর শরীর কীভাবে কাজ করে, ঘুরে দেখতে পারেন।' : 'তাতেও ঠিক আছে। কষ্টের সব সময় নাম থাকে না।'}</p>
        <p className="row">
          <a className="btn quiet" href="#/body">
            <Icon name="body" />
            শরীরে ছুঁয়ে দেখি
          </a>
          {!beside && (
            <a className="btn quiet" href="#/help/talk">
              <Icon name="talk" />
              কারও সঙ্গে কথা বলি
            </a>
          )}
          <a className="btn quiet" href="#/topics">
            <Icon name="book" />
            সব বিষয়
          </a>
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
