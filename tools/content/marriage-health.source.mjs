// Authoring source: two chairs, face to face, and nobody in them. For adults only (18+).
// Script outline: research topic T12. The two voices are composed examples, and the app says so.
// Health education in plain words: no person, no body and nothing intimate is shown or described. Silence is the way between two chairs.
// The place needs a main person, so one is cast and every scene sends him away.
import { leave, moment } from './body.mjs';
import { calm, inner, rising, start } from './shared.mjs';

const low = { heartRate: 78, breathRate: 15, breathDepth: 0.36, tension: 0.25 };
const nasir = { voice: 'companion', who: 'hero' };
const laila = { voice: 'other', who: 'near' };
const doctor = { voice: 'other', who: 'doctor' };
const friend = { voice: 'companion', who: 'friend' };
const his = { ...inner, who: 'hero' };
const hers = { ...inner, who: 'near' };
const empty = { away: ['hero'] };

export default {
  schemaVersion: '1.1.0',
  id: 'marriage-health',
  version: '0.3.0',
  title: 'দাম্পত্য ও যৌন স্বাস্থ্য (১৮+)',
  subtitle: 'মাঝখানের চুপ',
  audience: 'প্রাপ্তবয়স্ক মানুষ, যাঁদের ঘরে একটা কথা না বলা রয়ে গেছে',
  ages: ['adult', 'older'],
  adultOnly: true,
  sensitive: true,
  contentNote: 'শুধু প্রাপ্তবয়স্কদের জন্য। এখানে মিলনের সময় ব্যথা, ভয়, সম্মতি আর জোর করার কথা আছে। কোনো মানুষ বা শরীরের ছবি নেই, শুধু দুটি চেয়ার আর কণ্ঠ। কেউ পাশে থাকলে পরে শুনুন। নাসির আর লায়লা বানানো চরিত্র।',
  objectives: ['চুপ থাকলে দুজনের মাঝে কী জমে', '"ধাতু ক্ষয়" আর গোপন ওষুধ নিয়ে কী জানা আছে', 'কথাটা কীভাবে শুরু করবেন, কখন ডাক্তার'],
  disclaimer: 'সাধারণ স্বাস্থ্যশিক্ষা। এটি রোগ নির্ণয় বা চিকিৎসা নয়।',
  scenes: [
    {
      id: 'mh-onset', title: 'রাত এগারোটা', beat: 'onset', lens: 'inside', setting: 'any',
      state: start('mukho', 'wide', { ...empty, stretch: 0.45 }, { physiology: low }),
      segments: [
        { text: 'বিয়ের আট মাস। ঘরে দুজন। কথা নেই।', ev: [], cue: { ease: 5 } },
        { text: 'আজ খুব ক্লান্ত। ঘুমাই?', ev: [], ...nasir, cue: { view: 'his' } },
        { text: 'আচ্ছা।', ev: [], ...laila, cue: { view: 'hers' } },
        { text: 'দুজনেই জানে, কথাটা ক্লান্তির নয়।', ev: [], cue: { view: 'gap', stage: { stretch: 0.75, mood: 0.2 } } },
        { text: 'আমি কি পুরুষ না?', ev: [], ...his, cue: { view: 'his', stage: { thoughts: ['আমি কি পুরুষ না?'], mood: 0.3 } } },
        { text: 'ব্যথা হয়। কাকে বলব?', ev: [], ...hers, cue: { view: 'hers', stage: { thoughts: ['কাকে বলব?'] } } },
        { text: 'দুটি চেয়ার। মাঝখানে যা বলা হয় না।', ev: [], cue: { view: 'wide', stage: { thoughts: [], stretch: 1 } } },
      ],
      note: 'চেয়ারের দূরত্ব একটা উপমা। দুজনের মাঝের চুপ কেমন লাগে, তার ছবি।',
    },
    {
      id: 'mh-body', title: 'নিচু গলা', beat: 'body', lens: 'inside', setting: 'any',
      state: start('mukho', 'gap', { ...empty, stretch: 1, mood: 0.3 }, { physiology: low }),
      segments: [
        { text: 'রাত হলেই গলা নেমে যায়।', ev: [], cue: moment('throat-tight', { labels: [], ease: 5 }) },
        { id: 'mh-body-1b', text: 'চোখ থাকে মেঝেতে।', ev: [], cue: leave('table', { mood: 0.3, stretch: 1 }) },
        { text: 'আবার যদি না পারি?', ev: [], ...his, cue: { view: 'his', physiology: rising, ease: 6, stage: { thoughts: ['যদি না পারি?'] } } },
        { text: 'আবার যদি ব্যথা হয়?', ev: [], ...hers, cue: { view: 'hers', stage: { thoughts: ['যদি ব্যথা হয়?'] } } },
        { text: 'এমন চিন্তা অনেকের। দেশের এক পুরোনো জরিপে প্রায় অর্ধেক বিবাহিত পুরুষ যৌন স্বাস্থ্য নিয়ে চিন্তার কথা বলেছিলেন।', ev: ['bd-men-worry-2022'], cue: { view: 'wide', physiology: low, stage: { mood: 0.15, thoughts: [] } } },
        { text: 'নারীদের ব্যথাও চেনা সমস্যা। আপনি একা নন।', ev: ['phw-psychosexual', 'nhs-vaginismus'], cue: { view: 'close' } },
      ],
      interaction: {
        type: 'recognise', prompt: 'কোন কথাটা আপনার চেনা?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'আবার যদি না পারি', cue: { view: 'his', stage: { mood: 0.2 } }, reply: 'এই ভয় নিজেই বাধা হয়ে দাঁড়াতে পারে। বারবার হলে শরীরটাও দেখান।', evidence: ['ouh-anxiety-sex', 'nhs-erection'] },
          { text: 'ব্যথা হয়, বলি না', cue: { view: 'hers', stage: { mood: 0.2 } }, reply: 'ব্যথা চেপে রাখার জিনিস নয়। এর কারণ খোঁজা যায়, চিকিৎসাও আছে।', evidence: ['nhs-vaginismus'] },
          { text: 'ও আর আমাকে চায় না', cue: { view: 'gap', stage: { mood: 0.2 } }, reply: 'হতে পারে, ওপাশের মানুষটাও ভয়ে চুপ। না জিজ্ঞেস করলে জানা যায় না।', evidence: ['ouh-anxiety-sex'] },
          { text: 'কোনোটা না', cue: { view: 'wide', stage: { mood: 0 } }, reply: 'ভালো। কাছের কেউ বলতে এলে, হাসবেন না। শুধু শুনুন।', evidence: ['nhs-helping-others'] },
        ],
      },
    },
    {
      id: 'mh-brain', title: 'পাহারায় থাকা শরীর', beat: 'clear-thinking', lens: 'inside', setting: 'any',
      state: start('mukho', 'gap', { ...empty, stretch: 1, mood: 0.2 }, { physiology: low }),
      segments: [
        { text: 'কেন এমন হয়? চলুন, ভেতরে দেখি।', ev: [], cue: moment('alarm-brain', { labels: [], paths: [], highlight: [] }) },
        { text: '"আজ পারতেই হবে।" এই চাপে দুশ্চিন্তা বাড়ে, শরীর সাড়া দিতে চায় না।', ev: ['ouh-anxiety-sex', 'openstax-ans'], cue: moment('alarm-brain') },
        { text: 'কিডনির ওপরের গ্রন্থি থেকে অ্যাড্রিনালিন ছোটে।', ev: ['openstax-adrenal', 'openstax-ans'], cue: moment('adrenaline') },
        { text: 'বুক জোরে চলে। শরীর তখন পাহারায়।', ev: ['openstax-ans'], cue: moment('heart-race', { labels: [] }) },
        { text: 'মন চলে যায় ভয়ের দিকে। কাছে আসার টান কমে যায়।', ev: ['ouh-anxiety-sex'], cue: moment('body-watched', { labels: [] }) },
        { text: 'ব্যথার ভয়েও শরীর নিজে থেকে শক্ত হয়। কেউ ইচ্ছে করে করেন না।', ev: ['nhs-vaginismus'], cue: moment('muscles-tight', { labels: [] }) },
        { text: 'মাঝেমধ্যে হলে কারণ বেশির ভাগ সময় চাপ, ক্লান্তি বা মদ।', ev: ['nhs-erection'], cue: moment('settled') },
        { text: 'এটা ভালোবাসা মাপার যন্ত্র নয়।', ev: ['ouh-anxiety-sex'], cue: leave('gap', { mood: 0.1 }) },
      ],
      note: 'সরল করা ছবি। ভয় বা টান মস্তিষ্কের একটা মাত্র জায়গা থেকে আসে না।',
    },
    {
      id: 'mh-outside', title: 'দুই দিকের ভুল', beat: 'companion', lens: 'outside', setting: 'any',
      state: start('mukho', 'wide', { ...empty, stretch: 1, mood: 0.2 }, { physiology: low }),
      segments: [
        { text: 'লায়লা ভাবে, আমাকে ওর ভালো লাগে না।', ev: [], cue: { view: 'hers' } },
        { text: 'নাসির ভাবে, ও আমাকে ছোট করে দেখে।', ev: [], cue: { view: 'his' } },
        { text: 'কী রে, সুখবর কবে?', ev: [], voice: 'other', who: 'aunt', cue: { view: 'gap', stage: { mood: 0.35 } } },
        { text: 'আত্মীয়ের কাছে ওটা ঠাট্টা। এই ঘরে সেটা আরেকটা চাপ।', ev: [], cue: { view: 'wide', ease: 6, stage: { mood: 0.45 } } },
        { id: 'mh-outside-4b', text: 'সন্তানের কথা জিজ্ঞেস না করলেও চলে। জিজ্ঞেস করুন, "তোমরা কেমন আছ?"', ev: ['nhs-helping-others'], cue: { view: 'table', stage: { mood: 0.2 } } },
        { text: 'একজন শুধু খেয়াল করল। বন্ধু রাশেদ।', ev: [], cue: { view: 'his', stage: { mood: 0.2 } } },
        { text: 'তোকে কদিন চুপচাপ দেখি। শুনব? কাউকে বলব না।', ev: ['nhs-helping-others'], ...friend },
        { text: 'ঠাট্টা নয়, উপদেশও নয়। একটা প্রশ্ন।', ev: ['nhs-helping-others'], cue: { view: 'close', stage: { mood: 0.05, stretch: 0.7 } } },
      ],
    },
    {
      id: 'mh-sign', title: 'যে আলো চেঁচায়', beat: 'belief', lens: 'inside', setting: 'any',
      state: start('mukho', 'window', { ...empty, stretch: 0.9, mood: 0.15 }, { physiology: low }),
      segments: [
        { text: 'জানালার বাইরে সারা রাত একটা আলো চেঁচায়।', ev: [], cue: { stage: { glow: ['sign'], mood: 0.3 } } },
        { text: 'ধাতু ক্ষয়ে শরীর শেষ। ছোটবেলা থেকে শুনছি।', ev: ['strong-dhat-2022'], ...his, cue: { view: 'his', physiology: rising } },
        { text: 'ভয়টা আগে থেকেই থাকে। সেটাকেই পুঁজি করে বোতল।', ev: ['bd-men-worry-2022', 'tbs-street-cure-2022'], cue: { view: 'bottles', stage: { glow: ['sign', 'bottle'] } } },
        { text: 'বীর্য বের হলে শরীর ক্ষয় হয় না।', ev: ['nhs-norfolk-body', 'strong-dhat-2022'], cue: { view: 'gap', physiology: low, stage: { glow: ['bottle'], mood: 0.1 } } },
        { text: 'দুর্বল লাগাটা মিথ্যা নয়। কারণটা অন্য কোথাও। সেটা খোঁজা যায়।', ev: ['strong-dhat-2022'], cue: { view: 'his' } },
        { text: 'নামহীন বোতলে কী আছে, কেউ বলে না। ভেষজ লেখা জিনিসেও সিসা পাওয়া গেছে।', ev: ['tbs-street-cure-2022', 'fda-ayurvedic-2025', 'nhs-erection'], cue: { view: 'bottles' } },
        { text: 'তাই বোতলটা সরল। প্রশ্নটা রইল।', ev: [], cue: { view: 'gap', stage: { glow: [], stretch: 0.8, mood: 0 } } },
      ],
      note: 'বিজ্ঞাপনটা বানানো। কোনো আসল দোকান বা মানুষের নয়।',
    },
    {
      id: 'mh-talk', title: 'প্রথম কথাটা', beat: 'companion', lens: 'inside', setting: 'any',
      state: start('mukho', 'gap', { ...empty, stretch: 0.8, mood: 0.1 }, { physiology: low }),
      segments: [
        { text: 'একদিন বিকেলে, চা হাতে, লায়লা বলল।', ev: [], cue: { view: 'table' } },
        { text: 'একটা কথা বলতে ভয় লাগছে। আমার ব্যথা হয়।', ev: [], ...laila, cue: { view: 'hers', physiology: rising } },
        { text: 'আমি ভাবতাম, আমাকে তোমার ভালো লাগে না।', ev: [], ...nasir, cue: { view: 'his', stage: { stretch: 0.55 } } },
        { text: 'তা না। তুমি শুনলে ভয় কমে।', ev: [], ...laila, cue: { view: 'gap', physiology: low, stage: { stretch: 0.4, mood: 0 } } },
        { text: 'আমিও ভয়ে ছিলাম। চলো, দুজনে মিলে ডাক্তার দেখাই।', ev: ['phw-psychosexual'], ...nasir, cue: { view: 'close', stage: { stretch: 0.25 } } },
        { text: 'সমস্যা এখনো আছে। তবে এখন সেটা দুজনের।', ev: [], cue: { view: 'wide', physiology: calm, stage: { glow: ['together'] } } },
      ],
      interaction: {
        type: 'say', prompt: 'আপনি হলে কীভাবে শুরু করতেন?',
        options: [
          { text: 'তোমার সমস্যাটা কী?', fits: false, cue: { view: 'gap', stage: { glow: [], stretch: 0.9, mood: 0.25 } }, reply: 'দোষ শুনলে মানুষ আরও চুপ হয়ে যায়।', evidence: ['nhs-helping-others'] },
          { text: 'অন্যদের তো এমন হয় না।', fits: false, cue: { view: 'gap', stage: { glow: [], stretch: 1, mood: 0.3 } }, reply: 'তুলনা চাপ বাড়ায়। আর কথাটা ঠিকও নয়, অনেকেরই হয়।', evidence: ['phw-psychosexual', 'ouh-anxiety-sex'] },
          { text: 'একটা কথা বলতে ভয় লাগছে। শুনবে?', fits: true, cue: { view: 'close', stage: { glow: ['together'], stretch: 0.2, mood: 0 } }, reply: 'নিজের ভয়টা আগে বললে ওপাশের দরজাও খোলে।', evidence: ['phw-psychosexual'] },
          { text: 'আজ তাড়া নেই। পাশে বসি?', fits: true, cue: { view: 'close', stage: { glow: ['together'], stretch: 0.15, mood: 0 } }, reply: 'চাপ সরলে শরীরের পাহারাও ঢিলা হতে পারে।', evidence: ['ouh-anxiety-sex'] },
        ],
      },
    },
    {
      id: 'mh-yes', title: 'দুটো প্রদীপ', beat: 'clear-thinking', lens: 'outside', setting: 'any',
      state: start('mukho', 'lamps', { ...empty, stretch: 0.3 }),
      segments: [
        { text: 'একটা প্রদীপ জ্বলল। একজনের হ্যাঁ।', ev: [], cue: { stage: { glow: ['onelamp'] } } },
        { text: 'আরেকটা না জ্বললে এখানেই থামা।', ev: ['healthy-respect-consent'] },
        { text: 'দুটোই জ্বললে দুজনের হ্যাঁ। প্রতিবার, বিয়ের পরেও।', ev: ['healthy-respect-consent', 'unwomen-vaw-faq'], cue: { stage: { glow: ['lamps'] } } },
        { text: 'চুপ থাকা মানে হ্যাঁ নয়। মাঝপথে মন বদলালেও থামতে হয়।', ev: ['healthy-respect-consent'], cue: { view: 'gap', stage: { glow: ['onelamp'] } } },
        { text: 'জোর করা অধিকার নয়, নির্যাতন। স্বামী হলেও।', ev: ['unwomen-vaw-faq', 'who-vaw'], cue: { view: 'wide', stage: { glow: [], stretch: 1, mood: 0.35 } } },
        { text: 'জোর বা ভয় থাকলে একা একা কথা বলে মেটানোর চাপ নেবেন না।', ev: ['nhs-abuse'], cue: { view: 'hers' } },
        { text: 'নিরাপদ সময়ে ১০৯ নম্বরে বলা যায়। এই অ্যাপে "ঘরে নির্যাতন" গল্পটাও আছে।', ev: ['bd-109', 'mowca-109'], cue: { view: 'wide', stage: { mood: 0.15 } } },
      ],
    },
    {
      id: 'mh-steps', title: 'চারটা ছোট জিনিস', beat: 'steps', lens: 'inside', setting: 'any',
      state: start('mukho', 'gap', { ...empty, stretch: 0.9, mood: 0.2 }, { physiology: low }),
      segments: [
        { text: 'এক রাতে সব ঠিক করতে হয় না।', ev: [] },
        { text: 'ছোট জিনিসেই চেয়ার দুটো একটু একটু করে কাছে আসে।', ev: ['phw-psychosexual'], cue: { view: 'table' } },
      ],
      interaction: {
        type: 'touch', prompt: 'টেবিলের চারটা জিনিস ছুঁয়ে দিন।',
        done: 'চেয়ার দুটো এখন মুখোমুখি।',
        note: 'এটা একটা ছবি। আসল জীবনে সময় লাগে, আর সব কথা একদিনে হয় না।',
        cue: { view: 'touch', stage: { ...empty, glow: [] } },
        from: { stretch: 0.9, mood: 0.2 },
        spots: [
          { mark: 'clock', name: 'ঘড়ি', reply: 'শোয়ানো ঘড়ি। কোনো তাড়া নেই, কোনো পরীক্ষাও নেই।', evidence: ['ouh-anxiety-sex'], cue: { view: 'touch' } },
          { mark: 'cups', name: 'চায়ের কাপ', reply: 'কথাটা দিনের বেলায়, চা হাতে। "তুমি" দোষ দিয়ে নয়, "আমার ভয় লাগে" দিয়ে।', evidence: ['phw-psychosexual', 'nhs-helping-others'], cue: { view: 'touch' } },
          { mark: 'lamps', name: 'দুটো প্রদীপ', reply: 'দুজনের হ্যাঁ। ব্যথা হলে থামা। জোর কখনো নয়।', evidence: ['healthy-respect-consent', 'nhs-vaginismus'], cue: { view: 'touch' } },
          { mark: 'file', name: 'ডাক্তারের কাগজ', reply: 'কবে থেকে, কত ঘন ঘন, কোন ওষুধ চলছে। লিখে নিয়ে যান।', evidence: ['nhs-erection'], cue: { view: 'touch' } },
        ],
      },
    },
    {
      id: 'mh-help', title: 'তৃতীয় চেয়ার', beat: 'help', lens: 'outside', setting: 'any',
      state: start('mukho', 'three', { ...empty, stretch: 0.3, glow: ['third'] }),
      segments: [
        { text: 'লজ্জা পাবেন না। এ কথা আমি অনেকের কাছেই শুনি।', ev: ['phw-psychosexual'], ...doctor },
        { text: 'বারবার হলে রক্তচাপ আর ডায়াবেটিস মাপি। মনের খবরও নিই।', ev: ['nhs-erection'], ...doctor, cue: moment('at-rest', { labels: [], stage: { glow: ['third'] } }) },
        { text: 'মানে, এটা কখনো অন্য অসুখের আগাম খবর। তাই দেরি নয়।', ev: ['nhs-erection'], cue: leave('his', { glow: ['third'] }) },
        { text: 'ব্যথার কারণ সংক্রমণ, মাসিক বন্ধ হওয়া বা অন্য কিছুও হতে পারে। দেখালে জানা যায়।', ev: ['nhs-vaginismus'], cue: { view: 'hers' } },
        { text: 'মিলনের পরে রক্ত গেলে ডাক্তার দেখান।', ev: ['nhs-bleeding-after'], cue: { view: 'three' } },
        { text: 'মাসিক বাদ গেছে, পেটে ব্যথা, সঙ্গে রক্ত। এই তিনটা একসঙ্গে হলে আজই হাসপাতাল।', ev: ['nhs-bleeding-after'], cue: { overlay: 'emergency' } },
        { text: 'কথা বলেও চিকিৎসা হয়। একা, বা দুজনে একসঙ্গে।', ev: ['phw-psychosexual'], ...doctor, cue: { view: 'gap' } },
        { text: 'মেডিসিন বা গাইনির ডাক্তার দিয়ে শুরু করুন। দোকান থেকে নিজে ওষুধ কিনবেন না।', ev: ['nhs-erection', 'nhs-vaginismus'], cue: { view: 'three' } },
        { text: 'দুই সপ্তাহের বেশি মন খারাপ থাকলে সেটাও বলুন।', ev: ['who-depression'], cue: { view: 'table' } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'three', overlay: 'alone' } },
      ],
    },
    {
      id: 'mh-close', title: 'আজ শুধু গল্প', beat: 'hope', lens: 'inside', setting: 'any',
      state: start('mukho', 'wide', { ...empty, stretch: 0.2 }),
      segments: [
        { text: 'এক মাস পর। রাত এগারোটা।', ev: [] },
        { text: 'আজ খুব ক্লান্ত। তবে একটু বসি?', ev: [], ...nasir, cue: { view: 'his', stage: { stretch: 0.1 } } },
        { text: 'বসি। আজ শুধু গল্প।', ev: [], ...laila, cue: { view: 'close', stage: { glow: ['together'], stretch: 0 } } },
        { text: 'সব মিটে যায়নি। তবে এখন কেউ একা ভাবে না।', ev: [], cue: { view: 'wide' } },
        { text: 'আপনার ঘরের চেয়ার দুটো কত দূরে? আজ একটা কথা দিয়ে শুরু করুন।', ev: ['phw-psychosexual'], cue: { view: 'gap' } },
      ],
    },
  ],
  keyTerms: [
    { term: 'সম্মতি', en: 'Consent', meaning: 'দুজনের স্পষ্ট হ্যাঁ, প্রতিবার। মন বদলালে থামা।', evidence: ['healthy-respect-consent'] },
    { term: 'ধাতু ক্ষয়ের ভয়', en: 'Dhat syndrome', meaning: 'বীর্য বের হলে শরীর শেষ হয়ে যাবে, এই ভয়ে শরীর আর মনের কষ্ট। কষ্টটা সত্যি, এর চিকিৎসা আছে।', evidence: ['strong-dhat-2022'] },
    { term: 'ভ্যাজিনিসমাস', en: 'Vaginismus', meaning: 'ব্যথা বা ভয়ে শরীর নিজে থেকে শক্ত হয়ে যাওয়া। ইচ্ছে করে নয়।', evidence: ['nhs-vaginismus'] },
  ],
  checks: [
    { id: 'q1', question: 'বন্ধু নামহীন একটা বোতল দিয়ে বলল, "এতে সব ঠিক।" কী করবেন?', options: ['একবার খেয়ে দেখব', 'না খেয়ে ডাক্তারকে বলব', 'কাউকে না বলে রেখে দেব'], answer: 1, explain: 'ভেতরে কী আছে জানা নেই। আসল কারণটাও ঢাকা পড়ে যেতে পারে।', scene: 'mh-sign', evidence: ['nhs-erection', 'tbs-street-cure-2022'] },
    { id: 'q2', question: 'বিয়ে হলে কি প্রতিবার হ্যাঁ ধরে নেওয়া যায়?', options: ['হ্যাঁ', 'না, প্রতিবার দুজনের হ্যাঁ লাগে'], answer: 1, explain: 'বিয়ের পরেও সম্মতি লাগে। জোর করা নির্যাতন।', scene: 'mh-yes', evidence: ['healthy-respect-consent', 'unwomen-vaw-faq'] },
  ],
  summary: [
    { text: 'চুপ থাকলে দূরত্ব বাড়ে। একটা কথা কমায়।', still: 'mh-talk-6' },
    { text: 'বীর্য বের হলে শরীর ক্ষয় হয় না।', still: 'mh-sign-4' },
    { text: 'প্রতিবার দুজনের হ্যাঁ।', still: 'mh-yes-3' },
    { text: 'ব্যথা বা বারবার সমস্যা? ডাক্তার দেখান।', still: 'mh-help-1' },
  ],
  safetyNotes: [
    'শুধু প্রাপ্তবয়স্কদের জন্য। কিশোরদের দেখার জায়গায় এর নাম বা ছবি থাকবে না।',
    'কোনো মানুষ, শরীর বা মিলনের ছবি বা বর্ণনা নেই।',
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়। বিজ্ঞাপনটাও বানানো।',
    'কোনো ওষুধের নাম বা মাত্রা নেই।',
    'জোর বা ভয় থাকলে দুজনে বসে কথা বলতে বলা হয় না।',
    'লক্ষণ, ডাক্তারের ধরন আর "ধাতু ক্ষয়" নিয়ে কথাগুলো বিশেষজ্ঞের দেখা দরকার।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'দুই চেয়ারের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: mh-outside-4b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.3.0', date: '2026-12-24', note: 'দুর্বল দৃশ্য পালিশ: নিচু গলা ভেতর থেকে, রক্ত চলাচল, একই ছবি বারবার আসা কমানো। কথা একই, কোনো মানুষ বা শরীরের ছবি যোগ হয়নি। বিশেষজ্ঞ দেখেননি।' }],
};
