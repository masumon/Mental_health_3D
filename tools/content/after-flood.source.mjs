// Authoring source: Sufia under a coastal embankment, two years after a storm that is never shown. The pictures carry the story and the voice explains.
// Script outline: research topic T21. People and lines are composed examples, and the app says so.
import { back, brain, calm, high, inner, into, lungs, outside, person, rising, start } from './shared.mjs';

const son = { voice: 'companion', who: 'near' };
const nuru = { voice: 'companion', who: 'by' };
const doctor = { voice: 'other', who: 'doctor' };
/** A little cloud has become the old one: the wind rises, the bell rings, pale lines of water come up. */
const old = { stretch: 0.75, pale: 0.85, mood: 0.35 };
const quiet = { stretch: 0, pale: 0, mood: 0, thoughts: [] };

export default {
  schemaVersion: '1.1.0',
  id: 'after-flood',
  version: '0.1.0',
  title: 'বন্যা ও ঘূর্ণিঝড়ের পর',
  subtitle: 'সুফিয়ার উঠান',
  audience: 'যিনি দুর্যোগ পার করেছেন কিন্তু ভয়টা যায়নি, আর তাঁর পরিবার ও প্রতিবেশী',
  ages: ['child', 'teen', 'adult', 'older'],
  contentNote:
    'এখানে মেঘ দেখে পুরোনো ভয় ফিরে আসার দৃশ্য আছে। ঝড়, বন্যা বা ক্ষতি দেখানো হয়নি, শুধু একটু বাতাস আর হালকা পানির রেখা। কষ্ট হলে থামুন। ছোটরা বড় কারও সঙ্গে দেখুন। সুফিয়া বানানো চরিত্র।',
  objectives: ['দুর্যোগের অনেক দিন পরও ভয় কেন ফেরে', 'কীভাবে তৈরি থাকলে ভয় একটু কমে', 'পাশের মানুষ কী করবেন, কখন ডাক্তার দেখাবেন'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'af-onset',
      title: 'সামান্য মেঘ',
      beat: 'onset',
      lens: 'outside',
      setting: 'rural',
      state: start('badh', 'yard', { away: ['by'], poses: { hero: 'sit', near: 'read' } }),
      segments: [
        { text: 'উপকূলের একটা উঠান। বাঁধের ওপারে নদী।', ev: [], cue: { ease: 5 } },
        { text: 'দুই বছর আগে এখানে ঘূর্ণিঝড় হয়েছিল। সেটা আমরা দেখাব না।', ev: [], cue: { view: 'bank' } },
        { text: 'আজ আকাশে শুধু একটু মেঘ। কাপড়গুলো দুলে উঠল।', ev: [], cue: { view: 'wash', stage: { glow: ['wind'] } } },
        { text: 'ঘণ্টাটা বেজে উঠল।', ev: [], cue: { view: 'bell', stage: { glow: ['bell'] } } },
        {
          text: 'সুফিয়া চমকে উঠলেন। বুকটা কেঁপে গেল।',
          ev: ['nhs-ptsd', 'koyra-2020'],
          cue: { view: 'hero', physiology: high, stage: { ...old, glow: [], poses: { hero: 'startle', near: 'read' } } },
        },
        { text: 'আবার আসছে!', ev: ['nhs-ptsd', 'koyra-2020'], ...inner, cue: { view: 'face', stage: { thoughts: ['আবার আসছে!'] } } },
      ],
    },
    {
      id: 'af-inside',
      title: 'শুকনো উঠানে পানির দাগ',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'rural',
      state: start('badh', 'wall', { ...old, away: ['by'], poses: { hero: 'storm', near: 'sit' } }, { physiology: high }),
      segments: [
        { text: 'উঠান শুকনো। তবু তিনি দেখছেন পানির দাগ উঠছে।', ev: ['nhs-ptsd'], cue: { ease: 5 } },
        { text: 'দেয়ালে, খুঁটিতে, পায়ের কাছে।', ev: [], cue: { view: 'yard' } },
        { text: 'মাইকের শব্দ, মেঘের ডাক, সাইরেন। এমন জিনিসে ভয়টা জেগে ওঠে।', ev: ['koyra-2020'], cue: { view: 'bell' } },
        {
          text: 'বাচ্চাদের কাপড় গোছাই। এখনই!',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { poses: { hero: 'flee', near: 'sit' }, thoughts: ['এখনই পালাও!'] } },
        },
        {
          text: 'তারপর বাতাস থামে। দাগগুলোও মিলিয়ে যায়।',
          ev: [],
          cue: { view: 'wall', ease: 6, physiology: rising, stage: { ...quiet, poses: { hero: 'dust', near: 'sit' } } },
        },
      ],
      note: 'পানির রেখা একটা উপমা। উঠান সব সময় শুকনো।',
    },
    {
      id: 'af-body',
      title: 'শরীর পাহারায়',
      beat: 'body',
      lens: 'inside',
      setting: 'rural',
      state: start('badh', 'hero', { ...old, away: ['by'], poses: { hero: 'startle', near: 'sit' } }, { physiology: high }),
      segments: [
        {
          text: 'মাথা বিপদের খবর দিলে কিডনির ওপরের গ্রন্থি অ্যাড্রিনালিন ছাড়ে।',
          ev: ['openstax-adrenal', 'openstax-ans'],
          cue: { ...into('person', { ...person, adrenals: 'solid' }, old), highlight: ['adrenals'], labels: ['adrenals'] },
        },
        {
          text: 'হৃৎপিণ্ড জোরে চলে। শ্বাস ছোট হয়।',
          ev: ['openstax-ans', 'nhs-anxiety-fear-panic'],
          cue: { ...into('breathing', lungs, old), highlight: ['airways'], labels: [] },
        },
        {
          text: 'কান খাড়া, কাঁধ শক্ত, পেট মোচড়ায়।',
          ev: ['apa-stress', 'nhs-ptsd'],
          cue: { ...back('hero', { ...old, poses: { hero: 'cramp', near: 'sit' } }), labels: [] },
        },
        {
          text: 'রাতে ঘুম আসে না। এলেও দুঃস্বপ্ন।',
          ev: ['koyra-2020', 'nhs-ptsd'],
          cue: { view: 'face', stage: { mood: 0.6, poses: { hero: 'tired', near: 'sit' } } },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'দুর্যোগের পর আপনার বা চেনা কারও কি এমন হয়?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'মেঘ বা মাইকের শব্দে বুক কাঁপে',
            cue: { view: 'bell', stage: { ...old } },
            reply: 'উপকূলের কেউ কেউ এমন বলেছেন, বহু বছর পরেও। আপনি একা নন।',
            evidence: ['koyra-2020'],
          },
          {
            text: 'রাতে ঘুম হয় না, দুঃস্বপ্ন আসে',
            cue: { view: 'face', stage: { ...old, mood: 0.6, poses: { hero: 'tired' } } },
            reply: 'এক মাসের বেশি চললে ডাক্তারকে বলুন। এটা বলার মতো কষ্ট।',
            evidence: ['nhs-ptsd', 'nhs111w-ptsd'],
          },
          {
            text: 'আমি বাঁচলাম, ওরা কেন বাঁচল না?',
            cue: { view: 'face', stage: { pale: 0.4, mood: 0.7, poses: { hero: 'dust' } } },
            reply: 'বেঁচে থাকার জন্য অপরাধবোধ হয় অনেকের। বেঁচে থাকা কারও দোষ নয়।',
            evidence: ['koyra-2020'],
          },
          {
            text: 'আমার এমন হয় না',
            cue: { view: 'pair', stage: { ...quiet, poses: { hero: 'sit', near: 'toRight' } } },
            reply: 'তাহলে পাশের মানুষটার দিকে খেয়াল রাখুন। হয়তো তিনি বলছেন না।',
            evidence: ['koyra-2020'],
          },
        ],
      },
    },
    {
      id: 'af-brain',
      title: 'ঘণ্টাটা কেন বাজে',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'rural',
      state: start('badh', 'bell', { ...old, glow: ['bell'], away: ['by'], poses: { hero: 'startle', near: 'sit' } }, { physiology: high }),
      segments: [
        {
          text: 'মাথার ভেতরেও এমন একটা ঘণ্টা আছে। নাম অ্যামিগডালা।',
          ev: ['openstax-cns', 'brewin-2018'],
          cue: { ...into('brain', { ...brain, amygdala: 'solid' }, old), cut: 1, highlight: ['amygdala'], labels: ['amygdala'] },
        },
        { text: 'বড় বিপদের পর সে ছোট চিহ্নেও বেজে ওঠে।', ev: ['who-ptsd', 'brewin-2018'], cue: { highlight: ['amygdala'] } },
        {
          text: 'সামনের অংশ তখন জিজ্ঞেস করে, আজ সত্যিই বিপদ?',
          ev: ['fanselow-2018', 'brewin-2018'],
          cue: { highlight: ['prefrontal'], labels: ['prefrontal'] },
        },
        {
          text: 'উত্তরটা মাটিতে। উঠান শুকনো, নদী শান্ত।',
          ev: [],
          cue: { ...back('yard', { ...quiet, glow: [] }), labels: [], physiology: rising },
        },
        {
          text: 'এটা দুর্বলতা নয়। শরীর একবার বাঁচিয়েছিল, আবার বাঁচাতে চায়।',
          ev: [],
          cue: { view: 'hero', stage: { poses: { hero: 'belly', near: 'toRight' } } },
        },
      ],
      note: 'ঘণ্টা একটা উপমা। সবার মস্তিষ্কে একইভাবে হয় না, গবেষণা চলছে।',
    },
    {
      id: 'af-son',
      title: 'ছেলে যা দেখে',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: start(
        'badh',
        'pair',
        { stretch: 0.3, stare: 0.3, away: ['by'], poses: { hero: 'flee', near: 'shrug' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'মা, এত ভয় কেন? একটু তো মেঘ।', ev: [], ...son, cue: { view: 'near' } },
        { text: 'রাসেল দেখে, মা কথার মাঝে থেমে যান। রেগেও যান।', ev: ['nhs-ptsd', 'who-ptsd'], cue: { view: 'pair' } },
        { text: 'পাড়ার কেউ হাসে। বলে, মেঘ দেখলেই দৌড়!', ev: [], cue: { view: 'wide', stage: { stare: 0.7 } } },
        {
          text: 'ছোটরা অন্যভাবে দেখায়। মায়ের আঁচল ছাড়ে না, বিছানা ভেজায়।',
          ev: ['cdc-children-disaster'],
          cue: { view: 'wash', stage: { stare: 0 } },
        },
        {
          text: 'কিশোর চুপ হয়ে যায়, বন্ধুদের এড়ায়।',
          ev: ['cdc-children-disaster'],
          cue: { view: 'near', stage: { poses: { hero: 'sit', near: 'dust' } } },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'রাসেল মাকে কী বললে ভালো হয়?',
        options: [
          {
            text: 'কতদিন হলো! এবার ভুলে যাও।',
            fits: false,
            cue: { view: 'pair', stage: { ...old, poses: { hero: 'dust', near: 'shrug' } } },
            reply: 'ভুলতে চাইলেই ভোলা যায় না। মা আরও একা হয়ে যাবেন।',
            evidence: ['who-ptsd', 'mind-ptsd-friends'],
          },
          {
            text: 'মা, আমি পাশে বসি। খবরটা শুনি?',
            fits: true,
            cue: { view: 'pair', stage: { ...quiet, poses: { hero: 'toLeft', near: 'toRight' } } },
            reply: 'পাশে থাকা, আর ঠিক খবরটা জানা। দুটোই সাহায্য করে।',
            evidence: ['mind-ptsd-friends', 'unb-cyclone-2021'],
          },
          {
            text: 'সেদিন ঠিক কী হয়েছিল, সব বলো।',
            fits: false,
            cue: { view: 'pair', stage: { ...old, poses: { hero: 'storm', near: 'toRight' } } },
            reply: 'জোর করে বলালে কষ্ট বাড়তে পারে। নিজে চাইলে তখন শুনুন।',
            evidence: ['mind-ptsd-friends', 'who-ptsd'],
          },
        ],
      },
    },
    {
      id: 'af-belief',
      title: 'কার দোষ?',
      beat: 'belief',
      lens: 'inside',
      setting: 'rural',
      state: start(
        'badh',
        'hero',
        { mood: 0.6, pale: 0.35, away: ['by'], poses: { hero: 'dust', near: 'toRight' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'আল্লাহর গজব। আমাদেরই দোষ?', ev: [], ...inner, cue: { view: 'face', stage: { thoughts: ['আমাদেরই দোষ?'] } } },
        { text: 'বিশ্বাস থেকে শক্তি নিন। দোয়া করুন।', ev: [], cue: { view: 'hero', stage: { thoughts: [], mood: 0.4 } } },
        { text: 'দুর্যোগে পড়া কারও অপরাধ নয়।', ev: [], cue: { view: 'bank', stage: { mood: 0.2, pale: 0.1 } } },
        { text: 'লজ্জায় কেউ কেউ কষ্টের কথা বলেন না। চিকিৎসা আছে, সেটাও জানেন না।', ev: ['koyra-2020'], cue: { view: 'pair' } },
        {
          text: 'দুর্যোগের পর প্রায় সবারই মন খারাপ হয়। বেশির ভাগের ধীরে কমে।',
          ev: ['who-emergencies'],
          cue: { view: 'yard', stage: { mood: 0, pale: 0, poses: { hero: 'notice', near: 'toRight' } } },
        },
      ],
    },
    {
      id: 'af-bag',
      title: 'তৈরি থাকার ব্যাগ',
      beat: 'steps',
      lens: 'inside',
      setting: 'rural',
      state: start(
        'badh',
        'pair',
        { stretch: 0.35, pale: 0.3, away: ['by'], poses: { hero: 'dust', near: 'toRight' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'মা, ব্যাগটা আগেই গুছিয়ে রাখি?', ev: ['unb-cyclone-2021'], ...son },
        {
          text: 'আগে একটা ধীর শ্বাস। ছাড়ুন লম্বা করে।',
          ev: ['nhs-breathing', 'cntw-panic-2020'],
          cue: { view: 'hero', ease: 6, stage: { stretch: 0.2, poses: { hero: 'belly', near: 'toRight' } } },
        },
        {
          text: 'তারপর হাতে একটা কাজ। ভয় থাকে, তবু হাত চলে।',
          ev: ['unb-cyclone-2021', 'who-emergencies'],
          cue: { view: 'kit', stage: { stretch: 0.2, glow: ['kit'] } },
        },
      ],
      interaction: {
        type: 'touch',
        prompt: 'সুফিয়ার ব্যাগে জিনিসগুলো স্পর্শ করে ভরে দিন।',
        note: 'প্রতিটা জিনিসে উঠান একটু শান্ত হয়।',
        done: 'ব্যাগ তৈরি। এখন মেঘ দেখলে আগে খবর শুনব।',
        cue: { view: 'wide', physiology: calm, stage: { ...quiet, glow: ['packed'], poses: { hero: 'sit', near: 'toRight' } } },
        from: { pale: 0.6, stretch: 0.28 },
        spots: [
          { mark: 'papers', name: 'দরকারি কাগজ', reply: 'পলিথিনে মোড়ানো। ভিজবে না।', evidence: ['unb-cyclone-2021'] },
          { mark: 'food', name: 'শুকনো খাবার', reply: 'মুড়ি আর চিড়া, সঙ্গে খাবার পানি।', evidence: ['unb-cyclone-2021'] },
          { mark: 'medicine', name: 'রোজকার ওষুধ', reply: 'যাঁর যে ওষুধ চলে, সেটা সঙ্গে।', evidence: ['unb-cyclone-2021'] },
          { mark: 'torch', name: 'টর্চ', reply: 'রাতে পথ দেখা যাবে।', evidence: ['unb-cyclone-2021'] },
          { mark: 'numbers', name: 'ফোন নম্বরের কাগজ', reply: 'কোন আশ্রয়কেন্দ্রে যাব, সেটাও লেখা আছে।', evidence: ['unb-cyclone-2021'] },
        ],
      },
    },
    {
      id: 'af-neighbour',
      title: 'নুরু ভাইয়ের কথা',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: start('badh', 'three', { glow: ['packed'], poses: { hero: 'notice', near: 'toRight', by: 'stand' } }),
      segments: [
        { text: 'নুরু ভাই এলাকায় ঘূর্ণিঝড়ের খবর পৌঁছে দেন।', ev: ['bdrcs-cpp'], cue: { view: 'by' } },
        { text: 'তিন নম্বর সংকেত উঠলেই আমি আপনার উঠানে আসব।', ev: [], ...nuru },
        {
          text: 'কোন আশ্রয়কেন্দ্রে যাব, গরু কোথায় থাকবে, আজই ঠিক।',
          ev: ['unb-cyclone-2021'],
          cue: { view: 'shelter', stage: { glow: ['shelter'] } },
        },
        {
          text: 'বাকি দিন রোজকার কাজ, খাওয়া, ঘুম। সারাক্ষণ খবর নয়।',
          ev: ['who-ptsd', 'cdc-coping'],
          cue: { view: 'three', stage: { glow: ['packed'], poses: { hero: 'call', near: 'toRight', by: 'stand' } } },
        },
        { text: 'কথা বললে মন হালকা হয়। একা লাগলে পাশের বাড়ি যান।', ev: ['cdc-coping', 'who-emergencies'], cue: { view: 'yard' } },
        {
          text: 'নিজে নিজে ঘুমের ওষুধ বা নেশা নয়। ডাক্তারের দেওয়া ওষুধ হঠাৎ বন্ধও নয়।',
          ev: ['cdc-coping', 'nhs-diazepam'],
          cue: { view: 'pair' },
        },
      ],
    },
    {
      id: 'af-help',
      title: 'ডাক্তারের ঘরে',
      beat: 'help',
      lens: 'outside',
      setting: 'any',
      state: start('chamber', 'wide'),
      segments: [
        {
          text: 'এক মাস পরও দুঃস্বপ্ন, চমকে ওঠা বা কাজ করতে না পারা থাকলে আসুন।',
          ev: ['nhs111w-ptsd', 'nhs-ptsd'],
          ...doctor,
          cue: { view: 'talk' },
        },
        { text: 'কথা বলার চিকিৎসা আছে। দরকার হলে ওষুধও, শুধু ডাক্তারের কথায়।', ev: ['who-ptsd', 'nhs-ptsd'], ...doctor, cue: { view: 'doctor' } },
        {
          text: 'দশ বছর আগের ভয় হলেও দেখানো যায়। না দেখালে বছরের পর বছর থাকতে পারে।',
          ev: ['nhs111w-ptsd', 'koyra-2020'],
          cue: { view: 'face' },
        },
        {
          text: 'মনোরোগ বিশেষজ্ঞ, মনোবিজ্ঞানী, বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন।',
          ev: ['nhs-ptsd', 'who-emergencies'],
          cue: { view: 'door', stage: { glow: ['door'] } },
        },
        {
          text: 'বুকে চাপ, শ্বাসকষ্ট বা অজ্ঞান হলে দেরি নয়। ৯৯৯।',
          ev: ['bd-999', 'nhs-chest-pain'],
          cue: { view: 'pair', overlay: 'emergency', stage: { glow: [] } },
        },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'pair', overlay: 'alone' },
        },
      ],
    },
    {
      id: 'af-close',
      title: 'আবার মেঘ',
      beat: 'hope',
      lens: 'inside',
      setting: 'rural',
      state: start('badh', 'wash', { stretch: 0.25, glow: ['packed'], away: ['by'], poses: { hero: 'notice', near: 'toRight' } }),
      segments: [
        { text: 'আরেক দিন। আবার একটু মেঘ, একটু বাতাস।', ev: [], cue: { ease: 5 } },
        { text: 'ঘণ্টা বাজে। বুকটা কাঁপে।', ev: [], cue: { view: 'bell', stage: { glow: ['bell', 'packed'], stretch: 0.3 } } },
        {
          text: 'আগে খবর শুনি। ব্যাগ তো তৈরি।',
          ev: ['unb-cyclone-2021'],
          ...inner,
          cue: {
            view: 'hero',
            physiology: calm,
            ease: 6,
            stage: { stretch: 0.1, glow: ['packed', 'bag'], poses: { hero: 'call', near: 'toRight' } },
          },
        },
        {
          text: 'ভয় হয়তো পুরো যায় না। তবু এখন আর ভয়ই সব চালায় না।',
          ev: ['nhs-ptsd', 'who-ptsd'],
          cue: { view: 'pair', stage: { stretch: 0, glow: ['packed'], poses: { hero: 'toLeft', near: 'toRight' } } },
        },
        { text: 'মা, চা খাবে? মেঘ তো সরে গেল।', ev: [], ...son, cue: { view: 'yard', parts: outside, physiology: calm } },
      ],
    },
  ],
  casting: { chamber: { hero: 'rahima', near: 'arif' } },
  keyTerms: [
    {
      term: 'আঘাত-পরবর্তী মানসিক চাপ',
      en: 'Post-traumatic stress disorder, PTSD',
      meaning:
        'ভীষণ ভয়ের ঘটনার পর স্মৃতি, দুঃস্বপ্ন, চমকে ওঠা আর এড়িয়ে চলা। এগুলো থেকে যায়, জীবন আটকে দেয়। এটা আছে কি না, তা শুধু চিকিৎসক বলতে পারেন।',
      evidence: ['nhs-ptsd', 'who-ptsd'],
    },
    {
      term: 'অ্যাড্রিনালিন',
      en: 'Adrenaline',
      meaning: 'কিডনির ওপরের গ্রন্থি থেকে আসা হরমোন। বিপদে হৃৎপিণ্ড দ্রুত করে, শ্বাসনালি খুলে দেয়।',
      evidence: ['openstax-adrenal'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'মেঘ দেখে মা ভয় পেলে ছেলে কী করবে?',
      options: ['বলবে, ভুলে যাও', 'পাশে বসে আবহাওয়ার খবর শুনবে', 'সেদিনের সব কথা বলাবে'],
      answer: 1,
      explain: 'পাশে থাকা আর শান্ত হয়ে ঠিক খবর শোনা কাজে লাগে। জোর করে বলানো নয়।',
      scene: 'af-son',
      evidence: ['mind-ptsd-friends', 'unb-cyclone-2021'],
    },
    {
      id: 'q2',
      question: 'কখন ডাক্তার দেখানো দরকার?',
      options: ['এক মাস পরও ভয়, দুঃস্বপ্ন বা কাজে বাধা থাকলে', 'কখনোই না, এটা ভাগ্য', 'শুধু পরের ঝড়ের আগে'],
      answer: 0,
      explain: 'অনেকে বহু বছর একা কষ্ট করেন। দেরি হয়ে গেলেও চিকিৎসায় উপকার হতে পারে।',
      scene: 'af-help',
      evidence: ['nhs111w-ptsd', 'koyra-2020'],
    },
  ],
  today: 2,
  summary: [
    { text: 'শরীর পুরোনো বিপদ মনে রাখে।', still: 'af-inside-1' },
    { text: 'দুর্যোগে পড়া কারও অপরাধ নয়।', still: 'af-belief-3' },
    { text: 'ব্যাগ, খবর, প্রতিবেশী আগে ঠিক রাখুন।', still: 'af-bag-3' },
    { text: 'এক মাস পরও থাকলে ডাক্তার দেখান।', still: 'af-help-1' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'ঝড়, বন্যা, ক্ষতি বা মৃত্যু দেখানো হয়নি। পানির রেখা শুধু হালকা দাগ, উঠান সব সময় শুকনো।',
    'বাতাস বা ঘণ্টার শব্দ বাজানো হয় না। শব্দ যোগ করলে মাত্রা বিশেষজ্ঞ ও উপকূলের মানুষ দেখবেন।',
    'এটা দুর্যোগের আসল নির্দেশনা নয়। সরকারি সতর্কসংকেত আর স্থানীয় স্বেচ্ছাসেবকের কথা আগে মানতে হবে।',
    'সেরে ওঠার কোনো কথা দেওয়া হয়নি। এক মাসের কথাটা যুক্তরাজ্যের পরামর্শ থেকে নেওয়া।',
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
    { version: '0.1.0', date: '2026-12-23', note: 'সুফিয়ার গল্পের প্রথম খসড়া। চালিয়ে দেখা হয়নি। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' },
  ],
};
