// Authoring source: Badol, who mends phones beside a village market, and the weeks when he heard what nobody else heard.
// Script outline: research topic T30. People and lines are composed examples, and the app says so.
// The picture that carries it: every sound has a place it comes from, one has none; and the tea stall across the lane slides away
// from him each time someone moves off. What brings it back is people, sleep, work, treatment and his own name.
// The word people throw at him is never said here. The whisper is seen as light and never made audible, and its words are never given.
import { back, brain, calm, high, inner, into, person, rising, start } from './shared.mjs';

const laboni = { voice: 'companion', who: 'near' };
const badol = { voice: 'other', who: 'hero' };
const uncle = { voice: 'other', who: 'by' };
const imam = { voice: 'other', who: 'near' };
const guest = { voice: 'other', who: 'guest' };
const friend = { voice: 'other', who: 'friend' };
const doctor = { voice: 'other', who: 'doctor' };
/** Sohel stands twice in the market: beside Badol, and across the lane after he has moved off. One at a time. */
const beside = { away: ['near', 'gone'] };
const left = { away: ['near', 'mate'] };
const sister = { away: ['mate'] };

export default {
  schemaVersion: '1.1.0',
  id: 'voices',
  version: '0.3.0',
  title: 'কেউ নেই, অথচ কথা শোনা যায়',
  subtitle: 'বাদলের দোকান',
  audience: 'যিনি এমন কিছু শোনেন যা অন্যরা শোনে না, আর তাঁর পরিবার, বন্ধু, পাড়ার মানুষ',
  ages: ['teen', 'adult'],
  contentNote:
    'যা অন্যরা শোনে না, তা শোনার একটা ছোট দৃশ্য আছে। ফিসফিসটা শুধু আলোয় দেখানো, শোনানো হয় না। ভারী লাগলে যেকোনো সময় থামুন। বাদল ও লাবনী বানানো চরিত্র।',
  objectives: ['বাদলের ভেতরে আর বাইরে কী হয়', 'পাশের মানুষ কী বলবেন, কী বলবেন না', 'কখন দেরি না করে ডাক্তার, কখন ৯৯৯'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি কারও রোগ নির্ণয় করে না। কোনো মনোরোগ বিশেষজ্ঞ বা ভুক্তভোগী পরিবার এখনো দেখেননি।',
  scenes: [
    {
      id: 'vo-onset',
      title: 'দোকানটা চুপ হয়ে যায়',
      beat: 'onset',
      lens: 'inside',
      setting: 'rural',
      state: start('bazar', 'across', { ...beside, stretch: 0 }),
      segments: [
        { text: 'বিকেল। বাজারের ধারে চায়ের দোকান।', ev: [], cue: { ease: 4 } },
        { text: 'বাদল ফোন সারাই করত। হাতটা ভালো ছিল।', ev: [], cue: { view: 'shop' } },
        { text: 'আজ সে নিজের দোকানের সামনে বসে আছে। পাশে সোহেল।', ev: [], cue: { view: 'mate' } },
        { text: 'এই, চুপ। বাদল তাকাচ্ছে।', ev: [], ...guest, cue: { view: 'guests' } },
        { text: 'কেউ হাসে। সোহেলও উঠে চলে যায়।', ev: [], cue: { view: 'across', stage: { ...left, mood: 0.15 } } },
        { text: 'বাদলের মনে হয়, পুরো দোকানটা দূরে সরে গেল।', ev: [], cue: { view: 'eyes', ease: 6, stage: { stretch: 1, mood: 0.3 } } },
      ],
    },
    {
      id: 'vo-sounds',
      title: 'যে শব্দের কোনো উৎস নেই',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'rural',
      state: start('bazar', 'hero', { ...left, stretch: 0.3, mood: 0.2, glow: ['sounds'] }, { physiology: rising }),
      segments: [
        { text: 'কেটলি। রেডিও। মুরগি। রিকশার ঘণ্টা।', ev: [], cue: { view: 'across', stage: { stretch: 0.5 } } },
        {
          text: 'সব একসঙ্গে মাথায় ঢোকে। কোনটা শুনবে, সে ঠিক করতে পারে না।',
          ev: [],
          cue: { view: 'hero', stage: { stretch: 1, poses: { hero: 'startle' } } },
        },
        {
          text: 'তার মধ্যে আরেকটা শব্দ। খুব আস্তে। খুব কাছে।',
          ev: [],
          cue: { view: 'ear', ease: 5, stage: { glow: ['sounds', 'whisper'], poses: { hero: 'listen' } } },
        },
        { text: 'তোমরা শুনছ না?', ev: [], ...badol, cue: { view: 'face', stage: { mood: 0.35, thoughts: ['কে কথা বলে?'] } } },
        {
          text: 'অন্য শব্দগুলো কোথাও থেকে আসে। এটা আসে শূন্য থেকে।',
          ev: ['nhs-psychosis'],
          cue: { view: 'ear', stage: { thoughts: [], glow: ['whisper'] } },
        },
        { text: 'তবু তার কাছে শব্দটা একদম সত্যি। সে বানিয়ে বলছে না।', ev: ['nimh-schizophrenia', 'mind-voices'], cue: { view: 'face' } },
      ],
      note: 'ফিসফিসটা কী বলে, তা দেখানো হয় না। ভারী লাগলে থামুন।',
    },
    {
      id: 'vo-body',
      title: 'ঘুমহীন তিন রাত',
      beat: 'body',
      lens: 'inside',
      setting: 'rural',
      state: start('raat', 'wide', { mood: 0.3, poses: { hero: 'awake' } }, { physiology: rising }),
      segments: [
        { text: 'তিন রাত ঘুম নেই। খেতে ইচ্ছে করে না।', ev: [], cue: { view: 'body' } },
        {
          text: 'চোখ শুধু এদিক ওদিক। কে আসছে?',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { poses: { hero: 'startle' }, thoughts: ['কে আসছে?'] } },
        },
        {
          text: 'শরীর ধরে নেয়, সামনে বিপদ। মেরুদণ্ড বেয়ে সংকেত নামে।',
          ev: ['openstax-ans'],
          cue: {
            ...into('person', { ...person, spine: 'solid' }),
            paths: ['sympathetic'],
            highlight: ['spine'],
            labels: ['spine'],
            physiology: high,
            ease: 5,
          },
        },
        {
          text: 'বুক ধড়ফড় করে। শ্বাস ছোট হয়। হাত ঘামে।',
          ev: ['openstax-ans'],
          cue: { ...into('torso', person), highlight: ['heart-ventricles'], labels: ['heart-ventricles'] },
        },
        {
          text: 'ঘুম কম হলে মস্তিষ্কের ভয়ের জায়গা বেশি সাড়া দেয়।',
          ev: ['goldstein-2013', 'motomura-2013'],
          cue: {
            ...into('network', brain),
            cut: 1,
            paths: ['threat-network'],
            highlight: ['amygdala', 'insula'],
            labels: ['amygdala'],
            ease: 5,
          },
        },
        {
          text: 'টানা না ঘুমালে চেনা জায়গাও অচেনা লাগতে পারে।',
          ev: ['sleep-dissociation-2015'],
          cue: { ...back('sky', { poses: { hero: 'awake' } }), labels: [], physiology: rising },
        },
      ],
    },
    {
      id: 'vo-brain',
      title: 'ভেতরের কথা, বাইরের মনে হয়',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'rural',
      state: start('raat', 'neck', { mood: 0.2, poses: { hero: 'awake' } }, { physiology: calm }),
      segments: [
        {
          text: 'মনে মনে কথা আমরা সবাই বলি। জানি, ওটা আমারই।',
          ev: ['moseley-2013'],
          cue: { ...into('brain', brain), highlight: ['prefrontal'], labels: ['prefrontal'], ease: 5 },
        },
        {
          text: 'কণ্ঠ শোনার সময় মস্তিষ্কের কথা বলা আর শোনার জায়গাগুলো সাড়া দেয়।',
          ev: ['jardri-voices'],
          cue: { ...into('brain', brain), highlight: ['prefrontal', 'temporal'], labels: ['temporal'] },
        },
        {
          text: 'স্মৃতির জায়গাটাও।',
          ev: ['jardri-voices'],
          cue: { ...into('network', brain), cut: 1, highlight: ['hippocampus'], labels: ['hippocampus'] },
        },
        {
          text: 'গবেষকদের ধারণা, নিজের ভেতরের কথাই তখন বাইরের বলে মনে হয়।',
          ev: ['moseley-2013'],
          cue: { ...into('brain', brain), cut: 0, highlight: ['temporal'], labels: [] },
        },
        {
          text: 'ডোপামিনের কাজ বদলালে সাধারণ শব্দও খুব জরুরি লাগে। এটাও ধারণা।',
          ev: ['howes-2016'],
          cue: { ...into('network', brain), cut: 1, highlight: ['thalamus', 'cingulate'], labels: [] },
        },
        {
          text: 'কারণ একটা নয়। বংশ, বেড়ে ওঠা, বড় আঘাত, ঘুম না হওয়া, নেশা।',
          ev: ['nimh-psychosis', 'nhs-psychosis'],
          cue: { ...back('face', { mood: 0.1, poses: { hero: 'awake' } }), labels: [] },
        },
        { text: 'প্রায়ই কৈশোরের শেষ থেকে পঁচিশের কাছাকাছি শুরু। আগে বা পরেও হয়।', ev: ['nimh-psychosis'], cue: { view: 'body' } },
        { text: 'এটা তার দোষ নয়। ভানও নয়।', ev: ['nimh-psychosis', 'mind-voices'], cue: { view: 'face', stage: { mood: 0 } } },
      ],
      note: 'মস্তিষ্কের ছবিটা একটা ধারণা, বাদলের বা আপনার মস্তিষ্কের ছবি নয়।',
    },
    {
      id: 'vo-outside',
      title: 'বাইরে থেকে যা দেখা যায়',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: start('bazar', 'across', { ...left, stretch: 0.6, mood: 0.1, poses: { hero: 'shrug' } }),
      segments: [
        { text: 'বাইরে থেকে সবাই দেখে, একটা মানুষ একা একা কথা বলছে।', ev: [], cue: { ease: 4 } },
        { text: 'ওই দেখ, আবার শুরু করেছে।', ev: [], ...guest, cue: { view: 'guests' } },
        {
          text: 'সবাই তাকে একটা নাম দিয়ে দেয়। তার নিজের নামটা কেউ আর বলে না।',
          ev: [],
          cue: { view: 'hero', stage: { mood: 0.35, stretch: 1, poses: { hero: 'tired' } } },
        },
        { text: 'সে শোনে। সে-ও কষ্ট পায়।', ev: [], cue: { view: 'face' } },
        {
          text: 'অপমান চিকিৎসার পথও আটকায়। অনেকে এক বছরেরও পরে চিকিৎসা পান।',
          ev: ['who-schizophrenia', 'nimh-psychosis'],
          cue: { view: 'eyes' },
        },
        { text: 'এমন অসুখে বেশির ভাগ মানুষ হিংস্র হন না।', ev: ['nimh-schizophrenia'], cue: { view: 'hero', stage: { mood: 0.15 } } },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'কাছের কারও মধ্যে এমন কিছু দেখছেন?',
        note: 'এটা পরীক্ষা নয়। যা ছোঁবেন, কোথাও রাখা হয় না।',
        cue: { view: 'hero', stage: { mood: 0.15, stretch: 0.6, thoughts: [] } },
        options: [
          {
            text: 'যা নেই, তার উত্তর দেয়',
            cue: { view: 'ear', stage: { glow: ['whisper'], poses: { hero: 'listen' } } },
            reply: 'দেরি নয়। শান্তভাবে, সঙ্গে নিয়ে ডাক্তারের কাছে যান।',
            evidence: ['nhs-psychosis'],
          },
          {
            text: 'সবাই ক্ষতি করবে ভাবে',
            cue: { view: 'eyes', stage: { stretch: 1 } },
            reply: 'এমন বিশ্বাস কিছুতেই না নড়লে ডাক্তার দেখান। তর্ক করে লাভ হয় না।',
            evidence: ['nhs-psychosis', 'mhfa-psychosis'],
          },
          {
            text: 'কথা এলোমেলো',
            cue: { view: 'face', stage: { mood: 0.3 } },
            reply: 'কথা হঠাৎ এলোমেলো হলে বা জড়িয়ে গেলে, মুখ বেঁকে গেলে বা জ্বর থাকলে এখনই হাসপাতাল।',
            evidence: ['nhs-stroke', 'nhs-wales-confusion'],
          },
          {
            text: 'ঘুম নেই, ঘর ছাড়ে না',
            cue: { view: 'hero', stage: { poses: { hero: 'tired' } } },
            reply: 'শুধু এটুকুতে কিছু ধরা যায় না। তবে নতুন বদল হলে ডাক্তারকে বলুন।',
            evidence: ['nimh-psychosis'],
          },
        ],
      },
    },
    {
      id: 'vo-belief',
      title: 'শিকল নয়',
      beat: 'belief',
      lens: 'outside',
      setting: 'rural',
      state: start('uthan', 'three', { mood: 0.15, poses: { hero: 'tired', near: 'toRight', by: 'standing' } }),
      segments: [
        { text: 'জিনে ধরেছে। বেঁধে রাখো।', ev: [], ...uncle, cue: { view: 'by' } },
        { text: 'চাচা খারাপ মানুষ নন। তিনিও ভয় পেয়েছেন।', ev: [], cue: { view: 'three' } },
        {
          text: 'কড়াইলের অল্প কয়েকজন রোগীর এক গবেষণায় প্রায় অর্ধেক আগে কবিরাজ বা ধর্মীয় চিকিৎসকের কাছে গিয়েছিলেন।',
          ev: ['dhaka-help-2026'],
          cue: { view: 'near' },
        },
        { text: 'কারণ নিয়ে মত আলাদা হতে পারে। বেঁধে রাখলে বা মারলে কষ্ট বাড়ে।', ev: ['hrw-shackling'], cue: { view: 'face' } },
        { text: 'শিকলে সংক্রমণ হয়, পেশি শুকায়। মনের আঘাত থেকে যায়।', ev: ['hrw-shackling'], cue: { view: 'body' } },
        { text: 'দোয়া করছি। হাসপাতালেও নিয়ে যান, আমি সঙ্গে যাব।', ev: [], ...imam, cue: { view: 'near', stage: { mood: 0 } } },
        { text: 'দেশের ৩৫৮ জন ইমামকে জিজ্ঞেস করা হয়েছিল। বেশির ভাগ বলেছেন, এটা অসুখ।', ev: ['arafat-imams-2025'], cue: { view: 'pair' } },
        {
          text: 'দোয়া আর ডাক্তার, দুটোই একসঙ্গে চলতে পারে।',
          ev: ['arafat-imams-2025'],
          cue: { view: 'three', stage: { poses: { hero: 'toLeft', by: 'heed' } } },
        },
      ],
    },
    {
      id: 'vo-sister',
      title: 'লাবনী পাশে বসে',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: start('bazar', 'pair', { ...sister, stretch: 1, mood: 0.2, poses: { hero: 'listen', near: 'toRight' } }),
      segments: [
        { text: 'বাদল ভাই।', ev: [], ...laboni, cue: { view: 'near' } },
        { text: 'কত দিন পর কেউ নাম ধরে ডাকল।', ev: [], cue: { view: 'pair', stage: { stretch: 0.8, poses: { hero: 'toLeft' } } } },
        { text: 'তুই শুনছিস না, লাবনী?', ev: [], ...badol, cue: { view: 'ear', stage: { glow: ['whisper'] } } },
        {
          text: 'তার কাছে যা সত্যি, তা নিয়ে তর্ক নয়, হাসিও নয়। ভয়টা নিয়ে কথা।',
          ev: ['mhfa-psychosis', 'mind-voices'],
          cue: { view: 'pair', stage: { glow: [] } },
        },
        { text: 'শান্ত জায়গায়, ছোট ছোট বাক্যে। ছোঁয়ার আগে জিজ্ঞেস করুন।', ev: ['mhfa-psychosis'], cue: { view: 'near' } },
      ],
      interaction: {
        type: 'say',
        prompt: 'আপনি লাবনীর জায়গায় হলে কী বলতেন?',
        cue: { view: 'pair', stage: { ...sister, stretch: 0.8, glow: [], thoughts: [], poses: { hero: 'toLeft', near: 'toRight' } } },
        options: [
          {
            text: 'কেউ নেই, বানিয়ে বলছ!',
            fits: false,
            cue: { view: 'eyes', stage: { stretch: 1, mood: 0.35 } },
            reply: 'বাদল আরও একা হয়ে যায়। তর্ক করে শব্দটা থামানো যায় না।',
            evidence: ['mhfa-psychosis', 'mind-voices'],
          },
          {
            text: 'আমি শুনছি না, কিন্তু তোমার ভয়টা বুঝি।',
            fits: true,
            cue: { view: 'pair', stage: { stretch: 0.3, mood: 0, poses: { hero: 'tellLeft', near: 'toRight' } } },
            reply: 'সত্যিটাও বলা হলো, পাশে থাকাও হলো।',
            evidence: ['mhfa-psychosis', 'mind-voices'],
          },
          {
            text: 'হ্যাঁ, আমিও শুনছি।',
            fits: false,
            cue: { view: 'face', stage: { mood: 0.3, glow: ['whisper'] } },
            reply: 'মিথ্যা সায় দেবেন না। সত্যি কথায় ভরসা থাকে।',
            evidence: ['mhfa-psychosis'],
          },
          {
            text: 'চলো, একসঙ্গে যাই। কখন যাবে?',
            fits: true,
            cue: { view: 'near', stage: { stretch: 0.2, mood: 0, poses: { hero: 'toLeft', near: 'offerRight' } } },
            reply: 'টানাটানি নয়। সময়টা সে বেছে নিল, লাবনী সঙ্গে রইল।',
            evidence: ['mhfa-psychosis', 'mind-voices'],
          },
        ],
      },
    },
    {
      id: 'vo-doctor',
      title: 'বাদলের মুখে বাদলের কথা',
      beat: 'help',
      lens: 'outside',
      setting: 'rural',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'বাদল, আপনার কথা আগে আপনার মুখেই শুনি।', ev: ['nimh-psychosis'], ...doctor, cue: { view: 'doctor' } },
        { text: 'ডাক্তার শরীরও দেখেন। না ঘুমালে, নেশায় বা অন্য অসুখেও এমন হয়।', ev: ['nimh-psychosis'], cue: { view: 'talk' } },
        {
          id: 'vo-doctor-2c',
          text: 'বেশির ভাগের শুরু কিশোর বয়সের শেষে বা বিশের কোঠায়। ছেলেদের একটু আগে।',
          ev: ['who-schizophrenia'],
          cue: { view: 'pair' },
        },
        {
          id: 'vo-doctor-2b',
          text: 'জ্বর খুব বেশি হলেও মানুষ যা নেই তা দেখতে বা শুনতে পারে। তখনও দেরি নয়, আজই ডাক্তার।',
          ev: ['nhs-hallucinations'],
          cue: { view: 'doctor' },
        },
        { text: 'তাড়াতাড়ি চিকিৎসা শুরু হলে সাধারণত বেশি কাজে দেয়।', ev: ['nhs-psychosis', 'nimh-psychosis'], cue: { view: 'pair' } },
        { text: 'ওষুধ, কথা বলে চিকিৎসা, পরিবারকে নিয়ে বসা। একসঙ্গে চলে।', ev: ['who-schizophrenia', 'nhs-psychosis'], cue: { view: 'talk' } },
        {
          text: 'একটু ভালো লাগলেই ওষুধ হঠাৎ বন্ধ নয়। অসুবিধা হলে ডাক্তারকে বলুন।',
          ev: ['nhs-psychosis', 'nimh-schizophrenia'],
          cue: { view: 'doctor' },
        },
        {
          text: 'অনেকে ভালো হয়ে ওঠেন। কারও লক্ষণ কিছুটা থাকে, জীবনও চলে।',
          ev: ['who-schizophrenia', 'nimh-psychosis'],
          cue: { view: 'face' },
        },
        {
          text: 'নিজের বা কারও ক্ষতির ভয় থাকলে অপেক্ষা নয়। ফোন করুন ৯৯৯।',
          ev: ['nhs-psychosis', 'bd-999'],
          cue: { view: 'door', overlay: 'emergency' },
        },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'pair', overlay: 'alone' },
        },
      ],
      note: 'ঢাকায় শেরেবাংলা নগরে জাতীয় মানসিক স্বাস্থ্য ইনস্টিটিউট আছে। দূরে হলে আগে কাছের সরকারি হাসপাতালে যান।',
    },
    {
      id: 'vo-family',
      title: 'লাবনীরও বিশ্রাম দরকার',
      beat: 'companion',
      lens: 'outside',
      setting: 'rural',
      state: start('bela', 'wide', { stretch: 0, mood: 0.1, poses: { hero: 'tired', by: 'sit' } }),
      segments: [
        { text: 'লাবনী এখন সারা দিন ভাইয়ের পাশে। সে নিজেও ক্লান্ত।', ev: [], cue: { view: 'face' } },
        { text: 'ঢাকার এক গবেষণায় যত্ন নেওয়া স্বজনদের চাপ ছিল গড়ে মাঝারি থেকে বেশি।', ev: ['dhaka-caregivers-2023'], cue: { view: 'wide' } },
        { text: 'আজ বিকেলটা আমি বাদলের কাছে থাকব। তুই একটু ঘুমা।', ev: [], ...uncle, cue: { view: 'by' } },
        {
          text: 'যে চাচা শিকলের কথা বলেছিলেন, তিনিই এখন পাশে বসেন।',
          ev: [],
          cue: { view: 'three', stage: { mood: 0, poses: { hero: 'toLeft', by: 'sit' } } },
        },
        { text: 'যিনি যত্ন নেন, তাঁরও ঘুম, খাওয়া আর কথা বলার একজন মানুষ দরকার।', ev: ['mind-voices'], cue: { view: 'face' } },
      ],
      interaction: {
        type: 'settle',
        prompt: 'লাবনীর সঙ্গে আস্তে শ্বাস ছাড়ুন। প্রতিবার একবার ছুঁয়ে দিন।',
        cue: { ...into('person', { ...person, airways: 'solid' }), highlight: [], labels: [] },
        done: 'কাঁধ দুটো একটু নামল। এবার লাবনী ঘুমাতে যাবে।',
        note: 'এটা ক্লান্ত যত্নকারীর জন্য, বাদলের চিকিৎসা নয়। মাথা ঘুরলে থামুন।',
        rates: [96, 90, 84, 78, 74],
      },
    },
    {
      id: 'vo-steps',
      title: 'ঝাঁপ আবার খোলে',
      beat: 'steps',
      lens: 'outside',
      setting: 'rural',
      state: start('meramat', 'shop', { away: ['near'], stretch: 1, mood: 0.15 }),
      segments: [
        { text: 'কয়েক সপ্তাহ পরে। দোকানের ঝাঁপ আবার খোলা।', ev: [], cue: { ease: 4 } },
        { text: 'কাজ, ঘুম, ওষুধ, মানুষ। কোনোটা একা সব করে না।', ev: ['who-schizophrenia', 'nhs-psychosis'], cue: { view: 'table' } },
        { text: 'কতটা কাজ, কখন কাজ, সেটা বাদল নিজেই ঠিক করে।', ev: ['nimh-psychosis', 'mhfa-psychosis'], cue: { view: 'hands' } },
      ],
      interaction: {
        type: 'touch',
        prompt: 'ছয়টা জিনিস ছুঁয়ে দিন। চায়ের দোকানটা কাছে ফিরবে।',
        done: 'দোকানটা আবার রাস্তার ওপারেই।',
        note: 'কোন ওষুধ, কতটা, কত দিন: সেটা শুধু ডাক্তার ঠিক করেন।',
        cue: { view: 'table', stage: { away: [] } },
        from: { stretch: 1, mood: 0.3, pale: 0.35 },
        spots: [
          { mark: 'near', name: 'লাবনী', reply: 'নাম ধরে ডাকা। ছোট কথা, বড় ভরসা।', evidence: ['mind-voices'], cue: { view: 'table' } },
          {
            mark: 'medicine',
            name: 'ওষুধ',
            reply: 'নিয়ম মতো ওষুধ। নিজে থেকে হঠাৎ বন্ধ নয়।',
            evidence: ['nhs-psychosis', 'nimh-schizophrenia'],
            cue: { view: 'table' },
          },
          {
            mark: 'clock',
            name: 'ঘড়ি',
            reply: 'রাতে ঘুমের সময় ঠিক রাখা। ঘুম ভেঙে গেলে ডাক্তারকে বলা।',
            evidence: ['nimh-psychosis'],
            cue: { view: 'table' },
          },
          {
            mark: 'tool',
            name: 'স্ক্রু ড্রাইভার',
            reply: 'আজ একটা ফোন। ছোট কাজ, নিজের হাতে।',
            evidence: ['who-schizophrenia', 'mind-voices'],
            cue: { view: 'table' },
          },
          {
            mark: 'tea',
            name: 'চা',
            reply: 'সোহেল চা পাঠিয়েছে। বন্ধু ফিরলে দূরত্ব কমে।',
            evidence: ['who-schizophrenia'],
            cue: { view: 'table' },
          },
          {
            mark: 'phone',
            name: 'ফোন',
            reply: 'ডাক্তারের কাছে পরের যাওয়ার দিনটা লেখা আছে।',
            evidence: ['nimh-psychosis', 'nimh-schizophrenia'],
            cue: { view: 'table' },
          },
        ],
      },
    },
    {
      id: 'vo-close',
      title: 'আজ দিনটা ভালো',
      beat: 'hope',
      lens: 'inside',
      setting: 'rural',
      state: start('meramat', 'ear', { away: ['near'], stretch: 0, glow: ['whisper'] }),
      segments: [
        { text: 'কোনো কোনো দিন ফিসফিসটা এখনো আসে।', ev: ['nimh-psychosis', 'who-schizophrenia'], cue: { ease: 4 } },
        { text: 'বাদল ভাই, ফোনটা একটু দেখবেন?', ev: [], ...friend, cue: { view: 'across', stage: { glow: [] } } },
        { text: 'দেখি, দাও।', ev: [], ...badol, cue: { view: 'hands' } },
        { text: 'আজ দিনটা ভালো।', ev: [], ...badol, cue: { view: 'face', ease: 5 } },
        {
          text: 'এমন কিছু শুনলে আপনি একা নন। চিকিৎসা আছে। আজই কাছের কাউকে বলুন।',
          ev: ['nhs-psychosis', 'who-schizophrenia'],
          cue: { view: 'pair', stage: { away: [] } },
        },
        { text: 'আর পাশের মানুষটিকে আজ তাঁর নাম ধরে ডাকুন।', ev: ['mind-voices'], cue: { view: 'wide' } },
      ],
    },
  ],
  casting: {
    raat: { hero: 'badol', guard: null },
    uthan: { hero: 'badol', near: 'imam', by: 'karim' },
    chamber: { hero: 'badol', near: 'laboni' },
    bela: { hero: 'laboni', near: null, by: 'karim' },
  },
  keyTerms: [
    {
      term: 'সাইকোসিস',
      en: 'Psychosis',
      meaning: 'কিছু সময়ের জন্য কোনটা বাস্তব, তা আলাদা করা কঠিন হওয়া। এটা একটা লক্ষণ, কারও পরিচয় নয়।',
      evidence: ['nhs-psychosis', 'nimh-psychosis'],
    },
    {
      term: 'হ্যালুসিনেশন',
      en: 'Hallucination',
      meaning: 'যা অন্যরা শোনে বা দেখে না, তা শোনা বা দেখা। যাঁর হয়, তাঁর কাছে তা সত্যি।',
      evidence: ['nhs-psychosis', 'nimh-schizophrenia'],
    },
    {
      term: 'ডোপামিন',
      en: 'Dopamine',
      meaning: 'মস্তিষ্কের একটা বার্তাবাহক। কোন জিনিসটা জরুরি, তা চেনাতে সাহায্য করে।',
      evidence: ['howes-2016'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'বাদল বলে, "তোমরা শুনছ না?" কী বললে ভালো?',
      options: ['কেউ নেই, চুপ করো', 'আমি শুনছি না, কিন্তু ভয়টা বুঝি', 'হ্যাঁ, আমিও শুনছি'],
      answer: 1,
      explain: 'তর্ক নয়, মিথ্যা সায়ও নয়। ভয়টা নিয়ে কথা।',
      scene: 'vo-sister',
      evidence: ['mhfa-psychosis', 'mind-voices'],
    },
    {
      id: 'q2',
      question: 'একটু ভালো লাগছে। ওষুধ কি বন্ধ করা যায়?',
      options: ['হ্যাঁ, নিজেই বন্ধ করব', 'না, আগে ডাক্তারের সঙ্গে কথা', 'এক দিন পর পর খাব'],
      answer: 1,
      explain: 'হঠাৎ বন্ধ করলে কষ্টটা ফিরে আসতে পারে।',
      scene: 'vo-doctor',
      evidence: ['nhs-psychosis', 'nimh-schizophrenia'],
    },
  ],
  summary: [
    { text: 'তার কাছে শব্দটা সত্যি। এটা ভান নয়।', still: 'vo-sounds-6' },
    { text: 'তর্ক নয়, শিকল নয়। নাম ধরে ডাকুন।', still: 'vo-sister-2' },
    { text: 'দেরি না করে ডাক্তার। ওষুধ হঠাৎ বন্ধ নয়।', still: 'vo-doctor-1' },
    { text: 'ক্ষতির ভয় থাকলে এখনই ৯৯৯।', still: 'vo-doctor-7' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'শব্দের দৃশ্যটা কাউকে কষ্ট দিতে পারে কি না, তা মনোরোগ বিশেষজ্ঞ ও ভুক্তভোগী পরিবার আগে দেখবেন। ফিসফিসটা শোনানো হয় না, কথাগুলোও বলা হয় না।',
    'মানুষকে ছোট করার কোনো ডাকনাম এই গল্পে উচ্চারণ করা হয় না। মারধর বা শিকল দেখানো হয় না।',
    'কারণ নিয়ে কোনো বিশ্বাসকে ঠাট্টা করা হয়নি। দোয়ার জায়গায় চিকিৎসা বসানো হয়নি, পাশে রাখা হয়েছে।',
    'মস্তিষ্কের ব্যাখ্যা দুটো গবেষকদের ধারণা, প্রমাণিত কারণ নয়। কোনো ওষুধের নাম বা মাত্রা বলা হয়নি।',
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
      note: 'বাদলের গল্পের প্রথম খসড়া। কোড লেখা হয়েছে, চালিয়ে দেখা হয়নি। চিকিৎসা ও ভাষার দিক কোনো বিশেষজ্ঞ দেখেননি।',
    },
    { version: '0.2.0', date: '2026-12-23', note: 'জ্বরে এমন হওয়ার কথা যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
    { version: '0.3.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: vo-doctor-2c। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
  ],
};
