// Authoring source: Asma's two clocks. The pictures carry the story and the voice explains.
// Script outline: research topic T55. People and lines are composed examples, and the app says so.
import { leave, moment } from './body.mjs';
import { inner, start } from './shared.mjs';

const low = { heartRate: 76, breathRate: 14, breathDepth: 0.38, tension: 0.25 };
const husband = { voice: 'companion', who: 'back' };
/** The same man as a voice on her phone. */
const abroad = { voice: 'companion', who: 'abroad' };
const mother = { voice: 'other', who: 'near' };
const neighbour = { voice: 'other', who: 'by' };
const talk = { voice: 'other', who: 'para' };
const girl = { voice: 'other', who: 'kid' };
const asma = { voice: 'other', who: 'hero' };
const doctor = { voice: 'other', who: 'doctor' };
const alone = { away: ['near', 'back', 'kid', 'by'] };
const withMother = { away: ['back', 'kid', 'by'], poses: { hero: 'blank', near: 'toRight' } };
const withGirl = { away: ['near', 'back', 'by'] };
const withNeighbour = { away: ['near', 'back', 'kid'], poses: { hero: 'toRight', by: 'tellLeft' } };
const home = { away: ['near', 'kid', 'by'], poses: { hero: 'toLeft', back: 'toRight' } };

