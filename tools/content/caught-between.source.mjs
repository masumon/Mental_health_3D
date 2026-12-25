// Authoring source: Anis between his mother and his wife. One bamboo pole, two sides, and his own shirt pressed in the middle.
// Script outline: research topic T41. People and lines are composed examples, and the app says so.
import { all, back, brain, calm, CORTEX, high, inner, into, person, rising, start } from './shared.mjs';

const worn = { heartRate: 88, breathRate: 11, breathDepth: 0.3, tension: 0.45 };
const ma = { voice: 'other', who: 'ma' };
const bou = { voice: 'other', who: 'bou' };
const baba = { voice: 'other', who: 'baba' };
const bon = { voice: 'other', who: 'bon' };
const lipi = { voice: 'other', who: 'beside' };
const tuhin = { voice: 'companion', who: 'near' };
const anis = { voice: 'other', who: 'hero' };
const doctor = { voice: 'other', who: 'doctor' };
/** Who is not in the yard. The wife stands on her side of the pole, or sits next to him; never both. */
const only = { away: ['ma', 'bou', 'baba', 'bon', 'near', 'beside'] };
const house = { away: ['near', 'beside'] };
const three = { away: ['near', 'beside', 'bon'] };
const wife = { away: ['ma', 'baba', 'bon', 'near', 'beside'] };
const mother = { away: ['bou', 'baba', 'bon', 'near', 'beside'] };
const couple = { away: ['ma', 'bou', 'baba', 'bon', 'near'] };
const braced = { ...person, ...all(CORTEX, 'solid'), amygdala: 'solid', hypothalamus: 'solid', adrenals: 'solid' };

