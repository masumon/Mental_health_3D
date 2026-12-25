// Authoring source: Nabila behind the glass. The pictures carry the story and the voice explains.
// Script outline: research topic T33. People and lines are composed examples, and the app says so.
import { back, brain, calm, inner, into, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const tithi = { voice: 'companion', who: 'near' };
const shiuli = { voice: 'other', who: 'friend' };
const seller = { voice: 'other', who: 'seller' };
const doctor = { voice: 'other', who: 'doctor' };
const uneasy = { heartRate: 88, breathRate: 17, breathDepth: 0.4, tension: 0.25 };
/** As it is behind the glass: colours thin, words far, everything a little off. */
const far = { stretch: 1, pale: 0.85, mood: 0.15 };
const clear = { stretch: 0, pale: 0, mood: 0 };

export default {
  schemaVersion: '1.1.0',
  id: 'unreality',
  version: '0.5.0',
  title: 'সব অবাস্তব লাগা',
  subtitle: 'নাবিলার কাচের দেয়াল',
  audience: 'যাঁর হঠাৎ চারপাশ বা নিজেকে অচেনা লাগে, আর যিনি তাঁর পাশে থাকেন',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'এখানে চারপাশ অচেনা লাগার দৃশ্য আছে, রংও ফিকে হয়ে আসে। অস্বস্তি লাগলে থামুন, বা পরে আসুন। নাবিলা বানানো চরিত্র।',
  objectives: ['এমন লাগলে ভেতরে কী হয়', 'মাটি, পানি আর মানুষ ধরে ফিরে আসা', 'কখন ডাক্তার দেখাবেন'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'un-onset',
      title: 'কাচের ওপাশে',
      beat: 'onset',
      lens: 'inside',
      setting: 'urban',
      state: start('campus', 'wide', { poses: { hero: 'sit' } }),
      segments: [
        { text: 'দুপুরের ক্যাম্পাস। কৃষ্ণচূড়ার নিচে আড্ডা।', ev: [], cue: { ease: 4 } },
        {
          text: 'নাবিলার সামনে পরীক্ষা। কয়েক রাত ঠিকমতো ঘুম হয়নি।',
          ev: ['sleep-dissociation-2015', 'cleveland-dpdr'],
          cue: { view: 'face', stage: { poses: { hero: 'tired' } } },
        },
        {
          text: 'হঠাৎ সব কথা দূরে সরে গেল। যেন কাচের ওপাশে।',
          ev: ['nhs-dissociative', 'cleveland-dpdr'],
          cue: { view: 'glass', physiology: uneasy, ease: 5, stage: { stretch: 1, pale: 0.45, mood: 0.1, poses: { hero: 'absent' } } },
        },
        { text: 'বন্ধুরা একই আছে। তবু অচেনা, রংগুলোও ফিকে।', ev: ['msd-dpdr', 'cleveland-dpdr'], cue: { view: 'eyes', stage: far } },
        { text: 'এটা কি স্বপ্ন?', ev: ['cleveland-dpdr', 'msd-dpdr'], ...inner, cue: { view: 'face', stage: { thoughts: ['স্বপ্ন?'] } } },
      ],
    },
    {
      id: 'un-self',
      title: 'নিজের হাত, তবু অচেনা',
      beat: 'body',
      lens: 'inside',
      setting: 'urban',
      state: start('campus', 'hand', { ...far, poses: { hero: 'strange' } }, { physiology: uneasy }),
      segments: [
        { text: 'হাতটা তারই। তবু মনে হয়, অন্য কারও।', ev: ['msd-dpdr', 'cleveland-dpdr'] },
        {
          text: 'হাত-পা হালকা। মাথার ভেতরটা ফাঁকা।',
          ev: ['msd-dpdr'],
          cue: moment('far-away', { stage: { ...far, poses: { hero: 'absent' } } }),
        },
        {
          text: 'যেন ওপর থেকে কেউ দেখছে। আর সেই কেউ সে নিজেই।',
          ev: ['nhs-dissociative', 'msd-dpdr'],
          cue: leave('above', { ...far, poses: { hero: 'absent' } }),
        },
        {
          text: 'আমার মাথা কি ঠিক আছে?',
          ev: ['hunter-2003', 'msd-dpdr'],
          ...inner,
          cue: { view: 'face', physiology: rising, ease: 5, stage: { mood: 0.3 } },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনার কখনো এমন লেগেছে?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'কথা দূর থেকে আসে',
            cue: { view: 'eyes', stage: { ...far } },
            reply: 'কান ঠিকই শুনছে। মন তখন একটু দূরে দাঁড়িয়ে।',
            evidence: ['cleveland-dpdr', 'msd-dpdr'],
          },
          {
            text: 'নিজের হাত অচেনা',
            cue: { view: 'hand', stage: { ...far, poses: { hero: 'strange' } } },
            reply: 'ভয় লাগে, তবু এটা চেনা একটা অনুভূতি। অনেকে ঠিক এই কথাটাই বলেন।',
            evidence: ['msd-dpdr', 'hunter-2004'],
          },
          {
            text: 'নিজেকে বাইরে থেকে দেখি',
            cue: { view: 'above', stage: { ...far } },
            reply: 'আপনি জায়গা ছেড়ে যাননি। আপনি এখানেই আছেন।',
            evidence: ['nhs-dissociative', 'msd-dpdr'],
          },
          {
            text: 'এমন কখনো লাগেনি',
            cue: { view: 'wide', stage: { ...clear, poses: { hero: 'absent' } } },
            reply: 'তাহলে আপনি পাশের মানুষটির জায়গা থেকে দেখুন। সেই দৃশ্য সামনেই।',
            evidence: ['mind-dissociation-friends'],
          },
        ],
      },
    },
    {
      id: 'un-know',
      title: 'যেটুকু সে জানে',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'urban',
      state: start('campus', 'pair', { ...far, poses: { hero: 'absent' } }, { physiology: uneasy }),
      segments: [
        { text: 'আমি জানি এটা সত্যি না। তবু এমন লাগছে।', ev: ['msd-dpdr', 'cleveland-dpdr'], ...inner },
        {
          text: 'এই জানাটুকু দামি। তার মন এখনো বাস্তব চেনে।',
          ev: ['msd-dpdr'],
          cue: moment('second-look', { stage: { stretch: 0.7, pale: 0.6 } }),
        },
        {
          text: 'অনেকের জীবনেই এমন মুহূর্ত আসে। সাধারণত অল্প পরে চলেও যায়।',
          ev: ['hunter-2004', 'msd-dpdr'],
          cue: leave('face', { stretch: 0.45, pale: 0.4 }),
        },
        {
          text: 'তবে কেউ যদি যা নেই তা শোনে বা দেখে, আর সেটাকেই সত্যি মানে, তাহলে ব্যাপারটা আলাদা।',
          ev: ['nhs-psychosis', 'msd-dpdr'],
          cue: { view: 'tree', stage: { stretch: 0, pale: 0.2 } },
        },
        { text: 'তারও চিকিৎসা আছে। দেরি না করে তাকে ডাক্তারের কাছে নিয়ে যান।', ev: ['nhs-psychosis'], cue: { view: 'wide' } },
      ],
    },
    {
      id: 'un-radio',
      title: 'মন আওয়াজ কমিয়ে দেয়',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'urban',
      state: start('campus', 'radio', { glow: ['radio'], poses: { hero: 'absent' } }, { physiology: rising }),
      segments: [
        { text: 'রেডিও খুব জোরে বাজলে কী করেন?', ev: [] },
        { text: 'আওয়াজ কমিয়ে দেন।', ev: [], cue: { stage: { stretch: 1, pale: 0.6 } } },
        {
          id: 'un-radio-2b',
          text: 'চাপ বেশি হলে মস্তিষ্ক আগে বিপদের সংকেত দেয়।',
          ev: sourcesOf('alarm-brain'),
          cue: moment('alarm-brain', { stage: { glow: [] } }),
        },
        { id: 'un-radio-2c', text: 'রক্তে অ্যাড্রিনালিন মেশে। বুক জোরে চলে।', ev: sourcesOf('adrenaline'), cue: moment('adrenaline') },
        {
          text: 'খুব চাপে মনও হয়তো তা-ই করে। ভয় কমাতে গিয়ে সব অনুভূতির আওয়াজ কমিয়ে দেয়।',
          ev: ['medford-2016', 'nhs-dissociative'],
          cue: leave('glass', { glow: [], stretch: 1, pale: 0.6 }, { body: 'alert' }),
        },
        {
          text: 'যাঁদের এমন অনেক দিন ধরে চলে, তাঁদের শরীরের অনুভূতি টের পাওয়ার জায়গাটা কম সাড়া দেয়।',
          ev: ['medford-2016', 'khalsa-2018'],
          cue: { ...into('brain', { ...brain, insula: 'solid' }), cut: 1, highlight: ['insula'], labels: ['insula'] },
        },
        {
          text: 'সামনের একটা অংশ বেশি সাড়া দেয়, যেন রাশ টেনে ধরে।',
          ev: ['medford-2016'],
          cue: { view: 'head', cut: 0, highlight: ['prefrontal'], labels: ['prefrontal'] },
        },
        {
          text: 'গবেষণাগুলো ছোট। পুরোটা এখনো জানা যায়নি।',
          ev: ['medford-2016'],
          cue: { ...back('radio', { glow: ['radio'], stretch: 0.5, pale: 0.3 }), labels: [] },
        },
      ],
      note: 'রেডিও একটা উপমা। মস্তিষ্কের একটা মাত্র জায়গা থেকে এই অনুভূতি আসে না।',
    },
    {
      id: 'un-outside',
      title: 'বন্ধুরা যা দেখল',
      beat: 'companion',
      lens: 'outside',
      setting: 'urban',
      state: start('campus', 'group', { poses: { hero: 'absent' } }, { physiology: uneasy }),
      segments: [
        { text: 'নাবিলা? শুনছিস?', ev: [], ...tithi },
        {
          text: 'চোখ এক জায়গায় আটকে। ডাকলে সাড়া আসে দেরিতে।',
          ev: ['mind-dissociation-friends', 'nhs-dissociative'],
          cue: { view: 'face' },
        },
        { text: 'ও কি রাগ করেছে?', ev: [], ...shiuli, cue: { view: 'eyes' } },
        {
          text: 'রাগ নয়। কাচটা শুধু সে একাই দেখছে।',
          ev: ['cleveland-dpdr', 'nhs-dissociative'],
          cue: { view: 'pair', stage: { stretch: 0.8 } },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'আপনি তিথির জায়গায় হলে কী বলতেন?',
        options: [
          {
            text: 'নাটক করিস না তো!',
            fits: false,
            cue: { view: 'pair', stage: { ...far } },
            reply: 'কাচটা আরও মোটা হয়। সে আর কাউকে বলবে না।',
            evidence: ['mind-dissociation-friends', 'nhs-helping-others'],
          },
          {
            text: 'আমি তোর পাশেই আছি।',
            fits: true,
            cue: { view: 'pair', stage: { stretch: 0.3, pale: 0.2, mood: 0, poses: { hero: 'toLeft', near: 'toRight' } } },
            reply: 'শান্ত গলা, চেনা মানুষ। ফেরার পথ এখান থেকেই শুরু।',
            evidence: ['mind-dissociation-friends', 'mindwell-helper'],
          },
          {
            text: 'হাতে এটা ধরে দেখ তো।',
            fits: true,
            cue: {
              view: 'pair',
              stage: { stretch: 0.3, pale: 0.2, mood: 0, glow: ['water'], poses: { hero: 'hold', near: 'offerRight' } },
            },
            reply: 'ঠান্ডা একটা বোতলও মাটিতে ফিরতে সাহায্য করে।',
            evidence: ['mind-dissociation-friends', 'mind-dissociation-self'],
          },
          {
            text: 'কী হয়েছে, তাড়াতাড়ি বল!',
            fits: false,
            cue: { view: 'pair', stage: { ...far } },
            reply: 'তাড়া দিলে চাপ বাড়ে। কথা পরে হবে, আগে পাশে থাকা।',
            evidence: ['mindwell-helper', 'nhs-helping-others'],
          },
        ],
      },
    },
    {
      id: 'un-belief',
      title: 'কিছু ভর করেনি তো?',
      beat: 'belief',
      lens: 'outside',
      setting: 'urban',
      state: start('campus', 'seller', { poses: { hero: 'absent' } }),
      segments: [
        { text: 'মা রে, ওর ওপর কিছু ভর করেনি তো?', ev: [], ...seller },
        { text: 'চাচা মায়া থেকেই বলছেন। চোখ দুটো দেখলে ভয় লাগারই কথা।', ev: [], cue: { view: 'group' } },
        {
          id: 'un-belief-2b',
          text: 'বোঝানো কঠিন। লোকে মাথা খারাপ ভাববে, এই ভয়ও থাকে। তাই না হেসে শুনুন।',
          ev: ['patientinfo-dpdr'],
          cue: { view: 'near' },
        },
        {
          text: 'তবে এর চেনা কারণ আছে। রাত জাগা, প্রচণ্ড চাপ, ভয়, পুরোনো কোনো আঘাত।',
          ev: ['cleveland-dpdr', 'msd-dpdr', 'sleep-dissociation-2015'],
          cue: moment('low-energy'),
        },
        {
          text: 'দোয়া মনকে শান্ত করলে পড়ুন। সঙ্গে ঘুম, আর বারবার হলে ডাক্তারও লাগবে।',
          ev: ['nhs-dissociative', 'sleep-dissociation-2015'],
          cue: leave('pair', { poses: { near: 'toRight', hero: 'toLeft' } }),
        },
      ],
    },
    {
      id: 'un-ground',
      title: 'মাটিতে ফেরা',
      beat: 'steps',
      lens: 'inside',
      setting: 'urban',
      state: start('campus', 'pair', { ...far, poses: { hero: 'absent', near: 'toRight' } }, { physiology: rising }),
      segments: [
        {
          text: 'আমি পাশেই আছি। পা দুটো মাটিতে রাখ।',
          ev: ['mind-dissociation-friends', 'mind-dissociation-self'],
          ...tithi,
          cue: { view: 'feet', stage: { glow: ['feet'], poses: { hero: 'ground' }, stretch: 0.8, pale: 0.7 } },
        },
        null,
        {
          text: 'হালকা করে শ্বাস নিন। আস্তে ছাড়ুন।',
          ev: ['nhs-breathing', 'cleveland-dpdr'],
          cue: {
            view: 'glass',
            physiology: { ...calm, breathRate: 8 },
            ease: 8,
            stage: { glow: [], poses: { hero: 'belly' }, stretch: 0.7 },
          },
        },
        {
          text: 'এবার চারপাশের জিনিস একটা একটা করে ছুঁয়ে দেখুন।',
          ev: ['mind-dissociation-self', 'nhsinform-grounding'],
          cue: { view: 'things', stage: { poses: { hero: 'around' } } },
        },
      ],
      interaction: {
        type: 'touch',
        prompt: 'ছবির জিনিসগুলো স্পর্শ করুন। রং ফিরবে।',
        note: 'যেটা ভালো লাগে, সেটাই রাখুন।',
        done: 'রং ফিরেছে। আপনার চারপাশেও এমন পাঁচটা জিনিস আছে।',
        cue: { view: 'touch', stage: { poses: { hero: 'around', near: 'toRight' } } },
        from: { pale: 0.85, stretch: 0.8, mood: 0.12 },
        spots: [
          {
            mark: 'feet',
            name: 'মাটি',
            reply: 'মাটি। শক্ত, নড়ে না।',
            evidence: ['mind-dissociation-self', 'nhsinform-grounding'],
            cue: { view: 'touch', stage: { poses: { hero: 'ground' } } },
          },
          {
            mark: 'water',
            name: 'ঠান্ডা পানি',
            reply: 'ঠান্ডা বোতল। হাতের তালুতে টের পাওয়া যায়।',
            evidence: ['mind-dissociation-self'],
            cue: { view: 'touch', stage: { poses: { hero: 'around' } } },
          },
          {
            mark: 'brick',
            name: 'ইট',
            reply: 'খসখসে ইট। আঙুলের নিচে দাগগুলো গোনা যায়।',
            evidence: ['mind-dissociation-self'],
            cue: { view: 'touch', stage: { poses: { hero: 'ground' } } },
          },
          {
            mark: 'flower',
            name: 'কৃষ্ণচূড়া',
            reply: 'কৃষ্ণচূড়া। কী রং? লাল।',
            evidence: ['nhsinform-grounding', 'mind-dissociation-self'],
            cue: { view: 'touch', stage: { poses: { hero: 'around' } } },
          },
          {
            mark: 'friend',
            name: 'তিথির হাত',
            reply: 'চেনা মানুষের হাত। আপনি ধরতে চাইলে তবেই।',
            evidence: ['mind-dissociation-friends', 'mindwell-helper'],
            cue: { view: 'touch', stage: { poses: { hero: 'toLeft', near: 'offerRight' } } },
          },
        ],
      },
    },
    {
      id: 'un-worse',
      title: 'যাতে কাচ মোটা হয়',
      beat: 'urge',
      lens: 'inside',
      setting: 'urban',
      state: start('campus', 'hand', { stretch: 0.5, pale: 0.4, poses: { hero: 'strange' } }, { physiology: uneasy }),
      segments: [
        { text: 'এখনো কি অচেনা লাগছে? এখন?', ev: ['hunter-2003'], ...inner, cue: { stage: { stretch: 0.75, pale: 0.6 } } },
        {
          text: 'বারবার নিজেকে পরখ করলে ভয় বাড়তে পারে, অনুভূতিটাও থেকে যেতে পারে।',
          ev: ['hunter-2003'],
          cue: moment('fear-loop', { stage: { stretch: 1, pale: 0.8, mood: 0.25 } }),
        },
        {
          text: 'তার চেয়ে হাতের কাছের কিছু ছুঁয়ে দেখুন।',
          ev: ['mind-dissociation-self', 'hunter-2003'],
          cue: leave('things', { stretch: 0.4, pale: 0.35, mood: 0, poses: { hero: 'hold' } }),
        },
        {
          text: 'গাঁজা বা অন্য নেশা থেকেও এমন লাগা শুরু হতে পারে।',
          ev: ['cleveland-dpdr', 'msd-dpdr'],
          cue: { view: 'wide', stage: { poses: { hero: 'absent' } } },
        },
        {
          text: 'একা ঘরে আটকে থাকবেন না। একজনকে বলুন।',
          ev: ['mind-dissociation-self', 'mind-dissociation-friends'],
          cue: { view: 'pair', stage: { stretch: 0.15, pale: 0.1, poses: { hero: 'tellLeft', near: 'toRight' } } },
        },
      ],
    },
    {
      id: 'un-help',
      title: 'ডাক্তারের ঘরে',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide'),
      segments: [
        null,
        {
          text: 'কত দিন ধরে হচ্ছে? ঘুম কেমন? শরীরের কারণ আছে কি না, আগে দেখি।',
          ev: ['msd-dpdr', 'cleveland-dpdr'],
          ...doctor,
          cue: { view: 'talk' },
        },
        { text: 'কথা বলে এর চিকিৎসা হয়। অনেকেই ভালো হয়েছেন।', ev: ['nhs-dissociative', 'msd-dpdr'], ...doctor, cue: { view: 'doctor' } },
        {
          id: 'un-help-3b',
          text: 'কিশোরদেরও হয়। ওরা বলে, আমি যেন কাচের ওপারে। বাইরে থেকে শুধু অন্যমনস্ক দেখায়।',
          ev: ['childline-unreal', 'childmind-dissociation'],
          cue: { view: 'face' },
        },
        {
          text: 'বারবার হলে, অনেকক্ষণ থাকলে, বা পড়া, কাজ, মেলামেশা কঠিন হলে দেরি নয়।',
          ev: ['nhs-dissociative', 'cleveland-dpdr'],
          cue: { view: 'pair', stage: { poses: { hero: 'tired', near: 'offerRight' } } },
        },
        {
          id: 'un-help-4b',
          text: 'কারও কারও এটা অনেক দিন থেকে যায়। তাই একা চেপে রাখবেন না।',
          ev: ['patientinfo-dpdr'],
          cue: { view: 'talk' },
        },
        {
          text: 'পেছনে প্যানিক, পুরোনো আঘাত বা শরীরের অসুখ থাকতে পারে। তাই ফেলে রাখবেন না।',
          ev: ['hunter-2004', 'cleveland-dpdr', 'msd-dpdr'],
          cue: moment('heart-race'),
        },
        {
          id: 'un-help-5b',
          text: 'মনোরোগ বিশেষজ্ঞ, মনোবিজ্ঞানী, বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন।',
          ev: ['nhs-dissociative'],
          cue: leave('wide', { poses: { hero: 'hear' } }),
        },
        {
          text: 'হঠাৎ কথা জড়ানো, শরীরের এক পাশ অবশ, বা প্রথমবার খিঁচুনি হলে এখনই ৯৯৯।',
          ev: ['nhs-stroke', 'nhs-seizure', 'bd-999'],
          cue: { view: 'door', overlay: 'emergency', stage: { glow: ['door'] } },
        },
      ],
    },
    {
      id: 'un-close',
      title: 'লালটা আবার লাল',
      beat: 'hope',
      lens: 'inside',
      setting: 'urban',
      state: start('campus', 'tree', { poses: { hero: 'around', near: 'toRight' }, pale: 0.35, stretch: 0.1 }),
      segments: [
        { text: 'লালটা আবার লাল।', ev: ['msd-dpdr'], cue: { stage: { pale: 0, stretch: 0 } } },
        { text: 'চল, আজ আগে ঘুমাবি।', ev: ['sleep-dissociation-2015'], ...tithi, cue: { view: 'near' } },
        { text: 'এমন আবার লাগতেও পারে। এবার সে চেনে।', ev: ['msd-dpdr'], cue: { view: 'pair', stage: { poses: { hero: 'toLeft' } } } },
        { text: 'মাটি আছে। মানুষ আছে।', ev: [], cue: { view: 'wide' } },
      ],
    },
  ],
  casting: { chamber: { hero: 'nabila', near: 'tithi' } },
  keyTerms: [
    {
      term: 'চারপাশ অবাস্তব লাগা',
      en: 'Derealization',
      meaning: 'চেনা মানুষ আর জায়গা অচেনা, দূরের বা স্বপ্নের মতো লাগা।',
      evidence: ['nhs-dissociative', 'msd-dpdr'],
    },
    {
      term: 'নিজেকে অচেনা লাগা',
      en: 'Depersonalization',
      meaning: 'নিজের শরীর বা মন থেকে সরে গিয়ে বাইরে থেকে দেখার মতো লাগা।',
      evidence: ['nhs-dissociative', 'msd-dpdr'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'সব অচেনা লাগলে আগে কী?',
      options: ['বারবার নিজেকে পরখ করা', 'পা মাটিতে রেখে আশপাশের কিছু ছোঁয়া', 'একা ঘরে চলে যাওয়া'],
      answer: 1,
      explain: 'ছোঁয়া, দেখা আর ধীর শ্বাস এই মুহূর্তে ফিরতে সাহায্য করে।',
      scene: 'un-ground',
      evidence: ['mind-dissociation-self', 'nhsinform-grounding'],
    },
    {
      id: 'q2',
      question: 'নাবিলা জানে, এটা সত্যি নয়। এতে কী বোঝা যায়?',
      options: ['তার মন এখনো বাস্তব চেনে', 'সে অভিনয় করছে', 'কিছু ভর করেছে'],
      answer: 0,
      explain: 'এই জানাটুকু ডাক্তারও খেয়াল করেন।',
      scene: 'un-know',
      evidence: ['msd-dpdr'],
    },
  ],
  today: 1,
  summary: [
    { text: 'অচেনা লাগে, তবু আপনি এখানেই আছেন।', still: 'un-onset-3' },
    { text: 'পা মাটিতে। কিছু একটা ছুঁয়ে দেখুন।', still: 'un-ground-2' },
    { text: 'পাশে বসুন, শান্ত গলায় ডাকুন।', still: 'un-ground-1' },
    { text: 'বারবার হলে ডাক্তার দেখান।', still: 'un-help-3' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'রেডিও ও কাচ উপমা, আর সেটা পর্দায় লেখা থাকে। মস্তিষ্কের তথ্য ছোট গবেষণা থেকে, সে কথাও বলা হয়।',
    'যা নেই তা সত্যি বলে বিশ্বাস করার সঙ্গে পার্থক্যটা এক বাক্যে বলা হয়েছে। বিশেষজ্ঞ এই বাক্য আগে দেখবেন।',
    'রং ফিকে হওয়ার দৃশ্যে কারও অস্বস্তি বাড়তে পারে। তাই শুরুতেই বলা আছে, আর থামানোর পথ সব সময় খোলা।',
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
    { version: '0.2.0', date: '2026-12-23', note: 'চাপে মস্তিষ্কের সংকেত আর অ্যাড্রিনালিন এখন শরীরের ভেতরে দেখা যায়। কোনো বিশেষজ্ঞ দেখেননি।' },
    { version: '0.1.0', date: '2026-12-23', note: 'নাবিলার গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' },
    {
      version: '0.2.1',
      date: '2026-12-23',
      note: 'ফাঁক পূরণের নতুন কথা যোগ: কোথায় যাবেন, অনেকের হয়, ছোটদের কেমন হয়। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।',
    },
    { version: '0.3.0', date: '2026-12-23', note: 'কিশোর বয়সে কেমন হয়, তা যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
    { version: '0.4.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: un-belief-2b, un-help-4b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
    {
      version: '0.5.0',
      date: '2026-12-24',
      note: 'দূরে সরে যাওয়ার অনুভূতি, ভয়ের চক্র আর শক্তি কমা ভেতর থেকে দেখা যায়, তারপর আবার মুখে ফেরা। কোনো বিশেষজ্ঞ দেখেননি।',
    },
  ],
};
