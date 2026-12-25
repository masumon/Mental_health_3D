// Authoring source: Halima has looked after her mother for six years. Her tea goes cold each time she is called. The pictures carry the story and the voice explains.
// Script outline: research topic T46. People and lines are composed examples, and the app says so.
// The mother is loved, and she has a voice of her own: she is never the burden, the work is. Caring is not praised as a sacrifice either, because praise takes no job off anybody.
// Anger is said as it is, and the way out of the room comes with it. Nothing is solved at the end: one cup is drunk hot.
import { calm, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const carer = { voice: 'other', who: 'hero' };
const inner = { voice: 'inner', who: 'hero' };
const mother = { voice: 'other', who: 'mother' };
const mothers = { voice: 'inner', who: 'mother' };
const brother = { voice: 'other', who: 'near' };
const friend = { voice: 'companion', who: 'by' };
const nurse = { voice: 'other', who: 'nurse' };
const nurses = { voice: 'inner', who: 'nurse' };
const doctor = { voice: 'other', who: 'doctor' };
const watcher = { voice: 'inner', who: 'up' };
/** Whoever is not in the room by day, and by night. The carer sleeps next door only when somebody else sits in her place. */
const without = (...here) => ['hero', 'mother', 'near', 'by'].filter((id) => !here.includes(id));
const nightWithout = (...here) => ['hero', 'mother', 'up', 'asleep'].filter((id) => !here.includes(id));

export default {
  schemaVersion: '1.1.0',
  id: 'carer',
  version: '0.3.0',
  title: 'যে মানুষটা সেবা করে',
  subtitle: 'হালিমার জুড়িয়ে যাওয়া চা',
  audience: 'যিনি বছরের পর বছর ঘরের কারও সেবা করছেন, আর তাঁর ভাই-বোন, স্বামী, প্রতিবেশী; নার্স ও ডাক্তার',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'মেয়ে একবার মায়ের ওপর গলা চড়ায়, পরে অনুতাপ করে। কেউ কাউকে মারে না। চরিত্রগুলো বানানো।',
  objectives: ['সেবা করতে করতে শরীর ও মন কেন ক্লান্ত হয়', 'রাগ আর অপরাধবোধ এলে কী করবেন', 'বাড়ির অন্যরা কোন কাজটা নেবেন'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি রোগ ধরে না, ওষুধও বলে না। চিকিৎসার সিদ্ধান্ত ডাক্তারের সঙ্গে।',
  scenes: [
    {
      id: 'cg-onset',
      title: 'জুড়িয়ে যাওয়া চা',
      beat: 'onset',
      lens: 'inside',
      setting: 'any',
      state: start('sebaghor', 'wide', { away: without('hero', 'mother'), stretch: 0, poses: { hero: 'sit', mother: 'abed' } }),
      segments: [
        { text: 'ছয় বছর আগে মায়ের স্ট্রোক হয়েছিল। সেই থেকে হালিমা মায়ের পাশে।', ev: [], cue: { ease: 4 } },
        { text: 'গরম চা। একটু বসি।', ev: [], ...carer, cue: { view: 'tea' } },
        { text: 'টুং। টুং।', ev: [], cue: { view: 'bell', stage: { glow: ['bell'] } } },
        { text: 'মা রে, একটু কাত করে দিবি?', ev: [], ...mother, cue: { view: 'mother', stage: { glow: [], poses: { hero: 'toRight' } } } },
        { text: 'ফিরে এসে দেখে, চা জুড়িয়ে গেছে।', ev: [], cue: { view: 'tea', stage: { glow: [], stretch: 0.2 } } },
        { text: 'থাক। পরে খাব।', ev: [], ...carer, cue: { view: 'face', stage: { glow: [], stretch: 0.2, poses: { hero: 'tired' } } } },
        { text: 'জানালায় জমে থাকা প্রতিটা কাপ তার না পাওয়া একটু সময়।', ev: [], cue: { view: 'sill', ease: 4, stage: { stretch: 0.9 } } },
      ],
    },
    {
      id: 'cg-night',
      title: 'রাতেও কান খোলা',
      beat: 'body',
      lens: 'inside',
      setting: 'any',
      state: start('sebaraat', 'wide', { away: nightWithout('hero', 'mother'), stretch: 0.9, poses: { hero: 'doze', mother: 'side' } }),
      segments: [
        { text: 'রাত। মা একটু নড়লেই হালিমার ঘুম ভাঙে।', ev: ['owh-caregiver'], cue: { ease: 4 } },
        {
          text: 'পড়ে গেল? শ্বাস নিচ্ছে তো?',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { stretch: 0.9, thoughts: ['শ্বাস নিচ্ছে তো?'], poses: { hero: 'toRight' } } },
        },
        { text: 'কান পেতে থাকলে জেগে থাকার জায়গাগুলো থামে না।', ev: sourcesOf('wide-awake'), cue: moment('wide-awake') },
        { text: 'ঘাড় আর কাঁধ শক্ত হয়ে থাকে।', ev: sourcesOf('muscles-tight'), cue: moment('muscles-tight') },
        { text: 'চাপ অনেক দিন চললে শরীর ক্ষয় হয়। এই সাড়ায় কর্টিসলও থাকে।', ev: sourcesOf('cortisol'), cue: moment('cortisol') },
      ],
      interaction: {
        type: 'find',
        target: 'adrenals',
        prompt: 'কর্টিসল কোথা থেকে আসে? খুঁজে স্পর্শ করুন।',
        success: 'ঠিক। এটা অ্যাড্রিনাল গ্রন্থি, কিডনির ওপরে বসে থাকে।',
      },
      note: 'কর্টিসল খারাপ হরমোন নয়, রোজ লাগে। ছবিটা কারও শরীরের মাপ নয়।',
    },
    {
      id: 'cg-brother',
      title: 'তুই তো বাড়িতেই থাকিস',
      beat: 'belief',
      lens: 'outside',
      setting: 'any',
      state: start('sebaghor', 'three', {
        away: without('hero', 'mother', 'near'),
        stretch: 0.6,
        poses: { hero: 'toLeft', mother: 'abed', near: 'standing' },
      }),
      segments: [
        { text: 'ঢাকা থেকে মালেক এল। হাতে ফল, থাকবে এক বেলা।', ev: [], cue: { ease: 4 } },
        { text: 'মা তো ভালোই আছে! চাদর পরিষ্কার, চুল আঁচড়ানো।', ev: [], ...brother, cue: { view: 'near' } },
        {
          text: 'তুই তো বাড়িতেই থাকিস। তোর আর কষ্ট কী!',
          ev: [],
          ...brother,
          cue: { view: 'three', stage: { stretch: 0.8, poses: { hero: 'low' } } },
        },
        {
          text: 'একবারও জিজ্ঞেস করল না, আমি কেমন আছি।',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { stretch: 0.9, thoughts: ['আমি কেমন আছি?'], poses: { hero: 'low' } } },
        },
        { text: 'পরিষ্কার চাদরটা নিজে থেকে পরিষ্কার হয়নি।', ev: [], cue: { view: 'mother', stage: { stretch: 0.9, thoughts: [] } } },
        {
          text: 'সেবার কাজ বেশি পড়ে মেয়ে, বউ আর বোনের ঘাড়ে।',
          ev: ['korail-carers-2022', 'bd-carers-2025', 'owh-caregiver'],
          cue: { view: 'sill' },
        },
        { text: 'তবে অনেক স্বামী আর ছেলেও সেবা করেন। তাঁরাও ক্লান্ত হন।', ev: ['bd-carers-2025'], cue: { view: 'three' } },
        {
          id: 'cg-brother-7b',
          text: 'কোথাও সেবা করে একটা শিশুও। তার স্কুল আর খেলা যেন না হারায়। একজন শিক্ষককে জানান।',
          ev: ['nhs-young-carers'],
          cue: { view: 'wide' },
        },
      ],
      interaction: {
        type: 'compare',
        prompt: 'একই ঘর। যে এক বেলা আসে, আর যে রোজ থাকে, দুজনের ভেতরটা মিলিয়ে দেখুন।',
        a: { label: 'এক বেলার অতিথি', physiology: calm },
        b: { label: 'রোজকার সেবাকারী', physiology: rising },
        cue: { view: 'body' },
      },
      note: 'মিনিটের স্পন্দনগুলো শুধু বোঝানোর জন্য নেওয়া উদাহরণ।',
    },
    {
      id: 'cg-snap',
      title: 'একবার গলা চড়ল',
      beat: 'urge',
      lens: 'inside',
      setting: 'any',
      state: start(
        'sebaghor',
        'pair',
        { away: without('hero', 'mother'), stretch: 1, glow: ['bell'], poses: { hero: 'tired', mother: 'abed' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'এক দুপুরে পাঁচবার ডাক পড়ল।', ev: [] },
        { text: 'আর কতবার উঠব আমি!', ev: [], ...carer, cue: { view: 'face', stage: { stretch: 1, glow: [], poses: { hero: 'tense' } } } },
        { text: 'রাগে বুক, ঘাড়, মুখ গরম হয়ে ওঠে।', ev: [...sourcesOf('anger-rises'), 'nhs-anger'], cue: moment('anger-rises') },
        {
          text: 'মা চুপ করে গেলেন। সেদিন আর পানি চাইলেন না।',
          ev: [],
          cue: { ...leave('mother', { stretch: 1, poses: { hero: 'absent', mother: 'abed' } }, { body: 'rest' }) },
        },
        { text: 'মেয়েটাকে আর কত ডাকব? পানি না খেলেও চলে।', ev: [], ...mothers },
        {
          text: 'মায়ের সঙ্গে এভাবে কথা বললাম!',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { stretch: 1, thoughts: ['আমি খারাপ মেয়ে'], poses: { hero: 'ashamed' } } },
        },
        {
          text: 'যাঁরা সেবা করেন, রাগ আর অপরাধবোধ তাঁদের অনেকেরই আসে।',
          ev: ['alz-carers', 'korail-carers-2022'],
          cue: { view: 'body', stage: { stretch: 1, thoughts: [], poses: { hero: 'low' } } },
        },
        {
          text: 'রাগ মানে ভালোবাসা নেই, তা নয়। তবে রাগটা মায়ের ওপর পড়তে দেওয়া যায় না।',
          ev: ['mind-carers-mind', 'fca-frustration'],
          cue: { view: 'pair', ease: 5, stage: { stretch: 1, poses: { hero: 'toRight' } } },
        },
        {
          text: 'মা নিরাপদে থাকলে একটু পাশের ঘরে যান। তারপর কাউকে ফোন করুন।',
          ev: ['fca-frustration', 'alz-behaviour'],
          cue: { view: 'wide', ease: 5, stage: { stretch: 0.9, poses: { hero: 'loosen' } } },
        },
      ],
      interaction: {
        type: 'settle',
        prompt: 'হালিমার সঙ্গে শ্বাস ধীরে ছাড়ুন। রাগ নামার সময় দিন।',
        done: 'রাগটা নামল। এবার মায়ের কাছে গিয়ে বলা যায়, “মা, পানি আনি?”',
        rates: [104, 96, 88, 80, 74],
        note: 'মাথা ঘুরলে থামুন। স্পন্দনের সংখ্যাগুলো উদাহরণ।',
        cue: { view: 'body', stage: { stretch: 0.8, thoughts: [], poses: { hero: 'loosen', mother: 'abed' } } },
      },
    },
    {
      id: 'cg-notice',
      title: 'তোর চা তো বরফ',
      beat: 'companion',
      lens: 'outside',
      setting: 'any',
      state: start('sebaghor', 'three', {
        away: without('hero', 'mother', 'by'),
        stretch: 1,
        poses: { hero: 'tired', mother: 'asleep', by: 'wonder' },
      }),
      segments: [
        { text: 'পাশের বাড়ির ফিরোজা মাকে দেখতে এসে কাপগুলো দেখলেন।', ev: [], cue: { ease: 4 } },
        {
          text: 'তোর চা তো বরফ রে! শেষ কবে গরম খেয়েছিস?',
          ev: [],
          ...friend,
          cue: { view: 'by', stage: { stretch: 1, poses: { by: 'standing', hero: 'toLeft' } } },
        },
        {
          text: 'মাথাব্যথা, খিটখিটে লাগা, ঘুম কম। সবই নিজের খাতায় “পরে”।',
          ev: ['owh-caregiver'],
          cue: { view: 'face', stage: { stretch: 1, thoughts: ['পরে দেখাব'] } },
        },
        { text: 'শরীর যেন চলে না। এটা আলসেমি নয়।', ev: [...sourcesOf('low-energy'), 'owh-caregiver'], cue: moment('low-energy') },
        {
          text: 'লম্বা চাপে মন ভেঙে পড়া, দুশ্চিন্তা ও অসুখের ঝুঁকি বাড়ে।',
          ev: ['owh-caregiver', 'medline-caregiver'],
          cue: leave('body', { stretch: 1, poses: { hero: 'low', by: 'standing' } }, { body: 'low' }),
        },
        {
          text: 'মায়ের সেবা বড় কাজ। তোর শরীরটাও আল্লাহর আমানত।',
          ev: [],
          ...friend,
          cue: { ...leave('by', { stretch: 1, poses: { by: 'standing', hero: 'toLeft' } }) },
        },
        { id: 'cg-notice-6b', text: 'কাল প্রেশার মাপাতে নিয়ে যাব।', ev: [], ...friend, ...friend, cue: { view: 'three', ease: 5 } },
      ],
    },
    {
      id: 'cg-nurse',
      title: 'চল্লিশ নম্বর রোগী',
      beat: 'thoughts',
      lens: 'outside',
      setting: 'urban',
      state: start('ward', 'row', { poses: { nurse: 'stayRight', patient: 'abed' } }),
      segments: [
        { text: 'সেবা যাঁদের চাকরি, তাঁরাও মানুষ। নার্স লুবনার সকাল।', ev: [], cue: { ease: 4 } },
        { text: 'চল্লিশ নম্বর রোগী। চল্লিশ নম্বর হাসি।', ev: [], cue: { view: 'number' } },
        { text: 'কেমন আছেন চাচা? ব্যথা কমেছে?', ev: [], ...nurse, cue: { view: 'pair' } },
        { text: 'ফোনে মেয়ে লিখেছে, “মা, কখন আসবে?”', ev: [], cue: { view: 'phone' } },
        {
          text: 'উত্তর দেওয়ার মতো আর কিছু বাকি নেই।',
          ev: [],
          ...nurses,
          cue: { view: 'face', stage: { thoughts: ['আর কিছু নেই'], poses: { nurse: 'footing' } } },
        },
        {
          text: 'কাজের লম্বা চাপে ভেতরটা ফুরিয়ে আসা। নাম বার্নআউট। এটাকে রোগ ধরা হয় না।',
          ev: ['who-burnout', ...sourcesOf('low-energy')],
          cue: moment('low-energy'),
        },
        {
          text: 'করোনার সময় চার হাসপাতালের জরিপে অর্ধেক বা তার বেশি ডাক্তার-নার্সের দুশ্চিন্তার লক্ষণ ছিল।',
          ev: ['bmjopen-hcw-2024'],
          cue: leave('row', { poses: { nurse: 'stayRight' } }, { ease: 5 }),
        },
        { text: 'শুধু “মন শক্ত করুন” যথেষ্ট নয়। কাজের চাপ কমানো হাসপাতালেরও দায়িত্ব।', ev: ['who-work'], cue: { view: 'pair', ease: 5 } },
      ],
      note: '২০২১ সালের অনলাইন জরিপ, ইংরেজি প্রশ্নে। করোনার আগে কত ছিল, জানা নেই।',
    },
    {
      id: 'cg-doctor',
      title: 'আপনি কেমন আছেন?',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'toRight', doctor: 'listen' } }),
      segments: [
        { text: 'মায়ের ওষুধের জন্য এসেছেন। আপনি কেমন আছেন?', ev: ['owh-caregiver'], ...doctor, cue: { view: 'doctor' } },
        { text: 'ছয় বছরে এই প্রথম কেউ জিজ্ঞেস করল।', ev: [], ...inner, cue: { view: 'face', ease: 5, stage: { poses: { hero: 'wipe' } } } },
        {
          text: 'সব ক্লান্তি মনের নয়। রক্ত কম, থাইরয়েড বা ডায়াবেটিসও হতে পারে। দেখে নিই।',
          ev: ['nhs-tiredness'],
          ...doctor,
          cue: { view: 'talk', stage: { poses: { hero: 'sit' } } },
        },
        {
          text: 'প্রেশার বেশি হলে সাধারণত টের পাওয়া যায় না। তাই মাপতে হয়।',
          ev: ['nhs-high-bp'],
          cue: { view: 'pair', stage: { glow: ['pressure'] } },
        },
        {
          text: 'ডাক্তারকে বলুন, আপনি ঘরে কারও সেবা করেন।',
          ev: ['owh-caregiver', 'nidirect-carer'],
          cue: { view: 'wide', stage: { glow: [] } },
        },
        {
          text: 'দুই সপ্তাহের বেশি মন খারাপ, কিছুই ভালো না লাগা? তখনও ডাক্তার দেখান।',
          ev: ['nhs-low-mood'],
          cue: { view: 'face', stage: { poses: { hero: 'low' } } },
        },
        {
          id: 'cg-doctor-6b',
          text: 'একদিন সেবা থামে। তখন শোক, ফাঁকা লাগা, এমনকি স্বস্তিও আসতে পারে। এতে দোষ নেই।',
          ev: ['mariecurie-after-caring'],
          cue: { view: 'pair', stage: { poses: { hero: 'sit' } } },
        },
        {
          text: 'নিজের বা যাঁর সেবা করেন তাঁর ক্ষতি করে ফেলার ভয় হলে এখনই ৯৯৯।',
          ev: ['bd-999', 'nhs-suicidal-thoughts'],
          cue: { overlay: 'emergency' },
        },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { overlay: 'alone' } },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনি বা চেনা কেউ কি কারও সেবা করেন? কোনটা মেলে?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'ছোট কথায় রেগে যাই',
            cue: { view: 'face' },
            reply: 'অনেক সেবাকারীর হয়। আজ কাউকে বলুন, আর একটা কাজ অন্যকে দিন।',
            evidence: ['owh-caregiver', 'alz-carers'],
          },
          {
            text: 'ঘুম হয় না, মাথা ধরে থাকে',
            cue: { view: 'talk' },
            reply: 'নিজের জন্যও ডাক্তার দেখান। প্রেশারটা মাপান।',
            evidence: ['owh-caregiver', 'nhs-high-bp'],
          },
          {
            text: 'বিরতি নিলে অপরাধী লাগে',
            cue: { view: 'pair' },
            reply: 'বিরতি নেওয়া মানে ফেলে যাওয়া নয়। নিজের জন্য সময় চাওয়া স্বার্থপরতাও নয়।',
            evidence: ['mind-carers-mind', 'mind-carers-support'],
          },
          {
            text: 'আমার নয়, চেনা কারও',
            cue: { view: 'wide' },
            reply: 'জিজ্ঞেস করুন, “তুমি কেমন আছ?” তারপর একটা কাজ নিয়ে নিন।',
            evidence: ['nhs-helping-others', 'alz-carers'],
          },
        ],
      },
    },
    {
      id: 'cg-list',
      title: 'কাজের তালিকা',
      beat: 'steps',
      lens: 'outside',
      setting: 'any',
      state: start('sebaghor', 'room', {
        away: without('hero', 'mother', 'near'),
        stretch: 1,
        poses: { hero: 'toLeft', mother: 'abed', near: 'paper' },
      }),
      segments: [
        { text: 'হালিমা এক দিনের সব কাজ লিখল। মালেক গুনতে গুনতে থেমে গেল।', ev: [], cue: { ease: 4 } },
        { text: 'এত কিছু? আমি তো জানতামই না।', ev: [], ...brother, cue: { view: 'near' } },
        {
          text: '“কিছু লাগলে বোলো” নয়। কে কোন কাজটা নেবে, নাম ধরে ঠিক করুন।',
          ev: ['alz-carers', 'medline-caregiver'],
          cue: { view: 'three' },
        },
        { text: 'মা, তোমার কোনটা কেমন চাই?', ev: [], ...carer, cue: { view: 'pair', stage: { stretch: 1, poses: { hero: 'toRight' } } } },
        { text: 'গোসলটা তুই করাস। ওষুধটা মালেক আনুক।', ev: [], ...mother, cue: { view: 'mother' } },
      ],
      interaction: {
        type: 'touch',
        prompt: 'কোন কাজটা অন্য কেউ নিতে পারে? একে একে স্পর্শ করুন।',
        note: 'এটা একটা উদাহরণ। আপনার বাড়ির ভাগ আপনাদের মতো হবে।',
        done: 'চারটা কাজ চারভাবে ভাগ হলো। জানালার কাপগুলো কমে গেল।',
        cue: { view: 'touch', stage: { away: without('mother'), stretch: 0.1, glow: ['shared'] } },
        from: { stretch: 1 },
        spots: [
          {
            mark: 'bag',
            name: 'ওষুধের ব্যাগ',
            reply: 'মাসের ওষুধ কেনা আর হিসাব রাখা: মালেক।',
            evidence: ['alz-carers'],
            cue: { view: 'touch' },
          },
          { mark: 'tiffin', name: 'দুপুরের খাবার', reply: 'সপ্তাহে দুই দিন রান্না: ফিরোজা।', evidence: ['nia-care'], cue: { view: 'touch' } },
          {
            mark: 'basin',
            name: 'গোসল করানো',
            reply: 'এটা দুজনে মিলে। মা যাকে চান, সে থাকবে।',
            evidence: ['nia-care'],
            cue: { view: 'touch' },
          },
          {
            mark: 'lamp',
            name: 'শুক্রবারের রাত',
            reply: 'রাত জাগবে মালেক। হালিমা পুরো রাত ঘুমাবে।',
            evidence: ['nidirect-carer'],
            cue: { view: 'touch' },
          },
        ],
      },
    },
    {
      id: 'cg-one-night',
      title: 'এক রাত, ভাইয়ের চোখে',
      beat: 'clear-thinking',
      lens: 'outside',
      setting: 'any',
      state: start('sebaraat', 'wide', {
        away: nightWithout('mother', 'up', 'asleep'),
        stretch: 0.6,
        poses: { up: 'tired', mother: 'side' },
      }),
      segments: [
        { text: 'শুক্রবার রাত। আজ চেয়ারে মালেক।', ev: [], cue: { ease: 4 } },
        { text: 'টুং। একটা। টুং। দেড়টা। টুং। তিনটা।', ev: [], cue: { view: 'bell', stage: { stretch: 0.7, glow: ['bell'] } } },
        {
          text: 'ঘাড় ধরে গেছে। ও প্রতি রাতে এটা করে?',
          ev: [],
          ...watcher,
          cue: { view: 'face', stage: { stretch: 0.8, glow: [], thoughts: ['প্রতি রাতে?'], poses: { up: 'neck' } } },
        },
        {
          text: 'পাশের ঘরে হালিমা। অনেক দিন পর পুরো একটা রাত ঘুম।',
          ev: ['nidirect-carer'],
          cue: { view: 'sleep', ease: 4, stage: { stretch: 0.8, thoughts: [] } },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'সকালে বোনকে কী বললে সত্যিই কাজে লাগে?',
        cue: { view: 'wide' },
        options: [
          {
            text: 'তুই কত মহান রে!',
            fits: false,
            cue: { view: 'sill', stage: { stretch: 0.9 } },
            reply: 'শুনতে ভালো। কিন্তু একটা কাজও কমল না।',
            evidence: ['alz-carers'],
          },
          {
            text: 'কিছু লাগলে বলিস।',
            fits: false,
            cue: { view: 'sill', stage: { stretch: 0.9 } },
            reply: 'চাওয়ার কাজটাও ওর ঘাড়েই রইল।',
            evidence: ['alz-carers', 'medline-caregiver'],
          },
          {
            text: 'প্রতি শুক্রবারের রাতটা আমার।',
            fits: true,
            cue: { view: 'sill', stage: { stretch: 0.3 } },
            reply: 'একটা নির্দিষ্ট কাজ, নির্দিষ্ট দিনে। কাপ কমল।',
            evidence: ['nidirect-carer', 'alz-carers'],
          },
          {
            text: 'বস। বল, তুই কেমন আছিস?',
            fits: true,
            cue: { view: 'sill', stage: { stretch: 0.3 } },
            reply: 'মায়ের কথা সবাই জিজ্ঞেস করে। এবার ওর কথা।',
            evidence: ['nhs-helping-others', 'mind-carers-support'],
          },
        ],
      },
    },
    {
      id: 'cg-close',
      title: 'এক কাপ গরম চা',
      beat: 'hope',
      lens: 'outside',
      setting: 'any',
      state: start('sebaghor', 'wide', {
        away: without('hero', 'mother'),
        stretch: 0.1,
        glow: ['tea'],
        poses: { hero: 'sit', mother: 'abed' },
      }),
      segments: [
        { text: 'মা এখনো অসুস্থ। কাজও শেষ হয়নি।', ev: [], cue: { ease: 4 } },
        { text: 'তোর চা খা আগে, মা। আমি একটু পরে ডাকব।', ev: [], ...mother, cue: { view: 'mother' } },
        { text: 'আজ চা-টা গরম।', ev: [], ...inner, cue: { view: 'tea', ease: 4 } },
        {
          text: 'যিনি সেবা করেন, তাঁরও সেবা লাগে।',
          ev: ['nia-care', 'mind-carers'],
          cue: { view: 'pair', stage: { stretch: 0.1, glow: ['tea'], poses: { hero: 'toRight' } } },
        },
        { text: 'কোথায় যাবেন না জানলে স্বাস্থ্য বাতায়ন, ১৬২৬৩।', ev: ['bd-16263'] },
        { text: 'আজ একজন সেবাকারীকে জিজ্ঞেস করুন, “তুমি কেমন আছ?”', ev: ['nhs-helping-others'], cue: { view: 'wide', ease: 5 } },
      ],
    },
  ],
  keyTerms: [
    {
      term: 'সেবাকারীর চাপ',
      en: 'Caregiver stress',
      meaning: 'লম্বা সময় কারও সেবা করতে করতে শরীর ও মনে জমা চাপ। এটা দুর্বলতা নয়।',
      evidence: ['owh-caregiver'],
    },
    {
      term: 'বার্নআউট',
      en: 'Burn-out',
      meaning: 'কাজের লম্বা চাপ সামলানো না গেলে ভেতরটা ফুরিয়ে আসা। বিশ্ব স্বাস্থ্য সংস্থা একে রোগ ধরে না।',
      evidence: ['who-burnout'],
    },
    {
      term: 'কর্টিসল',
      en: 'Cortisol',
      meaning: 'কিডনির ওপরের গ্রন্থির হরমোন। রোজ লাগে। চাপ লম্বা হলে শরীরের ভার বাড়ে।',
      evidence: ['mcewen-2019', 'statpearls-cortisol'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'সেবা করতে করতে রাগ এলে সেটা কী বোঝায়?',
      options: ['মানুষটাকে আর ভালোবাসে না', 'চাপ জমেছে, এখন একটু সরে শান্ত হওয়া দরকার', 'সে খারাপ মানুষ'],
      answer: 1,
      explain: 'রাগ অনেক সেবাকারীর আসে। রাগ কারও ওপর পড়ার আগে সরে দাঁড়ান, তারপর কাউকে বলুন।',
      scene: 'cg-snap',
      evidence: ['alz-carers', 'fca-frustration'],
    },
    {
      id: 'q2',
      question: 'কোন কথাটা সেবাকারীর একটা কাজ সত্যিই কমায়?',
      options: ['“কিছু লাগলে বোলো।”', '“তুমি কত মহান!”', '“শুক্রবারের রাতটা আমি থাকব।”'],
      answer: 2,
      explain: 'নির্দিষ্ট কাজ, নির্দিষ্ট দিন। তাহলে তাঁকে আর চাইতে হয় না।',
      scene: 'cg-one-night',
      evidence: ['alz-carers', 'nidirect-carer'],
    },
    {
      id: 'q3',
      question: 'সব সময় ক্লান্ত লাগলে আগে কী করবেন?',
      options: ['ধরে নেবেন এটা মনের ব্যাপার', 'ডাক্তারকে দেখাবেন, আর বলবেন যে আপনি কারও সেবা করেন', 'আরও চা খাবেন'],
      answer: 1,
      explain: 'ক্লান্তির কারণ শরীরেও থাকতে পারে। তাই আগে দেখানো দরকার।',
      scene: 'cg-doctor',
      evidence: ['nhs-tiredness', 'owh-caregiver'],
    },
  ],
  today: 1,
  summary: [
    { text: 'জমে থাকা কাপগুলো হালিমার না পাওয়া সময়।', still: 'cg-onset-7' },
    { text: 'রাগ এলে সরে দাঁড়ান, তারপর কাউকে বলুন।', still: 'cg-snap-9' },
    { text: 'নির্দিষ্ট একটা কাজ নিন, নির্দিষ্ট দিনে।', still: 'cg-list-3' },
    { text: 'যিনি সেবা করেন, তাঁরও সেবা লাগে।', still: 'cg-close-3' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'রাগের দৃশ্যে কোনো আঘাত নেই। মা নিরাপদে থাকলে তবেই ঘর ছাড়ার কথা বলা হয়।',
    'মাকে কখনো বোঝা বলা হয় না; তাঁর নিজের কথা ও ইচ্ছা আছে।',
    'মায়ের চিকিৎসা, নড়াচড়া বা ওষুধ নিয়ে কোনো পরামর্শ নেই।',
    'করোনাকালের জরিপের সংখ্যা এখনকার হিসাব নয়।',
  ],
  casting: { chamber: { hero: 'rahima', near: 'khala' } },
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
    { version: '0.1.0', date: '2026-12-23', note: 'প্রথম খসড়া: সেবাকারীর ক্লান্তি, রাগ ও কাজ ভাগ।' },
    { version: '0.2.0', date: '2026-12-23', note: 'ছোট সেবাকারী আর সেবা শেষ হওয়ার পরের কথা নিয়ে দুই লাইন যোগ। চালিয়ে দেখা হয়নি।' },
    {
      version: '0.3.0',
      date: '2026-12-24',
      note: 'ছবি পালিশ: রাগের পরে লজ্জা, প্রশ্ন শুনে চোখ মোছা, ফুরিয়ে আসা শরীরের ভেতরে, কথাটা যাকে লাগে তার মুখ। তথ্যে নতুন কিছু নেই।',
    },
  ],
};
