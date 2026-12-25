// Authoring source: Hasina's veranda. The pictures carry the story and the voice explains.
// Script outline: research topic T28. People and lines are composed examples, and the app says so.
import { all, back, brain, calm, CORTEX, HEART, inner, into, person, rising, start } from './shared.mjs';
import { leave, moment } from './body.mjs';

const low = { heartRate: 76, breathRate: 14, breathDepth: 0.38, tension: 0.2 };
const warm = { heartRate: 94, breathRate: 17, breathDepth: 0.5, tension: 0.2 };
const husband = { voice: 'companion', who: 'near' };
const neighbour = { voice: 'other', who: 'by' };
const doctor = { voice: 'other', who: 'doctor' };
const alone = { away: ['near', 'by'] };
const two = { away: ['by'] };
const inbody = { ...person, ...all(CORTEX, 'ghost'), ...all(HEART, 'solid'), hypothalamus: 'solid' };

export default {
  schemaVersion: '1.1.0',
  id: 'children-away',
  version: '0.3.0',
  title: 'সন্তান দূরে, মাসিক বন্ধ',
  subtitle: 'হাসিনার বারান্দা',
  audience: 'মাঝবয়সী নারী, আর তাঁর স্বামী ও সন্তান',
  ages: ['adult', 'older'],
  contentNote: 'এখানে ফাঁকা ঘর, গরমের ঝলক, ঘুমহীন রাত আর মাসিক বন্ধ হওয়ার কথা আছে। অস্বস্তি লাগলে থামুন, বা পরে আসুন। হাসিনা বানানো চরিত্র।',
  objectives: ['মাসিক বন্ধের সময় শরীর, ঘুম আর মনে কী হতে পারে', 'ফাঁকা দিনগুলো একটু একটু করে ভরা', 'কোন লক্ষণে দেরি না করে ডাক্তার'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'ca-onset',
      title: 'একটা প্লেট',
      beat: 'onset',
      lens: 'inside',
      setting: 'rural',
      state: start('baranda', 'wide', alone),
      segments: [
        { text: 'বিকেল। হাসিনা এতক্ষণে ভাত নিয়ে বসলেন।', ev: [], cue: { ease: 4 } },
        { text: 'একসময় চারটা প্লেট নামত।', ev: [], cue: { view: 'plate', stage: { glow: ['plates'] } } },
        { text: 'ছেলে এখন ঢাকায়। মেয়ের বিয়ে হয়ে গেছে।', ev: [], cue: { view: 'rack', stage: { glow: [] } } },
        { text: 'আজ একটাই।', ev: [], cue: { view: 'plate' } },
        {
          text: 'এখন আমার কাজ কী?',
          ev: [],
          ...inner,
          cue: { view: 'face', physiology: low, stage: { thoughts: ['আমার কাজ কী?'], mood: 0.2, stretch: 0.25, poses: { hero: 'tired' } } },
        },
      ],
    },
    {
      id: 'ca-rooms',
      title: 'ঘরটা বড় হচ্ছে',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'rural',
      state: start('baranda', 'room', { ...alone, stretch: 0.25, mood: 0.2, poses: { hero: 'gaze' } }, { physiology: low }),
      segments: [
        { text: 'বিছানা দুটো তিনি রোজ ঝাড়েন। কেউ শোয় না।', ev: [] },
        { text: 'দরজায় পেনসিলের দাগ। কে কতটা লম্বা হলো।', ev: [], cue: { view: 'heights', stage: { glow: ['heights'] } } },
        { text: 'ঘরটা যেন রোজ একটু করে বড় হয়।', ev: [], cue: { view: 'empty', stage: { stretch: 1, glow: [] } } },
        { text: 'ফোন করব? ওরা তো ব্যস্ত।', ev: [], ...inner, cue: { view: 'bench', stage: { glow: ['phone'], thoughts: ['ওরা তো ব্যস্ত'] } } },
        {
          text: 'সন্তান দূরে গেলে এমন একা লাগতেই পারে। এতে লজ্জার কিছু নেই।',
          ev: ['nhs-loneliness'],
          cue: { view: 'face', stage: { glow: [], thoughts: [], poses: { hero: 'tired' } } },
        },
      ],
    },
    {
      id: 'ca-heat',
      title: 'হঠাৎ গরম',
      beat: 'body',
      lens: 'inside',
      setting: 'rural',
      state: start(
        'baranda',
        'body',
        { ...alone, stretch: 0.3, mood: 0.1, glow: ['hot-chest'], poses: { hero: 'startle' } },
        { physiology: warm, ease: 4 },
      ),
      segments: [
        {
          text: 'হঠাৎ বুক থেকে মুখ পর্যন্ত গরম উঠে এল।',
          ev: ['nhsw-menopause'],
          cue: { stage: { glow: ['hot-chest', 'hot-neck', 'hot-face'] } },
        },
        { text: 'পাখা ছাড়লেন।', ev: [], cue: { view: 'body', stage: { glow: ['hot-face'], poses: { hero: 'wipe' } } } },
        {
          text: 'একটু পরেই শীত। পাখা বন্ধ।',
          ev: ['nhsw-menopause'],
          cue: { view: 'wide', physiology: low, ease: 8, stage: { glow: [], poses: { hero: 'belly' } } },
        },
        { text: 'চলুন, ভেতরে দেখি।', ev: [], cue: into('person', inbody, { glow: [] }) },
        {
          text: 'মস্তিষ্কের এই ছোট জায়গাটা শরীরের তাপ সামলায়।',
          ev: ['openstax-heat'],
          cue: { view: 'network', highlight: ['hypothalamus'] },
        },
        {
          text: 'মাসিক বন্ধের বয়সে হরমোন কমে। তখন কারও কারও এমন গরমের ঝলক আসে।',
          ev: ['nhsw-menopause', 'who-menopause'],
          cue: { ...back('face', { glow: ['hot-neck', 'hot-face'], poses: { hero: 'wipe' } }), physiology: warm, ease: 6 },
        },
        {
          text: 'বুকও ধড়ফড় করতে পারে। করলে ডাক্তারকে জানান।',
          ev: ['nhsw-menopause'],
          cue: moment('heart-race', { labels: [], stage: { glow: [], poses: { hero: 'hold' } } }),
        },
        {
          text: 'বুকে ব্যথা না কমলে, বা শ্বাস আটকে এলে, এটা ভেবে বসে থাকবেন না। ৯৯৯ নম্বরে ফোন করুন।',
          ev: ['nhs-chest-pain', 'bd-999'],
          cue: { ...leave('face', { glow: [], poses: { hero: 'sit' } }), physiology: calm, ease: 10, overlay: 'emergency' },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনার কোনটা চেনা লাগে?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'হঠাৎ গরম',
            cue: {
              view: 'body',
              physiology: warm,
              ease: 4,
              stage: { glow: ['hot-chest', 'hot-neck', 'hot-face'], poses: { hero: 'startle' } },
            },
            reply: 'হালকা কাপড় আর ঠান্ডা জায়গা কাজে লাগে। বেশি কষ্ট হলে ডাক্তার আছেন।',
            evidence: ['nhsw-menopause'],
          },
          {
            text: 'রাতে ঘুম ভাঙা',
            cue: { view: 'face', stage: { glow: [], poses: { hero: 'awake' } } },
            reply: 'এই বয়সে অনেকেরই হয়। সামনে হাসিনার একটা রাত আছে।',
            evidence: ['nhsw-menopause', 'who-menopause'],
          },
          {
            text: 'কথা ভুলে যাওয়া',
            cue: { view: 'bench', stage: { glow: [], poses: { hero: 'gaze' } } },
            reply: 'মনে রাখতে কষ্ট হওয়াও এ সময়ের একটা চেনা লক্ষণ। কাজ আটকে গেলে দেখিয়ে নিন।',
            evidence: ['nhsw-menopause'],
          },
          {
            text: 'কিছুই না',
            cue: { view: 'wide', stage: { glow: [], poses: { hero: 'sit' } } },
            reply: 'সেটাও ঠিক আছে। কারও কারও প্রায় কিছুই হয় না।',
            evidence: ['who-menopause'],
          },
        ],
      },
    },
    {
      id: 'ca-night',
      title: 'রাত তিনটা',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'rural',
      state: start('nishi', 'wide', { away: ['near'], stretch: 0.5, mood: 0.25 }, { physiology: low }),
      segments: [
        { text: 'রাত তিনটা। গা ঘেমে ঘুম ভেঙে গেছে।', ev: ['nhsw-menopause'], cue: { stage: { glow: ['hot-neck'] } } },
        { text: 'আজও ঘুমটা হলো না।', ev: [], ...inner, cue: { view: 'face', stage: { glow: [], thoughts: ['আজও না'] } } },
        {
          text: 'ঘুম কম হলে অল্পতেই মনে বেশি লাগতে পারে।',
          ev: ['goldstein-2013', 'motomura-2013'],
          cue: { ...into('network', { ...brain, ...all(CORTEX, 'ghost') }), highlight: ['amygdala'], physiology: rising, ease: 10 },
        },
        {
          text: 'হরমোনের বদল, ভাঙা ঘুম, ফাঁকা ঘর। তিনটা একসঙ্গে এলে মন ভারী হতে পারে।',
          ev: ['nhsw-menopause', 'who-menopause', 'nhs-loneliness'],
          cue: { view: 'brain', highlight: [], physiology: low },
        },
        { text: 'এটা আপনার দোষ নয়, দুর্বলতাও নয়।', ev: ['nhs-depression'], cue: { ...back('wide', { stretch: 0.3 }), physiology: low } },
      ],
      note: 'ঘর বড় হওয়া একটা উপমা। মনের ভার মস্তিষ্কের একটা জায়গা থেকে আসে না।',
    },
    {
      id: 'ca-outside',
      title: 'বাইরে থেকে',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: start('baranda', 'pair', { ...two, poses: { hero: 'blank', near: 'toRight' } }, { physiology: low }),
      segments: [
        { text: 'এত মেজাজ কিসের? ঘরে তো এখন কাজও কম।', ev: [], ...husband, cue: { view: 'near' } },
        { text: 'হাসিনা কিছু বললেন না।', ev: [], cue: { view: 'face', stage: { poses: { hero: 'low' }, mood: 0.2 } } },
        { text: 'স্বামী মেজাজ দেখলেন। ভাঙা ঘুমটা দেখলেন না।', ev: ['nhsw-menopause'], cue: { view: 'empty', stage: { stretch: 0.8 } } },
      ],
      interaction: {
        type: 'say',
        prompt: 'স্বামীর জায়গায় হলে কী বলতেন?',
        options: [
          {
            text: 'বয়স হলে এমনই হয়।',
            fits: false,
            cue: { view: 'pair', stage: { poses: { hero: 'ground', near: 'sit' }, stretch: 0.9 } },
            reply: 'এতে কথা ওখানেই থেমে যায়। তাঁর কষ্টটা শোনা হয় না।',
            evidence: ['nhs-helping-others'],
          },
          {
            text: 'রাতে ঘুম হয়নি, না?',
            fits: true,
            cue: { view: 'pair', stage: { poses: { hero: 'toLeft', near: 'toRight' }, stretch: 0.25, mood: 0 } },
            reply: 'একটা ছোট প্রশ্ন। তাতেই তিনি বলার জায়গা পান।',
            evidence: ['nhs-helping-others'],
          },
          {
            text: 'নাটক কোরো না তো।',
            fits: false,
            cue: { view: 'pair', stage: { poses: { hero: 'ground', near: 'sit' }, stretch: 1 } },
            reply: 'ঠাট্টা বা খোঁটায় মানুষ আরও চুপ হয়ে যায়।',
            evidence: ['nhs-helping-others'],
          },
          {
            text: 'আজ রান্নাটা আমি দেখি।',
            fits: true,
            cue: { view: 'pair', stage: { poses: { hero: 'toLeft', near: 'toRight' }, stretch: 0.25, mood: 0 } },
            reply: 'কাজে হাত লাগানোও পাশে থাকা।',
            evidence: ['nhs-helping-others'],
          },
        ],
      },
    },
    {
      id: 'ca-belief',
      title: 'সব কি শেষ?',
      beat: 'belief',
      lens: 'outside',
      setting: 'rural',
      state: start('baranda', 'visit', { away: ['near'], poses: { hero: 'toRight', by: 'tellLeft' } }),
      segments: [
        { text: 'মাসিক বন্ধ মানে নারীজীবন শেষ। আমাকেও সবাই তা-ই বলত।', ev: [], ...neighbour },
        {
          text: 'শেষ নয়। এটা রোগও নয়, বয়সের একটা স্বাভাবিক বদল।',
          ev: ['who-menopause'],
          cue: { view: 'face', stage: { poses: { hero: 'notice' } } },
        },
        { text: 'তবে কষ্ট হলে সেটা সত্যি। আর তা কমানোর উপায় আছে।', ev: ['who-menopause', 'nhsw-menopause'], cue: { view: 'visit' } },
        {
          text: 'আমরা মঙ্গলবারে কাঁথা নিয়ে বসি। তুমিও এসো।',
          ev: [],
          ...neighbour,
          cue: { stage: { glow: ['basket'], poses: { by: 'tellLeft', hero: 'toRight' } } },
        },
      ],
    },
    {
      id: 'ca-day',
      title: 'দিনটা একটু ভরুন',
      beat: 'steps',
      lens: 'inside',
      setting: 'rural',
      state: start('baranda', 'wide', { ...alone, stretch: 0.7, mood: 0.15 }, { physiology: low }),
      segments: [
        {
          text: 'সুতির হালকা কাপড়। হাতের কাছে পানি আর পাখা।',
          ev: ['nhsw-menopause'],
          cue: { view: 'body', stage: { poses: { hero: 'wipe' } } },
        },
        {
          text: 'চা বা ঝালে গরম বাড়ে কি না, নিজেই খেয়াল করুন।',
          ev: ['nhsw-menopause'],
          cue: { view: 'rack', stage: { poses: { hero: 'sit' } } },
        },
        { text: 'নিজে নিজে হরমোনের বড়ি নয়। আগে ডাক্তারের সঙ্গে কথা।', ev: ['who-menopause', 'nhsw-menopause'], cue: { view: 'face' } },
      ],
      interaction: {
        type: 'touch',
        prompt: 'ঘরটা আবার ছোট করুন। তিনটা জিনিস স্পর্শ করুন।',
        done: 'ঘর একই আছে। শুধু আর অত বড় লাগে না।',
        note: 'এটা একটা ছবি। আসল জীবনে সময় লাগে, আর তাতে দোষ নেই।',
        cue: { view: 'touch', stage: { glow: [], poses: { hero: 'sit' } } },
        from: { stretch: 1, mood: 0.35 },
        spots: [
          {
            mark: 'phone',
            name: 'ফোন',
            reply: 'সন্তানের সঙ্গে একটা সময় ঠিক করুন। যেমন, রোজ বিকেল পাঁচটা।',
            evidence: ['nhs-loneliness', 'who-depression'],
            cue: { view: 'touch' },
          },
          {
            mark: 'sandals',
            name: 'স্যান্ডেল',
            reply: 'রোজ একটু হাঁটা। একা না গেলে আরও ভালো।',
            evidence: ['nhsw-menopause', 'who-depression'],
            cue: { view: 'touch' },
          },
          {
            mark: 'basket',
            name: 'সেলাইয়ের ঝুড়ি',
            reply: 'ভালো লাগার একটা কাজ, আর যাদের সঙ্গে করা যায়।',
            evidence: ['nhs-loneliness', 'who-depression'],
            cue: { view: 'touch', stage: { poses: { hero: 'hold' } } },
          },
        ],
      },
    },
    {
      id: 'ca-walk',
      title: 'তুমি শুধু মা নও',
      beat: 'companion',
      lens: 'inside',
      setting: 'rural',
      state: start('aal', 'wide'),
      segments: [
        { text: 'চলো, আজ একসঙ্গে হাঁটি। তুমি শুধু মা নও।', ev: [], ...husband },
        { text: 'হাঁটতে হাঁটতে হাসিনা রাতগুলোর কথা বললেন।', ev: [], cue: { view: 'side' } },
        { text: 'আমি ভাবতাম রাগ। তুমি তো ঘুমাতেই পারোনি।', ev: [], ...husband, cue: { view: 'face' } },
        { text: 'মনের কথা বিশ্বাসের কাউকে বলা, আর একটু হাঁটা। দুটোই মনের জন্য ভালো।', ev: ['who-depression'], cue: { view: 'away' } },
      ],
    },
    {
      id: 'ca-help',
      title: 'ডাক্তারের ঘরে',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'গরম, ঘুম, মন, সবটাই বলুন। এতে লজ্জার কিছু নেই।', ev: ['nhsw-menopause'], ...doctor, cue: { view: 'doctor' } },
        {
          text: 'উপায় কয়েক রকম। কোনটা আপনার জন্য ঠিক, দেখে বলব।',
          ev: ['nhsw-menopause', 'who-menopause'],
          ...doctor,
          cue: { view: 'talk' },
        },
        {
          id: 'ca-help-2b',
          text: 'হরমোন দিয়ে হয়, হরমোন ছাড়াও হয়। আপনার আগের অসুখ আর আপনার ইচ্ছা, দুটোই দেখব।',
          ev: ['who-menopause'],
          ...doctor,
          cue: { view: 'doctor' },
        },
        {
          text: 'মাসিক পুরো এক বছর বন্ধ থাকার পর আবার রক্ত গেলে, একবার হলেও তাড়াতাড়ি দেখান।',
          ev: ['nhs-postmeno-bleeding', 'nhsw-menopause'],
          cue: { view: 'face' },
        },
        { text: 'বেশির ভাগ সময় বড় কিছু নয়। তবু পরীক্ষাটা দরকার।', ev: ['nhs-postmeno-bleeding'], cue: { view: 'pair' } },
        { text: '৪৫ বছরের আগে মাসিক বন্ধ হলেও ডাক্তারকে জানান।', ev: ['nhsw-menopause', 'nhs-early-menopause'], cue: { view: 'talk' } },
        {
          id: 'ca-help-5b',
          text: 'লজ্জায় চেপে রাখবেন না। এই বয়সে হাড় দুর্বল হতে পারে, হৃদ্‌রোগের ঝুঁকিও বাড়ে।',
          ev: ['who-menopause'],
          cue: { view: 'pair' },
        },
        {
          text: 'দুই সপ্তাহ ধরে প্রায় সারা দিন মন খারাপ, বা কিছুই ভালো না লাগা। এটাও বলার মতো কষ্ট।',
          ev: ['who-depression'],
          cue: { view: 'face', stage: { poses: { hero: 'low' } } },
        },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'pair', overlay: 'alone' },
        },
        {
          text: 'স্ত্রীরোগের ডাক্তার, বা কাছের স্বাস্থ্যকেন্দ্র দিয়ে শুরু করুন।',
          ev: ['who-menopause'],
          cue: { view: 'door', stage: { glow: ['door'] } },
        },
      ],
    },
    {
      id: 'ca-close',
      title: 'দুইটা প্লেট',
      beat: 'hope',
      lens: 'inside',
      setting: 'rural',
      state: start('baranda', 'wide', { ...two, stretch: 0.15, poses: { hero: 'hold', near: 'toRight' } }),
      segments: [
        { text: 'কাঁথায় নতুন একটা ফুল উঠছে।', ev: [], cue: { view: 'body' } },
        { text: 'বিকেল পাঁচটা। ফোনটা বাজল।', ev: [], cue: { view: 'bench', stage: { glow: ['phone'], poses: { hero: 'notice' } } } },
        {
          text: 'আজ প্লেট আমি নামাই। দুইটা।',
          ev: [],
          ...husband,
          cue: { view: 'table', stage: { stretch: 0, glow: ['two'], poses: { hero: 'toLeft' } } },
        },
        { text: 'গরমের ঝলক আবার আসতে পারে। এবার তিনি জানেন, এটা কী, আর কাকে বলবেন।', ev: ['nhsw-menopause'], cue: { view: 'pair' } },
        { text: 'আপনিও একা নন।', ev: ['nhs-loneliness'], cue: { view: 'wide' } },
      ],
    },
  ],
  casting: { chamber: { hero: 'khala', near: 'karim' }, aal: { hero: 'khala', near: 'karim' } },
  keyTerms: [
    {
      term: 'মেনোপজ',
      en: 'Menopause',
      meaning: 'টানা এক বছর মাসিক না হওয়া। বেশির ভাগের ৪৫ থেকে ৫৫ বছরের মধ্যে হয়।',
      evidence: ['nhsw-menopause', 'who-menopause'],
    },
    { term: 'গরমের ঝলক', en: 'Hot flush', meaning: 'হঠাৎ মুখ, গলা আর বুকে খুব গরম বা ঠান্ডা লাগা।', evidence: ['nhsw-menopause'] },
  ],
  checks: [
    {
      id: 'q1',
      question: 'মাসিক এক বছর বন্ধ, আবার একটু রক্ত গেল। কী করবেন?',
      options: ['আবার হলে দেখব', 'একবার হলেও ডাক্তার দেখাব', 'কাউকে বলব না'],
      answer: 1,
      explain: 'বেশির ভাগ সময় বড় কিছু নয়, তবু পরীক্ষা দরকার।',
      scene: 'ca-help',
      evidence: ['nhs-postmeno-bleeding'],
    },
    {
      id: 'q2',
      question: 'ঘরের মানুষ কীভাবে পাশে থাকতে পারেন?',
      options: ['বয়সের দোষ বলে', 'ঠাট্টা করে', 'জিজ্ঞেস করে, শুনে, একসঙ্গে হেঁটে'],
      answer: 2,
      explain: 'শোনা আর ছোট কাজে হাত লাগানো, দুটোই পাশে থাকা।',
      scene: 'ca-outside',
      evidence: ['nhs-helping-others'],
    },
  ],
  today: 1,
  summary: [
    { text: 'গরমের ঝলক, ভাঙা ঘুম সত্যি। দোষ নয়।', still: 'ca-heat-1' },
    { text: 'ফোনের সময়, হাঁটা, একটা দল।', still: 'ca-belief-4' },
    { text: 'ঠাট্টা নয়। জিজ্ঞেস করুন, শুনুন।', still: 'ca-walk-3' },
    { text: 'এক বছর পর আবার রক্ত গেলে তাড়াতাড়ি ডাক্তার।', still: 'ca-help-3' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'শরীরের লক্ষণের অংশ স্ত্রীরোগ চিকিৎসকের দেখা দরকার।',
    'বুকের ব্যথা, এক বছর পর রক্ত যাওয়া আর দীর্ঘ মন খারাপ: তিনটাতেই ডাক্তার দেখাতে বলা হয়। গরমের ঝলক বা বয়সের দোষ বলে সরিয়ে রাখা হয় না।',
    'কোনো ওষুধের নাম বা মাত্রা নেই। হরমোন ওষুধ নিয়ে সিদ্ধান্ত ডাক্তারের সঙ্গে।',
    'ঘর বড় হওয়া উপমা, আর সেটা পর্দায় লেখা থাকে।',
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
    { version: '0.1.0', date: '2026-12-23', note: 'হাসিনার গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' },
    { version: '0.2.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: ca-help-2b, ca-help-5b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
    {
      version: '0.3.0',
      date: '2026-12-24',
      note: 'দুর্বল দৃশ্য পালিশ: গরমের ঝলক মুখে ফিরে দেখা, ধড়ফড় ভেতর থেকে, একই ছবি বারবার আসা কমানো। কথা একই। বিশেষজ্ঞ দেখেননি।',
    },
  ],
};
