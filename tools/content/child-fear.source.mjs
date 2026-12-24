// Topic T14, docs/topics/T14.md: a small child's fear and anger, watched together with a grown-up.
// A bird, a cloud, an ember and a little guard show what a seven year old can point at. Twice, for one short line each, the picture goes inside: a quick heart, then the stomach. Nothing else of her is opened; the grown-up finds the rest from the last page (`more` in topics.json).
import { back, calm, chest, high, into, rising, start } from './shared.mjs';

const tuni = { voice: 'inner', who: 'hero' };
const baba = { voice: 'companion', who: 'near' };
const dadi = { voice: 'other', who: 'by' };
const ma = { voice: 'companion', who: 'kache' };
const doctor = { voice: 'other', who: 'doctor' };

/** Her stomach, and nothing else of the belly. */
const tummy = { ...chest, 'heart-ventricles': 'ghost', 'heart-atria': 'ghost', stomach: 'solid' };
const alone = { away: ['near', 'up', 'by'] };
/** At the school gate mother is in three places: beside her, on her knees, and on the lane. */
const gate = (who) => ({ away: ['ma', 'kache', 'dure'].filter((x) => x !== who) });
const together = { away: ['up', 'by'], poses: { hero: 'toLeft', near: 'toRight' } };

export default {
  schemaVersion: '1.1.0',
  id: 'child-fear',
  version: '0.4.0',
  title: 'টুনির ঘরে ছায়া',
  subtitle: 'ছোটদের ভয় ও রাগ, মা-বাবার সঙ্গে বসে দেখার গল্প',
  audience: '৫ থেকে ৯ বছরের শিশু, সঙ্গে একজন বড় মানুষ',
  ages: ['child'],
  contentNote: 'অন্ধকার ঘরে একটা ছায়া আছে। সেটা একটা জামা, গল্পেই দেখা যাবে। শিশুকে পাশে নিয়ে দেখুন।',
  objectives: ['ভয় আর রাগ সবারই হয়, আসে আবার যায়, এটা দেখা', 'ভয় পেলে শরীরে কী হয়, ছবিতে চেনা', 'ভয় পেলে কাকে বলতে হয় আর একসঙ্গে কী করা যায়, জানা', 'মাকে ছাড়তে ভয় আর বিছানা ভেজানো শিশুর দোষ নয়, এটা বোঝা'],
  disclaimer: 'এটি বোঝার জন্য তৈরি গল্প। চিকিৎসার বিকল্প নয়।',
  scenes: [
    {
      id: 'cf-onset', title: 'বাতি নিভে গেল', beat: 'onset', lens: 'outside', setting: 'rural',
      state: start('tuni', 'wide', { ...alone, stretch: 0.25, poses: { hero: 'sit' }, glow: ['candle'] }),
      segments: [
        { text: 'রাতে কারেন্ট গেছে। ঘরে একটা মোমবাতি।', ev: [] },
        { text: 'টুনির বয়স সাত।', ev: [], cue: { view: 'face', ease: 4 } },
        { text: 'দেয়ালে ওটা কী নড়ে?', ev: [], ...tuni, cue: { view: 'shadow', ease: 5, physiology: rising, stage: { stretch: 0.7, poses: { hero: 'startle' }, glow: [] } } },
        { text: 'টুনি কাঁথাটা বুকে টেনে নেয়।', ev: [], cue: { view: 'chest', physiology: high, stage: { stretch: 0.85, poses: { hero: 'storm' } } } },
        { text: 'এই বয়সে অনেক শিশুই অন্ধকারে ভয় পায়।', ev: ['nhs-child-anxiety'], cue: { view: 'wide', ease: 5 } },
      ],
    },
    {
      id: 'cf-body', title: 'বুকের ভেতর পাখি', beat: 'body', lens: 'inside', setting: 'rural',
      state: start('tuni', 'chest', { ...alone, stretch: 0.9, poses: { hero: 'storm' }, glow: ['bird'] }, { physiology: high }),
      segments: [
        { text: 'বুকের ভেতর যেন ছোট্ট একটা পাখি ডানা ঝাপটায়।', ev: ['openstax-ans', 'nhs-palpitations'] },
        { text: 'ভয় পেলে শরীর দৌড়ানোর জন্য তৈরি হয়।', ev: ['openstax-ans'], cue: { view: 'face' } },
        { text: 'রক্তে মেশে অ্যাড্রিনালিন নামের এক বার্তা।', ev: ['openstax-adrenal'], cue: { view: 'chest', stage: { glow: [], stretch: 0.3, poses: { hero: 'sit' } } } },
        { id: 'cf-body-3b', text: 'বুক তাই জোরে চলে।', ev: ['openstax-adrenal'], cue: { ...into('chest', chest, { glow: [] }), physiology: high } },
        { text: 'পেটটাও মোচড় দেয়।', ev: ['nhs-child-anxiety-disorders', 'rch-anxiety'], cue: back('chest', { poses: { hero: 'belly' } }) },
        { id: 'cf-body-4b', text: 'এটা বাহানা নয়।', ev: ['nhs-child-anxiety-disorders', 'rch-anxiety'], cue: into('chest', tummy) },
      ],
      interaction: {
        type: 'recognise', prompt: 'ভয় পেলে তোমার কী হয়?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবে, কোথাও রাখা হয় না।',
        options: [
          { text: 'বুক ধুকপুক করে', cue: back('chest', { glow: ['bird'], stretch: 0.9, poses: { hero: 'storm' } }), reply: 'টুনিরও করে। পাখিটা একটু পরে শান্ত হয়।', evidence: ['openstax-ans'] },
          { text: 'পেট ব্যথা করে', cue: back('chest', { glow: [], poses: { hero: 'belly' } }), reply: 'ভয়ে এমন হতে পারে। বারবার হলে মা-বাবাকে বলো।', evidence: ['nhs-child-anxiety-disorders', 'rch-anxiety'] },
          { text: 'কান্না পায়, কাউকে জড়িয়ে ধরি', cue: back('pair', { ...together, glow: [], stretch: 0.5 }), reply: 'খুব ভালো কাজ। ভয় পেলে কারও কাছে যেতে হয়।', evidence: ['nhs-child-anxiety'] },
          { text: 'রাগ হয়', cue: back('chest', { glow: ['ember'], poses: { hero: 'sit' }, stretch: 0.6 }), reply: 'ভয় অনেক সময় রাগ হয়েও বের হয়। সেটা সামনেই দেখবে।', evidence: ['nhs-child-anxiety', 'nhs-child-anger'] },
        ],
      },
    },
    {
      id: 'cf-cloud', title: 'ভয় একটা মেঘ', beat: 'thoughts', lens: 'inside', setting: 'rural',
      state: start('tuni', 'guard', { ...alone, stretch: 1, poses: { hero: 'storm' }, glow: ['cloud'] }, { physiology: high }),
      segments: [
        { text: 'ভয়টা দেখতে কেমন? ছোট একটা মেঘের মতো।', ev: [] },
        { text: 'ওটা যদি আমার কাছে আসে?', ev: [], ...tuni, cue: { view: 'face', stage: { thoughts: ['ওটা কে?', 'কাছে আসছে?'] } } },
        { text: 'আমি একা।', ev: [], ...tuni, cue: { stage: { thoughts: ['আমি একা'], poses: { hero: 'gaze' } } } },
        { text: 'ভাবতে ভাবতে মেঘ বড় হয়।', ev: ['rch-anxiety'], cue: { view: 'wide', ease: 5 } },
        { text: 'মেঘ কিন্তু থেমে থাকে না। আসে, আবার সরে যায়।', ev: ['openstax-ans'], cue: { view: 'guard', ease: 5, stage: { thoughts: [], stretch: 0.5 } } },
      ],
    },
    {
      id: 'cf-guard', title: 'মাথার ছোট পাহারাদার', beat: 'body', lens: 'inside', setting: 'rural',
      state: start('tuni', 'guard', { ...alone, stretch: 0.95, poses: { hero: 'gaze' }, glow: ['bell'] }, { physiology: rising }),
      segments: [
        { text: 'মাথার ভেতরে যেন এক ছোট পাহারাদার আছে।', ev: ['fanselow-2018'] },
        { text: 'বিপদ মনে হলেই সে ঘণ্টা বাজায়।', ev: ['fanselow-2018', 'openstax-ans'] },
        { text: 'সে তোমাকে বাঁচাতে চায়।', ev: ['openstax-ans'], cue: { view: 'face' } },
        { text: 'তাড়াহুড়ায় কখনো একটা জামা দেখেও বাজিয়ে দেয়।', ev: ['fanselow-2018', 'nhs-child-anxiety'], cue: { view: 'shadow', ease: 5 } },
        { text: 'তখন আলো নিয়ে দেখতে হয়, বড় কাউকে সঙ্গে নিয়ে।', ev: ['nhs-child-anxiety', 'rch-anxiety'], cue: { view: 'wide', stage: { glow: ['bell', 'candle'] } } },
      ],
    },
    {
      id: 'cf-torch', title: 'চলো একসঙ্গে দেখি', beat: 'companion', lens: 'outside', setting: 'rural',
      state: start('tuni', 'near', { ...together, stretch: 0.8, glow: ['bell'], poses: { hero: 'storm', near: 'toRight' } }, { physiology: rising }),
      segments: [
        { text: 'ভয় পেয়েছ, মা? আমি আছি।', ev: ['nhs-child-anxiety'], ...baba, cue: { view: 'pair', ease: 4 } },
        { text: 'বাবা হাসেন না। বকেনও না।', ev: ['nhs-child-anxiety', 'who-corporal'], cue: { stage: { poses: { hero: 'toLeft', near: 'toRight' }, stretch: 0.6 } } },
        { text: 'চলো, একসঙ্গে দেখি।', ev: ['rch-anxiety'], ...baba, cue: { view: 'near' } },
        { text: 'বাবা টর্চ ধরেন।', ev: [], cue: { view: 'torch', ease: 5, stage: { away: ['near', 'by'], poses: { hero: 'gaze', up: 'guard' }, stretch: 0.35 } } },
        { text: 'ওমা! এটা তো বাবার জামা!', ev: [], ...tuni, cue: { view: 'shirt', ease: 4, physiology: calm, stage: { ...together, stretch: 0.1, glow: [] } } },
        { text: 'ঘণ্টা থামে। পাখিটা ডানা গুটিয়ে বসে।', ev: ['openstax-ans'], cue: { view: 'pair', ease: 5, stage: { ...together, stretch: 0, glow: ['bird'] } } },
      ],
    },
    {
      id: 'cf-anger', title: 'রাগ একটা আগুনের বল', beat: 'body', lens: 'inside', setting: 'rural',
      state: start('tuni', 'chest', { ...together, stretch: 0.9, glow: ['ember'], poses: { hero: 'sit', near: 'sit' } }, { physiology: rising }),
      segments: [
        { text: 'আরেক দিন টুনির খুব রাগ হয়। বুকে ছোট একটা আগুনের বল।', ev: ['nhs-child-anger'] },
        { text: 'রাগ খারাপ নয়। রাগে কাউকে মারা চলে না।', ev: ['nhs-child-anger'], cue: { view: 'face' } },
        { text: 'ভয় বা দুশ্চিন্তা থেকেও রাগ আসে।', ev: ['nhs-child-anger', 'nhs-child-anxiety'], cue: { view: 'pair' } },
        { id: 'cf-anger-3b', text: 'জিনিস ভাঙলে আগে জিজ্ঞেস করুন, কী হয়েছে ওর?', ev: ['nhs-child-anger'], cue: { view: 'near' } },
        { id: 'cf-anger-3c', text: 'শাস্তির ভয়ে শিশু মিথ্যাও বলে। সত্যি বললে তাকে নিরাপদ রাখুন।', ev: ['raisingchildren-lies'], cue: { view: 'pair' } },
        { text: 'মোমবাতি নেভানোর মতো ধীরে ফুঁ দাও।', ev: ['nhs-child-anger', 'nhs-breathing'], ...baba, cue: { view: 'near', stage: { glow: ['ember', 'candle'] } } },
      ],
      interaction: {
        type: 'settle', prompt: 'টুনির সঙ্গে ধীরে ফুঁ দাও। বলটা ছোট হোক।',
        done: 'বলটা এখন ছোট। রাগের কথাটা এবার বলা যায়।',
        note: 'জোরে শ্বাস টানতে হবে না। মাথা ঘুরলে থামো।',
        rates: [104, 96, 88, 80, 74],
        cue: { view: 'chest', stage: { glow: ['ember'], stretch: 0.2 } },
      },
    },
    {
      id: 'cf-belief', title: 'ভূত আসবে, ঘুমাও', beat: 'belief', lens: 'outside', setting: 'rural',
      state: start('tuni', 'three', { away: ['up'], stretch: 0.3, glow: [], poses: { hero: 'gaze', near: 'toRight', by: 'sit' } }),
      segments: [
        { text: 'সব বাহানা। দুষ্টুমি করছে।', ev: [], ...dadi, cue: { view: 'by', ease: 4 } },
        { text: 'ভূত আসবে, ঘুমাও।', ev: [], ...dadi },
        { text: 'দাদি ভালোবেসেই বলেন। তাঁকেও এভাবে ঘুম পাড়ানো হতো।', ev: [], cue: { view: 'three', stage: { stretch: 0.6, poses: { hero: 'storm', near: 'toRight', by: 'sit' }, glow: ['cloud'] } } },
        { text: 'কিন্তু ভয় দেখালে শিশু শান্ত হয় না, ভয়টা থেকে যায়।', ev: ['who-corporal'], cue: { view: 'face' } },
        { text: 'হাসাহাসি, মার, জোর করে অন্ধকারে পাঠানো, এগুলো নয়।', ev: ['who-corporal', 'rch-anxiety'], cue: { view: 'near' } },
        { text: 'ভয়টা শুনুন। পাশে বসুন।', ev: ['nhs-child-anxiety'], ...baba, cue: { view: 'pair', stage: { stretch: 0.25, poses: { hero: 'toLeft', near: 'toRight', by: 'notice' } } } },
      ],
      interaction: {
        type: 'say', prompt: 'বড়রা বলুন: শিশু ভয় পেলে কোনটা বলবেন?',
        options: [
          { text: 'ভয় পেয়েছ? আমি আছি।', fits: true, cue: { view: 'pair', stage: { stretch: 0.1, glow: [], poses: { hero: 'toLeft', near: 'toRight', by: 'sit' } } }, reply: 'ভয়টাকে সত্যি বলে মানা হলো। শিশু একা রইল না।', evidence: ['nhs-child-anxiety'] },
          { text: 'এত ভিতু কেন তুমি?', fits: false, cue: { view: 'face', stage: { stretch: 0.6, glow: ['cloud'], poses: { hero: 'tired', near: 'sit', by: 'sit' } } }, reply: 'লজ্জা দিলে শিশু পরে আর না-ও বলতে পারে। কথাটা অন্যভাবে বলা যায়।', evidence: ['who-corporal', 'rch-anxiety'] },
          { text: 'চলো, একসঙ্গে দেখি ওটা কী।', fits: true, cue: { view: 'three', stage: { stretch: 0.1, glow: ['candle'], poses: { hero: 'gaze', near: 'toRight', by: 'notice' } } }, reply: 'হাত ধরে, একটু একটু করে। শিশু দেখে, সে পারে।', evidence: ['rch-anxiety'] },
          { text: 'চুপ করো, নইলে ভূত ধরবে।', fits: false, cue: { view: 'by', stage: { stretch: 0.8, glow: ['cloud'], poses: { hero: 'storm', near: 'sit', by: 'sit' } } }, reply: 'চুপ করে, কিন্তু শান্ত হয় না। একটা ভয়ের সঙ্গে আরেকটা যোগ হয়।', evidence: ['who-corporal'] },
        ],
      },
    },
    {
      id: 'cf-bed', title: 'ঘুমের আগে তিনটা কাজ', beat: 'steps', lens: 'outside', setting: 'rural',
      state: start('tuni', 'table', { ...together, stretch: 0.3, glow: [], poses: { hero: 'notice', near: 'toRight' } }),
      segments: [
        { text: 'টুনি তার ভয়টা এঁকেছে।', ev: ['nhs-child-anxiety'] },
        { text: 'এটা চিন্তার বাক্স। কাগজের ভয় রাতে এখানে থাকে।', ev: ['nhs-child-anxiety'], ...baba, cue: { view: 'three' } },
        { text: 'রোজ একই সময়ে, একই কাজ, তারপর ঘুম।', ev: ['nhs-child-anxiety', 'nhs-nightmares'], cue: { view: 'touch' } },
      ],
      interaction: {
        type: 'touch', prompt: 'টুনিকে ঘুমের জন্য তৈরি করো। তিনটা জিনিস ছুঁয়ে দাও।',
        note: 'বাড়িতে জুতার বাক্স বা কৌটা দিয়েই চিন্তার বাক্স বানানো যায়।',
        done: 'ঘর তৈরি। এখন টুনি জানে, কোনটার পর কোনটা।',
        cue: { view: 'touch', stage: { ...together, glow: [] } },
        from: { stretch: 0.5 },
        spots: [
          { mark: 'box', name: 'চিন্তার বাক্স', reply: 'ভয়ের ছবিটা বাক্সে ঢুকল। কাল বাবার সঙ্গে খোলা যাবে।', evidence: ['nhs-child-anxiety'], cue: { view: 'table' } },
          { mark: 'doll', name: 'কাপড়ের পুতুল', reply: 'পুতুলটা পাশে এল। টুনির এতে আরাম লাগে।', evidence: ['nhs-child-anxiety'], cue: { view: 'touch' } },
          { mark: 'lantern', name: 'হারিকেন', reply: 'হারিকেনটা অল্প আলোয় জ্বলে। ঘর আর পুরো অন্ধকার নয়।', evidence: ['nhs-nightmares'], cue: { view: 'touch' } },
        ],
      },
    },
    {
      id: 'cf-gate', title: 'স্কুলের গেট', beat: 'urge', lens: 'inside', setting: 'rural',
      state: start('iskul', 'wide', { ...gate('ma'), stretch: 0.3, glow: [], poses: { hero: 'cling', ma: 'stayRight' } }, { physiology: rising }),
      segments: [
        { text: 'সকাল। স্কুলের গেটে টুনি মায়ের ওড়না ছাড়ে না।', ev: [] },
        { text: 'গেটটা কত বড়!', ev: [], ...tuni, cue: { ease: 5, physiology: high, stage: { stretch: 1 } } },
        { text: 'মা যদি আর না আসে?', ev: [], ...tuni, cue: { view: 'face', ease: 4, stage: { thoughts: ['মা আসবে তো?'] } } },
        { text: 'এটা জেদ নয়। মাকে ছেড়ে থাকতে ওর ভয় লাগে।', ev: ['raisingchildren-separation'], cue: { view: 'hands', stage: { thoughts: [] } } },
        { text: 'মা লুকিয়ে চলে যান না। নিচু হয়ে বসেন।', ev: ['raisingchildren-separation'], cue: { view: 'eye', ease: 4, stage: { ...gate('kache'), stretch: 0.6, poses: { hero: 'hearLeft', kache: 'atEye' } } } },
        { text: 'ছুটির ঘণ্টা বাজলেই আমি এখানে থাকব।', ev: ['raisingchildren-separation'], ...ma, cue: { physiology: calm, stage: { stretch: 0.3 } } },
        { text: 'আপাকে আগেই বলা আছে। তিনি টুনির পাশে থাকেন।', ev: ['raisingchildren-separation'], cue: { view: 'teacher', stage: { poses: { hero: 'stayRight', kache: 'atEye' } } } },
        { text: 'বিদায়টা ছোট। মা হাসিমুখে হাত নাড়েন।', ev: ['raisingchildren-separation'], cue: { view: 'leave', ease: 5, stage: { ...gate('dure'), stretch: 0.15, poses: { hero: 'hearLeft', dure: 'bye' } } } },
        { text: 'ছুটির ঘণ্টা বাজে।', ev: [], cue: { view: 'bell', ease: 4, stage: { glow: ['bell'], stretch: 0 } } },
        { text: 'মা এসেছেন। কথা রাখলে ভরসা বাড়ে।', ev: ['raisingchildren-separation'], cue: { view: 'pair', ease: 5, stage: { ...gate('ma'), glow: ['bell'], poses: { hero: 'hearLeft', ma: 'stayRight' } } } },
        { text: 'শুরুতে অল্প সময়। তারপর একটু একটু করে বেশি।', ev: ['raisingchildren-separation'], cue: { view: 'wide', ease: 6 } },
      ],
    },
    {
      id: 'cf-wet', title: 'ভেজা চাদর', beat: 'aftermath', lens: 'outside', setting: 'rural',
      state: start('chador', 'wide', { stretch: 0, glow: ['wet'], poses: { hero: 'standing', near: 'kneelCalm', by: 'sit' } }),
      segments: [
        { text: 'আরেক সকালে টুনির বিছানা ভেজা।', ev: [] },
        { text: 'আমি তো ইচ্ছা করে করিনি।', ev: [], ...tuni, cue: { view: 'face', ease: 4 } },
        { text: 'এত বড় মেয়ে, ছি!', ev: [], ...dadi, cue: { view: 'by', ease: 4 } },
        { text: 'ঘুমে অনেক শিশু প্রস্রাবের চাপ টের পায় না। বালতি ভরে, উপচে পড়ে।', ev: ['nhs-bedwetting'], cue: { view: 'bucket', ease: 5, stage: { glow: ['wet', 'pot'], stretch: 1 } } },
        { text: 'এটা ওর দোষ নয়। শাস্তি দিলে আরও বাড়তে পারে।', ev: ['nhs-bedwetting'], cue: { view: 'pair', ease: 5, stage: { glow: ['wet'], stretch: 0 } } },
        { text: 'কিছু হয়নি, মা। চলো, একসঙ্গে ধুই।', ev: ['nhs-bedwetting'], ...baba, cue: { view: 'near', stage: { poses: { hero: 'heed', near: 'kneelCalm', by: 'notice' } } } },
        { text: 'দিনে ঠিকমতো পানি। ঘুমের আগে একবার টয়লেট।', ev: ['nhs-bedwetting'], cue: { view: 'path', ease: 5 } },
        { text: 'রাতে একটা ছোট আলো থাকুক, যাতে ডাকতে বা যেতে সহজ হয়।', ev: ['nhs-bedwetting'], cue: { view: 'pair', ease: 5, stage: { poses: { hero: 'heed', near: 'kneelCalm', by: 'sit' } } } },
        { text: 'বেশির ভাগ শিশুর এটা সময়ের সঙ্গে কমে আসে।', ev: ['nhs-bedwetting'], cue: { view: 'wide', ease: 5, stage: { glow: ['open'], poses: { hero: 'heed', near: 'kneelCalm', by: 'notice' } } } },
      ],
      interaction: {
        type: 'say', prompt: 'বড়রা বলুন: বিছানা ভেজা দেখলে কোনটা বলবেন?',
        options: [
          { text: 'তোমার দোষ নয়। চলো, চাদরটা ধুই।', fits: true, cue: { view: 'pair', stage: { glow: ['wet'], poses: { hero: 'heed', near: 'kneelCalm', by: 'sit' } } }, reply: 'লজ্জা কমল। শিশু নিজেও হাত লাগাতে পারে।', evidence: ['nhs-bedwetting'] },
          { text: 'সবাইকে বলে দেব।', fits: false, cue: { view: 'face', stage: { glow: ['wet'], poses: { hero: 'standing', near: 'kneelCalm', by: 'sit' } } }, reply: 'এতে লজ্জা আর ভয় বাড়ে। চাপ থেকেও বিছানা ভিজতে পারে।', evidence: ['nhs-bedwetting'] },
          { text: 'ঘুমের আগে টয়লেটে গেলে, খুব ভালো।', fits: true, cue: { view: 'path', stage: { glow: ['open'], poses: { hero: 'heed', near: 'kneelCalm', by: 'sit' } } }, reply: 'যেটা ওর হাতে আছে, সেটার জন্য বাহবা দিন।', evidence: ['nhs-bedwetting'] },
        ],
      },
    },
    {
      id: 'cf-doctor', title: 'কখন ডাক্তার', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide', { poses: {} }),
      segments: [
        { text: 'অনেক দিন ভয় কমছে না? স্কুল, খাওয়া বা ঘুম আটকে যাচ্ছে?', ev: ['nhs-child-anxiety', 'rch-anxiety'], ...doctor, cue: { view: 'doctor' } },
        { text: 'তাহলে শিশু ডাক্তার বা শিশু মনোবিজ্ঞানীর কাছে আসুন।', ev: ['nhs-child-anxiety-disorders'], cue: { view: 'talk' } },
        { text: 'কাছে না পেলে সদর হাসপাতালের শিশু বিভাগ দিয়ে শুরু করুন।', ev: ['rch-anxiety'] },
        { id: 'cf-doctor-3b', text: 'এড়িয়ে যেতে যেতে অভ্যাসটা শক্ত হয়ে যায়। সাহায্য না পেলে কারও কারও কষ্টটা থেকেই যায়।', ev: ['rch-anxiety'], cue: { view: 'pair' } },
        { text: 'কথা বলে আর ছোট ছোট ধাপে চিকিৎসা হয়। বাবা-মাও সঙ্গে থাকেন।', ev: ['nhs-child-anxiety-disorders', 'cdc-child-anxiety'], ...doctor, cue: { view: 'doctor' } },
        { text: 'আগে পারত, এখন আর কথা বলে না, এমন হলে দেরি নয়।', ev: ['cdc-lost-skills'], cue: { view: 'pair' } },
        { id: 'cf-doctor-5b', text: 'চেষ্টার পরও বিছানা ভেজে? বা ছয় মাস শুকনো থেকে আবার শুরু? ডাক্তার দেখান।', ev: ['nhs-bedwetting'], ...doctor, cue: { view: 'doctor' } },
        { id: 'cf-doctor-5c', text: 'ডায়াবেটিস বা কোষ্ঠকাঠিন্য থেকেও এমন হয়।', ev: ['nhs-bedwetting'] },
        { id: 'cf-doctor-5d', text: 'বারবার চুরি, আগুন দেওয়া, প্রাণীকে কষ্ট দেওয়া হলেও বলুন।', ev: ['raisingchildren-lies'], cue: { view: 'talk' } },
        { text: 'ছোটবেলায় সাহায্য পেলে পথটা সহজ হয়।', ev: ['cdc-act-early'], cue: { view: 'pair' } },
        { text: 'কেউ মারলে বা ভয় দেখালে বিশ্বাসের একজনকে বলো। ১০৯৮ শিশুদের ফোন।', ev: ['bd-1098'], cue: { view: 'door', stage: { glow: ['door'] } } },
      ],
    },
    {
      id: 'cf-close', title: 'জামাটা জামাই', beat: 'hope', lens: 'outside', setting: 'rural',
      state: start('tuni', 'wide', { ...together, stretch: 0.35, glow: ['lantern', 'doll', 'box'], poses: { hero: 'gaze', near: 'toRight' } }),
      segments: [
        { text: 'আবার রাত। আবার ছায়া।', ev: [] },
        { text: 'ঘণ্টাটা একবার টুং করে।', ev: ['fanselow-2018'], cue: { view: 'guard', stage: { glow: ['lantern', 'doll', 'box', 'bell'], stretch: 0.45 } } },
        { text: 'আমি জানি, তুমি একটা জামা।', ev: [], ...tuni, cue: { view: 'shirt', stage: { stretch: 0.1, poses: { hero: 'sit', near: 'toRight' } } } },
        { text: 'ভয় আবার আসবে। টুনি জানে কাকে ডাকতে হয়।', ev: ['nhs-child-anxiety'], cue: { view: 'pair', stage: { poses: { hero: 'toLeft', near: 'toRight' } } } },
        { text: 'তুমি কাকে ডাকবে? আজই তাকে বলে রাখো।', ev: ['nhs-child-anxiety'], cue: { ...back('three', { glow: ['lantern', 'doll', 'box'], stretch: 0, poses: { hero: 'doze', near: 'sit' } }), ease: 6 } },
      ],
    },
  ],
  casting: { chamber: { hero: 'tuni', near: 'karim' } },
  keyTerms: [
    { term: 'চিন্তার বাক্স', en: 'Worry box', meaning: 'একটা বাক্স, যেখানে শিশু তার ভয় বা চিন্তা এঁকে বা লিখে রাখে, পরে বড় কারও সঙ্গে দেখে।', evidence: ['nhs-child-anxiety'] },
    { term: 'উদ্বেগ', en: 'Anxiety', meaning: 'ভয় বা দুশ্চিন্তার অনুভূতি। অনেক দিন ধরে স্কুল, খাওয়া বা ঘুম আটকে দিলে সাহায্য লাগে।', evidence: ['nhs-child-anxiety', 'rch-anxiety'] },
    { term: 'ছেড়ে থাকার ভয়', en: 'Separation anxiety', meaning: 'মা-বাবার কাছ থেকে দূরে থাকতে ভয়। অনেক দিন চললে আর স্কুল আটকে দিলে সাহায্য লাগে।', evidence: ['raisingchildren-separation', 'nhs-child-anxiety'] },
    { term: 'বিছানা ভেজানো', en: 'Bedwetting', meaning: 'ঘুমের ভেতর নিজের অজান্তে প্রস্রাব হয়ে যাওয়া। শিশুর দোষ নয়।', evidence: ['nhs-bedwetting'] },
  ],
  checks: [
    { id: 'q1', question: 'রাতে ভয় পেলে টুনি কী করে?', options: ['একা লুকিয়ে থাকে', 'বাবাকে ডাকে, একসঙ্গে দেখে', 'কাউকে বলে না'], answer: 1, explain: 'ভয় বললে ভয় ছোট হয়। বড় কাউকে সঙ্গে নিয়ে দেখো।', scene: 'cf-torch', evidence: ['nhs-child-anxiety', 'rch-anxiety'] },
    { id: 'q2', question: 'বড়দের জন্য: কোনটা হলে ডাক্তার দেখাবেন?', options: ['এক রাত অন্ধকারে ভয় পেয়েছে', 'ভয়ে অনেক দিন স্কুল, খাওয়া বা ঘুম আটকে আছে', 'রাগ করে একদিন কেঁদেছে'], answer: 1, explain: 'মাঝেমধ্যে ভয় বা রাগ সব শিশুর হয়। অনেক দিন ধরে রোজকার জীবন আটকালে সাহায্য নিন।', scene: 'cf-doctor', evidence: ['nhs-child-anxiety', 'rch-anxiety'] },
    { id: 'q3', question: 'বড়দের জন্য: স্কুলের গেটে শিশু কাঁদলে কী করবেন?', options: ['না বলে চলে যাব', 'কখন ফিরব বলে, ছোট করে বিদায় নেব', 'বকে ভেতরে পাঠাব'], answer: 1, explain: 'কখন যাচ্ছেন আর কখন ফিরবেন, দুটোই বলুন। তারপর কথাটা রাখুন।', scene: 'cf-gate', evidence: ['raisingchildren-separation'] },
  ],
  summary: [
    { text: 'ভয় পাওয়া দোষ নয়। সবারই হয়।', still: 'cf-body-1' },
    { text: 'ভয় পেলে কাউকে ডাকো।', still: 'cf-torch-1' },
    { text: 'বড়রা: শুনুন, পাশে বসুন, ভয় দেখাবেন না।', still: 'cf-belief-6' },
    { text: 'মাকে ছাড়তে ভয়, ভেজা বিছানা: শিশুর দোষ নয়।', still: 'cf-wet-5' },
    { text: 'অনেক দিন চললে শিশু ডাক্তার দেখান।', still: 'cf-doctor-1' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল শিশুর উদ্ধৃতি নয়।',
    'ছায়াটা শুরু থেকেই জামার আকারের। হঠাৎ কিছু আসে না, জোরে শব্দ হয় না। ছবিটা নতুন ভয় তৈরি করে কি না, শিশু মনোবিজ্ঞানী আগে দেখবেন।',
    'পাখি, মেঘ, আগুনের বল আর পাহারাদার শেখানোর ছবি, মস্তিষ্কের সত্যিকার অংশের ছবি নয়। শরীরের ভেতর দুইবার দেখা যায়, এক লাইন করে: হৃৎপিণ্ড আর পেট। এই বয়সের শিশুর কাছে সেটা ভয়ের লাগে কি না, শিশু মনোবিজ্ঞানী দেখবেন।',
    'শিশুকে কোনো কথা গোপন রাখতে বলা হয়নি, নাম বা ঠিকানাও চাওয়া হয়নি।',
    'বিছানা ভেজানোর দৃশ্যে শুধু চাদর আর বালতি দেখানো হয়। টুনি পুরো গল্পে কাপড় পরা, শরীর নিয়ে কোনো ছবি নেই।',
    'মায়ের শরীর এখন লাবণীর মডেল, অন্য রঙে।',
    'টুনির শরীর এখন বড়দের একটা মডেল ছোট করে বানানো। সত্যিকার শিশুর মডেল এলে src/stage/young.ts থেকে তার লাইনটা মুছে দিতে হবে।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'টুনির গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' }, { version: '0.2.0', date: '2026-12-23', note: 'স্কুলের গেটে মাকে ছাড়তে ভয়, বিছানা ভেজানো, আর জিনিস ভাঙা ও মিথ্যা বলা যোগ হয়েছে। নতুন অংশও কেউ দেখেননি।' }, { version: '0.3.0', date: '2026-12-23', note: 'ফেলে রাখলে কী হয়, তা যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' }, { version: '0.4.0', date: '2026-12-24', note: 'ছবি পালিশ, কথা বদলায়নি: ভয়ে হৃৎপিণ্ড আর পেট ভেতর থেকে দেখা যায়, আর যেসব ছবিতে শুধু দেয়াল বা পিঠ ছিল সেগুলো ঠিক হয়েছে। বিশেষজ্ঞ দেখেননি।' }],
};
