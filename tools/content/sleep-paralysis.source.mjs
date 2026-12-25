// Authoring source: Sohel at dawn, awake in a body that still sleeps. The pictures carry the story and the voice explains.
// Script outline: research topic T03. People and lines are composed examples, and the app says so.
import { back, brain, calm, high, inner, into, lungs, outside, person, rising, start } from './shared.mjs';
import { leave, moment } from './body.mjs';

const moyna = { voice: 'companion', who: 'near' };
const dadi = { voice: 'other', who: 'by' };
const doctor = { voice: 'other', who: 'doctor' };
const alone = { away: ['near', 'by'] };
/** Awake, and held still: fear fills the room. */
const held = { ...alone, stretch: 1, mood: 0.35, poses: { hero: 'frozen' } };
const asleep = { heartRate: 60, breathRate: 11, breathDepth: 0.45, tension: 0 };

export default {
  schemaVersion: '1.1.0',
  id: 'sleep-paralysis',
  version: '0.3.0',
  title: 'ঘুম ও বোবায় ধরা',
  subtitle: 'সোহেলের ভোর',
  audience: 'যাঁর ঘুম ভাঙে কিন্তু শরীর নড়ে না, আর যিনি তাঁর পাশে ঘুমান',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'এখানে নড়তে না পারার আর ঘরে ছায়া দেখার দৃশ্য আছে। ভয় লাগলে থামুন, বা দিনের আলোয় দেখুন। সোহেল বানানো চরিত্র।',
  objectives: ['বোবায় ধরলে ভেতরে কী হয়', 'তখন কী করবেন, পাশের মানুষ কী করবেন', 'কখন ডাক্তার দেখাবেন'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'sl-onset',
      title: 'চোখ খুলল, শরীর নয়',
      beat: 'onset',
      lens: 'inside',
      setting: 'urban',
      state: start('ghor', 'wide', { ...alone, poses: { hero: 'asleep' } }, { physiology: asleep }),
      segments: [
        { text: 'ভোর। রাতের শিফট শেষে সোহেল ঘুমিয়ে।', ev: [], cue: { ease: 4 } },
        {
          text: 'চোখ খুলে গেল। শরীর জাগল না।',
          ev: ['nhs-sleep-paralysis', 'cleveland-sleep-paralysis'],
          cue: { view: 'face', physiology: rising, ease: 5, stage: { poses: { hero: 'frozen' } } },
        },
        {
          text: 'হাত তুলতে চায়। একটা আঙুলও নড়ে না।',
          ev: ['nhs-sleep-paralysis', 'cleveland-sleep-paralysis'],
          cue: { view: 'chest', stage: { glow: ['finger'], mood: 0.2 } },
        },
        {
          text: 'চিৎকার করছি। কেউ শোনে না কেন?',
          ev: ['nhs-sleep-paralysis'],
          ...inner,
          cue: { view: 'cheek', physiology: high, ease: 5, stage: { glow: [], mood: 0.35, thoughts: ['কেউ শোনে না?'] } },
        },
      ],
    },
    {
      id: 'sl-weight',
      title: 'বুকে ভার, কোণে ছায়া',
      beat: 'body',
      lens: 'inside',
      setting: 'urban',
      state: start('ghor', 'chest', { ...held, stretch: 0.3, glow: ['weight'] }, { physiology: high }),
      segments: [
        { text: 'বুকের ওপর ভারী কিছু চেপে বসেছে।', ev: ['nhs-sleep-paralysis', 'cleveland-sleep-paralysis'] },
        {
          text: 'ঘরের কোণে একটা ছায়া।',
          ev: ['nhs-sleep-paralysis', 'cleveland-sleep-paralysis'],
          cue: { view: 'corner', stage: { stretch: 1, glow: [] } },
        },
        { text: 'কে ওখানে?', ev: ['nhs-sleep-paralysis'], ...inner, cue: { view: 'face', stage: { thoughts: ['কে ওখানে?'] } } },
        {
          text: 'দম আটকে আসছে মনে হয়। তবু দেখুন, শ্বাস চলছে।',
          ev: ['cleveland-sleep-paralysis', 'olunu-2018'],
          cue: {
            ...into('breathing', lungs),
            physiology: { ...rising, breathRate: 14 },
            ease: 5,
            highlight: ['diaphragm'],
            labels: ['diaphragm'],
          },
        },
        {
          text: 'ঘুমে বুকের কিছু পেশি ঢিলা থাকে। হয়তো সে জন্যই ভারী লাগে।',
          ev: ['olunu-2018'],
          cue: { ...back('chest', { ...held, glow: ['weight'] }), labels: [] },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনার কখনো এমন হয়েছে?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'জেগেও নড়তে পারিনি',
            cue: { view: 'finger', stage: { ...held, glow: ['finger'] } },
            reply: 'শরীর তখনো ঘুমে ছিল। সাধারণত কয়েক মিনিটেই ছাড়ে।',
            evidence: ['nhs-sleep-paralysis', 'cleveland-sleep-paralysis'],
          },
          {
            text: 'বুকে চাপ লেগেছে',
            cue: { view: 'chest', stage: { ...held, glow: ['weight'] } },
            reply: 'অনেকে ঠিক এটাই বলেন। শ্বাস কিন্তু চলতে থাকে।',
            evidence: ['cleveland-sleep-paralysis', 'olunu-2018'],
          },
          {
            text: 'মনে হয়েছে ঘরে কেউ আছে',
            cue: { view: 'corner', stage: { ...held } },
            reply: 'এটাও এর চেনা অংশ। পুরো জাগলে মিলিয়ে যায়। জাগার পরও কাউকে দেখলে ডাক্তারকে বলুন।',
            evidence: ['nhs-sleep-paralysis', 'cleveland-sleep-paralysis'],
          },
          {
            text: 'কখনো হয়নি',
            cue: { view: 'wide', stage: { ...alone, stretch: 0, mood: 0, poses: { hero: 'asleep' } } },
            reply: 'তাহলে ময়নার জায়গা থেকে দেখুন। সেই দৃশ্য সামনেই।',
            evidence: ['cleveland-sleep-paralysis'],
          },
        ],
      },
    },
    {
      id: 'sl-switch',
      title: 'দুটো সুইচ',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'urban',
      state: start('ghor', 'switches', { ...alone, poses: { hero: 'asleep' } }, { physiology: asleep }),
      segments: [
        { text: 'ভাবুন দুটো সুইচ। একটা জাগার, একটা নড়ার। স্বপ্নের ঘুমে দুটোই নেভানো।', ev: [] },
        {
          text: 'স্বপ্নের সময় মস্তিষ্ক হাত-পা ঢিলা করে রাখে, যাতে স্বপ্ন দেখে আমরা উঠে না দৌড়াই।',
          ev: ['cleveland-sleep-paralysis', 'sharon-2024'],
          cue: { ...into('person', { ...person, brainstem: 'solid' }, alone), highlight: ['brainstem'], labels: ['brainstem'] },
        },
        {
          text: 'আজ জাগার সুইচ আগে জ্বলেছে। নড়ার সুইচ এখনো বন্ধ।',
          ev: ['nhs-sleep-paralysis', 'cleveland-sleep-paralysis'],
          cue: { ...back('panel', { ...held, stretch: 0.5, glow: ['mind'] }), physiology: rising, labels: [] },
        },
        {
          text: 'ভয়ের পথগুলো তখন সজাগ। কিছু গবেষকের ধারণা, ছায়াটা এভাবেই তৈরি হয়।',
          ev: ['olunu-2018'],
          cue: { ...into('brain', { ...brain, amygdala: 'solid' }, alone), cut: 1, highlight: ['amygdala'], labels: ['amygdala'] },
        },
        {
          text: 'ছায়াটা চোখে দেখা যায়। ঘরে কিন্তু কেউ নেই।',
          ev: ['nhs-sleep-paralysis', 'olunu-2018'],
          cue: { ...back('corner', { ...held }), labels: [] },
        },
        {
          text: 'একটু পর নড়ার সুইচও জ্বলে। ছায়া মিলিয়ে যায়।',
          ev: ['nhs-sleep-paralysis', 'cleveland-sleep-paralysis'],
          cue: {
            view: 'panel',
            physiology: calm,
            ease: 6,
            stage: { glow: ['mind', 'body'], stretch: 0, mood: 0, poses: { hero: 'rested' } },
          },
        },
      ],
      note: 'সুইচ দুটো একটা উপমা। ঠিক কেন এমন হয়, তা এখনো পুরো জানা নেই।',
    },
    {
      id: 'sl-outside',
      title: 'ময়না যা দেখল',
      beat: 'companion',
      lens: 'outside',
      setting: 'urban',
      state: start('ghor', 'pair', { away: ['by'], poses: { hero: 'frozen' } }, { physiology: rising }),
      segments: [
        { text: 'ময়না দেখে, সোহেল চুপচাপ শুয়ে। শুধু চোখ দুটো নড়ছে।', ev: ['cleveland-sleep-paralysis', 'olunu-2018'] },
        null,
        { text: 'এই, শুনছ? আমি ময়না।', ev: [], ...moyna, cue: { view: 'near' } },
        {
          text: 'আস্তে ডাকা, কাঁধে একটা হাত। অনেক সময় এতেই ঘোর কেটে যায়।',
          ev: ['cleveland-sleep-paralysis'],
          cue: { view: 'pair', physiology: calm, ease: 6, stage: { glow: ['shoulder'], poses: { hero: 'rested', near: 'offerRight' } } },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'আপনি ময়নার জায়গায় হলে কী করতেন?',
        options: [
          {
            text: 'আস্তে ডেকে কাঁধে হাত রাখি',
            fits: true,
            cue: {
              view: 'pair',
              stage: { away: ['by'], stretch: 0, mood: 0, glow: ['shoulder'], poses: { hero: 'rested', near: 'offerRight' } },
            },
            reply: 'ছোঁয়া আর চেনা গলা। অনেক সময় এতেই শরীর জেগে ওঠে।',
            evidence: ['cleveland-sleep-paralysis'],
          },
          {
            text: 'ভান কোরো না তো!',
            fits: false,
            cue: { view: 'cheek', stage: { ...held, away: ['by'] } },
            reply: 'ভান নয়। সে সত্যিই নড়তে পারছে না।',
            evidence: ['nhs-sleep-paralysis', 'cleveland-sleep-paralysis'],
          },
          {
            text: 'বলি, শ্বাস চলছে, কেটে যাবে',
            fits: true,
            cue: { view: 'pair', stage: { away: ['by'], stretch: 0, mood: 0, poses: { hero: 'rested', near: 'offerRight' } } },
            reply: 'সে সব শুনছে। শান্ত কথা ভয় কমায়।',
            evidence: ['olunu-2018', 'mindwell-helper'],
          },
          {
            text: 'ভয়ে চিৎকার করি',
            fits: false,
            cue: { view: 'near', stage: { ...held, away: ['by'] } },
            reply: 'ভয় পাওয়া স্বাভাবিক। আগে নিজে একটা ধীর শ্বাস নিন, তারপর আস্তে ডাকুন।',
            evidence: ['mindwell-helper', 'cleveland-sleep-paralysis'],
          },
        ],
      },
    },
    {
      id: 'sl-belief',
      title: 'বোবায় ধরছে রে',
      beat: 'belief',
      lens: 'outside',
      setting: 'urban',
      state: start('ghor', 'three', { poses: { hero: 'rested' } }),
      segments: [
        { text: 'বোবায় ধরছে রে।', ev: [], ...dadi, cue: { view: 'by' } },
        { text: 'আমাদের অনেক পরিবারে এই নামই চলে। অন্য দেশেও এর নানা গল্প আছে।', ev: ['olunu-2018'], cue: { view: 'wide' } },
        {
          text: 'চিকিৎসকেরা বলেন ঘুমের পক্ষাঘাত। নাম শুনে ভয় পাবেন না, এটা স্ট্রোক নয়।',
          ev: ['nhs-sleep-paralysis', 'nhs-stroke'],
          cue: { view: 'face', stage: { away: ['near', 'by'] } },
        },
        {
          text: 'খুব ভয় লাগে। তবে সাধারণত এতে ক্ষতি হয় না।',
          ev: ['nhs-sleep-paralysis', 'olunu-2018'],
          cue: { view: 'pair', stage: { away: ['by'], poses: { near: 'offerRight' } } },
        },
        {
          text: 'দোয়ায় মন শান্ত হলে পড়ুন। সঙ্গে ঘুমটাও ঠিক করা চাই।',
          ev: ['nhs-sleep-paralysis', 'olunu-2018'],
          cue: { view: 'near', stage: { away: [], poses: { near: 'sit' } } },
        },
      ],
    },
    {
      id: 'sl-why',
      title: 'আমারই কেন?',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'urban',
      state: start('bela', 'three', { poses: { hero: 'tired', by: 'sit' }, stretch: 0.6 }),
      segments: [
        { id: 'sl-why-0a', text: 'সারা দিন ঝিমাস। রাত জেগে মোবাইল দেখিস, না?', ev: [], ...dadi },
        { id: 'sl-why-0b', text: 'মোবাইল নয়। ভয়ে ঘুমটাই ভেঙে গিয়েছিল। কথাটা সে বলতে পারে না।', ev: [], cue: { view: 'face' } },
        { text: 'আমারই কেন হয়?', ev: [], ...inner, cue: { view: 'face', stage: { poses: { hero: 'tired' } } } },
        {
          text: 'শুধু আপনার নয়। জীবনে একবার হলেও অনেকের হয়।',
          ev: ['cleveland-sleep-paralysis', 'olunu-2018'],
          cue: { view: 'room', stage: { poses: { hero: 'toLeft' } } },
        },
        {
          text: 'রাতের শিফট, কম ঘুম, একেক দিন একেক সময়ে শোয়া। এতে বেশি হয়।',
          ev: ['nhs-sleep-paralysis', 'cleveland-sleep-paralysis', 'denis-2018'],
          cue: moment('day-light', { stage: { poses: { hero: 'toLeft' } } }),
        },
        {
          text: 'দুশ্চিন্তা, প্যানিক বা পুরোনো আঘাতের সঙ্গেও এর যোগ আছে।',
          ev: ['nhs-sleep-paralysis', 'denis-2018'],
          cue: leave('face', { glow: [], poses: { hero: 'tired' } }),
        },
      ],
    },
    {
      id: 'sl-room',
      title: 'ঘরটাকে রাত বানানো',
      beat: 'steps',
      lens: 'inside',
      setting: 'urban',
      state: start('bela', 'room', { stretch: 0.8, poses: { hero: 'toLeft' } }),
      segments: [
        { text: 'কাজ রাতে, ঘুম দিনে। ঘরটাকেই তাই রাত বানাতে হবে।', ev: ['hse-shift'] },
        { text: 'চলো, ঘরটা গুছিয়ে দিই।', ev: [], ...moyna, cue: { view: 'near', stage: { poses: { near: 'toRight', hero: 'toLeft' } } } },
        {
          text: 'রোজ মোটামুটি একই সময়ে শোয়া। ঘুমের জন্য বড়দের সাত থেকে নয় ঘণ্টা, কিশোরদের আট থেকে দশ।',
          ev: ['nhs-sleep-paralysis', 'hse-shift', 'cdc-sleep'],
          cue: { view: 'table', stage: { glow: ['clock'] } },
        },
      ],
      interaction: {
        type: 'touch',
        prompt: 'ঘরের জিনিসগুলো স্পর্শ করুন। ঘরটা ঘুমের জন্য তৈরি হবে।',
        note: 'সব একসঙ্গে না পারলে একটা দিয়ে শুরু করুন।',
        done: 'ঘর তৈরি। এবার শরীরের পালা।',
        cue: { view: 'touch', stage: { away: ['by'], poses: { hero: 'toLeft', near: 'toRight' } } },
        from: { stretch: 0.9 },
        spots: [
          {
            mark: 'window',
            name: 'জানালা',
            reply: 'মোটা পর্দা টানা। দিনের আলো কমল।',
            evidence: ['hse-shift', 'nhs-insomnia'],
            cue: { view: 'touch' },
          },
          {
            mark: 'phone',
            name: 'ফোন',
            reply: 'ফোন উল্টে রাখা। শোয়ার ঠিক আগে আর নয়।',
            evidence: ['nhs-insomnia', 'hse-shift'],
            cue: { view: 'touch' },
          },
          {
            mark: 'tea',
            name: 'চা',
            reply: 'শোয়ার আগের ছয় ঘণ্টা চা, কফি, সিগারেট বাদ।',
            evidence: ['nhs-insomnia', 'nhs-sleep-paralysis'],
            cue: { view: 'touch' },
          },
          { mark: 'fan', name: 'ফ্যান', reply: 'ফ্যান চলছে। বেশি গরমেও ঘুম ভাঙে।', evidence: ['nhs-insomnia'], cue: { view: 'touch' } },
        ],
      },
    },
    {
      id: 'sl-worse',
      title: 'যা করলে বাড়ে',
      beat: 'urge',
      lens: 'inside',
      setting: 'urban',
      state: start('bela', 'face', { stretch: 0.6, mood: 0.2, poses: { hero: 'tired' } }, { physiology: rising }),
      segments: [
        { text: 'আর ঘুমাব না। আবার যদি ধরে?', ev: ['nhs-sleep-paralysis'], ...inner, cue: { stage: { thoughts: ['আবার যদি ধরে?'] } } },
        {
          text: 'জেগে থাকলে ঘুম আরও কমে। তাতে এটা আবার হওয়ার সুযোগ বাড়ে।',
          ev: ['cleveland-sleep-paralysis', 'denis-2018'],
          cue: moment('wide-awake', { stage: { stretch: 1 } }),
        },
        {
          text: 'মারধর নয়, ধোঁয়া দেওয়া নয়। এতে শুধু কষ্ট বাড়ে।',
          ev: [],
          cue: leave('three', { stretch: 0.4, poses: { hero: 'tired', by: 'sit' } }),
        },
        {
          text: 'নিজে নিজে ঘুমের বড়ি কিনে খাবেন না। রোজ খেলে হঠাৎ ছাড়বেনও না। আগে ডাক্তারকে জিজ্ঞেস করুন।',
          ev: ['nhs-insomnia', 'nhs-diazepam'],
          cue: { view: 'pair', physiology: calm, ease: 5, stage: { mood: 0, poses: { hero: 'toLeft', near: 'toRight' } } },
        },
        {
          text: 'ঘুমচোখে গাড়ি চালাবেন না, মেশিনেও হাত দেবেন না।',
          ev: ['nhs-insomnia', 'hse-shift'],
          cue: { view: 'face', stage: { poses: { hero: 'tired' } } },
        },
      ],
    },
    {
      id: 'sl-help',
      title: 'ডাক্তারের ঘরে',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide'),
      segments: [
        null,
        { text: 'বারবার হয়? ঘুমাতে ভয় লাগে? তাহলে আসা ঠিক হয়েছে।', ev: ['nhs-sleep-paralysis'], ...doctor, cue: { view: 'talk' } },
        {
          text: 'সারা দিন ক্লান্ত? দিনের বেলা হঠাৎ ঘুমিয়ে পড়েন? সেটাও বলবেন।',
          ev: ['nhs-narcolepsy', 'nhs-sleep-paralysis'],
          ...doctor,
          cue: { view: 'doctor' },
        },
        { text: 'ঘুমে দম আটকে গেলে, হাঁসফাঁস করলে বা জোরে নাক ডাকলেও দেখাতে হবে।', ev: ['nhs-sleep-apnoea'], cue: { view: 'pair' } },
        { text: 'মাসের পর মাস ঘুম না হলে ফেলে রাখবেন না। এর চিকিৎসা আছে।', ev: ['nhs-insomnia'], cue: { view: 'face' } },
        {
          id: 'sl-help-5a',
          text: 'কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন। দরকারে তিনি ঘুম বা মনের বিশেষজ্ঞের কাছে পাঠাবেন।',
          ev: ['nhs-sleep-paralysis', 'nhs-insomnia'],
          cue: { view: 'wide' },
        },
        {
          id: 'sl-help-5b',
          text: 'ডাকলে বা ছুঁলেও কিছুতেই না জাগলে, বা শ্বাস ঠিকমতো না চললে এখনই ৯৯৯।',
          ev: ['nhs-heart-attack', 'bd-999'],
          cue: { view: 'pair', overlay: 'emergency' },
        },
        {
          text: 'জাগার পরও এক পাশ অবশ, মুখ বাঁকা বা কথা জড়ানো থাকলে এখনই ৯৯৯।',
          ev: ['nhs-stroke', 'bd-999'],
          cue: { view: 'door', overlay: 'emergency', stage: { glow: ['door'] } },
        },
      ],
    },
    {
      id: 'sl-close',
      title: 'একটা আঙুল',
      beat: 'hope',
      lens: 'inside',
      setting: 'urban',
      state: start('ghor', 'sleep', { ...alone, glow: ['curtain'], poses: { hero: 'side' } }, { physiology: asleep }),
      segments: [
        { text: 'আজ পর্দা টানা। সোহেল পাশ ফিরে শুয়েছে।', ev: ['nhs-sleep-paralysis', 'hse-shift'] },
        { text: 'চিত হয়ে শুলে এটা বেশি হতে পারে।', ev: ['nhs-sleep-paralysis'], cue: { view: 'wide' } },
        {
          text: 'আবার হলে জানি। শরীর এখনো ঘুমে। আগে একটা আঙুল নাড়াই।',
          ev: ['cleveland-sleep-paralysis'],
          ...inner,
          cue: { view: 'finger', stage: { glow: ['curtain', 'finger'], poses: { hero: 'frozen' } } },
        },
        {
          text: 'না নড়লেও ভয় নেই। শ্বাস চলছে, একটু পর নিজেই ছাড়বে।',
          ev: ['cleveland-sleep-paralysis', 'nhs-sleep-paralysis'],
          cue: { view: 'chest', stage: { glow: ['curtain', 'chest'], poses: { hero: 'rested' } } },
        },
        {
          text: 'ঘুমাও। আমি পাশেই আছি।',
          ev: [],
          ...moyna,
          cue: { view: 'pair', parts: outside, stage: { glow: ['curtain'], away: ['by'] } },
        },
      ],
    },
  ],
  casting: { chamber: { hero: 'sohel', near: 'moyna' } },
  keyTerms: [
    {
      term: 'বোবায় ধরা, ঘুমের পক্ষাঘাত',
      en: 'Sleep paralysis',
      meaning: 'ঘুমাতে যাওয়ার বা জাগার মুহূর্তে মন জেগে থাকে, অথচ শরীর কিছুক্ষণ নড়তে পারে না।',
      evidence: ['nhs-sleep-paralysis', 'cleveland-sleep-paralysis'],
    },
    {
      term: 'স্বপ্নের ঘুম',
      en: 'REM sleep',
      meaning: 'ঘুমের যে অংশে স্পষ্ট স্বপ্ন বেশি হয়, আর হাত-পায়ের পেশি ঢিলা থাকে।',
      evidence: ['cleveland-sleep-paralysis', 'sharon-2024'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'পাশের মানুষকে বোবায় ধরলে কী করবেন?',
      options: ['জোরে মারবেন', 'আস্তে ডেকে কাঁধে হাত রাখবেন', 'ধোঁয়া দেবেন'],
      answer: 1,
      explain: 'ছোঁয়া আর কথায় অনেক সময় ঘোর কেটে যায়।',
      scene: 'sl-outside',
      evidence: ['cleveland-sleep-paralysis'],
    },
    {
      id: 'q2',
      question: 'কোনটা হলে এখনই ৯৯৯?',
      options: ['একবার বোবায় ধরেছে', 'জাগার পরও এক পাশ অবশ', 'দিনে ঘুম ভালো হয়নি'],
      answer: 1,
      explain: 'জাগার পরও এক পাশ অবশ, মুখ বাঁকা বা কথা জড়ানো থাকলে সেটা স্ট্রোক হতে পারে।',
      scene: 'sl-help',
      evidence: ['nhs-stroke', 'bd-999'],
    },
  ],
  today: 2,
  summary: [
    { text: 'মন জেগেছে, শরীর এখনো ঘুমে।', still: 'sl-switch-3' },
    { text: 'শ্বাস চলে। একটু পর নিজেই ছাড়ে।', still: 'sl-weight-4' },
    { text: 'আস্তে ডাকুন, কাঁধে হাত রাখুন।', still: 'sl-outside-4' },
    { text: 'বারবার হলে ডাক্তার দেখান।', still: 'sl-help-2' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'ছায়া ও বুকের ভার ভয়ের দৃশ্য, তাই শুরুতেই বলা আছে, আর থামানোর পথ সব সময় খোলা। ছায়ার কোনো মুখ নেই, সে নড়ে না, শব্দও করে না।',
    '“বোবায় ধরা” নামটাকে ছোট করা হয়নি। বিশ্বাসের পাশে চিকিৎসকের কথা রাখা হয়েছে।',
    'কতবার হলে ডাক্তার দেখাতে হবে, তার কোনো সংখ্যা দেওয়া হয়নি। বিশেষজ্ঞ এই সীমা আগে দেখবেন।',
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
      version: '0.2.0',
      date: '2026-12-23',
      note: 'পরের দিন কেমন দেখায় আর ঘরের মানুষ কী ভাবেন, সেই দুটি কথা যোগ হয়েছে। কোনো বিশেষজ্ঞ দেখেননি।',
    },
    { version: '0.1.0', date: '2026-12-23', note: 'সোহেলের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' },
    {
      version: '0.2.1',
      date: '2026-12-23',
      note: 'ফাঁক পূরণের নতুন কথা যোগ: কোথায় যাবেন, অনেকের হয়, ছোটদের কেমন হয়। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।',
    },
    { version: '0.3.0', date: '2026-12-24', note: 'বুকের চাপ, দিনের আলো আর জেগে থাকা মস্তিষ্ক এখন ভেতর থেকে দেখা যায়। কোনো বিশেষজ্ঞ দেখেননি।' },
  ],
};
