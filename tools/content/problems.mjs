/**
 * Problem by problem: which signs of the body belong to it, what is seen from outside, where the same spot leads inside.
 *
 *   node tools/content/problems.mjs          writes src/content/problems.json and docs/body-coverage.md
 *   node tools/content/problems.mjs --check  fails when either is out of date
 *
 * The words for each sign live once, in src/content/inside.json. Here stands only which sign belongs to which problem,
 * and the source that says so. A sign without a source for that problem goes to `todo` (a source exists, not shown yet)
 * or to `left` (no good source, or it does not belong). How it is used: docs/body-scene.md.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { shapeOf } from '../../src/body/picture.mjs';

const root = new URL('../../', import.meta.url);
const read = (p) => JSON.parse(readFileSync(new URL(p, root), 'utf8'));
const inside = read('src/content/inside.json'),
  topics = read('src/content/topics.json');

/** What the brain does: moment, words, sources. Shared by problems where the same thing happens. */
const BRAIN = {
  fear: ['alarm-brain', 'ঘটনা ঘটেনি। তবু মস্তিষ্ক বিপদ ধরে নিল।', 'kyriakoulis-2025 goldstein-2013'],
  cue: ['alarm-brain', 'জিনিসটা চোখে পড়তেই মস্তিষ্ক বিপদ ধরে নিল।', 'kyriakoulis-2025 nhs-phobias'],
  judged: ['alarm-brain', 'ছোট হওয়ার ভয়ও মস্তিষ্কের কাছে বিপদ।', 'dickerson-2008'],
  low: ['thinking-dims', 'একটা জায়গা নয়, কয়েকটা জালের যোগাযোগ বদলায়।', 'kaiser-2015'],
  sad: ['memory-rings', 'মন খুব ভার হলে কষ্টের স্মৃতি আগে মনে আসতে পারে।', 'kohler-2015'],
  dims: ['thinking-dims', 'চাপে গুছিয়ে ভাবা কঠিন হয়। বিপদটাই আগে চোখে পড়ে।', 'yang-2018 arnsten-2009'],
  guard: ['on-guard', 'মস্তিষ্ক সারাক্ষণ বিপদ খোঁজে। এটা নিজেকে বাঁচানোর উপায়।', 'cleveland-hypervigilance'],
  night: ['wide-awake', 'ঘুম কম হলে ভয়ের জায়গা বেশি সাড়া দেয়।', 'goldstein-2013 motomura-2013'],
  reminder: ['memory-rings', 'টুকরো স্মৃতি বেজে ওঠে, তারিখ ছাড়া।', 'brewin-2018'],
  pull: ['pull', 'টানের পথ জেগে ওঠে। চাওয়া বাড়ে, আনন্দ তত নয়।', 'berridge-robinson-2016'],
  hurt: ['body-watched', 'মনের আঘাতে এমন কিছু জায়গা জাগে, যা শরীরের ব্যথায়ও জাগে।', 'kross-2011'],
  body: ['body-watched', 'শরীরের ছোট খবরও মস্তিষ্কে বড় হয়ে পৌঁছায়।', 'khalsa-2018 rcpsych-mus'],
};
/** What the messengers do. Never one hormone for one illness. */
const HORMONE = {
  fast: ['adrenaline', 'স্নায়ু আর অ্যাড্রিনালিন সারা শরীরকে তৈরি করে।', 'openstax-adrenal statpearls-stress'],
  slow: ['slow-hormones', 'চাপ চলতে থাকলে কর্টিসলও বাড়ে। ওঠে ধীরে, নামেও ধীরে।', 'dickerson-kemeny-2004 apa-stress'],
  judged: ['cortisol', 'কেউ বিচার করছে মনে হলে কর্টিসল বেশি বাড়তে দেখা গেছে।', 'dickerson-kemeny-2004 dickerson-2008'],
  low: ['cortisol', 'কারও কর্টিসল একটু বেশি থাকে, সবার নয়।', 'stetler-miller-2011'],
  want: ['pull', 'ডোপামিন বলে: চাই। ভালো লাগবে, এ কথা দেয় না।', 'berridge-robinson-2016'],
  night: ['slow-hormones', 'রাতে কর্টিসল নামে, মেলাটোনিন ওঠে। চাপ আর আলো বাধা দেয়।', 'mcewen-2019 statpearls-melatonin'],
};

/** spot on the body, and which columns of the table the sign fills: outside, inside. */
const SIGNS = {
  dizzy: ['head', 'posture', 'lungs'],
  'hot-head': ['head', 'posture', 'muscle'],
  'tight-head': ['head', 'face', 'muscle'],
  foggy: ['head', 'posture', 'brain'],
  throat: ['neck', 'face', 'throat'],
  'dry-mouth': ['face', 'face', 'throat'],
  jaw: ['face', 'face', 'muscle'],
  ringing: ['head', 'posture', 'brain'],
  blush: ['face', 'skin', 'hormone'],
  pounding: ['chest', 'hands', 'heart'],
  'chest-tight': ['chest', 'hands', 'lungs'],
  breath: ['chest', 'face', 'lungs'],
  belly: ['belly', 'posture', 'gut'],
  bowel: ['belly', 'posture', 'gut'],
  urine: ['belly', 'posture', 'bladder'],
  appetite: ['belly', 'posture', 'appetite'],
  numb: ['hands', 'hands', 'nerve'],
  shaking: ['hands', 'hands', 'muscle'],
  aches: ['back', 'posture', 'muscle'],
  tired: ['whole', 'posture', 'muscle'],
  'blood-faint': ['whole', 'face', 'heart'],
  dying: ['whole', 'posture', 'heart'],
  unreal: ['face', 'eyes', 'brain'],
  alone: ['whole', 'posture', 'brain'],
  sleepless: ['face', 'eyes', 'sleep'],
  anger: ['face', 'face', 'heart'],
  startle: ['face', 'eyes', 'brain'],
  tears: ['face', 'eyes', 'throat'],
  flat: ['face', 'face', 'brain'],
  'worry-loop': ['head', 'posture', 'brain'],
  nightmare: ['whole', 'posture', 'sleep'],
  sweat: ['hands', 'skin', 'nerve'],
  goosebumps: ['hands', 'skin', 'nerve'],
  twitch: ['face', 'eyes', 'nerve'],
  'dry-eyes': ['face', 'eyes', 'sleep'],
  'blocked-nose': ['face', 'nose', 'throat'],
  'smell-memory': ['face', 'nose', 'brain'],
  constipation: ['belly', 'posture', 'gut'],
  period: ['belly', 'posture', 'sex'],
  desire: ['whole', 'posture', 'sex'],
  'body-guard': ['belly', 'posture', 'sex'],
  'hot-flush': ['face', 'skin', 'sex'],
  'cold-slow': ['chest', 'skin', 'heart'],
  'raw-hands': ['hands', 'hands', 'brain'],
  'wet-bed': ['belly', 'posture', 'bladder'],
  growing: ['face', 'skin', 'throat'],
};
const OUT = { face: 'মুখ', eyes: 'চোখ', nose: 'নাক', skin: 'ত্বক, ঘাম', hands: 'হাত', posture: 'ভঙ্গি' };
const IN = {
  brain: 'মস্তিষ্ক',
  hormone: 'হরমোন',
  heart: 'হৃৎপিণ্ড',
  lungs: 'ফুসফুস',
  throat: 'গলা',
  gut: 'পেট',
  muscle: 'পেশি',
  nerve: 'স্নায়ু',
  bladder: 'মূত্রথলি',
  sleep: 'ঘুম',
  appetite: 'খিদে',
  sex: 'যৌন, মাসিক',
};
/** The owner named brain, hormones, heart, lungs, nose and the outside. These columns are our additions. */
const OURS = ['throat', 'gut', 'muscle', 'nerve', 'bladder', 'sleep', 'appetite', 'sex', 'eyes', 'skin'];

