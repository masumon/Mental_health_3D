// Authoring source: Shafiq at a bus stand, and the gate across the road. The pictures carry the story and the voice explains.
// What he took is never named, shown or hinted at. Script outline: research topic T19. People and lines are composed examples, and the app says so.
import { calm, high, inner, outside, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const mother = { voice: 'companion', who: 'near' };
const doctor = { voice: 'other', who: 'doctor' };
const everyone = ['friend', 'sister', 'boss'];
/** The others have become outlines and the day has lost its colour; his mother keeps hers. */
const grey = { mood: 0.85, stretch: 0.55 };
const clear = { mood: 0, stretch: 0, pale: 0, stare: 0, thoughts: [] };

export default {
  schemaVersion: '1.1.0',
  id: 'coming-back',
  version: '0.3.0',
  title: 'মাদক থেকে ফেরা',
  subtitle: 'শফিক আর তাঁর মা',
  audience: 'যিনি ছাড়তে চান কিন্তু পারছেন না, আর তাঁর মা, বাবা, ভাইবোন, বন্ধু',
  ages: ['teen', 'adult', 'older'],
  sensitive: true,
  contentNote:
    'এখানে নেশার টান, একা হয়ে যাওয়া আর বিপদের লক্ষণের কথা আছে। কোনো মাদক বা নেওয়ার দৃশ্য নেই। টান বাড়লে থামুন, কারও পাশে যান। শফিক বানানো চরিত্র।',
  objectives: ['ছাড়তে চেয়েও কেন পারা যায় না', 'চিকিৎসা কীভাবে শুরু হয়, পরিবার কী করবে', 'কখন এক মিনিটও দেরি করা যাবে না'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'cb-onset',
      title: 'এক এক করে',
      beat: 'onset',
      lens: 'outside',
      setting: 'urban',
      state: start('chhauni', 'crowd', { poses: { hero: 'sit', near: 'toRight' } }),
      segments: [
        { text: 'বাসস্ট্যান্ডের ছাউনি। শফিকের বয়স আটাশ।', ev: [], cue: { ease: 5 } },
        {
          text: 'একসময় চারপাশে সবাই ছিল। বন্ধু, বোন, দোকানের মালিক।',
          ev: [],
          cue: { view: 'wide', ease: 5, stage: { poses: { hero: 'toRight', near: 'toRight' } } },
        },
        {
          text: 'তারপর নেশা এল। প্রথমে গেল বন্ধু।',
          ev: [],
          cue: { view: 'crowd', stage: { mood: 0.4, away: ['friend'], poses: { hero: 'tired', near: 'toRight' } } },
        },
        { text: 'তারপর কাজ। তারপর বোনের বিশ্বাস।', ev: ['nida-misuse'], cue: { stage: { mood: 0.7, away: everyone } } },
        {
          text: 'সবাই ছায়া। শুধু মায়ের শাড়ির রংটা আছে।',
          ev: [],
          cue: { view: 'pair', ease: 5, stage: { ...grey, glow: ['near'], poses: { hero: 'tired', near: 'toRight' } } },
        },
      ],
      note: 'ছায়াগুলো শফিকের মনের ছবি। মানুষগুলো সত্যিই আছে।',
    },
    {
      id: 'cb-inside',
      title: 'দুই দিকের টান',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'urban',
      state: start(
        'chhauni',
        'pull',
        { ...grey, away: everyone, glow: ['pull'], poses: { hero: 'storm', near: 'toRight' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'অন্ধকারে একটা ঠান্ডা আলো ডাকে। দিনরাত।', ev: ['nida-brain'], cue: { ease: 5 } },
        {
          text: 'আমি ছাড়তে চাই। পারি না।',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { poses: { hero: 'low', near: 'toRight' }, thoughts: ['ছাড়তে চাই', 'পারি না'] } },
        },
        { text: 'কেউ শুরু করে কৌতূহলে, কেউ বন্ধুর চাপে, কেউ কষ্ট ভুলতে।', ev: ['nida-misuse'], cue: { view: 'hero', stage: { thoughts: [] } } },
        { text: 'শুরুটা নিজের ইচ্ছায় হতে পারে। আটকে পড়াটা ইচ্ছায় নয়।', ev: ['nida-misuse'], cue: { view: 'pull' } },
        {
          text: 'আরেক পাশে আরেকটা আলো, উষ্ণ। মা হাত ধরে আছেন।',
          ev: [],
          cue: { view: 'hands', ease: 5, stage: { glow: ['pull', 'hold'], poses: { hero: 'tired', near: 'sit' } } },
        },
        {
          text: 'এক সরকারি জরিপের খবর বলছে, দেশে প্রায় ৮৩ লাখ মানুষ এতে জড়িয়ে আছেন। আপনি একা নন।',
          ev: ['prothomalo-dnc-2025'],
          cue: { view: 'road', stage: { glow: ['hold'], mood: 0.6 } },
        },
      ],
      note: 'ঠান্ডা আলো আর উষ্ণ আলো, দুটোই উপমা।',
    },
    {
      id: 'cb-body',
      title: 'শরীর যখন চায়',
      beat: 'body',
      lens: 'inside',
      setting: 'urban',
      state: start(
        'chhauni',
        'hero',
        { ...grey, away: everyone, glow: ['pull'], poses: { hero: 'cramp', near: 'toRight' } },
        { physiology: high },
      ),
      segments: [
        {
          text: 'না পেলে হাত কাঁপে।',
          ev: ['nhs-alcohol-2026'],
          cue: { view: 'hands', stage: { poses: { hero: 'strange', near: 'toRight' } } },
        },
        {
          id: 'cb-body-1b',
          text: 'ঘাম হয়।',
          ev: ['nhs-alcohol-2026'],
          cue: { view: 'face', ease: 4, stage: { poses: { hero: 'tense', near: 'toRight' } } },
        },
        { text: 'হৃৎপিণ্ড দ্রুত চলে।', ev: ['nhs-alcohol-2026', ...sourcesOf('heart-race')], cue: moment('heart-race') },
        { text: 'রাতে ঘুম নেই।', ev: ['nida-treatment', ...sourcesOf('wide-awake')], cue: moment('wide-awake') },
        {
          id: 'cb-body-3b',
          text: 'অস্থির লাগে, মন ভেঙে আসে।',
          ev: ['nida-treatment'],
          cue: leave('face', { ...grey, poses: { hero: 'low', near: 'toRight' } }, { body: 'alert' }),
        },
        {
          text: 'কিছু নেশা হঠাৎ একা ছাড়লে খিঁচুনি হতে পারে। এটা খুব বিপজ্জনক।',
          ev: ['nhs-alcohol-2026', 'nhs-diazepam'],
          cue: { view: 'hero', stage: { poses: { hero: 'storm', near: 'offerRight' } } },
        },
        {
          text: 'তাই একা নয়। ছাড়ার শুরুটা হোক ডাক্তারের সঙ্গে।',
          ev: ['nhs-alcohol-2026', 'nhs-drug-help'],
          cue: {
            view: 'pair',
            physiology: rising,
            stage: { mood: 0.5, stretch: 0.2, glow: ['hold'], poses: { hero: 'tired', near: 'offerRight' } },
          },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'নিজের বা কাছের কারও মধ্যে এমন কিছু দেখছেন?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'ছাড়তে চাই, বারবার আটকে যাই',
            cue: { view: 'pull', stage: { ...grey, glow: ['pull', 'hold'], poses: { hero: 'blank' } } },
            reply: 'এটাই আসক্তির চেনা চেহারা। এর চিকিৎসা আছে।',
            evidence: ['nida-misuse', 'nida-treatment'],
          },
          {
            text: 'ঘুম, খাওয়া, মেজাজ সব এলোমেলো',
            cue: { view: 'face', stage: { ...grey, poses: { hero: 'awake' } } },
            reply: 'শরীর আর মন দুটোই ধকলে আছে। ডাক্তারকে খুলে বলুন।',
            evidence: ['nida-treatment', 'nhs-drug-help'],
          },
          {
            text: 'টাকা বা জিনিস মেলে না, কথাও লুকায়',
            cue: { view: 'near', stage: { mood: 0.5, glow: [], poses: { hero: 'tired', near: 'toRight' } } },
            reply: 'শুধু এটুকু দেখে নিশ্চিত হওয়া যায় না। শান্ত সময়ে জিজ্ঞেস করুন।',
            evidence: ['nhs-drug-families', 'frank-child'],
          },
          {
            text: 'আমার এমন হয় না',
            cue: { view: 'road', stage: { ...clear, away: [], glow: [], poses: { hero: 'sit', near: 'toRight' } } },
            reply: 'তাহলে পাশের কারও জন্য দেখুন। আপনার কথাটা কাজে লাগতে পারে।',
            evidence: ['nhs-drug-families'],
          },
        ],
      },
    },
    {
      id: 'cb-brain',
      title: 'পাকা হয়ে যাওয়া পথ',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'urban',
      state: start(
        'chhauni',
        'pull',
        { ...grey, away: everyone, glow: ['pull'], poses: { hero: 'storm', near: 'toRight' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'মাথার গভীরে আনন্দ আর অভ্যাসের একটা পথ আছে।', ev: ['nida-brain'], cue: moment('pull', { ease: 6 }) },
        {
          text: 'নেশা পথটা এত চওড়া করে, অন্য কিছুতে আর আনন্দ লাগে না।',
          ev: ['nida-brain', ...sourcesOf('little-pull')],
          cue: moment('little-pull'),
        },
        { text: 'না পেলে অস্থিরতার জায়গাটা জেগে ওঠে।', ev: ['nida-brain'], cue: moment('alarm-brain') },
        {
          text: 'আর সামনের অংশ, যে বলে “থামো”, তার জোর কমে যায়।',
          ev: ['nida-brain', 'nida-misuse'],
          cue: moment('thinking-dims', { highlight: ['prefrontal'], labels: ['prefrontal'] }),
        },
        {
          text: 'তাই শুধু ইচ্ছার জোরে হয় না। এটা চরিত্রের দোষ নয়।',
          ev: ['nida-misuse'],
          cue: leave(
            'hero',
            { mood: 0.55, stretch: 0.2, glow: ['eased', 'hold'], poses: { hero: 'ground', near: 'toRight' } },
            { body: 'easing' },
          ),
        },
        {
          text: 'চিকিৎসা আর সময়ে নতুন অভ্যাস তৈরি হতে পারে। মস্তিষ্কও কিছুটা সামলে উঠতে পারে।',
          ev: ['nida-treatment'],
          cue: { view: 'pull', ease: 6, physiology: calm, stage: { mood: 0.3 } },
        },
      ],
      note: 'পথ আর আলো উপমা। কার কতটা বদলায়, তা এক রকম নয়।',
    },
    {
      id: 'cb-mother',
      title: 'মা যা বলতে পারেন',
      beat: 'companion',
      lens: 'outside',
      setting: 'urban',
      state: start('chhauni', 'crowd', { mood: 0.5, stare: 0.7, poses: { hero: 'ashamed', near: 'toRight' } }, { physiology: rising }),
      segments: [
        { text: 'লোকে বলে, নেশাখোর। শফিক মাথা তোলে না।', ev: [], cue: { ease: 5 } },
        {
          text: 'লজ্জায় সে আরও লুকায়। সাহায্য চাইতে দেরি হয়।',
          ev: ['nida-misuse', 'nida-stigma'],
          cue: { view: 'face', stage: { poses: { hero: 'ashamed', near: 'toRight' }, thoughts: ['আমি শেষ'] } },
        },
        {
          text: 'মা দেখেন, ছেলে শুকিয়ে গেছে। চোখে চোখ রাখে না।',
          ev: [],
          cue: { view: 'near', stage: { stare: 0, thoughts: [], away: everyone } },
        },
        {
          text: 'মায়েরও ঘুম নেই। তাঁরও কারও সঙ্গে কথা বলা দরকার।',
          ev: ['nhs-drug-families'],
          cue: { view: 'pair', stage: { poses: { hero: 'tired', near: 'sit' } } },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'মা কোন কথাটা বললে শফিক ফিরতে পারে?',
        options: [
          {
            text: 'তোর জন্য মুখ দেখাতে পারি না। বেরিয়ে যা।',
            fits: false,
            cue: { view: 'pair', stage: { ...grey, glow: ['pull'], poses: { hero: 'storm', near: 'sit' } } },
            reply: 'কষ্ট থেকেই বলা। কিন্তু একা থাকলে আবার শুরু হওয়ার ঝুঁকি বাড়ে।',
            evidence: ['maehira-2013'],
          },
          {
            text: 'তোকে ছাড়ব না। টাকা দেব না, ডাক্তারের কাছে নেব।',
            fits: true,
            cue: {
              view: 'pair',
              stage: { ...clear, away: everyone, glow: ['hold', 'near'], poses: { hero: 'toLeft', near: 'offerRight' } },
            },
            reply: 'মানুষটাকে ধরে রাখা, নেশাকে নয়। দুটোই একসঙ্গে বলা যায়।',
            evidence: ['nhs-drug-families', 'adfam-enabling'],
          },
          {
            text: 'এই নে টাকা। শুধু আর চেঁচাস না।',
            fits: false,
            cue: { view: 'pull', stage: { ...grey, glow: ['pull'], poses: { hero: 'flee', near: 'shrug' } } },
            reply: 'আজকের ঝগড়া থামে, নেশাটা চলতেই থাকে। মারধরের ভয় থাকলে আগে নিজে নিরাপদে যান।',
            evidence: ['adfam-enabling'],
          },
        ],
      },
    },
    {
      id: 'cb-belief',
      title: 'বেঁধে রাখলে?',
      beat: 'belief',
      lens: 'outside',
      setting: 'urban',
      state: start('chhauni', 'crowd', { mood: 0.35, stare: 0.4, poses: { hero: 'tired', near: 'toRight' } }, { physiology: rising }),
      segments: [
        { text: 'কেউ বলে, ইচ্ছা থাকলেই ছাড়া যায়।', ev: [], cue: { view: 'crowd' } },
        { text: 'কেউ বলে, বেঁধে পেটালে ঠিক হবে।', ev: [], cue: { view: 'wide', stage: { stare: 0.7 } } },
        {
          text: 'না। মারধর চিকিৎসা নয়, অপরাধ হতে পারে।',
          ev: ['who-compulsory-2020', 'bd-penal-hurt', 'dailystar-rehab-2020'],
          cue: { view: 'pair', stage: { stare: 0, away: everyone, poses: { hero: 'tired', near: 'offerRight' } } },
        },
        { text: 'জোর করে আটকে রাখলে উপকার হয়, এমন প্রমাণ মেলেনি।', ev: ['who-compulsory-2020'], cue: { view: 'hero' } },
        {
          text: 'কেন্দ্র বাছার আগে দেখুন, লাইসেন্স আছে? মনোরোগ চিকিৎসক আছেন?',
          ev: ['dailystar-rehab-2020'],
          cue: { view: 'gate', stage: { mood: 0.1, glow: ['gate'] } },
        },
        {
          text: 'পরিবারকে দেখা করতে না দিলে, গায়ে হাত তুললে, বেঁধে রাখলে, সেখানে রাখবেন না।',
          ev: ['dailystar-rehab-2020', 'who-compulsory-2020'],
          cue: { view: 'near', stage: { glow: [] } },
        },
        {
          text: 'দোয়া, তওবা মনকে জোর দেয়। সঙ্গে চিকিৎসাও চলুক।',
          ev: [],
          cue: { view: 'pair', physiology: calm, stage: { mood: 0, poses: { hero: 'belly', near: 'toRight' } } },
        },
      ],
    },
    {
      id: 'cb-steps',
      title: 'রাস্তা পার হওয়া',
      beat: 'steps',
      lens: 'inside',
      setting: 'urban',
      state: start(
        'chhauni',
        'pair',
        { mood: 0.3, away: everyone, glow: ['eased', 'hold'], poses: { hero: 'ground', near: 'toRight' } },
        { physiology: rising },
      ),
      segments: [
        {
          text: 'টান উঠলে আগে একটা ধীর শ্বাস। মায়ের পাশে বসে থাকা।',
          ev: ['nhs-breathing'],
          cue: { view: 'hero', ease: 6, stage: { poses: { hero: 'belly', near: 'toRight' } } },
        },
        { text: 'রাস্তার ওপারে সরকারি হাসপাতালের গেট।', ev: ['nhs-drug-help'], cue: { view: 'road', ease: 5, stage: { glow: ['gate'] } } },
        {
          text: 'এক লাফে নয়। পাঁচটা দাগ, এক এক করে।',
          ev: ['nida-treatment'],
          cue: { view: 'path', ease: 5, stage: { mood: 0.2, glow: [] } },
        },
      ],
      interaction: {
        type: 'touch',
        prompt: 'সাদা দাগগুলো স্পর্শ করে শফিকের জন্য পথ বানান।',
        note: 'পথটা উপমা। কার আগে কোনটা লাগবে, ডাক্তার বলবেন।',
        done: 'গেট খুলে গেল। প্রতিদিন একটা দাগ।',
        cue: {
          view: 'path',
          physiology: calm,
          stage: { ...clear, away: everyone, glow: ['gate'], poses: { hero: 'notice', near: 'toRight' } },
        },
        from: { mood: 0.45 },
        spots: [
          {
            mark: 'doctor',
            name: 'ডাক্তারের সঙ্গে শুরু',
            reply: 'কীভাবে নিরাপদে ছাড়বেন, তিনি ঠিক করবেন। দরকারে ভর্তি।',
            evidence: ['nhs-drug-help', 'nhs-alcohol-2026'],
          },
          { mark: 'talk', name: 'কাউন্সেলিং', reply: 'টান উঠলে কী করব, কথা বলে শেখা যায়।', evidence: ['nhs-drug-help', 'nida-treatment'] },
          {
            mark: 'family',
            name: 'ঘরের মানুষ',
            reply: 'এক বাটি ভাত, একটু পাশে বসা। পরিবার সত্যিই ভূমিকা রাখে।',
            evidence: ['nhs-drug-families', 'maehira-2013'],
          },
          {
            mark: 'work',
            name: 'কাজ আর রুটিন',
            reply: 'দিনের কাজ, খেলা, ঘুমের সময়। ফাঁকা সময়টা ভরে ওঠে।',
            evidence: ['nida-treatment', 'nida-principles-2018'],
          },
          {
            mark: 'again',
            name: 'লম্বা সময়ের দেখা',
            reply: 'শুধু কয়েক দিন আটকে থাকা যথেষ্ট নয়। মাসের পর মাস যোগাযোগ রাখুন।',
            evidence: ['nida-treatment', 'nida-principles-2018'],
          },
        ],
      },
    },
    {
      id: 'cb-again',
      title: 'আবার শুরু হলে',
      beat: 'aftermath',
      lens: 'outside',
      setting: 'urban',
      state: start(
        'chhauni',
        'pair',
        { mood: 0.5, away: everyone, glow: ['pull', 'hold'], poses: { hero: 'low', near: 'toRight' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'অনেকেরই আবার শুরু হয়ে যায়। সব শেষ নয়।', ev: ['nida-treatment', 'maehira-2013'], cue: { ease: 5 } },
        {
          text: 'এটা ইশারা, চিকিৎসাটা একটু বদলাতে হবে।',
          ev: ['nida-treatment'],
          cue: { view: 'near', stage: { glow: ['hold'], poses: { hero: 'tired', near: 'offerRight' } } },
        },
        { text: 'একটা কথা পরিবারেরও জানা দরকার। কিছুদিন ছেড়ে থাকার পর শরীর আর আগের মতো সইতে পারে না।', ev: ['nida-treatment'], cue: { view: 'hero' } },
        { text: 'তখন আবার নিলে মৃত্যুও হতে পারে।', ev: ['nida-treatment'], cue: { view: 'pair', ease: 5 } },
        {
          text: 'ডাকলে সাড়া নেই, শ্বাস ধীর বা বন্ধ, খিঁচুনি, ঠোঁট নীল। এখনই ৯৯৯।',
          ev: ['bd-999', 'frank-emergency'],
          cue: { overlay: 'emergency' },
        },
        {
          text: 'শ্বাস চললে কাত করে শোয়ান। শ্বাস বন্ধ হলে বুকে চাপ দেওয়া শুরু করুন। একা রাখবেন না।',
          ev: ['frank-emergency'],
          cue: { view: 'near', overlay: 'emergency' },
        },
        { text: 'কী হয়েছে, ডাক্তারকে সত্যিটা বলুন। বকাঝকা পরে।', ev: ['frank-emergency'], cue: { view: 'pair' } },
      ],
    },
    {
      id: 'cb-help',
      title: 'গেটের ভেতরে',
      beat: 'help',
      lens: 'outside',
      setting: 'any',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'এখানে বিচার হয় না। কী নেন, কত দিন, খুলে বলুন।', ev: ['nhs-drug-help'], ...doctor, cue: { view: 'talk' } },
        {
          text: 'চিকিৎসা আছে। কারও কাউন্সেলিং, কারও ওষুধও লাগে, আমার দেখাশোনায়।',
          ev: ['nida-treatment', 'nhs-drug-help'],
          ...doctor,
          cue: { view: 'doctor' },
        },
        {
          text: 'মনোরোগ বিশেষজ্ঞ, মনোবিজ্ঞানী, বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন।',
          ev: ['nhs-drug-help'],
          cue: { view: 'door', stage: { glow: ['door'] } },
        },
        {
          text: 'যত আগে, তত ভালো। শরীর, কাজ, সম্পর্ক বাঁচানোর সুযোগ থাকে।',
          ev: ['nida-misuse', 'nida-principles-2018'],
          cue: { view: 'pair', stage: { glow: [] } },
        },
        {
          id: 'cb-help-4b',
          text: 'কিশোর বয়সে মস্তিষ্ক গড়ে ওঠা শেষ হয় না। তখন শুরু হলে আসক্তির ঝুঁকি বেশি।',
          ev: ['nida-teen-brain'],
          cue: { view: 'talk' },
        },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'pair', overlay: 'alone' },
        },
      ],
    },
    {
      id: 'cb-close',
      title: 'রং ফেরে',
      beat: 'hope',
      lens: 'outside',
      setting: 'urban',
      state: start('chhauni', 'pair', { mood: 0.35, away: everyone, glow: ['eased', 'hold'], poses: { hero: 'sit', near: 'toRight' } }),
      segments: [
        { text: 'কয়েক মাস পর। একই ছাউনি।', ev: [], cue: { ease: 5 } },
        {
          text: 'টান এখনো আসে। আজও আসবে হয়তো।',
          ev: ['nida-treatment'],
          ...inner,
          cue: { view: 'hero', stage: { poses: { hero: 'belly', near: 'toRight' } } },
        },
        {
          text: 'আজকের দিনটা পার করব।',
          ev: [],
          ...inner,
          cue: { view: 'face', physiology: calm, stage: { mood: 0.15, glow: ['hold'], poses: { hero: 'gaze', near: 'toRight' } } },
        },
        {
          text: 'বোন এসে দাঁড়িয়েছে। কিছু বলেনি। এসেছে।',
          ev: [],
          cue: {
            view: 'wide',
            ease: 6,
            stage: { ...clear, away: ['friend', 'boss'], poses: { hero: 'toLeft', near: 'toRight', sister: 'wonder' } },
          },
        },
        {
          text: 'চল বাবা, আজ তোর ডাক্তারের দিন।',
          ev: ['nida-treatment'],
          ...mother,
          cue: {
            view: 'path',
            ease: 6,
            parts: outside,
            stage: { glow: ['path'], poses: { hero: 'notice', near: 'toRight', sister: 'wonder' } },
          },
        },
      ],
    },
  ],
  casting: { chamber: { hero: 'sohel', near: 'khala' } },
  keyTerms: [
    {
      term: 'আসক্তি',
      en: 'Addiction, substance use disorder',
      meaning: 'ক্ষতি জেনেও বারবার নেওয়া, থামাতে না পারা। মস্তিষ্কের চাওয়া আর থামার জায়গায় বদল আসে। চিকিৎসা আছে।',
      evidence: ['nida-misuse', 'nida-brain'],
    },
    {
      term: 'ছাড়ার কষ্ট',
      en: 'Withdrawal',
      meaning: 'না পেলে শরীর ও মনের সাড়া: কাঁপুনি, ঘাম, ঘুমহীনতা, অস্থিরতা। কিছু ক্ষেত্রে বিপজ্জনক, তাই ডাক্তার লাগে।',
      evidence: ['nhs-alcohol-2026', 'nida-treatment'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'আবার শুরু হয়ে গেলে এর মানে কী?',
      options: ['চিকিৎসাটা একটু বদলাতে হবে', 'ছেলেটা আর ফিরবে না', 'আরও শক্ত করে বাঁধতে হবে'],
      answer: 0,
      explain: 'আবার শুরু হওয়া অনেকের হয়। ডাক্তারের কাছে ফিরলে চিকিৎসা নতুন করে সাজানো যায়।',
      scene: 'cb-again',
      evidence: ['nida-treatment'],
    },
    {
      id: 'q2',
      question: 'ডাকলে সাড়া নেই, শ্বাস খুব ধীর। কী করবেন?',
      options: ['সকাল পর্যন্ত দেখবেন', 'এখনই ৯৯৯, পাশে থাকবেন', 'পাড়ার লোকের ভয়ে চুপ থাকবেন'],
      answer: 1,
      explain: 'এটা জরুরি। শ্বাস চললে এক পাশে কাত করে শোয়ান, পাশে থাকুন।',
      scene: 'cb-again',
      evidence: ['bd-999', 'frank-emergency'],
    },
  ],
  today: 1,
  summary: [
    { text: 'আটকে পড়া চরিত্রের দোষ নয়।', still: 'cb-inside-4' },
    { text: 'হঠাৎ একা নয়, ডাক্তারের সঙ্গে ছাড়ুন।', still: 'cb-body-5' },
    { text: 'মানুষটাকে ধরে রাখুন, নেশাকে নয়।', still: 'cb-mother-4' },
    { text: 'আবার শুরু হলে চিকিৎসা বদলান।', still: 'cb-again-2' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'কোনো মাদকের নাম, ছবি, পরিমাণ বা নেওয়ার উপায় নেই। বাড়িতে নিজে নিজে ছাড়ার ধাপও দেওয়া হয়নি, কারণ তা বিপজ্জনক হতে পারে।',
    'মৃত্যুর ঝুঁকির কথা বলা হয়েছে সতর্ক করতে, কোনো উপায় না জানিয়ে।',
    'মাদকদ্রব্য নিয়ন্ত্রণ অধিদপ্তরের নম্বর যাচাই করা যায়নি, তাই দেওয়া হয়নি। কোন কেন্দ্র নিরাপদ, বিশেষজ্ঞ দেখে ঠিক করবেন।',
    'সেরে ওঠার কোনো কথা দেওয়া হয়নি।',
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
    { version: '0.1.0', date: '2026-12-23', note: 'শফিকের গল্পের প্রথম খসড়া। চালিয়ে দেখা হয়নি। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' },
    { version: '0.2.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: cb-help-4b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
    { version: '0.3.0', date: '2026-12-24', note: 'ছবি পালিশ: টান, ঘুমহীন রাত আর ভয়ের জায়গা শরীরের ভেতরে, লজ্জা মুখে। তথ্যে নতুন কিছু নেই।' },
  ],
};
