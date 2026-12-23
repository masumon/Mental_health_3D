import { useEffect, useState, useSyncExternalStore } from 'react';
import site from '../config/site.config.json';
import { DEVELOPER } from '../config/developer';
import { GROUPS, SOURCES, TOPICS } from '../content';
import { BodyPage } from './BodyPage';
import { CalendarPage } from './CalendarPage';
import { CalmPage } from './CalmPage';
import { ReviewNote, SettingsSheet } from './common';
import { ExplorePage } from './ExplorePage';
import { HelpPage } from './HelpPage';
import { InsideList } from './InsideList';
import { InsidePage } from './InsidePage';
import { hide, isHidden, onHide } from './hide';
import { Icon } from './icons';
import { LessonPage } from './LessonPage';
import { WorldView } from './WorldView';
import { getPlace } from './place';
import { updateSettings, useSettings } from './settings';

const route = () => window.location.hash.replace(/^#\/?/, '').split('/');

export function App() {
  const [path, setPath] = useState(route);
  const [online, setOnline] = useState(navigator.onLine);
  const [settings, setSettings] = useState(false);
  useEffect(() => {
    const nav = () => { setPath(route()); window.scrollTo(0, 0); };
    const net = () => setOnline(navigator.onLine);
    window.addEventListener('hashchange', nav);
    window.addEventListener('online', net);
    window.addEventListener('offline', net);
    return () => { window.removeEventListener('hashchange', nav); window.removeEventListener('online', net); window.removeEventListener('offline', net); };
  }, []);
  const hidden = useSyncExternalStore(onHide, isHidden);
  const [page, arg, more] = path;
  const home = !page;
  const help = page === 'help' || page === 'safety';
  const place = home ? 'home' : page === 'calm' || help ? 'calm' : null;
  const { light, sound } = useSettings();
  useEffect(() => { if (page !== 'lesson') document.documentElement.dataset.place = place ? 'world' : page === 'body' ? 'stage' : 'page'; }, [place, page]);
  if (hidden || page === 'calendar') return <CalendarPage />;
  return (
    <>
      {place && <WorldView place={place} />}
      {light < 1 && <div className="dim" style={{ opacity: (1 - light) * 1.1 }} aria-hidden="true" />}
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.querySelector<HTMLElement>('main')?.focus(); }}>মূল অংশে যান</a>
      <header className="top">
        {home ? <span className="brand">{site.appName}</span> : <a className="brand" href={help && arg ? '#/help' : '#/'} aria-label={`${site.shortName}: ${help && arg ? 'সাহায্যের পাতা' : 'শুরুর পাতা'}`}><Icon name="back" /><span>{site.shortName}</span></a>}
        <nav aria-label="দ্রুত পথ">
          <button className="icon" onClick={hide} aria-label="পাতা লুকান"><Icon name="calendar" /></button>
          {place && <button className="icon" onClick={() => updateSettings({ sound: !sound })} aria-pressed={sound} aria-label="পেছনের শব্দ"><Icon name={sound ? 'sound' : 'nosound'} /></button>}
          {place && <button className="icon" onClick={() => setSettings(true)} aria-label="আরামের সেটিংস"><Icon name="settings" /></button>}
          {!help && <a className="sos" href="#/help"><Icon name="together" />সাহায্য</a>}
        </nav>
      </header>
      {!online && <p className="offline" role="status">এখন ইন্টারনেট নেই। আগে খোলা অংশগুলো চলবে।</p>}
      <div id="view" key={path.join('/')}>
        {home ? <Home />
          : page === 'lesson' && arg && TOPICS.some((t) => t.id === arg && t.status !== 'NOT STARTED') ? <LessonPage key={`${arg}/${more ?? ''}`} id={arg} from={more} />
          : page === 'explore' ? <ExplorePage />
          : page === 'body' ? (arg ? <InsidePage id={arg} /> : <BodyPage />)
          : page === 'inside' ? <InsideList />
          : page === 'calm' ? <CalmPage />
          : help ? <HelpPage door={arg} />
          : page === 'sources' ? <Sources />
          : page === 'about' ? <About />
          : <main className="page" tabIndex={-1}><h1>পাতাটি নেই</h1><p><a href="#/">শুরুর পাতায় ফিরুন</a></p></main>}
      </div>
      {settings && <SettingsSheet onClose={() => setSettings(false)} />}
    </>
  );
}

