// Authoring source: one night with Rakib. The pictures carry the story and the voice explains;
// nothing here is meant to be read as a page. Script outline: research topic T01.
// People and lines are composed examples. The app says so, and they are nobody's testimony.
import { moment, sourcesOf } from './body.mjs';
import { calm, rising, high, all, CORTEX, outside, person, chest, lungs, brain, through, into, back, start, inner } from './shared.mjs';

const tanvir = { voice: 'companion', who: 'near' };

export default {
  schemaVersion: '1.1.0',
  id: 'panic-inside',
  version: '0.5.0',
  title: 'প্যানিক অ্যাটাক',
  subtitle: 'রাকিবের এক রাত',
  audience: 'যাঁর এমন হয়, আর যিনি তাঁর পাশে থাকেন',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'এখানে প্যানিকের কয়েকটা মিনিট ভেতর থেকে দেখানো হয়েছে। অস্বস্তি লাগলে থামুন, বা পরে আসুন। রাকিব বানানো চরিত্র।',
  objectives: ['প্যানিকের সময় শরীর ও মনে কী হয়', 'নিজে কী করবেন, পাশে থাকলে কী বলবেন', 'কখন ডাক্তার দেখাবেন'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'in-onset', title: 'হঠাৎ শুরু', beat: 'onset', lens: 'inside', setting: 'urban',
      state: start('mess', 'wide', { away: ['near'] }),
      segments: [
        { text: 'রাত। ঢাকার একটা মেস। রাকিব চাকরির পরীক্ষার পড়া পড়ছে।', ev: [], cue: { ease: 4 } },
        { text: 'সব ঠিকঠাকই ছিল। হঠাৎ কলমটা থেমে গেল।', ev: ['nhs-wales-panic'], cue: { view: 'desk', physiology: rising, ease: 5, stage: { poses: { hero: 'startle' }, mood: 0.25 } } },
        { text: 'আবার কী হলো আমার?', ev: ['nhs-wales-panic'], ...inner, cue: { view: 'face', physiology: high, ease: 5, narrow: 0.2 } },
        { text: 'বুক ধড়ফড় করছে।', ev: ['nhs-anxiety-fear-panic', 'nhs-wales-panic'], cue: { view: 'from', narrow: 0, stage: { poses: { hero: 'storm' }, mood: 0.4 } } },
        { id: 'in-onset-4b', text: 'হাত ঘামছে, ঝিনঝিন করছে।', ev: ['nhs-anxiety-fear-panic', 'nhs-wales-panic', ...sourcesOf('nerve-rush')], cue: { ...moment('nerve-rush'), physiology: high } },
        { text: 'এই কষ্ট সত্যি। রাকিব ভান করছে না।', ev: ['nhs-wales-panic', 'mccorry-2007'], cue: back('face') },
        { text: 'প্রথমবার এমন হলে দেরি না করে ডাক্তার দেখান।', ev: ['nhs-chest-pain', 'nice-cg113-public'], cue: { view: 'wide', narrow: 0 } },
        { text: 'বুকে চাপ ধরলে, বুকব্যথা না কমলে, তীব্র শ্বাসকষ্ট হলে বা কেউ জ্ঞান হারালে প্যানিক ধরে নেবেন না। এখনই ৯৯৯।', ev: ['nhs-heart-attack', 'nhs-chest-pain', 'bd-999'], cue: { overlay: 'emergency' } },
      ],
    },
    {
      id: 'in-body', title: 'বুকের ভেতরে', beat: 'body', lens: 'inside', setting: 'urban',
      state: start('mess', 'chest', { away: ['near'], poses: { hero: 'storm' }, mood: 0.4 }, { physiology: high }),
      segments: [
        { text: 'চলুন, রাকিবের বুকের ভেতরে যাই।', ev: [], cue: into('torso', person) },
        { text: 'হৃৎপিণ্ড জোরে চলছে। তবু তার নিজের একটা তাল আছে।', ev: ['mccorry-2007', 'openstax-heart'], cue: { view: 'heart', parts: chest } },
        { text: 'শরীর ধরে নিয়েছে, সামনে বিপদ। তাই দৌড়ানোর জন্য তৈরি হচ্ছে।', ev: ['openstax-ans', 'mccorry-2007'], cue: { view: 'person', parts: person, paths: ['sympathetic', 'motor'] } },
        { text: 'শ্বাস ছোট আর দ্রুত। তাতে মাথা হালকা লাগতে পারে, হাত ঝিনঝিন করতে পারে।', ev: ['msd-hyperventilation', 'meuret-ritz-2010'], cue: { view: 'breathing', parts: lungs, paths: [] } },
        { text: 'অথচ ঘরে আগুন লাগেনি। কেউ তাড়াও করছে না।', ev: ['nhs-wales-panic'], cue: back('wide', { mood: 0.2 }) },
      ],
      note: 'রেখাগুলো স্নায়ুপথের নকশা, সঠিক অবস্থান নয়।',
    },
    {
      id: 'in-thoughts', title: 'ঘরটা ছোট হয়ে আসে', beat: 'thoughts', lens: 'inside', setting: 'urban',
      state: start('mess', 'face', { away: ['near', 'mate'], poses: { hero: 'storm' }, mood: 0.5, stretch: 0.2 }, { physiology: high, narrow: 0.3 }),
      segments: [
        { text: 'আমি মরে যাচ্ছি।', ev: ['ohst-2018', 'nhs-wales-panic'], ...inner, cue: { stage: { thoughts: ['মরে যাচ্ছি'] } } },
        { text: 'দম বন্ধ হয়ে যাচ্ছে।', ev: ['nhs-anxiety-fear-panic', 'baker-2022'], ...inner, cue: { ...into('breathing', lungs, { stretch: 0.5 }), narrow: 0 } },
        { text: 'এখান থেকে পালাতে হবে।', ev: ['baker-2022', 'mindwell-helper'], ...inner, cue: { ...back('from', { poses: { hero: 'flee' }, stretch: 0.6, mood: 0.7 }), narrow: 0.4 } },
        { id: 'in-thoughts-3b', text: 'আমার মাথাটা কি খারাপ হয়ে যাচ্ছে?', ev: ['cntw-panic-2020'], ...inner, cue: { view: 'face', stage: { poses: { hero: 'press' }, thoughts: ['মাথা খারাপ?'] } } },
        { text: 'মা, আমাকে বাঁচাও।', ev: ['hewitt-2021'], ...inner, cue: { view: 'desk', stage: { poses: { hero: 'storm' }, thoughts: [] } } },
        { id: 'in-thoughts-4b', text: 'প্যানিকে মাথা খারাপ হয় না। শুধু ভয়টা তা-ই বলে।', ev: ['cntw-panic-2020'], cue: { view: 'face', narrow: 0.1, stage: { mood: 0.5 } } },
        { text: 'বুকের ধড়ফড় ভয় বাড়ায়। সেই ভয় আবার ধড়ফড় বাড়ায়।', ev: ['khalsa-2018', 'ohst-2018', 'cntw-panic-2020'], cue: { ...into('person', through), paths: ['body-to-brain', 'sympathetic'], narrow: 0.1 } },
        { text: 'আগেও তো এমন হয়েছিল। চলে গিয়েছিল।', ev: ['hewitt-2021'], ...inner, cue: { ...back('face', { poses: { hero: 'ground' }, mood: 0.3, stretch: 0.35, glow: ['lamp'], thoughts: ['চলে গিয়েছিল'] }), physiology: rising, ease: 8 } },
      ],
      interaction: {
        type: 'recognise', prompt: 'কোনটা আপনার চেনা?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'হার্টে কিছু হয়ে যাচ্ছে', reply: 'এই ভয় অনেকেরই হয়, কারণ বুক সত্যিই জোরে চলে। একবার ডাক্তার দেখিয়ে জেনে নিন, হার্টের কোনো কারণ আছে কি না।', evidence: ['nice-cg113-public', 'nhs-chest-pain'] },
          { text: 'নিজের ওপর হাত নেই', reply: 'এমন মনে হয়। তবে মনে হওয়া আর সত্যি নিয়ন্ত্রণ হারানো এক কথা নয়।', evidence: ['hewitt-2021'] },
          { text: 'সব কেমন অবাস্তব', reply: 'প্যানিকের সময় এমনও লাগে। পায়ের নিচের মেঝেটা টের পাওয়ার চেষ্টা করুন।', evidence: ['baker-2022', 'nhs-wales-panic', 'mind-panic-help'] },
          { text: 'এটা আর থামবে না', reply: 'ভেতরে থাকলে এমনই মনে হয়। বেশির ভাগ সময় পাঁচ থেকে বিশ মিনিটে নেমে আসে। কারও আরও বেশি লাগে।', evidence: ['nhs-panic-disorder', 'nhs-wales-panic'] },
        ],
      },
    },
    {
      id: 'in-thinking', title: 'মাথা কাজ করে না কেন', beat: 'clear-thinking', lens: 'inside', setting: 'urban',
      state: start('mess', 'face', { away: ['near', 'mate'], poses: { hero: 'blank' }, mood: 0.45, stretch: 0.35 }, { physiology: rising, narrow: 0.3 }),
      segments: [
        { text: 'কিচ্ছু মাথায় আসছে না।', ev: ['hewitt-2021'], ...inner },
        { text: 'মস্তিষ্ক বন্ধ হয়ে যায়নি। সে শুধু বিপদ খুঁজতে ব্যস্ত।', ev: ['yang-2018', 'kyriakoulis-2025'], cue: { ...into('network', brain), cut: 1, paths: ['threat-network'], highlight: ['amygdala', 'insula'] } },
        { text: 'তাই গুছিয়ে ভাবা তখন কঠিন। কঠিন, কিন্তু অসম্ভব নয়।', ev: ['yang-2018', 'ninds-brain'], cue: { view: 'brain', cut: 0, paths: [], highlight: ['prefrontal'], narrow: 0.6 } },
        { text: 'এটা বুদ্ধির অভাব নয়। লম্বা উপদেশ তখন ধরা যায় না, ছোট একটা কথা ধরা যায়।', ev: ['yang-2018', 'mindwell-helper'], cue: { ...back('face'), narrow: 0.1 } },
      ],
      note: 'ভয়ের সময় মস্তিষ্কের অনেক অংশ একসঙ্গে কাজ করে। এখানে কয়েকটা দেখানো হয়েছে।',
    },
    {
      id: 'in-companion', title: 'পাশের মানুষ', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('mess', 'mate', { away: ['near'], poses: { hero: 'storm', mate: 'shrug' }, mood: 0.2 }, { physiology: high }),
      segments: [
        { text: 'এই, ঢং করিস না তো।', ev: ['hewitt-2021', 'baker-2022'], voice: 'other', who: 'mate' },
        { text: 'কথাটা বুকে লাগে। ভেতরের কষ্ট তো বাইরে থেকে দেখা যায় না।', ev: ['hewitt-2021', 'baker-2022'], cue: { view: 'face', stage: { poses: { hero: 'ashamed' } } } },
        { text: 'তানভীর এবার তাকিয়ে দেখল। রাকিবের মুখ ফ্যাকাশে।', ev: [], cue: { view: 'mate', stage: { poses: { mate: 'notice' } } } },
        { text: 'আমি আছি। কোথাও যাচ্ছি না।', ev: ['mindwell-helper'], ...tanvir, cue: { view: 'pair', stage: { away: ['mate'] } } },
        { text: 'আমি আস্তে ছাড়ছি। চাইলে আমার সঙ্গে ছাড়।', ev: ['mindwell-helper'], ...tanvir, cue: { physiology: rising, ease: 8, stage: { glow: ['together'], poses: { hero: 'ground' } } } },
        { text: 'এটুকুই লাগে। শান্ত গলা, ছোট কথা, আর পাশে থাকা।', ev: ['mindwell-helper'], cue: { view: 'back' } },
        { text: 'কিছু হয় নাই, এত ভীতু কেন, এসব বলবেন না। না জিজ্ঞেস করে গায়ে হাতও দেবেন না।', ev: ['mindwell-helper'], cue: { view: 'pair' } },
      ],
      interaction: {
        type: 'say', prompt: 'আপনি পাশে থাকলে কী বলতেন?',
        options: [
          { text: 'কিছু হয় নাই তো!', fits: false, cue: { view: 'pair', stage: { poses: { hero: 'storm' } } }, reply: 'শুনলে মনে হয়, কেউ বিশ্বাস করছে না।', evidence: ['mindwell-helper', 'hewitt-2021'] },
          { text: 'আমি এখানেই আছি।', fits: true, cue: { view: 'pair', physiology: rising, stage: { poses: { hero: 'toLeft' } } }, reply: 'ছোট, সত্যি, আর ভরসা দেয়।', evidence: ['mindwell-helper'] },
          { text: 'কেন হচ্ছে? আবার শুরু হলো?', fits: false, cue: { view: 'pair', stage: { poses: { hero: 'blank' } } }, reply: 'তখন উত্তর গোছানো কঠিন। প্রশ্ন পরে।', evidence: ['mindwell-helper', 'baker-2022'] },
          { text: 'এখানেই একটু বসি? নাকি একটু চুপচাপ জায়গায়?', fits: true, cue: { view: 'pair', physiology: rising, stage: { poses: { hero: 'toLeft' } } }, reply: 'সিদ্ধান্তটা তার হাতে থাকল, আর সে একাও হলো না।', evidence: ['mindwell-helper', 'baker-2022'] },
        ],
      },
    },
    {
      id: 'in-steps', title: 'ঢেউটা নামে', beat: 'steps', lens: 'inside', setting: 'urban',
      state: start('mess', 'pair', { away: ['mate'], poses: { hero: 'ground' }, mood: 0.25, stretch: 0.4 }, { physiology: { ...rising, heartRate: 104 } }),
      segments: [
        { text: 'জায়গাটা নিরাপদ হলে সেখানেই বসুন।', ev: ['nhs-wales-panic'] },
        { text: 'পা দুটো মাটিতে চাপ দিন।', ev: ['mind-panic-help', 'rbft-grounding'], cue: { view: 'feet', stage: { glow: ['feet'] } } },
        { text: 'চারপাশে দেখুন। জানালা, বাতি, বই, বোতল।', ev: ['nhsinform-grounding'], cue: { view: 'wide', stage: { poses: { hero: 'around' }, glow: ['window', 'lamp', 'book', 'bottle'], inTurn: true, stretch: 0.2 } } },
        { text: 'এবার হালকা করে শ্বাস নিন, বুক ভরে নয়। আস্তে ছাড়ুন।', ev: ['nhs-breathing'], cue: { view: 'chest', physiology: { ...calm, heartRate: 96, breathRate: 7 }, ease: 5, stage: { poses: { hero: 'belly' }, glow: [], mood: 0.1 } } },
        { text: 'মাথা ঘুরলে বা অস্থির লাগলে শ্বাসের দিকে মন দেওয়া থামান।', ev: ['meuret-ritz-2010', 'baker-2022'], cue: { view: 'pair' } },
        { text: 'দেখুন, হৃৎপিণ্ড আস্তে আস্তে শান্ত হচ্ছে। বেশির ভাগ সময় পাঁচ থেকে বিশ মিনিট লাগে। কারও আরও বেশি।', ev: ['nhs-panic-disorder', 'nhs-wales-panic'], cue: { ...into('heart', chest), physiology: calm, ease: 14 } },
        { text: 'ঘরটা আবার আগের মতো।', ev: [], cue: { ...back('wide', { mood: 0, stretch: 0, poses: { hero: 'tired' } }) } },
      ],
      interaction: {
        type: 'settle', cue: into('person', { ...person, ...all(CORTEX, 'ghost'), airways: 'solid' }), prompt: 'আস্তে শ্বাস ছাড়ুন, আর প্রতিবার একবার ছুঁয়ে দিন।',
        done: 'এই তো, ঢেউটা নেমে গেছে। আপনার সময় বেশি লাগলেও ক্ষতি নেই।',
        note: 'ছবিটা আপনার ছোঁয়ায় চলে, আপনার শরীর মাপে না।', rates: [112, 104, 96, 88, 80, 72],
      },
    },
    {
      id: 'in-belief', title: 'খালার ফোন', beat: 'belief', lens: 'outside', setting: 'urban',
      state: start('tong', 'wide', { poses: { hero: 'call' } }),
      segments: [
        { text: 'পরদিন সকাল। মোড়ের চায়ের দোকানে খালার ফোন এল।', ev: [] },
        { text: 'বাতাস লাগছে মনে হয়। দোয়া-দরুদ পড়।', ev: [], voice: 'other', cue: { view: 'face' } },
        { text: 'দোয়া করেন খালা। আজ ডাক্তারও দেখাব।', ev: [], voice: 'other', who: 'hero' },
        { text: 'দোয়া চলুক, চিকিৎসাও চলুক। একটার জন্য আরেকটা থামাতে হয় না।', ev: [], cue: { view: 'tea' } },
        { text: 'আমারও হয়েছিল। বাসে।', ev: [], voice: 'other', who: 'beside', cue: { view: 'trio', stage: { poses: { hero: 'toRight', beside: 'tellLeft' } } } },
        { id: 'in-belief-6', text: 'প্যানিক অনেকেরই হয়। কেউ কেউ লজ্জায় লুকিয়ে রাখেন।', ev: ['cntw-panic-2020', 'baker-2022'], cue: { view: 'wide' } },
        { id: 'in-belief-7', text: 'কেউ নিজের কথা খুলে বললে অন্যের লজ্জাও কমে। হাসবেন না, পাশে বসে শুনুন।', ev: ['lancet-stigma-2022'], cue: { view: 'trio' } },
      ],
    },
    {
      id: 'in-avoid', title: 'এড়াতে এড়াতে', beat: 'aftermath', lens: 'inside', setting: 'rural',
      state: start('bus', 'wide'),
      segments: [
        { text: 'মিতু সেদিন বাসে বাড়ি ফিরছিল।', ev: [] },
        { text: 'আমাকে এখনই নামতে হবে।', ev: ['baker-2022', 'mindwell-helper'], ...inner, cue: { view: 'face', physiology: high, ease: 4, narrow: 0.3, stage: { poses: { hero: 'startle' }, mood: 0.5, stare: 0.5, stretch: 0.5 } } },
        { text: 'তারপর থেকে সে আর বাসে ওঠেনি।', ev: ['nhs-panic-disorder', 'baker-2022'], cue: { view: 'wide', physiology: calm, narrow: 0, stage: { away: ['hero'], stare: 0, stretch: 0, mood: 0.35 } } },
        { text: 'আজ বাস, কাল বাজার, পরশু পরীক্ষা। এড়াতে এড়াতে জীবনটা ছোট হয়ে আসে।', ev: ['nhs-wales-panic', 'nhs-panic-disorder'], cue: { view: 'window', stage: { away: ['hero', 'beside'] } } },
        { text: 'দোষটা মিতুর নয়। একটু একটু করে আবার ফেরা যায়। সাহায্যও আছে।', ev: ['nhs-wales-panic', 'who-anxiety'], cue: { view: 'window', stage: { away: [], poses: { hero: 'gaze' }, mood: 0 } } },
      ],
    },
    {
      id: 'in-help', title: 'ডাক্তারের ঘরে', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide'),
      segments: [
        null,
        { text: 'আগে দেখে নিই, অন্য কারণ আছে কি না। থাইরয়েড, রক্তশূন্যতা, কোনো ওষুধ বা নেশা।', ev: ['nice-cg113-public', 'nhs-palpitations'], voice: 'other', who: 'doctor', cue: { view: 'doctor' } },
        { text: 'এটার নাম প্যানিক অ্যাটাক। এর চিকিৎসা আছে।', ev: ['nice-cg113-public', 'nhs-panic-disorder', 'who-anxiety'], voice: 'other', who: 'doctor', cue: { view: 'talk' } },
        { id: 'in-help-3c', text: 'কেন শুরু হয়, পুরো জানা নেই। কখনো স্পষ্ট কারণ ছাড়াই আসে। এটা দুর্বলতা নয়।', ev: ['nhs-wales-panic'], voice: 'other', who: 'doctor', cue: { view: 'face' } },
        { id: 'in-help-3b', text: 'ছোটদেরও হয়। বুক ধড়ফড় করে, মাথা ঘোরে, শ্বাস নিতে কষ্ট হয়। ওরা শুধু বলে, খারাপ লাগছে।', ev: ['cdc-child-anxiety', 'nhs-child-anxiety'], cue: { view: 'wide' } },
        { text: 'কথা বলে চিকিৎসা হয়। দরকার হলে ডাক্তার ওষুধও দেন।', ev: ['nhs-panic-disorder', 'who-anxiety'], cue: { view: 'pair' } },
        { id: 'in-help-4c', text: 'চিকিৎসার লক্ষ্য দুটো। অ্যাটাক কমানো, আর কষ্টটা হালকা করা।', ev: ['nhs-wales-panic'], cue: { view: 'talk' } },
        { id: 'in-help-4b', text: 'ঘুমের ওষুধ নিজে নিজে শুরু করবেন না। রোজ খেলে হঠাৎ বন্ধও করবেন না।', ev: ['who-anxiety', 'nhs-diazepam'], cue: { view: 'doctor' } },
        { text: 'বারবার হলে, বা ভয়ে চলাফেরা কমে গেলে দেরি করবেন না। মনোরোগ বিশেষজ্ঞ বা মনোবিজ্ঞানী দেখান।', ev: ['nhs-wales-panic', 'nhs-panic-disorder'], cue: { view: 'face', stage: { poses: { hero: 'toLeft' } } } },
        { text: 'আর বুকে চাপ, নতুন শ্বাসকষ্ট বা জ্ঞান হারালে এখনই ৯৯৯।', ev: ['nhs-chest-pain', 'nhs-heart-attack', 'bd-999'], cue: { view: 'door', overlay: 'emergency', stage: { glow: ['door'] } } },
      ],
    },
    {
      id: 'in-close', title: 'এর একটা নাম আছে', beat: 'hope', lens: 'inside', setting: 'urban',
      state: start('tong', 'pair', { poses: { hero: 'tellLeft' } }),
      segments: [
        { text: 'এটাই তাহলে আমার হয়েছিল। এর একটা নাম আছে, চিকিৎসাও আছে।', ev: ['nhs-panic-disorder', 'who-anxiety'], voice: 'other', who: 'hero' },
        { text: 'ভয়টা সত্যি ছিল। সাহায্যটাও সত্যি।', ev: ['nhs-wales-panic'], cue: { view: 'trio', stage: { poses: { hero: 'sit', beside: 'toLeft' } } } },
        null,
      ],
    },
  ],
  casting: { chamber: { hero: 'rakib', near: 'tanvir' } },
  keyTerms: [
    { term: 'প্যানিক অ্যাটাক', en: 'Panic attack', meaning: 'হঠাৎ তীব্র ভয়ের ঢেউ, সঙ্গে শরীরের জোরালো সাড়া।', evidence: ['nhs-panic-disorder', 'nhs-wales-panic'] },
    { term: 'এড়িয়ে চলা', en: 'Avoidance', meaning: 'আবার হতে পারে ভেবে জায়গা বা কাজ থেকে দূরে থাকা।', evidence: ['nhs-wales-panic', 'nhs-panic-disorder'] },
  ],
  checks: [
    { id: 'q1', question: 'পাশের মানুষটির এমন হলে আগে কী?', options: ['একের পর এক প্রশ্ন', 'শান্তভাবে পাশে থাকা', 'জোরে বলা, কিছু হয় নাই'], answer: 1, explain: 'আপনি আছেন, এটুকুই তখন বড় কথা।', scene: 'in-companion', evidence: ['mindwell-helper'] },
    { id: 'q2', question: 'বুকে চাপ বা জ্ঞান হারালে?', options: ['প্যানিক ভেবে অপেক্ষা', '৯৯৯ নম্বরে ফোন', 'ঘুমের ওষুধ'], answer: 1, explain: 'এগুলো অন্য অসুখেরও লক্ষণ হতে পারে। আগে জরুরি সাহায্য।', scene: 'in-help', evidence: ['nhs-chest-pain', 'nhs-heart-attack', 'bd-999'] },
  ],
  summary: [
    { text: 'কষ্টটা সত্যি, আর ঢেউটা নামে।', still: 'in-steps-7' },
    { text: 'পা মাটিতে। আস্তে শ্বাস ছাড়ুন।', still: 'in-steps-2' },
    { text: 'পাশে থাকলে বলুন, আমি আছি।', still: 'in-companion-4' },
    { text: 'প্রথমবার বা বারবার হলে ডাক্তার দেখান।', still: 'in-help-3' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'রোগের নাম প্রথম আসে ডাক্তারের মুখে, দর্শকের ওপর বসানো হয় না।',
    'শুরুতে ও শেষে প্রথমবারের পরীক্ষা আর জরুরি লক্ষণের কথা কণ্ঠে বলা হয়।',
    'প্রতিটি ধাপে থামানো আর সরাসরি শান্ত হওয়ার পাতায় যাওয়ার পথ আছে।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [
    { version: '0.1.0', date: '2026-12-23', note: 'প্রথম খসড়া, লেখা বেশি ছিল।' },
    { version: '0.2.0', date: '2026-12-23', note: 'রাকিবের গল্প হিসেবে নতুন করে সাজানো। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.1', date: '2026-12-23', note: 'ফাঁক পূরণের নতুন কথা যোগ: কোথায় যাবেন, অনেকের হয়, ছোটদের কেমন হয়। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.3.0', date: '2026-12-23', note: 'ছোটদের প্যানিক কেমন, তা যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
    { version: '0.4.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: in-belief-7, in-help-3c, in-help-4c। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
    { version: '0.5.0', date: '2026-12-24', note: 'দুর্বল তিন দৃশ্য পালিশ: হাত ঝিনঝিন ও দম বন্ধ ভেতর থেকে, পালানোর তাড়া ও মাথায় হাত, সিলিং ফ্যান ফ্রেমের বাইরে, ডাক্তারের ঘরে এক ছবি বারবার নয়। বিশেষজ্ঞ দেখেননি।' },
  ],
};
