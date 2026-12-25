// Authoring source: two homes, one feeling. Jamila in a village yard, Imran in a rented room, and a bicycle wheel between them.
// Script outline: research topic T04. People and lines are composed examples, and the app says so.
import { HEART, all, back, brain, calm, chest, inner, into, lungs, person, start, through } from './shared.mjs';
import { leave, like, moment } from './body.mjs';

const dadi = { voice: 'other', who: 'by' };
const rafi = { voice: 'companion', who: 'near' };
const doctor = { voice: 'other', who: 'doctor' };
/** Jamila on her own in the yard. */
const yard = { place: 'uthan', away: ['near', 'by'], poses: { hero: 'low' }, stretch: 0 };
/** Imran as each scene finds him: against the wall, in bed, with his friend, in the morning sun, on the balcony. */
const night = { place: 'raat', away: ['guard'], mood: 0.5, poses: { hero: 'low' }, stretch: 0 };
const wall = { place: 'ghupchi', away: ['bed', 'near'], poses: { hero: 'huddle' }, stretch: 0 };
const bed = { place: 'ghupchi', away: ['hero', 'near'], stretch: 0 };
const both = { place: 'ghupchi', away: ['bed'], poses: { hero: 'huddle' }, stretch: 0 };
const dawn = { place: 'rodela', away: ['near', 'sun', 'out'], stretch: 0 };
const sun = { place: 'rodela', away: ['hero', 'near', 'out'], stretch: 0, glow: ['clean'] };
const air = { place: 'rodela', away: ['hero', 'near', 'sun'], stretch: 0, glow: ['clean'] };
/** Inside Jamila: where she aches, where hunger lives, and the nerves that join mind and body. Only what the line says is lit. */
const belly = { ...chest, stomach: 'solid', bowel: 'solid' };
const aching = { ...person, 'neck-shoulder-muscles': 'solid' };
const joined = { ...through, airways: 'solid', stomach: 'solid', bowel: 'ghost' };
const slow = { heartRate: 66, breathRate: 11, breathDepth: 0.35, tension: 0.1 };
const at = (view, stage, rest = {}) => {
  const { place, ...s } = stage;
  return start(place, view, s, { physiology: slow, ...rest });
};

