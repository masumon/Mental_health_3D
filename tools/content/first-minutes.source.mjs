// Authoring source: the first few minutes beside someone in distress. One short moment for each state.
// People and lines are composed examples, and the app says so. The person who may not want to live is never shown: only the one who helps is.
import { all, back, brain, calm, chest, CORTEX, high, into, start } from './shared.mjs';

const low = { heartRate: 80, breathRate: 15, breathDepth: 0.4, tension: 0.25 };
const rafi = { voice: 'companion', who: 'near' };
const heroSays = { voice: 'other', who: 'hero' };

export default {
  schemaVersion: '1.1.0',
  id: 'first-minutes',
  version: '0.1.0',
  title: 'প্রথম কয়েক মিনিট',
  subtitle: 'পাশের মানুষটা কী করবেন',
  audience: 'যিনি কষ্টে থাকা একজনের পাশে আছেন',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'ভয়, রাগ, নেশার ঘোর, খিঁচুনি আর জ্ঞান হারানোর কথা আছে। আঘাত বা রক্ত দেখানো হয় না।',
  objectives: ['আগে নিজেকে শান্ত রাখা', 'কোন অবস্থায় কী বলবেন, কী বলবেন না', 'কখন ৯৯৯'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি প্রাথমিক চিকিৎসার প্রশিক্ষণের বিকল্প নয়।',
  scenes: [
    {
      id: 'fm-onset', title: 'আগে নিজের শ্বাস', beat: 'onset', lens: 'inside', setting: 'urban',
      state: start('tong', 'wide', { poses: { hero: 'tired', near: 'toRight' } }, { physiology: low }),
      segments: [
        { text: 'পাশের মানুষটার হঠাৎ কিছু হলো। আপনি কী করবেন?', ev: [] },
        { text: 'আগে নিজে একবার ধীরে শ্বাস নিন।', ev: ['who-pfa-2014'], cue: { view: 'pair', physiology: calm, ease: 6 } },
        { text: 'দেখুন: জায়গাটা নিরাপদ? কেউ আহত?', ev: ['who-pfa-2014'], cue: { view: 'wide' } },
        { text: 'শুনুন: জোর করে কিছু জানতে চাইবেন না।', ev: ['who-pfa-2014'], cue: { view: 'trio', stage: { poses: { near: 'hear' } } } },
        { text: 'পৌঁছে দিন: আপনজনের কাছে, দরকার হলে ডাক্তারের কাছে।', ev: ['who-pfa-2014'], cue: { view: 'pair', stage: { poses: { near: 'offerRight' } } } },
      ],
    },
    {
      id: 'fm-panic', title: 'হঠাৎ তীব্র ভয়', beat: 'body', lens: 'inside', setting: 'urban',
      state: start('campus', 'pair', { stretch: 0.3, away: ['friend'], poses: { hero: 'brace', near: 'toRight' } }, { physiology: high }),
      segments: [
        { text: 'বুক ধড়ফড়, দম বন্ধ লাগে। সে ভাবছে, মরে যাচ্ছি।', ev: ['mind-panic-help', 'nhs-wales-panic'], cue: { view: 'face' } },
        { text: 'ভেতরে হৃৎপিণ্ড দৌড়াচ্ছে। শরীর বিপদের জন্য তৈরি।', ev: ['mind-panic-help', 'cleveland-sns'], cue: { ...into('heart', chest), highlight: ['heart-ventricles'] } },
        { text: 'পাশে থাকুন। ছোট ছোট কথা বলুন।', ev: ['mind-panic-help'], cue: back('pair', { poses: { hero: 'brace', near: 'toRight' } }) },
        { text: 'বুকে চাপ, ব্যথা না কমলে, বা হাতে-চোয়ালে ছড়ালে ভয় ধরে নেবেন না। ৯৯৯।', ev: ['nhs-chest-pain', 'nhs-heart-attack', 'bd-999'], cue: { view: 'near', overlay: 'emergency' } },
      ],
      interaction: {
        type: 'say', prompt: 'এখন কী বলবেন?',
        options: [
          { text: 'আমি আছি। পা দুটো মাটিতে রাখো।', fits: true, cue: { view: 'feet', physiology: low, ease: 8, stage: { stretch: 0, glow: ['feet'], poses: { hero: 'ground', near: 'offerRight' } } }, reply: 'ঠিক। ছোট একটা কাজ, আর পাশে একজন মানুষ।', evidence: ['mind-panic-help', 'who-pfa-2014'] },
          { text: 'শান্ত হও তো!', fits: false, cue: { view: 'face', physiology: high, stage: { stretch: 0.6, poses: { hero: 'startle', near: 'notice' } } }, reply: 'সে চাইলেও এখনই পারে না। কথাটা আরও একা করে দেয়।', evidence: ['mindwell-helper'] },
          { text: 'কিচ্ছু হয়নি তোমার।', fits: false, cue: { view: 'pair', stage: { stretch: 0.5, poses: { hero: 'around', near: 'shrug' } } }, reply: 'ভয়টা তার কাছে সত্যি। আগে সেটা মেনে নিন।', evidence: ['mind-panic-help', 'who-pfa-2014'] },
        ],
      },
    },
    {
      id: 'fm-frozen', title: 'পাথর হয়ে যাওয়া', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('mor', 'pair', { mood: 0.2, poses: { hero: 'rooted', near: 'stand' } }, { physiology: high }),
      segments: [
        { text: 'একটা শব্দ। ইমরান আর নড়ছে না।', ev: [], cue: { view: 'hero' } },
        { text: 'পুরোনো ভয়ের দিনটা যেন এখনই ঘটছে।', ev: ['mind-ptsd-friends'], cue: { view: 'round' } },
        { text: 'হঠাৎ ধরবেন না। আগে জিজ্ঞেস করুন।', ev: ['mindwell-helper', 'mind-ptsd-friends'], cue: { view: 'pair' } },
        { text: 'ইমরান, আমি রাফি। আমরা মোড়ের দোকানের সামনে।', ev: ['mind-ptsd-friends'], ...rafi, cue: { view: 'near', physiology: low, ease: 8 } },
        { text: 'সামনে কী কী দেখা যায়, ধীরে বলুন।', ev: ['mind-ptsd-friends', 'who-pfa-2014'], cue: { view: 'street', stage: { poses: { hero: 'heed' } } } },
        { text: 'কী ঘটেছিল, সেটা এখন জানতে চাইবেন না।', ev: ['mind-ptsd-friends', 'who-pfa-2014'], cue: { view: 'pair' } },
      ],
    },
    {
      id: 'fm-voices', title: 'যা আর কেউ শোনে না', beat: 'thoughts', lens: 'inside', setting: 'urban',
      state: start('mess', 'pair', { away: ['mate'], poses: { hero: 'startle', near: 'toLeft' } }, { physiology: high }),
      segments: [
        { text: 'রাকিব বলছে, দেয়ালের ওপাশে কারা তার কথা বলছে।', ev: [], cue: { view: 'chest' } },
        { text: 'সে ভান করছে না। তার কাছে এটা সত্যি।', ev: ['mind-psychosis-help'], cue: { view: 'pair' } },
        { text: 'তর্ক করবেন না। "হ্যাঁ, আমিও শুনি"ও বলবেন না।', ev: ['mind-psychosis-help', 'rethink-behaviour'], cue: { view: 'door', stage: { poses: { near: 'hear' } } } },
        { text: 'শব্দ কমান, ভিড় সরান। একজনই কথা বলুন।', ev: ['mind-psychosis-help'], cue: { view: 'wide', physiology: low, ease: 8 } },
        { text: 'প্রথমবার এমন হলে দেরি না করে ডাক্তার দেখান।', ev: ['nhs-psychosis'], cue: { view: 'from' } },
      ],
      interaction: {
        type: 'say', prompt: 'সে জিজ্ঞেস করল, "শুনছ না তুমি?"',
        options: [
          { text: 'আমি শুনছি না। তবে তোমার ভয় লাগছে, বুঝছি।', fits: true, cue: { view: 'pair', physiology: low, ease: 8, stage: { poses: { hero: 'toRight', near: 'offerRight' } } }, reply: 'সত্যিটা বললেন, আর কষ্টটাও মেনে নিলেন।', evidence: ['mind-psychosis-help', 'rethink-behaviour'] },
          { text: 'কোথায়? সব তোমার বানানো।', fits: false, cue: { view: 'face', physiology: high, stage: { poses: { hero: 'around', near: 'shrug' } } }, reply: 'তর্কে বিশ্বাস কমে না। মানুষটা আরও দূরে সরে যায়।', evidence: ['mind-psychosis-help', 'rethink-behaviour'] },
        ],
      },
    },
    {
      id: 'fm-angry', title: 'রাগ যখন ফেটে পড়ে', beat: 'urge', lens: 'outside', setting: 'urban',
      state: start('tong', 'pair', { mood: 0.3, poses: { hero: 'storm', near: 'notice' } }, { physiology: high }),
      segments: [
        { text: 'গলা চড়ছে, হাত কাঁপছে।', ev: [], cue: { view: 'face' } },
        { text: 'আপনার গলা নামান। কথা কমান।', ev: ['rethink-behaviour'], cue: { view: 'from', stage: { poses: { near: 'hear' } } } },
        { text: 'তর্ক বা উপদেশ এখন নয়। একটু দূরত্ব রাখুন।', ev: ['rethink-behaviour', 'mind-psychosis-help'], cue: { view: 'trio' } },
        { text: 'তোর কষ্ট হচ্ছে, শুনছি। বল।', ev: ['rethink-behaviour'], ...rafi, cue: { view: 'pair', physiology: low, ease: 8, stage: { mood: 0.1, poses: { hero: 'tired' } } } },
        { text: 'মারধরের ভয় থাকলে সরে যান। শিশুদেরও সরান। তারপর ৯৯৯।', ev: ['mind-psychosis-help', 'bd-999'], cue: { view: 'wide', overlay: 'emergency' } },
      ],
    },
    {
      id: 'fm-crying', title: 'কাঁদতে দিন', beat: 'companion', lens: 'outside', setting: 'rural',
      state: start('pukur', 'pair', { stretch: 0.6, away: ['by'], poses: { hero: 'around', near: 'toRight' } }, { physiology: low }),
      segments: [
        { text: 'কান্না থামানো আপনার কাজ নয়।', ev: ['who-pfa-2014'] },
        { text: 'চুপ করে পাশে বসাও সাহায্য।', ev: ['who-pfa-2014'], cue: { view: 'wide' } },
        { text: 'তোর কাঁদতে ইচ্ছে করলে কাঁদ। আমি আছি।', ev: [], ...rafi, cue: { view: 'near', stage: { stretch: 0.4, poses: { near: 'offerRight' } } } },
        { text: '"কাঁদিস না", "অন্যদের কষ্ট আরও বেশি", এসব এখন নয়।', ev: ['who-pfa-2014'], cue: { view: 'face' } },
        { text: 'পানি দিন। কাকে ডাকলে তার ভালো লাগবে, জিজ্ঞেস করুন।', ev: ['who-pfa-2014'], cue: { view: 'pair', physiology: calm, ease: 8, stage: { stretch: 0.2, poses: { hero: 'toRight' } } } },
      ],
    },
    {
      id: 'fm-drunk', title: 'নেশার ঘোরে', beat: 'body', lens: 'outside', setting: 'urban',
      state: start('ghor', 'wide', { away: ['by'], poses: { hero: 'side', near: 'sit' } }),
      segments: [
        { text: 'মদ বা অন্য নেশায় বেহুঁশ মানুষকে "ঘুমাক" বলে একা রাখবেন না।', ev: ['nhs-alcohol-poisoning'] },
        { text: 'জেগে থাকলে বসিয়ে রাখুন। না জাগলে কাত করে শোয়ান।', ev: ['nhs-alcohol-poisoning'], cue: { view: 'sleep' } },
        { text: 'শ্বাস চলছে কি না, বারবার দেখুন।', ev: ['nhs-alcohol-poisoning'], cue: { view: 'cheek' } },
        { text: 'বমি করানো, ঠান্ডা পানিতে গোসল, কফি: কোনোটাই নয়।', ev: ['nhs-alcohol-poisoning'], cue: { view: 'pair' } },
        { text: 'ডেকে জাগানো না গেলে, খিঁচুনি হলে বা শ্বাস থেমে থেমে চললে এখনই ৯৯৯।', ev: ['nhs-alcohol-poisoning', 'bd-999'], cue: { view: 'near', overlay: 'emergency' } },
        { text: 'বকাঝকা কাল। আজ শুধু প্রাণটা।', ev: [], cue: { view: 'wide' } },
      ],
    },
    {
      id: 'fm-fit', title: 'খিঁচুনি', beat: 'belief', lens: 'outside', setting: 'any',
      state: start('ghor', 'pair', { away: ['by'], poses: { hero: 'side', near: 'sit' } }),
      segments: [
        { text: 'মস্তিষ্কের কোষগুলো একসঙ্গে এলোমেলো সংকেত পাঠায়। শরীর কাঁপে।', ev: ['who-epilepsy'], cue: into('network', { ...brain, ...all(CORTEX, 'ghost') }) },
        { text: 'ঘড়ি দেখুন। কখন শুরু হলো?', ev: ['cdc-seizure-aid'], cue: back('three', { glow: ['clock'], poses: { hero: 'side', near: 'sit' } }) },
        { text: 'শক্ত জিনিস সরান। মাথার নিচে নরম কিছু দিন।', ev: ['cdc-seizure-aid'], cue: { view: 'cheek', stage: { glow: ['pillow'] } } },
        { text: 'এক পাশে কাত করে দিন, যেন শ্বাস নিতে পারে।', ev: ['cdc-seizure-aid'], cue: { view: 'sleep', stage: { glow: [] } } },
        { text: 'পুরো হুঁশ ফেরা পর্যন্ত পাশে থাকুন। তার আগে পানি বা খাবার নয়।', ev: ['cdc-seizure-aid'], cue: { view: 'near' } },
        { text: 'পাঁচ মিনিট পেরোলে, আবার হলে, প্রথমবার হলে, বা গর্ভবতী হলে ৯৯৯।', ev: ['cdc-seizure-aid', 'bd-999'], cue: { view: 'pair', overlay: 'emergency' } },
      ],
      interaction: {
        type: 'say', prompt: 'কেউ একজন চামচ নিয়ে ছুটে এলেন। কী বলবেন?',
        options: [
          { text: 'মুখে কিছু দেবেন না। কাত করে দিই।', fits: true, cue: { view: 'sleep' }, reply: 'ঠিক। মুখে কিছু দিলে দাঁত বা চোয়ালে আঘাত লাগতে পারে।', evidence: ['cdc-seizure-aid'] },
          { text: 'হাত-পা চেপে ধরুন সবাই।', fits: false, cue: { view: 'three' }, reply: 'চেপে ধরলে আঘাত লাগে। খিঁচুনি তাতে থামে না।', evidence: ['cdc-seizure-aid'] },
          { text: 'জুতা শোঁকান, আছর নামবে।', fits: false, cue: { view: 'near' }, reply: 'খিঁচুনি মস্তিষ্কের ঘটনা। দরকার শ্বাসের পথ খোলা রাখা, আর ডাক্তার।', evidence: ['cdc-seizure-aid', 'who-epilepsy'] },
        ],
      },
    },
    {
      id: 'fm-faint', title: 'জ্ঞান হারালে', beat: 'body', lens: 'outside', setting: 'any',
      state: start('ghor', 'wide', { away: ['by'], poses: { hero: 'rested', near: 'sit' } }),
      segments: [
        { text: 'ডাকুন। সাড়া আছে? শ্বাস চলছে?', ev: ['nhs-fainting'], cue: { view: 'face' } },
        { text: 'শ্বাস স্বাভাবিক চললে চিত করে শোয়ান, পা দুটো উঁচু করে দিন।', ev: ['nhs-fainting'], cue: { view: 'wide' } },
        { text: 'গর্ভবতী হলে কাত করে।', ev: ['nhs-fainting'], cue: { view: 'sleep', stage: { poses: { hero: 'side' } } } },
        { text: 'এক মিনিটে হুঁশ না ফিরলে, শ্বাস না চললে বা বুকে ব্যথা থাকলে ৯৯৯।', ev: ['nhs-fainting', 'bd-999'], cue: { view: 'near', overlay: 'emergency' } },
      ],
    },
    {
      id: 'fm-life', title: 'বাঁচতে ইচ্ছে করে না, শুনলে', beat: 'help', lens: 'outside', setting: 'any',
      state: start('campus', 'near', { away: ['hero', 'friend'], poses: { near: 'hear' } }, { physiology: low }),
      segments: [
        { text: 'কেউ এমন কথা বললে সত্যি বলেই ধরুন।', ev: ['who-suicide', 'nhs-helping-others'] },
        { text: 'সোজা জিজ্ঞেস করা যায়। জিজ্ঞেস করলে বিপদ বাড়ে না।', ev: ['who-suicide'] },
        { text: 'কত কষ্ট হলে এমন লাগে। আমাকে বলো, আমি শুনছি।', ev: ['nhs-helping-others'], ...rafi },
        { text: 'দোষ না ধরে মন দিয়ে শুনুন। একা রাখবেন না।', ev: ['who-suicide', 'nhs-helping-others'], cue: { view: 'wide' } },
        { text: 'ক্ষতি হতে পারে এমন জিনিস নাগালের বাইরে রাখুন।', ev: ['who-suicide'], cue: { view: 'near' } },
        { text: 'এখনই বিপদ মনে হলে ৯৯৯, বা কাছের হাসপাতাল। সঙ্গে যান।', ev: ['who-suicide', 'bd-999'], cue: { view: 'near', overlay: 'emergency' } },
        { text: 'কথাটা যদি আপনার নিজের হয়, এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { overlay: 'alone' } },
      ],
    },
    {
      id: 'fm-after', title: 'তারপর আপনি', beat: 'aftermath', lens: 'inside', setting: 'rural',
      state: start('pukur', 'wide', { stretch: 0.35, away: ['by'], poses: { hero: 'sit', near: 'toRight' } }),
      segments: [
        { text: 'পাশে থাকা মানুষটাও ক্লান্ত হয়।', ev: ['who-pfa-2014', 'mind-carers'], cue: { view: 'pair' } },
        { text: 'সবটা আপনার হাতে ছিল না। যতটা পেরেছেন, করেছেন।', ev: ['who-pfa-2014'], cue: { view: 'near' } },
        { text: 'আজ কারও সঙ্গে কথা বলুন। একটু ঘুমান।', ev: ['who-pfa-2014', 'mind-carers'], cue: { view: 'pond', stage: { stretch: 0 } } },
      ],
    },
  ],
  casting: { tong: { hero: 'rakib', near: 'rafi', beside: 'mitu' }, campus: { hero: 'nabila', near: 'tithi', beside: null }, mess: { hero: 'rakib', near: 'rafi' }, pukur: { hero: 'shiuli', near: 'khala' } },
  keyTerms: [
    { term: 'মনের প্রাথমিক সাহায্য', en: 'Psychological first aid', meaning: 'দেখা, শোনা আর পৌঁছে দেওয়া। চিকিৎসা নয়, মানুষ হিসেবে পাশে থাকা।', evidence: ['who-pfa-2014'] },
    { term: 'খিঁচুনি', en: 'Seizure', meaning: 'মস্তিষ্কের একদল কোষে হঠাৎ অতিরিক্ত বৈদ্যুতিক সংকেত। শরীর কাঁপতে পারে।', evidence: ['who-epilepsy'] },
  ],
  checks: [
    { id: 'q1', question: 'খিঁচুনির সময় মুখে কী দেবেন?', options: ['চামচ', 'পানি', 'কিছুই না'], answer: 2, explain: 'কিছুই না। কাত করে দিন, সময় দেখুন।', scene: 'fm-fit', evidence: ['cdc-seizure-aid'] },
    { id: 'q2', question: 'কেউ এমন কিছু শুনছে যা আপনি শুনছেন না। কী বলবেন?', options: ['সব বানানো', 'আমিও শুনছি', 'আমি শুনছি না, তবে তোমার ভয়টা বুঝছি'], answer: 2, explain: 'সত্যিটা বলুন, কষ্টটাও মেনে নিন।', scene: 'fm-voices', evidence: ['mind-psychosis-help'] },
  ],
  summary: [
    { text: 'আগে নিজের শ্বাস। তারপর দেখুন, শুনুন, পৌঁছে দিন।', still: 'fm-onset-2' },
    { text: 'তর্ক নয়। কষ্টটা মেনে নিন।', still: 'fm-voices-3' },
    { text: 'খিঁচুনিতে মুখে কিছু নয়, কাত করে দিন।', still: 'fm-fit-4' },
    { text: 'প্রাণের কথা উঠলে একা রাখবেন না।', still: 'fm-life-4' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'প্রাণের কথার দৃশ্যে শুধু পাশের মানুষকে দেখানো হয়। কোনো উপায়ের কথা বলা বা দেখানো হয় না, আর দৃশ্যটা পানির ধারে নয়।',
    'নেশার জিনিস বা নেশা করা দেখানো হয় না। আঘাত বা রক্তও নয়।',
    'খিঁচুনি, জ্ঞান হারানো ও নেশার অংশ বিদেশি প্রাথমিক চিকিৎসার পাতা থেকে নেওয়া। দেশের একজন প্রাথমিক চিকিৎসার প্রশিক্ষকের দেখা দরকার।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }],
};
