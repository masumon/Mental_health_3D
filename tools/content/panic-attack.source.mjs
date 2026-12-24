// Authoring source for the Panic Attack lesson. `npm run content` turns this into
// src/content/lessons/panic-attack.json with subtitle timestamps.
import { back, chest, into, lungs, person as whole, start } from './shared.mjs';

const calm = { heartRate: 70, breathRate: 14, breathDepth: 0.45, tension: 0 };
const alarm = { heartRate: 124, breathRate: 27, breathDepth: 0.75, tension: 0.8 };
const cortexGhost = { prefrontal: 'ghost', 'motor-sensory': 'ghost', parietal: 'ghost', temporal: 'ghost', occipital: 'ghost' };
const cortexSolid = { prefrontal: 'solid', 'motor-sensory': 'solid', parietal: 'solid', temporal: 'solid', occipital: 'solid' };
const deep = {
  insula: 'ghost',
  'corpus-callosum': 'solid',
  thalamus: 'solid',
  hippocampus: 'solid',
  amygdala: 'solid',
  hypothalamus: 'solid',
  pituitary: 'solid',
  brainstem: 'solid',
  cerebellum: 'solid',
  cingulate: 'solid',
};
const heart = {
  'heart-ventricles': 'solid',
  'heart-atria': 'solid',
  'coronary-arteries': 'solid',
  'great-arteries': 'solid',
  'pulmonary-arteries': 'solid',
  'great-veins': 'solid',
};
const breath = { airways: 'solid', diaphragm: 'solid' };
const person = {
  skin: 'ghost',
  ...cortexSolid,
  brainstem: 'solid',
  cerebellum: 'solid',
  ...heart,
  ...breath,
  adrenals: 'solid',
  kidneys: 'solid',
  stomach: 'ghost',
};

