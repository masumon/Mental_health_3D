// Authoring source: Zara, sixteen, at the evening meal, while what the grown-ups say about her body falls on her plate as pebbles. The pictures carry the story and the voice explains.
// Script outline: research topic T40. People and lines are composed examples, and the app says so.
// No weight, amount, target, diet or way of eating less or more is written here, not even as a wrong answer. Keep it so.
import { all, back, brain, calm, CORTEX, DEEP, inner, into, outside, person, rising, start } from './shared.mjs';

const aunt = { voice: 'other', who: 'by' };
const father = { voice: 'other', who: 'father' };
const mother = { voice: 'companion', who: 'near' };
const cousin = { voice: 'companion', who: 'apu' };
const doctor = { voice: 'other', who: 'doctor' };
/** The aunt's evening, the cousin's evening, and the empty table afterwards. */
const visit = { away: ['apu'] },
  later = { away: ['by', 'father'] },
  empty = { away: ['apu', 'by', 'near', 'father'] };
const slow = { heartRate: 58, breathRate: 11, breathDepth: 0.35, tension: 0.1 };

export default {
  schemaVersion: '1.1.0',
  id: 'food-and-body',
  version: '0.2.0',
  title: 'খাবার যখন ভারী লাগে',
  subtitle: 'জারার থালার পাথর',
  audience: 'খাওয়া বা শরীর নিয়ে যাঁর কষ্ট, তাঁর মা, বাবা, আত্মীয় আর বন্ধু',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'এখানে শরীর আর গায়ের রং নিয়ে আত্মীয়ের কটু কথা আছে। এক জায়গায় বাঁচতে ইচ্ছে না করার কথা বলা হয়েছে। জারা বানানো চরিত্র।',
  objectives: [
    'শরীর নিয়ে একটা কথা ভেতরে কোথায় গিয়ে লাগে',
    'কেন এটা জেদ বা শখ নয়, আর পাশের মানুষ কী বলবেন, কী বলবেন না',
    'কখন, কোথায় দেখাবেন, আর কোন লক্ষণে এখনই হাসপাতাল',
  ],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'fb-onset',
      title: 'কথাগুলো থালায় পড়ে',
      beat: 'onset',
      lens: 'inside',
      setting: 'rural',
      state: start('thala', 'wide', { ...visit, stretch: 0.02 }),
      segments: [
        { text: 'রাতের খাবার। ফুফু বেড়াতে এসেছেন। জারার বয়স ষোলো।', ev: [], cue: { ease: 4 } },
        {
          text: 'ও মা, কত মোটা হয়ে গেছিস!',
          ev: [],
          ...aunt,
          cue: { view: 'over', stage: { stretch: 0.2, poses: { by: 'toLeft', hero: 'notice' } } },
        },
        {
          text: 'তোর ফুফাতো বোনকে দেখ। কী সুন্দর!',
          ev: [],
          ...father,
          cue: { view: 'father', stage: { stretch: 0.4, poses: { by: 'sit', hero: 'ground' } } },
        },
        { text: 'রংটাও কেমন চাপা হয়ে গেছে।', ev: [], ...aunt, cue: { view: 'plate', stage: { stretch: 0.6 } } },
        { text: 'এমন থাকলে বিয়ে দেব কী করে?', ev: [], ...father, cue: { view: 'plate', stage: { stretch: 0.8 } } },
        { text: 'সবাই হাসে। জারার থালায় একটা একটা করে পাথর জমে।', ev: ['anchal-2022', 'ds-eating'], cue: { view: 'hers', ease: 5 } },
      ],
      note: 'পাথর একটা উপমা। সবার অভিজ্ঞতা এক রকম নয়।',
    },
    {
      id: 'fb-body',
      title: 'গলা দিয়ে নামে না',
      beat: 'body',
      lens: 'inside',
      setting: 'rural',
      state: start('thala', 'face', { ...visit, stretch: 0.8, poses: { hero: 'ground' } }, { physiology: rising }),
      segments: [
        { text: 'গলা দিয়ে ভাত নামে না।', ev: ['apa-stress'], cue: { stage: { poses: { hero: 'throat' }, glow: ['hot-chest'] } } },
        {
          text: 'মন বিপদ ভাবলে পেটের কাজ ধীর হয়ে আসে। এটা ভান নয়।',
          ev: ['openstax-ans', 'apa-stress'],
          cue: { ...into('torso', { ...person, stomach: 'solid' }, { glow: [] }), highlight: ['stomach'], labels: ['stomach'], ease: 4 },
        },
        {
          text: 'খাওয়ার কষ্ট চলতে থাকলে শীত লাগে, মাথা ঘোরে, শরীর ভেঙে আসে।',
          ev: ['nhs-eating'],
          cue: { ...back('body', { poses: { hero: 'tired' }, glow: ['hands', 'head'] }), labels: [], physiology: calm },
        },
        {
          text: 'মাসিক বন্ধ হতে পারে। হৃৎপিণ্ড ধীর হতে পারে, হাড় দুর্বল হতে পারে।',
          ev: ['nhs-eating', 'nimh-eating'],
          cue: {
            ...into('torso', { ...person, spine: 'solid', ribcage: 'ghost' }, { glow: [] }),
            physiology: slow,
            highlight: ['heart-ventricles', 'spine'],
            labels: ['heart-ventricles', 'spine'],
          },
        },
        {
          text: 'শরীরটাও দেখে নেওয়া দরকার। তাই আগে ডাক্তার।',
          ev: ['nhs-eating'],
          cue: { ...back('pair', { poses: { hero: 'tired', near: 'toRight' } }), labels: [], physiology: calm },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনার বা আপনার কাছের কারও কি এমন হয়?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'খেতে বসলেই বুক ভার লাগে',
            cue: { view: 'face', stage: { stretch: 0.6, glow: ['hot-chest'], poses: { hero: 'throat' } } },
            reply: 'কষ্টটা সত্যি। যাঁর সঙ্গে সহজে কথা বলা যায়, এমন একজনকে বলুন।',
            evidence: ['nhs-eating', 'nhs-eating-parents'],
          },
          {
            text: 'মন খারাপ হলে খাওয়া বদলে যায়',
            cue: { view: 'body', stage: { stretch: 0.4, poses: { hero: 'tired' } } },
            reply: 'মাঝে মাঝে সবারই হয়। বারবার হলে, আর পরে খুব লজ্জা লাগলে, দেখিয়ে নিন।',
            evidence: ['nhs-eating', 'apa-stress'],
          },
          {
            text: 'সবার সামনে খেতে চাই না',
            cue: { view: 'wide', stage: { stretch: 0.8, poses: { hero: 'around' } } },
            reply: 'অনেকে এভাবে দূরে সরে যান। আপনি একা নন। পাশে একজন চেনা মানুষ থাকলে সহজ লাগতে পারে।',
            evidence: ['nhs-eating', 'ds-eating'],
          },
          {
            text: 'আমার এমন হয় না',
            cue: { view: 'pair', stage: { stretch: 0.2, poses: { hero: 'notice', near: 'toRight' } } },
            reply: 'এ দেশের দুই বিশ্ববিদ্যালয়ের এক জরিপে প্রতি ১০ জনে প্রায় ৩ জন ঝুঁকিতে ছিলেন। আপনার চেনা কেউ হতে পারে।',
            evidence: ['eating-bd-2023'],
          },
        ],
      },
    },
    {
      id: 'fb-thoughts',
      title: 'টেবিল ফাঁকা, কথা যায়নি',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'rural',
      state: start('thala', 'wide', { ...empty, stretch: 0.8, mood: 0.3, poses: { hero: 'ground' } }),
      segments: [
        { text: 'সবাই উঠে গেছে। কথাগুলো ওঠেনি।', ev: [], cue: { ease: 5 } },
        {
          text: 'আমাকে কেউ এভাবে চায় না।',
          ev: [],
          ...inner,
          cue: {
            view: 'face',
            stage: { stretch: 0.9, poses: { hero: 'wipe' }, thoughts: ['সবাই দেখছে', 'সবাই হাসবে', 'আমারই দোষ', 'কোথায় লুকাই?'] },
          },
        },
        {
          text: 'দাওয়াত এলে সে বলে, মাথা ধরেছে।',
          ev: ['ds-eating', 'nhs-eating'],
          cue: { view: 'body', stage: { thoughts: [], poses: { hero: 'tired' } } },
        },
        { text: 'সব যখন হাতের বাইরে, তখন মনে হয় শুধু খাবারটাই হাতে আছে।', ev: ['nhs-eating'], cue: { view: 'hers', ease: 5 } },
        {
          text: 'কারও কষ্ট দেখা যায় কম খাওয়ায়, কারও বেশি খাওয়ায়। দুটোর পেছনেই কষ্ট।',
          ev: ['nhs-eating', 'nimh-eating'],
          cue: { view: 'plate' },
        },
        {
          text: 'ছেলে, মেয়ে, যেকোনো গড়নের মানুষের হতে পারে। দেখে বোঝা যায় না।',
          ev: ['nimh-eating'],
          cue: { view: 'face', stage: { poses: { hero: 'tired' } } },
        },
      ],
    },
    {
      id: 'fb-brain',
      title: 'চিন্তা কেন আটকে যায়',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'rural',
      state: start('thala', 'face', { ...empty, stretch: 0.8, poses: { hero: 'wipe' } }, { physiology: rising }),
      segments: [
        {
          text: 'অন্যের বিচারের মুখে পড়লে শরীরে চাপের হরমোন বাড়ে।',
          ev: ['dickerson-kemeny-2004'],
          cue: {
            ...into(
              'person',
              { ...person, ...all(CORTEX, 'ghost'), hypothalamus: 'solid', pituitary: 'solid', adrenals: 'solid' },
              { stretch: 0.8 },
            ),
            highlight: ['hypothalamus', 'pituitary', 'adrenals'],
            labels: ['hypothalamus', 'adrenals'],
          },
        },
        {
          text: 'মস্তিষ্ক চলে খাবারের শক্তিতে। শক্তি কমলে মন বসে না, চিন্তা এক জায়গায় ঘোরে।',
          ev: ['cci-starvation'],
          cue: { view: 'brain', parts: { ...brain, ...all(DEEP, 'ghost') }, highlight: ['prefrontal'], labels: ['prefrontal'], ease: 4 },
        },
        {
          text: 'তখন খাবারের ভাবনাই সারাক্ষণ ঘোরে। এটা মনের জোর কম থাকা নয়।',
          ev: ['cci-starvation', 'nimh-eating'],
          cue: { parts: brain, highlight: [], labels: [] },
        },
        { text: 'সাহায্য নিয়ে শরীর শক্তি ফিরে পেলে এই জট অনেকটাই খোলে।', ev: ['cci-starvation'], cue: { physiology: calm } },
        {
          text: 'বংশ, মন, মানুষের কথা, চারপাশ: কারণ একটা নয়। কারও একার দোষও নয়।',
          ev: ['nimh-eating', 'nhs-eating'],
          cue: { ...back('plate', { stretch: 0.8, poses: { hero: 'tired' } }), labels: [] },
        },
      ],
      note: 'এটা সরল করা ছবি। কার শরীরে কতটা হচ্ছে, তা শুধু ডাক্তার দেখে বলতে পারেন।',
    },
    {
      id: 'fb-outside',
      title: 'মা যা দেখেন',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: start('thala', 'pair', { ...visit, stretch: 0, poses: { hero: 'ground', near: 'toRight' } }),
      segments: [
        { text: 'জেদ করিস না তো। সবাই দেখছে।', ev: [], ...mother },
        {
          text: 'বাইরে থেকে দেখায় জেদ। ভেতরে ভয় আর লজ্জা।',
          ev: ['nhs-eating-parents'],
          cue: { view: 'face', stage: { stretch: 0.8, poses: { hero: 'wipe' } } },
        },
        {
          text: 'এ দেশে অনেকে মানতেই চান না, এমন কষ্টও হয়।',
          ev: ['ds-eating'],
          cue: { view: 'wide', stage: { stretch: 0.8, poses: { hero: 'ground', near: 'sit' } } },
        },
        { text: 'ফুফু খারাপ মানুষ নন। তিনিও ছোটবেলায় এসব শুনেই বড় হয়েছেন।', ev: [], cue: { view: 'by' } },
        { text: 'এক জরিপে মেয়েরা বলেছেন, এমন কথা বন্ধুর চেয়ে আত্মীয়ের মুখেই বেশি শোনেন।', ev: ['anchal-2022'], cue: { view: 'over' } },
      ],
      interaction: {
        type: 'say',
        prompt: 'আপনি মায়ের জায়গায়। কী বলবেন?',
        cue: { view: 'pair', stage: { stretch: 0.8, poses: { hero: 'ground', near: 'toRight' } } },
        options: [
          {
            text: '“না খেয়ে উঠতে পারবি না।”',
            fits: false,
            cue: { view: 'face', physiology: rising, stage: { stretch: 1, poses: { hero: 'wipe' } } },
            reply: 'জোর করলে টেবিলটাই ভয়ের জায়গা হয়ে যায়। কথাটা খাবার নিয়ে নয়, মন নিয়ে শুরু করুন।',
            evidence: ['oxford-eating', 'nhs-eating-parents'],
          },
          {
            text: '“তোকে তো এখন সুন্দর লাগছে।”',
            fits: false,
            cue: { view: 'plate', stage: { stretch: 0.9, poses: { hero: 'ground' } } },
            reply: 'ভালো মনেই বলা। তবু চোখ আবার শরীরেই ফেরে। চেহারা নিয়ে ভালো-মন্দ কিছুই না বলা ভালো।',
            evidence: ['nhs-eating-parents'],
          },
          {
            text: '“তোকে মনমরা লাগছে। আমার চিন্তা হচ্ছে।”',
            fits: true,
            cue: { view: 'pair', physiology: calm, stage: { stretch: 0.5, poses: { hero: 'toLeft', near: 'toRight' } } },
            reply: 'দোষ দেওয়া নেই, শুধু নিজের চিন্তাটা আছে। এভাবে শুরু করলে কথা বলা সহজ হয়।',
            evidence: ['nhs-eating-parents'],
          },
          {
            text: '“এখন বলতে না চাইলে থাক। আমি আছি।”',
            fits: true,
            cue: { view: 'near', physiology: calm, stage: { stretch: 0.5, poses: { hero: 'notice', near: 'toRight' } } },
            reply: 'প্রথমবারেই সে মুখ না খুলতে পারে। রাগ না করে আবার জিজ্ঞেস করুন।',
            evidence: ['nhs-eating-parents', 'nhs-eating'],
          },
        ],
      },
    },
    {
      id: 'fb-belief',
      title: 'শখ, নজর, নাকি অসুখ',
      beat: 'belief',
      lens: 'outside',
      setting: 'rural',
      state: start('thala', 'by', { ...visit, stretch: 0.8, poses: { hero: 'ground', by: 'toLeft' } }),
      segments: [
        { text: 'কারও নজর লেগেছে। আয়, একটু দোয়া পড়ে দিই।', ev: [], ...aunt },
        {
          text: 'দোয়া মনে শান্তি দেয়। চলুক। পাশে ডাক্তারও লাগবে।',
          ev: ['nimh-eating'],
          cue: { view: 'over', stage: { poses: { hero: 'notice', by: 'toLeft' } } },
        },
        { text: 'এসব শখ। ইচ্ছা করলেই ঠিক হয়।', ev: [], ...father, cue: { view: 'father' } },
        {
          text: 'শখ নয়, ইচ্ছাও নয়। এটা অসুখ, আর এর চিকিৎসা আছে।',
          ev: ['nimh-eating'],
          cue: { view: 'face', stage: { poses: { hero: 'tired', by: 'sit' } } },
        },
        { id: 'fb-belief-4b', text: 'শুধু কিশোরী মেয়ের নয়। ছেলেদের হয়, বড়দেরও হয়।', ev: ['nimh-eating'], cue: { view: 'over' } },
        { text: 'ফোনের ছবি দেখে নিজেকে মাপলে নিজের শরীর নিয়ে কষ্ট বাড়তে পারে।', ev: ['hhs-social-2023'], cue: { view: 'plate' } },
        { text: 'গায়ের রং কোনো দোষ নয়। শরীর কারও মন্তব্যের জিনিস নয়।', ev: [], cue: { view: 'hers', ease: 5 } },
      ],
    },
    {
      id: 'fb-stones',
      title: 'পাথর নামানোর বাটি',
      beat: 'steps',
      lens: 'outside',
      setting: 'rural',
      state: start('thala', 'pair', { ...visit, stretch: 0.8, poses: { hero: 'ground', near: 'offerRight' } }),
      segments: [
        { text: 'মা থালার পাশে একটা মাটির বাটি রাখেন।', ev: [], cue: { view: 'bowl', stage: { glow: ['bati'] } } },
        {
          text: 'খাবারের কথা থাক। আগে এই কথাগুলো নামাই।',
          ev: ['nhs-eating-parents', 'oxford-eating'],
          ...mother,
          cue: { view: 'pair', stage: { glow: [], poses: { hero: 'toLeft', near: 'toRight' } } },
        },
        { text: 'মেয়েটাকে নয়, টেবিলের কথাগুলো বদলান।', ev: ['nhs-eating-parents'], cue: { view: 'touch' } },
      ],
      interaction: {
        type: 'touch',
        prompt: 'জারার থালা থেকে পাথরগুলো নামান। একে একে স্পর্শ করুন।',
        note: 'এক রাতে সব নামে না। রোজ একটু একটু করে।',
        done: 'থালাটা এখন আবার শুধুই থালা।',
        cue: {
          view: 'pair',
          physiology: calm,
          parts: outside,
          ease: 10,
          stage: { stretch: 0, glow: ['kept'], poses: { hero: 'toLeft', near: 'toRight' } },
        },
        from: { stretch: 0.8 },
        spots: [
          {
            mark: 'goron',
            name: 'শরীরের কথা',
            reply: 'মা বললেন, “এই টেবিলে কারও শরীর নিয়ে কথা হবে না।”',
            evidence: ['nhs-eating-parents', 'oxford-eating'],
            cue: { view: 'touch' },
          },
          {
            mark: 'tulona',
            name: 'তুলনা',
            reply: 'আব্বা বললেন, “তোকে আর কারও মতো হতে হবে না।”',
            evidence: ['nhs-eating-parents'],
            cue: { view: 'touch' },
          },
          {
            mark: 'rong',
            name: 'রঙের কথা',
            reply: 'ফুফু বললেন, “কথাটা বলা আমার ঠিক হয়নি রে।”',
            evidence: ['anchal-2022'],
            cue: { view: 'touch' },
          },
          {
            mark: 'biye',
            name: 'বিয়ের কথা',
            reply: 'আব্বা বললেন, “বিয়ের চিন্তা থাক। তুই ভালো থাক।”',
            evidence: ['ds-eating'],
            cue: { view: 'touch' },
          },
        ],
      },
    },
    {
      id: 'fb-ludo',
      title: 'তন্বী আপুর লুডু',
      beat: 'hope',
      lens: 'outside',
      setting: 'rural',
      state: start('thala', 'over', { ...later, stretch: 0.2, poses: { hero: 'notice', apu: 'toLeft' } }),
      segments: [
        {
          text: 'পরের শুক্রবার আসে খালাতো বোন তন্বী। খাওয়া শেষে সে লুডু পাতে।',
          ev: ['nhs-eating-parents', 'oxford-eating'],
          cue: { view: 'board', stage: { glow: ['ludo'] } },
        },
        {
          text: 'আমারও এমন হয়েছিল। ভাবতাম, আমি একাই এমন।',
          ev: ['ds-eating'],
          ...cousin,
          cue: { view: 'over', stage: { glow: ['ludo'], poses: { hero: 'toRight', apu: 'toLeft' } } },
        },
        { text: 'তুমি আগে কাকে বলেছিলে?', ev: [], voice: 'other', who: 'hero', cue: { view: 'face' } },
        { text: 'মাকে। তারপর ডাক্তারকে। তুই চাইলে আমি সঙ্গে যাব।', ev: ['nhs-eating'], ...cousin, cue: { view: 'over' } },
        {
          text: 'চিকিৎসা পেলে বেশির ভাগ মানুষ ভালো হয়ে উঠতে পারেন। সময় লাগে, একেকজনের একেক রকম।',
          ev: ['nhs-eating'],
          cue: { view: 'board', stage: { stretch: 0.05, poses: { hero: 'notice', apu: 'sit' } } },
        },
        {
          text: 'তার শরীর নয়, তার গুণের কথা বলুন। “তুই সবার কথা মন দিয়ে শুনিস।”',
          ev: ['nhs-eating-parents'],
          cue: { view: 'pair', stage: { poses: { hero: 'toLeft', near: 'toRight', apu: 'sit' } } },
        },
      ],
    },
    {
      id: 'fb-doctor',
      title: 'কখন দেখাবেন',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'খাওয়া বা শরীর নিয়ে ভয় আর লজ্জা দিনের পর দিন চললে আর অপেক্ষা করবেন না।', ev: ['nhs-eating', 'nimh-eating'], cue: { view: 'talk' } },
        { text: 'মেয়েটার হাত ঠান্ডা থাকে, মাথা ঘোরে। আগের মতো হাসে না।', ev: ['nhs-eating'], ...mother, cue: { view: 'pair' } },
        { text: 'আগে শরীরটা দেখব। তারপর মনের কথা শুনব। দুটোই লাগে।', ev: ['nhs-eating', 'nimh-eating'], ...doctor, cue: { view: 'doctor' } },
        { text: 'কথা বলার চিকিৎসা আছে। তোমার বয়সে পরিবার সঙ্গে থাকলে কাজে দেয়।', ev: ['nimh-eating'], ...doctor, cue: { view: 'talk' } },
        {
          text: 'মেডিকেল কলেজের মেডিসিন বা মানসিক রোগ বিভাগ। ঢাকায় জাতীয় মানসিক স্বাস্থ্য ইনস্টিটিউট।',
          ev: ['nimh-contact'],
          cue: { view: 'door', stage: { glow: ['door'] } },
        },
        {
          text: 'দেরি হলে শরীর আর মন দুটোই ভোগে। আগে গেলে ভালো হওয়া সহজ হয়।',
          ev: ['oxford-eating-help', 'nimh-eating'],
          cue: { view: 'face', stage: { glow: [] } },
        },
        {
          text: 'জ্ঞান হারালে, বুকে ব্যথা হলে বা কথা এলোমেলো হলে এখনই হাসপাতাল। ৯৯৯।',
          ev: ['lothian-eating', 'bd-999'],
          cue: { view: 'pair', overlay: 'emergency' },
        },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts', 'nimh-eating'],
          cue: { view: 'pair', overlay: 'alone' },
        },
      ],
    },
    {
      id: 'fb-close',
      title: 'আবার এক টেবিলে',
      beat: 'prepare',
      lens: 'inside',
      setting: 'rural',
      state: start('thala', 'wide', { ...visit, stretch: 0.45, poses: { hero: 'notice', by: 'toLeft' } }, { physiology: rising }),
      segments: [
        { text: 'আজ স্কুলে কী হলো, বল তো।', ev: ['nhs-eating-parents'], ...aunt, cue: { view: 'over' } },
        {
          text: 'পুরোনো কথা আজও মাঝে মাঝে এসে পড়ে।',
          ev: ['nhs-eating'],
          cue: { view: 'plate', stage: { stretch: 0.45, poses: { hero: 'ground', by: 'sit' } } },
        },
        { text: 'এটা ওদের কথা। আমার ভার নয়।', ev: [], ...inner, cue: { view: 'face', stage: { poses: { hero: 'awake' } } } },
      ],
      interaction: {
        type: 'settle',
        prompt: 'লম্বা করে শ্বাস ছাড়ুন, একবার স্পর্শ। প্রতিবার ভার একটু নামে।',
        done: 'থালার পাশে মায়ের হাত। আজ এটুকুই যথেষ্ট।',
        note: 'লম্বা করে শ্বাস ছাড়লে আপনার শরীরও একটু ধীর হতে পারে।',
        rates: [94, 87, 80, 74],
        cue: { view: 'pair', stage: { stretch: 0, glow: ['kept'], poses: { hero: 'toLeft', near: 'offerRight', by: 'sit' } } },
      },
    },
  ],
  casting: { chamber: { hero: 'nusrat', near: 'jamila' } },
  keyTerms: [
    {
      term: 'খাওয়ার অসুখ',
      en: 'Eating disorder',
      meaning:
        'খাবার আর শরীর নিয়ে কষ্ট এত বড় হয়ে যায় যে মন, শরীর আর রোজকার জীবন ভোগে। শখ বা জেদ নয়। যেকোনো গড়নের মানুষের হতে পারে, আর চিকিৎসা আছে।',
      evidence: ['nimh-eating', 'nhs-eating'],
    },
    {
      term: 'পরিবারভিত্তিক চিকিৎসা',
      en: 'Family-based treatment',
      meaning: 'কিশোর-কিশোরীর চিকিৎসার একটা পথ, যেখানে মা-বাবাকে দোষ না দিয়ে সঙ্গে নেওয়া হয়।',
      evidence: ['nimh-eating'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'জারা মাথা নিচু করে বসে আছে। কোন কথাটা সাহায্য করে?',
      options: ['“তোকে এখন ভালো দেখাচ্ছে।”', '“তোকে মনমরা লাগছে। আমার চিন্তা হচ্ছে।”', '“তোর বোনকে দেখে শেখ।”'],
      answer: 1,
      explain: 'চেহারা বা খাবার নয়, মনের কথা দিয়ে শুরু করলে কথা বলা সহজ হয়।',
      scene: 'fb-outside',
      evidence: ['nhs-eating-parents'],
    },
    {
      id: 'q2',
      question: 'কার খাওয়ার কষ্ট হতে পারে?',
      options: ['শুধু শহরের মেয়েদের', 'যেকোনো গড়নের ছেলে বা মেয়ের', 'যাদের মনের জোর কম'],
      answer: 1,
      explain: 'দেখে বোঝা যায় না। এটা ইচ্ছা করে নেওয়া কিছু নয়।',
      scene: 'fb-thoughts',
      evidence: ['nimh-eating', 'nhs-eating'],
    },
  ],
  today: 2,
  summary: [
    { text: 'শরীর নিয়ে একটা কথাও ভার হয়ে জমে।', still: 'fb-onset-6' },
    { text: 'শখ বা জেদ নয়। চিকিৎসা আছে।', still: 'fb-belief-4' },
    { text: 'চেহারা নয়, মনের কথা জিজ্ঞেস করুন।', still: 'fb-stones-2' },
    { text: 'আগে শরীর দেখান, সঙ্গে মনের ডাক্তার।', still: 'fb-doctor-3' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'ওজন, মাপ, খাবারের পরিমাণ, খাবারের নিয়ম বা ব্যায়ামের কোনো সংখ্যা বা পরামর্শ কোথাও নেই। ভুল উদাহরণ হিসেবেও নেই।',
    'কম বা বেশি খাওয়ার কোনো উপায় দেখানো বা বলা হয়নি। আয়না, আগে-পরের শরীর বা শরীরের গড়ন বদলানোর ছবি নেই।',
    'আত্মীয়ের কটু কথাগুলো শুধু প্রথম দৃশ্যে শোনা যায়। পরে সেগুলোর উত্তর দেওয়া হয়, আর যাঁরা বলেছেন তাঁরাও কথা বদলান।',
    'দর্শকের অসুখ আছে কি না, তা কোথাও বলা হয়নি। শীত লাগা, মাথা ঘোরা ও মাসিক বন্ধের অন্য কারণ আগে ডাক্তারকে দেখতে বলা হয়েছে।',
    'যাঁর এই কষ্ট এখন চলছে, তাঁর জন্য প্রথম দৃশ্যটা কঠিন হতে পারে। শুরুর নোটে তা বলা আছে, আর যেকোনো সময় থামা যায়।',
    'সেবার জায়গা বদলাতে পারে। প্রকাশের আগে আবার মিলিয়ে নিতে হবে।',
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
    { version: '0.1.0', date: '2026-12-23', note: 'জারার গল্পের প্রথম খসড়া। চালিয়ে দেখা হয়নি। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' },
    { version: '0.2.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: fb-belief-4b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
  ],
};
