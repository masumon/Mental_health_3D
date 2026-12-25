// Authoring source: Karim's burning stomach, a file of normal reports, and a radio that is stuck at its loudest.
// Script outline: research topic T35. People and lines are composed examples, and the app says so.
import { back, brain, calm, inner, into, person, rising, start, through } from './shared.mjs';
import { leave, moment } from './body.mjs';

const rahima = { voice: 'companion', who: 'near' };
const doctor = { voice: 'other', who: 'doctor' };
/** Karim alone in the yard, with his wife beside him, and with a neighbour as well. `radio` or `file` brings out the radio and the file; `stretch` is the volume. */
const alone = { place: 'uthan', away: ['near', 'by'], glow: ['radio'], stretch: 1, mood: 0.1, thoughts: [] };
const two = { ...alone, away: ['by'] };
const all = { ...alone, away: [] };
/** Rafi in his mess, at night, with a phone. */
const night = { place: 'mess', away: ['near', 'mate'], glow: [], stretch: 0, mood: 0.15, thoughts: [] };
const mate = { ...night, away: ['mate'] };
const sore = { heartRate: 82, breathRate: 16, breathDepth: 0.4, tension: 0.35 };
const gut = { ...person, stomach: 'solid', adrenals: 'ghost' };
const at = (view, stage, rest = {}) => {
  const { place, ...s } = stage;
  return start(place, view, s, rest);
};

