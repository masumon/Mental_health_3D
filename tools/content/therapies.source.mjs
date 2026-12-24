// Authoring source: the main ways of treatment, one short moment each. The threads and the steps of the ghat are pictures, and the app says so.
// People and lines are composed examples. No medicine is named, and nothing here says who should start or stop one.
import { back, brain, all, calm, CORTEX, inner, into, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const low = { heartRate: 80, breathRate: 15, breathDepth: 0.4, tension: 0.25 };
const aunt = { voice: 'companion', who: 'near' };
const apa = { voice: 'other', who: 'apa' };
const doctor = { voice: 'other', who: 'doctor' };

export default {
  schemaVersion: '1.1.0',
  id: 'therapies',
  version: '0.2.0',
  title: 'কোন চিকিৎসায় কী হয়',
  subtitle: 'কথা, চর্চা আর ওষুধ',
  audience: 'যিনি চিকিৎসা নিতে যাচ্ছেন, আর তাঁর পরিবার',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'কোনটা কার জন্য, তা ঠিক করেন চিকিৎসক, আপনার সঙ্গে কথা বলে। এখানে শুধু চেনানো হচ্ছে।',
  objectives: ['কথা দিয়ে চিকিৎসা কীভাবে কাজ করে', 'ভয়, আঘাত আর গুটিয়ে যাওয়ার আলাদা পথ', 'ওষুধ নিয়ে কোন ভুলগুলো করবেন না'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি কারও রোগ নির্ণয় করে না, চিকিৎসাও বেছে দেয় না।',
  scenes: [
    {
      id: 'th-onset', title: 'জট', beat: 'onset', lens: 'inside', setting: 'urban',
      state: start('kotha', 'table', { stretch: 1, away: ['near'], poses: { hero: 'tired' } }, { physiology: low }),
      segments: [
        { text: 'ভাবনা, মন, শরীর, কাজ। একটা টানলে আরেকটা শক্ত হয়।', ev: ['nhs-talking-types', 'slam-cbt'] },
        { text: 'শুধু কথা বলে এই জট খুলবে?', ev: [], ...inner, cue: { view: 'face', physiology: rising, ease: 6, stage: { thoughts: ['কথায় কী হবে?'] } } },
        { text: 'কথা একটা অংশ। বাকিটা চর্চা।', ev: ['nhs-talking-types'], ...apa, cue: { view: 'apa', physiology: calm, ease: 8, stage: { thoughts: [], poses: { apa: 'explain' } } } },
        { text: 'অনেক রকম পথ আছে। একেকজনের একেকটা লাগে।', ev: ['nimh-psychotherapies'], cue: { view: 'wide' } },
      ],
      note: 'সুতার জট একটা উপমা।',
    },
    {
      id: 'th-cbt', title: 'ভাবনা আর কাজ', beat: 'clear-thinking', lens: 'inside', setting: 'urban',
      state: start('kotha', 'talk', { stretch: 1, away: ['near'], poses: { apa: 'explain' } }, { physiology: low }),
      segments: [
        { text: 'বন্ধু ফোন ধরেনি। তখন কী ভাবলেন?', ev: [], ...apa, cue: { view: 'apa' } },
        { text: 'আমাকে আর চায় না।', ev: sourcesOf('a-thought'), ...inner, cue: moment('a-thought', { physiology: rising }) },
        { text: 'আর কোন কারণ হতে পারে?', ev: ['nhs-talking-types'], ...apa, cue: leave('talk', { poses: { hero: 'ground', apa: 'explain' } }, { body: 'alert' }) },
        { text: 'হয়তো ক্লাসে ছিল।', ev: sourcesOf('second-look'), ...inner, cue: moment('second-look') },
        { text: 'ভাবনাটা বদলালে মন, শরীর আর কাজও একটু বদলায়।', ev: ['nhs-talking-types', 'slam-cbt'], cue: leave('face', { stretch: 0.5, poses: { hero: 'sit', apa: 'hear' } }) },
      ],
      interaction: {
        type: 'touch', prompt: 'একটা একটা সুতা ছুঁয়ে দেখুন', done: 'একটা ঢিলা হলে বাকিগুলোও ঢিলা হয়।',
        note: 'এটা উপমা। আসলে সময় লাগে, আর বাড়িতে চর্চা লাগে।', cue: { view: 'table' }, from: { stretch: 1 },
        spots: [
          { mark: 'shuta-chinta', name: 'ভাবনা', reply: 'ভাবনাটা কি পুরো সত্যি? প্রমাণ কী?', evidence: ['nhs-talking-types'] },
          { mark: 'shuta-kaj', name: 'কাজ', reply: 'এড়িয়ে না গিয়ে ছোট একটা কাজ করে দেখা।', evidence: ['nhs-talking-types', 'southwark-ba'] },
          { mark: 'shuta-shorir', name: 'শরীর', reply: 'কাঁধ, পেট, শ্বাস। শরীর কী বলছে, খেয়াল করা।', evidence: ['nhs-talking-types'] },
          { mark: 'shuta-mon', name: 'মন', reply: 'মনকে হুকুম দিয়ে বদলানো যায় না। বাকি তিনটা নড়লে মনও নড়ে।', evidence: ['nhs-talking-types'] },
        ],
      },
    },
    {
      id: 'th-ladder', title: 'ভয়ের সিঁড়ি', beat: 'steps', lens: 'inside', setting: 'rural',
      state: start('pukur', 'pair', { stretch: 1, mood: 0.2, poses: { hero: 'brace', near: 'toRight' } }, { physiology: rising }),
      segments: [
        { text: 'যাকে ভয়, তাকে এড়ালে ভয় আরও বাড়ে।', ev: ['nhs-facing-fears'] },
        { text: 'তাই একবারে নয়। সবচেয়ে সহজ ধাপটা আগে।', ev: ['nhs-facing-fears'], cue: { view: 'feet' } },
        { text: 'সেখানে থাকুন, ভয় অর্ধেক হওয়া পর্যন্ত।', ev: ['nhs-facing-fears', ...sourcesOf('vagus-heart')], cue: moment('vagus-heart', { ease: 10 }) },
        { text: 'তারপর পরের ধাপ।', ev: ['nhs-facing-fears'], cue: leave('trio', { mood: 0, stretch: 0.8, poses: { hero: 'sit', near: 'toRight' } }) },
        { text: 'সত্যিকারের বিপদের বেলায় এটা নয়। বড় আঘাতের বেলায় একা নয়।', ev: ['nhs-facing-fears', 'nhs-ptsd-treatment'], cue: { view: 'wide' } },
      ],
      interaction: {
        type: 'touch', prompt: 'দোকানে যাওয়ার ভয়। একটা একটা ধাপ ছুঁয়ে নামুন', done: 'পাঁচ দিনে নয়, নিজের গতিতে।',
        note: 'ঘাটের ধাপ একটা উপমা।', cue: { view: 'steps' }, from: { stretch: 1 },
        spots: [
          { mark: 'dhap-ek', name: 'দরজায় দাঁড়ানো', reply: 'ভয় দশে তিন। একটু থাকলেই কমে।', evidence: ['nhs-facing-fears'] },
          { mark: 'dhap-dui', name: 'গলি পর্যন্ত', reply: 'কাল আবার। একই ধাপ কয়েকবার।', evidence: ['nhs-facing-fears'] },
          { mark: 'dhap-tin', name: 'দোকান দেখা', reply: 'দূর থেকে দেখাও একটা ধাপ।', evidence: ['nhs-facing-fears'] },
          { mark: 'dhap-char', name: 'কারও সঙ্গে ঢোকা', reply: 'সঙ্গে মানুষ থাকা হার মানা নয়।', evidence: ['nhs-facing-fears'] },
          { mark: 'dhap-pach', name: 'একা একটা কিছু কেনা', reply: 'ভয় থাকতে পারে। তবু কাজটা হলো।', evidence: ['nhs-facing-fears'] },
        ],
      },
    },
    {
      id: 'th-trauma', title: 'বড় আঘাতের পরে', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('kotha', 'wide', { stretch: 0.85, poses: { hero: 'tired', near: 'toLeft' } }, { physiology: low }),
      segments: [
        { text: 'দুর্ঘটনা, মারধর, বন্যা। স্মৃতিটা বারবার ফিরে আসে।', ev: ['nhs-ptsd-treatment'] },
        { text: 'এক মাসেও না কমলে এর জন্য আলাদা চিকিৎসা আছে।', ev: ['nice-ptsd'], cue: { view: 'talk' } },
        { text: 'প্রশিক্ষিত মানুষের সঙ্গে, নিরাপদ ঘরে, অল্প অল্প করে।', ev: ['nice-ptsd', 'nhs-ptsd-treatment'], cue: { view: 'apa', stage: { poses: { apa: 'hear' } } } },
        { text: 'একটা পথে চোখ এপাশ-ওপাশ করতে করতে স্মৃতি নিয়ে কথা হয়।', ev: ['nhs-talking-types'], cue: { view: 'face' } },
        { text: 'স্মৃতি মোছে না। তার ধার কমতে পারে।', ev: ['nhs-talking-types'], cue: { ...into('network', { ...brain, ...all(CORTEX, 'ghost') }), physiology: calm, ease: 8 } },
        { text: 'কেউ জোর করে সব বলাতে পারবে না।', ev: ['mind-in-therapy'], cue: back('pair', { poses: { hero: 'sit', near: 'toLeft' }, stretch: 0.6 }) },
      ],
    },
    {
      id: 'th-small', title: 'ছোট কাজে ফেরা', beat: 'steps', lens: 'inside', setting: 'rural',
      state: start('uthan', 'pair', { mood: 0.3, away: ['by'], poses: { hero: 'low', near: 'toRight' } }, { physiology: low }),
      segments: [
        { text: 'মন নামলে মানুষ গুটিয়ে যায়। গুটালে মন আরও নামে।', ev: ['southwark-ba'] },
        { text: 'মন ভালো হলে কাজ করব।', ev: [], ...inner, cue: { view: 'face', stage: { thoughts: ['পরে করব'] } } },
        { text: 'উল্টোটা করে দেখা হয়। আগে ছোট কাজ।', ev: ['southwark-ba', 'elft-ba'], cue: { view: 'stove', stage: { thoughts: [], mood: 0.15, poses: { hero: 'stir' } } } },
        { id: 'th-small-3b', text: 'মন আসে পরে।', ev: ['southwark-ba', 'elft-ba', ...sourcesOf('pull')], cue: moment('pull', { physiology: low, labels: [] }) },
        { text: 'এক কাপ চা বানানো। উঠানে পাঁচ মিনিট।', ev: ['southwark-ba'], cue: leave('yard', { poses: { hero: 'stir', near: 'toRight' } }, { body: 'low' }) },
        { text: 'না পারলে ধাপটা আরও ছোট করুন। আপনার দোষ নয়।', ev: ['southwark-ba', 'elft-ba'], cue: { view: 'pair', physiology: calm, ease: 8, stage: { mood: 0, poses: { hero: 'toLeft', near: 'offerRight' } } } },
      ],
    },
    {
      id: 'th-family', title: 'সবাই মিলে বসা', beat: 'companion', lens: 'outside', setting: 'rural',
      state: start('uthan', 'three', { poses: { hero: 'sit' } }, { physiology: low }),
      segments: [
        { text: 'কোনো কোনো চিকিৎসায় পরিবারকেও ডাকা হয়।', ev: ['nice-qs80-family'] },
        { text: 'দোষ খুঁজতে নয়। কে কী করলে সহজ হয়, তা ঠিক করতে।', ev: ['nice-qs80-family'], cue: { view: 'by' } },
        { text: 'রাতে রান্নাটা আমি করব। তুমি ঘুমাও।', ev: [], ...aunt, cue: { view: 'near' } },
        { text: 'গুরুতর অসুখে এতে আবার অসুস্থ হওয়া কমতে পারে।', ev: ['pharoah-2010-family', 'nice-qs80-family'], cue: { view: 'wide', physiology: calm, ease: 8 } },
      ],
    },
    {
      id: 'th-child', title: 'শিশুর বেলায়', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('khela', 'wide', { poses: { hero: 'play' } }),
      segments: [
        { text: 'শিশু সব কথা মুখে বলতে পারে না।', ev: [] },
        { text: 'খেলনা আর ছবিতে অনেকটা বেরিয়ে আসে।', ev: [], cue: { view: 'table', stage: { glow: ['khelna', 'chobi'] } } },
        { text: 'মা-বাবাও শেখেন, কীভাবে পাশে থাকতে হয়।', ev: ['who-mhgap-child', 'nimh-children'], cue: { view: 'pair', stage: { glow: [] } } },
        { text: 'শিশুর ওষুধ লাগলে ঠিক করেন শুধু বিশেষজ্ঞ।', ev: ['who-mhgap-child', 'who-child-antidepressants'], cue: { view: 'apa' } },
      ],
    },
    {
      id: 'th-medicine', title: 'ওষুধের কথা', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'talk', {}, { physiology: low }),
      segments: [
        { text: 'ওষুধ খেলে কি আমি বদলে যাব?', ev: [], voice: 'other', who: 'hero', cue: { view: 'face' } },
        { text: 'কষ্টটা সামলাতে সাহায্য করে। জীবনের সমস্যা মুছে দেয় না।', ev: ['rcpsych-antidepressants'], ...doctor, cue: { view: 'doctor' } },
        { text: 'মন খারাপের ওষুধ আজ খেলে কাল কাজ করে না। কয়েক সপ্তাহ লাগে।', ev: ['rcpsych-antidepressants'], cue: { view: 'talk' } },
        { text: 'শুরুতে কিছু অসুবিধা হতে পারে। অনেক সময় কমে আসে।', ev: ['rcpsych-antidepressants'], cue: { view: 'pair' } },
        { text: 'অন্য কী ওষুধ খান, গর্ভে সন্তান আছে কি না, ডাক্তারকে বলুন।', ev: ['hpra-medicines', 'mind-before-medicine'], cue: { view: 'doctor' } },
        { text: 'শুরুর পরে মরে যাওয়ার ভাবনা এলে তখনই ডাক্তারকে বলুন। একা থাকবেন না। বিপদ মনে হলে ৯৯৯।', ev: ['rcpsych-antidepressants', 'nhs-suicidal-thoughts', 'bd-999'], cue: { view: 'talk', overlay: 'alone' } },
      ],
    },
    {
      id: 'th-never', title: 'ওষুধের চারটা ভুল', beat: 'belief', lens: 'inside', setting: 'urban',
      state: start('bela', 'table', { poses: { hero: 'tired', near: 'toRight' } }, { physiology: low }),
      segments: [
        { text: 'ভালো লাগছে, তাই নিজে নিজে বন্ধ। এটা বিপদ ডাকে।', ev: ['nhs-antidepressant-stop', 'rcpsych-antidepressants'] },
        { text: 'থামাতে চাইলে ডাক্তারের সঙ্গে, ধীরে।', ev: ['rcpsych-antidepressants', 'nhs-diazepam'], cue: { view: 'pair' } },
        { text: 'নিজের ওষুধ অন্যকে দেওয়া, অন্যেরটা খাওয়া। দুটোই নয়।', ev: ['hpra-medicines'], cue: { view: 'near' } },
        { text: 'দোকান থেকে ঘুমের ওষুধ কিনে খাওয়া নয়। অভ্যাস হয়ে যেতে পারে।', ev: ['nhs-insomnia', 'nhs-diazepam'], cue: { view: 'face' } },
        { text: 'লুকিয়ে খাবারে মেশানো নয়। বুঝিয়ে, মত নিয়ে।', ev: ['bd-mha-2018'], cue: { view: 'three', physiology: calm, ease: 8 } },
      ],
      interaction: {
        type: 'say', prompt: '"এখন তো ভালো আছি, ওষুধটা আর খাব না।" কী বলবেন?',
        options: [
          { text: 'ভালো আছ, খুব ভালো কথা। চলো, ডাক্তারকে জিজ্ঞেস করে নিই।', fits: true, cue: { view: 'near', stage: { poses: { hero: 'toLeft' } } }, reply: 'ঠিক। কখন, কীভাবে থামবে, সেটা ডাক্তারের সঙ্গে ঠিক হয়।', evidence: ['nhs-antidepressant-stop'] },
          { text: 'ঠিকই, এত ওষুধ ভালো নয়। বন্ধ করে দাও।', fits: false, cue: { view: 'face', stage: { mood: 0.2 } }, reply: 'হঠাৎ বন্ধে শরীর খারাপ হতে পারে, কষ্টও ফিরতে পারে।', evidence: ['nhs-antidepressant-stop', 'rcpsych-antidepressants'] },
        ],
      },
    },
    {
      id: 'th-fit', title: 'মন না মিললে', beat: 'clear-thinking', lens: 'inside', setting: 'urban',
      state: start('kotha', 'talk', { stretch: 0.6, away: ['near'], poses: { hero: 'tired', apa: 'hear' } }, { physiology: low }),
      segments: [
        { text: 'তিনবার এলাম। কিছু বদলাচ্ছে না।', ev: [], ...inner, cue: { view: 'face', stage: { thoughts: ['কিছু বদলাচ্ছে না'] } } },
        { text: 'এই কথাটাই তাঁকে বলুন।', ev: ['nimh-psychotherapies', 'mind-in-therapy'], cue: { view: 'talk' } },
      ],
      interaction: {
        type: 'say', prompt: 'কীভাবে বলবেন?',
        options: [
          { text: 'আপা, মনে হচ্ছে এই পথটা আমার কাজে আসছে না।', fits: true, cue: { view: 'apa', stage: { thoughts: [], stretch: 0.3, poses: { apa: 'explain' } } }, reply: 'তিনি পথ বদলাতে পারেন, বা অন্য কারও কাছে পাঠাতে পারেন।', evidence: ['nimh-psychotherapies'] },
          { text: 'কিছু না বলে আর আসব না।', fits: false, cue: { view: 'door', stage: { thoughts: [] } }, reply: 'আসা থামানো আপনার অধিকার। তবে চিকিৎসাটা যেন না থামে।', evidence: ['mind-in-therapy'] },
        ],
      },
    },
    {
      id: 'th-close', title: 'জট একদিনে খোলে না', beat: 'hope', lens: 'inside', setting: 'urban',
      state: start('kotha', 'table', { stretch: 0.3, away: ['near'], poses: { hero: 'sit', apa: 'explain' } }),
      segments: [
        { text: 'কথা, চর্চা, ওষুধ। কখনো একটা, কখনো একসঙ্গে।', ev: ['rcpsych-antidepressants', 'nhs-ptsd-treatment'] },
        { text: 'কথার চিকিৎসায় বেশির ভাগ মানুষ কিছু না কিছু উপকার পান।', ev: ['nhs-ptsd-treatment', 'who-mental-disorders', 'apa-what-psychotherapy'], cue: { view: 'wide', stage: { stretch: 0 } } },
        { text: 'আজ শুধু একটা মাথা ধরুন।', ev: [], cue: { view: 'hands' } },
      ],
    },
  ],
  casting: { chamber: { hero: 'rahima', near: 'shiuli' } },
  keyTerms: [
    { term: 'সিবিটি', en: 'Cognitive behavioural therapy (CBT)', meaning: 'ভাবা আর করার ধরন নিয়ে কথা ও চর্চার চিকিৎসা।', evidence: ['nhs-talking-types'] },
    { term: 'ধাপে ধাপে ভয়ের মুখোমুখি', en: 'Graded exposure', meaning: 'সহজ ধাপ থেকে শুরু করে ভয়ের জিনিসের কাছে যাওয়া।', evidence: ['nhs-facing-fears', 'nimh-psychotherapies'] },
    { term: 'আঘাতকেন্দ্রিক চিকিৎসা', en: 'Trauma-focused therapy, EMDR', meaning: 'বড় আঘাতের স্মৃতি নিয়ে প্রশিক্ষিত মানুষের সঙ্গে কাজ।', evidence: ['nice-ptsd', 'nhs-ptsd-treatment'] },
    { term: 'ছোট কাজে ফেরা', en: 'Behavioural activation', meaning: 'মন ভালো হওয়ার অপেক্ষা না করে ছোট কাজ দিয়ে শুরু।', evidence: ['southwark-ba'] },
    { term: 'পরিবার নিয়ে চিকিৎসা', en: 'Family intervention', meaning: 'পরিবারের সবাই মিলে সামলানো শেখা।', evidence: ['nice-qs80-family'] },
  ],
  checks: [
    { id: 'q1', question: 'ভয়ের সিঁড়িতে কোথা থেকে শুরু?', options: ['সবচেয়ে কঠিনটা', 'সবচেয়ে সহজটা', 'যেকোনোটা'], answer: 1, explain: 'সহজটায় ভয় কমলে তবেই পরেরটা।', scene: 'th-ladder', evidence: ['nhs-facing-fears'] },
    { id: 'q2', question: 'ভালো লাগলে ওষুধ কী করবেন?', options: ['নিজে বন্ধ করব', 'ডাক্তারের সঙ্গে কথা বলব', 'অন্যকে দিয়ে দেব'], answer: 1, explain: 'হঠাৎ বন্ধ করলে ক্ষতি হতে পারে।', scene: 'th-never', evidence: ['nhs-antidepressant-stop'] },
  ],
  summary: [
    { text: 'ভাবনা আর কাজ বদলালে মনও বদলায়।', still: 'th-cbt-5' },
    { text: 'ভয় কমে ছোট ধাপে, এড়িয়ে নয়।', still: 'th-ladder-3' },
    { text: 'ওষুধ নিজে শুরু বা বন্ধ নয়।', still: 'th-never-2' },
    { text: 'মন না মিললে থেরাপিস্টকে বলুন।', still: 'th-fit-2' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'কোনো ওষুধের নাম বা মাত্রা নেই। শুরু, বদল বা বন্ধ করতে বলা হয়নি।',
    'ভয়ের সিঁড়ি বড় আঘাতের পরে একা করতে বলা হয়নি।',
    'সুতার জট আর ঘাটের ধাপ উপমা, দৃশ্যের নিচে লেখা আছে।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-24', note: 'ছবি পালিশ: ভাবনা বদলানো, ভয়ের ধাপ আর ছোট কাজ মানুষে ও শরীরের ভেতরে দেখা যায়। একটা লাইন ভাগ হয়েছে, নতুন তথ্য নেই। বিশেষজ্ঞ দেখেননি।' }],
};