const P = {
  // --- mind and sleep
  'panic-inside': {
    brain: 'fear',
    hormone: 'fast',
    signs: {
      pounding: 'nhs-anxiety-fear-panic nhs-wales-panic',
      breath: 'nhs-anxiety-fear-panic msd-hyperventilation',
      dizzy: 'msd-hyperventilation meuret-ritz-2010',
      numb: 'nhs-anxiety-fear-panic msd-hyperventilation',
      shaking: 'nhs-anxiety-fear-panic',
      dying: 'nhs-anxiety-fear-panic baker-2022',
      sweat: 'nhs-anxiety-fear-panic mind-anxiety-symptoms',
    },
  },
  'panic-attack': {
    brain: 'fear',
    hormone: 'fast',
    signs: {
      'chest-tight': 'nhs-anxiety-fear-panic',
      pounding: 'nhs-anxiety-fear-panic mccorry-2007',
      breath: 'msd-hyperventilation',
      dizzy: 'msd-hyperventilation meuret-ritz-2010',
      numb: 'msd-hyperventilation',
      belly: 'nhs-anxiety-fear-panic apa-stress',
      tired: 'nhs-wales-panic',
      sweat: 'nhs-anxiety-fear-panic mind-anxiety-symptoms',
    },
  },
  tension: {
    brain: 'fear',
    hormone: 'slow',
    signs: {
      'hot-head': 'hossain-2025',
      'tight-head': 'hossain-2025 apa-stress',
      aches: 'nice-gad-assess apa-stress',
      belly: 'nhs-gad who-anxiety',
      sleepless: 'nhs-gad richards-2020',
      appetite: 'hossain-2025',
      dizzy: 'nhs-gad',
      'worry-loop': 'nhs-gad',
      urine: 'mind-anxiety-symptoms',
      sweat: 'mind-anxiety-symptoms',
      twitch: 'nhs-twitching',
      period: 'cleveland-stress-period',
    },
  },
  unreality: {
    brain: ['far-away', 'শরীরের খবর পড়ার জায়গা কম সাড়া দিতে দেখা গেছে।', 'medford-2016'],
    hormone: 'fast',
    signs: {
      unreal: 'nhs-dissociative msd-dpdr',
      pounding: 'openstax-adrenal carter-goldstein-2015',
      sleepless: 'sleep-dissociation-2015',
    },
  },
  'sleep-paralysis': {
    brain: ['asleep', 'মন জাগল। স্বপ্নের ঘুমের পেশি-ঢিলা ভাব তখনো কাটেনি।', 'cleveland-sleep-paralysis'],
    signs: {
      nightmare: 'nhs-sleep-paralysis cleveland-sleep-paralysis',
      'chest-tight': 'nhs-sleep-paralysis olunu-2018',
      sleepless: 'nhs-sleep-paralysis nhs-insomnia',
    },
    left: { hormone: 'কোনো হরমোনকে এর কারণ বলার ভালো সূত্র নেই।' },
  },
  nightmares: {
    brain: ['dreaming', 'স্বপ্নের ঘুমে ছবি আর আবেগের জায়গা জেগে থাকে।', 'nir-tononi-2010 sharon-2024'],
    hormone: ['nerve-rush', 'ঘুম ভাঙতেই স্নায়ু সতর্ক, বুক ধড়ফড়।', 'statpearls-stress cleveland-nightmare'],
    signs: {
      nightmare: 'nhs-nightmares cleveland-nightmare',
      pounding: 'cleveland-nightmare',
      breath: 'cleveland-nightmare',
      sleepless: 'nhs-nightmares nhs-insomnia',
      sweat: 'cleveland-nightmare',
      goosebumps: 'cleveland-goosebumps',
    },
  },
  'low-mood': {
    place: 'uthan',
    brain: 'low',
    hormone: 'low',
    signs: {
      flat: 'nhs-depression-symptoms',
      tired: 'nhs-depression-symptoms who-depression',
      sleepless: 'nhs-depression-symptoms',
      appetite: 'nhs-depression-symptoms who-depression',
      aches: 'nhs-depression-symptoms selim-2010',
      alone: 'nhs-depression-symptoms',
      foggy: 'wahid-2021 kaiser-2015',
      desire: 'nhs-libido',
      constipation: 'nhsw-constipation',
      'blocked-nose': 'cleveland-tears crying-review-2018',
    },
  },
  'body-pain': {
    brain: 'body',
    hormone: 'slow',
    signs: {
      aches: 'nhs-mus selim-2010',
      throat: 'ekhuft-globus nhs-mus',
      pounding: 'ekhuft-globus nhs-palpitations',
      numb: 'nhs-mus ekhuft-globus',
      'tight-head': 'wahid-2021 hossain-2025',
      belly: 'rcpsych-mus nhs-child-anxiety-disorders',
      'worry-loop': 'rcpsych-mus ohst-2018',
    },
  },
  phobia: {
    brain: 'cue',
    hormone: 'fast',
    signs: {
      pounding: 'nhs-phobias',
      dizzy: 'nhs-phobias',
      shaking: 'nhs-phobias nhs-tremor',
      'chest-tight': 'nhs-phobias',
      belly: 'nhs-phobias',
      'blood-faint': 'nhs-fainting leicspart-needles',
      sweat: 'mind-anxiety-symptoms',
      goosebumps: 'cleveland-goosebumps',
    },
  },
  memory: {
    brain: ['thinking-dims', 'চাপের সময় জানা জিনিসও মনে আনা কঠিন হয়।', 'shields-2017'],
    hormone: 'slow',
    signs: { foggy: 'nhs-memory shields-2017', sleepless: 'nhs-memory', aches: 'apa-stress' },
  },
  // --- home, marriage, becoming a mother
  'control-at-home': {
    brain: 'guard',
    hormone: 'slow',
    signs: {
      startle: 'cleveland-hypervigilance',
      sleepless: 'who-vaw',
      'tight-head': 'who-vaw',
      aches: 'cleveland-hypervigilance apa-stress',
      alone: 'who-vaw',
      period: 'cleveland-stress-period',
    },
  },
  'before-marriage': {
    brain: 'judged',
    hormone: 'judged',
    signs: {
      'dry-mouth': 'nhs-dry-mouth openstax-ans',
      belly: 'nhs-stress apa-stress',
      'worry-loop': 'nhs-stress nhs-gad',
      sleepless: 'nhs-gad',
    },
  },
  'first-year': {
    brain: 'judged',
    hormone: 'slow',
    signs: {
      appetite: 'apa-stress',
      aches: 'apa-stress',
      tired: 'nhs-stress egner-2023',
      'tight-head': 'apa-stress nhs-stress',
      desire: 'nhs-libido',
    },
  },
  pregnancy: {
    body: 'expecting',
    brain: ['a-thought', 'মন খারাপ বা উদ্বেগ কারও কারও এই সময়েই প্রথম আসে।', 'nhs-preg-mind'],
    hormone: ['carrying', 'হরমোন বদলায়। ক্লান্তি, বমি ভাব, আবেগ বাড়ে।', 'nhs-preg-tired'],
    signs: {
      tired: 'nhs-preg-tired',
      belly: 'nhs-preg-vomit nhs-preg-tired',
      sleepless: 'nhs-preg-tired',
      tears: 'nhs-preg-tired nhs-preg-mind',
      nightmare: 'nhs-preg-tired',
    },
  },
  postpartum: {
    brain: 'night',
    hormone: ['slow-hormones', 'প্রথম দিনেই হরমোন দ্রুত আগের মাপে নামে।', 'womenshealth-ppd'],
    signs: {
      tears: 'nhs-postnatal-depression',
      sleepless: 'nhs-postnatal-depression witkowska-2024',
      flat: 'nhs-postnatal-depression',
      tired: 'nhs-tiredness womenshealth-ppd',
      anger: 'nhs-best-start-crying',
      desire: 'nhs-libido',
      'blocked-nose': 'cleveland-tears',
    },
  },
  childless: {
    brain: 'sad',
    hormone: 'slow',
    signs: {
      throat: 'mariecurie-grief',
      'chest-tight': 'mariecurie-grief',
      sleepless: 'mariecurie-grief',
      tears: 'nhs-grief',
      tired: 'apa-stress mariecurie-grief',
      alone: 'rcpsych-depression',
      'blocked-nose': 'cleveland-tears',
      desire: 'nhs-libido',
      period: 'cleveland-stress-period',
    },
  },
  'caught-between': {
    brain: 'dims',
    hormone: 'judged',
    signs: {
      'tight-head': 'nhs-stress nimh-men',
      belly: 'nhs-stress nimh-men',
      aches: 'apa-stress',
      pounding: 'apa-stress nhs-stress',
      anger: 'nimh-men nhs-anger',
      sleepless: 'nimh-men',
    },
  },
  'hurt-at-home': {
    brain: 'guard',
    hormone: 'judged',
    signs: {
      startle: 'cleveland-hypervigilance',
      aches: 'cleveland-hypervigilance',
      sleepless: 'nimh-men cleveland-hypervigilance',
      'tight-head': 'nhs-stress nimh-men',
      belly: 'nhs-stress nimh-men',
      alone: 'huntley-2019',
    },
  },
  'after-divorce': {
    brain: 'sad',
    hormone: 'slow',
    signs: {
      sleepless: 'healthdirect-divorce richards-2020',
      belly: 'apa-stress konturek-2011',
      tired: 'nhs-tiredness nhs-depression-symptoms',
      tears: 'nhs-grief',
      anger: 'nhs-grief',
      'blocked-nose': 'cleveland-tears',
      period: 'cleveland-stress-period',
    },
  },
  'two-homes': {
    body: 'woman',
    brain: 'hurt',
    hormone: 'slow',
    signs: {
      pounding: 'mccorry-2007 openstax-ans',
      throat: 'hey-globus',
      sleepless: 'richards-2020 goldstein-2013',
      tears: 'naseer-2021',
      'tight-head': 'apa-stress',
      belly: 'apa-stress',
      'blocked-nose': 'cleveland-tears',
    },
  },
  carer: {
    brain: 'night',
    hormone: ['cortisol', 'চাপ না থামলে শরীর ক্ষয় হয়। এই সাড়ায় কর্টিসলও থাকে।', 'mcewen-2019 dickerson-kemeny-2004'],
    signs: {
      tired: 'nhs-tiredness',
      aches: 'owh-caregiver',
      'tight-head': 'owh-caregiver',
      sleepless: 'owh-caregiver',
      anger: 'owh-caregiver fca-frustration',
      twitch: 'nhs-twitching',
    },
  },
  'wife-left-home': {
    body: 'woman',
    brain: 'night',
    hormone: 'slow',
    signs: {
      'tight-head': 'apa-stress',
      aches: 'apa-stress',
      sleepless: 'goldstein-2013 richards-2020',
      tired: 'nhs-tiredness nhs-iron-anaemia',
      alone: 'nhs-loneliness',
    },
  },
  // --- often mistaken
  voices: {
    brain: ['a-thought', 'বাইরে শব্দ নেই। তবু কথা শোনার জায়গা সক্রিয় হতে দেখা গেছে।', 'jardri-voices'],
    hormone: 'fast',
    signs: {
      pounding: 'openstax-ans',
      shaking: 'openstax-ans',
      breath: 'openstax-ans',
      sleepless: 'nhs-psychosis sleep-dissociation-2015',
      alone: 'nimh-psychosis',
    },
  },
  ocd: {
    brain: ['second-look', '"বিপদ কেটে গেছে", এই সংকেত দুর্বল থাকতে পারে।', 'shephard-2021'],
    hormone: 'fast',
    signs: {
      'worry-loop': 'nhs-ocd-symptoms',
      pounding: 'nhs-ocd-symptoms openstax-ans',
      'raw-hands': 'nhs-wales-dermatitis nhs-ocd-symptoms',
    },
  },
  bipolar: {
    brain: ['thinking-dims', 'চিন্তা কখনো খুব দ্রুত, কখনো থেমে যাওয়া। কারণ পুরো জানা নেই।', 'nhs-bipolar'],
    signs: { sleepless: 'nhs-bipolar rcpsych-bipolar', anger: 'nhs-bipolar', tired: 'nhs-bipolar', flat: 'nhs-bipolar' },
    left: { hormone: 'একটা হরমোন বা রাসায়নিককে কারণ বলা যায় না। সূত্রও তা বলে না।' },
  },
  'jinn-or-fit': {
    brain: ['far-away', 'মস্তিষ্কের গঠন ঠিক আছে। জায়গাগুলোর একসঙ্গে কাজের ধরন বদলায়।', 'ninds-fnd'],
    hormone: 'fast',
    signs: {
      shaking: 'nhsscot-fds',
      unreal: 'nhs-dissociative nhsscot-fds',
      pounding: 'nhs-anxiety-fear-panic',
      breath: 'nhs-anxiety-fear-panic',
      goosebumps: 'cleveland-goosebumps',
    },
  },
  epilepsy: {
    brain: ['alarm-brain', 'একদল কোষে হঠাৎ বাড়তি বিদ্যুৎ সংকেত।', 'who-epilepsy'],
    signs: { unreal: 'nidirect-epilepsy epilepsy-action', tired: 'epilepsy-action', foggy: 'epilepsy-action' },
    left: { hormone: 'খিঁচুনি হরমোনের কাজ নয়, কোষের বিদ্যুৎ সংকেত।', heart: 'হৃৎপিণ্ডের কারণে পড়ে যাওয়া আলাদা জিনিস। ডাক্তার দেখে বলবেন।' },
  },
  'storm-inside': {
    body: 'man',
    brain: 'judged',
    hormone: 'fast',
    signs: {
      anger: 'shimbo-2024 nhs-mood-swings-empty',
      pounding: 'statpearls-stress',
      aches: 'statpearls-stress apa-stress',
      flat: 'nhs-mood-swings-empty',
      tears: 'crying-review-2018',
    },
  },
  // --- work, money, relationships
  men: {
    brain: 'dims',
    hormone: 'slow',
    signs: {
      jaw: 'apa-stress nhs-tmd',
      'chest-tight': 'nhs-stress nimh-men',
      'tight-head': 'nimh-men apa-stress',
      sleepless: 'nimh-men',
      appetite: 'apa-stress',
      anger: 'nimh-men wahid-2021',
      belly: 'nimh-men',
      desire: 'nhs-libido',
      twitch: 'nhs-twitching',
    },
  },
  anger: {
    head: [-0.06, 0.13],
    brain: 'dims',
    hormone: 'fast',
    signs: {
      anger: 'nhs-anger',
      pounding: 'nhs-anger',
      aches: 'nhs-anger openstax-ans',
      'hot-head': 'nhs-anger wahid-2021',
      shaking: 'nhs-tremor',
    },
  },
  'marriage-health': {
    brain: 'judged',
    hormone: 'fast',
    signs: {
      pounding: 'openstax-ans',
      tired: 'nhs-erection',
      'worry-loop': 'bd-men-worry-2022 phw-psychosexual',
      'body-guard': 'nhs-erection nhs-vaginismus',
      desire: 'nhs-libido',
    },
  },
  attraction: {
    brain: ['fond', 'টান আর আনন্দের পথ বেশি কাজ করে।', 'acevedo-2012'],
    hormone: 'want',
    signs: { pounding: 'mccorry-2007 openstax-ans', blush: 'nhs-blushing', 'dry-mouth': 'nhs-dry-mouth openstax-ans' },
  },
  breakup: {
    brain: 'hurt',
    hormone: 'slow',
    signs: {
      tears: 'ccf-breakup',
      appetite: 'apa-stress',
      sleepless: 'ccf-breakup nhs-depression-symptoms',
      anger: 'brook-breakup',
      tired: 'nhs-tiredness',
      alone: 'nhs-loneliness',
      'blocked-nose': 'cleveland-tears',
    },
  },
  // --- the young
  'child-fear': {
    brain: 'fear',
    hormone: 'fast',
    signs: {
      belly: 'nhs-child-anxiety rch-anxiety',
      pounding: 'openstax-adrenal cdc-child-anxiety',
      tears: 'nhs-child-anxiety',
      anger: 'nhs-child-anger nhs-child-anxiety',
      nightmare: 'nhs-nightmares nhs-child-anxiety',
      'tight-head': 'rch-anxiety',
      'wet-bed': 'nhs-bedwetting',
    },
    age: 'child',
  },
  'two-mirrors': {
    body: 'girl',
    place: 'bichana',
    brain: ['thinking-dims', 'ভেবে থামার অংশ পাকে শেষের দিকে।', 'nimh-teen-brain'],
    hormone: ['slow-hormones', 'মস্তিষ্কের ডাকে হরমোন বের হতে শুরু করে। তাই বয়ঃসন্ধি।', 'raisingchildren-puberty'],
    signs: {
      anger: 'nhs-pms shimbo-2024',
      sleepless: 'raisingchildren-puberty cdc-sleep',
      tired: 'nhs-pms',
      growing: 'raisingchildren-puberty',
      period: 'nhs-wales-periods cleveland-stress-period',
    },
    age: 'teen',
  },
  'exam-bullying': {
    brain: ['thinking-dims', 'চাপের সময় জানা জিনিসও মনে আনা কঠিন হয়।', 'shields-2017 yang-2018'],
    hormone: 'fast',
    signs: {
      belly: 'nhs-exam-stress',
      'tight-head': 'nhs-exam-stress',
      sleepless: 'nhs-exam-stress',
      foggy: 'shields-2017',
      appetite: 'nhs-exam-stress',
      pounding: 'openstax-ans',
      sweat: 'mind-anxiety-symptoms',
      twitch: 'nhs-twitching',
    },
    age: 'teen',
  },
  'online-threat': {
    brain: 'judged',
    hormone: 'fast',
    signs: {
      shaking: 'nhs-tremor openstax-ans',
      pounding: 'mccorry-2007',
      belly: 'nhs-child-anxiety',
      sleepless: 'apa-stress nhs-insomnia',
      tears: 'nhs-child-anxiety',
      alone: 'rahman-2023',
    },
    age: 'teen',
  },
  'all-eyes': {
    brain: 'judged',
    hormone: 'judged',
    signs: {
      blush: 'nhs-social-anxiety',
      shaking: 'nhs-social-anxiety nhs-tremor',
      throat: 'hey-globus',
      pounding: 'nhs-social-anxiety',
      'dry-mouth': 'nhs-dry-mouth openstax-ans',
      alone: 'nhs-social-anxiety',
      sweat: 'nhs-social-anxiety',
    },
  },
  autism: {
    brain: ['on-guard', 'শব্দ, আলো, ছোঁয়ার খবর একসঙ্গে এসে ভিড় করে।', 'openstax-senses nas-sensory'],
    hormone: 'fast',
    signs: { ringing: 'nas-sensory nhs-hyperacusis', pounding: 'openstax-ans', breath: 'openstax-ans', tears: 'nas-meltdown' },
    left: { face: 'রাগ বা দুষ্টুমি বলে দেখানো যাবে না। এটা চাপে ভেসে যাওয়া।' },
    age: 'child',
  },
  adhd: {
    brain: ['a-thought', 'মন ধরে রাখার অংশের যোগাযোগ একটু অন্য রকম দেখা গেছে।', 'nimh-adhd-brain'],
    signs: { foggy: 'nhs-adhd-young', tired: 'cdc-adhd-class' },
    left: { hormone: '"ডোপামিন কম" বলে এক কথায় বোঝানোর ভালো সূত্র নেই।', heart: 'আলাদা কোনো লক্ষণ নয়।' },
    age: 'child',
  },
  'food-and-body': {
    brain: ['thinking-dims', 'শক্তি কমলে মন বসে না। একই চিন্তা ঘোরে।', 'cci-starvation'],
    hormone: 'judged',
    signs: {
      appetite: 'nhs-eating',
      dizzy: 'nhs-eating',
      tired: 'nhs-eating',
      belly: 'apa-stress',
      'worry-loop': 'cci-starvation nhs-eating',
      'cold-slow': 'nhs-eating nimh-eating',
      period: 'nhs-eating',
    },
    age: 'teen',
  },
  'slow-learning': {
    brain: 'dims',
    hormone: 'judged',
    signs: { belly: 'konturek-2011 rch-anxiety', foggy: 'nhs-dyslexia yang-2018', tears: 'nhs-child-anxiety' },
    age: 'child',
  },
  'child-bride': {
    brain: 'guard',
    hormone: 'slow',
    signs: {
      belly: 'konturek-2011 statpearls-stress',
      appetite: 'apa-stress konturek-2011',
      tired: 'nhs-tiredness nhs-child-depression',
      sleepless: 'cdc-sleep',
      alone: 'nhs-child-depression',
    },
    age: 'teen',
  },
  'child-away': {
    brain: ['alarm-brain', 'চেনা গলা নেই, চেনা গন্ধ নেই। মস্তিষ্ক সাবধান হয়।', 'aboutkidshealth-homesick kyriakoulis-2025'],
    hormone: 'slow',
    signs: {
      tears: 'aboutkidshealth-homesick',
      belly: 'aboutkidshealth-homesick',
      appetite: 'aboutkidshealth-homesick',
      sleepless: 'aboutkidshealth-homesick thi-2021',
      throat: 'hey-globus',
      'tight-head': 'aboutkidshealth-homesick',
    },
    age: 'child',
  },
  'quiet-child': {
    brain: ['alarm-brain', 'কথা বলার ডাক এলেই মস্তিষ্ক বিপদ ধরে। শরীর জমে যায়।', 'nhs-selective-mutism'],
    hormone: 'fast',
    signs: { throat: 'nhs-selective-mutism hey-globus', unreal: 'nhs-selective-mutism', belly: 'nhs-child-anxiety-disorders' },
    age: 'child',
  },
  // --- phone, drugs, gambling
  'one-more': {
    body: 'teen',
    place: 'dupur',
    brain: 'pull',
    hormone: ['asleep', 'পর্দার আলো মেলাটোনিন কমায়। ঘুমের ডাক দেরিতে আসে।', 'lebourgeois-2017 statpearls-melatonin'],
    signs: {
      sleepless: 'lebourgeois-2017',
      'tight-head': 'cleveland-eye-strain',
      aches: 'cleveland-eye-strain',
      foggy: 'yang-2018 nhs-tiredness',
      'dry-eyes': 'cleveland-eye-strain',
      twitch: 'nhs-twitching',
    },
    age: 'teen',
  },
  'shame-cycle': {
    brain: 'pull',
    hormone: 'judged',
    signs: { 'worry-loop': 'nm-pornography-2026', flat: 'nm-pornography-2026', alone: 'nm-pornography-2026' },
    left: { sex: 'শরীরের ক্ষতির যেসব কথা লোকে বলে, তার ভালো সূত্র নেই।' },
  },
  'coming-back': {
    brain: 'pull',
    hormone: 'want',
    signs: {
      shaking: 'nhs-alcohol-2026',
      pounding: 'nhs-alcohol-2026',
      sleepless: 'nhs-alcohol-2026 nida-treatment',
      'worry-loop': 'nida-treatment',
      flat: 'nida-treatment',
      sweat: 'nhs-alcohol-2026',
    },
  },
  gambling: {
    brain: 'pull',
    hormone: 'want',
    signs: {
      pounding: 'openstax-ans nhs-stress',
      shaking: 'openstax-ans',
      sleepless: 'rcpsych-gambling',
      appetite: 'rcpsych-gambling',
      'worry-loop': 'rcpsych-gambling',
      alone: 'rcpsych-gambling',
    },
  },
  // --- shock, loss, age
  'after-flood': {
    brain: 'reminder',
    hormone: 'fast',
    signs: {
      startle: 'koyra-2020 nhs-ptsd',
      pounding: 'nimh-ptsd',
      nightmare: 'koyra-2020 nhs-ptsd',
      sleepless: 'koyra-2020 nhs-ptsd',
      belly: 'apa-stress',
      breath: 'openstax-ans',
      sweat: 'nimh-ptsd',
    },
  },
  'after-trauma': {
    brain: 'reminder',
    hormone: 'fast',
    signs: {
      startle: 'nhs-ptsd who-ptsd',
      pounding: 'nimh-ptsd',
      shaking: 'nhs111w-ptsd',
      unreal: 'nhs-ptsd nhs-dissociative',
      nightmare: 'nhs-ptsd',
      sleepless: 'nhs-ptsd',
      anger: 'nhs-ptsd',
      'smell-memory': 'nhs-ptsd vermetten-bremner-2003',
      sweat: 'nimh-ptsd nhs111w-ptsd',
    },
  },
  grief: {
    brain: 'sad',
    hormone: 'slow',
    signs: {
      throat: 'mariecurie-grief hey-globus',
      'chest-tight': 'mariecurie-grief',
      appetite: 'mariecurie-grief',
      sleepless: 'mariecurie-grief',
      tired: 'nhs-grief mariecurie-grief',
      tears: 'nhs-grief crying-review-2018',
      'blocked-nose': 'cleveland-tears crying-review-2018',
    },
  },
  'children-away': {
    brain: ['wide-awake', 'গরম লাগা, ঘুম ভাঙা, একা ঘর। তিনটা একসঙ্গে মনকে ভারী করে।', 'nhs-loneliness nhs-menopause-symptoms'],
    hormone: ['slow-hormones', 'ডিম্বাশয়ের হরমোন কমে, ওঠানামা করে।', 'nhsw-menopause'],
    signs: {
      pounding: 'nhs-menopause-symptoms',
      sleepless: 'nhs-menopause-symptoms',
      foggy: 'nhs-menopause-symptoms',
      tears: 'nhsw-menopause',
      alone: 'nhs-loneliness',
      tired: 'nhs-tiredness',
      'hot-flush': 'nhsw-menopause nhs-menopause-symptoms',
      desire: 'nhs-libido',
    },
  },
  'old-age': {
    brain: 'low',
    hormone: 'low',
    signs: {
      tired: 'nhs-depression-symptoms',
      aches: 'nia-depression',
      appetite: 'nia-depression',
      sleepless: 'nhs-depression-symptoms',
      foggy: 'nhs-memory',
      alone: 'nhs-loneliness',
      constipation: 'nhsw-constipation',
    },
    age: 'older',
  },
  'long-illness': {
    body: 'man',
    brain: ['body-watched', 'পা নেই, তবু তার খবর আসে। মস্তিষ্ক সেটা সত্যিই টের পায়।', 'cam-phantom'],
    signs: {
      tired: 'nhs-dialysis rcpsych-physical',
      dizzy: 'nhs-dialysis',
      sleepless: 'rcpsych-physical',
      appetite: 'rcpsych-physical',
      anger: 'kcuk-haemodialysis',
      alone: 'rcpsych-physical',
    },
    left: { hormone: 'রোগভেদে আলাদা। এক কথায় বলার সূত্র নেই।' },
  },
  // --- care: what a helper sees. The signs are those of the person beside them.
  'first-minutes': {
    brain: 'fear',
    hormone: 'fast',
    signs: { dying: 'mind-panic-help nhs-anxiety-fear-panic', 'chest-tight': 'nhs-chest-pain', 'blood-faint': 'nhs-fainting' },
  },
  'when-to-go': {
    brain: 'low',
    signs: { 'chest-tight': 'nhs-chest-pain', numb: 'nhs-stroke', sleepless: 'nhs-low-mood' },
    left: { hormone: 'এই গল্প কখন যেতে হবে তা নিয়ে। হরমোন এখানে কাজে লাগে না।' },
  },
  practice: {
    brain: ['second-look', 'ঘটনাকে আবার ভেবে দেখলে ভয়ের জায়গার সাড়া কমে।', 'buhle-2014'],
    hormone: ['own-brake', 'কর্টিসল মস্তিষ্ককে বলে: যথেষ্ট হয়েছে।', 'statpearls-cortisol'],
    signs: { breath: 'nhs-breathing', aches: 'nhsinform-pmr apa-stress', sleepless: 'nhs-insomnia' },
    todo: { nose: ['নাক দিয়ে আস্তে বাতাস নেওয়া (দৃশ্য `nose-air` তৈরি আছে)', 'nhs-breathing'] },
  },
};
/** Stories about help itself. They have no signs of their own, so none are made up for them. */
const NONE = {
  'first-visit': 'প্রথম দেখায় কী হয়, তার গল্প। যে উপসর্গ নিয়ে যান, সেটা নিজের সমস্যার পাতায় আছে।',
  therapies: 'চিকিৎসার গল্প। শরীরে কী বদলায়: body-scene.md-এর `back-*` পথগুলো।',
  'who-helps': 'কে কী করতে পারেন, তার গল্প।',
  recovery: 'সেরে ওঠার গল্প। শরীরে কী বদলায়: `settle`, `back-*` পথগুলো।',
};

