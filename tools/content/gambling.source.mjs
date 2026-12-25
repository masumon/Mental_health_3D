// Authoring source: Babul in his shop after closing time, and the stream that carries his money away.
// What he plays on is never named or shown: a telephone lies on its face. Script outline: research topic T20, with the
// weight of the instalment added from docs/research/gaps.md. People and lines are composed examples, and the app says so.
import { back, brain, calm, chest, high, inner, into, rising, start } from './shared.mjs';

const wife = { voice: 'companion', who: 'near' };
const doctor = { voice: 'other', who: 'doctor' };
const alone = ['near', 'by'];
const pulled = { mood: 0.8, stretch: 0.5 };
const clear = { mood: 0, stretch: 0, pale: 0, stare: 0, thoughts: [] };

export default {
  schemaVersion: '1.1.0',
  id: 'gambling',
  version: '0.2.0',
  title: 'অনলাইন জুয়া',
  subtitle: 'বাবুলের দোকান, বন্ধের পর',
  audience: 'যিনি থামতে চান কিন্তু পারছেন না, আর তাঁর স্ত্রী, স্বামী, মা, বাবা, ভাইবোন, বন্ধু',
  ages: ['teen', 'adult', 'older'],
  sensitive: true,
  contentNote: 'এখানে টাকা হারানো, দেনা, কিস্তির চাপ আর বাঁচতে ইচ্ছে না করার কথা আছে। কোনো খেলা, সাইট বা নিয়ম দেখানো হয়নি। বাবুল বানানো চরিত্র।',
  objectives: ['হেরেও কেন থামা যায় না', 'ঘরের মানুষ কী বলবেন, টাকা কীভাবে সামলাবেন', 'দেনার চাপে মন ভাঙলে কখন আজই সাহায্য'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'gm-onset',
      title: 'একটা নোট ভেসে গেল',
      beat: 'onset',
      lens: 'outside',
      setting: 'rural',
      state: start('dokan', 'wide', { away: alone, poses: { hero: 'sit' } }),
      segments: [
        { text: 'রাত। বাজারের মুদি দোকান বন্ধ হলো।', ev: [], cue: { ease: 5 } },
        {
          text: 'বাবুলের বয়স পঁয়ত্রিশ। হাতে ফোন নিয়ে একা বসেন।',
          ev: [],
          cue: { view: 'hero', stage: { poses: { hero: 'gaze' }, glow: ['phone'] } },
        },
        {
          text: 'আজ একটা নোট ভেসে গেল।',
          ev: [],
          cue: { view: 'stream', ease: 5, stage: { mood: 0.3, glow: ['stream'], poses: { hero: 'notice' } } },
        },
        {
          text: 'সেটা ফেরত আনতে আরেকটা দিলেন। তারপর আরেকটা।',
          ev: ['rcpsych-gambling'],
          cue: { stage: { mood: 0.55, glow: ['stream', 'throw'], poses: { hero: 'tired' } } },
        },
        {
          text: 'পেছনের তাক একটু একটু করে খালি হলো।',
          ev: ['who-gambling'],
          cue: { view: 'shelves', ease: 6, stage: { mood: 0.75, glow: ['bare'] } },
        },
      ],
      note: 'স্রোতটা উপমা। টাকা কীভাবে চলে যায়, তা চোখে দেখানোর জন্য।',
    },
    {
      id: 'gm-inside',
      title: 'আর একবার',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'rural',
      state: start('dokan', 'face', { ...pulled, away: alone, glow: ['bare', 'stream'], poses: { hero: 'blank' } }, { physiology: rising }),
      segments: [
        { text: 'আর একবার জিতলেই সব ফেরত।', ev: ['rcpsych-gambling'], ...inner, cue: { ease: 5, stage: { thoughts: ['আর একবার'] } } },
        { text: 'তারপর আর কোনো দিন না।', ev: [], ...inner, cue: { stage: { thoughts: ['আর একবার', 'তারপর শেষ'] } } },
        {
          text: 'গতকালও এই কথাই বলেছিলেন। তার আগের দিনও।',
          ev: [],
          cue: { view: 'stream', stage: { thoughts: [], glow: ['bare', 'stream', 'throw'], poses: { hero: 'storm' } } },
        },
        {
          text: 'লজ্জায় কাউকে বলেন না। লুকানো কথা আরও ভারী হয়।',
          ev: ['rcpsych-gambling'],
          cue: { view: 'hero', stage: { glow: ['bare', 'stream'], poses: { hero: 'press' } } },
        },
        {
          text: 'পৃথিবীতে প্রাপ্তবয়স্কদের একশো জনে একজনের বেশি এতে আটকে আছেন। আপনি একা নন।',
          ev: ['who-gambling'],
          cue: { view: 'wide', ease: 6, stage: { mood: 0.6, glow: ['bare'] } },
        },
      ],
      note: 'বাংলাদেশে কতজন, তার নির্ভরযোগ্য হিসাব এখনো পাওয়া যায়নি।',
    },
    {
      id: 'gm-body',
      title: 'শরীরও জেগে থাকে',
      beat: 'body',
      lens: 'inside',
      setting: 'rural',
      state: start('dokan', 'hands', { ...pulled, away: alone, glow: ['bare', 'phone'], poses: { hero: 'strange' } }, { physiology: high }),
      segments: [
        { text: 'হাত ঘামে।', ev: ['openstax-ans'], cue: { ease: 5 } },
        {
          text: 'বুক ধড়ফড় করে। শরীর ভাবছে, সামনে বিপদ।',
          ev: ['openstax-ans', 'nhs-stress'],
          cue: { ...into('heart', chest, pulled), highlight: ['heart-ventricles'], labels: ['heart-ventricles'] },
        },
        {
          text: 'রাত তিনটা। চোখ খোলা। হিসাব ঘোরে মাথায়।',
          ev: ['rcpsych-gambling', 'nhs-insomnia'],
          cue: { ...back('face', { ...pulled, glow: ['bare'], poses: { hero: 'awake' } }), labels: [] },
        },
        {
          text: 'খিদে কমে, মেজাজ চড়ে। মেয়েটা ভয়ে কাছে আসে না।',
          ev: ['rcpsych-gambling', 'emghs-family'],
          cue: { view: 'hero', stage: { poses: { hero: 'cramp' } } },
        },
        {
          text: 'বুকে ব্যথা না কমলে বা সঙ্গে শ্বাসকষ্ট হলে এখনই ৯৯৯। মনের চাপ বলে ধরে নেবেন না।',
          ev: ['nhs-chest-pain', 'bd-999'],
          cue: { view: 'hero', overlay: 'emergency', physiology: rising, stage: { mood: 0.6, poses: { hero: 'belly' } } },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'নিজের বা কাছের কারও মধ্যে এমন কিছু দেখছেন?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'হারানো টাকা তুলতে আবার খেলি',
            cue: { view: 'stream', stage: { ...pulled, glow: ['bare', 'stream', 'throw'], poses: { hero: 'storm' } } },
            reply: 'এই তাড়াটাই ফাঁদ। এটা চেনা, আর এর জন্য সাহায্য আছে।',
            evidence: ['rcpsych-gambling', 'campbell-2008'],
          },
          {
            text: 'কত হারিয়েছি, কাউকে বলিনি',
            cue: { view: 'face', stage: { ...pulled, glow: ['bare'], poses: { hero: 'press' } } },
            reply: 'লজ্জা অনেককে আটকায়। একজনকে বললেই ভারটা ভাগ হয়।',
            evidence: ['rcpsych-gambling'],
          },
          {
            text: 'ঘরের কেউ টাকার কথা উঠলে চোখ সরায়',
            cue: { view: 'pair', stage: { mood: 0.5, away: ['by'], glow: ['bare'], poses: { hero: 'tired', near: 'toRight' } } },
            reply: 'টাকা উধাও, বিল বাকি, চুপচাপ ধার। একটা চিহ্ন দেখে নিশ্চিত হবেন না, শান্ত সময়ে জিজ্ঞেস করুন।',
            evidence: ['emghs-family'],
          },
          {
            text: 'আমার এমন হয় না',
            cue: { view: 'wide', stage: { ...clear, away: alone, glow: [], poses: { hero: 'sit' } } },
            reply: 'তাহলে পাশের কারও জন্য দেখুন। একজন আটকালে আরও অনেকে কষ্ট পান।',
            evidence: ['who-gambling'],
          },
        ],
      },
    },
    {
      id: 'gm-brain',
      title: 'মাঝে মাঝে জেতা',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'rural',
      state: start(
        'dokan',
        'stream',
        { ...pulled, away: alone, glow: ['bare', 'stream', 'back'], poses: { hero: 'startle' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'একদিন একটা নোট ফিরে আসে। ঝলমল করে।', ev: ['brevers-2013'], cue: { ease: 5 } },
        {
          text: 'মাথা ওই একটা মনে রাখে। ভেসে যাওয়া একশোটা নয়।',
          ev: ['brevers-2013'],
          cue: { stage: { glow: ['bare', 'stream', 'back'], poses: { hero: 'notice' } } },
        },
        {
          text: 'মাথার গভীরে পাওয়ার আশার একটা জায়গা আছে।',
          ev: ['openstax-cns', 'brevers-2013'],
          cue: { ...into('brain', { ...brain, thalamus: 'solid' }, pulled), cut: 1, highlight: [], labels: [] },
        },
        { text: 'কখন মিলবে জানা নেই, তাই আশাটা নেভে না। অল্পের জন্য হারলেও জ্বলে ওঠে।', ev: ['brevers-2013'], cue: {} },
        {
          text: 'তখন সামনের অংশের “থামো” কথাটা চাপা পড়ে।',
          ev: ['brevers-2013'],
          cue: { highlight: ['prefrontal'], labels: ['prefrontal'] },
        },
        {
          text: 'জেতা ভাগ্যের ব্যাপার, দক্ষতার নয়। অনেকবার হারলেই জেতার পালা আসে না।',
          ev: ['rcpsych-gambling'],
          cue: {
            ...back('stream', { mood: 0.6, stretch: 0.2, away: alone, glow: ['bare', 'stream'], poses: { hero: 'tired' } }),
            labels: [],
          },
        },
        {
          text: 'তাই এটা লোভ বা বোকামি বলে শেষ করা যায় না। মাথাটা আটকে গেছে।',
          ev: ['brevers-2013'],
          cue: { view: 'hero', ease: 5, stage: { stretch: 0, glow: ['bare'], poses: { hero: 'ground' } } },
        },
      ],
      note: 'সরল করা ছবি। আসল মস্তিষ্কে অনেক জায়গা একসঙ্গে কাজ করে।',
    },
    {
      id: 'gm-knock',
      title: 'কিস্তির দিন',
      beat: 'urge',
      lens: 'inside',
      setting: 'rural',
      state: start(
        'dokan',
        'door',
        { mood: 0.7, stretch: 0.3, away: alone, glow: ['bare'], poses: { hero: 'tired' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'খেলার টাকা এসেছে ধার থেকে। আজ কিস্তির দিন।', ev: ['rcpsych-gambling'], cue: { ease: 5 } },
        { text: 'একই সময়ে, একই টোকা।', ev: [], cue: { view: 'hero', stage: { stretch: 0.6, glow: ['bare', 'knock'], poses: { hero: 'startle' } } } },
        {
          text: 'টোকা পড়ার আগেই শ্বাস আটকে যায়।',
          ev: ['openstax-ans', 'nhs-stress'],
          cue: { view: 'face', physiology: high, stage: { poses: { hero: 'wipe' } } },
        },
        {
          text: 'দরজা খুলব না। আলো নেভাই।',
          ev: [],
          ...inner,
          cue: { view: 'hero', stage: { thoughts: ['আলো নেভাই'], poses: { hero: 'wipe' } } },
        },
        {
          text: 'দেনার সঙ্গে মনমরা, দুশ্চিন্তা, এমনকি বাঁচতে না চাওয়ার চিন্তাও আসতে দেখা গেছে।',
          ev: ['amit-debt-2020'],
          cue: { view: 'wide', ease: 5, stage: { thoughts: [], glow: ['bare'], poses: { hero: 'tired' } } },
        },
        {
          text: 'দেনা টাকার হিসাব। আপনার জীবনের দাম নয়।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'hero', physiology: calm, stage: { stretch: 0, mood: 0.5, poses: { hero: 'belly' } } },
        },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'hero', overlay: 'alone' },
        },
      ],
      note: 'ধার নেওয়া দোষ নয়। খেলার জন্য ধার, আর সেই ধার লুকানো, চাপটা বাড়ায়।',
    },
    {
      id: 'gm-wife',
      title: 'রওশন যা দেখেন',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: start(
        'dokan',
        'shelves',
        { mood: 0.55, away: ['by'], glow: ['bare'], poses: { hero: 'tired', near: 'gaze' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'স্ত্রী এলেন ভাত নিয়ে। দেখলেন, তাক খালি।', ev: [], cue: { ease: 5 } },
        { text: 'বাবুল চোখ সরালেন।', ev: ['emghs-family'], cue: { view: 'pair', stage: { poses: { hero: 'press', near: 'toRight' } } } },
        { text: 'বাইরে থেকে দেখা যায় এটুকুই। টাকা নেই, কথা নেই, রাতে আলো জ্বলে।', ev: ['emghs-family'], cue: { view: 'near' } },
        { text: 'লোকে হাসবে, জুয়াড়ির বউ বলবে। আমার দোষ ছিল?', ev: [], ...wife, cue: { stage: { poses: { hero: 'press', near: 'tired' } } } },
        {
          text: 'না। দোষ আপনার নয়। একা সামলাতেও হবে না।',
          ev: ['emghs-family'],
          cue: { view: 'pair', stage: { glow: ['bare', 'near'], poses: { hero: 'tired', near: 'toRight' } } },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'রওশন কী বললে বাবুল সত্যিটা বলতে পারেন?',
        options: [
          {
            text: 'সংসারটা শেষ করলে তুমি। মুখ দেখিও না।',
            fits: false,
            cue: { view: 'pair', stage: { ...pulled, away: ['by'], glow: ['bare', 'stream'], poses: { hero: 'wipe', near: 'toRight' } } },
            reply: 'রাগ হওয়াটা স্বাভাবিক। তবে দোষ শুনলে মানুষ আরও লুকায়, স্রোত আবার বাড়ে।',
            evidence: ['emghs-family'],
          },
          {
            text: 'কত টাকা, আজ সত্যি বলো। একসঙ্গে শোধ করব। আর এক টাকাও ওখানে না।',
            fits: true,
            cue: {
              view: 'pair',
              stage: { ...clear, mood: 0.2, away: ['by'], glow: ['thin', 'near'], poses: { hero: 'toLeft', near: 'offerRight' } },
            },
            reply: 'মানুষটার পাশে, খেলাটার পাশে নয়। কথাটায় দুটোই আছে।',
            evidence: ['emghs-family', 'nhs-gambling'],
          },
          {
            text: 'গয়না বেচে দিচ্ছি। কাউকে বোলো না।',
            fits: false,
            cue: {
              view: 'stream',
              stage: { ...pulled, away: ['by'], glow: ['bare', 'stream', 'throw'], poses: { hero: 'storm', near: 'sit' } },
            },
            reply: 'হাতে নগদ এলে টানটা ফিরে আসতে পারে। আগে তালিকা, তারপর একসঙ্গে শোধের পরিকল্পনা।',
            evidence: ['emghs-family'],
          },
        ],
      },
    },
    {
      id: 'gm-belief',
      title: 'কপাল খুললে',
      beat: 'belief',
      lens: 'outside',
      setting: 'rural',
      state: start(
        'dokan',
        'by',
        { mood: 0.45, away: ['near'], glow: ['thin'], poses: { hero: 'toRight', by: 'stand' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'বন্ধু বলে, কপাল খুললে এক দিনেই।', ev: [], cue: { ease: 5 } },
        {
          text: 'কপাল খোলার গল্প সবাই বলে। হারার গল্প কেউ বলে না।',
          ev: [],
          cue: { view: 'wide', stage: { mood: 0.6, glow: ['thin', 'stream', 'back'] } },
        },
        {
          text: 'হারার পর আরও খেললে টাকা ফেরে, এটা ভুল বিশ্বাস।',
          ev: ['rcpsych-gambling'],
          cue: { view: 'stream', stage: { glow: ['thin', 'stream'] } },
        },
        {
          text: 'কেউ বলে, এটা শুধু চরিত্রের দোষ। তওবা করলেই হবে।',
          ev: [],
          cue: { view: 'hero', stage: { glow: ['thin'], poses: { hero: 'tired', by: 'stand' } } },
        },
        {
          text: 'তওবা, নামাজ, প্রার্থনায় অনেকে জোর পান। সঙ্গে চিকিৎসাও নিন, দুটোয় বিরোধ নেই।',
          ev: ['nhs-gambling'],
          cue: { physiology: calm, stage: { mood: 0.3, poses: { hero: 'belly', by: 'stand' } } },
        },
        {
          text: 'বাংলাদেশে অনলাইন জুয়া আইনে শাস্তিযোগ্য। তবু চিকিৎসা চাইতে ভয় পাবেন না।',
          ev: ['asianews-gambling-2026'],
          cue: { view: 'wide', ease: 5, stage: { away: alone, poses: { hero: 'ground' } } },
        },
      ],
    },
    {
      id: 'gm-steps',
      title: 'স্রোতে পাঁচটা বস্তা',
      beat: 'steps',
      lens: 'inside',
      setting: 'rural',
      state: start(
        'dokan',
        'hero',
        { mood: 0.4, away: ['by'], glow: ['thin', 'stream'], poses: { hero: 'ground', near: 'toRight' } },
        { physiology: rising },
      ),
      segments: [
        {
          text: 'টান উঠলে আগে একটা ধীর শ্বাস। ফোনটা অন্য ঘরে।',
          ev: ['nhs-breathing', 'nhs-gambling'],
          cue: { ease: 6, stage: { poses: { hero: 'belly', near: 'toRight' } } },
        },
        { text: 'টান ঢেউয়ের মতো। ওঠে, আবার নামে। তখন কারও পাশে থাকুন।', ev: ['nhs-gambling', 'gho-urges'], cue: { view: 'pair' } },
        { text: 'হাত দিয়ে স্রোত ধরা যায় না। বাঁধ দেওয়া যায়।', ev: [], cue: { view: 'path', ease: 5, stage: { mood: 0.3 } } },
      ],
      interaction: {
        type: 'touch',
        prompt: 'পাঁচ জায়গায় স্পর্শ করে স্রোতে বাঁধ দিন।',
        note: 'কোনটা আগে, তা নিজেরা ঠিক করুন। সব এক দিনে নয়।',
        done: 'মেঝে শুকাল। বাঁধটা রোজ একটু দেখে রাখতে হবে।',
        cue: {
          view: 'path',
          physiology: calm,
          stage: { ...clear, away: ['by'], glow: ['thin'], poses: { hero: 'notice', near: 'toRight' } },
        },
        from: { mood: 0.4 },
        spots: [
          {
            mark: 'truth',
            name: 'একজনকে পুরো সত্যি',
            reply: 'কত গেছে, কার কাছে ধার। অর্ধেক নয়, পুরোটা। আজই একজনকে।',
            evidence: ['emghs-family', 'nhs-gambling'],
          },
          {
            mark: 'money',
            name: 'টাকার ভার অন্যের হাতে',
            reply: 'কিছুদিনের জন্য, দুজনের কথায়। খাওয়া বা চিকিৎসার টাকা আটকে রাখা নয়।',
            evidence: ['emghs-family'],
          },
          {
            mark: 'lure',
            name: 'অ্যাপ মুছে ফেলা',
            reply: 'অ্যাপ, গ্রুপ, নম্বর সব মুছুন। যেটা চোখে পড়ে, সেটাই টানে।',
            evidence: ['nhs-gambling', 'brevers-2013'],
          },
          {
            mark: 'debts',
            name: 'দেনার তালিকা',
            reply: 'খাতায় লিখলে ভয়টা মাপা যায়। আগে জরুরি দেনা। নতুন ধার নেওয়ার আগে কারও পরামর্শ নিন।',
            evidence: ['nhs-gambling', 'emghs-family', 'moneyhelper-gambling'],
          },
          {
            mark: 'counsel',
            name: 'কাউন্সেলিং',
            reply: 'কথা বলার চিকিৎসায় “আর একবার” ভাবনাটা চিনতে শেখা যায়।',
            evidence: ['rcpsych-gambling', 'nhs-gambling'],
          },
        ],
      },
    },
    {
      id: 'gm-help',
      title: 'কখন, কার কাছে',
      beat: 'help',
      lens: 'outside',
      setting: 'any',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'থামতে চেয়েও পারছেন না, দেনা বাড়ছে, ঘুম নেই। তখনই আসুন।', ev: ['nhs-gambling', 'rcpsych-gambling'], cue: { ease: 5 } },
        { text: 'লজ্জার কিছু নেই। কত টাকা, কত দিন, খুলে বলুন।', ev: ['rcpsych-gambling'], ...doctor, cue: { view: 'talk' } },
        {
          text: 'কথা বলার চিকিৎসা দিয়ে শুরু করি। মনমরা বা উদ্বেগ থাকলে সেটাও দেখি।',
          ev: ['rcpsych-gambling', 'nhs-gambling'],
          ...doctor,
          cue: { view: 'doctor' },
        },
        {
          text: 'মনোরোগ বিশেষজ্ঞ, মনোবিজ্ঞানী, বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন।',
          ev: ['nhs-gambling'],
          cue: { view: 'door', stage: { glow: ['door'] } },
        },
        {
          text: 'পরিবারের মানুষও নিজের জন্য আসতে পারেন।',
          ev: ['rcpsych-gambling', 'emghs-family'],
          cue: { view: 'pair', stage: { glow: ['near'] } },
        },
        {
          id: 'gm-help-5b',
          text: 'সন্তান চুপচাপ হয়ে যায়, নিজেকে দোষ দেয়। ওকে বলুন, এতে ওর কোনো দায় নেই।',
          ev: ['gho-families'],
          cue: { view: 'pair' },
        },
        {
          text: 'দেনার চাপে মরে যাওয়ার কথা মাথায় এলে দেরি নয়। আজই, এখনই ৯৯৯।',
          ev: ['bd-999', 'nhs-suicidal-thoughts'],
          cue: { view: 'pair', overlay: 'emergency', stage: { glow: [] } },
        },
        {
          text: 'কেউ এমন বললে পাশে থাকুন, সরাসরি জিজ্ঞেস করুন, একা রাখবেন না।',
          ev: ['nhs-helping-others', 'who-suicide'],
          cue: { view: 'pair', overlay: 'alone' },
        },
      ],
    },
    {
      id: 'gm-close',
      title: 'শাটার উঠল',
      beat: 'hope',
      lens: 'outside',
      setting: 'rural',
      state: start('khola', 'wide', { away: ['by'], glow: ['thin'], poses: { hero: 'sit', near: 'toRight' } }, { physiology: calm }),
      segments: [
        { text: 'কয়েক মাস পর। সকালে শাটার উঠেছে।', ev: [], cue: { ease: 6 } },
        { text: 'তাক পুরো ভরেনি। দেনাও শেষ হয়নি।', ev: [], cue: { view: 'shelves', ease: 5 } },
        {
          text: 'টান এখনো আসে। দেনা শোধ হলেও আসতে পারে।',
          ev: ['emghs-family'],
          cue: { view: 'hero', stage: { poses: { hero: 'belly', near: 'toRight' } } },
        },
        {
          text: 'আজ আসেনি। আজকেরটা লিখে রাখলাম।',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { poses: { hero: 'gaze', near: 'toRight' } } },
        },
        {
          text: 'চা খাবে? হিসাবটা দুজনে মিলাই।',
          ev: [],
          ...wife,
          cue: { view: 'pair', ease: 6, stage: { glow: ['thin', 'near'], poses: { hero: 'toLeft', near: 'offerRight' } } },
        },
      ],
    },
  ],
  casting: { chamber: { hero: 'tanvir', near: 'jamila' } },
  keyTerms: [
    {
      term: 'জুয়ার আসক্তি',
      en: 'Gambling disorder',
      meaning: 'ক্ষতি জেনেও খেলা থামাতে না পারা। টাকা, ঘুম, সম্পর্ক, মন সবখানে চাপ পড়ে। চিকিৎসা আছে।',
      evidence: ['rcpsych-gambling', 'who-gambling'],
    },
    {
      term: 'হারানো টাকার পেছনে ছোটা',
      en: 'Chasing losses',
      meaning: 'হারানো টাকা তুলতে আরও খেলা। এটাই সবচেয়ে চেনা ফাঁদগুলোর একটা।',
      evidence: ['rcpsych-gambling', 'campbell-2008'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'হেরেও মন কেন আবার খেলতে চায়?',
      options: ['মাঝে মাঝে জেতাটা মনকে আটকে রাখে', 'এবার জেতার পালা বলে', 'মানুষটা লোভী বলে'],
      answer: 0,
      explain: 'কখন মিলবে জানা না থাকলে আশা নেভে না। আগের হার পরের বার জেতার সুযোগ বাড়ায় না।',
      scene: 'gm-brain',
      evidence: ['brevers-2013', 'rcpsych-gambling'],
    },
    {
      id: 'q2',
      question: 'ঘরের কেউ আটকে গেলে আগে কী করবেন?',
      options: ['চুপচাপ সব দেনা শোধ করে দেবেন', 'দোষ না দিয়ে পুরো হিসাবটা একসঙ্গে লিখবেন', 'পাড়ায় জানিয়ে লজ্জা দেবেন'],
      answer: 1,
      explain: 'শান্তভাবে সত্যিটা জানা, কিছুদিন টাকার ভার নেওয়া, আর সাহায্য নেওয়া। লজ্জা দিলে লুকানো বাড়ে।',
      scene: 'gm-wife',
      evidence: ['emghs-family', 'nhs-gambling'],
    },
  ],
  today: 2,
  summary: [
    { text: 'হারানো টাকা তোলার তাড়াই ফাঁদ।', still: 'gm-onset-4' },
    { text: 'মাঝে মাঝে জেতা মনকে আটকে রাখে।', still: 'gm-brain-2' },
    { text: 'আজই একজনকে পুরো সত্যি বলুন।', still: 'gm-wife-5' },
    { text: 'দেনা জীবনের দাম নয়। আজই বলুন।', still: 'gm-knock-6' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'কোনো সাইট, অ্যাপ, খেলা, নিয়ম বা টাকার অঙ্ক দেখানো বা বলা হয়নি। ফোনটা উপুড় হয়ে থাকে।',
    'দেনা আর আত্মহত্যার চিন্তার অংশ বিশেষজ্ঞ আগে দেখবেন। কোনো উপায়ের কথা নেই।',
    'টাকার ভার নেওয়া যেন নিয়ন্ত্রণ বা নির্যাতন না হয়, তা বলা আছে। কথাটা যথেষ্ট কি না, বিশেষজ্ঞ দেখবেন।',
    'আইনের কথাটা সংবাদ থেকে নেওয়া। একজন আইনজীবী দেখে ঠিক করবেন।',
    'বাংলাদেশে কত মানুষ এতে আটকে আছেন, তার নির্ভরযোগ্য হিসাব পাওয়া যায়নি, তাই বিশ্বের হিসাব দেওয়া হয়েছে।',
    'সেরে ওঠার কোনো কথা দেওয়া হয়নি।',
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
    { version: '0.1.0', date: '2026-12-23', note: 'বাবুলের গল্পের প্রথম খসড়া। চালিয়ে দেখা হয়নি। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' },
    { version: '0.2.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: gm-help-5b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
  ],
};
