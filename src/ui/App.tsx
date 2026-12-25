import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import site from '../config/site.config.json';
import { DEVELOPER } from '../config/developer';
import { TOPICS } from '../content';
import { AdultDoor, Adults } from './Adults';
import { canGoBack, step } from './back';
import { BodyPage } from './BodyPage';
import { CalendarPage } from './CalendarPage';
import { CalmPage } from './CalmPage';
import { ReviewNote, SettingsSheet } from './common';
import { ExplorePage } from './ExplorePage';
import { FamilyPage } from './FamilyPage';
import { FeelPage } from './FeelPage';
import { Credit } from './Foot';
import { HelpPage } from './HelpPage';
import { InsideList } from './InsideList';
import { InsidePage } from './InsidePage';
import { hide, isHidden, onHide } from './hide';
import { Home } from './Home';
import { Icon, Pic } from './icons';
import { LessonPage } from './LessonPage';
import { isOpen } from './pick';
import { PlanPage } from './PlanPage';
import { PosterPage } from './PosterPage';
import { PracticePage } from './PracticePage';
import { isNew } from './seen';
import { updateSettings, useSettings } from './settings';
import { Coming, Safe } from './States';
import { TopicsPage } from './TopicsPage';
import { Welcome } from './Welcome';
import { WorldView } from './WorldView';
import { steadyPages } from './twice';

/** What stands behind a page: the living landscape, a 3D stage that fills the screen, or plain colour. */
type Place = 'world' | 'stage' | 'page';
const placeOf = (page?: string): Place =>
  !page || page === 'calm' || page === 'practice' || page === 'help' || page === 'safety'
    ? 'world'
    : page === 'body' || page === 'lesson'
      ? 'stage'
      : 'page';
const ISSUES = `${DEVELOPER.url}/Mental_health_3D/issues`;

/** The step above a page, for whoever came straight to it. A page not named here lies under the start. */
const upOf = (page = '', arg?: string) => {
  if (arg && ['help', 'topics', 'practice'].includes(page)) return page;
  return (
    {
      body: arg ? 'inside' : '',
      inside: 'body',
      explore: 'body',
      lesson: 'topics',
      adults: 'topics',
      practice: 'calm',
      safety: 'help',
      sources: 'about',
    }[page] ?? ''
  );
};