function Home() {
  const main = TOPICS.find((t) => t.main)!;
  const place = getPlace();
  const img = (id: string) => `${import.meta.env.BASE_URL}fallback/${id}.webp`;
  return (
    <main className="home" tabIndex={-1}>
      <section className="arrive">
        <div className="say"><h1>এখানে কোনো তাড়া নেই</h1><ReviewNote /></div>
        <div className="acts">
          <a className="btn big" href="#/calm">এখন অস্থির লাগছে</a>
          <a className="btn glass" href={place ? `#/lesson/${place.lesson}/${place.scene}` : `#/lesson/${main.id}`}><Icon name="play" fill /> {place ? 'যেখানে থেমেছিলেন' : main.line}</a>
          <a className="btn glass" href={`#/lesson/${main.id}/${main.beside}`}><Icon name="together" /> আমি পাশে আছি</a>
        </div>
      </section>
      <div className="below"><div className="page">
        <ul className="ways">
          <li><a href="#/body"><img src={img('what-1')} alt="" /><span><b>কোথায় কষ্ট?</b>শরীরে ছুঁয়ে দেখান</span></a></li>
          <li><a href="#/explore"><img src={img('heart-1')} alt="" loading="lazy" /><span><b>নিজে ঘুরে দেখুন</b>মস্তিষ্ক, হৃৎপিণ্ড, শ্বাস</span></a></li>
        </ul>
        {GROUPS.map((g) => {
          const all = TOPICS.filter((t) => t.group === g.id), ready = all.filter((t) => t.status !== 'NOT STARTED'), later = all.filter((t) => t.status === 'NOT STARTED');
          return (
            <section key={g.id} aria-labelledby={`g-${g.id}`}>
              <h2 id={`g-${g.id}`}>{g.name}</h2>
              {ready.length > 0 && <ul className="ways even">{ready.map((t) => <li key={t.id}><a href={`#/lesson/${t.id}`}><img src={img(t.still!)} alt="" loading="lazy" /><span><b>{t.title}</b>{t.line}</span></a></li>)}</ul>}
              {later.length > 0 && <ul className="soon">{later.map((t) => <li key={t.id}><span>{t.title}</span><small>আসছে</small></li>)}</ul>}
            </section>
          );
        })}
        <p className="fine">বড়দের দুটি বিষয় আলাদা জায়গায় আসবে।</p>
        <Foot />
      </div></div>
    </main>
  );
}

const Foot = () => (
  <footer className="foot">
    <p><a href="#/sources">সূত্র ও প্রমাণ</a><a href="#/about">পরিচিতি ও লাইসেন্স</a></p>
    <p>নির্মাতা: <a href={DEVELOPER.url} target="_blank" rel="noreferrer noopener">{DEVELOPER.name} (@{DEVELOPER.handle})</a></p>
  </footer>
);

const Sources = () => (
  <main className="page" tabIndex={-1}>
    <h1>সূত্র ও প্রমাণ</h1>
    <p>প্রতিটি বৈজ্ঞানিক কথার পেছনে এই তালিকার এক বা একাধিক সূত্র আছে। সব সূত্র ২২ ও ২৩ ডিসেম্বর ২০২৬ তারিখে পড়া হয়েছে।</p>
    <ul className="sources full">
      {SOURCES.map((s) => <li key={s.id}><a href={s.url} target="_blank" rel="noreferrer noopener">{s.org}: {s.title}{s.year && ` (${s.year})`}</a><span>যা সমর্থন করে: {s.supports}</span>{s.limits && <span>সীমাবদ্ধতা: {s.limits}</span>}</li>)}
    </ul>
  </main>
);

