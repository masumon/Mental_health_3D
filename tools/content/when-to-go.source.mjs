// Authoring source: when to see a doctor, and when it cannot wait. Two emergencies that people here often call a spirit's work are shown plainly.
// People and lines are composed examples, and the app says so. Death is named in words only, once, with what can be done.
import { calm, HEART, inner, into, chest, back, rising, start } from './shared.mjs';

const low = { heartRate: 80, breathRate: 15, breathDepth: 0.4, tension: 0.25 };
const near = { voice: 'companion', who: 'near' };
const birth = { away: ['bed', 'far'], poses: { hero: 'cradleAway', near: 'toRight', by: 'standing' }, stretch: 0.3 };

export default {
  schemaVersion: '1.1.0',
  id: 'when-to-go',
  version: '0.1.0',
  title: 'কখন আর দেরি নয়',
  subtitle: 'কখন ডাক্তার, কখন আজই, কখন এখনই',
  audience: 'যিনি ভাবছেন যাব কি যাব না, আর তাঁর পরিবার',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'স্ট্রোক, সন্তান হওয়ার পরের একটা জরুরি অসুখ আর মৃত্যুর কথা অল্প কথায় আছে। কিছু দেখানো হয় না।',
  objectives: ['কোন কষ্টে ডাক্তার দেখাতে হয়', 'কোনটা আজই, কোনটা এখনই', '"আছর" ভেবে দেরি করলে কী ক্ষতি'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি কারও রোগ নির্ণয় করে না।',
  scenes: [
    {
      id: 'wg-onset', title: 'আর কটা দিন দেখি', beat: 'onset', lens: 'inside', setting: 'rural',
      state: start('uthan', 'pair', { mood: 0.2, away: ['by'], poses: { hero: 'press', near: 'toRight' } }, { physiology: low }),
      segments: [
        { text: 'রহিমার মাসখানেক ধরে ঘুম নেই, খেতে ইচ্ছে করে না।', ev: [] },
        { text: 'আর কটা দিন দেখি।', ev: [], ...inner, cue: { view: 'face', stage: { thoughts: ['আর কটা দিন দেখি'] } } },
        { text: 'এই "কটা দিন" অনেকের বেলায় বছর হয়ে যায়।', ev: ['who-simh-bd-2020', 'bd-services-2021'], cue: { view: 'wide', physiology: rising, ease: 6 } },
        { text: 'তাই তিনটা দরজা চিনে রাখি: ডাক্তার, আজই, এখনই।', ev: [], cue: { view: 'pair', physiology: calm, ease: 6, stage: { thoughts: [], mood: 0.1, poses: { hero: 'toRight' } } } },
      ],
    },
    {
      id: 'wg-signs', title: 'প্রথম দরজা: ডাক্তার', beat: 'body', lens: 'inside', setting: 'rural',
      state: start('uthan', 'face', { mood: 0.2, away: ['by'], poses: { hero: 'press', near: 'toRight' } }, { physiology: low }),
      segments: [
        { text: 'মন খারাপ সবারই হয়। অনেক সময় কয়েক দিন বা সপ্তাহে হালকা হয়।', ev: ['nhs-low-mood'] },
        { text: 'প্রায় রোজ, দুই সপ্তাহ বা তার বেশি হলে ডাক্তার দেখান।', ev: ['nhs-low-mood', 'who-depression'], cue: { view: 'pair' } },
        { text: 'কাজ, পড়া, ঘর, সম্পর্ক আটকে গেলেও।', ev: ['nimh-children', 'who-depression'], cue: { view: 'stove', stage: { poses: { hero: 'stir' } } } },
        { text: 'লজ্জা নেই। জ্বর হলে যেমন যাই, তেমনই।', ev: [], ...near, cue: { view: 'near' } },
      ],
      interaction: {
        type: 'recognise', prompt: 'কোনটা আপনার বা কাছের কারও সঙ্গে মেলে?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'কয়েক দিন ধরে মন ভালো নেই', cue: { view: 'wide', stage: { mood: 0.1 } }, reply: 'কাউকে বলুন, ঘুম আর খাওয়া ঠিক রাখুন। দুই সপ্তাহ পেরোলে ডাক্তার।', evidence: ['nhs-low-mood'] },
          { text: 'দুই সপ্তাহের বেশি', cue: { view: 'face' }, reply: 'এটা ডাক্তার দেখানোর সময়। এই সপ্তাহেই একটা দিন ঠিক করুন।', evidence: ['nhs-low-mood', 'who-depression'] },
          { text: 'কাজকর্ম আটকে গেছে', cue: { view: 'stove' }, reply: 'কত দিন হলো, তা না গুনেই ডাক্তার দেখান।', evidence: ['who-depression'] },
          { text: 'বাঁচতে ইচ্ছে করে না', cue: { view: 'near', overlay: 'alone' }, reply: 'এখনই কাউকে বলুন, একা থাকবেন না। বিপদ মনে হলে ৯৯৯।', evidence: ['nhs-suicidal-thoughts', 'bd-999'] },
        ],
      },
    },
    {
      id: 'wg-body', title: 'আগে শরীরটা', beat: 'body', lens: 'inside', setting: 'any',
      state: start('uthan', 'body', { away: ['by'], poses: { hero: 'press' } }, { physiology: rising }),
      segments: [
        { text: 'মনের মতো লাগলেও কারণটা কখনো শরীরে থাকে।', ev: ['nimh-psychotherapies', 'nhs-confusion'] },
        { text: 'বুকে চাপ, ব্যথা কমছে না, বা হাত-চোয়ালে ছড়াচ্ছে: ৯৯৯।', ev: ['nhs-heart-attack', 'nhs-chest-pain', 'bd-999'], cue: { ...into('heart', chest), highlight: [HEART[0], HEART[2]], overlay: 'emergency' } },
        { text: 'মুখ বেঁকে যায়, এক হাত অবশ, কথা জড়ায়: ৯৯৯।', ev: ['nhs-stroke', 'bd-999'], cue: { ...back('face', { poses: { hero: 'press' } }), overlay: 'emergency' } },
        { text: 'এগুলো "টেনশন" বলে ফেলে রাখবেন না।', ev: ['nhs-stroke', 'nhs-chest-pain'], cue: { view: 'pair' } },
      ],
    },
    {
      id: 'wg-mother', title: 'নতুন মা হঠাৎ বদলে গেলেন', beat: 'belief', lens: 'outside', setting: 'urban',
      state: start('atur', 'three', birth, { physiology: rising }),
      segments: [
        { text: 'সন্তান হওয়ার সাত দিন। মা একদম ঘুমান না, এলোমেলো বলেন।', ev: ['nhs-postpartum-psychosis', 'rcpsych-pp-carers'] },
        { text: 'যা নেই, তা দেখেন বা শোনেন।', ev: ['nhs-postpartum-psychosis'], cue: { view: 'face' } },
        { text: 'কেউ বলেন, আছর লেগেছে।', ev: ['who-simh-bd-2020'], cue: { view: 'by' } },
        { text: 'এটা একটা অসুখ। খুব দ্রুত বাড়ে।', ev: ['nhs-postpartum-psychosis', 'rcpsych-pp-carers'], cue: { view: 'pair' } },
        { text: 'আজই হাসপাতাল। মা নিজে না-ও বুঝতে পারেন।', ev: ['nhs-postpartum-psychosis'], cue: { view: 'three', overlay: 'emergency' } },
        { text: 'মা আর বাচ্চার সঙ্গে একজন থাকুন, সারাক্ষণ।', ev: ['app-pp-partners', 'gmmh-perinatal-emergency'], cue: { view: 'near', stage: { stretch: 0, poses: { near: 'offerRight' } } } },
        { text: 'চিকিৎসায় বেশির ভাগ মা ভালো হয়ে ওঠেন।', ev: ['nhs-postpartum-psychosis'], cue: { view: 'lamp', physiology: calm, ease: 8 } },
      ],
      interaction: {
        type: 'say', prompt: 'ঘরে সবাই ভয় পেয়ে গেছেন। কী বলবেন?',
        options: [
          { text: 'গাড়ি ডাকি। আজই হাসপাতালে যাব।', fits: true, cue: { view: 'three', stage: { stretch: 0, poses: { near: 'toRight' } } }, reply: 'ঠিক। দোয়া গাড়িতেও করা যায়।', evidence: ['nhs-postpartum-psychosis'] },
          { text: 'আগে ঝাড়ফুঁক করাই, পরে দেখি।', fits: false, cue: { view: 'by', stage: { stretch: 0.6 } }, reply: 'এই অসুখ খুব দ্রুত বাড়ে। দেরিটাই বিপদ।', evidence: ['rcpsych-pp-carers', 'nhs-postpartum-psychosis'] },
        ],
      },
    },
    {
      id: 'wg-old', title: 'বয়স্ক মানুষ হঠাৎ এলোমেলো', beat: 'belief', lens: 'outside', setting: 'urban',
      state: start('bela', 'three', { poses: { hero: 'toLeft', near: 'notice', by: 'absent' } }, { physiology: low }),
      segments: [
        { text: 'কাল দাদি ঠিক ছিলেন। আজ নিজের ঘর চিনছেন না।', ev: ['nhs-confusion'], cue: { view: 'by' } },
        { text: 'বয়সের দোষ নয়, আছরও নয়। হঠাৎ হলে জরুরি।', ev: ['nhs-confusion', 'nhs-wales-confusion'], cue: { view: 'three' } },
        { text: 'সংক্রমণ, স্ট্রোক, রক্তে চিনি কমা, মাথায় আঘাত বা ওষুধ থেকে হয়।', ev: ['nhs-confusion', 'nhs-wales-confusion'], cue: { view: 'face' } },
        { text: 'এখনই হাসপাতাল। তাঁর সব ওষুধ সঙ্গে নিন।', ev: ['nhs-confusion'], cue: { view: 'table', overlay: 'emergency' } },
        { text: 'দাদি, আমি সোহেল। আপনি বাড়িতেই আছেন।', ev: ['nhs-confusion'], voice: 'other', who: 'hero', cue: { view: 'by', physiology: calm, ease: 8, stage: { poses: { hero: 'tellLeft', by: 'toLeft' } } } },
        { text: 'ছোট বাক্যে বলুন। বারবার পরীক্ষা নেবেন না।', ev: ['nhs-confusion'], cue: { view: 'three' } },
      ],
    },
    {
      id: 'wg-now', title: 'এখনই', beat: 'urge', lens: 'outside', setting: 'urban',
      state: start('mor', 'street', { poses: { hero: 'stand' } }, { physiology: rising }),
      segments: [
        { text: 'নিজের বা অন্যের প্রাণের বিপদ হলে আর ভাবা নয়।', ev: ['who-suicide', 'bd-999'], cue: { overlay: 'emergency' } },
        { text: 'ডেকে জাগানো যায় না। শ্বাস ঠিক নেই।', ev: ['nhs-alcohol-poisoning', 'nhs-fainting'], cue: { view: 'pair' } },
        { text: 'খিঁচুনি পাঁচ মিনিটের বেশি, বা জীবনে প্রথমবার।', ev: ['nhs-seizure', 'cdc-seizure-aid'], cue: { view: 'clock' } },
        { text: 'হঠাৎ এলোমেলো, হঠাৎ অবশ, বুকে চাপ।', ev: ['nhs-confusion', 'nhs-stroke', 'nhs-heart-attack'], cue: { view: 'near' } },
        { text: '৯৯৯, দিনে রাতে, বিনা খরচে। গাড়ি আগে পেলে কাউকে সঙ্গে নিয়ে তাতেই যান। নিজে চালাবেন না।', ev: ['bd-999', 'nhs-heart-attack'], cue: { view: 'street', overlay: 'emergency' } },
      ],
    },
    {
      id: 'wg-life', title: 'ফেলে রাখলে', beat: 'aftermath', lens: 'outside', setting: 'rural',
      state: start('aal', 'wide', { mood: 0.3 }, { physiology: low }),
      segments: [
        { text: 'মনের অসুখ শুধু মনে থাকে না।', ev: ['who-msd-2017'] },
        { text: 'গুরুতর মানসিক অসুখে মানুষ গড়ে দশ থেকে বিশ বছর আগে মারা যান।', ev: ['who-msd-2017'], cue: { view: 'away' } },
        { text: 'বেশির ভাগই এমন শারীরিক অসুখে, যা ঠেকানো যেত।', ev: ['who-msd-2017'], cue: { view: 'feet' } },
        { text: 'তাই মনের অসুখ থাকলেও শরীরের চিকিৎসা চাই, সমান যত্নে।', ev: ['who-msd-2017'], cue: { view: 'side', stage: { mood: 0.1 } } },
        { text: 'কার্যকর চিকিৎসা আছে। বেশির ভাগ মানুষ সে পর্যন্ত পৌঁছান না।', ev: ['who-mental-disorders', 'who-simh-bd-2020'], cue: { view: 'wide', physiology: calm, ease: 8, stage: { mood: 0 } } },
      ],
    },
    {
      id: 'wg-help', title: 'দরজাটা খোলা', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide', {}),
      segments: [
        { text: 'কী হয়েছে, কবে থেকে?', ev: [], voice: 'other', who: 'doctor', cue: { view: 'doctor' } },
        { text: 'দেশে ছাপ্পান্নটা সরকারি হাসপাতালে মনের বহির্বিভাগ ছিল, ২০২০ সালের হিসাবে।', ev: ['who-simh-bd-2020'], cue: { view: 'talk' } },
        { text: 'আপনার জেলা বা মেডিকেল কলেজ হাসপাতালে আছে কি না, আগে জেনে নিন।', ev: ['who-simh-bd-2020'], cue: { view: 'pair' } },
        { text: 'পাবনার মানসিক হাসপাতালে টিকিট দুপুর বারোটার মধ্যে।', ev: ['pabna-outdoor'], cue: { view: 'door', stage: { glow: ['door'] } } },
        { text: 'নেশার চিকিৎসার সরকারি কেন্দ্র ঢাকা, চট্টগ্রাম, রাজশাহী আর খুলনায়।', ev: ['dnc-centres'], cue: { view: 'wide', stage: { glow: [] } } },
      ],
    },
    {
      id: 'wg-close', title: 'আজ একটা কাজ', beat: 'hope', lens: 'inside', setting: 'rural',
      state: start('uthan', 'pair', { away: ['by'], poses: { hero: 'toRight', near: 'toLeft' } }),
      segments: [
        { text: 'রবিবার যাব। তুই সঙ্গে চল।', ev: [], voice: 'other', who: 'hero' },
        { text: 'চলো।', ev: [], ...near, cue: { view: 'near' } },
        { text: 'দেরি হয়ে গেছে মনে হলেও, আজকেরটাই সবচেয়ে কাছের দিন।', ev: [], cue: { view: 'wide' } },
      ],
    },
  ],
  casting: { uthan: { near: 'jamila' }, chamber: { hero: 'rahima', near: 'jamila' }, aal: { hero: 'rahima', near: 'jamila' } },
  keyTerms: [
    { term: 'প্রসবের পরের সাইকোসিস', en: 'Postpartum psychosis', meaning: 'সন্তান হওয়ার পর হঠাৎ শুরু হওয়া গুরুতর অসুখ। একই দিনে হাসপাতাল।', evidence: ['nhs-postpartum-psychosis'] },
    { term: 'হঠাৎ বিভ্রান্তি', en: 'Sudden confusion', meaning: 'কয়েক ঘণ্টা বা দিনে এলোমেলো হয়ে যাওয়া। শরীরের বড় সমস্যার লক্ষণ হতে পারে। এখনই হাসপাতাল।', evidence: ['nhs-confusion', 'nhs-wales-confusion', 'healthdirect-delirium'] },
  ],
  checks: [
    { id: 'q1', question: 'নতুন মা হঠাৎ এলোমেলো, ঘুমান না। কী করবেন?', options: ['এক সপ্তাহ দেখব', 'আজই হাসপাতাল', 'একা বিশ্রামে রাখব'], answer: 1, explain: 'এই অসুখ দ্রুত বাড়ে, আর চিকিৎসা আছে।', scene: 'wg-mother', evidence: ['nhs-postpartum-psychosis'] },
    { id: 'q2', question: 'মন খারাপ কত দিন হলে ডাক্তার?', options: ['দুই দিন', 'দুই সপ্তাহ বা বেশি', 'দুই বছর'], answer: 1, explain: 'আর কাজকর্ম আটকে গেলে তার আগেই।', scene: 'wg-signs', evidence: ['nhs-low-mood'] },
  ],
  summary: [
    { text: 'দুই সপ্তাহ পেরোলে বা কাজ আটকালে ডাক্তার।', still: 'wg-signs-2' },
    { text: 'নতুন মা হঠাৎ এলোমেলো হলে আজই হাসপাতাল।', still: 'wg-mother-5' },
    { text: 'বয়স্ক মানুষ হঠাৎ এলোমেলো হলে এখনই।', still: 'wg-old-4' },
    { text: 'প্রাণের বিপদে ৯৯৯।', still: 'wg-now-5' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'মৃত্যুর কথা একবার, সংখ্যাসহ, আর সঙ্গে সঙ্গে কী করা যায় বলা হয়েছে। বিশ্বের হিসাব, দেশের নয়।',
    '"মা আর বাচ্চার সঙ্গে একজন থাকুন" আমাদের সাবধানী পরামর্শ, বিশেষজ্ঞ দেখবেন।',
    'হাসপাতালের সময় ও কেন্দ্রের নাম সরকারি পাতায় ২০২৬-১২-২৩ তারিখে দেখা।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }],
};
