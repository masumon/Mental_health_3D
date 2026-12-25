// Authoring source: Faruk's room. A man is belittled, watched and cut off in his own home, and people laugh when he says so.
// Script outline: research topic T42. People and lines are composed examples, and the app says so.
// The one who does it is never seen: only a shut door, a light under it and a shadow. No violence is shown or described.
// The story sets no pain against another, tells him neither to stay nor to leave, and never puts the two of them at one table.
import { leave, moment, sourcesOf } from './body.mjs';
import { calm, inner, start } from './shared.mjs';

const held = { heartRate: 92, breathRate: 9, breathDepth: 0.22, tension: 0.5 };
const wary = { heartRate: 84, breathRate: 17, breathDepth: 0.34, tension: 0.35 };
const faruk = { voice: 'other', who: 'hero' };
const sajal = { voice: 'companion', who: 'near' };
const mocker = { voice: 'other', who: 'beside' };
const doctor = { voice: 'other', who: 'doctor' };
const ma = { voice: 'companion', who: 'ma' };
const baba = { voice: 'companion', who: 'baba' };
const bhai = { voice: 'companion', who: 'bhai' };
const bon = { voice: 'companion', who: 'bon' };
/** At home he is alone. His own people come only in the scene where the photo is stood up again. */
const alone = { away: ['bhai', 'ma', 'baba', 'bon'] };
/** At the tea stall: with the one who laughs, or with the one who did not. */
const crowd = { away: [] };
const two = { away: ['beside'] };

