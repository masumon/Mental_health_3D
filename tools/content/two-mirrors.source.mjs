// Raju, fourteen, and Meem, thirteen, one house with two mirrors: a voice that breaks, a first period, and a river in the glass. Bodies change only as a clothed line drawing.
import { calm, inner, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const child = { ...inner, who: 'hero' }, sister = { ...inner, who: 'by' }, meem = { voice: 'other', who: 'near' }, ma = { voice: 'companion', who: 'near' }, father = { voice: 'other', who: 'baba' }, guest = { voice: 'other', who: 'atithi' }, doctor = { voice: 'other', who: 'doctor' };
const teen = { age: 'teen' };
/** Who is in the room: in the morning only the two at their mirrors, then the family; in the afternoon the girl with her mother. */
const two = { away: ['near', 'baba', 'atithi'] }, home = { away: ['baba', 'atithi'] }, visit = { away: ['near', 'baba'] }, talk = { away: ['by', 'baba'] }, bus = { away: ['near', 'boy', 'reader', 'girl'] };

export default {
  schemaVersion: '1.1.0', id: 'two-mirrors', version: '0.2.0',
  title: 'দুই আয়না', subtitle: 'কৈশোরে শরীর আর মন, রাজু ও মীমের চোখে',
  audience: '১০ থেকে ১৯ বছরের ছেলেমেয়ে, তাদের মা-বাবা, আর যাঁদের ঘরে এই বয়সের কেউ আছে',
  ages: ['teen', 'adult'],
  contentNote: 'মাসিক, গলা ভাঙা, চেহারা নিয়ে কটু কথা, আর বাসে একজনের খারাপ কথার দৃশ্য আছে। কেউ কাউকে ছোঁয় না। শরীর দেখানো হয় শুধু পোশাক পরা একটা রেখার ছবিতে।',
  objectives: ['কৈশোরে শরীর আর মেজাজ কেন বদলায়, দেখা', 'মাসিক, গলা ভাঙা বা চেহারার কথায় লজ্জা না পেয়ে প্রশ্ন করা', 'খারাপ কথা বা ছোঁয়ায় দোষ কার, আর কাকে বলতে হয়, জানা'],
  disclaimer: 'এটি বোঝার জন্য তৈরি গল্প। চিকিৎসার বিকল্প নয়।',
  scenes: [
    {
      id: 'kb-mirrors', title: 'এক বাড়ি, দুই আয়না', beat: 'onset', lens: 'outside', setting: 'any',
      state: start('ayna', 'wide', { ...two, stretch: 0, poses: { hero: 'stand', by: 'bagHeld' } }),
      segments: [
        { text: 'সকাল। এক বাড়ি, দুটো আয়না।', ev: [] },
        { text: 'রাজুর বয়স চৌদ্দ। আজ গলাটা অন্য কারও মতো শোনাল।', ev: [], cue: { view: 'face', ease: 5, stage: { poses: { hero: 'voice', by: 'bagHeld' } } } },
        { text: 'এটা কি আমার গলা?', ev: [], ...child, cue: { ease: 3, stage: { thoughts: ['আমার গলা?'] } } },
        { text: 'মীমের তেরো। এই সপ্তাহে তার প্রথম মাসিক হয়েছে।', ev: [], cue: { view: 'her', ease: 5, stage: { thoughts: [] } } },
        { text: 'কেউ যেন টের না পায়।', ev: [], ...sister, cue: { ease: 3 } },
        { text: 'দুজনেই ভাবছে, এমন শুধু আমার হচ্ছে।', ev: [], cue: { view: 'mirrors', ease: 6, stage: { stretch: 0.3 } } },
      ],
    },
    {
      id: 'kb-voice', title: 'ভাঙা গলা', beat: 'thoughts', lens: 'inside', setting: 'any',
      state: start('klas', 'front', { stretch: 0, stare: 0, poses: { hero: 'recite' } }, { physiology: rising }),
      segments: [
        { text: 'ক্লাসে কবিতা পড়ছে রাজু। মাঝখানে গলাটা ভেঙে গেল।', ev: [] },
        { text: 'কয়েকজন হেসে উঠল।', ev: [], cue: { view: 'class', ease: 4, stage: { stare: 0.7, stretch: 0.12, poses: { hero: 'voice' } } } },
        { text: 'আর কোনো দিন জোরে পড়ব না।', ev: [], ...child, cue: { view: 'face', ease: 4, stage: { thoughts: ['সবাই হাসছে'], poses: { hero: 'voice' } } } },
        { text: 'তার ভেতরে তখন এই ছবি। ছোট একটা নৌকা, বড় ঢেউ।', ev: [], cue: { view: 'wide', ease: 6, stage: { place: 'nouka', away: ['near'], stretch: 0.85, stare: 0, thoughts: [], poses: { hero: 'gaze' } } } },
        { text: 'আমি কি স্বাভাবিক?', ev: [], ...child, cue: { view: 'face', ease: 5, stage: { thoughts: ['আমি কি স্বাভাবিক?'] } } },
        { text: 'একটু দূরে তাকাও। এই বয়সের সবাই একই নদীতে।', ev: ['raisingchildren-puberty'], cue: { view: 'ahead', ease: 7, stage: { thoughts: [], stretch: 0.55, glow: ['sobai'] } } },
      ],
    },
    {
      id: 'kb-body', title: 'শরীর কেন বদলায়', beat: 'body', lens: 'inside', setting: 'any',
      state: start('ayna', 'over', { ...two, stretch: 0.3, poses: { hero: 'stand', by: 'stand' } }, { physiology: calm }),
      segments: [
        { text: 'মাথার ভেতর থেকে একটা খবর যায়। তখন শরীর বদলাতে শুরু করে।', ev: ['raisingchildren-puberty', ...sourcesOf('slow-hormones')], cue: moment('slow-hormones', { ...teen, highlight: ['hypothalamus', 'pituitary'], labels: ['pituitary'], paths: [] }) },
        { text: 'মেয়েদের বেশির ভাগ শুরু হয় আট থেকে তেরোয়, ছেলেদের নয় থেকে চৌদ্দয়।', ev: ['raisingchildren-puberty'], cue: leave('over', { stretch: 0.3, glow: ['grow'], poses: { hero: 'stand', by: 'stand' } }, { ...teen, ease: 6 }) },
        { text: 'লম্বা হওয়া, বেশি ঘাম, মুখে ব্রণ। সবই বড় হওয়ার চিহ্ন।', ev: ['raisingchildren-puberty'], cue: { view: 'glass', ease: 6 } },
        { text: 'গলার ভেতরের যন্ত্রটাও বড় হয়। তাই গলা ভাঙে, পরে ভারী হয়ে থামে।', ev: ['raisingchildren-puberty'], cue: { view: 'face', ease: 5, stage: { poses: { hero: 'voice', by: 'stand' } } } },
        { text: 'মেয়েদের মাসিক শুরু হয়। সাধারণত থাকে দুই থেকে সাত দিন।', ev: ['nhs-wales-periods'], cue: { view: 'glass2', ease: 6, stage: { poses: { hero: 'stand', by: 'stand' } } } },
        { text: 'কারও একটু আগে, কারও একটু পরে। কেউ পিছিয়ে নেই।', ev: ['raisingchildren-puberty', 'nhs-puberty'], cue: { view: 'over', ease: 6 } },
      ],
      interaction: {
        type: 'recognise', prompt: 'কোনটা নিয়ে তোমার চিন্তা হয়?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবে, কোথাও রাখা হয় না।',
        options: [
          { text: 'মুখে ব্রণ', cue: { view: 'glass', stage: { glow: ['grow'] } }, reply: 'এই বয়সে ত্বকে তেল বেশি হয়, তাই ব্রণ ওঠে। তুমি নোংরা নও।', evidence: ['raisingchildren-puberty'] },
          { text: 'গলা ভেঙে যায়', cue: { view: 'face', stage: { poses: { hero: 'voice', by: 'stand' } } }, reply: 'গলাটা বড় হচ্ছে। ভাঙা একসময় থামে। জোরে পড়া ছেড়ো না।', evidence: ['raisingchildren-puberty'] },
          { text: 'মাসিক নিয়ে লজ্জা', cue: { view: 'her', stage: { poses: { hero: 'stand', by: 'bagHeld' } } }, reply: 'মাসিক স্বাভাবিক, লুকানোর কিছু নয়। মা, বোন বা ম্যাডামকে জিজ্ঞেস করা যায়।', evidence: ['unicef-bd-periods-2022'] },
          { text: 'একটুতেই রাগ বা কান্না', cue: { view: 'mirrors', stage: { glow: [], stretch: 0.6 } }, reply: 'মনও এখন বদলাচ্ছে। কদিনে হালকা না হলে বিশ্বাসের একজনকে বলো।', evidence: ['raisingchildren-puberty', 'nhs-low-mood', 'rcn-teen-moods'] },
        ],
      },
    },
    {
      id: 'kb-brain', title: 'এক মিনিটের থামা', beat: 'clear-thinking', lens: 'inside', setting: 'any',
      state: start('ayna', 'pair', { ...home, stretch: 0.3, poses: { hero: 'stand', by: 'stand', near: 'standing' } }, { physiology: rising }),
      segments: [
        { text: 'কয়টা বাজে, দেখেছিস? স্কুলে যাবি না?', ev: [], ...ma },
        { text: 'সব সময় শুধু বকো! আমাকে একা থাকতে দাও!', ev: [], ...child, cue: { view: 'face', ease: 3, stage: { stretch: 0.9 } } },
        { text: 'রাগটা উঠল ঢেউয়ের মতো। কথাটা বেরিয়ে গেল তার আগেই।', ev: sourcesOf('anger-rises'), cue: moment('anger-rises', teen) },
        { text: 'থামতে সাহায্য করে কপালের পেছনের এই অংশ। এটা তৈরি হয় শেষের দিকে।', ev: ['nimh-teen-brain', ...sourcesOf('second-look')], cue: moment('second-look', teen) },
        { text: 'তাই এই বয়সে একটু সময় লাগে। এক মিনিট, একটা লম্বা শ্বাস।', ev: ['nimh-teen-brain', ...sourcesOf('slow-breath')], cue: moment('slow-breath', teen) },
        { text: 'তুমি খারাপ হয়ে যাওনি। ভেতরের ব্রেকটা এখনো তৈরি হচ্ছে।', ev: ['nimh-teen-brain'], cue: leave('glass', { stretch: 0.6, poses: { hero: 'stand', by: 'stand' } }, { ...teen, ease: 6 }) },
      ],
      interaction: {
        type: 'settle', prompt: 'রাজুর সঙ্গে ধীরে শ্বাস ছাড়ো। আয়নার ঢেউ নামুক।',
        done: 'ঢেউ নেমেছে। এবার কথাটা শান্ত গলায় বলা যায়।',
        note: 'জোর করে শ্বাস নিতে হবে না। মাথা ঘুরলে থামো।',
        rates: [104, 96, 88, 80, 74],
        cue: { view: 'glass', stage: { stretch: 0.05, poses: { hero: 'stand', by: 'stand' } } },
      },
    },
    {
      id: 'kb-looks', title: 'আয়নার চারপাশে', beat: 'aftermath', lens: 'outside', setting: 'any',
      state: start('ayna', 'room', { away: [], stretch: 0.1, poses: { hero: 'stand', by: 'stand', near: 'standing' } }),
      segments: [
        { text: 'দুজনেরই মেজাজ বেড়ে গেছে।', ev: [], ...father },
        { text: 'মেয়ে তো কালো হয়ে গেছে। মোটাও হয়েছে।', ev: [], ...guest, cue: { view: 'guest', ease: 4, stage: { ...visit, stretch: 0.5 } } },
        { text: 'এমন কথা অনেক মেয়ে শোনে, আপন মানুষের মুখেও।', ev: ['anchal-2022'], cue: { view: 'her', ease: 5, stage: { poses: { hero: 'stand', by: 'bagHeld' } } } },
        { text: 'ঠাট্টা করে বললেও কথাটা মনে লেগে থাকে।', ev: ['youngminds-body-image'], ...sister, cue: { ease: 4 } },
        { text: 'ফোনে সবাই নিখুঁত। ওসব ছবি বেছে নেওয়া, ঘষামাজা করা।', ev: ['youngminds-body-image', 'unicef-body-image'], cue: { view: 'mirrors', ease: 6, stage: { ...two, glow: ['chobi'], stretch: 0.7 } } },
        { text: 'ওর চেহারা নিয়ে কথা থাক, আপা। ও কী ভালো আঁকে, দেখেছেন?', ev: ['unicef-body-image'], ...ma, cue: { view: 'ma', ease: 5, stage: { away: ['baba'], glow: [], stretch: 0.3 } } },
        { text: 'গায়ের রং বা ওজন দিয়ে মানুষ মাপা যায় না।', ev: [], cue: { view: 'glass2', ease: 6, stage: { ...two, stretch: 0.12, poses: { hero: 'stand', by: 'stand' } } } },
      ],
    },
    {
      id: 'kb-road', title: 'ফেরার বাস', beat: 'urge', lens: 'inside', setting: 'urban',
      state: start('bus', 'wide', { ...bus, stretch: 0, stare: 0.4, poses: { hero: 'bagSit', across: 'sit' } }, { physiology: rising }),
      segments: [
        { text: 'বাসে বাড়ি ফিরছে মীম। ওপাশের লোকটা তাকিয়েই আছে।', ev: [], cue: { ease: 5, stage: { stare: 1 } } },
        { text: 'একটা খারাপ কথা বলল। তারপর হাসল।', ev: [], cue: { view: 'chest', ease: 4 } },
        { text: 'চারপাশ সরু হয়ে আসে। ব্যাগটা বুকে চেপে ধরে সে।', ev: [], cue: { view: 'window', ease: 5, narrow: 0.6, stage: { stretch: 0.6 } } },
        { text: 'আমি কি কিছু করেছি?', ev: [], ...child, cue: { view: 'face', ease: 4, stage: { thoughts: ['আমার দোষ?'] } } },
        { text: 'না। দোষ যে করে, তার। পোশাকের নয়, তোমারও নয়।', ev: [], cue: { ease: 5, narrow: 0.3, stage: { thoughts: [], stare: 0.3 } } },
        { text: 'অনেক মেয়ে এই ভয় নিয়ে পথে বের হয়। তুমি একা নও।', ev: ['aachol-transport-2022'], cue: { view: 'out', ease: 6, narrow: 0, stage: { stretch: 0.2 } } },
        { text: 'একজন উঠে এসে পাশে বসলেন। আমি আছি। কোথায় নামবে?', ev: ['stopbullying-kids'], ...ma, cue: { view: 'beside', ease: 5, physiology: calm, stage: { away: ['boy', 'reader', 'girl'], stretch: 0, stare: 0, poses: { hero: 'toLeft', across: 'doze', near: 'toRight' } } } },
        { text: 'নিরাপদ না লাগলে সরে বসো, পাশের কাউকে ডাকো। বাড়ি ফিরে একজনকে বলো।', ev: ['stopbullying-kids'], cue: { view: 'wide', ease: 6 } },
      ],
    },
    {
      id: 'kb-mother', title: 'আমারও এমন হয়েছিল', beat: 'belief', lens: 'outside', setting: 'any',
      state: start('bichana', 'wide', { ...talk, stretch: 0.6, poses: { hero: 'bagSit', near: 'toRight' } }, { physiology: rising }),
      segments: [
        { text: 'ব্যাগটা এখনো বুকে। মা পাশে এসে বসলেন।', ev: [] },
        { text: 'মা, সবাই বলে মাসিক অপবিত্র, কাউকে বলতে নেই।', ev: [], ...child, cue: { view: 'her', ease: 4, stage: { poses: { hero: 'tellLeft', near: 'toRight' } } } },
        { text: 'আমারও এমন হয়েছিল। জিজ্ঞেস করো, লজ্জা নেই।', ev: [], ...ma, cue: { view: 'ma', ease: 5, stage: { stretch: 0.25 } } },
        { text: 'মাসিক শরীরের স্বাভাবিক কাজ। এতে লজ্জার কিছু নেই।', ev: ['unicef-bd-periods-2022'], cue: { view: 'pair', ease: 5, physiology: calm } },
        { text: 'নামাজ-রোজার নিয়ম যার যার ধর্মে আছে। তাতে মেয়েটা ছোট হয় না।', ev: [], cue: { view: 'glass', ease: 6 } },
        { text: 'বাসের কথাটাও সে বলল। ভালো করেছিস, দোষ তোর নয়।', ev: ['stopbullying-kids', 'childline-bullying-about'], ...ma, cue: { view: 'pair', ease: 5, stage: { stretch: 0.12 } } },
        { text: 'আমার গলাও ভেঙেছিল, রাজু। আয়, তুইও বস।', ev: [], ...father, cue: { view: 'all', ease: 6, stage: { away: [], stretch: 0.06, poses: { hero: 'toRight', near: 'sit', by: 'stand', baba: 'stand' } } } },
      ],
      interaction: {
        type: 'say', prompt: 'এই বয়সের ভাই, বোন বা বন্ধুকে কোনটা বলবে?',
        options: [
          { text: 'মোটা হচ্ছিস, কম খা।', fits: false, cue: { view: 'her', stage: { ...talk, stretch: 0.7, poses: { hero: 'bagSit' } } }, reply: 'ওজন নিয়ে কথা, ভালোর জন্য বললেও, মনে লেগে থাকে।', evidence: ['youngminds-body-image'] },
          { text: 'আমারও এমন হয়েছিল।', fits: true, cue: { view: 'pair', stage: { ...talk, stretch: 0.05, poses: { hero: 'toLeft', near: 'toRight' } } }, reply: 'সে বুঝল, এমন শুধু তার নয়। এবার প্রশ্ন করা সহজ।', evidence: ['raisingchildren-puberty'] },
          { text: 'এসব মুখে আনতে নেই।', fits: false, cue: { view: 'glass', stage: { ...talk, stretch: 0.7, poses: { hero: 'bagSit' } } }, reply: 'চুপ করালে সে একা হয়ে যায়, ভুল কথাটাই সত্যি ভেবে নেয়।', evidence: ['unicef-bd-periods-2022'] },
          { text: 'কিছু লাগলে বলিস, আমি আছি।', fits: true, cue: { view: 'ma', stage: { ...talk, stretch: 0.05, poses: { hero: 'toLeft', near: 'toRight' } } }, reply: 'জোর করলে না, পাশে থাকলে। সে নিজের সময়ে বলতে পারবে।', evidence: ['nhs-helping-others'] },
        ],
      },
    },
    {
      id: 'kb-steps', title: 'নিজের যত্ন', beat: 'steps', lens: 'outside', setting: 'any',
      state: start('bichana', 'wide', { ...talk, stretch: 0.45, poses: { hero: 'sit', near: 'toRight' } }, { physiology: calm }),
      segments: [
        { text: 'তেরো থেকে আঠারো বছরে রোজ আট থেকে দশ ঘণ্টা ঘুম লাগে।', ev: ['cdc-sleep'] },
        { text: 'মাসিকের কদিন আগে মন খারাপ বা রাগ হয়? দুই মাস তারিখ লিখে দেখো।', ev: ['nhs-pms', 'nhsinform-pms', 'nhs-pmdd'], cue: { view: 'diary', ease: 5, stage: { glow: ['diary'] } } },
        { text: 'মাসিক শুরু হলে অনেকের মন আবার হালকা হয়।', ev: ['nhsinform-pms'], cue: { view: 'things', ease: 6, stage: { glow: [] } } },
      ],
      interaction: {
        type: 'touch', prompt: 'চারটা জিনিস ছুঁয়ে দাও। আয়নার ঢেউ শান্ত হোক।',
        note: 'সব একদিনে নয়। আজ একটা দিয়ে শুরু করলেও হয়।',
        done: 'আয়নায় নদীটা এখন শান্ত।',
        cue: { view: 'things', stage: { glow: ['kapor', 'ball'], poses: { hero: 'sit' } } },
        from: { stretch: 0.45 },
        spots: [
          { mark: 'kapor', name: 'পরিষ্কার প্যাড বা কাপড়', reply: 'কাপড় হলে ভালো করে ধুয়ে, পুরো শুকিয়ে নাও। না হলে সংক্রমণ হতে পারে।', evidence: ['unicef-bd-periods-2022'], cue: { view: 'kapor' } },
          { mark: 'diary', name: 'তারিখের খাতা', reply: 'কবে শুরু, কেমন লাগল। দরকার হলে ডাক্তারকেও দেখানো যায়।', evidence: ['nhs-pms', 'nhs-pmdd'], cue: { view: 'diary' } },
          { mark: 'plate', name: 'পেট ভরে খাবার', reply: 'শরীর বাড়ছে, তার খাবার চাই। রোগা হতে খাওয়া বাদ দিয়ো না।', evidence: ['raisingchildren-puberty', 'unicef-body-image'], cue: { view: 'plate' } },
          { mark: 'ball', name: 'খেলা আর বন্ধু', reply: 'মাসিকেও হালকা খেলা চলে। পেটব্যথা কমতেও পারে।', evidence: ['nhs-wales-periods'], cue: { view: 'ball' } },
        ],
      },
    },
    {
      id: 'kb-help', title: 'কখন সাহায্য লাগে', beat: 'help', lens: 'outside', setting: 'any',
      state: start('chamber', 'wide', { poses: {} }),
      segments: [
        { text: 'এক-দুই ঘণ্টা পরপর প্যাড ভিজে যায়? সাত দিনের বেশি চলে? খুব ব্যথা? দেখিয়ে নাও।', ev: ['nhs-heavy-periods'], ...doctor, cue: { view: 'doctor' } },
        { text: 'আট বছরের আগে শুরু হলে, বা পনেরোতেও শুরু না হলে ডাক্তার দেখাও।', ev: ['nhs-puberty'], ...doctor, cue: { view: 'talk' } },
        { text: 'প্রায় কিছুই খাচ্ছ না, বা মন খারাপ দুই সপ্তাহের বেশি? দেরি না করে বলো।', ev: ['nhs-eating', 'nhs-low-mood', 'nhs-child-depression'], cue: { view: 'face' } },
        { id: 'kb-help-3b', text: 'এ বয়সের মনের কষ্ট ফেলে রাখলে বড় হয়েও তার ছাপ থাকতে পারে।', ev: ['who-adolescent-2025'], cue: { view: 'pair' } },
        { text: 'মনোবিজ্ঞানী, কাছের হাসপাতালের ডাক্তার বা কৈশোরবান্ধব কর্নার দিয়ে শুরু করা যায়।', ev: ['unicef-bd-afhs-2021', 'nhs-child-depression'], cue: { view: 'pair' } },
        { text: 'কারও ছোঁয়া বা কথায় খারাপ লাগলে, সেটা তোমার দোষ নয়। বিশ্বাসের একজনকে বলো।', ev: ['bd-1098', 'stopbullying-kids', 'childline-sexual-abuse'], cue: { view: 'door', stage: { glow: ['door'] } } },
        { text: 'বিয়ের চাপ এলেও ফোন করা যায়। ১০৯৮, শিশুদের জন্য, দিনরাত, বিনা খরচে।', ev: ['bd-1098', 'bd-child-marriage-2017'], cue: { ease: 4 } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { view: 'pair', overlay: 'alone', stage: { glow: [] } } },
        { text: 'এখনই বিপদ হলে পাশের মানুষকে ডাকো, আর ফোন করো ৯৯৯।', ev: ['bd-999', 'nhs-suicidal-thoughts'], cue: { overlay: 'emergency' } },
      ],
    },
    {
      id: 'kb-close', title: 'বৈঠা দুজনের হাতে', beat: 'hope', lens: 'outside', setting: 'any',
      state: start('nouka', 'side', { stretch: 0.3, poses: { hero: 'row', near: 'rowLeft' } }),
      segments: [
        { text: 'সেই নৌকা। এবার বৈঠা দুজনের হাতে।', ev: [], cue: { ease: 5, stage: { stretch: 0.15 } } },
        { text: 'গলা এখনো ভাঙে। কবিতাটা আজ তবু শেষ করেছি।', ev: [], ...child, cue: { view: 'face', ease: 5 } },
        { text: 'ঢেউ আবার আসবে। এবার জানি, কাকে ডাকব।', ev: [], ...meem, cue: { view: 'near', ease: 5 } },
        { text: 'তোমার বয়সের সবাই এই নদীতে। কেউ একটু আগে, কেউ একটু পরে।', ev: ['raisingchildren-puberty'], cue: { view: 'far', ease: 7, stage: { glow: ['sobai'], stretch: 0.08 } } },
        { text: 'তোমার শরীর ভুল করছে না। সে বড় হচ্ছে।', ev: ['raisingchildren-puberty'], cue: { view: 'two', ease: 6 } },
        { text: 'আজ কোন প্রশ্নটা কাকে জিজ্ঞেস করবে?', ev: [], cue: { view: 'wide', ease: 6 } },
      ],
    },
  ],
  casting: { klas: { three: 'shihab', hero: 'raju' }, bus: { hero: 'meem', near: 'salma', across: 'selim' }, chamber: { hero: 'meem', near: 'khala' } },
  keyTerms: [
    { term: 'বয়ঃসন্ধি', en: 'Puberty', meaning: 'শিশুর শরীর বড়দের মতো হতে শুরু করার সময়। মস্তিষ্ক থেকে সংকেত গিয়ে এটা শুরু হয়। সবার একই বয়সে হয় না।', evidence: ['raisingchildren-puberty'] },
    { term: 'মাসিকের আগের মন খারাপ', en: 'Premenstrual syndrome', meaning: 'মাসিকের আগে মেজাজ, ঘুম বা শরীরে বদল, যা মাসিক শুরু হলে সাধারণত কমে। খুব বেশি কষ্ট হলে ডাক্তার দেখানো দরকার।', evidence: ['nhs-pms', 'nhsinform-pms', 'nhs-pmdd'] },
  ],
  checks: [
    { id: 'q1', question: 'এই বয়সে রাগের মাথায় কথা আগে বেরিয়ে যায় কেন?', options: ['ছেলেমেয়েরা বেয়াদব বলে', 'থামতে সাহায্য করা অংশটা এখনো তৈরি হচ্ছে বলে', 'মাথায় সমস্যা আছে বলে'], answer: 1, explain: 'কপালের পেছনের অংশ তৈরি হয় শেষের দিকে। তাই একটু থেমে নেওয়া ভালো।', scene: 'kb-brain', evidence: ['nimh-teen-brain'] },
    { id: 'q2', question: 'বাসে কেউ খারাপ কথা বললে দোষ কার?', options: ['যে বাসে উঠেছে, তার', 'যে বলেছে, তার', 'পোশাকের'], answer: 1, explain: 'দোষ যে করে, তার। সরে বসা, কাউকে ডাকা আর পরে বিশ্বাসের একজনকে বলা, এগুলো সাহায্য করে।', scene: 'kb-road', evidence: ['stopbullying-kids'] },
  ],
  summary: [
    { text: 'শরীর বদলানো মানে বড় হওয়া।', still: 'kb-body-3' },
    { text: 'রাগ উঠলে এক মিনিট, একটা লম্বা শ্বাস।', still: 'kb-brain-6' },
    { text: 'মাসিক স্বাভাবিক। প্রশ্ন করতে লজ্জা নেই।', still: 'kb-mother-4' },
    { text: 'দোষ যে করে, তার। বিশ্বাসের একজনকে বলো।', still: 'kb-road-7' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'শরীরের বদল দেখানো হয়েছে শুধু পোশাক পরা একটা রেখার ছবিতে। খোলা শরীর, পোশাক বদলানো বা রক্তের দাগ কোথাও নেই।',
    'বাসের দৃশ্যে লোকটা দূরের আসনেই থাকে, কাউকে ছোঁয় না। কী বলেছে, সেটাও শোনানো হয়নি।',
    'আয়নার নদী আর নৌকা মনের ছবি, মস্তিষ্কের ভেতরের সত্যিকার ছবি নয়।',
    'গায়ের রং ও ওজনের কটু কথা রাখা হয়েছে শুধু কষ্টটা দেখাতে। পরের লাইনেই মা থামান।',
    'কৈশোরবান্ধব কর্নার সব হাসপাতালে খোলা আছে কি না, প্রকাশের আগে মিলিয়ে নিতে হবে।',
    'বয়সের সীমা, রক্তপাতের মাত্রা আর কখন ডাক্তার, এগুলো বিদেশি নির্দেশিকা থেকে নেওয়া। দেশের বিশেষজ্ঞকে দেখাতে হবে।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'রাজু ও মীমের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: kb-help-3b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }],
};
