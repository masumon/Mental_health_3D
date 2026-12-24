// Authoring source: Ayan, eight, by the window of a local bus, when the world grows too loud. The pictures carry the story and the voice explains.
// Script outline: research topic T38. People and lines are composed examples, and the app says so.
import { all, back, brain, calm, CORTEX, DEEP, high, inner, into, outside, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const mother = { voice: 'companion', who: 'near' };
const teacher = { voice: 'companion', who: 'by' };
const doctor = { voice: 'other', who: 'doctor' };
/** The aisle stands between the camera and the seat, so those who stand there come only when they are looked at. */
const seat = ['far', 'farther', 'by'], stared = ['by'], stood = ['far', 'farther'];

export default {
  schemaVersion: '1.1.0',
  id: 'autism',
  version: '0.2.0',
  title: 'অটিজম: জগৎটা যখন বেশি জোরে',
  subtitle: 'আয়ানের চরকি',
  audience: 'অটিস্টিক মানুষ, তাঁদের মা, বাবা, শিক্ষক, আর বাসে পাশে বসা যে কেউ',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'এখানে শব্দ আর ভিড়ে একটি শিশুর কষ্ট পাওয়ার ছোট দৃশ্য আছে। আলো ও শব্দের ছবি ধীরে ওঠানামা করে। আয়ান বানানো চরিত্র।',
  objectives: ['একজন অটিস্টিক শিশুর ভেতর থেকে জগৎটা কেমন লাগতে পারে', 'কানে হাত দিয়ে কেঁদে ওঠা কেন জেদ নয়, আর তখন কী করবেন', 'কখন, কোথায় আর কেন তাড়াতাড়ি সাহায্য নেবেন'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'au-onset', title: 'চারটা রং', beat: 'onset', lens: 'inside', setting: 'rural',
      state: start('chorki', 'wide', { away: seat, stretch: 0.05 }),
      segments: [
        { text: 'লোকাল বাস। জানালার পাশে আয়ান, বয়স আট।', ev: [], cue: { ease: 4 } },
        { text: 'লাল, হলুদ, নীল, সবুজ। আবার লাল।', ev: [], ...inner, cue: { view: 'wheel', stage: { glow: ['wheel'] } } },
        { text: 'ঘুরতে দেখলে ওর মন শান্ত হয়। একই জিনিস বারবার দেখায় ভরসা আছে।', ev: ['leics-sensory', 'leics-differences'], cue: { view: 'window', stage: { glow: [] } } },
        { text: 'মা ডাকলে সে সব সময় ফেরে না। তবে শোনে।', ev: ['leics-differences', 'nhs-autism-signs'], cue: { view: 'pair' } },
        { text: 'হঠাৎ হর্ন। গান। কারও ফোন। সব একসঙ্গে।', ev: [], cue: { view: 'noise', physiology: rising, ease: 5, stage: { stretch: 0.55, poses: { hero: 'startle' } } } },
      ],
    },
    {
      id: 'au-body', title: 'সব শব্দ সমান জোরে', beat: 'body', lens: 'inside', setting: 'rural',
      state: start('chorki', 'noise', { away: seat, stretch: 0.6, poses: { hero: 'startle' } }, { physiology: rising }),
      segments: [
        { text: 'আপনার কানে বাসের শব্দ পেছনে পড়ে থাকে। আয়ানের কানে সব সামনে।', ev: ['nas-sensory'] },
        { text: 'আলো চোখে লাগে। জামার কলার ঘাড়ে খোঁচা দেয়।', ev: ['nas-sensory', 'leics-sensory'], cue: { view: 'body', stage: { glow: ['hot-neck'] } } },
        { text: 'বুক ধড়ফড় করে,', ev: ['openstax-ans', 'nhs-anxiety-fear-panic', ...sourcesOf('heart-race')], cue: moment('heart-race', { age: 'child', stage: { glow: [], stretch: 0 } }) },
        { id: 'au-body-3b', text: 'শ্বাস ছোট হয়ে আসে।', ev: ['openstax-ans', 'nhs-anxiety-fear-panic', ...sourcesOf('breath-fast')], cue: moment('breath-fast', { age: 'child' }) },
        { text: 'কারও উল্টো হয়। ব্যথা, গরম বা ঠান্ডা কম টের পান।', ev: ['nas-sensory', 'rcn-autism-senses'], cue: leave('face', { stretch: 0.6 }, { age: 'child' }) },
      ],
      interaction: {
        type: 'recognise', prompt: 'আপনার বা আপনার শিশুর কি এমন হয়?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'অনেক শব্দে মাথা ভরে যায়', cue: { view: 'noise', stage: { stretch: 0.85, poses: { hero: 'cover' } } }, reply: 'অনেক অটিস্টিক মানুষ এমনটাই বলেন। অন্যদেরও ক্লান্ত থাকলে হতে পারে।', evidence: ['nas-sensory', 'meltdown-2023'] },
          { text: 'রোজকার নিয়ম বদলালে খুব কষ্ট হয়', cue: { view: 'wheel', stage: { stretch: 0.5 } }, reply: 'চেনা নিয়ম ভরসা দেয়। বদল হলে আগে থেকে জানলে সহজ হয়।', evidence: ['leics-differences', 'nas-sensory'] },
          { text: 'মানুষের ইশারা বা ঠাট্টা ধরতে পারি না', cue: { view: 'crowd', stage: { away: stared, stretch: 0.5 } }, reply: 'কথা বোঝার ধরন আলাদা হতে পারে। সোজা কথা বললে সবার সুবিধা।', evidence: ['nhs-autism', 'leics-differences', 'nhs-autism-signs'] },
          { text: 'আমাদের এমন হয় না', cue: { view: 'pair', stage: { stretch: 0.1, poses: { hero: 'gaze' } } }, reply: 'তাহলে পাশের সিটে বসে দেখুন। বাসে, ক্লাসে, পাড়ায় এমন কেউ আছেন।', evidence: ['who-autism'] },
        ],
      },
    },
    {
      id: 'au-full', title: 'চরকি আর দেখা যায় না', beat: 'thoughts', lens: 'inside', setting: 'rural',
      state: start('chorki', 'window', { away: seat, stretch: 0.8, poses: { hero: 'startle' } }, { physiology: rising }),
      segments: [
        { text: 'চরকি এত জোরে ঘোরে যে রংগুলো আর আলাদা থাকে না।', ev: [], cue: { view: 'wheel' } },
        { text: 'থামাও। থামাও। থামাও।', ev: [], ...inner, cue: { view: 'face', physiology: high, stage: { stretch: 1, poses: { hero: 'cover' }, thoughts: ['খুব জোরে', 'খুব আলো'] } } },
        { text: 'আয়ান কানে হাত চাপা দেয়। তারপর কেঁদে ওঠে।', ev: ['nas-meltdown'], cue: { view: 'body', stage: { thoughts: [] } } },
        { text: 'এটা জেদ নয়, চালাকিও নয়।', ev: ['nas-meltdown', 'meltdown-2023'], cue: { view: 'noise' } },
        { id: 'au-full-4b', text: 'ভেতরে আর জায়গা নেই।', ev: ['nas-meltdown', 'meltdown-2023', ...sourcesOf('alarm-brain')], cue: moment('alarm-brain', { age: 'child', stage: { stretch: 0 } }) },
        { text: 'কেউ চিৎকার করেন, কেউ একদম চুপ হয়ে যান। দুটোই একই কষ্ট।', ev: ['leics-meltdown', 'nas-meltdown'], cue: leave('face', { stretch: 1 }, { age: 'child' }) },
      ],
      note: 'চরকি একটা উপমা। সব অটিস্টিক মানুষের অভিজ্ঞতা এক নয়।',
    },
    {
      id: 'au-brain', title: 'মস্তিষ্ক অন্যভাবে গড়া', beat: 'clear-thinking', lens: 'inside', setting: 'rural',
      state: start('chorki', 'face', { away: seat, stretch: 0.9, poses: { hero: 'cover' } }, { physiology: high }),
      segments: [
        { text: 'কান, চোখ আর ত্বকের খবর মস্তিষ্কে পৌঁছায়।', ev: ['openstax-senses'], cue: { ...into('brain', { ...brain }, { stretch: 0.8 }), highlight: ['temporal', 'occipital', 'motor-sensory'], labels: ['temporal', 'occipital', 'motor-sensory'] } },
        { text: 'সব খবর একসঙ্গে এলে সবার মস্তিষ্ক একভাবে সামলায় না।', ev: ['nas-sensory', 'nhs-autism'], cue: { parts: { ...brain, ...all(CORTEX, 'ghost'), ...all(DEEP, 'ghost'), thalamus: 'solid' }, highlight: ['thalamus'], labels: ['thalamus'], cut: 0.4 } },
        { text: 'অটিজম মানে মস্তিষ্কের বেড়ে ওঠার ধরন আলাদা। জন্ম থেকেই।', ev: ['nhs-autism', 'who-autism'], cue: { parts: brain, highlight: [], labels: [], cut: 0 } },
        { text: 'টিকা থেকে হয় না। মায়ের ভুল থেকেও নয়।', ev: ['nhs-autism', 'who-autism', 'autistica-causes'], cue: { ...back('near', { stretch: 0.6, poses: { hero: 'cover', near: 'notice' } }), labels: [] } },
        { text: 'পৃথিবীতে প্রতি ১২৭ জনে প্রায় একজন অটিস্টিক।', ev: ['who-autism'], cue: { view: 'three' } },
      ],
      note: 'সরল করা ছবি। ঠিক কেন এমন হয়, গবেষকেরা এখনো পুরো জানেন না।',
    },
    {
      id: 'au-stare', title: 'বাসভরা চোখ', beat: 'companion', lens: 'outside', setting: 'rural',
      state: start('chorki', 'crowd', { away: stared, stretch: 0.9, stare: 0.6, poses: { hero: 'cover', near: 'notice' } }, { physiology: high }),
      segments: [
        { text: 'বাসসুদ্ধ লোক তাকিয়ে আছে।', ev: ['nas-meltdown'] },
        { text: 'এত বড় ছেলে, এভাবে কাঁদে! মা কিছু শেখায়নি?', ev: [], voice: 'other', who: 'far' },
        { text: 'আমি রোজ চেষ্টা করি। কাউকে বোঝাতে পারি না।', ev: ['sylhet-autism', 'pa-autism'], ...mother, cue: { view: 'near', stage: { away: seat, stare: 0, poses: { hero: 'cover', near: 'tired' } } } },
        { text: 'এই দেশে অনেক মা এই কথা একাই বয়ে বেড়ান। দোষটা তাঁর নয়।', ev: ['sylhet-autism', 'pa-autism'], cue: { view: 'pair' } },
      ],
      interaction: {
        type: 'say', prompt: 'আপনি পাশের যাত্রী। কী করবেন?',
        cue: { view: 'crowd', stage: { away: stared, stretch: 0.8 } },
        options: [
          { text: '"একটা চড় দিলেই চুপ করবে।"', fits: false, cue: { view: 'body', stage: { away: seat, stretch: 1 } }, reply: 'ভয় যোগ হলে ভেতরটা আরও ভরে যায়। মারা কোনো সাহায্য নয়।', evidence: ['nas-meltdown', 'endcp-bd'] },
          { text: 'তাকানো বন্ধ করে একটু সরে দাঁড়াব', fits: true, cue: { view: 'pair', stage: { away: seat, stretch: 0.45 } }, reply: 'জায়গা আর একটু নীরবতা। এটাই সবচেয়ে বড় সাহায্য।', evidence: ['nas-meltdown'] },
          { text: 'মোবাইলে ভিডিও করব', fits: false, cue: { view: 'crowd', stage: { away: stared, stretch: 1, stare: 1 } }, reply: 'কারও কষ্টের মুহূর্ত দেখানোর জিনিস নয়। শিশুর তো নয়ই।', evidence: ['nas-meltdown'] },
          { text: '"আপা, কিছু লাগবে?" নিচু গলায়', fits: true, cue: { view: 'near', stage: { away: seat, stretch: 0.5, poses: { near: 'shrug' } } }, reply: 'মা জানেন কী লাগবে। জিজ্ঞেস করাটাই ভরসা।', evidence: ['nas-meltdown', 'sylhet-autism'] },
        ],
      },
    },
    {
      id: 'au-belief', title: 'দাদির তাবিজ', beat: 'belief', lens: 'outside', setting: 'rural',
      state: start('chorki', 'dadi', { away: seat, stretch: 0.45, poses: { hero: 'storm', near: 'toLeft' } }, { physiology: rising }),
      segments: [
        { text: 'কারও নজর লেগেছে। আরেকটা তাবিজ আনব।', ev: [], voice: 'other', who: 'dadi' },
        { text: 'দাদি ভালোবেসেই বলেন। অনেক পরিবার প্রথমে এটাই ভাবে।', ev: ['sylhet-autism'], cue: { view: 'three' } },
        { text: 'দোয়া মনে শক্তি দেয়। তবে অটিজম কোনো নজর বা অভিশাপ নয়।', ev: ['nhs-autism', 'who-autism'], cue: { view: 'pair' } },
        { text: 'তাবিজ আর অপেক্ষায় বছর চলে গেলে শেখার সময়টাও চলে যায়।', ev: ['sylhet-autism', 'who-autism'], cue: { view: 'near' } },
        { text: 'দোয়া চলুক। সঙ্গে ওকে বোঝে, এমন মানুষও খুঁজুন।', ev: ['who-autism'], cue: { view: 'three', stage: { poses: { hero: 'toLeft', near: 'toLeft', dadi: 'toRight' } } } },
      ],
    },
    {
      id: 'au-calm', title: 'জগৎটা একটু নামিয়ে দিন', beat: 'steps', lens: 'outside', setting: 'rural',
      state: start('chorki', 'pair', { away: seat, stretch: 0.8, poses: { hero: 'cover', near: 'toRight' } }, { physiology: high }),
      segments: [
        { text: 'এই সময় বোঝানো, বকা বা প্রশ্ন কাজে আসে না।', ev: ['nas-meltdown', 'nas-sensory', 'leics-meltdown'] },
        { text: 'কথা কম। গলা নিচু। তাড়া নেই।', ev: ['nas-meltdown', 'nas-sensory'], cue: { view: 'near' } },
        { text: 'শিশুকে নয়, চারপাশটাকে বদলান।', ev: ['nas-meltdown'], cue: { view: 'touch' } },
      ],
      interaction: {
        type: 'touch', prompt: 'আয়ানের জন্য বাসটা শান্ত করুন। একে একে ছুঁয়ে দিন।',
        note: 'কানে টুপি বা হেডফোনও অনেকের কাজে লাগে। কার কী লাগে, সে-ই সবচেয়ে ভালো জানে।',
        done: 'শব্দ সরে গেছে। চারটা রং আবার আলাদা।',
        cue: { view: 'touch', physiology: calm, parts: outside, ease: 12, stage: { stretch: 0, poses: { hero: 'toLeft', near: 'toRight' } } },
        from: { stretch: 0.9, pale: 0.3 },
        spots: [
          { mark: 'speaker', name: 'গানের বাক্স', reply: 'চালককে বললে তিনি গানটা কমিয়ে দেন।', evidence: ['nas-meltdown', 'nas-sensory'], cue: { view: 'touch' } },
          { mark: 'shade', name: 'জানালার পর্দা', reply: 'চোখে আর আলো বেঁধে না।', evidence: ['nas-meltdown', 'nas-sensory'], cue: { view: 'touch' } },
          { mark: 'near', name: 'মা', reply: 'মা মাঝখানে বসলেন। না ছুঁয়ে, পাশে।', evidence: ['nas-meltdown'], cue: { view: 'touch' } },
          { mark: 'wheel', name: 'চরকি', reply: 'হাত নাড়া, দোলা, ঘুরতে দেখা: এভাবেই সে নিজেকে শান্ত করে। থামাবেন না।', evidence: ['leics-sensory', 'nas-sensory'], cue: { view: 'touch' } },
        ],
      },
    },
    {
      id: 'au-school', title: 'আলাদা, কম নয়', beat: 'hope', lens: 'outside', setting: 'rural',
      state: start('chorki', 'by', { away: stood, stretch: 0.15, poses: { hero: 'toLeft', near: 'notice' } }),
      segments: [
        { text: 'আয়ান আমার ক্লাসে পড়ে। ওকে সামনের কোণে বসাই, দরজা থেকে দূরে।', ev: ['nas-sensory'], ...teacher },
        { text: 'দিনের কাজগুলো ছবিতে এঁকে দিই। কী হবে, আগে জানলে ওর ভয় কমে।', ev: ['nas-sensory', 'leics-differences'], ...teacher, cue: { view: 'pair', stage: { away: seat } } },
        { text: 'চাকা কীভাবে ঘোরে, ও আমাকে শেখায়।', ev: ['leics-differences'], ...teacher, cue: { view: 'wheel', stage: { away: seat, glow: ['wheel'] } } },
        { text: 'কেউ কথা বলেন না, কেউ বেশি বলেন। কারও সারা জীবন সাহায্য লাগে, কেউ একাই চলেন।', ev: ['who-autism', 'nhs-autism'], cue: { view: 'window', stage: { glow: [] } } },
        { text: 'মেয়েদের আর বড়দের অটিজম অনেক সময় চোখে পড়ে না। তাঁরা লুকিয়ে ক্লান্ত হয়ে যান।', ev: ['leics-differences', 'meltdown-2023', 'nhs-autism-adults'], cue: { view: 'face' } },
        { text: 'লক্ষ্য তাকে বদলে ফেলা নয়। লক্ষ্য তার পথটা সহজ করা।', ev: ['nhs-autism', 'who-autism'], cue: { view: 'pair' } },
      ],
    },
    {
      id: 'au-doctor', title: 'কখন দেখাবেন', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'নাম ধরে ডাকলে ফেরে না, আঙুল দিয়ে দেখায় না, কথা আসতে দেরি: দেখিয়ে নিন।', ev: ['nhs-autism-signs', 'cdc-autism-signs'], cue: { view: 'talk' } },
        { text: 'আগে যে কথা বলত, তা হারিয়ে গেলে একদম দেরি নয়।', ev: ['nice-cg128'], cue: { view: 'pair' } },
        { text: 'কান পরীক্ষা করব, খেলা দেখব, আপনার কথা শুনব। রক্ত পরীক্ষায় অটিজম ধরা পড়ে না।', ev: ['cdc-autism-screening', 'nice-cg128'], ...doctor, cue: { view: 'doctor' } },
        { text: 'ওষুধ অটিজম সরায় না। কথা, খেলা আর রোজকার কাজ শেখার সাহায্যই আসল।', ev: ['nhs-autism', 'who-autism'], cue: { view: 'pair' } },
        { text: 'মেডিকেল কলেজে শিশু বিকাশ কেন্দ্র আছে কি না জিজ্ঞেস করুন। ঢাকায় ইপনা। শিশু ডাক্তার দিয়েও শুরু করা যায়।', ev: ['ds-autism-2024', 'ds-bikash'], cue: { view: 'door', stage: { glow: ['door'] } } },
        { text: 'মায়েরও বিশ্রাম দরকার। তাঁর মন ভেঙে এলে তাঁর জন্যও সাহায্য আছে।', ev: ['who-autism', 'sylhet-autism'], cue: { view: 'pair', stage: { glow: [] } } },
      ],
    },
    {
      id: 'au-close', title: 'আরেক দিনের বাস', beat: 'prepare', lens: 'inside', setting: 'rural',
      state: start('chorki', 'three', { away: seat, stretch: 0.2, poses: { hero: 'toLeft', near: 'toRight' } }, { physiology: rising }),
      segments: [
        { text: 'আজ মা আগেই বলে রেখেছেন, কোন বাস, কতক্ষণ, কোথায় নামব।', ev: ['nas-sensory'] },
        { text: 'তাবিজের পাশে দাদির ব্যাগে এখন একটা কানটুপিও থাকে।', ev: ['nas-sensory'], cue: { view: 'dadi' } },
        { text: 'মা, দেখো। চার।', ev: [], voice: 'other', who: 'hero', cue: { view: 'pair' } },
      ],
      interaction: {
        type: 'settle', prompt: 'আয়ানের চরকিতে আস্তে ফুঁ দিন। একটা লম্বা ফুঁ, একবার ছোঁয়া।',
        done: 'রংগুলো ঘুরছে, একটা একটা করে।', note: 'লম্বা করে শ্বাস ছাড়লে আপনার শরীরও একটু ধীর হতে পারে।',
        rates: [98, 90, 82, 74],
        cue: { view: 'wheel', stage: { stretch: 0, glow: ['wheel'] } },
      },
    },
  ],
  casting: { chamber: { hero: 'tutul', near: 'salma' } },
  keyTerms: [
    { term: 'অটিজম', en: 'Autism', meaning: 'জন্ম থেকে মস্তিষ্কের বেড়ে ওঠার একটা আলাদা ধরন। যোগাযোগ, পছন্দ আর শব্দ, আলো বা ছোঁয়া টের পাওয়ার ধরন আলাদা হয়। অসুখ নয়, কারও দোষও নয়।', evidence: ['nhs-autism', 'who-autism'] },
    { term: 'মেল্টডাউন', en: 'Meltdown', meaning: 'চারপাশের চাপ আর সইতে না পেরে নিজের ওপর নিয়ন্ত্রণ কিছুক্ষণের জন্য হারিয়ে ফেলা। জেদ বা দুষ্টুমি নয়।', evidence: ['nas-meltdown', 'meltdown-2023'] },
  ],
  checks: [
    { id: 'q1', question: 'বাসে একটি শিশু কানে হাত দিয়ে চিৎকার করছে। কোনটা সাহায্য করে?', options: ['জোরে ধমক দেওয়া', 'শব্দ আর ভিড় কমানো', 'কারণ জিজ্ঞেস করতে থাকা'], answer: 1, explain: 'এ সময় ভেতরটা ভরে আছে। শব্দ, আলো, ভিড় আর কথা কমালে তবেই জায়গা হয়।', scene: 'au-calm', evidence: ['nas-meltdown'] },
    { id: 'q2', question: 'অটিজম কেন হয়?', options: ['মায়ের ভুলে', 'টিকার কারণে', 'মস্তিষ্ক জন্ম থেকেই একটু অন্যভাবে গড়ে ওঠে বলে'], answer: 2, explain: 'টিকা থেকে অটিজম হয় না, মায়ের লালনপালনের দোষেও নয়। ঠিক কারণ এখনো পুরো জানা যায়নি।', scene: 'au-brain', evidence: ['nhs-autism', 'who-autism', 'autistica-causes'] },
  ],
  summary: [
    { text: 'জেদ নয়। ভেতরে আর জায়গা নেই।', still: 'au-full-4' },
    { text: 'শিশুকে নয়, চারপাশটাকে বদলান।', still: 'au-calm-3' },
    { text: 'মায়ের দোষ নয়, নজরও নয়।', still: 'au-stare-4' },
    { text: 'আলাদা, কম নয়।', still: 'au-school-3' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'অটিজমকে অসুখ বা সারানোর জিনিস বলা হয়নি। কাউকে বদলে ফেলার কথা নেই।',
    'একজন আয়ান সব অটিস্টিক মানুষের কথা বলে না। যাঁরা কথা বলেন না বা বেশি সাহায্য লাগে, তাঁদের কথাও বলা হয়েছে।',
    'আলো আর শব্দের বৃত্ত ধীরে ওঠানামা করে, ঝিকিমিকি নেই। শব্দে সংবেদনশীল মানুষের জন্য জোরে কোনো আওয়াজ বাজে না।',
    'অটিস্টিক মানুষ ও তাঁদের পরিবার, আর শিশু বিকাশ বিশেষজ্ঞ এই গল্প দেখবেন।',
    'সেবার জায়গা বদলাতে পারে। প্রকাশের আগে আবার মিলিয়ে নিতে হবে।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'আয়ানের গল্পের প্রথম খসড়া। চালিয়ে দেখা হয়নি। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-24', note: 'কথা বদলায়নি। দুর্বল দৃশ্য পালিশ: ভেতর থেকে জোরে চলা হৃৎপিণ্ড, ছোট শ্বাস আর মস্তিষ্কের বিপদের ঘণ্টা, প্রতিবার আবার আয়ানের মুখে ফেরা; স্কুলের কথায় একই ছবি দুবার নেই। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }],
};
