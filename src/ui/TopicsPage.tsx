import { useState } from 'react';
import { GROUPS } from '../content';
import { Icon } from './icons';
import { More, Stories, useShelf } from './lists';
import { Listen } from './Listen';
import { ADULT, faceOf, find, FOR_ALL, grave, groupsOf, isOpen } from './pick';
import { bn } from './settings';
import { picture } from './ways';

/** What was typed, until the app is closed: coming back from a story finds the search as it was. */
const last = { text: '' };

/** The stories of one group, six at a time. */
function Group({ id, name }: { id: string; name: string }) {
  const [now, setNow] = useState(-1);
  const all = FOR_ALL.filter((t) => t.group === id);
  const { shown, more } = useShelf(`group-${id}`, all);
  return (
    <main className="page list" tabIndex={-1}>
      <h1>{name}</h1>
      <p className="lead line">{bn(all.filter(isOpen).length)}টা গল্প</p>
      <Listen lines={shown.filter(isOpen).map((t) => ({ id: `ui-topic-${t.id}`, text: `${t.title}। ${t.line}` }))} onLine={setNow} />
      <Stories of={shown} now={now} />
      <More onClick={more} />
    </main>
  );
}

/** Eight pictures, one for each group, so that the first screen asks for one choice and not for reading a long list. */
function Tiles() {
  const [now, setNow] = useState(-1);
  const groups = groupsOf(FOR_ALL);
  return (
    <>
      <Listen lines={groups.map((g) => ({ id: `ui-group-${g.id}`, text: `${g.name}।` }))} onLine={setNow} />
      <ul className="tiles">
        {groups.map((g, i) => {
          const still = faceOf(g.id);
          return (
            <li key={g.id}>
              <a className="tile pic" href={`#/topics/${g.id}`} data-now={now === i}>
                {still && <img src={picture(still)} alt="" />}
                <span>
                  <b>{g.name}</b>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </>
  );
}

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
      <h1>কার গল্প দেখবেন?</h1>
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
      {grave(text) && (
        <a className="urgent" href="#/help/alone">
          <Icon name="talk" />
          আপনি একা নন। এখনই কারও সঙ্গে কথা বলা যায়।
        </a>
      )}
      <p className="sr" role="status">
        {typed ? `${bn(list.length)}টি গল্প পাওয়া গেছে` : ''}
      </p>
      {!typed ? (
        <Tiles />
      ) : list.length ? (
        <>
          <Listen lines={shown.filter(isOpen).map((t) => ({ id: `ui-topic-${t.id}`, text: `${t.title}। ${t.line}` }))} onLine={setNow} />
          <Stories of={shown} now={now} />
          <More onClick={more} />
        </>
      ) : (
        <>
          <h2>এই নামে কিছু পাওয়া গেল না</h2>
          <p>নাম না জানলেও চলে। ছবি দেখে বাছুন।</p>
          <Tiles />
        </>
      )}
      <p className="row">
        <a className="btn quiet" href="#/feel">
          <Icon name="heart" />
          কোনটা জানি না
        </a>
        {ADULT.length > 0 && (
          <a className="btn quiet" href="#/adults">
            <Icon name="low" />
            বড়দের কথা
          </a>
        )}
      </p>
    </main>
  );
}
