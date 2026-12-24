// Authoring source: one text message, one path of light, four small lamps of her own life. The pictures carry the story and the voice explains.
// Script outline: research topic T13. People and lines are composed examples, and the app says so.
import { leave, moment, sourcesOf } from './body.mjs';
import { calm, inner, start } from './shared.mjs';

const glad = { heartRate: 90, breathRate: 16, breathDepth: 0.45, tension: 0.15 };
const uneasy = { heartRate: 88, breathRate: 17, breathDepth: 0.35, tension: 0.35 };
const me = { voice: 'other', who: 'hero' };
const him = { voice: 'other', who: 'near' };
const mate = { voice: 'companion', who: 'near' };
const tease = { voice: 'other', who: 'friend' };
const doctor = { voice: 'other', who: 'doctor' };

export default {
  schemaVersion: '1.1.0',
  id: 'attraction',
  version: '0.1.0',
  title: 'আকর্ষণ, ডোপামিন, কর্টিসল',
  subtitle: 'একটা টুং শব্দের পথ',
  audience: 'যাঁর মন সারাক্ষণ একজনের মেসেজের দিকে পড়ে থাকে, আর তাঁর বন্ধু ও বাড়ির মানুষ',
  ages: ['adult'],
  contentNote: 'এখানে কাউকে ভালো লাগা, উত্তর না পাওয়া, "না" শোনা আর ছবি নিয়ে ভয় দেখানোর কথা আছে। কোনো ঘনিষ্ঠ দৃশ্য নেই। সবাই বানানো চরিত্র।',
  objectives: ['মেসেজের জন্য টান শরীর আর মস্তিষ্কে কীভাবে ওঠে', 'নিজের ঘুম, খাওয়া, কাজ আর বন্ধু ধরে রাখার চারটা জায়গা', '"না" মানা, আর কখন সাহায্য চাইতে হয়'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি আপনার শরীর মাপে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'tn-meet', title: 'করিডরে একটা কথা', beat: 'onset', lens: 'inside', setting: 'urban',
      state: start('korridor', 'wide', { stretch: 0.1, poses: { hero: 'hearLeft', near: 'stayRight', friend: 'free' } }),
      segments: [
        { text: 'বিশ্ববিদ্যালয়ের করিডর। সাদিয়া আর ফাহাদ কথা বলছে।', ev: [], cue: { ease: 4 } },
        { text: 'তোমার নোটটা না পেলে আমি পাস করতাম না।', ev: [], ...him, cue: { view: 'near' } },
        { text: 'খুব সাধারণ কথা। তবু সাদিয়ার হাসি থামে না।', ev: [], cue: { view: 'face', physiology: glad, stage: { stretch: 0.4 } } },
        { text: 'করিডরটা যেন একটু উজ্জ্বল হলো।', ev: [], cue: { view: 'wide', stage: { stretch: 0.85 } } },
        { text: 'ফুলগুলো আগেও ছিল। আজ চোখে পড়ল।', ev: [], cue: { view: 'flower', stage: { stretch: 1, glow: ['flower'] } } },
        { text: 'কাউকে ভালো লাগা রোগ নয়। লজ্জারও নয়।', ev: [], cue: { view: 'pair', stage: { glow: [] } } },
      ],
    },
    {
      id: 'tn-ting', title: 'টুং', beat: 'body', lens: 'inside', setting: 'urban',
      state: start('poth', 'wide', { stretch: 0.35, poses: { hero: 'phone' } }),
      segments: [
        { text: 'সেই রাত। হলের বিছানায় সাদিয়া একা।', ev: [], cue: { ease: 4 } },
        { text: 'টুং। ফাহাদের মেসেজ।', ev: [], cue: { view: 'wide', physiology: glad, stage: { glow: ['light'], stretch: 0.1 } } },
        { text: 'আলোটা যেন পথ বেয়ে একদম কাছে চলে এল।', ev: [], cue: { view: 'face' } },
        { text: 'বুক ধুকপুক। স্নায়ুর সংকেতে হৃৎপিণ্ড জোরে চলে।', ev: sourcesOf('heart-race'), cue: moment('heart-race') },
        { text: 'থালার ভাত ঠান্ডা। আজ খিদেই নেই।', ev: [], cue: leave('plate', { glow: ['thala'], stretch: 0.45 }) },
        { text: 'বালিশ পাশে। ঘুম আসে না, মাথায় শুধু একটা নাম।', ev: [], cue: { view: 'pillow', stage: { glow: ['balish'], stretch: 0.55 } } },
        { text: 'তবে বুকে ব্যথা না কমলে, বা সঙ্গে জ্ঞান হারানোর ভাব হলে এখনই ৯৯৯।', ev: ['nhs-chest-pain', 'bd-999'], cue: { view: 'chest', overlay: 'emergency', stage: { glow: ['hot-chest'] } } },
      ],
      note: 'নতুন ভালো লাগায় খিদে বা ঘুম কমতে পারে, আবার না-ও পারে। একেকজনের একেক রকম।',
    },
    {
      id: 'tn-path', title: 'আলো সরে যায়', beat: 'urge', lens: 'inside', setting: 'urban',
      state: start('poth', 'path', { stretch: 0.4, poses: { hero: 'phone' } }, { physiology: glad }),
      segments: [
        { text: 'সাদিয়া লিখল, কাল ক্লাসে আসবে?', ev: [], cue: { ease: 4 } },
        { text: 'উত্তর আসে না। আলোটা একটু সরে যায়।', ev: [], cue: { view: 'path', physiology: uneasy, stage: { stretch: 0.75 } } },
        { text: 'আর একবার দেখি, উত্তর দিল কি না।', ev: [], ...inner, cue: { view: 'hand', stage: { thoughts: ['আর একবার দেখি'] } } },
        { text: 'আমি কি ভুল কিছু বললাম?', ev: [], ...inner, cue: { view: 'face', stage: { stretch: 0.9, thoughts: ['আর একবার দেখি', 'ভুল বললাম?'] } } },
        { text: 'বই, ভাত, ঘুম, বন্ধু। পাশের আলোগুলো একে একে নেভে।', ev: [], cue: { view: 'things', stage: { stretch: 1, thoughts: [] } } },
        { text: 'একই সময়ে ফাহাদ পড়ার টেবিলে। ফোন চার্জে, অন্য ঘরে।', ev: [], cue: { view: 'desk', physiology: calm, stage: { place: 'mess', stretch: 0, away: ['near', 'mate'], poses: { hero: 'write' } } } },
        { text: 'উত্তর নেই, এটুকুই জানা। বাকিটা মন বানায়।', ev: [], cue: { view: 'path', physiology: uneasy, stage: { place: 'poth', stretch: 1, away: [], poses: { hero: 'phone' } } } },
      ],
      interaction: {
        type: 'recognise', prompt: 'উত্তর না এলে আপনি কী করেন?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        options: [
          { text: 'বারবার ফোন দেখি', cue: { view: 'hand', stage: { stretch: 1, glow: ['phone'], thoughts: ['আর একবার'] } }, reply: 'ইশারা পেলেই টান জাগতে পারে। এটা আপনার চরিত্রের দোষ নয়।', evidence: ['berridge-robinson-2016'] },
          { text: 'নিজেকে দোষ দিই', cue: { view: 'face', stage: { stretch: 1, glow: [], thoughts: ['আমারই দোষ'] } }, reply: 'কারণটা এখনো আপনার জানা নেই। একই ঘটনার আরও মানে থাকতে পারে।', evidence: ['buhle-2014'] },
          { text: 'সে কখন অনলাইনে, দেখি', cue: { view: 'path', stage: { stretch: 1, glow: [], thoughts: [] } }, reply: 'কিছুদিন মিউট করে রাখলে চোখ একটু বিশ্রাম পায়।', evidence: ['headspace-breakup'] },
          { text: 'অন্য কাজে মন দিই', cue: { view: 'things', stage: { stretch: 0.2, glow: [], thoughts: [] } }, reply: 'তাহলে আপনার আলোগুলো জ্বলেই আছে। ওগুলো ধরে রাখুন।', evidence: ['headspace-breakup'] },
        ],
      },
    },
    {
      id: 'tn-brain', title: 'টানটা কোথা থেকে', beat: 'clear-thinking', lens: 'inside', setting: 'any',
      state: start('poth', 'face', { stretch: 0.8, poses: { hero: 'phone' } }, { physiology: uneasy }),
      segments: [
        { text: 'টুং শুনলে মাথার ভেতরে কী হয়?', ev: [], cue: { ease: 4, stage: { glow: ['light'] } } },
        { text: 'গভীরের এই জায়গাটা জেগে ওঠে। বলে, ওদিকে যাও।', ev: sourcesOf('pull'), cue: moment('pull') },
        { text: 'ডোপামিন সরাসরি সুখ নয়। সে বেশি জাগায় চাওয়া।', ev: ['berridge-robinson-2016', 'umich-dopamine'], cue: moment('pull') },
        { text: 'প্রিয় মানুষের ছবি দেখলেও এই পথ বেশি কাজ করে। ছোট গবেষণায় দেখা গেছে।', ev: sourcesOf('fond'), cue: moment('fond') },
        { text: 'অন্যেরা কী ভাবছে, সেই চাপে কর্টিসল বাড়তে পারে।', ev: sourcesOf('cortisol'), cue: moment('cortisol') },
        { text: 'কর্টিসল শত্রু নয়। রোজ ভোরে এটা এমনিতেই বাড়ে।', ev: ['mcewen-2019'], cue: moment('cortisol') },
        { text: 'আর সামনের এই অংশ থামতে, অন্যভাবে ভাবতে সাহায্য করে।', ev: sourcesOf('second-look'), cue: moment('second-look') },
        { text: 'একটা রাসায়নিক দিয়ে প্রেম বোঝানো যায় না। কষ্টও না।', ev: ['blumenthal-2023'], cue: leave('wide', { stretch: 0.5, glow: [], poses: { hero: 'phone' } }) },
      ],
      interaction: {
        type: 'find', target: 'striatum', prompt: 'চাওয়ার টান জাগে কোথায়? ছুঁয়ে দেখুন।',
        success: 'এটা স্ট্রায়াটাম। টান জাগায়, আপনাকে চালায় না। থামার অংশটাও আপনার মাথায় আছে।',
        cue: moment('pull'),
      },
      note: 'মানুষের মস্তিষ্কের ছবিতে রক্তপ্রবাহ দেখা যায়, ডোপামিন সরাসরি দেখা যায় না। অনেক প্রমাণ প্রাণীর ওপর গবেষণা থেকে।',
    },
    {
      id: 'tn-seen', title: 'পাশে থেকেও নেই', beat: 'aftermath', lens: 'outside', setting: 'urban',
      state: start('campus', 'wide', { stretch: 0, poses: { hero: 'phone', near: 'toRight', friend: 'stand' } }, { physiology: uneasy }),
      segments: [
        { text: 'পরদিন। সবাই গল্প করছে, সাদিয়া ফোনে।', ev: [], cue: { ease: 4 } },
        { text: 'প্রেমে পড়ছে রে! আমাদের আর চেনে না।', ev: [], ...tease, cue: { view: 'group' } },
        { text: 'সবাই হাসে। সাদিয়াও হাসে। ভেতরে লজ্জা আর অস্থিরতা।', ev: [], cue: { view: 'face', stage: { mood: 0.2, poses: { hero: 'tired' } } } },
        { text: 'বাসায়ও বলা যায় না। বললে আগে বকা, পরে প্রশ্ন।', ev: [], cue: { view: 'hand', stage: { poses: { hero: 'phone' }, thoughts: ['কাকে বলব'] } } },
        { text: 'ভালো লাগা ভালো। তুই নিজেকে হারাস না।', ev: [], ...mate, cue: { view: 'pair', stage: { mood: 0.05, thoughts: [], poses: { hero: 'toLeft', near: 'toRight' } } } },
        { text: 'ঠাট্টা নয়, জেরা নয়। পাশে বসে মন দিয়ে শোনা।', ev: ['nhs-helping-others'], cue: { view: 'pair', physiology: calm, ease: 8, stage: { mood: 0 } } },
      ],
      note: 'বাড়ির মানুষও এভাবে শুরু করতে পারেন। আগে শুনুন, তারপর কথা।',
    },
    {
      id: 'tn-detox', title: 'সব বন্ধ করলেই ঠিক?', beat: 'belief', lens: 'inside', setting: 'any',
      state: start('poth', 'hand', { stretch: 0.8, poses: { hero: 'phone' } }, { physiology: uneasy }),
      segments: [
        { text: 'ফোনে এক ভিডিও বলছে, ডোপামিন ডিটক্স করলেই সব ঠিক।', ev: [], cue: { ease: 4, stage: { glow: ['phone'] } } },
        { text: 'তাহলে সাত দিন সব বন্ধ রাখি?', ev: [], ...inner, cue: { view: 'face', stage: { glow: [], thoughts: ['সব বন্ধ'] } } },
        { text: 'ডোপামিন বাদ দেওয়া যায় না। মস্তিষ্কের এটা লাগেই।', ev: ['harvard-dopamine'], cue: moment('pull') },
        { text: 'অভ্যাস বদলানো যায়। চারপাশটাও।', ev: ['harvard-dopamine'], cue: leave('things', { stretch: 0.7, glow: ['boi'], poses: { hero: 'sit' } }) },
        { text: 'শাস্তি নয়। একটা একটা আলো ফেরানো যায়।', ev: [], cue: { view: 'things', stage: { stretch: 0.6, glow: ['boi', 'cha'] } } },
      ],
    },
    {
      id: 'tn-steps', title: 'চারটা আলো', beat: 'steps', lens: 'inside', setting: 'any',
      state: start('poth', 'wide', { stretch: 0.9, poses: { hero: 'phone' } }, { physiology: uneasy }),
      segments: [
        { text: 'শোয়ার আগে ফোনটা ঘরের আরেক মাথায় রাখুন।', ev: ['nhs-insomnia'], cue: { ease: 4, stage: { poses: { hero: 'sit' } } } },
        { text: 'বারবার না দেখে, দেখার একটা সময় ঠিক করুন।', ev: ['harvard-dopamine'], cue: { view: 'path', stage: { stretch: 0.8 } } },
        { text: 'মন খুব খারাপ থাকলে তখনই লিখবেন না। একটু পরে।', ev: ['headspace-breakup'], cue: { view: 'face' } },
        { text: 'আর পাশের জিনিসগুলোর দিকে একবার তাকান।', ev: ['headspace-breakup'], cue: { view: 'things', stage: { stretch: 1 } } },
      ],
      interaction: {
        type: 'touch', prompt: 'চারটা আলো নিভে আছে। ছুঁয়ে জ্বালান।',
        note: 'এটা শুধু অভ্যাসগুলো দেখানো। আপনার মন মাপা হচ্ছে না।',
        done: 'মেসেজের আলোটা আছে। এখন আপনার নিজের আলোও আছে।',
        cue: { view: 'touch', stage: { poses: { hero: 'sit' } } },
        from: { stretch: 1, mood: 0.25 },
        spots: [
          { mark: 'thala', name: 'এক থালা ভাত', reply: 'খিদে না থাকলেও সময়মতো একটু খান।', evidence: ['headspace-breakup'], cue: { view: 'touch' } },
          { mark: 'balish', name: 'বালিশ', reply: 'অন্ধকার, শান্ত ঘর। ফোনটা হাতের নাগালের বাইরে।', evidence: ['nhs-insomnia'], cue: { view: 'touch' } },
          { mark: 'boi', name: 'নিজের কাজ', reply: 'ছোট একটা কাজ দিয়ে শুরু। এক পাতা পড়াও কাজ।', evidence: ['nhs-low-mood'], cue: { view: 'touch' } },
          { mark: 'cha', name: 'বন্ধুর সঙ্গে চা', reply: 'ভরসার একজনকে বলুন। একা বইতে হবে না।', evidence: ['headspace-breakup', 'nhs-low-mood'], cue: { view: 'touch' } },
        ],
      },
    },
    {
      id: 'tn-respect', title: 'একটা "না"', beat: 'companion', lens: 'outside', setting: 'urban',
      state: start('korridor', 'pair', { stretch: 0.6, away: ['friend'], poses: { hero: 'hearLeft', near: 'stayRight' } }, { physiology: glad }),
      segments: [
        { text: 'তোমাকে আমার ভালো লাগে।', ev: [], ...me, cue: { ease: 4, view: 'face' } },
        { text: 'আমি তোমাকে বন্ধু ভাবি। এর বেশি চাই না।', ev: [], ...him, cue: { view: 'near' } },
        { text: 'করিডরের আলো একটু কমে গেল।', ev: [], cue: { view: 'wide', physiology: uneasy, stage: { stretch: 0.05, mood: 0.25, poses: { hero: 'rooted' } } } },
        { text: 'কষ্ট, রাগ, সবই আসতে পারে। তবু "না" মানে না।', ev: ['headspace-breakup', 'brook-consent'], cue: { view: 'face', stage: { glow: ['hot-face'] } } },
        { text: 'মেয়ে বলুক বা ছেলে বলুক, নিয়ম একই।', ev: [], cue: { view: 'pair', stage: { glow: [] } } },
        { text: 'মেসেজ খুঁটিয়ে দেখা, পাসওয়ার্ড বা ছবির জন্য চাপ দেওয়া ভালোবাসা নয়।', ev: ['owh-dating-abuse', 'nhs-abuse'], cue: { view: 'near' } },
      ],
      interaction: {
        type: 'say', prompt: 'আপনি সাদিয়ার জায়গায়। এখন কী বলবেন?',
        options: [
          { text: 'ঠিক আছে। সোজা বলার জন্য ধন্যবাদ।', fits: true, cue: { view: 'pair', stage: { stretch: 0.3, mood: 0.05, poses: { hero: 'hearLeft', near: 'stayRight' } } }, reply: 'কষ্ট হলো, তবু দুজনের মানই থাকল।', evidence: ['brook-consent'] },
          { text: 'কেন না? একটা সুযোগ দিতেই হবে!', fits: false, cue: { view: 'near', stage: { stretch: 0, mood: 0.4, poses: { hero: 'heed', near: 'rooted' } } }, reply: 'চাপে বলা "হ্যাঁ" আসলে হ্যাঁ নয়। সামনের জন ভয়ও পেতে পারে।', evidence: ['brook-consent'] },
          { text: 'আমার একটু সময় লাগবে। কদিন কম কথা বলব।', fits: true, cue: { view: 'face', stage: { stretch: 0.2, mood: 0.1, poses: { hero: 'free', near: 'stayRight' } } }, reply: 'দূরত্ব চাওয়া রাগ নয়। নিজের যত্ন।', evidence: ['headspace-breakup'] },
        ],
      },
    },
    {
      id: 'tn-help', title: 'কখন কাউকে বলবেন', beat: 'help', lens: 'outside', setting: 'urban',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'toRight', doctor: 'listen' } }),
      segments: [
        { text: 'দুই সপ্তাহের বেশি মন খারাপ, রোজের কাজ আটকে আছে? ডাক্তার দেখান।', ev: ['nhs-low-mood'], cue: { ease: 4 } },
        { text: 'আপনি দুর্বল নন। কবে থেকে এমন, একটু বলুন।', ev: [], ...doctor, cue: { view: 'doctor' } },
        { text: 'কেউ ছবি ছড়ানোর ভয় দেখালে টাকা দেবেন না।', ev: ['nca-sextortion'], cue: { view: 'talk' } },
        { text: 'যোগাযোগ বন্ধ করুন। মেসেজ মুছবেন না, ওগুলো প্রমাণ।', ev: ['nca-sextortion'], cue: { view: 'talk' } },
        { text: 'ওই হুমকিটাই অপরাধ। দোষ আপনার নয়।', ev: ['bd-cyber-2026', 'nca-sextortion'], cue: { view: 'face' } },
        { text: 'বিশ্বাসের কাউকে জানান। মেয়েদের জন্য ১০৯ নম্বরও আছে।', ev: ['nca-sextortion', 'bd-109'], cue: { view: 'pair' } },
        { text: 'এখনই বিপদ হলে ৯৯৯।', ev: ['bd-999'], cue: { overlay: 'emergency' } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { overlay: 'alone' } },
        { text: 'মনোরোগ বিশেষজ্ঞ, মনোবিজ্ঞানী, বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন।', ev: ['nhs-low-mood'], cue: { view: 'door', stage: { glow: ['door'] } } },
      ],
    },
    {
      id: 'tn-close', title: 'অনেক আলোর একটা', beat: 'hope', lens: 'inside', setting: 'any',
      state: start('poth', 'face', { stretch: 0.1, poses: { hero: 'sit' } }, { physiology: calm }),
      segments: [
        { text: 'আবার রাত। ফোনটা ঘরের আরেক মাথায়।', ev: [], cue: { ease: 4 } },
        { text: 'টুং। সাদিয়া শুনল। আজ উঠল না।', ev: [], cue: { view: 'path', stage: { stretch: 0.15 } } },
        { text: 'মনটা একটু টানল। তারপর সে বইয়ের পাতা ওল্টাল।', ev: [], cue: { view: 'wide', stage: { poses: { hero: 'read' }, glow: ['boi'] } } },
        { text: 'কষ্টটা পুরো যায়নি। তবে এখন সে কাউকে বলেছে।', ev: [], cue: { view: 'face', ease: 8, stage: { glow: [] } } },
        { text: 'আলোটা এখনো আছে। অনেক আলোর একটা হয়ে।', ev: [], cue: { view: 'things', stage: { stretch: 0, glow: ['boi', 'thala', 'balish', 'cha'] } } },
        { text: 'আজ রাতে ফোনটা একটু দূরে রেখে শোবেন?', ev: ['nhs-insomnia'], cue: { view: 'wide', stage: { glow: [], poses: { hero: 'sit' } } } },
      ],
    },
  ],
  casting: { campus: { hero: 'tuli', near: 'tithi' }, chamber: { hero: 'tuli', near: 'tithi' }, mess: { hero: 'arif', mate: null, near: null } },
  keyTerms: [
    { term: 'ডোপামিন', en: 'Dopamine', meaning: 'মস্তিষ্কের এক সংকেত। চাওয়া, শেখা আর এগিয়ে যাওয়ার তাগিদে কাজ করে। সরাসরি আনন্দ নয়।', evidence: ['berridge-robinson-2016', 'umich-dopamine'] },
    { term: 'কর্টিসল', en: 'Cortisol', meaning: 'কিডনির ওপরের গ্রন্থির হরমোন। রোজ ভোরে বাড়ে, চাপেও বাড়তে পারে। শরীরকে মানিয়ে নিতে সাহায্য করে।', evidence: ['mcewen-2019', 'statpearls-cortisol'] },
    { term: 'সম্মতি', en: 'Consent', meaning: 'চাপ বা ভয় ছাড়া নিজে থেকে বলা "হ্যাঁ"। চুপ থাকা মানে হ্যাঁ নয়, আর মন যেকোনো সময় বদলানো যায়।', evidence: ['brook-consent'] },
  ],
  checks: [
    { id: 'q1', question: 'ডোপামিন বেশি কাজ করে কোথায়?', options: ['শুধু সুখে', 'চাওয়া আর এগিয়ে যাওয়ার টানে', 'শুধু প্রেমে'], answer: 1, explain: 'তাই টান থাকে, হাতে পেয়ে তেমন আনন্দ না হলেও।', scene: 'tn-brain', evidence: ['berridge-robinson-2016', 'umich-dopamine'] },
    { id: 'q2', question: 'কেউ ছবি ছড়ানোর ভয় দেখিয়ে টাকা চাইলে?', options: ['টাকা দিয়ে মিটিয়ে ফেলি', 'সব মেসেজ মুছে ফেলি', 'টাকা না দিয়ে প্রমাণ রাখি, কাউকে বলি'], answer: 2, explain: 'টাকা দিলেও হুমকি থামবে, এমন ভরসা নেই। প্রমাণ রাখলে সাহায্য পাওয়া সহজ।', scene: 'tn-help', evidence: ['nca-sextortion'] },
  ],
  summary: [
    { text: 'টান মানেই সুখ নয়, এটা চাওয়ার তাগিদ।', still: 'tn-brain-3' },
    { text: 'উত্তর নেই মানে শুধু উত্তর নেই।', still: 'tn-path-7' },
    { text: 'নিজের চারটা আলো জ্বালিয়ে রাখুন।', still: 'tn-close-5' },
    { text: '"না" মানে না। ছবির হুমকিতে টাকা নয়।', still: 'tn-respect-4' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'কোনো ঘনিষ্ঠ বা যৌন দৃশ্য নেই। দুজন শুধু দাঁড়িয়ে কথা বলে।',
    'প্রেমকে হরমোন দিয়ে ব্যাখ্যা করা হয়নি। কর্টিসলকে খারাপ বলা হয়নি।',
    'বুকে ব্যথা বা জ্ঞান হারানোর ভাবকে ভালো লাগা বলে উড়িয়ে দেওয়া হয়নি, আগে ডাক্তার বলা আছে।',
    'ছবির হুমকিতে ভুক্তভোগীকে দোষ দেওয়া হয়নি। আইনের কথাটা একজন আইনজানা মানুষ দেখবেন।',
    'আলোর পথ একটা উপমা। কারও মন এখানে মাপা হয় না।',
  ],
  review: { clinical: 'REVIEW REQUIRED', script: 'REVIEW REQUIRED', visual: 'REVIEW REQUIRED', language: 'REVIEW REQUIRED', reviewer: null, reviewedAt: null },
  publishStatus: 'PROTOTYPE',
  revisions: [{ version: '0.1.0', date: '2026-12-23', note: 'সাদিয়া আর ফাহাদের গল্পের প্রথম খসড়া। ভাষা, চিকিৎসা ও আইনের দিক কেউ দেখেননি।' }],
};
