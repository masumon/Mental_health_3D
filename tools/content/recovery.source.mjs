// Authoring source: getting better as it really goes, up and down, for a child and for an adult, with work, marriage talk and rights.
// People and lines are composed examples. No cure is promised, and nothing here says how long it takes.
import { calm, inner, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const low = { heartRate: 80, breathRate: 15, breathDepth: 0.4, tension: 0.25 };
const near = { voice: 'companion', who: 'near' };
const by = { voice: 'companion', who: 'by' };
const hero = { voice: 'other', who: 'hero' };
const doctor = { voice: 'other', who: 'doctor' };
const teacher = { voice: 'other', who: 'apa' };

export default {
  schemaVersion: '1.1.0',
  id: 'recovery',
  version: '0.2.0',
  title: 'সেরে ওঠা আসলে কেমন',
  subtitle: 'ওঠা, নামা, আবার ওঠা',
  audience: 'যিনি সেরে উঠছেন, আর তাঁর পরিবার',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'আবার অসুস্থ হওয়ার কথাও আছে। কোনো পথই সোজা নয়।',
  objectives: ['খারাপ দিন মানে সব শেষ নয়', 'আগাম লক্ষণ চেনা', 'স্কুল, কাজ, বিয়ে আর অধিকার'],
  disclaimer: 'সরল করা শেখার দৃশ্য। কার কত দিন লাগবে, তা এখানে বলা যায় না।',
  scenes: [
    {
      id: 'rc-onset',
      title: 'সোজা পথ নয়',
      beat: 'onset',
      lens: 'inside',
      setting: 'rural',
      state: start('pukur', 'wide', { stretch: 0.8, away: ['by'] }, { physiology: low }),
      segments: [
        { text: 'ভাবি, একদিন সকালে উঠে দেখব সব ঠিক।', ev: [], ...inner, cue: { view: 'face', stage: { thoughts: ['কবে ঠিক হব?'] } } },
        { text: 'আসলে পানি নামে একটু একটু করে।', ev: ['rethink-recovery'], cue: { view: 'wide', stage: { thoughts: [], stretch: 0.4 } } },
        { text: 'কোনো দিন আবার ওঠে।', ev: ['rethink-recovery'], cue: { stage: { stretch: 0.6 } } },
        {
          text: 'তবু আগের চেয়ে বেশি ধাপ জেগে থাকে।',
          ev: ['rethink-recovery'],
          cue: { view: 'lamp', physiology: calm, ease: 8, stage: { stretch: 0.25 } },
        },
      ],
      note: 'পুকুরের পানি একটা উপমা। আসল পথ আরও এলোমেলো।',
    },
    {
      id: 'rc-mean',
      title: 'সেরে ওঠা মানে কী',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'rural',
      state: start('pukur', 'pair', { stretch: 0.4, away: ['by'] }, { physiology: low }),
      segments: [
        { text: 'কারও কষ্ট পুরো চলে যায়।', ev: ['rethink-recovery'] },
        { text: 'কেউ অসুখ নিয়েও নিজের মতো ভালো থাকেন।', ev: ['rethink-recovery'], cue: { view: 'near' } },
        { text: 'আজ রান্না করেছি। কাল একজনকে ফোন করব।', ev: ['rethink-recovery'], ...hero, cue: { view: 'face' } },
        { text: 'এটাও সেরে ওঠা।', ev: ['rethink-recovery'], cue: { view: 'lamp', stage: { stretch: 0.3 } } },
      ],
    },
    {
      id: 'rc-again',
      title: 'আবার খারাপ হলে',
      beat: 'aftermath',
      lens: 'inside',
      setting: 'rural',
      state: start(
        'pukur',
        'pair',
        { stretch: 0.7, mood: 0.35, away: ['by'], poses: { hero: 'low', near: 'toRight' } },
        { physiology: low },
      ),
      segments: [
        { text: 'আবার শুরু হলো।', ev: [], ...inner, cue: { view: 'pair' } },
        { id: 'rc-again-1b', text: 'আমারই দোষ।', ev: sourcesOf('a-thought'), ...inner, cue: moment('a-thought', { labels: [] }) },
        {
          text: 'দোষ নয়। প্রথমবারের পরে প্রায় অর্ধেক মানুষের বিষণ্নতা আবার আসে।',
          ev: ['nice-ng222-context'],
          cue: leave('face', { mood: 0.2 }, { body: 'low' }),
        },
        {
          text: 'গতবার কীসে ভালো লেগেছিল? সেটা এখনো জানা আছে।',
          ev: ['rethink-recovery'],
          ...near,
          cue: { view: 'near', stage: { poses: { near: 'offerRight' } } },
        },
        {
          text: 'আগে জানালে আগে সাহায্য মেলে। ডাক্তারকে বলুন।',
          ev: ['nhsborders-relapse'],
          cue: { view: 'pair', physiology: low, ease: 8, stage: { mood: 0, stretch: 0.5, poses: { hero: 'toLeft' } } },
        },
      ],
    },
    {
      id: 'rc-signs',
      title: 'আগাম লক্ষণ',
      beat: 'prepare',
      lens: 'inside',
      setting: 'rural',
      state: start('pukur', 'wide', { stretch: 0.8, away: ['by'] }, { physiology: low }),
      segments: [
        { text: 'পানি ওঠার আগে কিছু চিহ্ন দেখা যায়।', ev: ['nhsborders-relapse'] },
        { text: 'একেকজনের একেক রকম। ভালো দিনে লিখে রাখুন।', ev: ['nhsborders-relapse'], cue: { view: 'hands' } },
      ],
      interaction: {
        type: 'touch',
        prompt: 'একটা একটা চিহ্ন ছুঁয়ে চিনে নিন',
        done: 'চেনা থাকলে আগেই থামা যায়।',
        note: 'একদিনের বদল মানেই অসুখ ফেরা নয়।',
        cue: { view: 'steps' },
        from: { stretch: 0.8 },
        spots: [
          { mark: 'dhap-ek', name: 'ঘুম কমছে', reply: 'কয়েক রাত পরপর? কাউকে জানান।', evidence: ['nhsborders-relapse'] },
          { mark: 'dhap-dui', name: 'মন বসছে না', reply: 'কাজ কমান, বিরতি বাড়ান।', evidence: ['nhsborders-relapse', 'rethink-recovery'] },
          { mark: 'dhap-tin', name: 'আচরণ বদলাচ্ছে', reply: 'এটা অনেক সময় ঘরের মানুষ আগে দেখেন।', evidence: ['nhsborders-relapse'] },
          { mark: 'dhap-char', name: 'কথা কমছে', reply: 'একজনকে শুধু লিখুন: আজ ভালো নেই।', evidence: ['rethink-recovery'] },
        ],
      },
    },
    {
      id: 'rc-plan',
      title: 'একটা কাগজ',
      beat: 'steps',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'pair', {}, { physiology: low }),
      segments: [
        {
          text: 'খারাপ দিনে কী করবেন, ভালো দিনে লিখে রাখি।',
          ev: ['nhsborders-relapse', 'mind-crisis-plan'],
          ...doctor,
          cue: { view: 'doctor' },
        },
        {
          text: 'আমার চিহ্ন। যা করলে হালকা লাগে। যাকে ফোন করব।',
          ev: ['nhsborders-relapse', 'rethink-recovery'],
          cue: { view: 'talk', stage: { glow: ['paper'], poses: { hero: 'explain', near: 'toRight' } } },
        },
        {
          text: 'ওষুধের কোনো বদল ডাক্তারের সঙ্গে কথা বলে।',
          ev: ['nhs-antidepressant-stop'],
          cue: { view: 'face', stage: { glow: [], poses: { hero: 'sit' } } },
        },
        {
          text: 'কাগজের একটা কপি আমার কাছে থাক।',
          ev: [],
          ...near,
          cue: { view: 'pair', physiology: calm, ease: 8, stage: { poses: { hero: 'toLeft', near: 'toRight' } } },
        },
      ],
    },
    {
      id: 'rc-child',
      title: 'শিশুর সেরে ওঠা',
      beat: 'companion',
      lens: 'outside',
      setting: 'urban',
      state: start('khela', 'wide', { poses: { hero: 'play' } }, { physiology: low }),
      segments: [
        {
          text: 'শিশু সব কথায় বলে না। খেলায়, ছবিতে বলে।',
          ev: ['nimh-children', 'unicef-play'],
          cue: { view: 'table', stage: { glow: ['chobi'] } },
        },
        { text: 'মা-বাবাও চিকিৎসার অংশ।', ev: ['nimh-children'], cue: { view: 'pair', stage: { glow: [] } } },
        { text: 'প্রথম সপ্তাহে দুইটা ক্লাস। তারপর দেখি।', ev: ['evelina-school', 'youngminds-school'], ...teacher, cue: { view: 'apa' } },
        {
          text: 'বন্ধুরা জিজ্ঞেস করলে বলব, শরীর ভালো ছিল না।',
          ev: ['evelina-school'],
          ...hero,
          cue: { view: 'wide', stage: { poses: { hero: 'sit' } } },
        },
        {
          text: 'তুলনা নয়। কালকের মিমের চেয়ে আজকের মিম।',
          ev: [],
          cue: { view: 'talk', physiology: calm, ease: 8, stage: { poses: { hero: 'play' } } },
        },
      ],
    },
    {
      id: 'rc-work',
      title: 'কাজে ফেরা',
      beat: 'steps',
      lens: 'inside',
      setting: 'urban',
      state: start('tong', 'pair', { away: ['beside'], poses: { hero: 'tired' } }, { physiology: rising }),
      segments: [
        { text: 'কাল অফিস।', ev: [], ...inner, cue: { view: 'pair' } },
        {
          id: 'rc-work-1b',
          text: 'কী বলব সবাইকে?',
          ev: sourcesOf('heart-race'),
          ...inner,
          cue: moment('heart-race', { labels: [], stage: { poses: { hero: 'sit' } } }),
        },
        {
          text: 'প্রথম দিন আমি সঙ্গে যাব।',
          ev: ['mind-return-work'],
          ...near,
          cue: leave('from', { poses: { hero: 'toLeft', near: 'toRight' } }, { body: 'alert' }),
        },
        {
          text: 'প্রথম কয়েক সপ্তাহ একটু কম কাজ, একটু একটু করে বেশি।',
          ev: ['mind-return-work'],
          cue: { view: 'wide', physiology: low, ease: 8 },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'কেউ জানতে চাইলে কী বলবেন?',
        options: [
          {
            text: 'অসুস্থ ছিলাম। এখন ভালোর দিকে।',
            fits: true,
            cue: { view: 'pair', stage: { poses: { hero: 'tellLeft' } } },
            reply: 'এটুকুই যথেষ্ট। সব খুলে বলা বাধ্যতামূলক নয়।',
            evidence: ['youngminds-school', 'bd-mha-2018'],
          },
          {
            text: 'কাছের একজনকে পুরোটা বলি',
            fits: true,
            cue: { view: 'from', stage: { poses: { near: 'toRight' } } },
            reply: 'কঠিন দিনে সে খেয়াল রাখতে পারবে।',
            evidence: ['mind-return-work'],
          },
          {
            text: 'প্রথম দিনেই সব কাজ তুলে নিই',
            fits: false,
            cue: { view: 'face', stage: { poses: { hero: 'tired' } } },
            reply: 'তাড়া করলে আবার চাপ জমে। ধীরে।',
            evidence: ['mind-return-work'],
          },
        ],
      },
    },
    {
      id: 'rc-marriage',
      title: 'বিয়ের কথা',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'rural',
      state: start('pukur', 'trio', { stretch: 0.4 }, { physiology: low }),
      segments: [
        { text: 'আমার কি বিয়ে হবে?', ev: [], ...hero, cue: { view: 'face' } },
        {
          text: 'অসুখ খুব গুরুতর না হলে, মনের অসুখ থাকা বেশির ভাগ মানুষেরই বিয়ে হয়। পাশের দেশের একটা লেখা এটাই বলে।',
          ev: ['sharma-2015'],
          cue: { view: 'trio' },
        },
        { text: 'তবে বিয়ে ওষুধ নয়। আগে নিজে একটু থিতু হই।', ev: ['sharma-2013'], ...by, cue: { view: 'by' } },
        { text: 'লুকিয়ে রাখলে পরে কষ্ট বাড়ে। কখন, কতটা বলবেন, ডাক্তারের সঙ্গে ভেবে ঠিক করুন।', ev: ['sharma-2015'], cue: { view: 'near' } },
      ],
    },
    {
      id: 'rc-rights',
      title: 'আপনার অধিকার',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide', {}, { physiology: low }),
      segments: [
        { text: 'দেশে মানসিক স্বাস্থ্য আইন আছে, ২০১৮ সালের।', ev: ['bd-mha-2018'] },
        { text: 'মর্যাদা পাওয়া অধিকার। চিকিৎসা বুঝে মত দেওয়াও।', ev: ['bd-mha-2018'], cue: { view: 'face' } },
        { text: 'অনুমতি ছাড়া আপনার চিকিৎসার কাগজ প্রকাশ করা যাবে না।', ev: ['bd-mha-2018'], cue: { view: 'talk' } },
        { text: 'নিজের ইচ্ছায় ভর্তি হলে সাধারণত ছুটিও চাওয়া যায়।', ev: ['bd-mha-2018'], cue: { view: 'door' } },
        {
          text: 'আইনের সাহায্য, শিশু আর নারীর সাহায্যের নম্বর "সাহায্য" পাতায় আছে।',
          ev: ['bd-16699', 'bd-1098', 'bd-109'],
          cue: { view: 'pair' },
        },
      ],
      note: 'আইনের কথা ছোট করে বলা। নিজের ঘটনায় আইনের মানুষের পরামর্শ নিন।',
    },
    {
      id: 'rc-close',
      title: 'বাতিগুলো',
      beat: 'hope',
      lens: 'inside',
      setting: 'rural',
      state: start('pukur', 'wide', { stretch: 0.4, away: ['by'] }),
      segments: [
        { text: 'কত দিন লাগবে, কেউ বলতে পারে না।', ev: ['rethink-recovery'] },
        { text: 'ঘুম, খাওয়া, একটু হাঁটা, একজন মানুষ। এগুলো পথটা ধরে রাখে।', ev: ['rethink-recovery'], cue: { view: 'pair' } },
        { text: 'আজ কোন ধাপটা জেগে আছে?', ev: [], cue: { view: 'lamp', stage: { stretch: 0.1 } } },
      ],
    },
  ],
  casting: { chamber: { hero: 'shiuli', near: 'khala' } },
  keyTerms: [
    { term: 'সেরে ওঠা', en: 'Recovery', meaning: 'নিজের মতো ভালো থাকার পথ পাওয়া, কষ্ট পুরো না গেলেও।', evidence: ['rethink-recovery'] },
    {
      term: 'আবার অসুস্থ হওয়া',
      en: 'Relapse',
      meaning: 'কিছুদিন ভালো থাকার পরে লক্ষণ ফিরে আসা।',
      evidence: ['nhsborders-relapse', 'nice-ng222-context'],
    },
    { term: 'আগাম লক্ষণ', en: 'Early warning signs', meaning: 'খারাপ হওয়ার আগের ছোট ছোট বদল।', evidence: ['nhsborders-relapse'] },
  ],
  checks: [
    {
      id: 'q1',
      question: 'আবার খারাপ লাগছে। এর মানে?',
      options: ['সব চেষ্টা বৃথা', 'পথের একটা নামা, আগে জানাই', 'আমারই দোষ'],
      answer: 1,
      explain: 'পিছিয়ে যাওয়া পথেরই অংশ। আগে জানালে আগে সাহায্য মেলে।',
      scene: 'rc-again',
      evidence: ['rethink-recovery', 'nhsborders-relapse'],
    },
    {
      id: 'q2',
      question: 'কাজে বা স্কুলে ফেরা কীভাবে?',
      options: ['একবারে পুরোটা', 'একটু একটু করে', 'কখনো না'],
      answer: 1,
      explain: 'অল্প দিয়ে শুরু করে বাড়ানো।',
      scene: 'rc-work',
      evidence: ['mind-return-work', 'evelina-school'],
    },
  ],
  today: 1,
  summary: [
    { text: 'ওঠানামা স্বাভাবিক।', still: 'rc-onset-4' },
    { text: 'আগাম লক্ষণ লিখে রাখুন।', still: 'rc-signs-2' },
    { text: 'স্কুল আর কাজে ধীরে ফেরা।', still: 'rc-work-3' },
    { text: 'মর্যাদা আর গোপনীয়তা আপনার অধিকার।', still: 'rc-rights-2' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'পুরো ভালো হওয়ার কথা দেওয়া হয়নি, সময়ও বলা হয়নি।',
    'ওষুধ বদলাতে বা বন্ধ করতে বলা হয়নি।',
    'বিয়ের তথ্য ভারতের গবেষণা থেকে, দৃশ্যেই তা বলা আছে।',
  ],
  review: {
    clinical: 'REVIEW REQUIRED',
    script: 'REVIEW REQUIRED',
    visual: 'REVIEW REQUIRED',
    language: 'REVIEW REQUIRED',
    reviewer: null,
    reviewedAt: null,
  },
  publishStatus: 'PROTOTYPE',
  revisions: [
    { version: '0.1.0', date: '2026-12-23', note: 'প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' },
    {
      version: '0.2.0',
      date: '2026-12-24',
      note: 'ছবি পালিশ: আবার খারাপ হওয়া আর কাজে ফেরার চাপ বাইরে ও ভেতরে, শিশুর দৃশ্যের ফ্রেম। দুটো লাইন ভাগ হয়েছে, নতুন তথ্য নেই। বিশেষজ্ঞ দেখেননি।',
    },
  ],
};
