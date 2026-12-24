// Authoring source: Nazma, first child on the way, a night of rain on a tin roof and the morning after.
// Script outline: research topic T07. People and lines are composed examples, and the app says so.
// The picture that carries it: one leak in the roof. Each strain is one drip more; a bowl fills from many, and someone can empty it.
import { back, brain, calm, inner, into, person, rising, start } from './shared.mjs';

const selim = { voice: 'companion', who: 'near' };
const elder = { voice: 'other', who: 'by' };
const nazma = { voice: 'other', who: 'hero' };
const doctor = { voice: 'other', who: 'doctor' };
/** Both lie under their quilts. */
const abed = { away: ['hero', 'near'] };
/** She sits on the edge of the bed, he still sleeps behind her. */
const alone = { away: ['lying', 'near'], poses: { hero: 'belly' } };
/** He has woken and sits beside her. */
const both = { away: ['lying', 'sleeper'] };

export default {
  schemaVersion: '1.1.0',
  id: 'pregnancy',
  version: '0.4.0',
  title: 'গর্ভাবস্থা',
  subtitle: 'নাজমার ঘর',
  audience: 'যিনি মা হতে চলেছেন, আর যাঁরা তাঁর স্বামী, শাশুড়ি, মা, বোন',
  ages: ['teen', 'adult'],
  contentNote: 'গর্ভাবস্থার ভয় আর জরুরি লক্ষণের কথা আছে। প্রসব বা রক্ত দেখানো হয় না। নাজমা ও সেলিম বানানো চরিত্র।',
  objectives: ['গর্ভাবস্থায় মন কেন দোলে', 'আগে থেকে কী কী ঠিক রাখবেন', 'কোন লক্ষণে তখনই হাসপাতাল'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি কারও রোগ নির্ণয় করে না। জরুরি লক্ষণের তালিকা একজন প্রসূতি চিকিৎসক এখনো মেলাননি।',
  scenes: [
    {
      id: 'pr-onset', title: 'টিনের চালে বৃষ্টি', beat: 'onset', lens: 'outside', setting: 'rural',
      state: start('brishti', 'wide', { ...abed, stretch: 0 }),
      segments: [
        { text: 'রাত দুইটা। টিনের চালে বৃষ্টি।', ev: [], cue: { ease: 4 } },
        { text: 'নাজমা পাশ ফিরে শুয়ে আছে। ঘুম আসে না।', ev: [], cue: { view: 'lying' } },
        { text: 'তার প্রথম সন্তান আসছে।', ev: [], cue: { view: 'cheek' } },
        { text: 'সে উঠে বসে। হাতটা পেটের ওপর।', ev: [], cue: { view: 'seat', stage: { ...alone } } },
        { text: 'চালে একটা ফুটো। টুপ করে এক ফোঁটা পানি পড়ে।', ev: [], cue: { view: 'leak', ease: 5 } },
      ],
    },
    {
      id: 'pr-body', title: 'শরীরে নতুন মানুষ', beat: 'body', lens: 'inside', setting: 'rural',
      state: start('brishti', 'seat', { ...alone, poses: { hero: 'tired' } }),
      segments: [
        { text: 'বমি ভাব।', ev: ['nhs-preg-vomit'], cue: { stage: { poses: { hero: 'throat' } } } },
        { id: 'pr-body-1b', text: 'সারা দিন ক্লান্তি।', ev: ['nhs-preg-tired'], cue: { view: 'leak', ease: 6, stage: { poses: { hero: 'low' } } } },
        { text: 'রাতে ঘুম ভাঙে। অদ্ভুত স্বপ্নও আসে।', ev: ['nhs-preg-tired'], cue: { view: 'face', stage: { poses: { hero: 'awake' } } } },
        { text: 'চলুন, আলতো করে ভেতরে যাই।', ev: [], cue: { view: 'belly', ease: 6, stage: { inside: 1, glow: ['belly'], poses: { hero: 'belly' } } } },
        { text: 'ছোট্ট একটা হৃদয়। মায়ের হৃদয়ের চেয়ে দ্রুত চলে।', ev: ['leeds-fetal-heart'] },
        { text: 'চব্বিশ সপ্তাহের কাছাকাছি সে মায়ের বুকের শব্দ শুনতে পায়।', ev: ['nhsinform-weeks'], cue: { ...into('person', person, { glow: ['belly'] }), highlight: ['heart-ventricles'], labels: ['heart-ventricles'], ease: 5 } },
        { text: 'পানিও পেটে না থাকলে, বা মাথা ঘুরে পড়ার মতো হলে আজই ডাক্তার।', ev: ['nhs-preg-vomit'], cue: { ...back('seat', { glow: [], poses: { hero: 'cramp' } }), labels: [] } },
      ],
      interaction: {
        type: 'recognise', prompt: 'আপনার শরীর এখন কী বলছে?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        cue: { view: 'seat', stage: { poses: { hero: 'belly' } } },
        options: [
          { text: 'বমি লাগে', cue: { view: 'seat', stage: { poses: { hero: 'tired' } } }, reply: 'অনেকেরই লাগে। বেশির ভাগের ১৬ থেকে ২০ সপ্তাহে কমে।', evidence: ['nhs-preg-vomit'] },
          { text: 'ঘুম হয় না', cue: { view: 'face' }, reply: 'পাশ ফিরে শোয়া সবচেয়ে নিরাপদ। পেটের নিচে একটা বালিশ দিয়ে দেখুন।', evidence: ['nhs-preg-tired'] },
          { text: 'কান্না পায়', cue: { view: 'face', stage: { mood: 0.15 } }, reply: 'শরীর বদলালে মনও দোলে। রোজ এমন হলে ডাক্তারকে বলুন।', evidence: ['nhs-preg-tired', 'nhs-preg-mind'] },
          { text: 'তেমন কিছু না', cue: { view: 'belly' }, reply: 'সবার এক রকম হয় না। সেটাও ঠিক আছে।', evidence: ['nhs-preg-tired'] },
        ],
      },
    },
    {
      id: 'pr-drops', title: 'একটা একটা ফোঁটা', beat: 'thoughts', lens: 'inside', setting: 'rural',
      state: start('brishti', 'leak', { ...alone, stretch: 0, mood: 0.1 }, { physiology: rising }),
      segments: [
        { text: 'বাচ্চা ঠিক আছে তো?', ev: [], ...inner, cue: { stage: { stretch: 0.34, thoughts: ['ঠিক আছে তো?'] } } },
        { text: 'প্রসবের দিন কী হবে?', ev: [], ...inner, cue: { view: 'face', stage: { stretch: 0.67, thoughts: ['ঠিক আছে তো?', 'কী হবে?'], poses: { hero: 'absent' } } } },
        { text: 'মেয়ে হলে সবাই কী বলবে?', ev: [], ...inner, cue: { view: 'leak', stage: { stretch: 1, mood: 0.25, thoughts: ['ঠিক আছে তো?', 'কী হবে?', 'কী বলবে?'] } } },
        { text: 'এক ফোঁটায় বাটি ভরে না। অনেক ফোঁটায় ভরে।', ev: [], cue: { view: 'pot', ease: 5, stage: { thoughts: [] } } },
        { text: 'গর্ভাবস্থায় এমন ভয় অনেক মায়ের মনে আসে।', ev: ['nhs-preg-mind', 'nasreen-2011'], cue: { view: 'seat', stage: { poses: { hero: 'ground' } } } },
        { text: 'ভয় পাওয়া মানে খারাপ মা হওয়া নয়।', ev: ['nhs-preg-mind'], cue: { view: 'face', stage: { mood: 0.05 } } },
      ],
    },
    {
      id: 'pr-brain', title: 'মন কেন দোলে', beat: 'clear-thinking', lens: 'inside', setting: 'rural',
      state: start('brishti', 'belly', { ...alone, stretch: 1, inside: 1, glow: ['belly'] }, { physiology: { ...calm, heartRate: 84 } }),
      segments: [
        { text: 'গর্ভফুল থেকে হরমোন আসে। নাম ইস্ট্রোজেন আর প্রোজেস্টেরন।', ev: ['oregon-pregnancy'] },
        { text: 'মস্তিষ্কের নিচের ছোট্ট এই গ্রন্থিও বড় হয়। হরমোন বাড়ায়।', ev: ['oregon-pregnancy'], cue: { ...into('brain', { ...brain, hypothalamus: 'solid' }, { glow: [] }), cut: 0.7, highlight: ['pituitary'], labels: ['pituitary'], ease: 5 } },
        { text: 'শরীরে রক্ত বাড়ে। মায়ের হৃদয়ও একটু জোরে চলে।', ev: ['oregon-pregnancy'], cue: { ...into('person', person, { glow: ['belly'] }), cut: 0, highlight: ['heart-ventricles'], labels: ['heart-ventricles'] } },
        { text: 'হরমোনের এই বদলে ক্লান্তি আসে, বমি লাগে, অল্পতেই কান্না পায়।', ev: ['nhs-preg-tired'], cue: { ...back('face', { glow: ['hot-eyes'], mood: 0.2, poses: { hero: 'low' } }), highlight: [], labels: [], ease: 5 } },
        { text: 'ঘুম কম হলে মস্তিষ্কের ভয়ের জায়গা বেশি সাড়া দেয়।', ev: ['goldstein-2013', 'motomura-2013'], cue: { ...into('network', brain, { glow: [] }), cut: 1, paths: ['threat-network'], highlight: ['amygdala', 'insula'], labels: ['amygdala'], ease: 5 } },
        { text: 'হরমোন, কম ঘুম, দুশ্চিন্তা। তিনটা ফোঁটা একসঙ্গে পড়ে।', ev: ['mind-perinatal', 'nhs-preg-tired'], cue: { ...back('leak', { glow: [], stretch: 1 }), labels: [] } },
        { text: 'সাধারণত কয়েকটা কারণ মিলে হয়। আপনার দোষ নয়।', ev: ['mind-perinatal', 'rcpsych-pnd-carers'], cue: { view: 'face', stage: { mood: 0, poses: { hero: 'sit' } } } },
      ],
      note: 'মস্তিষ্কের ছবিটা একটা ধারণা, আপনার মস্তিষ্কের ছবি নয়।',
    },
    {
      id: 'pr-outside', title: 'সবাই দেখে শুধু কান্না', beat: 'companion', lens: 'outside', setting: 'rural',
      state: start('brishti', 'pair', { ...both, stretch: 1, mood: 0.15, poses: { hero: 'belly', near: 'toRight' } }),
      segments: [
        { text: 'আজকাল অল্পতেই কাঁদো!', ev: [], ...selim, cue: { view: 'near' } },
        { text: 'সেলিম কান্নাটা দেখেছে। ভয়টা দেখেনি।', ev: [], cue: { view: 'pair', stage: { poses: { hero: 'ashamed' } } } },
        { text: 'বললে সবাই হাসবে।', ev: [], ...inner, cue: { view: 'face', stage: { mood: 0.25, thoughts: ['সবাই হাসবে'], poses: { hero: 'low' } } } },
        { text: 'তাই নাজমা চুপ করে থাকে। বাটিটা ভরতে থাকে।', ev: [], cue: { view: 'leak', stage: { thoughts: [] } } },
      ],
      interaction: {
        type: 'say', prompt: 'আপনি সেলিমের জায়গায় হলে কী বলতেন?',
        cue: { view: 'pair', stage: { ...both, thoughts: [], poses: { hero: 'belly', near: 'toRight' } } },
        options: [
          { text: 'এত ভাবো কেন?', fits: false, cue: { view: 'face', stage: { mood: 0.3 } }, reply: 'নাজমা ভাবে, ভয়টাই দোষ। আর বলে না।', evidence: ['nhs-helping-others'] },
          { text: 'কী ভয় লাগছে, আমাকে বলো।', fits: true, cue: { view: 'pair', stage: { mood: 0, stretch: 0.6, poses: { hero: 'tellLeft', near: 'toRight' } } }, reply: 'প্রশ্নটাই দরজা খুলে দেয়। এবার শুধু শুনুন।', evidence: ['nhs-helping-others', 'nhs-preg-mind'] },
          { text: 'সব মেয়েরই তো হয়।', fits: false, cue: { view: 'belly', stage: { mood: 0.3 } }, reply: 'কথাটা সত্যি হলেও এই মেয়েটা একা হয়ে যায়।', evidence: ['nhs-helping-others'] },
          { text: 'কাল চেকআপে আমিও যাব।', fits: true, cue: { view: 'near', stage: { mood: 0, stretch: 0.5, poses: { hero: 'toLeft', near: 'offerRight' } } }, reply: 'পাশে থাকলে ভরসা মেলে। গ্রামের গবেষণায়, ঘরের কাজে সাহায্য পাওয়া মায়েদের উদ্বেগ কম দেখা গেছে।', evidence: ['nasreen-2011', 'nhs-helping-others'] },
        ],
      },
    },
    {
      id: 'pr-belief', title: 'মুরব্বির কথা', beat: 'belief', lens: 'outside', setting: 'rural',
      state: start('sokal', 'three', { stretch: 1, poses: { hero: 'toRight', near: 'toRight', by: 'sit' } }),
      segments: [
        { text: 'সকাল। বৃষ্টি ধুয়ে গেছে।', ev: [], cue: { ease: 4 } },
        { text: 'গ্রহণের সময় বের হয়ো না, মা।', ev: [], ...elder, cue: { view: 'by' } },
        { text: 'কথাটায় মায়া আছে। তবে গ্রহণে পেটের বাচ্চার ক্ষতি হয় না।', ev: ['nasa-eclipse'], cue: { view: 'three' } },
        { text: 'খালি চোখে সূর্যের দিকে তাকাবেন না। সেটা সবার জন্য।', ev: ['nasa-eclipse'], cue: { view: 'door', stage: { away: ['hero', 'near', 'by'] } } },
        { text: 'কেউ বলেন, বেশি খেলে বাচ্চা বড় হয়ে যাবে।', ev: ['rangdin-food'], cue: { view: 'by', stage: { away: [] } } },
        { text: 'পুষ্টির খাবার ঠিকমতো দরকার। মা অপুষ্টিতে ভুগলে বাচ্চা কম ওজনের হতে পারে।', ev: ['who-preg-food'], cue: { view: 'belly', stage: { poses: { hero: 'belly' } } } },
        { text: 'ছেলে না মেয়ে, সেটা কেউ ঠিক করে না। মা-ও না, বাবা-ও না।', ev: ['thetech-sex'], cue: { view: 'pair', stage: { poses: { hero: 'toLeft' } } } },
        { text: 'মুরব্বির যত্নটা নিন। খাওয়া আর চিকিৎসা ডাক্তারের সঙ্গে মিলিয়ে নিন।', ev: ['who-preg-food', 'who-anc-2016'], cue: { view: 'three', stage: { poses: { hero: 'toRight' } } } },
      ],
    },
    {
      id: 'pr-say', title: 'ভয়টা মুখে আনা', beat: 'steps', lens: 'inside', setting: 'rural',
      state: start('brishti', 'pair', { ...both, stretch: 1, mood: 0.15, poses: { hero: 'belly', near: 'toRight' } }, { physiology: rising }),
      segments: [
        { text: 'আবার রাত। আবার বৃষ্টি। এবার নাজমা বলে ফেলে।', ev: [] },
        { text: 'আমার ভয় করে। মেয়ে হলে তুমি মন খারাপ করবে?', ev: [], ...nazma, cue: { view: 'face', stage: { poses: { hero: 'tellLeft' } } } },
        { text: 'ছেলে হোক, মেয়ে হোক, আমাদের সন্তান।', ev: [], ...selim, cue: { view: 'near', stage: { mood: 0, stretch: 0.6, poses: { hero: 'toLeft', near: 'offerRight' } } } },
        { text: 'ভয়টা মুখে আনলে মনের ভার একটু নামতে পারে।', ev: ['nhs-preg-mind'], cue: { view: 'pot', ease: 6, stage: { stretch: 0.2 } } },
        { text: 'এবার আস্তে শ্বাস ছাড়ি। জোর করে নয়।', ev: ['nhs-breathing'], cue: { ...into('breathing', { ...person, airways: 'solid', diaphragm: 'solid' }, { glow: [] }), highlight: ['diaphragm'], labels: ['diaphragm'], ease: 6 } },
      ],
      interaction: {
        type: 'settle', prompt: 'নাজমার সঙ্গে আস্তে শ্বাস ছাড়ুন। প্রতিবার একবার ছুঁয়ে দিন।',
        cue: { ...into('person', { ...person, airways: 'solid' }, { stretch: 0.1 }), highlight: [], labels: [] },
        done: 'বৃষ্টি এখনো আছে। বুকটা একটু হালকা।',
        note: 'ছবিটা আপনার ছোঁয়ায় চলে, আপনার শরীর মাপে না। মাথা ঘুরলে থামুন, নিজের মতো শ্বাস নিন।',
        rates: [98, 92, 86, 80, 76],
      },
    },
    {
      id: 'pr-ready', title: 'আগে থেকে ঠিক রাখা', beat: 'prepare', lens: 'outside', setting: 'rural',
      state: start('sokal', 'ready', { stretch: 1, away: ['by'], poses: { hero: 'belly', near: 'toRight' } }),
      segments: [
        { text: 'কোথায় যাব, কীভাবে যাব, কে সঙ্গে থাকবে। আগেই ঠিক করুন।', ev: ['who-birth-plan', 'dghs-danger'] },
        { text: 'প্রসবের সময় নিজের পছন্দের একজন পাশে থাকা ভালো।', ev: ['who-companion'], cue: { view: 'pair', stage: { poses: { hero: 'toLeft' } } } },
        { text: 'কী হবে তা জানা যায় না। কী করব, তা ঠিক রাখা যায়।', ev: [], cue: { view: 'things' } },
      ],
      interaction: {
        type: 'touch', prompt: 'ছয়টা জিনিস ছুঁয়ে দিন। একে একে সব তৈরি হবে।',
        done: 'সব হাতের কাছে। ভ্যানটাও দরজায়।',
        note: 'আপনার এলাকার হাসপাতাল আর গাড়ির নম্বর আজই লিখে রাখুন।',
        cue: { view: 'ready', stage: { away: ['by'], poses: { hero: 'belly', near: 'toRight' } } },
        from: { stretch: 1 },
        spots: [
          { mark: 'card', name: 'চেকআপের কার্ড', reply: 'কমপক্ষে চারবার চেকআপ। কার্ডটা সঙ্গে রাখুন।', evidence: ['dghs-danger', 'who-anc-2016'], cue: { view: 'things' } },
          { mark: 'bank', name: 'টাকা', reply: 'কত খরচ হতে পারে, জেনে একটু একটু করে জমান।', evidence: ['who-birth-plan'], cue: { view: 'things' } },
          { mark: 'phone', name: 'ফোন নম্বর', reply: 'হাসপাতাল, স্বাস্থ্যকর্মী আর গাড়ির নম্বর লিখে রাখুন।', evidence: ['who-birth-plan'], cue: { view: 'things' } },
          { mark: 'bag', name: 'ব্যাগ', reply: 'বাচ্চাকে মোছা আর জড়ানোর পরিষ্কার কাপড়।', evidence: ['who-birth-plan'], cue: { view: 'ready' } },
          { mark: 'van', name: 'গাড়ি', reply: 'কার গাড়ি, আগে বলে রাখুন। রাতেও যেন আসে।', evidence: ['who-birth-plan', 'dghs-danger'], cue: { view: 'ready' } },
          { mark: 'near', name: 'সঙ্গের মানুষ', reply: 'প্রসবের সময় কে পাশে থাকবে, আগেই ঠিক করে রাখুন।', evidence: ['who-companion', 'who-birth-plan'], cue: { view: 'ready' } },
        ],
      },
    },
    {
      id: 'pr-help', title: 'মনের কথাও ডাক্তারকে', beat: 'help', lens: 'outside', setting: 'rural',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'প্রেশার মাপি। আপনার মনের খবরটাও বলুন।', ev: ['nhs-preg-mind'], ...doctor, cue: { view: 'doctor' } },
        { text: 'গর্ভাবস্থায় মনের কষ্ট হয় অনেকের। এর চিকিৎসা আছে।', ev: ['who-maternal-mind'], cue: { view: 'pair' } },
        { text: 'রোজ কান্না, কিছুই ভালো না লাগা, ভয়ে দিন আটকে গেলে দেরি নয়।', ev: ['nhs-preg-mind', 'nhs-preg-tired', 'nhs-gad'], cue: { view: 'face' } },
        { id: 'pr-help-3b', text: 'তীব্র কষ্ট ফেলে রাখলে মায়ের বিপদ হতে পারে। তাই লজ্জা নয়, এই চেকআপেই বলুন।', ev: ['who-perinatal', 'who-maternal-mind'], cue: { view: 'pair' } },
        { id: 'pr-help-3c', text: 'মা নিজেই কিশোরী হলে শরীরের ঝুঁকি বেশি। তাঁকে একা চেকআপে পাঠাবেন না।', ev: ['who-adolescent-pregnancy'], cue: { view: 'face' } },
        { text: 'কথা বলে চিকিৎসা আছে। ওষুধ লাগলে ডাক্তার বুঝে দেন।', ev: ['nhs-preg-mind'], cue: { view: 'talk' } },
        { text: 'নিজে নিজে ওষুধ শুরু করবেন না। চলতি ওষুধ হঠাৎ বন্ধও নয়।', ev: ['nhs-preg-mind'], cue: { view: 'doctor' } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts', 'who-maternal-mind'], cue: { view: 'pair', overlay: 'alone' } },
      ],
    },
    {
      id: 'pr-danger', title: 'এই লক্ষণে তখনই হাসপাতাল', beat: 'help', lens: 'outside', setting: 'rural',
      state: start('sokal', 'pair', { stretch: 0, away: ['by'], poses: { hero: 'belly', near: 'toRight' } }),
      segments: [
        { text: 'কয়েকটা লক্ষণ মনের ভয় নয়। তখন অপেক্ষা নয়।', ev: ['cdc-maternal', 'dghs-danger'] },
        { text: 'রক্ত যাওয়া বা পানি ভাঙা। খিঁচুনি।', ev: ['dghs-danger', 'cdc-maternal'], cue: { view: 'belly', stage: { poses: { hero: 'belly' } } } },
        { id: 'pr-danger-2b', text: 'তীব্র মাথাব্যথা। চোখে ঝাপসা দেখা।', ev: ['dghs-danger', 'cdc-maternal'], cue: { view: 'face', stage: { glow: ['hot-head'], poses: { hero: 'press' } } } },
        { text: 'জ্বর। বুকে ব্যথা। শ্বাসকষ্ট।', ev: ['cdc-maternal', 'dghs-danger'], cue: { view: 'pair', stage: { glow: ['hot-chest'], poses: { hero: 'brace' } } } },
        { id: 'pr-danger-3b', text: 'পেটে তীব্র ব্যথা। মুখ, হাত ফুলে যাওয়া।', ev: ['cdc-maternal', 'dghs-danger'], cue: { view: 'pair', stage: { glow: ['hot-belly'], poses: { hero: 'cramp' } } } },
        { text: 'বাচ্চার নড়াচড়া কমে গেলে বা থেমে গেলে কাল নয়, এখনই।', ev: ['nhs-baby-moves'], cue: { view: 'belly', stage: { glow: [], poses: { hero: 'belly' } } } },
        { text: 'সোজা হাসপাতাল। গাড়ি না পেলে ফোন করুন ৯৯৯।', ev: ['dghs-danger', 'bd-999'], cue: { view: 'door', overlay: 'emergency', stage: { glow: ['van'], away: ['hero', 'near', 'by'] } } },
      ],
      note: 'এসব লক্ষণে জীবনের ঝুঁকি থাকতে পারে। কারও অনুমতি বা সকালের জন্য অপেক্ষা নয়।',
    },
    {
      id: 'pr-close', title: 'ফোঁটা পড়বে, বাটি খালি হবে', beat: 'hope', lens: 'inside', setting: 'rural',
      state: start('brishti', 'leak', { ...both, stretch: 0, poses: { hero: 'toLeft', near: 'toRight' } }),
      segments: [
        { text: 'চালের ফুটো এখনো আছে। বাটিটা এখন দুজনে খালি করে।', ev: [], cue: { ease: 5 } },
        { text: 'ভয় পুরো যায়নি। নাজমা এখন একা নয়।', ev: [], cue: { view: 'pair' } },
        { text: 'এমন লাগলে আপনি দুর্বল নন। আপনি একা নন। সাহায্য আছে।', ev: ['nhs-preg-mind', 'who-maternal-mind'], cue: { view: 'face' } },
        { text: 'আজ একজনকে বলুন, আপনার ভয়টা কী।', ev: ['nhs-preg-mind'], cue: { view: 'belly', ease: 6, stage: { glow: ['belly'], poses: { hero: 'belly' } } } },
      ],
    },
  ],
  casting: { chamber: { hero: 'nazma', near: 'selim' } },
  keyTerms: [
    { term: 'গর্ভফুল', en: 'Placenta', meaning: 'জরায়ুর ভেতরে মা আর বাচ্চার মাঝের অংশ। এখান থেকে গর্ভাবস্থার হরমোনও আসে।', evidence: ['oregon-pregnancy'] },
    { term: 'প্রোজেস্টেরন', en: 'Progesterone', meaning: 'গর্ভাবস্থায় গর্ভফুল থেকে যে হরমোনগুলো আসে, তার একটা।', evidence: ['oregon-pregnancy'] },
    { term: 'গর্ভকালীন চেকআপ', en: 'Antenatal care', meaning: 'প্রসবের আগে মা ও বাচ্চার নিয়মিত পরীক্ষা। শরীরের সঙ্গে মনেরও।', evidence: ['who-anc-2016', 'dghs-danger', 'nhs-preg-mind'] },
  ],
  checks: [
    { id: 'q1', question: 'গর্ভাবস্থায় মন দোলে কেন?', options: ['মা দুর্বল বলে', 'হরমোন, কম ঘুম আর চিন্তা মিলে', 'শুধু হরমোনের জন্য'], answer: 1, explain: 'সাধারণত কয়েকটা কারণ মিলে হয়। মায়ের দোষ নয়।', scene: 'pr-brain', evidence: ['mind-perinatal', 'nhs-preg-tired', 'rcpsych-pnd-carers'] },
    { id: 'q2', question: 'সন্ধ্যা থেকে বাচ্চার নড়াচড়া কম। কী করবেন?', options: ['কাল সকাল পর্যন্ত দেখব', 'এখনই হাসপাতালে যাব', 'মিষ্টি খেয়ে শুয়ে পড়ব'], answer: 1, explain: 'নড়াচড়া কমলে পরের দিনের জন্য অপেক্ষা নয়।', scene: 'pr-danger', evidence: ['nhs-baby-moves'] },
  ],
  summary: [
    { text: 'ভয় পাওয়া মানে খারাপ মা হওয়া নয়।', still: 'pr-drops-6' },
    { text: 'ভয়টা মুখে বলুন।', still: 'pr-say-3' },
    { text: 'গাড়ি, টাকা, সঙ্গী আগে ঠিক রাখুন।', still: 'pr-ready-1' },
    { text: 'রক্ত, খিঁচুনি, নড়াচড়া কমা: এখনই হাসপাতাল।', still: 'pr-danger-5' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'জরুরি লক্ষণের তালিকা সরকারি ও আন্তর্জাতিক পাতা থেকে নেওয়া। কেউ দেখার আগে একজন প্রসূতি চিকিৎসক সরকারি তালিকার সঙ্গে মেলাবেন।',
    'পেটের ভেতরের দৃশ্য একটা আলো আর ছায়া। বাচ্চার আসল চেহারা বা মাপ নয়।',
    'শাশুড়ি বা স্বামীকে খারাপ মানুষ করে দেখানো হয়নি। বিশ্বাস নিয়ে কোনো ঠাট্টা নেই।',
    'যাঁর সন্তান হারানোর কষ্ট আছে, তাঁর জন্য এই গল্প ভারী হতে পারে। সেটা বিশেষজ্ঞ আগে দেখবেন।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'নাজমার গল্পের প্রথম খসড়া। কোড লেখা হয়েছে, চালিয়ে দেখা হয়নি। চিকিৎসা ও ভাষার দিক কোনো বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-23', note: 'ফেলে রাখলে কী হতে পারে, তা যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.3.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: pr-help-3c। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.4.0', date: '2026-12-24', note: 'দুর্বল দৃশ্য পালিশ: বমি ভাব, ক্লান্তি, খোলা চোখ আলাদা করে; ভেতর থেকে কান্নায় ফেরা; বিপদের লক্ষণ শরীরের জায়গা ধরে; দরজার ছবি যেখানে মুখে ঢুকে যেত তা ঠিক। কথা একই। বিশেষজ্ঞ দেখেননি।' }],
};
