// Authoring source: Sajib falls at the tiffin break, and a teacher knows what to do. The pictures carry the story and the voice explains.
// Script outline: research topic T43. People and lines are composed examples, and the app says so.
// A fit is told, never acted out: he lies still with a resting face, and light runs over the ground around him.
import { all, back, brain, calm, DEEP, high, inner, into, person, rising, start } from './shared.mjs';
import { leave, moment } from './body.mjs';

const friend = { voice: 'companion', who: 'near' };
const mate = { voice: 'companion', who: 'mate' };
const teacher = { voice: 'companion', who: 'teacher' };
const by = { voice: 'other', who: 'by' };
const doctor = { voice: 'other', who: 'doctor' };
/** He is in the place twice, on the seat and on the ground. One of the two is always away. */
const seated = ['down', 'mate', 'teacher', 'by', 'boy', 'girl'], ground = ['hero', 'near'], alone = ['hero', 'near', 'teacher', 'by'], quiet = ['hero', 'near', 'by', 'boy', 'girl'];

export default {
  schemaVersion: '1.1.0',
  id: 'epilepsy',
  version: '0.3.0',
  title: 'মৃগী: খিঁচুনি জিনের আছর নয়',
  subtitle: 'টিফিনের মাঠে সজীব',
  audience: 'যার খিঁচুনি হয়, আর যে সামনে দাঁড়িয়ে ভয় পায়',
  ages: ['child', 'teen', 'adult', 'older'],
  contentNote: 'এক কিশোর মাঠে পড়ে যায়। খিঁচুনি দেখানো হয় না, শুধু বলা হয়। সে শান্ত হয়ে শুয়ে থাকে। সজীব বানানো চরিত্র।',
  objectives: ['খিঁচুনির সময় মাথার ভেতরে কী হয়', 'পাশে থাকলে কী করবেন, কী করবেন না', 'কখন এখনই ৯৯৯, আর কোন ডাক্তার'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি রোগ ধরে না, ওষুধও বলে না। চিকিৎসার সিদ্ধান্ত ডাক্তারের সঙ্গে।',
  scenes: [
    {
      id: 'ep-onset', title: 'কয়েক সেকেন্ড নেই', beat: 'onset', lens: 'inside', setting: 'rural',
      state: start('tiffin', 'wide', { away: seated, poses: { hero: 'awake', near: 'toRight' } }),
      segments: [
        { text: 'টিফিনের ঘণ্টা পড়েছে। সজীব আর মনি গাছতলায়।', ev: [], cue: { ease: 4 } },
        { text: 'কাল রাতে পড়তে পড়তে ঘুম হয়েছে কম।', ev: [], cue: { view: 'pair', stage: { poses: { hero: 'tired' } } } },
        { text: 'হঠাৎ সজীবের চোখ শূন্যে আটকে গেল।', ev: ['nidirect-epilepsy'], cue: { view: 'face', stage: { stretch: 0.5, poses: { hero: 'absent' } } } },
        { text: 'এই সজীব! শুনছিস?', ev: [], ...friend, cue: { view: 'near' } },
        { text: 'কী হলো? মাঝখানটা তো মনে নেই।', ev: ['epilepsy-action'], ...inner, cue: { view: 'face', stage: { stretch: 0, thoughts: ['কী হলো?'], poses: { hero: 'awake' } } } },
        { text: 'স্যার ভাবেন, ও পড়ায় মন দেয় না।', ev: [], cue: { view: 'pair', stage: { thoughts: [], poses: { hero: 'hold' } } } },
      ],
    },
    {
      id: 'ep-fall', title: 'মনির চোখে', beat: 'companion', lens: 'outside', setting: 'rural',
      state: start('tiffin', 'face', { away: seated, stretch: 0.6, poses: { hero: 'strange', near: 'notice' } }, { physiology: rising }),
      segments: [
        { text: 'অদ্ভুত একটা অনুভূতি। তারপর আর কিছু মনে নেই।', ev: ['epilepsy-action'], ...inner },
        { text: 'মনি দেখল, সজীব মাটিতে পড়ে গেছে।', ev: [], cue: { view: 'mate', stage: { away: alone, stretch: 1, glow: ['wave'] } } },
        { text: 'শরীর শক্ত হয়ে ঝাঁকি খাচ্ছে। ডাকলে সাড়া নেই।', ev: ['who-epilepsy'], cue: { view: 'hers' } },
        { text: 'ও কি মরে যাচ্ছে?', ev: [], ...mate, cue: { view: 'mate', physiology: high } },
        { text: 'দেখতে ভয় লাগে। তবু বেশির ভাগ খিঁচুনি কয়েক মিনিটে নিজেই থামে।', ev: ['cdc-seizure-aid', 'epilepsy-action'], cue: { view: 'down', ease: 4 } },
      ],
      note: 'এখানে খিঁচুনি দেখানো হয় না। মাটিতে ছড়ানো আলোই ঝড়টার ছবি।',
    },
    {
      id: 'ep-brain', title: 'মাথার ভেতরের ঝড়', beat: 'clear-thinking', lens: 'inside', setting: 'rural',
      state: start('tiffin', 'face', { away: seated, poses: { hero: 'awake' } }),
      segments: [
        { text: 'মস্তিষ্কের কোষ সারাক্ষণ ছোট ছোট সংকেত পাঠায়, নিয়ম মেনে।', ev: ['nidirect-epilepsy'], cue: moment('a-thought') },
        { text: 'হঠাৎ একদল কোষ একসঙ্গে বেশি সংকেত ছাড়ে। যেন ঝড়।', ev: ['who-epilepsy', 'epilepsy-action'], cue: { ...into('brain', brain), physiology: high, highlight: ['temporal', 'motor-sensory'], paths: ['threat-network'], labels: [] } },
        { text: 'এই অংশ শরীর নাড়ায়। ঝড় এখানে এলে শরীর ঝাঁকি খায়।', ev: ['ninds-brain', 'who-epilepsy'], cue: { ...into('person', { ...person, ...all(DEEP, 'hidden') }), highlight: ['motor-sensory'], labels: ['motor-sensory'], paths: ['motor'] } },
        { text: 'ঝড় ছোট হলে শুধু একটা অংশও কাঁপতে পারে।', ev: ['who-epilepsy'], cue: { ...into('brain', { ...brain, ...all(DEEP, 'ghost') }), highlight: ['motor-sensory'], paths: [], labels: [] } },
        { text: 'তারপর ঝড় থামে। ঘুম পায়, সব এলোমেলো লাগে।', ev: ['epilepsy-action'], cue: { ...back('face', { poses: { hero: 'tired' } }), physiology: calm, labels: [] } },
      ],
      note: 'সরল করা ছবি। ঝড় একটা উপমা। কোথায় শুরু, কত দূর ছড়ায়, তা একেকজনের একেক রকম।',
    },
    {
      id: 'ep-aid', title: 'যিনি জানেন', beat: 'steps', lens: 'outside', setting: 'rural',
      state: start('tiffin', 'crowd', { away: ground, stretch: 0.9, glow: ['wave'] }, { physiology: rising }),
      segments: [
        { text: 'ভিড় জমে গেল। রুবি আপা হাঁটু গেড়ে বসলেন।', ev: [] },
        { text: 'তাঁরও বুক কাঁপছে। তবু গলা শান্ত।', ev: ['cdc-seizure-aid'], cue: { view: 'teacher' } },
        { text: 'চেপে ধরবেন না। মুখে কিছু দেবেন না।', ev: ['nhs-seizure', 'cdc-seizure-aid'], cue: { view: 'down' } },
      ],
      interaction: {
        type: 'touch', prompt: 'রুবি আপার সঙ্গে হাত লাগান। একে একে ছুঁয়ে দিন।',
        note: 'ওষুধ লাগে না, যন্ত্রও লাগে না।',
        done: 'সজীব নিরাপদ। ঝড়টা নিজেই থামছে।',
        cue: { view: 'touch', physiology: calm, stage: { away: quiet, stretch: 0, glow: [], poses: { teacher: 'kneelCalm', mate: 'standing' } } },
        from: { stretch: 0.9 },
        spots: [
          { mark: 'bag', name: 'শক্ত বইয়ের ব্যাগ', reply: 'সরে গেল। এখন মাথা ঠুকবে না।', evidence: ['cdc-seizure-aid'], cue: { view: 'down' } },
          { mark: 'cloth', name: 'ভাঁজ করা ওড়না', reply: 'মাথার নিচে নরম কিছু। এটুকুই অনেক।', evidence: ['nhs-seizure', 'cdc-seizure-aid'], cue: { view: 'side' } },
          { mark: 'clock', name: 'আপার হাতঘড়ি', reply: 'সময় দেখা শুরু। পাঁচ মিনিট পেরোলে ৯৯৯।', evidence: ['nhs-seizure', 'cdc-seizure-aid'], cue: { view: 'teacher' } },
          { mark: 'crowd', name: 'ভিড়', reply: 'সবাই সরে দাঁড়াল। কেউ ভিডিও করছে না।', evidence: ['cdc-seizure-aid'], cue: { view: 'crowd' } },
        ],
      },
    },
    {
      id: 'ep-turn', title: 'ঝাঁকি থামলে', beat: 'help', lens: 'outside', setting: 'rural',
      state: start('tiffin', 'down', { away: quiet, stretch: 0, poses: { down: 'side', teacher: 'kneelCalm', mate: 'standing' } }),
      segments: [
        { text: 'থামলে আস্তে এক পাশে কাত করুন। গলার বোতাম ঢিলে।', ev: ['nhs-seizure', 'cdc-seizure-aid'] },
        { text: 'পুরো জ্ঞান না ফেরা পর্যন্ত পানিও নয়। পাশে থাকুন।', ev: ['nhs-seizure', 'cdc-seizure-aid'], cue: { view: 'side' } },
        { text: 'জীবনে প্রথমবার, পাঁচ মিনিটের বেশি, বা পরপর হলে এখনই ৯৯৯।', ev: ['nhs-seizure', 'cdc-seizure-aid', 'bd-999'], cue: { view: 'touch', overlay: 'emergency', stage: { glow: ['clock'] } } },
        { text: 'জ্ঞান না ফিরলে, শ্বাসকষ্ট বা বড় চোট হলেও ৯৯৯।', ev: ['nhs-seizure', 'cdc-seizure-aid', 'bd-999'], cue: { view: 'teacher', overlay: 'emergency' } },
        { text: 'পানিতে হলে, গর্ভবতী বা ডায়াবেটিসের রোগীর হলেও দেরি নয়।', ev: ['cdc-seizure-aid', 'bd-999'], cue: { view: 'crowd', overlay: 'emergency' } },
      ],
    },
    {
      id: 'ep-belief', title: 'করিম চাচার জুতা', beat: 'belief', lens: 'outside', setting: 'rural',
      state: start('tiffin', 'by', { away: ['hero', 'near', 'boy', 'girl'], stretch: 0.7, glow: ['wave'] }, { physiology: rising }),
      segments: [
        { text: 'জিনে ধরেছে! জুতাটা নাকে ধরো!', ev: [], ...by },
        { text: 'চাচা ওকে ভালোবাসেন বলেই ছুটে এসেছেন।', ev: [], cue: { view: 'crowd' } },
        { text: 'চট্টগ্রামের এক হাসপাতালে দশ স্বজনের প্রায় ছয়জনও চামড়া শুঁকানোর কথাই বলেছিলেন।', ev: ['ctg-seizure-attendants'], cue: { view: 'sandal', stage: { glow: ['sandal'] } } },
        { text: 'জুতার গন্ধে ঝড় থামে না। চামচে দাঁত বা চোয়ালে চোট লাগে।', ev: ['cdc-seizure-aid', 'ctg-seizure-attendants'], cue: { view: 'by', stage: { glow: [] } } },
        { text: 'মৃগী ছোঁয়াচে নয়। ছুঁয়ে সাহায্য করা যায়।', ev: ['who-epilepsy'], cue: { view: 'down', stage: { glow: [] } } },
      ],
      interaction: {
        type: 'say', prompt: 'করিম চাচাকে কী বললে ভালো হয়?',
        cue: { view: 'by' },
        options: [
          { text: 'আপনি কিছু বোঝেন না, সরেন!', fits: false, cue: { view: 'by', stage: { stretch: 0.9, poses: { by: 'wonder' } } }, reply: 'চাচা অপমান হলেন। পরের বারও তিনি জুতাই আনবেন।', evidence: ['nhs-helping-others'] },
          { text: 'চাচা, গামছাটা দিন। মাথার নিচে দিই।', fits: true, cue: { view: 'crowd', stage: { stretch: 0.2, poses: { by: 'standing' } } }, reply: 'তাঁর হাতে একটা সত্যিকারের কাজ এল।', evidence: ['nhs-seizure', 'cdc-seizure-aid'] },
          { text: 'দোয়া করুন চাচা, আমরা হাসপাতালেও নিচ্ছি।', fits: true, cue: { view: 'by', stage: { stretch: 0.2, poses: { by: 'standing' } } }, reply: 'দোয়া আর চিকিৎসা পাশাপাশি চলে।', evidence: ['korail-2024', 'who-epilepsy'] },
          { text: 'ঠিক আছে, আগে কবিরাজ দেখাই।', fits: false, cue: { view: 'down', stage: { stretch: 0.9 } }, reply: 'এতে চিকিৎসা পিছিয়ে যায়। প্রথম খিঁচুনিতে আগে হাসপাতাল।', evidence: ['nhs-seizure', 'epilepsy-bd-2020'] },
        ],
      },
    },
    {
      id: 'ep-wake', title: 'চোখ খুলে', beat: 'aftermath', lens: 'inside', setting: 'rural',
      state: start('tiffin', 'side', { away: quiet, stretch: 0.3, pale: 0.4, poses: { down: 'abed', teacher: 'kneelCalm', mate: 'standing' } }),
      segments: [
        { text: 'আমি মাটিতে কেন?', ev: ['epilepsy-action'], ...inner },
        { text: 'খিঁচুনি হয়েছিল। এখন থেমেছে। আমি আছি।', ev: ['cdc-seizure-aid'], ...teacher, cue: { view: 'teacher' } },
        { text: 'কারও কাপড় ভিজে যায়। এতে লজ্জার কিছু নেই। ঢেকে দিন।', ev: ['nhs-seizure'], cue: { view: 'down' } },
        { text: 'সবাই কি দেখেছে?', ev: [], ...inner, cue: { view: 'mate' } },
      ],
      interaction: {
        type: 'recognise', prompt: 'আপনার বা চেনা কারও কি এমন হয়?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'হুঁশ ফিরলে মাথা ধরে, ঘুম পায়', cue: { view: 'side' }, reply: 'খিঁচুনির পরে এমন হয়। একটু বিশ্রাম, আর পাশে একজন।', evidence: ['epilepsy-action'] },
          { text: 'কয়েক সেকেন্ড শূন্যে তাকিয়ে থাকে', cue: { view: 'down' }, reply: 'এটাও এক রকম খিঁচুনি হতে পারে। দিনে কতবার, লিখে ডাক্তারকে দেখান।', evidence: ['nidirect-epilepsy'] },
          { text: 'আগে অদ্ভুত একটা অনুভূতি হয়', cue: { view: 'side' }, reply: 'কারও কারও আগাম টের পাওয়া যায়। তখনই নিরাপদ জায়গায় শুয়ে পড়া যায়।', evidence: ['epilepsy-action'] },
          { text: 'আমি শুধু সামনে পড়ে গিয়েছিলাম', cue: { view: 'mate' }, reply: 'ভয় পাওয়াটা স্বাভাবিক। এখন আপনি প্রথম কাজগুলো জানেন।', evidence: ['cdc-seizure-aid'] },
        ],
      },
    },
    {
      id: 'ep-doctor', title: 'ডাক্তারের ঘরে', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'toRight', doctor: 'listen' } }),
      segments: [
        { text: 'কী দেখেছিলেন? কত মিনিট ছিল?', ev: ['nhs-seizure'], ...doctor, cue: { view: 'doctor' } },
        { text: 'লোকে জানলে কী বলবে?', ev: [], ...friend, cue: { view: 'pair' } },
        { text: 'একবার খিঁচুনি মানেই মৃগী নয়। আরও কারণ থাকে, তাই পরীক্ষা লাগে।', ev: ['who-epilepsy', 'epilepsy-action'], ...doctor, cue: { view: 'talk' } },
        { id: 'ep-doctor-3b', text: 'জ্বরেও ছোট শিশুর খিঁচুনি হতে পারে। তাতেই মৃগী হয় না। যত্ন একই, সেদিনই ডাক্তার।', ev: ['cuh-febrile'], ...doctor, cue: { view: 'doctor' } },
        { text: 'ঠিক ওষুধে দশজনের সাতজন পর্যন্ত খিঁচুনি ছাড়া থাকতে পারেন।', ev: ['who-epilepsy'], ...doctor, cue: moment('at-rest') },
        { text: 'ভালো লাগলেও ডাক্তারকে না বলে ওষুধ বন্ধ নয়।', ev: ['cdc-epilepsy-treatment'], cue: leave('pair', { poses: { hero: 'hear', near: 'offerRight' } }) },
        { id: 'ep-doctor-5b', text: 'মৃগী নিয়েও মা হওয়া যায়। সন্তান চাইলে আগে ডাক্তারকে বলুন, ওষুধ নিজে বন্ধ নয়।', ev: ['royalfree-epilepsy-pregnancy'], cue: { view: 'wide' } },
        { text: 'দেশে এক জরিপে মৃগীর দশজনের প্রায় ছয়জনই চিকিৎসার বাইরে ছিলেন।', ev: ['epilepsy-bd-2020'], cue: { view: 'talk' } },
        { text: 'মৃগী ছাড়াও শরীর এভাবে কাঁপতে পারে। সেই গল্প রেহানার।', ev: ['epsoc-fds'], cue: { view: 'face' } },
        { text: 'স্নায়ুরোগ বিভাগ খুঁজুন। না জানলে স্বাস্থ্য বাতায়ন, ১৬২৬৩।', ev: ['cdc-epilepsy-treatment', 'bd-16263'], cue: { view: 'door', stage: { glow: ['door'] } } },
      ],
    },
    {
      id: 'ep-class', title: 'ফিরে আসার দিন', beat: 'thoughts', lens: 'inside', setting: 'rural',
      state: start('tiffin', 'field', { away: ['down', 'mate', 'teacher', 'by', 'girl', 'near'], stretch: 0.6, poses: { hero: 'hold' } }, { physiology: rising }),
      segments: [
        { text: 'কেউ একজন মাঠে ওর মতো কেঁপে দেখাল।', ev: [] },
        { text: 'আমার সঙ্গে কেউ বসবে না।', ev: [], ...inner, cue: { view: 'face', stage: { thoughts: ['একা থাকি', 'আবার হলে?'] } } },
        { text: 'মৃগী নিয়ে ভয় আর ভুল ধারণা বহু শতাব্দীর।', ev: ['who-epilepsy'], cue: { view: 'wide', stage: { thoughts: [] } } },
        { text: 'আমি বসব। কী করতে হয়, এখন জানি।', ev: [], ...friend, cue: { view: 'pair', physiology: calm, stage: { away: seated, stretch: 0.1, poses: { hero: 'tellLeft', near: 'toRight' } } } },
        { text: 'খেলা চলবে। শুধু একা সাঁতার নয়, আর ঘুম যেন কম না হয়।', ev: ['cdc-epilepsy-safety'], cue: { view: 'field' } },
        { id: 'ep-class-5b', text: 'পুকুরঘাটে বা চুলার পাশে একা নয়। কেউ কাছে থাকলে ডোবা আর পোড়া অনেকটাই এড়ানো যায়।', ev: ['who-epilepsy'], cue: { view: 'near' } },
        { text: 'মন ভার বা একা লাগলে সেটাও ডাক্তারকে বলুন।', ev: ['cdc-epilepsy-safety'], cue: moment('low-energy') },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: leave('face', { poses: { hero: 'tellLeft' } }, { overlay: 'alone' }) },
      ],
    },
    {
      id: 'ep-close', title: 'ঝড়টা সজীব নয়', beat: 'hope', lens: 'outside', setting: 'rural',
      state: start('tiffin', 'pair', { away: seated, poses: { hero: 'awake', near: 'toRight' } }),
      segments: [
        { text: 'ঝড় আসে, যায়। সজীব আগের মতোই সজীব।', ev: [] },
        { text: 'গোলপোস্টে দাঁড়াব আজ।', ev: [], voice: 'other', who: 'hero', cue: { view: 'face', stage: { poses: { hero: 'tellLeft' } } } },
        { text: 'মাথার নিচে নরম কিছু। মুখে কিছু নয়। ঘড়ি দেখা।', ev: ['nhs-seizure', 'cdc-seizure-aid'], cue: { view: 'wide' } },
        { text: 'প্রথমবার, বা পাঁচ মিনিটের বেশি হলে ৯৯৯।', ev: ['nhs-seizure', 'bd-999'], cue: { view: 'field', ease: 5, overlay: 'emergency' } },
      ],
    },
  ],
  casting: { chamber: { hero: 'sajib', near: 'jamila' } },
  keyTerms: [
    { term: 'খিঁচুনি', en: 'Seizure', meaning: 'মস্তিষ্কের একদল কোষ হঠাৎ একসঙ্গে বেশি সংকেত ছাড়লে যা হয়। কারও শরীর ঝাঁকি খায়, কেউ শুধু শূন্যে তাকিয়ে থাকে।', evidence: ['who-epilepsy', 'nidirect-epilepsy'] },
    { term: 'মৃগী', en: 'Epilepsy', meaning: 'মস্তিষ্কের রোগ, যাতে খিঁচুনি বারবার হয়। ছোঁয়াচে নয়। আছে কি না, তা ডাক্তার পরীক্ষা করে বলেন।', evidence: ['who-epilepsy'] },
  ],
  checks: [
    { id: 'q1', question: 'সামনে কারও খিঁচুনি হচ্ছে। আগে কোনটা?', options: ['জুতা শুঁকানো', 'মাথার নিচে নরম কিছু দেওয়া', 'হাত পা চেপে ধরা'], answer: 1, explain: 'মাথা বাঁচান, শক্ত জিনিস সরান, সময় দেখুন। মুখে কিছু নয়।', scene: 'ep-aid', evidence: ['nhs-seizure', 'cdc-seizure-aid'] },
    { id: 'q2', question: 'কখন এখনই ৯৯৯?', options: ['প্রথমবার হলে বা পাঁচ মিনিট পেরোলে', 'পরদিন মাথা ধরলে', 'কেউ দেখে ফেললে'], answer: 0, explain: 'প্রথম খিঁচুনি, লম্বা খিঁচুনি আর জ্ঞান না ফেরা জরুরি।', scene: 'ep-turn', evidence: ['nhs-seizure'] },
  ],
  summary: [
    { text: 'মস্তিষ্কের সংকেতের ঝড়, জিনের আছর নয়।', still: 'ep-brain-2' },
    { text: 'মাথার নিচে নরম কিছু। মুখে কিছু নয়।', still: 'ep-aid-3' },
    { text: 'থামলে এক পাশে কাত, আর পাশে থাকা।', still: 'ep-turn-1' },
    { text: 'প্রথমবার বা পাঁচ মিনিট পেরোলে ৯৯৯।', still: 'ep-turn-3' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'খিঁচুনি অভিনয় করে দেখানো হয় না। মাটির আলো ধীর ও মৃদু, দ্রুত ঝিকিমিকি নেই, আলোয় সংবেদনশীল মানুষের কথা ভেবে। স্নায়ুরোগ বিশেষজ্ঞ তবু দেখবেন।',
    'প্রথম সাহায্যের ধাপগুলো যুক্তরাজ্যের NHS আর যুক্তরাষ্ট্রের CDC-র পাতা থেকে নেওয়া। স্নায়ুরোগ বিশেষজ্ঞের দেখা বাকি।',
    'কোনো ওষুধের নাম নেই। সবার খিঁচুনি থামবে, এমন কথা বলা হয়নি।',
    'জিনের বিশ্বাস সত্যি না মিথ্যা, গল্প তা নিয়ে তর্ক করে না। শুধু বলে, খিঁচুনিতে চিকিৎসা লাগে।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'সজীবের গল্পের প্রথম খসড়া। চালিয়ে দেখা হয়নি। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-23', note: 'জ্বরের খিঁচুনি, মা হওয়া আর আগুন ও পানির পাশে থাকা নিয়ে তিন লাইন যোগ। চালিয়ে দেখা হয়নি।' }, { version: '0.3.0', date: '2026-12-24', note: 'মস্তিষ্কের হঠাৎ সংকেত, সুস্থ হয়ে ফেরা আর ক্লাসে মন খারাপ আলাদা ছবিতে। কোনো বিশেষজ্ঞ দেখেননি।' }],
};
