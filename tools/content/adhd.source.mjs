// Authoring source: Lamia, thirteen, on the second bench beside an open window, with attention like a paper kite. The pictures carry the story and the voice explains.
// Script outline: research topic T39. People and lines are composed examples, and the app says so.
import { all, back, brain, calm, CORTEX, DEEP, inner, into, outside, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const friend = { voice: 'companion', who: 'near' };
const teacher = { voice: 'other', who: 'by' };
const father = { voice: 'companion', who: 'near' };
const doctor = { voice: 'other', who: 'doctor' };

export default {
  schemaVersion: '1.1.0',
  id: 'adhd',
  version: '0.3.0',
  title: 'মন যখন ঘুড়ির মতো উড়ে যায় (ADHD)',
  subtitle: 'লামিয়ার ঘুড়ি',
  audience: 'যাঁর মন এক জায়গায় থাকে না, তাঁর মা, বাবা, শিক্ষক আর বন্ধু',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'এখানে ক্লাসে বকা আর লজ্জা পাওয়ার ছোট দৃশ্য আছে। এক জায়গায় বাঁচতে ইচ্ছে না করার কথা বলা হয়েছে। লামিয়া বানানো চরিত্র।',
  objectives: ['মন ছুটে গেলে ভেতর থেকে কেমন লাগে', 'এটা কেন আলসেমি বা বেয়াদবি নয়, আর কী করলে মন ফেরে', 'কখন, কোথায় দেখাবেন, আর কেন দেরি করবেন না'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'ad-onset', title: 'সুতা ছুটে গেল', beat: 'onset', lens: 'inside', setting: 'rural',
      state: start('shreni', 'wide', { stretch: 0.03 }),
      segments: [
        { text: 'বেলা এগারোটা। দ্বিতীয় বেঞ্চে লামিয়া, বয়স তেরো।', ev: [], cue: { ease: 4 } },
        { text: 'লেখো। নদীর তিনটা গতি।', ev: [], ...teacher, cue: { view: 'board' } },
        { text: 'লামিয়ার মনোযোগ একটা ঘুড়ির মতো। এখন সুতা হাতে।', ev: [], cue: { view: 'window' } },
        { text: 'নদী নামে পাহাড় থেকে... পাহাড়ে কি চিল থাকে?', ev: [], ...inner, cue: { view: 'page', ease: 5, stage: { stretch: 0.5, poses: { hero: 'gaze' } } } },
        { text: 'ঘুড়ি জানালা দিয়ে বেরিয়ে গেছে। সে টেরও পায়নি।', ev: ['nhs-adhd-young'], cue: { view: 'sky', ease: 6, stage: { stretch: 0.95, poses: { hero: 'gaze' } } } },
      ],
      note: 'ঘুড়ি একটা উপমা। সবার অভিজ্ঞতা এক রকম নয়।',
    },
    {
      id: 'ad-body', title: 'পা থামে না', beat: 'body', lens: 'inside', setting: 'rural',
      state: start('shreni', 'body', { stretch: 0.6, poses: { hero: 'gaze' } }),
      segments: [
        { text: 'পা নিজে থেকেই নড়ে।', ev: ['nhs-adhd-young'], cue: { view: 'touch', stage: { glow: ['hot-feet'], poses: { hero: 'around' } } } },
        { text: 'আঙুল কলম ঘোরায়, খাতার কোণ মোড়ায়।', ev: ['nhs-adhd-young'], cue: { view: 'page', stage: { glow: ['hot-hand'], poses: { hero: 'write' } } } },
        { text: 'মন ধরে রাখতে তার বাড়তি শক্তি লাগে। তাই সে ক্লান্ত হয়ে পড়ে।', ev: ['understood-adhd', 'cdc-adhd-class'], cue: { view: 'face', stage: { glow: [], poses: { hero: 'tired' } } } },
        { text: 'কারও শরীর ছোটে। কারও শুধু মন। মেয়েদেরটা তাই চোখে কম পড়ে।', ev: ['nhs-adhd-young'], cue: { view: 'pair', stage: { poses: { hero: 'gaze' } } } },
      ],
      interaction: {
        type: 'recognise', prompt: 'আপনার বা আপনার কাছের কারও কি এমন হয়?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'কাজ শুরু করি, শেষ করতে পারি না', cue: { view: 'page', stage: { stretch: 0.7, poses: { hero: 'write' } } }, reply: 'মাঝে মাঝে সবারই হয়। ঘরে ও বাইরে, অনেক দিন ধরে হলে দেখিয়ে নেওয়ার মতো।', evidence: ['nimh-adhd'] },
          { text: 'জিনিস হারাই, কথা ভুলে যাই', cue: { view: 'window', stage: { stretch: 0.8, poses: { hero: 'around' } } }, reply: 'ভুলে যাওয়া মানে গুরুত্ব না দেওয়া নয়। তালিকা চোখের সামনে রাখলে সুবিধা হয়।', evidence: ['nhs-adhd-young', 'understood-adhd', 'nimh-adhd'] },
          { text: 'বসে থাকলে ভেতরটা ছটফট করে', cue: { view: 'body', stage: { stretch: 0.6, glow: ['hot-feet'], poses: { hero: 'gaze' } } }, reply: 'বড়দেরও হয়। তখন বাইরে শান্ত দেখালেও ভেতরে ছুট চলে।', evidence: ['rcpsych-adhd', 'nimh-adhd'] },
          { text: 'আমার এমন হয় না', cue: { view: 'room', stage: { stretch: 0.3, poses: { hero: 'write' } } }, reply: 'এই দেশে ৭ থেকে ১৭ বছরের প্রতি ১০০ জনে প্রায় একজনের হয়। আপনার চেনা কেউ হতে পারে।', evidence: ['nimh-bd-2019'] },
        ],
      },
    },
    {
      id: 'ad-calls', title: 'সবাই একসঙ্গে ডাকে', beat: 'thoughts', lens: 'inside', setting: 'rural',
      state: start('shreni', 'ceiling', { stretch: 0.7, poses: { hero: 'around' } }),
      segments: [
        { text: 'পাখা ডাকে।', ev: [], cue: { stage: { glow: ['pakha'] } } },
        { text: 'জানালায় চড়ুই ডাকে।', ev: [], cue: { view: 'window', stage: { glow: ['bird'], poses: { hero: 'gaze' } } } },
        { text: 'জুঁইয়ের পেনসিল বাক্সটাও ডাকে।', ev: [], cue: { view: 'pair', stage: { glow: ['box'], poses: { hero: 'toLeft' } } } },
        { text: 'কী যেন লিখছিলাম?', ev: [], ...inner, cue: { view: 'window', stage: { glow: [], stretch: 1, poses: { hero: 'around' }, thoughts: ['চিল কোথায় ঘুমায়?', 'টিফিনে কী আছে?'] } } },
        { text: 'বোর্ডের লেখা আছে। শুধু তার কাছে পৌঁছায় না।', ev: ['nhs-adhd-young', 'understood-adhd'], cue: { view: 'board', stage: { thoughts: [] } } },
        { text: 'সে চেষ্টা করে না, তা নয়।', ev: ['understood-adhd', 'cdc-adhd-class'], cue: { view: 'room', stage: { poses: { hero: 'write' } } } },
        { id: 'ad-calls-6b', text: 'সে সারাক্ষণ চেষ্টাই করছে।', ev: ['understood-adhd', 'cdc-adhd-class', ...sourcesOf('a-thought')], cue: moment('a-thought', { age: 'teen', stage: { stretch: 0 } }) },
      ],
    },
    {
      id: 'ad-brain', title: 'যে অংশ সুতা ধরে', beat: 'clear-thinking', lens: 'inside', setting: 'rural',
      state: start('shreni', 'face', { stretch: 0.8, poses: { hero: 'gaze' } }),
      segments: [
        { text: 'কপালের পেছনের এই অংশ মন ধরে রাখে, হুট করে কিছু করা থামায়।', ev: ['nimh-adhd-brain'], cue: { ...into('brain', { ...brain }, { stretch: 0.8 }), highlight: ['prefrontal'], labels: ['prefrontal'] } },
        { text: 'গভীরের এই অংশের সঙ্গে তার যোগাযোগ একটু অন্য রকম দেখা গেছে।', ev: ['nimh-adhd-brain'], cue: { parts: { ...brain, ...all(CORTEX, 'ghost'), ...all(DEEP, 'ghost'), prefrontal: 'solid', striatum: 'solid' }, highlight: ['striatum', 'prefrontal'], labels: ['striatum', 'prefrontal'], cut: 0.4 } },
        { text: 'অলসতা নয়। মস্তিষ্কের কাজের ধরনটাই একটু আলাদা।', ev: ['nhsw-adhd'], cue: { parts: brain, highlight: [], labels: [], cut: 0 } },
        { text: 'অনেকটাই আসে বংশ থেকে। একটা মাত্র কারণ কেউ পাননি।', ev: ['nimh-adhd', 'cdc-adhd-about'], cue: { ...back('window', { stretch: 0.7, poses: { hero: 'gaze' } }), labels: [] } },
      ],
      note: 'হাজারো শিশুর ছবির গড় থেকে এই মিল পাওয়া। মস্তিষ্কের ছবি দেখে কারও ADHD আছে কি না বলা যায় না।',
    },
    {
      id: 'ad-blame', title: 'আবার লামিয়া', beat: 'companion', lens: 'outside', setting: 'rural',
      state: start('shreni', 'by', { stretch: 0.9, poses: { hero: 'gaze' } }),
      segments: [
        { text: 'আবার জানালায়? তোমার মন কোথায় থাকে?', ev: [], ...teacher },
        { text: 'সবাই ঘুরে তাকায়। খাতার পাতা অর্ধেক খালি।', ev: [], cue: { view: 'room', physiology: rising, stage: { stare: 0.7, poses: { hero: 'startle' } } } },
        { text: 'অলস। ফাঁকিবাজ। শুনতে শুনতে সে নিজেও তা-ই ভাবে।', ev: ['understood-adhd', 'rcpsych-adhd'], cue: { view: 'face', stage: { stare: 0.3, poses: { hero: 'tired' } } } },
        { text: 'আমারই দোষ।', ev: sourcesOf('heart-race'), ...inner, cue: moment('heart-race', { age: 'teen', physiology: rising, stage: { stare: 0, mood: 0.4 } }) },
        { id: 'ad-blame-4b', text: 'আমি পারি না।', ev: [], ...inner, cue: leave('face', { poses: { hero: 'ashamed' } }, { age: 'teen' }) },
        { text: 'আপা খারাপ মানুষ নন। তাঁকেও কেউ বলেনি, এর একটা নাম আছে।', ev: [], cue: { view: 'by', stage: { mood: 0.2 } } },
      ],
      interaction: {
        type: 'say', prompt: 'আপনি আপার জায়গায়। কী বলবেন?',
        cue: { view: 'by', physiology: rising, stage: { stretch: 0.9, poses: { hero: 'tired' } } },
        options: [
          { text: '"দুই ঘা দিলেই মন আসবে।"', fits: false, cue: { view: 'face', stage: { stretch: 1, pale: 0.3, poses: { hero: 'startle' } } }, reply: 'মারলে শেখা হয় না, ভয় শেখা হয়। স্কুলে শিশুকে মারা এ দেশে বেআইনি।', evidence: ['who-corporal', 'endcp-bd'] },
          { text: '"জুঁই পারে, তুমি পারো না কেন?"', fits: false, cue: { view: 'pair', stage: { stretch: 1, poses: { hero: 'tired', near: 'notice' } } }, reply: 'তুলনায় লজ্জা বাড়ে। কাজটা তবু বাকিই থাকে।', evidence: ['who-corporal', 'understood-adhd'] },
          { text: '"শুধু প্রথম লাইনটা লেখো। তারপর আমাকে দেখাও।"', fits: true, cue: { view: 'page', physiology: calm, stage: { stretch: 0.3, poses: { hero: 'write' } } }, reply: 'ছোট কাজ, একবারে একটা কথা, শান্ত গলায়। এতে ধরতে সুবিধা হয়।', evidence: ['nhs-adhd-young', 'cdc-adhd-class'] },
          { text: '"বোর্ডটা মুছে দেবে?"', fits: true, cue: { view: 'by', physiology: calm, stage: { stretch: 0.35, poses: { hero: 'notice' } } }, reply: 'একটু নড়ার সুযোগ পেলে আবার বসা সহজ হয়।', evidence: ['cdc-adhd-class'] },
        ],
      },
    },
    {
      id: 'ad-belief', title: 'নজর, মোবাইল, নাকি বেত', beat: 'belief', lens: 'outside', setting: 'rural',
      state: start('shreni', 'near', { stretch: 0.7, poses: { hero: 'tired', near: 'toRight' } }),
      segments: [
        { text: 'দাদি বলে, তোর নজর লেগেছে। কাকা বলে, সব মোবাইলের দোষ।', ev: [], ...friend },
        { text: 'দোয়া মনে ভরসা দেয়। চলুক।', ev: [], cue: { view: 'pair', stage: { poses: { hero: 'toLeft', near: 'toRight' } } } },
        { text: 'মোবাইল মন টানে, তাই সময় বেঁধে দেওয়া ভালো।', ev: ['cdc-adhd-about'], cue: { view: 'face' } },
        { text: 'তবে এমন মন নিয়ে মানুষ মোবাইলের অনেক আগেও ছিল।', ev: ['adhd-history'], cue: { view: 'sky', stage: { poses: { hero: 'gaze', near: 'write' } } } },
        { text: 'দোয়ার পাশে কারণটাও জানুন। তাহলে সাহায্যের পথ খোলে।', ev: ['nimh-adhd'], cue: { view: 'pair', stage: { stretch: 0.5, poses: { hero: 'toLeft', near: 'toRight' } } } },
      ],
    },
    {
      id: 'ad-tether', title: 'সুতা হাতে আনা', beat: 'steps', lens: 'outside', setting: 'rural',
      state: start('shreni', 'window', { stretch: 0.85, poses: { hero: 'gaze' } }),
      segments: [
        { text: '"মন দাও" বললেই মন আসে না।', ev: ['cdc-adhd-class'] },
        { text: 'ছোট কাজ। ছোট সময়। মাঝে একটু নড়াচড়া।', ev: ['nhs-adhd-young', 'cdc-adhd-class'], cue: { view: 'page' } },
        { text: 'মেয়েটাকে নয়, তার চারপাশটা একটু সাজান।', ev: ['cdc-adhd-class'], cue: { view: 'touch' } },
      ],
      interaction: {
        type: 'touch', prompt: 'লামিয়ার ঘুড়িটা ফিরিয়ে আনুন। একে একে ছুঁয়ে দিন।',
        note: 'ঘরে পড়ার সময়ও এগুলো চলে। কার কোনটা কাজে লাগে, একটু একটু করে দেখুন।',
        done: 'সুতা এখন তার নিজের হাতে।',
        cue: { view: 'touch', physiology: calm, parts: outside, ease: 12, stage: { stretch: 0.06, poses: { hero: 'hold' } } },
        from: { stretch: 0.9 },
        spots: [
          { mark: 'pata', name: 'জানালার পাল্লা', reply: 'একটা টান কমল। চুপচাপ জায়গায় বসালেও হয়।', evidence: ['cdc-adhd-class'], cue: { view: 'touch' } },
          { mark: 'slip', name: 'ছোট কাগজ', reply: 'পুরো পাতা ঢাকা। সামনে শুধু একটা লাইন।', evidence: ['nhs-adhd-young', 'cdc-adhd-class'], cue: { view: 'touch' } },
          { mark: 'ghori', name: 'বালুর ঘড়ি', reply: 'পনেরো থেকে বিশ মিনিট কাজ, তারপর একটু ছুটি।', evidence: ['nhs-adhd-young'], cue: { view: 'touch' } },
          { mark: 'duster', name: 'ডাস্টার', reply: 'বোর্ড মোছার কাজটা তার। শরীর একটু নড়ার সুযোগ পেল।', evidence: ['cdc-adhd-class'], cue: { view: 'touch' } },
        ],
      },
    },
    {
      id: 'ad-strength', title: 'ঘুড়ি উড়তেও জানে', beat: 'hope', lens: 'outside', setting: 'rural',
      state: start('shreni', 'face', { stretch: 0.15, poses: { hero: 'explain' } }),
      segments: [
        { text: 'আপা, নদী সোজা যায় না কেন?', ev: [], voice: 'other', who: 'hero' },
        { text: 'এই প্রশ্নটা আজ পর্যন্ত কেউ করেনি।', ev: [], ...teacher, cue: { view: 'by' } },
        { text: 'যা ভালো লাগে, তাতে তার মন গভীরে ডুবে যেতে পারে।', ev: ['rcpsych-adhd'], cue: { view: 'sky', stage: { stretch: 0.6, poses: { hero: 'gaze' } } } },
        { text: 'নতুন চিন্তা, কৌতূহল, বিপদে ঠান্ডা মাথা: অনেকে নিজের এই দিকগুলোর কথা বলেন।', ev: ['rcpsych-adhd'], cue: { view: 'window' } },
        { text: 'ভালোটুকু তখনই বলুন। "প্রথম লাইনটা সুন্দর হয়েছে।"', ev: ['nhs-adhd-young', 'nimh-adhd', 'cdc-adhd-class'], cue: { view: 'page', stage: { stretch: 0.12, poses: { hero: 'write' } } } },
        { text: 'বাড়ির কাজ কী, আমি লিখে দেব। তুই ব্যাগে লাগিয়ে রাখিস।', ev: ['nhs-adhd-young'], ...friend, cue: { view: 'pair', stage: { poses: { hero: 'toLeft', near: 'toRight' } } } },
        { id: 'ad-strength-6b', text: 'ঘরেও তা-ই। একবারে একটা কথা বলুন। বড় কাজটা ছোট ছোট ভাগে দিন।', ev: ['nhs-adhd-young'], cue: { view: 'page' } },
      ],
    },
    {
      id: 'ad-doctor', title: 'কখন দেখাবেন', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'আমিও এমন ছিলাম। আজও রোজ চাবি খুঁজি।', ev: ['nhs-adhd-young', 'rcpsych-adhd'], ...father, cue: { view: 'talk' } },
        { text: 'বংশে থাকে, বড় হলেও থাকে। সাহায্য যেকোনো বয়সে নেওয়া যায়।', ev: ['nimh-adhd', 'rcpsych-adhd'], cue: { view: 'pair' } },
        { text: 'ঘরে আর স্কুলে, ছয় মাসের বেশি এমন চললে আর পড়া বা সম্পর্কে ক্ষতি হলে দেখান।', ev: ['nimh-adhd'], cue: { view: 'talk' } },
        { text: 'কম ঘুম, দুশ্চিন্তা, কানে কম শোনা: এতেও এমন হয়। আগে সেগুলো দেখব।', ev: ['cdc-adhd-diagnosis', 'nhs-adhd-young'], ...doctor, cue: { view: 'doctor' } },
        { text: 'পাঁচ বছরের ছোট শিশু এমনিতেই ছটফটে। তাড়াহুড়ো করে নাম দেবেন না।', ev: ['nhs-adhd-young'], cue: { view: 'pair' } },
        { text: 'ওষুধ সবার লাগে না। লাগলে বিশেষজ্ঞ ঠিক করবেন, নিজে শুরু বা বন্ধ নয়।', ev: ['nhs-adhd-young'], ...doctor, cue: { view: 'doctor' } },
        { text: 'মেডিকেল কলেজের মানসিক রোগ বিভাগ বা শিশু বিকাশ কেন্দ্র। ঢাকায় জাতীয় মানসিক স্বাস্থ্য ইনস্টিটিউট।', ev: ['adhd-dhaka', 'ds-bikash', 'nimh-contact'], cue: { view: 'door', stage: { glow: ['door'] } } },
        { text: 'এর সঙ্গে মন খারাপ বা দুশ্চিন্তাও থাকতে পারে। তাই সেটাও দেখানো দরকার।', ev: ['nhs-adhd-young'], cue: { view: 'face', stage: { glow: [] } } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts', 'nhs-adhd-young'], cue: { view: 'pair', overlay: 'alone' } },
      ],
    },
    {
      id: 'ad-close', title: 'আবার সেই জানালা', beat: 'prepare', lens: 'inside', setting: 'rural',
      state: start('shreni', 'wide', { stretch: 0.6, poses: { hero: 'gaze' } }, { physiology: rising }),
      segments: [
        { text: 'আজও ঘুড়ি বেরিয়ে যায়।', ev: ['nimh-adhd'] },
        { text: 'শুধু এখন সে জানে, সুতাটা কোথায়।', ev: [], cue: { view: 'window', stage: { stretch: 0.45, poses: { hero: 'hold' } } } },
        { text: 'ফিরে আয়। শুধু এই লাইনটা।', ev: [], ...inner, cue: { view: 'body', stage: { stretch: 0.35, poses: { hero: 'hold' } } } },
      ],
      interaction: {
        type: 'settle', prompt: 'সুতা একটু একটু করে গুটিয়ে আনুন। লম্বা করে শ্বাস ছাড়ুন, একবার ছোঁয়া।',
        done: 'ঘুড়ি কাছে। দরকার হলে আবার উড়বে।', note: 'লম্বা করে শ্বাস ছাড়লে আপনার শরীরও একটু ধীর হতে পারে।',
        rates: [94, 87, 80, 74],
        cue: { view: 'window', stage: { stretch: 0.04, poses: { hero: 'hold' } } },
      },
    },
  ],
  casting: { chamber: { hero: 'meem', near: 'selim' } },
  keyTerms: [
    { term: 'ADHD', en: 'Attention deficit hyperactivity disorder', meaning: 'মন ধরে রাখা, স্থির থাকা বা হুট করে কিছু করা থামানো বেশি কঠিন হয়, এমন একটা ধরন। ছোটবেলা থেকে থাকে। আলসেমি বা বেয়াদবি নয়।', evidence: ['nhs-adhd-young', 'nhsw-adhd'] },
    { term: 'গভীর মনোযোগ', en: 'Hyperfocus', meaning: 'ভালো লাগা কাজে মন খুব গভীরে ডুবে যাওয়া। তখন কাজ অনেক এগোতে পারে।', evidence: ['rcpsych-adhd'] },
  ],
  checks: [
    { id: 'q1', question: 'লামিয়া আবার জানালায় তাকিয়ে। কোন কথাটা সাহায্য করে?', options: ['"সবার সামনে দাঁড়িয়ে থাকো।"', '"শুধু প্রথম লাইনটা লেখো।"', '"জুঁইকে দেখে শেখো।"'], answer: 1, explain: 'একবারে একটা ছোট কাজ, শান্ত গলায় বললে ধরা সহজ হয়।', scene: 'ad-tether', evidence: ['nhs-adhd-young', 'cdc-adhd-class'] },
    { id: 'q2', question: 'ADHD কেন হয়?', options: ['আলসেমি থেকে', 'শুধু মোবাইল থেকে', 'অনেকটা বংশ থেকে, পুরো কারণ জানা নেই'], answer: 2, explain: 'গবেষণায় বংশের ভূমিকা বড় দেখা গেছে। একটা মাত্র কারণ পাওয়া যায়নি।', scene: 'ad-brain', evidence: ['nimh-adhd', 'cdc-adhd-about'] },
  ],
  summary: [
    { text: 'মন ছুটে যায়। আলসেমি নয়।', still: 'ad-onset-5' },
    { text: 'একবারে একটা ছোট কাজ।', still: 'ad-tether-2' },
    { text: 'মার বা তুলনা নয়, ভালোটুকু বলুন।', still: 'ad-strength-5' },
    { text: 'যেকোনো বয়সে দেখানো যায়।', still: 'ad-doctor-2' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'কাউকে অলস বা খারাপ বলা হয়নি। কথাগুলো শোনা গেছে শুধু ভুল ধারণা হিসেবে, আর সঙ্গে সঙ্গে উত্তর দেওয়া হয়েছে।',
    'মারার কোনো দৃশ্য নেই। কথাটা শুধু ভুল উত্তর হিসেবে আছে।',
    'দর্শকের ADHD আছে কি না, তা কোথাও বলা হয়নি। কম ঘুম, দুশ্চিন্তা ও কানের কথা আগে দেখতে বলা হয়েছে।',
    'কোনো ওষুধের নাম বা মাত্রা নেই।',
    'সেবার জায়গা বদলাতে পারে। প্রকাশের আগে আবার মিলিয়ে নিতে হবে।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'লামিয়ার গল্পের প্রথম খসড়া। চালিয়ে দেখা হয়নি। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-23', note: 'ঘরের মানুষ কী করবেন, তা যোগ: ad-strength-6b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.3.0', date: '2026-12-24', note: 'কথা বদলায়নি। দুর্বল তিন দৃশ্য পালিশ: নড়া পা আর খাতায় হাত দেখা যায়, "চেষ্টাই করছে" লাইনে জাগা মস্তিষ্ক, বকা শুনে ভেতর থেকে জোরে চলা হৃৎপিণ্ড, তারপর আবার মুখ। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }],
};
