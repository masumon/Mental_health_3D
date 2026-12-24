// Authoring source: what mockery does, and what a friend, a teacher, a family, an imam, a doctor and a neighbourhood can each do instead.
// People and lines are composed examples. Harmful "cures" are named in a few words and never shown. Prayer and treatment stand side by side.
import { calm, inner, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const low = { heartRate: 80, breathRate: 15, breathDepth: 0.4, tension: 0.25 };
const near = { voice: 'companion', who: 'near' };
const by = { voice: 'other', who: 'by' };
const teacher = { voice: 'other', who: 'apa' };
const doctor = { voice: 'other', who: 'doctor' };

export default {
  schemaVersion: '1.1.0',
  id: 'who-helps',
  version: '0.2.0',
  title: 'কে কী করতে পারেন',
  subtitle: 'বন্ধু, শিক্ষক, পরিবার, ইমাম, ডাক্তার, পাড়া',
  audience: 'যাঁর কাছের কেউ কষ্টে আছেন',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'হাসি-ঠাট্টা আর ক্ষতিকর "চিকিৎসা"র কথা আছে, দেখানো হয়নি।',
  objectives: ['ঠাট্টা কী ক্ষতি করে', 'কার কী কাজ', 'কোন "চিকিৎসা" আসলে ক্ষতি'],
  disclaimer: 'সরল করা শেখার দৃশ্য। এটি কারও রোগ নির্ণয় করে না, চিকিৎসার বদলি নয়।',
  scenes: [
    {
      id: 'wh-onset', title: 'চায়ের দোকানে হাসি', beat: 'onset', lens: 'inside', setting: 'urban',
      state: start('tong', 'wide', { poses: { hero: 'tired' } }, { physiology: low }),
      segments: [
        { text: 'শুনলাম মাথার ডাক্তার দেখাস?', ev: [], ...near, cue: { view: 'from' } },
        { text: 'সবাই হাসল।', ev: [], cue: { view: 'trio', stage: { mood: 0.3, poses: { hero: 'ashamed', near: 'shrug' } } } },
        { text: 'আর কোনো দিন কাউকে বলব না।', ev: [], ...inner, cue: { view: 'face', physiology: rising, ease: 5, stage: { poses: { hero: 'low' } } } },
        { text: 'একটা ঠাট্টা। আর ডাক্তারের কাছে যাওয়াটা থেমে গেল।', ev: ['who-simh-bd-2020', 'bd-services-2021'], cue: { view: 'wide' } },
      ],
    },
    {
      id: 'wh-weight', title: 'ঠাট্টার ভার', beat: 'body', lens: 'inside', setting: 'urban',
      state: start('tong', 'pair', { mood: 0.35, poses: { hero: 'low' } }, { physiology: rising }),
      segments: [
        { text: 'অনেকের কাছে অসুখের চেয়ে অপমানটাই ভারী।', ev: ['lancet-stigma-2022', ...sourcesOf('alarm-brain')], cue: moment('alarm-brain') },
        { text: 'মানুষ তখন লুকায়। কাজ আর সাহায্য, দুটোই দূরে সরে।', ev: ['lancet-stigma-2022'], cue: leave('land', { mood: 0.3 }, { body: 'alert' }) },
        { text: 'দেশে চিকিৎসা যাঁদের দরকার, তাঁদের বেশির ভাগই পান না। লজ্জা একটা বড় বাধা।', ev: ['who-simh-bd-2020'], cue: { view: 'pair', stage: { poses: { hero: 'low', near: 'sit' } } } },
      ],
      interaction: {
        type: 'say', prompt: 'তানভীরের জায়গায় আপনি হলে কী বলতেন?',
        options: [
          { text: 'শুনলাম ডাক্তার দেখাচ্ছিস। ভালো করেছিস।', fits: true, cue: { view: 'pair', stage: { mood: 0, thoughts: [], poses: { hero: 'tellLeft', near: 'toRight' } } }, reply: 'এক লাইনেই দরজাটা খোলা থাকল।', evidence: ['nhs-helping-others'] },
          { text: 'আরে, এসব কিছু না। মন শক্ত কর।', fits: false, cue: { view: 'face', stage: { poses: { hero: 'ground' } } }, reply: 'ইচ্ছা দিয়ে অসুখ সরে না। কথাটা শুনে মানুষ চুপ হয়ে যায়।', evidence: ['lancet-stigma-2022', 'who-mental-disorders'] },
          { text: 'কিছু না বলে চা এগিয়ে দেওয়া', fits: true, cue: { view: 'from', stage: { mood: 0.1, poses: { near: 'offerRight' } } }, reply: 'কথা না পেলে পাশে থাকাও চলে।', evidence: ['nhs-helping-others'] },
        ],
      },
    },
    {
      id: 'wh-friend', title: 'বন্ধু', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('campus', 'group', { stretch: 0.6, away: ['beside', 'friend'], poses: { hero: 'absent' } }, { physiology: low }),
      segments: [
        { text: 'কয়েক দিন চুপচাপ। বন্ধু খেয়াল করল।', ev: ['nhs-helping-others'] },
        { text: 'ঠিক আছিস? সত্যি জানতে চাইছি।', ev: ['nhs-helping-others'], ...near, cue: { view: 'glass' } },
        { text: 'উপদেশ নয়। আগে শোনা।', ev: ['nhs-helping-others'], cue: { view: 'pair', stage: { stretch: 0.3 } } },
        { text: 'চল, ক্লাসের নোটটা একসঙ্গে করি। চাইলে ডাক্তারের কাছেও যাব।', ev: ['nhs-helping-others'], ...near, cue: { view: 'face', physiology: calm, ease: 8, stage: { stretch: 0.1, poses: { hero: 'around' } } } },
      ],
      note: 'কাচের দেয়াল একা লাগার ছবি।',
    },
    {
      id: 'wh-teacher', title: 'শিক্ষক', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('kotha', 'talk', { stretch: 0.4, away: ['near'], poses: { hero: 'ground' } }, { physiology: low }),
      segments: [
        { text: 'ফল খারাপ বলে ডাকিনি। তুমি কেমন আছ?', ev: [], ...teacher, cue: { view: 'apa' } },
        { text: 'সবার সামনে নয়, একা জিজ্ঞেস করা।', ev: ['youngminds-school'], cue: { view: 'wide' } },
        { text: 'কম ক্লাস, একটু বেশি বিরতি। ধীরে ফিরলেও চলে।', ev: ['youngminds-school', 'evelina-school'], cue: { view: 'talk', stage: { stretch: 0.2 } } },
        { text: 'যা বলতে চাও না, বলতে হবে না।', ev: ['youngminds-school'], ...teacher, cue: { view: 'face', physiology: calm, ease: 8, stage: { stretch: 0, poses: { hero: 'hear' } } } },
      ],
      note: 'টেবিলের সুতা মনের জট বোঝানোর ছবি।',
    },
    {
      id: 'wh-family', title: 'পরিবার', beat: 'companion', lens: 'outside', setting: 'rural',
      state: start('uthan', 'three', { poses: { hero: 'tired' } }, { physiology: low }),
      segments: [
        { text: 'পরিবার ডাক্তার নয়। তবু পরিবারের কাজটা অনেক বড়।', ev: ['nice-qs80-family'] },
        { text: 'মা, রান্নাটা আজ আমি দেখি।', ev: ['nhs-helping-others'], ...near, cue: { view: 'near' } },
        { text: 'ছোট কাজে হাত, নিয়মিত খাবার, সঙ্গে হাসপাতালে যাওয়া।', ev: ['nhs-helping-others'], cue: { view: 'pair', stage: { poses: { hero: 'toLeft', near: 'offerRight' } } } },
        { text: 'দোষ খোঁজা নয়। জোর করাও নয়।', ev: ['nhs-helping-others'], cue: { view: 'face' } },
        { text: 'পরিবার সঙ্গে থাকলে আবার অসুস্থ হওয়া কমতে পারে।', ev: ['nice-qs80-family', 'pharoah-2010-family'], cue: { view: 'three', physiology: calm, ease: 8 } },
      ],
    },
    {
      id: 'wh-imam', title: 'ইমাম সাহেব', beat: 'belief', lens: 'outside', setting: 'rural',
      state: start('uthan', 'yard', { poses: { hero: 'tired' } }, { physiology: low }),
      segments: [
        { text: 'হুজুর, একটু দোয়া করে দেন।', ev: [], ...near, cue: { view: 'near' } },
        { text: 'দোয়া করি। সঙ্গে ডাক্তারও দেখাও। চিকিৎসা নেওয়ায় বাধা নেই।', ev: ['iocdf-islam', 'imams-bd-2025'], ...by, cue: { view: 'by' } },
        { text: 'দেশের ৩৫৮ জন ইমামকে জিজ্ঞেস করা হয়েছিল। বেশির ভাগই বলেছেন, এটা একটা রোগ।', ev: ['imams-bd-2025'], cue: { view: 'three' } },
        { text: 'কেউ নিজের ক্ষতির কথা বললে পেশাদার মানুষের কাছে নিতে হবে, এটাও তাঁরা বলেছেন।', ev: ['imams-bd-2025'], cue: { view: 'by', overlay: 'alone' } },
        { text: 'মন্দির, গির্জা বা বিহার, সবখানেই কথাটা এক।', ev: [], cue: { view: 'yard' } },
      ],
    },
    {
      id: 'wh-harm', title: 'যা চিকিৎসা নয়', beat: 'belief', lens: 'outside', setting: 'rural',
      state: start('uthan', 'pair', { mood: 0.2, away: ['by'], poses: { hero: 'low', near: 'toRight' } }, { physiology: low }),
      segments: [
        { text: 'ভালো চেয়েও ক্ষতি হতে পারে।', ev: ['hrw-chains-2020'] },
        { text: 'বেঁধে রাখলে শরীর শুকায়, সংক্রমণ হয়, মনে নতুন আঘাত জমে।', ev: ['hrw-chains-2020'], cue: { view: 'sky' } },
        { text: 'মার, শিকল, না খাইয়ে রাখা। এগুলো চিকিৎসা নয়, নির্যাতন।', ev: ['hrw-chains-2020', 'bd-mha-2018'], cue: { view: 'face', stage: { mood: 0.3 } } },
        { text: 'পরিবার এমন করে অনেক সময় লজ্জায়, আর কাছে সেবা না পেয়ে। পথ আছে, সাহায্য নিন।', ev: ['hrw-chains-2020', 'who-simh-bd-2020'], cue: { view: 'three', physiology: calm, ease: 8, stage: { mood: 0, poses: { hero: 'toLeft', near: 'offerRight' } } } },
      ],
      interaction: {
        type: 'recognise', prompt: 'কোন কথাটা শুনেছেন?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'বিয়ে দিলে সব সেরে যায়', cue: { view: 'pair' }, reply: 'না। বিয়ে চিকিৎসা নয়, চাপে কষ্ট বাড়তেও পারে। আগে চিকিৎসা।', evidence: ['sharma-2013'] },
          { text: 'বেঁধে রাখলে শান্ত হবে', cue: { view: 'face' }, reply: 'এতে শরীর আর মন, দুটোরই ক্ষতি। বিপদ হলে হাসপাতাল।', evidence: ['hrw-chains-2020'] },
          { text: 'নেশা ছাড়াতে যেকোনো কেন্দ্রে দিলেই হয়', cue: { view: 'yard' }, reply: 'আগে জিজ্ঞেস করুন লাইসেন্স আছে কি না। সরকারি কেন্দ্রও আছে।', evidence: ['dnc-centres'] },
          { text: 'ওষুধ খেলে আর ছাড়া যায় না', cue: { view: 'near' }, reply: 'কতদিন লাগবে, ডাক্তারকে জিজ্ঞেস করুন। নিজে শুরু বা বন্ধ নয়।', evidence: ['nhs-antidepressant-stop'] },
        ],
      },
    },
    {
      id: 'wh-doctor', title: 'ডাক্তার', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'talk', {}, { physiology: low }),
      segments: [
        { text: 'আগে শরীরটা দেখি। তারপর মনের কথা।', ev: ['nhs-low-mood'], ...doctor, cue: { view: 'doctor' } },
        { text: 'আপনার কথা গোপন থাকার কথা। কে কে জানবে, শুরুতেই জিজ্ঞেস করুন।', ev: ['mind-in-therapy', 'nimh-psychotherapies'], cue: { view: 'talk' } },
        { text: 'ভালো ডাক্তার বকেন না। প্রশ্ন করলে উত্তর দেন।', ev: ['bd-mha-2018'], cue: { view: 'pair' } },
        { text: 'মন না মিললে অন্য কারও কাছে যাওয়া যায়।', ev: ['mind-in-therapy'], cue: { view: 'door' } },
      ],
    },
    {
      id: 'wh-carer', title: 'যিনি যত্ন নেন', beat: 'aftermath', lens: 'inside', setting: 'rural',
      state: start('pukur', 'face', { stretch: 0.7, away: ['by'], poses: { hero: 'tired' } }, { physiology: rising }),
      segments: [
        { text: 'মাকে দেখি। ছেলেকে দেখি।', ev: [], ...inner, cue: { view: 'face' } },
        { id: 'wh-carer-1b', text: 'আমাকে কে দেখে?', ev: sourcesOf('low-energy'), ...inner, cue: moment('low-energy') },
        { text: 'যিনি যত্ন নেন, তাঁরও বিরতি আর ডাক্তার দরকার।', ev: ['mind-carers'], cue: leave('wide', {}, { body: 'low' }) },
        { text: 'আজ বিকেলটা আমি থাকি। তুই একটু ঘুমা।', ev: ['mind-carers'], ...near, cue: { view: 'pair', physiology: low, ease: 8, stage: { stretch: 0.4, poses: { hero: 'toLeft', near: 'offerRight' } } } },
        { text: 'এটা স্বার্থপরতা নয়। নিজেকে দেখলে অন্যকেও দেখা যায়।', ev: ['mind-carers'], cue: { view: 'face', physiology: calm, ease: 8, stage: { stretch: 0.2, poses: { hero: 'sit' } } } },
      ],
      note: 'পুকুরের পানি একটা উপমা।',
    },
    {
      id: 'wh-society', title: 'আবার চায়ের দোকান', beat: 'clear-thinking', lens: 'outside', setting: 'urban',
      state: start('tong', 'trio', { poses: { hero: 'tellLeft' } }, { physiology: low }),
      segments: [
        { text: 'ছয় মাস আগে আমিও ডাক্তার দেখিয়েছি।', ev: [], voice: 'other', who: 'hero', cue: { view: 'face' } },
        { text: 'এবার কেউ হাসল না।', ev: [], cue: { view: 'trio' } },
        { text: 'যিনি কষ্টটা পার করছেন, তাঁর সঙ্গে মেশাই লজ্জা কমানোর সবচেয়ে ভালো পথ।', ev: ['lancet-stigma-2022'], cue: { view: 'wide' } },
        { text: 'মাফ করিস। সেদিন না বুঝে বলেছি।', ev: [], ...near, cue: { view: 'from', physiology: calm, ease: 8, stage: { poses: { near: 'toRight' } } } },
      ],
    },
    {
      id: 'wh-close', title: 'সবাই মিলে', beat: 'hope', lens: 'outside', setting: 'urban',
      state: start('tong', 'pair', { poses: { hero: 'tellLeft' } }),
      segments: [
        { text: 'একা কেউ সব পারে না।', ev: ['nhs-helping-others'] },
        { text: 'একজন শোনে, একজন সঙ্গে যায়, একজন চিকিৎসা দেয়।', ev: ['nhs-helping-others'], cue: { view: 'trio' } },
        { text: 'আজ কার খোঁজ নেবেন?', ev: [], cue: { view: 'land' } },
      ],
    },
  ],
  casting: { chamber: { hero: 'rahima', near: 'shiuli' }, uthan: { by: 'chacha' }, tong: { seller: 'karim' } },
  keyTerms: [
    { term: 'অপবাদ', en: 'Stigma', meaning: 'অসুখের জন্য মানুষকে ছোট করা বা দূরে ঠেলা।', evidence: ['lancet-stigma-2022'] },
    { term: 'যত্নকারী', en: 'Carer', meaning: 'যিনি ঘরে অসুস্থ মানুষের দেখাশোনা করেন।', evidence: ['mind-carers'] },
  ],
  checks: [
    { id: 'q1', question: 'বন্ধু চুপচাপ। প্রথম কাজ?', options: ['উপদেশ দেওয়া', 'শোনা', 'সবাইকে জানানো'], answer: 1, explain: 'আগে শোনা, তারপর একসঙ্গে পরের ধাপ।', scene: 'wh-friend', evidence: ['nhs-helping-others'] },
    { id: 'q2', question: 'দোয়া আর ডাক্তার?', options: ['যেকোনো একটা', 'দুটোই পাশাপাশি', 'কোনোটাই নয়'], answer: 1, explain: 'ধর্ম পালন আর চিকিৎসা একসঙ্গে চলে।', scene: 'wh-imam', evidence: ['iocdf-islam', 'imams-bd-2025'] },
  ],
  summary: [
    { text: 'ঠাট্টা চিকিৎসার পথ আটকায়।', still: 'wh-onset-4' },
    { text: 'আগে শোনা, পরে উপদেশ।', still: 'wh-friend-3' },
    { text: 'দোয়া আর চিকিৎসা পাশাপাশি।', still: 'wh-imam-3' },
    { text: 'বাঁধা, মারা, বিয়ে দেওয়া চিকিৎসা নয়।', still: 'wh-harm-3' },
    { text: 'যিনি যত্ন নেন, তাঁরও যত্ন লাগে।', still: 'wh-carer-3' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'বাঁধা, মার বা নির্যাতন শুধু কথায় আছে, দেখানো হয়নি।',
    'কোনো ধর্ম বা ধর্মীয় মানুষকে ছোট করা হয়নি।',
    'ঠাট্টার দৃশ্যে কারও সম্পর্কে গালি ব্যবহার হয়নি।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-24', note: 'ছবি পালিশ: অপমানের চাপ বাইরে ও ভেতরে, যত্নকারীর ক্লান্তি, ক্ষতির দৃশ্যে পাশে মানুষ। একটা লাইন ভাগ হয়েছে, নতুন তথ্য নেই। বিশেষজ্ঞ দেখেননি।' }],
};
