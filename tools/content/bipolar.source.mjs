// Authoring source: Tanvir's room in a mess, and a fan whose regulator sticks at five and then at nought.
// Script outline: research topic T34. People and lines are composed examples, and the app says so.
import { back, brain, calm, high, inner, into, person, rising, start, through } from './shared.mjs';
import { leave, moment } from './body.mjs';

// A ceiling fan is never framed together with a very low mood: from nought on, only the regulator, the desk or the face.
const rakib = { voice: 'companion', who: 'near' };
const doctor = { voice: 'other', who: 'doctor' };
/** His room alone, with his mate on the other bed, and with his mate beside him. `dial-n` sets the regulator, the fan and the papers. */
const alone = { place: 'mess', away: ['near', 'mate'], stretch: 0 };
const watched = { place: 'mess', away: ['near'], stretch: 0 };
const beside = { place: 'mess', away: ['mate'], stretch: 0 };
const up = { glow: ['dial-5'], mood: 0 },
  down = { glow: ['dial-0'], mood: 0.7 },
  level = { glow: ['dial-3'], mood: 0 };
const home = { place: 'bela', stretch: 0, glow: [] };
const slow = { heartRate: 64, breathRate: 11, breathDepth: 0.35, tension: 0.1 };
const at = (view, stage, rest = {}) => {
  const { place, ...s } = stage;
  return start(place, view, s, rest);
};

