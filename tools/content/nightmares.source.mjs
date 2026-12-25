// Authoring source: Tuli and the stair that never ends. The dream itself is the place; the bedroom is what is outside it.
// Script outline: research topic T32. People and lines are composed examples, and the app says so.
import { back, brain, calm, high, inner, into, lungs, person, rising, start } from './shared.mjs';
import { leave, moment } from './body.mjs';

const mitu = { voice: 'companion', who: 'near' };
const khala = { voice: 'other', who: 'by' };
const doctor = { voice: 'other', who: 'doctor' };
/** In the dream she is on her own; in the bed her sister lies beside her, and later sits up with her. */
const lost = { away: ['near'], stretch: 1, mood: 0.35, poses: { hero: 'lost' } };
const bed = { away: ['near'], poses: { hero: 'asleep' } };
const woken = { away: ['near'], mood: 0.2, poses: { hero: 'frozen' } };
const sitting = { away: ['sister'], mood: 0, glow: ['lamp'], poses: { hero: 'rested', near: 'offerRight' } };
const two = { away: ['by'], poses: { hero: 'toLeft', near: 'toRight' } };
const asleep = { heartRate: 60, breathRate: 11, breathDepth: 0.45, tension: 0 };

export default {
  schemaVersion: '1.1.0',
  id: 'nightmares',
  version: '0.4.0',
  title: 'স্বপ্ন ও দুঃস্বপ্ন',
  subtitle: 'তুলির শেষ না হওয়া সিঁড়ি',
  audience: 'যাঁর দুঃস্বপ্নে ঘুম ভাঙে, আর যিনি তাঁর পাশে ঘুমান',
  ages: ['teen', 'adult'],
  contentNote: 'শুরুতে একটা দুঃস্বপ্নের দৃশ্য আছে। কেউ আঘাত পায় না। ভয় লাগলে থামুন। তুলি বানানো চরিত্র।',
  objectives: ['দুঃস্বপ্নে ভেতরে কী হয়', 'রাতে ঘুম ভাঙলে কী করবেন, দিনে কী করবেন', 'কখন ডাক্তার দেখাবেন'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি স্বপ্নের মানে বলে না, রোগও নির্ণয় করে না।',
  scenes: [
    {
      id: 'dr-onset',
      title: 'সিঁড়ি শেষ হয় না',
      beat: 'onset',
      lens: 'inside',
      setting: 'urban',
      state: start('shopno', 'wide', { ...lost, stretch: 0.35, mood: 0.1 }, { physiology: rising }),
      segments: [
        { text: 'পরীক্ষার দিন। তুলি হলে ঢুকবে।', ev: [], cue: { ease: 4 } },
        { text: 'সিঁড়ি শেষ হয় না।', ev: [], cue: { view: 'up', ease: 5, stage: { stretch: 1, mood: 0.25 } } },
        {
          text: 'দেরি হয়ে গেল। দরজা কোথায়?',
          ev: [],
          ...inner,
          cue: { view: 'face', physiology: high, stage: { mood: 0.35, thoughts: ['দেরি হয়ে গেল', 'দরজা কোথায়?'] } },
        },
        { text: 'দরজাটা গলে যাচ্ছে।', ev: [], cue: { view: 'door', stage: { thoughts: [] } } },
        { text: 'পরীক্ষার খাতা পানিতে ভাসছে।', ev: [], cue: { view: 'paper' } },
      ],
    },
    {
      id: 'dr-wake',
      title: 'রাত তিনটা',
      beat: 'body',
      lens: 'inside',
      setting: 'urban',
      state: start('khat', 'face', { ...woken, mood: 0.35 }, { physiology: high }),
      segments: [
        { text: 'ধড়ফড় করে ঘুম ভাঙল।', ev: ['nhs-nightmares', 'cleveland-nightmare'], cue: { ease: 1.5 } },
        {
          text: 'বুক ঢিপঢিপ করছে। শ্বাস দ্রুত। শরীর ঘামে ভেজা।',
          ev: ['cleveland-nightmare'],
          cue: { ...into('person', person, woken), highlight: ['heart-ventricles', 'airways'], ease: 4 },
        },
        { text: 'এটার মানে কী? খারাপ কিছু হবে?', ev: [], ...inner, cue: { ...back('cheek', { ...woken, thoughts: ['খারাপ কিছু হবে?'] }) } },
        {
          text: 'এ ঘরে কোনো সিঁড়ি নেই। তুলি নিজের বিছানায়।',
          ev: ['nhsinform-grounding'],
          cue: { view: 'wide', physiology: rising, ease: 6, stage: { ...woken, mood: 0.1, thoughts: [] } },
        },
        {
          id: 'dr-wake-5',
          text: 'মাঝেমধ্যে দুঃস্বপ্ন অনেকেরই হয়। ছোটদেরও, বড়দেরও।',
          ev: ['cleveland-nightmare', 'nhs-nightmares'],
          cue: { view: 'cheek' },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনার কি এমন হয়?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'একই স্বপ্ন বারবার আসে',
            cue: { view: 'face', stage: { ...woken } },
            reply: 'কারও কারও আসে। দিনের বেলা এর শেষটা বদলানো যায়, সামনেই দেখবেন।',
            evidence: ['cleveland-nightmare', 'aasm-nightmare-2018', 'rcn-nightmares'],
          },
          {
            text: 'আবার ঘুমাতে ভয় লাগে',
            cue: { view: 'cheek', stage: { ...woken } },
            reply: 'ভয়টা সত্যি। আগে আলো জ্বালান, একটু বসুন।',
            evidence: ['nhs-nightmares', 'nhsinform-grounding'],
          },
          {
            text: 'সারা দিন মন ভার থাকে',
            cue: { view: 'window', stage: { ...woken } },
            reply: 'ঘন ঘন এমন হলে একা টানবেন না। ডাক্তারকে বলার মতোই কথা এটা।',
            evidence: ['nhs-nightmares', 'cleveland-nightmare'],
          },
          {
            text: 'আমার হয় না',
            cue: { view: 'top', stage: { ...bed, mood: 0 } },
            reply: 'তাহলে মিতুর জায়গা থেকে দেখুন। সে পাশেই ঘুমায়।',
            evidence: ['nhs-helping-others'],
          },
        ],
      },
    },
    {
      id: 'dr-brain',
      title: 'স্বপ্নের সময় মাথার ভেতর',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'urban',
      state: start('khat', 'top', { ...bed }, { physiology: asleep }),
      segments: [
        { text: 'ঘুমের একটা অংশে স্পষ্ট স্বপ্ন বেশি আসে।', ev: ['sharon-2024'] },
        {
          text: 'তখন চোখ নড়ে। হাত-পা প্রায় স্থির থাকে।',
          ev: ['sharon-2024', 'cleveland-rbd'],
          cue: { ...into('person', { ...person, brainstem: 'solid' }, bed), highlight: ['brainstem'], labels: ['brainstem'] },
        },
        {
          text: 'ছবি দেখার আর অনুভূতির জায়গাগুলো তখন খুব সচল।',
          ev: ['sharon-2024'],
          cue: {
            view: 'brain',
            parts: { ...brain, amygdala: 'solid' },
            cut: 0.6,
            highlight: ['occipital', 'amygdala'],
            labels: ['occipital', 'amygdala'],
          },
        },
        {
          text: 'হিসাব মেলানোর জায়গাটা তখন কম সচল।',
          ev: ['sharon-2024'],
          cue: { view: 'head', cut: 0, highlight: ['prefrontal'], labels: ['prefrontal'] },
        },
        {
          text: 'তাই সিঁড়ি না ফুরালেও স্বপ্নে অবাক লাগে না। সবই সত্যি মনে হয়।',
          ev: ['sharon-2024'],
          cue: { ...back('up', { ...lost, place: 'shopno', mood: 0.2 }), labels: [] },
        },
      ],
      note: 'কেন আমরা স্বপ্ন দেখি, তা এখনো পুরো জানা নেই।',
    },
    {
      id: 'dr-outside',
      title: 'মিতু যা দেখল',
      beat: 'companion',
      lens: 'outside',
      setting: 'urban',
      state: start('khat', 'top', { ...bed, mood: 0.15 }, { physiology: high }),
      segments: [
        { text: 'মিতুর ঘুম ভাঙে। পাশে তুলির শ্বাস দ্রুত, কপালে ঘাম।', ev: ['cleveland-nightmare'] },
        null,
        { text: 'আমি আছি। পানি খাবি?', ev: [], ...mitu, cue: leave('near', { ...sitting }, { physiology: rising }) },
        {
          text: 'আলো, পানি, চেনা গলা। তুলির শ্বাস ধীরে নামে।',
          ev: ['nhsinform-grounding', 'mindwell-helper'],
          cue: { ...leave('face', { ...sitting }), physiology: calm, ease: 6 },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'আপনি মিতুর জায়গায় হলে কী বলতেন?',
        options: [
          {
            text: 'এটা স্বপ্ন ছিল। তুই ঘরেই আছিস।',
            fits: true,
            cue: { view: 'pair', stage: { ...sitting } },
            reply: 'সে এখন কোথায় আছে, সেটা মনে করিয়ে দেওয়াই ভালো। এতে ভয় কমে।',
            evidence: ['nhsinform-grounding', 'mindwell-helper'],
          },
          {
            text: 'এত বড় মেয়ে, স্বপ্নে ভয় পায়!',
            fits: false,
            cue: { view: 'face', stage: { ...sitting, mood: 0.3, poses: { hero: 'frozen', near: 'sit' } } },
            reply: 'লজ্জা পেলে সে আর বলবে না। দুঃস্বপ্ন বড়দেরও হয়।',
            evidence: ['nhs-nightmares', 'nhs-helping-others'],
          },
          {
            text: 'বলতে চাইলে শুনব। না চাইলেও বসছি।',
            fits: true,
            cue: { view: 'near', stage: { ...sitting } },
            reply: 'জোর নেই, তাড়া নেই। পাশে থাকাটাই বড়।',
            evidence: ['nhs-helping-others'],
          },
          {
            text: 'এমন স্বপ্ন মানেই বিপদ!',
            fits: false,
            cue: { view: 'cheek', stage: { ...sitting, mood: 0.35, poses: { hero: 'frozen', near: 'sit' } } },
            reply: 'এতে কাজ হয় না। আস্তে, ছোট কথায় পাশে থাকুন।',
            evidence: ['mindwell-helper'],
          },
        ],
      },
    },
    {
      id: 'dr-belief',
      title: 'বলতে নেই?',
      beat: 'belief',
      lens: 'outside',
      setting: 'urban',
      state: start('khata', 'three', { poses: { hero: 'toLeft', near: 'toRight' } }),
      segments: [
        { text: 'স্বপ্নের কথা কাউকে বলতে নেই।', ev: [], ...khala, cue: { view: 'three' } },
        {
          text: 'অনেক ঘরেই এ কথা চলে। বলবে কি না, সেটা তুলির ইচ্ছা।',
          ev: [],
          cue: { view: 'face', stage: { poses: { hero: 'tired', near: 'toRight' } } },
        },
        { text: 'কেন স্বপ্ন দেখি, বিজ্ঞানও পুরো জানে না।', ev: ['sharon-2024'], cue: moment('dreaming') },
        {
          text: 'তবে চাপে থাকলে দুঃস্বপ্ন বাড়তে পারে। সামনে তুলির পরীক্ষা।',
          ev: ['nhs-nightmares'],
          cue: leave('face', { poses: { hero: 'tired' }, thoughts: ['পরীক্ষা'] }),
        },
        {
          text: 'মন চাইলে বলুন, এমন কাউকে যে হাসবে না।',
          ev: ['nhs-helping-others'],
          cue: { view: 'pair', stage: { ...two, thoughts: [] } },
        },
      ],
    },
    {
      id: 'dr-rewrite',
      title: 'শেষটা বদলানো',
      beat: 'steps',
      lens: 'inside',
      setting: 'urban',
      state: start('khata', 'desk', { ...two, stretch: 0, poses: { hero: 'write', near: 'toRight' } }),
      segments: [
        { text: 'একই স্বপ্ন বারবার এলে দিনের আলোয় একটা কাজ করা যায়।', ev: ['aasm-nightmare-2018', 'aasm-irt-children', 'rcn-nightmares'] },
        {
          id: 'dr-rewrite-1b',
          text: 'তবে সত্যি কোনো ভয়ের ঘটনা স্বপ্নে ফিরে এলে একা করবেন না। বিশেষজ্ঞের সঙ্গে করুন।',
          ev: ['nhs-nightmares', 'aasm-nightmare-2018'],
        },
        {
          text: 'স্বপ্নটা ভাবুন, চাইলে আঁকুন। তারপর শেষটা বদলে দিন।',
          ev: ['aasm-nightmare-2018', 'cleveland-nightmare'],
          cue: { view: 'page', stage: { poses: { hero: 'sit', near: 'toRight' } } },
        },
        { text: 'সিঁড়ির মাথায় একটা দরজা দিই।', ev: [], ...inner, cue: { view: 'page', ease: 6, stage: { stretch: 1 } } },
        {
          text: 'নতুন শেষটা রোজ দিনের বেলা একটু ভাবুন।',
          ev: ['cleveland-nightmare', 'aasm-nightmare-2018'],
          cue: { view: 'pair', stage: { ...two } },
        },
      ],
      interaction: {
        type: 'touch',
        prompt: 'এবার স্বপ্নটা বদলান। চারটা জিনিস স্পর্শ করুন।',
        note: 'এই পদ্ধতির বেশির ভাগ গবেষণা বড়দের নিয়ে।',
        done: 'একই স্বপ্ন, নতুন শেষ।',
        cue: { view: 'touch', stage: { place: 'shopno', away: ['near'], poses: { hero: 'free' } } },
        from: { stretch: 1, mood: 0.35 },
        spots: [
          {
            mark: 'door',
            name: 'দরজা',
            reply: 'সিঁড়ি ছোট হলো। দরজার ওপাশে সকাল।',
            evidence: ['cleveland-nightmare'],
            cue: { view: 'touch' },
          },
          {
            mark: 'lamp',
            name: 'হারিকেন',
            reply: 'হারিকেন জ্বলল। এখন পথ দেখা যায়।',
            evidence: ['cleveland-nightmare'],
            cue: { view: 'touch' },
          },
          {
            mark: 'papers',
            name: 'পরীক্ষার খাতা',
            reply: 'খাতাগুলো কাগজের নৌকা হয়ে গেল।',
            evidence: ['cleveland-nightmare'],
            cue: { view: 'touch' },
          },
          { mark: 'pond', name: 'পানি', reply: 'কালো পানিতে শাপলা ফুটল।', evidence: ['cleveland-nightmare'], cue: { view: 'touch' } },
        ],
      },
    },
    {
      id: 'dr-night',
      title: 'রাতে আবার ভাঙলে',
      beat: 'prepare',
      lens: 'inside',
      setting: 'urban',
      state: start('khat', 'lamp', { away: ['near'], glow: ['lamp'], poses: { hero: 'rested' } }, { physiology: rising }),
      segments: [
        { text: 'আগে আলো জ্বালান।', ev: ['nhsinform-grounding', 'forthvalley-nightmares'] },
        { text: 'নিজেকে বলুন, এটা স্বপ্ন ছিল। আমি আমার ঘরে।', ev: ['nhsinform-grounding', 'forthvalley-nightmares'], cue: { view: 'wide' } },
        {
          text: 'হালকা করে শ্বাস নিন। আরও আস্তে ছাড়ুন।',
          ev: ['nhs-breathing', 'cntw-panic-2020'],
          cue: {
            ...into('breathing', lungs, { away: ['near'], glow: ['lamp'], poses: { hero: 'rested' } }),
            physiology: { ...calm, breathRate: 7 },
            ease: 5,
            highlight: ['diaphragm'],
          },
        },
        {
          text: 'রোজ একই সময়ে ওঠা, আর শোয়ার আগে একটু শান্ত সময়। এতেও লাভ হয়।',
          ev: ['nhs-nightmares', 'nhs-insomnia'],
          cue: { ...back('window', { away: ['near'], glow: ['lamp'], poses: { hero: 'rested' } }) },
        },
      ],
    },
    {
      id: 'dr-worse',
      title: 'যা করলে বাড়ে',
      beat: 'urge',
      lens: 'inside',
      setting: 'urban',
      state: start('khat', 'face', { ...woken }, { physiology: rising }),
      segments: [
        { text: 'আজ আর ঘুমাবই না।', ev: [], ...inner, cue: { stage: { thoughts: ['ঘুমাবই না'] } } },
        {
          text: 'রাত জাগলে ভয় কমে না। শুধু পরের দিনটা ভারী হয়।',
          ev: ['nhs-insomnia'],
          cue: { ...back('desk', { place: 'khata', away: ['near', 'by'], mood: 0.1, poses: { hero: 'doze' } }) },
        },
        {
          id: 'dr-worse-2b',
          text: 'বই খুলে ঝিমাচ্ছিস? পড়ায় একদম মন নেই!',
          ev: [],
          ...khala,
          cue: { view: 'three', stage: { away: ['near'] } },
        },
        {
          id: 'dr-worse-2c',
          text: 'মন আছে। ভাঙা ঘুমের পর চোখ লেগে আসে। আগে জিজ্ঞেস করুন, রাতটা কেমন গেল।',
          ev: ['nhs-insomnia', 'nhs-helping-others'],
          cue: { view: 'face' },
        },
        { text: 'শোয়ার আগে ফোন, চা আর সিগারেট বাদ।', ev: ['nhs-insomnia'], cue: { view: 'pair', stage: { ...two, mood: 0 } } },
        {
          text: 'ভয়ের স্বপ্ন দেখে তাড়াহুড়া করে কিছু ঠিক করবেন না। আগে মনটা শান্ত হোক।',
          ev: [],
          cue: { view: 'three', stage: { away: [], poses: { hero: 'sit', near: 'toRight' } } },
        },
      ],
    },
    {
      id: 'dr-help',
      title: 'ডাক্তারের ঘরে',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide'),
      segments: [
        { text: 'দুঃস্বপ্ন নিয়মিত এলে, আর ঘুম বা দিন নষ্ট করলে ডাক্তার দেখান।', ev: ['nhs-nightmares', 'cleveland-nightmare'] },
        {
          id: 'dr-help-1b',
          text: 'ঘন ঘন হলে দিনে ঝিমুনি আসতে পারে। পড়া আর মেজাজে টান পড়তে পারে, শুতেও ভয় লাগতে পারে।',
          ev: ['mayo-nightmare'],
          cue: moment('low-energy'),
        },
        { text: 'কোনো ভয়ের ঘটনার পর শুরু হয়েছে? আজ বলতে না চাইলেও চলবে।', ev: ['nhs-nightmares'], ...doctor, cue: leave('doctor') },
        {
          text: 'পেছনে মনের পুরোনো আঘাত থাকতে পারে, কোনো ওষুধের প্রভাবও থাকতে পারে।',
          ev: ['nhs-nightmares', 'cleveland-nightmare'],
          cue: { view: 'talk' },
        },
        { text: 'কথা বলে করার চিকিৎসা আছে। তাতে অনেকের দুঃস্বপ্ন কমে।', ev: ['nhs-nightmares', 'aasm-nightmare-2018'], cue: { view: 'face' } },
        {
          id: 'dr-help-4c',
          text: 'ছোটদের দুঃস্বপ্ন অনেক সময় তিন থেকে ছয় বছরে শুরু হয়। বয়সের সঙ্গে কমে আসে।',
          ev: ['mayo-nightmare'],
          cue: { view: 'doctor' },
        },
        {
          id: 'dr-help-4d',
          text: 'শিশু ভয় পেয়ে জাগলে পাশে থাকুন। দিনে বুঝিয়ে বলুন, স্বপ্নটা সত্যি নয়।',
          ev: ['cleveland-child-nightmares'],
          cue: { view: 'pair' },
        },
        {
          id: 'dr-help-4b',
          text: 'মনোরোগ বিশেষজ্ঞ, মনোবিজ্ঞানী, বা কাছের হাসপাতালের ডাক্তার দিয়ে শুরু করুন।',
          ev: ['nhs-nightmares'],
          cue: { view: 'wide' },
        },
        { text: 'নিজে নিজে ওষুধ বন্ধ বা শুরু করবেন না।', ev: ['nhs-antidepressant-stop'], ...doctor, cue: { view: 'talk' } },
        {
          text: 'ঘুমের মধ্যে হাত-পা ছুড়ে কারও আঘাত লাগলে দেরি করবেন না।',
          ev: ['cleveland-rbd'],
          cue: { view: 'door', stage: { glow: ['door'] } },
        },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'pair', overlay: 'alone', stage: { glow: [], poses: { hero: 'tired', near: 'offerRight' } } },
        },
      ],
    },
    {
      id: 'dr-close',
      title: 'সিঁড়ির মাথায় সকাল',
      beat: 'hope',
      lens: 'inside',
      setting: 'urban',
      state: start('shopno', 'wide', { away: ['near'], stretch: 0.3, mood: 0.1, poses: { hero: 'lost' } }, { physiology: rising }),
      segments: [
        { text: 'আবার সেই সিঁড়ি।', ev: [] },
        {
          text: 'এবার মাথায় একটা দরজা আছে।',
          ev: ['cleveland-nightmare'],
          cue: { view: 'door', physiology: calm, ease: 6, stage: { stretch: 0, mood: 0, glow: ['lamp'], poses: { hero: 'free' } } },
        },
        { text: 'চল, একসঙ্গে উঠি।', ev: [], ...mitu, cue: { view: 'back', stage: { away: [] } } },
        { text: 'দুঃস্বপ্ন আবার আসতে পারে। এবার তুলি জানে কী করতে হয়।', ev: ['nhs-nightmares', 'aasm-nightmare-2018'], cue: { view: 'touch' } },
        {
          text: 'দুই বোন ঘুমায়। আলোটা হাতের কাছেই।',
          ev: [],
          cue: { ...back('top', { ...bed, place: 'khat', stretch: 0, glow: [] }), physiology: asleep },
        },
      ],
    },
  ],
  casting: { chamber: { hero: 'tuli', near: 'mitu' } },
  keyTerms: [
    { term: 'দুঃস্বপ্ন', en: 'Nightmare', meaning: 'এমন ভয়ের স্বপ্ন, যাতে ঘুম ভেঙে যায় আর স্বপ্নটা মনে থাকে।', evidence: ['nhs-nightmares'] },
    {
      term: 'স্বপ্নের শেষ বদলানো',
      en: 'Imagery rehearsal therapy',
      meaning: 'জেগে থাকা অবস্থায় দুঃস্বপ্নের নতুন একটা শেষ বানিয়ে রোজ একটু ভাবা।',
      evidence: ['aasm-nightmare-2018', 'cleveland-nightmare'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'একই দুঃস্বপ্ন বারবার এলে কোনটা চেষ্টা করা যায়?',
      options: ['সারা রাত জেগে থাকা', 'দিনে স্বপ্নের শেষটা বদলে ভাবা', 'কাউকে কিছু না বলা'],
      answer: 1,
      explain: 'দিনের আলোয় নতুন শেষ ভাবলে অনেকের দুঃস্বপ্ন কমে।',
      scene: 'dr-rewrite',
      evidence: ['aasm-nightmare-2018', 'cleveland-nightmare'],
    },
    {
      id: 'q2',
      question: 'কোনটা হলে ডাক্তার দেখাবেন?',
      options: ['একবার খারাপ স্বপ্ন দেখেছি', 'ভয়ের কোনো ঘটনার পর বারবার দুঃস্বপ্ন', 'স্বপ্ন মনে থাকে না'],
      answer: 1,
      explain: 'ভয়ের ঘটনার পর বারবার দুঃস্বপ্ন এলে তার আলাদা চিকিৎসা আছে।',
      scene: 'dr-help',
      evidence: ['nhs-nightmares'],
    },
  ],
  today: 1,
  summary: [
    { text: 'ভয়টা সত্যি, সিঁড়িটা নয়।', still: 'dr-onset-2' },
    { text: 'আগে আলো, তারপর ধীর শ্বাস।', still: 'dr-outside-4' },
    { text: 'দিনের বেলা শেষটা বদলান।', still: 'dr-rewrite-3' },
    { text: 'নিয়মিত হলে ডাক্তার দেখান।', still: 'dr-help-2' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'দুঃস্বপ্নের দৃশ্যে কেউ আঘাত পায় না, পড়ে যায় না, কেউ তাড়াও করে না।',
    'স্বপ্নের মানে বলা হয়নি, “বলতে নেই” কথাটাকেও ছোট করা হয়নি।',
    'শেষ বদলানোর পদ্ধতির বেশির ভাগ প্রমাণ বড়দের। ট্রমার দুঃস্বপ্নে একা না করার কথা অনুশীলনের পাশেই লেখা আছে। বিশেষজ্ঞ এই দুটো জায়গা আগে দেখবেন।',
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
    { version: '0.2.0', date: '2026-12-23', note: 'পরের দিন ঝিমানো আর ঘরের মানুষের ভুল বোঝা যোগ হয়েছে। কোনো বিশেষজ্ঞ দেখেননি।' },
    { version: '0.1.0', date: '2026-12-23', note: 'তুলির গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।' },
    {
      version: '0.2.1',
      date: '2026-12-23',
      note: 'ফাঁক পূরণের নতুন কথা যোগ: কোথায় যাবেন, অনেকের হয়, ছোটদের কেমন হয়। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।',
    },
    {
      version: '0.3.0',
      date: '2026-12-23',
      note: 'দুর্বল জায়গায় নতুন কথা যোগ: dr-help-1b, dr-help-4c, dr-help-4d। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।',
    },
    {
      version: '0.4.0',
      date: '2026-12-24',
      note: 'বাইরে থেকে দেখা, ভুল ধারণা আর পরের দিনের দৃশ্যে মুখ ও শরীরের আলাদা ছবি। কোনো বিশেষজ্ঞ দেখেননি।',
    },
  ],
};