function About() {
  const o = site.organisation;
  return (
    <main className="page" tabIndex={-1}>
      <h1>{site.appName}</h1>
      <p className="lead">{site.tagline}</p>
      <p>মনের কষ্ট ভেতর থেকে কেমন লাগে, শরীরে তখন কী হয়, আর কখন কার কাছে যাওয়া যায়, তা এখানে ছোট ছোট 3D গল্পে দেখা যায়। যাঁর কষ্ট হচ্ছে তাঁর জন্য, আর যিনি পাশে আছেন তাঁর জন্যও।</p>
      <h2>কীভাবে দেখবেন</h2>
      <ul>
        <li>একটা গল্প বাছুন, চাইলে হেডফোন দিন। গল্প নিজেই চলে, যেকোনো সময় থামানো যায়।</li>
        <li>মাঝে মাঝে গল্প থেমে আপনাকে কিছু ছুঁতে বলে। না চাইলে পরের ধাপে যান।</li>
        <li>খুব অস্থির লাগলে শুরুর পাতার প্রথম বোতামটি চাপুন।</li>
        <li>কণ্ঠ আপনার ফোনের নিজের বাংলা কণ্ঠ। না থাকলে লেখা দেখা যায়।</li>
      </ul>
      <h2>কতটা ভরসা করবেন</h2>
      <p>চরিত্র আর সংলাপ বানানো, কোনো আসল মানুষের কথা নয়। স্বাস্থ্যের প্রতিটি তথ্যের পাশে মূল সূত্র আছে, গল্পের ভেতরে "আরও" থেকে বা <a href="#/sources">সূত্রের পাতায়</a> দেখা যায়। এটি চিকিৎসা দেয় না, রোগ নির্ণয় করে না, আর চিকিৎসকের বিকল্প নয়।</p>
      <ReviewNote />
      {o.name && <><h2>যোগাযোগ</h2><p>{[o.name, o.address, o.phone, o.email, o.website].filter(Boolean).join(', ')}</p></>}
      <h2>গোপনীয়তা</h2>
      <p>অ্যাকাউন্ট লাগে না। আপনার নাম, উত্তর বা ব্যবহারের তথ্য সংগ্রহ করা হয় না। শুধু লেখার আকার বা কণ্ঠের মতো পছন্দ, আর কোন পাঠে থেমেছিলেন, আপনার যন্ত্রে থাকে। সংবেদনশীল পাঠের বেলায় সেটুকুও রাখা হয় না।</p>
      <h2>নির্মাতা</h2>
      <p><a href={DEVELOPER.url} target="_blank" rel="noreferrer noopener">{DEVELOPER.name} (@{DEVELOPER.handle})</a></p>
      <h2>লাইসেন্স ও কৃতজ্ঞতা</h2>
      <ul>
        <li>3D anatomy: BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International। অংশগুলো একত্র করা, সরল করা ও রং করা হয়েছে। <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html" target="_blank" rel="noreferrer noopener">লাইসেন্স</a></li>
        <li>মানুষের 3D মডেল: MakeHuman, CC0 1.0। পোশাক, ভঙ্গি ও রং এই প্রকল্পে বদলানো হয়েছে।</li>
        <li>ফন্ট: Noto Sans Bengali ও Baloo Da 2, SIL Open Font License 1.1।</li>
        <li>software: Three.js, React, three-mesh-bvh, Zod (MIT License)।</li>
        <li>স্নায়ুপথ, হরমোনের রেখা, হাওরের দৃশ্য ও পরিবেশের শব্দ এই প্রকল্পের নিজস্ব তৈরি।</li>
      </ul>
    </main>
  );
}
