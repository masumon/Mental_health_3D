// Authoring source: Tania's first year after the wedding. Five jars with no names, and the names that small acts write on them.
// Script outline: research topic T06. People and lines are composed examples, and the app says so.
import { CORTEX, all, back, brain, calm, inner, into, person, rising, start } from './shared.mjs';

const saas = { voice: 'other', who: 'saas' };
const maa = { voice: 'companion', who: 'maa' };
const tania = { voice: 'other', who: 'hero' };
const arif = { voice: 'companion', who: 'cook' };
const doctor = { voice: 'other', who: 'doctor' };
/** Arif is in the kitchen twice over: at the door between two sides, or at the stove. */
const dawn = { away: ['cook'], stretch: 1, poses: { hero: 'stir', saas: 'toRight', mate: 'wonder' } };
const together = { away: ['mate'], stretch: 1, mood: 0, poses: { hero: 'toRight', saas: 'toRight', cook: 'stir' } };
/** Her corner at night. Her mother's room shows only when the phone joins the two. */
const night = { away: ['maa'], stretch: 0.9, poses: { hero: 'awake', maa: 'call' } };
const joined = { away: [], stretch: 0.7, poses: { hero: 'call', maa: 'call' } };

export default {
  schemaVersion: '1.1.0',
  id: 'first-year',
  version: '0.3.0',
  title: 'বিয়ের পরের প্রথম বছর',
  subtitle: 'তানিয়ার নতুন রান্নাঘর, নামহীন পাঁচটা বয়াম',
  audience: 'যাঁর নতুন বিয়ে হয়েছে, তাঁর স্বামী, শাশুড়ি, মা, আর যাঁরা নতুন কাউকে ঘরে আনছেন',
  ages: ['adult'],
  contentNote: 'নতুন সংসারের চাপ আর মন খারাপের কথা আছে। নির্যাতনের কোনো দৃশ্য নেই, কোথায় সাহায্য মেলে তা বলা আছে। চরিত্রগুলো বানানো।',
  objectives: [
    'নতুন ঘরে শরীর ও মন কেন ক্লান্ত হয়',
    'স্বামী, শাশুড়ি ও মা কী করলে পথ সহজ হয়',
    'কোনটা নতুন জায়গার চাপ, কোনটা নয়',
    'কখন, কার কাছে সাহায্য নেবেন',
  ],
  disclaimer:
    'সরল করা ব্যাখ্যার দৃশ্য। কোনো ঘরে থাকবেন কি না, তা এই app বলে না। নতুন জায়গার চাপ আর নির্যাতনের সীমারেখা কোনো বিশেষজ্ঞ এখনো দেখেননি।',
  scenes: [
    {
      id: 'fy-onset',
      title: 'তৃতীয় সকাল',
      beat: 'onset',
      lens: 'outside',
      setting: 'rural',
      state: start('heshel', 'wide', { ...dawn }, { physiology: calm }),
      segments: [
        { text: 'বিয়ের পর তৃতীয় সকাল। তানিয়া নতুন ঘরের রান্নাঘরে।', ev: [], cue: { ease: 5 } },
        { text: 'তাকে এতগুলো বয়াম। কোনটায় কী, সে জানে না।', ev: [], cue: { view: 'jars', ease: 5, stage: { thoughts: ['কোনটায় হলুদ?'] } } },
        { text: 'ভাত উথলে ওঠে।', ev: [], cue: { view: 'stove', stage: { glow: ['pot'], thoughts: [] } } },
        {
          text: 'মনে হয়, সবাই তাকিয়ে আছে।',
          ev: [],
          cue: { view: 'eyes', physiology: rising, stage: { stare: 0.8, mood: 0.15, glow: [], poses: { hero: 'startle' } } },
        },
      ],
    },
    {
      id: 'fy-body',
      title: 'শরীর আগে টের পায়',
      beat: 'body',
      lens: 'inside',
      setting: 'rural',
      state: start(
        'heshel',
        'face',
        { ...dawn, mood: 0.15, glow: ['hot-head'], poses: { ...dawn.poses, hero: 'press' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'মাথাটা সকাল থেকে ধরে আছে।', ev: ['nhs-stress', 'apa-stress'] },
        {
          id: 'fy-body-5',
          text: 'চাপ অনেক দিন চললে ঘাড় আর মাথার পেশিও শক্ত হয়ে থাকে।',
          ev: ['apa-stress'],
          cue: {
            ...into(
              'shoulders',
              { ...person, 'neck-shoulder-muscles': 'solid' },
              { ...dawn, glow: [], poses: { ...dawn.poses, hero: 'sit' } },
            ),
            highlight: ['neck-shoulder-muscles'],
            labels: ['neck-shoulder-muscles'],
            ease: 4,
          },
        },
        {
          id: 'fy-body-2',
          text: 'খেতে বসে।',
          ev: [],
          cue: { ...back('table', { ...dawn, glow: ['plate'], poses: { ...dawn.poses, hero: 'low' } }), highlight: [], labels: [] },
        },
        {
          id: 'fy-body-2b',
          text: 'গলা দিয়ে ভাত নামে না।',
          ev: ['apa-stress'],
          cue: { view: 'body', ease: 5, stage: { glow: ['hot-throat'], poses: { hero: 'throat' } } },
        },
        {
          id: 'fy-body-4',
          text: 'চাপে শরীর কর্টিসল ছাড়ে।',
          ev: ['openstax-adrenal', 'apa-stress'],
          cue: {
            ...into(
              'person',
              { ...person, adrenals: 'solid', hypothalamus: 'solid', pituitary: 'solid' },
              { ...dawn, glow: [], poses: { ...dawn.poses, hero: 'sit' } },
            ),
            highlight: ['adrenals'],
            ease: 4,
          },
        },
        {
          id: 'fy-body-4b',
          text: 'কিডনির ওপরের ছোট গ্রন্থি থেকে।',
          ev: ['openstax-adrenal'],
          cue: {
            ...into('adrenal', { ...person, adrenals: 'solid', kidneys: 'solid' }, { stretch: 1 }),
            highlight: ['adrenals'],
            labels: ['adrenals'],
          },
        },
        {
          id: 'fy-body-3',
          text: 'চোখে পানি আসে। সে ধোঁয়ার দোষ দেয়।',
          ev: [],
          cue: {
            ...back('face', { ...dawn, mood: 0.2, glow: ['hot-eyes'], poses: { ...dawn.poses, hero: 'low' } }),
            highlight: [],
            labels: [],
            ease: 5,
          },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'নতুন কোনো জায়গায় গেলে আপনার শরীর কী বলে?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        cue: { ...back('body', { ...dawn, mood: 0.1, glow: [], poses: { ...dawn.poses, hero: 'tired' } }), labels: [], physiology: calm },
        options: [
          {
            text: 'মাথা ধরে',
            cue: { view: 'face', stage: { glow: ['hot-head'], poses: { hero: 'press' } } },
            reply: 'চাপে অনেকেরই হয়। ঘাড় আর কপাল একটু ঢিলা করুন। বারবার হলে ডাক্তার দেখান।',
            evidence: ['nhs-stress', 'apa-stress'],
          },
          {
            text: 'খিদে থাকে না',
            cue: { view: 'body', stage: { glow: ['hot-belly'], poses: { hero: 'belly' } } },
            reply: 'চাপে খিদে কমতে পারে, কারও আবার বাড়ে। তানিয়ারও তাই।',
            evidence: ['apa-stress'],
          },
          {
            text: 'চোখে পানি আসে',
            cue: { view: 'face', stage: { glow: ['hot-eyes'], poses: { hero: 'tired' } } },
            reply: 'কান্না লুকাতে হবে না। যাঁকে ভরসা করেন, তাঁকে বলুন।',
            evidence: ['nhs-low-mood'],
          },
          {
            text: 'রাতে ঘুম আসে না',
            cue: { view: 'body', stage: { glow: ['hot-head'], poses: { hero: 'tired' } } },
            reply: 'দুশ্চিন্তায় ঘুম কমে। তানিয়াও এখন রাতে জেগে।',
            evidence: ['nhs-gad'],
          },
        ],
      },
    },
    {
      id: 'fy-mind',
      title: 'আমি এখানে কে?',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'rural',
      state: start('nishut', 'room', { ...night, mood: 0.15 }, { physiology: rising }),
      segments: [
        { text: 'রাতে সবাই ঘুমায়। দেয়ালে ভেসে ওঠে বাপের বাড়ির ছায়া।', ev: [], cue: { view: 'wall', ease: 6, stage: { stretch: 1 } } },
        { text: 'আমি এখানে কে?', ev: [], ...inner, cue: { view: 'face', stage: { thoughts: ['আমি এখানে কে?'] } } },
        { text: 'ভুল করলেই সবাই দেখবে।', ev: [], ...inner, cue: { stage: { thoughts: ['আমি এখানে কে?', 'আবার ভুল হবে'] } } },
        {
          text: 'নতুন ঘর, নতুন মানুষ, নতুন নিয়ম। মস্তিষ্ককে বেশি খাটতে হয়।',
          ev: ['egner-2023', 'van-raalten-2008'],
          cue: { ...into('brain', brain, night), cut: 0, highlight: ['prefrontal'], labels: ['prefrontal'], ease: 4 },
        },
        {
          text: 'তাই দিন শেষে এত ক্লান্তি। এটা দুর্বলতা নয়।',
          ev: ['nhs-stress', 'egner-2023'],
          cue: { ...back('body', { ...night, mood: 0.1, poses: { ...night.poses, hero: 'tired' } }), labels: [] },
        },
        {
          text: 'অভ্যাস হলে একই কাজে মস্তিষ্কের কিছু অংশের খাটনি কমে।',
          ev: ['van-raalten-2008'],
          cue: { view: 'room', stage: { mood: 0, stretch: 0.6 } },
        },
      ],
      interaction: {
        type: 'settle',
        cue: into('person', { ...person, ...all(CORTEX, 'ghost') }, { ...night, stretch: 0.4 }),
        prompt: 'তানিয়ার সঙ্গে আস্তে শ্বাস ছাড়ুন। প্রতিবার একবার স্পর্শ করুন।',
        done: 'রাতটা একটু হালকা। যতটা আরাম লাগে, ততটুকুই।',
        note: 'ছবিটা আপনার স্পর্শে চলে, আপনার শরীর মাপে না।',
        rates: [98, 92, 86, 80, 74],
      },
    },
    {
      id: 'fy-call',
      title: 'মায়ের ফোন',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: start('nishut', 'ring', { ...night, glow: ['phone'] }),
      segments: [
        { text: 'ফোন বাজে। মা।', ev: [] },
        { text: 'ভালো আছি, মা।', ev: [], ...tania, cue: { view: 'both', ease: 5, stage: { ...joined, glow: [] } } },
        { text: 'কেমন আছিস, সত্যি করে বল।', ev: [], ...maa, cue: { view: 'maa' } },
        { text: 'ওপাশে অনেকক্ষণ কোনো কথা নেই।', ev: [], cue: { view: 'face', stage: { mood: 0.15, thoughts: ['মাকে বলব?'] } } },
      ],
      interaction: {
        type: 'say',
        prompt: 'মেয়ে ফোনে চুপ করে আছে। আপনি মা হলে কী বলতেন?',
        cue: { view: 'both', stage: { ...joined, mood: 0.1, thoughts: [] } },
        options: [
          {
            text: 'মেয়েদের এমন সইতে হয়।',
            fits: false,
            cue: { view: 'face', stage: { mood: 0.3, thoughts: ['আর বলব না'] } },
            reply: 'সে আর বলে না। পরের বারও বলবে, “ভালো আছি।”',
            evidence: ['nhs-helping-others'],
          },
          {
            text: 'কাঁদতে চাইলে কাঁদ। আমি শুনছি।',
            fits: true,
            cue: { view: 'maa', stage: { mood: 0, stretch: 0.4 } },
            reply: 'আগে শোনা, পরে কথা। তানিয়ার গলা একটু হালকা হয়।',
            evidence: ['nhs-helping-others', 'rcpsych-depression'],
          },
          {
            text: 'দাঁড়া, এখনই তোর শাশুড়িকে ধরছি!',
            fits: false,
            cue: { view: 'both', stage: { mood: 0.2, stretch: 0.8, thoughts: ['কেন যে বললাম'] } },
            reply: 'রাগটা আসে মায়া থেকে। তবে আগে জেনে নিন, সে নিজে কী চায়।',
            evidence: ['nhs-helping-others', 'who-lives-2014'],
          },
          {
            text: 'কেউ ভয় দেখায়? গায়ে হাত তোলে?',
            fits: true,
            cue: { view: 'maa', stage: { mood: 0 } },
            reply: 'এটা জিজ্ঞেস করা জরুরি। উত্তর হ্যাঁ হলে সেটা নতুন জায়গার চাপ নয়। ১০৯ নম্বরে সাহায্য আছে।',
            evidence: ['who-lives-2014', 'bd-109'],
          },
        ],
      },
    },
    {
      id: 'fy-eyes',
      title: 'এক ঘর, তিন জোড়া চোখ',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: start('heshel', 'eyes', { ...dawn, poses: { ...dawn.poses, hero: 'tired' } }),
      segments: [
        { text: 'বউ মিশতে চায় না।', ev: [], ...saas, cue: { view: 'saas' } },
        { text: 'বাইরে থেকে দেখা যায় একটা চুপচাপ মেয়ে।', ev: [], cue: { view: 'pair', ease: 4 } },
        { text: 'ভেতরে সে চুপ, কারণ ভুলের ভয়।', ev: [], cue: { view: 'face', stage: { mood: 0.2, thoughts: ['বললে যদি হাসে?'] } } },
        {
          text: 'দুই পক্ষ সামলাব কীভাবে?',
          ev: [],
          voice: 'inner',
          who: 'mate',
          cue: { view: 'mate', stage: { thoughts: [], mood: 0.1, glow: ['doorway'] } },
        },
        { text: 'আরিফও একা ভাবে। পুরুষ বলে কাউকে বলে না।', ev: [], cue: { view: 'mate', stage: { poses: { mate: 'absent' } } } },
        {
          text: 'শাশুড়িও একদিন এই দরজা দিয়ে নতুন বউ হয়ে ঢুকেছিলেন।',
          ev: [],
          cue: { view: 'eyes', ease: 6, stage: { mood: 0, glow: ['doorway'] } },
        },
        {
          text: 'এই রান্নাঘরে এখন আমি কে?',
          ev: [],
          voice: 'inner',
          who: 'saas',
          cue: { view: 'saas', stage: { glow: [], poses: { saas: 'gaze' } } },
        },
      ],
      note: 'তিনজনের কষ্ট তিন রকম। কথা না হলে কেউ কারওটা দেখে না। শাশুড়ির শেষ ভাবনাটা তানিয়ার রাতের ভাবনারই আরেক পিঠ।',
    },
    {
      id: 'fy-belief',
      title: 'মেয়েদের এমন সইতে হয়?',
      beat: 'belief',
      lens: 'outside',
      setting: 'rural',
      state: start('heshel', 'saas', { ...dawn, poses: { ...dawn.poses, hero: 'tired' } }),
      segments: [
        { text: 'মেয়েদের এমন সইতে হয়।', ev: [], ...saas },
        {
          text: 'কথাটা তাঁকেও একদিন কেউ বলেছিল।',
          ev: [],
          cue: { view: 'saas', ease: 6, stage: { glow: ['doorway'], poses: { saas: 'gaze' } } },
        },
        {
          text: 'বাংলাদেশের জরিপে প্রায় পাঁচজনে একজন বিবাহিত নারীর মধ্যে উদ্বেগ বা বিষণ্নতার লক্ষণ মিলেছে।',
          ev: ['walter-2025'],
          cue: { view: 'wide', ease: 5, stage: { glow: [], away: ['cook', 'saas', 'mate'], poses: { hero: 'low' } } },
        },
        {
          text: 'তাঁদের পাঁচজনে চারজন কারও কাছে সাহায্য চাননি।',
          ev: ['walter-2025'],
          cue: { view: 'face', stage: { mood: 0.2, thoughts: ['শুধু আমারই?'], poses: { hero: 'absent' } } },
        },
        {
          text: 'তানিয়া একা নয়। এটা তার দুর্বলতাও নয়।',
          ev: ['walter-2025', 'who-mhgap-dep'],
          cue: { view: 'body', stage: { mood: 0, thoughts: [], poses: { hero: 'notice' } } },
        },
        {
          text: 'চুপ করে সওয়া কোনো চিকিৎসা নয়। বলা যায়, সাহায্যও চাওয়া যায়।',
          ev: ['nhs-helping-others', 'who-depression'],
          cue: { view: 'pair', stage: { away: ['cook'], poses: { hero: 'tellLeft', saas: 'toLeft' } } },
        },
      ],
    },
    {
      id: 'fy-worse',
      title: 'যা দূরত্ব বাড়ায়',
      beat: 'urge',
      lens: 'outside',
      setting: 'rural',
      state: start('heshel', 'pair', { ...dawn, mood: 0.1, poses: { ...dawn.poses, hero: 'tired' } }),
      segments: [
        { text: 'পাশের বাড়ির বউ কত কাজের!', ev: [], ...saas, cue: { stage: { poses: { hero: 'ashamed' } } } },
        {
          text: 'তুলনা আর সবার সামনে খোঁটা। তানিয়া আরও চুপ হয়ে যায়।',
          ev: [],
          cue: { view: 'face', stage: { mood: 0.25, thoughts: ['আমি পারি না'], poses: { hero: 'low' } } },
        },
        { text: 'সবার শেষে সে খায়। হাঁড়িতে তখন যা থাকে।', ev: [], cue: { view: 'table', stage: { glow: ['plate'], thoughts: [] } } },
        {
          text: 'নেপালের এক গবেষণায়, সব সময় শেষে খাওয়া নতুন বউদের মন খারাপের লক্ষণ বেশি ছিল।',
          ev: ['gopalakrishnan-2023-eating'],
          cue: { view: 'wide', ease: 5, stage: { glow: [], away: ['cook', 'saas', 'mate'], poses: { hero: 'ground' } } },
        },
        {
          text: 'স্বামী আর শাশুড়ির সঙ্গে সম্পর্ক যেখানে ভালো, সেখানে লক্ষণ কম।',
          ev: ['gopalakrishnan-2023-mil'],
          cue: { view: 'eyes', stage: { away: ['cook'], mood: 0.05, poses: { hero: 'toLeft' } } },
        },
        {
          text: 'ফোন কেড়ে নেওয়া, মা-বাবার সঙ্গে কথা বন্ধ করা নতুন জায়গার চাপ নয়। এটা নিয়ন্ত্রণ।',
          ev: ['nhs-abuse', 'bd-dv-act-2010'],
          cue: { view: 'face', stage: { mood: 0.2, poses: { hero: 'tired' } } },
        },
      ],
    },
    {
      id: 'fy-names',
      title: 'বয়ামে নাম লেখা',
      beat: 'steps',
      lens: 'outside',
      setting: 'rural',
      state: start('heshel', 'team', { ...together }),
      segments: [
        { text: 'মা, আজ ভাত আমি বসাই।', ev: [], ...arif, cue: { view: 'cook' } },
        { text: 'তুই পারবি?', ev: [], ...saas, cue: { view: 'saas' } },
        { text: 'ভাত একটু ধরে যায়। তিনজনই হেসে ফেলে।', ev: [], cue: { view: 'team', ease: 4, stage: { glow: ['pot'] } } },
        { text: 'কোনটায় কী, আয়, নাম লিখে দিই।', ev: [], ...saas, cue: { view: 'pair', stage: { glow: [], poses: { hero: 'toLeft' } } } },
      ],
      interaction: {
        type: 'touch',
        prompt: 'পাঁচটা বয়াম, পাঁচটা ছোট কাজ। একে একে স্পর্শ করে নাম দিন।',
        note: 'সব ঘরে সব কটা এক দিনে হয় না। একটা দিয়ে শুরু করা যায়। ভয় বা মার থাকলে এগুলো যথেষ্ট নয়।',
        done: 'তাকটা আর অচেনা নয়।',
        cue: { view: 'touch', stage: { ...together, glow: [], poses: { hero: 'toLeft', saas: 'toRight', cook: 'stir' } } },
        from: { stretch: 1 },
        spots: [
          {
            mark: 'jar-work',
            name: 'কাজ ভাগ',
            reply: 'রান্না, কাপড়, বাজার। আরিফ নিজের ভাগটা নিজে নেয়।',
            evidence: ['nhs-helping-others', 'usu-before-marriage'],
            cue: { view: 'touch' },
          },
          {
            mark: 'jar-side',
            name: 'পাশে থাকা',
            reply: 'কেউ খোঁটা দিলে আরিফ সবার সামনে বলে, “ও শিখছে, আমিও শিখছি।”',
            evidence: ['gopalakrishnan-2023-mil', 'nhs-helping-others'],
            cue: { view: 'touch' },
          },
          {
            mark: 'jar-talk',
            name: 'একান্ত কথা',
            reply: 'সপ্তাহে একদিন শুধু দুজন। একজন বলে, আরেকজন আগে শোনে।',
            evidence: ['nhs-helping-others'],
            cue: { view: 'touch' },
          },
          {
            mark: 'jar-home',
            name: 'মায়ের ফোন',
            reply: 'মা-বাবার সঙ্গে নিয়মিত কথা। অনুমতি নিতে হয় না।',
            evidence: ['nhs-loneliness', 'nhs-abuse'],
            cue: { view: 'touch' },
          },
          {
            mark: 'jar-self',
            name: 'নিজের সময়',
            reply: 'পছন্দের একটা কাজ, বা পাড়ার কারও সঙ্গে একটু গল্প।',
            evidence: ['nhs-loneliness'],
            cue: { view: 'touch' },
          },
        ],
      },
    },
    {
      id: 'fy-help',
      title: 'কখন সাহায্য নেবেন',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'দুই সপ্তাহের বেশি প্রায় রোজ মন খারাপ থাকলে ডাক্তার দেখান।', ev: ['nhs-low-mood', 'who-depression'] },
        {
          id: 'fy-help-1b',
          text: 'মন ভার থেকে গেলে সংসার, পড়া, আপনজনের সঙ্গেও টান পড়ে। তাই আগে বলা ভালো।',
          ev: ['who-depression'],
          cue: { view: 'face' },
        },
        { text: 'কথা বলার চিকিৎসা আছে। দরকার হলে ওষুধও আছে।', ev: ['who-depression'], ...doctor, cue: { view: 'doctor' } },
        { text: 'আগে একা কথা বলতে চাইলে ডাক্তারকে সেটা বলুন।', ev: ['who-lives-2014'], cue: { view: 'face' } },
        { text: 'মাঝখানে চাপে থাকা আরিফও নিজের জন্য আসতে পারে।', ev: ['nhs-stress', 'nhs-gad'], cue: { view: 'pair' } },
        {
          id: 'fy-help-4b',
          text: 'আইনে আঠারোর আগে মেয়ে অপ্রাপ্তবয়স্ক, বিয়ে হলেও। তার জন্য ১০৯৮, দিনরাত, বিনা খরচে।',
          ev: ['bd-child-marriage-2017', 'bd-1098'],
          cue: { view: 'door' },
        },
        { text: 'মনোরোগ বিশেষজ্ঞ, মনোবিজ্ঞানী, বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন।', ev: ['nhs-gad'], cue: { view: 'wide' } },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'pair', overlay: 'alone', stage: { poses: { near: 'offerRight' } } },
        },
        {
          text: 'ভয় দেখানো, মার বা ঘরে আটকে রাখা হলে ১০৯। এখনই বিপদ হলে ৯৯৯।',
          ev: ['bd-109', 'bd-999', 'bd-dv-act-2010'],
          cue: { view: 'door', overlay: 'emergency', stage: { glow: ['door'] } },
        },
      ],
    },
    {
      id: 'fy-close',
      title: 'আপন হতে সময় লাগে',
      beat: 'hope',
      lens: 'outside',
      setting: 'rural',
      state: start('heshel', 'jars', { ...together, stretch: 0, glow: ['chalk'], poses: { ...together.poses, hero: 'toLeft' } }),
      segments: [
        { text: 'কয়েক মাস পর। হলুদ, মরিচ, জিরা। শাশুড়ির হাতের লেখা।', ev: [], cue: { ease: 5 } },
        { text: 'নতুন জায়গায় আপন মানুষ তৈরি হতে সময় লাগে। অনেকেই একটু একটু করে গড়েন।', ev: ['hruschka-2022'], cue: { view: 'team' } },
        { text: 'আজ সবাই একসঙ্গে খেতে বসেছে।', ev: [], cue: { view: 'table', stage: { glow: ['chalk', 'thala'] } } },
        {
          text: 'সব কথা এক দিনে নয়। যাঁকে ভরসা করেন, আজ তাঁকে একটা কথা বলুন।',
          ev: ['nhs-loneliness', 'nhs-low-mood'],
          cue: { view: 'team', ease: 6 },
        },
      ],
    },
  ],
  casting: { chamber: { hero: 'tania', near: 'arif' } },
  keyTerms: [
    {
      term: 'কর্টিসল',
      en: 'Cortisol',
      meaning: 'চাপের সময় কিডনির ওপরের ছোট গ্রন্থি থেকে বের হওয়া একটা হরমোন।',
      evidence: ['openstax-adrenal', 'apa-stress'],
    },
    {
      term: 'নিয়ন্ত্রণমূলক আচরণ',
      en: 'Controlling behaviour',
      meaning: 'ফোন, টাকা, চলাফেরা বা আপনজনের সঙ্গে যোগাযোগ আটকে রাখা। এটা নির্যাতনের একটা ধরন।',
      evidence: ['nhs-abuse', 'bd-dv-act-2010'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'নতুন বউ চুপচাপ। প্রথমে কোনটা কাজে লাগে?',
      options: ['বলা, “মিশতে শেখো”', 'একা পেলে জিজ্ঞেস করা, কেমন আছে, তারপর শোনা', 'পাশের বাড়ির বউয়ের উদাহরণ দেওয়া'],
      answer: 1,
      explain: 'চুপ থাকার পেছনে ভয় থাকতে পারে। আগে শুনলে সেটা জানা যায়।',
      scene: 'fy-eyes',
      evidence: ['nhs-helping-others'],
    },
    {
      id: 'q2',
      question: 'কোনটা নতুন জায়গার চাপ নয়, সাহায্য চাওয়ার কারণ?',
      options: ['প্রথম কদিন ক্লান্ত লাগা', 'কোন বয়ামে কী, ভুলে যাওয়া', 'মা-বাবার সঙ্গে ফোনে কথা বলতে না দেওয়া'],
      answer: 2,
      explain: 'যোগাযোগ আটকে রাখা নিয়ন্ত্রণ। ১০৯ নম্বরে কথা বলা যায়।',
      scene: 'fy-worse',
      evidence: ['nhs-abuse', 'bd-dv-act-2010', 'bd-109'],
    },
  ],
  today: 1,
  summary: [
    { text: 'নতুন জায়গায় ক্লান্তি দুর্বলতা নয়।', still: 'fy-mind-5' },
    { text: 'আগে শুনুন, পরে বলুন।', still: 'fy-call-3' },
    { text: 'ছোট কাজে অচেনা তাক চেনা হয়।', still: 'fy-names-3' },
    { text: 'ভয় বা মার থাকলে ১০৯, বিপদে ৯৯৯।', still: 'fy-help-7' },
  ],
  sensitive: true,
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়। সবাই প্রাপ্তবয়স্ক, একান্ত কোনো দৃশ্য নেই।',
    'নতুন জায়গার চাপ আর নির্যাতনের সীমারেখা বিশেষজ্ঞ আগে দেখবেন। গল্পে কোথাও সইতে, মিটমাট করতে বা ওই ঘরে থেকে যেতে বলা হয়নি।',
    'শাশুড়ি, স্বামী বা মা, কাউকে খারাপ মানুষ করে দেখানো হয়নি। যৌথ পরিবার নিয়ে কোনো রায় নেই।',
    'শেষে খাওয়া আর সম্পর্কের দুটি গবেষণা নেপালের এক জেলার ২০০ জনকে নিয়ে। সম্পর্ক দেখায়, কারণ প্রমাণ করে না।',
    'মস্তিষ্কের কথাটা ছোট একটা ল্যাব পরীক্ষা (১১ জন) আর একটা সাধারণ পর্যালোচনা থেকে নেওয়া। নতুন সংসার নিয়ে সরাসরি কোনো গবেষণা নয়।',
    'আরিফ ডাক্তারের ঘরে সঙ্গে আছে। ভয়ের সম্পর্ক হলে দুজনকে একসঙ্গে বসানো বিপদ বাড়াতে পারে, তাই একা কথা বলার লাইনটা রাখা।',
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
    {
      version: '0.1.0',
      date: '2026-12-23',
      note: 'তানিয়ার প্রথম বছরের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক কোনো বিশেষজ্ঞ দেখেননি। ছবি এখনো তোলা হয়নি।',
    },
    { version: '0.2.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: fy-help-4b, fy-help-1b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
    {
      version: '0.3.0',
      date: '2026-12-24',
      note: 'দুর্বল দৃশ্য পালিশ: মাথাধরা থেকে ঘাড়ের পেশি, থালা, আটকে যাওয়া গলা, কর্টিসলের পথ, তারপর চোখের পানি; একা খাওয়া; “শুধু আমারই?” থেকে বলা পর্যন্ত। কথা একই, দুটি বাক্য ভাগ। বিশেষজ্ঞ দেখেননি।',
    },
  ],
};
