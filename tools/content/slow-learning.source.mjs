// Authoring source: Roton counts seeds and gets stuck at three. The pictures carry the story and the voice explains.
// Script outline: research topic T44. People and lines are composed examples, and the app says so.
// Nobody is cured and nobody catches up here: his plant grows, stays small, and has a flower of its own.
import { all, brain, calm, DEEP, into, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const child = { voice: 'other', who: 'hero' };
const inner = { voice: 'inner', who: 'hero' };
const mother = { voice: 'companion', who: 'near' };
const father = { voice: 'companion', who: 'father' };
const elder = { voice: 'other', who: 'elder' };
const aunt = { voice: 'other', who: 'aunt' };
const doctor = { voice: 'other', who: 'doctor' };
const teacher = { voice: 'companion', who: 'by' };
const friend = { voice: 'companion', who: 'near' };
/** Everyone who is not in the picture just now. `small` is Roton at three and never stands beside himself. */
const without = (...here) => ['hero', 'near', 'elder', 'father', 'sister', 'aunt', 'small'].filter((id) => !here.includes(id));
const pupils = ['down', 'mate', 'teacher', 'boy', 'girl'];

export default {
  schemaVersion: '1.1.0',
  id: 'slow-learning',
  version: '0.2.0',
  title: 'শিখতে দেরি, কথা দেরিতে ফোটে',
  subtitle: 'রতনের ছোট চারা',
  audience: 'যে শিশুর শিখতে বা কথা বলতে দেরি হয়, তার মা-বাবা, দাদি আর শিক্ষক',
  ages: ['child', 'adult', 'older'],
  contentNote: 'এক শিশুকে অন্যের সঙ্গে তুলনা করা হয়, মা দোষ শোনেন। কেউ মারে না। রতন বানানো চরিত্র।',
  objectives: ['দেরি মানে কেন অলসতা নয়', 'কোন বয়সে কী না হলে দেখাবেন', 'ঘরে ও স্কুলে কীভাবে শেখাবেন'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি শিশুর রোগ নির্ণয় করে না। পরীক্ষা ও সিদ্ধান্ত ডাক্তারের সঙ্গে।',
  scenes: [
    {
      id: 'lt-onset',
      title: 'তিনের পরে পাঁচ',
      beat: 'onset',
      lens: 'inside',
      setting: 'rural',
      state: start('matirghor', 'wide', { away: without('hero', 'near'), stretch: 0.8, poses: { hero: 'count', near: 'toRight' } }),
      segments: [
        { text: 'বিকেল। রতন তেঁতুলবিচি গুনছে।', ev: [], cue: { ease: 4 } },
        { text: 'এক, দুই… পাঁচ।', ev: [], ...child, cue: { view: 'seeds' } },
        {
          text: 'সবাই পারে। আমি আটকে যাই।',
          ev: ['rcpsych-slow-learning'],
          ...inner,
          cue: { view: 'face', stage: { thoughts: ['আমি আটকে যাই'], poses: { hero: 'hold' } } },
        },
        { text: 'রতনের বয়স সাত। কথাও ফুটেছে দেরিতে।', ev: [], cue: { view: 'pair', stage: { thoughts: [] } } },
        { text: 'তিনটা চারা একই দিনে লাগানো। রতনেরটা এখনো ছোট।', ev: [], cue: { view: 'pots', ease: 4 } },
      ],
    },
    {
      id: 'lt-marks',
      title: 'দেয়ালের দুটো দাগ',
      beat: 'thoughts',
      lens: 'outside',
      setting: 'rural',
      state: start(
        'matirghor',
        'wall',
        { away: without('hero', 'near', 'aunt', 'sister'), stretch: 0.9, poses: { hero: 'hold', near: 'tired' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'নিচের দাগ রতনের। ওপরেরটা পাশের বাড়ির ছেলের।', ev: [] },
        { text: 'আমারটা কবে নামতা শিখেছে! তোরটা অলস।', ev: [], ...aunt, cue: { view: 'aunt' } },
        {
          text: 'আমি অলস না। মাথায় থাকে না।',
          ev: ['rcpsych-slow-learning'],
          ...inner,
          cue: { view: 'face', stage: { thoughts: ['থাকে না কেন?'] } },
        },
        {
          text: 'তুলনা করলে শিশু টের পায়। নিজেকে ছোট ভাবে।',
          ev: ['rcpsych-slow-learning'],
          // The sister stands where this camera stands, and her back filled the picture: she is out for these two lines.
          cue: { view: 'body', stage: { thoughts: [], away: without('hero', 'near', 'aunt') } },
        },
        { text: 'আমার কি কোনো ভুল হয়েছিল?', ev: [], ...mother, cue: { view: 'near' } },
        { text: 'বোন ঝুমুর একটা জিনিস দেখেছে। ছুঁয়ে গুনলে ভাই পারে।', ev: [], cue: { view: 'sister', stage: { away: without('hero', 'near', 'aunt', 'sister') } } },
      ],
    },
    {
      id: 'lt-brain',
      title: 'শেখা মানে বারবার',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'rural',
      state: start('matirghor', 'face', { away: without('hero', 'near'), stretch: 0.8, poses: { hero: 'hold' } }, { physiology: rising }),
      segments: [
        { text: 'বকা শুনলে ভয় জাগে। কারও পেট মোচড়ায়।', ev: sourcesOf('belly-knot'), cue: moment('belly-knot', { age: 'child' }) },
        { text: 'তখন গুছিয়ে ভাবা আরও কঠিন হয়।', ev: sourcesOf('thinking-dims'), cue: moment('thinking-dims', { age: 'child' }) },
        {
          text: 'ধমক থামল। এবার ভেতরটা শান্ত।',
          ev: [],
          cue: { ...leave('pair', { stretch: 0.5, poses: { hero: 'toLeft' } }, { age: 'child' }) },
        },
        {
          text: 'শোনা কথা চেনার কাজে লাগে মস্তিষ্কের এই পাশটা।',
          ev: ['ninds-brain'],
          cue: { ...into('brain', { ...brain, ...all(DEEP, 'ghost') }), highlight: ['temporal'], labels: ['temporal'], paths: [] },
        },
        {
          text: 'নতুন কিছু মনে রাখতে লাগে হিপোক্যাম্পাস।',
          ev: ['openstax-memory'],
          cue: {
            ...into('brain', { ...brain, hippocampus: 'solid', temporal: 'ghost' }),
            highlight: ['hippocampus'],
            labels: ['hippocampus'],
          },
        },
        { text: 'বারবার করলে শেখা বসে। রতনের লাগে আরও বেশিবার।', ev: ['rcpsych-slow-learning', 'rcn-small-steps'], cue: { labels: [] } },
      ],
      interaction: {
        type: 'find',
        target: 'hippocampus',
        prompt: 'নতুন কিছু মনে রাখতে কোনটা লাগে? খুঁজে স্পর্শ করুন।',
        success: 'ঠিক। এটা হিপোক্যাম্পাস। বারবার, একটু একটু করে শিখলে শেখা বসে।',
      },
      note: 'সরল করা ছবি। কোন শিশুর কেন দেরি হয়, তা এই ছবি বলে না। অনেক সময় কারণ জানাই যায় না।',
    },
    {
      id: 'lt-small',
      title: 'চার বছর আগে',
      beat: 'onset',
      lens: 'outside',
      setting: 'rural',
      state: start('matirghor', 'small', { away: without('small', 'near'), stretch: 0.3, poses: { near: 'toRight' } }),
      segments: [
        { text: 'চার বছর আগে। রতনের বয়স তখন তিন।', ev: [], cue: { ease: 4 } },
        { text: 'মুরগি দেখলে শুধু বলত, “কক”। আর কিছু নয়।', ev: [], cue: { view: 'small' } },
        { text: 'এক বছরেও শব্দে সাড়া না দিলে আগে কানের পরীক্ষা।', ev: ['evelina-speech'], cue: { view: 'yard' } },
        { text: 'দুই বছরেও কথা বলার চেষ্টা না করলে দেখান।', ev: ['evelina-speech'], cue: { view: 'small' } },
        { text: 'তিন বছরেও শুধু এক-দুই শব্দ? তখনও দেখান।', ev: ['evelina-speech'], cue: { view: 'near' } },
        { text: 'আগে পারত, এখন পারে না? যে বয়সেই হোক, দেরি নয়।', ev: ['aap-language-delay', 'cdc-lost-skills'], cue: { view: 'small' } },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনার চেনা কোনো শিশুর কি এমন হয়?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'ডাকলে অনেক সময় ফেরে না',
            cue: { view: 'small' },
            reply: 'কানে কম শুনলেও এমন হয়। আগে কানের পরীক্ষা।',
            evidence: ['aap-language-delay', 'evelina-speech'],
          },
          {
            text: 'কথা কম, ইশারায় বোঝায়',
            cue: { view: 'small' },
            reply: 'ইশারার সঙ্গে শব্দটাও বলে দিন। আর একবার দেখান।',
            evidence: ['aap-language-delay', 'nhs-learn-to-talk'],
          },
          {
            text: 'চোখে কম তাকায়, একা একা খেলে',
            cue: { view: 'yard' },
            reply: 'কারও কারও ক্ষেত্রে এটা অটিজমের ইশারা। পরীক্ষা করলে বোঝা যায়।',
            evidence: ['aap-language-delay', 'nhs-autism-signs'],
          },
          {
            text: 'একই পড়া বারবার ভুলে যায়',
            cue: { view: 'near' },
            reply: 'বকা নয়, ছোট ছোট ধাপ। শিক্ষককেও বলুন।',
            evidence: ['rcn-small-steps', 'rcpsych-slow-learning'],
          },
        ],
      },
    },
    {
      id: 'lt-belief',
      title: 'দাদির কথা',
      beat: 'belief',
      lens: 'outside',
      setting: 'rural',
      state: start('matirghor', 'three', {
        away: without('hero', 'near', 'elder'),
        stretch: 0.8,
        poses: { hero: 'hold', near: 'toLeft', elder: 'toRight' },
      }),
      segments: [
        { text: 'ওর বাপও দেরিতে কথা বলেছে। একটা তাবিজ দে।', ev: [], ...elder, cue: { view: 'elder' } },
        { text: 'কারও দেরি সত্যিই কেটে যায়। কার কাটবে, জানতে দেখিয়ে নেওয়া ভালো।', ev: ['aap-language-delay'], cue: { view: 'three' } },
        { text: 'গ্রহণের দিন বউ মাছ কুটেছিল!', ev: [], ...elder, cue: { view: 'elder' } },
        {
          text: 'কারণ অনেক সময় জানাই যায় না। মাকে দোষ দিয়ে লাভ নেই।',
          ev: ['nhs-learning-disability', 'rcpsych-slow-learning'],
          cue: { view: 'near', stage: { poses: { near: 'tired' } } },
        },
        { text: 'সিলেটে অটিজম আছে এমন শিশুদের মায়েরাও এমন দোষ শুনেছেন।', ev: ['sylhet-autism'], cue: { view: 'pair' } },
      ],
      interaction: {
        type: 'say',
        prompt: 'দাদিকে কী বললে ভালো হয়?',
        cue: { view: 'elder' },
        options: [
          {
            text: 'আপনার কথা শুনেই তো দেরি হলো!',
            fits: false,
            cue: { view: 'three', stage: { stretch: 0.95 } },
            reply: 'দাদি চুপ হয়ে গেলেন। রতন সব শুনল।',
            evidence: ['nhs-helping-others'],
          },
          {
            text: 'দোয়া করুন আম্মা। কাল কানটাও দেখাই।',
            fits: true,
            cue: { view: 'three', stage: { stretch: 0.4, poses: { near: 'tellLeft' } } },
            reply: 'দোয়া আর ডাক্তার পাশাপাশি চলে।',
            evidence: ['aap-language-delay', 'sylhet-autism'],
          },
          {
            text: 'আম্মা, রোজ ওকে একটা ছড়া শোনাবেন?',
            fits: true,
            cue: { view: 'elder', stage: { stretch: 0.4 } },
            reply: 'দাদির মুখে হাসি। ছড়া আর গান কথা শিখতে সাহায্য করে।',
            evidence: ['nhs-learn-to-talk'],
          },
          {
            text: 'আচ্ছা, আর দুই বছর দেখি।',
            fits: false,
            cue: { view: 'pots', stage: { stretch: 0.95 } },
            reply: 'আগে সাহায্য পেলে সত্যিকার তফাত হতে পারে। বসে থাকবেন না।',
            evidence: ['cdc-act-early', 'aap-language-delay'],
          },
        ],
      },
    },
    {
      id: 'lt-doctor',
      title: 'আগে কান',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'toRight', doctor: 'listen' } }),
      segments: [
        {
          text: 'আগে কানের পরীক্ষা। শুনতে কম পেলে কথাও দেরিতে আসে।',
          ev: ['aap-language-delay', 'evelina-speech'],
          ...doctor,
          cue: { view: 'doctor' },
        },
        { text: 'এটা কি মনের অসুখ?', ev: [], ...mother, cue: { view: 'pair' } },
        { text: 'না। শেখার গতি ধীর হওয়া মানসিক রোগ নয়।', ev: ['rcpsych-slow-learning'], ...doctor, cue: { view: 'talk' } },
        {
          text: 'সবার সমান হবে, এ কথা দিতে পারি না। তবে ও শিখবে, নিজের গতিতে।',
          ev: ['rcpsych-slow-learning'],
          ...doctor,
          cue: { view: 'doctor' },
        },
        { text: 'কথার জন্য আছেন স্পিচ থেরাপিস্ট।', ev: ['aap-language-delay', 'nhs-learn-to-talk'], cue: { view: 'face' } },
        { text: 'বড় সরকারি হাসপাতালে শিশু বিকাশ কেন্দ্র আছে কি না, জিজ্ঞেস করুন।', ev: ['ds-bikash'], cue: { view: 'door' } },
        { text: 'কোথায় যাবেন না জানলে স্বাস্থ্য বাতায়ন, ১৬২৬৩।', ev: ['bd-16263'], cue: { view: 'door' } },
      ],
    },
    {
      id: 'lt-hands',
      title: 'হাত দিয়ে শেখা',
      beat: 'steps',
      lens: 'outside',
      setting: 'rural',
      state: start('matirghor', 'pair', {
        away: without('hero', 'near', 'sister'),
        stretch: 0.8,
        poses: { hero: 'hold', near: 'toRight' },
      }),
      segments: [
        { text: 'মা খাতা সরিয়ে রাখলেন। ঝুমুর বিচি আনল।', ev: [] },
        { text: 'একবারে এক ধাপ। আগে করে দেখান, তারপর সে করুক।', ev: ['rcn-small-steps'], cue: { view: 'seeds' } },
      ],
      interaction: {
        type: 'touch',
        prompt: 'রতনের সঙ্গে শিখুন। একে একে স্পর্শ করুন।',
        note: 'ঘরে যা আছে, তা দিয়েই হয়।',
        done: 'চারাটা একটু সোজা হলো। রতনও।',
        cue: { view: 'touch', stage: { stretch: 0, poses: { hero: 'toLeft', near: 'offerRight' } } },
        from: { stretch: 0.8 },
        spots: [
          { mark: 'seeds', name: 'তেঁতুলবিচি', reply: 'ছুঁয়ে ছুঁয়ে সারি। এক, দুই, তিন।', evidence: ['rcn-small-steps'], cue: { view: 'seeds' } },
          {
            mark: 'clay',
            name: 'মাটির দলা',
            reply: 'আগে গোল। তারপর ঠোঁট। এক ধাপ করে একটা পাখি।',
            evidence: ['rcn-small-steps'],
            cue: { view: 'clay' },
          },
          {
            mark: 'hen',
            name: 'উঠানের মুরগি',
            reply: '“কক” বললে মা বলেন, হ্যাঁ, মুরগি দানা খায়।',
            evidence: ['nhs-build-sentences'],
            cue: { view: 'touch' },
          },
          {
            mark: 'plant',
            name: 'রতনের চারা',
            reply: 'আজ তিন পর্যন্ত পেরেছ! ছোট ধাপেও বাহবা।',
            evidence: ['rcn-small-steps'],
            cue: { view: 'his' },
          },
        ],
      },
    },
    {
      id: 'lt-mother',
      title: 'মায়ের দিকেও তাকান',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: start('matirghor', 'near', { away: without('near', 'father'), stretch: 0.4, poses: { near: 'tired', father: 'toRight' } }),
      segments: [
        { text: 'সারা দিন ওর পেছনে। আর পারি না।', ev: [], ...mother },
        {
          text: 'দেশে এমন শিশুদের ৯০৬ জন অভিভাবকের মধ্যে প্রতি দশে প্রায় আটজন মাঝারি চাপে ছিলেন।',
          ev: ['bd-ndd-caregivers'],
          cue: { view: 'father', ease: 4 },
        },
        {
          text: 'কাল থেকে বিকেলটা আমার। তুমি একটু শোও।',
          ev: ['nia-care'],
          ...father,
          cue: { view: 'father', stage: { stretch: 0.2, poses: { near: 'toLeft', father: 'offerRight' } } },
        },
        { text: 'মায়ের বিশ্রামও শিশুর যত্ন।', ev: ['nia-care'], cue: { view: 'near' } },
        { text: 'দুই সপ্তাহের বেশি মন ভার থাকলে নিজের জন্যও ডাক্তার দেখান।', ev: ['nhs-low-mood'], cue: { view: 'father' } },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'near', overlay: 'alone' },
        },
      ],
    },
    {
      id: 'lt-school',
      title: 'একবারে একটা কথা',
      beat: 'help',
      lens: 'inside',
      setting: 'rural',
      state: start(
        'tiffin',
        'wide',
        { away: pupils, stretch: 0.4, poses: { hero: 'hold', near: 'toRight', by: 'standing' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'ক্লাসে কেউ হেসেছে, “এত বড় ছেলে, তিনের পরে আটকায়!”', ev: [] },
        { text: 'আমি আর স্কুলে যাব না।', ev: ['rcpsych-slow-learning'], ...inner, cue: { view: 'face', stage: { thoughts: ['যাব না'] } } },
        {
          text: 'রতন, আগে বইটা খোলো। শুধু এটুকু।',
          ev: ['rcn-small-steps'],
          ...teacher,
          cue: { view: 'by', physiology: calm, stage: { stretch: 0.1, thoughts: [] } },
        },
        {
          text: 'আমার কাছে বিচি আছে। চল, একসঙ্গে গুনি।',
          ev: [],
          ...friend,
          cue: { view: 'pair', stage: { poses: { hero: 'toLeft', near: 'offerRight' } } },
        },
        { text: 'মারলে শেখা হয় না। দেশে স্কুলে মারা আদালতের রায়ে নিষেধ।', ev: ['endcp-bd', 'arnsten-2009'], cue: { view: 'field' } },
        {
          id: 'lt-school-5b',
          text: 'কেউ সব বোঝে, শুধু পড়তে গেলে অক্ষর আটকায়। এর নাম ডিসলেক্সিয়া। বুদ্ধির সঙ্গে সম্পর্ক নেই।',
          ev: ['nhs-dyslexia'],
          cue: { view: 'near' },
        },
        { id: 'lt-school-5c', text: 'আগে শিক্ষকের সঙ্গে বসুন। চোখ আর কানও দেখান।', ev: ['nhs-dyslexia'], cue: { view: 'by' } },
        { text: 'অনেকে বড় হয়ে কাজ করেন, সংসার করেন। কারও সাহায্য বেশি লাগে।', ev: ['nhs-learning-disability'], cue: { view: 'wide' } },
      ],
      interaction: {
        type: 'compare',
        prompt: 'দুভাবে বললে ভেতরে কেমন লাগে, মিলিয়ে দেখুন।',
        a: { label: 'পাঁচটা কাজ একসঙ্গে, ধমকে', physiology: rising },
        b: { label: 'একটা কাজ, আস্তে', physiology: calm },
        cue: { view: 'face' },
      },
      note: 'মিনিটের স্পন্দনগুলো শুধু বোঝানোর জন্য নেওয়া উদাহরণ।',
    },
    {
      id: 'lt-close',
      title: 'নিজের ফুল',
      beat: 'hope',
      lens: 'outside',
      setting: 'rural',
      state: start('matirghor', 'wall', {
        away: without('hero', 'near', 'sister'),
        stretch: 0.2,
        glow: ['rubbed'],
        poses: { hero: 'toLeft', near: 'toRight' },
      }),
      segments: [
        { text: 'মা পাশের বাড়ির দাগটা মুছে দিলেন।', ev: ['rcpsych-slow-learning'] },
        { text: 'এখন শুধু রতনের দাগ। গত বছর এখানে, আজ এখানে।', ev: [], cue: { view: 'wall', stage: { glow: ['own'] } } },
        {
          text: 'একই উচ্চতা হবে, এ কথা কেউ দেয় না। কিন্তু ও বাড়ছে।',
          ev: ['rcpsych-slow-learning'],
          cue: { view: 'pots', stage: { stretch: 0.05, glow: ['own', 'flower'] } },
        },
        { text: 'চারাটা অন্য জাতের। ফুলটা ওর নিজের।', ev: [], cue: { view: 'his' } },
        { text: 'এক, দুই, তিন!', ev: [], ...child, cue: { view: 'face', stage: { poses: { hero: 'tellLeft' } } } },
        {
          text: 'দেরি দেখলে বসে থাকা নয়। আগে কান, তারপর শেখার সাহায্য।',
          ev: ['aap-language-delay', 'cdc-act-early'],
          cue: { view: 'wide', ease: 5 },
        },
      ],
    },
  ],
  casting: { chamber: { hero: 'roton', near: 'jamila' }, tiffin: { hero: 'roton', near: 'tuni', by: 'tithi' } },
  keyTerms: [
    {
      term: 'শেখার গতি ধীর',
      en: 'Learning disability',
      meaning: 'নতুন জিনিস বুঝতে ও শিখতে সমবয়সীদের চেয়ে বেশি সময় লাগে। মানসিক রোগ নয়। আছে কি না, পরীক্ষা করে বলতে হয়।',
      evidence: ['nhs-learning-disability', 'rcpsych-slow-learning'],
    },
    {
      term: 'স্পিচ থেরাপি',
      en: 'Speech and language therapy',
      meaning: 'কথা বোঝা ও বলা শেখার চিকিৎসা। প্রশিক্ষণ পাওয়া একজন মানুষ শিশু ও মা-বাবার সঙ্গে কাজ করেন।',
      evidence: ['aap-language-delay', 'nhs-learn-to-talk'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'তিন বছরের শিশু শুধু এক-দুই শব্দ বলে। আগে কী?',
      options: ['আরও দুই বছর দেখা', 'কানের পরীক্ষা ও ডাক্তার', 'বেশি করে বকা'],
      answer: 1,
      explain: 'কানে কম শুনলেও কথা দেরিতে আসে। আগে সাহায্য পেলে তফাত হতে পারে।',
      scene: 'lt-small',
      evidence: ['aap-language-delay', 'evelina-speech', 'cdc-act-early'],
    },
    {
      id: 'q2',
      question: 'রতনকে শেখাতে কোনটা কাজে লাগে?',
      options: ['পাশের বাড়ির ছেলের সঙ্গে তুলনা', 'একসঙ্গে পাঁচটা কাজ দেওয়া', 'এক ধাপ করে, হাতে ধরে'],
      answer: 2,
      explain: 'ছোট ধাপ, করে দেখানো, বারবার করা, আর ছোট ধাপেও বাহবা।',
      scene: 'lt-hands',
      evidence: ['rcn-small-steps'],
    },
  ],
  today: 2,
  summary: [
    { text: 'দেরি মানে অলসতা নয়, মায়ের দোষও নয়।', still: 'lt-marks-3' },
    { text: 'কথা দেরিতে এলে আগে কানের পরীক্ষা।', still: 'lt-doctor-1' },
    { text: 'এক ধাপ করে, হাতে ধরে, বারবার।', still: 'lt-hands-2' },
    { text: 'তুলনা শুধু গতকালের নিজের সঙ্গে।', still: 'lt-close-2' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'রতনের কী আছে, গল্প তা বলে না। দর্শকের শিশু নিয়েও কিছু ধরে নেয় না।',
    'সে সবার সমান হয়ে গেল, এমন কথা নেই। চারাটা ছোটই থাকে।',
    'বয়সের সীমাগুলো যুক্তরাজ্য ও যুক্তরাষ্ট্রের পাতা থেকে নেওয়া। শিশু বিশেষজ্ঞ ও স্পিচ থেরাপিস্টের দেখা বাকি।',
    'শিশু বিকাশ কেন্দ্র কমছে বলে খবর আছে। তাই “আছে কি না জিজ্ঞেস করুন” বলা হয়েছে।',
    'গ্রহণের বিশ্বাস আর তাবিজ নিয়ে তর্ক বা হাসাহাসি নেই। দাদিকে একটা কাজ দেওয়া হয়।',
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
    { version: '0.1.0', date: '2026-12-23', note: 'রতনের গল্পের প্রথম খসড়া। চালিয়ে দেখা হয়নি। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' },
    { version: '0.2.0', date: '2026-12-23', note: 'শুধু পড়তে কষ্ট হওয়া (ডিসলেক্সিয়া) নিয়ে দুই লাইন যোগ। চালিয়ে দেখা হয়নি।' },
  ],
};
