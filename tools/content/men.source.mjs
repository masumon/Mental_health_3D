// Authoring source: four men, one sentence, one sack. The pictures carry the story and the voice explains.
// Script outline: research topic T11. People and lines are composed examples, and the app says so.
import { back, brain, calm, chest, inner, into, lungs, person, rising, start } from './shared.mjs';

const heavy = { heartRate: 84, breathRate: 16, breathDepth: 0.4, tension: 0.4 };
const caller = { voice: 'other' };
const me = { voice: 'other', who: 'hero' };
const friend = { voice: 'companion', who: 'near' };
const wife = { voice: 'companion', who: 'near' };
const seller = { voice: 'other', who: 'seller' };
const doctor = { voice: 'other', who: 'doctor' };
/** Chest and shoulders together, for a body that stays ready. */
const braced = { ...person, 'neck-shoulder-muscles': 'solid' };
const alone = { away: ['near', 'mate'] };

export default {
  schemaVersion: '1.1.0',
  id: 'men',
  version: '0.4.0',
  title: 'পুরুষের চাপ',
  subtitle: '"কিছু হয়নি"',
  audience: 'যে পুরুষ সব একা বয়ে চলেছেন, আর যাঁরা তাঁকে শুধু চুপ বা রাগী দেখেন',
  ages: ['adult', 'older'],
  contentNote: 'এখানে চাকরি না হওয়া, দেনা, প্রবাস, নতুন বাবা হওয়া আর বাঁচতে ইচ্ছে না করার কথা আছে। চারজনই বানানো চরিত্র।',
  objectives: ['পুরুষের মন খারাপ কেন রাগ বা চুপ থাকার মতো দেখায়', 'ভার নামানোর চারটা ছোট কাজ', 'কখন ডাক্তার, আর কখন আজই কাউকে বলা'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'mn-onset', title: 'রিফাতের ফোন', beat: 'onset', lens: 'inside', setting: 'urban',
      state: start('mess', 'wide', { ...alone, poses: { hero: 'write' } }),
      segments: [
        { text: 'রাত। চাকরির পরীক্ষার ফল বেরিয়েছে।', ev: [], cue: { ease: 4 } },
        { text: 'রিফাতের নাম নেই। এবারও না।', ev: [], cue: { view: 'desk', stage: { poses: { hero: 'phone' }, mood: 0.2 } } },
        { text: 'কী রে বাবা, গলাটা এমন কেন?', ev: [], ...caller, cue: { view: 'desk', stage: { poses: { hero: 'call' } } } },
        { text: 'না মা। কিছু হয়নি।', ev: [], ...me, cue: { view: 'face', stage: { mood: 0.3 } } },
        { text: 'মাকে কী বলব? আর কত বার?', ev: [], ...inner, cue: { view: 'face', physiology: heavy, stage: { poses: { hero: 'press' }, thoughts: ['এবারও না', 'বয়স যাচ্ছে'] } } },
      ],
    },
    {
      id: 'mn-abroad', title: 'মিজানের ভিডিও কল', beat: 'onset', lens: 'inside', setting: 'any',
      state: start('bidesh', 'wide', { poses: { hero: 'gaze' } }),
      segments: [
        { text: 'হাজার মাইল দূরে মিজান। ঘরভরা মানুষ, তবু একা।', ev: [], cue: { ease: 4 } },
        { text: 'আব্বু, তুমি কবে আসবা?', ev: [], ...caller, cue: { view: 'call', stage: { glow: ['phone'] } } },
        { text: 'খুব তাড়াতাড়ি, মা। আমি ভালো আছি। কিছু হয়নি।', ev: [], ...me, cue: { view: 'face', stage: { glow: [] } } },
        { id: 'mn-abroad-3b', text: 'দেশে যিনি একা সব সামলান, তাঁর দিনও ভারী। দুজনেই বলেন, ভালো আছি।', ev: [], cue: { view: 'call' } },
        { text: 'ফোন কাটল। ঘরটা চুপ হয়ে গেল।', ev: [], cue: { view: 'wide', physiology: heavy, stage: { poses: { hero: 'ground' }, stretch: 0.7, mood: 0.35 } } },
        { text: 'বিদেশে টাকা আসে। মনের ভার কমে, এমন নয়। মতলবের এক গবেষণাও তাই বলে।', ev: ['kuhn-2020'], cue: { view: 'picture', stage: { glow: ['picture'] } } },
      ],
      note: 'গবেষণাটা এক এলাকার। বিদেশে গেলেই মন খারাপ হয়, এমন প্রমাণ এটা দেয় না।',
    },
    {
      id: 'mn-sack', title: 'কাঁধে একটা বস্তা', beat: 'body', lens: 'inside', setting: 'any',
      state: start('bojha', 'wide', { stretch: 0.15, poses: { hero: 'rooted' } }, { physiology: heavy }),
      segments: [
        { text: 'জাহাঙ্গীরের দোকান আছে। কিস্তির বইও আছে।', ev: [], cue: { ease: 4 } },
        { text: 'প্রতিটা "কিছু হয়নি" একটা বস্তায় জমে। আর কেউ দেখে না।', ev: [], cue: { view: 'sack', stage: { stretch: 0.5, glow: ['sack'], thoughts: ['কিছু হয়নি'] } } },
        { text: 'চোয়াল শক্ত হয়ে থাকে।', ev: ['apa-stress', 'nhs-tmd'], cue: { view: 'face', stage: { glow: ['hot-jaw'], thoughts: [], stretch: 0.65 } } },
        { text: 'বুকে চাপ।', ev: ['nhs-stress'], cue: { ...into('breathing', lungs, { glow: [], stretch: 0 }), physiology: rising } },
        { id: 'mn-sack-4b', text: 'রাতে ঘুম ভেঙে যায়।', ev: ['nimh-men'], cue: { ...back('hero', { poses: { hero: 'footing' }, stretch: 0.8 }), physiology: heavy } },
        { text: 'আমি থামলে সংসার থামবে।', ev: [], ...inner, cue: { view: 'behind', stage: { glow: [], stretch: 1, mood: 0.35, thoughts: ['কিস্তি'] } } },
      ],
      interaction: {
        type: 'recognise', prompt: 'আপনার "কিছু হয়নি"-র ভেতরে কী আছে?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'টাকা আর দেনা', cue: { view: 'hero', stage: { stretch: 0.8, thoughts: ['কিস্তি'] } }, reply: 'টাকার টানাটানি আর মন খারাপ একসঙ্গে চলে। এটা আপনার দুর্বলতা নয়।', evidence: ['james-hawkins-2018', 'nhs-money'] },
          { text: 'কাজ নেই, বা ফল আসছে না', cue: { view: 'hero', stage: { stretch: 0.8, thoughts: ['কাজ'] } }, reply: 'ফল একটা পরীক্ষার। আপনার পুরো দাম নয়। একজনকে আজ বলুন।', evidence: ['nhs-low-mood'] },
          { text: 'রাগ হয়, পরে খারাপ লাগে', cue: { view: 'jaw', stage: { stretch: 0.8, glow: ['hot-jaw'] } }, reply: 'মনের কষ্ট পুরুষের বেলায় রাগ বা খিটখিটে মেজাজ হয়েও আসে।', evidence: ['nimh-men'] },
          { text: 'বুকে হঠাৎ জোর চাপ', cue: { view: 'chest', overlay: 'emergency', stage: { stretch: 0.8, glow: ['hot-chest'] } }, reply: 'বুকে নতুন চাপ বা ব্যথাকে শুধু টেনশন ধরবেন না। এখনই ৯৯৯।', evidence: ['nhs-heart-attack', 'bd-999'] },
        ],
      },
    },
    {
      id: 'mn-father', title: 'রাত তিনটা, নতুন বাবা', beat: 'companion', lens: 'outside', setting: 'any',
      state: start('nishi', 'visit', { away: ['near'], stretch: 0.2, poses: { hero: 'awake', near: 'toRight' } }, { physiology: heavy }),
      segments: [
        { text: 'কামালের ছেলের বয়স এক মাস।', ev: [], cue: { ease: 4 } },
        { id: 'mn-father-1b', text: 'রাত তিনটায় ঘরের ভেতর কান্না।', ev: [], cue: { view: 'room', stage: { glow: ['door'] } } },
        { text: 'একটু ধরবে ওকে?', ev: [], ...wife, cue: { view: 'near', stage: { away: [], glow: [] } } },
        { text: 'সকালে আমার কাজ আছে!', ev: [], ...me, cue: { view: 'pair', stage: { poses: { hero: 'brace' }, stretch: 0.4 } } },
        { text: 'নাসরিন শুধু রাগটা দেখলেন।', ev: ['wahid-2021'], cue: { view: 'near', stage: { poses: { hero: 'brace', near: 'tired' }, mood: 0.2 } } },
        { id: 'mn-father-4b', text: 'তারপর কামাল চুপ।', ev: ['wahid-2021'], cue: { ...into('heart', chest, { poses: { hero: 'ground' }, stretch: 0 }), physiology: rising } },
        { text: 'আমি কি ভালো বাবা হতে পারব না?', ev: ['mind-partners'], ...inner, cue: { ...back('face', { poses: { hero: 'tired', near: 'tired' }, stretch: 0.4, thoughts: ['পারছি না'] }), physiology: heavy } },
        { text: 'সন্তান হওয়ার পর বাবারও মন ভেঙে আসতে পারে।', ev: ['mind-partners'], cue: { view: 'body', stage: { thoughts: [], poses: { hero: 'press', near: 'toRight' } } } },
        { id: 'mn-father-6b', text: 'ঘুম কম, খরচ বেশি, দায়িত্ব নতুন।', ev: ['mind-partners'], cue: { view: 'pair', stage: { poses: { hero: 'toLeft', near: 'toRight' }, mood: 0.1 } } },
      ],
    },
    {
      id: 'mn-brain', title: 'সতর্কতা কমতে চায় না', beat: 'clear-thinking', lens: 'inside', setting: 'any',
      state: start('bojha', 'hero', { stretch: 0.9, poses: { hero: 'rooted' } }, { physiology: heavy }),
      segments: [
        { text: 'বিপদ দেখলে শরীর তৈরি হয়।', ev: ['openstax-ans'], cue: { ease: 4 } },
        { id: 'mn-brain-1b', text: 'বুক দ্রুত চলে, পেশি শক্ত হয়।', ev: ['openstax-ans', 'apa-stress'], cue: { ...into('person', { ...braced, adrenals: 'solid' }, { glow: [], stretch: 0 }), physiology: rising, paths: ['sympathetic'] } },
        { text: 'এই সংকেত মস্তিষ্ক থেকে আসে।', ev: ['openstax-ans', 'ninds-brain'], cue: { ...into('network', brain, { stretch: 0 }), cut: 1, highlight: ['amygdala', 'hypothalamus'], paths: ['threat-network'] } },
        { text: 'দেনা বা বেকারত্ব এক দিনে যায় না।', ev: ['apa-stress'], cue: { ...back('face', { stretch: 0.9 }), physiology: heavy } },
        { id: 'mn-brain-3b', text: 'তাই সতর্ক থাকাটাও থেকে যায়।', ev: ['apa-stress'], cue: { ...into('adrenal', { ...person, adrenals: 'solid', kidneys: 'ghost' }, { stretch: 0 }), highlight: ['adrenals'], physiology: heavy } },
        { text: 'দীর্ঘদিনের চাপে মাথা ধরে, ঘুম আর খিদে বদলায়, মেজাজ চড়ে।', ev: ['apa-stress', 'nimh-men'], cue: { ...into('neck', { ...braced, skull: 'ghost', 'shoulder-girdle': 'ghost' }, { stretch: 0 }), highlight: ['neck-shoulder-muscles'], cut: 0 } },
        { text: 'এটা খারাপ মানুষ হওয়া নয়।', ev: ['rcpsych-depression'], cue: { ...back('hero', { stretch: 0.9, poses: { hero: 'footing' } }), physiology: heavy } },
        { id: 'mn-brain-5b', text: 'এটা অনেক দিনের বোঝা।', ev: ['rcpsych-depression'], cue: { view: 'sack', stage: { glow: ['sack'] } } },
      ],
      note: 'ছবিটা সরল করা। রাগ বা মন খারাপ মস্তিষ্কের একটা অংশের কাজ নয়।',
    },
    {
      id: 'mn-belief', title: 'পুরুষ মানুষ কাঁদে না', beat: 'belief', lens: 'outside', setting: 'urban',
      state: start('tong', 'wide', { away: ['beside'], poses: { hero: 'tired', near: 'toRight' } }),
      segments: [
        { text: 'মন খারাপ? পুরুষ মানুষের আবার মন খারাপ কী!', ev: [], ...seller, cue: { view: 'tea' } },
        { text: 'সবাই হাসল। জাহাঙ্গীরও হাসলেন।', ev: [], cue: { view: 'pair', stage: { poses: { hero: 'shrug' } } } },
        { text: 'হাসিটা মুখেই থাকল।', ev: [], cue: { view: 'face', stage: { poses: { hero: 'tired' }, mood: 0.25 } } },
        { text: 'পুরুষকেই কর্তা থাকতে হবে, এই ধারণা আর মন খারাপ একসঙ্গে দেখা গেছে। বাংলাদেশের গবেষণাতেই।', ev: ['james-hawkins-2018'], cue: { view: 'land' } },
        { id: 'mn-belief-4b', text: 'ছোটবেলাতেই শেখানো হয়, ছেলেরা কাঁদে না। বড় হয়ে তাই সাহায্য চাইতেও আটকায়।', ev: ['apa-boys-2019'], cue: { view: 'pair' } },
        { id: 'mn-belief-4c', text: 'আপনার ছেলে কাঁদলে থামতে বলবেন না। পাশে বসুন।', ev: ['apa-boys-2019', 'childmind-boys'], cue: { view: 'wide' } },
        { text: 'কাঁদলে দায়িত্ব কমে না। একা বইলেও ভার কমে না।', ev: [], cue: { view: 'face', stage: { poses: { hero: 'sit' } } } },
      ],
      note: 'গবেষণাটা দুই এলাকার বিবাহিত পুরুষদের নিয়ে, ২০১১ সালের। কোনটা কারণ, কোনটা ফল, তা এতে বোঝা যায় না।',
    },
    {
      id: 'mn-friend', title: 'কেমন আছিস? সত্যি বল', beat: 'companion', lens: 'outside', setting: 'any',
      state: start('bottola', 'pair', { stretch: 1, mood: 0.25, poses: { hero: 'tired', near: 'toRight' } }, { physiology: heavy }),
      segments: [
        { text: 'বটতলা। সেলিম পাশে এসে বসলেন। কিছুক্ষণ কিছু বললেন না।', ev: ['rcpsych-depression'], cue: { ease: 4 } },
        { text: 'কেমন আছিস, এটা ভদ্রতার জন্য জিজ্ঞেস করছি না। বল।', ev: ['nhs-helping-others'], ...friend, cue: { view: 'near' } },
        { text: 'ভালো নেই রে।', ev: [], ...me, cue: { view: 'face', stage: { poses: { hero: 'toLeft' } } } },
        { text: 'তিনটা শব্দ। বস্তাটা মাটিতে নামল।', ev: [], cue: { view: 'wide', physiology: calm, ease: 8, stage: { stretch: 0.2, mood: 0.05, glow: ['sack'] } } },
        { text: 'সমস্যা একই আছে। এখন সেটা দুজনের সামনে।', ev: ['nhs-helping-others'], cue: { view: 'pair', stage: { glow: [] } } },
      ],
      interaction: {
        type: 'say', prompt: 'বন্ধু বলল, "ভালো নেই রে।" আপনি কী বলবেন?',
        options: [
          { text: 'আরে, পুরুষ মানুষ! শক্ত হ।', fits: false, cue: { view: 'pair', stage: { stretch: 1, poses: { hero: 'ground' } } }, reply: 'বস্তা আবার কাঁধে উঠল। সে হয়তো আর বলবে না।', evidence: ['rcpsych-depression'] },
          { text: 'বল। আমি শুনছি।', fits: true, cue: { view: 'pair', stage: { stretch: 0.1, poses: { hero: 'toLeft', near: 'listen' } } }, reply: 'এটুকুই অনেক। উপদেশের আগে শোনা।', evidence: ['rcpsych-depression', 'nhs-helping-others'] },
          { text: 'আমার অবস্থা তোর চেয়েও খারাপ।', fits: false, cue: { view: 'pair', stage: { stretch: 0.8, poses: { hero: 'ground' } } }, reply: 'কথাটা এখন তার থেকে সরে গেল। আগে তার পালা।', evidence: ['rcpsych-depression'] },
          { text: 'বাঁচতে ইচ্ছে করে তো? সোজা করে জিজ্ঞেস করলাম।', fits: true, cue: { view: 'pair', overlay: 'alone', stage: { stretch: 0.1, poses: { hero: 'toLeft' } } }, reply: 'সরাসরি জিজ্ঞেস করলে ঝুঁকি বাড়ে না। "না" বললে একা ছাড়বেন না।', evidence: ['who-suicide'] },
        ],
      },
    },
    {
      id: 'mn-steps', title: 'বস্তাটা খুলি', beat: 'steps', lens: 'inside', setting: 'any',
      state: start('bottola', 'touch', { stretch: 0.1, poses: { hero: 'sit', near: 'toRight' } }, { physiology: calm }),
      segments: [
        { text: 'বস্তা খুললে দেখা যায়, ভেতরে আলাদা আলাদা জিনিস।', ev: [], cue: { ease: 4 } },
        { text: 'দেনাগুলো কাগজে লিখুন। কার কাছে কত, কবে।', ev: ['nhs-money'], cue: { view: 'cloth', stage: { glow: ['khata'] } } },
        { text: 'দিনে একবার হাঁটুন। ঘুমের একটা সময় রাখুন।', ev: ['nhs-money', 'nhs-low-mood'], cue: { view: 'cloth', stage: { glow: ['sandals'] } } },
        { text: 'নেশায় কয়েক ঘণ্টা ভুলে থাকা যায়। পরে মন আরও ভারী হয়।', ev: ['rcpsych-depression'], cue: { view: 'face', stage: { glow: [] } } },
        { text: 'রাগটা ঘরে ঢালবেন না। বলুন, আজ আমার মন ভালো নেই।', ev: ['wahid-2021'], cue: { view: 'pair' } },
      ],
      interaction: {
        type: 'touch', prompt: 'বস্তা থেকে একটা একটা করে নামাই।',
        note: 'এটা শুধু অভ্যাসগুলো দেখানো। দেনা বা কষ্ট মাপা নয়।',
        done: 'বস্তা এখনো আছে। তবে হালকা, আর কাঁধে নেই।',
        cue: { view: 'touch', stage: { poses: { hero: 'toLeft' } } },
        from: { stretch: 0.9, mood: 0.35, pale: 0.4 },
        spots: [
          { mark: 'near', name: 'বন্ধু', reply: 'একজনকে সত্যিটা বলা হলো।', evidence: ['nhs-helping-others', 'nhs-money'], cue: { view: 'touch' } },
          { mark: 'khata', name: 'খাতা', reply: 'দেনা এখন কাগজে, শুধু মাথায় নয়।', evidence: ['nhs-money'], cue: { view: 'touch' } },
          { mark: 'sandals', name: 'স্যান্ডেল', reply: 'সকালে একটু হাঁটা, রাতে সময়ে ঘুম।', evidence: ['nhs-money', 'nhs-low-mood'], cue: { view: 'touch' } },
          { mark: 'cups', name: 'দুই কাপ চা', reply: 'প্রতি শুক্রবার একই বটতলা, একই বন্ধু।', evidence: ['nhs-low-mood'], cue: { view: 'touch' } },
        ],
      },
    },
    {
      id: 'mn-doctor', title: 'কথা বলাও চিকিৎসা', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'sit' } }),
      segments: [
        { text: 'কদিন ধরে এমন?', ev: ['nhs-depression'], ...doctor, cue: { view: 'doctor' } },
        { text: 'দুই মাস।', ev: [], ...me, cue: { view: 'face' } },
        { text: 'দুই সপ্তাহের বেশি মন খারাপ, ঘুম বা কাজ আটকালে ডাক্তার দেখান।', ev: ['nhs-low-mood', 'nhs-depression'], cue: { view: 'talk' } },
        { text: 'এটা দুর্বলতা নয়। কথা বলে চিকিৎসা আছে, দরকার হলে ওষুধও।', ev: ['nhs-depression', 'rcpsych-depression'], ...doctor, cue: { view: 'doctor' } },
        { text: 'চুপ থাকলে কষ্ট আড়ালে থাকে, সাহায্য আসতেও দেরি হয়। তাই দেরি নয়।', ev: ['nhs-depression'], cue: { view: 'pair' } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { overlay: 'alone' } },
        { text: 'মনোরোগ বিশেষজ্ঞ, মনোবিজ্ঞানী, বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন।', ev: ['nhs-depression'], cue: { view: 'door', stage: { glow: ['door'] } } },
      ],
    },
    {
      id: 'mn-close', title: 'মা, মনটা ভালো নেই', beat: 'hope', lens: 'inside', setting: 'urban',
      state: start('mess', 'face', { ...alone, mood: 0.15, poses: { hero: 'call' } }, { physiology: heavy }),
      segments: [
        { text: 'মা, চাকরিটা এবারও হয়নি। মনটা ভালো নেই।', ev: [], ...me, cue: { ease: 4 } },
        { text: 'রিফাত এই প্রথম সত্যিটা বলল।', ev: [], cue: { view: 'desk' } },
        { text: 'বাড়ি আয় বাবা। ভাত রেঁধে রাখি।', ev: [], ...caller, cue: { view: 'face', physiology: calm, ease: 8, stage: { mood: 0 } } },
        { text: 'চাকরি আজও নেই। তবু বুকটা একটু হালকা।', ev: [], cue: { view: 'face', stage: { poses: { hero: 'sit' } } } },
        { text: 'আপনার পাশের চুপ মানুষটাকে আজ একবার জিজ্ঞেস করুন। সত্যি কেমন আছ?', ev: ['nhs-helping-others'], cue: { view: 'wide', stage: { glow: ['lamp'] } } },
      ],
    },
  ],
  casting: { tong: { hero: 'karim', near: 'pahara' }, chamber: { hero: 'karim', near: 'pahara' }, nishi: { hero: 'arif', near: 'tania' } },
  keyTerms: [
    { term: 'বিষণ্নতা', en: 'Depression', meaning: 'সপ্তাহের পর সপ্তাহ মন খারাপ বা কিছুতে আগ্রহ না থাকা। এটা দুর্বলতা নয়।', evidence: ['nhs-depression'] },
    { term: 'খিটখিটে মেজাজ', en: 'Irritability', meaning: 'অল্প কথায় রাগ উঠে আসা। কখনো কখনো এটা বিষণ্নতার লক্ষণ।', evidence: ['nimh-men', 'mayo-male-depression'] },
    { term: 'চাপ', en: 'Stress', meaning: 'কঠিন কিছুর সামনে শরীর আর মনের তৈরি হয়ে ওঠা। অনেক দিন চললে ক্লান্ত করে।', evidence: ['apa-stress'] },
  ],
  checks: [
    { id: 'q1', question: 'পুরুষের মনের কষ্ট বাইরে কেমন দেখাতে পারে?', options: ['শুধু কান্না', 'রাগ, চুপ থাকা, ঘুম কম', 'কখনোই দেখা যায় না'], answer: 1, explain: 'মন খারাপ সব সময় কান্না হয়ে আসে না। রাগ বা চুপ থাকা হয়েও আসে।', scene: 'mn-father', evidence: ['nimh-men'] },
    { id: 'q2', question: 'বন্ধু বলল, ভালো নেই। আগে কী?', options: ['শক্ত হতে বলা', 'নিজের কষ্ট বলা', 'মন দিয়ে শোনা'], answer: 2, explain: 'আগে শোনা। উপদেশ পরে, যদি সে চায়।', scene: 'mn-friend', evidence: ['rcpsych-depression'] },
  ],
  summary: [
    { text: '"কিছু হয়নি" অনেক সময় একটা ভারী বস্তা।', still: 'mn-sack-2' },
    { text: 'রাগের নিচে মন খারাপ থাকতে পারে।', still: 'mn-father-4' },
    { text: 'একজনকে সত্যিটা বলুন।', still: 'mn-friend-4' },
    { text: 'দুই সপ্তাহ পেরোলে ডাক্তার দেখান।', still: 'mn-doctor-1' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'আত্মহত্যার কোনো উপায় বলা বা দেখানো হয়নি। দেনা বা বেকারত্বকে এর একমাত্র কারণ বলা হয়নি।',
    'রাগকে বোঝানো হয়েছে, ঘরে রাগ ঢালাকে ঠিক বলা হয়নি।',
    'বুকে হঠাৎ জোর চাপকে মনের চাপ বলে উড়িয়ে দেওয়া হয়নি, ৯৯৯ বলা আছে।',
    'বস্তা একটা উপমা। কারও কষ্ট এখানে মাপা হয় না।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'চারজন মানুষের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-23', note: 'দেশে যিনি একা থাকেন, তাঁর কথা যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.3.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: mn-belief-4b, mn-belief-4c। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.4.0', date: '2026-12-24', note: 'ছবি পালিশ, নতুন কথা নয়: mn-sack, mn-father, mn-brain এখন বাইরে, ভেতরে, আবার মুখে ফেরে। ছবি তুলে দেখা হয়েছে, বিশেষজ্ঞ দেখেননি।' }],
};
