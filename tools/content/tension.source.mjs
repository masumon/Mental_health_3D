// Authoring source: Rahima's worries. The pictures carry the story and the voice explains.
// Script outline: research topic T02. People and lines are composed examples, and the app says so.
import { all, back, brain, calm, CORTEX, inner, into, outside, person, rising, start } from './shared.mjs';
import { moment } from './body.mjs';

const tense = { heartRate: 82, breathRate: 16, breathDepth: 0.4, tension: 0.35 };
const shiuli = { voice: 'companion', who: 'near' };
const karim = { voice: 'other', who: 'by' };
const doctor = { voice: 'other', who: 'doctor' };
const alone = { away: ['near', 'by'] };
const tight = { ...person, ...all(CORTEX, 'solid'), stomach: 'solid', adrenals: 'solid', amygdala: 'solid', hypothalamus: 'solid' };

export default {
  schemaVersion: '1.1.0',
  id: 'tension',
  version: '0.6.0',
  title: 'টেনশন ও দুশ্চিন্তা',
  subtitle: 'রহিমার উঠান',
  audience: 'যাঁর মাথায় চিন্তা থামে না, আর যিনি তাঁর ঘরের মানুষ',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'এখানে ঋণের চিন্তা, শরীরের কষ্ট আর না ঘুমানো রাত আছে। অস্বস্তি লাগলে থামুন, বা পরে আসুন। রহিমা বানানো চরিত্র।',
  objectives: ['দুশ্চিন্তা শরীর আর ঘুমকে কীভাবে ধরে', 'একটা একটা করে চিন্তার জট খোলা', 'কখন ডাক্তার দেখাবেন'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'te-onset', title: 'ভাত উথলে গেল', beat: 'onset', lens: 'inside', setting: 'rural',
      state: start('uthan', 'wide', alone),
      segments: [
        { text: 'মানিকগঞ্জের এক উঠান। রহিমা ভাত চড়িয়েছেন।', ev: [], cue: { ease: 4 } },
        { text: 'হাতে কিস্তির বই। চোখ বইয়ে, মন আরও দূরে।', ev: [], cue: { view: 'book', stage: { poses: { hero: 'count' } } } },
        { text: 'ভাত উথলে পড়ছে। তিনি টেরই পাননি।', ev: ['nhs-gad', 'who-anxiety'], cue: { view: 'stove', stage: { glow: ['pot'] } } },
        { text: 'এই কিস্তিটা দেব কীভাবে?', ev: ['wahid-2021', 'selim-2010'], ...inner, cue: { view: 'face', physiology: tense, ease: 5, stage: { thoughts: ['কিস্তি'], mood: 0.2 } } },
        { text: 'এক দিনের কথা নয়। মাসের পর মাস, প্রায় প্রতিদিন।', ev: ['nice-gad-assess', 'nhs-gad'], cue: { view: 'yard', stage: { glow: [], thoughts: [], poses: { hero: 'tired' } } } },
      ],
    },
    {
      id: 'te-body', title: 'শরীর টের পায় আগে', beat: 'body', lens: 'inside', setting: 'rural',
      state: start('uthan', 'body', { ...alone, poses: { hero: 'press' }, glow: ['hot-head'], mood: 0.15 }, { physiology: tense }),
      segments: [
        { text: 'মাথা গরম হয়ে থাকে। ভেজা গামছা দিলেও ছাড়ে না।', ev: ['hossain-2025'] },
        { text: 'ঘাড় শক্ত।', ev: ['nice-gad-assess', 'apa-stress'], cue: { view: 'neck', stage: { poses: { hero: 'neck' }, glow: ['hot-neck'] } } },
        { text: 'পেটে অস্বস্তি, খেতেও ইচ্ছে করে না।', ev: ['nhs-gad', 'who-anxiety', 'hossain-2025'], cue: { view: 'body', stage: { poses: { hero: 'cramp' }, glow: ['hot-belly'] } } },
        { text: 'চলুন, ভেতরে দেখি।', ev: [], cue: into('person', tight, { glow: [] }) },
        { text: 'মন বিপদ ভাবলে শরীর তৈরি হয়। পেশি শক্ত হয়, বুক একটু জোরে চলে।', ev: ['apa-stress', 'openstax-ans'], cue: { view: 'upper', paths: ['sympathetic', 'motor'] } },
        { text: 'বিপদ কেটে গেলে শরীর ঢিলা হয়। চিন্তা না থামলে সেই টান থেকে যায়।', ev: ['apa-stress'], cue: { view: 'torso' } },
        { text: 'এই কষ্ট বানানো নয়।', ev: ['hossain-2025', 'apa-stress'], cue: back('face', { poses: { hero: 'press' }, glow: ['hot-head'] }) },
        { text: 'হঠাৎ প্রচণ্ড মাথাব্যথা, শরীরের এক পাশ অবশ, বা কথা জড়িয়ে গেলে দেরি নয়। ৯৯৯ নম্বরে ফোন করুন।', ev: ['nhs-wales-headache', 'nhs-stroke', 'bd-999'], cue: { overlay: 'emergency' } },
      ],
      interaction: {
        type: 'recognise', prompt: 'আপনার কোথায় ধরে থাকে?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'মাথা', cue: { view: 'body', stage: { poses: { hero: 'press' }, glow: ['hot-head'] } }, reply: 'দুশ্চিন্তায় অনেকের মাথাই আগে ধরে। বারবার হলে একবার ডাক্তার দেখান।', evidence: ['hossain-2025', 'nhs-wales-headache'] },
          { text: 'ঘাড় বা কাঁধ', cue: { view: 'neck', stage: { poses: { hero: 'neck' }, glow: ['hot-neck'] } }, reply: 'চিন্তায় পেশি শক্ত হয়ে থাকে, টের পাওয়া যায় পরে। আপনার কাঁধ দুটো এখন কেমন আছে?', evidence: ['nice-gad-assess', 'apa-stress'] },
          { text: 'পেট', cue: { view: 'body', stage: { poses: { hero: 'cramp' }, glow: ['hot-belly'] } }, reply: 'দুশ্চিন্তায় পেটও অস্থির হয়। তবু পেটের কষ্ট থেকে গেলে ডাক্তারকে পেটের কথাও বলুন।', evidence: ['apa-stress', 'nhs-gad', 'nice-cg113-public'] },
          { text: 'ঘুম', cue: { view: 'face', stage: { poses: { hero: 'awake' }, glow: [] } }, reply: 'রাতে চিন্তা বাড়ে, ঘুম কমে। সামনে রহিমার সেই রাতটা আছে।', evidence: ['richards-2020', 'nhs-gad'] },
        ],
      },
    },
    {
      id: 'te-knot', title: 'জট', beat: 'thoughts', lens: 'inside', setting: 'rural',
      state: start('uthan', 'knot', { ...alone, poses: { hero: 'awake' }, mood: 0.15 }, { physiology: tense }),
      segments: [
        { text: 'কিস্তির টাকাটা কোথায় পাব?', ev: ['wahid-2021', 'selim-2010'], ...inner, cue: { ease: 3, stage: { stretch: 0.32 } } },
        { text: 'ছেলেটা ফোন ধরে না কেন?', ev: ['nhs-gad'], ...inner, cue: { view: 'face', stage: { stretch: 0.6 } } },
        { text: 'আমার যদি বড় অসুখ হয়?', ev: ['nhs-gad'], ...inner, cue: { view: 'knot', physiology: rising, ease: 5, stage: { stretch: 0.85, mood: 0.3, poses: { hero: 'cramp' } } } },
        { text: 'একটা সুতা টানলে আরেকটা জড়িয়ে যায়।', ev: ['nhs-gad', 'nice-gad-assess'], cue: { view: 'body', stage: { stretch: 1, poses: { hero: 'press' } } } },
        { text: 'থামতে বললেও থামে না।', ev: ['nice-gad-assess', 'nhs-gad'], cue: moment('fear-loop') },
        { id: 'te-knot-5b', text: 'এটা দুর্বলতা নয়।', ev: ['nice-gad-assess', 'nhs-gad'], cue: { ...back('face', { poses: { hero: 'tired' }, stretch: 0.6 }), labels: [], narrow: 0, physiology: tense } },
      ],
    },
    {
      id: 'te-night', title: 'রাতের পাহারাদার', beat: 'clear-thinking', lens: 'inside', setting: 'rural',
      state: start('raat', 'wide', { away: ['guard'] }, { physiology: tense }),
      segments: [
        { text: 'রাত দুইটা। সবাই ঘুমে। রহিমা জেগে।', ev: ['nhs-gad', 'wahid-2021'] },
        { text: 'মাথার ভেতরেও যেন একজন পাহারাদার আছে। তার কাজ বিপদ খোঁজা।', ev: ['richards-2020'], cue: { view: 'watch', stage: { away: [] } } },
        { text: 'একটা পাতা নড়ল।', ev: [], cue: { view: 'guard', stage: { glow: ['leaf'] } } },
        { text: 'অমনি বাঁশি।', ev: ['richards-2020'], cue: { physiology: rising, ease: 3, stage: { poses: { guard: 'whistle' } } } },
        { text: 'দুশ্চিন্তায় বিপদ খোঁজার পথগুলো বেশি সজাগ থাকে। শুয়ে থাকলেও শরীর পুরো বিশ্রাম পায় না।', ev: ['richards-2020'], cue: { ...into('network', brain, { glow: [] }), cut: 1, paths: ['threat-network'], highlight: ['amygdala', 'insula'] } },
        { text: 'ঘুম না হলে পরদিন সে আরও সহজে চমকায়।', ev: ['goldstein-2013', 'richards-2020'], cue: { view: 'brain' } },
        { text: 'সে খারাপ নয়। সে শুধু ক্লান্ত।', ev: ['richards-2020'], cue: { ...back('watch', { poses: { guard: 'sit' } }), physiology: tense } },
      ],
      note: 'পাহারাদার একটা উপমা। ভয় মস্তিষ্কের একটা মাত্র জায়গা থেকে আসে না।',
    },
    {
      id: 'te-outside', title: 'বাইরে থেকে', beat: 'companion', lens: 'outside', setting: 'rural',
      state: start('uthan', 'three', { poses: { hero: 'tired' } }, { physiology: tense }),
      segments: [
        { text: 'ভাতটাও নষ্ট করলে? সারা দিন এত রাগ কিসের?', ev: ['wahid-2021', 'nhs-gad'], ...karim, cue: { view: 'three' } },
        { text: 'আব্বা, মার বোধ হয় প্রেশার।', ev: ['nhs-high-bp'], ...shiuli, voice: 'other', cue: { view: 'near' } },
        { text: 'কেউ রাগ দেখল, কেউ প্রেশার। জটটা কেউ দেখল না।', ev: ['wahid-2021'], cue: { view: 'three', stage: { stretch: 1, mood: 0.2 } } },
        { text: 'প্রেশার চেহারা দেখে বোঝা যায় না। মেপে জানতে হয়।', ev: ['nhs-high-bp'], cue: { view: 'pair', stage: { stretch: 0 } } },
        { id: 'te-outside-5', text: '"এত চিন্তা কোরো না" বলে লাভ হয় না। পাশে বসে শুনুন।', ev: ['nice-gad-assess', 'nhs-helping-others'], cue: { view: 'near' } },
      ],
      interaction: {
        type: 'say', prompt: 'আপনি মেয়ের জায়গায় হলে কী বলতেন?',
        options: [
          { text: 'টেনশন কার নাই, মা?', fits: false, cue: { view: 'pair', stage: { poses: { hero: 'tired' }, stretch: 1 } }, reply: 'শুনলে মনে হয়, তাঁর কষ্টটা কিছুই না।', evidence: ['nhs-helping-others'] },
          { text: 'তোমার পাশে একটু বসি?', fits: true, cue: { view: 'pair', stage: { poses: { hero: 'toLeft' }, stretch: 0.3 } }, reply: 'আগে পাশে বসা, তারপর শোনা। এতেই অনেকখানি হয়।', evidence: ['nhs-helping-others'] },
          { text: 'এত চিন্তা কোরো না তো!', fits: false, cue: { view: 'pair', stage: { poses: { hero: 'tired' }, stretch: 1 } }, reply: 'চাইলেই থামানো গেলে তিনি আগেই থামাতেন।', evidence: ['nice-gad-assess', 'nhs-helping-others'] },
          { text: 'চলো, একসঙ্গে হিসাব করি।', fits: true, cue: { view: 'pair', stage: { poses: { hero: 'toLeft', near: 'read' }, stretch: 0.3 } }, reply: 'ছোট একটা কাজে হাত লাগালে বোঝাটা আর একার থাকে না।', evidence: ['nhs-helping-others'] },
        ],
      },
    },
    {
      id: 'te-belief', title: 'এটা আবার রোগ নাকি?', beat: 'belief', lens: 'outside', setting: 'rural',
      state: start('uthan', 'by', {}, {}),
      segments: [
        { text: 'টেনশন তো সবারই থাকে। এটা আবার রোগ নাকি?', ev: [], ...karim },
        { text: 'থাকে। আবার চলেও যায়।', ev: ['nhs-gad'], cue: { view: 'hens' } },
        { id: 'te-belief-2b', text: 'লোকে কী বলবে, এই লজ্জায় অনেকে মনের কষ্টের চিকিৎসা নেন না। তাই হেসে উড়িয়ে দেবেন না।', ev: ['koyra-2020', 'lancet-stigma-2022'], cue: { view: 'face', stage: { poses: { hero: 'ashamed' } } } },
        { text: 'মাসের পর মাস না থামলে, আর ঘুম, খাওয়া, কাজ নষ্ট হলে, তখন সাহায্য লাগে।', ev: ['nice-gad-assess', 'nhs-gad'], cue: { view: 'wide', stage: { place: 'raat', away: ['guard'], poses: { hero: 'awake' } } } },
        { text: 'শুধু মাথাব্যথার বড়ি খেয়ে গেলে আসল কষ্টটা থেকে যায়। বেশি বড়িতে মাথাও ধরে।', ev: ['nhs-wales-headache'], cue: { view: 'body', stage: { place: 'uthan', away: [], poses: { hero: 'press' }, glow: ['hot-head'] } } },
        { id: 'te-belief-4b', text: 'জর্দা, গুল বা সিগারেটে একটু আরাম লাগে।', ev: ['nhs-smoking-stress', 'cdc-smokeless', 'medline-nicotine'], cue: { view: 'by', stage: { glow: [] } } },
        { id: 'te-belief-4d', text: 'নেশাটা নামলেই অস্থিরতা ফিরে আসে।', ev: ['nhs-smoking-stress', 'cdc-smokeless', 'medline-nicotine'], cue: moment('pull', { stage: { poses: { hero: 'sit' } } }) },
        { id: 'te-belief-4c', text: 'ছাড়তে পারলে দুশ্চিন্তা কমে বলেই দেখা গেছে। মনের ওষুধ চললে আগে ডাক্তারকে জানান।', ev: ['nhs-stopping-smoking'], cue: { ...back('pair', { poses: { hero: 'toLeft' } }), labels: [], narrow: 0, physiology: calm } },
      ],
    },
    {
      id: 'te-thread', title: 'একটা সুতা ধরুন', beat: 'steps', lens: 'inside', setting: 'rural',
      state: start('uthan', 'pair', { away: ['by'], poses: { hero: 'toLeft', near: 'read' }, stretch: 0.8 }, { physiology: tense }),
      segments: [
        { text: 'মা, চলো একসঙ্গে হিসাব করি।', ev: ['nhs-helping-others'], ...shiuli },
        { text: 'পুরো জট একবারে নয়। একটা সুতা ধরুন।', ev: ['nhs-worries'], cue: { view: 'knot', stage: { stretch: 1, glow: ['thread-money'] } } },
        { text: 'নিজেকে জিজ্ঞেস করুন, আজ কি কিছু করা যায়?', ev: ['nhs-worries'], cue: { stage: { stretch: 0.8 } } },
        { text: 'করা গেলে ছোট একটা কাজ। যেমন, কিস্তির আপাকে একটা ফোন।', ev: ['nhs-worries'], cue: { view: 'pair', physiology: calm, ease: 10, stage: { glow: ['phone'], stretch: 0.5, poses: { hero: 'phone' } } } },
        { text: 'না গেলে লিখে রাখুন। কাল একটা সময়ে দেখবেন।', ev: ['nhs-worries'], cue: { view: 'book', stage: { glow: ['book'], poses: { hero: 'count', near: 'toRight' } } } },
        { text: 'চিন্তার জন্য দিনে দশ মিনিট। তারপর বই বন্ধ।', ev: ['nhs-worries'], cue: { view: 'wide', stage: { glow: [], stretch: 0.25, poses: { hero: 'sit' } } } },
      ],
      interaction: {
        type: 'recognise', cue: { view: 'knot', stage: { stretch: 1, glow: [], poses: { hero: 'awake' } } }, prompt: 'কোন সুতাটা আগে ধরবেন?',
        note: 'যেকোনো একটা ধরুন। ভুল বলে কিছু নেই।',
        options: [
          { text: 'কিস্তির টাকা', cue: { view: 'knot', stage: { stretch: 0.7, glow: ['thread-money'], poses: { hero: 'sit' } } }, reply: 'আজকের কাজ একটাই। কত বাকি, পাশে কাউকে নিয়ে লিখে ফেলা।', evidence: ['nhs-worries', 'nhs-helping-others'] },
          { text: 'ছেলের ফোন', cue: { view: 'knot', stage: { stretch: 0.7, glow: ['thread-son'], poses: { hero: 'sit' } } }, reply: 'এখন একটা বার্তা, আর সন্ধ্যায় আবার ফোন। মাঝের সময়টুকু আপনার।', evidence: ['nhs-worries'] },
          { text: 'অসুখের ভয়', cue: { view: 'knot', stage: { stretch: 0.7, glow: ['thread-illness'], poses: { hero: 'sit' } } }, reply: 'মনে মনে খোঁজা নয়, একবার দেখিয়ে জানা। কবে যাবেন, দিনটা ঠিক করুন।', evidence: ['nhs-worries', 'nhs-high-bp'] },
        ],
      },
    },
    {
      id: 'te-walk', title: 'সকালের পথ', beat: 'steps', lens: 'inside', setting: 'rural',
      state: start('aal', 'wide'),
      segments: [
        { text: 'রোজ একটু হাঁটলে দুশ্চিন্তা কিছুটা কমতে পারে।', ev: ['who-anxiety', 'nhs-gad'] },
        { text: 'কথা বলতে বলতে হাঁটলে আরও ভালো। মনের কথাটা বের হয়।', ev: ['nhs-gad'], cue: { view: 'side' } },
        { text: 'ঘুম আর খাওয়ার সময়টা রোজ এক রাখার চেষ্টা করুন। চা একটু কমান।', ev: ['who-anxiety', 'nhs-gad'], cue: { view: 'feet' } },
        { text: 'নিজে নিজে ঘুমের বড়ি শুরু করবেন না, অভ্যাস হয়ে যেতে পারে। রোজ খেলে হঠাৎ বন্ধও নয়। আগে ডাক্তারকে বলুন।', ev: ['who-anxiety', 'nhs-diazepam'], cue: { view: 'face' } },
        { text: 'অনেকখানি পথ। আজ শুধু এটুকু।', ev: [], cue: { view: 'away' } },
      ],
    },
    {
      id: 'te-help', title: 'ডাক্তারের ঘরে', beat: 'help', lens: 'outside', setting: 'rural',
      state: start('chamber', 'wide'),
      segments: [
        null,
        { text: 'আগে প্রেশার মাপি। শরীরের অন্য কারণ আছে কি না, সেটাও দেখি।', ev: ['nhs-high-bp', 'nice-cg113-public'], ...doctor, cue: { view: 'talk', stage: { glow: ['pressure'] } } },
        { text: 'এতটা দুশ্চিন্তারও চিকিৎসা আছে। আপনার দোষ নয়।', ev: ['who-anxiety', 'nhs-gad'], ...doctor, cue: { view: 'doctor', stage: { glow: [] } } },
        { text: 'কথা বলে চিকিৎসা হয়। দরকার হলে ওষুধও, ডাক্তারের পরামর্শে।', ev: ['who-anxiety', 'nhs-gad'], cue: { view: 'pair' } },
        { id: 'te-help-4b', text: 'এই দুশ্চিন্তা মাস, এমনকি বছর ধরেও চলতে পারে। ঠিক সাহায্য পেলে সামলানো যায়।', ev: ['nimh-gad'], cue: { view: 'face' } },
        { text: 'প্রায় রোজ দুশ্চিন্তা, ঘুম বা কাজ নষ্ট, শরীরের কষ্ট ফিরে ফিরে আসা। এমন হলে দেরি নয়।', ev: ['nhs-gad', 'nice-gad-assess'], cue: { view: 'body', stage: { place: 'uthan', away: ['near', 'by'], poses: { hero: 'press' }, glow: ['hot-head'] } } },
        { id: 'te-help-5b', text: 'ছোটরা এটা বলে বোঝাতে পারে না। খিটখিটে হয়, কাঁদে, কাছ ছাড়তে চায় না, ঘুম ভাঙে।', ev: ['nhs-child-anxiety'], cue: { view: 'talk', stage: { place: 'chamber', away: [], glow: [] } } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'pair', overlay: 'alone' } },
        { text: 'মনোরোগ বিশেষজ্ঞ, মনোবিজ্ঞানী, বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন।', ev: ['nhs-gad'], cue: { view: 'door', stage: { glow: ['door'] } } },
      ],
    },
    {
      id: 'te-close', title: 'ভাতটা নামল', beat: 'hope', lens: 'inside', setting: 'rural',
      state: start('uthan', 'three', { poses: { hero: 'stir', near: 'toRight', by: 'heed' }, stretch: 0.25 }),
      segments: [
        { text: 'জটটা এখনো আছে। তবে আলগা।', ev: ['who-anxiety'] },
        { text: 'দাও, আজ ভাতটা আমি দেখি।', ev: [], ...karim, cue: { view: 'by' } },
        { text: 'টেনশন সবার হয়। একা বইতে হয় না।', ev: ['nhs-helping-others', 'nhs-gad'], cue: { view: 'pair', stage: { stretch: 0, poses: { hero: 'toLeft' } } } },
        null,
      ],
    },
  ],
  casting: { chamber: { hero: 'rahima', near: 'shiuli' } },
  keyTerms: [
    { term: 'দুশ্চিন্তার রোগ', en: 'Generalised anxiety disorder', meaning: 'মাসের পর মাস প্রায় রোজ এমন দুশ্চিন্তা, যা থামানো কঠিন আর জীবনে বাধা দেয়।', evidence: ['nice-gad-assess', 'nhs-gad'] },
    { term: 'কথা বলে চিকিৎসা', en: 'Talking therapy', meaning: 'প্রশিক্ষিত কারও সঙ্গে নিয়মিত কথা বলে চিন্তা আর অভ্যাস সামলানো শেখা।', evidence: ['who-anxiety', 'nhs-gad'] },
  ],
  checks: [
    { id: 'q1', question: 'মাথায় অনেক চিন্তা জড়িয়ে গেলে আগে কী?', options: ['সব একসঙ্গে ভাবা', 'একটা বেছে দেখা, আজ কিছু করা যায় কি না', 'কাউকে না বলা'], answer: 1, explain: 'একটা সুতা ধরলেই জট একটু আলগা হয়।', scene: 'te-thread', evidence: ['nhs-worries'] },
    { id: 'q2', question: 'প্রেশার আছে কি না জানবেন কীভাবে?', options: ['চেহারা দেখে', 'মেপে', 'মাথা গরম কি না দেখে'], answer: 1, explain: 'সাধারণত লক্ষণ থাকে না, তাই মাপতে হয়।', scene: 'te-outside', evidence: ['nhs-high-bp'] },
  ],
  summary: [
    { text: 'মাথা, ঘাড়, পেটের কষ্টটা সত্যি।', still: 'te-body-1' },
    { text: 'একটা সুতা ধরুন। আজ, না কাল?', still: 'te-thread-2' },
    { text: 'পাশে বসুন, একসঙ্গে হিসাব করুন।', still: 'te-thread-1' },
    { text: 'মাসের পর মাস না থামলে ডাক্তার দেখান।', still: 'te-help-3' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'পাহারাদার উপমা, আর সেটা পর্দায় লেখা থাকে। মস্তিষ্কের একটা অংশকে ভয়ের একমাত্র উৎস বলা হয় না।',
    'মাথাব্যথার জরুরি লক্ষণ কণ্ঠে বলা হয়, আর শরীরের কারণ আগে দেখার কথা ডাক্তারের মুখে আছে।',
    'কোনো ওষুধের নাম নেওয়া হয়নি। ঋণ নিয়ে আর্থিক পরামর্শও দেওয়া হয় না।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'রহিমার গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.1', date: '2026-12-23', note: 'ফাঁক পূরণের নতুন কথা যোগ: কোথায় যাবেন, অনেকের হয়, ছোটদের কেমন হয়। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.3.0', date: '2026-12-23', note: 'জর্দা, গুল ও সিগারেটের কথা যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.4.0', date: '2026-12-23', note: 'দুশ্চিন্তা কত দিন চলতে পারে, তা যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.5.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: te-belief-2b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.6.0', date: '2026-12-24', note: 'জট, ভুল ধারণা ও ডাক্তারের দৃশ্য পালিশ: বাইরে, ভেতরে, আবার মানুষের মুখে। নতুন তথ্য নেই। ফোনে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }],
};
