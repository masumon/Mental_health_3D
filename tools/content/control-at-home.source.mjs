// Authoring source: Salma's room. The pictures carry the story and the voice explains.
// Script outline: research topic T09. People and lines are composed examples, and the app says so.
// What is done to her is never shown or described. The one who does it is never seen: only signs in the room and feet behind the door.
// The story never tells her to leave and never tells her to stay. The time is hers to choose.
import { all, back, brain, calm, CORTEX, inner, into, person, rising, start } from './shared.mjs';

const held = { heartRate: 92, breathRate: 9, breathDepth: 0.22, tension: 0.5 };
const wary = { heartRate: 84, breathRate: 17, breathDepth: 0.34, tension: 0.35 };
const jamila = { voice: 'companion', who: 'near' };
const outsider = { voice: 'companion', who: 'out' };
const salma = { voice: 'other', who: 'hero' };
const doctor = { voice: 'other', who: 'doctor' };
const alone = { away: ['near', 'out'] };
const beside = { away: ['out'] };
const passing = { away: ['near'] };
const braced = { ...person, ...all(CORTEX, 'solid'), amygdala: 'solid', hypothalamus: 'solid', adrenals: 'solid' };

export default {
  schemaVersion: '1.1.0',
  id: 'control-at-home',
  version: '0.3.0',
  title: 'ঘরে নির্যাতন ও নিয়ন্ত্রণ',
  subtitle: 'সালমার ঘর',
  sensitive: true,
  audience: 'যিনি নিজের ঘরেই ভয়ে থাকেন, আর যিনি পাশে থাকতে চান',
  ages: ['adult', 'older'],
  contentNote:
    'এখানে ঘরের ভেতরের ভয় আর নিয়ন্ত্রণের কথা আছে, কোনো মারধর দেখানো হয় না। কেউ পাশে থাকলে শব্দ বন্ধ রাখুন, বা পরে দেখুন। সালমা বানানো চরিত্র।',
  objectives: ['সংসারের নিয়ম আর নিয়ন্ত্রণের তফাত', 'ভয় শরীরে কীভাবে জমে থাকে', 'কাকে, কখন, কীভাবে বলা যায়'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আইনের পরামর্শ নয়, আপনার ঝুঁকিও মাপে না। এখনই বিপদ হলে ৯৯৯।',
  scenes: [
    {
      id: 'co-onset',
      title: 'পায়ের শব্দ',
      beat: 'onset',
      lens: 'inside',
      setting: 'urban',
      state: start('bhara', 'wide', { ...alone, poses: { hero: 'tired' } }),
      segments: [
        { text: 'সন্ধ্যা। ভাড়া বাসার একটা ঘর। সালমা একা।', ev: [], cue: { ease: 4 } },
        { text: 'সিঁড়িতে পায়ের শব্দ।', ev: [], cue: { view: 'steps', stage: { glow: ['steps'] } } },
        {
          text: 'শব্দ শুনেই বোঝার চেষ্টা, আজ মেজাজ কেমন।',
          ev: ['who-lives-2014'],
          cue: { view: 'hear', physiology: held, ease: 2, stage: { stretch: 0.35, mood: 0.2, poses: { hero: 'brace' } } },
        },
        { text: 'কাঁধ শক্ত। দম আটকে আছে।', ev: ['cleveland-hypervigilance', 'apa-stress'], cue: { view: 'face' } },
        { text: 'অন্য কারও পা। চলে গেল।', ev: [], cue: { view: 'steps', stage: { glow: [] } } },
        {
          text: 'কাঁধ তবু নামতে সময় নেয়।',
          ev: ['cleveland-hypervigilance', 'apa-stress'],
          cue: { view: 'chest', physiology: wary, ease: 8, stage: { stretch: 0.2, mood: 0.1, poses: { hero: 'hold' } } },
        },
      ],
    },
    {
      id: 'co-body',
      title: 'যে ঘণ্টা থামে না',
      beat: 'body',
      lens: 'inside',
      setting: 'urban',
      state: start('bhara', 'chest', { ...alone, poses: { hero: 'hold' }, stretch: 0.2, mood: 0.1 }, { physiology: wary }),
      segments: [
        {
          text: 'বিপদ এলে শরীর তৈরি হয়। পেশি শক্ত, বুক জোরে।',
          ev: ['apa-stress', 'openstax-ans'],
          cue: { ...into('person', braced), physiology: rising, paths: ['sympathetic', 'motor'] },
        },
        { text: 'বিপদ কেটে গেলে শরীরের ঘণ্টা থামার কথা।', ev: ['apa-stress'], cue: { view: 'torso' } },
        {
          text: 'কিন্তু বিপদ যখন ঘরেই, ঘণ্টাটা বাজতেই থাকে।',
          ev: ['cleveland-hypervigilance', 'who-lives-2014'],
          cue: { view: 'network', parts: brain, cut: 1, paths: ['threat-network'], highlight: ['amygdala', 'insula'] },
        },
        {
          text: 'তাই ছোট শব্দেও চমকানো।',
          ev: ['cleveland-hypervigilance'],
          cue: { ...back('chest', { glow: ['steps'], poses: { hero: 'startle' } }), physiology: held },
        },
        {
          id: 'co-body-4b',
          text: 'রাতে ঘুম আসে না।',
          ev: ['who-vaw'],
          cue: { view: 'face', physiology: wary, stage: { glow: [], mood: 0.3, poses: { hero: 'awake' } } },
        },
        {
          text: 'মাথাব্যথা, মন ভার, কিছুতে মন না বসা। এগুলোও আসতে পারে।',
          ev: ['who-lives-2014', 'who-vaw'],
          cue: { view: 'chest', stage: { glow: ['hot-head'], mood: 0.2, poses: { hero: 'press' } } },
        },
        {
          text: 'এটা দুর্বলতা নয়। শরীর আপনাকে বাঁচিয়ে রাখার চেষ্টা করছে।',
          ev: ['cleveland-hypervigilance'],
          cue: { view: 'hear', stage: { glow: [], mood: 0.1, poses: { hero: 'hold' } } },
        },
      ],
      note: 'ঘণ্টা একটা উপমা। ভয় মস্তিষ্কের একটা মাত্র জায়গা থেকে আসে না।',
    },
    {
      id: 'co-signs',
      title: 'ঘরের চিহ্ন',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'urban',
      state: start('bhara', 'wide', { ...alone, poses: { hero: 'tired' }, stretch: 0.5, mood: 0.2 }, { physiology: wary }),
      segments: [
        { text: 'এই ঘরে কেউ কিছু বলে না। তবু ঘরটা অনেক কিছু বলে।', ev: [] },
        {
          text: 'কাকে ফোন করা যাবে, কত টাকা থাকবে, কখন বের হওয়া যাবে।',
          ev: ['nhs-abuse', 'govuk-abuse'],
          cue: { view: 'table', stage: { stretch: 0.7 } },
        },
        { text: 'সব ঠিক করে আরেকজন।', ev: ['nhs-abuse', 'who-vaw'], cue: { view: 'wide', stage: { stretch: 0.9, mood: 0.35 } } },
      ],
      interaction: {
        type: 'touch',
        prompt: 'ঘরের তিনটা চিহ্ন স্পর্শ করে দেখুন।',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        done: 'এটা সংসারের নিয়ম নয়। এটা নিয়ন্ত্রণ।',
        cue: { view: 'touch', stage: { ...alone, poses: { hero: 'tired' }, glow: [] } },
        from: { stretch: 0.9, mood: 0.35 },
        spots: [
          {
            mark: 'door',
            name: 'ছিটকিনি',
            reply: 'দরজার ছিটকিনি বাইরে। বের হতে অনুমতি লাগে। এটা যত্ন নয়, নিয়ন্ত্রণ।',
            evidence: ['govuk-abuse', 'bd-dv-act-2010'],
            cue: { view: 'latch' },
          },
          {
            mark: 'tin',
            name: 'টাকার কৌটা',
            reply: 'কৌটা খালি। নিজের টাকাও হাতে থাকে না। টাকা আটকে রাখাও নির্যাতন।',
            evidence: ['nhs-abuse', 'bd-dv-act-2010'],
            cue: { view: 'tin' },
          },
          {
            mark: 'empty',
            name: 'ফোনের জায়গা',
            reply: 'ফোনটা এখানে থাকত। কেড়ে নেওয়া বা লুকিয়ে দেখা, দুটোই নিয়ন্ত্রণ।',
            evidence: ['nhs-abuse', 'govuk-abuse'],
            cue: { view: 'empty' },
          },
        ],
      },
    },
    {
      id: 'co-room',
      title: 'ঘরটা ছোট হয়',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'urban',
      state: start(
        'bhara',
        'hear',
        { ...alone, poses: { hero: 'brace' }, glow: ['steps'], stretch: 0.25, mood: 0.2 },
        { physiology: held },
      ),
      segments: [
        { text: 'আমারই দোষ?', ev: ['who-lives-2014'], ...inner, cue: { ease: 3, stage: { stretch: 0.5, thoughts: ['আমারই দোষ?'] } } },
        {
          text: 'কাকে বলব?',
          ev: ['bbs-vaw-2024'],
          ...inner,
          cue: { view: 'face', stage: { stretch: 0.75, mood: 0.35, thoughts: ['আমারই দোষ?', 'কাকে বলব?'], poses: { hero: 'low' } } },
        },
        {
          text: 'বাচ্চাদের কী হবে?',
          ev: ['who-lives-2014'],
          ...inner,
          cue: { view: 'wide', stage: { poses: { hero: 'ground' }, stretch: 1, thoughts: ['বাচ্চাদের কী হবে?'] } },
        },
        {
          text: 'আপনি ছোট হননি। আপনার চারপাশ ছোট করে রাখা হয়েছে।',
          ev: ['who-vaw', 'govuk-abuse'],
          cue: { view: 'chest', stage: { thoughts: [], glow: [], poses: { hero: 'tired' } } },
        },
        { text: 'দেশের জরিপে, নির্যাতিত স্ত্রীদের ১০০ জনে ৬৪ জন কাউকে বলেননি।', ev: ['bbs-vaw-2024'], cue: { view: 'steps' } },
        {
          text: 'চুপ থাকা মানে মেনে নেওয়া নয়। দোষ আপনার নয়।',
          ev: ['who-lives-2014', 'refuge-supporter'],
          cue: { view: 'hear', physiology: wary, ease: 8, stage: { stretch: 0.6, mood: 0.15 } },
        },
      ],
    },
    {
      id: 'co-outside',
      title: 'সিঁড়ির ওপাশ থেকে',
      beat: 'companion',
      lens: 'outside',
      setting: 'urban',
      state: start('bhara', 'landing', passing, {}),
      segments: [
        { text: 'পাশের ঘরের হেনা সিঁড়িতে থামলেন।', ev: [] },
        { text: 'আগে কত হাসত। এখন ডাকলেও সাড়া দেয় না।', ev: ['govuk-abuse', 'nhs-abuse'], ...outsider, cue: { view: 'outside' } },
        { text: 'লোকে ভাবে দেমাগ। হেনার চোখ গেল ছিটকিনিতে।', ev: ['govuk-abuse'], cue: { view: 'latch' } },
        {
          text: 'কারও সঙ্গে মেশা বন্ধ, ফোন বন্ধ, সব কথায় ভয়। এগুলো চিহ্ন হতে পারে।',
          ev: ['govuk-abuse', 'nhs-abuse'],
          cue: { view: 'table', ease: 5 },
        },
        { text: 'তিনি ঠিক করলেন, সালমা যখন একা, তখন আসবেন।', ev: ['who-lives-2014', 'ndah-supporter'], cue: { view: 'outside' } },
      ],
    },
    {
      id: 'co-belief',
      title: 'লোকে যা বলে',
      beat: 'belief',
      lens: 'outside',
      setting: 'urban',
      state: start(
        'bhara',
        'pair',
        { ...beside, poses: { hero: 'tired', near: 'toRight' }, stretch: 0.7, mood: 0.1 },
        { physiology: wary },
      ),
      segments: [
        { text: 'সবাই তো বলে, সংসারে এমন হয়ই। ধৈর্য ধরো।', ev: [], ...salma },
        {
          text: 'না। মার খাওয়া সংসারের নিয়ম নয়।',
          ev: ['who-lives-2014', 'bd-dv-act-2010'],
          ...jamila,
          cue: { view: 'near', stage: { stretch: 0.5 } },
        },
        {
          text: 'অপমান, টাকা আটকে রাখা, বের হতে না দেওয়াও নয়।',
          ev: ['bd-dv-act-2010', 'nhs-abuse'],
          ...jamila,
          cue: { view: 'pair', stage: { stretch: 0.4, poses: { hero: 'toLeft' } } },
        },
        { text: 'দেশের আইনেও এগুলো পারিবারিক সহিংসতা।', ev: ['bd-dv-act-2010'], cue: { view: 'door' } },
        {
          id: 'co-belief-4b',
          text: 'কেন হয়? অনেক সমাজে ধরে নেওয়া হয়, পুরুষের কথাই শেষ কথা। এই ধারণা ঝুঁকি বাড়ায়।',
          ev: ['who-vaw'],
          cue: { view: 'near' },
        },
        {
          text: 'যে করে, দায় তার। এটা সালমার দোষ নয়।',
          ev: ['who-lives-2014', 'refuge-supporter'],
          cue: { view: 'face', stage: { poses: { hero: 'low', near: 'toRight' } } },
        },
        { text: 'এমন যে কারও সঙ্গে হতে পারে, পুরুষের সঙ্গেও।', ev: ['nhs-abuse', 'mayo-men-abuse', 'govuk-abuse'], cue: { view: 'landing' } },
      ],
    },
    {
      id: 'co-door',
      title: 'দরজাটা একটু খুলল',
      beat: 'companion',
      lens: 'inside',
      setting: 'urban',
      state: start('bhara', 'pair', { ...beside, poses: { hero: 'hold', near: 'toRight' }, stretch: 0.8, mood: 0.2 }, { physiology: wary }),
      segments: [
        { text: 'বললে আপনি বিশ্বাস করবেন?', ev: ['who-lives-2014'], ...salma, cue: { view: 'face' } },
        {
          text: 'আমি আপনাকে বিশ্বাস করি।',
          ev: ['womensaid-talk', 'refuge-supporter'],
          ...jamila,
          cue: { view: 'near', stage: { poses: { near: 'offerRight', hero: 'toLeft' } } },
        },
        {
          text: 'আপনি যা চান, আমি তাতে সাহায্য করব।',
          ev: ['who-lives-2014', 'nhs-abuse'],
          ...jamila,
          cue: { view: 'door', physiology: calm, ease: 9, stage: { stretch: 0.35, mood: 0 } },
        },
        { text: 'একজন বিশ্বাস করলেই ঘরটা আর অত ছোট থাকে না।', ev: ['who-lives-2014'], cue: { view: 'wide', stage: { stretch: 0.15 } } },
      ],
      interaction: {
        type: 'say',
        prompt: 'আপনি হেনার জায়গায় হলে কী বলতেন?',
        options: [
          {
            text: 'আমি শুনছি। দোষ আপনার নয়।',
            fits: true,
            cue: { view: 'pair', stage: { stretch: 0, poses: { hero: 'toLeft', near: 'offerRight' } } },
            reply: 'বিশ্বাস আর শোনা, দুটোই আগে। খুঁটিয়ে জেরা নয়।',
            evidence: ['who-lives-2014', 'refuge-supporter'],
          },
          {
            text: 'দুজনকে বসিয়ে মিটমাট করে দিই?',
            fits: false,
            cue: { view: 'pair', stage: { stretch: 0.8, poses: { hero: 'hold', near: 'toRight' } } },
            reply: 'সামনে বসিয়ে কথা তুললে পরে তাঁর বিপদ বাড়তে পারে।',
            evidence: ['who-lives-2014', 'womensaid-talk'],
          },
          {
            text: 'আপনি কী চান? আমি আছি।',
            fits: true,
            cue: { view: 'pair', stage: { stretch: 0, poses: { hero: 'tellLeft', near: 'toRight' } } },
            reply: 'সিদ্ধান্ত তাঁর হাতে থাকলে তিনি নিজের জোরটা ফিরে পান।',
            evidence: ['who-lives-2014', 'refuge-supporter'],
          },
          {
            text: 'আমি গিয়ে ওকে ধরছি!',
            fits: false,
            cue: { view: 'pair', stage: { stretch: 0.8, poses: { hero: 'brace', near: 'toRight' } } },
            reply: 'রাগটা বোঝা যায়। কিন্তু এতে সালমার আর আপনার, দুজনেরই বিপদ হতে পারে।',
            evidence: ['ndah-supporter', 'womensaid-talk'],
          },
        ],
      },
    },
    {
      id: 'co-plan',
      title: 'নিজের হাতে একটু প্রস্তুতি',
      beat: 'steps',
      lens: 'inside',
      setting: 'urban',
      state: start('bhara', 'pair', { ...beside, poses: { hero: 'toLeft', near: 'toRight' }, stretch: 0.1 }, { physiology: calm }),
      segments: [
        { text: 'কী করবেন, কবে করবেন, সেটা সালমাই ঠিক করবেন।', ev: ['who-lives-2014', 'nhs-abuse'] },
        { text: 'দরকারে কোথায় যাবেন, কীভাবে যাবেন, আগে ভেবে রাখা।', ev: ['who-lives-2014', 'nhs-abuse'], cue: { view: 'door' } },
        {
          text: 'দরকারি কাগজ আর অল্প কিছু টাকা বিশ্বস্ত কারও কাছে।',
          ev: ['who-lives-2014', 'ndah-plan', 'refuge-supporter'],
          cue: { view: 'lap', stage: { glow: ['packet'] } },
        },
        {
          text: 'ঘর ছাড়ার সময়টায় বিপদ বাড়তে পারে। তাই একা নয়, আগে থেকে সাহায্য নিয়ে।',
          ev: ['ndah-supporter', 'ndah-plan', 'who-lives-2014'],
          cue: { view: 'pair', stage: { glow: [] } },
        },
        { text: 'ফোনে কেউ নজর রাখতে পারে। দরকারে অন্য কারও ফোন থেকে কল করুন।', ev: ['ndah-plan', 'govuk-abuse'], cue: { view: 'empty' } },
        { text: 'এই পাতা লুকাতে ওপরের ক্যালেন্ডার চিহ্নে চাপ দিন। শুধু ক্যালেন্ডার থাকবে।', ev: [], cue: { view: 'table' } },
      ],
      interaction: {
        type: 'recognise',
        cue: { view: 'pair', stage: { glow: [], poses: { hero: 'toLeft', near: 'toRight' } } },
        prompt: 'আপনার সেই একজন কে হতে পারেন?',
        note: 'উত্তরটা মনে মনে রাখুন। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'আপন কেউ',
            cue: { view: 'pair', stage: { stretch: 0, poses: { hero: 'tellLeft', near: 'toRight' } } },
            reply: 'এমন কাউকে বলুন, যিনি কথাটা ঘরে ফিরিয়ে নিয়ে যাবেন না।',
            evidence: ['who-lives-2014', 'ndah-plan'],
          },
          {
            text: 'পাশের ঘরের কেউ',
            cue: { view: 'pair', stage: { stretch: 0, poses: { hero: 'toLeft', near: 'offerRight' } } },
            reply: 'আগেই বলে রাখতে পারেন, বিপদের শব্দ শুনলে তিনি যেন ৯৯৯ নম্বরে ফোন করেন।',
            evidence: ['who-lives-2014', 'bd-999'],
          },
          {
            text: 'অচেনা কেউ, ফোনে',
            cue: { view: 'door', stage: { stretch: 0, poses: { hero: 'toLeft', near: 'toRight' } } },
            reply: 'নারী ও শিশু নির্যাতনে ১০৯। আইনি সহায়তায় ১৬৬৯৯।',
            evidence: ['bd-109', 'mowca-109', 'bd-16699'],
          },
          {
            text: 'এখন কেউ নেই',
            cue: { view: 'face', stage: { stretch: 0.1, poses: { hero: 'hold' } } },
            reply: 'আজ না পেলেও ঠিক আছে। আপনাকে বিশ্বাস করার মানুষ আছে, খুঁজতে সময় লাগলেও।',
            evidence: ['who-lives-2014'],
          },
        ],
      },
    },
    {
      id: 'co-help',
      title: 'কোথায় সাহায্য',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide', { away: ['near'] }),
      segments: [
        { text: 'আঘাত লাগলে হাসপাতালে যান। যেটুকু বলতে চান, সেটুকুই বলুন।', ev: ['who-lives-2014'] },
        { text: 'আমি একা আপনার সঙ্গে কথা বলব। তাড়া নেই।', ev: ['who-lives-2014'], ...doctor, cue: { view: 'doctor' } },
        {
          text: 'হাসপাতালের কাগজগুলো নিরাপদ জায়গায় রাখুন। পরে কাজে লাগতে পারে।',
          ev: ['who-lives-2014', 'bd-dv-act-2010'],
          cue: { view: 'talk' },
        },
        { id: 'co-help-3b', text: 'যে ঘরে মারধর চলে, সেখানে শিশুর মন আর আচরণেও ছাপ পড়তে পারে।', ev: ['who-vaw'], cue: { view: 'face' } },
        { text: 'এখনই বিপদ হলে ৯৯৯।', ev: ['bd-999'], cue: { view: 'wide', overlay: 'emergency' } },
        {
          text: 'নারী ও শিশু নির্যাতনে ১০৯। আইনি সহায়তায় ১৬৬৯৯।',
          ev: ['bd-109', 'mowca-109', 'bd-16699'],
          cue: { view: 'door', stage: { glow: ['door'] } },
        },
        {
          text: 'ভয়, ঘুমের কষ্ট বা মনের ভার না কাটলে মনের ডাক্তারও দেখান। চিকিৎসা আছে।',
          ev: ['who-lives-2014', 'who-vaw'],
          cue: { view: 'face', stage: { glow: [] } },
        },
        {
          id: 'co-help-6b',
          text: 'সামলে ওঠা সোজা পথ নয়। কোনো দিন জোর লাগে, কোনো দিন ভার। পাশে মানুষ থাকলে সহজ হয়।',
          ev: ['qld-recovery'],
          cue: { view: 'talk' },
        },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'talk', overlay: 'alone' },
        },
      ],
    },
    {
      id: 'co-close',
      title: 'একজন জানে',
      beat: 'hope',
      lens: 'inside',
      setting: 'urban',
      state: start('bhara', 'steps', { ...alone, glow: ['steps'], poses: { hero: 'brace' }, stretch: 0.3 }, { physiology: wary }),
      segments: [
        { text: 'সিঁড়িতে আবার পায়ের শব্দ।', ev: [] },
        { text: 'কাঁধ আজও শক্ত হয়।', ev: ['cleveland-hypervigilance'], cue: { view: 'hear' } },
        {
          text: 'তবে আজ একজন জানে। একজন বিশ্বাস করে।',
          ev: ['who-lives-2014'],
          cue: { view: 'face', physiology: calm, ease: 9, stage: { glow: [], stretch: 0.1, poses: { hero: 'hold' } } },
        },
        {
          text: 'আপনি একা নন। দোষ আপনার নয়। সময়টা আপনার।',
          ev: ['who-lives-2014', 'refuge-supporter'],
          cue: { view: 'landing', stage: { stretch: 0, away: ['near'], poses: { hero: 'sit' } } },
        },
        { text: 'আজ এটুকুই যথেষ্ট।', ev: [], cue: { view: 'wide' } },
      ],
    },
  ],
  casting: { chamber: { hero: 'salma', near: 'jamila' } },
  keyTerms: [
    {
      term: 'নিয়ন্ত্রণমূলক আচরণ',
      en: 'Controlling behaviour',
      meaning: 'ফোন, টাকা, মানুষ বা চলাফেরা আটকে কাউকে নিজের অধীনে রাখা। এটাও নির্যাতন।',
      evidence: ['who-vaw', 'govuk-abuse'],
    },
    {
      term: 'পারিবারিক সহিংসতা',
      en: 'Domestic violence',
      meaning: 'পরিবারের কারও হাতে শারীরিক, মানসিক, যৌন বা আর্থিক নির্যাতন।',
      evidence: ['bd-dv-act-2010'],
    },
    {
      term: 'সারাক্ষণ সতর্ক থাকা',
      en: 'Hypervigilance',
      meaning: 'বিপদ খুঁজতে খুঁজতে শরীর আর বিশ্রাম পায় না। ছোট শব্দেও চমকে ওঠে।',
      evidence: ['cleveland-hypervigilance'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'টাকা আটকে রাখা আর বের হতে না দেওয়া কী?',
      options: ['সংসারের নিয়ম', 'যত্ন', 'নিয়ন্ত্রণ, মানে নির্যাতন'],
      answer: 2,
      explain: 'গায়ে হাত না তুললেও এগুলো নির্যাতন।',
      scene: 'co-signs',
      evidence: ['bd-dv-act-2010', 'nhs-abuse'],
    },
    {
      id: 'q2',
      question: 'পাশের মানুষটি আগে কী করবেন?',
      options: ['দুজনকে বসিয়ে মিটমাট', 'তিনি একা থাকলে শোনা, বিশ্বাস করা', 'সরাসরি গিয়ে ধরা'],
      answer: 1,
      explain: 'বিশ্বাস আগে। তারপর তিনি যা চান, তাতে পাশে থাকা।',
      scene: 'co-door',
      evidence: ['who-lives-2014', 'womensaid-talk', 'refuge-supporter'],
    },
  ],
  today: 2,
  summary: [
    { text: 'টাকা, ফোন, দরজা আটকানোও নির্যাতন।', still: 'co-signs-2' },
    { text: 'দোষ আপনার নয়। যে করে, দায় তার।', still: 'co-room-4' },
    { text: 'বিশ্বস্ত একজনকে বলুন, নিজের সময়ে।', still: 'co-door-3' },
    { text: 'এখনই বিপদ হলে ৯৯৯। নির্যাতনে ১০৯।', still: 'co-help-4' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়। মারধর দেখানো বা বর্ণনা করা হয় না, নির্যাতনকারীকেও দেখানো হয় না।',
    'ঘর ছাড়তে বা থাকতে, কোনোটাই বলা হয় না। ছাড়ার সময় ঝুঁকি বাড়তে পারে, সেটা বলা হয়।',
    'দুজনকে একসঙ্গে বসিয়ে মীমাংসার কথা বলা হয় না।',
    'এই গল্প কোথায় থামল, ফোনে রাখা হয় না। ব্রাউজারের ইতিহাস আর কলের তালিকা app মুছতে পারে না।',
    '২০১০ সালের আইনটি নারী ও শিশুর জন্য লেখা। আইনের সব কথা একজন আইনজীবীর দেখা বাকি।',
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
    { version: '0.1.0', date: '2026-12-23', note: 'সালমার গল্পের প্রথম খসড়া। ভাষা, নিরাপত্তা ও আইনের দিক বিশেষজ্ঞ দেখেননি।' },
    {
      version: '0.1.1',
      date: '2026-12-23',
      note: 'সব সূত্র মূল পাতায় আবার মিলিয়ে দেখা। প্রতিবেশীকে ইশারার বদলে আগে বলে রাখার কথা, WHO-র বইয়ে যেমন আছে। ১০৯-এর “শিশু” কথাটার জন্য মন্ত্রণালয়ের সূত্র যোগ।',
    },
    {
      version: '0.2.1',
      date: '2026-12-23',
      note: 'ফাঁক পূরণের নতুন কথা যোগ: কোথায় যাবেন, অনেকের হয়, ছোটদের কেমন হয়। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।',
    },
    { version: '0.2.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: co-belief-4b, co-help-6b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
    {
      version: '0.3.0',
      date: '2026-12-24',
      note: 'দুর্বল দৃশ্য পালিশ: চমকে ওঠা, নির্ঘুম রাত, মাথার চাপ বাইরে থেকে চেনা যায়, একই ছবি বারবার আসা কমানো। কথা একই, মারধর দেখানো নেই। বিশেষজ্ঞ দেখেননি।',
    },
  ],
};
