// Authoring source: the nor'wester in Sabbir's yard. The pictures carry the story and the voice explains.
// Script outline: research topic T48. People and lines are composed examples, and the app says so.
// It names no disorder and tells nobody that they have one. No self-harm is shown, told or hinted at.
// A late friend is enough: the sky blackens, the palm bends, the lantern flames up until its own glass is black.
// Then it stops and the glass is empty. The storm cannot be ordered about, but a hand can. Someone stays, with limits.
import { calm, inner, start } from './shared.mjs';
import { moment, sourcesOf } from './body.mjs';

const surge = { heartRate: 116, breathRate: 25, breathDepth: 0.6, tension: 0.7 };
const uneasy = { heartRate: 90, breathRate: 17, breathDepth: 0.4, tension: 0.35 };
const spent = { heartRate: 68, breathRate: 12, breathDepth: 0.3, tension: 0.1 };
const alone = { away: ['near', 'by', 'friend'] },
  withKabir = { away: ['near', 'friend'] },
  withRuma = { away: ['by', 'friend'] },
  seated = { away: ['near', 'by'] };
const adult = { age: 'adult', stage: alone };
const sabbir = { voice: 'other', who: 'hero' },
  kabir = { voice: 'companion', who: 'by' },
  kabirSits = { voice: 'companion', who: 'friend' },
  ruma = { voice: 'companion', who: 'near' },
  doctor = { voice: 'other', who: 'doctor' };

