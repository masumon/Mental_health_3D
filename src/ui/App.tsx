import { useEffect, useState } from 'react';
import site from '../config/site.config.json';
import emergency from '../config/emergency.json';
import { DEVELOPER } from '../config/developer';
import { SOURCES, TOPICS } from '../content';
import { CalmPage } from './CalmPage';
import { EmergencyBlock, ReviewNote, SettingsSheet, SourceList } from './common';
import { ExplorePage } from './ExplorePage';
import { Icon } from './icons';
import { LessonPage } from './LessonPage';
import { WorldView } from './WorldView';
import { useSettings } from './settings';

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
  const [page, arg] = path;
  const home = !page;
  const place = home ? 'home' : page === 'calm' ? 'calm' : null;
  const { light } = useSettings();
  useEffect(() => { document.documentElement.dataset.place = place ? 'world' : 'page'; }, [place]);
  return (
    <>
      {place && <WorldView place={place} />}
      {light < 1 && <div className="dim" style={{ opacity: (1 - light) * 1.1 }} aria-hidden="true" />}
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.querySelector<HTMLElement>('main')?.focus(); }}>মূল অংশে যান</a>
      <header className="top">
        {home ? <span className="brand">{site.appName}</span> : <a className="brand" href="#/"><Icon name="back" />{site.shortName}</a>}
        <nav aria-label="দ্রুত পথ">
          {(home || page === 'calm') && <button className="icon" onClick={() => setSettings(true)} aria-label="আরামের সেটিংস"><Icon name="settings" /></button>}
          <a className="sos" href="#/safety"><Icon name="emergency" />জরুরি</a>
        </nav>
      </header>
      {!online && <p className="offline" role="status">এখন offline। আগে খোলা অংশগুলো চলবে।</p>}
      <div id="view" key={path.join('/')}>
        {home ? <Home />
          : page === 'lesson' && arg && TOPICS.some((t) => t.id === arg && t.status !== 'NOT STARTED') ? <LessonPage id={arg} />
          : page === 'explore' ? <ExplorePage />
          : page === 'calm' ? <CalmPage />
          : page === 'safety' ? <Safety />
          : page === 'sources' ? <Sources />
          : page === 'about' ? <About />
          : <main className="page" tabIndex={-1}><h1>পাতাটি নেই</h1><p><a href="#/">শুরুর পাতায় ফিরুন</a></p></main>}
      </div>
      {settings && <SettingsSheet onClose={() => setSettings(false)} />}
    </>
  );
}

function Home() {
  const ready = TOPICS.filter((t) => t.status !== 'NOT STARTED');
  const later = TOPICS.filter((t) => t.status === 'NOT STARTED');
  return (
    <main className="home" tabIndex={-1}>
      <section className="arrive">
        <div className="say"><h1>এখানে কোনো তাড়া নেই</h1><p>{site.tagline}</p></div>
        <div className="acts">
          <a className="btn big" href="#/calm">এখন অস্থির লাগছে</a>
          {ready.slice(0, 1).map((t) => <a key={t.id} className="btn glass" href={`#/lesson/${t.id}`}><Icon name="play" fill /> {t.title}: বুঝে দেখি</a>)}
        </div>
      </section>
      <div className="below"><div className="page">
        <ul className="ways">
          {ready.map((t) => <li key={t.id}><a href={`#/lesson/${t.id}`}><b>{t.title}</b><span>{t.line}</span></a></li>)}
          <li><a href="#/explore"><b>নিজে ঘুরে দেখুন</b><span>মস্তিষ্ক, হৃদপিণ্ড ও শ্বাসের 3D মডেল</span></a></li>
          <li><a href="#/safety"><b>জরুরি সাহায্য</b><span>বিপদচিহ্ন ও ফোন নম্বর</span></a></li>
        </ul>
        <h2>পরের পাঠ</h2>
        <p className="fine">এগুলো এখনো তৈরি হয়নি।</p>
        <ul className="later">{later.map((t) => <li key={t.id}><b>{t.title}</b><span>{t.line}</span></li>)}</ul>
        <ReviewNote />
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

function Safety() {
  return (
    <main className="page" tabIndex={-1}>
      <h1>জরুরি সাহায্য</h1>
      <EmergencyBlock />
      <h2>কথা বলার নম্বর</h2>
      <ul className="lines">
        {emergency.helplines.map((h) => <li key={h.dial}><div><b>{h.name}</b><span>{h.detail}</span></div><a className="btn quiet" href={`tel:${h.dial}`}><Icon name="phone" />{h.number}</a></li>)}
      </ul>
      <p>নিজের ক্ষতি করার চিন্তা এলে একা থাকবেন না। বিশ্বস্ত কাউকে এখনই জানান, আর তাৎক্ষণিক বিপদে ৯৯৯ নম্বরে ফোন করুন।</p>
      <p className="fine">নম্বরগুলো ২২ ডিসেম্বর ২০২৬ তারিখে মিলিয়ে দেখা হয়েছে। এই app আপনার অবস্থা পর্যবেক্ষণ করে না এবং কাউকে খবর পাঠায় না।</p>
      <details><summary>সূত্র</summary><SourceList ids={[...emergency.dangerSigns.evidence, emergency.emergency.evidence, ...emergency.helplines.map((h) => h.evidence)]} /></details>
    </main>
  );
}

const Sources = () => (
  <main className="page" tabIndex={-1}>
    <h1>সূত্র ও প্রমাণ</h1>
    <p>প্রতিটি বৈজ্ঞানিক কথার পেছনে এই তালিকার এক বা একাধিক সূত্র আছে। সব সূত্র ২২ ডিসেম্বর ২০২৬ তারিখে পড়া হয়েছে।</p>
    <ReviewNote />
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
      <p>এটি শেখার জন্য তৈরি। এটি চিকিৎসা দেয় না, রোগ নির্ণয় করে না, এবং চিকিৎসকের বিকল্প নয়।</p>
      <ReviewNote />
      {o.name && <><h2>যোগাযোগ</h2><p>{[o.name, o.address, o.phone, o.email, o.website].filter(Boolean).join(', ')}</p></>}
      <h2>গোপনীয়তা</h2>
      <p>account লাগে না। আপনার নাম, উত্তর বা ব্যবহারের তথ্য সংগ্রহ করা হয় না। শুধু লেখার আকার বা কণ্ঠের মতো পছন্দ আপনার যন্ত্রে থাকে।</p>
      <h2>নির্মাতা</h2>
      <p><a href={DEVELOPER.url} target="_blank" rel="noreferrer noopener">{DEVELOPER.name} (@{DEVELOPER.handle})</a></p>
      <h2>লাইসেন্স ও কৃতজ্ঞতা</h2>
      <ul>
        <li>3D anatomy: BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International। অংশগুলো একত্র করা, সরল করা ও রং করা হয়েছে। <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html" target="_blank" rel="noreferrer noopener">লাইসেন্স</a></li>
        <li>ফন্ট: Noto Sans Bengali ও Baloo Da 2, SIL Open Font License 1.1।</li>
        <li>software: Three.js, React, three-mesh-bvh, Zod (MIT License)।</li>
        <li>স্নায়ুপথ, হরমোনের রেখা, হাওরের দৃশ্য ও পরিবেশের শব্দ এই প্রকল্পের নিজস্ব তৈরি।</li>
      </ul>
    </main>
  );
}
