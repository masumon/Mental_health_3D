// Authoring source: two people, one day of heat, one pot. The pictures carry the story and the voice explains.
// Script outline: research topic T27. People and lines are composed examples, and the app says so.
import { back, brain, calm, inner, into, lungs, person, rising, start } from './shared.mjs';

const warm = { heartRate: 88, breathRate: 17, breathDepth: 0.4, tension: 0.4 };
const me = { voice: 'other', who: 'hero' };
const boss = { voice: 'other', who: 'boss' };
const guard = { voice: 'other', who: 'near' };
const child = { voice: 'other', who: 'child' };
const mate = { voice: 'companion', who: 'near' };
const doctor = { voice: 'other', who: 'doctor' };

export default {
  schemaVersion: '1.1.0',
  id: 'anger',
  version: '0.4.0',
  title: 'কাজের চাপ ও রাগ',
  subtitle: 'সারা দিনের আঁচ',
  audience: 'যাঁর রাগ কাজের জায়গায় জমে আর ঘরে ফেটে পড়ে, আর যাঁরা তাঁর সঙ্গে থাকেন বা কাজ করেন',
  ages: ['adult', 'older'],
  contentNote: 'এখানে কাজের জায়গায় অপমান, বাসে হয়রানি, বেতন না পাওয়া আর ঘরে চিৎকারের কথা আছে। কেউ কাউকে মারে না। সবাই বানানো চরিত্র।',
  objectives: ['রাগ শরীরে কীভাবে ওঠে, আর কেন ভুল জায়গায় পড়ে', 'আঁচ কমানোর চারটা ছোট কাজ', 'কখন রাগের জন্য সাহায্য নেওয়া দরকার'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'an-line', title: 'শিউলির এক ঘণ্টা', beat: 'onset', lens: 'inside', setting: 'urban',
      state: start('karkhana', 'wide', { stretch: 0.2 }),
      segments: [
        { text: 'শিউলির ঘণ্টা শুরু হলো। লক্ষ্য একশো বিশটা।', ev: [], cue: { ease: 4, stage: { glow: ['board'] } } },
        { text: 'হাত থামে না। পাশের স্তূপও কমে না।', ev: [], cue: { view: 'hands', stage: { stretch: 0.6, glow: ['pile'] } } },
        { text: 'এত আস্তে? কাল থেকে আর আসার দরকার নাই!', ev: [], ...boss, cue: { view: 'boss', stage: { glow: [], stretch: 0.8, poses: { boss: 'ready', hero: 'startle' } } } },
        { text: 'লাইনের সবাই শুনল। শিউলি কিছু বলল না।', ev: [], cue: { view: 'line', stage: { mood: 0.2, poses: { boss: 'free', hero: 'hold' } } } },
        { text: 'মুখ গরম। শরীর শক্ত। তবু হাত চলছে।', ev: ['nhs-anger'], cue: { view: 'face', physiology: warm, stage: { glow: ['hot-face'] } } },
        { text: 'কিছু বললে চাকরিটা যাবে।', ev: [], ...inner, cue: { view: 'face', stage: { thoughts: ['চুপ থাক', 'চাকরি যাবে'] } } },
      ],
    },
    {
      id: 'an-road', title: 'বাড়ি ফেরার বাস', beat: 'body', lens: 'inside', setting: 'urban',
      state: start('bus', 'wide', { stretch: 0.2, poses: { hero: 'tired', near: 'toRight' } }, { physiology: warm }),
      segments: [
        { text: 'ছুটির পর বাস। হর্ন, গরম, ধাক্কা।', ev: [], cue: { ease: 4 } },
        { text: 'পাশের লোকটা ইচ্ছে করে ঘেঁষে আসে। শিউলি সরে বসে।', ev: [], cue: { view: 'beside', stage: { poses: { hero: 'brace' }, mood: 0.2 } } },
        { text: 'বাসটা যেন লম্বা হয়ে গেল। দরজা অনেক দূরে।', ev: [], cue: { view: 'eyes', narrow: 0.5, stage: { stretch: 0.8 } } },
        { text: 'দোষ যে করে, তার। শিউলির নয়।', ev: [], cue: { view: 'face', narrow: 0, stage: { stretch: 0.3 } } },
        { text: 'বুক দ্রুত চলে। মুঠো শক্ত। শরীর তৈরি, অথচ করার কিছু নেই।', ev: ['nhs-anger', 'openstax-ans'], cue: { view: 'chest', physiology: rising } },
      ],
    },
    {
      id: 'an-gate', title: 'আসিফের বন্ধ গেট', beat: 'onset', lens: 'inside', setting: 'urban',
      state: start('phatok', 'wide', { poses: { hero: 'lost' } }),
      segments: [
        { text: 'শহরের আরেক দিকে আসিফ। তিন মাসের বেতন বাকি।', ev: [], cue: { ease: 4 } },
        { text: 'আজও তালা, ভাই। কাল আসেন।', ev: [], ...guard, cue: { view: 'pair', stage: { glow: ['lock'] } } },
        { text: 'টিফিনের ভাত যেমন ছিল, তেমনই আছে।', ev: [], cue: { view: 'tiffin', stage: { glow: ['tiffin'], mood: 0.2 } } },
        { text: 'ঘরে গিয়ে কী বলব?', ev: [], ...inner, cue: { view: 'face', physiology: warm, stage: { glow: [], poses: { hero: 'rooted' }, thoughts: ['ভাড়া', 'কী বলব'] } } },
        { text: 'কাজ হারানোর ভয়, বেতন না পাওয়া, অপমান। এসব মনের ওপর সত্যিকারের চাপ।', ev: ['who-work'], cue: { view: 'road', stage: { thoughts: [] } } },
      ],
    },
    {
      id: 'an-pot', title: 'ভেতরে একটা হাঁড়ি', beat: 'urge', lens: 'inside', setting: 'any',
      state: start('chulo', 'wide', { stretch: 0.25, poses: { hero: 'rooted' } }, { physiology: warm }),
      segments: [
        { text: 'আসিফ ঘরে ফিরলেন। মুখে কিছু বললেন না।', ev: [], cue: { ease: 4 } },
        { text: 'রাগ যেন চুলার হাঁড়ি। প্রতিটা অপমান একটু আঁচ বাড়ায়।', ev: [], cue: { view: 'pot', stage: { stretch: 0.6, glow: ['pot'] } } },
        { text: 'বাইরে থেকে শুধু চুপ মানুষটাকে দেখা যায়।', ev: [], cue: { view: 'two', stage: { glow: [] } } },
        { text: 'মুঠো শক্ত, বুকে চাপ, গা গরম।', ev: ['nhs-anger'], cue: { ...into('whole', { ...person, 'neck-shoulder-muscles': 'solid' }, { glow: [], stretch: 0 }), highlight: ['neck-shoulder-muscles'], physiology: rising } },
        { id: 'an-pot-4b', text: 'শরীর আগে জানান দেয়।', ev: ['nhs-anger'], cue: { ...back('face', { stretch: 0.75, glow: ['hot-face'] }), physiology: rising } },
      ],
      interaction: {
        type: 'recognise', prompt: 'আপনার আঁচটা কোথা থেকে আসে?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'কাজের জায়গায় অপমান', cue: { view: 'pot', stage: { stretch: 0.8, glow: ['pot'], thoughts: ['অপমান'] } }, reply: 'অন্যায় হলো, অথচ কিছু করা গেল না। এতে রাগ হওয়া স্বাভাবিক।', evidence: ['nhs-anger'] },
          { text: 'বেতন বা কাজ আটকে আছে', cue: { view: 'face', stage: { stretch: 0.8, glow: [], thoughts: ['কাল কী হবে'] } }, reply: 'রাগের নিচে ভয় থাকতে পারে। সেটা ঘরে বলা যায়, চিৎকার ছাড়াই।', evidence: ['nhs-anger', 'who-work'] },
          { text: 'সারা দিন সবার সেবা করি', cue: { view: 'face', stage: { stretch: 0.7, glow: [], thoughts: ['আর পারি না'] } }, reply: 'নার্স, শিক্ষক, দোকানি। কাজের চাপ অনেক দিন চললে মানুষ ফুরিয়ে যায়। এটা অলসতা নয়।', evidence: ['who-burnout'] },
          { text: 'ভয় হয়, কাউকে আঘাত করব', cue: { view: 'door', stage: { stretch: 0.9, glow: ['door'], thoughts: [] } }, reply: 'এখনই ঘর থেকে সরে যান। আজই বিশ্বাসের কাউকে বলুন, আর ডাক্তার দেখান।', evidence: ['mind-anger', 'nhs-anger'] },
        ],
      },
    },
    {
      id: 'an-home', title: 'একটা গ্লাস পড়ল', beat: 'aftermath', lens: 'outside', setting: 'any',
      state: start('chulo', 'two', { stretch: 0.5, poses: { hero: 'rooted', child: 'free' } }, { physiology: rising }),
      segments: [
        { text: 'টুং। ছেলের হাত থেকে গ্লাসটা পড়ে গেল।', ev: [], cue: { view: 'spill', stage: { stretch: 0.8, glow: ['glass'] } } },
        { text: 'একটা কাজও ঠিকমতো পারিস না!', ev: [], ...me, cue: { view: 'wide', stage: { stretch: 1, glow: ['pot'], poses: { hero: 'heed', child: 'jolt', near: 'jolt' } } } },
        { text: 'ছেলেটা সারা দিনের গল্প জানে না। সে শুধু চিৎকারটা শোনে।', ev: ['who-corporal', 'nspcc-emotional'], cue: { view: 'child', stage: { glow: [], poses: { child: 'rooted' }, mood: 0.3 } } },
        { text: 'আমি খারাপ।', ev: [], ...child, cue: { view: 'child' } },
        { text: 'রাগটা জমেছিল গেটে। পড়ল ছেলের ওপর।', ev: ['wahid-2021'], cue: { view: 'low', stage: { stretch: 0.6, poses: { hero: 'footing' } } } },
        { text: 'রাগ হওয়া দোষ নয়। রাগে কী করলাম, সেটার দায় আমার।', ev: ['mind-anger'], cue: { view: 'face' } },
      ],
      note: 'ভয় দেখানো বা ছোট করাও শিশুর ক্ষতি করে। একবার ভুল হলে পরে মাফ চাওয়া যায়, আর বদলানো যায়।',
    },
    {
      id: 'an-brain', title: 'শরীরে রাগ কীভাবে ওঠে', beat: 'clear-thinking', lens: 'inside', setting: 'any',
      state: start('chulo', 'face', { stretch: 0.8, poses: { hero: 'rooted' }, glow: ['hot-face'] }, { physiology: rising }),
      segments: [
        { text: 'অপমান বা বিপদ টের পেলে মস্তিষ্ক সংকেত পাঠায়।', ev: ['ninds-brain', 'openstax-ans'], cue: { ...into('network', brain, { stretch: 0 }), cut: 1, highlight: ['amygdala', 'hypothalamus'], paths: ['threat-network'] } },
        { text: 'কিডনির ওপরের দুই গ্রন্থি অ্যাড্রিনালিন ছাড়ে।', ev: ['openstax-adrenal'], cue: { ...into('adrenal', { ...person, adrenals: 'solid' }, { glow: [], stretch: 0 }), cut: 0, highlight: ['adrenals'], paths: ['adrenaline'], physiology: rising } },
        { text: 'হৃদয় দ্রুত চলে, পেশি শক্ত হয়।', ev: ['openstax-ans', 'nhs-anger'], cue: { view: 'heart', highlight: [], paths: ['sympathetic'] } },
        { id: 'an-brain-3b', text: 'তাই মুঠো বাঁধে, গলা চড়ে।', ev: ['openstax-ans', 'nhs-anger'], cue: { ...back('two', { stretch: 0.8, poses: { hero: 'rooted' } }), physiology: rising } },
        { text: 'থেমে ভাবতে মস্তিষ্কের সামনের দিক লাগে।', ev: ['ninds-brain', 'mind-anger'], cue: { ...into('brain', brain, { stretch: 0 }), cut: 0, highlight: ['prefrontal'], paths: [] } },
        { id: 'an-brain-4b', text: 'তাকে একটু সময় দিন।', ev: ['mind-anger'], cue: { ...back('face', { stretch: 0.6, poses: { hero: 'footing' } }), physiology: warm } },
        { text: 'ধীর শ্বাসে শরীর নামতে থাকে।', ev: ['nhs-anger'], cue: { ...into('breathing', lungs, { stretch: 0 }), cut: 0, highlight: ['diaphragm'], paths: [], physiology: calm, ease: 8 } },
        { id: 'an-brain-5b', text: 'গবেষণাতেও চাপ কিছুটা কমতে দেখা গেছে।', ev: ['fincham-2023'], cue: { ...back('face', { stretch: 0.3, poses: { hero: 'free' } }), physiology: calm, ease: 6 } },
      ],
      interaction: { type: 'settle', prompt: 'হৃদয়টা দ্রুত চলছে। তার চেয়ে ধীরে ধীরে ছুঁয়ে যান।', note: 'এটা আঁকা হৃৎস্পন্দন। আপনারটা মাপা হচ্ছে না।', done: 'রাগ যায়নি। শরীরটা শুধু একটু নেমেছে। এখন কথা বলা যায়।', rates: [104, 92, 80, 70] },
      note: 'ছবিটা সরল করা। রাগ মস্তিষ্কের একটা অংশ বা একটা হরমোনের কাজ নয়। শ্বাসের গবেষণাগুলোর মান মাঝারি।',
    },
    {
      id: 'an-steps', title: 'দরজায় দুই মিনিট', beat: 'steps', lens: 'inside', setting: 'any',
      state: start('chulo', 'wide', { away: ['child'], stretch: 0.7, poses: { hero: 'footing' } }, { physiology: warm }),
      segments: [
        { text: 'পরদিন। ঘরে ঢোকার আগে আসিফ দুই মিনিট থামলেন।', ev: ['mind-anger'], cue: { view: 'door', ease: 4, stage: { glow: ['door'] } } },
        { text: 'আমার রাগ হচ্ছে। দশ মিনিট পর কথা বলি।', ev: ['mind-anger'], ...me, cue: { view: 'face', stage: { glow: [], poses: { hero: 'standing' } } } },
        { text: 'জিনিস ভাঙলে বা চেঁচালে রাগ কমে, এমন প্রমাণ মেলেনি।', ev: ['osu-anger'], cue: { view: 'pot', stage: { stretch: 0.85, glow: ['pot'] } } },
        { text: 'শরীর শান্ত করলে কমে। দেড়শোর বেশি গবেষণা মিলিয়ে তা-ই দেখা গেছে।', ev: ['osu-anger'], cue: { view: 'pot', stage: { stretch: 0.4 } } },
        { text: 'নেশা দিয়ে রাগ নামাবেন না। রাগের মাথায় মেসেজও পাঠাবেন না।', ev: ['nhs-anger', 'mind-anger'], cue: { view: 'face', stage: { glow: [] } } },
      ],
      interaction: {
        type: 'touch', prompt: 'হাঁড়ি ফুটছে। চারটা জায়গা ছুঁয়ে আঁচ কমান।',
        note: 'এটা শুধু অভ্যাসগুলো দেখানো। আপনার রাগ মাপা হচ্ছে না।',
        done: 'হাঁড়ি আছে, আগুনও আছে। এখন আঁচটা আপনার হাতে।',
        cue: { view: 'touch', stage: { poses: { hero: 'free', child: 'free', near: 'heed' } } },
        from: { stretch: 1, mood: 0.3 },
        spots: [
          { mark: 'door', name: 'দরজা', reply: 'দুই মিনিট বাইরে। রাগ আর কাজের মাঝে একটু সময়।', evidence: ['mind-anger'], cue: { view: 'touch' } },
          { mark: 'breath', name: 'শ্বাস', reply: 'ধীরে নিন, ধীরে ছাড়ুন। কয়েকবার।', evidence: ['nhs-anger', 'nhs-breathing'], cue: { view: 'touch' } },
          { mark: 'bucket', name: 'ঠান্ডা পানি', reply: 'হাতে আর মুখে পানি। মন ফিরে আসে এখনকার ঘরে।', evidence: ['mind-anger'], cue: { view: 'touch' } },
          { mark: 'near', name: 'একটা কথা', reply: '"আমার রাগ হচ্ছে।" দোষ দেওয়া নয়, জানিয়ে দেওয়া।', evidence: ['mind-anger'], cue: { view: 'touch' } },
        ],
      },
    },
    {
      id: 'an-work', title: 'পানি খাও, আমি দেখছি', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('karkhana', 'boss', { stretch: 0.7, mood: 0.15, poses: { hero: 'hold', boss: 'ready' } }, { physiology: warm }),
      segments: [
        { text: 'কারখানায় আবার সেই ধমক।', ev: [], cue: { ease: 4 } },
        { text: 'পানি খাও। দুই মিনিট আমি দেখছি।', ev: ['nhs-helping-others'], ...mate, cue: { view: 'pair', stage: { poses: { near: 'offerRight', hero: 'toLeft', boss: 'free' }, glow: ['water'] } } },
        { text: 'কাজ একই আছে। তবু শিউলি এখন একা নয়।', ev: [], cue: { view: 'face', physiology: calm, ease: 8, stage: { mood: 0, stretch: 0.4, glow: [] } } },
        { text: 'সব ভার শ্রমিকের ওপর নয়। লক্ষ্য, বিশ্রাম আর ব্যবহার ঠিক করা মালিকের কাজ।', ev: ['who-work'], cue: { view: 'board', stage: { glow: ['board'] } } },
        { text: 'মিরপুরের গবেষণায় সুপারভাইজার পাশে থাকলে শরীর খারাপের কথা কম শোনা গেছে।', ev: ['dreher-2022'], cue: { view: 'line', stage: { glow: [] } } },
      ],
      interaction: {
        type: 'say', prompt: 'আপনি সুপারভাইজার। কাজ পিছিয়ে আছে। কী বলবেন?',
        options: [
          { text: 'সবাই দেখো, ওর জন্যই দেরি!', fits: false, cue: { view: 'boss', stage: { stretch: 1, mood: 0.3, poses: { boss: 'ready', hero: 'startle' } } }, reply: 'সবার সামনে অপমানে আঁচ শুধু বাড়ে। কাজটা কোথায় আটকাল, তা জানা গেল না।', evidence: ['nhs-anger', 'who-work'] },
          { text: 'কোথায় আটকাচ্ছে? একসঙ্গে দেখি।', fits: true, cue: { view: 'boss', stage: { stretch: 0.3, mood: 0, poses: { boss: 'heed', hero: 'hold' } } }, reply: 'কাজের কথাও হলো, মানুষটার মানও থাকল।', evidence: ['who-work', 'dreher-2022'] },
          { text: 'কিছু বলব না, নামটা কেটে দেব।', fits: false, cue: { view: 'boss', stage: { stretch: 0.8, mood: 0.2, poses: { boss: 'standing', hero: 'hold' } } }, reply: 'চাকরি হারানোর ভয়ও বড় চাপ। আগে কথা বলুন।', evidence: ['who-work'] },
        ],
      },
      note: 'গবেষণাটা এক সময়ের মাপ। কোনটা কারণ, কোনটা ফল, তা এতে বোঝা যায় না।',
    },
    {
      id: 'an-help', title: 'এটা কি রক্তে?', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'sit' } }),
      segments: [
        { text: 'আমাদের বংশেরই রাগ বেশি। এটা রক্তে।', ev: [], ...me, cue: { view: 'face' } },
        { text: 'ছোটবেলায় যা দেখেছেন, তার ছাপ থাকে। তবু নতুন করে শেখা যায়।', ev: ['mind-anger-causes', 'nhs-anger'], ...doctor, cue: { view: 'doctor' } },
        { text: 'রাগের জন্যও সাহায্য আছে। কথা বলে, অনুশীলন করে শেখা।', ev: ['nhs-anger'], ...doctor, cue: { view: 'talk' } },
        { id: 'an-help-3b', text: 'ছোট কেউ রোজ রেগে ওঠে, কথা মানে না, জিনিস ভাঙে? আগে দেখুন, ওর সঙ্গে কী ঘটেছে।', ev: ['cdc-child-behaviour'], ...doctor, cue: { view: 'doctor' } },
        { id: 'an-help-3c', text: 'মারধর দেখলে বা সইলে এমন হওয়ার ঝুঁকি বাড়ে। ওকে আগেভাগে ডাক্তার দেখানো ভালো।', ev: ['cdc-child-behaviour'], ...doctor, cue: { view: 'talk' } },
        { text: 'কাউকে আঘাত করলে, বা করার ভয় হলে, আজই। একবারও কম নয়।', ev: ['nhs-anger', 'mind-anger'], cue: { view: 'face', stage: { poses: { hero: 'ashamed' } } } },
        { id: 'an-help-3d', text: 'রাগ এভাবে চলতে থাকলে সম্পর্ক, কাজ, নিজের মন, সবখানেই ছাপ পড়তে পারে।', ev: ['nhsinform-anger'], cue: { view: 'pair', stage: { poses: { hero: 'ashamed', near: 'toRight' } } } },
        { text: 'ঘরে কেউ আপনাকে ভয় পেয়ে চললে, সেটা শুধু রাগ নয়। সেটা নির্যাতন হতে পারে।', ev: ['nhs-abuse', 'who-vaw'], cue: { view: 'talk', stage: { mood: 0.15, poses: { hero: 'tired', near: 'tired' } } } },
        { text: 'কেউ এখন বিপদে থাকলে, বা বুকে হঠাৎ জোর ব্যথা হলে, ৯৯৯।', ev: ['bd-999', 'nhs-heart-attack'], cue: { view: 'wide', overlay: 'emergency', stage: { mood: 0.05, poses: { hero: 'sit', near: 'toRight' } } } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'pair', overlay: 'alone', stage: { poses: { hero: 'toLeft', near: 'toRight' } } } },
        { text: 'মনোরোগ বিশেষজ্ঞ, মনোবিজ্ঞানী, বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন।', ev: ['nhs-anger'], cue: { view: 'door', stage: { mood: 0, glow: ['door'] } } },
      ],
    },
    {
      id: 'an-close', title: 'দোষ তোর না', beat: 'hope', lens: 'outside', setting: 'any',
      state: start('chulo', 'two', { stretch: 0.15, poses: { hero: 'hearLeft', child: 'standing' } }, { physiology: calm }),
      segments: [
        { text: 'সেদিন আমি রেগে ছিলাম। দোষ তোর না।', ev: [], ...me, cue: { ease: 4 } },
        { text: 'তুমি আবার রাগ করবা?', ev: [], ...child, cue: { view: 'child' } },
        { text: 'রাগ হবে। তোর ওপর ঢালব না।', ev: [], ...me, cue: { view: 'face' } },
        { text: 'বেতনের কথাটাও আজ ঘরে বললেন। গেট এখনো বন্ধ।', ev: [], cue: { view: 'near' } },
        { text: 'হাঁড়িটা চুলাতেই আছে। আঁচটা কম।', ev: [], cue: { view: 'pot', stage: { stretch: 0.05, poses: { child: 'free' } } } },
        { text: 'আজ রাগ উঠলে আগে দরজায় দুই মিনিট দাঁড়ান।', ev: ['mind-anger'], cue: { view: 'wide', stage: { glow: ['door'] } } },
      ],
    },
  ],
  casting: { bus: { hero: 'shiuli', near: 'arif' }, phatok: { hero: 'imran', near: 'pahara', other: 'karim' }, chamber: { hero: 'imran', near: 'tania' } },
  keyTerms: [
    { term: 'রাগ', en: 'Anger', meaning: 'অন্যায়, ভয় বা কষ্টের সামনে শরীর আর মনের সাড়া। অনুভূতিটা স্বাভাবিক, আঘাত করা নয়।', evidence: ['nhs-anger', 'mind-anger'] },
    { term: 'অ্যাড্রিনালিন', en: 'Adrenaline', meaning: 'কিডনির ওপরের গ্রন্থির হরমোন। শরীরকে দ্রুত কাজের জন্য তৈরি করে।', evidence: ['openstax-adrenal'] },
    { term: 'ফুরিয়ে যাওয়া', en: 'Burn-out', meaning: 'কাজের দীর্ঘ চাপে ক্লান্তি আর কাজ থেকে মন উঠে যাওয়া। এটা রোগের নাম নয়, কাজের অবস্থা।', evidence: ['who-burnout'] },
  ],
  checks: [
    { id: 'q1', question: 'রাগ খুব বেড়ে গেলে আগে কী?', options: ['কিছু একটা ভাঙা', 'একটু সরে গিয়ে ধীরে শ্বাস', 'সঙ্গে সঙ্গে মেসেজ'], answer: 1, explain: 'রাগ আর কাজের মাঝে সময় রাখলে শরীর একটু নামে।', scene: 'an-steps', evidence: ['mind-anger', 'osu-anger'] },
    { id: 'q2', question: 'বাবা চিৎকার করলে ছোট ছেলে কী বোঝে?', options: ['বাবার বেতন আটকে আছে', 'বাবা ক্লান্ত', 'হয়তো আমারই দোষ'], answer: 2, explain: 'সে দিনের গল্প জানে না। তাই পরে বলা দরকার, দোষ তোর না।', scene: 'an-home', evidence: ['who-corporal', 'nspcc-emotional'] },
  ],
  summary: [
    { text: 'রাগ সারা দিন জমে, ছোট কথায় ফাটে।', still: 'an-pot-2' },
    { text: 'রাগ হওয়া দোষ নয়, আঘাত করা দোষ।', still: 'an-home-5' },
    { text: 'দরজায় দুই মিনিট, ধীর শ্বাস, একটা কথা।', still: 'an-steps-1' },
    { text: 'কাউকে আঘাতের ভয় হলে আজই সাহায্য নিন।', still: 'an-help-3' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'কোনো মারধর বা ছোঁয়া দেখানো হয়নি। বাসের দৃশ্যে শুধু মুখ আর দূরত্ব আছে।',
    'রাগ বোঝানো হয়েছে, ঘরে রাগ ঢালাকে ঠিক বলা হয়নি। রাগ আর নির্যাতন আলাদা করে বলা আছে।',
    'বুকে হঠাৎ জোর ব্যথাকে রাগ বা চাপ বলে উড়িয়ে দেওয়া হয়নি, ৯৯৯ বলা আছে।',
    'হাঁড়ি একটা উপমা। কারও রাগ এখানে মাপা হয় না।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'শিউলি আর আসিফের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-23', note: 'কথা না মানা শিশুর কথা যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.3.0', date: '2026-12-23', note: 'ফেলে রাখলে কী হয়, তা যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.4.0', date: '2026-12-24', note: 'ছবি পালিশ, নতুন কথা নয়: an-pot, an-brain, an-help। রাগ এখন বাইরে, ভেতরে, আবার মুখে ফেরে; ডাক্তারের ঘরে একই ছবি পাঁচবার নেই। ছবি তুলে দেখা হয়েছে, বিশেষজ্ঞ দেখেননি।' }],
};