export default {
  schemaVersion: '1.1.0',
  id: 'wife-left-home',
  version: '0.2.0',
  title: 'স্বামী বিদেশে, ঘরে একা',
  subtitle: 'আসমার দুইটা ঘড়ি',
  audience: 'প্রবাসীর স্ত্রী, প্রবাসী স্বামী, আর তাঁদের ঘরের ও পাড়ার মানুষ',
  ages: ['adult', 'older'],
  contentNote: 'এখানে একা লাগা, পাড়ার কথা, মেয়ের জ্বরের রাত আর মন খারাপের কথা আছে। অস্বস্তি লাগলে থামুন, বা পরে আসুন। আসমা বানানো চরিত্র।',
  objectives: ['স্বামী দূরে থাকলে মন আর শরীরে কী হতে পারে', 'একই রাত দুই দেশ থেকে দেখা', 'ঘরের মানুষ কীভাবে পাশে থাকবেন, কখন ডাক্তার'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'wl-onset',
      title: 'দুইটা ঘড়ি',
      beat: 'onset',
      lens: 'inside',
      setting: 'rural',
      state: start('dughori', 'wide', alone, { physiology: low }),
      segments: [
        { text: 'আসমার ঘরে দুইটা ঘড়ি।', ev: [], cue: { ease: 4 } },
        { text: 'একটা বাড়ির। আরেকটা তিন ঘণ্টা পেছনে।', ev: [], cue: { view: 'clocks', stage: { glow: ['clocks'] } } },
        { text: 'ওখানে জসিম। চার বছর।', ev: [], cue: { view: 'shirt', stage: { glow: ['shirt'] } } },
        { text: 'মাসের শুরুতে টাকা আসে। মানুষটা আসে না।', ev: [], cue: { view: 'wide', stage: { glow: [], poses: { hero: 'gaze' } } } },
        {
          text: 'সবাই বলে, ভালোই তো আছ। তবু এত খালি লাগে কেন?',
          ev: [],
          ...inner,
          who: 'hero',
          cue: { view: 'face', stage: { mood: 0.15, poses: { hero: 'blank' } } },
        },
      ],
    },
    {
      id: 'wl-load',
      title: 'ভালো আছি',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'rural',
      state: start('dughori', 'wide', { ...alone, mood: 0.1, poses: { hero: 'count' } }, { physiology: low }),
      segments: [
        {
          text: 'বাজার, স্কুল, ওষুধ, কিস্তি। সব একা।',
          ev: [],
          cue: { view: 'body', stage: { thoughts: ['বাজার', 'স্কুলের বেতন', 'শাশুড়ির ওষুধ', 'কিস্তি'] } },
        },
        { text: 'কেমন আছ?', ev: [], ...abroad, cue: { view: 'wide', stage: { thoughts: [], glow: ['thread'], poses: { hero: 'phone' } } } },
        { text: 'ভালো আছি।', ev: [], ...asma, cue: { view: 'face' } },
        {
          text: 'ফোন রাখলেই ঘরটা আবার চুপ।',
          ev: [],
          cue: { view: 'wide', ease: 3, stage: { glow: [], mood: 0.25, poses: { hero: 'ground' } } },
        },
        {
          text: 'বাংলাদেশ আর ভারতের গবেষণায় অনেক স্ত্রী একা লাগা আর বাড়তি দায়ের কথা বলেছেন।',
          ev: ['rmmru-2020', 'arokkiaraj-2021'],
          cue: { view: 'body' },
        },
        {
          text: 'আবার অনেকে দিনে দিনে শক্তও হন। দুটোই একসঙ্গে সত্যি।',
          ev: ['uddin-2022', 'islam-2025', 'west-2020'],
          cue: { view: 'face', stage: { mood: 0.1, poses: { hero: 'notice' } } },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনার কোনটা চেনা লাগে?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'মাথা ধরে, ঘাড় শক্ত',
            cue: { view: 'body', stage: { glow: ['hot-head', 'hot-neck'], poses: { hero: 'neck' } } },
            reply: 'লম্বা চাপে এমন হতে পারে। বারবার হলে ডাক্তার দেখিয়ে নিন।',
            evidence: ['apa-stress', 'nhs-wales-headache'],
          },
          {
            text: 'সবাইকে বলি, ভালো আছি',
            cue: { view: 'face', stage: { glow: [], poses: { hero: 'phone' } } },
            reply: 'এটা বলা সহজ। তবু একজনকে অন্তত সত্যিটা বলা যায়।',
            evidence: ['nhs-loneliness', 'nhs-low-mood'],
          },
          {
            text: 'রাতে ঘুম আসে না',
            cue: { view: 'face', stage: { glow: [], poses: { hero: 'awake' } } },
            reply: 'সামনে আসমার একটা রাত আছে। দেখবেন, শরীরে কী হয়।',
            evidence: ['selim-2010'],
          },
          {
            text: 'কিছুই না',
            cue: { view: 'wide', stage: { glow: [], poses: { hero: 'sit' } } },
            reply: 'সেটাও ঠিক আছে। সবার মন এক রকম হয় না।',
            evidence: ['west-2020'],
          },
        ],
      },
    },
    {
      id: 'wl-night',
      title: 'রাত দুইটা',
      beat: 'body',
      lens: 'inside',
      setting: 'rural',
      state: start('nirjhum', 'wide', {}, { physiology: low }),
      segments: [
        { text: 'রাত দুইটা। পাখির জ্বর।', ev: [], cue: { view: 'sleeper' } },
        { text: 'সন্ধ্যায় ডাক্তার দেখেছেন। তবু মায়ের চোখ লাগে না।', ev: [], cue: { view: 'face' } },
        {
          text: 'ওখানে রাত এগারোটা। ফোন বাজে, কেউ ধরে না।',
          ev: [],
          cue: { view: 'clocks', stage: { glow: ['thread', 'clock'], poses: { hero: 'call' } } },
        },
        {
          text: 'এত রাতে কাকে ডাকব?',
          ev: [],
          ...inner,
          who: 'hero',
          cue: { view: 'wide', stage: { glow: [], mood: 0.3, poses: { hero: 'phone' } } },
        },
        { text: 'ঘুম না হলে মস্তিষ্কের ভয়ের জায়গা বেশি সাড়া দেয়।', ev: ['goldstein-2013'], cue: moment('wide-awake') },
        { text: 'কাঁধ আর ঘাড় শক্ত হয়ে থাকে। মাথা ধরে।', ev: ['apa-stress'], cue: moment('muscles-tight') },
        {
          text: 'এটা ঢং নয়। মনের চাপ শরীরেও লাগে।',
          ev: ['apa-stress', 'selim-2010'],
          cue: leave('wide', { mood: 0.2, poses: { hero: 'neck' } }),
        },
      ],
    },
    {
      id: 'wl-windows',
      title: 'জানালাগুলো',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'rural',
      note: 'জানালা সত্যি কাছে আসে না। মনে যেমন লাগে, এটা তারই ছবি।',
      state: start('dughori', 'house', { ...alone, poses: { hero: 'sit' } }, { physiology: low }),
      segments: [
        { text: 'বাজার থেকে ফিরতে একটু দেরি হলো।', ev: [], cue: { view: 'house', stage: { glow: ['door'] } } },
        {
          text: 'স্বামী বিদেশে, এত সাজগোজ কার জন্য?',
          ev: [],
          ...talk,
          cue: { view: 'windows', stage: { glow: [], stretch: 0.55, poses: { hero: 'startle' } } },
        },
        {
          text: 'মাসে মাসে টাকা আসে। কষ্ট কিসের?',
          ev: [],
          ...talk,
          cue: { view: 'watched', stage: { stretch: 1, mood: 0.25, poses: { hero: 'flee' }, thoughts: ['সবাই দেখছে', 'আমি কী করলাম?'] } },
        },
        {
          text: 'এক জরিপে, স্বামী বিদেশে থাকেন এমন দশজনে প্রায় চারজন বলেছেন, লোকে তাঁদের বিচার করে।',
          ev: ['rmmru-2020'],
          cue: { view: 'watched', stage: { thoughts: [] } },
        },
        { text: 'অন্যরা বিচার করছে, এমন চাপে শরীরের সাড়া সবচেয়ে বড় হয়।', ev: ['dickerson-kemeny-2004'], cue: moment('cortisol') },
        {
          text: 'বাজারে যাওয়া দোষ নয়। সেজে থাকাও দোষ নয়।',
          ev: [],
          cue: leave('face', { stretch: 0.5, mood: 0.1, poses: { hero: 'notice' } }),
        },
      ],
    },
    {
      id: 'wl-his',
      title: 'ওপারের ঘর',
      beat: 'companion',
      lens: 'outside',
      setting: 'urban',
      state: start('bidesh', 'wide', { poses: { hero: 'gaze' } }, { physiology: low }),
      segments: [
        { text: 'একই রাত। এটা জসিমের ঘর।', ev: [], cue: { ease: 4 } },
        { text: 'রাতের কাজ সেরে ফিরে দেখে, চারটা মিসড কল।', ev: [], cue: { view: 'over', stage: { poses: { hero: 'phone' } } } },
        { text: 'ভোরে সে ফোন দেয়। আসমা তখন সবে ঘুমিয়েছে।', ev: [], cue: { view: 'face', stage: { poses: { hero: 'call' } } } },
        {
          text: 'ধরে না কেন? কোথায় গেল?',
          ev: [],
          ...inner,
          who: 'hero',
          cue: { view: 'chest', stage: { glow: ['hot-chest'], stretch: 0.6, mood: 0.2, poses: { hero: 'blank' } } },
        },
        {
          text: 'মতলবের এক গবেষণায় প্রবাসী পুরুষদেরও মন খারাপের লক্ষণ গড়ের চেয়ে বেশি ছিল।',
          ev: ['kuhn-2020'],
          cue: { view: 'picture', stage: { glow: ['picture'] } },
        },
        { text: 'দুজনেই একা। দুজনেই ভাবে, অন্যজন বোঝে না।', ev: [], cue: { view: 'wide', stage: { glow: [], poses: { hero: 'ground' } } } },
      ],
      interaction: {
        type: 'say',
        prompt: 'জসিমের জায়গায় হলে প্রথম কথাটা কী বলতেন?',
        options: [
          {
            text: 'এতক্ষণ কোথায় ছিলে?',
            fits: false,
            cue: { view: 'face', stage: { stretch: 0.9, poses: { hero: 'ground' } } },
            reply: 'জেরা শুনলে মানুষ গুটিয়ে যায়। জ্বরের কথাটা আর বলা হয় না।',
            evidence: ['nhs-helping-others'],
          },
          {
            text: 'রাতে চারবার ফোন দিয়েছিলে, সব ঠিক আছে?',
            fits: true,
            cue: { view: 'call', stage: { stretch: 0, mood: 0, poses: { hero: 'gaze' } } },
            reply: 'এবার আসমা জ্বরের রাতটার কথা বলতে পারে।',
            evidence: ['nhs-helping-others'],
          },
          {
            text: 'টাকা তো পাঠাই, আর কী চাও?',
            fits: false,
            cue: { view: 'chest', stage: { stretch: 0.9, poses: { hero: 'blank' } } },
            reply: 'টাকা লাগে। একজন শোনার মানুষও লাগে।',
            evidence: ['nhs-helping-others', 'nhs-loneliness'],
          },
          {
            text: 'কাল থেকে রোজ একটা সময় ঠিক করি।',
            fits: true,
            cue: { view: 'picture', stage: { stretch: 0, mood: 0, glow: ['picture'], poses: { hero: 'gaze' } } },
            reply: 'নেপালের এক গবেষণায় যে স্ত্রীদের রোজ কথা হতো, তাঁদের মনের জোর বেশি ছিল।',
            evidence: ['aryal-2020'],
          },
        ],
      },
    },
    {
      id: 'wl-inlaw',
      title: 'ছোঁয়া হয়নি থালাটা',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: start('dughori', 'pair', withMother, { physiology: low }),
      segments: [
        { text: 'সারা দিন মুখ ভার। টাকার দেমাগ!', ev: [], ...mother, cue: { view: 'near' } },
        { text: 'আসমা কিছু বলল না।', ev: [], cue: { view: 'face', stage: { mood: 0.2, poses: { hero: 'ground' } } } },
        { text: 'তখন শাশুড়ির চোখে পড়ল থালাটা। দুপুরের ভাত, ছোঁয়াও হয়নি।', ev: [], cue: { view: 'rice', stage: { glow: ['rice'] } } },
        { text: 'কাল রাতে ঘুমাওনি, না?', ev: [], ...mother, cue: { view: 'pair', stage: { glow: [], poses: { near: 'offerRight' } } } },
        {
          text: 'পাখির জ্বর ছিল, মা। ওর আব্বুও ফোন ধরেনি।',
          ev: [],
          ...asma,
          cue: { view: 'pair', stage: { mood: 0.1, poses: { hero: 'toLeft' } } },
        },
        { text: 'আমারও বুকটা খালি লাগে। ও তো আমার ছেলে।', ev: [], ...mother, cue: { view: 'near' } },
        { text: 'তুমি একটু শোও। পাখিকে আমি দেখি।', ev: [], ...mother, cue: { view: 'pair', stage: { mood: 0 } } },
        { text: 'নেপালের এক গবেষণায়, পরিবারের ভরসা কম পেলে মন খারাপের লক্ষণ বেশি।', ev: ['sigdel-2025'], cue: { view: 'pair' } },
      ],
    },
    {
      id: 'wl-child',
      title: 'আব্বু কি ফোনের ভেতরে?',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: start('dughori', 'child', withGirl, { physiology: low }),
      segments: [
        { text: 'আব্বু কি ফোনের ভেতরে থাকে?', ev: [], ...girl, cue: { view: 'kid' } },
        {
          text: 'পাখি আজকাল অল্পতেই কাঁদে। মায়ের গা ছাড়ে না।',
          ev: ['nhs-child-anxiety'],
          cue: { view: 'child', stage: { poses: { hero: 'toRight' } } },
        },
        { text: 'ছোটরা অনেক সময় বলতে পারে না কী লাগছে। আচরণে দেখায়।', ev: ['nhs-child-anxiety'], cue: { view: 'child' } },
        { text: 'আব্বু দূরে কাজ করে। ওই ঘড়িটা আব্বুর।', ev: [], ...asma, cue: { view: 'clocks', stage: { glow: ['clock'] } } },
        { text: 'সন্ধ্যায় আব্বু ফোন দেবে। আমরা একসঙ্গে কথা বলব।', ev: [], ...asma, cue: { view: 'child', stage: { glow: ['thread'] } } },
        { text: 'ছোট, সত্যি কথা। আর রোজকার একটা নিয়ম।', ev: ['nhs-child-anxiety', 'raisingchildren-separation'], cue: { view: 'wide' } },
        {
          text: 'অনেক দিন চললে, বা স্কুলে যেতে না চাইলে, ডাক্তারকে জানান।',
          ev: ['nhs-child-anxiety', 'raisingchildren-separation'],
          cue: { view: 'kid', stage: { glow: [] } },
        },
      ],
    },
    {
      id: 'wl-steps',
      title: 'একটা একটা করে',
      beat: 'steps',
      lens: 'inside',
      setting: 'rural',
      state: start('dughori', 'visit', withNeighbour, { physiology: low }),
      segments: [
        { text: 'আমার বরও ওমানে ছিল। আমিও লুকিয়ে কাঁদতাম।', ev: [], ...neighbour },
        { text: 'বিকেলে এসো। চা খেতে খেতে বলো।', ev: [], ...neighbour, cue: { view: 'visit', stage: { poses: { hero: 'notice' } } } },
        { text: 'আগে একটা লম্বা শ্বাস। জোর করে নয়, আরাম করে।', ev: ['nhs-breathing', 'cntw-panic-2020'], cue: moment('slow-breath') },
        {
          text: 'সব জানালা একবারে বন্ধ হয় না। একটা একটা করে।',
          ev: [],
          cue: leave('touch', { ...alone, stretch: 0.9, mood: 0.2, poses: { hero: 'sit' } }),
        },
      ],
      interaction: {
        type: 'touch',
        prompt: 'জানালাগুলো ফেরত পাঠান। চারটা জিনিস স্পর্শ করুন।',
        done: 'জানালাগুলো আবার নিজের দেয়ালে।',
        note: 'এটা একটা ছবি। আসল জীবনে সময় লাগে, আর তাতে দোষ নেই।',
        cue: { view: 'touch', stage: { ...alone, glow: [], poses: { hero: 'sit' } } },
        from: { stretch: 0.95, mood: 0.3 },
        spots: [
          {
            mark: 'clock',
            name: 'ওপারের ঘড়ি',
            reply: 'রোজ ফোনের একটা সময় ঠিক করুন। অল্প হোক, মন দিয়ে।',
            evidence: ['aryal-2020', 'nhs-loneliness'],
            cue: { view: 'touch', stage: { glow: ['kept'] } },
          },
          {
            mark: 'khata',
            name: 'হিসাবের খাতা',
            reply: 'ধার আর খরচ দুজনে মিলে লিখুন। একা বইবেন না।',
            evidence: ['sigdel-2025'],
            cue: { view: 'touch', stage: { glow: ['kept'] } },
          },
          {
            mark: 'mora',
            name: 'মোড়া',
            reply: 'বিশ্বাসের একজনকে ডাকুন। চা খেতে খেতে বলুন।',
            evidence: ['nhs-loneliness', 'nhs-low-mood'],
            cue: { view: 'touch', stage: { glow: ['kept'] } },
          },
          {
            mark: 'pakha',
            name: 'হাতপাখা',
            reply: 'নিজের একটা কাজ রাখুন। শুধু ভালো লাগে বলেই।',
            evidence: ['nhs-loneliness'],
            cue: { view: 'touch', stage: { glow: ['kept'] } },
          },
        ],
      },
    },
    {
      id: 'wl-help',
      title: 'ডাক্তারের ঘরে',
      beat: 'help',
      lens: 'outside',
      setting: 'any',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'toRight', doctor: 'listen' } }),
      segments: [
        {
          text: 'মাথাব্যথা, ক্লান্তি, ঘুম নেই। আগে শরীরটা দেখি।',
          ev: ['nhs-iron-anaemia', 'nhsw-underactive-thyroid'],
          ...doctor,
          cue: { view: 'doctor' },
        },
        {
          text: 'রক্ত কম কি না, থাইরয়েড ঠিক কি না, পরীক্ষায় জানা যায়।',
          ev: ['nhs-iron-anaemia', 'nhsw-underactive-thyroid'],
          ...doctor,
          cue: { view: 'talk' },
        },
        {
          text: 'হঠাৎ প্রচণ্ড মাথাব্যথা, শরীর অবশ বা কথা জড়ালে ৯৯৯ নম্বরে ফোন করুন।',
          ev: ['nhs-wales-headache', 'bd-999'],
          cue: { view: 'face', overlay: 'emergency' },
        },
        {
          text: 'দুই সপ্তাহের বেশি মন খারাপ, বা কিছুই ভালো না লাগা। দেরি না করে ডাক্তারকে বলুন।',
          ev: ['nhs-low-mood', 'nhs-depression'],
          cue: { view: 'pair' },
        },
        {
          id: 'wl-help-4b',
          text: 'মন ভার থেকে গেলে ঘর, কাজ আর দূরের মানুষটার সঙ্গেও টান পড়ে।',
          ev: ['who-depression'],
          cue: { view: 'face' },
        },
        { text: 'কথা বলার চিকিৎসা আছে। দরকার হলে ওষুধও, সব বুঝিয়ে বলে।', ev: ['nhs-depression'], ...doctor, cue: { view: 'doctor' } },
        {
          id: 'wl-help-5b',
          text: 'ঠিক চিকিৎসা আর পাশে মানুষ পেলে বেশির ভাগ মানুষের মন আবার ভালো হয়।',
          ev: ['nhs-depression'],
          cue: { view: 'pair' },
        },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'pair', overlay: 'alone' },
        },
        {
          text: 'মারধর, বের হতে না দেওয়া, টাকা আটকে চাপ দেওয়া। এগুলো নির্যাতন। ফোন করুন ১০৯।',
          ev: ['govuk-abuse', 'bd-dv-act-2010', 'bd-109'],
          cue: { view: 'face' },
        },
        {
          text: 'আপনি চাইলে, সঙ্গে একজনকে নিয়ে আসুন।',
          ev: ['nhs-helping-others'],
          ...doctor,
          cue: { view: 'door', stage: { glow: ['door'] } },
        },
      ],
    },
    {
      id: 'wl-return',
      title: 'তুমি শেখাও',
      beat: 'hope',
      lens: 'inside',
      setting: 'rural',
      state: start('dughori', 'wide', home),
      segments: [
        { text: 'জসিম ফিরল। দেয়ালের শার্টটা আজ তার গায়ে।', ev: [], cue: { ease: 4 } },
        { text: 'এখন থেকে হিসাব আমি দেখব।', ev: [], ...husband, cue: { view: 'near' } },
        { text: 'এত দিন বাজার, ব্যাংক, ঘর তোলা, সব সামলেছে আসমা।', ev: ['uddin-2022'], cue: { view: 'money', stage: { glow: ['khata'] } } },
        { text: 'একসঙ্গে দেখি?', ev: [], ...asma, cue: { view: 'pair', stage: { glow: [], poses: { hero: 'tellLeft' } } } },
        { text: 'ঠিক আছে। তুমি শেখাও, আমি শিখি।', ev: [], ...husband, cue: { view: 'pair', stage: { glow: ['kept'] } } },
        { text: 'ফেরার পরও সময় লাগে। দুজনকে দুজনের নতুন করে চিনতে হয়।', ev: [], cue: { view: 'clocks' } },
        { text: 'আপনার ঘরেও দুইটা ঘড়ি থাকলে জানবেন, আপনি একা নন।', ev: ['nhs-loneliness', 'rmmru-2020'], cue: { view: 'wide' } },
      ],
    },
  ],
  casting: { bidesh: { hero: 'jasim' }, chamber: { hero: 'asma', near: 'shashuri' } },
  keyTerms: [
    {
      term: 'একা লাগা',
      en: 'Loneliness',
      meaning: 'কাছের মানুষের অভাব মনে হওয়া। ভরা ঘরেও হতে পারে, আর প্রায় সবারই কখনো না কখনো হয়।',
      evidence: ['nhs-loneliness'],
    },
    {
      term: 'কর্টিসল',
      en: 'Cortisol',
      meaning: 'চাপের সময় বাড়া একটা হরমোন। অন্যরা বিচার করছে, এমন চাপে সাড়া সবচেয়ে বড়।',
      evidence: ['dickerson-kemeny-2004', 'statpearls-cortisol'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'প্রবাসীর স্ত্রী সারা দিন চুপ। ঘরের মানুষ কী করবেন?',
      options: ['দেমাগ ভেবে দূরে থাকবেন', 'জিজ্ঞেস করবেন, একটু কাজ হাতে নেবেন', 'পাড়ায় বলবেন'],
      answer: 1,
      explain: 'মন দিয়ে শোনা আর ছোট কাজে হাত লাগানো, দুটোই পাশে থাকা।',
      scene: 'wl-inlaw',
      evidence: ['nhs-helping-others', 'sigdel-2025'],
    },
    {
      id: 'q2',
      question: 'বারবার মাথাব্যথা আর ক্লান্তি। আগে কী?',
      options: ['মনের চাপ ভেবে সয়ে যাওয়া', 'রোজ ব্যথার ওষুধ', 'ডাক্তার দেখানো'],
      answer: 2,
      explain: 'রক্ত কম থাকা বা থাইরয়েডের সমস্যাতেও এমন হতে পারে। তাই আগে শরীর দেখা।',
      scene: 'wl-help',
      evidence: ['nhs-iron-anaemia', 'nhsw-underactive-thyroid', 'nhs-wales-headache'],
    },
  ],
  today: 1,
  summary: [
    { text: 'টাকা এলেও একা লাগতে পারে। এটা ঢং নয়।', still: 'wl-onset-4' },
    { text: 'রোজ ফোনের একটা সময় ঠিক করুন।', still: 'wl-night-3' },
    { text: 'দেমাগ নয়। জিজ্ঞেস করুন, একটু কাজ হাতে নিন।', still: 'wl-inlaw-7' },
    { text: 'দুই সপ্তাহের বেশি মন খারাপে ডাক্তার।', still: 'wl-help-4' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'গবেষণার ফল মিশ্র। সব প্রবাসীর স্ত্রী ভেঙে পড়েন, এমন কথা বলা হয় না।',
    'নেপাল, ভারত ও পাকিস্তানের গবেষণা বাংলাদেশের মাপ নয়। যেখানে ব্যবহার হয়েছে, সূত্রে লেখা আছে।',
    'মাথাব্যথা ও ক্লান্তিকে মনের চাপ বলে সরিয়ে রাখা হয় না। আগে ডাক্তার।',
    'স্বামীর সন্দেহ বা ঘরে আটকে রাখাকে ভালোবাসা বলে দেখানো হয় না।',
    'জানালা কাছে আসা উপমা, আর সেটা পর্দায় লেখা থাকে।',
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
      note: 'আসমার গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি। অপমানের কথার সংখ্যাটা (প্রায় ৮৯%) খবরের কাগজ থেকে পাওয়া, মূল প্রতিবেদনের টেবিল ৫.১.১ দেখা যায়নি, তাই পর্দায় বলা হয় না।',
    },
    { version: '0.2.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: wl-help-5b, wl-help-4b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
  ],
};