export default {
  schemaVersion: '1.1.0',
  id: 'caught-between',
  version: '0.3.0',
  title: 'মাঝখানে আটকে পড়া মানুষ',
  subtitle: 'আনিসের উঠান, একটা বাঁশ আর একটা শার্ট',
  audience: 'যে পুরুষ সবার মাঝখানে দাঁড়িয়ে আছেন, আর তাঁর স্ত্রী, মা, বাবা, ভাইবোন ও বন্ধু',
  ages: ['adult', 'older'],
  contentNote:
    'এখানে ঘরের টানাপোড়েন, চুপ হয়ে যাওয়া আর রাগের কথা আছে। মারধর দেখানো হয় না। অস্বস্তি লাগলে থামুন, বা পরে আসুন। আনিস ও তাঁর পরিবার বানানো চরিত্র।',
  objectives: [
    'মাঝখানে আটকে থাকলে শরীর ও মনে কী হয়',
    'তিনি নিজে আর ঘরের প্রত্যেকে কী বলতে ও করতে পারেন',
    'কখন এটা মন খারাপের অসুখ হতে পারে, আর কোথায় যাবেন',
  ],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না। কার সঙ্গে থাকবেন, তা এই app বলে না।',
  scenes: [
    {
      id: 'aj-onset',
      title: 'একসঙ্গে তিন ডাক',
      beat: 'onset',
      lens: 'inside',
      setting: 'rural',
      state: start('bansh', 'wide', { ...three, stretch: 0.1 }),
      segments: [
        { text: 'সন্ধ্যা। আনিস কাজ থেকে ফিরলেন। পুরো ঘরের খরচ তাঁর কাঁধে।', ev: [], cue: { ease: 4 } },
        { text: 'বাবা, আগে আমার কথাটা শোন।', ev: [], ...ma, cue: { view: 'ma', stage: { stretch: 0.4 } } },
        { text: 'আজও কি আমার কথা শোনার সময় হবে না?', ev: [], ...bou, cue: { view: 'bou', stage: { stretch: 0.75 } } },
        { text: 'একজনের দিকে তাকালে আরেকজন কষ্ট পায়।', ev: ['gram-2018'], cue: { view: 'rack', ease: 5, stage: { stretch: 1 } } },
        {
          text: 'আমিও যে ক্লান্ত, কাকে বলি?',
          ev: [],
          ...inner,
          cue: { view: 'face', physiology: worn, stage: { mood: 0.2, thoughts: ['আমিও ক্লান্ত'], poses: { hero: 'tired' } } },
        },
      ],
    },
    {
      id: 'aj-twice',
      title: 'একই সন্ধ্যা, দুই দরজা',
      beat: 'thoughts',
      lens: 'outside',
      setting: 'rural',
      state: start('bansh', 'bou', { ...wife, stretch: 0.6, mood: 0.1, glow: ['gitbou'], poses: { hero: 'ground', bou: 'wonder' } }),
      segments: [
        { text: 'একই সন্ধ্যা। এবার স্ত্রী লিপির চোখে।', ev: [] },
        { text: 'সারা দিন অপেক্ষা করলাম। ও চুপ করে পাশ কাটিয়ে গেল।', ev: [], voice: 'inner', who: 'bou' },
        { text: 'এ বাড়িতে আমার নিজের মানুষ তো একজনই।', ev: [], voice: 'inner', who: 'bou', cue: { view: 'wide', ease: 5 } },
        {
          text: 'আর মায়ের চোখে।',
          ev: [],
          cue: { view: 'ma', stage: { ...mother, glow: ['gitma'], poses: { hero: 'ground', ma: 'wonder' } } },
        },
        { text: 'আগে ফিরেই আমার পাশে বসত। ছেলেটাকে কি হারিয়ে ফেলছি?', ev: [], voice: 'inner', who: 'ma' },
        {
          text: 'দুজনের ভয় একটাই। একা হয়ে যাওয়া।',
          ev: [],
          cue: { view: 'rack', ease: 5, stage: { away: ['baba', 'bon', 'near', 'beside'], glow: ['gitma', 'gitbou'] } },
        },
      ],
      note: 'কেউ এখানে খারাপ মানুষ নন। একই সন্ধ্যা দুজনের কাছে দুই রকম।',
    },
    {
      id: 'aj-body',
      title: 'না বলা কথা শরীরে',
      beat: 'body',
      lens: 'inside',
      setting: 'rural',
      state: start(
        'bansh',
        'body',
        { ...only, stretch: 1, mood: 0.15, glow: ['hot-neck', 'hot-belly'], poses: { hero: 'neck' } },
        { physiology: worn },
      ),
      segments: [
        { text: 'ঘাড় শক্ত। মাথা ধরা।', ev: ['nhs-stress', 'nimh-men'] },
        {
          id: 'aj-body-1b',
          text: 'পেটে মোচড়।',
          ev: ['nhs-stress', 'nimh-men'],
          cue: { stage: { poses: { hero: 'cramp' }, glow: ['hot-belly'] } },
        },
        {
          text: 'চাপে হৃৎপিণ্ড জোরে চলে, পেশি শক্ত হয়।',
          ev: ['apa-stress'],
          cue: { ...into('person', braced, { glow: [], poses: { hero: 'sit' } }), physiology: rising, paths: ['sympathetic', 'motor'] },
        },
        {
          text: 'কিডনির ওপরের ছোট গ্রন্থি থেকে কর্টিসল আসে।',
          ev: ['openstax-adrenal', 'apa-stress'],
          cue: { view: 'torso', highlight: ['adrenals'] },
        },
        {
          text: 'হাতে কিছু নেই, আবার সবাই বিচার করছে। পরীক্ষায় এমন চাপেই কর্টিসল বেশি বেড়েছে।',
          ev: ['dickerson-kemeny-2004'],
          cue: { ...back('family', { ...house, glow: [], poses: { hero: 'ashamed' } }), highlight: [], paths: [], ease: 5 },
        },
        {
          text: 'বুকে চাপ বা ব্যথা না কমলে টেনশন ভেবে বসে থাকবেন না। ৯৯৯ নম্বরে ফোন করুন।',
          ev: ['nhs-chest-pain', 'bd-999'],
          cue: { ...back('face', { ...only, glow: [], poses: { hero: 'sit' } }), physiology: worn, overlay: 'emergency' },
        },
      ],
    },
    {
      id: 'aj-rope',
      title: 'বাঁশটা কার ভারে নুয়ে?',
      beat: 'urge',
      lens: 'inside',
      setting: 'rural',
      state: start('bansh', 'shirt', { ...only, stretch: 1, mood: 0.2, glow: ['shirt'], poses: { hero: 'ground' } }, { physiology: worn }),
      segments: [
        { text: 'মাঝখানে তাঁর নিজের শার্ট। দুই পাশের চাপে কুঁচকে গেছে।', ev: [] },
        { text: 'কেউ শত্রু নয়। সবারই একটা ভয় আছে।', ev: ['gram-2018'], cue: { view: 'touch', stage: { glow: [] } } },
      ],
      interaction: {
        type: 'touch',
        prompt: 'উঠানের জিনিসগুলো স্পর্শ করে দেখুন। কার ভয় কী?',
        done: 'ভার পুরো যায়নি। তবে বাঁশটা একটু সোজা হলো।',
        note: 'বাঁশের ভার এখানে একটা উপমা।',
        cue: { view: 'touch', stage: { poses: { hero: 'around' }, glow: [] } },
        from: { stretch: 1, mood: 0.2 },
        spots: [
          { mark: 'gitma', name: 'মায়ের শাড়ি', reply: 'মায়ের ভয়, ছেলে দূরে সরে যাচ্ছে।', evidence: ['gram-2018'], cue: { view: 'touch' } },
          {
            mark: 'gitbou',
            name: 'লিপির শাড়ি',
            reply: 'লিপির ভয়, এ ঘরে তাঁর কথার দাম নেই।',
            evidence: ['gram-2018'],
            cue: { view: 'touch' },
          },
          {
            mark: 'mora',
            name: 'বাবার মোড়া',
            reply: 'বাবার ভয়, সংসারের হাল আর তাঁর হাতে নেই।',
            evidence: ['gram-2018'],
            cue: { view: 'touch' },
          },
          {
            mark: 'bag',
            name: 'কলেজের ব্যাগ',
            reply: 'ছোট ভাইবোনের ভয়, ভাইয়া টাকা না দিলে পড়া বন্ধ।',
            evidence: ['gram-2018'],
            cue: { view: 'touch' },
          },
          {
            mark: 'shirt',
            name: 'আনিসের শার্ট',
            reply: 'আনিসের কথা কেউ জিজ্ঞেস করেনি। তিনিও বলেননি।',
            evidence: ['mayo-male-depression'],
            cue: { view: 'touch', stage: { poses: { hero: 'notice' } } },
          },
        ],
      },
    },
    {
      id: 'aj-snap',
      title: 'একটা ছোট প্রশ্ন',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'rural',
      state: start('bansh', 'baba', { away: ['ma', 'bou', 'bon', 'near', 'beside'], stretch: 0.8, mood: 0.2 }, { physiology: worn }),
      segments: [
        { text: 'কাল জমির কাগজে সই দিবি। কথা হয়ে গেছে।', ev: [], ...baba },
        {
          text: 'তাঁর জীবনের সিদ্ধান্ত। তিনি জানলেন সবার শেষে।',
          ev: [],
          cue: { view: 'face', stage: { thoughts: ['আমার মত কোথায়?'], poses: { hero: 'ground' } } },
        },
        {
          text: 'হ্যাঁ বললে লিপি কষ্ট পায়। না বললে বাবা।',
          ev: [],
          ...inner,
          cue: { view: 'rack', ease: 5, stage: { ...three, thoughts: ['কাকে বাঁচাব?'], stretch: 1, poses: { hero: 'blank' } } },
        },
        { text: 'ভাত দেব?', ev: [], ...bou, cue: { view: 'bou', stage: { ...wife, thoughts: [] } } },
        {
          text: 'একটু শান্তিতে থাকতে দেবে না?',
          ev: [],
          ...anis,
          cue: { view: 'face', physiology: high, ease: 1.5, stage: { mood: 0.35, poses: { hero: 'brace' } } },
        },
        {
          text: 'চাপের মাথায় ঠান্ডা হয়ে ভাবা কঠিন হয়। বিপদটাই আগে চোখে পড়ে।',
          ev: ['yang-2018'],
          cue: { ...into('network', { ...brain, ...all(CORTEX, 'ghost') }), highlight: ['amygdala'], labels: ['amygdala'] },
        },
        {
          text: 'দিনের চাপের পর ঘরে ফিরে কেউ চুপ হয়ে যান, কেউ অল্পে রেগে যান।',
          ev: ['repetti-2017'],
          cue: { ...back('wide', { poses: { hero: 'low', bou: 'wonder' } }), labels: [], physiology: worn, ease: 5 },
        },
        {
          text: 'কষ্ট রাগের কারণ বোঝায়। কাউকে আঘাত করার অনুমতি দেয় না।',
          ev: ['nhs-anger'],
          cue: { view: 'face', ease: 5, stage: { poses: { hero: 'ashamed' } } },
        },
      ],
    },
    {
      id: 'aj-outside',
      title: 'বিয়ের পর বদলে গেছে',
      beat: 'aftermath',
      lens: 'outside',
      setting: 'rural',
      state: start('bansh', 'family', { ...house, stretch: 0.9, mood: 0.2, poses: { hero: 'ground' } }, { physiology: worn }),
      segments: [
        { text: 'বিয়ের পর ভাইয়া বদলে গেছে।', ev: [], ...bon, cue: { view: 'bon' } },
        { text: 'এখন বউয়ের কথায় ওঠে বসে।', ev: [], ...baba, cue: { view: 'baba' } },
        { text: 'মায়ের ছেলেই রয়ে গেল।', ev: [], ...bou, cue: { view: 'bou' } },
        { text: 'সবাই তাঁকে নিয়ে বলছে। তাঁর সঙ্গে কেউ বলছে না।', ev: [], cue: { view: 'family', ease: 5 } },
        {
          text: 'চুপ থাকা, অল্পে রাগ, মানুষ এড়ানো। পুরুষের মন খারাপ এভাবেও দেখা দিতে পারে।',
          ev: ['mayo-male-depression', 'nimh-men'],
          cue: { view: 'face' },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'চেনা কারও মধ্যে কোনটা দেখেছেন?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'আগের মতো কথা বলেন না',
            cue: { view: 'face', stage: { poses: { hero: 'blank' } } },
            reply: 'সবার সামনে নয়। একা পেলে জিজ্ঞেস করুন, আর শুনুন।',
            evidence: ['nhs-helping-others', 'mayo-male-depression'],
          },
          {
            text: 'অল্পেই রেগে যান',
            cue: { view: 'body', stage: { poses: { hero: 'neck' }, glow: ['hot-neck'] } },
            reply: 'রাগ থামলে কথা বলুন। ভয় লাগলে আগে নিজে নিরাপদ থাকুন।',
            evidence: ['nhs-anger', 'nimh-men'],
          },
          {
            text: 'মাথাব্যথা, পেটব্যথা, ঘুম নেই',
            cue: { view: 'body', stage: { poses: { hero: 'belly' }, glow: ['hot-belly'] } },
            reply: 'মনের কষ্ট শরীর দিয়েও আসে। শরীরটাও ডাক্তার দেখে নিন।',
            evidence: ['nimh-men', 'mayo-male-depression'],
          },
          {
            text: 'এমন কাউকে মনে পড়ছে না',
            cue: { view: 'wide', stage: { poses: { hero: 'sit' }, glow: [] } },
            reply: 'ভালো কথা। তবু আজ একজন চুপচাপ মানুষকে জিজ্ঞেস করুন, কেমন আছেন।',
            evidence: ['nhs-helping-others'],
          },
        ],
      },
    },
    {
      id: 'aj-belief',
      title: 'চায়ের দোকানে',
      beat: 'belief',
      lens: 'outside',
      setting: 'rural',
      state: start('tong', 'pair', { mood: 0.1, poses: { hero: 'ground' } }, { physiology: worn }),
      segments: [
        { text: 'পুরুষ মানুষের আবার মন খারাপ কিসের!', ev: [], voice: 'other', who: 'seller', cue: { view: 'tea' } },
        { text: 'কথাটা তাঁর বাবাও শুনেছেন। হয়তো দাদাও।', ev: [], cue: { view: 'face', stage: { poses: { hero: 'shrug' } } } },
        {
          text: 'তাই অনেক পুরুষ কষ্টের কথা বলেন না, চিকিৎসাও কম নেন।',
          ev: ['nimh-men', 'mayo-male-depression'],
          cue: { view: 'pair', ease: 5, stage: { poses: { hero: 'low' } } },
        },
        { text: 'ভাইয়া, টাকার কথা না। তুমি কেমন আছ?', ev: [], ...tuhin, cue: { view: 'from' } },
        { text: 'ভালো নেই রে।', ev: [], ...anis, cue: { view: 'face', ease: 5, stage: { mood: 0, poses: { hero: 'absent' } } } },
        {
          text: 'সাহায্য চাওয়া দুর্বলতা নয়। ওটাই শক্তি।',
          ev: ['mayo-male-depression'],
          cue: { view: 'pair', stage: { poses: { hero: 'toLeft' } } },
        },
      ],
    },
    {
      id: 'aj-say',
      title: 'নিজের কথা নিজের মুখে',
      beat: 'steps',
      lens: 'inside',
      setting: 'rural',
      state: start('bansh', 'pair', { ...couple, stretch: 0.7, poses: { hero: 'toLeft' } }),
      segments: [
        { text: 'পরদিন, শান্ত একটা সময়ে।', ev: ['relate-family'] },
        { text: 'কাল চেঁচানোটা আমার ভুল ছিল।', ev: [], ...anis, cue: { view: 'face' } },
        { text: 'তুমি আমার, মা-ও আমার। মাঝখানে দাঁড়িয়ে আমি আর পারছি না।', ev: [], ...anis },
        { text: 'আমি ভাবতাম, আমাকে আর ভালো লাগে না।', ev: [], ...lipi, cue: { view: 'near' } },
        {
          text: 'দুজনে ঠিক করলেন, কোন কথাটা তাঁদের নিজেদের।',
          ev: ['usu-inlaws'],
          cue: { view: 'pair', ease: 5, stage: { stretch: 0.45, poses: { hero: 'holdLeft' } } },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'বাবা জমির কাগজ এগিয়ে দিলেন। আনিস কী বলতে পারেন?',
        options: [
          {
            text: 'বাবা, দুই দিন সময় দিন। লিপির সঙ্গে কথা বলে জানাব।',
            fits: true,
            cue: { view: 'face', stage: { poses: { hero: 'sit' }, stretch: 0.35 } },
            reply: 'বাবার সম্মান থাকল। নিজের মতও থাকল।',
            evidence: ['relate-family'],
          },
          {
            text: 'এই মাসে আমি এতটুকুই পারব।',
            fits: true,
            cue: { view: 'face', stage: { poses: { hero: 'sit' }, stretch: 0.35 } },
            reply: 'সীমাটা শান্তভাবে, পরিষ্কার করে বললে ভুল বোঝা কমে।',
            evidence: ['relate-family', 'usu-inlaws'],
          },
          {
            text: 'যা খুশি করুন। আমি তো কেউ না।',
            fits: false,
            cue: { view: 'body', stage: { poses: { hero: 'ground' }, stretch: 0.8 } },
            reply: 'কষ্টটা সত্যি। কিন্তু তিনি কী চান, কেউ জানল না।',
            evidence: ['relate-family'],
          },
          {
            text: 'লিপি রাজি না, আমি কী করব!',
            fits: false,
            cue: { view: 'pair', stage: { poses: { hero: 'shrug' }, stretch: 0.9 } },
            reply: 'দোষটা লিপির ঘাড়ে গেল। বলুন, এটা আমাদের দুজনের মত।',
            evidence: ['usu-inlaws'],
          },
        ],
      },
    },
    {
      id: 'aj-family',
      title: 'সবাই একটু করে ছাড়লে',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: start('bansh', 'family', { ...house, stretch: 0.6 }),
      segments: [
        { text: 'কাগজ থাক। আগে তোর কথাটা বল।', ev: [], ...baba, cue: { view: 'baba' } },
        { text: 'তোরা দুজন ঠিক কর। আমি শুনব।', ev: [], ...ma, cue: { view: 'ma', stage: { stretch: 0.4 } } },
        { text: 'আগে মায়ের কাছে একটু বসো। তারপর আমরা দুজন হাঁটব।', ev: [], ...bou, cue: { view: 'bou', stage: { stretch: 0.25 } } },
        { text: 'এই মাসে আমার টিউশনির টাকায় চলবে, ভাইয়া।', ev: [], ...bon, cue: { view: 'bon' } },
        {
          id: 'aj-family-4b',
          text: 'ঘরের ছোটরাও টের পায়। ঝগড়া ওদের সামনে নয়। বলুন, এতে ওদের কোনো দোষ নেই।',
          ev: ['rcn-conflict'],
          cue: { view: 'family' },
        },
        {
          text: 'সব ঘরে এত সহজে হয় না। শুরুটা শোনা দিয়ে হতে পারে।',
          ev: ['nhs-helping-others'],
          cue: { view: 'family', ease: 5, stage: { stretch: 0.12, poses: { hero: 'notice' } } },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'আপনি তাঁর স্ত্রী, মা, বাবা, ভাই বা বোন হলে কোনটা বলবেন?',
        options: [
          {
            text: 'তোমাকে আগের মতো লাগছে না। কী হয়েছে?',
            fits: true,
            cue: { view: 'face', stage: { poses: { hero: 'notice' }, stretch: 0.1 } },
            reply: 'এতে দোষ দেওয়া নেই, খেয়াল আছে। মুখ খোলা সহজ হয়।',
            evidence: ['nhs-helping-others'],
          },
          {
            text: 'এখন না বললেও চলবে। আমি আছি।',
            fits: true,
            cue: { view: 'wide', stage: { poses: { hero: 'sit' }, stretch: 0.1 } },
            reply: 'চাপ না দিয়ে পাশে থাকা। এটাও সাহায্য।',
            evidence: ['nhs-helping-others'],
          },
          {
            text: 'আমি, না ও? একজনকে বেছে নাও।',
            fits: false,
            cue: { view: 'rack', stage: { poses: { hero: 'ground' }, stretch: 1 } },
            reply: 'চাপ আরও বাড়ল। কাউকে না হারিয়েও সমস্যার কথা বলা যায়।',
            evidence: ['usu-inlaws'],
          },
          {
            text: 'সব সংসারেই এমন হয়। এত ভাবো কেন?',
            fits: false,
            cue: { view: 'face', stage: { poses: { hero: 'blank' }, stretch: 0.6 } },
            reply: 'কষ্টটা ছোট হয়ে গেল। মানুষটা আরও চুপ হয়ে যেতে পারেন।',
            evidence: ['nhs-helping-others'],
          },
        ],
      },
    },
    {
      id: 'aj-help',
      title: 'ডাক্তারের ঘরে',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'শরীর, ঘুম, মেজাজ, সবটা বলুন। শরীরের কারণও দেখব।', ev: ['nimh-men', 'nhs-depression'], ...doctor, cue: { view: 'doctor' } },
        {
          text: 'দুই সপ্তাহ ধরে প্রায় রোজ মন খারাপ, বা কিছুই ভালো না লাগা। তখন আর দেরি নয়।',
          ev: ['who-depression', 'nhs-depression'],
          cue: { view: 'face' },
        },
        { text: 'কথা বলার চিকিৎসা আছে। ওষুধ লাগবে কি না, ডাক্তার ঠিক করেন।', ev: ['who-depression', 'nhs-depression'], cue: { view: 'talk' } },
        { text: 'আগে এলে চিকিৎসা ভালো কাজ করে।', ev: ['nimh-men'], cue: { view: 'pair' } },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'pair', overlay: 'alone' },
        },
        {
          text: 'কাছের স্বাস্থ্যকেন্দ্র বা হাসপাতাল দিয়ে শুরু করুন।',
          ev: ['nimh-men', 'nhs-depression'],
          cue: { view: 'door', stage: { glow: ['door'] } },
        },
        {
          text: 'ঘরে হুমকি বা মারধর থাকলে সেটা টানাপোড়েন নয়, নির্যাতন। এখনই বিপদ হলে ৯৯৯।',
          ev: ['nhs-abuse', 'bd-999'],
          cue: { view: 'talk', overlay: 'emergency', stage: { glow: [] } },
        },
      ],
    },
    {
      id: 'aj-close',
      title: 'শার্টটা আবার মেলে গেল',
      beat: 'hope',
      lens: 'inside',
      setting: 'rural',
      state: start('bansh', 'family', { ...house, stretch: 0.2, poses: { hero: 'sit' } }),
      segments: [
        { text: 'কয়েক সপ্তাহ পর। মতের অমিল আছে, চাপটা কমেছে।', ev: [], cue: { ease: 5 } },
        { text: 'সবাইকে খুশি রাখা একা তাঁর কাজ নয়।', ev: [], cue: { view: 'shirt', ease: 5, stage: { stretch: 0 } } },
        { text: 'আনিস, তুই কেমন আছিস?', ev: [], ...ma, cue: { view: 'ma' } },
        {
          text: 'ঘরের চুপচাপ মানুষটাকে আজ এই কথাটাই জিজ্ঞেস করুন।',
          ev: ['nhs-helping-others'],
          cue: { view: 'face', physiology: calm, stage: { poses: { hero: 'notice' } } },
        },
      ],
    },
  ],
  casting: { tong: { hero: 'arif', near: 'rafi', beside: null, seller: 'karim' }, chamber: { hero: 'arif', near: 'rafi' } },
  keyTerms: [
    {
      term: 'কর্টিসল',
      en: 'Cortisol',
      meaning: 'চাপের সময় কিডনির ওপরের গ্রন্থি থেকে আসা হরমোন। শরীরকে সামাল দিতে সাহায্য করে।',
      evidence: ['openstax-adrenal', 'apa-stress'],
    },
    {
      term: 'বিষণ্নতা',
      en: 'Depression',
      meaning: 'অন্তত দুই সপ্তাহ ধরে প্রায় রোজ মন খারাপ বা কিছুই ভালো না লাগা। পুরুষের বেলায় রাগ বা চুপ থাকা আগে চোখে পড়তে পারে।',
      evidence: ['who-depression', 'mayo-male-depression'],
    },
    {
      term: 'সীমা',
      en: 'Boundary',
      meaning: 'কোনটা পারব, কোনটা নয়, তা সম্মান রেখে পরিষ্কার করে বলা।',
      evidence: ['relate-family', 'usu-inlaws'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'ভাই আগের মতো কথা বলে না, অল্পে রাগে। আগে কী করা যায়?',
      options: ['বিয়ের দোষ দেওয়া', 'একা পেলে জিজ্ঞেস করা, আর শোনা', 'সবার সামনে ধরা'],
      answer: 1,
      explain: 'বদলটা কষ্টের চিহ্নও হতে পারে। শোনা দিয়ে শুরু হয়।',
      scene: 'aj-outside',
      evidence: ['nhs-helping-others', 'mayo-male-depression'],
    },
    {
      id: 'q2',
      question: 'মায়ের কাছে স্ত্রীর সঙ্গে নেওয়া সিদ্ধান্ত কীভাবে বলবেন?',
      options: ['ও রাজি না', 'আমরা দুজন ঠিক করেছি', 'কিছুই বলব না'],
      answer: 1,
      explain: 'দোষটা একজনের ঘাড়ে যায় না।',
      scene: 'aj-say',
      evidence: ['usu-inlaws'],
    },
  ],
  today: 2,
  summary: [
    { text: 'চুপ থাকা বা রাগের পেছনে কষ্ট থাকতে পারে।', still: 'aj-outside-5' },
    { text: 'কষ্ট কারণ বোঝায়, আঘাতের অনুমতি দেয় না।', still: 'aj-snap-8' },
    { text: 'নিজের কথা নিজের মুখে, শান্ত সময়ে।', still: 'aj-say-5' },
    { text: 'জিজ্ঞেস করুন, তুমি কেমন আছ?', still: 'aj-close-3' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'মা, বাবা, স্ত্রী, বোন, কাউকে দোষী দেখানো হয়নি। প্রত্যেকের ভয় আলাদা করে দেখানো হয়েছে।',
    'রাগের কারণ বোঝানো হয়, রাগ দিয়ে কাউকে কষ্ট দেওয়া সমর্থন করা হয় না।',
    'সংসারে থাকা, আলাদা হওয়া বা সম্পর্ক রাখা নিয়ে কোনো পরামর্শ নেই।',
    'বাংলাদেশে মা ও স্ত্রীর মাঝে আটকে পড়া পুরুষদের নিয়ে সরাসরি গবেষণা পাওয়া যায়নি। কাছের তথ্য নেপালের একটা ছোট গবেষণার।',
    'বাঁশের ভার উপমা, আর সেটা পর্দায় লেখা থাকে। উঠানে কোনো দড়ি নেই, ইচ্ছে করেই।',
  ],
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
    { version: '0.1.0', date: '2026-12-23', note: 'আনিসের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' },
    { version: '0.2.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: aj-family-4b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
    {
      version: '0.3.0',
      date: '2026-12-24',
      note: 'দুর্বল তিন দৃশ্য পালিশ: পেটের মোচড় আলাদা করে, ভেতর থেকে আবার উঠানে সবার মাঝখানে ফেরা, রাগের পর নিচু মুখ, চায়ের দোকানে হেসে উড়িয়ে দেওয়া থেকে মাথা নামা। কথা একই। বিশেষজ্ঞ দেখেননি।',
    },
  ],
};
