// Sakib, nineteen, under a mosquito net at two in the morning: door after door out of his phone, and a mother who one day sits down and asks to see.
import { calm, inner, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const sakib = { ...inner, who: 'hero' }, mahin = { voice: 'other', who: 'by' }, ma = { voice: 'companion', who: 'near' }, upset = { voice: 'other', who: 'near' }, doctor = { voice: 'other', who: 'doctor' };
const teen = { age: 'teen' };
/** At night only the two brothers are there; in the morning the little one is up, and later their mother stands in the door. */
const night = { away: ['near', 'by'] }, dawn = { away: ['near', 'bhai'] }, seen = { away: ['bhai', 'by'] }, eyes = { away: ['bhai', 'by', 'near'] };

export default {
  schemaVersion: '1.1.0', id: 'one-more', version: '0.2.0',
  title: 'আর একটা, তারপর ঘুমাব', subtitle: 'মোবাইল ও গেমের টান, সাকিবের চোখে',
  audience: '১০ থেকে ১৯ বছরের ছেলেমেয়ে, তাদের মা-বাবা, আর রাতে যাঁদের হাত থেকে ফোন নামে না',
  ages: ['teen', 'adult'],
  contentNote: 'রাত জেগে গেম খেলার দৃশ্য আছে। কোনো আসল গেমের নাম বা ছবি নেই। কেউ কাউকে মারে না, ফোনও ভাঙে না।',
  objectives: ['একটার পর একটা কেন চলতেই থাকে, মাথার ভেতরে দেখা', 'বেশি খেলা আর সমস্যার তফাত জানা', 'পুরো বন্ধ না করে, সবাই মিলে একটা নিয়ম বানানো'],
  disclaimer: 'এটি বোঝার জন্য তৈরি গল্প। চিকিৎসার বিকল্প নয়।',
  scenes: [
    {
      id: 'om-night', title: 'রাত দুইটা', beat: 'onset', lens: 'outside', setting: 'urban',
      state: start('moshari', 'wide', { ...night, stretch: 0, poses: { hero: 'late' } }),
      segments: [
        { text: 'রাত দুইটা। মশারির ভেতরে শুধু ফোনের নীল আলো।', ev: [] },
        { text: 'সাকিবের বয়স উনিশ। পাশে ঘুমিয়ে আছে ছোট ভাই মাহিন।', ev: [], cue: { view: 'sleeper', ease: 5 } },
        { text: 'আর একটা। তারপর ঘুমাব।', ev: [], ...sakib, cue: { view: 'face', ease: 4, stage: { thoughts: ['আর একটা'] } } },
        { text: 'সে একটুও নড়েনি। শুধু ঘড়ির কাঁটা দৌড়াচ্ছে।', ev: [], cue: { view: 'clock', ease: 5, stage: { thoughts: [], glow: ['clock'] } } },
        { text: 'রাতে হাতে ফোন থাকলে অনেকেরই ঘুম পিছিয়ে যায়।', ev: ['lebourgeois-2017', 'apa-youth-social-2024'], cue: { view: 'wide', ease: 5 } },
      ],
    },
    {
      id: 'om-doors', title: 'দরজার পর দরজা', beat: 'urge', lens: 'inside', setting: 'urban',
      state: start('moshari', 'both', { ...night, stretch: 0.1, poses: { hero: 'late' } }, { physiology: rising }),
      segments: [
        { text: 'একটা দরজা খোলে। ভেতরে আরেকটা দরজা।', ev: [], cue: { ease: 5, stage: { stretch: 0.26 } } },
        { text: 'পরেরটায় কী আছে, জানা নেই। তাই হাত থামে না।', ev: ['brevers-2013', 'berridge-robinson-2016'], ...sakib, cue: { view: 'hands', ease: 6, stage: { stretch: 0.5 } } },
        { text: 'কোনো কোনোটায় সত্যিই ভালো কিছু থাকে।', ev: ['brevers-2013'], cue: { view: 'both', ease: 5, stage: { stretch: 0.72 } } },
        { text: 'কখন আসবে, বলা যায় না।', ev: ['brevers-2013', 'berridge-robinson-2016'], cue: { view: 'face', ease: 5, stage: { stretch: 0.8 } } },
        { id: 'om-doors-4b', text: 'টানটা এখানেই।', ev: ['brevers-2013', 'berridge-robinson-2016', ...sourcesOf('pull')], cue: moment('pull', teen) },
        { text: 'ছোট ভিডিওতেও তাই। একটা শেষ হলে আরেকটা নিজেই আসে।', ev: ['apa-youth-social-2024'], cue: leave('both', { stretch: 1, poses: { hero: 'late' } }, { ...teen, body: 'alert', ease: 6 }) },
        { text: 'এই দরজার শেষ নেই। থামার জায়গাও কেউ বানায়নি।', ev: ['apa-youth-social-2024'], cue: { view: 'wide', ease: 6 } },
      ],
    },
    {
      id: 'om-brain', title: 'টান আর ব্রেক', beat: 'thoughts', lens: 'inside', setting: 'urban',
      state: start('moshari', 'both', { ...night, stretch: 0.7, glow: ['clock'], poses: { hero: 'late' } }, { physiology: rising }),
      segments: [
        { text: 'জিতলে ভালো লাগে। টানটা কিন্তু শুরু হয় তারও আগে।', ev: ['berridge-robinson-2016'] },
        { text: 'মাথার এই পথটা চাওয়ার। সে শুধু বলে, আর একবার।', ev: sourcesOf('pull'), cue: moment('pull', teen) },
        { text: 'থামতে সাহায্য করে সামনের অংশ। এই বয়সে সেটা এখনো তৈরি হচ্ছে।', ev: ['nimh-teen-brain', ...sourcesOf('second-look')], cue: moment('second-look', teen) },
        { text: 'ঘুম কম হলে নিজেকে থামানো আরও কঠিন হয়।', ev: ['nimh-teen-brain', ...sourcesOf('thinking-dims')], cue: moment('thinking-dims', teen) },
        { text: 'আমি কি তাহলে খারাপ?', ev: [], ...sakib, cue: leave('both', { stretch: 0.5, thoughts: ['পারি না কেন'], poses: { hero: 'ashamed' } }, { ...teen, body: 'alert', ease: 5 }) },
        { text: 'না। টানটা জোরালো, আর ব্রেকটা এখনো তৈরি হচ্ছে।', ev: ['berridge-robinson-2016', 'nimh-teen-brain'], cue: { view: 'wide', ease: 5, stage: { thoughts: [], stretch: 0.35, poses: { hero: 'sit' } } } },
      ],
    },
    {
      id: 'om-body', title: 'শরীর কী বলছে', beat: 'body', lens: 'inside', setting: 'urban',
      state: start('moshari', 'both', { ...night, stretch: 0.3, glow: ['clock'], poses: { hero: 'wipe' } }, { physiology: rising }),
      segments: [
        { text: 'চোখ জ্বলছে। পর্দার দিকে তাকিয়ে থাকলে পলক কম পড়ে।', ev: ['cleveland-eye-strain'] },
        { text: 'মাথা ঝুঁকে আছে অনেকক্ষণ। ঘাড় আর কাঁধ শক্ত।', ev: ['cleveland-eye-strain', ...sourcesOf('head-tight')], cue: moment('head-tight', teen) },
        { text: 'অন্ধকার নামলে মাথা শরীরকে জানায়, রাত হয়েছে।', ev: ['statpearls-melatonin'], cue: moment('wide-awake', { ...teen, highlight: ['hypothalamus'], labels: [], paths: [] }) },
        { text: 'চোখে আলো পড়লে খবরটা দেরিতে যায়।', ev: ['statpearls-melatonin', 'lebourgeois-2017'], cue: leave('hands', { stretch: 0.3, poses: { hero: 'late' } }, { ...teen, body: 'alert', ease: 5 }) },
      ],
      interaction: {
        type: 'recognise', prompt: 'তোমার কোনটা হয়?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবে, কোথাও রাখা হয় না।',
        options: [
          { text: 'চোখ জ্বলে বা ঝাপসা দেখি', cue: { view: 'face', stage: { poses: { hero: 'late' } } }, reply: 'বিশ মিনিট পরপর একটু দূরে তাকাও, বিশ সেকেন্ড। চোখের স্থায়ী ক্ষতি হয় না।', evidence: ['cleveland-eye-strain'] },
          { text: 'ঘাড় বা মাথা ব্যথা করে', cue: { view: 'both', stage: { poses: { hero: 'late' } } }, reply: 'অনেকক্ষণ একভাবে থাকলে এমন হতে পারে। বারবার হলে ডাক্তার দেখাও।', evidence: ['cleveland-eye-strain', 'nhs-wales-headache'] },
          { text: 'সকালে উঠতে পারি না', cue: { view: 'clock', stage: { poses: { hero: 'late' } } }, reply: 'তেরো থেকে আঠারো বছরে রোজ আট থেকে দশ ঘণ্টা ঘুম লাগে।', evidence: ['cdc-sleep'] },
          { text: 'থামব ভেবেও থামতে পারি না', cue: { view: 'both', stage: { stretch: 0.8, poses: { hero: 'late' } } }, reply: 'এটা অনেকের হয়। কী করা যায়, সামনে দেখবে। একা পারতেই হবে, এমন নয়।', evidence: ['youngminds-gaming', 'raisingchildren-gaming'] },
        ],
      },
    },
    {
      id: 'om-morning', title: 'একই সকাল, মায়ের চোখে', beat: 'aftermath', lens: 'outside', setting: 'urban',
      state: start('moshari', 'window', { ...dawn, stretch: 0.2, glow: ['clock'], poses: { hero: 'late' } }, { physiology: rising }),
      segments: [
        { text: 'দূরে ফজরের আজান। জানালাটা ফিকে হয়ে এল।', ev: [], cue: { ease: 5, stage: { glow: ['dawn'] } } },
        { text: 'মাহিন স্কুলে যাচ্ছে। সাকিব এখনো ঘুমায়নি।', ev: [], cue: { view: 'morning', ease: 5, stage: { stretch: 0 } } },
        { text: 'ভাইয়া, তুমি সারা রাত জেগে ছিলে?', ev: [], ...mahin, cue: { view: 'bhai', ease: 4 } },
        { text: 'এবার দরজায় মা।', ev: [], cue: { view: 'morning', ease: 4, stage: { ...seen } } },
        { text: 'সারা রাত ফোন, সারা দিন ঘুম। অলস হয়ে গেছে।', ev: [], ...upset, cue: { view: 'ma', ease: 4 } },
        { text: 'মা দেখেন একটা ছেলে আর একটা ফোন। দরজাগুলো দেখেন না।', ev: [], cue: { view: 'both', ease: 6, stage: { ...eyes } } },
        { text: 'কী হচ্ছে, আমিও তো বলতে পারি না।', ev: [], ...sakib, cue: { view: 'both', ease: 4, stage: { stretch: 0.5, thoughts: ['কীভাবে বলি'], poses: { hero: 'ashamed' } } } },
      ],
    },
    {
      id: 'om-why', title: 'সে কী খুঁজছিল', beat: 'belief', lens: 'outside', setting: 'urban',
      state: start('dupur', 'face', { away: ['near', 'by'], stretch: 0, poses: { hero: 'low' } }),
      segments: [
        { text: 'কলেজের ফলটা ভালো হয়নি। বন্ধুরাও দূরে চলে গেছে।', ev: [] },
        { text: 'গেমে ঢুকলে কেউ ফলের কথা জিজ্ঞেস করে না।', ev: [], ...sakib, cue: { view: 'wide', ease: 4, stage: { poses: { hero: 'phone' } } } },
        { text: 'মন খারাপ, চাপ বা একঘেয়েমি ভুলতে অনেকে গেমে ডুবে যায়।', ev: ['raisingchildren-gaming'], cue: { view: 'hands', ease: 5, stage: { stretch: 0.3 } } },
        { text: 'লোকে বলে, গেম খেললেই আসক্ত।', ev: ['who-gaming'], cue: { view: 'wide', ease: 5, stage: { stretch: 0 } } },
        { text: 'তা নয়। যারা খেলে, তাদের অল্প কজনেরই এই সমস্যা হয়।', ev: ['who-gaming'], cue: { view: 'things', ease: 6 } },
        { text: 'খেলায় আনন্দ আছে, বন্ধুও হয়। খেলা দোষের নয়।', ev: ['youngminds-gaming'], cue: { view: 'face', ease: 5 } },
        { text: 'প্রশ্ন দুটো। থামাতে পারছ কি না। আর ক্ষতি হচ্ছে কি না।', ev: ['who-gaming'], cue: { view: 'hands', ease: 5 } },
      ],
    },
    {
      id: 'om-mother', title: 'কী খেলিস, আমাকে দেখা', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('dupur', 'pair', { away: ['by'], stretch: 0.3, poses: { hero: 'phone', near: 'toRight' } }, { physiology: rising }),
      segments: [
        { text: 'মা এবার ফোন কেড়ে নেন না। পাশে এসে বসেন।', ev: ['raisingchildren-gaming'], cue: { ease: 4, stage: { stretch: 0.15 } } },
        { text: 'কী খেলিস? আমাকে একটু দেখা।', ev: ['youngminds-gaming'], ...ma, cue: { view: 'near', ease: 4 } },
        { text: 'এই দলে আমরা চারজন। একজন রাজশাহীর।', ev: [], ...sakib, cue: { view: 'hands', ease: 4, stage: { stretch: 0 } } },
        { text: 'মা বকেন না। শোনেন।', ev: ['raisingchildren-gaming'], cue: { view: 'pair', ease: 5, physiology: calm } },
        { text: 'ফলটার পর থেকে খুব একা লাগে, মা।', ev: [], ...sakib, cue: { view: 'face', ease: 4, stage: { poses: { hero: 'tellLeft' } } } },
        { text: 'ফোনের পেছনের কষ্টটা এই প্রথম কেউ দেখল।', ev: ['raisingchildren-gaming'], cue: { view: 'pair', ease: 5 } },
      ],
      interaction: {
        type: 'say', prompt: 'রাত জেগে ফোনে ডুবে থাকে, এমন কাউকে কোনটা বলবে?',
        options: [
          { text: 'ফোনটা আজই ভেঙে ফেলব।', fits: false, cue: { view: 'face', stage: { stretch: 0.6, poses: { hero: 'phone' } } }, reply: 'রাগে কথা বন্ধ হয়ে যায়। শান্ত গলায়, পাশে বসে শুরু করা যায়।', evidence: ['raisingchildren-gaming'] },
          { text: 'কোনটা খেলতে ভালো লাগে, বলবি?', fits: true, cue: { view: 'pair', stage: { stretch: 0, poses: { hero: 'tellLeft' } } }, reply: 'সে কী খুঁজছে, এখান থেকেই জানা যায়।', evidence: ['youngminds-gaming', 'raisingchildren-gaming'] },
          { text: 'তোর জীবন শেষ।', fits: false, cue: { view: 'hands', stage: { stretch: 0.6, poses: { hero: 'phone' } } }, reply: 'কথাটায় ভয় আছে, রাস্তা নেই। সে আবার দরজার ভেতরে ঢুকে যায়।', evidence: ['raisingchildren-gaming'] },
          { text: 'কখন থামবি, দুজনে মিলে ঠিক করি।', fits: true, cue: { view: 'near', stage: { stretch: 0, poses: { hero: 'toLeft' } } }, reply: 'নিয়মটা এখন দুজনের। একটা ধাপ শেষ হলে থামা সহজ লাগে।', evidence: ['youngminds-gaming'] },
        ],
      },
    },
    {
      id: 'om-rules', title: 'সবার জন্য এক নিয়ম', beat: 'steps', lens: 'outside', setting: 'urban',
      state: start('dupur', 'wide', { away: ['by'], stretch: 0.4, poses: { hero: 'sit', near: 'toRight' } }, { physiology: calm }),
      segments: [
        { text: 'পুরো বন্ধ নয়। একটা নিয়ম, বাড়ির সবার জন্য।', ev: ['raisingchildren-gaming', 'youngminds-gaming'] },
        { text: 'রাত দশটায় সব ফোন এই ঝুড়িতে। আমারটাও।', ev: ['lebourgeois-2017', 'raisingchildren-gaming'], ...ma, cue: { view: 'charge', ease: 5 } },
        { text: 'থামার জায়গা ফোন দেয় না। আমরা বানিয়ে নিই।', ev: ['apa-youth-social-2024'], cue: { view: 'things', ease: 6 } },
      ],
      interaction: {
        type: 'touch', prompt: 'চারটা জিনিস ছুঁয়ে দাও। দরজাগুলো একে একে বন্ধ হোক।',
        note: 'একদিনে সব করতে হবে না। একটা দিয়ে শুরু করলেও হয়।',
        done: 'সব দরজা বন্ধ। ঘরটা আবার দেখা যায়।',
        cue: { view: 'things', stage: { glow: ['charge', 'ball'], poses: { hero: 'sit' } } },
        from: { stretch: 0.4 },
        spots: [
          { mark: 'ping', name: 'ফোনের ডাকাডাকি', reply: 'অকারণ ডাকগুলো বন্ধ। মন টেনে নেওয়ার জিনিস কমল।', evidence: ['apa-youth-social-2024'], cue: { view: 'bedphone' } },
          { mark: 'charge', name: 'ঘরের বাইরে চার্জার', reply: 'ফোন চার্জ হবে শোবার ঘরের বাইরে।', evidence: ['lebourgeois-2017'], cue: { view: 'charge' } },
          { mark: 'alarm', name: 'লাল ঘড়ি', reply: 'সকালে ঘড়িই ডাকবে। বিছানায় ফোন লাগবে না।', evidence: ['lebourgeois-2017'], cue: { view: 'alarm' } },
          { mark: 'ball', name: 'ফুটবল', reply: 'বিকেলটা মাহিনের সঙ্গে মাঠে। দিনেও ভালো কিছু থাকুক।', evidence: ['raisingchildren-gaming'], cue: { view: 'ball' } },
        ],
      },
    },
    {
      id: 'om-help', title: 'কখন সাহায্য লাগে', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide', { poses: {} }),
      segments: [
        { text: 'অনেক মাস ধরে থামাতে পারছ না? পড়া, ঘুম বা সম্পর্ক নষ্ট হচ্ছে?', ev: ['who-gaming'], ...doctor, cue: { view: 'doctor' } },
        { text: 'তাহলে মনোবিজ্ঞানী, মনোরোগ বিশেষজ্ঞ বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করো।', ev: ['raisingchildren-gaming', 'who-gaming'], cue: { view: 'talk' } },
        { text: 'পেছনে মন খারাপ বা একা লাগা থাকতে পারে। সেটাও বলো।', ev: ['raisingchildren-gaming'], ...doctor, cue: { view: 'pair' } },
        { text: 'অনলাইনে কেউ ভয় দেখালে দোষ তোমার নয়। ১০৯৮, শিশুদের জন্য, দিনরাত।', ev: ['bd-1098'], cue: { view: 'door', stage: { glow: ['door'] } } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'pair', overlay: 'alone', stage: { glow: [] } } },
        { text: 'এখনই বিপদ হলে পাশের মানুষকে ডাকো, আর ফোন করো ৯৯৯।', ev: ['bd-999', 'nhs-suicidal-thoughts'], cue: { overlay: 'emergency' } },
        { text: 'দেরি হলে ঘুম, পড়া আর বন্ধুত্বে ক্ষতি জমতে পারে। আগে বলা ভালো।', ev: ['who-gaming'], cue: { view: 'face' } },
      ],
    },
    {
      id: 'om-close', title: 'ফোনটা আজ বাইরে ঘুমায়', beat: 'hope', lens: 'outside', setting: 'urban',
      state: start('maath', 'pair', { away: ['by', 'two', 'three', 'teacher'], stretch: 0, poses: {} }),
      segments: [
        { text: 'বিকেল। মাঠে পুরোনো বন্ধু ইমন।', ev: [] },
        { text: 'কত দিন পর এলি!', ev: [], ...ma, cue: { view: 'near', ease: 4 } },
        { text: 'গেমে ওর নাম রোজ দেখতাম। মুখটা দেখিনি অনেক দিন।', ev: [], ...sakib, cue: { view: 'face', ease: 4 } },
        { text: 'রাত দশটা। ফোনটা ঘরের বাইরে, চার্জে।', ev: ['lebourgeois-2017'], cue: { view: 'charge', ease: 5, stage: { place: 'moshari', ...night, glow: ['charge'], stretch: 0, poses: { hero: 'knees', bhai: 'side' } } } },
        { text: 'একটা দরজা তবু ডাকে। সে দেখে, উঠে যায় না।', ev: ['berridge-robinson-2016'], cue: { view: 'both', ease: 6, stage: { stretch: 0.14 } } },
        { text: 'ভাইয়া, কাল আবার মাঠে যাবে?', ev: [], voice: 'other', who: 'bhai', cue: { view: 'sleeper', ease: 5, stage: { stretch: 0 } } },
        { text: 'যাব। এখন ঘুমা।', ev: [], ...sakib, cue: { view: 'face', ease: 4 } },
        { text: 'আজ রাতে তোমার ফোনটা কোথায় ঘুমাবে?', ev: ['lebourgeois-2017'], cue: { view: 'wide', ease: 6 } },
      ],
    },
  ],
  casting: { chamber: { hero: 'sakib', near: 'khala' }, maath: { hero: 'sakib', near: 'emon' } },
  keyTerms: [
    { term: 'গেমিং ডিসঅর্ডার', en: 'Gaming disorder', meaning: 'খেলা থামাতে না পারা, সবকিছুর আগে খেলা, আর ক্ষতি হলেও চালিয়ে যাওয়া। সাধারণত অন্তত এক বছর ধরে চললে তবেই এই নাম। ঠিক করেন বিশেষজ্ঞ।', evidence: ['who-gaming'] },
    { term: 'চাওয়া আর ভালো লাগা', en: 'Wanting and liking', meaning: 'মাথায় দুটো আলাদা। কোনো কিছু তেমন ভালো না লাগলেও তার দিকে টান থাকতে পারে।', evidence: ['berridge-robinson-2016'] },
  ],
  checks: [
    { id: 'q1', question: 'বেশি খেলা কখন সমস্যা?', options: ['খেললেই', 'থামাতে না পারলে আর ক্ষতি হতে থাকলে', 'বড়রা রাগ করলে'], answer: 1, explain: 'শুধু কত ঘণ্টা, তা নয়। থামাতে পারা আর ক্ষতি, এই দুটো দেখা হয়।', scene: 'om-why', evidence: ['who-gaming'] },
    { id: 'q2', question: 'রাতে ঘুমের জন্য কোনটা দিয়ে শুরু করা যায়?', options: ['ফোনটা ভেঙে ফেলা', 'ফোন শোবার ঘরের বাইরে চার্জে রাখা', 'বালিশের নিচে ফোন রাখা'], answer: 1, explain: 'হাতের কাছে না থাকলে দরজাগুলো খোলে কম, আলোও চোখে পড়ে না।', scene: 'om-rules', evidence: ['lebourgeois-2017'] },
  ],
  summary: [
    { text: 'পরেরটায় কী আছে, জানা নেই। টানটা সেখানেই।', still: 'om-doors-2' },
    { text: 'ব্রেকটা এখনো তৈরি হচ্ছে। তুমি খারাপ নও।', still: 'om-brain-6' },
    { text: 'কেড়ে নেওয়া নয়, পাশে বসা।', still: 'om-mother-1' },
    { text: 'রাতে সবার ফোন ঘরের বাইরে।', still: 'om-close-4' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়। কোনো আসল গেম বা অ্যাপের নাম বা ছবি নেই।',
    'দরজাগুলো মনের ছবি, মস্তিষ্কের ভেতরের সত্যিকার ছবি নয়।',
    'কখন ভালো কিছু আসবে জানা না থাকলে টান বাড়ে, এই গবেষণা মূলত জুয়া আর প্রাণীর ওপর। গেম আর ফোনে মিলটা ধারণা হিসেবে দেখানো হয়েছে।',
    'গেমিং ডিসঅর্ডার নাম দিতে পারেন শুধু বিশেষজ্ঞ। গল্পের সাকিবকে সেই নাম দেওয়া হয়নি।',
    'হঠাৎ সব বন্ধ করা, ফোন ভাঙা বা মারধরকে সমাধান হিসেবে দেখানো হয়নি।',
    'টাকা দিয়ে খেলা বা জুয়া আলাদা বিষয়, তার জন্য আলাদা গল্প আছে।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'সাকিবের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-24', note: 'ছবি পালিশ: দরজাগুলো সামনে থেকে, টানের জায়গা মাথার ভেতরে, লজ্জা আর ক্লান্তি মুখে। তথ্যে নতুন কিছু নেই।' }],
};
