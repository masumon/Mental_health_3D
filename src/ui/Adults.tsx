import { useLayoutEffect, useState, type ReactNode } from 'react';
import emergency from '../config/emergency.json';
import { Pic } from './icons';
import { Stories } from './lists';
import { Head, Listen } from './Listen';
import type { Topic } from '../content';
import { ADULT, isOpen, OPEN } from './pick';

/** What the person said, until the app is closed. Never stored: on a shared phone the next person is asked again. */
let age: 'adult' | 'young' | null = null;

const ASK = ['আপনার বয়স কত? সামনের কথাগুলো শুধু বড়দের জন্য।', 'আঠারো বা তার বেশি।', 'আঠারোর কম।'].map((text, i) => ({
  id: `ui-age-${i}`,
  text,
}));

/** A list that can also be heard: each story is named and lit in turn. */
function Aloud({ of, title, lead, id }: { of: Topic[]; title: string; lead: string; id: string }) {
  const [now, setNow] = useState(-1);
  return (
    <>
      <Head
        listen={
          <Listen
            lines={[
              { id: `ui-${id}-0`, text: `${title}। ${lead}` },
              ...of.filter(isOpen).map((t) => ({ id: `ui-topic-${t.id}`, text: `${t.title}। ${t.line}` })),
            ]}
            onLine={setNow}
          />
        }
      >
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </Head>
      <Stories of={of} now={now - 1} />
    </>
  );
}

/** Stands in front of everything for adults, a direct link to a story too. It is a question, not a proof. */
export function AdultDoor({ children }: { children: ReactNode }) {
  const [is, setIs] = useState(age);
  const answer = (a: 'adult' | 'young' | null) => {
    age = a;
    setIs(a);
  };
  const [now, setNow] = useState(-1);
  // A story typed in by its address brings a dark stage with it. The question before it is an ordinary page.
  useLayoutEffect(() => {
    if (is !== 'adult') document.documentElement.dataset.place = 'page';
  }, [is]);
  if (is === 'adult') return <>{children}</>;
  if (is === 'young') {
    const child = emergency.helplines.find((h) => h.dial === '1098');
    const young = OPEN.filter((t) => t.group === 'young' || (t.group === 'mind' && t.feels));
    return (
      <main className="page list" tabIndex={-1}>
        <Aloud of={young} title="এই অংশটা বড়দের" lead="এগুলো আপনার জন্য খোলা আছে।" id="young" />
        {child && (
          <ul className="calls">
            <li>
              <a className="call-card" href={`tel:${child.dial}`}>
                <Pic name="phone" />
                <span>
                  <b>{child.number}</b>
                  <span>{child.name}</span>
                </span>
              </a>
              <p>কেউ কষ্ট দিলে, ভয় দেখালে বা জোর করলে। {child.detail}</p>
            </li>
          </ul>
        )}
        <p>
          <button className="btn bare" onClick={() => answer(null)}>
            ভুল চেপেছি
          </button>
        </p>
      </main>
    );
  }
  return (
    <main className="page" tabIndex={-1}>
      <Head listen={<Listen lines={ASK} onLine={setNow} />}>
        <h1>আপনার বয়স কত?</h1>
        <p className="lead">সামনের কথাগুলো শুধু বড়দের জন্য।</p>
      </Head>
      <div className="two">
        <button className="btn quiet" data-now={now === 1} onClick={() => answer('adult')}>
          ১৮ বা তার বেশি
        </button>
        <button className="btn quiet" data-now={now === 2} onClick={() => answer('young')}>
          ১৮-র কম
        </button>
      </div>
      <p className="fine">উত্তরটা কোথাও রাখা হয় না। আমরা যাচাই করতে পারি না, তাই সত্যিটা বলবেন।</p>
    </main>
  );
}

export const Adults = () => (
  <main className="page list" tabIndex={-1}>
    <Aloud of={ADULT} title="বড়দের জন্য" lead="লজ্জার কিছু নেই। এখানে যা দেখবেন, তা কেউ জানবে না।" id="adults" />
    <p className="fine">
      আশেপাশে কেউ থাকলে ওপরের ক্যালেন্ডার চিহ্ন স্পর্শ করলেই পাতা লুকায়।{!window.MindVoice && ' ফোনের ব্রাউজারের ইতিহাস আলাদা মুছতে হয়।'}
    </p>
  </main>
);
