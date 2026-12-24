// Nusrat, seventeen: one page to read in front of the class, and a wedding evening where a grown woman is asked the same thing by everybody.
import { back, calm, high, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const nusrat = { voice: 'inner', who: 'hero' }, jui = { voice: 'companion', who: 'near' }, nayeem = { voice: 'other', who: 'by' }, sir = { voice: 'other', who: 'teacher' };
const shirin = { voice: 'inner', who: 'hero' }, khala = { voice: 'other', who: 'by' }, dadi = { voice: 'other', who: 'two' }, doctor = { voice: 'other', who: 'doctor' };
/** The three steps: only one friend and the teacher, then three, then the whole class. */
const one = { away: ['by', 'two', 'three', 'four'] }, three = { away: ['three', 'four', 'teacher'] };
/** At the wedding, before Nusrat comes over. */
const askedAlone = { away: ['near'] };
const teen = { age: 'teen' };

export default {
  schemaVersion: '1.1.0', id: 'all-eyes', version: '0.2.0',
  title: 'সব চোখ আমার দিকে', subtitle: 'লোকের সামনে ভয়, নুসরাতের চোখে',
  audience: '১০ থেকে ১৭ বছরের ছেলেমেয়ে, তাদের শিক্ষক আর পরিবার, আর লোকের সামনে যাঁদের বুক কাঁপে',
  ages: ['teen', 'adult'],
  contentNote: 'ক্লাসে সবার সামনে ভয় পাওয়ার দৃশ্য আছে। বড় বড় চোখ দেখা যায়, সেগুলো মনের ছবি। কেউ কাউকে নিয়ে হাসে না।',
  objectives: ['লোকের সামনে ভয় পেলে শরীর আর মাথায় কী হয়, দেখা', 'সবাই যতটা দেখছে মনে হয়, আসলে ততটা দেখে না, এটা দেখা', 'একজন থেকে তিনজন, তারপর ক্লাস: ছোট ধাপে এগোনো জানা'],
  disclaimer: 'এটি বোঝার জন্য তৈরি গল্প। চিকিৎসার বিকল্প নয়।',
  scenes: [
    {
      id: 'ae-class', title: 'এবার নুসরাত', beat: 'onset', lens: 'outside', setting: 'urban',
      state: start('klas', 'wide', { stretch: 0, stare: 0.4, poses: { hero: 'paper' } }),
      segments: [
        { text: 'সকালের ক্লাস। বোর্ডে নুসরাতের আঁকা নদী।', ev: [] },
        { text: 'নুসরাতের বয়স সতেরো। লেখাটা তার নিজের। শুধু পড়তে হবে।', ev: [], cue: { view: 'front', ease: 4 } },
        { text: 'মুখগুলো একসঙ্গে উঠল।', ev: [], cue: { view: 'class', ease: 5, physiology: rising, stage: { stare: 1, stretch: 0.45 } } },
        { text: 'তারপর চোখগুলো বড় হতে লাগল।', ev: [], cue: { ease: 6, physiology: high, stage: { stretch: 1 } } },
        { text: 'গলা দিয়ে একটা শব্দও বের হচ্ছে না।', ev: ['nhs-social-anxiety'], ...nusrat, cue: { view: 'face', ease: 4, stage: { thoughts: ['সবাই দেখছে', 'ভুল করলে হাসবে'] } } },
        { text: 'লোকের সামনে এমন ভয় অনেকেরই হয়। শুরুটা হয় বেশির ভাগ সময় এই বয়সেই।', ev: ['nhs-social-anxiety'], cue: { view: 'wide', ease: 5, stage: { thoughts: [] } } },
      ],
    },
    {
      id: 'ae-body', title: 'মুখ গরম, গলা কাঁপে', beat: 'body', lens: 'inside', setting: 'urban',
      state: start('klas', 'hands', { stretch: 0.9, stare: 1, poses: { hero: 'paper' } }, { physiology: high }),
      segments: [
        { text: 'কাগজটা কাঁপছে। হাতের তালু ভেজা।', ev: ['nhs-social-anxiety'] },
        { text: 'শরীর ভেবেছে, সামনে বিপদ। স্নায়ুর ডাক ছুটল।', ev: sourcesOf('nerve-rush'), cue: moment('nerve-rush', teen) },
        { text: 'হাতের পেশি টানটান হয়। ঘামের গ্রন্থিও জেগে ওঠে।', ev: sourcesOf('shaking'), cue: moment('shaking', teen) },
        { text: 'গলা চেপে আসে। স্বরটা কাঁপে, আটকে যায়।', ev: [...sourcesOf('throat-tight'), 'nhs-social-anxiety'], cue: moment('throat-tight', { ...teen, labels: [] }) },
        { text: 'এটা ঢং নয়। শরীর সত্যিই এমন করছে।', ev: ['nhs-social-anxiety'], cue: leave('through', { stretch: 0.8, poses: { hero: 'paper' } }, { ...teen, body: 'alert', ease: 4 }) },
      ],
      interaction: {
        type: 'recognise', prompt: 'লোকের সামনে দাঁড়ালে তোমার কী হয়?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবে, কোথাও রাখা হয় না।',
        options: [
          { text: 'মুখ গরম হয়ে যায়', cue: { view: 'face', stage: { poses: { hero: 'paper' } } }, reply: 'এমন অনেকের হয়। নিজের কাছে যতটা লাগে, অন্যরা ততটা দেখে না।', evidence: ['nhs-social-anxiety', 'savitsky-2003'] },
          { text: 'গলা বা হাত কাঁপে', cue: { view: 'hands', stage: { poses: { hero: 'paper' } } }, reply: 'ভয়ে পেশি টানটান হয়, তাই কাঁপে। কাঁপা গলাতেও কথা বলা যায়।', evidence: ['nhs-tremor', 'nhs-social-anxiety'] },
          { text: 'মাথা ফাঁকা হয়ে যায়', cue: { view: 'through', stage: { poses: { hero: 'footing' } } }, reply: 'পরের দৃশ্যেই দেখবে, মাথার ভেতরে তখন কী হয়।', evidence: ['arnsten-2009'] },
          { text: 'পেট গোলায়, পালাতে মন চায়', cue: { view: 'front', stage: { poses: { hero: 'footing' } } }, reply: 'শরীর পালানোর জন্য তৈরি হচ্ছে। চাকরির ভাইভায় বড়দেরও এমন হতে পারে।', evidence: ['nhs-social-anxiety', 'openstax-ans'] },
        ],
      },
    },
    {
      id: 'ae-brain', title: 'চোখকে বিপদ ভাবা', beat: 'thoughts', lens: 'inside', setting: 'urban',
      state: start('klas', 'class', { stretch: 1, stare: 1, poses: { hero: 'paper' } }, { physiology: high }),
      segments: [
        { text: 'তিরিশ জোড়া চোখ। মাথা এটাকেই বিপদ ধরে নিল।', ev: ['nhs-social-anxiety'] },
        { text: 'ভেতরের পাহারা জেগে ওঠে।', ev: sourcesOf('alarm-brain'), cue: moment('alarm-brain', teen) },
        { text: 'তখন গুছিয়ে ভাবা কঠিন হয়। জানা লাইনও মনে না আসতে পারে।', ev: [...sourcesOf('thinking-dims'), 'shields-2017'], cue: moment('thinking-dims', teen) },
        { text: 'মন ঘুরে যায় নিজের দিকে। গলা কাঁপছে কি? মুখ লাল?', ev: sourcesOf('body-watched'), cue: moment('body-watched', teen) },
        { text: 'নিজের কাঁপুনি যত দেখি, চোখগুলো তত বড় হয়।', ev: sourcesOf('fear-loop'), ...nusrat, cue: leave('face', { stretch: 1, thoughts: ['গলা কাঁপছে', 'সবাই বুঝে গেল'], poses: { hero: 'footing' } }, { ...teen, body: 'alarm', ease: 5 }) },
        { text: 'তুমি দুর্বল নও। তোমার মাথা তোমাকে বাঁচাতে চাইছে, ভুল জায়গায়।', ev: ['fanselow-2018', 'nhs-social-anxiety'], cue: { view: 'through', ease: 5, stage: { thoughts: [], stretch: 0.85, poses: { hero: 'paper' } } } },
      ],
    },
    {
      id: 'ae-heads', title: 'ওদের মাথায় কী চলছে', beat: 'thoughts', lens: 'outside', setting: 'urban',
      state: start('klas', 'class', { stretch: 0.9, stare: 0.8, poses: { hero: 'paper' } }, { physiology: rising }),
      segments: [
        { text: 'একবার ক্যামেরাটা ঘুরিয়ে দিই।', ev: [] },
        { text: 'সবাই কি সত্যিই তোমার ভুল গুনছে?', ev: ['gilovich-2000'], cue: { view: 'heads', ease: 6, stage: { stretch: 0.8 } } },
      ],
      interaction: {
        type: 'touch', prompt: 'তিনটা মাথা ছুঁয়ে দেখো। ভেতরে কী চলছে?',
        note: 'এগুলো বানানো ভাবনা। কার মনে কী আছে, আসলে কেউ দেখতে পায় না।',
        done: 'কেউ তার ভুল গুনছিল না।',
        cue: { view: 'heads', stage: { glow: [], stare: 0.3, poses: { hero: 'stand' } } },
        from: { stretch: 0.8 },
        spots: [
          { mark: 'plate', name: 'নাঈমের মাথা', reply: 'নাঈম সকালে খেয়ে আসেনি। ভাতের কথা ভাবছে।', evidence: ['gilovich-2000'], cue: { view: 'nayeem' } },
          { mark: 'turn', name: 'হিমেলের মাথা', reply: 'হিমেল ভাবছে, এরপর আমার পালা। তারও হাত ভেজা।', evidence: ['savitsky-2003', 'nhs-social-anxiety'], cue: { view: 'himel' } },
          { mark: 'boat', name: 'জুঁইয়ের মাথা', reply: 'জুঁইয়ের নৌকাটা ভালো লেগেছে। সে চায়, নুসরাত পড়ুক।', evidence: ['gilovich-2000'], cue: { view: 'jui' } },
        ],
      },
    },
    {
      id: 'ae-outside', title: 'জুঁই যা দেখল', beat: 'belief', lens: 'outside', setting: 'urban',
      state: start('klas', 'front', { stretch: 0, stare: 0.8, poses: { hero: 'footing' } }, { physiology: rising }),
      segments: [
        { text: 'একই মুহূর্ত, জুঁইয়ের চোখে। কোনো বড় চোখ নেই।', ev: [] },
        { text: 'নুসরাত শুধু একটু চুপ। কাঁপুনিটা প্রায় চোখেই পড়ে না।', ev: ['savitsky-2003'], cue: { view: 'through', ease: 5 } },
        { text: 'আমাদের সঙ্গে কথা বলে না। অহংকারী।', ev: [], ...nayeem, cue: { view: 'nayeem', ease: 4 } },
        { text: 'অহংকার নয়। শুধু লাজুকও নয়। ও ভয় পেয়েছে।', ev: ['nhs-social-anxiety'], ...jui, cue: { view: 'jui', ease: 4 } },
        { text: 'ছোটবেলা থেকে শোনা, লোকে কী বলবে।', ev: [], ...nusrat, cue: { view: 'face', ease: 4, stage: { stretch: 0.6, thoughts: ['লোকে কী বলবে'], poses: { hero: 'paper' } } } },
        { text: 'কথাটা যাঁরা বলেন, তাঁরাও ভয় থেকেই বলেন। কিন্তু লোকে আমাদের অত খেয়াল করে না।', ev: ['gilovich-2000'], cue: { view: 'wide', ease: 6, physiology: calm, stage: { thoughts: [], stretch: 0.15, stare: 0.2 } } },
      ],
    },
    {
      id: 'ae-wedding', title: 'তোমারটা কবে?', beat: 'urge', lens: 'outside', setting: 'any',
      state: start('biye', 'wide', { ...askedAlone, stretch: 0.05, poses: { hero: 'heed' } }),
      segments: [
        { text: 'এই ভয় শুধু ক্লাসঘরের নয়। বিয়েবাড়িতে নুসরাতের খালাতো বোন শিরিন।', ev: [] },
        { text: 'তোমারটা কবে?', ev: [], ...khala, cue: { view: 'aunt', ease: 4, stage: { stretch: 0.4, stare: 0.7 } } },
        { text: 'বয়স তো থেমে থাকে না, মা।', ev: [], ...dadi, cue: { view: 'two', ease: 4, physiology: rising, stage: { stretch: 0.7, stare: 1 } } },
        { text: 'প্রতিটা প্রশ্নে আলোর গোলটা একটু ছোট হয়।', ev: [], cue: { view: 'circle', ease: 6, physiology: high, stage: { stretch: 1 } } },
        { id: 'ae-wedding-4b', text: 'বুক ধড়ফড় করে। হাত ঘামে।', ev: ['nhs-social-anxiety', ...sourcesOf('heart-race')], cue: moment('heart-race', { stage: { stretch: 1, stare: 1, poses: { hero: 'footing' } } }) },
        { text: 'এরপর আর কোথাও যাব না।', ev: ['nhs-social-anxiety'], ...shirin, cue: { ...leave('face'), ease: 4, stage: { inside: 0, stretch: 1, poses: { hero: 'footing' }, thoughts: ['পালাই', 'আর আসব না'] } } },
        { text: 'না গেলে আজ আরাম লাগে। কিন্তু পরেরবার ভয়টা আরও বড় হয়।', ev: ['rch-anxiety', 'nhs-anxiety-fear-panic'], cue: moment('fear-loop', { stage: { stretch: 1, poses: { hero: 'footing' } } }) },
        { text: 'নুসরাত চিনতে পারে এই মুখটা। সে এসে পাশে দাঁড়ায়।', ev: ['nhs-helping-others'], cue: { ...leave('pair'), ease: 5, physiology: rising, stage: { inside: 0, away: [], stretch: 0.5, stare: 0.4, poses: { hero: 'stand', near: 'hearLeft' } } } },
        { text: 'আপু, চলো মিষ্টি খাই। ওসব কথা এখন থাক।', ev: ['nhs-helping-others'], voice: 'companion', who: 'near', cue: { view: 'near', ease: 4, stage: { stretch: 0.15, stare: 0 } } },
        { text: 'গোলটা আবার বড় হয়। এক জায়গায় দুজন দাঁড়ালে।', ev: [], cue: { view: 'wide', ease: 7, physiology: calm, stage: { stretch: 0 } } },
      ],
    },
    {
      id: 'ae-teacher', title: 'আজ শুধু প্রথম লাইন', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('klas', 'teacher', { stretch: 0.6, stare: 0.5, poses: { hero: 'footing' } }, { physiology: rising }),
      segments: [
        { text: 'স্যার চেয়ারে বসে থাকেন না। পাশে এসে দাঁড়ান।', ev: ['rch-anxiety'] },
        { text: 'আজ শুধু প্রথম লাইনটা বলো। বাকিটা কাল।', ev: ['rch-anxiety', 'nice-cg159-young'], ...sir, cue: { view: 'sir', ease: 4, stage: { stretch: 0.3 } } },
        { text: 'একটা লাইন। ওটুকু পারব।', ev: [], ...nusrat, cue: { view: 'face', ease: 4, physiology: calm, stage: { stretch: 0.15, poses: { hero: 'paper' } } } },
        { text: 'পুরো ছাড় নয়, জোরও নয়। মাঝখানে একটা ছোট ধাপ।', ev: ['rch-anxiety', 'nhs-social-anxiety'], cue: { view: 'teacher', ease: 5 } },
      ],
      interaction: {
        type: 'say', prompt: 'কেউ সবার সামনে আটকে গেলে কোনটা বলবে?',
        options: [
          { text: 'এত বড় মেয়ে, এটুকু পারো না?', fits: false, cue: { view: 'class', stage: { stretch: 1, stare: 1, poses: { hero: 'footing' } } }, reply: 'সবার সামনে লজ্জা দিলে চোখগুলো আরও বড় হয়। কথাটা অন্যভাবে বলা যায়।', evidence: ['rch-anxiety'] },
          { text: 'সময় নাও। আমরা আছি।', fits: true, cue: { view: 'teacher', stage: { stretch: 0.05, stare: 0.2, poses: { hero: 'paper' } } }, reply: 'তাড়া কমল। কাগজটা একটু স্থির হলো।', evidence: ['rch-anxiety'] },
          { text: 'থাক, তোমাকে আর কখনো ডাকব না।', fits: false, cue: { view: 'front', stage: { stretch: 0.6, stare: 0, poses: { hero: 'footing' } } }, reply: 'আজ আরাম, কিন্তু ভয়টা থেকে যায়। একেবারে সরিয়ে দিলে সে আর চেষ্টার সুযোগ পায় না।', evidence: ['rch-anxiety', 'nhs-anxiety-fear-panic'] },
          { text: 'প্রথম লাইনটা আগে আমাকে শোনাও।', fits: true, cue: { view: 'through', stage: { stretch: 0, stare: 0.2, poses: { hero: 'recite' } } }, reply: 'তিরিশ জনের জায়গায় একজন। এভাবেই শুরু হয়।', evidence: ['nice-cg159-young', 'rch-anxiety'] },
        ],
      },
    },
    {
      id: 'ae-steps', title: 'একজন, তিনজন, ক্লাস', beat: 'steps', lens: 'outside', setting: 'urban',
      state: start('klas', 'board', { ...one, stretch: 0.1, stare: 0, glow: ['stairs'], poses: { hero: 'paper' } }),
      segments: [
        { text: 'ভয়টাকে ছোট ছোট ধাপে ভাগ করা যায়।', ev: ['nhs-social-anxiety', 'nice-cg159-young'] },
        { text: 'প্রথম সপ্তাহে শুধু জুঁই।', ev: ['nice-cg159-young'], cue: { view: 'front', ease: 5, stage: { stretch: 0.25, poses: { hero: 'recite' } } } },
        { text: 'তারপর তিনজন। গলা কাঁপে, তবু শেষ করে।', ev: ['nice-cg159-young'], cue: { view: 'heads', ease: 5, stage: { ...three, stretch: 0.35, stare: 0.6 } } },
        { text: 'একটা ধাপে আরাম এলে তবেই পরেরটা। কারও গতি এক নয়।', ev: ['nhs-social-anxiety'], cue: moment('second-look', { ...teen, stage: { ...three, stretch: 0.15 } }) },
        { text: 'আজ পুরো ক্লাস। আগে একটু শ্বাস।', ev: ['nhs-social-anxiety', 'nhs-breathing'], cue: { ...leave('through', {}, teen), ease: 5, physiology: rising, stage: { inside: 0, away: [], glow: [], stretch: 0.6, stare: 0.6, poses: { hero: 'paper' } } } },
      ],
      interaction: {
        type: 'settle', prompt: 'নুসরাতের সঙ্গে ধীরে শ্বাস ছাড়ো। চোখগুলো ছোট হোক।',
        done: 'চোখগুলো আবার চেনা মুখ।',
        note: 'জোর করে শ্বাস নিতে হবে না। মাথা ঘুরলে থামো।',
        rates: [104, 96, 88, 80, 74],
        cue: { view: 'through', stage: { stretch: 0.04, stare: 0.3, poses: { hero: 'recite' } } },
      },
    },
    {
      id: 'ae-help', title: 'কখন সাহায্য লাগে', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide', { poses: {} }),
      segments: [
        { text: 'ভয়ে ক্লাস, কাজ বা বন্ধু ছেড়ে দিচ্ছ? অনেক দিন ধরে?', ev: ['nhs-social-anxiety', 'nhs-child-anxiety-disorders'], ...doctor, cue: { view: 'doctor' } },
        { text: 'তাহলে মনোবিজ্ঞানী, মনোরোগ বিশেষজ্ঞ বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করো।', ev: ['nhs-social-anxiety', 'nhs-child-anxiety-disorders'], cue: { view: 'talk' } },
        { text: 'কথা বলার চিকিৎসায় ভয়ের কাজটা একটু একটু করে অভ্যাস করা হয়। মা-বাবাও থাকতে পারেন।', ev: ['nice-cg159-young', 'nhs-social-anxiety'], ...doctor, cue: { view: 'pair' } },
        { text: 'কেউ কষ্ট দিলে বা ভয় দেখালে ১০৯৮। শিশুদের জন্য, দিনরাত।', ev: ['bd-1098'], cue: { view: 'door', stage: { glow: ['door'] } } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'pair', overlay: 'alone', stage: { glow: [], poses: { hero: 'tired', near: 'offerRight' } } } },
        { text: 'এখনই বিপদ হলে পাশের মানুষকে ডাকো, আর ফোন করো ৯৯৯।', ev: ['bd-999', 'nhs-suicidal-thoughts'], cue: { overlay: 'emergency', view: 'doctor' } },
        { text: 'অপেক্ষা করলে বাদ দেওয়া জায়গা বাড়তে পারে। আগে বলা ভালো।', ev: ['rch-anxiety'], cue: { view: 'face', stage: { poses: { hero: 'hear' } } } },
      ],
    },
    {
      id: 'ae-close', title: 'নদীটা চলছে', beat: 'hope', lens: 'outside', setting: 'urban',
      state: start('klas', 'front', { stretch: 0.3, stare: 0.7, poses: { hero: 'paper' } }, { physiology: rising }),
      segments: [
        { text: 'আমাদের নদীর নাম ধলেশ্বরী।', ev: [], ...nusrat, cue: { stage: { stretch: 0.2, poses: { hero: 'recite' } } } },
        { text: 'গলাটা এখনো একটু কাঁপে। তবু লাইনটা বের হলো।', ev: ['nhs-social-anxiety'], cue: { view: 'face', ease: 4, physiology: calm } },
        { text: 'বোর্ডের নদীতে ঢেউ উঠল। নৌকাটা চলল।', ev: [], cue: { view: 'board', ease: 6, stage: { glow: ['river'], stretch: 0.05, stare: 0.4 } } },
        { text: 'জুঁই হাসে। নাঈমও শোনে।', ev: [], cue: { view: 'heads', ease: 5, stage: { stretch: 0, poses: { hero: 'recite', near: 'notice', by: 'listen' } } } },
        { text: 'ভয় পুরো যায়নি। কিন্তু সে আর একা নয়, থেমেও নেই।', ev: ['nhs-social-anxiety'], cue: { view: 'wide', ease: 6 } },
        { text: 'তোমার প্রথম মানুষটা কে? আজ তাকে শুধু একটা লাইন বলো।', ev: ['nice-cg159-young'], cue: { ...back('through', { glow: ['river'], stretch: 0 }), ease: 6 } },
      ],
    },
  ],
  casting: { chamber: { hero: 'nusrat', near: 'salma' } },
  keyTerms: [
    { term: 'সামাজিক ভয়', en: 'Social anxiety', meaning: 'মানুষের সামনে কথা বলা, খাওয়া বা দাঁড়ানো নিয়ে এমন ভয়, যা অনেক দিন থাকে আর জীবন আটকে দেয়। শুধু লাজুক স্বভাব নয়।', evidence: ['nhs-social-anxiety'] },
    { term: 'ধাপে ধাপে মুখোমুখি হওয়া', en: 'Step by step exposure', meaning: 'ভয়ের কাজটাকে ছোট ভাগে ভেঙে সবচেয়ে সহজটা দিয়ে শুরু করা, আরাম এলে পরের ধাপে যাওয়া।', evidence: ['nice-cg159-young', 'nhs-social-anxiety'] },
  ],
  checks: [
    { id: 'q1', question: 'সবার সামনে মনে হলো, সবাই তোমার ভুল গুনছে। আসলে কী হয়?', options: ['সবাই সত্যিই গুনছে', 'বেশির ভাগ মানুষ নিজের ভাবনায় থাকে', 'সবাই হাসতে চায়'], answer: 1, explain: 'আমরা যতটা ভাবি, অন্যরা আমাদের ততটা খেয়াল করে না।', scene: 'ae-heads', evidence: ['gilovich-2000'] },
    { id: 'q2', question: 'লোকের সামনে কথা বলতে ভয় লাগলে কোনটা দিয়ে শুরু করবে?', options: ['আর কোনো দিন সামনে যাব না', 'আগে একজনকে একটা লাইন শোনাব', 'প্রথম দিনেই পুরো স্কুলের সামনে'], answer: 1, explain: 'ছোট ধাপে এগোলে ভয়ের জায়গাটা একটু একটু করে ছোট হতে পারে।', scene: 'ae-steps', evidence: ['nice-cg159-young', 'nhs-social-anxiety'] },
  ],
  summary: [
    { text: 'মাথা চোখকে বিপদ ভাবে। তাই গলা কাঁপে।', still: 'ae-class-4' },
    { text: 'সবাই নিজের ভাবনায় ব্যস্ত।', still: 'ae-heads-2' },
    { text: 'একজন, তারপর তিনজন, তারপর ক্লাস।', still: 'ae-steps-3' },
    { text: 'লজ্জা নয়, পাশে দাঁড়ান। একটা লাইনই যথেষ্ট।', still: 'ae-teacher-2' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'বড় চোখ, মাথার ওপরের মেঘ আর আলোর গোল মনের ছবি, মস্তিষ্কের ভেতরের সত্যিকার ছবি নয়।',
    'ক্লাসে কেউ তাকে নিয়ে হাসে না। সত্যিই যদি কেউ হাসে বা অপমান করে, সেটা বুলিং, তার জন্য আলাদা গল্প আছে।',
    'ধাপগুলোর গতি একেকজনের একেক রকম। খুব ভয় হলে মনোবিজ্ঞানীর সঙ্গে ধাপ সাজানো ভালো। এই অংশ বিশেষজ্ঞ আগে দেখবেন।',
    'বিয়ের প্রশ্নে কারও বিয়ে করা বা না করা নিয়ে কোনো মত দেওয়া হয়নি।',
    'লোকে কম খেয়াল করে, এই কথাটা বিদেশি শিক্ষার্থীদের ওপর গবেষণা থেকে। সব জায়গায় একই রকম, এমন দাবি নেই।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'নুসরাতের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-24', note: 'বিয়েবাড়ির ভিড়ে বুক, মুখ আর গলার টান ভেতর থেকে দেখা যায়। ছবি রোগীদের কথা ও মাপা গবেষণার সঙ্গে মেলানো। কোনো বিশেষজ্ঞ দেখেননি।' }],
};