const route = () => window.location.hash.replace(/^#\/?/, '').split('/');

export function App() {
  const [path, setPath] = useState(route);
  const [online, setOnline] = useState(navigator.onLine);
  const [settings, setSettings] = useState(false);
  useEffect(() => steadyPages(), []);
  useEffect(() => {
    step(window.location.hash);
    const nav = () => {
      step(window.location.hash);
      setPath(route());
      window.scrollTo(0, 0);
    };
    const net = () => setOnline(navigator.onLine);
    window.addEventListener('hashchange', nav);
    window.addEventListener('online', net);
    window.addEventListener('offline', net);
    return () => {
      window.removeEventListener('hashchange', nav);
      window.removeEventListener('online', net);
      window.removeEventListener('offline', net);
    };
  }, []);
  const hidden = useSyncExternalStore(onHide, isHidden);
  const [page, arg, more] = path;
  const home = !page;
  const help = page === 'help' || page === 'safety';
  const place = placeOf(page);
  const world = place === 'world';
  const [fresh, setFresh] = useState(isNew);
  // Not during a story, on one symptom's page, or at the first welcome. The calendar returns before this is used.
  const bar = page !== 'lesson' && !(page === 'body' && arg) && !(home && fresh);
  const { light, sound } = useSettings();
  // A story sets its own place: its last page is a plain one.
  useLayoutEffect(() => {
    if (page !== 'lesson') document.documentElement.dataset.place = place;
  }, [place, page]);
  const story = page === 'lesson' && arg ? TOPICS.find((t) => t.id === arg && isOpen(t)) : undefined;
  // After a step to another page the reading starts at its heading. Without this a screen reader is left on a button that is gone.
  const came = useRef(false);
  useEffect(() => {
    if (!came.current) {
      came.current = true;
      return;
    }
    const h = document.querySelector<HTMLElement>('main h1');
    if (!h || h.closest('main')!.contains(document.activeElement)) return;
    h.tabIndex = -1;
    h.focus({ preventScroll: true });
  }, [path, fresh, hidden]);
  if (hidden || page === 'calendar') return <CalendarPage />;
  return (
    <>
      {world && <WorldView place={home ? 'home' : 'calm'} />}
      {light < 1 && <div className="dim" style={{ opacity: (1 - light) * 1.1 }} aria-hidden="true" />}
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector<HTMLElement>('main')?.focus();
        }}
      >
        মূল অংশে যান
      </a>
      <header className="top">
        {home ? (
          <span className="brand">{site.appName}</span>
        ) : (
          <a
            className="brand"
            href={`#/${upOf(page, arg)}`}
            aria-label="পেছনে"
            onClick={(e) => {
              if (!canGoBack()) return;
              e.preventDefault();
              window.history.back();
            }}
          >
            <Icon name="back" />
            <span>পেছনে</span>
          </a>
        )}
        <nav aria-label="দ্রুত পথ">
          <button className="icon" onClick={hide} aria-label="পাতা লুকান">
            <Icon name="calendar" />
          </button>
          {world && (
            <button className="icon" onClick={() => updateSettings({ sound: !sound })} aria-pressed={sound} aria-label="পেছনের শব্দ">
              <Icon name={sound ? 'sound' : 'nosound'} />
            </button>
          )}
          {place !== 'stage' && (
            <button className="icon" onClick={() => setSettings(true)} aria-label="আরামের সেটিংস">
              <Icon name="settings" />
            </button>
          )}
          {!help && (
            <a className="sos" href="#/help">
              <Icon name="phone" />
              সাহায্য
            </a>
          )}
        </nav>
      </header>
      {!online && (
        <p className="offline" role="status">
          এখন ইন্টারনেট নেই। আগে খোলা অংশগুলো চলবে।
        </p>
      )}
      {bar && <Tabs page={page ?? ''} low={page === 'body'} />}
      <div id="view" key={path.join('/')}>
        <Safe page>
          {home ? (
            fresh ? (
              <Welcome onDone={() => setFresh(false)} />
            ) : (
              <Home />
            )
          ) : story ? (
            story.adultOnly ? (
              <AdultDoor>
                <LessonPage key={`${arg}/${more ?? ''}`} id={story.id} from={more} />
              </AdultDoor>
            ) : (
              <LessonPage key={`${arg}/${more ?? ''}`} id={story.id} from={more} />
            )
          ) : page === 'feel' ? (
            <FeelPage />
          ) : page === 'near' ? (
            <FeelPage near />
          ) : page === 'topics' ? (
            <TopicsPage open={arg} />
          ) : page === 'adults' ? (
            <AdultDoor>
              <Adults />
            </AdultDoor>
          ) : page === 'family' ? (
            <FamilyPage id={arg} />
          ) : page === 'plan' ? (
            <PlanPage />
          ) : page === 'poster' ? (
            <PosterPage />
          ) : page === 'explore' ? (
            <ExplorePage />
          ) : page === 'body' ? (
            arg ? (
              <InsidePage id={arg} />
            ) : (
              <BodyPage />
            )
          ) : page === 'inside' ? (
            <InsideList />
          ) : page === 'calm' ? (
            <CalmPage />
          ) : page === 'practice' ? (
            <PracticePage id={arg} />
          ) : help ? (
            <HelpPage door={arg} />
          ) : page === 'sources' ? (
            <Sources />
          ) : page === 'about' ? (
            <About />
          ) : (
            <main className="page" tabIndex={-1}>
              <h1>এই পাতাটা নেই</h1>
              <p>ঠিকানাটা হয়তো বদলেছে। এখান থেকে আবার শুরু করা যায়।</p>
              <a className="btn wide" href="#/">
                <Pic name="home" />
                শুরুর পাতা
              </a>
            </main>
          )}
        </Safe>
      </div>
      {settings && <SettingsSheet onClose={() => setSettings(false)} />}
    </>
  );
}

