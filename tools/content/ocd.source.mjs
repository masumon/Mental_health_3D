// Authoring source: Naim at the tap. The pictures carry the story and the voice explains.
// Script outline: research topic T25. People and lines are composed examples, and the app says so.
import { leave, moment } from './body.mjs';
import { back, brain, calm, inner, into, person, rising, start } from './shared.mjs';

const uneasy = { heartRate: 88, breathRate: 17, breathDepth: 0.45, tension: 0.3 };
const friend = { voice: 'companion', who: 'near' };
const waiting = { voice: 'other', who: 'mate' };
const doctor = { voice: 'other', who: 'doctor' };
const alone = { away: ['near', 'mate'] };
const beside = { away: ['mate'] };
const atDoor = { away: ['near'] };

export default {
  schemaVersion: '1.1.0',
  id: 'ocd',
  version: '0.5.0',
  title: 'খচখচে চিন্তা ও বারবার করা (OCD)',
  subtitle: 'নাঈমের কল',
  audience: 'যাঁর মনে একই চিন্তা বারবার ফেরে, আর যিনি তাঁর পাশে থাকেন',
  ages: ['teen', 'adult'],
  contentNote: 'এখানে বারবার হাত ধোয়া আর মনের খচখচে ভয় আছে। অস্বস্তি লাগলে থামুন, বা পরে আসুন। নাঈম বানানো চরিত্র।',
  objectives: ['খচখচে চিন্তা আর বারবার করার চক্রটা চেনা', 'চিন্তা আসা আর মানুষটার চরিত্র যে এক নয়', 'কাছের মানুষ কীভাবে পাশে থাকবেন, আর কখন ডাক্তার'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'oc-onset', title: 'কলটা বন্ধ হয় না', beat: 'onset', lens: 'inside', setting: 'urban',
      state: start('kol', 'wide', atDoor),
      segments: [
        { text: 'ভোর হচ্ছে। ঢাকার এক মেস। নাঈম হাত ধুচ্ছে।', ev: [], cue: { ease: 4 } },
        { text: 'হাত পরিষ্কার হয়ে গেছে অনেক আগেই।', ev: ['nhs-ocd-symptoms'], cue: { view: 'hands' } },
        { text: 'তবু কলটা বন্ধ হয় না।', ev: ['nhs-ocd-symptoms'], cue: { view: 'side', stage: { glow: ['tap'] } } },
        { text: 'নাঈম, নামাজের সময় যাচ্ছে।', ev: [], ...waiting, cue: { view: 'mate', stage: { glow: [] } } },
        { text: 'আর একবার। এইবারই শেষ।', ev: ['nhs-ocd-symptoms'], ...inner, cue: { view: 'face', physiology: uneasy, ease: 5, stage: { thoughts: ['আর একবার'], mood: 0.15 } } },
      ],
    },
    {
      id: 'oc-body', title: 'হাত জ্বলে, বুক কাঁপে', beat: 'body', lens: 'inside', setting: 'urban',
      state: start('kol', 'hands', { ...alone, glow: ['hot-hands'], mood: 0.1 }, { physiology: uneasy }),
      segments: [
        { text: 'এত পানি আর সাবানে চামড়া শুকিয়ে ফেটে গেছে। জ্বলে।', ev: ['nhs-wales-dermatitis'] },
        { text: 'থামতে গেলেই বুক ধড়ফড়।', ev: ['nhs-ocd-symptoms', 'openstax-ans'], cue: { view: 'body', physiology: rising, ease: 5, stage: { glow: ['hot-chest'], poses: { hero: 'standing' } } } },
        { text: 'চলুন, ভেতরে দেখি।', ev: [], cue: into('person', person, { glow: [] }) },
        { text: 'মন বলছে, বিপদ এখনো আছে। শরীর সেটা মেনে তৈরি হয়ে থাকে।', ev: ['openstax-ans', 'nhs-ocd-symptoms'], cue: { paths: ['sympathetic'] } },
        { text: 'এই অস্বস্তি বানানো নয়। তাই সে আবার কলের কাছে যায়।', ev: ['nhs-ocd-symptoms'], cue: back('side', { poses: { hero: 'wash' } }) },
      ],
    },
    {
      id: 'oc-thorn', title: 'ছোট একটা কাঁটা', beat: 'thoughts', lens: 'inside', setting: 'urban',
      state: start('kol', 'thorn', { ...alone, poses: { hero: 'standing' }, stretch: 0.35, mood: 0.15 }, { physiology: uneasy }),
      segments: [
        { text: 'ঠিকমতো হলো তো?', ev: ['nhs-ocd-symptoms'], ...inner, cue: { ease: 3 } },
        { text: 'ভেতরে যেন একটা কাঁটা ঘুরছে।', ev: ['nhs-ocd-symptoms'], cue: { stage: { stretch: 0.6 } } },
        { text: 'ধুলে কাঁটা প্রায় থেমে যায়।', ev: ['nhs-ocd-symptoms'], cue: { ease: 5, physiology: calm, stage: { stretch: 0.12, mood: 0, poses: { hero: 'wash' } } } },
        { text: 'একটু পরেই আবার ঘোরে।', ev: ['nhs-ocd-symptoms'], cue: { physiology: uneasy, stage: { stretch: 0.75, mood: 0.2, poses: { hero: 'standing' } } } },
        { text: 'যতবার ধোয়া, কাঁটার পথ তত গভীর।', ev: ['mind-ocd-friends', 'cntw-ocd'], cue: { physiology: rising, stage: { stretch: 1, mood: 0.3 } } },
      ],
      interaction: {
        type: 'compare', prompt: 'ধোয়ার পরপর আর একটু পরে, দুটো মিলিয়ে দেখুন।',
        a: { label: 'ধোয়ার পরপর', physiology: calm }, b: { label: 'একটু পরে', physiology: rising },
        cue: { view: 'thorn', stage: { stretch: 0.5, poses: { hero: 'standing' } } },
      },
      note: 'কাঁটা একটা উপমা। হৃৎস্পন্দনের সংখ্যাগুলো শুধু বোঝানোর জন্য নেওয়া উদাহরণ।',
    },
    {
      id: 'oc-brain', title: 'বিপদ কেটে যাওয়ার খবর', beat: 'clear-thinking', lens: 'inside', setting: 'urban',
      state: start('kol', 'face', { ...alone, poses: { hero: 'standing' }, stretch: 0.6 }, { physiology: uneasy }),
      segments: [
        { text: 'চোখ দেখছে, হাত পরিষ্কার।', ev: ['nhs-ocd-symptoms'], cue: { view: 'hands' } },
        { text: 'মস্তিষ্কে একটা খবর আসার কথা, বিপদ কেটে গেছে।', ev: ['shephard-2021'], cue: { ...into('network', brain, { stretch: 0 }), cut: 1, highlight: ['prefrontal'] } },
        { text: 'গবেষকদের ধারণা, OCD-তে এই খবরটা জোর পায় না।', ev: ['shephard-2021'], cue: { paths: ['threat-network'], highlight: ['prefrontal', 'amygdala'] } },
        { text: 'তাই ভয়টা থেকে যায়, আর হাত আবার কলের দিকে যায়।', ev: ['shephard-2021', 'nhs-ocd-symptoms'], cue: { view: 'brain' } },
        { text: 'জোর করে বললেই থামে না। এটা একগুঁয়েমি নয়।', ev: ['nhs-ocd-symptoms', 'nhs-wales-ocd'], cue: back('face', { stretch: 0.5 }) },
      ],
      note: 'ছবিটা সরল করা। OCD কেন হয়, তা এখনো পুরোপুরি জানা যায়নি।',
    },
    {
      id: 'oc-outside', title: 'বাইরে থেকে', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('kol', 'door', { ...atDoor, poses: { hero: 'wash' } }, { physiology: uneasy }),
      segments: [
        { text: 'তুই তো একটু বেশিই পরিষ্কার!', ev: [], ...waiting, cue: { view: 'mate' } },
        { text: 'সবাই হাসে। কেউ কাঁটাটা দেখে না।', ev: ['mind-ocd-friends'], cue: { view: 'wide', stage: { stretch: 0.7, mood: 0.15 } } },
        { id: 'oc-outside-2b', text: 'ঠাট্টা নয়। জিজ্ঞেস করুন, "ভেতরে কী চলছে?" তারপর শুনুন।', ev: ['mind-ocd-friends'], cue: { view: 'door' } },
        { text: 'নাঈম পরিষ্কার থাকতে ভালোবাসে বলে ধোয় না। ভয়টা থামাতে ধোয়।', ev: ['nhs-ocd-symptoms'], cue: { view: 'hands' } },
        { text: 'লজ্জায় সে কাউকে বলেও না।', ev: ['mind-ocd-friends'], cue: { view: 'face', stage: { poses: { hero: 'standing' }, stretch: 0.4 } } },
        { text: 'কারও ধোয়া। কারও আবার অন্য কিছু।', ev: ['nhs-ocd-symptoms'], cue: { view: 'body' } },
        { id: 'oc-outside-5b', text: 'কেউ টান সামলাতে না পেরে নিজের চুল ছেঁড়েন, চামড়া খোঁটেন। থেরাপিতে তা কমানো শেখা যায়।', ev: ['nhs-hair-pulling', 'nhs-skin-picking'], cue: { view: 'face' } },
        { id: 'oc-outside-5c', text: 'কেউ কিছুই ফেলতে পারেন না। ঘর ভরে যায়, তবু পারেন না। এরও চিকিৎসা আছে।', ev: ['nhs-hoarding'], cue: { view: 'wide' } },
      ],
      interaction: {
        type: 'recognise', prompt: 'আপনার কাঁটাটা কোথায় আটকায়?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'তালা বা চুলা বারবার দেখা', cue: { view: 'door', stage: { glow: ['door'], stretch: 0.4 } }, reply: 'দু-একবার দেখা স্বাভাবিক। দেখেও মন না মানলে, আর দিন আটকে গেলে, কাউকে বলুন।', evidence: ['nhs-ocd-symptoms'] },
          { text: 'বারবার ধোয়া', cue: { view: 'hands', stage: { glow: ['water'], stretch: 0.4 } }, reply: 'হাত পরিষ্কার, তবু মন মানে না। কষ্টটা হাতে নয়, খচখচে ভয়টায়।', evidence: ['nhs-ocd-symptoms'] },
          { text: 'বারবার গোনা বা সাজানো', cue: { view: 'side', stage: { glow: ['soap'], stretch: 0.4 } }, reply: 'ঠিক না হওয়া পর্যন্ত ছাড়তে না পারা, এটাও একই চক্র হতে পারে।', evidence: ['nhs-ocd-symptoms'] },
          { text: 'অদ্ভুত চিন্তা, বলতে লজ্জা', cue: { view: 'face', stage: { glow: [], stretch: 0.6 } }, reply: 'না চাইতেই এমন চিন্তা প্রায় সবার আসে। চিন্তা এলেই আপনি তা করবেন, এমন নয়।', evidence: ['nhs-ocd-symptoms'] },
        ],
      },
    },
    {
      id: 'oc-belief', title: 'ঈমান দুর্বল?', beat: 'belief', lens: 'inside', setting: 'urban',
      state: start('kol', 'mat', { ...alone, poses: { hero: 'standing' }, glow: ['mat'] }),
      segments: [
        { text: 'আমার ঈমান দুর্বল, তাই এমন চিন্তা আসে।', ev: ['chowdhury-2016'], ...inner, cue: { ease: 4 } },
        { text: 'না। যে মানুষ মন দিয়ে নামাজ পড়তে চায়, তারও এমন হতে পারে।', ev: ['iocdf-islam'], cue: { view: 'face', stage: { glow: [], stretch: 0.4 } } },
        { text: 'না চাইতেই যে চিন্তা আসে, সেটা আপনার চরিত্র নয়।', ev: ['nhs-ocd-symptoms', 'iocdf-islam'], cue: moment('a-thought', { labels: [], stage: { ...alone, stretch: 0, poses: { hero: 'standing' } } }) },
        { text: 'এমন অনাহূত চিন্তা প্রায় সবার মনেই কখনো না কখনো আসে।', ev: ['nhs-ocd-symptoms'], cue: leave('street', { ...alone, stretch: 0 }) },
        { text: 'নামাজও চলবে, চিকিৎসাও চলবে। আলেমের সঙ্গে কথা বলা যায়, তবে একই প্রশ্ন বারবার নয়।', ev: ['iocdf-islam'], cue: { view: 'mat', stage: { glow: ['mat'] } } },
      ],
    },
    {
      id: 'oc-friend', title: 'রাফি পাশে বসল', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('mess', 'pair', { away: ['mate'], poses: { hero: 'tired', near: 'listen' } }, { physiology: uneasy }),
      segments: [
        { text: 'সেদিন রাতে নাঈম রাফিকে সব বলল।', ev: ['nhs-ocd-symptoms'], cue: { ease: 4 } },
        { text: 'আমার হাত ঠিকমতো পরিষ্কার হয়েছে তো?', ev: ['nhs-ocd-symptoms'], voice: 'other', who: 'hero', cue: { view: 'face', stage: { thoughts: ['হয়েছে তো?'] } } },
        { text: 'হয়েছে বললে একটু শান্তি লাগে। একটু পরে আবার জিজ্ঞেস করতে হয়।', ev: ['mind-ocd-friends'], cue: moment('fear-loop', { stage: { ...beside, poses: { hero: 'tired', near: 'listen' } } }) },
        { text: 'উত্তরটা আবার দেব না, এতে তোর কষ্ট বাড়ে। কিন্তু আমি পাশে বসছি।', ev: ['mind-ocd-friends'], ...friend, cue: leave('pair', { ...beside, thoughts: [], poses: { hero: 'toLeft', near: 'toRight' } }, { body: 'alert' }) },
        { text: 'কথাটা দুজনে আগে থেকে ঠিক করে নিলে ভালো। নরম করে বুঝিয়ে বলুন।', ev: ['mind-ocd-friends'], cue: { view: 'face', physiology: calm, ease: 8, stage: { poses: { hero: 'hear' } } } },
      ],
      interaction: {
        type: 'say', prompt: 'আপনি রাফির জায়গায় হলে কী বলতেন?',
        options: [
          { text: 'হয়েছে রে বাবা, একশোবার বললাম!', fits: false, cue: { view: 'pair', stage: { poses: { hero: 'tired', near: 'shrug' } } }, reply: 'রাগও হলো, উত্তরও দেওয়া হলো। কাঁটাটা রয়েই গেল।', evidence: ['mind-ocd-friends'] },
          { text: 'ভয়টা আবার এসেছে, না? আমি আছি।', fits: true, cue: { view: 'pair', stage: { poses: { hero: 'toLeft', near: 'toRight' } } }, reply: 'ভয়টাকে নাম দিলেন, উত্তর দিলেন না। সে আর একা নয়।', evidence: ['mind-ocd-friends'] },
          { text: 'সব মনের বানানো, ভাবিস না।', fits: false, cue: { view: 'pair', stage: { poses: { hero: 'tired', near: 'shrug' } } }, reply: 'তার কাছে ভয়টা সত্যি। এমন কথায় সে চুপ হয়ে যেতে পারে।', evidence: ['mind-ocd-friends'] },
          { text: 'ডাক্তারের কাছে আমি সঙ্গে যাব?', fits: true, cue: { view: 'pair', stage: { poses: { hero: 'toLeft', near: 'toRight' } } }, reply: 'প্রথমবার যেতে লজ্জা লাগে। পাশে একজন থাকলে পথটা সহজ হয়।', evidence: ['nhs-wales-ocd', 'nhs-helping-others'] },
        ],
      },
    },
    {
      id: 'oc-doctor', title: 'ডাক্তারের ঘরে', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'এই কষ্টের একটা নাম আছে, OCD। চিকিৎসাও আছে।', ev: ['nhs-ocd-treatment'], ...doctor, cue: { view: 'doctor' } },
        { id: 'oc-doctor-1b', text: 'কেন হয়, পুরো জানা নেই। এটা চরিত্রের দোষ নয়।', ev: ['nhs-wales-ocd', 'nhs-ocd-symptoms'], ...doctor, cue: moment('a-thought', { labels: [], stage: {} }) },
        { text: 'একে বলে ERP। ভয়টার সামনে একটু একটু করে দাঁড়াবেন, আর বারবার করাটা কমাবেন।', ev: ['nhs-ocd-treatment'], ...doctor, cue: leave('talk') },
        { text: 'সবচেয়ে কম ভয়টা আগে। প্রশিক্ষিত থেরাপিস্ট পাশে থাকেন।', ev: ['nhs-ocd-treatment'], cue: { view: 'pair' } },
        { text: 'দরকার হলে ওষুধ, ডাক্তারের পরামর্শে। কাজ বুঝতে ১২ সপ্তাহও লাগতে পারে, নিজে বন্ধ করবেন না।', ev: ['nhs-ocd-treatment'], cue: { view: 'face' } },
        { text: 'দিনের অনেকটা সময় গেলে, বা পড়া, নামাজ, সম্পর্ক আটকে গেলে দেরি নয়।', ev: ['nhs-ocd-symptoms', 'nhs-wales-ocd'], cue: { view: 'side', ease: 4, stage: { place: 'kol', ...alone, glow: ['tap'], stretch: 0.5, poses: { hero: 'wash' } } } },
        { text: 'সাহায্য ছাড়া এটা সাধারণত কমে না।', ev: ['nhs-wales-ocd'], cue: { view: 'pair', stage: { place: 'chamber', away: [], poses: { hero: 'hear', near: 'offerRight' } } } },
        { id: 'oc-doctor-6b', text: 'অনেকের শুরু হয় শৈশবের শেষ থেকে তরুণ বয়সে। শিশু নিজে না-ও বুঝতে পারে, বড়রা খেয়াল করুন।', ev: ['nimh-ocd-2023'], cue: { view: 'talk' } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'pair', overlay: 'alone', stage: { poses: { hero: 'tired', near: 'offerRight' } } } },
        { text: 'মনোরোগ বিশেষজ্ঞ, মনোবিজ্ঞানী, বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন।', ev: ['nhs-wales-ocd', 'nhs-ocd-treatment'], cue: { view: 'door', stage: { glow: ['door'] } } },
      ],
    },
    {
      id: 'oc-steps', title: 'কলটা বন্ধ, কাঁটাটা আছে', beat: 'steps', lens: 'inside', setting: 'urban',
      state: start('kol', 'pair', { ...beside, poses: { hero: 'heed' }, stretch: 0.6 }, { physiology: uneasy }),
      segments: [
        { text: 'কয়েক সপ্তাহ পর। থেরাপিস্টের সঙ্গে ঠিক করা একটা ছোট ধাপ।', ev: ['nhs-ocd-treatment'], cue: { ease: 4 } },
        { text: 'একবার ধোয়া। তারপর কল বন্ধ।', ev: ['nhs-ocd-treatment'], cue: { view: 'hands', stage: { glow: ['tap'], poses: { hero: 'standing' } } } },
        { text: 'কাঁটাটা জোরে ঘোরে। সে জানে, ঘুরবে।', ev: ['nhs-ocd-treatment', 'cntw-ocd'], cue: { view: 'thorn', physiology: rising, stage: { glow: [], stretch: 0.9 } } },
        { text: 'কিছু না করলেও অস্বস্তিটা একসময় নামতে থাকে।', ev: ['cntw-ocd', 'nhs-ocd-treatment'], cue: { physiology: calm, ease: 12, stage: { stretch: 0.4 } } },
        { text: 'একা একা সব এক দিনে বন্ধ করতে যাবেন না। ছোট ধাপ, পাশে মানুষ।', ev: ['nhs-ocd-treatment'], cue: { view: 'pair', stage: { poses: { hero: 'heed' } } } },
      ],
      interaction: {
        type: 'touch', prompt: 'কাঁটাটা ঘুরুক। আপনি সকালটা ফিরিয়ে আনুন, চারটা জিনিস ছুঁয়ে।',
        note: 'এটা চিকিৎসার অনুশীলন নয়, শুধু ধারণাটা দেখানো।',
        done: 'কাঁটাটা একটু আছে। দিনটাও এগোচ্ছে।',
        cue: { view: 'wide', stage: { ...beside, poses: { hero: 'standing', near: 'free' } } },
        from: { stretch: 1, mood: 0.35, pale: 0.5 },
        spots: [
          { mark: 'tap', name: 'কল', reply: 'কলটা একবারেই বন্ধ হলো।', evidence: ['nhs-ocd-treatment'], cue: { view: 'wide' } },
          { mark: 'towel', name: 'গামছা', reply: 'হাত মোছা হলো। আর ফিরে দেখা নয়।', evidence: ['nhs-ocd-treatment'], cue: { view: 'wide' } },
          { mark: 'near', name: 'রাফি', reply: 'রাফি কিছু জিজ্ঞেস করল না। শুধু পাশে দাঁড়াল।', evidence: ['mind-ocd-friends'], cue: { view: 'wide' } },
          { mark: 'mat', name: 'জায়নামাজ', reply: 'মনে খচখচ আছে। তবু নামাজে দাঁড়ানো যায়।', evidence: ['iocdf-islam'], cue: { view: 'wide' } },
        ],
      },
    },
    {
      id: 'oc-close', title: 'একবারেই হয়', beat: 'hope', lens: 'inside', setting: 'urban',
      state: start('kol', 'pair', { ...beside, poses: { hero: 'free', near: 'free' }, stretch: 0.12 }),
      segments: [
        { text: 'কাঁটাটা কোনো কোনো দিন এখনো ঘোরে।', ev: ['nhs-ocd-treatment'], cue: { ease: 4 } },
        { text: 'তবে সেটাই আর ঠিক করে না, নাঈম কী করবে।', ev: ['nhs-ocd-treatment'], cue: { view: 'street', stage: { away: ['near', 'mate'], stretch: 0 } } },
        { text: 'চল, আজ একসঙ্গে যাই।', ev: [], ...friend, cue: { view: 'pair', stage: { ...beside, poses: { hero: 'heed' } } } },
        { text: 'এমন আরও অনেকের হয়। বলা যায়, সাহায্যও আছে।', ev: ['nhs-ocd-treatment', 'chowdhury-2016'], cue: { view: 'wide', stage: { poses: { hero: 'free' } } } },
      ],
    },
  ],
  casting: { mess: { hero: 'imran', mate: null, near: 'rafi' }, chamber: { hero: 'imran', near: 'rafi' } },
  keyTerms: [
    { term: 'খচখচে চিন্তা', en: 'Obsession', meaning: 'না চাইতেই বারবার ফিরে আসা চিন্তা, ছবি বা তাড়না, যা অস্বস্তি বা ভয় আনে।', evidence: ['nhs-ocd-symptoms', 'nhs-wales-ocd'] },
    { term: 'বারবার করা', en: 'Compulsion', meaning: 'সেই অস্বস্তি থামাতে একই কাজ বারবার করা, হাতে বা মনে মনে।', evidence: ['nhs-ocd-symptoms', 'nhs-wales-ocd'] },
    { term: 'ERP', en: 'Exposure and response prevention', meaning: 'থেরাপিস্টের সঙ্গে ধাপে ধাপে ভয়টার সামনে দাঁড়ানো, আর বারবার করাটা কমানো।', evidence: ['nhs-ocd-treatment'] },
  ],
  checks: [
    { id: 'q1', question: 'প্রিয়জন একই কথা বারবার জিজ্ঞেস করলে কী ভালো?', options: ['প্রতিবার নিশ্চয়তা দেওয়া', 'আগে ঠিক করে নিয়ে উত্তর না দেওয়া, তবে পাশে থাকা', 'হেসে উড়িয়ে দেওয়া'], answer: 1, explain: 'নিশ্চয়তায় একটু স্বস্তি আসে, পরে চক্রটা বাড়ে।', scene: 'oc-friend', evidence: ['mind-ocd-friends'] },
    { id: 'q2', question: 'মনে খারাপ চিন্তা এলে এর মানে কী?', options: ['মানুষটা খারাপ', 'সে কাজটা করবেই', 'না চাইতেও এমন চিন্তা প্রায় সবার আসে'], answer: 2, explain: 'চিন্তা আসা আর কাজ করা এক নয়।', scene: 'oc-belief', evidence: ['nhs-ocd-symptoms'] },
  ],
  summary: [
    { text: 'বারবার করলে স্বস্তি আসে, থাকে না।', still: 'oc-thorn-5' },
    { text: 'না চাওয়া চিন্তা আপনার চরিত্র নয়।', still: 'oc-belief-3' },
    { text: 'বারবার উত্তর নয়, পাশে থাকুন।', still: 'oc-friend-4' },
    { text: 'দিন আটকে গেলে ডাক্তার দেখান। চিকিৎসা আছে।', still: 'oc-doctor-3' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'ERP শুধু ধারণা হিসেবে দেখানো। একা করতে বলা হয় না, প্রশিক্ষিত থেরাপিস্টের কথা কণ্ঠে আছে। কতটুকু দেখানো নিরাপদ, তা বিশেষজ্ঞ দেখবেন।',
    'নামাজ আর অজুর অংশে ধর্মীয় বিধান বলা হয়নি। একজন আলেমও অংশটা দেখবেন।',
    'না চাওয়া চিন্তার কোনো ভয়ংকর উদাহরণ দেওয়া হয়নি। ওষুধের নামও নেওয়া হয়নি।',
    'কাঁটা একটা উপমা। মস্তিষ্কের ব্যাখ্যাকে গবেষকদের ধারণা বলা হয়েছে, নিশ্চিত কারণ নয়।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'নাঈমের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.1', date: '2026-12-23', note: 'ফাঁক পূরণের নতুন কথা যোগ: কোথায় যাবেন, অনেকের হয়, ছোটদের কেমন হয়। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.3.0', date: '2026-12-23', note: 'চুল ছেঁড়া, চামড়া খোঁটা আর জিনিস জমানোর কথা যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.4.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: oc-doctor-1b, oc-outside-2b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.5.0', date: '2026-12-24', note: 'ভুল ধারণা আর ডাক্তারের দৃশ্যে একই ছবি বারবার আসে না, ভেতরের ছবি যোগ হয়েছে। কোনো বিশেষজ্ঞ দেখেননি।' }],
};