export default {
  schemaVersion: '1.1.0',
  id: 'storm-inside',
  version: '0.1.0',
  title: 'হঠাৎ আবেগের ঝড়, তারপর ফাঁকা',
  subtitle: 'সাব্বিরের উঠানে কালবৈশাখী',
  audience: 'যাঁর অনুভূতি হঠাৎ পুরো জোরে আসে, আর যাঁরা তাঁর পাশে থাকেন',
  ages: ['teen', 'adult'],
  contentNote: 'এখানে রাগ, ঝগড়া আর একা হয়ে যাওয়ার কথা আছে। মারামারি নেই। সাব্বির, কবির ও রুমা বানানো চরিত্র।',
  objectives: ['ছোট কথায় ভেতরে কেন এত বড় ঝড় ওঠে', 'ঝড়ের মাঝখানে কোন তিনটা কাজ করা যায়', 'পাশের মানুষ কীভাবে থাকবেন, আবার নিজেকেও রাখবেন'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি রোগ নির্ণয় বা চিকিৎসার বিকল্প নয়। এমন ঝড় হওয়া মানেই কোনো রোগ, তা নয়।',
  scenes: [
    {
      id: 'ji-wait',
      title: 'দেড় ঘণ্টা দেরি',
      beat: 'onset',
      lens: 'inside',
      setting: 'rural',
      state: start('jhor', 'wide', { ...alone, poses: { hero: 'gaze' }, glow: ['lamp'] }, { physiology: calm }),
      segments: [
        { text: 'বিকেল সাড়ে পাঁচটা। সাব্বির বন্ধুর জন্য বসে আছে।', ev: [], cue: { ease: 5 } },
        { text: 'কবিরের আসার কথা ছিল চারটায়। বার্তা দেখেছে, উত্তর নেই।', ev: [], cue: { view: 'hand', stage: { poses: { hero: 'phone' } } } },
        {
          text: 'এইটুকুই। তবু ভেতরে হঠাৎ কালবৈশাখী।',
          ev: [],
          cue: { view: 'yard', ease: 3, physiology: surge, stage: { poses: { hero: 'startle' }, glow: [], stretch: 0.85 } },
        },
        {
          text: 'অন্যের কাছে যা একটু দেরি, তার কাছে তা “আমাকে ফেলে গেছে”।',
          ev: ['nhs-mood-swings-empty'],
          cue: { view: 'face', ease: 6, stage: { poses: { hero: 'phone' }, stretch: 0.85, mood: 0.2 } },
        },
      ],
    },
    {
      id: 'ji-body',
      title: 'শূন্য থেকে একশো',
      beat: 'body',
      lens: 'inside',
      setting: 'rural',
      state: start(
        'jhor',
        'chest',
        { ...alone, poses: { hero: 'hold' }, stretch: 0.85, mood: 0.2, glow: ['hot-chest'] },
        { physiology: surge },
      ),
      segments: [
        { text: 'কারও অনুভূতি ধীরে বাড়ে। কারও কয়েক সেকেন্ডে শূন্য থেকে একশো।', ev: ['camhs-regulation'] },
        { text: 'মস্তিষ্ক ধরে নেয়, সামনে বিপদ।', ev: sourcesOf('alarm-brain'), cue: moment('alarm-brain', { ...adult }) },
        {
          text: 'বুক জোরে চলে, পেশি শক্ত হয়। শরীর লড়াইয়ের জন্য তৈরি।',
          ev: sourcesOf('anger-rises'),
          cue: moment('anger-rises', { ...adult }),
        },
        { text: 'তখন গুছিয়ে ভাবা কঠিন হয়।', ev: sourcesOf('thinking-dims'), cue: moment('thinking-dims', { ...adult }) },
        {
          text: 'ঝড়টা কেউ ইচ্ছে করে আনে না। তবে ঝড়ে কী করছি, সেটা শেখা যায়।',
          ev: ['camhs-regulation', 'mind-managing-anger'],
          cue: moment('second-look', { ...adult }),
        },
      ],
    },
    {
      id: 'ji-thoughts',
      title: 'কালো কাচ',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'rural',
      state: start('jhor', 'wide', { ...alone, poses: { hero: 'wipe' }, stretch: 0.8, mood: 0.35 }, { physiology: surge }),
      segments: [
        { text: 'সবাই চলে যায়।', ev: [], ...inner, cue: { stage: { thoughts: ['সবাই চলে যায়'] } } },
        {
          text: 'আমার কোনো দাম নেই ওর কাছে।',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { thoughts: ['সবাই চলে যায়', 'দাম নেই আমার'] } },
        },
        {
          text: 'সকালেও কবির ছিল সবচেয়ে ভালো। এখন সবচেয়ে খারাপ। মাঝখানে কিছু নেই।',
          ev: ['nhs-mood-swings-empty'],
          cue: { view: 'wide', ease: 6, stage: { thoughts: ['সবচেয়ে ভালো', 'সবচেয়ে খারাপ'] } },
        },
        {
          text: 'শিখা বেশি উঠলে হারিকেনের কাচ কালো হয়। তখন ভেতর দিয়ে কারও মুখ চেনা যায় না।',
          ev: [],
          cue: { view: 'lamp', ease: 6, stage: { thoughts: [], stretch: 1 } },
        },
      ],
    },
    {
      id: 'ji-burst',
      title: 'সবাই যা দেখে',
      beat: 'aftermath',
      lens: 'outside',
      setting: 'rural',
      state: start(
        'jhor',
        'both',
        { ...withKabir, poses: { hero: 'around', by: 'stand' }, stretch: 0.6, mood: 0.1 },
        { physiology: surge },
      ),
      segments: [
        { text: 'কবির এসে দাঁড়ায়। রাস্তায় সাইকেলের চেইন ছিঁড়েছিল।', ev: [] },
        {
          text: 'এতক্ষণে মনে পড়ল? চলে যা! আর আসবি না!',
          ev: [],
          ...sabbir,
          cue: { view: 'face', ease: 3, stage: { poses: { hero: 'startle', by: 'jolt' }, stretch: 1, glow: ['hot-face'] } },
        },
        {
          text: 'কবিরের চোখে: সকালে যে হেসে ডেকেছিল, বিকেলে সে-ই তাড়িয়ে দিল।',
          ev: [],
          cue: { view: 'by', ease: 5, stage: { poses: { by: 'wonder' }, glow: [], stretch: 0.9 } },
        },
        { text: 'তোর সঙ্গে আর পারি না।', ev: [], ...kabir, cue: { view: 'both', stage: { poses: { hero: 'wipe', by: 'lost' } } } },
        {
          text: 'কবির চলে যায়। যে ভয়টা ছিল, নিজের হাতেই সেটা সত্যি হলো।',
          ev: [],
          cue: { view: 'yard', ease: 6, stage: { ...alone, poses: { hero: 'startle' }, stretch: 0.8, mood: 0.3 } },
        },
        {
          text: 'পাড়ায় বলে, “মাথা গরম। নাটক করে।” নাটক নয়। কষ্টটা তার কাছে পুরো সত্যি।',
          ev: ['camhs-regulation'],
          cue: { view: 'face', ease: 6, stage: { poses: { hero: 'wipe' }, stretch: 0.6 } },
        },
      ],
    },
    {
      id: 'ji-hollow',
      title: 'তারপর কিছুই নেই',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'rural',
      state: start('jhor', 'yard', { ...alone, poses: { hero: 'blank' }, glow: ['hollow'], pale: 0.35, mood: 0.15 }, { physiology: spent }),
      segments: [
        { text: 'ঝড় থামে। যেমন হঠাৎ এসেছিল।', ev: ['nhs-mood-swings-empty'], cue: { ease: 6 } },
        { text: 'রাগ নেই। দুঃখও নেই। কিছুই নেই।', ev: [], ...inner, cue: { view: 'face', ease: 7 } },
        { text: 'কাচ আছে, ভেতরে আলো নেই।', ev: [], cue: { view: 'lamp', ease: 7 } },
        {
          text: 'অনেকে এই ফাঁকা লাগাকে বলেন, নিজের থেকে আর সবার থেকে আলাদা হয়ে যাওয়া।',
          ev: ['miller-2020-empty'],
          cue: { view: 'wide', ease: 7, stage: { poses: { hero: 'absent' } } },
        },
        {
          text: 'আলসেমি নয়, ভাব ধরাও নয়। গবেষণা এখনো কম, তবু মানুষ সত্যিই এমন টের পায়।',
          ev: ['miller-2020-empty'],
          cue: { view: 'chest', stage: { poses: { hero: 'hold' } } },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনার বা কাছের কারও সঙ্গে কোনটা মেলে?',
        note: 'এটা পরীক্ষা নয়। মিললেই রোগ, তা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'ছোট কথায় ফেটে পড়ি',
            cue: { view: 'wide', stage: { glow: [], stretch: 0.85, pale: 0, poses: { hero: 'startle' } } },
            reply: 'অনুভূতিটা দোষ নয়। ওটা চেনা যায়, আর কিছু করার আগে একটু থামাও শেখা যায়।',
            evidence: ['camhs-regulation', 'mind-managing-anger'],
          },
          {
            text: 'পরে লজ্জা লাগে',
            cue: { view: 'face', stage: { glow: ['wet'], poses: { hero: 'wipe' } } },
            reply: 'শান্ত হলে ফিরে গিয়ে কথাটা আবার বলা যায়। দেরিতে হলেও।',
            evidence: ['mind-managing-anger'],
          },
          {
            text: 'ভেতরটা ফাঁকা লাগে',
            cue: { view: 'lamp', stage: { glow: ['hollow'] } },
            reply: 'একা বয়ে বেড়াতে হবে না। অনেক দিন ধরে থাকলে একজন ডাক্তার বা মনোবিজ্ঞানীকে ঠিক এই কথাটাই বলুন।',
            evidence: ['miller-2020-empty', 'nhs-low-mood'],
          },
          {
            text: 'আমার কাছের কেউ এমন',
            cue: { view: 'wide', stage: { glow: ['wet', 'lamp'], pale: 0, mood: 0, poses: { hero: 'gaze' } } },
            reply: 'আপনার কষ্টটাও সত্যি। কীভাবে থাকা যায়, সামনে দেখুন।',
            evidence: ['mind-friends-limits'],
          },
        ],
      },
    },
    {
      id: 'ji-hands',
      title: 'তিনটা কাজ',
      beat: 'urge',
      lens: 'inside',
      setting: 'rural',
      state: start('jhor', 'hand', { ...alone, poses: { hero: 'phone' }, stretch: 0.6, mood: 0.2 }, { physiology: surge }),
      segments: [
        { text: 'মেঘ আবার জমে। বার্তা লেখা হয়ে গেছে: “জীবনেও আর কথা বলবি না।”', ev: [], cue: { stage: { stretch: 0.8 } } },
        { text: 'একটা চাপ দিলেই চলে যাবে। বার্তাটাও, বন্ধুটাও।', ev: [], cue: { view: 'yard', ease: 4, stage: { stretch: 1, mood: 0.35 } } },
        {
          text: 'ঝড়কে হুকুম দেওয়া যায় না। হাতকে দেওয়া যায়।',
          ev: ['mind-managing-anger', 'camhs-regulation'],
          cue: { view: 'touch', ease: 5 },
        },
      ],
      interaction: {
        type: 'touch',
        prompt: 'বাতির চাবি, পানির জগ আর ফোন স্পর্শ করে ঝড়টা নামান।',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        done: 'বৃষ্টি থেমেছে। কাচ পরিষ্কার, এবার মুখ চেনা যায়।',
        cue: { view: 'touch', stage: { ...alone, poses: { hero: 'phone' }, glow: [] } },
        from: { stretch: 1, mood: 0.35, pale: 0.1 },
        spots: [
          {
            mark: 'wick',
            name: 'নাম দিন: “আমি ভয় পেয়েছি”',
            reply: 'রাগের নিচে অনেক সময় ভয় থাকে। ছোট এক গবেষণায় অনুভূতির নাম বললে কষ্ট একটু কমেছে।',
            evidence: ['burklund-2014', 'camhs-regulation'],
            cue: { view: 'lamp', stage: { glow: ['lamp', 'wet'] } },
          },
          {
            mark: 'jug',
            name: 'সরে গিয়ে পানি খান',
            reply: 'উঠে যান, ধীরে শ্বাস ছাড়ুন। একটু সময় গেলে গুছিয়ে ভাবা সহজ হয়।',
            evidence: ['mind-managing-anger', 'nhs-breathing'],
            cue: { view: 'touch', stage: { glow: ['lamp', 'wet'], poses: { hero: 'around' } } },
          },
          {
            mark: 'phone',
            name: 'এখন পাঠাব না',
            reply: 'লেখাটা থাক। শান্ত হলে পড়ুন। তখনো পাঠাতে চান কি না, তখন ঠিক করবেন।',
            evidence: ['mind-managing-anger'],
            cue: { view: 'wide', stage: { glow: ['lamp', 'wet'], poses: { hero: 'tired' } } },
          },
        ],
      },
    },
    {
      id: 'ji-stay',
      title: 'যে উঠে যায় না',
      beat: 'companion',
      lens: 'inside',
      setting: 'rural',
      state: start(
        'jhor',
        'pair',
        { ...withRuma, poses: { hero: 'wipe', near: 'sit' }, glow: ['hollow'], pale: 0.15 },
        { physiology: spent },
      ),
      segments: [
        { text: 'বড় বোন রুমা একটু দূরে এসে বসে। কিছু বলে না, উঠেও যায় না।', ev: [], cue: { ease: 6 } },
        { text: 'আমি চাইনি ও চলে যাক।', ev: [], ...sabbir, cue: { view: 'face', stage: { poses: { hero: 'tellLeft', near: 'toRight' } } } },
        {
          text: 'তোর কষ্ট হয়েছে, বুঝি। চিৎকারটা ঠিক হয়নি। দুটোই সত্যি।',
          ev: [],
          ...ruma,
          cue: { view: 'near', ease: 5, stage: { glow: ['lamp', 'wet'], pale: 0, poses: { hero: 'toLeft', near: 'toRight' } } },
        },
        { text: 'ঝড়ের মধ্যে তর্ক কাজে আসে না। একটু সরে গিয়ে আবার ফেরা, এটাই কাজে আসে।', ev: ['mind-friends-limits'], cue: { view: 'pair' } },
        {
          text: 'পাশে থাকা মানে সব সহ্য করা নয়। সীমা বলা যায়, নিজের বিশ্রামও লাগে।',
          ev: ['mind-friends-limits'],
          cue: { view: 'wide', ease: 6 },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'আপনার কাছের মানুষটা এখন চিৎকার করছে। কী বলবেন?',
        options: [
          {
            text: 'আধা ঘণ্টা পরে ফিরছি। তখন কথা বলি।',
            fits: true,
            cue: { view: 'pair', stage: { glow: ['lamp', 'wet'], poses: { hero: 'toLeft', near: 'sit' } } },
            reply: 'কখন ফিরবেন বলে গেলে সরে যাওয়াটা ফেলে যাওয়া মনে হয় না। কথা দিলে ফিরবেন।',
            evidence: ['mind-friends-limits'],
          },
          {
            text: 'নাটক বন্ধ কর।',
            fits: false,
            cue: { view: 'yard', stage: { glow: [], stretch: 0.9, poses: { hero: 'startle', near: 'sit' } } },
            reply: 'তার কাছে কষ্টটা সত্যি। এই কথায় ঝড় আরও বাড়তে পারে।',
            evidence: ['mind-friends-limits', 'camhs-regulation'],
          },
          {
            text: 'কষ্ট হচ্ছে, দেখছি। গালি দিলে আমি একটু সরে যাব।',
            fits: true,
            cue: { view: 'near', stage: { glow: ['lamp', 'wet'], poses: { hero: 'toLeft', near: 'offerRight' } } },
            reply: 'কষ্টটা মানা হলো, আবার সীমাটাও পরিষ্কার থাকল।',
            evidence: ['mind-friends-limits'],
          },
          {
            text: 'এমন করলে আর কোনোদিন আসব না।',
            fits: false,
            cue: { view: 'face', stage: { glow: [], stretch: 0.8, mood: 0.3, poses: { hero: 'wipe', near: 'sit' } } },
            reply: 'সবচেয়ে বড় ভয়টাতেই গিয়ে লাগে। সীমা বলুন, চিরদিনের হুমকি নয়।',
            evidence: ['nhs-mood-swings-empty', 'mind-friends-limits'],
          },
        ],
      },
    },
    {
      id: 'ji-help',
      title: 'আগে শরীর, তারপর মন',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'toRight', doctor: 'listen' } }),
      segments: [
        {
          text: 'থাইরয়েড বেশি চললেও মেজাজ এমন ওঠানামা করে, বুক ধড়ফড় করে। আগে রক্ত পরীক্ষা।',
          ev: ['nhs-thyroid-over'],
          ...doctor,
          cue: { view: 'doctor' },
        },
        {
          text: 'এমন কেন হয়, তার একটাই কারণ নেই। স্বভাব, পরিবার, ছোটবেলার লম্বা ভয় বা কষ্ট, অনেক কিছু মিলে হয়।',
          ev: ['nhs-mood-causes'],
          cue: { view: 'talk', stage: { poses: { hero: 'toLeft' } } },
        },
        {
          text: 'কথা বলে অনুভূতি সামলানো শেখার চিকিৎসা আছে। সময় লাগে, অনেকের এক বছর বা বেশি।',
          ev: ['nice-talk-team'],
          ...doctor,
          cue: { view: 'doctor' },
        },
        {
          text: 'বন্ধুত্ব, পড়া বা কাজ বারবার ভাঙলে, বা রাগে কেউ আঘাত পেলে, দেরি নয়।',
          ev: ['nhs-anger', 'nhs-mood-swings-empty'],
          cue: { view: 'pair' },
        },
        { text: 'কোথায় যাবেন বুঝতে না পারলে স্বাস্থ্য বাতায়ন, ১৬২৬৩।', ev: ['bd-16263'], cue: { view: 'talk' } },
        {
          text: 'কেউ এখনই বিপদে থাকলে, বা বুকে তীব্র চাপ হলে, দরকারে ৯৯৯।',
          ev: ['nhs-chest-pain', 'bd-999'],
          cue: { view: 'door', overlay: 'emergency', stage: { glow: ['door'] } },
        },
        {
          text: 'কথা বলার মানুষ না পেলে কান পেতে রই, বেলা ৩টা থেকে রাত ৩টা। ০৯৬১২-১১৯৯১১।',
          ev: ['kaan-pete-roi'],
          cue: { view: 'pair', stage: { glow: [] } },
        },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'talk', overlay: 'alone' },
        },
      ],
    },
    {
      id: 'ji-plan',
      title: 'শান্ত দিনের কাজ',
      beat: 'prepare',
      lens: 'outside',
      setting: 'rural',
      state: start('jhor', 'pair', { ...withRuma, poses: { hero: 'toLeft', near: 'toRight' }, glow: ['lamp'] }, { physiology: calm }),
      segments: [
        { text: 'ঝড়ের কথা ঠিক করতে হয় শান্ত দিনে।', ev: ['mind-friends-limits'], cue: { ease: 5 } },
        { text: 'কী হলে মেঘ জমে? কারও দেরি, কারও চুপ থাকা। দুজনে মিলে লিখে রাখে।', ev: ['mind-friends-limits'], cue: { view: 'near' } },
        { text: 'একটা ইশারাও ঠিক হয়। বাতির আলো কমালে মানে, এখন কথা নয়, একটু পরে।', ev: [], cue: { view: 'lamp', ease: 6 } },
        {
          text: 'ছোটদের ঝড়েও আগে নাম দিন, “তুমি খুব রেগে গেছ”। আঁকতেও দেওয়া যায়। তারপর নিয়মের কথা।',
          ev: ['nhs-child-anger'],
          cue: { view: 'wide', ease: 6 },
        },
      ],
    },
    {
      id: 'ji-again',
      title: 'এবার আধা ঘণ্টা দেরি',
      beat: 'hope',
      lens: 'inside',
      setting: 'rural',
      state: start('jhor', 'wide', { ...alone, poses: { hero: 'gaze' }, glow: ['lamp'], stretch: 0.3 }, { physiology: uneasy }),
      segments: [
        { text: 'কয়েক সপ্তাহ পর। কবিরের আজও আধা ঘণ্টা দেরি। আকাশে মেঘ।', ev: [], cue: { view: 'yard', ease: 6, stage: { stretch: 0.45 } } },
        { text: 'ভয় পেয়েছি। শুধু ভয়।', ev: [], ...inner, cue: { view: 'face', ease: 7, stage: { stretch: 0.3 } } },
        { text: 'সাব্বির বাতির আলো একটু কমায়। ফোনটা পাশে রাখে।', ev: [], cue: { view: 'lamp', ease: 7, stage: { stretch: 0.12 } } },
        {
          text: 'দেরি হলে মনে হয়, আর আসবি না।',
          ev: [],
          ...sabbir,
          cue: { view: 'all', ease: 6, physiology: calm, stage: { ...seated, stretch: 0, poses: { hero: 'toRight', friend: 'toLeft' } } },
        },
        {
          text: 'আগে বলিসনি কেন? এবার থেকে ফোন করে দেব।',
          ev: [],
          ...kabirSits,
          cue: { view: 'friend', stage: { poses: { hero: 'toRight', friend: 'toLeft' } } },
        },
        {
          text: 'মেঘ আবার আসবে। কিন্তু এখন সে জানে কী করতে হয়, আর কাকে বলতে হয়।',
          ev: [],
          cue: { view: 'all', ease: 9, stage: { glow: ['dawn'] } },
        },
      ],
    },
  ],
  casting: { chamber: { hero: 'sakib', near: 'tithi' } },
  keyTerms: [
    {
      term: 'আবেগ সামলানো',
      en: 'Emotion regulation',
      meaning: 'অনুভূতি চেপে রাখা নয়। চেনা, নাম দেওয়া, আর কিছু করার আগে একটু থামা। এটা শেখা যায়।',
      evidence: ['camhs-regulation'],
    },
    {
      term: 'ভেতরে ফাঁকা লাগা',
      en: 'Emptiness',
      meaning: 'নিজের থেকে আর অন্যদের থেকে বিচ্ছিন্ন লাগা। মাপা কঠিন, গবেষণা এখনো কম।',
      evidence: ['miller-2020-empty'],
    },
    {
      term: 'সীমা',
      en: 'Boundaries',
      meaning: 'কী মানা যাবে আর কী যাবে না, শান্ত সময়ে পরিষ্কার করে বলে রাখা। শাস্তি নয়।',
      evidence: ['mind-friends-limits'],
    },
    {
      term: 'থাইরয়েড',
      en: 'Thyroid',
      meaning: 'গলার সামনের গ্রন্থি। বেশি হরমোন বানালে মেজাজ আর ঘুম বদলাতে পারে, বুক ধড়ফড় করতে পারে। রক্ত পরীক্ষায় ধরা পড়ে।',
      evidence: ['nhs-thyroid-over'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'ঝড়ের মাঝখানে লেখা রাগের বার্তাটা?',
      options: ['এখনই পাঠানো', 'রেখে দিয়ে শান্ত হলে পড়া', 'আরও কড়া করে লেখা'],
      answer: 1,
      explain: 'অনুভূতি আর কাজের মাঝে একটু সময়, এটাই সবচেয়ে কাজের।',
      scene: 'ji-hands',
      evidence: ['mind-managing-anger'],
    },
    {
      id: 'q2',
      question: 'কাছের মানুষ চিৎকার করছে। আপনি?',
      options: ['তর্কে জেতা', 'কখন ফিরবেন বলে একটু সরে যাওয়া', 'সব মেনে নেওয়া'],
      answer: 1,
      explain: 'ঝড়ের মধ্যে তর্ক কাজে আসে না। ফিরে আসাটা কাজে আসে।',
      scene: 'ji-stay',
      evidence: ['mind-friends-limits'],
    },
  ],
  today: 1,
  summary: [
    { text: 'রাগের নিচে কী আছে? নামটা বলুন।', still: 'ji-hands-3' },
    { text: 'এখন পাঠাবেন না। শান্ত হলে পড়ুন।', still: 'ji-hands-1' },
    { text: 'একটু সরে যান, আবার ফিরে আসুন।', still: 'ji-stay-1' },
    { text: 'বারবার হলে আগে শরীর, তারপর মন দেখান।', still: 'ji-help-1' },
  ],
  safetyNotes: [
    'কোনো রোগের নাম বলা হয় না, আর দর্শককেও বলা হয় না যে তাঁর এমন রোগ আছে।',
    'নিজেকে আঘাত করার কথা দেখানো, বলা বা ইঙ্গিত করা হয়নি। গায়ে দাগ বা লম্বা হাতা নেই।',
    'মারামারি নেই। রাগে কাউকে আঘাত করা ঠিক, এমন কথা কোথাও নেই।',
    'পাশের মানুষকে সব সহ্য করতে বলা হয়নি। সীমা আর নিজের বিশ্রামের কথা আছে।',
    'ওষুধ নিয়ে কোনো পরামর্শ নেই। আগে শরীরের কারণ খোঁজার কথা আছে।',
    'যার বাঁচতে ইচ্ছে করে না, তার জন্য সাহায্যের পাতা এক চাপে খোলে। কোনো উপায়ের কথা নেই।',
  ],
  review: {
    clinical: 'REVIEW REQUIRED',
    script: 'REVIEW REQUIRED',
    visual: 'REVIEW REQUIRED',
    language: 'REVIEW REQUIRED',
    reviewer: null,
    reviewedAt: null,
  },
  publishStatus: 'PROTOTYPE',
  revisions: [
    {
      version: '0.1.0',
      date: '2026-12-23',
      note: 'সাব্বির, কবির ও রুমার গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি, দৃশ্যগুলো এখনো চালিয়ে দেখা হয়নি।',
    },
  ],
};
