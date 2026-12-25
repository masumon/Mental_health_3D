// Authoring source: Zohra four months after her husband's death, two cups of tea, and an empty chair in the yard.
// The dead man is never shown, not as a figure and not as a shape. The neighbour's scene says that her son died by
// suicide and never how. Outline: research topic T23, with docs/inner-world.md and docs/research/gaps.md added.
// People and lines are composed examples, and the app says so.
import { back, brain, calm, chest, inner, into, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const daughter = { voice: 'companion', who: 'near' };
const zohra = { voice: 'companion', who: 'near' };
const doctor = { voice: 'other', who: 'doctor' };
const alone = ['near', 'by', 'child'];
const heavy = { mood: 0.6, stretch: 0.15 };
const clear = { mood: 0, stretch: 0, pale: 0, stare: 0, thoughts: [] };

export default {
  schemaVersion: '1.1.0',
  id: 'grief',
  version: '0.1.0',
  title: 'প্রিয়জন হারানো',
  subtitle: 'জোহরার উঠান, দুটো চায়ের কাপ',
  audience: 'যিনি কাউকে হারিয়েছেন, আর তাঁর ছেলেমেয়ে, নাতিনাতনি, আত্মীয়, প্রতিবেশী',
  ages: ['teen', 'adult', 'older'],
  sensitive: true,
  contentNote:
    'এখানে মৃত্যুর পরের শোকের কথা আছে। একটা দৃশ্যে প্রতিবেশীর ছেলের আত্মহত্যার পরের নীরবতার কথা আছে, কীভাবে তা বলা হয়নি। মৃত কাউকে দেখানো হয়নি। জোহরা বানানো চরিত্র।',
  objectives: ['শোক ঢেউয়ের মতো কেন আসে', 'পাশের মানুষ কী বলবেন, কী বলবেন না', 'বহু মাসেও না কমলে কোথায় সাহায্য'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'gr-onset',
      title: 'দ্বিতীয় কাপ',
      beat: 'onset',
      lens: 'outside',
      setting: 'rural',
      state: start('kash', 'wide', { away: alone, poses: { hero: 'sit' } }),
      segments: [
        { text: 'চরের গ্রাম। কাশফুল ফুটেছে। বিকেলের চা।', ev: [], cue: { ease: 6 } },
        { text: 'জোহরার বয়স বায়ান্ন। অভ্যাসে দুই কাপ ঢাললেন।', ev: [], cue: { view: 'cups', ease: 5 } },
        {
          text: 'একটা নিজের। আরেকটা যাঁর, তিনি চার মাস হলো নেই।',
          ev: [],
          cue: { view: 'empty', ease: 6, stage: { mood: 0.3, glow: ['waits'], poses: { hero: 'gaze' } } },
        },
        { text: 'ধোঁয়া উঠছে। সামনে কেউ নেই।', ev: [], cue: { stage: { mood: 0.5 } } },
        {
          text: 'হাত ভুলে যায়। মন ভোলে না।',
          ev: [],
          ...inner,
          cue: { view: 'hero', stage: { ...heavy, glow: ['waits'], poses: { hero: 'tired' } } },
        },
      ],
      note: 'চেয়ারের আলোটা উপমা। মন যে এখনো অপেক্ষা করে, তা দেখানোর জন্য।',
    },
    {
      id: 'gr-search',
      title: 'চেনা কাশির শব্দ',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'rural',
      state: start('kash', 'face', { ...heavy, away: alone, glow: [], poses: { hero: 'tired' } }, { physiology: calm }),
      segments: [
        {
          text: 'হঠাৎ চেনা একটা কাশি। গেটের দিকে তাকান।',
          ev: ['cruse-sensing'],
          cue: { ease: 4, physiology: rising, stage: { glow: ['gate'], poses: { hero: 'startle' } } },
        },
        {
          text: 'ওই তো, এলো।',
          ev: [],
          ...inner,
          cue: { view: 'gate', ease: 5, stage: { glow: ['gate'], thoughts: ['ওই তো, এলো'], poses: { hero: 'notice' } } },
        },
        { text: 'কেউ নেই। শুধু রোদ আর কাশফুল।', ev: [], cue: { stage: { thoughts: [], glow: [] } } },
        {
          text: 'শব্দ শোনা, পাশে আছেন মনে হওয়া, শোকে এমন অনেকের হয়। আপনার মাথা খারাপ নয়।',
          ev: ['cruse-sensing', 'cruse-sensing-bn'],
          cue: { view: 'hero', physiology: calm, stage: { poses: { hero: 'ground' } } },
        },
        {
          text: 'এত বছর মাথা শিখেছে, মানুষটা এখানেই থাকেন।',
          ev: ['oconnor-2021'],
          cue: { ...into('brain', { ...brain, hippocampus: 'solid' }, heavy), cut: 1, highlight: ['hippocampus'], labels: ['hippocampus'] },
        },
        { text: 'মানুষটা নেই, এই খবরটা শিখতে তার সময় লাগে। তাই সে খোঁজে।', ev: ['oconnor-2021'], cue: {} },
        {
          text: 'শোক দুর্বলতা নয়। ভালোবাসার পর নতুন করে পথ চেনা।',
          ev: ['oconnor-2021'],
          cue: { ...back('wide', { mood: 0.4, stretch: 0, glow: ['waits'], poses: { hero: 'gaze' } }), labels: [], ease: 6 },
        },
      ],
      note: 'মস্তিষ্কের কথাটা গবেষকদের একটা ব্যাখ্যা, প্রমাণিত শেষ কথা নয়। তবে শব্দ যদি আদেশ দেয় বা ভয় দেখায়, ডাক্তারকে বলুন।',
    },
    {
      id: 'gr-body',
      title: 'শরীরও শোক করে',
      beat: 'body',
      lens: 'inside',
      setting: 'rural',
      state: start('kash', 'hero', { ...heavy, away: alone, glow: ['wave'], poses: { hero: 'belly' } }, { physiology: rising }),
      segments: [
        { text: 'বুকটা ফাঁকা লাগে।', ev: ['mariecurie-grief'], cue: { ...into('heart', chest, heavy), highlight: [], labels: [], ease: 5 } },
        {
          text: 'গলায় কী যেন আটকে থাকে।',
          ev: ['mariecurie-grief', ...sourcesOf('throat-tight')],
          cue: moment('throat-tight', { stage: heavy, labels: [] }),
        },
        {
          text: 'ভাত মুখে তুলতে ইচ্ছা করে না। পেট খালি, তবু ভরা।',
          ev: ['mariecurie-grief', ...sourcesOf('belly-knot')],
          cue: moment('belly-knot', { stage: heavy, labels: ['stomach'], paths: [] }),
        },
        {
          text: 'রাতে ঘুম ভাঙে। সারা দিন শরীর ভারী।',
          ev: ['mariecurie-grief', 'nhs-grief'],
          cue: leave('hero', { ...heavy, away: alone, glow: ['wave'], poses: { hero: 'cramp' } }, { body: 'low' }),
        },
        {
          text: 'তারপর শোকের একটা ঢেউ আসে। সব ঢেকে যায়। আবার সরে।',
          ev: ['sueryder-guilt', 'nhs-grief'],
          cue: { view: 'yard', ease: 6, stage: { mood: 0.8, stretch: 0.5, glow: ['wave'], poses: { hero: 'wipe' } } },
        },
        {
          text: 'বুকে ব্যথা না কমলে বা সঙ্গে শ্বাসকষ্ট হলে শোক বলে বসে থাকবেন না। এখনই ৯৯৯।',
          ev: ['nhs-chest-pain', 'mariecurie-grief', 'bd-999'],
          cue: { view: 'hero', overlay: 'emergency', stage: { mood: 0.5, stretch: 0.1, glow: [], poses: { hero: 'belly' } } },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'হারানোর পর এমন কিছু আপনার হয়েছে?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'কান্নাই আসে না, সব অসাড়',
            cue: { view: 'face', stage: { ...heavy, pale: 0.6, glow: [], poses: { hero: 'blank' } } },
            reply: 'এটাও শোক। কান্না না এলে ভালোবাসা কম ছিল, এমন নয়।',
            evidence: ['nhs-grief'],
          },
          {
            text: 'রাগ হয়, তাঁর ওপর, সবার ওপর',
            cue: { view: 'hero', stage: { ...heavy, glow: ['wave'], poses: { hero: 'storm' } } },
            reply: 'রাগও শোকের চেনা অংশ। তাতে আপনি খারাপ মানুষ হন না।',
            evidence: ['nhs-grief'],
          },
          {
            text: 'সবাই ভাবে সামলে নিয়েছি, আসলে পারিনি',
            cue: { view: 'wide', stage: { ...heavy, glow: ['waits'], poses: { hero: 'press' } } },
            reply: 'চুপ থাকা মানে ঠিক থাকা নয়। পুরুষেরা অনেক সময় শক্ত থাকার চাপে শোকটা লুকান।',
            evidence: ['cruse-men'],
          },
          {
            text: 'আমি কাউকে হারাইনি',
            cue: { view: 'yard', stage: { ...clear, glow: [], poses: { hero: 'sit' } } },
            reply: 'তাহলে পাশের মানুষটার জন্য দেখুন। আপনার একটা কথাই তাঁর দিন বদলাতে পারে।',
            evidence: ['mind-bereaved-friends'],
          },
        ],
      },
    },
    {
      id: 'gr-child',
      title: 'হাসি, তারপর অপরাধবোধ',
      beat: 'aftermath',
      lens: 'inside',
      setting: 'rural',
      state: start(
        'kash',
        'child',
        { mood: 0.25, away: ['near', 'by'], glow: ['spin'], poses: { hero: 'toLeft', child: 'free' } },
        { physiology: calm },
      ),
      segments: [
        { text: 'নাতনি মিনুর বয়স সাত। নানার বানানো চরকি ঘোরে, সে হাসে।', ev: [], cue: { ease: 5 } },
        {
          text: 'জোহরাও হেসে ফেলেন। বুকটা হালকা লাগে।',
          ev: ['sueryder-guilt'],
          cue: { view: 'hero', stage: { mood: 0.05, poses: { hero: 'toLeft', child: 'free' } } },
        },
        {
          text: 'ছি। এত তাড়াতাড়ি হাসলাম?',
          ev: ['sueryder-guilt'],
          ...inner,
          cue: { view: 'face', stage: { mood: 0.55, glow: ['waits'], thoughts: ['হাসলাম কেন'], poses: { hero: 'press', child: 'stand' } } },
        },
        {
          text: 'হাসি মানে ভুলে যাওয়া নয়। শোকের মাঝখানে হাসিও আসে।',
          ev: ['sueryder-guilt'],
          cue: { view: 'wide', stage: { mood: 0.3, thoughts: [], poses: { hero: 'ground', child: 'stand' } } },
        },
        {
          text: 'হঠাৎ চরকি থামে। মিনু কাঁদে। একটু পর আবার খেলে।',
          ev: ['cruse-children'],
          cue: { view: 'child', ease: 5, stage: { glow: [], poses: { hero: 'toLeft', child: 'lost' } } },
        },
        {
          text: 'শিশুর শোক এমনই। খেলছে মানে কষ্ট নেই, তা নয়।',
          ev: ['cruse-children'],
          cue: { stage: { glow: ['spin'], poses: { hero: 'toLeft', child: 'stand' } } },
        },
        {
          text: 'তাকে সোজা কথায় বলুন: নানা মারা গেছেন। তোমার কোনো দোষ নেই।',
          ev: ['cruse-children'],
          cue: { view: 'yard', ease: 6, stage: { mood: 0.15, glow: ['spin'], poses: { hero: 'toLeft', child: 'heed' } } },
        },
      ],
      note: '“ঘুমিয়ে আছেন” বা “বেড়াতে গেছেন” শুনলে ছোটরা ফেরার অপেক্ষা করে, ঘুমকেও ভয় পেতে পারে।',
    },
    {
      id: 'gr-people',
      title: 'এখনো কাঁদো?',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: start(
        'kash',
        'by',
        { mood: 0.5, away: ['near', 'child'], glow: ['waits'], poses: { hero: 'toLeft', by: 'stand' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'আত্মীয় এসে বললেন, এখনো কাঁদো? শক্ত হও।', ev: [], cue: { ease: 5 } },
        {
          text: 'চেয়ারটা সরিয়ে ফেলো। জমির কাগজটাও দেখা দরকার।',
          ev: [],
          voice: 'other',
          who: 'by',
          cue: { view: 'yard', stage: { stare: 0.5, poses: { hero: 'wipe', by: 'stand' } } },
        },
        {
          text: 'জোহরা চোখ মুছে চুপ। ভেতরে ঢেউটা আরও উঁচু হয়।',
          ev: [],
          cue: {
            view: 'face',
            stage: { mood: 0.75, stretch: 0.4, stare: 0, glow: ['waits', 'wave'], poses: { hero: 'press', by: 'stand' } },
          },
        },
        {
          text: 'কী রাখবেন, কী সরাবেন, কবে, সেটা তিনিই ঠিক করবেন।',
          ev: ['mariecurie-support', 'cruse-belongings'],
          cue: { view: 'empty', ease: 6, stage: { mood: 0.4, stretch: 0.1, glow: ['waits'] } },
        },
        {
          text: 'শোকের সময় না বুঝে জমি বা টাকার কাগজে সই নয়। বিধবার প্রাপ্য তাঁরই।',
          ev: ['widows-bd-2026'],
          cue: { view: 'hero', stage: { away: alone, poses: { hero: 'ground' } } },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'মেয়ে শিউলি পাশে বসলেন। কোন কথাটা মাকে একটু জায়গা দেয়?',
        options: [
          {
            text: 'কেঁদো না মা। সময়ে সব ঠিক হবে।',
            fits: false,
            cue: { view: 'pair', stage: { mood: 0.6, away: ['by', 'child'], glow: ['waits'], poses: { hero: 'press', near: 'toRight' } } },
            reply: 'ভালোবেসেই বলা। তবু শুনলে মনে হয়, কান্নাটা লুকাতে হবে।',
            evidence: ['cruse-say'],
          },
          {
            text: 'মা, আব্বার গল্প বলো।',
            fits: true,
            cue: {
              view: 'pair',
              stage: { ...clear, mood: 0.1, away: ['by', 'child'], glow: ['waits', 'beside'], poses: { hero: 'toLeft', near: 'toRight' } },
            },
            reply: 'তাঁর কথা তোলায় কষ্ট নতুন করে আসে না। মানুষটাকে মনে রাখার একজন সঙ্গী মেলে।',
            evidence: ['mind-bereaved-friends', 'mariecurie-support'],
          },
          {
            text: 'আমারও তো বাবা গেছে, আমি কি কাঁদছি?',
            fits: false,
            cue: { view: 'near', stage: { mood: 0.6, away: ['by', 'child'], glow: ['waits'], poses: { hero: 'wipe', near: 'tired' } } },
            reply: 'মেয়েরও শোক আছে, আর একেকজনের শোক একেক রকম। মাপামাপিতে দুজনেই একা হন।',
            evidence: ['nhs-grief', 'cruse-say'],
          },
        ],
      },
    },
    {
      id: 'gr-belief',
      title: 'কাঁদলে কি তাঁর কষ্ট হয়',
      beat: 'belief',
      lens: 'outside',
      setting: 'rural',
      state: start(
        'kash',
        'pair',
        { mood: 0.4, away: ['by', 'child'], glow: ['waits'], poses: { hero: 'press', near: 'toRight' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'লোকে বলে, কাঁদলে মৃতের কষ্ট হয়।', ev: [], cue: { ease: 5 } },
        { text: 'তাই জোহরা কান্না গিলে ফেলেন।', ev: [], cue: { view: 'face' } },
        {
          text: 'হাদিসে আছে, নবীজি (সা.) ছেলে ইব্রাহিমের মৃত্যুর সময় কেঁদেছিলেন।',
          ev: ['bukhari-1303'],
          cue: { view: 'wide', ease: 6, stage: { mood: 0.25 } },
        },
        {
          text: 'চোখের পানি দয়া ও ভালোবাসার। মুখে শুধু আল্লাহ যা পছন্দ করেন, তা-ই।',
          ev: ['bukhari-1303'],
          cue: { view: 'hero', physiology: calm, stage: { poses: { hero: 'wipe', near: 'toRight' } } },
        },
        {
          text: 'শোকের কোনো বাঁধা সময় নেই। চল্লিশ দিনে না কমলে দোষ আপনার নয়।',
          ev: ['nhs-grief', 'cruse-growing'],
          cue: { view: 'pair', stage: { mood: 0.1, glow: ['beside'], poses: { hero: 'belly', near: 'toRight' } } },
        },
        {
          text: 'দোয়া ও প্রার্থনায় অনেকে ভরসা পান। ইমাম বা ভরসার মানুষের সঙ্গে কথাও বলুন।',
          ev: ['cruse-sensing-bn', 'nhs-grief'],
          cue: { view: 'yard', ease: 6 },
        },
      ],
      note: 'ধর্মের কথাটা একজন আলেম দেখে ঠিক করবেন। অন্য ধর্মের মানুষ নিজের রীতিতে, নিজের মানুষদের সঙ্গে শোক করেন।',
    },
    {
      id: 'gr-story',
      title: 'আব্বার গল্প বলো',
      beat: 'steps',
      lens: 'inside',
      setting: 'rural',
      state: start(
        'kash',
        'cups',
        { mood: 0.4, away: ['by', 'child'], glow: ['waits'], poses: { hero: 'tired', near: 'toRight' } },
        { physiology: calm },
      ),
      segments: [
        { text: 'শিউলি দ্বিতীয় কাপটা সরান না। পাশে বসেন।', ev: [], cue: { ease: 5 } },
        {
          text: 'মা, টুপিটার গল্পটা আরেকবার বলো।',
          ev: ['mind-bereaved-friends'],
          ...daughter,
          cue: { view: 'pair', stage: { poses: { hero: 'toLeft', near: 'tellLeft' } } },
        },
        { text: 'চেয়ারের আলোটা একা জ্বলছে। গল্পে গল্পে ঘরের মানুষের কাছে আসুক।', ev: [], cue: { view: 'things', ease: 5 } },
      ],
      interaction: {
        type: 'touch',
        prompt: 'পাঁচটা জিনিস স্পর্শ করে দেখুন। প্রতিটায় একটা গল্প।',
        note: 'কোনো জিনিস ফেলতে হবে না। গল্পটা শুধু ভাগ হবে।',
        done: 'চেয়ারটা খালিই আছে। কিন্তু আলোটা এখন মানুষের মাঝখানে।',
        cue: {
          view: 'wide',
          physiology: calm,
          stage: { ...clear, away: ['by', 'child'], glow: ['beside'], poses: { hero: 'toLeft', near: 'toRight' } },
        },
        from: { mood: 0.4 },
        spots: [
          {
            mark: 'cup',
            name: 'চায়ের কাপ',
            reply: '“চিনি বেশি দিও।” রোজ বলতেন। নাম ধরে, হেসে, এমন কথা বলা যায়।',
            evidence: ['mind-bereaved-friends'],
          },
          {
            mark: 'cap',
            name: 'সাদা টুপি',
            reply: 'তাঁর জন্য দোয়া করুন। নিজের জন্যও। যাঁর যা রীতি, তাতেই মন ভরসা পায়।',
            evidence: ['nhs-grief', 'cruse-sensing-bn'],
          },
          {
            mark: 'umbrella',
            name: 'কালো ছাতা',
            reply: 'বৃষ্টিতে সবাইকে এগিয়ে দিতেন। এবার প্রতিবেশীরা আসুক, বাজারটা করে দিক।',
            evidence: ['mariecurie-support', 'nhs-helping-others'],
          },
          {
            mark: 'sandals',
            name: 'স্যান্ডেল',
            reply: 'এক বেলা একটু খাওয়া, একটু হাঁটা, ঘুমের একটা সময়। শোকের দিনেও শরীরের যত্ন লাগে।',
            evidence: ['mariecurie-grief', 'nhs-grief'],
          },
          {
            mark: 'chair',
            name: 'খালি চেয়ার',
            reply: 'আজ থাকুক। সরানোর দিন এলে মা নিজে বলবেন, সবাই মিলে সরাবে।',
            evidence: ['mariecurie-support'],
          },
        ],
      },
    },
    {
      id: 'gr-silence',
      title: 'পাশের বাড়ির নীরবতা',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: start(
        'chup',
        'lane',
        { mood: 0.6, away: ['near'], glow: ['whisper'], poses: { hero: 'tired', by: 'stand' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'পাশের বাড়ির আনোয়ারা। তাঁর উঠানে কেউ আসে না।', ev: ['cruse-suicide'], cue: { ease: 5 } },
        { text: 'গত বছর তাঁর ছেলে আত্মহত্যায় মারা গেছে।', ev: [], cue: { view: 'hero', ease: 6 } },
        {
          text: 'লোকে ফিসফিস করে, দোষ খোঁজে। ছেলেটার নামই আর কেউ নেয় না।',
          ev: ['cruse-suicide', 'mind-suicide-loss'],
          cue: { view: 'wide', stage: { stare: 0.4, poses: { hero: 'wipe', by: 'stand' } } },
        },
        {
          text: 'আমি কি কিছু দেখিনি?',
          ev: ['mind-suicide-loss'],
          ...inner,
          cue: { view: 'face', stage: { stare: 0, thoughts: ['আমার দোষ?'], poses: { hero: 'press' } } },
        },
        {
          text: 'জোহরা আজ গেলেন। কীভাবে, জিজ্ঞেস করলেন না।',
          ev: ['mind-bereaved-friends'],
          cue: {
            view: 'pair',
            ease: 5,
            stage: {
              mood: 0.4,
              away: ['by', 'lane'],
              thoughts: [],
              glow: ['whisper', 'beside'],
              poses: { hero: 'tired', near: 'toRight' },
            },
          },
        },
        {
          text: 'তোমার ছেলেটা কী সুন্দর বল খেলত। বলো তো ওর কথা।',
          ev: ['mind-bereaved-friends', 'cruse-suicide'],
          ...zohra,
          cue: { view: 'corner', ease: 6, stage: { mood: 0.15, glow: ['life', 'beside'] } },
        },
        {
          text: 'দোষ মায়ের নয়, ছেলেরও নয়। কারণ অনেক, একটা কথায় ধরা যায় না।',
          ev: ['mind-suicide-loss', 'cruse-suicide'],
          cue: { view: 'pair', physiology: calm, stage: { poses: { hero: 'toLeft', near: 'toRight' } } },
        },
        {
          text: 'এমন শোকে নিজেরও বাঁচতে ইচ্ছে না করতে পারে। তখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['mind-suicide-loss', 'nhs-suicidal-thoughts'],
          cue: { overlay: 'alone' },
        },
      ],
      note: 'পাড়ায় এমন হলে কারণ বা উপায় নিয়ে কথা ছড়াবেন না। পরিবারটার কাছে যান, মানুষটার জীবনের কথা বলুন।',
    },
    {
      id: 'gr-help',
      title: 'বহু মাসেও না কমলে',
      beat: 'help',
      lens: 'outside',
      setting: 'any',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'বেশির ভাগ মানুষের শোক ধীরে ধীরে একটু জায়গা দেয়। কারও বেলায় দেয় না।', ev: ['eisma-2023', 'cruse-growing'], cue: { ease: 5 } },
        {
          text: 'ছয় মাসের অনেক পরেও কষ্ট প্রতিদিন প্রথম দিনের মতো, জীবন থেমে আছে? তখন আসুন।',
          ev: ['eisma-2023'],
          ...doctor,
          cue: { view: 'talk' },
        },
        { text: 'তার আগেও আসা যায়, খাওয়া, ঘুম, নিজের যত্ন বন্ধ হয়ে গেলে।', ev: ['nhs-grief'], ...doctor, cue: { view: 'doctor' } },
        {
          text: 'শোকের জন্য আলাদা চিকিৎসা আছে, কথা বলে। বাইশটা গবেষণায় কষ্ট কমতে দেখা গেছে।',
          ev: ['komischke-2024'],
          ...doctor,
          cue: { view: 'pair', stage: { glow: ['near'] } },
        },
        {
          text: 'মনোরোগ বিশেষজ্ঞ, মনোবিজ্ঞানী, বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন।',
          ev: ['nhs-grief'],
          cue: { view: 'door', stage: { glow: ['door'] } },
        },
        {
          text: 'তাঁর কাছে চলে যেতে ইচ্ছা করলে আজই, এখনই একজনকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'pair', overlay: 'alone', stage: { glow: ['near'] } },
        },
        {
          text: 'এখনই বিপদ মনে হলে ৯৯৯।',
          ev: ['bd-999', 'nhs-suicidal-thoughts'],
          cue: { view: 'pair', overlay: 'emergency', stage: { glow: [] } },
        },
      ],
      note: 'ছয় মাস একটা মোটামুটি সীমা, ঘড়ি ধরা নিয়ম নয়। সমাজ ও ধর্মের রীতি দেখে ডাক্তার ঠিক করেন। একা শোক বয়ে নেওয়া সবচেয়ে কঠিন, তাই অপেক্ষা করবেন না।',
    },
    {
      id: 'gr-close',
      title: 'ছায়ার চারপাশে ফুল',
      beat: 'hope',
      lens: 'outside',
      setting: 'rural',
      state: start('gada', 'wide', { away: ['by', 'child'], poses: { hero: 'sit', near: 'toRight' } }, { physiology: calm }),
      segments: [
        { text: 'কয়েক মাস পর। সকালের রোদ। চেয়ারটা এখনো আছে।', ev: [], cue: { ease: 6 } },
        {
          text: 'তার ছায়াটা ছোট হয়নি। চারপাশে ফুল ফুটেছে।',
          ev: ['cruse-growing'],
          cue: { view: 'grown', ease: 7, stage: { glow: ['grow'] } },
        },
        { text: 'শোক থেকে যায়। জীবনটা তার চারপাশে একটু একটু করে বড় হয়।', ev: ['cruse-growing'], cue: {} },
        {
          text: 'আজও মনে পড়ল। আজ চা-টাও খেলাম।',
          ev: [],
          ...inner,
          cue: { view: 'hero', stage: { poses: { hero: 'gaze', near: 'toRight' } } },
        },
        {
          text: 'ঈদে, মৃত্যুর দিনে ঢেউ আবার আসতে পারে। সেদিন কেউ পাশে থাকুক।',
          ev: ['mariecurie-support'],
          cue: { view: 'yard', ease: 6, stage: { poses: { hero: 'toLeft', near: 'toRight' } } },
        },
        {
          text: 'মা, আরেক কাপ দিই?',
          ev: [],
          ...daughter,
          cue: { view: 'pair', stage: { glow: ['grow', 'beside'], poses: { hero: 'toLeft', near: 'tellLeft' } } },
        },
      ],
    },
  ],
  casting: { chamber: { hero: 'khala', near: 'shiuli' } },
  keyTerms: [
    {
      term: 'শোক',
      en: 'Grief',
      meaning: 'কাউকে বা কিছু হারানোর পর মন ও শরীরের সাড়া। দুঃখ, রাগ, অসাড় লাগা, ক্লান্তি, সবই এর মধ্যে পড়ে। এটা রোগ নয়।',
      evidence: ['nhs-grief'],
    },
    {
      term: 'দীর্ঘ শোক',
      en: 'Prolonged grief disorder',
      meaning: 'ছয় মাসের অনেক পরেও শোক প্রায় একই তীব্রতায় থাকা আর জীবন আটকে যাওয়া। তুলনায় কম মানুষের হয়, চিকিৎসা আছে।',
      evidence: ['eisma-2023', 'komischke-2024'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'শোকে থাকা মানুষকে কোন কথাটা একটু জায়গা দেয়?',
      options: ['শক্ত হও, আর কেঁদো না', 'তাঁর একটা গল্প বলবেন?', 'আপনার কষ্ট আমি জানি'],
      answer: 1,
      explain: 'নাম ধরে মনে করা আর শোনা। তাড়া দেওয়া বা মাপামাপি করলে মানুষ একা হয়ে যায়।',
      scene: 'gr-people',
      evidence: ['mind-bereaved-friends', 'cruse-say'],
    },
    {
      id: 'q2',
      question: 'নানা মারা যাওয়ার পর শিশু খেলছে। এর মানে কী?',
      options: ['সে কিছু বোঝেনি', 'তার কষ্ট নেই', 'শোক তার কাছে আসে আর যায়'],
      answer: 2,
      explain: 'ছোটরা শোকে ঢোকে, আবার বেরোয়। সোজা কথায় বলুন, আর জানান যে তার দোষ নেই।',
      scene: 'gr-child',
      evidence: ['cruse-children'],
    },
  ],
  today: 2,
  summary: [
    { text: 'শোক ঢেউয়ের মতো। ঠিক বা ভুল নিয়ম নেই।', still: 'gr-body-5' },
    { text: 'হাসলে ভুলে যাওয়া হয় না।', still: 'gr-child-2' },
    { text: 'নাম ধরে গল্প বলুন, শুনুন।', still: 'gr-story-2' },
    { text: 'বহু মাসেও না কমলে সাহায্য নিন।', still: 'gr-help-2' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'মৃত মানুষটাকে কোনো রূপে দেখানো হয়নি, শুধু তাঁর জিনিস আর আলো।',
    'আত্মহত্যায় হারানো পরিবারের দৃশ্যটা বিশেষজ্ঞ আগে দেখবেন। উপায়, জায়গা বা কারণ বলা হয়নি।',
    'দীর্ঘ শোকের সময়সীমা আর মস্তিষ্কের লাইনটা বিশেষজ্ঞ দেখবেন। মস্তিষ্কের কথাটা একটা ব্যাখ্যা।',
    'হাদিসের কথাটা ভাবার্থ, হুবহু উদ্ধৃতি নয়। একজন আলেম দেখে ঠিক করবেন।',
    'বিধবার প্রাপ্য নিয়ে কথাটা সাধারণ। কার কত, তা আইন ও ধর্মভেদে আলাদা, একজন আইনজীবী দেখবেন।',
    'বাংলাদেশে দীর্ঘ শোক কতজনের হয়, তার হিসাব পাওয়া যায়নি, তাই কোনো সংখ্যা বলা হয়নি।',
    'শোক শেষ হয়ে যাবে, এমন কোনো কথা দেওয়া হয়নি।',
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
    { version: '0.1.0', date: '2026-12-23', note: 'জোহরার গল্পের প্রথম খসড়া। চালিয়ে দেখা হয়নি। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' },
  ],
};