/** Which parts of the anatomy count for which column, to see what a story already shows by itself. */
const PART_OF = {
  brain: [
    'amygdala',
    'prefrontal',
    'insula',
    'hippocampus',
    'cingulate',
    'thalamus',
    'striatum',
    'temporal',
    'parietal',
    'occipital',
    'motor-sensory',
    'cerebellum',
    'brainstem',
  ],
  hormone: ['adrenals', 'pituitary', 'hypothalamus', 'pineal', 'thyroid'],
  heart: ['heart-ventricles', 'heart-atria', 'great-arteries'],
  lungs: ['lungs', 'diaphragm'],
  throat: ['airways', 'throat'],
  gut: ['stomach', 'bowel'],
  muscle: ['neck-shoulder-muscles'],
  bladder: ['bladder'],
};
/** Which way of sitting or standing shows which column from outside. */
const POSE_OF = {
  hands: ['startle', 'storm', 'hold', 'press', 'cramp', 'wash', 'wipe', 'neck', 'count', 'throat', 'phone', 'cover', 'belly'],
  eyes: ['wipe', 'awake', 'late', 'absent', 'gaze', 'strange'],
  posture: ['tired', 'huddle', 'huddleLook', 'flee', 'frozen', 'rooted', 'brace', 'heed', 'jolt', 'footing', 'lost'],
  face: ['blank', 'storm', 'startle', 'recite', 'cradleWeep'],
};
const split = (s) => s.split(' ');
const lessons = new Map(topics.map((t) => [t.id, read(`src/content/lessons/${t.id}.json`)]));
const seen = (id) => {
  const parts = new Set(),
    poses = [];
  for (const s of lessons.get(id).scenes)
    for (const x of [s.state, ...s.segments.map((g) => g.cue ?? {})]) {
      (x.highlight ?? []).forEach((p) => parts.add(p));
      const place = x.stage?.place ?? s.state.stage?.place,
        pose = x.stage?.poses?.hero;
      if (pose && place) poses.push([place, pose]);
    }
  return { parts, poses };
};