export default {
  schemaVersion: '1.1.0',
  id: 'low-mood',
  version: '0.5.0',
  title: 'মন খারাপ থেকে বিষণ্নতা',
  subtitle: 'দুটো ঘর, একই ভার',
  audience: 'যাঁর কিছুই আর ভালো লাগে না, আর যিনি তাঁর পাশে থাকেন',
  ages: ['teen', 'adult', 'older'],
  contentNote:
    'এখানে মন খুব খারাপ থাকার কথা আছে, আর শেষের দিকে মরে যাওয়ার চিন্তার কথাও একবার আসে। ভার লাগলে থামুন। জমিলা ও ইমরান বানানো চরিত্র।',
  objectives: ['বিষণ্নতায় মন আর শরীরে কী হয়', 'কেন এটা কারও একার দোষ নয়', 'ছোট কোন কাজটা দিয়ে শুরু করা যায়', 'কখন ডাক্তার দেখাবেন'],
  want: { text: 'বন্ধুর ফোন ধরতে', icon: 'phone', at: 'lo-onset-5' },
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি কারও রোগ নির্ণয় করে না।',
  scenes: [
    {
      id: 'lo-onset',
      title: 'রং কমে যাওয়া উঠান',
      beat: 'onset',
      lens: 'inside',
      setting: 'any',
      state: at('wide', { ...yard, poses: { hero: 'stir' }, mood: 0 }, { physiology: calm }),
      segments: [
        { text: 'জমিলার উঠান। চুলা জ্বলছে, মুরগি ঘুরছে। সব আগের মতো।', ev: [], cue: { ease: 4 } },
        {
          text: 'শুধু কদিন ধরে সবকিছুর রং যেন কমে গেছে।',
          ev: [],
          cue: { view: 'wide', physiology: slow, ease: 7, stage: { ...yard, mood: 1 } },
        },
        { text: 'কিচ্ছু ভালো লাগে না।', ev: [], ...inner, cue: { view: 'face', stage: { thoughts: ['ভালো লাগে না'] } } },
        {
          text: 'অনেক দূরে, শহরের একটা ভাড়া ঘরে ইমরান।',
          ev: [],
          cue: { view: 'wide', ease: 5, stage: { ...wall, mood: 0.45, thoughts: [] } },
        },
        {
          text: 'বন্ধু রাফি ফোন করছে।',
          ev: [],
          cue: { view: 'phone', ease: 3, stage: { ...wall, glow: ['ring'], poses: { hero: 'huddleLook' } } },
        },
        { text: 'ইমরান দেখল। ধরল না।', ev: [], cue: { view: 'sad', ease: 3 } },
        { text: 'কথা বলার জোরও নেই।', ev: [], ...inner, cue: { view: 'face', stage: { ...wall, glow: [], thoughts: ['পরে ধরব'] } } },
      ],
    },
    {
      id: 'lo-thoughts',
      title: 'মাথার ভেতরের কথা',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'any',
      state: at('wide', { ...wall, mood: 0.5 }),
      segments: [
        { text: 'আমি একটা বোঝা।', ev: [], ...inner, cue: { view: 'sad', ease: 5 } },
        {
          text: 'আমাকে দিয়ে কিছু হবে না।',
          ev: [],
          ...inner,
          cue: { view: 'face', ease: 5, stage: { thoughts: ['আমি একটা বোঝা', 'কিছু হবে না'] } },
        },
        {
          text: 'জমিলার মাথাতেও একই কথা ঘোরে।',
          ev: [],
          cue: { view: 'knot', stage: { ...yard, mood: 0.75, thoughts: ['আমি একটা বোঝা'] } },
        },
        {
          text: 'মন এত নেমে গেলে মাথা নিজের দোষটাই বেশি দেখে।',
          ev: ['who-depression', 'nhs-depression-symptoms', 'kaiser-2015'],
          cue: { ...into('brain', brain, { ...yard, mood: 0.4 }), highlight: ['prefrontal', 'parietal', 'temporal'], ease: 5 },
        },
        {
          text: 'কথাগুলো সত্যি মনে হয়। কিন্তু এগুলো মন খারাপের কথা, মানুষটার পরিচয় নয়।',
          ev: ['who-mhgap-dep', 'rcpsych-depression'],
          cue: moment('a-thought', { physiology: slow, stage: { ...yard, mood: 0.4 } }),
        },
        {
          text: 'এক-দুই দিন মন খারাপ থাকা কিন্তু রোগ নয়। সবারই হয়, আবার হালকাও হয়ে আসে।',
          ev: ['nhs-low-mood'],
          cue: leave('three', { away: [], mood: 0.1, poses: { near: 'toRight', by: 'standing' } }, { ease: 6 }),
        },
        {
          id: 'lo-thoughts-6b',
          text: 'বড় বদলের পর কিছুদিন কষ্ট পাওয়াও রোগ না-ও হতে পারে। তবু একা থাকবেন না।',
          ev: ['nhs-low-mood'],
          cue: { view: 'pair', ease: 5, stage: { poses: { hero: 'toLeft', near: 'offerRight', by: 'standing' } } },
        },
      ],
    },
    {
      id: 'lo-body',
      title: 'শরীরও ভারী',
      beat: 'body',
      lens: 'inside',
      setting: 'any',
      state: at('bed', { ...bed, mood: 0.45 }),
      segments: [
        { text: 'বিকেল হয়ে গেল। হাত-পা যেন ভেজা বস্তা।', ev: ['nhs-depression-symptoms'] },
        { text: 'থালা তেমনই পড়ে আছে।', ev: ['nhs-depression-symptoms'], cue: { view: 'plates' } },
        {
          id: 'lo-body-2a',
          text: 'মস্তিষ্কে কোনো একটা জায়গার দোষ নয়। অনেক জায়গার যোগাযোগে বদল দেখা যায়।',
          ev: ['kaiser-2015'],
          cue: {
            ...into('brain', { ...through, cingulate: 'solid', hippocampus: 'solid' }, { glow: [] }),
            highlight: ['prefrontal', 'parietal', 'cingulate', 'amygdala'],
            labels: ['prefrontal', 'cingulate', 'amygdala'],
            ease: 4,
          },
        },
        {
          id: 'lo-body-2c',
          text: 'মস্তিষ্ক আর শরীর সারাক্ষণ খবর দেওয়া-নেওয়া করে।',
          ev: ['openstax-ans', 'konturek-2011'],
          cue: { ...into('person', joined), highlight: [], labels: [], paths: ['vagus', 'body-to-brain'], ease: 5 },
        },
        { id: 'lo-body-2d', ...like('phone'), cue: moment('belly-knot', { physiology: slow }) },
        {
          id: 'lo-body-2b',
          text: 'কারও খিদে কমে, কারও আবার বাড়ে।',
          ev: ['who-depression', 'nhs-depression-symptoms'],
          cue: { ...into('torso', belly, { ...yard, mood: 0.4 }), highlight: ['stomach'], labels: ['stomach'], paths: [] },
        },
        {
          id: 'lo-body-2e',
          text: 'হাত-পা চলে ধীরে। ছোট কাজও ভারী লাগে।',
          ev: ['nhs-depression-symptoms', 'nhs-tiredness'],
          cue: moment('low-energy'),
        },
        {
          id: 'lo-body-3',
          text: 'জমিলার ঘুম ভাঙে রাত থাকতে।',
          ev: ['nhs-depression-symptoms', 'selim-2010'],
          cue: leave('watch', { ...night }, { physiology: slow, ease: 5 }),
        },
        {
          id: 'lo-body-3b',
          text: 'তারপর আর ঘুম আসে না।',
          ev: ['nhs-depression-symptoms', 'selim-2010'],
          cue: { ...into('person', { ...person, airways: 'ghost' }, { ...night }), highlight: ['prefrontal', 'parietal'], ease: 5 },
        },
        {
          id: 'lo-body-4',
          text: 'দিনে মাথা আর ঘাড় ব্যথা করে।',
          ev: ['nhs-depression-symptoms', 'selim-2010'],
          cue: { ...back('body', { ...yard, mood: 0.65, poses: { hero: 'neck' } }) },
        },
        {
          id: 'lo-body-4b',
          text: 'কারণ খুঁজে পাওয়া যায় না। তবু ব্যথাটা সত্যি।',
          ev: ['nhs-depression-symptoms', 'selim-2010'],
          cue: { ...into('shoulders', aching, { ...yard, mood: 0.4, poses: { hero: 'neck' } }), highlight: ['neck-shoulder-muscles'] },
        },
        {
          id: 'lo-body-5',
          text: 'মনের ভার শরীরে নামে। শরীরের ভার মনেও।',
          ev: ['who-depression'],
          cue: {
            ...into('person', joined, { ...yard, mood: 0.4, poses: { hero: 'low' } }),
            highlight: [],
            paths: ['vagus', 'body-to-brain'],
            ease: 6,
          },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনার কি এমন লাগে?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'রাত থাকতে ঘুম ভেঙে যায়',
            cue: back('face', { ...night }),
            reply: 'মন খুব নেমে গেলে অনেকেরই এমন হয়। এটা অলসতা নয়।',
            evidence: ['nhs-depression-symptoms', 'who-mhgap-dep'],
          },
          {
            text: 'পছন্দের কাজও আর টানে না',
            cue: back('cycle', { ...wall, mood: 0.5 }),
            reply: 'ইমরানের সাইকেলেও ধুলো জমেছে। আগ্রহ কমে যাওয়া এর বড় একটা চিহ্ন।',
            evidence: ['who-depression', 'nhs-depression-symptoms'],
          },
          {
            text: 'শরীর ব্যথা, কিন্তু কারণ মেলে না',
            cue: back('body', { ...yard, mood: 0.6, poses: { hero: 'neck' } }),
            reply: 'ব্যথাটা সত্যি। ডাক্তারকে মনের কথাটাও বলুন।',
            evidence: ['nhs-depression-symptoms', 'selim-2010'],
          },
          {
            text: 'আমার হয় না',
            cue: back('wide', { ...yard, mood: 0.2 }),
            reply: 'তাহলে পাশের মানুষটার চোখ দিয়ে দেখুন। সামনে তার জায়গাও আছে।',
            evidence: ['nhs-helping-others'],
          },
        ],
      },
    },
    {
      id: 'lo-wheel',
      title: 'যে চাকা নিজেই ঘোরে',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'any',
      state: at('cycle', { ...wall, mood: 0.25 }),
      segments: [
        { text: 'দরজার পাশে ইমরানের সাইকেল। অনেক দিন চলে না।', ev: [] },
        {
          text: 'ঘুম কম হলে শরীর ভারী হয়।',
          ev: ['nhs-insomnia'],
          cue: moment('wide-awake', { physiology: slow, stage: { stretch: 0.3, glow: ['ghum', 'shorir'] } }),
        },
        {
          text: 'তখন পুরোনো কষ্টের স্মৃতি আসে, রোজকার চাপও বেশি লাগে।',
          ev: ['kohler-2015', 'who-mhgap-dep'],
          cue: moment('memory-rings', { physiology: slow, stage: { stretch: 0.5, glow: ['smriti', 'chap'] } }),
        },
        {
          text: 'মানুষ একা থাকতে চায়। আর একা থাকলে মন আরও নামে।',
          ev: ['who-mhgap-dep', 'southwark-ba'],
          cue: leave('wheel', { stretch: 0.7, glow: ['eka'] }, { physiology: slow }),
        },
        { text: 'একটা টানে আরেকটাকে। চাকা ঘুরতেই থাকে।', ev: ['southwark-ba'], cue: { stage: { stretch: 1, glow: ['chaka'] } } },
        null,
        {
          text: 'শরীর, মন আর জীবনের চাপ মিলেই এমন হয়। এটা কারও দোষ নয়।',
          ev: ['who-depression', 'who-mhgap-dep'],
          cue: { ...into('person', joined, { glow: [] }), highlight: [], labels: [], paths: ['vagus', 'body-to-brain'], ease: 5 },
        },
      ],
      note: 'চাকাটা একটা উপমা। সবার বেলায় এই পাঁচটাই থাকে না, আরও কিছুও থাকতে পারে।',
    },
    {
      id: 'lo-outside',
      title: 'বাইরে থেকে যা দেখা যায়',
      beat: 'aftermath',
      lens: 'outside',
      setting: 'any',
      state: at('three', { ...yard, away: ['near'], mood: 0.15, poses: { hero: 'low' } }),
      segments: [
        { text: 'কাজে মন দেয় না।', ev: [], ...dadi, cue: { view: 'by' } },
        { text: 'শাশুড়ি দেখেন থেমে থাকা হাত। জানেন না, জমিলা রাত তিনটা থেকে জেগে।', ev: [], cue: { view: 'three' } },
        {
          text: 'ইমরান? অহংকারী হয়ে গেছে। ফোনটাও ধরে না।',
          ev: [],
          voice: 'other',
          who: 'near',
          cue: { view: 'from', stage: { place: 'tong', away: ['beside'], mood: 0, poses: { hero: 'toLeft', near: 'offerRight' } } },
        },
        {
          text: 'অহংকার না। ওর কিছু একটা হয়েছে।',
          ev: [],
          voice: 'companion',
          who: 'hero',
          cue: { view: 'face', stage: { away: ['beside'], poses: { hero: 'tired' } } },
        },
        {
          text: 'অলসও নয়, অহংকারীও নয়। মানুষটা একটা ভার টানছে, যা চোখে পড়ে না।',
          ev: ['who-mhgap-dep', 'rcpsych-depression'],
          cue: moment('low-energy', { stage: { ...wall, mood: 0.4 } }),
        },
      ],
    },
    {
      id: 'lo-belief',
      title: 'গরিবের আবার ডিপ্রেশন!',
      beat: 'belief',
      lens: 'outside',
      setting: 'any',
      state: at('wide', { place: 'tong', away: ['beside'], mood: 0, poses: { hero: 'tired', near: 'toRight' } }, { physiology: calm }),
      segments: [
        { text: 'গরিবের আবার ডিপ্রেশন!', ev: [], voice: 'other', who: 'seller', cue: { view: 'tea' } },
        { text: 'এক ঘর গ্রামে।', ev: [], cue: { view: 'yard', ease: 4, stage: { ...yard, mood: 0.5 } } },
        { text: 'এক ঘর শহরে। ভার একই।', ev: ['who-depression'], cue: { view: 'wide', ease: 4, stage: { ...wall, mood: 0.45 } } },
        { text: 'বিষণ্নতা যে কারও হতে পারে। টাকা দেখে আসে না।', ev: ['who-depression'], cue: { view: 'face' } },
        { text: 'কাজ হারানো, আপনজন হারানো, বড় কোনো আঘাত: এতে ঝুঁকি বাড়ে।', ev: ['who-depression'], cue: { view: 'sad' } },
        { text: 'কোনো কোনো গ্রামে মানুষ একে বলে “চিন্তা রোগ”।', ev: ['selim-2010'], cue: { view: 'knot', stage: { ...yard, mood: 0.45 } } },
        {
          text: 'নাম যা-ই হোক, কষ্টটা সত্যি। আর এর চিকিৎসা আছে।',
          ev: ['who-depression'],
          cue: { view: 'face', ease: 5, stage: { mood: 0.3 } },
        },
      ],
    },
    {
      id: 'lo-beside',
      title: 'পাশে বসা',
      beat: 'companion',
      lens: 'outside',
      setting: 'any',
      state: at('wide', { ...wall, mood: 0.45 }),
      segments: [
        { text: 'রাফি আর ফোন করল না। চলে এল।', ev: [], cue: { view: 'wide', ease: 4, stage: { ...both } } },
        { text: 'কিছু বলতে হবে না। আমি একটু বসি তোমার পাশে।', ev: [], ...rafi, cue: { view: 'near' } },
        { text: 'ইমরান কিছু বলে না। ঘরটা তবু একটু কম ফাঁকা।', ev: [], cue: { view: 'pair', physiology: calm, ease: 6, stage: { mood: 0.25 } } },
        {
          text: 'জমিলার পাশেও এসে বসে পাশের বাড়ির ময়না।',
          ev: [],
          cue: { view: 'pair', stage: { ...yard, away: ['by'], mood: 0.3, poses: { hero: 'low', near: 'toRight' } } },
        },
        { text: 'আগে শোনা, পাশে থাকা। না চাইলে উপদেশ নয়।', ev: ['rcpsych-depression', 'nhs-helping-others'], cue: { view: 'near' } },
      ],
      interaction: {
        type: 'say',
        prompt: 'আপনি রাফির জায়গায় হলে কী বলতেন?',
        options: [
          {
            text: 'মন শক্ত করো!',
            fits: false,
            cue: { view: 'face', stage: { ...both, mood: 0.6 } },
            reply: 'এটা জোরের অভাব নয়। শুনলে মনে হয়, দোষটা আমার।',
            evidence: ['rcpsych-depression', 'who-mhgap-dep'],
          },
          {
            text: 'ভাত এনেছি। আমি বসছি, তুমি আস্তে খাও।',
            fits: true,
            cue: { view: 'pair', stage: { ...both, mood: 0.2 } },
            reply: 'ছোট, কাজের একটা সাহায্য। তাড়াও নেই।',
            evidence: ['nhs-helping-others', 'rcpsych-depression'],
          },
          {
            text: 'তোমার চেয়ে কত মানুষ কষ্টে আছে!',
            fits: false,
            cue: { view: 'sad', stage: { ...both, mood: 0.6 } },
            reply: 'কষ্ট মাপলে কমে না। মানুষটা শুধু চুপ হয়ে যায়।',
            evidence: ['rcpsych-depression'],
          },
          {
            text: 'চাইলে কাল একসঙ্গে ডাক্তারের কাছে যাই?',
            fits: true,
            cue: { view: 'near', stage: { ...both, mood: 0.2 } },
            reply: 'সঙ্গে কেউ গেলে প্রথম যাওয়াটা সহজ হয়।',
            evidence: ['nhs-helping-others'],
          },
        ],
      },
    },
    {
      id: 'lo-act',
      title: 'চাকার যেকোনো এক জায়গায়',
      beat: 'steps',
      lens: 'inside',
      setting: 'urban',
      state: at('wide', { ...dawn, mood: 0.35, stretch: 0.5 }),
      segments: [
        { text: 'সকাল। ভার আছে। চাকাও ঘুরছে।', ev: [] },
        {
          text: 'সব একসঙ্গে ধরতে হবে না। যেখানে সহজ, সেখানে একটা ছোট কাজ।',
          ev: ['nhs-low-mood', 'southwark-ba'],
          cue: { view: 'cycle', ease: 5, stage: { stretch: 0.8 } },
        },
        {
          text: 'মদ বা নেশায় একটু পর চাকা আরও জোরে ঘোরে।',
          ev: ['who-depression', 'rcpsych-depression'],
          cue: { view: 'wheel', stage: { stretch: 1, mood: 0.45 } },
        },
      ],
      interaction: {
        type: 'touch',
        prompt: 'একটা করে কাগজ স্পর্শ করুন। যেটা সহজ লাগে, সেটা দিয়েই শুরু।',
        note: 'জীবনে পাঁচটা একসঙ্গে নয়, একটা দিয়েই শুরু। খুব ভারী লাগলে একা চেষ্টা না করে ডাক্তারকে বলুন।',
        done: 'চাকা ধীর হয়ে এল। শুরু হয়েছিল একটা স্পর্শ থেকে।',
        cue: { view: 'wheel', stage: { ...dawn } },
        from: { stretch: 0.9, mood: 0.4 },
        spots: [
          {
            mark: 'tag-ghum',
            name: 'ঘুম',
            reply: 'রোজ একই সময়ে ওঠা। আপাতত এটুকুই।',
            evidence: ['who-depression', 'nhs-insomnia'],
            cue: { view: 'wheel' },
          },
          {
            mark: 'tag-shorir',
            name: 'শরীর',
            reply: 'বারান্দা পর্যন্ত হাঁটা। কাল হয়তো রাস্তা পর্যন্ত।',
            evidence: ['who-depression', 'nhs-low-mood'],
            cue: { view: 'wheel' },
          },
          {
            mark: 'tag-smriti',
            name: 'স্মৃতি',
            reply: 'কষ্টের কথাটা ভরসার একজনকে বলা। একা ঘাঁটা নয়।',
            evidence: ['who-depression', 'nhs-low-mood'],
            cue: { view: 'wheel' },
          },
          {
            mark: 'tag-chap',
            name: 'চাপ',
            reply: 'বড় কাজটা ভাগ করা। আজ শুধু একটা থালা ধোয়া।',
            evidence: ['southwark-ba', 'nhs-low-mood'],
            cue: { view: 'wheel' },
          },
          {
            mark: 'tag-eka',
            name: 'একা',
            reply: 'একটা ফোন ধরা। দুই মিনিটের কথাও কথা।',
            evidence: ['who-depression', 'who-mhgap-dep'],
            cue: { view: 'wheel' },
          },
        ],
      },
    },
    {
      id: 'lo-help',
      title: 'ডাক্তারের ঘরে',
      beat: 'help',
      lens: 'outside',
      setting: 'rural',
      state: at('wide', { place: 'chamber', poses: { hero: 'low', near: 'toRight', doctor: 'listen' } }, { physiology: calm }),
      segments: [
        { text: 'প্রায় রোজ, দিনের বেশির ভাগ সময় মন খারাপ? কিছুতেই আগ্রহ নেই?', ev: ['who-depression'], cue: moment('little-pull') },
        {
          text: 'দুই সপ্তাহ বা তার বেশি এমন চললে ডাক্তার দেখান। বেশি ভারী লাগলে আগেই।',
          ev: ['who-depression', 'nhs-low-mood'],
          cue: leave('face'),
        },
        {
          id: 'lo-help-2b',
          text: 'ছোটদের বেলায় কান্নার বদলে সারাক্ষণ খিটখিটে ভাবও হতে পারে।',
          ev: ['nhs-child-depression'],
          cue: { view: 'talk' },
        },
        { text: 'শরীরে অন্য কোনো কারণ আছে কি না, সেটাও দেখব।', ev: ['nhs-low-mood'], ...doctor, cue: moment('thyroid') },
        { text: 'কথা বলে চিকিৎসা হয়। অনেকের তাতে কষ্ট কমে।', ev: ['who-depression'], cue: moment('second-look', { physiology: calm }) },
        {
          text: 'ওষুধ সবার লাগে না। ডাক্তার দিলে নিয়ম মেনে খাবেন, হঠাৎ বন্ধ করবেন না।',
          ev: ['who-depression', 'nhs-antidepressant-stop'],
          ...doctor,
          cue: leave('doctor'),
        },
        {
          id: 'lo-help-5b',
          text: 'মনোরোগ বিশেষজ্ঞ, মনোবিজ্ঞানী, বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন।',
          ev: ['nhs-low-mood', 'who-depression'],
          cue: { view: 'wide' },
        },
        {
          text: 'আমি ভাবতাম, কাজে মন নেই। বুঝিনি।',
          ev: [],
          voice: 'other',
          who: 'near',
          cue: { view: 'pair', stage: { poses: { hero: 'toLeft', near: 'offerRight', doctor: 'listen' } } },
        },
        {
          text: 'মরে যাওয়ার কথা মাথায় এলে আজই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'pair', overlay: 'alone', ease: 5 },
        },
        {
          text: 'সাহায্যের পাতায় ফোন নম্বর আছে। এখনই বিপদ মনে হলে ৯৯৯।',
          ev: ['bd-999', 'nhs-suicidal-thoughts'],
          cue: { view: 'door', overlay: 'emergency', stage: { glow: ['door'] } },
        },
      ],
    },
    {
      id: 'lo-close',
      title: 'পাঁচ মিনিট রোদ',
      beat: 'hope',
      lens: 'inside',
      setting: 'any',
      state: at('room', { ...sun, mood: 0.2, glow: [] }, { physiology: calm }),
      segments: [
        { text: 'আজ ইমরান বিছানা ছেড়ে পাঁচ মিনিট রোদে বসল।', ev: [] },
        {
          id: 'lo-close-1b',
          text: 'আলো চোখ দিয়ে ঢুকে ভেতরের ঘড়িকে জানায়, এখন দিন।',
          ev: ['nhlbi-sleep-cycle', 'statpearls-melatonin'],
          cue: moment('day-light'),
        },
        { text: 'সাইকেলের ধুলো মুছল। শুধু পেছনটা।', ev: [], cue: leave('sun', { ...sun, mood: 0.12 }, { ease: 6 }) },
        { text: 'তারপর একটা ফোন ধরল।', ev: [], cue: { view: 'lit', ease: 5, stage: { ...sun, mood: 0.08, poses: { sun: 'call' } } } },
        {
          text: 'জমিলার উঠানেও রং ফিরছে, একটু একটু করে।',
          ev: [],
          cue: {
            view: 'three',
            ease: 6,
            stage: { ...yard, away: [], mood: 0.12, poses: { hero: 'stir', near: 'toRight', by: 'standing' } },
          },
        },
        {
          text: 'সব ঠিক হয়ে যায়নি। কাল আবার ভারী লাগতে পারে।',
          ev: [],
          cue: {
            ...into('breathing', { ...lungs, ...all(HEART, 'solid') }, { ...yard, mood: 0.08, poses: { hero: 'awake' } }),
            highlight: [],
            ease: 6,
          },
        },
        {
          text: 'তবু চাকাটা আজ একটু ধীর। আপনি একা নন, সাহায্য আছে।',
          ev: ['who-depression'],
          cue: { ...back('cycle', { ...air, mood: 0.03, stretch: 0.12 }), ease: 6 },
        },
      ],
    },
  ],
  casting: {
    uthan: { hero: 'jamila', near: 'moyna', by: 'dadi' },
    raat: { hero: 'jamila' },
    tong: { hero: 'rafi', near: 'tanvir', beside: null },
    chamber: { hero: 'jamila', near: 'dadi' },
  },
  keyTerms: [
    {
      term: 'বিষণ্নতা',
      en: 'Depression',
      meaning: 'প্রায় রোজ, দিনের বেশির ভাগ সময় মন খারাপ থাকা বা আগ্রহ না পাওয়া। চলে দুই সপ্তাহ বা তার বেশি।',
      evidence: ['who-depression'],
    },
    {
      term: 'ছোট কাজ দিয়ে শুরু',
      en: 'Behavioural activation',
      meaning: 'মন ভালো হওয়ার অপেক্ষা না করে ছোট, সহজ কাজ দিয়ে একটু একটু করে ফেরা।',
      evidence: ['southwark-ba', 'who-mhgap-dep'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'মন খুব নেমে গেলে কীভাবে শুরু করা যায়?',
      options: ['সব কাজ এক দিনে সেরে', 'সহজ একটা ছোট কাজ দিয়ে', 'মন ভালো হওয়ার অপেক্ষায় থেকে'],
      answer: 1,
      explain: 'ছোট একটা কাজেও চাকার টান একটু কমে।',
      scene: 'lo-act',
      evidence: ['nhs-low-mood', 'southwark-ba'],
    },
    {
      id: 'q2',
      question: 'কোনটা হলে ডাক্তার দেখাবেন?',
      options: ['এক দিন মন খারাপ', 'দুই সপ্তাহ ধরে প্রায় রোজ মন খারাপ', 'সিনেমা দেখে কান্না'],
      answer: 1,
      explain: 'দুই সপ্তাহ বা তার বেশি প্রায় রোজ চললে ডাক্তার দেখান।',
      scene: 'lo-help',
      evidence: ['who-depression', 'nhs-low-mood'],
    },
  ],
  today: 1,
  summary: [
    { text: 'এটা অলসতা নয়, কারও দোষও নয়।', still: 'lo-onset-2' },
    { text: 'একটা ছোট কাজ দিয়ে শুরু করুন।', still: 'lo-act-2' },
    { text: 'উপদেশ নয়, পাশে বসা।', still: 'lo-beside-3' },
    { text: 'দুই সপ্তাহ চললে ডাক্তার দেখান।', still: 'lo-help-3' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'মরে যাওয়ার চিন্তার কথা একবার আসে, কোনো উপায় বলা বা দেখানো হয়নি। ঠিক পরেই সাহায্যের পাতার কথা আছে।',
    'এক-দুই দিনের মন খারাপকে রোগ বলা হয়নি।',
    'চাকার পাঁচটা কাগজ একটা উপমা, প্রমাণিত মডেল নয়। বিশেষজ্ঞ এই জায়গাটা আর ওষুধের লাইনটা আগে দেখবেন।',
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
    { version: '0.1.0', date: '2026-12-23', note: 'দুই ঘরের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' },
    {
      version: '0.2.1',
      date: '2026-12-23',
      note: 'ফাঁক পূরণের নতুন কথা যোগ: কোথায় যাবেন, অনেকের হয়, ছোটদের কেমন হয়। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।',
    },
    { version: '0.3.0', date: '2026-12-23', note: 'বদলের পরের স্বাভাবিক কষ্টের কথা যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
    {
      version: '0.4.0',
      date: '2026-12-24',
      note: 'তিন দৃশ্যে বাইরে আর ভেতর একসঙ্গে: শরীর, চিন্তা, শেষ। শেষের ফোনের দৃশ্য থেকে রেলিং সরানো। বিশেষজ্ঞ দেখেননি।',
    },
    {
      version: '0.5.0',
      date: '2026-12-25',
      note: 'আট ধাপের ক্রম, ভেতরে বেশি সময়, একটা চেনা উদাহরণ, সে কী চায়; মুখের ভাষায় কয়েকটা লাইন। বিশেষজ্ঞ দেখেননি।',
    },
  ],
};
