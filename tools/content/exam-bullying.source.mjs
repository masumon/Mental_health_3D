// Arko, sixteen: the night before the exam, and the school field.
import { back, brain, calm, high, into, lungs, person, rising, start } from './shared.mjs';

const arko = { voice: 'inner', who: 'hero' }, baba = { voice: 'companion', who: 'near' }, himel = { voice: 'companion', who: 'near' };
const doctor = { voice: 'other', who: 'doctor' }, khala = { voice: 'other', who: 'by' }, shihab = { voice: 'other', who: 'by' }, sir = { voice: 'other', who: 'teacher' };
/** Alone at the table. With father on the bed. The neighbour at the door. */
const alone = { away: ['near', 'by'] }, withBaba = { away: ['by'] }, atDoor = { away: ['near'] };
/** On the field: only the three; with the friend; with the friend and the teacher. */
const facing = { away: ['near', 'teacher'] }, beside = { away: ['teacher'] };

export default {
  schemaVersion: '1.1.0', id: 'exam-bullying', version: '0.3.0',
  title: 'সাদা পাতার দেয়াল', subtitle: 'পরীক্ষার ভয় আর বুলিং, অর্কের চোখে',
  audience: '১০ থেকে ১৭ বছরের ছেলেমেয়ে, তাদের বাবা-মা, বন্ধু আর শিক্ষক',
  ages: ['teen'],
  contentNote: 'পরীক্ষার চাপ আর স্কুলে নাম বিকৃত করে ডাকার দৃশ্য আছে। কোনো মারধর নেই। চাইলে কাউকে পাশে নিয়ে দেখো।',
  objectives: ['পরীক্ষার চাপে শরীর আর মাথায় কী হয়, দেখা', 'রেজাল্টের পরেও পথ থাকে, এটা দেখা', 'বুলিং হলে কী রাখতে হয়, কাকে বলতে হয়, জানা'],
  disclaimer: 'এটি বোঝার জন্য তৈরি গল্প। চিকিৎসার বিকল্প নয়।',
  scenes: [
    {
      id: 'eb-page', title: 'কাল পরীক্ষা', beat: 'onset', lens: 'outside', setting: 'urban',
      state: start('porar', 'wide', { ...alone, stretch: 0.05, poses: { hero: 'write' } }),
      segments: [
        { text: 'রাত অনেক। কাল এসএসসি।', ev: [] },
        { text: 'অর্কের বয়স ষোলো। সারা বছর পড়েছে।', ev: [], cue: { view: 'page', ease: 4 } },
        { text: 'হঠাৎ খাতার পাতাটা সাদা হয়ে যায়।', ev: [], cue: { view: 'desk', ease: 5, physiology: rising, stage: { stretch: 0.4, poses: { hero: 'blank' } } } },
        { text: 'পাতাটা উঠে দাঁড়ায়। বড় হতে থাকে।', ev: [], cue: { view: 'page', ease: 6, physiology: high, stage: { stretch: 1 } } },
        { text: 'আমার কিছুই মনে নেই।', ev: [], ...arko, cue: { view: 'face', stage: { thoughts: ['সব ভুলে গেছি', 'ফেল করব'] } } },
        { text: 'পরীক্ষার আগে ভয় লাগা স্বাভাবিক। অনেকেরই লাগে।', ev: ['nhs-exam-stress'], cue: { view: 'wide', ease: 5, stage: { thoughts: [] } } },
      ],
    },
    {
      id: 'eb-body', title: 'হাত ঠান্ডা, পেট গোলায়', beat: 'body', lens: 'inside', setting: 'urban',
      state: start('porar', 'hand', { ...alone, stretch: 0.3, poses: { hero: 'write' } }, { physiology: high }),
      segments: [
        { text: 'হাত ঠান্ডা। কলমটা পিছলে যায়।', ev: ['openstax-ans'] },
        { text: 'শরীর ভেবেছে, সামনে বিপদ।', ev: ['openstax-ans'], cue: { ...into('person', person), physiology: high, ease: 4 } },
        { text: 'অ্যাড্রিনালিন মেশে রক্তে। বুক জোরে চলে।', ev: ['openstax-adrenal', 'openstax-ans'], cue: { highlight: ['heart-ventricles'], labels: ['heart-ventricles'], paths: ['sympathetic'] } },
        { text: 'পেট গোলায়। মাথা ধরে। এটা বাহানা নয়।', ev: ['nhs-exam-stress', 'apa-stress'], cue: { ...into('torso', { ...person, stomach: 'solid' }), highlight: ['stomach'], labels: ['stomach'], ease: 4 } },
        { text: 'বিপদটা সত্যি নয়, কিন্তু কষ্টটা সত্যি।', ev: ['openstax-ans', 'nhs-exam-stress'], cue: { ...back('face', { stretch: 0.9, poses: { hero: 'belly' } }), labels: [], ease: 4 } },
      ],
      interaction: {
        type: 'recognise', prompt: 'পরীক্ষার আগে তোমার কী হয়?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবে, কোথাও রাখা হয় না।',
        options: [
          { text: 'পেট গোলায়', cue: { view: 'wide', stage: { poses: { hero: 'belly' } } }, reply: 'চাপে এমন হয়। হালকা কিছু খেয়ে নিও। ব্যথা বেশি বা বারবার হলে ডাক্তার দেখাও।', evidence: ['nhs-exam-stress', 'apa-stress'] },
          { text: 'ঘুম আসে না', cue: { view: 'window', stage: { poses: { hero: 'tired' } } }, reply: 'চাপে ঘুম কমে। আজ রাতে বই একটু আগেই বন্ধ করা যাক।', evidence: ['nhs-exam-stress'] },
          { text: 'সব ভুলে গেছি মনে হয়', cue: { view: 'page', stage: { poses: { hero: 'blank' } } }, reply: 'সামনেই দেখবে, মাথার ভেতরে তখন কী হয়।', evidence: ['shields-2017'] },
          { text: 'রেগে যাই, কেউ কথা বললে', cue: { view: 'face', stage: { poses: { hero: 'tired' } } }, reply: 'চাপ অনেক সময় রাগ হয়ে বের হয়। ঘরের লোক এটা জানলে ভালো।', evidence: ['nhs-exam-stress'] },
        ],
      },
    },
    {
      id: 'eb-recall', title: 'জানা জিনিস কোথায় গেল', beat: 'body', lens: 'inside', setting: 'urban',
      state: start('porar', 'page', { ...alone, stretch: 1, poses: { hero: 'blank' } }, { physiology: high }),
      segments: [
        { text: 'কাল বিকেলেও তো পারতাম!', ev: [], ...arko },
        { text: 'মাথার গভীরে ছোট এই অংশ, হিপোক্যাম্পাস। স্মৃতি গুছিয়ে রাখে, খুঁজে আনে।', ev: ['ninds-brain'], cue: { ...into('brain', { ...brain, hippocampus: 'solid' }, { stretch: 0 }), cut: 1, highlight: ['hippocampus'], labels: ['hippocampus'], ease: 5 } },
        { text: 'প্রচণ্ড চাপের মুহূর্তে খুঁজে আনাটা কঠিন হয়।', ev: ['shields-2017'], cue: { view: 'network', paths: ['threat-network'], highlight: ['amygdala', 'hippocampus'], labels: ['hippocampus'] } },
        { text: 'তুমি বোকা নও। স্মৃতিটা এই মুহূর্তে হাতে আসছে না।', ev: ['shields-2017'], cue: { ...back('face', { stretch: 0.95, poses: { hero: 'blank' } }), labels: [], ease: 5 } },
        { text: 'কলম রাখো। একটু থামো।', ev: ['nhs-breathing'], cue: { view: 'wide', physiology: rising, stage: { stretch: 0.6, poses: { hero: 'sit' } } } },
        { id: 'eb-recall-5b', text: 'শ্বাসটা লম্বা করে ছাড়ো।', ev: ['nhs-breathing', 'cntw-panic-2020'], cue: { ...into('torso', lungs, { stretch: 0 }), physiology: calm, ease: 4 } },
      ],
      interaction: {
        type: 'settle', prompt: 'অর্কের সঙ্গে ধীরে শ্বাস ছাড়ো। লেখাগুলো ঘরে ফিরুক।',
        done: 'পাতাটা আবার পাতা। কয়েকটা লাইন মনে পড়ছে।',
        note: 'জোর করে শ্বাস নিতে হবে না। মাথা ঘুরলে থামো।',
        rates: [104, 96, 88, 80, 74],
        cue: back('page', { stretch: 0.08, poses: { hero: 'notice' } }),
      },
    },
    {
      id: 'eb-field', title: 'মাঠে তার নাম', beat: 'thoughts', lens: 'inside', setting: 'any',
      state: start('maath', 'wide', { ...facing, stretch: 0.1, stare: 0.7, poses: { hero: 'standing' } }, { physiology: rising }),
      segments: [
        { text: 'শুধু পরীক্ষা নয়। স্কুলের মাঠটাও তার ভয়।', ev: [] },
        { text: 'এই যে, অঙ্কে-ফেল! এদিকে আয়!', ev: [], ...shihab, cue: { view: 'boys', ease: 4, stage: { stretch: 0.45, stare: 1 } } },
        { text: 'তিনজন হাসে। একজনের ফোনে লাল বাতি জ্বলে।', ev: [], cue: { view: 'film', ease: 4, stage: { glow: ['hotphone'], stretch: 0.7 } } },
        { text: 'কথাগুলো ছেঁড়া কাগজের মতো গায়ে লেগে থাকে।', ev: [], cue: { view: 'front', ease: 5, physiology: high, stage: { stretch: 1, poses: { hero: 'footing' } } } },
        { text: 'সবাই দেখবে। কাল আমি আসব না।', ev: [], ...arko, cue: { view: 'face', stage: { glow: [], thoughts: ['আমারই দোষ'] } } },
        { text: 'দোষ তার নয়। যাদের সঙ্গে এমন হয়, তারা বেশি একা বোধ করে।', ev: ['hasan-2026', 'stopbullying-kids'], cue: { view: 'wide', ease: 5, stage: { thoughts: [] } } },
      ],
    },
    {
      id: 'eb-paths', title: 'একটাই কি পথ?', beat: 'belief', lens: 'outside', setting: 'urban',
      state: start('porar', 'by', { ...atDoor, stretch: 0.85, poses: { hero: 'tired', by: 'stand' } }, { physiology: rising }),
      segments: [
        { text: 'এত ভয় কিসের? পড়েনি নিশ্চয়ই।', ev: [], ...khala },
        { text: 'রেজাল্ট খারাপ মানে জীবন শেষ।', ev: [], ...khala, cue: { view: 'page', ease: 5, stage: { stretch: 1, thoughts: ['ফেল মানে সব শেষ'] } } },
        { text: 'খালাও ছোটবেলায় এটাই শুনেছেন। কিন্তু কথাটা ঠিক নয়।', ev: ['nhs-exam-stress'], cue: { view: 'by', stage: { thoughts: [], glow: ['paths'], poses: { hero: 'notice', by: 'stand' } } } },
        { text: 'পাতার গায়ে দরজা খোলে। একটা নয়, অনেকগুলো।', ev: [], cue: { view: 'page', ease: 6, physiology: calm } },
        { text: '২০২৬ সালে প্রায় সাত লাখ ছেলেমেয়ে পাস করেনি। পরের বছর আবার বসা যায়।', ev: ['bdnews24-ssc-2026', 'prothomalo-reexam-2026'], cue: { view: 'wide', ease: 5 } },
        { text: 'একটা খাতা তোমার সবটা নয়।', ev: ['nhs-exam-stress'], cue: { view: 'face', ease: 4, stage: { poses: { hero: 'sit', by: 'stand' } } } },
      ],
    },
    {
      id: 'eb-father', title: 'আগে ভাত খা', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('porar', 'pair', { ...withBaba, stretch: 0.35, poses: { hero: 'tired', near: 'toRight' } }),
      segments: [
        { text: 'বাবা একটা থালা নিয়ে পাশে বসেন।', ev: ['nhs-exam-stress'], cue: { view: 'plate', ease: 4 } },
        { text: 'রেজাল্ট যা হোক, তুই আমার ছেলে। আগে ভাত খা।', ev: ['nhs-exam-stress'], ...baba, cue: { view: 'near', ease: 4, stage: { stretch: 0.15 } } },
        { text: 'অর্কের গলার গিঁটটা একটু খোলে।', ev: [], cue: { view: 'pair', ease: 5, stage: { stretch: 0.05, poses: { hero: 'toLeft', near: 'toRight' } } } },
        { text: 'পরীক্ষার চাপের অনেকটাই আসে ঘর থেকে। কমানোও যায় ঘর থেকে।', ev: ['nhs-exam-stress'], cue: { view: 'wide', ease: 5 } },
        { text: 'তুলনা নয়, বকা নয়। শুনুন, পাশে থাকুন।', ev: ['nhs-exam-stress'], cue: { view: 'pair' } },
      ],
      interaction: {
        type: 'say', prompt: 'বড়রা বলুন: পরীক্ষার আগের রাতে কোনটা বলবেন?',
        options: [
          { text: 'যা পারিস লিখবি। আমি আছি।', fits: true, cue: { view: 'pair', stage: { stretch: 0, poses: { hero: 'toLeft', near: 'toRight' } } }, reply: 'ভয়টা একা বইতে হলো না। কাঁধটা নামল।', evidence: ['nhs-exam-stress'] },
          { text: 'পাশের বাসার ছেলেটাকে দেখ!', fits: false, cue: { view: 'page', stage: { stretch: 0.8, poses: { hero: 'tired', near: 'toRight' } } }, reply: 'তুলনায় পাতাটা আবার দেয়াল হয়। কথাটা অন্যভাবে বলা যায়।', evidence: ['nhs-exam-stress'] },
          { text: 'রেজাল্টের দিন সবাই একসঙ্গে থাকব।', fits: true, cue: { view: 'near', stage: { stretch: 0, poses: { hero: 'toLeft', near: 'toRight' } } }, reply: 'ফল যা-ই হোক, সেদিন সে একা নয়। এটা আগেই বলে রাখা ভালো।', evidence: ['nhs-exam-stress', 'nhs-suicidal-thoughts'] },
          { text: 'সারা রাত জেগে শেষ কর।', fits: false, cue: { view: 'face', stage: { stretch: 0.6, poses: { hero: 'tired', near: 'sit' } } }, reply: 'সারা রাত জেগে পড়া সাধারণত ভালো ফল দেয় না। ঘুমও প্রস্তুতি।', evidence: ['nhs-exam-stress', 'cdc-sleep'] },
        ],
      },
    },
    {
      id: 'eb-night', title: 'রাতটা গুছিয়ে রাখি', beat: 'steps', lens: 'outside', setting: 'urban',
      state: start('porar', 'desk', { ...alone, stretch: 0.3, poses: { hero: 'notice' } }),
      segments: [
        { text: 'পড়া ছোট ছোট ভাগে। মাঝে একটু বিরতি।', ev: ['nhs-exam-stress', 'nhs-exam-prep'] },
        { text: 'হলে গিয়ে আগে সেটাই লেখো, যেটা পারো।', ev: ['childline-exams'], cue: { view: 'face', ease: 4 } },
        { text: 'তোমার বয়সে রাতে আট থেকে দশ ঘণ্টা ঘুম লাগে।', ev: ['cdc-sleep', 'nhs-exam-stress'], cue: { view: 'touch', ease: 4 } },
      ],
      interaction: {
        type: 'touch', prompt: 'অর্কের রাতটা গুছিয়ে দাও। তিনটা জিনিস ছুঁয়ে দাও।',
        note: 'ঘুমের আধা ঘণ্টা আগে পড়া থামালে মাথা নামার সময় পায়।',
        done: 'সব গোছানো। এবার চোখ বন্ধ করা যায়।',
        cue: { view: 'touch', stage: { ...alone, glow: [], poses: { hero: 'notice' } } },
        from: { stretch: 0.4 },
        spots: [
          { mark: 'book', name: 'খোলা বই', reply: 'বই বন্ধ। যা পড়েছ, তা নিয়েই যাবে।', evidence: ['nhs-exam-stress'], cue: { view: 'touch' } },
          { mark: 'pouch', name: 'কলম আর প্রবেশপত্র', reply: 'সব এক জায়গায়। সকালে আর খুঁজতে হবে না।', evidence: ['childline-exams'], cue: { view: 'touch' } },
          { mark: 'lamp', name: 'টেবিলের বাতি', reply: 'বাতি কমল। জানালা দিয়ে চাঁদের আলো এল।', evidence: ['nhs-exam-stress'], cue: { view: 'touch' } },
        ],
      },
    },
    {
      id: 'eb-friend', title: 'যে পাশে এসে দাঁড়ায়', beat: 'companion', lens: 'outside', setting: 'any',
      state: start('maath', 'front', { ...facing, stretch: 0.9, stare: 0.8, poses: { hero: 'footing' } }, { physiology: rising }),
      segments: [
        { text: 'পরের দিন হিমেল এসে পাশে দাঁড়ায়।', ev: ['stopbullying-kids'], cue: { view: 'pair', ease: 5, stage: { ...beside, stretch: 0.45, poses: { hero: 'hearLeft', near: 'stayRight' } } } },
        { text: 'চল, স্যারকে বলি। আমি সঙ্গে আছি।', ev: ['stopbullying-kids'], ...himel, cue: { view: 'near', ease: 4, physiology: calm, stage: { stretch: 0.15 } } },
        { text: 'মারামারি নয়। কী হলো, কবে হলো, লিখে রাখো। অনলাইনে হলে ছবি রেখে দাও।', ev: ['childline-bullying', 'stopbullying-kids'], cue: { view: 'pair' } },
        { text: 'বলেছ, খুব ভালো করেছ। এবার এটা আমাদের কাজ।', ev: ['childline-bullying'], ...sir, cue: { view: 'teacher', ease: 5, stage: { away: [], stretch: 0, stare: 0, poses: { hero: 'heed', near: 'stayRight', teacher: 'hearLeft' } } } },
        { text: 'ফোনটা নামে। যে ছেলেটা হাসছিল, সেও ভয়ে ছিল, এরপর যদি তার পালা আসে।', ev: [], cue: { view: 'boys', ease: 5, stage: { poses: { hero: 'heed', by: 'sit', two: 'tired', three: 'notice' } } } },
        { text: 'কলেজের হলে এটাই হয়ে যায় র‍্যাগিং। নাম বদলায়, কষ্ট বদলায় না।', ev: ['dailystar-ragging-2019'], cue: { view: 'wide', ease: 6 } },
        { text: 'সেখানেও একজন পাশে দাঁড়ালে, আর শিক্ষককে জানালে, কেউ একা থাকে না।', ev: ['stopbullying-kids'], cue: { view: 'pair', ease: 5 } },
      ],
    },
    {
      id: 'eb-help', title: 'কখন সাহায্য লাগে', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide', { poses: {} }),
      segments: [
        { text: 'স্কুলে যেতে পারছ না? ঘুম, খাওয়া অনেক দিন এলোমেলো?', ev: ['nhs-exam-stress'], ...doctor, cue: { view: 'doctor' } },
        { text: 'তাহলে মনোবিজ্ঞানী, মনোরোগ বিশেষজ্ঞ বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করো।', ev: ['nhs-exam-stress', 'nhs-child-anxiety-disorders'], cue: { view: 'talk' } },
        { text: 'কথা বলার চিকিৎসায় ভয়কে ছোট ছোট ভাগে সামলানো শেখা যায়।', ev: ['nhs-child-anxiety-disorders', 'cdc-child-anxiety'], ...doctor, cue: { view: 'pair' } },
        { text: 'কেউ কষ্ট দিলে বা ভয় দেখালে ১০৯৮। শিশুদের জন্য, দিনরাত।', ev: ['bd-1098'], cue: { view: 'door', stage: { glow: ['door'] } } },
        { id: 'eb-help-4b', text: 'চুপ করে সয়ে গেলে পড়া আর মন দুটোই ভাঙতে পারে। বড় হয়েও রেশ থাকতে পারে।', ev: ['stopbullying-effects'], cue: { view: 'face' } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'pair', overlay: 'alone', stage: { glow: [] } } },
        { text: 'এখনই বিপদ হলে পাশের মানুষকে ডাকো, আর ফোন করো ৯৯৯।', ev: ['bd-999', 'nhs-suicidal-thoughts'], cue: { overlay: 'emergency' } },
        { text: 'রেজাল্টের আগেই বলা ভালো। তখন পাশে মানুষ থাকে।', ev: ['nhs-suicidal-thoughts', 'nhs-exam-stress'], cue: { view: 'face' } },
      ],
    },
    {
      id: 'eb-close', title: 'মাঠে একটা ঘুড়ি', beat: 'hope', lens: 'outside', setting: 'any',
      state: start('maath', 'wide', { ...beside, stretch: 0.3, stare: 0.2, poses: { hero: 'standing', near: 'stayRight', by: 'sit' } }),
      segments: [
        { text: 'পরীক্ষা শেষ। রেজাল্ট এখনো আসেনি।', ev: [] },
        { text: 'ভয়টা এখনো মাঝে মাঝে আসে।', ev: ['nhs-exam-stress'], cue: { view: 'face', ease: 4 } },
        { text: 'এখন জানি, পাতাটা দেয়াল নয়।', ev: [], ...arko, cue: { view: 'front', ease: 5, stage: { stretch: 0.05, poses: { hero: 'hearLeft', near: 'stayRight' } } } },
        { text: 'সেদিন ঘরে সবাই একসঙ্গে থাকবে। আগেই ঠিক করা।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'pair', ease: 5 } },
        { text: 'আকাশে কেউ একটা ঘুড়ি ছেড়েছে।', ev: [], cue: { view: 'sky', ease: 6, stage: { glow: ['kite'], stretch: 0, stare: 0 } } },
        { text: 'তোমার পাশে কে দাঁড়ায়? আজই তাকে একটা কথা বলো।', ev: ['stopbullying-kids'], cue: { ...back('pair', { glow: ['kite'], stretch: 0 }), ease: 6 } },
      ],
    },
  ],
  casting: { chamber: { hero: 'arko', near: 'karim' } },
  keyTerms: [
    { term: 'বুলিং', en: 'Bullying', meaning: 'কাউকে বারবার অপমান করা, নাম বিকৃত করে ডাকা, একঘরে করা, বা অনলাইনে হাসির পাত্র বানানো। দোষ যার সঙ্গে হয় তার নয়।', evidence: ['childline-bullying', 'stopbullying-kids', 'childline-bullying-about'] },
    { term: 'হিপোক্যাম্পাস', en: 'Hippocampus', meaning: 'মস্তিষ্কের গভীরে ছোট একটা অংশ, যা স্মৃতি গুছিয়ে রাখতে আর খুঁজে আনতে সাহায্য করে।', evidence: ['ninds-brain'] },
  ],
  checks: [
    { id: 'q1', question: 'হলে বসে মাথা ফাঁকা লাগলে আগে কী করবে?', options: ['ভয়ে খাতা জমা দেব', 'একটু থেমে শ্বাস ছাড়ব, পারা প্রশ্নটা আগে লিখব', 'পাশের জনকে জিজ্ঞেস করব'], answer: 1, explain: 'চাপের মুহূর্তে মনে করা কঠিন হয়। একটু থামলে আর চেনা প্রশ্ন ধরলে শুরু করা সহজ।', scene: 'eb-recall', evidence: ['shields-2017', 'childline-exams'] },
    { id: 'q2', question: 'কেউ তোমার ভিডিও করে হাসাহাসি করলে?', options: ['পাল্টা মারব', 'প্রমাণ রেখে বিশ্বাসের বড় কাউকে জানাব', 'কাউকে বলব না'], answer: 1, explain: 'একা সামলানোর কাজ এটা নয়। প্রমাণ রাখো, আর বড় কাউকে বলো।', scene: 'eb-friend', evidence: ['childline-bullying', 'stopbullying-kids'] },
  ],
  summary: [
    { text: 'চাপে মাথা ফাঁকা হয়। থামলে ফেরে।', still: 'eb-page-4' },
    { text: 'রেজাল্টের পরেও অনেক পথ।', still: 'eb-paths-4' },
    { text: 'বুলিং হলে লিখে রাখো, বড় কাউকে বলো।', still: 'eb-friend-1' },
    { text: 'বাবা-মা: তুলনা নয়, পাশে থাকুন।', still: 'eb-father-2' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'আত্মহত্যার কোনো উপায়, খবর বা দৃশ্য নেই। চিন্তার কথাটা একবার, সঙ্গে সঙ্গে কাকে বলতে হবে তা-সহ। এই অংশ বিশেষজ্ঞ আগে দেখবেন।',
    'র‍্যাগিংয়ের কাজটা দেখানো হয়নি, কোনো প্রতিষ্ঠান বা ঘটনার নাম নেই।',
    'ভিডিওতে কী উঠল, পর্দায় দেখানো হয়নি। ছেঁড়া কাগজের দাগ পড়া যায় না।',
    'উড়ে যাওয়া লেখা আর বড় হওয়া পাতা মনের ছবি, মস্তিষ্কের ভেতরের সত্যিকার ছবি নয়।',
    'কেউ একবার থামলেই সব মনে পড়বে, এমন কথা দেওয়া হয়নি।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'অর্কের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: eb-help-4b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.3.0', date: '2026-12-24', note: 'কথা বদলায়নি। দুর্বল তিন দৃশ্য পালিশ: কলম ধরা হাত ছবিতে এল, মস্তিষ্কের সামনে থেকে কাগজ সরল, শ্বাসের লাইনে ফুসফুস ভেতর থেকে, খালা ও পথের দৃশ্যে একই ছবি আর নেই। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }],
};