/** How a person holds themselves for each sign, best first. The first one the story itself uses in that place is taken. */
const HOLD = {
  dizzy: ['blank', 'press', 'ground'],
  'hot-head': ['press', 'blank'],
  'tight-head': ['press', 'blank', 'neck'],
  foggy: ['blank', 'absent'],
  throat: ['throat', 'startle', 'ground'],
  'dry-mouth': ['throat', 'ground'],
  jaw: ['press', 'ground'],
  ringing: ['cover', 'press'],
  blush: ['absent', 'ground'],
  pounding: ['startle'],
  'chest-tight': ['startle', 'storm'],
  breath: ['storm', 'startle'],
  belly: ['cramp', 'belly'],
  bowel: ['cramp', 'belly'],
  urine: ['cramp', 'belly'],
  appetite: ['absent', 'tired'],
  numb: ['strange', 'hold', 'ground'],
  shaking: ['hold', 'storm', 'ground'],
  aches: ['neck', 'tired'],
  tired: ['tired'],
  'blood-faint': ['blank', 'tired'],
  dying: ['storm'],
  unreal: ['strange', 'absent'],
  alone: ['huddle', 'absent', 'tired'],
  sleepless: ['awake', 'tired'],
  anger: ['storm', 'press', 'ground'],
  startle: ['jolt', 'startle'],
  tears: ['wipe', 'huddle', 'tired'],
  flat: ['absent', 'tired'],
  'worry-loop': ['count', 'phone', 'press'],
  nightmare: ['lost', 'startle'],
  sweat: ['hold', 'wipe', 'startle'],
  goosebumps: ['hold', 'startle'],
  twitch: ['press', 'blank', 'tired'],
  'dry-eyes': ['wipe', 'press', 'tired'],
  'blocked-nose': ['wipe', 'tired'],
  'smell-memory': ['strange', 'startle'],
  constipation: ['cramp', 'belly'],
  period: ['belly', 'absent'],
  desire: ['absent', 'tired'],
  'body-guard': ['absent', 'ground'],
  'hot-flush': ['wipe', 'press', 'tired'],
  'cold-slow': ['hold', 'tired'],
  'raw-hands': ['wash', 'hold'],
  'wet-bed': ['absent', 'huddle', 'tired'],
  growing: ['absent', 'neck'],
};
/** Ways of sitting that fit any chair, step or bench. On a floor or a bed, only what the story itself uses there. */
const CHAIR = [
  'startle',
  'storm',
  'blank',
  'ground',
  'neck',
  'cramp',
  'belly',
  'throat',
  'strange',
  'hold',
  'press',
  'awake',
  'count',
  'absent',
  'tired',
  'wipe',
  'cover',
];
/** The same on one's feet. */
const FEET = {
  pounding: 'jolt',
  'chest-tight': 'jolt',
  startle: 'jolt',
  breath: 'jolt',
  dizzy: 'lost',
  foggy: 'lost',
  unreal: 'lost',
  alone: 'heed',
  tired: 'heed',
};
/** A mother with her baby in her arms keeps the way she holds it. */
const KEEP = ['atur'],
  LYING = ['asleep', 'frozen', 'side', 'rested', 'abed'],
  STANDING = ['standing', 'stand', 'rooted', 'heed', 'footing'];

