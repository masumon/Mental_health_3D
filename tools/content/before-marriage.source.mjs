// Authoring source: Tania and Arif on the day the families meet. Two rooms, one wall, and a window that open talk makes wider.
// Script outline: research topic T05. People and lines are composed examples, and the app says so.
import { back, brain, high, inner, into, person, rising, start } from './shared.mjs';

const mother = { voice: 'companion', who: 'near' };
const aunt = { voice: 'other', who: 'aunt' };
const tania = { voice: 'other', who: 'hero' };
const arif = { voice: 'other', who: 'mate' };
const doctor = { voice: 'other', who: 'doctor' };
/** Arif is in the room twice over: dressing at the mirror, or on the chair by the wall. */
const mirror = { away: ['aunt', 'girl', 'mate'], stretch: 1, poses: { hero: 'wipe', near: 'sit', dress: 'ready', glass: 'ready' } };
const chair = { away: ['aunt', 'girl', 'dress', 'glass'], stretch: 1, poses: { hero: 'wipe', near: 'sit', mate: 'wipe' } };
const guests = { away: ['near', 'girl', 'mate'], stretch: 1, poses: { hero: 'wipe', aunt: 'wonder' } };
const together = { away: ['aunt', 'girl', 'dress', 'glass'], stretch: 0.6, mood: 0, poses: { hero: 'toRight', near: 'holdLeft', mate: 'sit' } };
/** The wedding tent of another evening. Masud holds the plate; Keya comes to stand beside him later. */
const asked = { away: ['near'], glow: ['nuri'], poses: { hero: 'heed' } };
const porch = { away: ['aunt', 'near', 'dress', 'glass'], stretch: 0.6, poses: { hero: 'sit', girl: 'lost' } };