export default {
  schemaVersion: '1.1.0',
  id: 'panic-attack',
  version: '0.2.0',
  title: 'প্যানিক অ্যাটাক',
  subtitle: 'হঠাৎ তীব্র ভয়ের সময় মস্তিষ্ক ও শরীরে কী ঘটে',
  audience: 'প্রাপ্তবয়স্ক সাধারণ মানুষ, পরিবার ও শিক্ষার্থী',
  contentNote:
    'এই পাঠে দ্রুত হৃৎস্পন্দন ও শ্বাসের দৃশ্য আছে। দেখতে অস্বস্তি হলে যেকোনো সময় থামান। এই মুহূর্তে বুকে ব্যথা বা তীব্র শ্বাসকষ্ট হলে পাঠ দেখবেন না, আগে জরুরি সাহায্য নিন।',
  ages: ['teen', 'adult', 'older'],
  objectives: [
    'প্যানিক অ্যাটাক কী এবং কী নয়, তা নিজের ভাষায় বলতে পারা',
    'বুক ধড়ফড়, দ্রুত শ্বাস, মাথা ঘোরা ও পেশি শক্ত হওয়ার কারণ বুঝতে পারা',
    'ভয় ও শরীরের অনুভূতি কীভাবে একে অন্যকে বাড়ায়, তা চিনতে পারা',
    'কোন লক্ষণে দেরি না করে জরুরি সাহায্য নিতে হবে, তা মনে রাখতে পারা',
  ],
  disclaimer: 'এটি সরল করা ব্যাখ্যামূলক 3D দৃশ্য। এটি আপনার শরীর বা মস্তিষ্কের scan নয়, এবং এটি দেখে রোগ নির্ণয় করা যায় না।',
  scenes: [
    {
      id: 'what',
      title: 'প্যানিক অ্যাটাক কী',
      state: { view: 'person', parts: person, highlight: [], labels: [], paths: [], physiology: calm, cut: 0 },
      segments: [
        {
          text: 'প্যানিক অ্যাটাক হলো হঠাৎ আসা তীব্র ভয় বা অস্বস্তির ঢেউ। এর সঙ্গে শরীরেও জোরালো পরিবর্তন টের পাওয়া যায়।',
          ev: ['nhs-wales-panic'],
          cue: { physiology: alarm },
        },
        {
          text: 'বুক ধড়ফড় করতে পারে, শ্বাস দ্রুত হতে পারে, মাথা হালকা লাগতে পারে, হাত কাঁপতে পারে।',
          ev: ['nhs-anxiety-fear-panic'],
          cue: { highlight: ['heart-ventricles', 'airways'], labels: ['heart-ventricles', 'airways'] },
        },
        {
          text: 'অনেক সময় চোখে পড়ার মতো কোনো কারণ ছাড়াই এটি শুরু হয়। বেশির ভাগ অ্যাটাক পাঁচ থেকে বিশ মিনিট থাকে, কারও ক্ষেত্রে আরও বেশি।',
          ev: ['nhs-wales-panic'],
        },
        {
          text: 'এটি দুর্বলতা নয়, অভিনয়ও নয়। আবার একবার প্যানিক অ্যাটাক হলেই যে প্যানিক ডিসঅর্ডার আছে, তা-ও নয়।',
          ev: ['nhs-wales-panic'],
          cue: { highlight: [], labels: [] },
        },
        {
          text: 'চলুন দেখি, এই সময় মস্তিষ্ক ও শরীরে কী ঘটে।',
          ev: [],
          cue: { view: 'head', parts: { skin: 'ghost', skull: 'ghost' }, physiology: calm },
        },
      ],
    },
    {
      id: 'brain',
      title: 'মস্তিষ্কের বিপদ-সংকেত',
      state: { view: 'brain', parts: { ...cortexSolid, ...deep }, highlight: [], labels: [], paths: [], physiology: calm, cut: 0 },
      segments: [
        {
          text: 'মস্তিষ্কের অনেকগুলো অংশ একসঙ্গে কাজ করে সম্ভাব্য বিপদ খোঁজে। এখন বাইরের একটি পাশ সরিয়ে ভেতরটা দেখছি।',
          ev: ['kyriakoulis-2025'],
          cue: { cut: 1, view: 'network' },
        },
        {
          text: 'এটি অ্যামিগডালা। বিপদের আভাস পেলে শরীরকে সাড়া দিতে প্রস্তুত করার কাজে এটি অংশ নেয়।',
          ev: ['kyriakoulis-2025', 'fanselow-2018'],
          cue: { highlight: ['amygdala'], labels: ['amygdala'] },
        },
        {
          text: 'তবে ভয়ের একটিমাত্র কেন্দ্র বা সুইচ নেই। ইনসুলা, থ্যালামাস, হাইপোথ্যালামাস, ব্রেনস্টেম ও সামনের অংশও এই নেটওয়ার্কে থাকে।',
          ev: ['kyriakoulis-2025', 'feinstein-2013', 'khalsa-2018'],
          cue: {
            highlight: ['amygdala', 'insula', 'thalamus', 'hypothalamus', 'brainstem'],
            labels: ['amygdala', 'insula', 'thalamus', 'hypothalamus', 'brainstem'],
            paths: ['threat-network'],
          },
        },
        {
          text: 'প্যানিকের সময় এই নেটওয়ার্ক সত্যিকারের বিপদ না থাকলেও সতর্কসংকেত দিতে পারে। কেন কারও বেশি হয়, তার পুরো উত্তর বিজ্ঞানীরা এখনো জানেন না।',
          ev: ['nhs-wales-panic', 'kyriakoulis-2025'],
          cue: { labels: ['amygdala', 'brainstem'] },
        },
      ],
      interaction: {
        type: 'find',
        target: 'amygdala',
        prompt: 'মডেলটি ঘুরিয়ে অ্যামিগডালা খুঁজে স্পর্শ করুন।',
        success: 'ঠিক ধরেছেন। এটি অ্যামিগডালা। কানের ভেতর দিকে, টেম্পোরাল লোবের গভীরে থাকে।',
      },
    },
    {
      id: 'signal',
      title: 'সংকেত শরীরে নামে',
      state: {
        view: 'personLeft',
        parts: {
          ...person,
          diaphragm: 'ghost',
          'great-arteries': 'ghost',
          'great-veins': 'ghost',
          spine: 'ghost',
          prefrontal: 'ghost',
          'motor-sensory': 'ghost',
          parietal: 'ghost',
          temporal: 'ghost',
          occipital: 'ghost',
          hypothalamus: 'solid',
          amygdala: 'solid',
          stomach: 'solid',
        },
        highlight: [],
        labels: [],
        paths: [],
        physiology: calm,
        cut: 0,
      },
      segments: [
        {
          text: 'মস্তিষ্ক থেকে সতর্কসংকেত মেরুদণ্ড বেয়ে সারা শরীরে ছড়ায়। এই পথের নাম সিমপ্যাথেটিক স্নায়ুব্যবস্থা।',
          ev: ['openstax-ans', 'mccorry-2007'],
          cue: { paths: ['sympathetic'], highlight: ['brainstem'], labels: ['brainstem', 'spine'] },
        },
        {
          text: 'এর কাজ শরীরকে লড়াই করতে বা সরে যেতে প্রস্তুত করা। এটি শরীরের স্বাভাবিক একটি সুরক্ষাব্যবস্থা।',
          ev: ['openstax-ans', 'mccorry-2007'],
          cue: { physiology: alarm, labels: [] },
        },
        {
          text: 'সংকেত একই সময়ে হৃৎপিণ্ড, শ্বাসনালি, পাকস্থলী ও অ্যাড্রিনাল গ্রন্থিতে পৌঁছায়। তাই শরীরের অনেক জায়গায় একসঙ্গে পরিবর্তন টের পাওয়া যায়।',
          ev: ['openstax-ans'],
          cue: {
            highlight: ['heart-ventricles', 'airways', 'adrenals', 'stomach'],
            labels: ['heart-ventricles', 'airways', 'adrenals', 'stomach'],
          },
        },
      ],
      note: 'কমলা রেখাগুলো স্নায়ুপথের নকশা, আসল স্নায়ুর মাপ বা সঠিক অবস্থান নয়।',
    },
    {
      id: 'adrenaline',
      title: 'অ্যাড্রিনালিন',
      state: {
        view: 'adrenal',
        parts: { skin: 'ghost', spine: 'ghost', ribcage: 'ghost', ...heart, adrenals: 'solid', kidneys: 'solid' },
        highlight: [],
        labels: [],
        paths: [],
        physiology: { ...alarm, heartRate: 105 },
        cut: 0,
      },
      segments: [
        {
          text: 'দুই কিডনির ওপরে ছোট দুটি অ্যাড্রিনাল গ্রন্থি থাকে। সংকেত পেলে এরা রক্তে অ্যাড্রিনালিন ও নরঅ্যাড্রিনালিন ছাড়ে।',
          ev: ['openstax-adrenal', 'mccorry-2007'],
          cue: { highlight: ['adrenals'], labels: ['adrenals', 'kidneys'] },
        },
        {
          text: 'রক্তের সঙ্গে মিশে এই হরমোন হৃৎপিণ্ডে ও শরীরের অন্য জায়গায় পৌঁছায়।',
          ev: ['openstax-adrenal'],
          cue: { view: 'torso', paths: ['adrenaline'], labels: ['adrenals', 'heart-ventricles'], physiology: alarm },
        },
        { text: 'তবে সবার শরীর সমানভাবে সাড়া দেয় না। চাপের ধরন আলাদা হলে সাড়াও আলাদা হতে পারে।', ev: ['carter-goldstein-2015'] },
        {
          text: 'কর্টিসল নামের আরেকটি হরমোনের পথ আলাদা এবং ধীর। দুটিকে এক ভাবা ঠিক নয়।',
          ev: ['openstax-adrenal', 'apa-stress'],
          cue: { labels: ['adrenals'] },
        },
      ],
      note: 'হলুদ রেখা রক্তে হরমোন চলাচলের নকশা।',
    },
    {
      id: 'heart',
      title: 'বুক ধড়ফড়',
      state: {
        view: 'heart',
        parts: { ...heart },
        highlight: [],
        labels: ['heart-ventricles', 'heart-atria'],
        paths: [],
        physiology: calm,
        cut: 0,
      },
      segments: [
        { text: 'এটি শান্ত অবস্থার হৃৎপিণ্ড। আগে ওপরের অলিন্দ, তারপর নিচের নিলয় সংকুচিত হয়ে রক্ত পাঠায়।', ev: ['openstax-heart'] },
        {
          text: 'সতর্কসংকেত ও অ্যাড্রিনালিন এলে হৃৎপিণ্ড দ্রুত ও জোরে চলে, যেন পেশিতে বেশি রক্ত পৌঁছায়।',
          ev: ['mccorry-2007', 'openstax-adrenal'],
          cue: { physiology: alarm, highlight: ['heart-ventricles'] },
        },
        {
          text: 'তাই বুক ধড়ফড় করে। প্যানিকের সময় এই দ্রুত চলা শরীরের সাড়ার অংশ, কিন্তু অনুভূতিটি সত্যিই ভয় জাগাতে পারে।',
          ev: ['nhs-anxiety-fear-panic', 'nhs-wales-panic'],
          cue: { highlight: [] },
        },
        {
          text: 'মনে রাখবেন, বুকে ব্যথা মানেই প্যানিক নয়। হার্ট অ্যাটাকেও এমন লাগতে পারে। প্রথমবার হলে বা সন্দেহ থাকলে চিকিৎসকের পরীক্ষা দরকার।',
          ev: ['nhs-heart-attack', 'nhs-chest-pain', 'nice-cg113-public'],
          cue: { labels: ['heart-ventricles', 'coronary-arteries'], highlight: ['coronary-arteries'] },
        },
      ],
      interaction: {
        type: 'compare',
        prompt: 'শান্ত ও সতর্ক অবস্থার হৃৎস্পন্দন মিলিয়ে দেখুন।',
        a: { label: 'শান্ত', physiology: calm },
        b: { label: 'সতর্ক', physiology: alarm },
      },
      note: 'মিনিটে ৭০ ও ১২৪ স্পন্দন শুধু বোঝানোর জন্য নেওয়া উদাহরণ।',
    },
    {
      id: 'breath',
      title: 'শ্বাস, মাথা ঘোরা, ঝিনঝিন',
      state: start('mess', 'face', { away: ['near', 'mate'], poses: { hero: 'storm' }, mood: 0.35 }, { physiology: calm }),
      segments: [
        {
          text: 'শ্বাস নিলে ডায়াফ্রাম নিচে নামে, পাঁজর বাইরের দিকে সরে, আর ফুসফুসে বাতাস ঢোকে।',
          ev: ['openstax-breathing'],
          cue: { ...into('breathing', lungs), highlight: ['diaphragm'], labels: ['airways', 'diaphragm'] },
        },
        {
          text: 'ভয়ের সময় শ্বাস দ্রুত হয়।',
          ev: ['openstax-breathing', 'meuret-ritz-2010'],
          cue: { ...back('face'), labels: [], physiology: alarm },
        },
        {
          id: 'breath-2b',
          text: 'কেউ কেউ শরীরের দরকারের চেয়ে বেশি শ্বাস নিতে থাকেন।',
          ev: ['openstax-breathing', 'meuret-ritz-2010'],
          cue: into('breathing', lungs),
        },
        {
          text: 'তখন রক্তে কার্বন ডাই-অক্সাইড কমে যায়।',
          ev: ['msd-hyperventilation', 'meuret-ritz-2010'],
          cue: { ...into('upper', lungs), highlight: ['airways'] },
        },
        {
          id: 'breath-3b',
          text: 'এতে মাথা হালকা লাগা, ঠোঁটের চারপাশে বা আঙুলে ঝিনঝিন, আর দম না পাওয়ার অনুভূতি হতে পারে।',
          ev: ['msd-hyperventilation', 'meuret-ritz-2010'],
          cue: back('desk', { poses: { hero: 'blank' }, stretch: 0.3 }),
        },
        {
          text: 'তাই এই সময় জোর করে বড় বড় শ্বাস নিলে অস্বস্তি বাড়তে পারে। হালকা ও আরামের শ্বাসই ভালো।',
          ev: ['meuret-ritz-2010', 'nhs-breathing'],
          cue: { view: 'chest', physiology: { ...calm, breathRate: 9 }, stage: { poses: { hero: 'belly' }, stretch: 0, mood: 0.1 } },
        },
        {
          text: 'তবে শ্বাসকষ্টের অন্য কারণও থাকে, যেমন হাঁপানি বা হৃদরোগ। সব শ্বাসকষ্টকে প্যানিক ভাববেন না।',
          ev: ['msd-hyperventilation', 'nhs-chest-pain'],
          cue: { view: 'talk', stage: { place: 'chamber', mood: 0 } },
        },
      ],
    },
    {
      id: 'muscle',
      title: 'পেশি, ঘাম ও পেট',
      state: {
        view: 'shoulders',
        parts: {
          skin: 'ghost',
          spine: 'solid',
          ribcage: 'ghost',
          'shoulder-girdle': 'solid',
          skull: 'ghost',
          'neck-shoulder-muscles': 'solid',
        },
        highlight: [],
        labels: ['neck-shoulder-muscles'],
        paths: [],
        physiology: calm,
        cut: 0,
      },
      segments: [
        {
          text: 'বিপদের জন্য প্রস্তুত হতে শরীর পেশি শক্ত করে। তাই ঘাড়, কাঁধ ও বুকে টান লাগতে পারে, হাত-পা কাঁপতে পারে।',
          ev: ['apa-stress', 'nhs-anxiety-fear-panic'],
          cue: { physiology: alarm, paths: ['motor'], highlight: ['neck-shoulder-muscles'] },
        },
        { text: 'শরীর ঠান্ডা রাখতে ঘাম হয়।', ev: ['openstax-ans'] },
        {
          text: 'হজমের কাজ তখন কমে যায়। তাই পেটে অস্বস্তি বা বমি ভাব হতে পারে।',
          ev: ['openstax-ans', 'apa-stress', 'nhs-anxiety-fear-panic'],
          cue: {
            view: 'torso',
            paths: ['sympathetic'],
            parts: { stomach: 'solid', diaphragm: 'ghost' },
            highlight: ['stomach'],
            labels: ['stomach'],
          },
        },
      ],
    },
    {
      id: 'loop',
      title: 'ভয়ের চক্র',
      state: {
        view: 'personLeft',
        parts: {
          ...person,
          diaphragm: 'ghost',
          'great-arteries': 'ghost',
          'great-veins': 'ghost',
          prefrontal: 'ghost',
          'motor-sensory': 'ghost',
          parietal: 'ghost',
          temporal: 'ghost',
          occipital: 'ghost',
          insula: 'solid',
          thalamus: 'solid',
          amygdala: 'solid',
          kidneys: 'ghost',
        },
        highlight: [],
        labels: [],
        paths: [],
        physiology: alarm,
        cut: 0,
      },
      segments: [
        {
          text: 'এবার আসল চক্রটি দেখি। প্রথমে শরীরে একটা অনুভূতি হয়, যেমন বুক ধড়ফড়।',
          ev: ['khalsa-2018'],
          cue: { loop: 1, highlight: ['heart-ventricles'], labels: ['heart-ventricles'] },
        },
        {
          text: 'সেই খবর মস্তিষ্কে পৌঁছায়। ইনসুলাসহ কয়েকটি অংশ শরীরের ভেতরের এই খবর গ্রহণ করে।',
          ev: ['khalsa-2018'],
          cue: { loop: 1, paths: ['body-to-brain'], highlight: ['insula'], labels: ['insula'] },
        },
        {
          text: 'মনে তখন ভয়ংকর একটা অর্থ আসতে পারে: আমার কি হার্ট অ্যাটাক হচ্ছে, আমি কি মরে যাচ্ছি?',
          ev: ['ohst-2018', 'nice-cg113-public'],
          cue: { loop: 2, highlight: ['prefrontal', 'insula'], labels: [] },
        },
        {
          text: 'এই চিন্তায় ভয় আরও বাড়ে। মস্তিষ্ক আবার সতর্কসংকেত পাঠায়।',
          ev: ['ohst-2018', 'kyriakoulis-2025', 'cntw-panic-2020'],
          cue: { loop: 3, paths: ['body-to-brain', 'sympathetic'], highlight: ['amygdala', 'brainstem'] },
        },
        {
          text: 'তাতে শরীরের অনুভূতি আরও জোরালো হয়, আর চক্রটি ঘুরতে থাকে। চক্রটি চিনতে পারা কাজে লাগে, কারণ এর যেকোনো জায়গায় ভয়টা কমানোর চেষ্টা করা যায়।',
          ev: ['ohst-2018', 'cntw-panic-2020'],
          cue: { loop: 4, highlight: ['heart-ventricles', 'airways'], labels: [] },
        },
      ],
      interaction: {
        type: 'find',
        target: 'heart-ventricles',
        prompt: 'চক্রটি যে অঙ্গের অনুভূতি থেকে শুরু হতে দেখলেন, সেটি স্পর্শ করুন।',
        success: 'ঠিক। এই পাঠে আমরা হৃৎস্পন্দন দিয়ে শুরু করেছি। কারও ক্ষেত্রে শ্বাস বা মাথা ঘোরা দিয়েও শুরু হতে পারে।',
      },
    },
    {
      id: 'settle',
      title: 'শরীর আবার শান্ত হয়',
      state: {
        view: 'personLeft',
        parts: {
          ...person,
          diaphragm: 'ghost',
          'great-arteries': 'ghost',
          'great-veins': 'ghost',
          prefrontal: 'ghost',
          'motor-sensory': 'ghost',
          parietal: 'ghost',
          temporal: 'ghost',
          occipital: 'ghost',
          stomach: 'solid',
          kidneys: 'ghost',
        },
        highlight: [],
        labels: [],
        paths: ['sympathetic'],
        physiology: alarm,
        cut: 0,
      },
      segments: [
        {
          text: 'শরীরে শান্ত করার ব্যবস্থাও আছে। এর নাম প্যারাসিমপ্যাথেটিক স্নায়ুব্যবস্থা। ভেগাস স্নায়ু এর বড় একটি পথ।',
          ev: ['openstax-ans', 'mccorry-2007'],
          cue: { paths: ['vagus'], labels: ['brainstem', 'heart-ventricles'] },
        },
        {
          text: 'এটি হৃৎস্পন্দন ধীর করতে সাহায্য করে। প্যানিক অ্যাটাকের ঢেউ সাধারণত নিজে থেকেই কমে আসে।',
          ev: ['mccorry-2007', 'nhs-wales-panic'],
          cue: { physiology: calm, highlight: ['heart-ventricles'], labels: ['heart-ventricles'] },
        },
        {
          text: 'কারও দ্রুত কমে, কারও সময় লাগে, পরে ক্লান্তও লাগতে পারে। সবার অভিজ্ঞতা এক রকম নয়।',
          ev: ['nhs-wales-panic', 'carter-goldstein-2015', 'hse-panic'],
          cue: { highlight: [], labels: [] },
        },
      ],
      note: 'সবুজ রেখা ভেগাস স্নায়ুর নকশা, সঠিক অবস্থান নয়।',
    },
    {
      id: 'cope',
      title: 'সেই মুহূর্তে কী করবেন',
      state: start(
        'mess',
        'face',
        { away: ['near', 'mate'], poses: { hero: 'storm' }, mood: 0.35, stretch: 0.2 },
        { physiology: { ...alarm, heartRate: 108, breathRate: 20 } },
      ),
      segments: [
        {
          text: 'আগে ভেবে দেখুন, এটি আপনার চেনা প্যানিকের মতো কি না। নতুন ধরনের বুকব্যথা বা বিপদচিহ্ন থাকলে এই ধাপগুলো নয়, আগে জরুরি সাহায্য।',
          ev: ['nhs-heart-attack', 'nhs-chest-pain'],
        },
        {
          text: 'নিরাপদ হলে যেখানে আছেন সেখানেই থাকুন। নিজেকে মনে করান, এটি প্যানিকের ঢেউ, এটি কেটে যাবে।',
          ev: ['nhs-wales-panic'],
          cue: { view: 'pair', stage: { away: ['mate'], poses: { hero: 'ground' }, mood: 0.25 } },
        },
        {
          text: 'জোর না করে হালকা শ্বাস নিন, ধীরে ছাড়ুন।',
          ev: ['nhs-breathing', 'meuret-ritz-2010'],
          cue: {
            view: 'chest',
            physiology: { heartRate: 88, breathRate: 7, breathDepth: 0.5, tension: 0 },
            ease: 5,
            stage: { poses: { hero: 'belly' }, stretch: 0, mood: 0.1 },
          },
        },
        {
          id: 'cope-3b',
          text: 'চাইলে মনে মনে গুনতে পারেন। মাথা ঘুরলে গোনা থামিয়ে স্বাভাবিক শ্বাসে ফিরুন।',
          ev: ['nhs-breathing', 'meuret-ritz-2010'],
          cue: {
            ...into('breathing', { ...lungs, ...chest, airways: 'solid', diaphragm: 'solid' }),
            paths: ['vagus'],
            highlight: ['diaphragm'],
          },
        },
        {
          text: 'মনোযোগ আশপাশে আনুন। পাঁচটি জিনিস দেখুন, চারটি ছুঁয়ে দেখুন, তিনটি শব্দ শুনুন।',
          ev: ['nhsinform-grounding'],
          cue: {
            ...back('wide', { poses: { hero: 'around' }, glow: ['window', 'lamp', 'book', 'glass', 'bottle'], inTurn: true }),
            physiology: calm,
          },
        },
        {
          text: 'এগুলো চিকিৎসার বিকল্প নয়, আর সবার ক্ষেত্রে সমান কাজও করে না। কাজ না হলে সেটা আপনার ব্যর্থতা নয়।',
          ev: ['meuret-ritz-2010', 'nhsinform-grounding'],
          cue: { view: 'pair', stage: { poses: { hero: 'toLeft' }, glow: [], mood: 0 } },
        },
      ],
      note: 'শ্বাসের গতি শুধু উদাহরণ। আপনার আরামই আসল মাপ।',
    },
    {
      id: 'help',
      title: 'কখন সাহায্য নেবেন',
      state: start('chamber', 'talk', {}, { physiology: calm }),
      segments: [
        {
          text: 'বুকে চাপ বা চেপে ধরা ব্যথা, হঠাৎ শুরু হয়ে না কমা বুকব্যথা, ব্যথা হাতে, ঘাড়ে, চোয়ালে বা পিঠে ছড়ানো, তীব্র শ্বাসকষ্ট, জ্ঞান হারানো: এগুলোকে কখনো প্যানিক ভেবে বসে থাকবেন না।',
          ev: ['nhs-heart-attack', 'nhs-chest-pain'],
          cue: {
            ...into('person', whole),
            highlight: ['heart-ventricles', 'coronary-arteries'],
            labels: ['heart-ventricles'],
            overlay: 'emergency',
          },
        },
        {
          text: 'বাংলাদেশে জরুরি অ্যাম্বুলেন্সের জন্য ৯৯৯ নম্বরে ফোন করুন।',
          ev: ['bd-999'],
          cue: { ...back('door', { glow: ['door'] }), labels: [], overlay: 'emergency' },
        },
        {
          text: 'বারবার অ্যাটাক হলে, বা আবার হবে এই ভয়ে কাজ, পড়া বা বাইরে যাওয়া বন্ধ হয়ে গেলে চিকিৎসক বা মানসিক স্বাস্থ্য পেশাজীবীর সঙ্গে কথা বলুন। কার্যকর চিকিৎসা আছে।',
          ev: ['nhs-wales-panic', 'nhs-anxiety-fear-panic'],
          cue: { view: 'talk', stage: { glow: [] } },
        },
        {
          text: 'প্যানিক অ্যাটাক ভয়ংকর লাগে, কিন্তু এটি বোঝা যায়, আর এর সাহায্যও আছে। আপনি একা নন।',
          ev: ['nhs-wales-panic'],
          cue: { view: 'trio', stage: { place: 'tong' } },
        },
      ],
    },
  ],
  casting: { chamber: { hero: 'rakib', near: 'tanvir' } },
  keyTerms: [
    { term: 'প্যানিক অ্যাটাক', en: 'Panic attack', meaning: 'হঠাৎ আসা তীব্র ভয় ও শারীরিক লক্ষণের ঢেউ।', evidence: ['nhs-wales-panic'] },
    {
      term: 'প্যানিক ডিসঅর্ডার',
      en: 'Panic disorder',
      meaning: 'বারবার অপ্রত্যাশিত অ্যাটাক এবং অন্তত এক মাস ধরে পরের অ্যাটাক নিয়ে দুশ্চিন্তা। শুধু পেশাজীবীই এটি নির্ণয় করতে পারেন।',
      evidence: ['nhs-wales-panic'],
    },
    {
      term: 'সিমপ্যাথেটিক স্নায়ুব্যবস্থা',
      en: 'Sympathetic nervous system',
      meaning: 'শরীরকে দ্রুত সাড়া দিতে প্রস্তুত করে।',
      evidence: ['mccorry-2007'],
    },
    {
      term: 'প্যারাসিমপ্যাথেটিক স্নায়ুব্যবস্থা',
      en: 'Parasympathetic nervous system',
      meaning: 'বিশ্রাম ও হজমের সময় বেশি সক্রিয় থাকে এবং হৃৎস্পন্দন ধীর করে।',
      evidence: ['mccorry-2007', 'openstax-ans'],
    },
    {
      term: 'অ্যাড্রিনালিন',
      en: 'Adrenaline (epinephrine)',
      meaning: 'অ্যাড্রিনাল গ্রন্থি থেকে আসা হরমোন, যা হৃৎস্পন্দন বাড়ায়।',
      evidence: ['openstax-adrenal'],
    },
    {
      term: 'গ্রাউন্ডিং',
      en: 'Grounding',
      meaning: 'মনোযোগ ভয়ংকর চিন্তা থেকে সরিয়ে আশপাশের জিনিসে আনার অভ্যাস।',
      evidence: ['nhsinform-grounding'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'প্যানিক অ্যাটাকের সময় বুক ধড়ফড় করে কেন?',
      options: ['সতর্কসংকেত ও অ্যাড্রিনালিন হৃৎপিণ্ডকে দ্রুত চালায়', 'মানুষটি ইচ্ছা করে এমন করছেন', 'হৃৎপিণ্ড নষ্ট হয়ে গেছে'],
      answer: 0,
      explain: 'শরীর বিপদের জন্য প্রস্তুত হয়, তাই হৃৎপিণ্ড দ্রুত চলে। তবে নতুন বুকব্যথা হলে পরীক্ষা জরুরি।',
      scene: 'heart',
      evidence: ['mccorry-2007', 'nhs-heart-attack'],
    },
    {
      id: 'q2',
      question: 'ভয়ের জন্য কি মস্তিষ্কের একটি অংশই দায়ী?',
      options: ['হ্যাঁ, শুধু অ্যামিগডালা', 'না, কয়েকটি অংশের নেটওয়ার্ক একসঙ্গে কাজ করে', 'ভয় মস্তিষ্কে তৈরি হয় না'],
      answer: 1,
      explain: 'অ্যামিগডালা গুরুত্বপূর্ণ, কিন্তু একা নয়। গবেষণায় অ্যামিগডালা ছাড়াও প্যানিক দেখা গেছে।',
      scene: 'brain',
      evidence: ['kyriakoulis-2025', 'feinstein-2013'],
    },
    {
      id: 'q3',
      question: 'প্যানিকের সময় জোর করে বড় বড় শ্বাস নিলে কী হতে পারে?',
      options: ['সব সময় সঙ্গে সঙ্গে সেরে যায়', 'কিছুই বদলায় না', 'মাথা ঘোরা ও অস্বস্তি বাড়তে পারে'],
      answer: 2,
      explain: 'বেশি শ্বাসে রক্তে কার্বন ডাই-অক্সাইড কমে। তাই ধীর, আরামদায়ক শ্বাস ভালো।',
      scene: 'breath',
      evidence: ['meuret-ritz-2010', 'msd-hyperventilation'],
    },
    {
      id: 'q4',
      question: 'বুকে চাপধরা ব্যথা হাতে বা চোয়ালে ছড়ালে কী করবেন?',
      options: ['প্যানিক ধরে নিয়ে অপেক্ষা করব', 'দেরি না করে জরুরি সাহায্য নেব', 'শুধু শ্বাসের ব্যায়াম করব'],
      answer: 1,
      explain: 'এটি হার্ট অ্যাটাকের লক্ষণ হতে পারে। বাংলাদেশে ৯৯৯ নম্বরে ফোন করুন।',
      scene: 'help',
      evidence: ['nhs-heart-attack', 'bd-999'],
    },
  ],
  summary: [
    { text: 'মস্তিষ্ক শরীরকে সতর্ক করে।', still: 'signal-2' },
    { text: 'ভয় আর ধড়ফড় একে অন্যকে বাড়ায়।', still: 'loop-2' },
    { text: 'শরীর আবার শান্ত হয়।', still: 'settle-2' },
    { text: 'নতুন বা তীব্র বুকব্যথা হলে আগে জরুরি সাহায্য।', still: 'help-1' },
  ],
  safetyNotes: [
    'কোনো ব্যবহারকারীকে রোগ নির্ণয় বা চিকিৎসার নিশ্চয়তা দেওয়া হয় না।',
    'জরুরি নম্বর ও বিপদচিহ্ন প্রতিটি পাতা থেকে এক স্পর্শে পাওয়া যায়।',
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
    { version: '0.1.0', date: '2026-12-22', note: 'প্রথম prototype, বিশেষজ্ঞের পর্যালোচনা বাকি।' },
    {
      version: '0.2.0',
      date: '2026-12-24',
      note: 'শ্বাস, সামলানো ও সাহায্যের দৃশ্যে রাকিব: আগে বাইরে, পরে ভেতরে, আবার বাইরে। কথা একই। বিশেষজ্ঞ দেখেননি।',
    },
  ],
};
