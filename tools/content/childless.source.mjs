// Authoring source: Shahida's quilt. The pictures carry the story and the voice explains.
// Script outline: research topic T10. People and lines are composed examples, and the app says so.
// The quilt is the grief nobody sees: each question pulls at a thread, and it never tears.
// The story promises no child and no treatment that works. It never says whose body is the reason.
// No baby's face is shown, and the lost pregnancy is told in one sentence, without a picture of it.
import { all, back, calm, CORTEX, inner, into, person, start } from './shared.mjs';

const heavy = { heartRate: 82, breathRate: 11, breathDepth: 0.26, tension: 0.3 };
const pulled = { heartRate: 90, breathRate: 15, breathDepth: 0.28, tension: 0.42 };
const mamun = { voice: 'companion', who: 'near' };
const aunt = { voice: 'other', who: 'by' };
const shahida = { voice: 'other', who: 'hero' };
const doctor = { voice: 'other', who: 'doctor' };
const glands = { ...person, ...all(CORTEX, 'ghost'), hypothalamus: 'solid', pituitary: 'solid', adrenals: 'solid', kidneys: 'ghost' };

export default {
  schemaVersion: '1.1.0',
  id: 'childless',
  version: '0.3.0',
  title: 'সন্তান না হওয়া, বা হারানো',
  subtitle: 'শাহিদার কাঁথা',
  audience: 'যাঁরা সন্তান চেয়ে পাননি বা হারিয়েছেন, আর যাঁরা তাঁদের পাশে থাকেন',
  ages: ['adult'],
  contentNote:
    'এখানে সন্তান না হওয়া আর গর্ভের সন্তান হারানোর কথা আছে। একটা দোলনাও দেখা যাবে। ভারী লাগলে থামুন, পরে দেখুন। শাহিদা ও মামুন বানানো চরিত্র।',
  objectives: ['না-পাওয়ার শোক মন আর শরীরে কেমন লাগে', 'কেন এটা একা বউয়ের দোষ নয়', 'দুজনে কী করবেন, পরিবার কী বলবে'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি রোগ ধরে না, সন্তান হওয়ার কথাও দেয় না। চিকিৎসার সিদ্ধান্ত ডাক্তারের সঙ্গে।',
  scenes: [
    {
      id: 'ch-onset',
      title: 'দাওয়াতের উঠান',
      beat: 'onset',
      lens: 'inside',
      setting: 'urban',
      state: start('akika', 'feast', {}),
      segments: [
        { text: 'দুপুর। আত্মীয়ের বাড়িতে আকিকার দাওয়াত।', ev: [], cue: { ease: 4 } },
        { text: 'দোলনায় নতুন শিশু।', ev: [], cue: { view: 'cradle', stage: { glow: ['cradle'] } } },
        {
          text: 'শাহিদার কোলে একটা কাঁথা। নিজের হাতে সেলাই করা।',
          ev: [],
          cue: { view: 'lap', stage: { glow: ['lap'], poses: { hero: 'sit' } } },
        },
        { text: 'কী গো, সুখবর কবে?', ev: [], ...aunt, cue: { view: 'three', stage: { glow: [], poses: { hero: 'toLeft' } } } },
        {
          text: 'একটা প্রশ্ন। কাঁথার একটা সুতায় টান।',
          ev: [],
          cue: { view: 'ask', physiology: pulled, ease: 3, stage: { glow: ['tug-ask'], mood: 0.2, poses: { hero: 'hold' } } },
        },
        {
          text: 'চারপাশের শব্দ ভোঁতা হয়ে আসে। শোকে এমন অসাড় লাগতে পারে।',
          ev: ['nhs-grief'],
          cue: { view: 'face', ease: 6, stage: { pale: 0.55, mood: 0.35 } },
        },
      ],
    },
    {
      id: 'ch-body',
      title: 'বুকের ভার',
      beat: 'body',
      lens: 'inside',
      setting: 'urban',
      state: start(
        'akika',
        'body',
        { poses: { hero: 'hold' }, glow: ['hot-throat', 'hot-chest'], pale: 0.4, mood: 0.3 },
        { physiology: heavy },
      ),
      segments: [
        { text: 'বুক ভার। গলায় যেন কিছু আটকে আছে।', ev: ['mariecurie-grief'] },
        {
          text: 'এটা ভান নয়। শোক শরীরেও লাগে।',
          ev: ['mariecurie-grief'],
          cue: { ...into('person', person, { glow: [] }), paths: ['body-to-brain'] },
        },
        {
          text: 'চাপে মস্তিষ্কের হাইপোথ্যালামাস খবর পাঠায় পিটুইটারিতে।',
          ev: ['apa-stress'],
          cue: {
            view: 'head',
            parts: glands,
            cut: 1,
            paths: [],
            highlight: ['hypothalamus', 'pituitary'],
            labels: ['hypothalamus', 'pituitary'],
          },
        },
        {
          text: 'সেখান থেকে খবর যায় অ্যাড্রিনালে। বাড়ে কর্টিসল, চাপের হরমোন।',
          ev: ['apa-stress', 'openstax-adrenal'],
          cue: { view: 'adrenal', cut: 0, highlight: ['adrenals'], labels: ['adrenals'] },
        },
        {
          text: 'চাপ অনেক দিন চললে শরীর ক্লান্ত হয়।',
          ev: ['apa-stress'],
          cue: { ...back('watch', { glow: [], poses: { hero: 'low' } }), labels: [] },
        },
        { text: 'ঘুম আসে না।', ev: ['mariecurie-grief'], cue: { view: 'face', stage: { poses: { hero: 'awake' } } } },
        {
          id: 'ch-body-6b',
          text: 'পেট খালি খালি লাগে। শোকে এগুলোও হতে পারে।',
          ev: ['mariecurie-grief'],
          cue: { view: 'body', ease: 6, stage: { poses: { hero: 'belly' } } },
        },
      ],
      note: 'শোক কোনো একটা হরমোনের ব্যাপার নয়। আর বুকে চাপ নতুন বা তীব্র হলে শোক ধরে না নিয়ে ডাক্তার দেখাতে হয়।',
    },
    {
      id: 'ch-thoughts',
      title: 'মাথার ভেতর',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'urban',
      state: start('akika', 'watch', { poses: { hero: 'tired' }, pale: 0.5, mood: 0.35 }, { physiology: heavy }),
      segments: [
        { text: 'শুধু আমার হয় না কেন?', ev: [], ...inner, cue: { stage: { thoughts: ['শুধু আমার হয় না'] } } },
        {
          text: 'আমি কিছু ভুল করেছি?',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { poses: { hero: 'low' }, thoughts: ['শুধু আমার হয় না', 'আমার ভুল?'] } },
        },
        {
          text: 'আমার কি কোনো দাম নেই?',
          ev: ['who-infertility'],
          ...inner,
          cue: {
            view: 'body',
            stage: { poses: { hero: 'ashamed' }, mood: 0.45, thoughts: ['শুধু আমার হয় না', 'আমার ভুল?', 'আমার দাম নেই?'] },
          },
        },
        {
          text: 'এই কষ্টে নিজের দাম কম মনে হতে পারে। মনে হওয়া আর সত্যি এক নয়।',
          ev: ['who-infertility'],
          cue: { view: 'face', stage: { poses: { hero: 'tired' }, thoughts: ['আমার দাম নেই?'] } },
        },
        {
          text: 'পৃথিবীতে প্রায় ছয়জনে একজন জীবনে কখনো এই সমস্যায় পড়েন।',
          ev: ['who-infertility'],
          cue: { view: 'feast', ease: 7, stage: { thoughts: [], mood: 0.25, pale: 0.35 } },
        },
        {
          text: 'ঢাকার এক কেন্দ্রে এমন ৩০০ নারীর অর্ধেকের বেশি বিষণ্নতার লক্ষণ জানিয়েছেন।',
          ev: ['hasan-2023'],
          cue: { view: 'watch', stage: { poses: { hero: 'absent' } } },
        },
      ],
      note: 'ঢাকার গবেষণাটি একটা কেন্দ্রের, শুধু নারীদের নিয়ে। পুরুষদের কষ্টের হিসাব সেখানে নেই।',
    },
    {
      id: 'ch-kantha',
      title: 'যে শোক কেউ দেখে না',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'urban',
      state: start('akika', 'lap', { poses: { hero: 'sit' }, glow: ['lap'], pale: 0.35, mood: 0.25 }, { physiology: heavy }),
      segments: [
        { text: 'কাঁথাটা শুরু হয়েছিল দুই বছর আগে।', ev: [] },
        {
          text: 'তখন পেটে সন্তান এসেছিল। তিন মাসে চলে গেল।',
          ev: [],
          cue: { view: 'face', ease: 7, stage: { glow: [], poses: { hero: 'low' } } },
        },
        { text: 'বাইরের কেউ জানে না। তাই কেউ পাশে বসে না।', ev: [], cue: { view: 'feast', stage: { poses: { hero: 'absent' } } } },
        {
          text: 'শোক শুধু মৃত্যুতে আসে না। চেয়ে না পেলেও আসে।',
          ev: ['nhs-grief', 'bacp-infertility'],
          cue: { view: 'lap', stage: { glow: ['lap'], poses: { hero: 'sit' } } },
        },
        {
          text: 'গর্ভের সন্তান হারানো খুব কম সময়ই কারও কোনো কাজের জন্য হয়।',
          ev: ['govscot-partners'],
          cue: { view: 'body', stage: { glow: [], poses: { hero: 'hold' } } },
        },
        {
          text: 'কাঁদা, রাগ, চুপ হয়ে যাওয়া। শোকের কোনো একটা ঠিক নিয়ম নেই।',
          ev: ['nhs-grief'],
          cue: { view: 'face', stage: { mood: 0.2, pale: 0.25, glow: ['hot-eyes'], poses: { hero: 'low' } } },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনার কোনটা চেনা লাগে?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'নিজেকে দোষ দেওয়া',
            cue: { view: 'face', stage: { glow: [], poses: { hero: 'tired' } } },
            reply: 'শোকে অপরাধবোধ আসতে পারে। তার মানে এই নয় যে দোষ আপনার।',
            evidence: ['nhs-grief', 'govscot-partners'],
          },
          {
            text: 'বুক ভার, ঘুম নেই',
            cue: { view: 'body', stage: { glow: ['hot-throat', 'hot-chest'], poses: { hero: 'hold' } } },
            reply: 'শোক শরীরেও লাগে। চলতে থাকলে, বা হঠাৎ তীব্র হলে ডাক্তার দেখান।',
            evidence: ['mariecurie-grief'],
          },
          {
            text: 'মুখ ফুটে বলতে পারি না',
            cue: { view: 'near', stage: { glow: ['tug-quiet'], poses: { near: 'tired' } } },
            reply: 'অনেকেই পারেন না, পুরুষরাও। সামনে মামুনের কথা আছে।',
            evidence: ['hexi-men'],
          },
          {
            text: 'কোনোটাই না',
            cue: { view: 'lap', stage: { glow: ['lap'], poses: { hero: 'sit' } } },
            reply: 'সেটাও ঠিক আছে। একেকজনের শোক একেক রকম।',
            evidence: ['nhs-grief'],
          },
        ],
      },
    },
    {
      id: 'ch-tugs',
      title: 'তিনটা টান',
      beat: 'urge',
      lens: 'inside',
      setting: 'urban',
      state: start('akika', 'ask', { poses: { hero: 'hold' }, glow: ['tug-ask'], pale: 0.35, mood: 0.25 }, { physiology: pulled }),
      segments: [
        { text: 'একই প্রশ্ন, বারবার।', ev: [], cue: { ease: 3 } },
        { text: 'দোষ নিশ্চয় বউয়ের।', ev: [], ...aunt, cue: { view: 'blame', stage: { glow: ['tug-ask', 'tug-blame'], mood: 0.35 } } },
        {
          text: 'আর পাশে মামুন একদম চুপ।',
          ev: [],
          cue: { view: 'quiet', stage: { glow: ['tug-ask', 'tug-blame', 'tug-quiet'], mood: 0.45, pale: 0.5, poses: { near: 'tired' } } },
        },
        { text: 'মনে হয়, উঠে চলে যাই।', ev: [], ...inner, cue: { view: 'tugs' } },
      ],
      interaction: {
        type: 'touch',
        prompt: 'টান পড়া তিনটা সুতা একটা একটা করে স্পর্শ করুন।',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        done: 'সুতা আলগা হলো। কাঁথাটা ছেঁড়েনি।',
        cue: { view: 'tugs', stage: { poses: { hero: 'hold', near: 'tired' }, glow: [] } },
        from: { stretch: 0.9, mood: 0.45, pale: 0.5 },
        spots: [
          {
            mark: 'tug-ask',
            name: 'সুখবর কবে?',
            reply: 'কাকে বলবেন, কতটুকু বলবেন, সেটা আপনাদের দুজনের ঠিক করার কথা।',
            evidence: ['govscot-partners'],
            cue: { view: 'ask' },
          },
          {
            mark: 'tug-blame',
            name: 'দোষ বউয়ের',
            reply: 'কারণ নারীর হতে পারে, পুরুষের হতে পারে, দুজনেরও হতে পারে। পরীক্ষা দুজনের।',
            evidence: ['who-infertility', 'nhs-infertility-tests'],
            cue: { view: 'blame' },
          },
          {
            mark: 'tug-quiet',
            name: 'মামুনের চুপ থাকা',
            reply: 'চুপ মানে কষ্ট নেই, তা নয়। অনেক পুরুষ শক্ত থাকতে গিয়ে কষ্টটা লুকান।',
            evidence: ['hexi-men', 'bacp-infertility'],
            cue: { view: 'quiet' },
          },
        ],
      },
    },
    {
      id: 'ch-outside',
      title: 'দূর থেকে যেমন দেখায়',
      beat: 'aftermath',
      lens: 'outside',
      setting: 'urban',
      state: start('akika', 'feast', { poses: { hero: 'tired', near: 'tired' } }, { physiology: heavy }),
      segments: [
        { text: 'দূর থেকে মনে হয়, ওরা মিশতে চায় না।', ev: [] },
        { text: 'আসলে এই ভিড়টাই আজ ওদের কাছে ভারী।', ev: [], cue: { view: 'pair' } },
        {
          text: 'গ্রামের কিছু নিঃসন্তান নারী এক গবেষণায় বলেছেন, অনুষ্ঠান থেকেও তাঁদের দূরে রাখা হয়।',
          ev: ['nahar-2014'],
          cue: { view: 'cradle' },
        },
        { text: 'সন্তান না হওয়া অশুভ কিছু নয়। এটা শরীরের একটা সমস্যা।', ev: ['who-infertility'], cue: { view: 'face' } },
        {
          text: 'সুখবরের কথা নয়। জিজ্ঞেস করুন, “কেমন আছ?” তারপর শুনুন।',
          ev: ['nhs-helping-others'],
          cue: { view: 'three', stage: { poses: { hero: 'toLeft' } } },
        },
      ],
      note: 'গবেষণাটি ২০ জন নারীর কথা নিয়ে, ২০০৩-০৪ সালের। সব পরিবার এমন করে না।',
    },
    {
      id: 'ch-belief',
      title: 'লোকে যা বলে',
      beat: 'belief',
      lens: 'outside',
      setting: 'urban',
      state: start('akika', 'by', { poses: { hero: 'toLeft' }, mood: 0.15 }, { physiology: heavy }),
      segments: [
        { text: 'নজর লেগেছে। ঝাড়ফুঁক করাও। না হলে আরেকটা বিয়ে।', ev: [], ...aunt, cue: { stage: { glow: ['tug-blame'] } } },
        {
          text: 'দোয়া করুন, মন চাইলে। সঙ্গে দুজনের পরীক্ষাও লাগবে।',
          ev: ['nhs-infertility-tests'],
          cue: { view: 'three', stage: { glow: [] } },
        },
        { text: 'ঝাড়ার নামে মারধর চিকিৎসা নয়। এটা নির্যাতন।', ev: ['bd-dv-act-2010', 'who-vaw'], cue: { view: 'face' } },
        {
          text: 'অজানা বড়ি বা গাছগাছড়াও নয়। কিছু ভেষজ বড়িতে সিসা পাওয়া গেছে।',
          ev: ['cdc-lead-2012', 'fda-ayurvedic-2025'],
          cue: { view: 'lap' },
        },
        { text: 'আর কারণ না জেনে নতুন বিয়ে কারও দোষ প্রমাণ করে না।', ev: ['who-infertility'], cue: { view: 'pair' } },
      ],
    },
    {
      id: 'ch-words',
      title: 'একটা বাক্য',
      beat: 'companion',
      lens: 'inside',
      setting: 'urban',
      state: start(
        'akika',
        'near',
        { poses: { hero: 'hold', near: 'tired' }, glow: ['tug-ask', 'tug-quiet'], pale: 0.2, mood: 0.25 },
        { physiology: pulled },
      ),
      segments: [
        { text: 'আমারও কষ্ট হয়। বলব কাকে?', ev: ['hexi-men'], ...mamun },
        {
          text: 'অনেকে শুধু স্ত্রীর খবর নেন। সঙ্গীর কষ্টটা অনেক সময় চোখ এড়িয়ে যায়।',
          ev: ['govscot-partners', 'hse-miscarriage'],
          cue: { view: 'pair' },
        },
        {
          text: 'আবার সেই প্রশ্ন। এবার মামুন শাহিদার দিকে তাকালেন।',
          ev: [],
          cue: { view: 'three', stage: { glow: ['tug-ask'], poses: { near: 'toRight', hero: 'toLeft' } } },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'আপনি মামুনের জায়গায় হলে কী বলতেন?',
        options: [
          {
            text: 'এই কথাটা আমাদের কষ্ট দেয়। আজ থাক।',
            fits: true,
            cue: { view: 'three', stage: { glow: [], mood: 0, pale: 0, poses: { near: 'toLeft', hero: 'sit' } } },
            reply: 'ছোট, শান্ত, দুজনের হয়ে বলা। বাক্যটা আগে থেকে দুজনে ঠিক করে রাখা যায়।',
            evidence: ['govscot-partners'],
          },
          {
            text: 'সমস্যা তো ওর।',
            fits: false,
            cue: { view: 'blame', stage: { glow: ['tug-blame'], mood: 0.4, pale: 0.4, poses: { near: 'sit', hero: 'hold' } } },
            reply: 'পরীক্ষা ছাড়া এটা কেউ জানে না। আর সব ভার তখন একজনের ওপর পড়ে।',
            evidence: ['who-infertility', 'nhs-infertility-tests'],
          },
          {
            text: 'চলো, একটু বাইরে হাঁটি।',
            fits: true,
            cue: { view: 'pair', stage: { glow: [], mood: 0.05, pale: 0, poses: { near: 'offerRight', hero: 'toLeft' } } },
            reply: 'উত্তর না দিয়ে সরে আসাও ঠিক আছে। একা সরতে হলো না, এটাই বড় কথা।',
            evidence: ['nhs-infertility-tests', 'nhs-helping-others'],
          },
          {
            text: 'চুপ করো, সবাই দেখছে।',
            fits: false,
            cue: { view: 'quiet', stage: { glow: ['tug-quiet'], mood: 0.4, pale: 0.4, poses: { near: 'sit', hero: 'hold' } } },
            reply: 'কষ্টের কথা বলতে পারলে সাহায্য হয়। চেপে রাখতে বললে মানুষটা একা পড়ে যায়।',
            evidence: ['nhs-grief', 'nhs-helping-others'],
          },
        ],
      },
    },
    {
      id: 'ch-help',
      title: 'দুজনে, একসঙ্গে',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'toRight', doctor: 'listen' } }),
      segments: [
        { text: 'এক বছর চেষ্টার পরও না হলে দুজনে একসঙ্গে ডাক্তার দেখান।', ev: ['nhs-infertility', 'nhs-infertility-tests', 'who-infertility'] },
        { text: 'নারীর বয়স ৩৫ পেরোলে, বা আগে থেকে সমস্যা জানা থাকলে আরও আগে।', ev: ['nhs-infertility'], cue: { view: 'pair' } },
        {
          text: 'পরীক্ষা দুজনেরই। একজনের রক্ত, আরেকজনের বীর্য পরীক্ষা দিয়ে শুরু হতে পারে।',
          ev: ['nhs-infertility-tests'],
          ...doctor,
          cue: { view: 'doctor' },
        },
        { text: 'কখনো কারণ খুঁজে পাওয়া যায় না। চিকিৎসাও সব সময় সফল হয় না।', ev: ['nhs-infertility'], ...doctor, cue: { view: 'talk' } },
        {
          text: 'গর্ভের সন্তান হারানোর পর বেশি রক্ত, তীব্র ব্যথা, জ্বর বা দুর্গন্ধ স্রাব হলে এখনই হাসপাতাল। দরকারে ৯৯৯।',
          ev: ['hse-miscarriage', 'govscot-miscarriage', 'bd-999'],
          cue: { view: 'door', overlay: 'emergency', stage: { glow: ['door'] } },
        },
        {
          text: 'মন দুই সপ্তাহের বেশি ভার থাকলে মনের ডাক্তারও। কাউন্সেলিং কারও কারও কাজে লেগেছে।',
          ev: ['nhs-grief', 'hexi-counselling'],
          cue: { view: 'pair', stage: { glow: [], poses: { near: 'offerRight', hero: 'toLeft' } } },
        },
        {
          id: 'ch-help-6b',
          text: 'মন ভার চেপে রাখলে দুজনের সম্পর্কেও টান পড়তে পারে।',
          ev: ['who-depression'],
          cue: { view: 'face', stage: { poses: { hero: 'absent' } } },
        },
        { text: 'কোথায় যাবেন বুঝতে না পারলে স্বাস্থ্য বাতায়ন, ১৬২৬৩।', ev: ['bd-16263'], cue: { view: 'door' } },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'talk', overlay: 'alone' },
        },
      ],
    },
    {
      id: 'ch-close',
      title: 'এখন দুজনের কোলে',
      beat: 'hope',
      lens: 'inside',
      setting: 'urban',
      state: start('sanjh', 'yard', { poses: { hero: 'sit', near: 'sit' }, mood: 0.15 }, { physiology: calm }),
      segments: [
        { text: 'সন্ধ্যা। অতিথিরা চলে গেছেন।', ev: [], cue: { ease: 5 } },
        {
          text: 'আমারও কষ্ট হয়। তোমাকে বলিনি।',
          ev: ['hexi-men'],
          ...mamun,
          cue: { view: 'near', stage: { poses: { near: 'toRight', hero: 'toLeft' } } },
        },
        { text: 'আমি ভাবতাম, কষ্টটা শুধু আমার।', ev: [], ...shahida, cue: { view: 'face', stage: { mood: 0.08 } } },
        {
          text: 'না বলা কষ্ট দুজনকে দূরে সরাতে পারে। বলতে পারলে একে অন্যকে বোঝা সহজ হয়।',
          ev: ['bacp-infertility', 'hexi-counselling'],
          cue: { view: 'pair', ease: 8 },
        },
        {
          text: 'কাঁথাটা রইল। এখন দুজনের কোলে।',
          ev: [],
          cue: { view: 'laps', stage: { mood: 0, glow: ['kantha'], poses: { hero: 'sit', near: 'sit' } } },
        },
        { text: 'শোকের কোনো তাড়া নেই। আপনারা একা নন।', ev: ['nhs-grief', 'who-infertility'], cue: { view: 'lights', ease: 9 } },
      ],
    },
  ],
  casting: { chamber: { hero: 'tithi', near: 'tanvir' } },
  keyTerms: [
    {
      term: 'বন্ধ্যত্ব',
      en: 'Infertility',
      meaning: 'এক বছর বা তার বেশি নিয়মিত চেষ্টার পরও গর্ভধারণ না হওয়া। কারণ নারী বা পুরুষ, দুজনের যে কারও হতে পারে।',
      evidence: ['who-infertility'],
    },
    {
      term: 'গর্ভপাত (আপনা থেকে)',
      en: 'Miscarriage',
      meaning: 'গর্ভের সন্তান আপনা থেকে হারিয়ে যাওয়া। এটা খুব কম সময়ই কারও কোনো কাজের ফল।',
      evidence: ['govscot-partners', 'hse-miscarriage'],
    },
    {
      term: 'না-দেখা শোক',
      en: 'Unseen grief',
      meaning: 'যে হারানো বাইরের মানুষ দেখতে পায় না, তাই সান্ত্বনাও আসে না। কষ্টটা তবু সত্যি।',
      evidence: ['bacp-infertility', 'nhs-grief'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'সন্তান না হলে কার পরীক্ষা লাগে?',
      options: ['শুধু স্ত্রীর', 'দুজনেরই', 'কারও না'],
      answer: 1,
      explain: 'কারণ নারীর, পুরুষের, বা দুজনেরও হতে পারে।',
      scene: 'ch-help',
      evidence: ['who-infertility', 'nhs-infertility-tests'],
    },
    {
      id: 'q2',
      question: 'দাওয়াতে দেখা হলে কোনটা বলা ভালো?',
      options: ['সুখবর কবে?', 'কেমন আছ?', 'আরেকবার বিয়ে দাও'],
      answer: 1,
      explain: 'প্রশ্নে জোর নয়। পাশে বসে শোনা।',
      scene: 'ch-outside',
      evidence: ['nhs-helping-others'],
    },
  ],
  today: 2,
  summary: [
    { text: 'না-পাওয়ার শোকও সত্যিকারের শোক।', still: 'ch-kantha-4' },
    { text: 'দোষ একা বউয়ের নয়। পরীক্ষা দুজনের।', still: 'ch-help-3' },
    { text: 'থামানোর একটা বাক্য আগে ঠিক করুন।', still: 'ch-words-3' },
    { text: 'হারানোর পর জ্বর বা বেশি রক্তে হাসপাতাল।', still: 'ch-help-5' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়। শিশুর মুখ দেখানো হয় না, গর্ভের সন্তান হারানোর কোনো ছবিও নেই।',
    'গল্পে সন্তান আসার আশ্বাস নেই, চিকিৎসা সফল হওয়ার কথাও নেই। কার শরীরে কারণ, তা বলা হয় না।',
    'কোনো ওষুধ, ক্লিনিক বা খরচের নাম নেই।',
    'দোয়া বা ধর্মকে ছোট করা হয় না। মারধর আর অজানা ওষুধকে শুধু ক্ষতিকর বলা হয়।',
    'চিকিৎসার কথাগুলো একজন স্ত্রীরোগ বা বন্ধ্যত্ব বিশেষজ্ঞের দেখা বাকি।',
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
      version: '0.1.0',
      date: '2026-12-23',
      note: 'শাহিদা ও মামুনের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি, দৃশ্যগুলো এখনো চালিয়ে দেখা হয়নি।',
    },
    { version: '0.2.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: ch-help-6b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
    {
      version: '0.3.0',
      date: '2026-12-24',
      note: 'দুর্বল দৃশ্য পালিশ: খালি পেট আর নির্ঘুম রাত আলাদা, চোখের ভার, একই ছবি বারবার আসা কমানো। কথা একই। বিশেষজ্ঞ দেখেননি।',
    },
  ],
};
