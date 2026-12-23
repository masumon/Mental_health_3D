import { useState, type ReactNode } from 'react';
import emergency from '../config/emergency.json';
import { Icon } from './icons';
import { Stories } from './lists';
import { ADULT, OPEN } from './pick';

/** What the person said, until the app is closed. Never stored: on a shared phone the next person is asked again. */
let age: 'adult' | 'young' | null = null;

/** Stands in front of everything for adults, a direct link to a story too. It is a question, not a proof. */
export function AdultDoor({ children }: { children: ReactNode }) {
  const [is, setIs] = useState(age);
  const answer = (a: 'adult' | 'young' | null) => { age = a; setIs(a); };
  if (is === 'adult') return <>{children}</>;
  if (is === 'young') {
    const child = emergency.helplines.find((h) => h.dial === '1098');
    const young = OPEN.filter((t) => t.group === 'young' || (t.group === 'mind' && t.feels));
    return (
      <main className="page list" tabIndex={-1}>
        <h1>এই অংশটা বড়দের</h1>
        <p className="lead">এগুলো আপনার জন্য খোলা আছে।</p>
        <Stories of={young} />
        {child && <ul className="calls"><li><a className="call-card" href={`tel:${child.dial}`}><Icon name="phone" /><span><b>{child.number}</b><span>{child.name}</span></span></a><p>কেউ কষ্ট দিলে, ভয় দেখালে বা জোর করলে। {child.detail}</p></li></ul>}
        <p><button className="link" onClick={() => answer(null)}>ভুল চেপেছি</button></p>
      </main>
    );
  }
  return (
    <main className="page" tabIndex={-1}>
      <h1>আপনার বয়স কত?</h1>
      <p className="lead">সামনের কথাগুলো শুধু বড়দের জন্য।</p>
      <div className="two">
        <button className="btn quiet" onClick={() => answer('adult')}>১৮ বা তার বেশি</button>
        <button className="btn quiet" onClick={() => answer('young')}>১৮-র কম</button>
      </div>
      <p className="fine">উত্তরটা কোথাও রাখা হয় না। আমরা যাচাই করতে পারি না, তাই সত্যিটা বলবেন।</p>
    </main>
  );
}

export const Adults = () => (
  <main className="page list" tabIndex={-1}>
    <h1>বড়দের জন্য</h1>
    <p className="lead">লজ্জার কিছু নেই। এখানে যা দেখবেন, তা কেউ জানবে না।</p>
    <Stories of={ADULT} />
    <p className="fine">আশেপাশে কেউ থাকলে ওপরের ক্যালেন্ডার চিহ্ন ছুঁলেই পাতা লুকায়। ফোনের ব্রাউজারের ইতিহাস আলাদা মুছতে হয়।</p>
  </main>
);