const age = (p) => p.age ?? 'adult';
/** People drawn as women and girls (tools/people/people.mjs), and who sits where when a story does not say. */
const WOMEN = new Set(
  [...readFileSync(new URL('tools/people/people.mjs', root), 'utf8').matchAll(/^ {2}(\w+): \{[^\n]*?sex: 'female'/gm)].map((m) => m[1]),
);
const LIVES = Object.assign(
  {},
  ...readdirSync(new URL('src/stage/places/', root))
    .filter((f) => f.endsWith('.ts'))
    .map((f) => {
      const s = readFileSync(new URL(`src/stage/places/${f}`, root), 'utf8'),
        who = s.match(/id: 'hero', who: '(\w+)'/)?.[1];
      return who ? { [f.slice(0, -3)]: who } : {};
    }),
);
/** The outline of the body: the person seen in this place, unless the row says it. A grown man's needs no name. */
function bodyOf(id, p, place) {
  if (p.body) return p.body === 'man' ? undefined : p.body;
  const who = lessons.get(id).casting?.[place]?.hero ?? LIVES[place];
  if (!who && place && age(p) !== 'child')
    throw new Error(`${id}: say in its row whose body it is (body: 'man', 'woman', 'girl' or 'teen')`);
  return shapeOf(age(p), WOMEN.has(who) ? 'woman' : 'man');
}
export function build() {
  const out = [];
  for (const t of topics) {
    if (NONE[t.id]) continue;
    const p = P[t.id];
    if (!p) throw new Error(`No row for ${t.id}`);
    const { poses } = seen(t.id);
    const count = {};
    for (const [place] of poses) count[place] = (count[place] ?? 0) + (place === 'chamber' ? 0.2 : 1);
    // The place the story spends most time in, or the ordinary room where it has none.
    const place = p.place ?? Object.entries(count).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
    const used = new Set(poses.filter(([x]) => x === place).map(([, x]) => x));
    const often = {};
    for (const [x, y] of poses) if (x === place) often[y] = (often[y] ?? 0) + 1;
    const usual = Object.entries(often).sort((a, b) => b[1] - a[1])[0]?.[0];
    const hold = (id) =>
      HOLD[id].find((x) => used.has(x)) ?? (chair ? HOLD[id].find((x) => CHAIR.includes(x)) : feet ? FEET[id] : undefined) ?? usual;
    const lying = LYING.includes(usual),
      chair = !lying && !KEEP.includes(place) && ['sit', 'tired', 'toLeft', 'ground'].some((x) => used.has(x)),
      feet = STANDING.includes(usual);
    const step = (x) => {
      const [moment, text, ev] = typeof x === 'string' ? null : x;
      return { moment, text, evidence: split(ev) };
    };
    out.push({
      id: t.id,
      ...(age(p) !== 'adult' ? { age: age(p) } : {}),
      ...(bodyOf(t.id, p, place) ? { body: bodyOf(t.id, p, place) } : {}),
      place,
      ...(usual ? { pose: usual } : {}),
      ...(p.head ? { head: p.head } : {}),
      brain: step(typeof p.brain === 'string' ? BRAIN[p.brain] : p.brain),
      ...(p.hormone ? { hormone: step(typeof p.hormone === 'string' ? HORMONE[p.hormone] : p.hormone) } : {}),
      signs: Object.entries(p.signs).map(([id, ev]) => {
        if (!SIGNS[id] || !inside.signs.some((s) => s.id === id)) throw new Error(`${t.id}: unknown sign ${id}`);
        const pose = hold(id);
        return { id, spot: SIGNS[id][0], ...(pose ? { pose } : {}), evidence: split(ev) };
      }),
    });
  }
  return { note: 'Written by tools/content/problems.mjs. Edit it there.', problems: out };
}

export function table() {
  const cols = [...Object.keys(OUT), ...Object.keys(IN)],
    tally = {};
  const rows = topics.map((t) => {
    const p = P[t.id];
    if (!p) return `| ${t.title} | ${cols.map(() => '').join(' | ')} |`;
    const { parts, poses } = seen(t.id),
      page = new Set(['brain', ...(p.hormone ? ['hormone'] : []), ...Object.keys(p.signs).flatMap((s) => SIGNS[s].slice(1))]);
    return `| ${t.title} | ${cols
      .map((c) => {
        const story = PART_OF[c]?.some((x) => parts.has(x)) || POSE_OF[c]?.some((x) => poses.some(([, y]) => y === x));
        const mark = p.todo?.[c] ? '○' : page.has(c) ? (story ? '●' : '◐') : p.left?.[c] ? '✕' : '';
        if (mark) tally[mark] = (tally[mark] ?? 0) + 1;
        return mark;
      })
      .join(' | ')} |`;
  });
  const head = (list) => list.map(([k, v]) => v + (OURS.includes(k) ? ' ⁺' : '')).join(' | ');
  const detail = topics
    .filter((t) => P[t.id])
    .map((t) => {
      const p = P[t.id],
        name = (id) => inside.signs.find((s) => s.id === id).name,
        b = typeof p.brain === 'string' ? BRAIN[p.brain] : p.brain,
        h = typeof p.hormone === 'string' ? HORMONE[p.hormone] : p.hormone;
      return [
        `### ${t.title} (\`${t.id}\`)`,
        '',
        `- **মস্তিষ্ক** \`${b[0]}\`: ${b[1]} (${split(b[2])
          .map((e) => `\`${e}\``)
          .join(', ')})`,
        ...(h
          ? [
              `- **স্নায়ু ও হরমোন** \`${h[0]}\`: ${h[1]} (${split(h[2])
                .map((e) => `\`${e}\``)
                .join(', ')})`,
            ]
          : []),
        ...Object.entries(p.signs).map(
          ([id, ev]) =>
            `- **${name(id)}** \`${id}\`: বাইরে ${OUT[SIGNS[id][1]]}, ভেতরে ${IN[SIGNS[id][2]]} (${split(ev)
              .map((e) => `\`${e}\``)
              .join(', ')})`,
        ),
        ...Object.entries(p.todo ?? {}).map(
          ([c, [text, ev]]) =>
            `- ○ **বাকি, ${OUT[c] ?? IN[c]}:** ${text} (${split(ev)
              .map((e) => `\`${e}\``)
              .join(', ')})`,
        ),
        ...Object.entries(p.left ?? {}).map(([c, text]) => `- ✕ **বাদ, ${OUT[c] ?? IN[c]}:** ${text}`),
        '',
      ].join('\n');
    });
  return `# Coverage: each problem, each part of the body, outside and inside

