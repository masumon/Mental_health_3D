// One night, two children far from home: Parul, twelve, on a kitchen floor in a flat; Yusuf, nine, in a row of hostel beds. Each has a quilt made of a mother's saree.
import { rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const child = { age: 'child' };
const own = { voice: 'inner', who: 'hero' }, boy = { voice: 'other', who: 'boy' }, friend = { voice: 'companion', who: 'boy' }, doctor = { voice: 'other', who: 'doctor' };
const hujur = { voice: 'companion', who: 'near' }, aunt = { voice: 'other', who: 'door' }, auntNear = { voice: 'companion', who: 'near' };
/** Who is seen. The child is in each room twice, sitting up and lying down. `under`: only the quilt, and somebody is beneath it. */
const flat = {
  sits: { away: ['bed', 'near', 'door'], glow: [] }, lies: { away: ['hero', 'near', 'door'], glow: [] }, under: { away: ['hero', 'bed', 'near', 'door'], glow: ['over'] },
  door: { away: ['bed', 'near'], glow: [] }, near: { away: ['bed', 'door'], glow: [] }, quilt: { away: ['hero', 'bed', 'door'], glow: [] }, gone: { away: ['hero', 'bed', 'near', 'door'], glow: ['gone'] },
};
const hostel = {
  sits: { away: ['bed', 'near', 'door', 'boy'], glow: [] }, lies: { away: ['hero', 'near', 'door', 'boy'], glow: [] }, under: { away: ['hero', 'bed', 'near', 'door', 'boy'], glow: ['over'] },
  boy: { away: ['bed', 'near', 'door'], glow: [] }, night: { away: ['hero', 'near', 'door'], glow: [] }, door: { away: ['bed', 'near', 'boy'], glow: [] }, near: { away: ['bed', 'door', 'boy'], glow: [] },
};

export default {
  schemaVersion: '1.1.0', id: 'child-away', version: '0.1.0',
  title: 'দুইটা কাঁথা, এক চাঁদ', subtitle: 'বাড়ি থেকে দূরে, পারুল আর ইউসুফের রাত',
  audience: 'যাঁদের কাছে অন্যের সন্তান থাকে: বাসায়, হোস্টেলে, মাদ্রাসায়। আর দূরে থাকা শিশুর মা-বাবা',
  ages: ['teen', 'adult'],
  sensitive: true,
  contentNote: 'বাড়ি থেকে দূরে থাকা দুই শিশুর একা কান্না আছে। কোনো মারধর দেখানো হয়নি। নির্যাতনের কথা কয়েক লাইনে বলা আছে, আর কোথায় সাহায্য মেলে তা আছে।',
  objectives: ['বাড়ির জন্য মন পুড়লে শিশুর শরীরে কী হয়, দেখা', 'চুপ থাকা শিশুর ভেতরের কথা টের পাওয়া', 'কোন ছোট কাজে রাতটা সহজ হয়, আর কখন ১০৯৮ বা ডাক্তার, জানা'],
  disclaimer: 'এটি বোঝার জন্য তৈরি গল্প। চিকিৎসার বিকল্প নয়। শিশুকে কাজে রাখা ঠিক, এমন কথা এই গল্প বলে না।',
  scenes: [
    {
      id: 'cw-onset', title: 'দুই ঘর, এক রাত', beat: 'onset', lens: 'outside', setting: 'any',
      state: start('meje', 'wide', { ...flat.sits, stretch: 0.6, poses: { hero: 'huddle' } }),
      segments: [
        { text: 'রাত এগারোটা। এতক্ষণে পারুলের ছুটি।', ev: [] },
        { text: 'রান্নাঘরের এই কোণটাই তার ঘর। বয়স বারো।', ev: [], cue: { view: 'bundle', ease: 5 } },
        { text: 'মায়ের পুরোনো শাড়ি দিয়ে সেলাই করা কাঁথা।', ev: [], cue: { view: 'over', ease: 5, stage: { ...flat.lies } } },
        { text: 'অনেক দূরে, একই চাঁদের নিচে আরেকটা ঘর।', ev: [], cue: { view: 'moon', ease: 6, stage: { place: 'hostel', ...hostel.lies } } },
        { text: 'মাদ্রাসার হোস্টেল। সারি সারি বিছানা।', ev: [], cue: { view: 'row', ease: 6 } },
        { text: 'ইউসুফের বয়স নয়। এখানে এসেছে তিন সপ্তাহ হলো।', ev: [], cue: { view: 'pillow', ease: 5 } },
        { text: 'দুজনেই দিনে হাসে। কাঁদে শুধু কাঁথার নিচে।', ev: [], cue: { view: 'over', ease: 5, stage: { ...hostel.under, stretch: 0.9 } } },
      ],
    },
    {
      id: 'cw-body', title: 'গলায় একটা দলা', beat: 'body', lens: 'inside', setting: 'any',
      state: start('hostel', 'body', { ...hostel.sits, stretch: 0.8, poses: { hero: 'huddle' } }),
      segments: [
        { text: 'বাতি নিভলেই বাড়ির কথা মনে পড়ে।', ev: [] },
        { text: 'চেনা গলা নেই, চেনা গন্ধ নেই। মস্তিষ্ক সাবধান হয়ে যায়।', ev: [...sourcesOf('alarm-brain'), 'aboutkidshealth-homesick'], cue: moment('alarm-brain', { ...child, ease: 5 }) },
        { text: 'গলায় যেন একটা দলা আটকে থাকে।', ev: sourcesOf('throat-tight'), cue: moment('throat-tight', child) },
        { text: 'পেট মোচড়ায়। খেতে ইচ্ছে করে না।', ev: [...sourcesOf('belly-knot'), 'aboutkidshealth-homesick'], cue: moment('belly-knot', child) },
        { text: 'ঘুম আসে না। শরীর যেন পাহারা দেয়।', ev: [...sourcesOf('wide-awake'), 'aboutkidshealth-homesick'], cue: moment('wide-awake', child) },
        { text: 'একে বলে বাড়ির জন্য মন পোড়া। সব বয়সেই হয়। এটা দুর্বলতা নয়।', ev: ['aboutkidshealth-homesick'], cue: leave('face', { ...hostel.sits, poses: { hero: 'huddle' } }, { ...child, ease: 5 }) },
      ],
      interaction: {
        type: 'recognise', prompt: 'এর কোনটা চেনা লাগে?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'গলায় দলা আটকে থাকে', cue: { view: 'body', stage: { glow: ['hot-throat'] } }, reply: 'কান্না চাপলে গলা এমন লাগতে পারে। পানিতে ছোট চুমুক দিন। না গেলে বা নতুন কিছু হলে ডাক্তার দেখান।', evidence: ['hey-globus'] },
          { text: 'রোজ পেট ব্যথা করে', cue: { view: 'body', stage: { glow: ['hot-belly'] } }, reply: 'মনের কষ্ট পেটেও লাগে। তবু আগে ডাক্তার দেখুক। হঠাৎ খুব ব্যথা হলে দেরি না করে হাসপাতাল।', evidence: ['rch-anxiety', 'nhs-stomach-ache'] },
          { text: 'রাতে ঘুম আসে না', cue: { view: 'face', stage: { glow: ['hot-eyes'] } }, reply: 'নতুন জায়গায় অনেকের হয়। বড় কাউকে বলা যায়। অনেক দিন চললে ডাক্তার দেখাতে হবে।', evidence: ['aboutkidshealth-homesick', 'nhs-child-anxiety'] },
          { text: 'বিছানা ভিজে যায়', cue: { view: 'over', stage: { ...hostel.under } }, reply: 'মন চাপে থাকলে এমন হতে পারে। ইচ্ছে করে কেউ করে না। লজ্জা না দিয়ে ডাক্তারকে বলুন।', evidence: ['nhs-child-anxiety', 'nhs-ptsd-children'] },
        ],
      },
    },
    {
      id: 'cw-thoughts', title: 'কাঁথায় মায়ের গন্ধ', beat: 'thoughts', lens: 'inside', setting: 'urban',
      state: start('meje', 'pillow', { ...flat.lies, stretch: 0.6 }),
      segments: [
        { text: 'কাঁথাটায় এখনো একটু মায়ের গন্ধ।', ev: [] },
        { text: 'আর কয় দিন পর ঈদ? আমি আঙুলে গুনি।', ev: [], ...own, cue: { view: 'face', ease: 4, stage: { ...flat.sits, thoughts: ['মা এখন কী করে?', 'ঈদ কত দূর?'] } } },
        { text: 'পারুল! এক গ্লাস পানি দিয়ে যা তো।', ev: [], ...aunt, cue: { view: 'door', ease: 4, stage: { ...flat.door, thoughts: [] } } },
        { text: 'চোখ লেগেছিল মাত্র। আবার উঠতে হয়।', ev: [], cue: { view: 'both', ease: 4, physiology: rising, stage: { poses: { hero: 'huddleLook' } } } },
        { text: 'দিনরাত ডাক পড়লে ঘুম হয় না। শরীর আর মন, দুটোই ক্লান্ত হয়।', ev: ['thi-2021'], cue: { view: 'body', ease: 5, stage: { ...flat.sits, poses: { hero: 'huddle' } } } },
        { text: 'অন্যের বাসায় কাজ করা শিশুরা সবচেয়ে বেশি পায় বকা আর অপমান। অনেক গবেষণা তা-ই বলে।', ev: ['thi-2021'], cue: { view: 'over', ease: 5, stage: { ...flat.under, stretch: 0.9 } } },
        { text: 'তবু মাকে ফোনে সে বলে, ভালো আছি।', ev: [], cue: { view: 'moon', ease: 6 } },
      ],
    },
    {
      id: 'cw-brain', title: 'চেনা কিছুর ছোঁয়া', beat: 'clear-thinking', lens: 'inside', setting: 'any',
      state: start('hostel', 'over', { ...hostel.under, stretch: 0.8, poses: { hero: 'huddle' } }),
      segments: [
        { text: 'ইউসুফ কাঁথাটা আরও কাছে টানে।', ev: [] },
        { text: 'পছন্দের চেনা কিছু কাছে থাকলে মন একটু আশ্রয় পায়।', ev: ['aboutkidshealth-homesick', ...sourcesOf('leaning-close')], cue: moment('leaning-close', { ...child, ease: 5, stage: { ...hostel.sits } }) },
        { text: 'আস্তে শ্বাস ছাড়লে হৃৎপিণ্ডও ধীরে চলে।', ev: sourcesOf('vagus-heart'), cue: moment('vagus-heart', child) },
        { text: 'শরীরের পাহারা তখন একটু ঢিলে হয়।', ev: sourcesOf('settled'), cue: moment('settled', child) },
        { text: 'কাঁদা দোষ নয়। শুধু একা একা কাঁদতে যেন না হয়।', ev: ['aboutkidshealth-homesick'], cue: leave('over', { ...hostel.under, stretch: 0.7 }, { ...child, ease: 5 }) },
      ],
      interaction: {
        type: 'settle', prompt: 'ইউসুফের সঙ্গে আস্তে শ্বাস ছাড়ুন। কাঁথাটা শান্ত হোক।',
        done: 'কাঁথাটা আর কাঁপছে না। রংটাও একটু ফিরেছে।',
        note: 'জোর করে শ্বাস নিতে হবে না। মাথা ঘুরলে থামুন।',
        rates: [104, 96, 88, 80, 74],
        cue: { view: 'over', stage: { ...hostel.under, stretch: 0.08 } },
      },
    },
    {
      id: 'cw-outside', title: 'এত ভালো খায়, তবু মুখ ভার', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('meje', 'both', { ...flat.door, stretch: 0.7, poses: { hero: 'huddle', door: 'standing' } }),
      segments: [
        { text: 'ভালো খায়, ভালো পরে। তবু মুখটা সারাক্ষণ ভার!', ev: [], ...aunt, cue: { view: 'door', ease: 4 } },
        { text: 'ভুল হলে বকা খাব। তাই চুপ থাকি।', ev: [], ...own, cue: { view: 'face', ease: 4, physiology: rising } },
        { text: 'চুপ হয়ে যাওয়া, সরে থাকা, হঠাৎ কান্না। বাড়ির জন্য মন পুড়লে এমন হয়।', ev: ['aboutkidshealth-homesick'], cue: { view: 'body', ease: 4 } },
        { text: 'পরের রাতে খালাম্মা কাঁথাটা তুলতে গেলেন। এক কোণ ভেজা।', ev: [], cue: { view: 'touch', ease: 5, stage: { ...flat.quilt } } },
        { text: 'ফ্রিজের গায়ে তাঁর নিজের মেয়ের রুটিন।', ev: [], cue: { view: 'plan', ease: 5 } },
        { text: 'রিমির বয়স বারো। ওরও তো বারো।', ev: [], ...auntNear, cue: { view: 'near', ease: 5 } },
        { text: 'মায়ের কথা মনে পড়ে, না রে?', ev: ['nhs-helping-others'], ...auntNear, cue: { view: 'pair', ease: 4, stage: { ...flat.near, stretch: 0.45, poses: { hero: 'huddleLook', near: 'floorBy' } } } },
      ],
      interaction: {
        type: 'say', prompt: 'আপনার কাছে এমন একটা শিশু থাকে। রাতে কী বলবেন?',
        cue: { view: 'pair', stage: { ...flat.near, poses: { hero: 'huddle', near: 'floorBy' } } },
        options: [
          { text: 'চলো, মাকে একটা ফোন করি।', fits: true, cue: { view: 'pair', stage: { stretch: 0.15, poses: { hero: 'huddleLook' } } }, reply: 'চেনা গলাটা শুনে কাঁধ নামল। বাড়ির সঙ্গে কথা বলা এ কষ্টে কাজে দেয়।', evidence: ['aboutkidshealth-homesick'] },
          { text: 'এত কিছু দিই, আবার কান্না কিসের?', fits: false, cue: { view: 'body', stage: { stretch: 0.8, poses: { hero: 'huddle' } } }, reply: 'খাবার আর কাপড় মায়ের জায়গা নেয় না। ও কান্না লুকাতে শিখল, কষ্ট কমল না।', evidence: ['rch-anxiety', 'aboutkidshealth-homesick'] },
          { text: 'রাতে আর ডাকব না। ঘুমাও।', fits: true, cue: { view: 'over', stage: { ...flat.lies, stretch: 0.2 } }, reply: 'টানা ঘুম ওর শরীরের পাওনা।', evidence: ['thi-2021'] },
          { text: 'কাঁদলে কিন্তু আর রাখব না!', fits: false, cue: { view: 'over', stage: { ...flat.under, stretch: 0.9 } }, reply: 'ভয় দেখালে শিশু চুপ হয়ে যেতে পারে। তখন সত্যি বিপদ হলেও না-ও বলতে পারে।', evidence: ['rch-anxiety', 'nspcc-emotional'] },
        ],
      },
    },
    {
      id: 'cw-belief', title: 'মায়ের খোকা!', beat: 'belief', lens: 'outside', setting: 'any',
      state: start('hostel', 'boy', { ...hostel.boy, stretch: 0.7, poses: { hero: 'huddle', boy: 'floorBy' } }),
      segments: [
        { text: 'মায়ের খোকা! আবার কাঁদে!', ev: [], ...boy },
        { text: 'ইউসুফ বলে, চোখে পোকা পড়েছে।', ev: [], cue: { view: 'face', ease: 4 } },
        { text: 'কাঁদলে সবাই দুর্বল ভাববে।', ev: [], ...own },
        { text: 'হুজুর রোজ রাতে সারিটা একবার ঘুরে দেখেন। আজ থামলেন।', ev: [], cue: { view: 'both', ease: 5, stage: { ...hostel.door, poses: { hero: 'huddleLook', door: 'standing' } } } },
        { text: 'আমিও নয় বছরে বাড়ি ছেড়েছিলাম। আমিও কাঁদতাম।', ev: [], ...hujur, cue: { view: 'pair', ease: 5, stage: { ...hostel.near, stretch: 0.45, poses: { hero: 'huddleLook', near: 'floorBy' } } } },
        { text: 'ঠাট্টায় কষ্ট বাড়ে। পাশে বসে শুনলে একটু হালকা হয়।', ev: ['aboutkidshealth-homesick', 'nhs-helping-others'], cue: { view: 'near', ease: 5 } },
        { text: 'ঢাকার এক গবেষণায়, যে মাদ্রাসাছাত্ররা নিরাপদ বোধ করত, তারা ভালোও থাকত বেশি।', ev: ['madrasa-qol-2024'], cue: { view: 'row', ease: 6 } },
      ],
    },
    {
      id: 'cw-things', title: 'রাতের পাঁচটা জিনিস', beat: 'steps', lens: 'outside', setting: 'any',
      state: start('hostel', 'pair', { ...hostel.near, stretch: 0.85, poses: { hero: 'huddleLook', near: 'floorBy' } }),
      segments: [
        { text: 'কী কাছে থাকলে রাতটা একটু সহজ হয়, বল তো?', ev: ['nhs-helping-others'], ...hujur },
        { text: 'জিনিসগুলো ছিলই। শুধু রংটা ছিল না।', ev: [], cue: { view: 'touch', ease: 5 } },
      ],
      interaction: {
        type: 'touch', prompt: 'ইউসুফের জিনিসগুলো ছুঁয়ে দিন। কোণটা একটু আপন হোক।',
        note: 'মন পোড়া এক রাতে যায় না। ছোট ছোট চেনা জিনিস রাতটা সহজ করে।',
        done: 'রং ফিরেছে। বাড়ি দূরে, তবু পুরোটা দূরে নয়।',
        cue: { view: 'touch', stage: { ...hostel.near, poses: { hero: 'huddleLook', near: 'floorBy' } } },
        from: { stretch: 0.85, pale: 0.35 },
        spots: [
          { mark: 'lamp', name: 'ছোট বাতি', reply: 'অন্ধকারের ভয় অনেক শিশুর হয়। একটু আলো রাখা যায়।', evidence: ['nhs-child-anxiety'], cue: { view: 'touch' } },
          { mark: 'chobi', name: 'বাড়ির ছবি', reply: 'যা মুখে আসে না, তা আঁকা যায়।', evidence: ['nhs-child-anxiety'], cue: { view: 'touch' } },
          { mark: 'chithi', name: 'মায়ের চিঠি', reply: 'চিঠি যতবার ইচ্ছে পড়া যায়।', evidence: ['aboutkidshealth-homesick'], cue: { view: 'touch' } },
          { mark: 'kantha', name: 'মায়ের কাঁথা', reply: 'চেনা কাঁথা সঙ্গে থাকলে স্বস্তি লাগে। এটা বয়সের লজ্জা নয়।', evidence: ['aboutkidshealth-homesick'], cue: { view: 'touch' } },
          { mark: 'phone', name: 'হুজুরের ফোন', reply: 'প্রতি শুক্রবার বিকেলে মায়ের সঙ্গে কথা। দিনটা ঠিক করা থাকে।', evidence: ['aboutkidshealth-homesick', 'nhs-child-anxiety'], cue: { view: 'touch' } },
        ],
      },
    },
    {
      id: 'cw-help', title: 'পেটের ব্যথা, মনের ব্যথা', beat: 'help', lens: 'outside', setting: 'any',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'toRight' } }),
      segments: [
        { text: 'দুই সপ্তাহ ইউসুফ ঠিকমতো খায় না। পেটও ব্যথা করে।', ev: [] },
        { text: 'আগে পেটটা দেখি। শরীরের অসুখও হতে পারে।', ev: ['nhs-stomach-ache'], ...doctor, cue: { view: 'doctor', ease: 4 } },
        { text: 'তারপর মনের কথা শুনব। এ বয়সে মনের কষ্ট পেটেও লাগে।', ev: ['rch-anxiety', 'nhs-child-anxiety'], ...doctor },
        { text: 'রাতে কেমন লাগে? আস্তে বলো, তাড়া নেই।', ev: ['nhs-helping-others'], ...doctor, cue: { view: 'pair', ease: 4 } },
        { text: 'খাওয়া, ঘুম, পড়া বা খেলা দিন দিন আটকে গেলে ডাক্তার দেখাতে হবে।', ev: ['nhs-child-anxiety', 'rch-anxiety'], cue: { view: 'talk', ease: 4 } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'pair', overlay: 'alone' } },
        { text: 'হঠাৎ খুব বেশি পেটব্যথা হলে দেরি নয়। ফোন ৯৯৯।', ev: ['nhs-stomach-ache', 'bd-999'], cue: { view: 'door', overlay: 'emergency' } },
      ],
    },
    {
      id: 'cw-safe', title: 'যখন শুধু মন পোড়া নয়', beat: 'prepare', lens: 'outside', setting: 'any',
      state: start('meje', 'moon', { ...flat.under, stretch: 0.9 }),
      segments: [
        { text: 'সব কান্না মন পোড়ার কান্না নয়।', ev: [] },
        { text: 'কেউ মারে? ভয় দেখায়? এমন করে ছোঁয়, যা খারাপ লাগে?', ev: ['bd-1098'], cue: { view: 'over', ease: 6 } },
        { text: 'আটকে রাখে? খেতে বা বাড়িতে ফোন করতে দেয় না?', ev: ['thi-2021', 'nhs-abuse'], cue: { view: 'moon', ease: 6 } },
        { text: 'দোষ তোমার নয়। যাকে বিশ্বাস করো, তাকে বলো। একজন না শুনলে আরেকজনকে।', ev: ['childline-bullying', 'childline-bullying-help'], cue: { view: 'over', ease: 6, stage: { stretch: 0.6 } } },
        { text: 'ফোন ১০৯৮। শিশুদের জন্য, দিনরাত, বিনা খরচে।', ev: ['bd-1098'] },
        { text: 'শিশু কিছু বললে আগে বিশ্বাস করুন। পাশের বাসার মানুষও জানাতে পারেন।', ev: ['nhs-helping-others', 'bd-1098'], cue: { view: 'moon', ease: 6 } },
        { text: 'এখনই বিপদ হলে ফোন ৯৯৯।', ev: ['bd-999'], cue: { overlay: 'emergency' } },
      ],
    },
    {
      id: 'cw-close', title: 'রান্নাঘরের কোণটা খালি', beat: 'hope', lens: 'outside', setting: 'any',
      state: start('hostel', 'over', { ...hostel.lies, stretch: 0.2 }),
      segments: [
        { text: 'ইউসুফের কাঁথাটা আজ কাঁপছে না।', ev: [] },
        { text: 'মন এখনো পোড়ে। তবে শুক্রবার এলে মায়ের গলা শোনা যায়।', ev: ['aboutkidshealth-homesick'], cue: { view: 'pillow', ease: 5, stage: { stretch: 0.1 } } },
        { text: 'শোন, আমারও প্রথম মাসে এমন হতো।', ev: [], ...friend, cue: { view: 'boy', ease: 5, stage: { ...hostel.night, poses: { boy: 'floorBy' } } } },
        { text: 'আর রান্নাঘরের এই কোণটা আজ খালি।', ev: [], cue: { view: 'wide', ease: 6, stage: { place: 'meje', ...flat.gone, stretch: 0 } } },
        { text: 'পারুল বাড়ি গেছে। নিজের স্কুলে, নিজের বয়সীদের কাছে।', ev: [], cue: { view: 'moon', ease: 6 } },
        { text: 'নিজের পানিটা এখন আমি নিজেই নিই।', ev: [], ...aunt, cue: { view: 'door', ease: 5, stage: { away: ['hero', 'bed', 'near'], glow: ['gone'], poses: { door: 'standing' } } } },
        { text: 'আপনার কাছে কোনো শিশু আছে, যার মা দূরে? আজ জিজ্ঞেস করুন, রাতে ঘুম হয়?', ev: ['nhs-helping-others'], cue: { view: 'moon', ease: 6 } },
      ],
    },
  ],
  casting: { chamber: { hero: 'yusuf', near: 'hujur' } },
  keyTerms: [
    { term: 'বাড়ির জন্য মন পোড়া', en: 'Homesickness', meaning: 'চেনা মানুষ আর চেনা জায়গা থেকে দূরে থাকার কষ্ট। সব বয়সে হয়। কান্না, পেটব্যথা, মাথাব্যথা, ঘুম না আসা থাকতে পারে।', evidence: ['aboutkidshealth-homesick'] },
    { term: 'শিশু সহায়তা ১০৯৮', en: 'Child Helpline 1098', meaning: 'নির্যাতন বা শোষণের শিকার শিশুর জন্য সরকারি ফোন নম্বর। দিনরাত খোলা, খরচ নেই।', evidence: ['bd-1098'] },
  ],
  checks: [
    { id: 'q1', question: 'হোস্টেলে নতুন ছেলেটা রাতে কাঁদে। কোনটা কাজে দেয়?', options: ['মায়ের খোকা বলে হাসা', 'পাশে বসা, চেনা জিনিস কাছে দেওয়া, বাড়িতে ফোনের সুযোগ', 'কান্না না থামা পর্যন্ত একা রাখা'], answer: 1, explain: 'বাড়ির জন্য মন পোড়া সব বয়সেই হয়। ঠাট্টায় কষ্ট বাড়ে। চেনা জিনিস, বাড়ির খবর আর বিশ্বাসের একজন মানুষ কাজে দেয়।', scene: 'cw-belief', evidence: ['aboutkidshealth-homesick'] },
    { id: 'q2', question: 'পাশের বাসার কাজের মেয়েটাকে আটকে রাখা হয়, বাড়িতে ফোন করতে দেয় না। কী করবেন?', options: ['অন্যের ঘরের ব্যাপার, চুপ থাকব', '১০৯৮-এ ফোন করব। এখনই বিপদ হলে ৯৯৯', 'মেয়েটাকে বলব সহ্য করতে'], answer: 1, explain: '১০৯৮ শিশুদের জন্য, দিনরাত খোলা, খরচ নেই। এখনই বিপদ হলে ৯৯৯।', scene: 'cw-safe', evidence: ['bd-1098', 'bd-999'] },
  ],
  summary: [
    { text: 'বাড়ির জন্য মন পোড়া দুর্বলতা নয়।', still: 'cw-body-6' },
    { text: 'চুপ থাকা শিশুকে জিজ্ঞেস করুন, রাতে ঘুম হয়?', still: 'cw-outside-7' },
    { text: 'চেনা জিনিস, বাড়ির ফোন, পাশে একজন।', still: 'cw-things-2' },
    { text: 'মারধর বা আটকে রাখা হলে ফোন ১০৯৮।', still: 'cw-safe-5' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'কোনো মারধর বা নির্যাতন দেখানো হয়নি, শুধু প্রশ্নে বলা আছে। কান্নার মুখ কাছ থেকে দেখানো হয় না, শুধু কাঁথা কাঁপে।',
    'মাদ্রাসা বা হোস্টেলকে দোষ দেওয়া হয়নি। যিনি রাতে সারি ঘুরে দেখেন, সেই শিক্ষকই গল্পের ভালো উদাহরণ।',
    'শিশুকে বাসার কাজে রাখা গল্প সমর্থন করে না। শেষে পারুল বাড়ি ও স্কুলে ফেরে। আইনের কথা বলা হয়নি, একজন আইনজীবী মেলালে যোগ হবে।',
    'বাসায় কাজ করা শিশুদের গবেষণাগুলো নানা দেশের ও নানা মানের, তাই কোনো শতাংশ বলা হয়নি।',
    'মাদ্রাসাছাত্রদের গবেষণা শুধু ঢাকার মিরপুরের এবং এক সময়ের জরিপ। নিরাপদ বোধ করলেই ভালো থাকে, এমন কারণ প্রমাণ করে না।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'পারুল ও ইউসুফের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }],
};
