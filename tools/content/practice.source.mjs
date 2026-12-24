// Authoring source: things a person can practise by themselves, one at a time, in a real place. The water that falls is a picture, and the app says so.
// People and lines are composed examples. Every practice says who should go carefully and when to stop.
import { back, calm, into, lungs, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const low = { heartRate: 80, breathRate: 15, breathDepth: 0.4, tension: 0.25 };
const aunt = { voice: 'companion', who: 'near' };

export default {
  schemaVersion: '1.1.0',
  id: 'practice',
  version: '0.2.0',
  title: 'নিজে করার চর্চা',
  subtitle: 'শ্বাস, শরীর, ঘুম, হাঁটা',
  audience: 'যিনি নিজে একটু হালকা হতে চান',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'একদিনে একটা। খারাপ লাগলে থামবেন, সেটাও ঠিক আছে।',
  objectives: ['ছয়টা ছোট চর্চা', 'কে সাবধানে করবেন', 'কখন থামবেন, কখন ডাক্তার'],
  disclaimer: 'সরল করা শেখার দৃশ্য। এটি চিকিৎসার বদলি নয়, কারও রোগ নির্ণয়ও করে না।',
  scenes: [
    {
      id: 'pc-onset', title: 'চাপ জমে', beat: 'onset', lens: 'inside', setting: 'rural',
      state: start('pukur', 'wide', { stretch: 0.8, away: ['by'], poses: { hero: 'tired' } }, { physiology: rising }),
      segments: [
        { text: 'পানি উঠেছে। ধাপগুলো ঢাকা।', ev: [] },
        { text: 'চাপ জমলে নিজের শক্তিগুলোও এভাবে চোখে পড়ে না।', ev: ['who-dwm-2020'], cue: { view: 'pair' } },
        { text: 'রোজ কয়েক মিনিট চর্চা করলে চাপ সামলানো সহজ হয়।', ev: ['who-dwm-2020'], cue: { view: 'wide', physiology: low, ease: 8, stage: { stretch: 0.6, poses: { hero: 'sit' } } } },
        { text: 'ভালো দিনে শেখা থাক। কঠিন দিনে কাজে লাগবে।', ev: [], ...aunt, cue: { view: 'near' } },
      ],
      note: 'পুকুরের পানি একটা উপমা। আসলে ওঠানামা আরও ধীর, আরও এলোমেলো।',
    },
    {
      id: 'pc-careful', title: 'আগে দেখে নিন', beat: 'prepare', lens: 'outside', setting: 'rural',
      state: start('pukur', 'pair', { stretch: 0.6, away: ['by'] }, { physiology: low }),
      segments: [
        { text: 'সব চর্চা সবার জন্য নয়।', ev: ['nccih-meditation'] },
        { text: 'চোখ বুজে চুপ করে বসলে কারও কারও অস্থিরতা বাড়ে। তাঁরা চোখ খোলা রাখুন।', ev: ['nccih-meditation', 'va-seated'], cue: { view: 'face' } },
        { text: 'পিঠের সমস্যা, পেশিতে খিঁচুনি বা বড় চোট আছে? পেশির চর্চা বাদ দিন।', ev: ['va-pmr'], cue: { view: 'hands' } },
        { text: 'বুকে ব্যথা বা হঠাৎ শ্বাসকষ্টে চর্চা নয়, এখনই চিকিৎসা।', ev: ['bd-999', 'nhs-chest-pain'], cue: { view: 'pair', overlay: 'emergency', stage: { poses: { hero: 'startle', near: 'toRight' } } } },
      ],
    },
    {
      id: 'pc-breath', title: 'ধীরে ছাড়া', beat: 'steps', lens: 'inside', setting: 'rural',
      state: start('pukur', 'face', { stretch: 0.6, away: ['by'], poses: { hero: 'belly' } }, { physiology: rising }),
      segments: [
        { text: 'এক হাত পেটে। কাঁধ ঢিলা।', ev: ['nhs-breathing'], cue: { view: 'hands' } },
        { text: 'নাক দিয়ে আস্তে নিন। জোর নয়।', ev: ['nhs-breathing'], cue: { ...into('breathing', lungs), highlight: ['airways'], labels: ['airways'] } },
        { text: 'তার চেয়ে ধীরে ছাড়ুন।', ev: ['nhs-breathing', 'cntw-panic-2020'], cue: { physiology: calm, ease: 8 } },
        { text: 'বেশি টানলে মাথা ঘোরে। তাই ছোট আর নরম।', ev: ['meuret-ritz-2010'], cue: { ...back('face', { stretch: 0.5, away: ['by'], poses: { hero: 'belly' } }), labels: [] } },
      ],
      interaction: {
        type: 'settle', prompt: 'শিউলির সঙ্গে ধীরে ছাড়ুন। প্রতিবার একবার ছুঁয়ে দিন।',
        done: 'এটুকুই। পাঁচবারও যথেষ্ট শুরু।',
        note: 'ছবিটা আপনার ছোঁয়ায় চলে, আপনার শরীর মাপে না। মাথা ঘুরলে থামুন।',
        rates: [98, 92, 86, 80, 74],
        cue: { view: 'pair', stage: { stretch: 0.4, poses: { hero: 'belly' } } },
      },
    },
    {
      id: 'pc-muscle', title: 'শক্ত, তারপর ঢিলা', beat: 'steps', lens: 'inside', setting: 'rural',
      state: start('pukur', 'hands', { stretch: 0.4, away: ['by'] }, { physiology: low }),
      segments: [
        { text: 'দুই হাত মুঠো করুন। পাঁচ সেকেন্ড, আস্তে।', ev: ['va-pmr', 'nhsinform-pmr'], cue: { physiology: { ...low, tension: 0.7 }, ease: 3, stage: { poses: { hero: 'tense' } } } },
        { text: 'এবার ছেড়ে দিন। তফাতটা টের পান।', ev: ['va-pmr', 'nhsinform-pmr'], cue: { physiology: calm, ease: 5, stage: { poses: { hero: 'loosen' } } } },
        { text: 'কাঁধ কানের দিকে।', ev: ['va-pmr', 'nhsinform-pmr'], cue: { view: 'pair', physiology: { ...low, tension: 0.7 }, ease: 3, stage: { poses: { hero: 'tense' } } } },
        { id: 'pc-muscle-3b', text: 'আবার শক্ত।', ev: ['va-pmr', ...sourcesOf('muscles-tight')], cue: moment('muscles-tight', { physiology: { ...low, tension: 0.7 }, labels: [] }) },
        { text: 'ছেড়ে দিন। শ্বাস আটকে রাখবেন না।', ev: ['va-pmr'], cue: leave('pair', { poses: { hero: 'loosen' } }) },
        { text: 'তারপর পা। একটা একটা করে, নিচ পর্যন্ত।', ev: ['nhsinform-pmr'], cue: { view: 'feet' } },
        { text: 'টান ধরলে বা ব্যথা হলে সে জায়গা বাদ।', ev: ['va-pmr', 'nhsinform-pmr'], cue: { view: 'pair', stage: { poses: { hero: 'neck' } } } },
        { text: 'তিন হাজারের বেশি মানুষের ওপর গবেষণায় এতে চাপ কমতে দেখা গেছে।', ev: ['pmr-review-2024'], cue: { view: 'wide', stage: { stretch: 0.3, poses: { hero: 'sit' } } } },
      ],
    },
    {
      id: 'pc-ground', title: 'এখানে ফেরা', beat: 'steps', lens: 'inside', setting: 'rural',
      state: start('pukur', 'face', { stretch: 0.5, mood: 0.2, away: ['by'], poses: { hero: 'absent' } }, { physiology: rising }),
      segments: [
        { text: 'মন ছুটছে?', ev: ['nhsinform-grounding'] },
        { id: 'pc-ground-1b', text: 'শরীরকে এখানে ফেরান।', ev: ['nhsinform-grounding'], cue: { view: 'feet', stage: { poses: { hero: 'around' } } } },
        { text: 'চোখ, হাত, কান। একটা একটা করে।', ev: ['nhsinform-grounding'], cue: { view: 'face' } },
      ],
      interaction: {
        type: 'touch', prompt: 'ঘাটে যা আছে, ছুঁয়ে দেখুন', done: 'মন এখন একটু এখানে।',
        note: 'নিজের ঘরেও হয়। পাঁচটা জিনিস দেখুন, চারটা ছুঁয়ে দেখুন, তিনটা শব্দ শুনুন।', cue: { view: 'wide' }, from: { stretch: 0.5, mood: 0.2 },
        spots: [
          { mark: 'phul', name: 'দেখি', reply: 'একটা শাপলা। সাদা, মাঝখানে হলুদ।', evidence: ['nhsinform-grounding'] },
          { mark: 'gamcha', name: 'ছুঁই', reply: 'গামছাটা খসখসে, একটু ভেজা।', evidence: ['nhsinform-grounding'] },
          { mark: 'pani', name: 'শুনি', reply: 'পানির শব্দ। দূরে একটা পাখি।', evidence: ['nhsinform-grounding'] },
          { mark: 'feet', name: 'পায়ের নিচে', reply: 'সিমেন্ট ঠান্ডা। পা দুটো শক্ত জায়গায়।', evidence: ['nhsinform-grounding'] },
        ],
      },
    },
    {
      id: 'pc-worry', title: 'চিন্তার সময়', beat: 'thoughts', lens: 'inside', setting: 'rural',
      state: start('raat', 'watch', { stretch: 0.8, poses: { hero: 'awake' } }, { physiology: rising }),
      segments: [
        { text: 'রাতে সব চিন্তা একসঙ্গে আসে।', ev: ['nhs-worries'] },
        { text: 'খাতায় লিখে রাখুন। মাথা থেকে কাগজে।', ev: ['nhs-worries'], cue: { view: 'book', stage: { poses: { hero: 'count' } } } },
        { text: 'কাল একটা সময়ে দশ-পনেরো মিনিট, শুধু চিন্তার জন্য।', ev: ['nhs-worries'], cue: { view: 'face', physiology: low, ease: 8, stage: { stretch: 0.5 } } },
        { text: 'এটা কি আমি বদলাতে পারি?', ev: ['nhs-worries'], cue: { view: 'knot' } },
        { text: 'পারলে একটা ছোট কাজ ঠিক করুন। না পারলে ছেড়ে দেওয়ার চর্চা।', ev: ['nhs-worries'], cue: { view: 'watch', stage: { stretch: 0.2, poses: { hero: 'awake' } } } },
      ],
      note: 'সুতাগুলো চিন্তার ছবি।',
    },
    {
      id: 'pc-sleep', title: 'ঘুমের পথ', beat: 'steps', lens: 'outside', setting: 'urban',
      state: start('ghor', 'wide', { away: ['near', 'by'], poses: { hero: 'side' } }, { physiology: low }),
      segments: [
        { text: 'শোয়ার আগে ফোন দূরে।', ev: ['nhs-insomnia'] },
        { text: 'বিকেলের পরে চা, কফি, সিগারেট নয়।', ev: ['nhs-insomnia'], cue: { view: 'sleep' } },
        { text: 'ঘর অন্ধকার, চুপচাপ।', ev: ['nhs-insomnia'], cue: { view: 'window', stage: { glow: ['curtain'] } } },
        { text: 'মাসের পর মাস ঘুম না হলে ডাক্তার দেখান। এরও চিকিৎসা আছে।', ev: ['nhs-insomnia'], cue: { view: 'face', physiology: calm, ease: 8, stage: { glow: [], poses: { hero: 'rested' } } } },
      ],
    },
    {
      id: 'pc-walk', title: 'একটু হাঁটা', beat: 'urge', lens: 'inside', setting: 'rural',
      state: start('aal', 'wide', {}, { physiology: low }),
      segments: [
        { text: 'মন ভালো হলে হাঁটব, এই অপেক্ষা লম্বা হয়।', ev: ['southwark-ba', 'elft-ba'] },
        { text: 'উল্টোটা করুন। আগে একটু হাঁটা, মন পরে আসে।', ev: ['southwark-ba', 'elft-ba'], cue: { view: 'feet' } },
        { text: 'বাঁশঝাড় পর্যন্ত। আজ এটুকুই।', ev: [], ...aunt, cue: { view: 'side' } },
        { text: 'রুটিন, নড়াচড়া আর মানুষ। তিনটাই সেরে ওঠায় কাজে লাগে।', ev: ['rethink-recovery'], cue: { view: 'away', physiology: calm, ease: 8 } },
      ],
    },
    {
      id: 'pc-stop', title: 'কখন থামবেন', beat: 'help', lens: 'outside', setting: 'rural',
      state: start('pukur', 'trio', { stretch: 0.4, poses: { hero: 'blank', near: 'toRight' } }, { physiology: low }),
      segments: [
        { text: 'মাথা ঘুরলে, ব্যথা হলে, ভয় বাড়লে থামুন।', ev: ['meuret-ritz-2010', 'va-pmr', 'nccih-meditation'] },
        { text: 'থামা মানে ব্যর্থ হওয়া নয়।', ev: [], ...aunt, cue: { view: 'near' } },
        { text: 'চর্চা চিকিৎসার জায়গা নেয় না। চিকিৎসা চললে সেটাও চলুক।', ev: ['nccih-meditation'], cue: { view: 'trio', stage: { poses: { hero: 'toRight', by: 'explain' } } } },
        { text: 'দুই সপ্তাহেও মন না ফিরলে ডাক্তার দেখান।', ev: ['nhs-low-mood', 'who-depression'], cue: { view: 'pair' } },
      ],
    },
    {
      id: 'pc-pick', title: 'কোনটা দিয়ে শুরু', beat: 'clear-thinking', lens: 'inside', setting: 'rural',
      state: start('pukur', 'wide', { stretch: 0.4, away: ['by'] }, { physiology: low }),
      segments: [
        { text: 'সব একসঙ্গে নয়। একটা বাছুন।', ev: ['who-dwm-2020'] },
      ],
      interaction: {
        type: 'recognise', prompt: 'এখন কোনটা সবচেয়ে বেশি লাগছে?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'বুক ধড়ফড়, ভয়', cue: { view: 'face', stage: { poses: { hero: 'belly' } } }, reply: 'ধীরে শ্বাস ছাড়া। না পারলে চারপাশ দেখে এখানে ফেরা।', evidence: ['nhs-breathing', 'nhsinform-grounding'] },
          { text: 'শরীর শক্ত হয়ে আছে', cue: { view: 'hands', stage: { poses: { hero: 'loosen' } } }, reply: 'মুঠো শক্ত, তারপর ঢিলা।', evidence: ['nhsinform-pmr', 'va-pmr'] },
          { text: 'রাতে মাথা থামে না', cue: { view: 'pair', stage: { poses: { hero: 'tired' } } }, reply: 'খাতায় লেখা, আর চিন্তার আলাদা সময়।', evidence: ['nhs-worries'] },
          { text: 'কিছুই করতে মন চায় না', cue: { view: 'feet', stage: { poses: { hero: 'sit' } } }, reply: 'দরজা পর্যন্ত হাঁটা। ছোট হলেই চলবে।', evidence: ['southwark-ba'] },
        ],
      },
    },
    {
      id: 'pc-close', title: 'একটা ধাপ জেগেছে', beat: 'hope', lens: 'inside', setting: 'rural',
      state: start('pukur', 'wide', { stretch: 0.3, away: ['by'] }),
      segments: [
        { text: 'পানি একদিনে নামে না।', ev: ['rethink-recovery'] },
        { text: 'তবু একটা একটা ধাপ দেখা যায়।', ev: [], cue: { view: 'lamp', stage: { stretch: 0.1 } } },
        { text: 'কাল আবার কয়েক মিনিট।', ev: ['who-dwm-2020'], cue: { view: 'pair', stage: { stretch: 0 } } },
      ],
    },
  ],
  casting: { raat: { hero: 'rahima' }, aal: { hero: 'shiuli', near: 'khala' } },
  keyTerms: [
    { term: 'পেশি শক্ত করে ঢিলা করা', en: 'Progressive muscle relaxation', meaning: 'একেক জায়গার পেশি একটু শক্ত করে তারপর ছেড়ে দেওয়া।', evidence: ['nhsinform-pmr', 'va-pmr'] },
    { term: 'এখানে ফেরা', en: 'Grounding', meaning: 'চোখ, কান আর ছোঁয়া দিয়ে মনকে এই মুহূর্তে আনা।', evidence: ['nhsinform-grounding'] },
    { term: 'চিন্তার সময়', en: 'Worry time', meaning: 'চিন্তার জন্য দিনে আলাদা একটু সময় রাখা।', evidence: ['nhs-worries'] },
  ],
  checks: [
    { id: 'q1', question: 'শ্বাসের চর্চায় মাথা ঘুরলে?', options: ['আরও জোরে টানব', 'থামব', 'শ্বাস আটকে রাখব'], answer: 1, explain: 'বেশি টানলে মাথা ঘোরে। থেমে স্বাভাবিক শ্বাসে ফিরুন।', scene: 'pc-breath', evidence: ['meuret-ritz-2010'] },
    { id: 'q2', question: 'রাতে চিন্তা এলে?', options: ['শুয়ে সমাধান খুঁজব', 'লিখে রেখে কাল সময় দেব', 'ফোন দেখব'], answer: 1, explain: 'কাগজে লেখা থাকলে মাথায় ধরে রাখতে হয় না।', scene: 'pc-worry', evidence: ['nhs-worries'] },
  ],
  summary: [
    { text: 'শ্বাস: ছোট, নরম, ধীরে ছাড়া।', still: 'pc-breath-4' },
    { text: 'পেশি: শক্ত, তারপর ঢিলা।', still: 'pc-muscle-2' },
    { text: 'চিন্তা: খাতায়, আলাদা সময়ে।', still: 'pc-worry-2' },
    { text: 'খারাপ লাগলে থামুন।', still: 'pc-stop-1' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'কে সাবধানে করবেন আর কখন থামবেন, দুটোই আলাদা দৃশ্যে আছে।',
    'বুকে ব্যথা বা হঠাৎ শ্বাসকষ্টে চর্চা করতে বলা হয়নি।',
    'পুকুরের পানি আর সুতা উপমা, দৃশ্যের নিচে লেখা আছে।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-24', note: 'ছবি পালিশ: পেশির চর্চা ভেতর থেকেও দেখা যায়, থামার লক্ষণ মানুষের ভঙ্গিতে, শুরুর দৃশ্যে মানুষ। দুটো লাইন ভাগ হয়েছে, নতুন তথ্য নেই। বিশেষজ্ঞ দেখেননি।' }],
};
