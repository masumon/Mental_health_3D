// One yard, two doors. A husband has married again. Seen from all sides: Sajeda, the first wife; Kajol, the second; Motin; and Jhuma, ten, who carries words from door to door.
import { rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const own = { voice: 'inner', who: 'hero' }, kajol = { voice: 'inner', who: 'bou' }, motin = { voice: 'inner', who: 'baba' }, girl = { voice: 'inner', who: 'jhuma' };
const maSays = { voice: 'other', who: 'hero' }, bouSays = { voice: 'other', who: 'bou' }, neighbour = { voice: 'other', who: 'para' }, doctor = { voice: 'other', who: 'doctor' };
/** Who is in the yard. Motin and Jhuma are there twice, on the mat and on their feet; a scene shows one of each. */
const EVERYONE = ['hero', 'meye', 'chhele', 'bosha', 'baba', 'bou', 'jhuma', 'para'];
const seen = (...who) => ({ away: EVERYONE.filter((id) => !who.includes(id)), glow: [] });
const three = seen('hero', 'meye', 'chhele'), five = seen('hero', 'meye', 'chhele', 'bosha', 'bou'), alone = seen('hero'), between = seen('baba'), errand = seen('hero', 'jhuma', 'bou'), talk = seen('hero', 'para');

export default {
  schemaVersion: '1.1.0', id: 'two-homes', version: '0.1.0',
  title: 'এক উঠান, দুই দরজা', subtitle: 'স্বামীর দ্বিতীয় বিয়ে, চারজনের চোখে',
  audience: 'যে সংসারে স্বামী আবার বিয়ে করেছেন, সেই সংসারের সবাই। আর আশপাশের মানুষ',
  ages: ['teen', 'adult'],
  sensitive: true,
  contentNote: 'স্বামীর দ্বিতীয় বিয়ের পর পরিবারের সবার কষ্টের কথা আছে। কোনো ঝগড়া বা মারধর দেখানো হয়নি।',
  objectives: ['প্রথম স্ত্রী, দ্বিতীয় স্ত্রী, স্বামী আর সন্তান, চারজনের ভেতরে কী হয়, দেখা', 'সন্তানকে মাঝখান থেকে সরানো', 'কখন ডাক্তার, কখন ১০৯ বা ১৬৬৯৯, জানা'],
  disclaimer: 'এটি বোঝার জন্য তৈরি গল্প। চিকিৎসা বা আইনি পরামর্শের বিকল্প নয়। দ্বিতীয় বিয়ে ঠিক না ভুল, সেই রায় এই গল্প দেয় না।',
  scenes: [
    {
      id: 'tw-onset', title: 'একটা থালা বেশি', beat: 'onset', lens: 'outside', setting: 'rural',
      state: start('duighor', 'wide', { ...three, stretch: 0.2, poses: { hero: 'huddle', meye: 'floorBy', chhele: 'huddle' } }),
      segments: [
        { text: 'সন্ধ্যা। সাজেদা ভাত বাড়ছে।', ev: [] },
        { text: 'বারো বছর ধরে চারটা থালা। হাত নিজেই গুনে ফেলে।', ev: [], cue: { view: 'thala', ease: 5 } },
        { text: 'আজও চারটা। একটা বেশি।', ev: [], cue: { view: 'ekta', ease: 5, stage: { glow: ['baba'] } } },
        { text: 'মতিন আজ ওই ঘরে খাবে।', ev: [], cue: { view: 'juta', ease: 6, stage: { glow: ['juta'] } } },
        { text: 'তিন মাস হলো, উঠানে আরেকটা ঘর। মতিন আবার বিয়ে করেছে।', ev: [], cue: { view: 'wide', ease: 6, stage: { glow: [], stretch: 0.75 } } },
        { text: 'পাড়ার সবাই জানত। সাজেদা জেনেছে সবার শেষে।', ev: [], cue: { view: 'face', ease: 5 } },
      ],
    },
    {
      id: 'tw-body', title: 'বুকের ভেতর কী যেন ভেঙে গেছে', beat: 'body', lens: 'inside', setting: 'rural',
      state: start('duighor', 'body', { ...alone, stretch: 0.8, poses: { hero: 'huddle' } }),
      segments: [
        { text: 'কেউ মারা যায়নি। তবু বুকের ভেতর কী যেন ভেঙে গেছে।', ev: [] },
        { text: 'মস্তিষ্কে বিপদের ঘণ্টা বাজে।', ev: sourcesOf('alarm-brain'), cue: moment('alarm-brain', { ease: 5 }) },
        { text: 'এক ছোট গবেষণায়, সম্পর্ক ভাঙার কষ্টে মস্তিষ্কের এমন কিছু জায়গা জেগেছে, যা শরীরের ব্যথায়ও জাগে।', ev: ['kross-2011'] },
        { text: 'বুক ধড়ফড় করে।', ev: sourcesOf('heart-race'), cue: moment('heart-race') },
        { text: 'গলা দিয়ে ভাত নামে না।', ev: sourcesOf('throat-tight'), cue: moment('throat-tight') },
        { text: 'ঘুম আসে না। কান পড়ে থাকে ওই ঘরের দরজায়।', ev: sourcesOf('wide-awake'), cue: moment('wide-awake') },
        { text: 'এটা শুধু হিংসা নয়। এটা হারানোর কষ্ট।', ev: ['nhs-grief'], cue: leave('face', { ...alone, poses: { hero: 'huddle' } }, { ease: 5 }) },
      ],
      interaction: {
        type: 'recognise', prompt: 'এর কোনটা চেনা লাগে?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'বুক চেপে আসে', cue: { view: 'body', stage: { glow: ['hot-chest'] } }, reply: 'আগে শরীরের কারণ দেখা দরকার। হঠাৎ বুকে চাপ, হাতে বা চোয়ালে ছড়ানো ব্যথা, ঘাম বা শ্বাসকষ্ট হলে এখনই ৯৯৯।', evidence: ['nhs-chest-pain', 'bd-999'] },
          { text: 'গলা দিয়ে খাবার নামে না', cue: { view: 'body', stage: { glow: ['hot-throat'] } }, reply: 'কষ্টে গলায় দলা আটকে আছে মনে হতে পারে। না গেলে বা গিলতে ব্যথা হলে ডাক্তার দেখান।', evidence: ['hey-globus', 'nhs-indigestion'] },
          { text: 'রাতভর জেগে থাকি', cue: { view: 'face', stage: { glow: ['hot-eyes'] } }, reply: 'এমন সময়ে ঘুম ভাঙা স্বাভাবিক। অনেক দিন চললে ডাক্তারকে বলুন। নিজে নিজে ঘুমের ওষুধ নয়।', evidence: ['nhs-insomnia'] },
          { text: 'পেটে মোচড় দেয়', cue: { view: 'body', stage: { glow: ['hot-belly'] } }, reply: 'চাপ পেটেও লাগে। হঠাৎ খুব বেশি ব্যথা হলে বা পেটে সন্তান থাকলে দেরি না করে হাসপাতাল।', evidence: ['apa-stress', 'nhs-stomach-ache'] },
        ],
      },
    },
    {
      id: 'tw-first', title: 'আমার কী কম ছিল?', beat: 'thoughts', lens: 'inside', setting: 'rural',
      state: start('duighor', 'pair', { ...three, stretch: 0.8, poses: { hero: 'huddle', meye: 'floorBy' } }),
      segments: [
        { text: 'আমার কী কম ছিল?', ev: [], ...own, cue: { view: 'face', ease: 4, stage: { thoughts: ['দোষ কি আমার?', 'এখন কোথায় যাব?', 'লোকে কী বলছে?'] } } },
        { text: 'মুখটা ঠিক রাখি। বাচ্চারা দেখছে।', ev: [], ...own, cue: { view: 'pair', ease: 4, stage: { thoughts: [] } } },
        { text: 'রাগ, লজ্জা, ভয়, একা লাগা। এক দিনেই সব আসে।', ev: [], cue: { view: 'body', ease: 5, physiology: rising } },
        { text: 'পাকিস্তানের কয়েকজন স্ত্রী গবেষকদের বলেছেন, তাঁরা কাঁদতেন একা একা।', ev: ['naseer-2021'], cue: { view: 'dag', ease: 6, stage: { ...alone } } },
        { text: 'নানা দেশের গবেষণায়, একাধিক স্ত্রীর সংসারে মেয়েদের মধ্যে বিষণ্নতা বেশি পাওয়া গেছে।', ev: ['bahari-2021'], cue: { view: 'wide', ease: 6 } },
        { text: 'সবার হয় না। তবে কষ্টটা বানানো নয়।', ev: ['bahari-2021'], cue: { view: 'face', ease: 5 } },
      ],
    },
    {
      id: 'tw-second', title: 'একটা থালা কম', beat: 'companion', lens: 'inside', setting: 'rural',
      state: start('duighor', 'wide', { ...five, stretch: 0.7, poses: { hero: 'huddle', meye: 'floorBy', chhele: 'huddle', bosha: 'huddle', bou: 'standing' } }),
      segments: [
        { text: 'আরেক সন্ধ্যা। আজ সবাই এক মাদুরে।', ev: [] },
        { text: 'মানুষ পাঁচজন। থালা চারটা।', ev: [], cue: { view: 'thala', ease: 5 } },
        { text: 'কেউ খেয়াল করেনি। শুধু কাজল করেছে।', ev: [], cue: { view: 'bou', ease: 5 } },
        { text: 'আমাকে বলা হয়েছিল, আগের সংসার আর নেই।', ev: [], ...kajol, cue: { stage: { thoughts: ['আমি কি চোর?', 'কাকে বলব?'] } } },
        { text: 'এসে দেখি, সবাই আছে। শুধু আমার জায়গা নেই।', ev: [], ...kajol, cue: { view: 'notun', ease: 5, stage: { thoughts: [] } } },
        { text: 'সেই গবেষণায় দ্বিতীয় স্ত্রীরাও বলেছেন একা লাগা, ভয় আর খোঁটার কথা।', ev: ['naseer-2021'], cue: { view: 'bou', ease: 5 } },
        { text: 'তার কষ্ট সত্যি হলে সাজেদার কষ্ট মিথ্যা হয় না। দুটোই সত্যি।', ev: [], cue: { view: 'wide', ease: 6 } },
      ],
    },
    {
      id: 'tw-husband', title: 'দুই দরজার মাঝখানে', beat: 'urge', lens: 'inside', setting: 'rural',
      state: start('duighor', 'majhe', { ...between, stretch: 0.8, poses: { baba: 'lost' } }),
      segments: [
        { text: 'মতিন উঠানে দাঁড়িয়ে। দুই দরজায় আলো।', ev: [] },
        { text: 'এই ঘরে গেলে ওই ঘরে কান্না। ওই ঘরে গেলে এই ঘরে চুপ।', ev: [], ...motin, cue: { view: 'baba', ease: 4, stage: { thoughts: ['কোন দরজায় যাব?', 'পালাতে ইচ্ছে করে'] } } },
        { text: 'কাউকে বলতেও পারি না। বললে হাসবে।', ev: [], ...motin },
        { text: 'ঘাড় শক্ত, মাথা ভার, পেট খারাপ। এই চাপও সত্যি।', ev: ['apa-stress'], cue: { view: 'majhe', ease: 5, physiology: rising, stage: { thoughts: [] } } },
        { text: 'তবে সিদ্ধান্তটা ছিল তার। দায়িত্বও তার।', ev: [] },
        { text: 'চুপ করে থাকলে দাগটা বাড়ে। সোজা কথা বলা আর দুই ঘরের খরচ দেওয়া, শুরুটা এখানে।', ev: ['mflo-1961'], cue: { view: 'dag', ease: 6, stage: { stretch: 1 } } },
      ],
    },
    {
      id: 'tw-child', title: 'দাগের ওপর ঝুমা', beat: 'aftermath', lens: 'inside', setting: 'rural',
      state: start('duighor', 'dag', { ...errand, stretch: 0.9, poses: { hero: 'huddleLook', jhuma: 'standing', bou: 'standing' } }),
      segments: [
        { text: 'ওই ঘরে গিয়ে বল, হাঁড়িটা ফেরত দিতে।', ev: [], ...maSays },
        { text: 'তোর মাকে বল, হাঁড়ি আমি নিইনি।', ev: [], ...bouSays, cue: { view: 'bou', ease: 4 } },
        { text: 'দুই ঘরের সব কথা হাঁটে ঝুমার পায়ে। ওর বয়স দশ।', ev: [], cue: { view: 'majhe', ease: 5 } },
        { text: 'আমি কি কিছু করেছিলাম?', ev: [], ...girl, cue: { view: 'jhuma', ease: 4 } },
        { text: 'মা-বাবার সম্পর্ক ভাঙলে অনেক শিশু ভাবে, দোষটা তার।', ev: ['youngminds-separation', 'aacap-divorce'] },
        { text: 'কোনো এক পক্ষ নিতে বললে শিশুর খুব ক্ষতি হতে পারে।', ev: ['aacap-divorce'], cue: { view: 'dag', ease: 5 } },
        { text: 'আর ছোট শান্ত শুধু দেখে, বাবার জুতা আজ অন্য দরজায়।', ev: [], cue: { view: 'chhoto', ease: 6, stage: { ...three, glow: ['chhoto'], poses: { hero: 'huddle', chhele: 'huddle' } } } },
      ],
      interaction: {
        type: 'say', prompt: 'ঝুমা এসে জিজ্ঞেস করল, আমি কি কিছু করেছিলাম? কী বলবেন?',
        cue: { view: 'pair', stage: { ...three, stretch: 0.9, poses: { hero: 'huddleLook', meye: 'floorBy' } } },
        options: [
          { text: 'না। এটা বড়দের ব্যাপার। তোমার কোনো দোষ নেই।', fits: true, cue: { view: 'meye', stage: { stretch: 0.45 } }, reply: 'এই কথাটা একবার নয়, বারবার বলতে হয়।', evidence: ['youngminds-separation'] },
          { text: 'তুই কার দিকে? আমার, না তোর বাবার?', fits: false, cue: { view: 'dag', stage: { ...errand, stretch: 1, poses: { jhuma: 'standing' } } }, reply: 'দাগটা আরও চওড়া হলো। যেদিকেই যাক, ও কাউকে হারায়।', evidence: ['aacap-divorce'] },
          { text: 'আমাদের দুজনকেই তুমি ভালোবাসতে পারো।', fits: true, cue: { view: 'pair', stage: { stretch: 0.3 } }, reply: 'ওর কাঁধ থেকে একটা ভার নামল। কাউকে বেছে নিতে হলো না।', evidence: ['youngminds-separation', 'aacap-divorce'] },
          { text: 'ওই ঘরে কী হয়, দেখে এসে আমাকে বলবি।', fits: false, cue: { view: 'majhe', stage: { ...errand, stretch: 1, poses: { jhuma: 'standing' } } }, reply: 'শিশু তখন আর শিশু থাকে না, খবর বয়ে বেড়ায়। বড়দের কথা বড়রাই বলুক।', evidence: ['youngminds-separation', 'aacap-divorce'] },
        ],
      },
    },
    {
      id: 'tw-belief', title: 'তিনটা কথা, তিনটা আঘাত', beat: 'belief', lens: 'outside', setting: 'rural',
      state: start('duighor', 'para', { ...talk, stretch: 0.8, poses: { hero: 'huddle', para: 'standing' } }),
      segments: [
        { text: 'পুরুষ মানুষ, আরেকটা বিয়ে তো করতেই পারে!', ev: [], ...neighbour },
        { text: 'বউটা নিশ্চয়ই স্বামীকে ধরে রাখতে পারেনি।', ev: [], ...neighbour, cue: { view: 'face', ease: 4 } },
        { text: 'আর নতুনটা? ঘর ভাঙানি!', ev: [], ...neighbour, cue: { view: 'notun', ease: 5, stage: { ...seen('hero', 'para', 'bou'), poses: { bou: 'standing' } } } },
        { text: 'তিনটা কথায় কারও ঘর জোড়া লাগে না। শুধু ব্যথা বাড়ে।', ev: [], cue: { view: 'dag', ease: 5, stage: { stretch: 1 } } },
        { text: 'মুসলিম পারিবারিক আইনে আরেক বিয়ের আগে সালিশি পরিষদের লিখিত অনুমতি লাগে।', ev: ['mflo-1961'], cue: { view: 'wide', ease: 6 } },
        { text: 'অনুমতি ছাড়া করলে পুরো দেনমোহর তখনই পাওনা। আদালতে শাস্তিও হতে পারে।', ev: ['mflo-1961'] },
        { text: 'ঠিকমতো খরচ না দিলে স্ত্রী চেয়ারম্যানের কাছে আবেদন করতে পারেন।', ev: ['mflo-1961'], cue: { view: 'thala', ease: 6 } },
        { text: 'আপনার বেলায় কী হবে? সরকারি আইনি সহায়তা, বিনা খরচে: ১৬৬৯৯।', ev: ['bd-16699'], cue: { view: 'wide', ease: 6 } },
      ],
    },
    {
      id: 'tw-steps', title: 'কার কী দরকার', beat: 'steps', lens: 'outside', setting: 'rural',
      state: start('duighor', 'wide', { ...five, stretch: 0.85, poses: { hero: 'huddle', meye: 'floorBy', chhele: 'huddle', bosha: 'huddle', bou: 'standing' } }),
      segments: [
        { text: 'কে কী খাবে, সবাই জানে। কার কী দরকার, কেউ জিজ্ঞেস করেনি।', ev: [] },
        { text: 'এবার থালা পাঁচটা।', ev: [], cue: { view: 'thala', ease: 5, stage: { glow: ['panch'] } } },
      ],
      interaction: {
        type: 'touch', prompt: 'একটা একটা থালা ছুঁয়ে দিন। কার কী দরকার, শুনুন।',
        note: 'এতে সব ঠিক হয়ে যায় না। তবে কেউ আর না শোনা থাকে না।',
        done: 'দাগটা সরু হলো। পুরো মুছল না। তবু পাঁচজনের কথাই শোনা হলো।',
        cue: { view: 'touch', stage: { ...five, poses: { hero: 'huddleLook', meye: 'floorBy', chhele: 'huddle', bosha: 'huddle', bou: 'standing' } } },
        from: { stretch: 0.85, pale: 0.35 },
        spots: [
          { mark: 'ma', name: 'সাজেদার থালা', reply: 'কেউ মন দিয়ে শুনুক। থাকব না চলে যাব, সেটা ভেবে ঠিক করার সময় চাই।', evidence: ['nhs-helping-others', 'who-lives-2014'], cue: { view: 'touch' } },
          { mark: 'meye', name: 'ঝুমার থালা', reply: 'আমাকে দিয়ে আর কথা পাঠিয়ো না। আমার পড়ার সময়টা আমার থাক।', evidence: ['youngminds-separation', 'aacap-divorce'], cue: { view: 'touch' } },
          { mark: 'chhele', name: 'শান্তর থালা', reply: 'বাবা কবে কোথায় থাকবে, আগে থেকে বলো। রাতের গল্পটা যেন বাদ না যায়।', evidence: ['youngminds-separation'], cue: { view: 'touch' } },
          { mark: 'baba', name: 'মতিনের থালা', reply: 'লুকানো বন্ধ। দুই ঘরের খরচ সময়মতো। আর নিজের চাপের কথা বলার একজন মানুষ।', evidence: ['mflo-1961', 'nhs-low-mood'], cue: { view: 'touch' } },
          { mark: 'bou', name: 'কাজলের থালা', reply: 'একটা থালা, একটা নাম। আমার ওপর রাগ থাকতে পারে, গালি যেন না থাকে।', evidence: ['naseer-2021', 'nhs-loneliness'], cue: { view: 'touch' } },
        ],
      },
    },
    {
      id: 'tw-help', title: 'মন ভার, দেড় মাস', beat: 'help', lens: 'outside', setting: 'any',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'toRight' } }),
      segments: [
        { text: 'দেড় মাস সাজেদার ঘুম নেই। খাওয়াও কমেছে। পাশের বাড়ির দাদি সঙ্গে এসেছেন।', ev: [] },
        { text: 'আগে শরীরটা দেখি। ক্লান্তির অন্য কারণও থাকতে পারে।', ev: ['nhs-low-mood'], ...doctor, cue: { view: 'doctor', ease: 4 } },
        { text: 'তারপর আপনার কথা শুনব। দোষ খুঁজতে নয়।', ev: ['nhs-helping-others'], ...doctor },
        { text: 'দুই সপ্তাহের বেশি প্রায় রোজ মন ভার? ডাক্তার দেখান। এর চিকিৎসা আছে।', ev: ['who-depression', 'nhs-depression'], cue: { view: 'pair', ease: 4 } },
        { text: 'কথাটা সাজেদার জন্য, কাজলের জন্য, মতিনের জন্যও।', ev: ['who-depression'], cue: { view: 'talk', ease: 4 } },
        { text: 'মারধর, ভয় দেখানো, খরচ বন্ধ করা নির্যাতন। ফোন ১০৯।', ev: ['bd-dv-act-2010', 'nhs-abuse', 'bd-109'] },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'pair', overlay: 'alone' } },
        { text: 'এখনই বিপদ হলে ফোন ৯৯৯।', ev: ['bd-999'], cue: { view: 'door', overlay: 'emergency' } },
      ],
    },
    {
      id: 'tw-close', title: 'দাগটা সরু হয়েছে', beat: 'hope', lens: 'outside', setting: 'rural',
      state: start('duighor', 'wide', { ...three, stretch: 0.3, poses: { hero: 'huddleLook', meye: 'floorBy', chhele: 'huddle' } }),
      segments: [
        { text: 'কেউ এক উঠানেই থাকেন। কেউ আলাদা হয়ে যান।', ev: [] },
        { text: 'সাজেদা এখনো ঠিক করেনি। তবে এখন সে ঘুমায়। বোনের সঙ্গে কথা বলে।', ev: [], cue: { view: 'face', ease: 5 } },
        { text: 'মতিনের কথা মতিন নিজেই বলে, দরজায় দাঁড়িয়ে।', ev: [], cue: { view: 'majhe', ease: 5, stage: { ...seen('hero', 'baba'), poses: { baba: 'standing' } } } },
        { text: 'কাজল আর সাজেদা বন্ধু হয়নি। তবে আজ কেউ কাউকে খোঁটা দেয়নি।', ev: [], cue: { view: 'wide', ease: 5, stage: { ...seen('hero', 'meye', 'chhele', 'bou'), glow: ['panch'], poses: { bou: 'standing' } } } },
        { text: 'দাগটা এখনো আছে। ঝুমাকে আর তার ওপর দাঁড়াতে হয় না।', ev: [], cue: { view: 'pair', ease: 5, stage: { ...three, stretch: 0.15 } } },
        { text: 'এমন একটা উঠান চেনেন? রায় দেওয়ার আগে একবার শুনুন, কার কেমন লাগে।', ev: ['nhs-helping-others'], cue: { view: 'thala', ease: 6 } },
      ],
    },
  ],
  casting: { chamber: { hero: 'sajeda', near: 'dadi' } },
  keyTerms: [
    { term: 'সালিশি পরিষদ', en: 'Arbitration Council', meaning: 'চেয়ারম্যান আর দুই পক্ষের একজন করে মানুষ। মুসলিম পারিবারিক আইনে আরেক বিয়ের লিখিত অনুমতি এখান থেকে নিতে হয়।', evidence: ['mflo-1961'] },
    { term: 'বিষণ্নতা', en: 'Depression', meaning: 'প্রায় রোজ, দিনের বেশির ভাগ সময়, অন্তত দুই সপ্তাহ মন ভার বা কিছুই ভালো না লাগা। এর চিকিৎসা আছে।', evidence: ['who-depression'] },
  ],
  checks: [
    { id: 'q1', question: 'দুই ঘরের মাঝে রাগ চলছে। দশ বছরের মেয়েটার জন্য কোনটা ভালো?', options: ['ওকে দিয়ে কথা পাঠানো', 'বলা যে দোষটা ওর নয়, কাউকে বেছেও নিতে হবে না', 'কার দিকে আছে, জেনে নেওয়া'], answer: 1, explain: 'অনেক শিশু ভাবে, দোষটা তার। মাঝখানে টানলে বা পক্ষ নিতে বললে ক্ষতি বাড়ে।', scene: 'tw-child', evidence: ['youngminds-separation', 'aacap-divorce'] },
    { id: 'q2', question: 'পাশের বাড়ির মানুষটা আবার বিয়ে করেছে। আপনি কী করতে পারেন?', options: ['কার দোষ, সেটা সবাইকে বলা', 'যে একা বসে আছে, তার কথা মন দিয়ে শোনা', 'কিছু হয়নি এমন ভান করা'], answer: 1, explain: 'রায় দিলে কষ্ট কমে না। মন দিয়ে শোনা কাজে দেয়। নির্যাতন হলে ১০৯, আইনের কথা জানতে ১৬৬৯৯।', scene: 'tw-belief', evidence: ['nhs-helping-others', 'bd-109', 'bd-16699'] },
  ],
  summary: [
    { text: 'একজনের কষ্ট সত্যি হলে অন্যজনেরটা মিথ্যা হয় না।', still: 'tw-second-7' },
    { text: 'সন্তানকে দিয়ে কথা পাঠাবেন না। পক্ষ নিতে বলবেন না।', still: 'tw-child-6' },
    { text: 'দুই সপ্তাহের বেশি মন ভার থাকলে ডাক্তার।', still: 'tw-help-4' },
    { text: 'আইনের কথা ১৬৬৯৯। নির্যাতন হলে ১০৯।', still: 'tw-belief-8' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'কাউকে খলনায়ক বা দোষী দেখানো হয়নি। মতিনের চাপ দেখানো হয়েছে, দায়িত্বও। ধর্মের কোনো ব্যাখ্যা দেওয়া হয়নি।',
    'বিষণ্নতার গবেষণাগুলো নানা দেশের, বাংলাদেশের একটাও নেই, আর এক সময়ের জরিপ। কারণ প্রমাণ করে না, তাই কোনো সংখ্যা বলা হয়নি।',
    'পাকিস্তানের সাক্ষাৎকার মাত্র ১১ জনের। স্বামীদের কথা তাতে প্রায় নেই, তাই মতিনের ভেতরের কথা শুধু গল্প।',
    'শিশুদের কথাগুলো মা-বাবার আলাদা হওয়া নিয়ে লেখা নির্দেশিকা থেকে নেওয়া, দ্বিতীয় বিয়ে নিয়ে নয়।',
    'আইনের চারটা লাইন ১৯৬১ সালের মুসলিম পারিবারিক আইন অধ্যাদেশ থেকে, শুধু মুসলিম বিয়ের জন্য। প্রকাশের আগে একজন আইনজীবীকে মেলাতে হবে। REVIEW REQUIRED।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'সাজেদা, কাজল, মতিন ও ঝুমার গল্পের প্রথম খসড়া। ভাষা, আইন ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }],
};
