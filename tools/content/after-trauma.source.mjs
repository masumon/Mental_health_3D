// Authoring source: Hasan at a road junction, months after something that is never shown. The pictures carry the story and the voice explains.
// Script outline: research topic T22. People and lines are composed examples, and the app says so.
import { back, brain, calm, high, inner, into, lungs, outside, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const rashed = { voice: 'companion', who: 'near' };
const doctor = { voice: 'other', who: 'doctor' };
/** The other hour has slid over this one: the clock is wrong, the street is grey and far. */
const then = { pale: 0.85, stretch: 0.7, poses: { hero: 'rooted' } };
const ma = { voice: 'other', who: 'ma' };
const now = { pale: 0, stretch: 0, mood: 0 };

export default {
  schemaVersion: '1.1.0',
  id: 'after-trauma',
  version: '0.6.0',
  title: 'ট্রমার পর',
  subtitle: 'হাসানের মোড়',
  audience: 'যাঁর কাছে পুরোনো ভয়ের একটা সময় হঠাৎ ফিরে আসে, আর যিনি তাঁর পাশে থাকেন',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'এখানে হঠাৎ ভয় ফিরে আসার দৃশ্য আছে। আসল ঘটনাটা দেখানো বা বলা হয়নি, জোরে কোনো শব্দও নেই। কষ্ট হলে থামুন, বা কাউকে পাশে নিয়ে দেখুন। হাসান বানানো চরিত্র।',
  objectives: ['পুরোনো ভয় কেন এখনকার মতো লাগে', 'তখন কী করবেন, পাশের মানুষ কী বলবেন', 'কখন, কার কাছে সাহায্য নেবেন'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'at-onset', title: 'একটা শব্দ', beat: 'onset', lens: 'inside', setting: 'urban',
      state: start('mor', 'wide', { poses: { hero: 'hearLeft', near: 'stayRight' } }),
      segments: [
        { text: 'বিকেলের মোড়। হাসান আর রাশেদ গল্প করছে।', ev: [], cue: { ease: 4 } },
        { text: 'ছয় মাস আগে হাসানের একটা দুর্ঘটনা হয়েছিল। সেটা আমরা দেখাব না।', ev: [], cue: { view: 'pair' } },
        { text: 'দূরে কোথাও একটা শব্দ হলো।', ev: [], cue: { view: 'street', stage: { glow: ['sound'], poses: { hero: 'jolt', near: 'stand' } } } },
        { text: 'হাসান জমে গেল। চারপাশ ধূসর, অনেক দূরে।', ev: ['nhs-ptsd', 'who-ptsd'], cue: { view: 'hero', physiology: high, ease: 5, stage: { ...then, glow: [] } } },
        { text: 'আবার! আমি আবার সেখানে।', ev: ['nhs-ptsd', 'brewin-2018'], ...inner, cue: { view: 'face', stage: { thoughts: ['আবার সেখানে!'] } } },
      ],
    },
    {
      id: 'at-body', title: 'শরীর আগে টের পায়', beat: 'body', lens: 'inside', setting: 'urban',
      state: start('mor', 'hero', { ...then, poses: { hero: 'jolt' } }, { physiology: high }),
      segments: [
        { text: 'হাতের তালু ঘামে ভিজে যায়।', ev: ['nhs111w-ptsd', 'nhs-anxiety-fear-panic'] },
        { id: 'at-body-1b', text: 'বুক ধড়ফড় করে।', ev: ['nhs-anxiety-fear-panic', ...sourcesOf('heart-race')], cue: moment('heart-race', { stage: { ...then } }) },
        { text: 'শ্বাস ছোট আর দ্রুত হয়ে আসে।', ev: ['nhs-anxiety-fear-panic', 'openstax-ans'], cue: { ...into('breathing', lungs), highlight: ['airways'], labels: ['airways'] } },
        { text: 'কাঁধ শক্ত। পা যেন মাটিতে গাঁথা।', ev: ['apa-stress'], cue: { ...back('hero', { ...then }), labels: [] } },
        { text: 'শরীর ভাবছে, বিপদ এখনই। তাই সে তৈরি।', ev: ['who-ptsd', 'brewin-2018'], cue: { view: 'face' } },
      ],
      interaction: {
        type: 'recognise', prompt: 'আপনার কি এমন হয়?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'হঠাৎ শব্দে চমকে উঠি', cue: { view: 'hero', stage: { ...then, poses: { hero: 'jolt' } } }, reply: 'অনেকের শরীর তখনো পাহারায় থাকে। আপনি একা নন।', evidence: ['who-ptsd', 'nhs-ptsd'] },
          { text: 'কিছু জায়গা এড়িয়ে চলি', cue: { view: 'round', stage: { ...then, pale: 0.5 } }, reply: 'যা মনে করিয়ে দেয়, মন তা থেকে দূরে থাকতে চায়। এটা চেনা একটা লক্ষণ।', evidence: ['nhs-ptsd', 'who-ptsd'] },
          { text: 'রাতে ভয়ের স্বপ্ন আসে', cue: { view: 'face', stage: { ...then } }, reply: 'এটাও এর অংশ হতে পারে। ডাক্তারকে বলার মতো কথা।', evidence: ['nhs-ptsd', 'who-ptsd'] },
          { text: 'আমার এমন হয় না', cue: { view: 'near', stage: { ...now, poses: { hero: 'hearLeft', near: 'stayRight' } } }, reply: 'তাহলে রাশেদের চোখে দেখুন। আপনার চেনা কারও হয়তো হয়।', evidence: ['mind-ptsd-friends'] },
        ],
      },
    },
    {
      id: 'at-time', title: 'তখন আর এখন', beat: 'thoughts', lens: 'inside', setting: 'urban',
      state: start('mor', 'clock', { ...now, poses: { hero: 'rooted' } }, { physiology: rising }),
      segments: [
        { text: 'মোড়ের ঘড়িতে চারটা কুড়ি।', ev: [] },
        { text: 'হাসানের ভেতরের ঘড়ি চলে গেছে অন্য সময়ে।', ev: ['brewin-2018'], cue: { ease: 5, stage: { pale: 0.9 } } },
        { text: 'একই জায়গায় দুইটা সময়। তখন, আর এখন।', ev: ['brewin-2018'], cue: { view: 'round', physiology: high, stage: { ...then, pale: 0.95 } } },
        { text: 'স্মৃতিটা আসে টুকরো হয়ে। মনে হয়, এখনই ঘটছে।', ev: ['brewin-2018', 'nhs-ptsd'], cue: { view: 'hero' } },
        { text: 'এটা কি এখন? নাকি তখন?', ev: ['brewin-2018'], ...inner, cue: { view: 'face', stage: { thoughts: ['এখন?', 'নাকি তখন?'] } } },
      ],
      note: 'ঘড়ি আর ফাঁকা কার্ডগুলো উপমা। কার্ডে ইচ্ছা করেই কোনো ছবি নেই।',
    },
    {
      id: 'at-brain', title: 'তারিখ ছাড়া স্মৃতি', beat: 'clear-thinking', lens: 'inside', setting: 'urban',
      state: start('mor', 'face', { ...then }, { physiology: high }),
      segments: [
        { text: 'মস্তিষ্কের এই অংশ বিপদের ঘণ্টা বাজায়। নাম অ্যামিগডালা।', ev: ['brewin-2018', 'openstax-cns'], cue: { ...into('brain', { ...brain, amygdala: 'solid' }, then), cut: 1, highlight: ['amygdala'], labels: ['amygdala'] } },
        { text: 'পাশের হিপোক্যাম্পাস স্মৃতিতে সময় আর জায়গা জুড়ে দেয়।', ev: ['brewin-2018', 'openstax-cns'], cue: { highlight: ['hippocampus'], labels: ['hippocampus'] } },
        { text: 'গবেষকদের ধারণা, প্রচণ্ড ভয়ে এই জোড়া দুর্বল হতে পারে।', ev: ['brewin-2018', 'nhs111w-ptsd'], cue: { highlight: ['amygdala', 'hippocampus'], labels: ['amygdala', 'hippocampus'] } },
        { text: 'তাই পুরোনো স্মৃতি তারিখ ছাড়া ফেরে।', ev: ['brewin-2018'], cue: { ...back('round', { ...then }), labels: [] } },
        { text: 'এটা দুর্বলতা নয়। শরীর আপনাকে বাঁচাতে চাইছে।', ev: [], cue: { view: 'hero', physiology: rising, stage: { pale: 0.6, stretch: 0.4 } } },
      ],
      note: 'সরল করা ছবি। গবেষণা এখনো চলছে, সবার মস্তিষ্কে একইভাবে হয় না।',
    },
    {
      id: 'at-road', title: 'ঘুরপথ', beat: 'thoughts', lens: 'inside', setting: 'rural',
      state: start('ghur', 'wide', { poses: { hero: 'stand', ma: 'stand' } }),
      segments: [
        { text: 'সন্ধ্যা। হাসান বাড়ি ফিরছে, ঘুরপথে।', ev: [], cue: { ease: 4 } },
        { text: 'সোজা রাস্তাটা ছোট। এই পথটা অনেক লম্বা।', ev: [], cue: { view: 'hero', ease: 5, stage: { glow: ['both'] } } },
        { text: 'দূরে একটা হর্ন। একটা আলো সরে গেল।', ev: [], cue: { view: 'hero', physiology: rising, stage: { glow: ['light', 'horn'], poses: { hero: 'jolt' } } } },
        { text: 'শরীরটা আবার সেইখানে।', ev: ['nhs-ptsd', 'brewin-2018'], cue: moment('nerve-rush', { stage: { pale: 0.8, stretch: 0.5, glow: [], poses: { hero: 'rooted' } } }) },
        { text: 'ওই রাস্তায় আর পারি না।', ev: ['nhs-ptsd'], ...inner, cue: leave('face', { pale: 0.8, stretch: 0.5, poses: { hero: 'rooted' }, thoughts: ['ওই পথে না'] }, { physiology: high }) },
        { text: 'মনে করিয়ে দেয় এমন জায়গা এড়িয়ে চলা এরই একটা লক্ষণ।', ev: ['nhs-ptsd', 'nhs111w-ptsd'], cue: { view: 'wide', physiology: rising, stage: { pale: 0.3, stretch: 0, thoughts: [], glow: ['both'], poses: { hero: 'stand' } } } },
        { text: 'রোজ এত দেরি! আড্ডা ছাড়া আর কী?', ev: [], ...ma, cue: { view: 'home', stage: { pale: 0, glow: [], poses: { ma: 'wonder' } } } },
        { text: 'ঢাকার এক হাসপাতালে দুর্ঘটনায় আহত প্রতি দশজনে প্রায় চারজনের এমন লক্ষণ মিলেছে।', ev: ['jbcps-rta-2022'], cue: { view: 'hero', stage: { glow: ['light'], poses: { hero: 'heed' } } } },
        { text: 'দুর্ঘটনায় মাথায় জোরে লাগলে আগে হাসপাতাল। দেরি নয়, ৯৯৯।', ev: ['nhs-head-injury', 'bd-999'], cue: { view: 'wide', overlay: 'emergency', stage: { glow: [] } } },
      ],
      note: 'হাসপাতালের সংখ্যাটা ২০২ জন ভর্তি রোগীর প্রশ্নপত্রের বাছাই, রোগনির্ণয় নয়। সব আহত মানুষের কথা এতে বলা যায় না।',
      interaction: {
        type: 'say', prompt: 'মা দরজায় কী বললে ভালো হয়?',
        options: [
          { text: 'এত দেরি! কোথায় ছিলি?', fits: false, cue: { view: 'home', stage: { glow: [], poses: { ma: 'wonder' } } }, reply: 'রাগ শুনে আসল কথাটা আর বলা হয় না।', evidence: ['mind-ptsd-friends'] },
          { text: 'পথে কষ্ট হয়, বাবা?', fits: true, cue: { view: 'home', stage: { glow: ['both'], poses: { ma: 'heed' } } }, reply: 'দোষ নেই, চাপও নেই। বলার একটা জায়গা হলো।', evidence: ['mind-ptsd-friends'] },
          { text: 'কাল ওই রাস্তা দিয়েই আসবি!', fits: false, cue: { view: 'hero', stage: { pale: 0.8, stretch: 0.5, glow: [], poses: { hero: 'rooted' } } }, reply: 'জোর করলে ভয় বাড়তে পারে। ফেরাটা ধীরে, চিকিৎসকের সঙ্গে ঠিক করে।', evidence: ['mind-ptsd-friends', 'nhs111w-ptsd'] },
        ],
      },
    },
    {
      id: 'at-outside', title: 'রাশেদ যা দেখে', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('mor', 'pair', { ...now, stare: 0.4, poses: { hero: 'rooted', near: 'wonder' } }, { physiology: rising }),
      segments: [
        { text: 'রাশেদ দেখে, হাসান হঠাৎ চুপ। চোখ অন্য কোথাও।', ev: ['mind-ptsd-friends'] },
        { text: 'কী রে, আমার কথা শুনছিস না?', ev: [], ...rashed, cue: { view: 'near' } },
        { text: 'লোকে ভাবে, সে মন দিচ্ছে না। কেউ ভাবে, রাগ করেছে।', ev: ['nhs111w-ptsd', 'nhs-ptsd'], cue: { view: 'wide', stage: { stare: 0.8 } } },
        { text: 'ভেতরে তখন অন্য একটা সময় চলছে।', ev: ['brewin-2018'], cue: { view: 'hero', stage: { ...then, stare: 0 } } },
        { text: 'তিনি একা নন। প্রতি একশ জনে প্রায় চারজনের জীবনে কখনো এমন হয়।', ev: ['who-ptsd'], cue: { view: 'round', stage: { pale: 0.4, stretch: 0.2 } } },
      ],
    },
    {
      id: 'at-belief', title: 'ভুলে যাও?', beat: 'belief', lens: 'outside', setting: 'urban',
      state: start('mor', 'wide', { pale: 0.35, stretch: 0.2, stare: 0.6, poses: { hero: 'rooted', near: 'stand', seller: 'wonder' } }, { physiology: rising }),
      segments: [
        { text: 'ছেলে মানুষ! ওসব ভুলে যাও।', ev: [], voice: 'other', who: 'seller' },
        { text: 'চেষ্টা তো করি। তবু ফিরে আসে।', ev: ['who-ptsd'], ...inner, cue: { view: 'face', stage: { stare: 0, pale: 0.6, thoughts: ['ভুলতে পারি না'] } } },
        { text: 'স্মৃতিটা না চাইতেই আসে। এটা মনের জোরের অভাব নয়।', ev: ['who-ptsd', 'nhs-ptsd'], cue: { view: 'hero', stage: { thoughts: [] } } },
        { text: 'জোর করে সব বলানোও ঠিক নয়। বলবেন কি না, সেটা তাঁর ইচ্ছা।', ev: ['mind-ptsd-friends', 'who-ptsd'], cue: { view: 'pair', stage: { pale: 0.4 } } },
        { id: 'at-belief-5', text: 'মজা করেও চমকে দেবেন না। "এর চেয়ে খারাপও হতে পারত", এ কথাও নয়।', ev: ['mind-ptsd-friends'], cue: { view: 'near' } },
      ],
      interaction: {
        type: 'say', prompt: 'রাশেদ এখন কী বললে ভালো হয়?',
        options: [
          { text: 'কী হয়েছিল, পুরোটা বল তো!', fits: false, cue: { view: 'pair', stage: { pale: 0.9, stretch: 0.7, poses: { hero: 'jolt', near: 'wonder' } } }, reply: 'খুঁটিয়ে বলতে চাপ দিলে কষ্ট বাড়তে পারে।', evidence: ['mind-ptsd-friends'] },
          { text: 'এটা এখন। আমি পাশে আছি।', fits: true, cue: { view: 'pair', stage: { pale: 0.25, stretch: 0, poses: { hero: 'hearLeft', near: 'stayRight' } } }, reply: 'ছোট, শান্ত কথা। এটাই তাঁকে এখনকার সময়ে ফিরতে সাহায্য করে।', evidence: ['mind-ptsd-friends', 'mind-ptsd-self'] },
          { text: 'এত নরম হলে চলে?', fits: false, cue: { view: 'pair', stage: { pale: 0.9, stretch: 0.7, poses: { hero: 'rooted', near: 'stand' } } }, reply: 'শুনে তিনি আরও চুপ হয়ে যাবেন। সাহায্য চাওয়াও কঠিন হবে।', evidence: ['mind-ptsd-friends'] },
          { text: 'বলতে হবে না কিছু। দাঁড়াই?', fits: true, cue: { view: 'pair', stage: { pale: 0.3, stretch: 0, poses: { hero: 'hearLeft', near: 'stayRight' } } }, reply: 'চাপ নেই, একা ফেলে যাওয়াও নেই।', evidence: ['mind-ptsd-friends', 'who-ptsd'] },
        ],
      },
    },
    {
      id: 'at-now', title: 'এটা এখন', beat: 'steps', lens: 'inside', setting: 'urban',
      state: start('mor', 'pair', { pale: 0.8, stretch: 0.3, poses: { hero: 'rooted', near: 'stayRight' } }, { physiology: high }),
      segments: [
        { text: 'হাসান, এটা এখন। তুই মোড়ে, আমি পাশে।', ev: ['mind-ptsd-friends', 'mind-ptsd-self'], ...rashed },
        { text: 'রাশেদ হঠাৎ জড়িয়ে ধরেনি। গলা নিচু, নড়াচড়া আস্তে।', ev: ['mind-ptsd-friends'], cue: { view: 'near' } },
        { text: 'আস্তে শ্বাস ছাড়। চারপাশে কী দেখছিস, বল।', ev: ['mind-ptsd-friends'], ...rashed, cue: { view: 'pair', physiology: rising, ease: 6, stage: { stretch: 0.1, poses: { hero: 'rail', near: 'stayRight' } } } },
        { text: 'এখনকার একটা জিনিস ধরলে তখনটা একটু সরতে পারে।', ev: ['mind-ptsd-self', 'nhsinform-grounding'], cue: { view: 'hand', stage: { pale: 0.7, glow: ['rail'] } } },
      ],
      interaction: {
        type: 'touch', prompt: 'হাসানকে এখনকার জিনিসগুলো ছুঁয়ে দেখান।',
        note: 'প্রতিটা ছোঁয়ায় রং একটু ফেরে।',
        done: 'ঘড়িতে আবার চারটা কুড়ি। এটা এখন।',
        cue: { view: 'round', physiology: rising, stage: { stretch: 0, glow: [], poses: { hero: 'rail', near: 'stayRight' } } },
        from: { pale: 0.8 },
        spots: [
          { mark: 'sign', name: 'লাল সাইনবোর্ড', reply: 'মিষ্টির দোকান। নামটা পড়া যাচ্ছে।', evidence: ['mind-ptsd-self', 'nhsinform-grounding'], cue: { stage: { poses: { hero: 'rail' } } } },
          { mark: 'bell', name: 'রিকশার ঘণ্টা', reply: 'টুং। এই শব্দটা আজকের।', evidence: ['mind-ptsd-self', 'nhsinform-grounding'], cue: { stage: { poses: { hero: 'hearLeft' } } } },
          { mark: 'guava', name: 'কাটা পেয়ারা', reply: 'টাটকা গন্ধ নাকে আসছে।', evidence: ['mind-ptsd-self', 'nhsinform-grounding'], cue: { stage: { poses: { hero: 'rail' } } } },
          { mark: 'rail', name: 'লোহার রেলিং', reply: 'ঠান্ডা আর শক্ত। হাত টের পাচ্ছে।', evidence: ['mind-ptsd-self', 'nhsinform-grounding'], cue: { stage: { poses: { hero: 'rail' } } } },
          { mark: 'feet', name: 'পায়ের নিচের মাটি', reply: 'মাটি ধরে আছে। দুই পা এখানেই।', evidence: ['mind-ptsd-self', 'nhsinform-grounding'], cue: { stage: { poses: { hero: 'footing' } } } },
        ],
      },
    },
    {
      id: 'at-tea', title: 'না বলা কথাটা', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('tong', 'pair', { poses: { hero: 'tellLeft', near: 'toRight' } }),
      segments: [
        { text: 'একটু পর দুজন চায়ের দোকানে।', ev: [] },
        { text: 'রাতেও ঘুম ভাঙে। ওই রাস্তা দিয়ে আর যাই না।', ev: ['nhs-ptsd', 'who-ptsd'], voice: 'other', who: 'hero', cue: { view: 'face' } },
        { text: 'চল, ডাক্তার দেখাই। আমি সঙ্গে যাব।', ev: ['mind-ptsd-friends'], ...rashed, cue: { view: 'from', stage: { poses: { hero: 'toLeft', near: 'offerRight' } } } },
        { text: 'কাজ, খাওয়া, ঘুম যতটা পারেন আগের মতো রাখুন।', ev: ['who-ptsd'], cue: { view: 'wide' } },
        { text: 'মদ বা নেশা কষ্ট কমায় না, বাড়াতে পারে।', ev: ['who-ptsd'], cue: { view: 'pair' } },
      ],
    },
    {
      id: 'at-help', title: 'ডাক্তারের ঘরে', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'চার সপ্তাহ পরও কষ্ট থাকলে দেখানো দরকার। কাজ বা ঘুম আটকে গেলে আগেই আসবেন।', ev: ['nhs111w-ptsd', 'nhs-ptsd'], ...doctor, cue: { view: 'talk' } },
        { text: 'এর জন্য আলাদা কথার চিকিৎসা আছে। ধীরে, আপনার গতিতে।', ev: ['nice-ptsd', 'who-ptsd'], ...doctor, cue: { view: 'doctor' } },
        { id: 'at-help-2b', text: 'এড়িয়ে চলা কাজে একটু একটু করে ফেরাও চিকিৎসার অংশ হতে পারে। যেমন, রাস্তায় চলা।', ev: ['nhs111w-ptsd'], ...doctor, cue: moment('second-look') },
        { id: 'at-help-2c', text: 'ফেলে রাখলে কাজ আর সম্পর্কেও ভাঙন আসতে পারে।', ev: ['nhs111w-ptsd'], cue: leave('pair', { poses: { hero: 'tired', near: 'offerRight' } }) },
        { text: 'ঘটনা অনেক বছর আগের হলেও চিকিৎসায় উপকার হতে পারে।', ev: ['nhs111w-ptsd'], cue: { view: 'face' } },
        { id: 'at-help-3b', text: 'ছোটরা খেলার মধ্যে ঘটনাটা ফিরিয়ে আনতে পারে। বিছানা ভেজাতে পারে, একা ঘুমাতে চায় না।', ev: ['nhs-ptsd-children'], cue: { view: 'talk' } },
        { text: 'মনোরোগ বিশেষজ্ঞ, মনোবিজ্ঞানী, বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন।', ev: ['nhs-ptsd', 'who-ptsd'], cue: { view: 'door', stage: { glow: ['door'] } } },
        { text: 'কেউ এখনো আপনাকে কষ্ট দিলে ১০৯। শিশুর জন্য ১০৯৮।', ev: ['bd-109', 'bd-1098'], cue: { view: 'wide', stage: { glow: [] } } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'pair', overlay: 'alone' } },
      ],
    },
    {
      id: 'at-close', title: 'ঘড়ি চলছে', beat: 'hope', lens: 'inside', setting: 'urban',
      state: start('mor', 'seat', { pale: 0.3, poses: { hero: 'hearLeft', near: 'stayRight' } }),
      segments: [
        { text: 'স্মৃতি মুছে যায় না। তবে জায়গামতো গুছিয়ে রাখা যায়।', ev: ['nhs111w-ptsd', 'who-ptsd'], cue: { ease: 5, stage: { pale: 0, glow: ['cards'] } } },
        { text: 'শব্দ হলে এখনো চমকাই। তারপর দেখি, এটা এখন।', ev: ['mind-ptsd-self'], ...inner, cue: { view: 'hero', stage: { glow: ['cards'], poses: { hero: 'rail' } } } },
        { text: 'অনেকে ধীরে ধীরে হালকা হন। কারও সময় বেশি লাগে।', ev: ['nhs-ptsd', 'who-ptsd'], cue: { view: 'clock' } },
        { text: 'চল, হাঁটি।', ev: [], ...rashed, cue: { view: 'wide', parts: outside, physiology: calm, stage: { glow: [], poses: { hero: 'free', near: 'stayRight' } } } },
      ],
    },
  ],
  casting: { tong: { hero: 'imran', near: 'rafi', beside: null }, chamber: { hero: 'imran', near: 'rafi' } },
  keyTerms: [
    { term: 'আঘাত-পরবর্তী মানসিক চাপ', en: 'Post-traumatic stress disorder, PTSD', meaning: 'ভীষণ ভয়ের কোনো ঘটনার পর স্মৃতি, দুঃস্বপ্ন, চমকে ওঠা আর এড়িয়ে চলা যখন থেকে যায় এবং জীবন আটকে দেয়। আছে কি না, তা শুধু চিকিৎসক বলতে পারেন।', evidence: ['nhs-ptsd', 'who-ptsd'] },
    { term: 'ফ্ল্যাশব্যাক', en: 'Flashback', meaning: 'পুরোনো স্মৃতি এমনভাবে ফেরা, যেন ঘটনাটা এখনই ঘটছে।', evidence: ['nhs-ptsd', 'brewin-2018'] },
  ],
  checks: [
    { id: 'q1', question: 'বন্ধু হঠাৎ জমে গেলে প্রথমে কী করবেন?', options: ['জোরে ঝাঁকাবেন', 'শান্ত গলায় বলবেন, এটা এখন', 'ঘটনাটা খুঁটিয়ে জিজ্ঞেস করবেন'], answer: 1, explain: 'নিচু গলা, আস্তে নড়াচড়া, আর চারপাশের একটা জিনিসের কথা বলা সাহায্য করে।', scene: 'at-now', evidence: ['mind-ptsd-friends'] },
    { id: 'q2', question: 'কখন ডাক্তার দেখানো দরকার?', options: ['কখনোই না, ভুলে গেলেই হয়', 'শুধু এক বছর পর', 'চার সপ্তাহ পরও থাকলে, বা কাজ ও ঘুম আটকে গেলে'], answer: 2, explain: 'অপেক্ষা করে একা সহ্য করতে হয় না। অনেক বছর পর এলেও চিকিৎসা আছে।', scene: 'at-help', evidence: ['nhs111w-ptsd', 'nhs-ptsd'] },
  ],
  summary: [
    { text: 'পুরোনো স্মৃতি তারিখ ছাড়া ফেরে।', still: 'at-time-3' },
    { text: 'এখনকার একটা জিনিস ধরুন, দেখুন, শুনুন।', still: 'at-now-4' },
    { text: 'পাশে থাকুন। বলতে চাপ দেবেন না।', still: 'at-now-1' },
    { text: 'চার সপ্তাহ পরও থাকলে ডাক্তার দেখান।', still: 'at-help-1' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'দুর্ঘটনা দেখানো হয়নি, কোনো গাড়িও দেখা যায় না: শুধু একটা নরম আলো সরে যায়, আর হর্ন মানে মাটিতে আলোর বৃত্ত।',
    'ঘটনাটা দেখানো, বলা বা শোনানো হয়নি। শব্দটা শুধু মাটিতে ছড়ানো আলোর বৃত্ত, আর স্মৃতির কার্ডগুলো ফাঁকা।',
    'সতর্কবার্তা গল্পের আগে আসে, থামানোর পথ সব সময় খোলা। তবু গল্পটা কারও পুরোনো ভয় জাগাতে পারে, তাই পুরো দৃশ্য ট্রমা বিশেষজ্ঞ দেখবেন।',
    'যৌন বা ঘরের নির্যাতনের আলাদা গল্প আছে। এখানে শুধু ১০৯ ও ১০৯৮ বলা হয়েছে।',
    'সেরে ওঠার কোনো কথা দেওয়া হয়নি। চার সপ্তাহের কথাটা যুক্তরাজ্যের পরামর্শ থেকে নেওয়া।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'হাসানের গল্পের প্রথম খসড়া। চালিয়ে দেখা হয়নি। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.1', date: '2026-12-23', note: 'ফাঁক পূরণের নতুন কথা যোগ: কোথায় যাবেন, অনেকের হয়, ছোটদের কেমন হয়। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.3.0', date: '2026-12-23', note: 'সড়ক দুর্ঘটনার পরের একটা দৃশ্য যোগ: লম্বা ঘুরপথ, মায়ের ভুল বোঝা, মাথায় চোট লাগলে আগে হাসপাতাল। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.4.0', date: '2026-12-23', note: 'ফেলে রাখলে কী হতে পারে, তা যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.5.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: at-belief-5। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.6.0', date: '2026-12-24', note: 'ঘাম আর বুক ধড়ফড় আলাদা লাইনে, রাস্তার দৃশ্যে হাসান স্পষ্ট, ভেতরের ছবি যোগ হয়েছে। কোনো বিশেষজ্ঞ দেখেননি।' }],
};