export default {
  schemaVersion: '1.1.0',
  id: 'hurt-at-home',
  version: '0.1.0',
  title: 'ঘরে অপমানিত মানুষ',
  subtitle: 'ফারুকের ঘর',
  sensitive: true,
  audience: 'যে পুরুষ নিজের ঘরেই ছোট হয়ে থাকেন, আর তাঁর মা, বাবা, ভাই, বোন ও বন্ধু',
  ages: ['adult', 'older'],
  contentNote:
    'এখানে ঘরের ভেতরের অপমান, নজরদারি আর ভয়ের কথা আছে, কোনো মারধর দেখানো হয় না। কেউ পাশে থাকলে শব্দ বন্ধ রাখুন, বা পরে দেখুন। ফারুক বানানো চরিত্র।',
  objectives: ['ঝগড়া আর নির্যাতনের তফাত', 'অপমান শরীর ও মনে কী করে', 'তিনি নিজে, ঘরের মানুষ আর বন্ধু কী বলবেন, কী করবেন'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আইনের পরামর্শ নয়, আপনার ঝুঁকিও মাপে না। এখনই বিপদ হলে ৯৯৯।',
  scenes: [
    {
      id: 'hm-onset',
      title: 'দরজার নিচের আলো',
      beat: 'onset',
      lens: 'inside',
      setting: 'urban',
      state: start('tul', 'wide', { ...alone, poses: { hero: 'tired' } }),
      segments: [
        { text: 'রাত। সারা দিন কাজ করে ফারুক ঘরে ফিরলেন।', ev: [], cue: { ease: 4 } },
        { text: 'ফোন কাঁপল। কোথায়? কার সঙ্গে? ছবি পাঠাও।', ev: [], cue: { view: 'phone', stage: { glow: ['phone'], stretch: 0.2 } } },
        { text: 'বন্ধ দরজার নিচে একটা ছায়া এসে দাঁড়াল।', ev: [], cue: { view: 'under', stage: { glow: ['door'] } } },
        {
          text: 'দরজা খোলেনি। ঘাড় তবু শক্ত, দম আটকে আছে।',
          ev: ['cleveland-hypervigilance', 'apa-stress'],
          cue: { view: 'face', physiology: held, ease: 2, stage: { stretch: 0.4, mood: 0.2, poses: { hero: 'brace' } } },
        },
        {
          text: 'রোজ একটা কথা শোনেন, “তোমাকে দিয়ে কিছু হবে না।”',
          ev: ['mayo-men-abuse'],
          cue: { view: 'small', ease: 6, stage: { stretch: 0.65 } },
        },
      ],
    },
    {
      id: 'hm-small',
      title: 'ঘর বড়, মানুষটা ছোট',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'urban',
      state: start('tul', 'face', { ...alone, poses: { hero: 'ground' }, stretch: 0.5, mood: 0.2 }, { physiology: wary }),
      segments: [
        { text: 'আমিই কি খারাপ?', ev: [], ...inner, cue: { ease: 3, stage: { stretch: 0.65, thoughts: ['আমিই কি খারাপ?'] } } },
        {
          text: 'পুরুষ হয়ে এটা কাকে বলব?',
          ev: ['huntley-2019', 'mayo-men-abuse'],
          ...inner,
          cue: { view: 'small', stage: { stretch: 0.8, mood: 0.3, thoughts: ['আমিই কি খারাপ?', 'কাকে বলব?'] } },
        },
        {
          text: 'বললে ছেলেটাকে যদি আর কাছে না পাই?',
          ev: ['huntley-2019'],
          ...inner,
          cue: {
            view: 'wide',
            ease: 5,
            stage: { stretch: 1, thoughts: ['আমিই কি খারাপ?', 'কাকে বলব?', 'ছেলেটাকে হারাব?'], poses: { hero: 'low' } },
          },
        },
        {
          text: 'আপনি ছোট নন। আপনাকে ছোট করা হচ্ছে।',
          ev: ['mayo-men-abuse', 'nhs-abuse'],
          cue: { view: 'face', physiology: wary, ease: 6, stage: { stretch: 0.7, mood: 0.15, thoughts: [], poses: { hero: 'hold' } } },
        },
      ],
    },
    {
      id: 'hm-body',
      title: 'অপমান শরীরে কোথায় যায়',
      beat: 'body',
      lens: 'inside',
      setting: 'urban',
      state: start('tul', 'chest', { ...alone, poses: { hero: 'hold' }, stretch: 0.6, mood: 0.15 }, { physiology: wary }),
      segments: [
        {
          text: 'কেউ বিচার করছে, আর নিজের হাতে কিছু নেই। শরীর এটাকে বিপদ বলে ধরে।',
          ev: ['dickerson-kemeny-2004', ...sourcesOf('nerve-rush')],
          cue: moment('nerve-rush'),
        },
        { text: 'তারপর আসে কর্টিসল। ওঠে ধীরে, থাকে বেশি সময়।', ev: sourcesOf('cortisol'), cue: moment('cortisol') },
        {
          text: 'ভয় যখন নিজের ঘরেই, মস্তিষ্ক পাহারা ছাড়ে না।',
          ev: ['cleveland-hypervigilance', ...sourcesOf('on-guard')],
          cue: moment('on-guard'),
        },
        { text: 'তখন গুছিয়ে ভাবা বা উত্তর দেওয়া কঠিন হয়।', ev: sourcesOf('thinking-dims'), cue: moment('thinking-dims') },
        {
          text: 'ঘুম আসে না। মাথা ধরে, পেট মোচড়ায়, মেজাজ খিটখিটে হয়।',
          ev: ['nhs-stress', 'cleveland-hypervigilance', 'nimh-men'],
          cue: leave('face', { ...alone, stretch: 0.5, mood: 0.2, poses: { hero: 'press' } }, { physiology: wary }),
        },
        {
          text: 'মন ভার আর অসুস্থতার সঙ্গে এর যোগ পাওয়া গেছে, নারী ও পুরুষ দুজনেরই।',
          ev: ['coker-2002'],
          cue: { view: 'wide', ease: 6, stage: { poses: { hero: 'awake' } } },
        },
      ],
      note: 'গবেষণায় দুটো একসঙ্গে দেখা গেছে। একটা থেকেই আরেকটা হয়েছে, তা প্রমাণ হয়নি। সবার শরীরে একই রকম হয় না।',
    },
    {
      id: 'hm-signs',
      title: 'ঘরের চারটা চিহ্ন',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'urban',
      state: start('tul', 'wide', { ...alone, poses: { hero: 'tired' }, stretch: 0.8, mood: 0.2 }, { physiology: wary }),
      segments: [
        { text: 'ঝগড়া অনেক ঘরেই হয়। পরে দুজনেই আবার কথা বলেন।', ev: [] },
        {
          text: 'এখানে একজন সব ঠিক করে, আরেকজন সারাক্ষণ ভয়ে থাকে।',
          ev: ['mensadviceline', 'nhs-abuse'],
          cue: { view: 'small', ease: 5, stage: { stretch: 1, mood: 0.3 } },
        },
      ],
      interaction: {
        type: 'touch',
        prompt: 'ঘরের চারটা জিনিস স্পর্শ করে দেখুন।',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        done: 'গায়ে হাত না তুললেও এটা নির্যাতন।',
        cue: { view: 'touch', stage: { ...alone, poses: { hero: 'tired' }, glow: [] } },
        from: { stretch: 1, mood: 0.3 },
        spots: [
          {
            mark: 'phone',
            name: 'ফোন',
            reply: 'সারা দিন একই প্রশ্ন, প্রমাণ চাই ছবিতে। এটা খোঁজ নেওয়া নয়, নজরদারি।',
            evidence: ['govuk-abuse', 'nhs-abuse'],
            cue: { view: 'phone' },
          },
          {
            mark: 'wallet',
            name: 'মানিব্যাগ',
            reply: 'আয় তাঁর। তবু চা খেলেও হিসাব লিখতে হয়। এটা টাকার নিয়ন্ত্রণ।',
            evidence: ['mayo-men-abuse', 'nhs-abuse'],
            cue: { view: 'wallet' },
          },
          {
            mark: 'frame',
            name: 'উল্টানো ছবি',
            reply: 'ভাইবোন আর বন্ধুদের ছবি। একে একে সবার কাছ থেকে তাঁকে আলাদা করা হয়েছে।',
            evidence: ['nhs-abuse', 'govuk-abuse'],
            cue: { view: 'frame' },
          },
          {
            mark: 'toy',
            name: 'ছেলের খেলনা',
            reply: '“কাউকে বললে ছেলেকে আর পাবে না।” এই ভয়েও অনেক পুরুষ চুপ থাকেন।',
            evidence: ['huntley-2019'],
            cue: { view: 'toy' },
          },
        ],
      },
    },
    {
      id: 'hm-mock',
      title: 'চায়ের দোকানে হাসি',
      beat: 'aftermath',
      lens: 'outside',
      setting: 'urban',
      state: start('tong', 'trio', { ...crowd, poses: { hero: 'ground', near: 'toRight', beside: 'phone' } }, { physiology: wary }),
      segments: [
        { text: 'একদিন চায়ের দোকানে কথাটা মুখে চলে এল।', ev: [] },
        { text: 'ঘরে আমাকে খুব ছোট করে। ভয় লাগে।', ev: [], ...faruk, cue: { view: 'face' } },
        {
          text: 'আরে, পুরুষ আবার নির্যাতিত হয় নাকি?',
          ev: [],
          ...mocker,
          cue: { view: 'boy', stage: { mood: 0.2, poses: { beside: 'tellLeft' } } },
        },
        { text: 'সবাই হাসল। ফারুকও জোর করে হাসলেন।', ev: [], cue: { view: 'trio', ease: 5 } },
        {
          text: 'কেউ বিশ্বাস করবে না, এই ভয়ে অনেক পুরুষ আর মুখ খোলেন না।',
          ev: ['huntley-2019', 'mayo-men-abuse'],
          cue: { view: 'face', ease: 6, stage: { mood: 0.35, poses: { hero: 'tired' } } },
        },
      ],
    },
    {
      id: 'hm-belief',
      title: 'হাসির উত্তর',
      beat: 'belief',
      lens: 'outside',
      setting: 'urban',
      state: start('tong', 'pair', { ...two, mood: 0.2, poses: { hero: 'tired', near: 'toRight' } }, { physiology: wary }),
      segments: [
        { text: 'হয়। পুরুষের সঙ্গেও হয়।', ev: ['nhs-abuse', 'mayo-men-abuse', 'govuk-abuse'], ...sajal, cue: { view: 'from' } },
        {
          text: 'দেশের ২৪টি গ্রামের এক জরিপে, ১০০ জনে প্রায় ১০ জন স্বামী এমন মানসিক কষ্টের কথা বলেছেন।',
          ev: ['karim-2021'],
          cue: { view: 'wide', ease: 6 },
        },
        {
          text: 'নারীর ওপর নির্যাতন অনেক বেশি হয়। তাতে এই কষ্টটা মিথ্যা হয় না।',
          ev: ['karim-2021', 'who-vaw'],
          cue: { view: 'pair', stage: { mood: 0.1 } },
        },
        {
          text: 'মুখ খোলা দুর্বলতা নয়। সাহায্য চাওয়াটাই জোর।',
          ev: ['mayo-male-depression'],
          cue: { view: 'face', stage: { poses: { hero: 'toLeft' } } },
        },
      ],
      note: 'জরিপটা বেছে নেওয়া কিছু গ্রামের। সারা দেশে কত পুরুষের সঙ্গে এমন হয়, তা জানা নেই।',
      interaction: {
        type: 'recognise',
        cue: { view: 'trio', stage: { ...crowd, poses: { hero: 'ground', near: 'toRight', beside: 'phone' } } },
        prompt: 'চেনা কোনো পুরুষের মধ্যে কোনটা চোখে পড়েছে?',
        note: 'একটা চিহ্ন মানেই নির্যাতন নয়। তবে খোঁজ নেওয়ার কারণ।',
        options: [
          {
            text: 'ফোন এলেই চমকে ওঠেন',
            cue: { view: 'face', stage: { poses: { hero: 'startle' } } },
            reply: 'একা পেলে আস্তে বলুন, “বাসায় সব ঠিক আছে তো?” ফোনে লিখবেন না, অন্য কেউ পড়তে পারে।',
            evidence: ['govuk-abuse', 'nhs-abuse', 'who-lives-2014'],
          },
          {
            text: 'আড্ডায় আর আসেন না',
            cue: { view: 'pair', stage: { poses: { hero: 'absent' } } },
            reply: 'দেমাগ ভাববেন না। আবার ডাকুন, একা দেখা করুন।',
            evidence: ['govuk-abuse', 'nhs-helping-others'],
          },
          {
            text: 'নিজের টাকাও হাতে নেই',
            cue: { view: 'face', stage: { poses: { hero: 'ground' } } },
            reply: 'এটা ঠাট্টার কথা নয়। টাকা আটকে রাখাও নির্যাতন।',
            evidence: ['mayo-men-abuse', 'nhs-abuse'],
          },
          {
            text: 'সবার সামনে ছোট করা হয়',
            cue: { view: 'trio', stage: { poses: { hero: 'tired' } } },
            reply: 'এটা ঠাট্টা নয়, নির্যাতনের চিহ্ন হতে পারে। পরে একা পেলে বলুন, “আপনার দোষ নয়। আমি শুনছি।”',
            evidence: ['mayo-men-abuse', 'refuge-supporter'],
          },
        ],
      },
    },
    {
      id: 'hm-friend',
      title: 'একজন হাসেনি',
      beat: 'companion',
      lens: 'inside',
      setting: 'urban',
      state: start('tong', 'pair', { ...two, mood: 0.15, poses: { hero: 'ground', near: 'toRight' } }, { physiology: wary }),
      segments: [
        {
          text: 'আমি হাসিনি, ফারুক। আমি তোকে বিশ্বাস করি।',
          ev: ['huntley-2019', 'womensaid-talk', 'refuge-supporter'],
          ...sajal,
          cue: { view: 'from' },
        },
        { text: 'কথাটা যেন ঘরে না পৌঁছায়।', ev: ['huntley-2019'], ...faruk, cue: { view: 'face', stage: { poses: { hero: 'toLeft' } } } },
        {
          text: 'পৌঁছাবে না। তুই কী চাস, সেটা আগে বল।',
          ev: ['who-lives-2014', 'refuge-supporter'],
          ...sajal,
          cue: { view: 'pair', physiology: calm, ease: 9, stage: { mood: 0, poses: { near: 'offerRight', hero: 'tellLeft' } } },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'আপনি সজলের জায়গায় হলে কী বলতেন?',
        options: [
          {
            text: 'আমি শুনছি। দোষ তোর না।',
            fits: true,
            cue: { view: 'pair', stage: { mood: 0, poses: { hero: 'tellLeft', near: 'toRight' } } },
            reply: 'বিশ্বাস আর শোনা, দুটোই আগে। জেরা নয়।',
            evidence: ['huntley-2019', 'refuge-supporter'],
          },
          {
            text: 'পুরুষ হয়ে বউ সামলাতে পারিস না?',
            fits: false,
            cue: { view: 'face', stage: { mood: 0.35, poses: { hero: 'tired', near: 'toRight' } } },
            reply: 'এই এক কথায় মুখটা আবার বন্ধ হয়ে যেতে পারে।',
            evidence: ['huntley-2019', 'mayo-men-abuse'],
          },
          {
            text: 'দুজনকে সামনে বসিয়ে কথা বলাই?',
            fits: false,
            cue: { view: 'pair', stage: { mood: 0.3, poses: { hero: 'hold', near: 'toRight' } } },
            reply: 'যেখানে ভয় আছে, সেখানে সামনে বসালে পরে বিপদ বাড়তে পারে।',
            evidence: ['who-lives-2014', 'womensaid-talk'],
          },
          {
            text: 'কী করলে তোর সুবিধা হয়?',
            fits: true,
            cue: { view: 'pair', stage: { mood: 0, poses: { hero: 'toLeft', near: 'offerRight' } } },
            reply: 'সিদ্ধান্ত তাঁর হাতে থাকলে তিনি নিজের জোরটা ফিরে পান।',
            evidence: ['who-lives-2014', 'refuge-supporter'],
          },
        ],
      },
    },
    {
      id: 'hm-steps',
      title: 'ফারুক যা করতে পারেন',
      beat: 'steps',
      lens: 'inside',
      setting: 'urban',
      state: start('tul', 'wide', { ...alone, poses: { hero: 'hold' }, stretch: 0.5, mood: 0.1 }, { physiology: wary }),
      segments: [
        { text: 'পাল্টা অপমান নয়, হাত তোলা তো নয়ই। কষ্ট কাউকে আঘাত করার ছাড় দেয় না।', ev: ['mensadviceline'], cue: { view: 'chest' } },
        {
          text: 'একজন বিশ্বস্ত মানুষ যেন জানে।',
          ev: ['mensadviceline', 'who-lives-2014'],
          cue: { view: 'frame', stage: { glow: ['frame'], stretch: 0.35 } },
        },
        {
          text: 'নিরাপদ মনে হলে লিখে রাখুন কবে কী হয়েছে। এমন জায়গায় রাখুন, যেখানে সে পাবে না।',
          ev: ['mensadviceline', 'ndah-plan'],
          cue: { view: 'wallet', stage: { glow: ['wallet'] } },
        },
        {
          text: 'দরকারি কাগজ আর অল্প টাকা বিশ্বস্ত কারও কাছে। ফোনে চার্জ রাখুন।',
          ev: ['mensadviceline', 'ndah-plan', 'mayo-men-abuse'],
          cue: { view: 'phone', stage: { glow: ['phone'], stretch: 0.2 } },
        },
        {
          text: 'থাকবেন না যাবেন, আর কবে, সেটা ঠিক করবেন ফারুক নিজে।',
          ev: ['who-lives-2014', 'nhs-abuse'],
          cue: { view: 'door', stage: { glow: [] } },
        },
        {
          text: 'এই পাতা লুকাতে ওপরের ক্যালেন্ডার চিহ্নে চাপ দিন। শুধু ক্যালেন্ডার থাকবে।',
          ev: [],
          cue: { view: 'wide', physiology: calm, ease: 8, stage: { stretch: 0.1, mood: 0, poses: { hero: 'sit' } } },
        },
      ],
    },
    {
      id: 'hm-family',
      title: 'ছবিটা আবার দাঁড়াল',
      beat: 'companion',
      lens: 'outside',
      setting: 'urban',
      state: start('tul', 'frame', { ...alone, glow: ['frame'], poses: { hero: 'toLeft' } }, { physiology: calm }),
      segments: [
        { text: 'আপন মানুষ জানলে কী বলতে পারেন?', ev: [] },
        {
          text: 'মা বলবেন, আগে বল, তুই ঠিক আছিস?',
          ev: ['who-lives-2014', 'nhs-helping-others'],
          ...ma,
          cue: { view: 'ma', stage: { away: ['baba', 'bhai', 'bon'], poses: { hero: 'toRight', ma: 'hearLeft' } } },
        },
        {
          text: 'বাবা বলবেন, পুরুষেরও কষ্ট হয়। আমি শুনছি।',
          ev: ['nimh-men', 'huntley-2019'],
          ...baba,
          cue: { view: 'baba', stage: { away: ['bhai', 'bon'], poses: { hero: 'sit', baba: 'stand' } } },
        },
        {
          text: 'ভাই বলবে, কাগজগুলো আমার কাছে রাখো। রাতেও ফোন দিও।',
          ev: ['mensadviceline', 'ndah-plan'],
          ...bhai,
          cue: { view: 'pair', stage: { away: ['bon'], poses: { hero: 'toLeft', bhai: 'offerRight' } } },
        },
        {
          text: 'বোন বলবে, তুমি না চাইলে ওকে গিয়ে কিছু বলব না।',
          ev: ['womensaid-talk', 'ndah-supporter', 'who-lives-2014'],
          ...bon,
          cue: { view: 'bon', stage: { away: [], poses: { hero: 'toRight', bon: 'stand' } } },
        },
        {
          text: 'ছোটরাও টের পায়। ছেলেটাকে বলুন, এতে ওর কোনো দোষ নেই।',
          ev: ['mayo-men-abuse', 'who-vaw'],
          cue: { view: 'toy', stage: { glow: ['frame', 'toy'] } },
        },
        {
          text: 'নিজে কাউকে এমন ছোট করলে আজই থামুন, সাহায্য নিন। দায় আপনার, বদলানোও যায়।',
          ev: ['nhs-anger'],
          cue: { view: 'door', ease: 5, stage: { glow: ['frame'] } },
        },
      ],
      note: 'শেষ কথাটা যে কারও জন্য, স্ত্রী হোন বা স্বামী।',
    },
    {
      id: 'hm-help',
      title: 'কোথায় বলবেন',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide', { away: ['near'] }),
      segments: [
        { text: 'আমি একা আপনার কথা শুনব। এখানে কেউ হাসবে না।', ev: ['huntley-2019'], ...doctor, cue: { view: 'doctor' } },
        {
          text: 'আঘাত লাগলে দেখান, লুকাবেন না। হাসপাতালের কাগজ নিরাপদ জায়গায় রাখুন।',
          ev: ['mensadviceline', 'who-lives-2014'],
          cue: { view: 'talk' },
        },
        {
          text: 'মন ভার বা ঘুমের কষ্ট না কমলে মনের ডাক্তার দেখান। চিকিৎসা আছে।',
          ev: ['nhs-depression', 'nhs-insomnia', 'nimh-men'],
          cue: { view: 'face' },
        },
        {
          text: 'আইনের পরামর্শ বিনা খরচে ১৬৬৯৯ নম্বরে। নারী-পুরুষ সবাই পারেন।',
          ev: ['bd-16699', 'bd-legal-aid-2000'],
          cue: { view: 'door', stage: { glow: ['door'] } },
        },
        {
          text: '১০৯ নারী ও শিশুর জন্য। শুধু পুরুষের জন্য আলাদা সেবা আমরা খুঁজে পাইনি।',
          ev: ['bd-109', 'mowca-109'],
          cue: { view: 'wide', stage: { glow: [] } },
        },
        {
          text: 'নাম না বলেও মনের কথা বলা যায় কান পেতে রই-এ। নম্বর সাহায্যের পাতায়।',
          ev: ['kaan-pete-roi', 'kaan-pete-roi-about'],
          cue: { view: 'face' },
        },
        { text: 'এখনই বিপদ হলে ৯৯৯।', ev: ['bd-999'], cue: { view: 'wide', overlay: 'emergency' } },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'talk', overlay: 'alone' },
        },
      ],
      note: '২০১০ সালের পারিবারিক সহিংসতার আইনটি নারী ও শিশুর জন্য লেখা। পুরুষের জন্য কোন পথ খোলা, তা একজন আইনজীবীর কাছে জেনে নিন।',
    },
    {
      id: 'hm-close',
      title: 'নিজের মাপে',
      beat: 'hope',
      lens: 'inside',
      setting: 'urban',
      state: start(
        'tul',
        'under',
        { ...alone, glow: ['door', 'frame'], poses: { hero: 'brace' }, stretch: 0.4, mood: 0.1 },
        { physiology: wary },
      ),
      segments: [
        { text: 'আজও দরজার নিচে ছায়া।', ev: [] },
        { text: 'কাঁধ আজও একটু শক্ত হয়।', ev: ['cleveland-hypervigilance'], cue: { view: 'face' } },
        {
          text: 'তবে ছবিটা আজ দাঁড়িয়ে আছে। একজন জানে।',
          ev: ['huntley-2019', 'who-lives-2014'],
          cue: { view: 'frame', physiology: calm, ease: 9, stage: { glow: ['frame'], stretch: 0.15, mood: 0, poses: { hero: 'sit' } } },
        },
        { text: 'দোষ আপনার নয়। যে করে, দায় তার।', ev: ['refuge-supporter', 'who-lives-2014'], cue: { view: 'face' } },
        { text: 'আজ একজনকে বললেই যথেষ্ট।', ev: [], cue: { view: 'wide', ease: 6, stage: { stretch: 0 } } },
      ],
    },
  ],
  casting: { tong: { hero: 'imran', near: 'rakib', beside: 'sohel' }, chamber: { hero: 'imran', near: 'rakib' } },
  keyTerms: [
    {
      term: 'মানসিক নির্যাতন',
      en: 'Emotional abuse',
      meaning: 'বারবার ছোট করা, ভয় দেখানো, নজরে রাখা বা মানুষ থেকে আলাদা করা। নারী-পুরুষ যে কারও সঙ্গে হতে পারে।',
      evidence: ['nhs-abuse', 'mayo-men-abuse', 'govuk-abuse'],
    },
    {
      term: 'আর্থিক নিয়ন্ত্রণ',
      en: 'Economic abuse',
      meaning: 'কারও টাকা আটকে রাখা, বা নিজের টাকা খরচেও অনুমতি নিতে বাধ্য করা।',
      evidence: ['mayo-men-abuse', 'nhs-abuse'],
    },
    {
      term: 'কর্টিসল',
      en: 'Cortisol',
      meaning: 'চাপে ধীরে বাড়া একটা হরমোন। এটা খারাপ জিনিস নয়, রোজ সকালেও বাড়ে।',
      evidence: ['mcewen-2019', 'dickerson-kemeny-2004', 'statpearls-cortisol'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'গায়ে হাত না তুললেও কোনটা নির্যাতন?',
      options: ['মাঝে মাঝে মতের অমিল', 'রোজ ছোট করা, নজরে রাখা', 'একদিন রাগ করে চুপ থাকা'],
      answer: 1,
      explain: 'একজন সব ঠিক করে, আরেকজন সারাক্ষণ ভয়ে থাকে। সেটাই তফাত।',
      scene: 'hm-signs',
      evidence: ['mensadviceline', 'nhs-abuse'],
    },
    {
      id: 'q2',
      question: 'একজন পুরুষ এ কথা বললে আগে কী করবেন?',
      options: ['হেসে উড়িয়ে দেওয়া', 'দুজনকে সামনে বসানো', 'একা শোনা, বিশ্বাস করা'],
      answer: 2,
      explain: 'বিশ্বাস আগে। তারপর তিনি যা চান, তাতে পাশে থাকা।',
      scene: 'hm-friend',
      evidence: ['huntley-2019', 'who-lives-2014', 'refuge-supporter'],
    },
  ],
  today: 2,
  summary: [
    { text: 'আপনি ছোট নন। আপনাকে ছোট করা হচ্ছে।', still: 'hm-small-4' },
    { text: 'পুরুষের সঙ্গেও নির্যাতন হয়।', still: 'hm-belief-1' },
    { text: 'হাসবেন না। একা শুনুন, বিশ্বাস করুন।', still: 'hm-friend-1' },
    { text: 'আইনি পরামর্শে ১৬৬৯৯। এখনই বিপদ হলে ৯৯৯।', still: 'hm-help-4' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়। মারধর দেখানো বা বর্ণনা করা হয় না, যিনি নির্যাতন করেন তাঁকেও দেখানো হয় না।',
    'নারীর কষ্টের সঙ্গে তুলনা করা হয় না। নারীর ওপর নির্যাতন যে অনেক বেশি হয়, সেটা বলা আছে।',
    'থাকতে বা চলে যেতে, কোনোটাই বলা হয় না। দুজনকে একসঙ্গে বসানোর কথাও বলা হয় না।',
    'ফারুকের কষ্ট তাঁর রাগ বোঝায়, কাউকে আঘাত করার ছাড় দেয় না।',
    'এই গল্প কোথায় থামল, ফোনে রাখা হয় না। ব্রাউজারের ইতিহাস আর কলের তালিকা app মুছতে পারে না।',
    'বাংলাদেশে শুধু পুরুষের জন্য কোনো নির্যাতন সহায়তা সেবা খুঁজে পাওয়া যায়নি। নতুন সেবা এলে যোগ করতে হবে। আইনের সব কথা একজন আইনজীবীর দেখা বাকি।',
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
    { version: '0.1.0', date: '2026-12-23', note: 'ফারুকের গল্পের প্রথম খসড়া। চালিয়ে দেখা হয়নি। ভাষা, নিরাপত্তা ও আইনের দিক বিশেষজ্ঞ দেখেননি।' },
  ],
};