export default {
  schemaVersion: '1.1.0',
  id: 'body-pain',
  version: '0.3.0',
  title: 'শরীরে কষ্ট, রিপোর্ট স্বাভাবিক',
  subtitle: 'করিমের রেডিও',
  audience: 'যাঁর কষ্ট পরীক্ষায় ধরা পড়ে না, যাঁর মাথায় রোগের ভয় ঘোরে, আর যিনি তাঁর ঘরের মানুষ',
  ages: ['teen', 'adult', 'older'],
  contentNote:
    'এখানে পেট জ্বলা, বুক ধড়ফড় আর বড় রোগের ভয় আছে। দেখতে দেখতে নিজের শরীরে মন গেলে একটু থামুন। করিম, রহিমা, রাফি ও তুলি বানানো চরিত্র।',
  objectives: [
    'কষ্ট সত্যি হয়েও রিপোর্ট স্বাভাবিক হতে পারে কেন',
    'রিপোর্ট ভালো থাকা আর শরীর পুরো দেখা হওয়া যে এক কথা নয়',
    'রোগের ভয়ের চক্র আর বের হওয়ার পথ',
    'কোন লক্ষণে দেরি নয়',
  ],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। কষ্টের কারণ শুধু ডাক্তার দেখে বলতে পারেন, এই অ্যাপ নয়।',
  scenes: [
    {
      id: 'bp-onset',
      title: 'মোটা ফাইল',
      beat: 'onset',
      lens: 'outside',
      setting: 'rural',
      state: at('wide', { ...alone, glow: ['file'], stretch: 0, poses: { hero: 'cramp' } }, { physiology: sore }),
      segments: [
        { text: 'করিমের পেট জ্বলে, বুক চাপে। তিন বছর ধরে।', ev: [], cue: { ease: 4 } },
        {
          text: 'তিন ডাক্তার, এগারোটা পরীক্ষা। সব রিপোর্ট ভালো।',
          ev: [],
          cue: { view: 'file', ease: 4, stage: { poses: { hero: 'count' } } },
        },
        {
          text: 'তাহলে কি আমি মিথ্যা বলছি?',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { poses: { hero: 'tired' }, thoughts: ['মিথ্যা বলছি?'] } },
        },
        {
          text: 'না। কষ্টটা সত্যি।',
          ev: ['nhs-mus', 'lowe-2024'],
          cue: { view: 'body', ease: 4, stage: { poses: { hero: 'cramp' }, glow: ['file', 'hot-belly'], thoughts: [] } },
        },
        {
          text: 'এমন মানুষ অনেক। এক দেশের হিসাবে, ডাক্তারের কাছে আসা চারজনে প্রায় একজন।',
          ev: ['nhs-mus'],
          cue: { view: 'yard', ease: 6, stage: { glow: ['file'] } },
        },
      ],
      note: 'চারজনে একজনের হিসাবটা যুক্তরাজ্যের। বাংলাদেশের এমন হিসাব পাইনি।',
    },
    {
      id: 'bp-names',
      title: 'কষ্টের কত নাম',
      beat: 'body',
      lens: 'inside',
      setting: 'rural',
      state: at('body', { ...alone, glow: ['file', 'hot-belly'], stretch: 0, poses: { hero: 'cramp' } }, { physiology: sore }),
      segments: [
        { text: 'কেউ বলেন গ্যাস। কেউ বলেন শরীর দুর্বল, মাথায় চাপ, মাথা কাজ করে না।', ev: ['wahid-2021', 'hossain-2025'] },
        {
          text: 'গলায় দলা, বুকে ধুকপুক, হাত-পায়ে ঝিনঝিন।',
          ev: ['ekhuft-globus', 'nhs-mus'],
          cue: moment('throat-tight', { stage: { glow: ['file'] } }),
        },
        {
          text: 'গ্রামে চিন্তা রোগের কথা উঠলে অনেকে শরীরের ব্যথার কথাও বলেন।',
          ev: ['selim-2010'],
          cue: leave('face', { glow: ['file'], poses: { hero: 'tired' } }, { physiology: sore }),
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনার কষ্টটা কোথায় বেশি?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'পেট জ্বলে, ফাঁপে',
            cue: { view: 'body', stage: { ...alone, glow: ['file', 'hot-belly'], poses: { hero: 'cramp' } } },
            reply: 'চাপে পেট অস্থির হয়। তবু গিলতে কষ্ট বা রক্ত দেখলে দেরি না করে ডাক্তার।',
            evidence: ['nhs-mus', 'nhs-indigestion'],
          },
          {
            text: 'মাথায় চাপ, মাথা গরম',
            cue: { view: 'face', stage: { ...alone, glow: ['file', 'hot-head'], poses: { hero: 'press' } } },
            reply: 'এ দেশে দুশ্চিন্তায় অনেকেই এটা বলেন। হঠাৎ প্রচণ্ড ব্যথা হলে সেটা জরুরি।',
            evidence: ['hossain-2025', 'nhs-wales-headache'],
          },
          {
            text: 'শরীর ভেঙে আসে',
            cue: { view: 'wide', stage: { ...alone, glow: ['file'], poses: { hero: 'tired' } } },
            reply: 'রক্তশূন্যতায়ও এমন লাগে। আগে একবার রক্ত পরীক্ষার কথা ডাক্তারকে বলুন।',
            evidence: ['nhs-iron'],
          },
          {
            text: 'গলায় দলা',
            cue: { view: 'neck', stage: { ...alone, glow: ['file', 'hot-neck'], poses: { hero: 'neck' } } },
            reply: 'ছোট চুমুকে পানি, একটা হাই, আলগা চোয়াল। খাবার গিলতেই আটকালে ডাক্তার দেখান।',
            evidence: ['ekhuft-globus', 'nhs-indigestion'],
          },
        ],
      },
    },
    {
      id: 'bp-outside',
      title: 'কিছু হয় নাই',
      beat: 'urge',
      lens: 'outside',
      setting: 'rural',
      state: at(
        'three',
        { ...all, glow: ['file'], stretch: 0, poses: { hero: 'cramp', near: 'toRight', by: 'standing' } },
        { physiology: sore },
      ),
      segments: [
        { text: 'রিপোর্ট তো ভালো। কিছু হয় নাই তোমার!', ev: [], voice: 'other', who: 'by', cue: { view: 'by' } },
        {
          text: 'কাজ ফাঁকি দেওয়ার বাহানা।',
          ev: [],
          voice: 'other',
          who: 'by',
          cue: { view: 'three', stage: { poses: { hero: 'startle', near: 'toRight', by: 'shrug' } } },
        },
        {
          text: 'কথাটা ব্যথার ওপর আরেকটা ব্যথা।',
          ev: [],
          cue: { view: 'face', ease: 4, stage: { poses: { hero: 'blank', near: 'toRight', by: 'standing' }, mood: 0.4 } },
        },
        {
          id: 'bp-outside-3b',
          text: 'মাঠে, হাটে, কাজের জায়গাতেও হেসে উড়িয়ে দেবেন না। জিজ্ঞেস করুন, “কেমন আছ?”',
          ev: ['nhs-helping-others'],
          cue: { view: 'near' },
        },
        {
          text: 'করিম আর কাউকে বলেন না। দোকান থেকে বড়ি এনে খান।',
          ev: [],
          cue: { view: 'wide', ease: 5, stage: { ...alone, glow: ['file'], stretch: 0, mood: 0.4, poses: { hero: 'absent' } } },
        },
      ],
    },
    {
      id: 'bp-first',
      title: 'রিপোর্ট কী বলে, কী বলে না',
      beat: 'help',
      lens: 'outside',
      setting: 'any',
      state: at('wide', { place: 'chamber', poses: { hero: 'cramp', near: 'toRight', doctor: 'read' } }),
      segments: [
        { text: 'রিপোর্ট ভালো মানে, যা খোঁজা হয়েছে তা পাওয়া যায়নি।', ev: ['nhs-mus'], ...doctor, cue: { view: 'doctor' } },
        {
          text: 'কী কী খোঁজা হয়নি, সেটাও আমি দেখব।',
          ev: ['nhs-mus', 'lowe-2024'],
          ...doctor,
          cue: { view: 'talk', stage: { glow: ['paper'], poses: { hero: 'listen', near: 'toRight', doctor: 'listen' } } },
        },
        {
          text: 'রক্তশূন্যতা, থাইরয়েড, ভিটামিনের অভাবেও বুক ধড়ফড়, দুর্বলতা আর অস্থিরতা হয়।',
          ev: ['nhs-iron', 'nhs-b12', 'nhs-palpitations', 'cleveland-hidden'],
          cue: moment('thyroid', { stage: { glow: [] } }),
        },
        {
          text: 'চা-কফি কত কাপ, কী কী বড়ি, খেতে কীটনাশক দেন কি না: সব বলুন।',
          ev: ['cleveland-hidden'],
          cue: leave('face', { glow: [], poses: { hero: 'listen' } }),
        },
        { text: 'জীবনে কিছু না বদলেও হঠাৎ অস্থিরতা, বা এলোমেলো কথা? তাড়াতাড়ি ডাক্তার।', ev: ['cleveland-hidden'], cue: { view: 'pair' } },
        { text: 'গিলতে কষ্ট, বমি বা পায়খানায় রক্ত, অকারণে ওজন কমা? দেরি নয়।', ev: ['nhs-indigestion'], cue: { view: 'doctor' } },
        {
          text: 'বুকে চাপ, শ্বাসকষ্ট, শরীরের এক পাশ অবশ: এখনই ৯৯৯।',
          ev: ['nhs-heart-attack', 'nhs-stroke', 'bd-999'],
          cue: { view: 'door', overlay: 'emergency', stage: { glow: ['door'] } },
        },
      ],
      note: 'কোন পরীক্ষা লাগবে, সেটা ডাক্তার ঠিক করেন। সবার সব পরীক্ষা লাগে না।',
    },
    {
      id: 'bp-inside',
      title: 'রেডিওটা ভাঙা নয়',
      beat: 'body',
      lens: 'inside',
      setting: 'rural',
      state: at('radio', { ...alone, stretch: 0.35, poses: { hero: 'listen' } }, { physiology: calm }),
      segments: [
        { text: 'শরীরে রোগ না পাওয়া গেলে? উঠানের রেডিওটা দেখুন।', ev: [] },
        {
          text: 'পরীক্ষায় বড় কিছু মেলেনি। আওয়াজের চাবিটা যেন ওপরে আটকে গেছে।',
          ev: ['rcpsych-mus', 'lowe-2024'],
          cue: { view: 'radio', ease: 6, physiology: sore, stage: { stretch: 1 } },
        },
        {
          text: 'পেট, বুক, পেশি সারাক্ষণ মস্তিষ্কে খবর পাঠায়।',
          ev: ['rcpsych-mus', 'lowe-2024'],
          cue: { ...into('person', gut, { ...alone }), paths: ['body-to-brain'], highlight: ['stomach'], ease: 4 },
        },
        {
          text: 'মস্তিষ্ক সেই খবর নিজের আন্দাজের সঙ্গে মেলায়।',
          ev: ['lowe-2024', 'khalsa-2018'],
          cue: { ...into('brain', { ...through }, { ...alone }), paths: [], highlight: ['insula'], labels: ['insula'] },
        },
        {
          text: 'চাপ, ভয়, কম ঘুমে আওয়াজ বাড়ে। ছোট খবরও তখন চিৎকার লাগে।',
          ev: ['rcpsych-mus', 'lowe-2024'],
          cue: {
            ...into('person', gut, { ...alone }),
            highlight: ['stomach'],
            labels: [],
            paths: ['body-to-brain', 'sympathetic'],
            physiology: rising,
          },
        },
        {
          text: 'তাই ব্যথাটা বানানো নয়। যন্ত্র আওয়াজ মাপতে পারে না।',
          ev: ['nhs-mus', 'lowe-2024'],
          cue: { ...back('pair', { ...two, poses: { hero: 'tired', near: 'toRight' } }) },
        },
      ],
      note: 'রেডিও একটা উপমা। বিজ্ঞানীরা এখন এভাবেই বোঝেন, তবে পুরোটা এখনো প্রমাণিত নয়।',
    },
    {
      id: 'bp-fear',
      title: 'রাত দুইটা, রাফির ফোন',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'urban',
      state: at('wide', { ...night, poses: { hero: 'phone' } }, { physiology: rising }),
      segments: [
        {
          text: 'শহরে রাফির বয়স ২০। রাত দুইটায় সে নিজের নাড়ি গোনে।',
          ev: [],
          cue: { view: 'chest', ease: 4, stage: { poses: { hero: 'neck' } } },
        },
        {
          text: 'একটা বিট বাদ গেল? এটা কি হার্টের অসুখ?',
          ev: ['nhs-health-anxiety'],
          ...inner,
          cue: { view: 'face', stage: { poses: { hero: 'startle' }, thoughts: ['বিট বাদ গেল?', 'বড় রোগ?'] } },
        },
        {
          text: 'ফোনে খোঁজে। প্রতিটা পাতায় আরও ভয়ের নাম।',
          ev: ['nhs-health-anxiety', 'cntw-health-anxiety'],
          cue: { view: 'chest', stage: { poses: { hero: 'phone' }, thoughts: ['ক্যানসার?', 'ডাক্তার ধরেনি?', 'আরেকটা টেস্ট'] } },
        },
        {
          text: 'ডাক্তার বলেন, ভালো আছেন। স্বস্তি থাকে দুদিন। তারপর আবার।',
          ev: ['cntw-health-anxiety', 'rcpsych-mus'],
          cue: { view: 'wide', ease: 5, physiology: calm, stage: { poses: { hero: 'sit' }, thoughts: [] } },
        },
        {
          text: 'শরীরের এক জায়গায় মন দিলে সেখানকার অনুভূতি বড় হয়।',
          ev: ['cntw-health-anxiety'],
          cue: { ...into('heart', person, { ...night }), highlight: ['heart-ventricles'], physiology: rising, ease: 4 },
        },
        {
          text: 'নিজের আঙুলটায় দশ সেকেন্ড মন দিন। কিছু একটা টের পাচ্ছেন?',
          ev: ['cntw-health-anxiety'],
          cue: { ...back('desk', { ...night, poses: { hero: 'notice' } }), physiology: calm, ease: 5 },
        },
      ],
    },
    {
      id: 'bp-child',
      title: 'সকাল হলেই পেটব্যথা',
      beat: 'belief',
      lens: 'outside',
      setting: 'urban',
      state: at('pair', { place: 'khata', stretch: 0, glow: [], poses: { hero: 'cramp', near: 'toRight', by: 'standing' } }),
      segments: [
        { text: 'স্কুলের দিন সকালে তুলির পেট মোচড়ায়। ছুটির দিনে কম।', ev: ['nhs-child-anxiety-disorders', 'rch-anxiety'] },
        { text: 'রোজ রোজ এক বাহানা!', ev: [], voice: 'other', who: 'by', cue: { view: 'three' } },
        {
          text: 'ছোটদের ভয় অনেক সময় পেট দিয়ে কথা বলে।',
          ev: ['nhs-child-anxiety-disorders', 'rch-anxiety', 'ssd12-bd-2025'],
          cue: moment('belly-knot', { age: 'teen' }),
        },
        {
          text: 'আগে ডাক্তার পেটটা দেখুন। তারপর জিজ্ঞেস করুন, স্কুলে কী হয়?',
          ev: ['nhs-child-anxiety-disorders'],
          cue: leave('pair', { away: ['by'], poses: { hero: 'toLeft', near: 'offerRight' } }, { age: 'teen' }),
        },
        {
          text: 'হঠাৎ তীব্র ব্যথা হলে অপেক্ষা নয়, হাসপাতাল।',
          ev: ['nhs-stomach-ache'],
          cue: { view: 'face', stage: { poses: { hero: 'cramp', near: 'offerRight' } } },
        },
      ],
    },
    {
      id: 'bp-beside',
      title: 'আমি বিশ্বাস করি',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: at('pair', { ...two, poses: { hero: 'cramp', near: 'toRight' } }, { physiology: sore }),
      segments: [
        { text: 'রহিমা রোজ দেখেন, মানুষটা ভাত ছুঁয়ে উঠে যায়।', ev: [], cue: { view: 'near' } },
        {
          text: 'তোমার কষ্ট আমি বিশ্বাস করি।',
          ev: ['lowe-2024'],
          ...rahima,
          cue: { view: 'pair', ease: 4, stage: { stretch: 0.8, poses: { hero: 'toLeft', near: 'offerRight' } } },
        },
        {
          text: 'তিন বছরে এই কথাটা কেউ বলেনি।',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { poses: { hero: 'toLeft', near: 'offerRight' } } },
        },
        {
          text: 'বিশ্বাস করলে ব্যথা মোছে না। তবে একা লাগা কমে, মনের কথাও মুখে আসে।',
          ev: ['nhs-helping-others', 'lowe-2024'],
          cue: { view: 'pair', ease: 5 },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'কাছের কেউ বললেন, “আমার বড় কোনো রোগ হয়নি তো?” আপনি কী বলবেন?',
        options: [
          {
            text: 'কিছু হয় নাই তোমার, বাদ দাও।',
            fits: false,
            cue: { view: 'face', stage: { ...two, poses: { hero: 'blank', near: 'shrug' } } },
            reply: 'এতে মনে হয়, কেউ বিশ্বাস করছে না। কষ্টটা একা হয়ে যায়।',
            evidence: ['nhs-mus', 'lowe-2024'],
          },
          {
            text: 'কষ্টটা সত্যি। চলো, একজন ডাক্তারকেই সবটা বলি।',
            fits: true,
            cue: { view: 'pair', stage: { ...two, stretch: 0.6, poses: { hero: 'toLeft', near: 'offerRight' } } },
            reply: 'বিশ্বাসও হলো, পথও হলো। এক জায়গায় সব জানা থাকলে বাদ পড়ে কম।',
            evidence: ['lowe-2024', 'nhs-mus'],
          },
          {
            text: 'চলো, আরেকটা নতুন ডাক্তার আর নতুন টেস্ট।',
            fits: false,
            cue: { view: 'file', stage: { ...two, glow: ['file'], poses: { hero: 'count', near: 'toRight' } } },
            reply: 'দরকার ছাড়া পরীক্ষায় চিন্তা প্রায়ই কমে না, কখনো বাড়ে। কোনটা দরকার, ডাক্তারকে জিজ্ঞেস করুন।',
            evidence: ['rcpsych-mus'],
          },
          {
            text: 'ভয় লাগছে বুঝি? একটু হাঁটি চলো, শুনতে শুনতে।',
            fits: true,
            cue: { view: 'pair', stage: { ...two, stretch: 0.6, poses: { hero: 'toLeft', near: 'toRight' } } },
            reply: 'রোগের উত্তর নয়, ভয়টার পাশে থাকা। বারবার আশ্বাসের স্বস্তি বেশিক্ষণ টেকে না।',
            evidence: ['nhs-health-anxiety', 'cntw-health-anxiety'],
          },
        ],
      },
    },
    {
      id: 'bp-turn',
      title: 'আওয়াজ একটু একটু করে',
      beat: 'steps',
      lens: 'inside',
      setting: 'rural',
      state: at('desk', { ...night, poses: { hero: 'write' } }, { physiology: calm }),
      segments: [
        { text: 'রাফি শুরু করেছে। দিনে কতবার নাড়ি দেখে, খাতায় লেখে। রোজ একবার কম।', ev: ['nhs-health-anxiety'] },
        {
          text: 'দেখতে ইচ্ছে হলে ফোন রেখে বন্ধুকে ডাকে। তাগিদটা কমে আসে।',
          ev: ['nhs-health-anxiety'],
          cue: { view: 'pair', stage: { ...mate, poses: { hero: 'toLeft', near: 'toRight' } } },
        },
        {
          text: 'করিমের চাবিটাও এক টানে নামে না। একটু একটু করে নামে।',
          ev: ['rcpsych-mus', 'lowe-2024'],
          cue: { ...back('wide', { ...two, stretch: 0.9, poses: { hero: 'listen', near: 'toRight' } }), physiology: sore },
        },
      ],
      interaction: {
        type: 'touch',
        prompt: 'করিমের রেডিওর আওয়াজ কমান। পাঁচটা জিনিস স্পর্শ করুন।',
        note: 'আগে শরীর দেখানো, তারপর এগুলো।',
        done: 'আওয়াজ নেমেছে। রেডিওটা আগের মতোই, শুধু এখন বাকি সবও শোনা যায়।',
        cue: { view: 'turn', stage: { ...two, poses: { hero: 'listen', near: 'toRight' } } },
        from: { stretch: 1 },
        spots: [
          {
            mark: 'file',
            name: 'এক ফাইল',
            reply: 'সব কাগজ এক ফাইলে রাখুন। কিছু বাদ পড়েছে মনে হলে জিজ্ঞেস করুন, আরেকজন ডাক্তারের মতও চাইতে পারেন।',
            evidence: ['nhs-mus', 'lowe-2024'],
            cue: { view: 'turn' },
          },
          {
            mark: 'feet',
            name: 'একটু হাঁটা',
            reply: 'আজ পুকুর পর্যন্ত, পরের সপ্তাহে বাজার। ধীরে ধীরে।',
            evidence: ['rcpsych-mus', 'nhs-mus'],
            cue: { view: 'turn' },
          },
          {
            mark: 'door',
            name: 'ঘুমের সময়',
            reply: 'ভালো ঘুম হলে সকালে শরীরের আওয়াজও কম লাগে।',
            evidence: ['rcpsych-mus'],
            cue: { view: 'turn' },
          },
          {
            mark: 'near',
            name: 'মনের কথা',
            reply: 'ছেলের কথা, ঋণের কথা। বলতে বলতে গলার দলাটা একটু আলগা হয়।',
            evidence: ['ekhuft-globus', 'nhs-helping-others'],
            cue: { view: 'turn' },
          },
          {
            mark: 'radio',
            name: 'শরীর থেকে মন সরানো',
            reply: 'বারবার টিপে দেখা কমালে জায়গাটাও শান্ত হয়।',
            evidence: ['cntw-health-anxiety'],
            cue: { view: 'turn' },
          },
        ],
      },
    },
    {
      id: 'bp-close',
      title: 'বাকি আওয়াজগুলো',
      beat: 'hope',
      lens: 'inside',
      setting: 'rural',
      state: at('wide', { ...two, stretch: 0.12, mood: 0, poses: { hero: 'sit', near: 'stir' } }),
      segments: [
        { text: 'পেট আজও একটু জ্বলে। তবে দিনটা আর পেটের একার নয়।', ev: ['lowe-2024'], cue: { ease: 5 } },
        { text: 'মুরগির ডাক, ভাতের গন্ধ। কত দিন পর খেয়াল হলো!', ev: [], ...inner, cue: { view: 'hens', ease: 5 } },
        { text: 'কথা বলার চিকিৎসাতেও অনেকের কষ্ট কমে।', ev: ['lowe-2024', 'nhs-mus'], cue: { view: 'pair', ease: 5 } },
        { text: 'কষ্টে বা ভয়ে দিন আটকে গেলে মনের ডাক্তারকেও দেখান।', ev: ['nhs-health-anxiety', 'nhs-mus'], cue: { view: 'face', ease: 4 } },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'pair', overlay: 'alone', ease: 4 },
        },
        { text: 'কষ্টটা সত্যি। সাহায্যও আছে।', ev: ['nhs-mus'], cue: { view: 'out', ease: 6 } },
      ],
    },
  ],
  casting: {
    uthan: { hero: 'karim', near: 'rahima', by: 'chacha' },
    chamber: { hero: 'karim', near: 'rahima' },
    mess: { hero: 'rafi', near: 'rakib', mate: 'rakib' },
  },
  keyTerms: [
    {
      term: 'টিকে থাকা শরীরের কষ্ট',
      en: 'Persistent physical symptoms',
      meaning: 'শরীরে সত্যি কষ্ট, কিন্তু পরীক্ষায় তার পুরো কারণ পাওয়া যায় না। কষ্টটা বানানো নয়।',
      evidence: ['lowe-2024', 'nhs-mus'],
    },
    {
      term: 'রোগের ভয়',
      en: 'Health anxiety',
      meaning: 'বড় রোগ হয়েছে, এই চিন্তা থামে না। বারবার শরীর দেখা, খোঁজা আর আশ্বাস চাওয়ায় ভয় কমে না, বাড়ে।',
      evidence: ['nhs-health-anxiety', 'cntw-health-anxiety'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'রিপোর্ট ভালো, তবু কষ্ট আছে। এর মানে কী?',
      options: ['কষ্টটা বানানো', 'কষ্ট সত্যি, আর সবকিছু হয়তো দেখা হয়নি', 'আর কখনো ডাক্তার লাগবে না'],
      answer: 1,
      explain: 'রিপোর্ট শুধু যা খোঁজা হয়েছে তার কথা বলে। কষ্ট তবু সত্যি।',
      scene: 'bp-first',
      evidence: ['nhs-mus', 'lowe-2024'],
    },
    {
      id: 'q2',
      question: 'বারবার নাড়ি দেখা আর ফোনে রোগ খোঁজা কী করে?',
      options: ['ভয় চিরদিনের জন্য কমায়', 'অল্প স্বস্তি দেয়, পরে ভয় বাড়ায়', 'রোগ সারায়'],
      answer: 1,
      explain: 'কতবার হচ্ছে লিখে রেখে একটু একটু করে কমানো যায়।',
      scene: 'bp-fear',
      evidence: ['nhs-health-anxiety', 'cntw-health-anxiety'],
    },
  ],
  today: 1,
  summary: [
    { text: 'রিপোর্ট ভালো হলেও কষ্ট সত্যি।', still: 'bp-onset-4' },
    { text: 'আগে শরীর দেখান, বিপদচিহ্নে দেরি নয়।', still: 'bp-first-2' },
    { text: 'চাপ আর ভয়ে শরীরের আওয়াজ বাড়ে।', still: 'bp-inside-2' },
    { text: 'বিশ্বাস, হাঁটা, ঘুম আর কথা আওয়াজ কমায়।', still: 'bp-beside-2' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'রিপোর্ট ভালো থাকাকে শরীর সুস্থ থাকার প্রমাণ বলা হয়নি; শরীরের কারণ আর বিপদচিহ্ন আগে আসে।',
    'কোনো ওষুধের নাম নেই, কাউকে শুরু বা বন্ধ করতে বলা হয়নি।',
    'বিশেষজ্ঞ আগে দেখবেন, শরীরের কারণের তালিকা এ দেশের জন্য ঠিক কি না। আরও দেখবেন, কোনো বিপদচিহ্ন বাদ গেছে কি না।',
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
    { version: '0.1.0', date: '2026-12-23', note: 'করিম ও রাফির গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' },
    { version: '0.2.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: bp-outside-3b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
    { version: '0.3.0', date: '2026-12-24', note: 'গলার দলা, থাইরয়েড আর ছোটদের পেটের গিঁট ভেতর থেকে দেখা যায়। কোনো বিশেষজ্ঞ দেখেননি।' },
  ],
};
