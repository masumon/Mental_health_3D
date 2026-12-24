import { useState } from 'react';
import { Icon } from './icons';
import { Groups, Stories } from './lists';
import { Listen } from './Listen';
import { ADULT, FOR_ALL, find, groupsOf, isOpen } from './pick';
import { bn } from './settings';

const last = { group: '' };

/** Every topic for everyone. `#/topics/<group>` opens with that group chosen. Grouping keeps a long list easy; the search is for those who know a word. */
export function TopicsPage({ open }: { open?: string }) {
  const [group, setGroup] = useState(() => (open && groupsOf(FOR_ALL).some((g) => g.id === open) ? open : last.group));
  const [text, setText] = useState('');
  const [now, setNow] = useState(-1);
  const found = find(text);
  const list = text.trim() ? found : found.filter((t) => !group || t.group === group);
  return (
    <main className="page list" tabIndex={-1}>
      <h1>সব বিষয়</h1>
      {!text.trim() && (
        <Groups
          of={FOR_ALL}
          at={group}
          onPick={(id) => {
            last.group = id;
            setGroup(id);
          }}
        />
      )}
      <label className="find">
        <span className="sr">বিষয় খুঁজুন</span>
        <Icon name="search" />
        <input
          type="search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="যেমন: ঘুম, টেনশন, মাথা গরম"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
        />
      </label>
      <p className="sr" role="status">
        {text.trim() ? `${bn(list.length)}টি বিষয় পাওয়া গেছে` : ''}
      </p>
      {list.length > 0 && (
        <Listen lines={list.filter(isOpen).map((t) => ({ id: `ui-topic-${t.id}`, text: `${t.title}। ${t.line}` }))} onLine={setNow} />
      )}
      {list.length ? (
        <Stories of={list} now={now} />
      ) : (
        <section>
          <h2>এই নামে কিছু পাওয়া গেল না</h2>
          <p>নাম না জানলেও চলে। কেমন লাগছে, সেটা বেছে দেখুন।</p>
          <p className="row">
            <a className="btn" href="#/feel">
              <Icon name="heart" />
              কেমন লাগছে?
            </a>
            <a className="btn quiet" href="#/body">
              <Icon name="body" />
              শরীরে ছুঁয়ে দেখি
            </a>
          </p>
        </section>
      )}
      {ADULT.length > 0 && (
        <p className="lowline">
          <a href="#/adults">বড়দের জন্য আলাদা জায়গা</a>
        </p>
      )}
    </main>
  );
}