Written by \`node tools/content/problems.mjs\` from \`tools/content/problems.mjs\`. **Do not edit by hand.** REVIEW REQUIRED: no psychiatrist or psychologist has checked it.

For whoever polishes a story: find its row, then its lines under [One by one](#one-by-one). Each sign has its words, its picture and its doctor's part ready: \`...sign('<id>')\` in [body-scene](body-scene.md). Show only the signs in the row. No story needs all of them.

| Mark | Means |
|---|---|
| ● | Shown in the story itself, and on the problem's body page (\`#/body/of-<id>\`) |
| ◐ | Shown on the body page, not yet in the story |
| ○ | A source exists, not shown anywhere yet |
| ✕ | Left out: no good source, or it would mislead |
| empty | Not a known part of this problem. Nothing is made up to fill the row |
| ⁺ | Column added by us. The owner named the brain, hormones, heart, lungs, nose and the outside |

"Shown in the story" is worked out from the parts the story lights up and the way its person sits or stands, so it says that the part is there, not how good it looks. Now: ● ${tally['●'] ?? 0}, ◐ ${tally['◐'] ?? 0}, ○ ${tally['○'] ?? 0}, ✕ ${tally['✕'] ?? 0}.

| সমস্যা | ${head(Object.entries(OUT))} | ${head(Object.entries(IN))} |
|---|${cols.map(() => ':-:|').join('')}
${rows.join('\n')}

Stories about help itself have no signs of their own:

${Object.entries(NONE)
  .map(([id, why]) => `- \`${id}\`: ${why}`)
  .join('\n')}

## One by one

${detail.join('\n')}`;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replaceAll('\\', '/').split('/').pop())) {
  const files = [
    ['src/content/problems.json', `${JSON.stringify(build(), null, 1)}\n`],
    ['docs/body-coverage.md', table()],
  ];
  for (const [file, text] of files) {
    if (!process.argv.includes('--check')) {
      writeFileSync(new URL(file, root), text);
      console.log('wrote', file);
    } else if (readFileSync(new URL(file, root), 'utf8') !== text) {
      console.error(`${file} is out of date. Run: node tools/content/problems.mjs`);
      process.exitCode = 1;
    }
  }
}
