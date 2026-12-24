// Shefali, fifteen: a kitchen where everyone is older, and a school bag that still hangs in her mother's room.
import { brain, high, into, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const shefali = { voice: 'inner', who: 'hero' }, shashuri = { voice: 'other', who: 'near' }, ma = { voice: 'companion', who: 'near' };
const jaa = { voice: 'companion', who: 'jaa' }, apa = { voice: 'companion', who: 'miss' }, doctor = { voice: 'other', who: 'doctor' };
const teen = { age: 'teen' };
/** In the kitchen: alone; with the mother-in-law; with her and the sister-in-law. In her mother's room: only the things; with mother; with the teacher too. */
const alone = { away: ['near', 'jaa', 'elder'] }, two = { away: ['jaa', 'elder'] }, three = { away: ['elder'] };
const nobody = { away: ['hero', 'near', 'miss'] }, withMa = { away: ['miss'] };

export default {
  schemaVersion: '1.1.0', id: 'child-bride', version: '0.1.0',
  title: 'মায়ের ঘরে ঝোলা স্কুলব্যাগ', subtitle: 'বয়সের আগে বউ হওয়া, শেফালির চোখে',
  audience: 'কিশোরী, তাদের মা-বাবা, শ্বশুরবাড়ির মানুষ, শিক্ষক আর প্রতিবেশী',
  ages: ['teen', 'adult'],
  sensitive: true,
  contentNote: 'কম বয়সে বিয়ে হওয়া একটি মেয়ের মনের কষ্ট আছে। কোনো মারধর নেই। দাম্পত্যের কোনো দৃশ্য বা কথা নেই।',
  objectives: ['নতুন বাড়িতে ছোট একটা মেয়ের শরীর আর মনে কী হয়, দেখা', '"কাজে মন নেই" কথাটার পেছনে কী থাকতে পারে, বোঝা', 'বাল্যবিবাহ থামাতে আর মেয়েটার পাশে দাঁড়াতে কাকে বলতে হয়, জানা'],
  disclaimer: 'এটি বোঝার জন্য তৈরি গল্প। চিকিৎসার বিকল্প নয়। আইনের কথাগুলো একজন আইনজীবী এখনো মেলাননি।',
  scenes: [
    {
      id: 'sf-onset', title: 'সবাই বড়, সে ছোট', beat: 'onset', lens: 'outside', setting: 'rural',
      state: start('chula', 'wide', { ...three, stretch: 0.5, poses: { hero: 'stir', near: 'standing', jaa: 'standing' } }),
      segments: [
        { text: 'ভোর। রান্নাঘরে সবার আগে শেফালি।', ev: [] },
        { text: 'হাঁড়িটা তার দুই হাতের চেয়ে বড়।', ev: [], cue: { view: 'stove', ease: 4 } },
        { text: 'এ বাড়িতে সবাই বড়। শেফালির বয়স পনেরো।', ev: [], cue: { view: 'small', ease: 5 } },
        { text: 'স্বামী কাজে দূরে থাকে। শেফালি থাকে এই রান্নাঘরে।', ev: [], cue: { view: 'body', ease: 4, stage: { ...alone } } },
        { text: 'তিন মাস আগে এই সময়ে সে পড়তে বসত।', ev: [], cue: { view: 'face', ease: 4, stage: { poses: { hero: 'gaze' } } } },
        { text: 'স্কুলব্যাগটা এখনো ঝুলছে মায়ের ঘরে।', ev: [], cue: { view: 'bag', ease: 6, stage: { place: 'maaghor', ...nobody, stretch: 0.9 } } },
      ],
    },
    {
      id: 'sf-body', title: 'ডাক শুনলেই বুক ধক', beat: 'body', lens: 'inside', setting: 'rural',
      state: start('chula', 'three', { ...two, stretch: 0.6, poses: { hero: 'stir', near: 'standing' } }),
      segments: [
        { text: 'বউ! চুলা নিভল কী করে?', ev: [], ...shashuri, cue: { view: 'near', ease: 3 } },
        { text: 'ডাকটা শুনলেই শেফালি চমকে ওঠে।', ev: [], cue: { view: 'face', ease: 3, physiology: rising, stage: { poses: { hero: 'startle' } } } },
        { text: 'মস্তিষ্ক ধরে নেয়, আবার বকা আসছে। সারা শরীরে খবর ছোটে।', ev: sourcesOf('nerve-rush'), cue: moment('nerve-rush', { ...teen, ease: 4 }) },
        { text: 'বুক ধকধক করে।', ev: sourcesOf('heart-race'), cue: moment('heart-race', teen) },
        { text: 'পেট মোচড়ায়। খিদে চলে যায়।', ev: [...sourcesOf('belly-knot'), 'apa-stress'], cue: moment('belly-knot', teen) },
        { text: 'রোজ এমন হলে শরীর ক্লান্ত হয়ে পড়ে। কিছু না করলেও।', ev: [...sourcesOf('cortisol'), 'apa-stress'], cue: moment('cortisol', teen) },
        { text: 'বাইরে থেকে দেখা যায় শুধু একটা চুপচাপ মেয়ে।', ev: [], cue: leave('body', { ...two, poses: { hero: 'tired', near: 'standing' } }, { ...teen, ease: 5 }) },
      ],
      interaction: {
        type: 'recognise', prompt: 'এর কোনটা আপনার চেনা?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'কেউ ডাকলেই বুক ধক করে', cue: { view: 'body', stage: { glow: ['hot-chest'], poses: { hero: 'startle' } } }, reply: 'ভয়ে থাকলে এমন হয়। বারবার হলে, বা মাথা ঘুরলে, ডাক্তার দেখান। রক্ত কম থাকলেও বুক ধড়ফড় করে।', evidence: ['openstax-ans', 'nhs-palpitations'] },
          { text: 'পেটে ব্যথা, খেতে ইচ্ছে করে না', cue: { view: 'body', stage: { glow: ['hot-belly'], poses: { hero: 'belly' } } }, reply: 'মনের চাপ পেটেও লাগে। তবে হঠাৎ খুব ব্যথা হলে দেরি না করে হাসপাতালে যান।', evidence: ['apa-stress', 'nhs-stomach-ache'] },
          { text: 'সারাক্ষণ ক্লান্ত লাগে', cue: { view: 'body', stage: { glow: ['hot-head'], poses: { hero: 'tired' } } }, reply: 'কম ঘুম, চাপ বা রক্তশূন্যতা, কারণ অনেক। কয়েক সপ্তাহ থাকলে ডাক্তার দেখান।', evidence: ['nhs-tiredness'] },
          { text: 'কান্না আসে, কাউকে বলি না', cue: { view: 'face', stage: { glow: ['hot-eyes'], poses: { hero: 'wipe' } } }, reply: 'কাঁদা দুর্বলতা নয়। বিশ্বাসের একজনকে একটা কথা দিয়ে শুরু করা যায়।', evidence: ['nhs-loneliness', 'who-mhgap-dep'] },
        ],
      },
    },
    {
      id: 'sf-thoughts', title: 'স্কুলের ঘণ্টা', beat: 'thoughts', lens: 'inside', setting: 'rural',
      state: start('chula', 'school', { ...alone, stretch: 0.7, glow: ['school'], poses: { hero: 'gaze' } }),
      segments: [
        { text: 'জানালার ওপারে স্কুল। ঘণ্টা পড়ল।', ev: [] },
        { text: 'এখন অঙ্ক ক্লাস। আমার জায়গাটা খালি।', ev: [], ...shefali, cue: { view: 'face', ease: 4, stage: { glow: [], thoughts: ['আর পড়ব না?', 'আমার কী দোষ?'] } } },
        { text: 'মাকে ফোনে সে বলে, ভালো আছি।', ev: [], cue: { stage: { thoughts: ['মা কষ্ট পাবে', 'কাকে বলি?'] } } },
        { text: 'কান্না এলে চুলার দিকে মুখ ফেরায়।', ev: [], cue: { view: 'body', ease: 4, stage: { thoughts: [], glow: ['hot-eyes'], poses: { hero: 'wipe' } } } },
        { text: 'কেউ দেখে ফেললে বলে, ধোঁয়া লেগেছে।', ev: [], cue: { view: 'stove', ease: 5, stage: { glow: [], poses: { hero: 'stir' } } } },
        { text: 'কম বয়সে বিয়ে হলে কোনো কোনো মেয়ে এমন একা হয়ে যেতে পারে।', ev: ['burgess-2022'], cue: { view: 'small', ease: 5 } },
      ],
    },
    {
      id: 'sf-brain', title: 'এখনো বেড়ে উঠছে', beat: 'clear-thinking', lens: 'inside', setting: 'rural',
      state: start('chula', 'face', { ...alone, stretch: 0.6, poses: { hero: 'stir' } }),
      segments: [
        { text: 'পনেরো বছরে মস্তিষ্ক এখনো বেড়ে উঠছে।', ev: ['nimh-teen-brain'], cue: moment('a-thought', { ...teen, ease: 4 }) },
        { text: 'সামনের এই অংশ পাকা হয় সবার শেষে। ভেবেচিন্তে ঠিক করার অংশ।', ev: ['nimh-teen-brain'], cue: { ...into('brain', brain), highlight: ['prefrontal'], labels: ['prefrontal'], paths: [], ease: 5 } },
        { text: 'চাপও এই বয়সে বড়দের মতো করে লাগে না।', ev: ['nimh-teen-brain'], cue: moment('alarm-brain', teen) },
        { text: 'বিয়ে হলেই কেউ এক দিনে বড় হয়ে যায় না।', ev: ['nimh-teen-brain'], cue: leave('small', { poses: { hero: 'stir' } }, { ...teen, ease: 5 }) },
        { text: 'এ বয়সে রাতে আট থেকে দশ ঘণ্টা ঘুম দরকার। ও পায় পাঁচ।', ev: ['cdc-sleep'], cue: { view: 'face', ease: 4, stage: { poses: { hero: 'doze' } } } },
      ],
      interaction: {
        type: 'compare', prompt: 'একই মেয়ে, দুই ঘরে। বুকটা শুনুন।',
        a: { label: 'মায়ের কাছে', physiology: { heartRate: 74, breathRate: 14, breathDepth: 0.45, tension: 0 } }, b: { label: 'বকার ভয়ে', physiology: high },
        cue: { view: 'body', stage: { poses: { hero: 'absent' } } },
      },
      note: 'হৃৎস্পন্দনের সংখ্যাগুলো শুধু বোঝানোর জন্য নেওয়া উদাহরণ।',
    },
    {
      id: 'sf-outside', title: 'দেমাগ, না ভয়?', beat: 'companion', lens: 'outside', setting: 'rural',
      state: start('chula', 'three', { ...three, stretch: 0.6, poses: { hero: 'absent', near: 'standing', jaa: 'standing' } }),
      segments: [
        { text: 'হাত চলে না, কথা বলে না। এত দেমাগ!', ev: [], ...shashuri, cue: { view: 'near', ease: 4 } },
        { text: 'ভুল হলে আবার কথা শুনব। হাতটা কাঁপছে।', ev: [], ...shefali, cue: { view: 'face', ease: 4, physiology: rising, stage: { poses: { hero: 'brace' } } } },
        { text: 'চুপ থাকা, ক্লান্তি, কাজে মন না বসা, মন ভারী হলেও এমন হয়।', ev: ['nhs-child-depression', 'who-mhgap-dep'], cue: { view: 'body', ease: 4 } },
        { text: 'জা খেয়াল করেছে, মেয়েটা রোজ একই সময়ে জানালায় তাকায়।', ev: [], cue: { view: 'jaa', ease: 5 } },
        { text: 'স্কুলের কথা মনে পড়ে, না রে?', ev: ['nhs-helping-others'], ...jaa, cue: { view: 'jaa' } },
        { text: 'তিন মাসে এই প্রথম কেউ জিজ্ঞেস করল।', ev: [], cue: { view: 'face', ease: 4, physiology: { heartRate: 82, breathRate: 15, breathDepth: 0.5, tension: 0.1 }, stage: { stretch: 0.4, poses: { hero: 'notice' } } } },
      ],
      interaction: {
        type: 'say', prompt: 'আপনি এই বাড়ির বড় কেউ। শেফালিকে কী বলবেন?',
        cue: { view: 'three', stage: { poses: { hero: 'absent' } } },
        options: [
          { text: 'বোসো, আগে নাশতা খাও।', fits: true, cue: { view: 'face', stage: { stretch: 0.2, poses: { hero: 'notice' } } }, reply: 'কাঁধটা নামল। বাড়ির বড়দের আপন মনে হলে মেয়েদের মন কম ভাঙে, দেশের এক জরিপে দেখা গেছে।', evidence: ['rahman-2025', 'nhs-helping-others'] },
          { text: 'এত বড় মেয়ে, এটুকুও পারো না?', fits: false, cue: { view: 'body', stage: { stretch: 0.8, poses: { hero: 'brace' } } }, reply: 'ও বড় নয়, ওর বয়স পনেরো। ভয়ে হাত আরও কাঁপে।', evidence: ['nimh-teen-brain', 'openstax-ans'] },
          { text: 'ভুল হলে হোক। আমি দেখিয়ে দিচ্ছি।', fits: true, cue: { view: 'three', stage: { stretch: 0.2, poses: { hero: 'listen' } } }, reply: 'ভুলের ভয় কমলে শেখা সহজ হয়।', evidence: ['nhs-helping-others'] },
          { text: 'বাপের বাড়ির কথা ভুলে যাও।', fits: false, cue: { view: 'school', stage: { stretch: 0.9, poses: { hero: 'gaze' } } }, reply: 'আপন মানুষ থেকে সরালে একাকিত্ব বাড়ে। ফোনে মায়ের সঙ্গে কথা বলতে দিন।', evidence: ['nhs-loneliness'] },
        ],
      },
    },
    {
      id: 'sf-belief', title: 'বিয়ে হয়ে গেছে, পড়ে কী হবে?', beat: 'belief', lens: 'outside', setting: 'rural',
      state: start('chula', 'near', { ...three, stretch: 0.6, poses: { hero: 'stir', near: 'standing', jaa: 'standing' } }),
      segments: [
        { text: 'বিয়ে হয়ে গেছে। এখন পড়ে কী হবে?', ev: [], ...shashuri },
        { text: 'বাবাও ভেবেছিলেন, বিয়ে দিলে মেয়েটা নিরাপদে থাকবে।', ev: [], cue: { view: 'nail', ease: 5, stage: { glow: ['nail'] } } },
        { text: 'আসলে কম বয়সে বিয়ে হলে পড়া থামে, আর শরীর ও মনের ঝুঁকি বাড়ে।', ev: ['unicef-bd-child-marriage', 'burgess-2022'], cue: { view: 'small', ease: 5, stage: { glow: [] } } },
        { text: 'আইনে আঠারোর আগে মেয়েরা অপ্রাপ্তবয়স্ক। বিয়ে হলেও ওর বয়স পনেরোই।', ev: ['bd-child-marriage-2017'], cue: { view: 'body', ease: 4 } },
        { text: 'শাশুড়ি চুপ করে যান। তিনিও একদিন ছোট বউ ছিলেন।', ev: [], cue: { view: 'near', ease: 5, stage: { poses: { near: 'heed' } } } },
        { text: 'আমাকেও তো কেউ জিজ্ঞেস করেনি।', ev: [], ...shashuri, cue: { view: 'near' } },
      ],
    },
    {
      id: 'sf-bag', title: 'মায়ের ঘরে পাঁচটা জিনিস', beat: 'steps', lens: 'outside', setting: 'rural',
      state: start('maaghor', 'home', { ...withMa, stretch: 0.85, poses: { hero: 'toLeft', near: 'toRight' } }),
      segments: [
        { text: 'কয়েক দিনের জন্য শেফালি মায়ের কাছে এল।', ev: [] },
        { text: 'তোর ব্যাগটা আমি সরাইনি, মা।', ev: [], ...ma, cue: { view: 'mother', ease: 4 } },
        { text: 'সব আগের জায়গায়। শুধু রংটা নেই।', ev: [], cue: { view: 'touch', ease: 5 } },
      ],
      interaction: {
        type: 'touch', prompt: 'শেফালির জিনিসগুলো ছুঁয়ে দিন। রং ফিরুক।',
        note: 'মন ভারী হলে পছন্দের জিনিসও ফিকে লাগে। কষ্ট এক ছোঁয়ায় যায় না, ছোট করে শুরু করা যায়।',
        done: 'রং ফিরেছে। সেই মেয়েটা এখনো এখানেই আছে।',
        cue: { view: 'touch', stage: { ...withMa, glow: [], poses: { hero: 'notice', near: 'toRight' } } },
        from: { stretch: 0.85, pale: 0.35 },
        spots: [
          { mark: 'bag', name: 'স্কুলব্যাগ', reply: 'চেনে বাঁধা কাপড়ের পাখিটা বান্ধবীর বানানো। বান্ধবীর সঙ্গে কথা বলাও একাকিত্ব কমায়।', evidence: ['nhs-loneliness'], cue: { view: 'touch' } },
          { mark: 'shirt', name: 'স্কুলের জামা', reply: 'এখনো গায়ে হয়। ও তো স্কুলে যাওয়ার বয়সেই আছে।', evidence: ['bd-child-marriage-2017'], cue: { view: 'touch' } },
          { mark: 'book', name: 'অঙ্ক বই', reply: 'যে পাতায় থেমেছিল, সেই পাতাটা খোলাই আছে।', evidence: ['unicef-bd-child-marriage'], cue: { view: 'touch' } },
          { mark: 'plan', name: 'পড়ার রুটিন', reply: 'সব একসঙ্গে নয়। আজ শুধু একটা ঘর।', evidence: ['who-mhgap-dep'], cue: { view: 'touch' } },
          { mark: 'ludo', name: 'লুডুর ছক', reply: 'খেলা ওর পাওনা। কারও সঙ্গে বসে এক দান খেললেও একা লাগা কমে।', evidence: ['nhs-loneliness'], cue: { view: 'touch' } },
        ],
      },
    },
    {
      id: 'sf-help', title: 'আগে শরীরটা দেখি', beat: 'help', lens: 'outside', setting: 'any',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'toRight' } }),
      segments: [
        { text: 'শাশুড়িই নিয়ে এলেন। মেয়েটা খায় না, ঘুমায় না, কথা বলে না।', ev: [] },
        { text: 'আগে শরীরটা দেখি। রক্ত কম থাকলেও এমন ক্লান্ত লাগে।', ev: ['nhs-tiredness'], ...doctor, cue: { view: 'doctor', ease: 4 } },
        { text: 'শরীরের পাশে মনের খবরও নিতে হয়। ওর সঙ্গে একা একটু কথা বলব।', ev: ['who-lives-2014', 'nhs-child-depression'], ...doctor },
        { text: 'দেশের এক জরিপে, বিবাহিত কিশোরীদের সাতজনে প্রায় একজনের বিষণ্নতার লক্ষণ ছিল।', ev: ['rahman-2025'], cue: { view: 'face', ease: 4 } },
        { text: 'এ বয়সে মা হলে শরীরের ঝুঁকি বেশি। আগে ওকে বড় হতে দিন।', ev: ['who-adolescent-pregnancy'], ...doctor, cue: { view: 'pair', ease: 4 } },
        { text: 'দুই সপ্তাহের বেশি মন খারাপ থাকলে দেরি নয়। আগে বললে পাশে মানুষ থাকে।', ev: ['nhs-loneliness'], cue: { view: 'talk' } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'pair', overlay: 'alone' } },
        { text: 'কেউ গায়ে হাত তুললে ফোন ১০৯। এখনই বিপদ হলে ৯৯৯।', ev: ['bd-109', 'bd-999'], cue: { view: 'door', overlay: 'emergency' } },
      ],
    },
    {
      id: 'sf-stop', title: 'আরেকটা বিয়ের কথা', beat: 'prepare', lens: 'outside', setting: 'rural',
      state: start('maaghor', 'all', { away: [], stretch: 0.2, poses: { hero: 'toRight', near: 'toRight', miss: 'hearLeft' } }),
      segments: [
        { text: 'পাশের বাড়ির রিনার বিয়ে ঠিক হচ্ছে। বয়স চোদ্দো।', ev: [] },
        { text: 'শেফালি এবার চুপ থাকেনি। স্কুলের আপাকে বলেছে।', ev: [], cue: { view: 'pair', ease: 4 } },
        { text: 'ঠিক কাজ করেছ। এটা থামানো যায়।', ev: ['bd-child-marriage-2017'], ...apa, cue: { view: 'miss', ease: 4 } },
        { text: 'ফোন করুন ১০৯৮। শিশুদের জন্য, দিনরাত, বিনা খরচে।', ev: ['bd-1098'], cue: { view: 'phone', ease: 4, stage: { glow: ['phone'] } } },
        { text: 'ইউএনও, থানা, চেয়ারম্যান বা মেম্বারকেও জানানো যায়। থামানো তাঁদের দায়িত্ব।', ev: ['bd-child-marriage-2017'], cue: { view: 'all', ease: 5, stage: { glow: [] } } },
        { text: 'যার বিয়ে হয়ে গেছে, কষ্টে থাকলে সেও ফোন করতে পারে। আঠারো না হলে সে এখনো শিশু।', ev: ['bd-1098', 'bd-child-marriage-2017'], cue: { view: 'face', ease: 4, stage: { poses: { hero: 'call' } } } },
      ],
    },
    {
      id: 'sf-close', title: 'খালি পেরেকটা', beat: 'hope', lens: 'outside', setting: 'rural',
      state: start('chula', 'nail', { ...three, stretch: 0.25, glow: ['nail'], poses: { hero: 'notice', near: 'standing', jaa: 'standing' } }),
      segments: [
        { text: 'রান্নাঘরের এই পেরেকটা এত দিন খালি ছিল।', ev: [] },
        { text: 'আজ ভোরে সেখানে একটা ব্যাগ।', ev: [], cue: { ease: 4, stage: { glow: ['bag'], stretch: 0.1 } } },
        { text: 'সকালের রান্না আমরা দেখব। তুই স্কুলে যা।', ev: [], ...shashuri, cue: { view: 'near', ease: 4 } },
        { text: 'কষ্ট এক দিনে যায়নি। রাতে এখনো মাকে মনে পড়ে।', ev: ['nhs-loneliness'], cue: { view: 'face', ease: 4 } },
        { text: 'তবু এখন কেউ জিজ্ঞেস করে, আজ কী পড়লি?', ev: [], cue: { view: 'three', ease: 5 } },
        { text: 'জানালার ওপারে ঘণ্টা পড়ে। এবার সে উঠবে।', ev: [], cue: { view: 'school', ease: 5, stage: { stretch: 0, glow: ['bag'] } } },
        { text: 'আপনার আশপাশে এমন কেউ আছে? তাকে পনেরো থাকতে দিন।', ev: ['nhs-helping-others'], cue: { view: 'wide', ease: 6 } },
      ],
    },
  ],
  casting: { chamber: { hero: 'shefali', near: 'shashuri' } },
  keyTerms: [
    { term: 'বাল্যবিবাহ', en: 'Child marriage', meaning: 'মেয়ের বয়স আঠারো বা ছেলের বয়স একুশ হওয়ার আগে বিয়ে। আইন এটা থামাতে বলে। দোষ মেয়েটার নয়।', evidence: ['bd-child-marriage-2017'] },
    { term: 'প্রিফ্রন্টাল কর্টেক্স', en: 'Prefrontal cortex', meaning: 'কপালের পেছনে মস্তিষ্কের সামনের অংশ। ভেবেচিন্তে ঠিক করতে কাজে লাগে। পরিণত হয় সবার শেষে।', evidence: ['nimh-teen-brain'] },
  ],
  checks: [
    { id: 'q1', question: 'নতুন বউ চুপচাপ, কাজে ভুল করে, খায় না। আগে কী ভাববেন?', options: ['দেমাগ দেখাচ্ছে', 'ভয়, ক্লান্তি বা মন ভারী হতে পারে, জিজ্ঞেস করি', 'কদিন পর ঠিক হবে, কিছু বলব না'], answer: 1, explain: 'বাইরে থেকে অলসতা মনে হলেও ভেতরে ভয়, ঘুমের অভাব, অসুখ বা মনের কষ্ট থাকতে পারে।', scene: 'sf-outside', evidence: ['nhs-child-depression', 'nhs-tiredness'] },
    { id: 'q2', question: 'চোদ্দো বছরের এক মেয়ের বিয়ে ঠিক হচ্ছে শুনলেন। কী করবেন?', options: ['পরিবারের ব্যাপার, চুপ থাকব', '১০৯৮-এ ফোন করব, ইউএনও বা থানাকে জানাব', 'বিয়ের দিন পর্যন্ত অপেক্ষা করব'], answer: 1, explain: '১০৯৮ দিনরাত খোলা, খরচ নেই। খবর পেলে ব্যবস্থা নেওয়ার দায়িত্ব আইনে লেখা আছে।', scene: 'sf-stop', evidence: ['bd-1098', 'bd-child-marriage-2017'] },
  ],
  summary: [
    { text: 'বিয়ে হলেই মেয়েটা বড় হয়ে যায় না।', still: 'sf-brain-4' },
    { text: 'চুপ থাকা মানে দেমাগ নয়। জিজ্ঞেস করুন।', still: 'sf-outside-5' },
    { text: 'বাল্যবিবাহ থামাতে ফোন ১০৯৮।', still: 'sf-stop-4' },
    { text: 'ওকে পড়তে দিন, খেলতে দিন।', still: 'sf-close-2' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'শেফালি শিশু। স্বামীকে দেখানো হয়নি, দাম্পত্য বা ঘনিষ্ঠতার কোনো দৃশ্য, কথা বা ইঙ্গিত নেই, আর কোনো সংস্করণে যোগ করা যাবে না।',
    'ডাক্তার শুধু বলেন, এ বয়সে মা হলে শরীরের ঝুঁকি বেশি। কথাটা একজন চিকিৎসক আগে দেখবেন।',
    'গল্পের শেষ বাল্যবিবাহকে ঠিক বলে না। শাশুড়ি বদলেছেন, আইন বা ক্ষতি বদলায়নি।',
    'সাতজনে একজনের হিসাবটা এক জরিপের প্রশ্নপত্র থেকে, ডাক্তারের দেখা রোগ নয়।',
    'আইনের কথা একজন আইনজীবী মেলাবেন।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'শেফালির গল্পের প্রথম খসড়া। ভাষা, আইন ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }],
};
