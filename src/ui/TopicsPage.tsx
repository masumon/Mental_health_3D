import { useState } from 'react';
import { GROUPS, type Topic } from '../content';
import { Icon, Pic } from './icons';
import { More, Stories, useShelf } from './lists';
import { Head, Listen } from './Listen';
import { ADULT, faceOf, find, FOR_ALL, grave, groupsOf, isOpen } from './pick';
import { Danger } from './Places';
import { bn } from './settings';
import { picture } from './ways';

/** What was typed, until the app is closed: coming back from a story finds the search as it was. */
const last = { text: '' };

const told = (of: Topic[]) => of.filter(isOpen).map((t) => ({ id: `ui-topic-${t.id}`, text: `${t.title}। ${t.line}` }));

/** The stories of one group, six at a time. */
function Group({ id, name }: { id: string; name: string }) {
  const [now, setNow] = useState(-1);
  const all = FOR_ALL.filter((t) => t.group === id);
  const { shown, more } = useShelf(`group-${id}`, all);
  return (
    <main className="page list" tabIndex={-1}>
      <Head listen={<Listen lines={told(shown)} onLine={setNow} />}>
        <h1>{name}</h1>
        <p className="lead line">{bn(all.filter(isOpen).length)}টা গল্প</p>
      </Head>
      <Stories of={shown} now={now} />
      <More onClick={more} />
    </main>
  );
}

/** Eight pictures, one for each group, so that the first screen asks for one choice and not for reading a long list. */
const Tiles = ({ now }: { now: number }) => (
  <ul className="tiles">
    {groupsOf(FOR_ALL).map((g, i) => {
      const still = faceOf(g.id);
      return (
        <li key={g.id}>
          <a className="tile pic" href={`#/topics/${g.id}`} data-now={now === i}>
            {still && <img src={picture(still)} alt="" />}
            <span>
              <b>{g.name}</b>
              <i>{bn(FOR_ALL.filter((t) => t.group === g.id && isOpen(t)).length)}টা গল্প</i>
            </span>
          </a>
        </li>
      );
    })}
  </ul>
);

/** Every story for everyone. `#/topics/<group>` is one group; the search is for those who know a word. */
export function TopicsPage({ open }: { open?: string }) {
  const [text, setText] = useState(last.text);
  const [now, setNow] = useState(-1);
  const typed = text.trim();
  const list = typed ? find(text) : [];
  const { shown, more } = useShelf(`find-${typed}`, list);
  const group = GROUPS.find((g) => g.id === open);
  if (group) return <Group id={group.id} name={group.name} />;
  return (
    <main className="page list" tabIndex={-1}>
      <Head
        listen={
          <Listen
            lines={list.length ? told(shown) : groupsOf(FOR_ALL).map((g) => ({ id: `ui-group-${g.id}`, text: `${g.name}।` }))}
            onLine={setNow}
          />
        }
      >
        <h1>কার গল্প দেখবেন?</h1>
      </Head>
      <label className="find">
        <span className="sr">গল্প খুঁজুন</span>
        <Icon name="search" />
        <input
          type="search"
          value={text}
          onChange={(e) => setText((last.text = e.target.value))}
          placeholder="যেমন: ঘুম, টেনশন, মাথা গরম"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
        />
      </label>
      {grave(text) && <Danger to="#/help/alone" sign="talk" title="আপনি একা নন" text="এখনই কারও সঙ্গে কথা বলা যায়।" />}
      <p className="sr" role="status">
        {typed ? `${bn(list.length)}টি গল্প পাওয়া গেছে` : ''}
      </p>
      {!typed ? (
        <Tiles now={now} />
      ) : list.length ? (
        <>
          <Stories of={shown} now={now} />
          <More onClick={more} />
        </>
      ) : (
        <>
          <h2>এই নামে কিছু পাওয়া গেল না</h2>
          <p>নাম না জানলেও চলে। ছবি দেখে বাছুন।</p>
          <Tiles now={now} />
        </>
      )}
      <p className="pairs">
        <a className="btn quiet" href="#/feel">
          <Pic name="heart" />
          কোনটা জানি না
        </a>
        {ADULT.length > 0 && (
          <a className="btn quiet" href="#/adults">
            <Icon name="lock" />
            বড়দের কথা
          </a>
        )}
      </p>
    </main>
  );
}
