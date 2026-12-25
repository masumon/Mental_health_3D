// Authoring source: the cold wind in Lina's window. The pictures carry the story and the voice explains.
// Script outline: research topic T47. People and lines are composed examples, and the app says so.
// The picture is never shown or described, nor how anyone came by it, nor how such a threat is made.
// What the blackmailer shouts blows a shutter open: pay, tell nobody, wipe everything. Each right step closes one.
// Law and reporting steps come from the official pages alone. It may be watched by teenagers.
import { calm, inner, start } from './shared.mjs';
import { moment, sourcesOf } from './body.mjs';

const fear = { heartRate: 112, breathRate: 24, breathDepth: 0.4, tension: 0.65 };
const worn = { heartRate: 88, breathRate: 16, breathDepth: 0.3, tension: 0.4 };
const teen = { age: 'teen', stage: { away: ['near', 'by'] } };
const shila = { voice: 'companion', who: 'near' },
  ma = { voice: 'companion', who: 'by' },
  lina = { voice: 'other', who: 'hero' },
  doctor = { voice: 'other', who: 'doctor' };
const alone = { away: ['near', 'by'] },
  sisters = { away: ['by'] },
  withMother = { away: ['near'] },
  all3 = { away: [] };

export default {
  schemaVersion: '1.1.0',
  id: 'online-threat',
  version: '0.1.0',
  title: 'ছবি দিয়ে কেউ ভয় দেখালে',
  subtitle: 'লিনার জানালায় ঠান্ডা হাওয়া',
  audience: 'যাকে অনলাইনে ভয় দেখানো হচ্ছে, আর যাকে সে প্রথম বলবে',
  ages: ['teen', 'adult'],
  sensitive: true,
  contentNote: 'এখানে অনলাইনে ভয় দেখানোর কথা আছে। কোনো ছবি দেখানো হয় না। চাইলে ভরসার একজনকে পাশে নিয়ে দেখুন। লিনা ও শিলা বানানো চরিত্র।',
  objectives: ['ভয় দেখানো বার্তা এলে শরীর আর মাথায় কী হয়', 'কী করলে ভয় দেখানো মানুষটার জোর কমে', 'কেউ আপনাকে বললে প্রথম কথাটা কী হবে'],
  disclaimer:
    'সরল করা ব্যাখ্যার দৃশ্য। এটি আইনি পরামর্শ বা চিকিৎসার বিকল্প নয়। আইন ও সাহায্যের নিয়ম বদলাতে পারে, থানায় বা সহায়তার নম্বরে জেনে নিন।',
  scenes: [
    {
      id: 'ot-message',
      title: 'একটা বার্তা',
      beat: 'onset',
      lens: 'inside',
      setting: 'urban',
      state: start('janala', 'room', { ...alone, poses: { hero: 'read' }, glow: ['lamp'] }, { physiology: calm }),
      segments: [
        { text: 'রাত দশটা। লিনার পড়া প্রায় শেষ।', ev: [], cue: { ease: 5 } },
        { text: 'ফোনে একটা বার্তা আসে। অচেনা নাম।', ev: [], cue: { view: 'hand', stage: { poses: { hero: 'phone' } } } },
        {
          text: '“তোমার একটা ছবি আমার কাছে আছে। কথা না শুনলে সবাই দেখবে।”',
          ev: [],
          cue: { view: 'face', ease: 6, physiology: fear, stage: { poses: { hero: 'startle' }, glow: ['hush'], mood: 0.2 } },
        },
        {
          text: 'জানালার একটা পাল্লা খুলে যায়। ঘরটা হঠাৎ ঠান্ডা।',
          ev: [],
          cue: { view: 'window', ease: 5, stage: { glow: ['hush'], mood: 0.3 } },
        },
        {
          text: 'লিনার বয়স ষোলো। এমনটা ছেলে, মেয়ে, ছোট, বড়, যে কারও হতে পারে।',
          ev: ['nca-sextortion'],
          cue: { view: 'wide', ease: 7, stage: { glow: ['hush', 'pay'], poses: { hero: 'phone' } } },
        },
      ],
    },
    {
      id: 'ot-body',
      title: 'শরীর জমে যায়',
      beat: 'body',
      lens: 'inside',
      setting: 'urban',
      state: start(
        'janala',
        'chest',
        { ...alone, poses: { hero: 'startle' }, glow: ['hush', 'pay'], mood: 0.35, pale: 0.25 },
        { physiology: fear },
      ),
      segments: [
        { text: 'হাত ঠান্ডা। শ্বাস আটকে আসে।', ev: [] },
        { text: 'মস্তিষ্ক ধরে নিয়েছে, সামনে বড় বিপদ।', ev: sourcesOf('alarm-brain'), cue: moment('alarm-brain', { ...teen }) },
        {
          text: 'স্নায়ুর ডাক আর অ্যাড্রিনালিনে বুক জোরে চলে।',
          ev: [...new Set([...sourcesOf('heart-race'), ...sourcesOf('adrenaline')])],
          cue: moment('heart-race', { ...teen }),
        },
        { text: 'হাত কাঁপে, ঘাম হয়।', ev: sourcesOf('shaking'), cue: moment('shaking', { ...teen }) },
        {
          text: 'আর ঠিক তখনই গুছিয়ে ভাবা কঠিন হয়। বড় সিদ্ধান্ত এখন নয়।',
          ev: sourcesOf('thinking-dims'),
          cue: moment('thinking-dims', { ...teen }),
        },
        { text: 'আগে একবার ধীরে শ্বাস ছাড়া। তারপর বাকি সব।', ev: sourcesOf('slow-breath'), cue: moment('slow-breath', { ...teen }) },
      ],
    },
    {
      id: 'ot-thoughts',
      title: 'মাথার ভেতর',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'urban',
      state: start(
        'janala',
        'wide',
        { ...alone, poses: { hero: 'wipe' }, glow: ['hush', 'pay'], mood: 0.4, pale: 0.3 },
        { physiology: worn },
      ),
      segments: [
        { text: 'স্কুলের সবাই দেখে ফেলবে।', ev: [], ...inner, cue: { stage: { thoughts: ['সবাই দেখবে'] } } },
        { text: 'মা জানলে কী হবে?', ev: [], ...inner, cue: { view: 'face', stage: { thoughts: ['সবাই দেখবে', 'মা জানলে?'] } } },
        {
          text: 'সব আমার দোষ। কাউকে বলা যাবে না।',
          ev: [],
          ...inner,
          cue: { view: 'wide', stage: { mood: 0.5, thoughts: ['সবাই দেখবে', 'মা জানলে?', 'আমার দোষ', 'বলা যাবে না'] } },
        },
        {
          text: 'ভয় পাওয়া দুর্বলতা নয়। তবু ভয় আর লজ্জা মিলে মুখ বন্ধ করে দেয়। যে ভয় দেখায়, সে এটাই চায়।',
          ev: [],
          cue: { view: 'window', ease: 6, stage: { thoughts: ['বলা যাবে না'] } },
        },
        {
          text: 'দোষ লিনার নয়। ছবিটা আসল হোক বা বানানো, দোষ তার, যে ভয় দেখায়।',
          ev: ['ceop-blackmail', 'esafety-sextortion'],
          cue: { view: 'face', ease: 7, stage: { thoughts: [], mood: 0.2, pale: 0.1, glow: ['hush'], poses: { hero: 'absent' } } },
        },
      ],
    },
    {
      id: 'ot-why',
      title: 'কথা শুনলে কি থামে?',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'urban',
      state: start('janala', 'hand', { ...alone, poses: { hero: 'phone' }, glow: ['pay'], mood: 0.25 }, { physiology: worn }),
      segments: [
        { text: 'টাকাটা দিলেই হয়তো থামবে।', ev: [], ...inner },
        {
          text: 'দিলেও থামার কোনো নিশ্চয়তা নেই। অনেক সময় আরও চায়।',
          ev: ['nca-sextortion'],
          cue: { view: 'window', stage: { glow: ['pay', 'hush'] } },
        },
        {
          text: 'দেশের ৪৯১ জন শিক্ষার্থীর এক গবেষণায় অনলাইন হয়রানির সঙ্গে উদ্বেগ আর বিষণ্নতার লক্ষণ বেশি মিলেছে।',
          ev: ['rahman-2023'],
          cue: { view: 'face', ease: 7, stage: { glow: ['hush'], mood: 0.25 } },
        },
        {
          text: 'তাই একা চেপে রাখাটাই বাড়তি ভার। একজন জানলে ভার ভাগ হয়।',
          ev: ['unicef-sextortion', 'ceop-blackmail'],
          cue: { view: 'chest', stage: { glow: [], poses: { hero: 'hold' } } },
        },
      ],
      note: 'গবেষণাটি একবারের মাপ, অনলাইনে যাঁরা ফরম পূরণ করেছেন শুধু তাঁদের। কোনটা কারণ, তা এতে বোঝা যায় না।',
      interaction: {
        type: 'recognise',
        prompt: 'আপনার বা কাছের কারও সঙ্গে কোনটা মেলে?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'কাউকে বলিনি',
            cue: { view: 'face', stage: { glow: ['hush'], poses: { hero: 'wipe' } } },
            reply: 'বলা কঠিন। একজনই যথেষ্ট, যাকে ভরসা হয়। দোষ আপনার নয়।',
            evidence: ['ceop-blackmail', 'unicef-sextortion'],
          },
          {
            text: 'টাকা দিয়ে ফেলেছি',
            cue: { view: 'hand', stage: { glow: ['pay'], poses: { hero: 'phone' } } },
            reply: 'অনেকেই ভয়ে দেন। আর দেবেন না। যেভাবে দিয়েছেন, সেই ব্যাংক বা সেবাকে এখনই জানান।',
            evidence: ['esafety-sextortion', 'nca-sextortion'],
          },
          {
            text: 'বার্তা মুছে ফেলেছি',
            cue: { view: 'window', stage: { glow: ['erase'], poses: { hero: 'phone' } } },
            reply: 'তবু সাহায্য চাওয়া যায়। নাম, সময়, যেটুকু মনে আছে, লিখে রাখুন।',
            evidence: ['nca-sextortion'],
          },
          {
            text: 'আমার হয়নি',
            cue: { view: 'wide', stage: { glow: ['lamp'], mood: 0, poses: { hero: 'sit' } } },
            reply: 'ভালো। তাহলে আপনিই হতে পারেন সেই মানুষ, যাকে কেউ প্রথম বলবে। সেটাই সামনে।',
            evidence: ['unicef-sextortion'],
          },
        ],
      },
    },
    {
      id: 'ot-wind',
      title: 'তিনটা পাল্লা',
      beat: 'urge',
      lens: 'inside',
      setting: 'urban',
      state: start('janala', 'wide', { ...alone, poses: { hero: 'wipe' }, glow: ['pay'], mood: 0.35, pale: 0.2 }, { physiology: fear }),
      segments: [
        { text: 'প্রথম দমকা। “এখনই টাকা দাও।”', ev: [], cue: { ease: 3 } },
        { text: 'দ্বিতীয় দমকা। “কাউকে বললে শেষ।”', ev: [], cue: { view: 'window', stage: { glow: ['pay', 'hush'], mood: 0.45 } } },
        {
          text: 'তৃতীয়টা আসে নিজের ভেতর থেকে। “সব মুছে ফেলি। যেন কিছু হয়নি।”',
          ev: [],
          cue: { view: 'wide', stage: { glow: ['pay', 'hush', 'erase'], mood: 0.5 } },
        },
        { text: 'হাওয়া ঠেলে পাল্লা বন্ধ করা যায়। একটা একটা করে।', ev: [], cue: { view: 'window', ease: 5 } },
      ],
      interaction: {
        type: 'touch',
        prompt: 'পাল্লা তিনটা স্পর্শ করে বন্ধ করুন।',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        done: 'হাওয়া থেমেছে। বাতির আলোটা আবার ঘরে ফিরেছে।',
        cue: { view: 'window', stage: { ...alone, poses: { hero: 'phone' }, glow: [] } },
        from: { stretch: 0.6, mood: 0.5, pale: 0.25 },
        spots: [
          {
            mark: 'pay',
            name: 'এখনই টাকা দাও',
            reply: 'দেবেন না। উত্তরও নয়, আর কোনো ছবিও নয়। ব্লক করুন।',
            evidence: ['nca-sextortion', 'ceop-blackmail', 'esafety-sextortion'],
            cue: { view: 'window', stage: { glow: ['lamp'] } },
          },
          {
            mark: 'erase',
            name: 'সব মুছে ফেলি',
            reply: 'আগে রাখুন: কী লিখেছে, কোন নাম, কখন। রিপোর্ট করতে লাগবে।',
            evidence: ['nca-sextortion', 'esafety-sextortion'],
            cue: { view: 'window', stage: { glow: ['lamp'] } },
          },
          {
            mark: 'hush',
            name: 'কাউকে বললে শেষ',
            reply: 'উল্টো। কাউকে বললেই তার জোর কমে যায়। একজনকে বলুন।',
            evidence: ['ceop-blackmail', 'unicef-sextortion'],
            cue: { view: 'wide', stage: { glow: ['lamp'], poses: { hero: 'sit' } } },
          },
        ],
      },
    },
    {
      id: 'ot-outside',
      title: 'মা যা দেখেন',
      beat: 'belief',
      lens: 'outside',
      setting: 'urban',
      state: start(
        'janala',
        'mother',
        { ...withMother, poses: { hero: 'phone', by: 'stand' }, glow: ['lamp'], pale: 0.15 },
        { physiology: worn },
      ),
      segments: [
        { text: 'মা শুধু দেখেন, মেয়েটা তিন দিন ধরে খায় না, চমকে ওঠে।', ev: [] },
        {
          text: 'সারা রাত ফোন! এবার ফোনটাই নিয়ে নেব।',
          ev: [],
          ...ma,
          cue: { view: 'mother', stage: { poses: { hero: 'startle', by: 'standing' } } },
        },
        {
          text: 'এই একটা কথায় লিনা আরও চুপ হয়ে যায়।',
          ev: [],
          cue: { view: 'face', ease: 6, stage: { poses: { hero: 'wipe' }, glow: ['hush'], mood: 0.3 } },
        },
        {
          text: 'লোকেও বলে, “ছবি দিয়েছে কেন? দোষ তো মেয়েরই।”',
          ev: [],
          cue: { view: 'window', stage: { glow: ['hush', 'pay'], mood: 0.4 } },
        },
        {
          text: 'না। ভয় দেখানোটা অপরাধ, আর সেটা করেছে অন্য একজন।',
          ev: ['cyber-act-2026-25', 'ceop-blackmail'],
          cue: { view: 'wide', ease: 6, stage: { glow: ['lamp'], mood: 0.1, poses: { hero: 'absent', by: 'standing' } } },
        },
        { text: 'ছেলেদেরও হয়। লজ্জায় তারাও বলে না।', ev: ['nca-sextortion'], cue: { view: 'mother' } },
        {
          text: 'ছোটরা অনেক সময় মুখে বলে না। পেটব্যথা, রাগ, কান্না দিয়ে বোঝায়।',
          ev: ['nhs-child-anxiety', 'nhs-child-anxiety-disorders'],
          cue: { view: 'chest', stage: { poses: { hero: 'belly' } } },
        },
      ],
    },
    {
      id: 'ot-told',
      title: 'প্রথম যাকে বলা',
      beat: 'companion',
      lens: 'inside',
      setting: 'urban',
      state: start(
        'janala',
        'pair',
        { ...sisters, poses: { hero: 'wipe', near: 'toRight' }, glow: ['hush'], mood: 0.3 },
        { physiology: worn },
      ),
      segments: [
        { text: 'চতুর্থ রাতে বড় বোন শিলা পাশে এসে বসে। ফোনের কথা তোলে না।', ev: [] },
        { text: 'তুই ভালো নেই। বলতে না চাইলে শুধু বসে থাকি।', ev: [], ...shila, cue: { view: 'sister' } },
        {
          text: 'একজন আমার ছবি দিয়ে ভয় দেখাচ্ছে।',
          ev: [],
          ...lina,
          cue: { view: 'face', ease: 6, stage: { poses: { hero: 'toLeft', near: 'toRight' } } },
        },
        {
          text: 'তোর দোষ না।',
          ev: [],
          ...shila,
          cue: { view: 'pair', ease: 5, stage: { glow: ['lamp'], mood: 0.1, poses: { hero: 'toLeft', near: 'offerRight' } } },
        },
        {
          text: 'শেষ পাল্লাটা বন্ধ হয়। লিনা চার দিন পর কাঁদে।',
          ev: [],
          cue: { view: 'wide', ease: 7, stage: { mood: 0, poses: { hero: 'tired', near: 'offerRight' } } },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'কেউ আপনাকে এমন কথা বললে, এরপর কী বলবেন?',
        options: [
          {
            text: 'বলে ভালো করেছ। একসঙ্গে দেখছি।',
            fits: true,
            cue: { view: 'pair', stage: { glow: ['lamp'], mood: 0, poses: { hero: 'toLeft', near: 'toRight' } } },
            reply: 'শান্ত থাকা, দোষ না দেওয়া, একসঙ্গে করা। ভয় দেখানো মানুষটার জোর এখানেই কমে।',
            evidence: ['unicef-sextortion'],
          },
          {
            text: 'ছবি দিতে গেলে কেন?',
            fits: false,
            cue: { view: 'face', stage: { glow: ['hush'], mood: 0.4, poses: { hero: 'wipe', near: 'sit' } } },
            reply: 'এই প্রশ্নে মুখটা আবার বন্ধ হয়ে যায়। কীভাবে গেল, সে কথা এখন জরুরি নয়।',
            evidence: ['unicef-sextortion', 'ceop-blackmail'],
          },
          {
            text: 'ছবিটা আমাকে দেখতে হবে না।',
            fits: true,
            cue: { view: 'sister', stage: { glow: ['lamp'], mood: 0, poses: { hero: 'toLeft', near: 'offerRight' } } },
            reply: 'বড় স্বস্তির কথা। ছবি না দেখেও পাশে থাকা যায়। তবে কিছু মুছবেন না।',
            evidence: ['nca-sextortion'],
          },
          {
            text: 'দাও, ওকে আমি গালি দিই।',
            fits: false,
            cue: { view: 'window', stage: { glow: ['hush', 'pay'], mood: 0.35, poses: { hero: 'startle', near: 'sit' } } },
            reply: 'রাগ হওয়া স্বাভাবিক। তবু উত্তর নয়। কথা বন্ধ রাখাটাই এখন কাজের।',
            evidence: ['nca-sextortion', 'esafety-sextortion'],
          },
        ],
      },
    },
    {
      id: 'ot-steps',
      title: 'তিনজন মিলে',
      beat: 'steps',
      lens: 'outside',
      setting: 'urban',
      state: start(
        'janala',
        'wide',
        { ...all3, poses: { hero: 'toLeft', near: 'toRight', by: 'standing' }, glow: ['lamp'] },
        { physiology: calm },
      ),
      segments: [
        { text: 'মা-ও শোনেন। “বকব ভেবেছিলি? আমিই ভুল বুঝেছি।”', ev: [], cue: { view: 'mother' } },
        {
          text: 'আগে প্রমাণ রাখা: বার্তা, নাম, সময়। তারপর ব্লক।',
          ev: ['nca-sextortion', 'esafety-sextortion'],
          cue: { view: 'hand', stage: { poses: { hero: 'phone', near: 'toRight', by: 'standing' } } },
        },
        {
          text: 'যে অ্যাপে হয়েছে, সেখানে রিপোর্ট। বন্ধুদেরও বলা, ওকে ব্লক করতে।',
          ev: ['nca-sextortion', 'esafety-sextortion'],
          cue: { view: 'pair' },
        },
        {
          text: 'আঠারোর আগে তোলা ছবি হলে “টেক ইট ডাউন”। ছবি না পাঠিয়েই কিছু অ্যাপে তা আটকাতে বলা যায়।',
          ev: ['takeitdown-faq'],
          cue: { view: 'sister' },
        },
        {
          text: 'এমন ছবি ছড়ানোর হুমকি দেওয়াই অপরাধ, ছবি বানানো হলেও। সাইবার সুরক্ষা আইন, ২০২৬।',
          ev: ['cyber-act-2026-25'],
          cue: { view: 'table', ease: 6 },
        },
        {
          text: 'থানায় জানানো যায়। মেয়েদের জন্য পুলিশের আলাদা সাইবার সহায়তা দলও আছে।',
          ev: ['police-pcsw'],
          cue: { view: 'mother', stage: { poses: { hero: 'toLeft', near: 'toRight', by: 'standing' } } },
        },
        { text: 'বয়স আঠারোর কম হলে শিশু সহায়তা, ১০৯৮।', ev: ['bd-1098', 'bd-children-act-2013'], cue: { view: 'wide' } },
      ],
      note: 'টেক ইট ডাউন সব অ্যাপে কাজ করে না। ছবি পুরো মুছে যাবে, এমন কথাও দেয় না। আঠারোর পরে তোলা ছবির জন্য একই রকম আরেকটা সেবা আছে, নাম স্টপ এনসিআইআই।',
    },
    {
      id: 'ot-help',
      title: 'মনের জন্যও সাহায্য',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'toRight', doctor: 'listen' } }),
      segments: [
        { text: 'বিপদ কমলেও ভয়টা শরীরে কিছুদিন থেকে যেতে পারে। ঘুম ভাঙে, বুক ধড়ফড় করে।', ev: ['apa-stress', 'nimh-ptsd'] },
        {
          text: 'দুই সপ্তাহের বেশি মন ভার, বা পড়া, খাওয়া, ঘুম থেমে গেলে দেখান। আগে এলেও ক্ষতি নেই।',
          ev: ['nhs-low-mood', 'nhs-depression-symptoms'],
          ...doctor,
          cue: { view: 'doctor' },
        },
        {
          text: 'কী হয়েছিল, সবটা বলতে হবে না। যতটুকু পারো।',
          ev: [],
          ...doctor,
          cue: { view: 'talk', stage: { poses: { hero: 'toLeft', near: 'offerRight' } } },
        },
        {
          text: 'এমন হলে ভয়, ঘুম না হওয়া, মন খারাপ আসতে পারে। তাই দেরি নয়, কাউকে বলুন।',
          ev: ['rahman-2023', 'nhs-low-mood'],
          cue: { view: 'pair' },
        },
        {
          text: 'কেউ এখনই ক্ষতি করতে এলে, বা বুকে তীব্র চাপ হলে, দেরি নয়। দরকারে ৯৯৯।',
          ev: ['nhs-chest-pain', 'bd-999'],
          cue: { view: 'door', overlay: 'emergency', stage: { glow: ['door'] } },
        },
        {
          text: 'কথা বলার মানুষ না পেলে কান পেতে রই, বেলা ৩টা থেকে রাত ৩টা। ০৯৬১২-১১৯৯১১।',
          ev: ['kaan-pete-roi'],
          cue: { view: 'pair', stage: { glow: [] } },
        },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'talk', overlay: 'alone' },
        },
      ],
    },
    {
      id: 'ot-morning',
      title: 'জানালা খোলা সকাল',
      beat: 'hope',
      lens: 'inside',
      setting: 'urban',
      state: start('janala', 'room', { ...sisters, poses: { hero: 'gaze', near: 'toRight' }, glow: ['lamp'] }, { physiology: calm }),
      segments: [
        { text: 'কয়েক সপ্তাহ পর। সকাল।', ev: [], cue: { ease: 5 } },
        { text: 'আজ জানালাটা লিনা নিজেই খোলে।', ev: [], cue: { view: 'window', ease: 6, stage: { glow: ['dawn'] } } },
        {
          text: 'কাজ এখনো চলছে। সব দিন সমান যায় না।',
          ev: [],
          cue: { view: 'face', ease: 7, stage: { poses: { hero: 'gaze', near: 'toRight' } } },
        },
        {
          text: 'ছবি কোথাও চলে গেলেও পথ শেষ হয় না। জানানো যায়, সরাতে বলা যায়।',
          ev: ['takeitdown-faq', 'cyber-act-2026-25'],
          cue: { view: 'pair' },
        },
        { text: 'স্কুলে যাবি? আমি মোড় পর্যন্ত যাই।', ev: [], ...shila, cue: { view: 'sister' } },
        {
          text: 'যাব। তুই পাশে থাকিস।',
          ev: [],
          ...lina,
          cue: { view: 'wide', ease: 8, stage: { poses: { hero: 'toLeft', near: 'toRight' } } },
        },
      ],
    },
  ],
  casting: { chamber: { hero: 'moyna', near: 'shiuli' } },
  keyTerms: [
    {
      term: 'অনলাইন ব্ল্যাকমেইল',
      en: 'Online blackmail (sextortion)',
      meaning: 'ছবি বা গোপন কথা ছড়ানোর ভয় দেখিয়ে টাকা বা অন্য কিছু চাওয়া। দোষ তার, যে ভয় দেখায়।',
      evidence: ['nca-sextortion', 'ceop-blackmail'],
    },
    {
      term: 'টেক ইট ডাউন',
      en: 'Take It Down',
      meaning: 'আঠারোর আগে তোলা ছবি কিছু অ্যাপে আটকানোর বিনা খরচের সেবা। ছবিটা নিজের ফোনেই থাকে।',
      evidence: ['takeitdown-faq', 'unicef-sextortion'],
    },
    {
      term: 'স্টপ এনসিআইআই',
      en: 'StopNCII',
      meaning: 'আঠারো বা তার পরে তোলা ছবির জন্য একই রকম সেবা। শুধু অংশ নেওয়া অ্যাপে কাজ করে।',
      evidence: ['stopncii-faq'],
    },
    {
      term: 'অ্যাড্রিনালিন',
      en: 'Adrenaline',
      meaning: 'বিপদ মনে হলে কিডনির ওপরের গ্রন্থি থেকে বের হওয়া হরমোন। বুক জোরে চলে, শরীর তৈরি হয়।',
      evidence: ['openstax-adrenal'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'ভয় দেখিয়ে টাকা চাইলে?',
      options: ['একবার দিয়ে মিটিয়ে ফেলা', 'না দিয়ে প্রমাণ রাখা, ব্লক করা, একজনকে বলা', 'আরেকটা ছবি দেওয়া'],
      answer: 1,
      explain: 'দিলেও থামার নিশ্চয়তা নেই, অনেক সময় আরও চায়।',
      scene: 'ot-wind',
      evidence: ['nca-sextortion'],
    },
    {
      id: 'q2',
      question: 'কেউ আপনাকে বললে প্রথম কথা?',
      options: ['ছবি দিলে কেন?', 'তোমার দোষ না', 'কাউকে বোলো না'],
      answer: 1,
      explain: 'দোষ না পেলে সে সব বলতে পারে, আর তখনই সাহায্য শুরু হয়।',
      scene: 'ot-told',
      evidence: ['unicef-sextortion', 'ceop-blackmail'],
    },
  ],
  today: 2,
  summary: [
    { text: 'তোমার দোষ না।', still: 'ot-told-4' },
    { text: 'টাকা নয়, উত্তর নয়। প্রমাণ রাখো।', still: 'ot-wind-3' },
    { text: 'ভরসার একজনকে আজই বলো।', still: 'ot-told-3' },
    { text: 'ভয় দেখানোই অপরাধ। ১০৯৮, থানা।', still: 'ot-steps-6' },
  ],
  safetyNotes: [
    'ছবিটা কখনো দেখানো হয় না। কেমন ছবি, কীভাবে হাতে গেল, কীভাবে এমন ভয় দেখানো হয়, কিছুই বলা হয় না।',
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল ঘটনা নয়। ভয় দেখানো মানুষটার মুখ বা নাম নেই।',
    'আইন আর পুলিশের কথা শুধু সরকারি পাতা থেকে নেওয়া। একজন আইনজীবীর দেখা বাকি।',
    'ছবি ছড়াবে না, বা পুরো মুছে যাবে, এমন আশ্বাস কোথাও নেই।',
    'যার বাঁচতে ইচ্ছে করে না, তার জন্য সাহায্যের পাতা এক চাপে খোলে। কোনো উপায়ের কথা নেই।',
    'কিশোর বয়সীরা দেখতে পারে। গল্পটা কোথায় থেমেছিল, ফোনে রাখা হয় না, আর পাতা চট করে লুকানো যায়।',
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
      note: 'লিনা ও শিলার গল্পের প্রথম খসড়া। ভাষা, আইন ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি, দৃশ্যগুলো এখনো চালিয়ে দেখা হয়নি।',
    },
  ],
};
