// Authoring source: the first visit. What really happens behind the door of a counsellor and of a psychiatrist.
// People and lines are composed examples, and the app says so. Nothing here names a medicine.
import { calm, inner, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const aunt = { voice: 'companion', who: 'near' };
const apa = { voice: 'other', who: 'apa' };
const doctor = { voice: 'other', who: 'doctor' };
const low = { heartRate: 80, breathRate: 15, breathDepth: 0.4, tension: 0.25 };

export default {
  schemaVersion: '1.1.0',
  id: 'first-visit',
  version: '0.2.0',
  title: 'প্রথম দেখা',
  subtitle: 'দরজার ওপাশে কী হয়',
  audience: 'যিনি সাহায্য নিতে ভাবছেন, আর যিনি তাঁকে সঙ্গে নিয়ে যাবেন',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'এখানে কাউন্সেলর আর ডাক্তারের ঘর দেখানো হয়েছে। সব জায়গায় সবকিছু একরকম হয় না। রাফি বানানো চরিত্র।',
  objectives: ['কে মনের কোন কাজটা করেন', 'প্রথম দিনে কী জিজ্ঞেস করা হয়, আর কী গোপন থাকে', 'কোথায় যাবেন, দুই মিনিটে কী বলবেন'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি কারও রোগ নির্ণয় করে না।',
  scenes: [
    {
      id: 'fv-onset', title: 'যাব কি যাব না', beat: 'onset', lens: 'inside', setting: 'rural',
      state: start('stall', 'pair', { mood: 0.15, poses: { hero: 'tired', near: 'toRight' } }, { physiology: low }),
      segments: [
        { text: 'তিন মাস ধরে রাফির ঘুম কম। পড়ায় মন বসে না।', ev: [], cue: { view: 'face', ease: 4 } },
        { text: 'একবার কারও সঙ্গে কথা বলে আসবি?', ev: [], ...aunt, cue: { view: 'from' } },
        { text: 'লোকে কী বলবে?', ev: [], ...inner, cue: { view: 'pair', physiology: rising, ease: 6, stage: { poses: { hero: 'ashamed' } } } },
        { text: 'এই লজ্জাই অনেককে সাহায্য থেকে দূরে রাখে।', ev: ['bd-services-2021'], cue: { view: 'face', physiology: low } },
        { text: 'আমি সঙ্গে যাব। বাইরে বসে থাকব।', ev: [], ...aunt, cue: { view: 'pair', stage: { mood: 0, poses: { hero: 'toLeft', near: 'offerRight' } } } },
        { text: 'চলুন, দরজার ওপাশটা আগে দেখে নিই।', ev: [], cue: { view: 'wide', physiology: calm, ease: 8 } },
      ],
    },
    {
      id: 'fv-who', title: 'কে কী করেন', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'doctor'),
      segments: [
        { text: 'সাইকিয়াট্রিস্ট মানসিক রোগের ডাক্তার। দরকার হলে ওষুধ দেন।', ev: ['ranzcp-whos-who', 'apa-professionals'] },
        { text: 'সাইকোলজিস্ট কথা আর চর্চা দিয়ে চিকিৎসা করেন। সাধারণত ওষুধ দেন না।', ev: ['ranzcp-whos-who', 'apa-professionals'], cue: { view: 'talk', stage: { place: 'kotha', stretch: 1, away: ['near'], poses: { apa: 'explain' } } } },
        { text: 'কাউন্সেলর মন দিয়ে শোনেন, গুছিয়ে দেখতে সাহায্য করেন।', ev: ['ranzcp-whos-who', 'nhs-talking-types'], cue: { view: 'apa', stage: { stretch: 0.6, poses: { apa: 'hear' } } } },
        { text: 'কী প্রশিক্ষণ নিয়েছেন, জিজ্ঞেস করতে লজ্জা নেই।', ev: ['ranzcp-whos-who'], cue: { view: 'wide' } },
        { text: 'কার কাছে যাবেন, না বুঝলে সাধারণ ডাক্তার দিয়েই শুরু করুন।', ev: ['ranzcp-whos-who'], cue: { view: 'talk', stage: { place: 'chamber' } } },
      ],
      interaction: {
        type: 'recognise', prompt: 'এখন কোনটা আপনার কাছাকাছি?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'শরীরেও কষ্ট', cue: { view: 'talk', stage: { glow: ['pressure'] } }, reply: 'আগে সাধারণ ডাক্তার। শরীরের কারণ আছে কি না, দেখে নেওয়া দরকার।', evidence: ['nimh-psychotherapies', 'ranzcp-whos-who'] },
          { text: 'কথা বলতে চাই', cue: { view: 'talk', stage: { place: 'kotha', stretch: 0.6, glow: [], away: ['near'] } }, reply: 'কাউন্সেলর বা সাইকোলজিস্ট দিয়ে শুরু করতে পারেন।', evidence: ['nhs-talking-types'] },
          { text: 'রোজকার কাজই আটকে গেছে', cue: { view: 'doctor', stage: { place: 'chamber', glow: [] } }, reply: 'সাইকিয়াট্রিস্ট দেখান। কথা বলে চিকিৎসাও সঙ্গে চলতে পারে।', evidence: ['rcpsych-psychiatrist', 'rcpsych-antidepressants'] },
          { text: 'কিছুই বুঝছি না', cue: { view: 'talk', stage: { place: 'chamber', glow: [] } }, reply: 'সেটাই গিয়ে বলুন। বুঝে নেওয়াটা তাঁদের কাজ।', evidence: ['ranzcp-whos-who'] },
        ],
      },
    },
    {
      id: 'fv-room', title: 'দরজাটা বন্ধ', beat: 'body', lens: 'inside', setting: 'urban',
      state: start('kotha', 'wide', { stretch: 1, away: ['near'], glow: ['door'], poses: { hero: 'wipe' } }, { physiology: rising }),
      segments: [
        { text: 'দরজা বন্ধ হলো।', ev: [], cue: { view: 'talk' } },
        { id: 'fv-room-1b', text: 'রাফির হাত ঘামছে।', ev: sourcesOf('nerve-rush'), cue: moment('nerve-rush', { stage: { glow: [] } }) },
        { text: 'কোথা থেকে শুরু করবেন, আপনিই বলুন।', ev: [], ...apa, cue: leave('apa', { poses: { apa: 'explain' } }, { body: 'alert' }) },
        { text: 'সব বলতে হবে?', ev: [], ...inner, cue: { view: 'face', stage: { poses: { apa: 'hear' } } } },
        { text: 'না। তৈরি না থাকলে কোনো কথা বলতে হয় না।', ev: ['mind-in-therapy'], cue: { view: 'talk', physiology: low, ease: 8, stage: { poses: { apa: 'explain' } } } },
        { text: 'প্রথম দিনটা চেনা হওয়ার। আপনিও প্রশ্ন করতে পারেন।', ev: ['mind-in-therapy'], cue: { view: 'wide', stage: { stretch: 0.85, poses: { hero: 'explain', apa: 'hear' } } } },
        { text: 'চুপ করে থাকলেও কেউ রাগ করেন না।', ev: [], cue: { view: 'hands', stage: { poses: { hero: 'ground' } } } },
      ],
      note: 'টেবিলের জট পাকানো সুতা একটা উপমা। আসল ঘরে এমন সুতা থাকে না।',
    },
    {
      id: 'fv-asked', title: 'কী জিজ্ঞেস করেন', beat: 'clear-thinking', lens: 'inside', setting: 'urban',
      state: start('kotha', 'talk', { stretch: 0.85, away: ['near'], poses: { apa: 'explain' } }, { physiology: low }),
      segments: [
        { text: 'কষ্টটা কী, আর কবে থেকে?', ev: ['ranzcp-first-visit'], ...apa, cue: { view: 'apa' } },
        { text: 'তখন মাথায় কী আসে?', ev: ['rcpsych-psychiatrist'], ...apa, cue: moment('a-thought', { labels: [] }) },
        { id: 'fv-asked-2b', text: 'মনটা কেমন হয়?', ev: ['rcpsych-psychiatrist'], ...apa, cue: leave('talk', { stretch: 0.8, poses: { hero: 'explain', apa: 'hear' } }, { body: 'low' }) },
        { text: 'শরীর কেমন? ঘুম, খাওয়া?', ev: ['rcpsych-psychiatrist', 'ranzcp-first-visit'], ...apa, cue: moment('low-energy', { stage: { poses: { hero: 'sit' } } }) },
        { text: 'বাড়ি, পড়া, কাজ, মানুষের সঙ্গে সম্পর্ক?', ev: ['ranzcp-first-visit'], ...apa, cue: leave('table', { stretch: 0.6, glow: ['shuta-kaj'] }, { body: 'low' }) },
        { text: 'এগুলো দোষ খোঁজা নয়। জটের মাথাটা খোঁজা।', ev: [], cue: { view: 'face', physiology: calm, ease: 8, stage: { glow: [], stretch: 0.5, poses: { hero: 'sit', apa: 'hear' } } } },
        { text: 'কথা শেষে মন একটু ভারীও লাগতে পারে। বাড়ি ফেরার সময়টা হাতে রাখুন।', ev: ['mind-in-therapy'], cue: { view: 'wide' } },
      ],
    },
    {
      id: 'fv-private', title: 'কথাটা কোথায় যায়', beat: 'belief', lens: 'inside', setting: 'urban',
      state: start('kotha', 'pair', { stretch: 0.6, poses: { hero: 'toRight', near: 'toLeft' } }),
      segments: [
        { text: 'খালা, উনি কি তোমাকে সব বলে দেবেন?', ev: [], voice: 'other', who: 'hero' },
        { text: 'আপনার কথা গোপন থাকার কথা। রোগীর কাগজ অনুমতি ছাড়া প্রকাশ করা আইনে মানা।', ev: ['mind-in-therapy', 'bd-mha-2018'], cue: { view: 'door', stage: { glow: ['door'] } } },
        { text: 'ব্যতিক্রমও আছে। যেমন, কারও প্রাণের বড় বিপদ হলে।', ev: ['mind-in-therapy'], cue: { view: 'apa', stage: { glow: [] } } },
        { text: 'ছোটদের বেলায় মা-বাবা বা অভিভাবকের সম্মতি লাগে।', ev: ['bd-mha-2018'], cue: { view: 'pair' } },
        { text: 'তাই শুরুতেই জিজ্ঞেস করুন: আমার কথা কে কে জানবে?', ev: ['nimh-psychotherapies', 'mind-in-therapy'], cue: { view: 'talk', stage: { poses: { hero: 'tellLeft', apa: 'hear' } } } },
      ],
    },
    {
      id: 'fv-doctor', title: 'ডাক্তারের টেবিলে', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'দেশে মানুষের তুলনায় এই ডাক্তার খুব কম। সময় কম পেতে পারেন।', ev: ['bd-services-2021'] },
        { text: 'তাই পুরোনো কাগজ আর এখনকার ওষুধের তালিকা সঙ্গে নিন।', ev: ['ranzcp-first-visit'], cue: { view: 'talk', stage: { glow: ['paper'] } } },
        { text: 'রক্তচাপ মাপা বা রক্তের পরীক্ষাও হতে পারে।', ev: ['ranzcp-first-visit'], cue: { stage: { glow: ['pressure'] } } },
        { text: 'আজই রোগের নাম না-ও বলতে পারি। আবার আসতে হতে পারে।', ev: ['ranzcp-first-visit'], ...doctor, cue: { view: 'doctor', stage: { glow: [] } } },
        { text: 'এরপর কী হবে, সেটা দুজনে মিলে ঠিক করা হয়।', ev: ['ranzcp-first-visit'], cue: { view: 'talk' } },
        { text: 'ওষুধ দিলে জেনে নিন: কত দিন, কী অসুবিধা হতে পারে, কীভাবে বন্ধ হবে।', ev: ['mind-before-medicine'], cue: { view: 'face' } },
      ],
      interaction: {
        type: 'say', prompt: 'হাতে দুই মিনিট। শুরুতে কী বলবেন?',
        options: [
          { text: 'তিন মাস ঘুম নেই, পড়তে পারছি না।', fits: true, cue: { view: 'talk', stage: { poses: { hero: 'explain', doctor: 'listen' } } }, reply: 'কী কষ্ট, কবে থেকে, কী আটকে গেছে। এই তিনটাতেই অনেকটা বলা হয়।', evidence: ['ranzcp-first-visit', 'rcpsych-psychiatrist'] },
          { text: 'তেমন কিছু না, এমনিই এসেছি।', fits: false, cue: { view: 'face', stage: { poses: { hero: 'ground' } } }, reply: 'লজ্জায় এমন বলে ফেলি আমরা। আগে কাগজে লিখে নিলে সহজ হয়।', evidence: ['ranzcp-first-visit'] },
          { text: 'এই ওষুধগুলো খাই, এগুলো কাগজ।', fits: true, cue: { view: 'talk', stage: { glow: ['paper'], poses: { hero: 'offerRight' } } }, reply: 'ঠিক। অন্য ওষুধের কথা জানা ডাক্তারের জন্য জরুরি।', evidence: ['mind-before-medicine', 'ranzcp-first-visit'] },
        ],
      },
    },
    {
      id: 'fv-child', title: 'ছোটদের ঘর', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('khela', 'wide', { poses: { hero: 'play', near: 'sit' } }),
      segments: [
        { text: 'মিম কিছু বলল না। একটা ঘর আঁকল।', ev: [], cue: { view: 'table', stage: { glow: ['chobi'] } } },
        { text: 'এই ঘরে কে কে থাকে?', ev: [], ...apa, cue: { view: 'apa', stage: { glow: [], poses: { apa: 'explain' } } } },
        { text: 'শিশুর চিকিৎসায় মা-বাবাও সঙ্গে থাকেন, শেখেন।', ev: ['nimh-children', 'who-mhgap-child'], cue: { view: 'pair' } },
        { text: 'কয়েক সপ্তাহ ধরে স্কুল, ঘর বা বন্ধুত্বে বাধা পড়লে শিশুকে দেখান।', ev: ['nimh-children'], cue: { view: 'wide' } },
        { text: 'নিজের বা কারও ক্ষতির কথা বললে সেদিনই।', ev: ['nimh-children'], cue: { view: 'talk', stage: { poses: { apa: 'hear' } } } },
      ],
    },
    {
      id: 'fv-where', title: 'কোথায় যাবেন', beat: 'prepare', lens: 'outside', setting: 'any',
      state: start('chamber', 'door', { glow: ['door'] }),
      segments: [
        { text: 'ঢাকার শেরেবাংলা নগরে আছে জাতীয় মানসিক স্বাস্থ্য ইনস্টিটিউট।', ev: ['nimh-contact'] },
        { text: 'বহির্বিভাগ সকাল আটটা থেকে দুপুর আড়াইটা। শুক্রবার আর সরকারি ছুটিতে বন্ধ।', ev: ['nimh-outdoor'], cue: { view: 'wide', stage: { glow: [] } } },
        { text: 'তাদের পাতায় টিকিট দশ টাকা লেখা। বদলাতে পারে, আগে জেনে নিন।', ev: ['nimh-outdoor'], cue: { view: 'pair' } },
        { text: 'শহর থেকে দূরে থাকলে কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন।', ev: ['ranzcp-whos-who', 'bd-services-2021'], cue: { view: 'wide', stage: { place: 'aal' } } },
        { text: 'ফোনেও ডাক্তারের পরামর্শ মেলে। নম্বর আছে সাহায্যের পাতায়।', ev: ['bd-16263'], cue: { view: 'side' } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'face', overlay: 'alone' } },
      ],
    },
    {
      id: 'fv-close', title: 'ফেরার পথে', beat: 'hope', lens: 'inside', setting: 'rural',
      state: start('stall', 'pair', { poses: { hero: 'sit', near: 'toRight' } }),
      segments: [
        { text: 'কেমন লাগল?', ev: [], ...aunt, cue: { view: 'from' } },
        { text: 'জট খোলেনি। তবে মাথাটা খুঁজে পেয়েছি।', ev: [], voice: 'other', who: 'hero', cue: { view: 'face', stage: { poses: { hero: 'toLeft' } } } },
        { text: 'মানুষটার সঙ্গে না মিললে বদলানো যায়। তাতে দোষ নেই।', ev: ['mind-in-therapy'], cue: { view: 'pair' } },
        { text: 'মানসিক কষ্টের কার্যকর চিকিৎসা আছে। প্রথম ধাপটা একটা কথা।', ev: ['who-mental-disorders'], cue: { view: 'wide' } },
      ],
    },
  ],
  casting: { stall: { hero: 'rafi', near: 'khala', beside: null }, chamber: { hero: 'rafi', near: 'khala' }, aal: { hero: 'rafi', near: 'khala' } },
  keyTerms: [
    { term: 'সাইকিয়াট্রিস্ট', en: 'Psychiatrist', meaning: 'মানসিক রোগের ডাক্তার। শরীরও দেখেন, দরকার হলে ওষুধ দেন।', evidence: ['rcpsych-psychiatrist', 'ranzcp-whos-who'] },
    { term: 'কাউন্সেলিং', en: 'Counselling', meaning: 'প্রশিক্ষণ পাওয়া একজনের সঙ্গে গুছিয়ে কথা বলা, নিজের পথ খুঁজতে।', evidence: ['nhs-talking-types'] },
  ],
  checks: [
    { id: 'q1', question: 'প্রথম দিনেই কি সব কথা বলতে হয়?', options: ['হ্যাঁ, না হলে লাভ নেই', 'না, যতটা তৈরি ততটাই', 'শুধু লিখে দিতে হয়'], answer: 1, explain: 'তৈরি না থাকলে কোনো কথা বলতে হয় না।', scene: 'fv-room', evidence: ['mind-in-therapy'] },
    { id: 'q2', question: 'ডাক্তারের কাছে সঙ্গে কী নেবেন?', options: ['কিছুই না', 'পুরোনো কাগজ আর ওষুধের তালিকা', 'শুধু টাকা'], answer: 1, explain: 'কাগজ আর তালিকা থাকলে অল্প সময়েও কাজ হয়।', scene: 'fv-doctor', evidence: ['ranzcp-first-visit'] },
  ],
  summary: [
    { text: 'না বুঝলে সাধারণ ডাক্তার দিয়ে শুরু।', still: 'fv-who-5' },
    { text: 'তৈরি না থাকলে সব বলতে হয় না।', still: 'fv-room-4' },
    { text: 'আমার কথা কে জানবে? শুরুতেই জিজ্ঞেস করুন।', still: 'fv-private-2' },
    { text: 'কাগজ আর ওষুধের তালিকা সঙ্গে নিন।', still: 'fv-doctor-2' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'কোনো ওষুধের নাম বা মাত্রা নেই। শুরু, বদল বা বন্ধের পরামর্শও নেই।',
    'গোপনীয়তার কথায় ব্যতিক্রম বলা হয়েছে। আইনের কথাটুকু একজন আইনজীবীর দেখা দরকার।',
    'সময় ও টিকিটের দাম সরকারি পাতা থেকে ২০২৬-১২-২৩ তারিখে দেখা, পাতাটি পুরোনো। প্রকাশের আগে ফোনে মিলিয়ে নিতে হবে।',
    'জট পাকানো সুতা উপমা, আর সেটা পর্দায় লেখা থাকে।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-24', note: 'ছবি পালিশ: হাত ঘামা বাইরে আর ভেতরে, প্রশ্নের দৃশ্যে মানুষ ও শরীর, শিশুর ঘরের ফ্রেম। দুটো লাইন ভাগ হয়েছে, নতুন তথ্য নেই। বিশেষজ্ঞ দেখেননি।' }],
};
