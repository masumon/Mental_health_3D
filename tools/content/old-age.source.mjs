// Authoring source: Grandfather's yard. The pictures carry the story and the voice explains.
// Script outline: research topic T29. People and lines are composed examples, and the app says so.
import { all, back, brain, calm, CORTEX, inner, into, start } from './shared.mjs';
import { leave, moment } from './body.mjs';

const low = { heartRate: 70, breathRate: 13, breathDepth: 0.36, tension: 0.15 };
const uneasy = { heartRate: 88, breathRate: 17, breathDepth: 0.42, tension: 0.3 };
const grandpa = { voice: 'companion', who: 'hero' };
const nabil = { voice: 'companion', who: 'near' };
const runa = { voice: 'other', who: 'by' };
const doctor = { voice: 'other', who: 'doctor' };
const alone = { away: ['near', 'by'] };
const two = { away: ['by'] };

export default {
  schemaVersion: '1.1.0',
  id: 'old-age',
  version: '0.5.0',
  title: 'একই গল্প তিনবার',
  subtitle: 'দাদুর উঠান',
  audience: 'বয়স্ক মানুষ, আর তাঁর ঘরের সবাই',
  ages: ['adult', 'older'],
  contentNote: 'এখানে একা লাগা, ভুলে যাওয়া আর প্রিয়জন হারানোর কথা আছে। মন ভারী হলে থামুন। আবদুল হক বানানো চরিত্র।',
  objectives: ['বুড়ো বয়সের একা লাগা ভেতর থেকে কেমন', 'ভুলে যাওয়া মানেই কি একটাই রোগ', 'ঘরের মানুষ কী বলবেন, কখন ডাক্তার'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার স্মৃতি মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'oa-onset', title: 'তৃতীয়বার', beat: 'onset', lens: 'inside', setting: 'rural',
      state: start('dawa', 'wide', { ...two, poses: { hero: 'tellLeft', near: 'phone' } }),
      segments: [
        { text: 'আমি তখন বাইশ। বরের নৌকা কাদায় আটকে গেল।', ev: [], ...grandpa, cue: { ease: 4 } },
        { text: 'আবদুল হক গল্পটা বলছেন। আজ তৃতীয়বার।', ev: [], cue: { view: 'pair' } },
        { text: 'দাদা, এটা তো দুবার বলেছ।', ev: [], ...nabil, cue: { view: 'near' } },
        { text: 'তিনি থেমে গেলেন।', ev: [], cue: { view: 'face', stage: { poses: { hero: 'blank', near: 'phone' } } } },
        { text: 'বলেছি? কখন?', ev: [], ...inner, cue: { physiology: uneasy, stage: { thoughts: ['বলেছি? কখন?'], mood: 0.2, poses: { hero: 'ground', near: 'phone' } } } },
      ],
    },
    {
      id: 'oa-windows', title: 'পাঁচটা জানালা', beat: 'thoughts', lens: 'inside', setting: 'rural',
      state: start('dawa', 'windows', { ...alone, mood: 0.1, poses: { hero: 'gaze' } }, { physiology: low }),
      segments: [
        { text: 'একসময় এই ঘরের সব জানালায় আলো জ্বলত।', ev: [] },
        { text: 'বড় ছেলে শহরে গেল।', ev: [], cue: { ease: 6, stage: { stretch: 0.25 } } },
        { text: 'ছোট ছেলে বিদেশে।', ev: [], cue: { stage: { stretch: 0.5 } } },
        { text: 'তারপর রাবেয়াও চলে গেল।', ev: [], ...inner, cue: { stage: { stretch: 0.75, mood: 0.3, poses: { hero: 'ground' } } } },
        { text: 'এখন কানেও কম শোনেন। আড্ডায় আর যান না।', ev: ['nia-connect'], cue: { stage: { stretch: 1 } } },
        { text: 'বয়স্ক মানুষের প্রায় চারজনে একজন এমন একা। আপনি একমাত্র নন।', ev: ['who-older'], cue: { view: 'face', stage: { poses: { hero: 'tired' } } } },
        { text: 'একটা জানালায় এখনো আলো আছে।', ev: [], cue: { view: 'kept', stage: { away: ['hero', 'near', 'by'], glow: ['window'], mood: 0.15 } } },
      ],
      note: 'জানালা বন্ধ হওয়া একটা উপমা। ভেতরে কেমন লাগে, তার ছবি।',
    },
    {
      id: 'oa-body', title: 'হাট? হাট তো কাল', beat: 'body', lens: 'inside', setting: 'rural',
      state: start('dawa', 'body', { away: ['near'], stretch: 1, mood: 0.15, glow: ['hot-knee'], poses: { hero: 'ground' } }, { physiology: low }),
      segments: [
        { text: 'হাঁটু ব্যথা করে। তাই হাঁটাও কম।', ev: ['nia-connect'] },
        { text: 'দাদা, ভাত খাবেন?', ev: [], ...runa, cue: { view: 'over', stage: { glow: [], poses: { hero: 'toRight', by: 'standing' } } } },
        { text: 'হাট? হাট তো কাল।', ev: [], ...grandpa, cue: { view: 'face' } },
        { text: 'রুনা হেসে ফেললেন। তিনি আর কথা বাড়ালেন না।', ev: ['nia-connect'], cue: { view: 'over', stage: { poses: { hero: 'ground', by: 'standing' } } } },
        { text: 'আজ ভাতও অর্ধেক পড়ে রইল।', ev: ['nia-depression'], cue: { view: 'wide', stage: { away: ['near', 'by'], poses: { hero: 'absent' } } } },
        { text: 'এই বয়সে মনের কষ্ট শরীরের ব্যথা হয়েও আসে।', ev: ['nia-depression'], cue: moment('muscles-tight', { age: 'older', labels: [], stage: { poses: { hero: 'sit' } } }) },
        { id: 'oa-body-6b', text: 'তবু শরীরটা আগে দেখান।', ev: ['nia-depression'], cue: leave('body', { poses: { hero: 'notice' } }, { age: 'older', body: 'low' }) },
      ],
      interaction: {
        type: 'recognise', prompt: 'আপনার বা ঘরের কারও কোনটা চেনা?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'কানে কম শুনি', cue: { view: 'face', stage: { poses: { hero: 'listen' } } }, reply: 'কম শুনলে মানুষ আড্ডা থেকে সরে যান। কান দেখালে উপায় মেলে।', evidence: ['nia-connect'] },
          { text: 'খেতে ইচ্ছে করে না', cue: { view: 'body', stage: { poses: { hero: 'belly' } } }, reply: 'শরীর বা মন, দুটোই কারণ হতে পারে। কয়েক দিন চললে দেখান।', evidence: ['nia-depression', 'nia-forget'] },
          { text: 'একই কথা আবার বলি', cue: { view: 'face', stage: { poses: { hero: 'blank' } } }, reply: 'অনেক কারণে হয়, কিছু কারণ ঠিক করা যায়। তাই দেখিয়ে নেওয়া ভালো।', evidence: ['nhs-memory', 'nia-forget'] },
          { text: 'কোনোটা না', cue: { view: 'wide', stage: { poses: { hero: 'sit' } } }, reply: 'ভালো। তবু পাশের কারও কথা মনে পড়লে, আজ একবার খোঁজ নিন।', evidence: ['nia-connect'] },
        ],
      },
    },
    {
      id: 'oa-brain', title: 'পুরোনোটা থাকে কেন', beat: 'clear-thinking', lens: 'inside', setting: 'rural',
      state: start('dawa', 'face', { ...alone, stretch: 1, mood: 0.1, poses: { hero: 'gaze' } }, { physiology: low }),
      segments: [
        { text: 'সকালের কথা মনে নেই। পঞ্চাশ বছর আগেরটা স্পষ্ট।', ev: ['alz-memory'] },
        { text: 'চলুন, ভেতরে দেখি।', ev: [], cue: into('brain', { ...brain, ...all(CORTEX, 'ghost') }) },
        { text: 'নতুন কথা ধরে রাখতে এই জায়গাটা লাগে।', ev: ['openstax-memory'], cue: { view: 'network', highlight: ['hippocampus'], labels: ['hippocampus'] } },
        { text: 'আর যে গল্প বহুবার বলা, সেটার শিকড় অনেক গভীর।', ev: ['alz-memory'], cue: { view: 'brain', highlight: CORTEX, labels: [] } },
        { text: 'মন খারাপ, দুশ্চিন্তা আর ভাঙা ঘুমেও মানুষ বেশি ভোলেন।', ev: ['nhs-memory'], cue: { ...back('face', { mood: 0.25, poses: { hero: 'awake' } }), labels: [], physiology: uneasy, ease: 6 } },
        { text: 'থাইরয়েড, ভিটামিনের অভাব, কোনো ওষুধ থেকেও হয়। এগুলোর চিকিৎসা আছে।', ev: ['nia-forget'], cue: moment('thyroid', { age: 'older', labels: ['thyroid'], stage: { poses: { hero: 'sit' } } }) },
        { text: 'তাই ঘরে বসে রোগের নাম দেবেন না। দেখিয়ে জানুন।', ev: ['nhs-memory'], cue: leave('face', { mood: 0.1, poses: { hero: 'notice' } }, { age: 'older', body: 'low' }) },
      ],
      note: 'সরল করা ছবি। স্মৃতি মস্তিষ্কের একটা জায়গায় জমা থাকে না।',
    },
    {
      id: 'oa-outside', title: 'ভরা ঘরে একা', beat: 'companion', lens: 'inside', setting: 'rural',
      state: start('khabar', 'wide', { poses: { hero: 'sit' } }, { physiology: low }),
      segments: [
        { text: 'রাতের খাবারে আজ সবাই আছে।', ev: [] },
        { text: 'আজ হাটে একটা কথা শুনলাম।', ev: [], ...grandpa, cue: { view: 'pair', stage: { poses: { hero: 'toLeft' } } } },
        { text: 'কেউ মুখ তুলল না।', ev: [], cue: { view: 'wide', ease: 5, stage: { glow: ['screens'], mood: 0.2, poses: { hero: 'around' } } } },
        { text: 'ঘর ভরা। তবু আমি একা।', ev: [], ...inner, cue: { view: 'face', stage: { thoughts: ['আমি কি আছি?'], mood: 0.35, poses: { hero: 'ground' } } } },
        { text: 'একা থাকা আর একা লাগা এক নয়। অনেক মানুষের মাঝেও একা লাগে।', ev: ['nia-connect'], cue: { view: 'plate' } },
        { text: 'পুবের জমিটা এ মাসেই বেচে দিই? আব্বা তো ভুলে যান।', ev: [], ...runa, cue: { view: 'over', stage: { thoughts: [], poses: { hero: 'notice', by: 'toLeft' } } } },
        { text: 'জমিটা তাঁর। তিনি পাশেই বসা। কেউ জিজ্ঞেস করল না।', ev: ['nhs-dementia-talk'], cue: { view: 'face', stage: { poses: { hero: 'ground', by: 'phone' } } } },
      ],
      interaction: {
        type: 'say', prompt: 'নাতির জায়গায় হলে কী বলতেন?',
        options: [
          { text: 'বলো তো দাদা, আজ কী বার?', fits: false, cue: { view: 'pair', stage: { thoughts: [], poses: { hero: 'blank', near: 'toRight' }, glow: ['screens'], mood: 0.35 } }, reply: 'পরীক্ষার মতো লাগলে মানুষ অস্থির হতে পারেন, কষ্টও পেতে পারেন।', evidence: ['alz-talk'] },
          { text: 'একটু আগেই তো বললাম!', fits: false, cue: { view: 'pair', stage: { thoughts: [], poses: { hero: 'ground', near: 'phone', by: 'phone' }, glow: ['screens'], mood: 0.35 } }, reply: 'মনে করিয়ে দিলে লাভ হয় না, কষ্ট বাড়ে। শান্তভাবে আবার বলুন।', evidence: ['alz-talk'] },
          { text: 'তারপর কী হলো, দাদা?', fits: true, cue: { view: 'pair', stage: { thoughts: [], poses: { hero: 'tellLeft', near: 'listen', by: 'phone' }, glow: ['screens'], mood: 0 } }, reply: 'ছোট একটা প্রশ্ন। তিনি আবার গল্পের মানুষটা হয়ে ওঠেন।', evidence: ['nhs-dementia-talk'] },
          { text: 'জমির কথাটা তোমার সঙ্গে বলি।', fits: true, cue: { view: 'pair', stage: { thoughts: [], poses: { hero: 'toLeft', near: 'toRight', by: 'toLeft' }, glow: [], mood: 0 } }, reply: 'নিজের বিষয়ে তাঁর কথাটাই আগে। ধীরে, একটা একটা করে বলুন।', evidence: ['nhs-dementia-talk'] },
        ],
      },
      note: 'মুখে নীল আলো আর মাঝখানে অন্ধকার, ভেতরে কেমন লাগে তার ছবি।',
    },
    {
      id: 'oa-record', title: 'এবার আমি রেকর্ড করি', beat: 'companion', lens: 'inside', setting: 'rural',
      state: start('dawa', 'pair', { ...two, stretch: 0.8, poses: { hero: 'sit', near: 'toRight' } }, { physiology: low }),
      segments: [
        { text: 'দাদা, গল্পটা আবার বলো। এবার আমি রেকর্ড করি।', ev: [], ...nabil, cue: { stage: { poses: { hero: 'notice', near: 'phone' } } } },
        { text: 'আমি তখন বাইশ।', ev: [], ...grandpa, cue: { view: 'face', stage: { poses: { hero: 'tellLeft', near: 'phone' } } } },
        { text: 'রাতভর বৃষ্টি। সকালে কড়া রোদ।', ev: [], ...grandpa, cue: { view: 'wide', physiology: calm, ease: 6, stage: { place: 'shekal', stretch: 0, away: [], poses: {} } } },
        { text: 'বরের নৌকা কাদায় আটকে গেল।', ev: [], ...grandpa, cue: { view: 'boat', stage: { glow: ['boat'] } } },
        { text: 'তারপর?', ev: [], ...nabil, cue: { view: 'pair', stage: { glow: [] } } },
        { text: 'কনে নিজেই শাড়ি গুঁজে নেমে নৌকা ঠেলল!', ev: [], ...grandpa, cue: { view: 'near' } },
        { text: 'এটুকু আগে কেউ শোনেনি। কেউ জিজ্ঞেসও করেনি।', ev: [], cue: { view: 'windows' } },
        { text: 'গল্প একই। এবার একজন শুনল।', ev: ['alz-memory', 'nia-connect'], cue: { view: 'pair', stage: { place: 'dawa', stretch: 0.75, away: ['by'], poses: { hero: 'toLeft', near: 'listen' } } } },
      ],
      note: 'রঙিন উঠানটা তাঁর মনে থাকা দিন। ঠিক এমনই ছিল, তা নয়।',
    },
    {
      id: 'oa-belief', title: 'বয়স হলে এমনই?', beat: 'belief', lens: 'outside', setting: 'rural',
      state: start('dawa', 'over', { away: ['near'], stretch: 0.75, mood: 0.15, poses: { hero: 'tired', by: 'standing' } }, { physiology: low }),
      segments: [
        { text: 'বয়স হলে মন খারাপ থাকবেই।', ev: [], ...runa },
        { text: 'থাকবেই, এমন নয়।', ev: ['nia-depression'], cue: { view: 'face', stage: { poses: { hero: 'notice', by: 'standing' } } } },
        { id: 'oa-belief-2b', text: 'মন খারাপের রোগে মস্তিষ্কের কয়েকটা জালের যোগাযোগ বদলায়।', ev: ['kaiser-2015'], cue: moment('thinking-dims', { age: 'older' }) },
        { id: 'oa-belief-2c', text: 'তাতে শক্তি কমে, ঘুম আর খিদে বদলায়। কারও কর্টিসলও একটু বেশি থাকে, সবার নয়।', ev: ['nhs-depression-symptoms', 'stetler-miller-2011'], cue: moment('low-energy', { age: 'older' }) },
        { text: 'অনেকে মন খারাপ বলেন না। চুপ থাকেন, রাগেন, বা শরীরের ব্যথার কথা বলেন।', ev: ['nia-depression'], cue: leave('body', {}, { age: 'older', body: 'low' }) },
        { text: 'চিকিৎসা এই বয়সেও কাজ করে।', ev: ['nia-depression'], cue: { view: 'over', stage: { mood: 0 } } },
      ],
    },
    {
      id: 'oa-day', title: 'একটা করে জানালা', beat: 'steps', lens: 'inside', setting: 'rural',
      state: start('dawa', 'windows', { ...two, stretch: 1, mood: 0.15, poses: { hero: 'sit', near: 'toRight' } }, { physiology: low }),
      segments: [
        { text: 'সব একসঙ্গে বদলাতে হয় না।', ev: [] },
        { text: 'রোজ একটা ছোট কাজ দিয়ে শুরু।', ev: ['nia-connect'], cue: { view: 'bench' } },
      ],
      interaction: {
        type: 'touch', prompt: 'জানালাগুলো খুলে দিন। চারটা জিনিস ছুঁয়ে দিন।',
        done: 'সব জানালায় আলো। একেকটা ছোট কাজে একেকটা খুলল।',
        note: 'এটা একটা ছবি। আসল জীবনে সময় লাগে, আর সব দিন এক রকম যায় না।',
        cue: { view: 'touch', stage: { glow: [], poses: { hero: 'sit', near: 'toRight' } } },
        from: { stretch: 1, mood: 0.3 },
        spots: [
          { mark: 'phone', name: 'ফোন', reply: 'রোজ একই সময়ে একজনের সঙ্গে কথা।', evidence: ['nia-connect'], cue: { view: 'touch' } },
          { mark: 'tub', name: 'গাছের টব', reply: 'একটা ছোট দায়িত্ব। আমাকে কারও দরকার, এই বোধটাও দরকার।', evidence: ['nia-connect', 'who-older'], cue: { view: 'touch' } },
          { mark: 'glasses', name: 'চশমা', reply: 'চোখ আর কান, দুটোই দেখান। শুনতে পেলে আড্ডায় ফেরা সহজ।', evidence: ['nia-connect'], cue: { view: 'touch' } },
          { mark: 'path', name: 'হাঁটার পথ', reply: 'পথ খালি, শুকনো, আলো আছে। কারও সঙ্গে একটু হাঁটা।', evidence: ['nhsinform-falls', 'nia-connect'], cue: { view: 'touch' } },
        ],
      },
    },
    {
      id: 'oa-help', title: 'ডাক্তারের ঘরে', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'কান, চোখ, রক্ত, মন। সবটাই একবার দেখি।', ev: ['nhs-memory', 'nia-forget', 'alzsoc-gp-check'], ...doctor, cue: { view: 'doctor' } },
        { text: 'চেনা পথে হারালে, টাকা বা রান্নায় বারবার ভুল হলে, খাওয়া কমলে আর দেরি নয়।', ev: ['nia-forget', 'nia-signs'], cue: { view: 'face' } },
        { text: 'সঙ্গে একজন যান। তবে কথাটা তাঁকেই বলতে দিন।', ev: ['nhs-memory', 'nhs-dementia-talk'], cue: { view: 'pair' } },
        { text: 'কয়েক ঘণ্টায় হঠাৎ এলোমেলো হয়ে গেলে, এটা বয়স ভাববেন না। এখনই হাসপাতাল।', ev: ['nhsw-confusion'], cue: { view: 'talk', overlay: 'emergency' } },
        { text: 'মুখ বেঁকে গেলে, হাত না উঠলে, কথা জড়ালে ৯৯৯ নম্বরে ফোন করুন।', ev: ['nhs-stroke', 'bd-999'], cue: { view: 'door', stage: { glow: ['door'] }, overlay: 'emergency' } },
        { text: 'দুই সপ্তাহের বেশি মন খারাপ, বা কিছুই ভালো না লাগা। এটাও বলার মতো কষ্ট।', ev: ['nia-depression', 'who-depression'], cue: { view: 'face', stage: { glow: [] } } },
        { id: 'oa-help-6b', text: 'বয়সের দোষ বলে ফেলে রাখবেন না। চিকিৎসা না হলে গভীর মন খারাপে প্রাণের ঝুঁকিও থাকে।', ev: ['nia-depression'], cue: { view: 'pair' } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'pair', overlay: 'alone' } },
        { text: 'যিনি দেখাশোনা করেন, তাঁরও ছুটি লাগে। পালা করে নিন।', ev: ['nia-care'], cue: { view: 'talk' } },
        { id: 'oa-help-8b', text: 'হাট, চায়ের দোকান, পাড়ার আড্ডায় তাঁকেও ডাকুন। মানুষের মাঝে মন ভালো থাকে।', ev: ['who-older'], cue: { view: 'wide' } },
        { text: 'কাছের স্বাস্থ্যকেন্দ্র বা মেডিসিনের ডাক্তার দিয়ে শুরু করুন।', ev: ['nia-forget'], cue: { view: 'door', stage: { glow: ['door'] } } },
      ],
    },
    {
      id: 'oa-close', title: 'আবার বলো', beat: 'hope', lens: 'inside', setting: 'rural',
      state: start('dawa', 'wide', { stretch: 0.5, poses: { hero: 'sit', near: 'toRight', by: 'standing' } }),
      segments: [
        { text: 'বিকেলে ফোন বাজল। ছোট ছেলে, বিদেশ থেকে।', ev: [], cue: { view: 'bench', stage: { glow: ['phone'], poses: { hero: 'notice', near: 'toRight', by: 'standing' } } } },
        { text: 'আব্বা, নৌকার গল্পটা শুনলাম। আম্মা সত্যি ঠেলেছিল?', ev: [], voice: 'companion', who: 'son', cue: { view: 'face', stage: { glow: [], poses: { hero: 'call', near: 'toRight', by: 'standing' } } } },
        { text: 'আরেকটা জানালায় আলো জ্বলল।', ev: [], cue: { view: 'windows', stage: { stretch: 0.25 } } },
        { text: 'আব্বা, জমিটা নিয়ে আপনি কী বলেন?', ev: ['nhs-dementia-talk'], ...runa, cue: { view: 'over', stage: { poses: { hero: 'toRight', near: 'sit', by: 'standing' } } } },
        { text: 'রাতে ফোনগুলো থাকে ঝুড়িতে। খেতে খেতে সবাই গল্প করে।', ev: ['nia-connect'], cue: { view: 'wide', stage: { place: 'khabar', glow: ['basket'], poses: { hero: 'tellLeft', near: 'toRight', by: 'toLeft', guest: 'toRight' } } } },
        { text: 'কাল হয়তো গল্পটা আবার বলবেন। নাতি আবার শুনবে।', ev: ['alz-talk'], cue: { view: 'pair', stage: { place: 'dawa', stretch: 0.25, poses: { hero: 'tellLeft', near: 'listen', by: 'standing' } } } },
        { text: 'আপনার গল্পটাও কেউ শুনুক। আজ একজনকে বলুন।', ev: ['nia-connect'], cue: { view: 'wide' } },
      ],
    },
  ],
  casting: { chamber: { hero: 'chacha', near: 'rafi' } },
  keyTerms: [
    { term: 'একা লাগা', en: 'Loneliness', meaning: 'মানুষের মাঝে থেকেও আলাদা মনে হওয়া। শুধু একা থাকা নয়।', evidence: ['nia-connect'] },
    { term: 'হিপোক্যাম্পাস', en: 'Hippocampus', meaning: 'মস্তিষ্কের যে অংশ নতুন কথা মনে রাখতে লাগে।', evidence: ['openstax-memory'] },
    { term: 'হঠাৎ বিভ্রান্তি', en: 'Delirium', meaning: 'কয়েক ঘণ্টা বা দিনে মাথা এলোমেলো হওয়া। এটা জরুরি অবস্থা।', evidence: ['nhsw-confusion', 'healthdirect-delirium'] },
  ],
  checks: [
    { id: 'q1', question: 'সকালে ঠিক ছিলেন, বিকেলে হঠাৎ এলোমেলো কথা। কী করবেন?', options: ['বয়স ভেবে ঘুমাতে দেব', 'এখনই হাসপাতাল', 'কাল দেখব'], answer: 1, explain: 'হঠাৎ বিভ্রান্তি বয়সের দোষ নয়। এটা জরুরি।', scene: 'oa-help', evidence: ['nhsw-confusion'] },
    { id: 'q2', question: 'দাদা একই গল্প আবার বলছেন। কোনটা ভালো?', options: ['বলেছ তো আগে', 'আজ কী বার, বলো তো', 'তারপর কী হলো?'], answer: 2, explain: 'শোনা আর ছোট প্রশ্নে তিনি একা থাকেন না।', scene: 'oa-outside', evidence: ['alz-talk'] },
  ],
  summary: [
    { text: 'একই গল্প মানে, কেউ শুনুক।', still: 'oa-onset-2' },
    { text: 'মন খারাপ বয়সের নিয়ম নয়। চিকিৎসা আছে।', still: 'oa-belief-2' },
    { text: 'পরীক্ষা নয়, বাদ দেওয়াও নয়। জিজ্ঞেস করুন।', still: 'oa-record-8' },
    { text: 'হঠাৎ এলোমেলো হলে এখনই হাসপাতাল।', still: 'oa-help-4' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'ভুলে যাওয়ার লক্ষণ ও পরিবারের পরামর্শ বিশেষজ্ঞের দেখা দরকার। গল্পের মানুষটির রোগের নাম বলা হয়নি।',
    'হঠাৎ বিভ্রান্তি আর স্ট্রোকের লক্ষণকে বয়স বা মন খারাপ বলে সরিয়ে রাখা হয় না।',
    'কোনো ওষুধের নাম বা মাত্রা নেই।',
    'জানালা বন্ধ হওয়া উপমা, আর সেটা পর্দায় লেখা থাকে।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.2.0', date: '2026-12-23', note: 'মন খারাপের রোগে শরীরের ভেতরে কী বদলায়, দুটি ছবি যোগ হয়েছে। কোনো বিশেষজ্ঞ দেখেননি।' }, { version: '0.1.0', date: '2026-12-23', note: 'দাদুর গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.3.0', date: '2026-12-23', note: 'ফেলে রাখলে কী হতে পারে, তা যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.4.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: oa-help-8b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.5.0', date: '2026-12-24', note: 'দুর্বল দৃশ্য পালিশ: হাত হাঁটুতে, শরীরের ব্যথা আর থাইরয়েড ভেতর থেকে, একই ছবি বারবার আসা কমানো। কথা একই। বিশেষজ্ঞ দেখেননি।' }],
};
