// Authoring source: a wooden fair wheel with four tiny rooms, at two in the night. For adults only (18+).
// Script outline: research topic T18. The voices are composed examples, and the app says so.
// Health education in plain words: no person, no body and no screen is shown, and nothing is described. The heavier the shame, the faster the wheel.
// The place needs a main person, so one is cast and every scene sends him away.
import { leave, moment } from './body.mjs';
import { calm, inner, rising, start } from './shared.mjs';

const low = { heartRate: 76, breathRate: 14, breathDepth: 0.36, tension: 0.2 };
const adnan = { voice: 'companion', who: 'hero' };
const his = { ...inner, who: 'hero' };
const tanim = { voice: 'companion', who: 'friend' };
const mate = { voice: 'companion', who: 'mate' };
const doctor = { voice: 'other', who: 'doctor' };
const empty = { away: ['hero'] };

export default {
  schemaVersion: '1.1.0',
  id: 'shame-cycle',
  version: '0.2.0',
  title: 'পর্নোগ্রাফি নিয়ে লজ্জা ও চক্র (১৮+)',
  subtitle: 'চার ঘরের চাকা',
  audience: 'প্রাপ্তবয়স্ক মানুষ, যাঁরা একটা অভ্যাস নিয়ে একা একা লজ্জায় আছেন',
  ages: ['adult', 'older'],
  adultOnly: true,
  sensitive: true,
  contentNote: 'শুধু প্রাপ্তবয়স্কদের জন্য। এখানে পর্নোগ্রাফি, লজ্জা, আর ছবি দিয়ে ভয় দেখানোর কথা আছে। কোনো মানুষ বা পর্দার ছবি নেই, শুধু একটা কাঠের চাকা আর কণ্ঠ। কেউ পাশে থাকলে পরে শুনুন। আদনান বানানো চরিত্র।',
  objectives: ['লজ্জা কীভাবে চাকাটা আবার ঘোরায়', 'দেখা আর নিয়ন্ত্রণ হারানো এক কথা নয় কেন', 'কোথা থেকে শুরু করবেন, কখন সাহায্য নেবেন'],
  disclaimer: 'সাধারণ স্বাস্থ্যশিক্ষা। এটি রোগ নির্ণয়, চিকিৎসা বা আইনি পরামর্শ নয়।',
  scenes: [
    {
      id: 'sc-onset', title: 'রাত দুটো', beat: 'onset', lens: 'inside', setting: 'urban',
      state: start('chokro', 'wide', { ...empty, stretch: 0.3 }, { physiology: low }),
      segments: [
        { text: 'রাত দুটো। মেসে সবাই ঘুমে। আমি না।', ev: [], ...adnan, cue: { ease: 5 } },
        { text: 'প্রথম ঘর। একা লাগা।', ev: [], ...adnan, cue: { view: 'low', stage: { glow: ['alone'], mood: 0.2 } } },
        { text: 'দ্বিতীয় ঘর। হাতে ফোন।', ev: [], ...adnan, cue: { stage: { glow: ['watch'] } } },
        { text: 'তৃতীয় ঘর। কয়েক মিনিট, মাথাটা হালকা।', ev: ['nm-pornography-2026'], ...adnan, cue: { view: 'cabin', stage: { glow: ['ease'], mood: 0 } } },
        { text: 'তারপর চতুর্থ ঘর।', ev: ['nm-pornography-2026'], ...adnan, cue: { view: 'low', stage: { glow: ['shame'], stretch: 0.7, mood: 0.35 } } },
        { text: 'আবার? আমি খারাপ মানুষ।', ev: [], ...his, cue: { view: 'cabin', stage: { thoughts: ['আমি খারাপ মানুষ'] } } },
        { text: 'লজ্জায় আরও একা। চাকা আবার ঘোরে।', ev: ['nm-pornography-2026'], ...adnan, cue: { view: 'wheel', stage: { glow: [], thoughts: [], stretch: 0.9 } } },
      ],
      note: 'চাকা আর তার চারটা ঘর একটা উপমা। ভেতরে কেমন লাগে, তার ছবি।',
    },
    {
      id: 'sc-body', title: 'সকালের ভার', beat: 'body', lens: 'inside', setting: 'urban',
      state: start('chokro', 'wheel', { ...empty, stretch: 0.7, mood: 0.3 }, { physiology: low }),
      segments: [
        { text: 'সকালে শরীর ভারী। চোখ জ্বলে। ক্লাসে মন নেই।', ev: [], ...adnan },
        { text: 'কেউ জিজ্ঞেস করলে বলি, রাতে পড়েছি।', ev: [], ...adnan, cue: { stage: { glow: ['shame'] } } },
        { text: 'মনে হয়, পৃথিবীতে শুধু আমিই এমন।', ev: [], ...his, cue: { view: 'cabin', stage: { thoughts: ['শুধু আমিই এমন'] } } },
        { text: 'তা নয়। দেশের এক অনলাইন জরিপে চারজন শিক্ষার্থীর প্রায় তিনজন বলেছেন, তাঁরা দেখেছেন।', ev: ['bd-students-porn-2022'], cue: { view: 'window', stage: { glow: [], thoughts: [], mood: 0.1, stretch: 0.5 } } },
        { text: 'দেখা মানেই রোগ নয়। কষ্ট হলে সেটা নিয়ে কথা বলা যায়।', ev: ['gola-2020', 'cardoso-2023'], cue: { view: 'wide' } },
      ],
      interaction: {
        type: 'recognise', prompt: 'কোন ঘরটা আপনার চেনা?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'একা লাগলেই হাত যায়', cue: { view: 'low', stage: { glow: ['alone'], mood: 0.2 } }, reply: 'মন তখন স্বস্তি খোঁজে। আগে একা লাগাটাকে চিনুন।', evidence: ['nm-pornography-2026', 'cardoso-2023'] },
          { text: 'পরে নিজেকে ঘেন্না লাগে', cue: { view: 'low', stage: { glow: ['shame'], mood: 0.3 } }, reply: 'ঘেন্না থামায় না, উল্টো মন আরও খারাপ করে। আপনি অভ্যাসটার চেয়ে বড়।', evidence: ['nm-pornography-2026'] },
          { text: 'থামতে চাই, পারি না', cue: { view: 'wheel', stage: { glow: [], stretch: 0.8, mood: 0.2 } }, reply: 'বারবার চেষ্টা করেও না পারলে সাহায্য নেওয়ার সময়। সাহায্য আছে।', evidence: ['nm-pornography-2026', 'gola-2020'] },
          { text: 'কোনোটা না', cue: { view: 'wide', stage: { glow: [], stretch: 0.3, mood: 0 } }, reply: 'ভালো। কেউ বলতে এলে হাসবেন না। শুধু শুনুন।', evidence: ['nhs-helping-others'] },
        ],
      },
    },
    {
      id: 'sc-brain', title: 'টানটা কোথা থেকে', beat: 'urge', lens: 'inside', setting: 'urban',
      state: start('chokro', 'low', { ...empty, stretch: 0.6, mood: 0.2, glow: ['alone'] }, { physiology: low }),
      segments: [
        { text: 'কেন এমন হয়? চলুন, ভেতরে দেখি।', ev: ['ninds-brain'], cue: moment('a-thought', { labels: [] }) },
        { text: 'একা, চাপে বা একঘেয়ে লাগলে মন চেনা একটা স্বস্তি খোঁজে।', ev: ['nm-pornography-2026'], cue: moment('a-thought') },
        { text: 'রাত, বিছানা, ফোন। শুধু ইশারাতেই টান জাগে।', ev: ['berridge-robinson-2016'], cue: moment('pull') },
        { text: 'টান মানে চাওয়া। চাওয়া আর ভালো লাগা এক নয়।', ev: ['berridge-robinson-2016'], cue: moment('pull', { ease: 8 }) },
        { text: 'তারপর নিজেকে গালি। শরীর সেটাকেও চাপ ধরে।', ev: ['dickerson-kemeny-2004', 'mcewen-2019'], cue: moment('cortisol') },
        { text: 'চাপ বাড়লে আবার স্বস্তির খোঁজ। চাকা ঘুরল।', ev: ['nm-pornography-2026'], cue: leave('wheel', { glow: [], stretch: 0.85, mood: 0.25 }) },
        { text: 'তবে টান ঢেউয়ের মতো। ওঠে, চূড়ায় যায়, নেমে আসে।', ev: ['gho-urges'], cue: { view: 'wide', stage: { stretch: 0.5, mood: 0.1 } } },
        { text: 'একটু থেমে ভাবলে সামনের মস্তিষ্ক সাহায্য করে। "এটা টান, হুকুম নয়।"', ev: ['buhle-2014', 'gho-urges'], cue: moment('second-look') },
        { text: 'এই থামাটা বারবার করে শেখা যায়।', ev: ['gho-urges'], cue: leave('low', { glow: ['alone'], stretch: 0.3, mood: 0 }) },
      ],
      note: 'সরল করা ছবি। ডোপামিন "আনন্দের হরমোন" নয়, আর এ অভ্যাস নিয়ে গবেষণা এখনো চলছে। ঢেউয়ের কথাটা জুয়ার টান নিয়ে লেখা পাতা থেকে নেওয়া।',
    },
    {
      id: 'sc-outside', title: 'বাইরে থেকে', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('chokro', 'mates', { ...empty, stretch: 0.6, mood: 0.15 }, { physiology: low }),
      segments: [
        { text: 'মেসের ছেলেরা দেখে, আদনান চুপচাপ। আর রাত জাগে।', ev: [] },
        { text: 'কী রে, সারা রাত কার সঙ্গে?', ev: [], ...mate, cue: { stage: { mood: 0.3, stretch: 0.8 } } },
        { text: 'সবাই হাসে। আমিও হাসি।', ev: [], ...adnan, cue: { view: 'low', stage: { glow: ['shame'] } } },
        { text: 'ওরা জানে না, ঠাট্টাটা কোথায় লাগল।', ev: [], cue: { view: 'wheel' } },
        { text: 'তুই অনেক দিন খেতে আসিস না। চল, মাঠে হাঁটি।', ev: ['nhs-helping-others'], ...tanim, cue: { view: 'friend', stage: { glow: [], mood: 0.1, stretch: 0.5 } } },
        { text: 'তানিম কারণ জিজ্ঞেস করেনি। শুধু ডেকেছে।', ev: ['nhs-helping-others'], cue: { view: 'friend', stage: { stretch: 0.3 } } },
        { text: 'চাকাটা একটু ধীর হলো।', ev: [], cue: { view: 'wheel', stage: { stretch: 0.2, mood: 0 } } },
      ],
    },
    {
      id: 'sc-belief', title: 'চিরদিনের ক্ষতি?', beat: 'belief', lens: 'inside', setting: 'urban',
      state: start('chokro', 'low', { ...empty, stretch: 0.6, mood: 0.2, glow: ['shame'] }, { physiology: low }),
      segments: [
        { text: 'আমার চিরদিনের ক্ষতি হয়ে গেছে।', ev: [], ...his, cue: { physiology: rising, stage: { thoughts: ['সব শেষ'], mood: 0.35 } } },
        { text: 'বীর্য বের হলে শরীরের স্থায়ী ক্ষতি হয় না। আর অভ্যাস বদলানো যায়।', ev: ['nhs-norfolk-body', 'nm-pornography-2026'], cue: { view: 'wheel', physiology: low, stage: { glow: [], thoughts: [], stretch: 0.35, mood: 0.1 } } },
        { text: 'তবে পর্দারটা অভিনয়। ওখান থেকে সম্পর্ক শেখা যায় না।', ev: ['phw-pornography'], cue: { view: 'low', stage: { glow: ['watch'] } } },
        { text: 'আসল জীবনে দুজনের হ্যাঁ লাগে। প্রতিবার।', ev: ['healthy-respect-consent', 'phw-pornography'], cue: { view: 'cabin' } },
        { text: 'আমার ধর্ম, আমার মূল্যবোধ আমারই থাকুক।', ev: [], ...adnan, cue: { view: 'wide', stage: { glow: [], stretch: 0.2, mood: 0 } } },
        { text: 'বদলাতে চাইলে নিজেকে ঘেন্না করতে হয় না।', ev: ['nm-pornography-2026'], ...adnan, cue: { view: 'wheel', stage: { stretch: 0.1 } } },
      ],
    },
    {
      id: 'sc-talk', title: 'প্রথম বলা', beat: 'thoughts', lens: 'inside', setting: 'urban',
      state: start('chokro', 'friend', { ...empty, stretch: 0.5, mood: 0.1 }, { physiology: low }),
      segments: [
        { text: 'মাঠের ধারে বসে, অন্ধকারে, বলেই ফেললাম।', ev: [], ...adnan, cue: { physiology: rising } },
        { text: 'রাতে একটা অভ্যাস হয়ে গেছে। থামতে পারছি না।', ev: [], ...adnan, cue: { view: 'low', stage: { glow: ['shame'], mood: 0.2 } } },
        { text: 'তানিম হাসেনি।', ev: [], cue: { view: 'friend', physiology: low, stage: { glow: [], stretch: 0.3 } } },
        { text: 'বলেছিস, ভালো করেছিস। একা লাগলে আমাকে ফোন দিস।', ev: ['nm-pornography-2026', 'nhs-helping-others'], ...tanim, cue: { stage: { mood: 0 } } },
        { text: 'ঘরের জানালাটা যেন একটু খুলল।', ev: [], ...adnan, cue: { view: 'low', physiology: calm, stage: { glow: ['alone'], stretch: 0.2 } } },
      ],
      interaction: {
        type: 'say', prompt: 'বন্ধু এ কথা বললে আপনি কী বলতেন?',
        options: [
          { text: 'ছি! তুই এমন?', fits: false, cue: { view: 'wheel', stage: { glow: [], stretch: 1, mood: 0.35 } }, reply: 'লজ্জা বাড়ল। মানুষটা হয়তো আর কাউকে বলবে না।', evidence: ['cardoso-2023', 'nm-pornography-2026'] },
          { text: 'আরে, এটা কোনো ব্যাপারই না।', fits: false, cue: { view: 'wheel', stage: { glow: [], stretch: 0.7, mood: 0.2 } }, reply: 'ওর কষ্টটা উড়িয়ে দেওয়া হলো। আগে শুনুন।', evidence: ['nhs-helping-others'] },
          { text: 'বলতে সাহস লাগে। আমি শুনছি।', fits: true, cue: { view: 'friend', stage: { glow: [], stretch: 0.15, mood: 0 } }, reply: 'বিচার নয়, পাশে থাকা। এতে লজ্জা হালকা হয়।', evidence: ['nhs-helping-others'] },
          { text: 'চাইলে ডাক্তারের কাছে সঙ্গে যাব।', fits: true, cue: { view: 'friend', stage: { glow: [], stretch: 0.1, mood: 0 } }, reply: 'একা যাওয়াটাই অনেকের কঠিন লাগে। সঙ্গে একজন থাকলে সহজ।', evidence: ['nhs-helping-others'] },
        ],
      },
    },
    {
      id: 'sc-law', title: 'কেউ ছবি দিয়ে ভয় দেখালে', beat: 'prepare', lens: 'outside', setting: 'any',
      state: start('chokro', 'window', { ...empty, stretch: 0.6, mood: 0.25 }, { physiology: low }),
      segments: [
        { text: 'আরেকটা কথা। কেউ যদি বলে, "টাকা দে, নইলে ছবি ছড়াব"?', ev: ['esafety-sextortion'], cue: { physiology: rising } },
        { text: 'দোষটা তার। আপনার নয়।', ev: ['esafety-sextortion'], cue: { view: 'wide', physiology: low, stage: { mood: 0.1, stretch: 0.4 } } },
        { text: 'টাকা দেবেন না। আর কোনো ছবিও পাঠাবেন না।', ev: ['esafety-sextortion'], cue: { view: 'low' } },
        { text: 'বার্তা আর নম্বরের প্রমাণ রাখুন। তারপর কথা বন্ধ।', ev: ['esafety-sextortion'] },
        { text: 'কাছের একজনকে বলুন। পুলিশকে জানান।', ev: ['esafety-sextortion', 'bd-cyber-2026'], cue: { view: 'friend', stage: { stretch: 0.2 } } },
        { text: 'ভয় দেখাতে বা প্রতিশোধ নিতে ব্যক্তিগত ছবি ছড়ানো অপরাধ। ছড়ানোর হুমকিও। AI দিয়ে বানানো ছবিও।', ev: ['bd-cyber-2026'], cue: { view: 'wide' } },
        { text: 'শিশুর এমন ছবি সামনে এলে রাখবেন না, পাঠাবেন না। পুলিশকে জানান। শিশুর বিপদে ১০৯৮।', ev: ['bd-cyber-2026', 'bd-1098'], cue: { view: 'window', stage: { mood: 0 } } },
      ],
      note: 'সাধারণ তথ্য, আইনি পরামর্শ নয়।',
    },
    {
      id: 'sc-steps', title: 'চাকায় ছোট ছোট বাধা', beat: 'steps', lens: 'inside', setting: 'urban',
      state: start('chokro', 'wheel', { ...empty, stretch: 0.9, mood: 0.2 }, { physiology: low }),
      segments: [
        { text: 'এক ধাক্কায় চাকা থামে না।', ev: [], ...adnan },
        { text: 'ছোট ছোট জিনিসে একটু একটু ধীর হয়।', ev: ['nm-pornography-2026', 'harvard-detox'], ...adnan, cue: { view: 'bench' } },
      ],
      interaction: {
        type: 'touch', prompt: 'সামনের চারটা জিনিস ছুঁয়ে দিন।',
        done: 'চাকাটা এখন ধীর।',
        note: 'এটা একটা ছবি। আসল জীবনে সময় লাগে। একদিন পিছলে গেলে সব শেষ নয়।',
        cue: { view: 'touch', stage: { ...empty, glow: [] } },
        from: { stretch: 0.9, mood: 0.2 },
        spots: [
          { mark: 'note', name: 'খাতা', reply: 'কখন টান আসে, লিখে রাখি। রাত? একা? ঝগড়ার পর?', evidence: ['nm-pornography-2026'], cue: { view: 'touch' } },
          { mark: 'basket', name: 'ঝুড়ি', reply: 'রাতে ফোন ঝুড়িতে, বিছানা থেকে দূরে।', evidence: ['nm-pornography-2026', 'harvard-detox'], cue: { view: 'touch' } },
          { mark: 'ball', name: 'ফুটবল', reply: 'বিকেলে মাঠে, মানুষের সঙ্গে। টান এলে দুই মিনিট হাঁটা।', evidence: ['nm-pornography-2026', 'gho-urges'], cue: { view: 'touch' } },
          { mark: 'seed', name: 'চারা', reply: 'ছোট একটা লক্ষ্য। শুধু আজকের রাতটা, নিজের মূল্যবোধ মেনে।', evidence: ['nm-pornography-2026', 'gho-urges'], cue: { view: 'touch' } },
        ],
      },
    },
    {
      id: 'sc-help', title: 'লজ্জা রেখে', beat: 'help', lens: 'outside', setting: 'any',
      state: start('chokro', 'doctor', { ...empty, stretch: 0.25 }),
      segments: [
        { text: 'আপনি প্রথম মানুষ নন যে এটা বললেন। লজ্জা রেখে সমস্যাটা দেখি।', ev: ['cardoso-2023'], ...doctor },
        { text: 'চেষ্টা করেও থামছে না? কাজ, পড়া বা সংসার ভাঙছে? তাহলে আসুন।', ev: ['gola-2020', 'nm-pornography-2026'], ...doctor },
        { text: 'শুধু অপরাধবোধ থাকলেই সেটা রোগ নয়। তবু কষ্টটা সত্যি।', ev: ['gola-2020'], ...doctor, cue: { view: 'wheel' } },
        { text: 'মন খারাপ আর দুশ্চিন্তার খবরও নিই। কখনো শিকড়টা সেখানে।', ev: ['nm-pornography-2026', 'who-depression'], ...doctor, cue: { view: 'doctor' } },
        { text: 'চিকিৎসা মূলত কথা বলে। টান চেনা, আর নতুন পথ শেখা।', ev: ['nm-pornography-2026'], ...doctor },
        { text: 'সংসারে জানাজানি হলে সঙ্গীর কষ্টটাও সত্যি। দুজনে মিলেও সাহায্য নেওয়া যায়।', ev: ['nm-pornography-2026', 'relate-porn'], cue: { view: 'wide' } },
        { id: 'sc-help-6b', text: 'বাড়ির মানুষ জানলে গালি নয়। লজ্জা বাড়লে চাকাটাই আবার ঘোরে।', ev: ['nm-pornography-2026'], cue: { view: 'wheel' } },
        { text: 'মনোরোগ বিশেষজ্ঞ বা ক্লিনিক্যাল সাইকোলজিস্ট দেখান। গোপন ওষুধ নয়।', ev: ['nm-pornography-2026', 'tbs-street-cure-2022'], cue: { view: 'doctor' } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'wide', overlay: 'alone' } },
      ],
    },
    {
      id: 'sc-close', title: 'ধীর চাকা', beat: 'hope', lens: 'inside', setting: 'urban',
      state: start('chokro', 'wheel', { ...empty, stretch: 0.15 }),
      segments: [
        { text: 'তিন মাস পর। রাত দুটো।', ev: [], ...adnan },
        { text: 'চাকাটা এখনো আছে। তবে ধীর।', ev: [], ...adnan, cue: { stage: { stretch: 0.02 } } },
        { text: 'আজ একা লাগছে। ফোনটা হাতে নিলাম।', ev: [], ...adnan, cue: { view: 'low', stage: { glow: ['alone'] } } },
        { text: 'তানিম, জেগে আছিস?', ev: [], ...adnan },
        { text: 'আছি। বল।', ev: [], ...tanim, cue: { view: 'friend', stage: { glow: ['alone', 'open'] } } },
        { text: 'আপনার চাকা কোন ঘর থেকে শুরু হয়? সেই ঘরে আজ একজনকে ডাকুন।', ev: ['nm-pornography-2026', 'nhs-helping-others'], cue: { view: 'low' } },
      ],
    },
  ],
  keyTerms: [
    { term: 'টান', en: 'Urge', meaning: 'কিছু করার জোর ইচ্ছা। ঢেউয়ের মতো ওঠে, আবার নামে। টান মানেই করতে হবে, তা নয়।', evidence: ['gho-urges', 'berridge-robinson-2016'] },
    { term: 'নিয়ন্ত্রণ হারানো', en: 'Loss of control', meaning: 'বারবার চেষ্টা করেও থামতে না পারা, আর তাতে জীবনের ক্ষতি হওয়া। শুধু দেখা বা শুধু লজ্জা, এটা নয়।', evidence: ['gola-2020'] },
    { term: 'ছবি দিয়ে ব্ল্যাকমেইল', en: 'Sextortion', meaning: 'ব্যক্তিগত ছবি ছড়ানোর ভয় দেখিয়ে টাকা বা আরও ছবি চাওয়া। এটা অপরাধ, দোষ ভুক্তভোগীর নয়।', evidence: ['esafety-sextortion', 'bd-cyber-2026'] },
  ],
  checks: [
    { id: 'q1', question: 'আবার হয়ে গেল। কোনটা চাকা ধীর করে?', options: ['নিজেকে গালি দেওয়া', 'কখন টান এসেছিল, লিখে রাখা', 'কাউকে না বলে চেপে যাওয়া'], answer: 1, explain: 'কখন আর কেন, সেটা চিনলে পরের বার আগে থামা যায়।', scene: 'sc-steps', evidence: ['nm-pornography-2026'] },
    { id: 'q2', question: 'কেউ ছবি ছড়ানোর ভয় দেখিয়ে টাকা চাইল। কী করবেন?', options: ['টাকা দিয়ে মিটিয়ে ফেলব', 'টাকা না দিয়ে প্রমাণ রাখব, কাউকে বলব, পুলিশকে জানাব'], answer: 1, explain: 'টাকা বা আরও ছবি দেবেন না। দোষ আপনার নয়।', scene: 'sc-law', evidence: ['esafety-sextortion', 'bd-cyber-2026'] },
  ],
  summary: [
    { text: 'লজ্জা যত ভারী, চাকা তত জোরে ঘোরে।', still: 'sc-onset-7' },
    { text: 'দেখা মানেই রোগ নয়। অভ্যাস বদলানো যায়।', still: 'sc-belief-2' },
    { text: 'টান ঢেউয়ের মতো। ওঠে, আবার নামে।', still: 'sc-brain-7' },
    { text: 'থামতে না পারলে সাহায্য আছে।', still: 'sc-help-1' },
  ],
  safetyNotes: [
    'শুধু প্রাপ্তবয়স্কদের জন্য। কিশোরদের দেখার জায়গায় এর নাম বা ছবি থাকবে না।',
    'কোনো মানুষ, শরীর বা পর্দার ছবি বা বর্ণনা নেই। ফোনের শুধু পেছনটা দেখা যায়।',
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'কারও ধর্ম বা মূল্যবোধ ছোট করা হয় না, আবার লজ্জাও দেওয়া হয় না।',
    'আইনের কথাগুলো একজন আইনজীবীর দেখা দরকার, শিশুর ছবির অংশটা বিশেষ করে।',
    'পুরো লেখা একজন মনোরোগ বিশেষজ্ঞের দেখা দরকার।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'চার ঘরের চাকার গল্পের প্রথম খসড়া। ভাষা, চিকিৎসা ও আইনের দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: sc-help-6b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }],
};