const TABS = [
  ['', 'home', 'শুরু'],
  ['body', 'body', 'শরীর'],
  ['topics', 'book', 'গল্প'],
  ['calm', 'lily', 'শান্ত হই'],
] as const;
/** Which of the four a page belongs to. Every page not named here belongs to the start; help belongs to none. */
const UNDER: Record<string, string | null> = {
  body: 'body',
  inside: 'body',
  explore: 'body',
  feel: 'topics',
  topics: 'topics',
  adults: 'topics',
  calm: 'calm',
  practice: 'calm',
  plan: 'calm',
  help: null,
  safety: null,
};
/** The four main places. `low` keeps the bar at the bottom on a wide screen too, over a page that fills the screen. */
const Tabs = ({ page, low }: { page: string; low: boolean }) => {
  const at = page in UNDER ? UNDER[page] : '';
  return (
    <nav className={low ? 'tabs-bar low' : 'tabs-bar'} aria-label="প্রধান পাতা">
      {TABS.map(([to, icon, name]) => (
        <a
          key={to}
          href={`#/${to}`}
          aria-current={to === at ? 'page' : undefined}
          // A second tap on the page one is on goes back to its top.
          onClick={() => to === page && window.scrollTo(0, 0)}
        >
          <Pic name={icon} />
          {name}
        </a>
      ))}
    </nav>
  );
};

const AllSources = lazy(() => import('./sources').then((m) => ({ default: m.AllSources })));

const Sources = () => (
  <main className="page" tabIndex={-1}>
    <h1>সূত্র ও প্রমাণ</h1>
    <p>প্রতিটি বৈজ্ঞানিক কথার পেছনে এই তালিকার এক বা একাধিক সূত্র আছে। সব সূত্র ২২ ও ২৩ ডিসেম্বর ২০২৬ তারিখে পড়া হয়েছে।</p>
    <Suspense fallback={<Coming rows={8} what="সূত্র আসছে…" />}>
      <AllSources />
    </Suspense>
  </main>
);

