// Authoring source: the room with half its things gone. The pictures carry the story and the voice explains.
// Script outline: research topic T50. People and lines are composed examples, and the app says so.
// It never says why they parted, whose fault it was, that they should go back or that leaving was right.
// The wall keeps pale squares and the eye keeps drawing what stood there. At the tubewell the talk stops.
// A child thinks it was her doing. The father says "fine". An aunt brings food and asks nothing. Three empty places get something new.
import { calm, inner, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const heavy = { heartRate: 78, breathRate: 14, breathDepth: 0.35, tension: 0.25 };
const uneasy = { heartRate: 92, breathRate: 17, breathDepth: 0.4, tension: 0.35 };
const alone = { away: ['aunt', 'girl', 'she', 'one', 'two'] },
  withGirl = { away: ['aunt', 'she', 'one', 'two'] },
  withAunt = { away: ['girl', 'she', 'one', 'two'] },
  home = { away: ['she', 'one', 'two'] },
  yard = { away: ['hero', 'aunt', 'girl'] };
const adult = { age: 'adult', stage: alone };
const mousumi = { voice: 'other', who: 'hero' },
  titli = { voice: 'other', who: 'girl' },
  neighbour = { voice: 'other', who: 'one' },
  aunt = { voice: 'companion', who: 'aunt' },
  jahid = { voice: 'other', who: 'near' },
  seller = { voice: 'companion', who: 'seller' },
  doctor = { voice: 'other', who: 'doctor' };

export default {
  schemaVersion: '1.1.0',
  id: 'after-divorce',
  version: '0.2.0',
  title: 'তালাক বা আলাদা হওয়ার পর',
  subtitle: 'মৌসুমীর অর্ধেক খালি ঘর',
  audience: 'যাঁর সংসার ভেঙেছে, তাঁর সন্তান, পরিবার আর পাড়ার মানুষ',
  ages: ['teen', 'adult'],
  sensitive: true,
  contentNote: 'এখানে তালাকের পরের একা লাগা আর লোকের কথা আছে। ঝগড়া বা মারধর দেখানো নেই। মৌসুমী, তিতলি ও জাহিদ বানানো চরিত্র।',
  objectives: [
    'সংসার ভাঙার পর শরীর ও মনে কী হয়',
    'সন্তান ভেতরে কী ভাবে, আর তাকে কী বলতে হয়',
    'পাশের মানুষ কী বলবেন, কী বলবেন না, আর কখন সাহায্য লাগে',
  ],
  disclaimer:
    'সরল করা ব্যাখ্যার দৃশ্য। এটি রোগ নির্ণয়, চিকিৎসা বা আইনি পরামর্শের বিকল্প নয়। আলাদা হওয়া বা না হওয়া, কোনোটাই এই গল্প ঠিক করে দেয় না।',
  scenes: [
    {
      id: 'tl-half',
      title: 'অর্ধেক ঘর',
      beat: 'onset',
      lens: 'inside',
      setting: 'urban',
      state: start('adha', 'wide', { ...alone, poses: { hero: 'gaze' } }, { physiology: calm }),
      segments: [
        { text: 'এগারো দিন হলো কাগজে সই হয়ে গেছে।', ev: [], cue: { ease: 5 } },
        { text: 'দেয়ালে ফিকে চারকোনা দাগ। ওখানে একটা ছবি ছিল।', ev: [], cue: { view: 'square', ease: 5, stage: { stretch: 0.6 } } },
        {
          text: 'আলমারি নেই। একটা বালিশ নেই। চোখ তবু সেগুলোই দেখে।',
          ev: [],
          cue: { view: 'room', ease: 6, stage: { stretch: 1, mood: 0.15, poses: { hero: 'around' } } },
        },
        {
          text: 'কেন আলাদা হলো, দোষ কার, এ গল্প তা বিচার করে না।',
          ev: [],
          cue: { view: 'face', ease: 6, stage: { poses: { hero: 'absent' }, stretch: 0.8 } },
        },
      ],
    },
    {
      id: 'tl-body',
      title: 'শরীরও টের পায়',
      beat: 'body',
      lens: 'inside',
      setting: 'urban',
      state: start('adha', 'chest', { ...alone, poses: { hero: 'hold' }, stretch: 0.7, mood: 0.25 }, { physiology: uneasy }),
      segments: [
        { text: 'সংসার ভাঙলে শরীর আর মন দুটোই জোরে সাড়া দেয়। এটা দুর্বলতা নয়।', ev: ['healthdirect-divorce'] },
        {
          text: 'রাতে মাথা পাহারায় থাকে। চোখ বন্ধ, ঘুম নেই।',
          ev: [...sourcesOf('wide-awake'), 'healthdirect-divorce'],
          cue: moment('wide-awake', { ...adult }),
        },
        {
          text: 'পেট মোচড় দেয়। ভাত নামতে চায় না।',
          ev: [...sourcesOf('belly-knot'), 'apa-stress'],
          cue: moment('belly-knot', { ...adult }),
        },
        {
          text: 'দিনে শরীর ভারী। একটা থালা ধোয়াও বড় কাজ লাগে।',
          ev: sourcesOf('low-energy'),
          cue: leave('wide', { ...alone, poses: { hero: 'low' } }, { body: 'low' }),
        },
        { text: 'তবে বুকে তীব্র চাপ বা ব্যথা হলে মনের কষ্ট ধরে নেবেন না।', ev: ['nhs-chest-pain'], cue: moment('heart-race', { ...adult }) },
        { id: 'tl-body-5b', text: 'আগে হাসপাতাল।', ev: ['nhs-chest-pain'], cue: leave('face', { ...alone, poses: { hero: 'notice' } }) },
      ],
    },
    {
      id: 'tl-thoughts',
      title: 'মাথার ভেতরের কথা',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'urban',
      state: start('adha', 'wide', { ...alone, poses: { hero: 'blank' }, stretch: 0.9, mood: 0.35 }, { physiology: uneasy }),
      segments: [
        { text: 'আমিই কি হারলাম?', ev: [], ...inner, cue: { stage: { thoughts: ['আমিই কি হারলাম?'] } } },
        {
          text: 'লোকে কী বলবে? মেয়েটার কী হবে?',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { poses: { hero: 'press' }, thoughts: ['লোকে কী বলবে?', 'মেয়েটার কী হবে?'] } },
        },
        { text: 'কখনো একটু হালকাও লাগে।', ev: [], cue: { view: 'chest', stage: { thoughts: [], mood: 0.1, poses: { hero: 'loosen' } } } },
        {
          id: 'tl-thoughts-3b',
          text: 'তারপর সেই হালকা লাগার জন্যই লজ্জা।',
          ev: [],
          cue: { view: 'face', ease: 5, stage: { mood: 0.35, poses: { hero: 'ashamed' } } },
        },
        {
          text: 'মানুষ বেঁচে থাকলেও শোক হয়। দুঃখ, রাগ, অপরাধবোধ, অসাড়তা একসঙ্গে আসতে পারে। কোনো ঠিক নিয়ম নেই।',
          ev: ['nhs-grief'],
          cue: { view: 'room', ease: 7, stage: { poses: { hero: 'absent' } } },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনার সঙ্গে কোনটা মেলে?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'রাতে ঘুম আসে না',
            cue: { view: 'bed', stage: { poses: { hero: 'awake' } } },
            reply: 'শুরুতে অনেকেরই হয়। দুই মাস পেরিয়েও এমন চললে আর অপেক্ষা না করে ডাক্তারকে বলুন।',
            evidence: ['healthdirect-divorce', 'sbarra-2015'],
          },
          {
            text: 'মনে হয় আমি হেরে গেছি',
            cue: { view: 'face', stage: { poses: { hero: 'hold' } } },
            reply: 'সম্পর্ক শেষ হওয়া আর মানুষ হিসেবে শেষ হওয়া এক কথা নয়। কষ্টটা চেপে না রেখে একজনকে বলুন।',
            evidence: ['healthdirect-divorce'],
          },
          {
            text: 'আমার বাবা মা আলাদা থাকেন',
            cue: { view: 'square', stage: { stretch: 0.4 } },
            reply: 'তোমার কোনো দোষ নেই। এটা বড়দের ব্যাপার, বড়দের সিদ্ধান্ত।',
            evidence: ['better-health-children', 'healthdirect-divorce'],
          },
          {
            text: 'আমার কাছের কারও এমন',
            cue: { view: 'wide', stage: { mood: 0.1, stretch: 0.4, poses: { hero: 'gaze' } } },
            reply: 'কারণ না জানলেও পাশে থাকা যায়। কীভাবে, সামনে দেখুন।',
            evidence: ['nhs-helping-others'],
          },
        ],
      },
    },
    {
      id: 'tl-tap',
      title: 'কলপাড়ে হঠাৎ চুপ',
      beat: 'belief',
      lens: 'outside',
      setting: 'urban',
      state: start('adha', 'tap', { ...yard, poses: { she: 'standing', one: 'wonder', two: 'standing' } }, { physiology: heavy }),
      segments: [
        { text: 'কলপাড়ে দুজন কথা বলছিল। মৌসুমী আসতেই চুপ।', ev: [], cue: { ease: 5 } },
        { text: 'কী এমন হলো যে সংসারটা টিকল না?', ev: [], ...neighbour, cue: { view: 'them' } },
        {
          text: 'মৌসুমীর কানে প্রশ্নটা রায়ের মতো শোনায়।',
          ev: [],
          cue: { view: 'her', ease: 5, stage: { poses: { she: 'lost' }, mood: 0.2 } },
        },
        {
          text: 'যে জিজ্ঞেস করল, সে আসলে জানে না কী বলতে হয়। চুপটা ঢাকতেই প্রশ্ন।',
          ev: [],
          cue: { view: 'them', ease: 6, stage: { poses: { one: 'standing' }, mood: 0 } },
        },
        {
          text: 'ঢাকার ১৫৬ জন একা মায়ের এক গবেষণায় প্রায় অর্ধেকের বিষণ্নতা বা দুশ্চিন্তার রোগ পাওয়া গেছে।',
          ev: ['nahar-2020'],
          cue: { view: 'tap', ease: 6, stage: { poses: { she: 'standing' } } },
        },
        {
          text: 'ভারটা এমনিতেই বড়। পাড়ার কথা সেটা বাড়াতেও পারে, কমাতেও পারে।',
          ev: ['daily-star-single-mothers'],
          cue: { view: 'her', ease: 6 },
        },
      ],
    },
    {
      id: 'tl-child',
      title: 'তিতলি যা কাউকে বলেনি',
      beat: 'clear-thinking',
      lens: 'outside',
      setting: 'urban',
      state: start(
        'adha',
        'girl',
        { ...withGirl, poses: { hero: 'tired', girl: 'ground' }, stretch: 0.5, mood: 0.1 },
        { physiology: heavy },
      ),
      segments: [
        { text: 'তিতলির বয়স আট। একটা কথা সে এগারো দিন ধরে লুকিয়ে রেখেছে।', ev: [], cue: { ease: 5 } },
        {
          text: 'মা, আমি দুষ্টুমি করেছি বলে বাবা চলে গেছে?',
          ev: [],
          ...titli,
          cue: { view: 'two', stage: { poses: { girl: 'toLeft', hero: 'tired' } } },
        },
        {
          text: 'না। এটা বড়দের ব্যাপার, তোমার কোনো দোষ নেই। আমরা দুজনেই তোমাকে ভালোবাসি।',
          ev: ['healthdirect-divorce', 'better-health-children'],
          ...mousumi,
          cue: { view: 'two', ease: 5, stage: { poses: { girl: 'toLeft', hero: 'offerRight' }, mood: 0, stretch: 0.2 } },
        },
        {
          text: 'একবার বললে শিশু ভরসা পায় না। কথাটা বারবার বলতে হয়।',
          ev: ['better-health-children'],
          cue: { view: 'girl', stage: { poses: { girl: 'toLeft', hero: 'toRight' } } },
        },
        {
          text: 'বড়রা কষ্ট মুখে বলে। ছোটদের কষ্ট বেরোয় দুঃস্বপ্ন, মাথাব্যথা, জেদ বা বিছানা ভেজানোয়।',
          ev: ['better-health-children', 'nhs-child-anxiety'],
          cue: { view: 'two', ease: 6 },
        },
        {
          text: 'তাকে দিয়ে অন্য বাড়ির খোঁজ নেবেন না। বড়দের রাগের মাঝেও টানবেন না।',
          ev: ['better-health-children'],
          cue: { view: 'girl', ease: 5 },
        },
      ],
    },
    {
      id: 'tl-man',
      title: '“ভালো আছি”',
      beat: 'aftermath',
      lens: 'outside',
      setting: 'urban',
      state: start('tong', 'wide', { poses: { hero: 'toLeft', near: 'tired', seller: 'pour' } }, { physiology: calm }),
      segments: [
        { text: 'জাহিদ এখন ভাড়া ঘরে একা থাকে। সন্ধ্যায় চায়ের দোকানে বসে।', ev: [], cue: { ease: 5 } },
        {
          text: 'ভালো আছি। কাজের চাপ একটু।',
          ev: [],
          ...jahid,
          cue: { view: 'from', stage: { poses: { near: 'toRight', hero: 'toLeft' } } },
        },
        {
          text: '৪৭ জন পুরুষের এক গবেষণায় কষ্ট লুকানোর কথা এসেছে। ভয়, লোকে কী ভাববে।',
          ev: ['oliffe-2022'],
          cue: { view: 'pair', ease: 6, stage: { poses: { near: 'absent' } } },
        },
        {
          text: 'তবু সেই ৪৭ জনের ৩৯ জন বন্ধুকে বলেছিলেন।',
          ev: ['oliffe-2022'],
          cue: { view: 'wide', stage: { poses: { near: 'tired', hero: 'toLeft' } } },
        },
        { text: 'ভালো না থাকলেও বলা যায়, বাবা। চা নিয়ে বসো।', ev: [], ...seller, cue: { view: 'tea' } },
        {
          text: 'ফোনে মেয়ে। জাহিদ “মা কী করে?” জিজ্ঞেস করতে গিয়েও থামে।',
          ev: ['better-health-children'],
          cue: { view: 'from', stage: { poses: { near: 'call' } } },
        },
        { text: 'আজ স্কুলে কী আঁকলে, মা?', ev: [], ...jahid, cue: { view: 'from', ease: 6, stage: { poses: { near: 'call' } } } },
      ],
    },
    {
      id: 'tl-aunt',
      title: 'একসঙ্গে খাই?',
      beat: 'companion',
      lens: 'inside',
      setting: 'urban',
      state: start(
        'adha',
        'pair',
        { ...withAunt, poses: { hero: 'tired', aunt: 'sit' }, stretch: 0.6, mood: 0.15, glow: ['meal'] },
        { physiology: heavy },
      ),
      segments: [
        { text: 'পাশের বাড়ির খালা টিফিন বাটি নিয়ে আসেন। কিছু জিজ্ঞেস করেন না।', ev: [], cue: { ease: 5 } },
        {
          text: 'একা খেতে ভালো লাগে না। একসঙ্গে খাই?',
          ev: [],
          ...aunt,
          cue: { view: 'aunt', stage: { poses: { hero: 'toLeft', aunt: 'toRight' }, glow: [] } },
        },
        {
          text: 'সবাই জানতে চায়, দোষটা কার।',
          ev: [],
          ...mousumi,
          cue: { view: 'face', stage: { poses: { hero: 'tellLeft', aunt: 'toRight' } } },
        },
        {
          text: 'আমি জানতে আসিনি। খেতে এসেছি।',
          ev: [],
          ...aunt,
          cue: { view: 'aunt', ease: 5, stage: { poses: { hero: 'toLeft', aunt: 'offerRight' }, mood: 0, stretch: 0.3 } },
        },
        { text: 'মন দিয়ে শোনা, একটা ছোট কাজে হাত লাগানো। এটুকুই অনেক।', ev: ['nhs-helping-others'], cue: { view: 'pair', ease: 6 } },
      ],
      interaction: {
        type: 'say',
        prompt: 'পরিচিত একজনের সংসার ভেঙেছে। কী বলবেন?',
        options: [
          {
            text: 'কাল বাচ্চাটাকে স্কুলে আমি দিয়ে আসি?',
            fits: true,
            cue: { view: 'pair', stage: { stretch: 0, mood: 0, poses: { hero: 'toLeft', aunt: 'offerRight' } } },
            reply: 'ছোট, সত্যিকারের কাজ। “কিছু লাগলে বোলো” কথাটার চেয়ে এটা নেওয়া সহজ।',
            evidence: ['nhs-helping-others'],
          },
          {
            text: 'বাচ্চার মুখ চেয়ে ফিরে যাও।',
            fits: false,
            cue: { view: 'face', stage: { stretch: 0.8, mood: 0.3, poses: { hero: 'tired', aunt: 'sit' } } },
            reply: 'কী করবেন, সেটা তাঁর সিদ্ধান্ত। সব কথা আপনি জানেন না। চাপ না দিয়ে শুনুন।',
            evidence: ['nhs-helping-others'],
          },
          {
            text: 'একদম ঠিক করেছ। ও মানুষটাই খারাপ।',
            fits: false,
            cue: { view: 'pair', stage: { stretch: 0.6, mood: 0.2, poses: { hero: 'absent', aunt: 'toRight' } } },
            reply: 'রায় দিলে মানুষ মন খুলতে পারেন না। আর সন্তান শুনলে দুজনকেই ভালোবাসা তার জন্য কঠিন হয়।',
            evidence: ['healthdirect-divorce', 'nhs-helping-others'],
          },
          {
            text: 'কিছু বলতে হবে না। আমি একটু বসি।',
            fits: true,
            cue: { view: 'aunt', stage: { stretch: 0.1, mood: 0, poses: { hero: 'toLeft', aunt: 'sit' } } },
            reply: 'সব চুপ থাকা এক রকম নয়। কলপাড়ের চুপ দূরে ঠেলে, এই চুপ কাছে রাখে।',
            evidence: ['nhs-helping-others'],
          },
        ],
      },
    },
    {
      id: 'tl-places',
      title: 'তিনটা খালি জায়গা',
      beat: 'steps',
      lens: 'inside',
      setting: 'urban',
      state: start('adha', 'touch', { ...alone, poses: { hero: 'gaze' }, stretch: 0.9, mood: 0.2 }, { physiology: heavy }),
      segments: [
        { text: 'খালি জায়গা এক দিনে ভরে না। সময় লাগে।', ev: ['healthdirect-divorce'], cue: { ease: 5 } },
        {
          text: 'সবকিছু হাতে নেই। একটা জায়গা আছে, একটা জিনিস আছে। সেখান থেকে শুরু।',
          ev: ['healthdirect-divorce'],
          cue: { view: 'touch', stage: { poses: { hero: 'around' } } },
        },
      ],
      interaction: {
        type: 'touch',
        prompt: 'দেয়ালের দাগ, তাক আর জানালা স্পর্শ করে দেখুন।',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        done: 'ঘরটা আগের মতো হয়নি। মৌসুমীর মতো হচ্ছে।',
        cue: { view: 'touch', stage: { ...alone, poses: { hero: 'around' }, glow: [] } },
        from: { stretch: 1, mood: 0.25, pale: 0 },
        spots: [
          {
            mark: 'square',
            name: 'মেয়ের আঁকা ছবি টাঙান',
            reply: 'দুইটা বাড়ি, একটা সূর্য। দুই বাড়িতেই রোজকার নিয়ম আর ভালোবাসা থাকলে শিশু ভরসা পায়।',
            evidence: ['better-health-children', 'healthdirect-divorce'],
            cue: { view: 'square', stage: { glow: ['dawn'] } },
          },
          {
            mark: 'rack',
            name: 'নিজের সেলাইয়ের বাক্স রাখুন',
            reply: 'নিজের একটা কাজ, রোজ একটু। মন খারাপ থাকলে সহজ কাজ দিয়ে শুরু করা ভালো।',
            evidence: ['nhs-low-mood'],
            cue: { view: 'touch', stage: { glow: ['dawn'] } },
          },
          {
            mark: 'sill',
            name: 'একটা চারা রাখুন, একজনকে ডাকুন',
            reply: 'একটা সম্পর্ক শেষ হলেও বাকি মানুষগুলো আছে। আজ একজনকে ফোন করুন।',
            evidence: ['healthdirect-divorce', 'nhs-loneliness'],
            cue: { view: 'sill', stage: { glow: ['dawn'] } },
          },
        ],
      },
    },
    {
      id: 'tl-help',
      title: 'কখন একা সামলানো নয়',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'toRight', doctor: 'listen' } }),
      segments: [
        {
          text: 'বেশির ভাগ মানুষ ধীরে সামলে ওঠেন। একশো জনে ১০ থেকে ১৫ জনের কষ্ট অনেক বেশি হয়।',
          ev: ['sbarra-2015'],
          ...doctor,
          cue: { view: 'doctor' },
        },
        {
          text: 'দুই সপ্তাহ ধরে রোজ মন খারাপ, বা রোজকার কাজ আটকে গেলে দেখান। যত আগে, তত ভালো।',
          ev: ['nhs-low-mood', 'healthdirect-divorce', 'who-depression'],
          ...doctor,
          cue: { view: 'talk', stage: { poses: { hero: 'toLeft' } } },
        },
        { text: 'কোথায় যাবেন বুঝতে না পারলে স্বাস্থ্য বাতায়ন, ১৬২৬৩।', ev: ['bd-16263'], cue: { view: 'pair' } },
        {
          text: 'দেনমোহর, ভরণপোষণ বা সন্তানের কাগজ নিয়ে প্রশ্ন? সরকারি আইনি সহায়তা, ১৬৬৯৯। ফোনে টাকা লাগে না।',
          ev: ['bd-16699', 'bd-legal-aid-2000'],
          cue: { view: 'talk' },
        },
        { text: 'ঘরে মারধর বা ভয় থাকলে, আগে বা এখন, ১০৯।', ev: ['bd-109'], cue: { view: 'pair' } },
        {
          text: 'কেউ এখনই বিপদে থাকলে, বা বুকে তীব্র চাপ হলে, দরকারে ৯৯৯।',
          ev: ['nhs-chest-pain', 'bd-999'],
          cue: { view: 'door', overlay: 'emergency', stage: { glow: ['door'] } },
        },
        {
          text: 'কথা বলার মানুষ না পেলে কান পেতে রই, বেলা ৩টা থেকে রাত ৩টা। ০৯৬১২-১১৯৯১১।',
          ev: ['kaan-pete-roi'],
          cue: { view: 'pair', stage: { glow: [] } },
        },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'talk', overlay: 'alone' },
        },
      ],
    },
    {
      id: 'tl-again',
      title: 'চার মাস পর, কলপাড়',
      beat: 'aftermath',
      lens: 'outside',
      setting: 'urban',
      state: start('adha', 'tap', { ...yard, poses: { she: 'free', one: 'standing', two: 'standing' } }, { physiology: calm }),
      segments: [
        { text: 'চার মাস পর। কলপাড়ে আজ কেউ চুপ করে যায় না।', ev: [], cue: { ease: 5 } },
        { text: 'পানি তোলা হলে চা খেয়ে যেয়ো।', ev: [], ...neighbour, cue: { view: 'them', ease: 5 } },
        { text: 'কারণটা কেউ আর জানতে চায় না। চা কিন্তু রোজ সাধে।', ev: [], cue: { view: 'her', ease: 5, stage: { poses: { she: 'free' } } } },
      ],
    },
    {
      id: 'tl-morning',
      title: 'সকালের আলো',
      beat: 'hope',
      lens: 'inside',
      setting: 'urban',
      state: start('adha', 'wide', { ...alone, stretch: 0.15, poses: { hero: 'gaze' }, glow: ['dawn'] }, { physiology: calm }),
      segments: [
        { text: 'দেয়ালের দাগ এখনো আছে। তাকালে লাগে। তবে রোজ নয়।', ev: [], cue: { view: 'room', ease: 6 } },
        {
          text: 'তিতলি শনিবার বাবার কাছে যায়। ফিরে এসে দুই বাড়ির গল্পই করে।',
          ev: [],
          cue: { view: 'two', ease: 6, stage: { ...withGirl, stretch: 0, poses: { hero: 'toRight', girl: 'toLeft' }, glow: ['dawn'] } },
        },
        {
          text: 'জানালায় নতুন একটা চারা। সকালের আলোটা এখন মৌসুমীর।',
          ev: [],
          cue: { view: 'sill', ease: 9, stage: { ...withGirl, glow: ['dawn'], poses: { hero: 'gaze', girl: 'toLeft' } } },
        },
      ],
    },
  ],
  casting: { chamber: { hero: 'salma', near: 'khala' }, tong: { hero: 'sohel', near: 'arif', beside: null } },
  keyTerms: [
    {
      term: 'বিচ্ছেদের শোক',
      en: 'Grief after separation',
      meaning: 'মানুষটা বেঁচে আছেন, তবু সম্পর্ক, অভ্যাস আর ভবিষ্যতের ছবি হারায়। সেই হারানোরও শোক হয়।',
      evidence: ['nhs-grief'],
    },
    {
      term: 'সামলে ওঠা',
      en: 'Resilience',
      meaning: 'ধাক্কা খেয়েও ধীরে নিজের মতো চলতে পারা। বেশির ভাগ মানুষ পারেন, আর কারও কারও সাহায্য লাগে।',
      evidence: ['sbarra-2015'],
    },
    {
      term: 'আইনি সহায়তা',
      en: 'Legal aid',
      meaning: 'দেনমোহর, ভরণপোষণ বা সন্তানের বিষয়ে সরকারি পরামর্শের ফোন, ১৬৬৯৯।',
      evidence: ['bd-16699', 'bd-legal-aid-2000'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'তিতলি ভাবে, তার দোষে বাবা চলে গেছে। কী করবেন?',
      options: ['কথা ঘুরিয়ে দেবেন', 'বারবার বলবেন, তোমার দোষ নেই', 'কার দোষ, খুলে বলবেন'],
      answer: 1,
      explain: 'শিশু সহজেই নিজেকে দায়ী ভাবে। একবার নয়, বারবার বলতে হয়।',
      scene: 'tl-child',
      evidence: ['better-health-children'],
    },
    {
      id: 'q2',
      question: 'প্রতিবেশীর তালাক হয়েছে। প্রথমে কী করবেন?',
      options: ['কারণ জানতে চাইবেন', 'ফিরে যেতে বলবেন', 'একসঙ্গে খেতে বসবেন'],
      answer: 2,
      explain: 'কারণ না জেনেও পাশে থাকা যায়।',
      scene: 'tl-aunt',
      evidence: ['nhs-helping-others'],
    },
  ],
  today: 1,
  summary: [
    { text: 'সংসার ভাঙলেও শোক হয়। শরীরও সাড়া দেয়।', still: 'tl-half-3' },
    { text: 'সন্তানকে বারবার বলুন: তোমার দোষ নেই।', still: 'tl-child-3' },
    { text: 'কারণ জিজ্ঞেস নয়। পাশে বসুন।', still: 'tl-aunt-4' },
    { text: 'দুই সপ্তাহের বেশি মন খারাপ থাকলে ডাক্তার।', still: 'tl-help-2' },
  ],
  safetyNotes: [
    'কেন আলাদা হলো বা দোষ কার, কোথাও বলা হয় না।',
    'কাউকে ফিরে যেতে বা সংসার ছাড়তে বলা হয় না। সিদ্ধান্ত যাঁর, তাঁর।',
    'ঘরে নির্যাতন থাকলে ১০৯ আর জরুরি হলে ৯৯৯ বলা আছে। নির্যাতনের কথা আলাদা গল্পে আছে।',
    'সন্তানকে দিয়ে অন্য বাড়ির খোঁজ না নেওয়ার কথা আছে।',
    'আইনের ব্যাখ্যা দেওয়া হয়নি, শুধু সরকারি আইনি সহায়তার নম্বর আছে।',
    'যার বাঁচতে ইচ্ছে করে না, তার জন্য সাহায্যের পাতা এক চাপে খোলে। কোনো উপায়ের কথা নেই।',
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
      note: 'মৌসুমী, তিতলি ও জাহিদের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি, দৃশ্যগুলো এখনো চালিয়ে দেখা হয়নি।',
    },
    {
      version: '0.2.0',
      date: '2026-12-24',
      note: 'দুর্বল দৃশ্য পালিশ: ভারী শরীর বাইরে থেকে, হালকা লাগা আর লজ্জা আলাদা, বুকে ব্যথায় আগে হাসপাতাল নিজের ছবিতে। কথা একই। বিশেষজ্ঞ দেখেননি।',
    },
  ],
};