export default {
  schemaVersion: '1.1.0',
  id: 'before-marriage',
  version: '0.5.0',
  title: 'বিয়ের আগে',
  subtitle: 'তানিয়া, আরিফ আর মাঝখানের দেয়াল',
  audience: 'যাঁর বিয়ের কথা চলছে, আর যাঁরা তাঁর মা, বাবা, ভাই, বোন',
  ages: ['teen', 'adult'],
  contentNote: 'বিয়ের চাপ, যৌতুক আর কম বয়সে বিয়ের কথা আছে। কোনো নির্যাতনের দৃশ্য নেই। বিয়ে হয়নি বলে খোঁটা শোনার দৃশ্যও আছে। তানিয়া, আরিফ, মাসুদ ও কেয়া বানানো চরিত্র।',
  objectives: ['বিয়ের কথা উঠলে শরীরে কী হয়', 'আগে কোন পাঁচটা কথা বলা যায়', 'কখন, কাকে জানাবেন'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। কাকে বা কখন বিয়ে করবেন, তা এই app বলে না। আইনের কথাগুলো একজন আইনজীবী এখনো মেলাননি।',
  scenes: [
    {
      id: 'bm-onset', title: 'আজ দেখতে আসবে', beat: 'onset', lens: 'outside', setting: 'rural',
      state: start('kone', 'house', { ...mirror }, { physiology: rising }),
      segments: [
        { text: 'সিলেটের একটা গ্রাম। আজ তানিয়াকে দেখতে আসবে।', ev: [], cue: { ease: 4 } },
        { text: 'চা, সেমাই, নতুন গামছা। বারান্দায় ভাড়া করা চেয়ার।', ev: [], cue: { view: 'tray' } },
        { text: 'একই সময়ে আরেক ঘরে আরিফ। সেও তৈরি হচ্ছে।', ev: [], cue: { view: 'his' } },
        { text: 'দুই ঘরে দুজন একইভাবে হাতের তালু মুছছে।', ev: [], cue: { view: 'both', ease: 5 } },
      ],
    },
    {
      id: 'bm-body', title: 'গলা শুকায়, পেট মোচড়ায়', beat: 'body', lens: 'inside', setting: 'rural',
      state: start('kone', 'palms', { ...mirror, mood: 0.1, glow: ['hot-palms'] }, { physiology: rising }),
      segments: [
        { text: 'তানিয়ার হাতের তালু ভেজা।', ev: ['nhs-anxiety-fear-panic', 'openstax-ans'] },
        { text: 'গলা শুকিয়ে কাঠ।', ev: ['nhs-dry-mouth'], cue: { view: 'body', stage: { glow: ['hot-throat'], poses: { hero: 'throat' } } } },
        { id: 'bm-body-4', text: 'বুকও একটু জোরে চলে।', ev: ['nhs-stress', 'mccorry-2007'], cue: { ...into('person', person, { ...mirror, glow: [], poses: { ...mirror.poses, hero: 'sit' } }), highlight: ['heart-ventricles'], labels: ['heart-ventricles'], physiology: high, ease: 4 } },
        { id: 'bm-body-3', text: 'পেটটা মোচড়ায়।', ev: ['nhs-stress', 'apa-stress'], cue: { ...back('body', { ...mirror, glow: ['hot-belly'], poses: { ...mirror.poses, hero: 'cramp' } }), highlight: [], labels: [], physiology: rising } },
        { id: 'bm-body-3b', text: 'সকাল থেকে কিছু মুখে দেয়নি।', ev: [], cue: { view: 'face', ease: 5, stage: { glow: [], poses: { hero: 'low' } } } },
      ],
      interaction: {
        type: 'recognise', prompt: 'বড় কোনো দিনের আগে আপনার শরীর কোথায় টের পায়?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        cue: { ...back('hers', { ...mirror, glow: [] }), labels: [], physiology: rising },
        options: [
          { text: 'গলা শুকায়', cue: { view: 'body', stage: { glow: ['hot-throat'], poses: { hero: 'throat' } } }, reply: 'অনেকেরই হয়। দু-এক চুমুক পানি খান, একটু বসুন।', evidence: ['nhs-dry-mouth'] },
          { text: 'পেট মোচড়ায়', cue: { view: 'body', stage: { glow: ['hot-belly'] } }, reply: 'চাপ পেটেও টের পাওয়া যায়। তানিয়ারও তাই।', evidence: ['nhs-stress', 'apa-stress'] },
          { text: 'হাত ঘামে', cue: { view: 'palms', stage: { glow: ['hot-palms'] } }, reply: 'শরীর সজাগ হলে ঘাম বাড়ে। দেয়ালের ওপাশেও একজন হাত মুছছে।', evidence: ['openstax-ans', 'nhs-anxiety-fear-panic'] },
          { text: 'কোথাও না', cue: { view: 'his' }, reply: 'সবার শরীর এক রকম বলে না। সেটাও ঠিক আছে।', evidence: ['nhs-stress'] },
        ],
      },
    },
    {
      id: 'bm-brain', title: 'দুজনের মনের কথা', beat: 'thoughts', lens: 'inside', setting: 'rural',
      state: start('kone', 'face', { ...mirror, mood: 0.2 }, { physiology: rising }),
      segments: [
        { text: 'আমার মত কেউ জিজ্ঞেস করবে?', ev: [], ...inner, cue: { stage: { thoughts: ['আমার মত?'] } } },
        { text: 'আমি পারব তো?', ev: [], voice: 'inner', who: 'dress', cue: { view: 'mirror', stage: { thoughts: ['পারব তো?'] } } },
        { text: 'বড় কিছু সামনে এলে মস্তিষ্ক শরীরকে তৈরি হতে বলে।', ev: ['apa-stress', 'mccorry-2007'], cue: { ...into('brain', { ...brain, hypothalamus: 'solid' }, mirror), cut: 0.6, highlight: ['hypothalamus'], labels: ['hypothalamus'] } },
        { text: 'সংকেত নামে বুকে, পেটে, হাতের তালুতে।', ev: ['openstax-ans', 'mccorry-2007'], cue: { ...into('person', { ...person, stomach: 'solid' }, mirror), cut: 0, highlight: ['heart-ventricles', 'stomach'], labels: [], paths: ['sympathetic'] } },
        { text: 'নতুন জীবনের আগে এমন একটু সজাগ হওয়া স্বাভাবিক।', ev: ['nhs-stress'], cue: { ...back('both', { ...mirror, mood: 0, thoughts: [] }), ease: 6 } },
        { text: 'শরীরের এই সাড়া হ্যাঁ-ও বলে না, না-ও বলে না।', ev: [], cue: { view: 'hers' } },
      ],
    },
    {
      id: 'bm-outside', title: 'সবাই ভাবে লজ্জা', beat: 'companion', lens: 'outside', setting: 'rural',
      state: start('kone', 'aunt', { ...guests }, { physiology: rising }),
      segments: [
        { text: 'মেয়ে আমাদের খুব লাজুক!', ev: [], ...aunt },
        { text: 'বাইরে থেকে দেখা যায় শুধু নিচু চোখ।', ev: [], cue: { view: 'face', stage: { poses: { hero: 'low' } } } },
        { text: 'প্রশ্নটা কেউ দেখে না।', ev: [], cue: { view: 'body', stage: { mood: 0.15, thoughts: ['আমার মত?'], poses: { hero: 'absent' } } } },
        { id: 'bm-outside-3b', text: 'কদিন ধরে সে কথা কম বলে। ভাতও সরিয়ে রাখে।', ev: [], cue: { view: 'hers', stage: { thoughts: [], away: ['near', 'girl', 'mate', 'aunt'], poses: { hero: 'ground' } } } },
        { id: 'bm-outside-3c', text: 'এত ভাব দেখাস কেন? নখরা রাখ তো।', ev: [], ...aunt, cue: { view: 'aunt', stage: { away: guests.away, poses: { hero: 'ashamed' } } } },
        { id: 'bm-outside-3d', text: 'এটা নখরা নয়। বড় সিদ্ধান্তের চাপ শরীরেও লাগে, পেটেও।', ev: ['nhs-stress', 'apa-stress'], cue: { ...into('belly', { ...person, stomach: 'solid', bowel: 'solid' }, { poses: { hero: 'sit' } }), highlight: ['stomach'], ease: 4 } },
        { text: 'আরিফকে দেখে সবাই বলে, ছেলে কত নিশ্চিন্ত।', ev: [], cue: { ...back('mirror', { ...guests, mood: 0.1, thoughts: [] }), highlight: [] } },
      ],
      interaction: {
        type: 'say', prompt: 'আপনি তানিয়ার মায়ের জায়গায় হলে কী বলতেন?',
        cue: { view: 'mother', stage: { ...mirror, mood: 0.1, thoughts: [], poses: { hero: 'wipe', near: 'toLeft' } } },
        options: [
          { text: 'চুপ করে বসে থাক। ওরা যেন কিছু না বোঝে।', fits: false, cue: { view: 'face', stage: { mood: 0.25, thoughts: ['আমার মত?'] } }, reply: 'কথাটা ভেতরেই আটকে থাকে। মত আর জানা হয় না।', evidence: ['nhs-helping-others'] },
          { text: 'তোর মনে কী চলছে, আমাকে বল।', fits: true, cue: { view: 'mother', stage: { mood: 0, poses: { hero: 'toRight', near: 'holdLeft' } } }, reply: 'আগে শোনা, পরে বলা। তানিয়া প্রথমবার চোখ তোলে।', evidence: ['nhs-helping-others'] },
          { text: 'সবারই তো বিয়ে হয়। এত ভাবার কী আছে?', fits: false, cue: { view: 'body', stage: { mood: 0.25, poses: { hero: 'wipe', near: 'sit' } } }, reply: 'ভাবনাটা কমে না। শুধু বলা বন্ধ হয়ে যায়।', evidence: ['nhs-helping-others'] },
          { text: 'চাইলে তোরা দুজন আগে একটু কথা বল।', fits: true, cue: { view: 'hers', stage: { mood: 0, stretch: 0.7, poses: { hero: 'toLeft', near: 'toLeft' } } }, reply: 'দেয়ালে ছোট্ট একটা জানালা খোলে।', evidence: ['aifs-2016'] },
        ],
      },
    },
    {
      id: 'bm-belief', title: 'বিয়ে হলেই সব ঠিক?', beat: 'belief', lens: 'outside', setting: 'rural',
      state: start('kone', 'aunt', { ...guests }),
      segments: [
        { text: 'মন খারাপ? বিয়ে হলেই সব ঠিক হয়ে যাবে।', ev: [], ...aunt },
        { text: 'খালা মায়া থেকেই বলেন। কথাটা অনেক ঘরে চলে।', ev: ['sharma-2013', 'sharma-2015'], cue: { view: 'hers' } },
        { text: 'তবে আগে থেকে থাকা কষ্ট শুধু বিয়েতে যায় না। কারও কারও বাড়ে।', ev: ['sharma-2013'], cue: { view: 'face', stage: { mood: 0.2, poses: { hero: 'absent' } } } },
        { text: 'তার জন্য দরকার চিকিৎসা। বিয়ে সেটার বদলে নয়।', ev: ['who-anxiety', 'sharma-2013'], cue: { view: 'green', stage: { mood: 0 } } },
        { text: 'মনের অসুখ নিয়েও বহু মানুষ সংসার করেন।', ev: ['sharma-2015'], cue: { ...back('both', { ...chair, mood: 0 }) } },
      ],
    },
    {
      id: 'bm-asked', title: 'তোরটা কবে?', beat: 'companion', lens: 'outside', setting: 'any',
      state: start('biye', 'wide', { ...asked, stretch: 0 }),
      segments: [
        { text: 'আরেক বিয়েবাড়ি। আরিফের চাচাতো ভাই মাসুদ এখনো বিয়ে করেনি।', ev: [] },
        { text: 'কী রে, তোরটা কবে?', ev: [], voice: 'other', who: 'by', cue: { view: 'aunt', ease: 4, stage: { stretch: 0.15 } } },
        { text: 'চাকরি তো আছে। সমস্যাটা কী?', ev: [], voice: 'other', who: 'two', cue: { view: 'two', ease: 4, stage: { stretch: 0.3 } } },
        { text: 'প্রতিটা প্রশ্নে থালায় একটা করে পাথর।', ev: [], cue: { view: 'nuri', ease: 5, stage: { stretch: 0.6 } } },
        { text: 'যে বলে, সে একবার বলে। যে শোনে, সে সারা সন্ধ্যা শোনে।', ev: [], cue: { view: 'nuri', stage: { stretch: 1 } } },
        { text: 'মাসুদ হাসে। কিন্তু পেট মোচড়ায়, খাবার আর নামে না।', ev: ['nhs-stress', 'apa-stress'], cue: { view: 'face', ease: 4, physiology: rising, stage: { mood: 0.2, thoughts: ['আমার কী দোষ?'] } } },
        { text: 'ছেলে বলে কেউ ভাবে না, তারও লাগে।', ev: [], cue: { view: 'front', stage: { thoughts: [] } } },
        { text: 'আমাকেও আজ সবাই এই একটা কথাই জিজ্ঞেস করেছে।', ev: [], voice: 'other', who: 'near', cue: { view: 'pair', ease: 5, stage: { away: [], poses: { hero: 'heed', near: 'hearLeft' } } } },
        { text: 'বিয়ে না হওয়া কোনো দোষ নয়, কোনো অসুখও নয়।', ev: [], cue: { view: 'pair', stage: { mood: 0.05 } } },
        { text: 'সময় হলে জানাব, খালা। মিষ্টিটা দারুণ হয়েছে।', ev: [], voice: 'other', who: 'hero', cue: { view: 'wide', ease: 5, stage: { stretch: 0.6, mood: 0 } } },
      ],
      interaction: {
        type: 'say', prompt: 'মাসুদ আর কেয়ার পাশে দাঁড়িয়ে আপনি কী বলবেন?',
        cue: { view: 'pair', stage: { ...asked, away: [], stretch: 0.6, thoughts: [], poses: { hero: 'heed', near: 'hearLeft' } } },
        options: [
          { text: 'আর দেরি করলে কেউ পাবি না।', fits: false, cue: { view: 'nuri', stage: { stretch: 1, mood: 0.2 } }, reply: 'আরও পাথর পড়ে। কথাটা তারা আগেই অনেকবার শুনেছে।', evidence: ['nhs-helping-others'] },
          { text: 'কাজ কেমন চলছে? অনেক দিন গল্প হয় না।', fits: true, cue: { view: 'nuri', stage: { stretch: 0.15, mood: 0 } }, reply: 'পাথর নামতে থাকে। বিয়ের খবর নয়, মানুষটার খবর নেওয়া হলো।', evidence: ['nhs-helping-others'] },
          { text: 'আমি তো ভালোর জন্যই বলি।', fits: false, cue: { view: 'face', stage: { stretch: 0.85, mood: 0.2 } }, reply: 'মায়া থেকে বলা কথাও বারবার শুনলে ভারী হয়।', evidence: ['nhs-helping-others'] },
          { text: 'খালা, আগে ওদের একটু খেতে দিন।', fits: true, cue: { view: 'pair', stage: { stretch: 0, mood: 0 } }, reply: 'পাশে দাঁড়াতে এতটুকুই লাগে।', evidence: ['nhs-helping-others'] },
        ],
      },
    },
    {
      id: 'bm-talk', title: 'দেয়ালে একটা জানালা', beat: 'steps', lens: 'inside', setting: 'rural',
      state: start('kone', 'both', { ...chair }, { physiology: rising }),
      segments: [
        { text: 'মাঝখানে একটা দেয়াল। ওপাশের মানুষটাকে কেউ চেনে না।', ev: [] },
        { text: 'আপনি কি বিয়ের পরও পড়তে চান?', ev: [], ...arif, cue: { view: 'mate', stage: { poses: { mate: 'toRight' } } } },
        { text: 'চাই। আপনার কাজটা কেমন?', ev: [], ...tania, cue: { view: 'window', ease: 5, stage: { stretch: 0.8, poses: { hero: 'toLeft', mate: 'toRight' } } } },
        { text: 'বড়রা পাশেই আছেন। কথাটা হচ্ছে খোলাখুলি।', ev: [], cue: { view: 'hers', stage: { poses: { near: 'toLeft' } } } },
      ],
      interaction: {
        type: 'touch', prompt: 'তাকের পাঁচটা জিনিস পাঁচটা কথা। একে একে ছুঁয়ে দিন।',
        note: 'কথা বললে একে অন্যকে বোঝা সহজ হয়। তাতে সংসার কেমন হবে, তা আগে থেকে বলা যায় না।',
        done: 'দেয়ালটা এখনো আছে। মাঝখানে বড় একটা জানালা।',
        cue: { view: 'touch', stage: { ...chair, mood: 0, poses: { hero: 'toLeft', near: 'toLeft', mate: 'toRight' } } },
        from: { stretch: 1 },
        spots: [
          { mark: 'books', name: 'পড়াশোনা', reply: 'পড়া কি চলবে? কত দূর?', evidence: ['aifs-2016'], cue: { view: 'touch' } },
          { mark: 'money', name: 'টাকা', reply: 'আয়, খরচ, ধার। কার হাতে কী থাকবে?', evidence: ['usu-before-marriage'], cue: { view: 'touch' } },
          { mark: 'child', name: 'সন্তান', reply: 'সন্তান চাই কি না, চাইলে কবে?', evidence: ['usu-before-marriage'], cue: { view: 'touch' } },
          { mark: 'home', name: 'কোথায় থাকব', reply: 'কোন ঘরে, কার সঙ্গে থাকব?', evidence: ['aifs-2016'], cue: { view: 'touch' } },
          { mark: 'work', name: 'কাজ', reply: 'কে কী কাজ করব? ঘরের কাজ কে করবে?', evidence: ['usu-before-marriage'], cue: { view: 'touch' } },
        ],
      },
    },
    {
      id: 'bm-mind', title: 'তোর মত কী?', beat: 'hope', lens: 'outside', setting: 'rural',
      state: start('kone', 'window', { ...together, poses: { hero: 'toLeft', near: 'toLeft', mate: 'toRight' } }),
      segments: [
        { text: 'আমার একটু সময় লাগবে।', ev: [], ...tania },
        { text: 'কথাটা দুজনেই বলতে পারে। না-ও বলতে পারে।', ev: ['gov-forced-marriage'], cue: { view: 'mate', stage: { poses: { mate: 'sit' } } } },
        { text: 'তোর মত কী, আগে সেটা শুনি।', ev: [], ...mother, cue: { view: 'mother', stage: { poses: { hero: 'toRight', near: 'holdLeft' } } } },
        { text: 'না বললেও আমি তোর পাশে।', ev: [], ...mother, cue: { view: 'near' } },
        { text: 'চাইলে দুজনেই শরীর পরীক্ষা করিয়ে নিন। থ্যালাসেমিয়ার পরীক্ষাটাও।', ev: ['hossain-2020'], cue: { view: 'both' } },
      ],
    },
    {
      id: 'bm-worse', title: 'যা করলে ভাঙে', beat: 'urge', lens: 'outside', setting: 'rural',
      state: start('kone', 'mate', { ...chair, stretch: 0.6, mood: 0.1 }),
      segments: [
        { text: 'অসুখ লুকালে পরে জানাজানি হয়। তখন বিশ্বাস ভাঙে।', ev: ['sharma-2015'] },
        { text: 'শান্ত গলায় সহজ করে বলুন, কী কষ্ট আর কী হলে ভালো থাকেন।', ev: ['relate-telling'], cue: { view: 'window', stage: { mood: 0, poses: { hero: 'toLeft', mate: 'toRight' } } } },
        { text: '"না করলে মান যাবে।" ভয় দেখিয়ে রাজি করানো মানে মত নেওয়া নয়।', ev: ['gov-forced-marriage'], cue: { view: 'face', stage: { mood: 0.3, poses: { hero: 'low' } } } },
        { text: 'যৌতুক চাওয়া, দেওয়া বা নেওয়া আইনে শাস্তিযোগ্য অপরাধ।', ev: ['bd-dowry-2018'], cue: { view: 'both', stage: { mood: 0.1 } } },
      ],
    },
    {
      id: 'bm-young', title: 'বয়স হয়নি যার', beat: 'prepare', lens: 'outside', setting: 'rural',
      state: start('kone', 'porch', { ...porch }),
      segments: [
        { text: 'মিম স্কুলে পড়ে। আজ সে শুধু দেখতে এসেছে।', ev: [] },
        { text: 'মেয়ের ১৮ আর ছেলের ২১ বছরের আগে বিয়ে আইনে নিষেধ।', ev: ['bd-child-marriage-2017'], cue: { view: 'girl' } },
        { text: 'এতে অনেকের পড়া থেমে যায়। শরীর আর মনের কষ্টের ঝুঁকিও বাড়ে।', ev: ['unicef-bd-child-marriage', 'burgess-2022'], cue: { view: 'girl', stage: { mood: 0.2, poses: { girl: 'low' } } } },
        { text: 'আইনে একটা বিশেষ বিধান আছে। তাতেও আদালতের আদেশ লাগে।', ev: ['bd-child-marriage-2017'], cue: { view: 'porch', stage: { mood: 0, poses: { girl: 'lost' } } } },
        { text: 'এমন কথা উঠলে শিক্ষক বা ইউএনওকে জানান। ফোন করুন ১০৯৮, ১০৯ বা ৯৯৯ নম্বরে।', ev: ['bd-child-marriage-2017', 'bd-1098', 'bd-109', 'bd-999'], cue: { view: 'girl', stage: { poses: { girl: 'listen' } } } },
      ],
      note: 'ছোট কারও বিয়ের কথা উঠলে কাজটা তাকে তৈরি করা নয়, থামানো।',
    },
    {
      id: 'bm-help', title: 'কখন সাহায্য নেবেন', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'ভয়ে দিনের পর দিন ঘুম বা খাওয়া বন্ধ থাকলে ডাক্তার দেখান।', ev: ['nhs-stress', 'nhs-gad'] },
        { text: 'হঠাৎ বুক ধড়ফড়, দম আটকে আসে? এর চিকিৎসা আছে।', ev: ['nhs-panic-disorder'], ...doctor, cue: { view: 'doctor' } },
        { id: 'bm-help-2b', text: 'কথা বলে চিকিৎসা হয়। দরকার হলে ওষুধও, ডাক্তারের পরামর্শে।', ev: ['nhs-gad'], cue: { view: 'pair' } },
        { text: 'মনোরোগ বিশেষজ্ঞ, মনোবিজ্ঞানী, বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন।', ev: ['nhs-gad'], cue: { view: 'wide' } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'pair', overlay: 'alone', stage: { poses: { near: 'offerRight' } } } },
        { text: 'কেউ জোর করে বিয়ে দিতে চাইলে ১০৯। এখনই বিপদ হলে ৯৯৯।', ev: ['bd-109', 'bd-999', 'gov-forced-marriage'], cue: { view: 'door', overlay: 'emergency', stage: { glow: ['door'] } } },
      ],
    },
    {
      id: 'bm-close', title: 'কথাটা আগে', beat: 'hope', lens: 'inside', setting: 'rural',
      state: start('kone', 'tray', { ...together, stretch: 0.3 }),
      segments: [
        { text: 'চা ঠান্ডা হয়ে গেছে। কথা এখনো চলছে।', ev: [] },
        { text: 'সিদ্ধান্তের আগে বলা সহজ। পরে সেই কথাই কঠিন হয়ে যায়।', ev: ['sharma-2015'], cue: { view: 'window', stage: { poses: { hero: 'toLeft', mate: 'toRight' } } } },
        { text: 'হ্যাঁ হোক বা না, মতটা দুজনের নিজের।', ev: ['gov-forced-marriage'], cue: { view: 'both', ease: 6, stage: { stretch: 0, poses: { hero: 'toLeft', near: 'sit', mate: 'toRight' } } } },
      ],
    },
  ],
  casting: { chamber: { hero: 'tania', near: 'jamila' }, biye: { hero: 'masud', near: 'keya' } },
  keyTerms: [
    { term: 'সম্মতি', en: 'Consent', meaning: 'ভয় বা চাপ ছাড়া নিজের ইচ্ছায় হ্যাঁ বলা।', evidence: ['gov-forced-marriage'] },
    { term: 'যৌতুক', en: 'Dowry', meaning: 'বিয়ের শর্ত হিসেবে চাওয়া বা দেওয়া টাকা বা জিনিস। আইনে দেনমোহর যৌতুক নয়।', evidence: ['bd-dowry-2018'] },
  ],
  checks: [
    { id: 'q1', question: 'আগে থেকে মনের কষ্ট থাকলে কোনটা কাজে লাগে?', options: ['বিয়ে হলে এমনিই চলে যাবে', 'চিকিৎসা, আর আগেই খুলে বলা', 'কাউকে না জানানো'], answer: 1, explain: 'বিয়ে চিকিৎসার বদলে নয়। লুকালে পরে বিশ্বাস ভাঙে।', scene: 'bm-belief', evidence: ['sharma-2013', 'sharma-2015'] },
    { id: 'q2', question: 'ছোট কারও বিয়ের কথা উঠলে কী করবেন?', options: ['তাকে বোঝাব, এটাই নিয়ম', 'চুপ থাকব, ঘরের ব্যাপার', 'শিক্ষক, ইউএনও বা ১০৯৮ নম্বরে জানাব'], answer: 2, explain: 'জানালে থামানোর দায়িত্ব কর্মকর্তাদের। ১০৯৮ বিনা খরচে।', scene: 'bm-young', evidence: ['bd-child-marriage-2017', 'bd-1098'] },
  ],
  summary: [
    { text: 'দুই ঘরে একই ভেজা হাত।', still: 'bm-onset-4' },
    { text: 'একই প্রশ্ন, থালা ভরা পাথর।', still: 'bm-asked-5' },
    { text: 'আগে পাঁচটা কথা।', still: 'bm-talk-3' },
    { text: 'সময় চাওয়া যায়, না-ও বলা যায়।', still: 'bm-mind-3' },
    { text: 'জোর করলে ১০৯, বিপদে ৯৯৯।', still: 'bm-help-5' },
  ],
  sensitive: true,
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'দুই পরিবারের কাউকে খারাপ মানুষ করে দেখানো হয়নি। দেখতে আসার রীতি বা ধর্ম নিয়ে কোনো ঠাট্টা নেই।',
    'বিয়ে না হওয়া নিয়ে খোঁটার দৃশ্যে (bm-asked) কোনো সংখ্যা নেই, কারণ বাংলাদেশের ভালো কোনো গবেষণা পাওয়া যায়নি। কথাগুলো অনুভূতি হিসেবে লেখা।',
    'কিশোরী চরিত্রটি শুধু বারান্দায় দাঁড়িয়ে দেখে। তার বিয়ের কোনো প্রস্তুতি দেখানো বা শেখানো হয়নি।',
    'যৌতুক ও বাল্যবিবাহের আইনের দুটি কথা আইনের পাতা পড়ে লেখা, আইনজীবী দেখেননি। বিশেষ বিধানের কথাটা আগে দেখবেন।',
    'মনের অসুখের কথা অন্য পরিবারকে কীভাবে, কতটা বলা হবে, তা বিশেষজ্ঞ আগে দেখবেন। গবেষণাগুলো ভারতের।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.3.0', date: '2026-12-23', note: 'চাপ বাইরে কেমন দেখায় আর তাকে "নখরা" বলার উত্তর যোগ হয়েছে। কোনো বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-23', note: 'বিয়ে হয়নি বলে বারবার একই প্রশ্ন শোনার দৃশ্য যোগ হয়েছে, একজন পুরুষ আর একজন নারীর। কোনো বিশেষজ্ঞ দেখেননি।' }, { version: '0.1.0', date: '2026-12-23', note: 'তানিয়া ও আরিফের গল্পের প্রথম খসড়া। ভাষা, আইন ও চিকিৎসার দিক কোনো বিশেষজ্ঞ দেখেননি।' }, { version: '0.4.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: bm-help-2b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.5.0', date: '2026-12-24', note: 'দুর্বল দৃশ্য পালিশ: শুকনো গলা থেকে বুকের ভেতর, তারপর পেট আর না খাওয়া মুখ; "লজ্জা"-র আড়ালে একা বসা আর পেটের ভেতরের চাপ। কথা একই। বিশেষজ্ঞ দেখেননি।' }],
};