function About() {
  const o = site.organisation;
  return (
    <main className="page" tabIndex={-1}>
      <h1>{site.appName}</h1>
      <p className="lead">{site.tagline}</p>
      <p>
        মনের কষ্ট ভেতর থেকে কেমন লাগে? শরীরে তখন কী হয়? কখন কার কাছে যাওয়া যায়? ছোট ছোট 3D গল্পে এখানে তা দেখা যায়। যাঁর কষ্ট হচ্ছে তাঁর জন্য, আর
        যিনি পাশে আছেন তাঁর জন্যও।
      </p>
      <h2>কীভাবে দেখবেন</h2>
      <ul>
        <li>একটা গল্প বাছুন, চাইলে হেডফোন দিন। গল্প নিজেই চলে, যেকোনো সময় থামানো যায়।</li>
        <li>মাঝে মাঝে গল্প থেমে আপনাকে কিছু ছুঁতে বলে। না চাইলে পরের ধাপে যান।</li>
        <li>নাম না জানলে “কেমন লাগছে?” বা শরীরের ছবি থেকে শুরু করুন। পড়তে না চাইলে “শুনুন” চাপুন।</li>
        <li>খুব অস্থির লাগলে শুরুর পাতার প্রথম বোতামটি চাপুন।</li>
        <li>কণ্ঠ আপনার ফোনের নিজের বাংলা কণ্ঠ। না থাকলে লেখা দেখা যায়।</li>
      </ul>
      <h2>কতটা ভরসা করবেন</h2>
      <p>
        চরিত্র আর সংলাপ বানানো, কোনো আসল মানুষের কথা নয়। স্বাস্থ্যের প্রতিটি তথ্যের পাশে মূল সূত্র আছে, গল্পের ভেতরে “আরও” থেকে বা{' '}
        <a href="#/sources">সূত্রের পাতায়</a> দেখা যায়। এটি চিকিৎসা দেয় না, রোগ নির্ণয় করে না, আর চিকিৎসকের বিকল্প নয়।
      </p>
      <ReviewNote />
      <p>
        সূত্রগুলো পড়া হয়েছে ২২ ও ২৩ ডিসেম্বর ২০২৬। জরুরি নম্বর মিলিয়ে দেখার তারিখ <a href="#/help">সাহায্যের পাতায়</a> আছে।
      </p>
      <h2>ভুল চোখে পড়লে</h2>
      <p>
        কোনো কথা ভুল, কষ্টদায়ক বা বোঝা কঠিন মনে হলে জানাতে পারেন। পাতাটি সবাই পড়তে পারে, তাই নিজের নাম বা কষ্টের কথা সেখানে লিখবেন না।{' '}
        <a href={ISSUES} target="_blank" rel="noreferrer noopener">
          ভুল জানান
        </a>
      </p>
      {(o.address || o.phone || o.email) && (
        <>
          <h2>যোগাযোগ</h2>
          <p>{[o.address, o.phone, o.email].filter(Boolean).join(', ')}</p>
        </>
      )}
      <h2>গোপনীয়তা</h2>
      <p>
        অ্যাকাউন্ট লাগে না। আপনার নাম, উত্তর বা কী দেখলেন, কিছুই নেওয়া হয় না। শুধু লেখার আকার বা কণ্ঠের মতো পছন্দ, আর কোন গল্পে থেমেছিলেন, আপনার
        যন্ত্রে থাকে। সংবেদনশীল গল্পের বেলায় সেটুকুও রাখা হয় না। আরামের সেটিংসে “গোপনীয়তা” থেকে সব মুছে ফেলা যায়।
      </p>
      <h2>স্কুল, ক্লিনিক বা বাড়ির জন্য</h2>
      <p>
        দেয়ালে লাগানোর মতো এক পাতা: <a href="#/poster">কারও মন ভেঙে গেলে</a>। কাছের মানুষকে দেখানোর কার্ড:{' '}
        <a href="#/family">আমার কথাটা দেখাই</a>।
      </p>
      <h2>নির্মাতা</h2>
      <div className="foot">
        <Credit />
      </div>
      <h2>লাইসেন্স ও কৃতজ্ঞতা</h2>
      <ul>
        <li>
          3D anatomy: BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International। অংশগুলো একত্র করা,
          সরল করা ও রং করা হয়েছে।{' '}
          <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html" target="_blank" rel="noreferrer noopener">
            লাইসেন্স
          </a>
        </li>
        <li>
          ফুসফুস, জরায়ু ও ডিম্বাশয়: HuBMAP Human Reference Atlas, CC BY 4.0, বদলানো হয়েছে।{' '}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer noopener">
            লাইসেন্স
          </a>
        </li>
        <li>মানুষের 3D মডেল: MakeHuman, CC0 1.0। পোশাক, ভঙ্গি ও রং এই প্রকল্পে বদলানো হয়েছে।</li>
        <li>ফন্ট: Noto Sans Bengali ও Baloo Da 2, SIL Open Font License 1.1।</li>
        <li>software: Three.js, React, three-mesh-bvh, Zod (MIT License)।</li>
        <li>স্নায়ুপথ, হরমোনের রেখা, হাওরের ছবি ও পরিবেশের শব্দ এই প্রকল্পেই বানানো।</li>
      </ul>
    </main>
  );
}
