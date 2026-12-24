// Authoring source: Farhana in the kitchen, and the library inside her head. The pictures carry the story and the voice explains.
// Script outline: research topic T31. People and lines are composed examples, and the app says so.
import { brain, calm, inner, into, start, rising } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const busy = { heartRate: 86, breathRate: 17, breathDepth: 0.45, tension: 0.35 };
const caller = { voice: 'other', who: 'door' };
const son = { voice: 'companion', who: 'near' };
const mother = { voice: 'other', who: 'ma' };
const doctor = { voice: 'other', who: 'doctor' };
const atDoor = { away: ['near', 'ma'] };
const withMa = { away: ['near', 'door'] };
const beside = { away: ['door', 'ma'] };

export default {
  schemaVersion: '1.1.0',
  id: 'memory',
  version: '0.5.0',
  title: 'ভুলে যাওয়া ও স্মৃতি',
  subtitle: 'ফারহানার রান্নাঘর',
  audience: 'যিনি আজকাল অনেক কিছু ভুলে যান, আর যাঁর ঘরে কেউ ভুলে যাচ্ছেন',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'এখানে ভুলে যাওয়া, আর বয়স্ক মানুষের স্মৃতির সমস্যার কথা আছে। ফারহানা, অয়ন আর দাদি বানানো চরিত্র।',
  objectives: ['তাড়া আর কম ঘুমে মনে করা কেন কঠিন হয়', 'মনে রাখার চারটা সহজ অভ্যাস', 'কোন ভুলে যাওয়ায় ডাক্তার, আর কোনটায় এখনই ৯৯৯'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'me-onset', title: 'এখানে কেন এলাম', beat: 'onset', lens: 'inside', setting: 'urban',
      state: start('ranna', 'wide', { ...atDoor, poses: { hero: 'standing' } }),
      segments: [
        { text: 'দুপুর। স্কুল থেকে ফিরেই ফারহানা রান্নাঘরে ঢুকলেন।', ev: [], cue: { ease: 4 } },
        { text: 'কুকারে সিটি।', ev: [], cue: { view: 'stove', stage: { glow: ['cooker'] } } },
        { text: 'ফোনে স্কুলের কল।', ev: [], cue: { view: 'phone', stage: { glow: ['phone'] } } },
        { text: 'মা, আমার চার্জারটা কোথায়?', ev: [], ...caller, cue: { view: 'door', stage: { glow: [] } } },
        { text: 'আমি এখানে কেন এসেছিলাম?', ev: ['nia-memory'], ...inner, cue: { view: 'face', physiology: busy, ease: 5, stage: { poses: { hero: 'wonder' }, thoughts: ['কেন এলাম?'], mood: 0.15 } } },
      ],
    },
    {
      id: 'me-body', title: 'চোখে ঘুম, ঘাড় শক্ত', beat: 'body', lens: 'inside', setting: 'urban',
      state: start('ranna', 'wide', { away: ['near', 'ma', 'door'], poses: { hero: 'footing' }, glow: ['khata'] }, { physiology: busy }),
      segments: [
        { text: 'কাল রাত একটা পর্যন্ত খাতা দেখেছেন।', ev: [], cue: { ease: 4 } },
        { text: 'চোখে ঘুম।', ev: [], cue: { view: 'face', stage: { glow: [], poses: { hero: 'footing' } } } },
        { id: 'me-body-2b', text: 'ঘাড় শক্ত হয়ে আছে।', ev: ['apa-stress', ...sourcesOf('muscles-tight')], cue: moment('muscles-tight') },
        { text: 'তাড়া এলে শরীর তৈরি হয়ে ওঠে। বুক একটু জোরে চলে।', ev: ['openstax-ans', ...sourcesOf('nerve-rush')], cue: moment('nerve-rush', { physiology: rising }) },
        { text: 'কিডনির ওপরের গ্রন্থি কর্টিসল ছাড়ে। কাজের শক্তি জোগাতে।', ev: ['openstax-adrenal', ...sourcesOf('cortisol')], cue: moment('cortisol') },
        { text: 'শরীর শত্রু নয়। শুধু অনেকক্ষণ ছুটছে।', ev: ['apa-stress'], cue: leave('face', { poses: { hero: 'wonder' } }, { body: 'easing' }) },
      ],
    },
    {
      id: 'me-library', title: 'বই সব আছে', beat: 'thoughts', lens: 'inside', setting: 'any',
      state: start('boighor', 'hall', { stretch: 0.45, mood: 0.1 }, { physiology: busy }),
      segments: [
        { text: 'মাথার ভেতরটা যেন একটা পাঠাগার।', ev: [], cue: { ease: 4 } },
        { text: 'বই সব আছে। কিন্তু আলো কাঁপছে।', ev: ['shields-2017'], cue: { view: 'wide', stage: { stretch: 0.7 } } },
        { text: 'প্রতিটা কাজ একটা করে চিরকুট। সব একসঙ্গে উড়ছে।', ev: ['greene-2021'], cue: { view: 'slips', physiology: rising, stage: { stretch: 1, mood: 0.2, poses: { hero: 'lost' }, thoughts: ['গ্যাস?', 'খাতা', 'ফোনটা!', 'চার্জার'] } } },
        { text: 'যে বইটা চাই, সেটা ওই দূরে জ্বলছে।', ev: ['shields-2017'], cue: { view: 'reach', stage: { thoughts: [], glow: ['book'] } } },
        { text: 'বইটা হারায়নি। হাতে আসছে না।', ev: ['shields-2017'], ...inner, cue: { view: 'face', stage: { glow: [], poses: { hero: 'wonder' } } } },
      ],
      note: 'পাঠাগার একটা উপমা। মাথার ভেতরে বই বা চিরকুট নেই।',
    },
    {
      id: 'me-brain', title: 'আগে মনোযোগ, পরে মনে রাখা', beat: 'clear-thinking', lens: 'inside', setting: 'any',
      state: start('boighor', 'drawers', { stretch: 0.6, glow: ['drawer'] }, { physiology: busy }),
      segments: [
        { text: 'কোন বই কোথায়, তা জানে এই ছোট দেরাজগুলো।', ev: ['ninds-brain'], cue: { ease: 4 } },
        { text: 'মস্তিষ্কে এমন একটা জায়গা আছে। নাম হিপোক্যাম্পাস।', ev: ['ninds-brain'], cue: { ...into('network', brain, { stretch: 0, glow: [] }), cut: 1, highlight: ['hippocampus'], labels: ['hippocampus'] } },
        { text: 'মন চার ভাগ হয়ে থাকলে নতুন কথা ভালো করে জমা হয় না।', ev: ['greene-2021', ...sourcesOf('a-thought')], cue: moment('a-thought') },
        { text: 'তাড়ার মুহূর্তে জানা কথাও মনে করা কঠিন হয়।', ev: ['shields-2017'], cue: moment('thinking-dims') },
        { text: 'মনের চাপ থেকে হওয়া ভুলে যাওয়া সাধারণত থাকে না। চাপ কমলে কমে আসে।', ev: ['nia-forgetfulness'], cue: leave('wide', { stretch: 0.15, poses: { hero: 'free' } }, { physiology: calm }) },
      ],
      note: 'ছবিটা সরল করা। মনে রাখায় মস্তিষ্কের আরও অনেক অংশ কাজ করে।',
    },
    {
      id: 'me-outside', title: 'তুমি কিছুই মনে রাখো না', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('ranna', 'three', { ...withMa, poses: { hero: 'standing' } }, { physiology: busy }),
      segments: [
        { text: 'বউমা, লবণ দাওনি। তুমি তো কিছুই মনে রাখো না।', ev: [], ...mother, cue: { view: 'ma' } },
        { text: 'সবাই ভুলটা দেখে।', ev: [], cue: { view: 'three' } },
        { text: 'মাথায় একসঙ্গে কটা কাজ ঘুরছে, তা কেউ দেখে না।', ev: ['greene-2021'], cue: { view: 'face', stage: { poses: { hero: 'lost' }, thoughts: ['লবণ', 'খাতা', 'ওষুধ', 'বিল'], mood: 0.2 } } },
        { text: 'আমার মাথাটা কি নষ্ট হয়ে যাচ্ছে?', ev: ['nhs-memory-loss'], ...inner, cue: { view: 'face', ease: 5, stage: { thoughts: ['মাথাটা কি নষ্ট?'], mood: 0.35, poses: { hero: 'footing' } } } },
      ],
      interaction: {
        type: 'recognise', prompt: 'আপনি বেশি কী ভুলে যান?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'ঘরে ঢুকে কেন এলাম', cue: { view: 'wide', stage: { poses: { hero: 'wonder' } } }, reply: 'মাঝেমধ্যে এমন হয়। এক মুহূর্ত থেমে, আগের জায়গাটা ভেবে দেখুন।', evidence: ['nia-memory'] },
          { text: 'চাবি বা চশমা কোথায়', cue: { view: 'list', stage: { glow: ['keys'] } }, reply: 'মাঝে মাঝে জিনিস হারানো স্বাভাবিক। একটা ঠিক জায়গা থাকলে খোঁজা কমে।', evidence: ['nia-memory', 'nia-memory-guide'] },
          { text: 'কারও বলা কথা', cue: { view: 'phone', stage: { glow: ['phone'] } }, reply: 'কথাটা হয়তো ঢোকেইনি, মন তখন অন্য কাজে। চাইলে আবার বলতে বলুন।', evidence: ['greene-2021'] },
          { text: 'চেনা রাস্তা, বা টাকার হিসাব', cue: { view: 'window', stage: { glow: ['window'] } }, reply: 'এটা একা সামলানোর নয়। কাউকে সঙ্গে নিয়ে ডাক্তার দেখান।', evidence: ['nia-memory', 'nia-memory-guide'] },
        ],
      },
    },
    {
      id: 'me-belief', title: 'দুটো কথাই অর্ধেক', beat: 'belief', lens: 'outside', setting: 'urban',
      state: start('ranna', 'ma', { ...withMa, poses: { hero: 'standing' } }),
      segments: [
        { text: 'অয়ন ভাত খেয়েছে?', ev: ['nia-memory'], ...mother, cue: { ease: 4 } },
        { text: 'খেয়েছে মা। দাদি প্রশ্নটা আজ চারবার করলেন।', ev: ['nia-memory', 'nhs-alzheimers-symptoms'], cue: { view: 'three' } },
        { text: 'বয়স হলে মানুষ ভোলে। দেখানোর কী আছে?', ev: [], ...mother, cue: { view: 'ma' } },
        { text: 'এই কথাটা অর্ধেক ঠিক। বারবার একই প্রশ্ন, চেনা পথ হারানো, এগুলো দেখাতে হয়।', ev: ['nia-memory', 'nhs-memory-loss'], cue: { view: 'three', stage: { glow: ['ma'] } } },
        { id: 'me-belief-4b', text: 'আগে তাঁর মত নিন। তারপর ভরসার পড়শি আর দোকানিকে বলুন, একা দেখলে যেন ফোন করেন।', ev: ['alz-walking'], cue: { view: 'wide' } },
        { text: 'আবার ভুলে যাওয়া মানেই বড় রোগ, সেটাও নয়।', ev: ['nhs-memory-loss'], cue: { view: 'face', stage: { glow: [], poses: { hero: 'wonder' } } } },
        { text: 'চাপ, কম ঘুম, দুশ্চিন্তা, মন খারাপেও মানুষ ভোলে।', ev: ['nhs-memory-loss'], cue: { view: 'wide', stage: { glow: ['khata'] } } },
      ],
    },
    {
      id: 'me-son', title: 'তালিকাটা আমি লিখি', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('bikel', 'wide', { ...beside, poses: { hero: 'standing', near: 'standing' } }),
      segments: [
        { text: 'সন্ধ্যায় অয়ন একটা কাগজ নিয়ে এল।', ev: [], cue: { ease: 4 } },
        { text: 'মা, তালিকাটা আমি লিখি। তুমি শুধু বলো।', ev: ['nia-memory-guide'], ...son, cue: { view: 'pair', stage: { poses: { hero: 'free' } } } },
        { text: 'মাথার চিরকুটগুলো একটা একটা করে দেয়ালে উঠল।', ev: ['nia-memory-guide'], cue: { view: 'list', stage: { glow: ['list'] } } },
        { text: 'চাবি এখন থেকে এই হুকে। আর কোথাও নয়।', ev: ['nia-memory-guide'], ...son, cue: { view: 'list', stage: { glow: ['keys'] } } },
        { text: 'কাজটা কমেনি। একা বওয়াটা কমেছে।', ev: [], cue: { view: 'pair', stage: { glow: [] }, physiology: calm, ease: 8 } },
      ],
      interaction: {
        type: 'say', prompt: 'দাদি একই কথা আবার জিজ্ঞেস করলে কী বলবেন?',
        options: [
          { text: 'এইমাত্র তো বললাম!', fits: false, cue: { view: 'three', stage: { away: ['door'], poses: { near: 'standing' } } }, reply: 'মনে করিয়ে দিলেও উত্তরটা মনে থাকে না। শুধু কষ্ট হয়।', evidence: ['alzheimers-society-say'] },
          { text: 'খেয়েছি দাদি। তুমি খেয়েছ?', fits: true, cue: { view: 'three', stage: { away: ['door'], poses: { near: 'free' } } }, reply: 'শান্ত গলায় আবার উত্তর। দাদি ইচ্ছে করে এমন করেন না।', evidence: ['alzheimers-society-say'] },
          { text: 'তোমার মাথা গেছে!', fits: false, cue: { view: 'three', stage: { away: ['door'], poses: { near: 'standing' } } }, reply: 'এতে মানুষটা কষ্ট পান। সমস্যাটা থেকেই যায়।', evidence: ['alzheimers-society-say'] },
          { text: 'চলো, একদিন ডাক্তারের কাছে যাই। আমিও যাব।', fits: true, cue: { view: 'three', stage: { away: ['door'], poses: { near: 'free' } } }, reply: 'ভালো। যিনি সঙ্গে থাকেন, তিনি ডাক্তারকে বলতে পারেন কী বদলেছে।', evidence: ['nhs-memory-loss'] },
        ],
      },
    },
    {
      id: 'me-steps', title: 'আলোগুলো স্থির করি', beat: 'steps', lens: 'inside', setting: 'any',
      state: start('boighor', 'wide', { stretch: 0.8, mood: 0.2 }, { physiology: busy }),
      segments: [
        { text: 'কেন এলাম মনে না পড়লে আগে একটু থামুন। একটা লম্বা শ্বাস ছাড়ুন।', ev: ['nhs-breathing', 'cntw-panic-2020'], cue: { ease: 4, physiology: calm, stage: { stretch: 0.6 } } },
        { text: 'ঘুম আগে। না ঘুমালে নতুন কথা মনে রাখা কঠিন হয়।', ev: ['newbury-2021'], cue: { view: 'hall', stage: { stretch: 0.45 } } },
        { text: 'নিজেকে গালি দেবেন না। তাতে চিরকুট আরও ওড়ে।', ev: ['shields-2017'], cue: { view: 'slips', stage: { stretch: 0.75 } } },
        { text: 'মাথার টনিক কেনার আগে ডাক্তারকে জিজ্ঞেস করুন। স্মৃতির রোগ ঠেকায়, এমন প্রমাণ নেই।', ev: ['nia-memory', 'nccih-dementia'], cue: { view: 'face', stage: { stretch: 0.6 } } },
      ],
      interaction: {
        type: 'touch', prompt: 'পাঠাগারটা শান্ত করি। চারটা জিনিস ছুঁয়ে দেখুন।',
        note: 'এটা শুধু অভ্যাসগুলো দেখানো। স্মৃতির পরীক্ষা নয়।',
        done: 'আলো স্থির। বইটা হাতের কাছে।',
        cue: { view: 'wide', stage: { poses: { hero: 'free' } } },
        from: { stretch: 1, mood: 0.3, pale: 0.4 },
        spots: [
          { mark: 'lamp', name: 'আলো', reply: 'ঘুম পুরো হলে আলো আর কাঁপে না।', evidence: ['newbury-2021'], cue: { view: 'wide' } },
          { mark: 'tray', name: 'চিরকুট', reply: 'কাজগুলো কাগজে লেখা হলো। মাথায় আর ওড়ে না।', evidence: ['nia-memory-guide'], cue: { view: 'wide' } },
          { mark: 'drawer', name: 'দেরাজ', reply: 'চাবি, চশমা, ফোন। প্রতিটার একটাই জায়গা।', evidence: ['nia-memory-guide'], cue: { view: 'wide' } },
          { mark: 'book', name: 'বই', reply: 'একবারে একটা কাজ। বইটা হাতে এল।', evidence: ['greene-2021'], cue: { view: 'wide' } },
        ],
      },
    },
    {
      id: 'me-doctor', title: 'দুজনেই গেলেন', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide', { poses: { hero: 'toLeft', near: 'sit' } }),
      segments: [
        { text: 'সঙ্গে এসে ভালো করেছেন। কী বদলেছে, কাছের মানুষই আগে দেখেন।', ev: ['nhs-memory-loss'], ...doctor, cue: { view: 'doctor' } },
        { text: 'থাইরয়েড, ভিটামিনের অভাব, কম ঘুম, কোনো কোনো ওষুধ থেকেও মানুষ ভোলে।', ev: ['nia-memory'], ...doctor, cue: { view: 'talk' } },
        { text: 'এমন কিছু কারণের চিকিৎসা আছে। তাই দেখিয়ে নেওয়া ভালো।', ev: ['nia-memory', 'nia-forgetfulness'], cue: { view: 'pair' } },
        { text: 'একই প্রশ্ন বারবার, চেনা পথ হারানো, রান্না বা টাকা সামলাতে না পারা, দেরি নয়।', ev: ['nia-memory', 'nia-memory-guide'], cue: { view: 'pair' } },
        { id: 'me-doctor-4b', text: 'আগে জানলে গুছিয়ে নেওয়ার সময় মেলে। অনেকেই পরে বলেছেন, আরও আগে জানলে ভালো হতো।', ev: ['alz-benefits'], cue: { view: 'face' } },
        { text: 'আপনার ভুলে যাওয়াও যদি বারবার হয়, দিনের কাজ আটকায়, আপনিও দেখান।', ev: ['nhs-memory-loss'], ...doctor, cue: { view: 'doctor' } },
        { id: 'me-doctor-5b', text: 'মানুষটা হঠাৎ এলোমেলো হয়ে গেলে সেটা বয়স নয়। সংক্রমণ বা কোনো ওষুধ থেকেও হতে পারে।', ev: ['nhs-confusion', 'nhs-wales-confusion'], ...doctor, cue: { view: 'talk' } },
        { text: 'হঠাৎ বিভ্রান্তি, মুখ বেঁকে যাওয়া বা কথা জড়িয়ে গেলে দেরি নয়। ৯৯৯ নম্বরে ফোন করুন।', ev: ['nhs-wales-confusion', 'nhs-stroke', 'bd-999'], cue: { overlay: 'emergency' } },
        { text: 'কাছের হাসপাতাল, মেডিসিন বা স্নায়ুরোগের ডাক্তার দিয়ে শুরু করুন।', ev: ['nhs-memory-loss'], cue: { view: 'door', stage: { glow: ['door'] } } },
      ],
    },
    {
      id: 'me-close', title: 'ও হ্যাঁ, চা', beat: 'hope', lens: 'inside', setting: 'urban',
      state: start('bikel', 'three', { away: ['door'], poses: { hero: 'free', near: 'free' } }),
      segments: [
        { text: 'দাদির পরীক্ষা চলছে। বাড়ির সবাই এখন জানে।', ev: ['nhs-memory-loss'], cue: { ease: 4 } },
        { text: 'অয়ন ভাত খেয়েছে?', ev: ['nia-memory'], ...mother, cue: { view: 'ma' } },
        { text: 'খেয়েছি দাদি।', ev: ['alzheimers-society-say'], ...son, cue: { view: 'three' } },
        { text: 'আমি এখানে কেন এসেছিলাম?', ev: ['nia-memory'], ...inner, cue: { view: 'face', stage: { poses: { hero: 'wonder' }, thoughts: ['কেন এলাম?'] } } },
        { text: 'একটু থামলেন। শ্বাস নিলেন। ও হ্যাঁ, চা।', ev: ['nhs-breathing'], cue: { view: 'face', physiology: calm, ease: 8, stage: { poses: { hero: 'free' }, thoughts: ['চা!'] } } },
        { text: 'ভুলে যাওয়া লজ্জার নয়। বলা যায়, দেখানোও যায়।', ev: ['nhs-memory-loss'], cue: { view: 'three', stage: { thoughts: [] } } },
      ],
    },
  ],
  casting: { chamber: { hero: 'jamila', near: 'dadi' } },
  keyTerms: [
    { term: 'মনোযোগ', en: 'Attention', meaning: 'কোনো কথা মনে জমা হওয়ার আগে যেটুকু মন সেখানে থাকতে হয়।', evidence: ['greene-2021'] },
    { term: 'হিপোক্যাম্পাস', en: 'Hippocampus', meaning: 'মস্তিষ্কের যে অংশ স্মৃতির সূচির মতো কাজ করে।', evidence: ['ninds-brain'] },
    { term: 'ডিমেনশিয়া', en: 'Dementia', meaning: 'এমন রোগ, যাতে স্মৃতি আর চিন্তার সমস্যা বাড়তে থাকে আর দিনের কাজ আটকায়। এটা শুধু বয়স নয়।', evidence: ['nhs-alzheimers-symptoms', 'nia-memory'] },
  ],
  checks: [
    { id: 'q1', question: 'কোন ভুলে যাওয়াটা ডাক্তারকে দেখানো দরকার?', options: ['একদিন চশমা খুঁজে না পাওয়া', 'চেনা রাস্তা হারিয়ে ফেলা', 'ঘরে ঢুকে একবার কারণ ভুলে যাওয়া'], answer: 1, explain: 'চেনা জায়গায় পথ হারানো বয়সের সাধারণ ভুল নয়।', scene: 'me-belief', evidence: ['nia-memory'] },
    { id: 'q2', question: 'কেউ একই প্রশ্ন বারবার করলে কী ভালো?', options: ['মনে করিয়ে দেওয়া যে বলা হয়েছে', 'শান্ত গলায় আবার উত্তর দেওয়া', 'উত্তর না দেওয়া'], answer: 1, explain: 'তিনি ইচ্ছে করে এমন করেন না।', scene: 'me-son', evidence: ['alzheimers-society-say'] },
  ],
  summary: [
    { text: 'বইটা হারায়নি, তাড়ায় হাতে আসছে না।', still: 'me-library-4' },
    { text: 'একবারে একটা কাজ, বাকিটা কাগজে।', still: 'me-son-3' },
    { text: 'ঘুম আগে। জিনিসের একটাই জায়গা।', still: 'me-son-4' },
    { text: 'একই প্রশ্ন বারবার হলে ডাক্তার দেখান।', still: 'me-doctor-1' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'দাদির রোগের নাম বলা হয়নি। কারও স্মৃতি এখানে মাপা হয় না।',
    'হঠাৎ বিভ্রান্তি, মুখ বেঁকে যাওয়া আর কথা জড়ানোকে চাপ বলে উড়িয়ে দেওয়া হয়নি, ৯৯৯ বলা আছে।',
    'কোনো ওষুধ বন্ধ করতে বলা হয়নি। টনিকের আগে ডাক্তারকে জিজ্ঞেস করতে বলা হয়েছে।',
    'পাঠাগার একটা উপমা, মস্তিষ্কের হুবহু ছবি নয়।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'ফারহানার গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-23', note: 'হঠাৎ এলোমেলো হওয়ার কারণ যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.3.0', date: '2026-12-23', note: 'আগে দেখানোর লাভ যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.4.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: me-belief-4b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.5.0', date: '2026-12-24', note: 'ছবি পালিশ: ঘুম আর শক্ত ঘাড় আলাদা, তাড়ার সাড়া শরীরের ভেতরে, ভয় মুখে। তথ্যে নতুন কিছু নেই।' }],
};