export default {
  schemaVersion: '1.1.0',
  id: 'bipolar',
  version: '0.2.0',
  title: 'খুব উঁচু, খুব নিচু মন',
  subtitle: 'মনের রেগুলেটর যখন আটকে যায়',
  audience: 'যাঁর মন কখনো থামতে চায় না, কখনো উঠতে চায় না, আর যিনি তাঁর পাশে থাকেন',
  ages: ['teen', 'adult', 'older'],
  contentNote:
    'এখানে কয়েক রাত না ঘুমানো, খুব অস্থির মন আর খুব ভারী মনের কথা আছে। একবার বাঁচতে ইচ্ছে না করার কথাও আসে। ভার লাগলে থামুন। তানভীর ও রাকিব বানানো চরিত্র।',
  objectives: ['মন খুব উঁচু বা খুব নিচুতে আটকে গেলে কেমন লাগে', 'কেন উঁচু সময়টা চেনা কঠিন', 'পাশের মানুষ কী করতে পারেন', 'কখন ডাক্তার, কখন আজই'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি কারও রোগ নির্ণয় করে না।',
  scenes: [
    {
      id: 'bi-onset',
      title: 'পাখা পাঁচে',
      beat: 'onset',
      lens: 'outside',
      setting: 'urban',
      state: at('wide', { ...watched, ...up, poses: { hero: 'write', mate: 'tired' } }, { physiology: rising }),
      segments: [
        { text: 'রাত তিনটা। মেসের সবার চোখে ঘুম। তানভীর জেগে।', ev: [], cue: { ease: 4 } },
        { text: 'তিন রাত প্রায় ঘুম নেই। তবু ক্লান্ত লাগে না।', ev: ['nhs-bipolar'], cue: { view: 'desk', ease: 4 } },
        {
          text: 'আমি সব পারি!',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { poses: { hero: 'notice', mate: 'tired' }, thoughts: ['আমি সব পারি'] } },
        },
        {
          text: 'একসঙ্গে দশটা কাজ ধরা। একটাও শেষ হয় না।',
          ev: ['nhs-bipolar'],
          cue: { view: 'back', ease: 4, stage: { poses: { hero: 'write', mate: 'tired' }, thoughts: ['গান লিখব', 'দোকান খুলব', 'এখনই!'] } },
        },
        {
          text: 'ভাবুন, মনেরও একটা রেগুলেটর আছে। সবার মন মাঝামাঝি ওঠে-নামে।',
          ev: ['mind-bipolar-friends'],
          cue: { view: 'dial', ease: 4, stage: { ...level, thoughts: [] } },
        },
        { text: 'তানভীরেরটা উঠে গেছে পাঁচে। আর নামছে না।', ev: ['nhs-bipolar'], cue: { view: 'dial', ease: 5, stage: { ...up } } },
      ],
      note: 'রেগুলেটর একটা উপমা। মাথার ভেতরে এমন কোনো চাবি নেই।',
    },
    {
      id: 'bi-body',
      title: 'শরীর থামে না',
      beat: 'body',
      lens: 'inside',
      setting: 'any',
      state: at('chest', { ...watched, ...up, poses: { hero: 'write', mate: 'tired' } }, { physiology: high }),
      segments: [
        {
          text: 'কথা দৌড়ায়, পা নাচে, বসে থাকা যায় না।',
          ev: ['nhs-bipolar'],
          cue: { ...into('person', person, { ...watched, ...up }), physiology: high, ease: 4 },
        },
        {
          text: 'ঘুমের কথা মনে থাকে না।',
          ev: ['rcpsych-bipolar'],
          cue: { ...back('from', { ...watched, ...up, poses: { hero: 'write', mate: 'tired' } }) },
        },
        {
          text: 'কেউ থামাতে গেলে অল্পেই রাগ।',
          ev: ['nhs-bipolar'],
          cue: { view: 'mate', stage: { poses: { hero: 'startle', mate: 'shrug' } } },
        },
        {
          text: 'গবেষণায় দেখা গেছে, অনুভূতির অংশটা তখন বেশি সাড়া দেয়।',
          ev: ['phillips-2014'],
          cue: {
            ...into('brain', { ...through, amygdala: 'solid' }, { ...watched, ...up }),
            highlight: ['amygdala'],
            labels: ['amygdala'],
            ease: 4,
          },
        },
        {
          text: 'সামলানোর অংশটা তাল রাখতে পারে না।',
          ev: ['phillips-2014'],
          cue: { ...into('brain', brain, { ...watched, ...up }), highlight: ['prefrontal'], labels: ['prefrontal'] },
        },
        {
          text: 'এটা চরিত্রের দোষ নয়। কেন হয়, পুরোটা এখনো জানা যায়নি।',
          ev: ['nhs-bipolar'],
          cue: { ...back('wide', { ...watched, ...up, poses: { hero: 'write', mate: 'tired' } }), labels: [] },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনার বা কাছের কারও কি এমন হয়?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'কয়েক রাত প্রায় না ঘুমিয়েও শক্তি কমে না',
            cue: { view: 'desk', stage: { ...watched, ...up } },
            reply: 'এটা ফেলে রাখার নয়। ভালো লাগলেও ডাক্তারকে বলুন।',
            evidence: ['nhs-bipolar', 'rcpsych-bipolar'],
          },
          {
            text: 'হঠাৎ অনেক খরচ, বড় বড় পরিকল্পনা',
            cue: { view: 'chest', stage: { ...watched, ...up } },
            reply: 'কয়েক দিন ধরে নিজের স্বভাবের বাইরে গেলে কাছের কাউকে জিজ্ঞেস করুন: আমি কি বদলে গেছি?',
            evidence: ['nhs-bipolar', 'mind-bipolar-friends'],
          },
          {
            text: 'অনেক দিন কিছুই ভালো লাগে না',
            cue: { view: 'face', stage: { ...watched, ...down, poses: { hero: 'absent', mate: 'tired' } } },
            reply: 'কষ্টটা সত্যি। আগে কখনো খুব উঁচু সময় গেছে কি না, সেটাও ডাক্তারকে বলবেন।',
            evidence: ['nimh-bipolar'],
          },
          {
            text: 'আমার হয় না',
            cue: { view: 'wide', stage: { ...watched, ...level } },
            reply: 'তাহলে রাকিবের চোখ দিয়ে দেখুন। সবার আগে টের পায় পাশের মানুষ।',
            evidence: ['rcpsych-bipolar'],
          },
        ],
      },
    },
    {
      id: 'bi-thoughts',
      title: 'ভালোই তো লাগছে!',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'any',
      state: at('face', { ...alone, ...up, poses: { hero: 'phone' } }, { physiology: high }),
      segments: [
        { text: 'আমার কিছু হয়নি। জীবনে এত ভালো লাগেনি।', ev: [], ...inner, cue: { ease: 4, stage: { thoughts: ['আমি অন্য রকম'] } } },
        {
          text: 'এখানেই ভুলটা হয়। নিজের কাছে ভালো লাগে, তাই কেউ সাহায্য চায় না।',
          ev: ['rcpsych-bipolar', 'nimh-bipolar'],
          cue: { view: 'wide', stage: { thoughts: [] } },
        },
        {
          text: 'রাত চারটায় ফোনে একটার পর একটা অর্ডার। টিউশনির জমানো টাকা শেষ।',
          ev: ['nhs-bipolar'],
          cue: { view: 'chest', stage: { glow: ['dial-5', 'lap'] } },
        },
        {
          text: 'কেউ কেউ তখন এমন কিছু শোনে বা বিশ্বাস করে, যা অন্যরা পায় না।',
          ev: ['nhs-bipolar'],
          cue: { view: 'back', stage: { ...up, stretch: 0.8, poses: { hero: 'startle' }, thoughts: ['সবাই আমাকে দেখছে'] } },
        },
        {
          text: 'আনন্দটা কখন যে চলে গেছে! আছে শুধু ঝড়।',
          ev: [],
          cue: { view: 'face', ease: 5, stage: { poses: { hero: 'storm' }, thoughts: ['থামছে না'] } },
        },
      ],
    },
    {
      id: 'bi-down',
      title: 'তারপর শূন্য',
      beat: 'aftermath',
      lens: 'inside',
      setting: 'any',
      state: at('dial', { ...alone, ...up, poses: { hero: 'absent' } }, { physiology: slow }),
      segments: [
        { text: 'তারপর একদিন পাখা থেমে যায়।', ev: [], cue: { view: 'dial', ease: 5, stage: { ...down } } },
        {
          text: 'এখন উঠে বসতেই কষ্ট। ক্লাস, গোসল, ফোন: সব অনেক দূরে।',
          ev: ['nhs-bipolar'],
          cue: moment('low-energy', { stage: { ...down } }),
        },
        {
          text: 'আমি কিছুই পারি না।',
          ev: [],
          ...inner,
          cue: leave('face', { ...alone, ...down, poses: { hero: 'absent' }, thoughts: ['কিছুই পারি না'] }, { physiology: slow }),
        },
        {
          text: 'কী কী করেছি! মুখ দেখাব কীভাবে?',
          ev: [],
          ...inner,
          cue: { view: 'back', stage: { poses: { hero: 'blank' }, thoughts: ['কিছুই পারি না', 'কী লজ্জা'] } },
        },
        {
          text: 'এক একটা সময় কয়েক দিন বা কয়েক সপ্তাহ চলে। মাঝে স্বাভাবিক দিনও আসে।',
          ev: ['nhs-bipolar'],
          cue: { view: 'dial', ease: 5, physiology: calm, stage: { ...level, thoughts: [] } },
        },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: {
            view: 'pair',
            overlay: 'alone',
            ease: 5,
            stage: { ...beside, ...down, mood: 0.35, poses: { hero: 'tired', near: 'offerRight' } },
          },
        },
      ],
    },
    {
      id: 'bi-outside',
      title: 'চায়ের দোকানের কথা',
      beat: 'urge',
      lens: 'outside',
      setting: 'urban',
      state: at('wide', { place: 'tong', away: [], mood: 0, poses: { hero: 'toLeft', near: 'toRight', beside: 'phone' } }),
      segments: [
        { text: 'তানভীরের ভাব বেড়েছে। নেশা ধরল নাকি?', ev: [], voice: 'other', who: 'near', cue: { view: 'from' } },
        { text: 'এত বড় বড় কথা বলত। এখন দেখি মুখে রা নেই!', ev: [], voice: 'other', who: 'seller', cue: { view: 'tea' } },
        {
          text: 'হাসবেন না। ও তিন রাত ঘুমায়নি। আমি দেখেছি।',
          ev: [],
          voice: 'companion',
          who: 'hero',
          cue: { view: 'face', stage: { poses: { hero: 'tellLeft', near: 'toRight', beside: 'listen' } } },
        },
        { text: 'মানুষটা নিজে টের পায় না। টের পায় ঘরের লোক, বন্ধু।', ev: ['rcpsych-bipolar'], cue: { view: 'trio', ease: 4 } },
        {
          text: 'লোকে কী বলবে, সেই ভয়ে অনেকে সাহায্য চায় না। হাসিটা তাই কাঁটা।',
          ev: ['shohel-2022'],
          cue: { view: 'back', ease: 5, stage: { ...alone, ...down, poses: { hero: 'absent' } } },
        },
      ],
    },
    {
      id: 'bi-belief',
      title: 'মুড তো সবারই বদলায়',
      beat: 'belief',
      lens: 'outside',
      setting: 'rural',
      state: at('three', { ...home, mood: 0.25, poses: { hero: 'tired', near: 'toRight', by: 'sit' } }, { physiology: slow }),
      segments: [
        { text: 'ছেলেটার ওপর কিছু একটা ভর করেছে।', ev: [], voice: 'other', who: 'by', cue: { view: 'by' } },
        { text: 'মুড তো সবারই বদলায়। দুদিনে ঠিক হবে।', ev: [], voice: 'other', who: 'near', cue: { view: 'near' } },
        {
          text: 'সবার মন বদলায়, আবার নিজেই মাঝখানে ফেরে।',
          ev: ['mind-bipolar-friends'],
          cue: { view: 'dial', ease: 4, stage: { ...alone, ...level, poses: { hero: 'tired' } } },
        },
        {
          text: 'এখানে দিনের পর দিন আটকে থাকে। ঘুম আর বিচারবুদ্ধিও বদলে যায়।',
          ev: ['nhs-bipolar', 'rcpsych-bipolar'],
          cue: moment('wide-awake', { stage: { ...alone, ...up } }),
        },
        {
          text: 'দোয়া চলতে পারে। সঙ্গে ডাক্তারও লাগে।',
          ev: ['star-bipolar-2023'],
          cue: leave('three', { ...home, away: [], mood: 0.15, poses: { hero: 'tired', near: 'offerRight', by: 'sit' } }),
        },
        { text: 'ঠিক জায়গায় পৌঁছাতে অনেকের বছর ঘুরে যায়। আপনার যেন না যায়।', ev: ['nimh-pathways-2018'], cue: { view: 'pair', ease: 5 } },
      ],
    },
    {
      id: 'bi-beside',
      title: 'যে আগে টের পায়',
      beat: 'companion',
      lens: 'outside',
      setting: 'urban',
      state: at('mate', { ...watched, ...up, poses: { hero: 'write', mate: 'notice' } }, { physiology: high }),
      segments: [
        { text: 'রাকিব সব দেখছে। খাতা, থালা, না ঘুমানো চোখ।', ev: [] },
        {
          text: 'তিন রাত ঘুমাসনি। আমার চিন্তা হচ্ছে।',
          ev: [],
          ...rakib,
          cue: { view: 'pair', stage: { ...beside, ...up, poses: { hero: 'toLeft', near: 'offerRight' } } },
        },
        {
          text: 'আমি একদম ঠিক আছি! তুই বুঝবি না!',
          ev: [],
          voice: 'other',
          who: 'hero',
          cue: { view: 'face', stage: { poses: { hero: 'startle', near: 'offerRight' } } },
        },
        {
          text: 'রাকিব তর্ক করে না। আলো কমায়, ভাত আনে, বাড়িতে ফোন করে।',
          ev: ['star-bipolar-2023', 'mind-bipolar-friends'],
          cue: {
            view: 'pair',
            ease: 5,
            physiology: rising,
            stage: { glow: ['dial-4', 'near'], poses: { hero: 'tired', near: 'offerRight' } },
          },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'আপনি রাকিবের জায়গায় হলে কী বলতেন?',
        options: [
          {
            text: 'নাটক বন্ধ কর!',
            fits: false,
            cue: { view: 'face', stage: { ...beside, ...up, poses: { hero: 'storm', near: 'shrug' } } },
            reply: 'ঝড়ের মধ্যে কড়া কথা ঝড়টাই বাড়ায়।',
            evidence: ['star-bipolar-2023'],
          },
          {
            text: 'কাল সকালে আমি তোর সঙ্গে ডাক্তারের কাছে যাব।',
            fits: true,
            cue: { view: 'pair', stage: { ...beside, glow: ['dial-4'], poses: { hero: 'toLeft', near: 'offerRight' } } },
            reply: 'একা যেতে হবে না জানলে রাজি হওয়া সহজ।',
            evidence: ['rcpsych-bipolar', 'nhs-helping-others'],
          },
          {
            text: 'এত শক্তি! চালিয়ে যা, এবার ফার্স্ট হবি।',
            fits: false,
            cue: { view: 'desk', stage: { ...beside, ...up, poses: { hero: 'write', near: 'offerRight' } } },
            reply: 'বাইরে থেকে ভালো দেখায়। কিন্তু ঘুম ছাড়া এই গতি ক্ষতি করে।',
            evidence: ['rcpsych-bipolar', 'nhs-bipolar-living'],
          },
          {
            text: 'আলোটা কমাই? তুই শুয়ে থাক, আমি পাশে আছি।',
            fits: true,
            cue: { view: 'pair', stage: { ...beside, glow: ['dial-3'], poses: { hero: 'tired', near: 'offerRight' } } },
            reply: 'তর্ক নয়, পাশে একজন, ঘুম আর খাওয়ায় একটু সাহায্য।',
            evidence: ['mind-bipolar-friends', 'star-bipolar-2023'],
          },
        ],
      },
    },
    {
      id: 'bi-help',
      title: 'দুই দিকের কথাই বলা',
      beat: 'help',
      lens: 'outside',
      setting: 'any',
      state: at('wide', { place: 'chamber', poses: { hero: 'tired', near: 'toRight', doctor: 'listen' } }),
      segments: [
        { text: 'শুধু মন খারাপের কথা নয়, উঁচু দিনগুলোর কথাও বলুন।', ev: ['nimh-bipolar'], ...doctor, cue: { view: 'doctor' } },
        { text: 'এক দিকের কথা জানলে চিকিৎসা ভুল পথে যেতে পারে।', ev: ['nimh-bipolar'], cue: { view: 'talk' } },
        {
          text: 'আমি ভাবতাম, ছেলেটা বদলে গেছে। বুঝিনি, ও কষ্টে আছে।',
          ev: [],
          voice: 'other',
          who: 'near',
          cue: { view: 'pair', stage: { poses: { hero: 'toLeft', near: 'offerRight', doctor: 'listen' } } },
        },
        {
          text: 'ওষুধ আর কথা বলার চিকিৎসা মন মাঝামাঝি রাখতে সাহায্য করতে পারে।',
          ev: ['nhs-bipolar-living', 'nhs-bipolar'],
          cue: moment('own-brake'),
        },
        { text: 'ভালো লাগলেও নিজে থেকে ওষুধ বন্ধ করবেন না।', ev: ['nhs-bipolar'], ...doctor, cue: leave('doctor') },
        {
          text: 'কয়েক দিন প্রায় ঘুম নেই, খাওয়া নেই, বেপরোয়া কাজ? আজই ডাক্তার।',
          ev: ['rcpsych-bipolar', 'nhs-bipolar'],
          cue: { view: 'face', ease: 4 },
        },
        {
          text: 'নিজের বা অন্যের বিপদ মনে হলে এখনই ৯৯৯।',
          ev: ['bd-999', 'nhs-bipolar'],
          cue: { view: 'door', overlay: 'emergency', stage: { glow: ['door'] } },
        },
      ],
      note: 'সন্তান নেওয়ার কথা থাকলে বা গর্ভে সন্তান এলে, ওষুধের কথা আগে ডাক্তারকে জানান।',
    },
    {
      id: 'bi-steady',
      title: 'যা মাঝখানে ধরে রাখে',
      beat: 'steps',
      lens: 'inside',
      setting: 'urban',
      state: at('dial', { ...beside, glow: ['dial-3'], stretch: 0.5, mood: 0, poses: { hero: 'listen', near: 'toRight' } }),
      segments: [
        { text: 'মাস দুই পরে। পাখা কখনো একটু জোরে, কখনো ধীরে।', ev: [] },
        {
          text: 'ভালো সময়েই ওরা ঠিক করে রাখে: কোন লক্ষণে কে কী করবে।',
          ev: ['mind-bipolar-friends'],
          cue: { view: 'pair', ease: 4, stage: { stretch: 0, poses: { hero: 'toLeft', near: 'toRight' } } },
        },
        {
          text: 'কিশোর বয়সেও শুরু হতে পারে। বড় বদলকে শুধু বয়সের দোষ ভাববেন না।',
          ev: ['rcpsych-bipolar', 'nimh-bipolar'],
          cue: { view: 'wide', ease: 5 },
        },
      ],
      interaction: {
        type: 'touch',
        prompt: 'রেগুলেটর আবার উঠছে। ঘরের পাঁচটা জিনিস স্পর্শ করুন।',
        note: 'এগুলো চিকিৎসার সঙ্গী, চিকিৎসার বদলে নয়।',
        done: 'পাখা আবার তিনে। একটা জিনিসে নয়, সব মিলিয়ে।',
        cue: { view: 'steady', stage: { ...beside, glow: ['dial-3'], poses: { hero: 'listen', near: 'toRight' } } },
        from: { stretch: 0.9 },
        spots: [
          {
            mark: 'lamp',
            name: 'আলো নেভানো',
            reply: 'রোজ একই সময়ে ঘুম, একই সময়ে ওঠা। রাত জাগা যত কম, তত ভালো।',
            evidence: ['nhs-bipolar-living'],
            cue: { view: 'steady' },
          },
          {
            mark: 'glass',
            name: 'ওষুধের পানি',
            reply: 'ডাক্তার যেমন বলেছেন, তেমন। ভালো লাগলেও নিজে থেকে বন্ধ নয়।',
            evidence: ['nhs-bipolar'],
            cue: { view: 'steady' },
          },
          {
            mark: 'lap',
            name: 'ফোন আর টাকা',
            reply: 'বড় খরচ বা বড় পরিকল্পনার আগে ভরসার একজনকে জিজ্ঞেস।',
            evidence: ['mind-bipolar-friends'],
            cue: { view: 'steady' },
          },
          {
            mark: 'near',
            name: 'রাকিব',
            reply: 'সে জানে, কোন লক্ষণটা আগে আসে। তাকে বলার অনুমতিও দেওয়া আছে।',
            evidence: ['mind-bipolar-friends', 'rcpsych-bipolar'],
            cue: { view: 'steady' },
          },
          {
            mark: 'dial',
            name: 'রোজ একটা নম্বর',
            reply: 'খাতায় রোজ লেখা: আজ মন কত নম্বরে? বদলটা আগেই চোখে পড়ে।',
            evidence: ['rcpsych-bipolar'],
            cue: { view: 'steady' },
          },
        ],
      },
    },
    {
      id: 'bi-close',
      title: 'পাখা তিনে',
      beat: 'hope',
      lens: 'inside',
      setting: 'any',
      state: at('wide', { ...watched, ...level, poses: { hero: 'read', mate: 'phone' } }),
      segments: [
        { text: 'আবার পরীক্ষার রাত। বই খোলা, পাখা তিনে।', ev: [] },
        {
          text: 'চল, বাতি নেভাই। কাল একসঙ্গে বেরোব।',
          ev: [],
          voice: 'companion',
          who: 'mate',
          cue: { view: 'mate', ease: 4, stage: { poses: { hero: 'read', mate: 'notice' } } },
        },
        {
          text: 'মন উঠবে, নামবে। শব্দটা এখন আমি চিনি।',
          ev: [],
          ...inner,
          cue: { view: 'face', ease: 5, stage: { poses: { hero: 'ground', mate: 'notice' } } },
        },
        { text: 'অসুখটা পুরো মুছে যায় না। তবু সামলে পড়া যায়, কাজ করা যায়।', ev: ['nhs-bipolar-living'], cue: { view: 'desk', ease: 6 } },
        { text: 'আপনি একা নন। সাহায্য আছে।', ev: ['nhs-bipolar'], cue: { view: 'wide', ease: 6 } },
      ],
    },
  ],
  casting: {
    mess: { hero: 'tanvir', mate: 'rakib', near: 'rakib' },
    tong: { hero: 'rakib', near: 'imran', beside: 'rafi' },
    bela: { hero: 'tanvir', near: 'khala', by: 'dadi' },
    chamber: { hero: 'tanvir', near: 'khala' },
  },
  keyTerms: [
    {
      term: 'বাইপোলার',
      en: 'Bipolar disorder',
      meaning: 'মন কিছুদিন বা কয়েক সপ্তাহ খুব উঁচুতে, আবার কখনো খুব নিচুতে আটকে থাকার অসুখ। মাঝে স্বাভাবিক সময়ও থাকে।',
      evidence: ['nhs-bipolar'],
    },
    {
      term: 'আগাম লক্ষণ',
      en: 'Early warning signs',
      meaning: 'বড় বদলের আগে যে ছোট বদল আসে, যেমন ঘুম কমে যাওয়া। একেকজনের একেক রকম।',
      evidence: ['mind-bipolar-friends', 'rcpsych-bipolar'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'কয়েক রাত প্রায় ঘুম নেই, তবু ক্লান্তি নেই। কী করবেন?',
      options: ['ভালো লাগছে, তাই চলতে থাকুক', 'আজই কাছের কাউকে ও ডাক্তারকে জানানো', 'পরীক্ষা শেষ হওয়ার অপেক্ষা'],
      answer: 1,
      explain: 'উঁচু সময়টা ভালো লাগে বলেই দেরি হয়। কাছের কেউ সঙ্গে থাকলে সহজ।',
      scene: 'bi-help',
      evidence: ['rcpsych-bipolar', 'nhs-bipolar'],
    },
    {
      id: 'q2',
      question: 'পাশের মানুষ কী করলে সাহায্য হয়?',
      options: ['তর্ক করে ভুল ধরিয়ে দিলে', 'ভালো সময়ে একসঙ্গে পরিকল্পনা করে রাখলে', 'সবাইকে বলে হাসলে'],
      answer: 1,
      explain: 'ভালো সময়ে ঠিক করা থাকলে ঝড়ের সময় তর্ক লাগে না।',
      scene: 'bi-steady',
      evidence: ['mind-bipolar-friends', 'star-bipolar-2023'],
    },
  ],
  today: 2,
  summary: [
    { text: 'মন পাঁচে বা শূন্যে আটকে যেতে পারে।', still: 'bi-onset-6' },
    { text: 'আগে টের পায় পাশের মানুষ।', still: 'bi-beside-2' },
    { text: 'দুই দিকের কথাই ডাক্তারকে বলুন।', still: 'bi-help-1' },
    { text: 'ঘুম, রুটিন আর চিকিৎসা মাঝখানে রাখে।', still: 'bi-close-4' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'কোনো ওষুধের নাম নেই, কাউকে শুরু বা বন্ধ করতে বলা হয়নি।',
    'বাঁচতে ইচ্ছে না করার কথা একবার আসে, কোনো উপায় বলা বা দেখানো হয়নি।',
    'বিশেষজ্ঞ আগে দেখবেন, উঁচু সময়টা লোভনীয় দেখাচ্ছে কি না। আরও দেখবেন, রেগুলেটরের উপমাটা ভুল ধারণা দেয় কি না।',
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
    { version: '0.1.0', date: '2026-12-23', note: 'তানভীরের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' },
    {
      version: '0.2.0',
      date: '2026-12-24',
      note: 'সিলিং ফ্যানের ছবি সব সরানো হয়েছে। শক্তি কমা, না ঘুমানো আর মনের ব্রেক ভেতর থেকে দেখা যায়। কোনো বিশেষজ্ঞ দেখেননি।',
    },
  ],
};
