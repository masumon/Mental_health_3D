// Authoring source: Rehana in her yard at dusk, when a light goes out that has nothing wrong with its wire. The pictures carry the story and the voice explains.
// Script outline: research topic T37. People and lines are composed examples, and the app says so.
import { DEEP, all, back, brain, calm, high, inner, into, outside, rising, start } from './shared.mjs';
import { leave, moment } from './body.mjs';

const mother = { voice: 'companion', who: 'near' };
const imam = { voice: 'other', who: 'by' };
const doctor = { voice: 'other', who: 'doctor' };
/** Two figures play her: one sits, one lies on the mat. The neighbours stand where the camera would be, so they come only when they are looked at. */
const sits = ['laid', 'by', 'far', 'farther'], lies = ['hero', 'by', 'far', 'farther'], seen = ['laid'], seenLying = ['hero'];
const dark = { stretch: 0.95, pale: 0.7 };

export default {
  schemaVersion: '1.1.0',
  id: 'jinn-or-fit',
  version: '0.2.0',
  title: '"জিনে ধরা" ও খিঁচুনির মতো কাঁপা',
  subtitle: 'রেহানার উঠানের বাতি',
  audience: 'যাঁর হঠাৎ জ্ঞান হারানোর মতো হয় বা শরীর কাঁপে, আর যিনি পাশে দাঁড়িয়ে ভয় পান',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'এখানে হঠাৎ সাড়া বন্ধ হয়ে শুয়ে পড়ার শান্ত দৃশ্য আছে। কাউকে বাঁধা বা মারার দৃশ্য নেই। কারও বিশ্বাসকে ছোট করা হয়নি। রেহানা বানানো চরিত্র।',
  objectives: ['শরীর কাঁপা বা সাড়া বন্ধ হওয়ার পেছনে কী থাকতে পারে', 'তখন পাশের মানুষ কী করবেন, কী করবেন না', 'কেন ডাক্তার দেখানো লাগবেই, আর কখন এখনই'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'jf-onset', title: 'বাতি কাঁপে', beat: 'onset', lens: 'inside', setting: 'rural',
      state: start('sondhya', 'wide', { away: sits, stretch: 0.15, poses: { hero: 'awake', near: 'toRight' } }),
      segments: [
        { text: 'সন্ধ্যার উঠান। রেহানা মায়ের পাশে বসে আছে।', ev: [], cue: { ease: 4 } },
        { text: 'কয়েক মাস ধরে সে চুপচাপ। কেউ খেয়াল করেনি।', ev: [], cue: { view: 'pair' } },
        { text: 'হঠাৎ আওয়াজ দূরে সরে গেল।', ev: ['nhs-dissociative', 'nhsscot-fds'], cue: { view: 'face', physiology: rising, ease: 5, stage: { stretch: 0.55, pale: 0.5, poses: { hero: 'absent' } } } },
        { text: 'মা ডাকছে। শুনছি। মুখ খুলছে না।', ev: ['ilae-pnes-voices'], ...inner, cue: { view: 'near', stage: { thoughts: ['শুনছি তো!'], poses: { near: 'offerRight' } } } },
        { text: 'বাতিটা কাঁপল। তারপর নিভে গেল।', ev: [], cue: { view: 'bulb', ease: 3, stage: { ...dark, thoughts: [], poses: { hero: 'strange' } } } },
      ],
    },
    {
      id: 'jf-body', title: 'শরীর কথা শোনে না', beat: 'body', lens: 'inside', setting: 'rural',
      state: start('sondhya', 'body', { away: sits, stretch: 0.7, pale: 0.5, poses: { hero: 'strange', near: 'offerRight' } }, { physiology: high }),
      segments: [
        { text: 'হাত শক্ত হয়ে আসে, কাঁপে। নিজের হাত মনে হয় না।', ev: ['nhsscot-fds', 'nhs-dissociative'], cue: { view: 'hand', stage: { glow: ['hot-hand'] } } },
        { text: 'বুক ধড়ফড়, শ্বাস দ্রুত।', ev: ['openstax-ans', 'nhs-anxiety-fear-panic'], cue: moment('heart-race', { stage: { glow: [] } }) },
        { text: 'কেউ পড়ে যায়, কেউ শুধু শূন্যে তাকিয়ে থাকে।', ev: ['nhsscot-fds'], cue: leave('face', { glow: [], pale: 0.5, poses: { hero: 'absent' } }) },
        { text: 'সে ইচ্ছে করে করছে না। চাইলেই থামাতেও পারে না।', ev: ['epsoc-fds', 'sheffield-fds'], cue: { view: 'pair' } },
      ],
      interaction: {
        type: 'recognise', prompt: 'আপনার কি এমন হয়?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'সব শুনি, সাড়া দিতে পারি না', cue: { view: 'face', stage: { pale: 0.7, poses: { hero: 'absent' } } }, reply: 'আরও কেউ কেউ এমনটা বলেছেন। আপনি একা নন। ডাক্তারকে ঠিক এভাবেই বলুন।', evidence: ['ilae-pnes-voices', 'nhsscot-fds'] },
          { text: 'হাত পা কাঁপে বা শক্ত হয়', cue: { view: 'hand', stage: { poses: { hero: 'strange' } } }, reply: 'কারণ একাধিক হতে পারে, মৃগীও। তাই পরীক্ষা দরকার।', evidence: ['epsoc-fds', 'nhs-seizure'] },
          { text: 'মাঝের সময়টা মনে থাকে না', cue: { view: 'bulb', stage: { stretch: 0.95 } }, reply: 'এটাও হতে পারে। পাশের কেউ দেখে থাকলে তাঁকে সঙ্গে নিয়ে যান।', evidence: ['nhs-dissociative', 'sheffield-fds'] },
          { text: 'আমার এমন হয় না', cue: { view: 'near', stage: { stretch: 0, pale: 0, poses: { hero: 'awake', near: 'notice' } } }, reply: 'তাহলে মায়ের চোখে দেখুন। আপনার পাশের কারও হয়তো হয়।', evidence: ['nhsscot-fds'] },
        ],
      },
    },
    {
      id: 'jf-load', title: 'তার ঠিক, বাতি নেভা', beat: 'thoughts', lens: 'inside', setting: 'rural',
      state: start('sondhya', 'bulb', { away: sits, stretch: 0.95, poses: { hero: 'absent', near: 'offerRight' } }, { physiology: rising }),
      segments: [
        { text: 'বাতি নিভেছে। অথচ তার ছেঁড়েনি, বাল্বও ভালো।', ev: [] },
        { text: 'লাইনে চাপ বেশি। তাই আলো আসছে না।', ev: [], cue: { view: 'wires' } },
        { text: 'মস্তিষ্কেও এমন হতে পারে। গঠন ঠিক, যোগাযোগটা কিছুক্ষণ আটকায়।', ev: ['ninds-fnd', 'nhsscot-fds'], cue: { view: 'face', stage: { pale: 0.6 } } },
        { text: 'কারও পেছনে থাকে চাপ, শোক, ভয় বা নির্যাতন। কারও কারণ জানা যায় না।', ev: ['epsoc-fds', 'ninds-fnd'], cue: moment('cortisol', { stage: { pale: 0.3 } }) },
        { text: 'সব গলায় আটকে আছে।', ev: [], ...inner, cue: moment('throat-tight') },
        { id: 'jf-load-6', text: 'কাকে বলি?', ev: [], ...inner, cue: leave('face', { thoughts: ['কেউ বুঝবে না'] }) },
      ],
      note: 'বাতি আর তার একটা উপমা। আসল মস্তিষ্ক এত সরল নয়।',
    },
    {
      id: 'jf-brain', title: 'দুই রকম কারণ', beat: 'clear-thinking', lens: 'inside', setting: 'rural',
      state: start('sondhya', 'face', { away: sits, stretch: 0.8, pale: 0.4, poses: { hero: 'absent', near: 'offerRight' } }, { physiology: rising }),
      segments: [
        { text: 'মৃগীতে মস্তিষ্কের বিদ্যুৎ সংকেত হঠাৎ এলোমেলো হয়।', ev: ['epsoc-fds', 'nhs-seizure'], cue: { ...into('brain', { ...brain }, { stretch: 0.8 }), highlight: ['motor-sensory', 'temporal'], labels: ['motor-sensory'] } },
        { text: 'অন্য রকমে বিদ্যুৎ এলোমেলো হয় না। আবেগ আর নড়াচড়ার যোগাযোগ বদলে যায়।', ev: ['ninds-fnd', 'epsoc-fds'], cue: { parts: { ...brain, ...all(DEEP, 'ghost'), amygdala: 'solid' }, cut: 1, highlight: ['amygdala', 'motor-sensory'], labels: ['amygdala', 'motor-sensory'] } },
        { text: 'দুটোই সত্যি। দুটোরই চিকিৎসা আছে।', ev: ['epsoc-fds', 'ninds-fnd'], cue: { highlight: [], labels: [] } },
        { text: 'চোখে দেখে আলাদা করা যায় না। একজনের দুটোই থাকতে পারে।', ev: ['epsoc-fds', 'nhsscot-fds'], cue: { ...back('pair', { stretch: 0.6 }), labels: [] } },
      ],
      note: 'সরল করা ছবি। গবেষণা এখনো চলছে, সবার মস্তিষ্কে একইভাবে হয় না।',
    },
    {
      id: 'jf-outside', title: 'উঠানভরা চোখ', beat: 'companion', lens: 'outside', setting: 'rural',
      state: start('sondhya', 'yard', { away: seenLying, stretch: 0.95, stare: 0.7, poses: { near: 'notice', by: 'wonder' } }, { physiology: high }),
      segments: [
        { text: 'রেহানা মাটিতে শুয়ে। উঠানে লোক জমে গেছে।', ev: [] },
        { text: 'ওকে জিনে ধরেছে!', ev: [], voice: 'other', who: 'far', cue: { view: 'crowd' } },
        { text: 'নাটক করছে। বিয়ে দাও, ঠিক হয়ে যাবে।', ev: [], voice: 'other', who: 'far', cue: { view: 'near' } },
        { text: 'সব শুনছি। খুব লজ্জা লাগছে।', ev: ['ilae-pnes-voices'], ...inner, cue: { view: 'rest', stage: { away: lies, stare: 0, thoughts: [] } } },
        { text: 'এটা নাটক নয়। কষ্টটা সত্যি, শরীরটাও সত্যি কাঁপে।', ev: ['epsoc-fds', 'ds-conversion-2025'], cue: { view: 'laid' } },
        { text: 'ছোটদেরও হয়। একবার এক স্কুলে একসঙ্গে অনেক মেয়ে অসুস্থ হয়েছিল, কেউ কেউ কাঁপছিল। ভিড় আর গুজবে তা বেড়েছিল।', ev: ['gopalganj-2016', 'nimh-bd-2019'], cue: { view: 'aid' } },
      ],
    },
    {
      id: 'jf-belief', title: 'দোয়া, আর ডাক্তার', beat: 'belief', lens: 'outside', setting: 'rural',
      state: start('sondhya', 'by', { away: ['hero', 'far', 'farther'], stretch: 0.85, poses: { near: 'notice', by: 'standing' } }, { physiology: rising }),
      segments: [
        { text: 'মা ইমাম সাহেবকে ডেকেছেন। এমন সময়ে অনেকেই আগে তাঁর কাছে যান।', ev: ['korail-2024', 'nimh-pathway-2025'] },
        { text: 'আমি দোয়া করছি। আপনারা ওকে হাসপাতালেও নিন।', ev: [], ...imam, cue: { view: 'yard' } },
        { text: 'দোয়া মনে শক্তি দেয় অনেককে। চিকিৎসাও পাশে পাশে চলুক।', ev: ['korail-2024'], cue: { view: 'aid' } },
        { text: 'বাঁধা, মারা, ধোঁয়া দেওয়া বা না খাইয়ে রাখা নয়। তাতে ক্ষতি হয়।', ev: ['epsoc-fds', 'hrw-shackling'], cue: { view: 'near' } },
        { text: 'শুধু ঝাড়ফুঁকে দেরি হলে মৃগীর মতো রোগও ধরা পড়ে না।', ev: ['epilepsy-bd-2020', 'ds-conversion-2025'], cue: { view: 'laid', stage: { away: lies } } },
      ],
      interaction: {
        type: 'say', prompt: 'মা এখন কী বললে ভালো হয়?',
        cue: { view: 'aid', stage: { away: lies, poses: { near: 'toLeft' } } },
        options: [
          { text: 'ঢং বন্ধ কর! লোকে কী বলবে?', fits: false, cue: { view: 'laid', stage: { away: lies, pale: 0.8, stretch: 1 } }, reply: 'সে শুনতে পাচ্ছে। লজ্জা আর ভয় চাপটা বাড়ায়।', evidence: ['ds-conversion-2025', 'ilae-pnes-voices'] },
          { text: 'আমি আছি। তুই নিরাপদ।', fits: true, cue: { view: 'laid', stage: { away: lies, pale: 0.1, stretch: 0.5 } }, reply: 'সাড়া না দিলেও কথাটা কানে যেতে পারে। শান্ত গলাই দরকার।', evidence: ['nhsscot-fds', 'epsoc-fds', 'ilae-pnes-voices'] },
          { text: 'ধরে রাখো, নড়তে দিও না!', fits: false, cue: { view: 'aid', stage: { away: lies, pale: 0.7, stretch: 1 } }, reply: 'চেপে ধরলে ব্যথা লাগে, ভয়ও বাড়ে। জায়গা ফাঁকা করুন।', evidence: ['epsoc-fds'] },
          { text: 'একটু সরে দাঁড়ান। কাল ডাক্তার দেখাব।', fits: true, cue: { view: 'aid', stage: { away: lies, pale: 0.1, stretch: 0.4 } }, reply: 'ভিড় কমল, পথটাও ঠিক হলো। প্রথমবার হলে কাল নয়, এখনই নিন।', evidence: ['nhsscot-fds', 'nhs-seizure'] },
        ],
      },
    },
    {
      id: 'jf-aid', title: 'তখন যা করবেন', beat: 'steps', lens: 'outside', setting: 'rural',
      state: start('sondhya', 'aid', { away: lies, stretch: 0.7, poses: { near: 'toLeft' } }, { physiology: rising }),
      segments: [
        { text: 'কারণ যা-ই হোক, প্রথম কাজগুলো একই।', ev: ['epsoc-fds', 'nhs-seizure'] },
        { text: 'মুখে কিছু দেবেন না। চামচ, জুতা, পানি, কিছুই না।', ev: ['nhs-seizure'], cue: { view: 'rest' } },
        { text: 'কাঁপা থামলে এক পাশে কাত করে শোয়ান।', ev: ['nhs-seizure'], cue: { view: 'laid' } },
      ],
      interaction: {
        type: 'touch', prompt: 'রেহানাকে নিরাপদ রাখুন। একে একে ছুঁয়ে দিন।',
        note: 'যা যা হাতের কাছে আছে, তা দিয়েই হয়।',
        done: 'বাতিটা আস্তে আস্তে ফিরছে। রেহানা একা নয়।',
        cue: { view: 'aid', stage: { stretch: 0, poses: { near: 'toLeft' } } },
        from: { stretch: 0.7, pale: 0.4 },
        spots: [
          { mark: 'cushion', name: 'ভাঁজ করা চাদর', reply: 'মাথার নিচে নরম কিছু। চোট লাগবে না।', evidence: ['nhs-seizure', 'epsoc-fds'], cue: { view: 'aid' } },
          { mark: 'jug', name: 'মাটির জগ', reply: 'শক্ত জিনিস সরে গেল।', evidence: ['nhsscot-fds', 'epsoc-fds', 'cdc-seizure-aid'], cue: { view: 'aid' } },
          { mark: 'clock', name: 'দেয়ালের ঘড়ি', reply: 'সময় দেখে রাখুন। ডাক্তার জানতে চাইবেন।', evidence: ['nhs-seizure'], cue: { view: 'aid' } },
          { mark: 'near', name: 'মায়ের হাত', reply: 'চেপে ধরা নয়, পাশে থাকা। নিচু গলায় কথা।', evidence: ['epsoc-fds', 'nhsscot-fds'], cue: { view: 'aid' } },
        ],
      },
    },
    {
      id: 'jf-urgent', title: 'কখন এখনই', beat: 'help', lens: 'outside', setting: 'rural',
      state: start('sondhya', 'laid', { away: lies, stretch: 0.3, poses: { near: 'notice' } }, { physiology: rising }),
      segments: [
        { text: 'জীবনে প্রথমবার হলে, এখনই হাসপাতাল।', ev: ['nhs-seizure'] },
        { text: 'পাঁচ মিনিটের বেশি কাঁপলে, পরপর হলে, জ্ঞান না ফিরলে বা শ্বাসকষ্ট হলে ৯৯৯।', ev: ['nhs-seizure', 'bd-999'], cue: { view: 'aid', overlay: 'emergency', stage: { glow: ['clock'] } } },
        { text: 'জোরে চোট লাগলেও দেরি নয়।', ev: ['nhs-seizure'], cue: { view: 'near', stage: { glow: [] } } },
        { text: 'সঙ্গে কেউ থাকলে একটু ভিডিও রাখুন। শুধু ডাক্তারের জন্য, ফেসবুকের জন্য নয়।', ev: ['sheffield-fds'], cue: { view: 'pair', stage: { away: sits, poses: { hero: 'hold', near: 'toRight' } } } },
      ],
    },
    {
      id: 'jf-doctor', title: 'বিশ্বাস করা', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'আগে দেখব মৃগী বা অন্য অসুখ আছে কি না। দরকারে মস্তিষ্কের তরঙ্গের পরীক্ষা হবে।', ev: ['epsoc-fds', 'ds-conversion-2025', 'ninds-fnd'], ...doctor, cue: { view: 'talk' } },
        { text: 'আপনি ভান করছেন না। আমি বিশ্বাস করি।', ev: ['epsoc-fds', 'ilae-pnes-voices'], ...doctor, cue: { view: 'doctor' } },
        { text: 'এতদিনে কেউ বলল।', ev: ['ilae-pnes-voices'], ...inner, cue: { view: 'face' } },
        { text: 'মৃগী না হলে কথা বলে চিকিৎসা আছে। চাপগুলো চেনা যায়, আগাম টের পাওয়া যায়।', ev: ['epsoc-fds', 'ninds-fnd'], cue: moment('own-brake') },
        { text: 'কাছের হাসপাতাল দিয়েই শুরু করুন। মৃগী কি না, আগে দেখা দরকার। দরকারে মনোরোগ বিশেষজ্ঞ।', ev: ['ds-conversion-2025', 'ninds-fnd'], cue: leave('door', { glow: ['door'] }) },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'pair', overlay: 'alone', stage: { glow: [] } } },
      ],
    },
    {
      id: 'jf-close', title: 'লাইনের চাপ কমে', beat: 'hope', lens: 'inside', setting: 'rural',
      state: start('sondhya', 'pair', { away: sits, stretch: 0.5, poses: { hero: 'tellLeft', near: 'offerRight' } }, { physiology: rising }),
      segments: [
        { text: 'আরেক সন্ধ্যা। রেহানা এবার বলতে শুরু করেছে।', ev: [] },
        { text: 'মা, আমার কিছু কথা ছিল।', ev: [], voice: 'other', who: 'hero', cue: { view: 'wires', stage: { poses: { near: 'toRight' } } } },
        { text: 'আবারও হতে পারে। তবু চিকিৎসা নিলে অনেকের কমে।', ev: ['ninds-fnd', 'nhsscot-fds', 'ilae-pnes-voices'], cue: { view: 'wide' } },
      ],
      interaction: {
        type: 'touch', prompt: 'লাইনে কী কী ঝুলছে? ছুঁয়ে নামিয়ে দিন।',
        note: 'কথা বললেই সব মিটে যায় না। তবে একা বইতে হয় না।',
        done: 'বাতি জ্বলছে। তার আগেও ঠিক ছিল।',
        cue: { view: 'wires', physiology: calm, parts: outside, stage: { stretch: 0, poses: { hero: 'toLeft', near: 'toRight' } } },
        from: { stretch: 0.6, pale: 0.3 },
        spots: [
          { mark: 'load-bag', name: 'কলেজের ব্যাগ', reply: 'পড়াটা থেমে গেছে। কথাটা প্রথমবার বলা হলো।', evidence: ['epsoc-fds'], cue: { view: 'wires' } },
          { mark: 'load-book', name: 'কিস্তির খাতা', reply: 'ঘরের চিন্তা একা মাথায় রাখতে হবে না।', evidence: ['ninds-fnd'], cue: { view: 'wires' } },
          { mark: 'load-phone', name: 'বাজতে থাকা ফোন', reply: 'যে ফোন এলে বুক কাঁপে, তার কথাও বলা যায়।', evidence: ['epsoc-fds'], cue: { view: 'wires' } },
        ],
      },
    },
  ],
  casting: { chamber: { hero: 'shiuli', near: 'rahima' } },
  keyTerms: [
    { term: 'বিচ্ছিন্নতাজনিত বা ফাংশনাল খিঁচুনি', en: 'Dissociative or functional seizure', meaning: 'মৃগীর মতো দেখতে কাঁপা বা সাড়া বন্ধ হওয়া, যাতে মস্তিষ্কের বিদ্যুৎ সংকেত এলোমেলো হয় না। ইচ্ছে করে করা নয়। আছে কি না, তা পরীক্ষা করে শুধু ডাক্তার বলতে পারেন।', evidence: ['epsoc-fds', 'nhsscot-fds'] },
    { term: 'মৃগী', en: 'Epilepsy', meaning: 'মস্তিষ্কের রোগ, যাতে বিদ্যুৎ সংকেত এলোমেলো হয়ে বারবার খিঁচুনি হয়। ছোঁয়াচে নয়, অভিশাপও নয়। চিকিৎসা আছে।', evidence: ['nhs-seizure', 'epilepsy-bd-2020', 'who-epilepsy'] },
  ],
  checks: [
    { id: 'q1', question: 'কেউ শুয়ে কাঁপছে। প্রথমে কী করবেন?', options: ['মুখে চামচ দেবেন', 'চেপে ধরে রাখবেন', 'মাথার নিচে নরম কিছু দিয়ে জায়গা ফাঁকা করবেন'], answer: 2, explain: 'মুখে কিছু দেওয়া বা চেপে ধরা ক্ষতি করে। মাথা বাঁচান, সময় দেখুন, পাশে থাকুন।', scene: 'jf-aid', evidence: ['nhs-seizure', 'epsoc-fds'] },
    { id: 'q2', question: 'দোয়া চলছে। ডাক্তারও কি দেখাতে হবে?', options: ['হ্যাঁ, দুটো পাশাপাশি চলতে পারে', 'না, একটাই বেছে নিতে হয়', 'কয়েক মাস দেখে তারপর'], answer: 0, explain: 'চোখে দেখে মৃগী আলাদা করা যায় না। দেরি হলে চিকিৎসাও দেরি হয়।', scene: 'jf-belief', evidence: ['epsoc-fds', 'epilepsy-bd-2020'] },
  ],
  summary: [
    { text: 'তার ঠিক আছে, আলোটা কিছুক্ষণ নেই।', still: 'jf-load-2' },
    { text: 'ভান নয়। কষ্টটা সত্যি।', still: 'jf-outside-5' },
    { text: 'মাথা বাঁচান, চেপে ধরবেন না।', still: 'jf-aid-3' },
    { text: 'দোয়া চলুক, ডাক্তারও দেখান।', still: 'jf-belief-3' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'কাঁপুনি জোরে দেখানো হয়নি। বাতির কাঁপা আর নেভা দিয়ে বোঝানো হয়েছে। বাঁধা বা মারার দৃশ্য নেই।',
    'জিনের বিশ্বাস সত্যি না মিথ্যা, গল্প তা বলে না। শুধু বলে, দোয়ার সঙ্গে ডাক্তারও লাগবে।',
    'প্রথম খিঁচুনি, পাঁচ মিনিটের বেশি আর জ্ঞান না ফেরা সব সময় জরুরি বলা হয়েছে। স্নায়ুরোগ বিশেষজ্ঞ এই লাইনগুলো দেখবেন।',
    'বাতির ঝিকিমিকি ধীর ও মৃদু রাখা হয়েছে, আলোয় সংবেদনশীল মানুষের কথা ভেবে। তবু বিশেষজ্ঞ দেখবেন।',
    'সেরে ওঠার কোনো কথা দেওয়া হয়নি।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'রেহানার গল্পের প্রথম খসড়া। চালিয়ে দেখা হয়নি। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-24', note: 'বুক, চাপের হরমোন আর গলার দলা ভেতর থেকে দেখা যায়। "কাকে বলি?" নতুন লাইন। কোনো বিশেষজ্ঞ দেখেননি।' }],
};
