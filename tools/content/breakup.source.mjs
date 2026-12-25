// Authoring source: the light of Shaon's phone. The pictures carry the story and the voice explains.
// Script outline: research topic T45. People and lines are composed examples, and the app says so.
// Three small cards hang from the phone and are tied to his chest: old pictures, "last seen", an unsent message.
// Putting each one down lets the morning in. Nobody is blamed, the other person least of all: no revenge, no following,
// no message sent at night, no promise that she comes back, and no day named on which it must be over.
import { all, back, calm, CORTEX, inner, into, person, start } from './shared.mjs';

const heavy = { heartRate: 80, breathRate: 12, breathDepth: 0.28, tension: 0.3 };
const pulled = { heartRate: 92, breathRate: 17, breathDepth: 0.32, tension: 0.45 };
const tareq = { voice: 'companion', who: 'near' };
const shaon = { voice: 'other', who: 'hero' };
const doctor = { voice: 'other', who: 'doctor' };
const hurt = { ...person, ...all(CORTEX, 'ghost'), insula: 'solid', thalamus: 'solid', cingulate: 'solid' };
const glands = { ...person, ...all(CORTEX, 'ghost'), hypothalamus: 'solid', pituitary: 'solid', adrenals: 'solid', kidneys: 'ghost' };
const alone = { away: ['near'] };
const day = { hero: 'rakib', near: 'tanvir', friend: null, far: null, farther: null };

export default {
  schemaVersion: '1.1.0',
  id: 'breakup',
  version: '0.2.0',
  title: 'সম্পর্ক ভেঙে গেলে',
  subtitle: 'শাওনের ফোনের আলো',
  audience: 'যার সম্পর্ক ভেঙেছে, আর তার বন্ধু ও পরিবার',
  ages: ['teen', 'adult'],
  contentNote: 'এখানে সম্পর্ক ভাঙার কষ্টের কথা আছে। ভারী লাগলে থামুন, পরে দেখুন। শাওন ও তারেক বানানো চরিত্র।',
  objectives: ['সম্পর্ক ভাঙলে মন আর শরীরে কী হয়', 'ফোনটা কেন বারবার টানে, কীভাবে নামিয়ে রাখা যায়', 'কখন এটা আর শুধু মন খারাপ থাকে না'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি রোগ ধরে না, কাউকে ফিরিয়ে আনার উপায়ও শেখায় না। কষ্ট চলতে থাকলে ডাক্তার বা কাউন্সেলরের সঙ্গে কথা বলুন।',
  scenes: [
    {
      id: 'br-onset',
      title: 'রাত তিনটা',
      beat: 'onset',
      lens: 'inside',
      setting: 'urban',
      state: start('hall', 'room', { ...alone, poses: { hero: 'phone' }, mood: 0.15 }, { physiology: heavy }),
      segments: [
        { text: 'রাত তিনটা। হলের ঘর।', ev: [], cue: { ease: 5 } },
        { text: 'শাওনের ঘুম আসে না। হাতে শুধু ফোনের আলো।', ev: [], cue: { view: 'hand', stage: { glow: ['phone'] } } },
        { text: 'এক সপ্তাহ হলো, সম্পর্কটা ভেঙেছে।', ev: [], cue: { view: 'face', ease: 6, stage: { glow: [], mood: 0.25 } } },
        { text: 'আঙুলটা আবার পুরোনো ছবিতে চলে যায়।', ev: [], cue: { view: 'cards', physiology: pulled, stage: { glow: ['old'] } } },
        { text: 'রাতের ভাত ঢাকা পড়ে আছে। খিদে নেই।', ev: [], cue: { view: 'plate', stage: { glow: ['plate'] } } },
        {
          text: 'দুঃখ, রাগ, খালি লাগা, একসঙ্গে অনেক কিছু আসতে পারে। এটা অস্বাভাবিক নয়।',
          ev: ['kidshelpline-breakup', 'ccf-breakup'],
          cue: { view: 'face', ease: 7, stage: { glow: [], pale: 0.3 } },
        },
      ],
    },
    {
      id: 'br-body',
      title: 'বুকের টান',
      beat: 'body',
      lens: 'inside',
      setting: 'urban',
      state: start(
        'hall',
        'chest',
        { ...alone, poses: { hero: 'hold' }, glow: ['hot-chest'], mood: 0.3, pale: 0.2 },
        { physiology: pulled },
      ),
      segments: [
        { text: 'বুকটা চেপে আছে। যেন কেউ ভেতর থেকে টানছে।', ev: [] },
        {
          text: 'এটা নাটক নয়। মনের কষ্টে শরীরও সাড়া দেয়।',
          ev: ['apa-stress', 'kross-2011'],
          cue: { ...into('person', person, { glow: [] }), paths: ['body-to-brain'] },
        },
        {
          text: 'একটা ছোট গবেষণায়, সম্পর্ক ভেঙেছে এমন মানুষকে পুরোনো ছবি দেখানো হয়েছিল।',
          ev: ['kross-2011'],
          cue: { view: 'head', parts: hurt, cut: 1, paths: [], highlight: [], labels: [] },
        },
        {
          text: 'মস্তিষ্কের যে কয়টা জায়গা শরীরের ব্যথায় জাগে, তার কিছু তখনও জেগেছিল।',
          ev: ['kross-2011'],
          cue: { highlight: ['cingulate', 'insula', 'thalamus'], labels: ['cingulate', 'insula', 'thalamus'] },
        },
        {
          text: 'চাপের হরমোন কর্টিসলও বাড়ে। খিদে কমতে বা বাড়তে পারে।',
          ev: ['apa-stress', 'openstax-adrenal'],
          cue: { view: 'adrenal', parts: glands, cut: 0, highlight: ['adrenals'], labels: ['adrenals'] },
        },
        {
          text: 'তবে বুকের ব্যথা নতুন হলে মন ভেবে বসে থাকবেন না, ডাক্তার দেখান। তীব্র হলে বা না কমলে এখনই ৯৯৯।',
          ev: ['nhs-chest-pain', 'bd-999'],
          cue: { ...back('chest', { poses: { hero: 'hold' }, glow: ['hot-chest'] }), labels: [], overlay: 'emergency' },
        },
      ],
      note: 'গবেষণাটি মাত্র ৪০ জনের। একই জায়গা জাগা মানে দুটো ব্যথা হুবহু এক, তা নয়।',
    },
    {
      id: 'br-thoughts',
      title: 'মাথার ভেতর',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'urban',
      state: start('hall', 'wide', { ...alone, poses: { hero: 'absent' }, mood: 0.35, pale: 0.3 }, { physiology: heavy }),
      segments: [
        { text: 'আমি কি যথেষ্ট ছিলাম না?', ev: [], ...inner, cue: { stage: { thoughts: ['যথেষ্ট ছিলাম না?'] } } },
        {
          text: 'ও কি এখন জেগে আছে?',
          ev: [],
          ...inner,
          cue: { view: 'cards', stage: { glow: ['seen'], poses: { hero: 'phone' }, thoughts: ['যথেষ্ট ছিলাম না?', 'ও কি জেগে?'] } },
        },
        {
          text: 'আমাকে আর কেউ কোনোদিন চাইবে না।',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { glow: [], mood: 0.45, thoughts: ['যথেষ্ট ছিলাম না?', 'ও কি জেগে?', 'কেউ চাইবে না'] } },
        },
        {
          text: 'রাতে একা থাকলে কথাগুলো খুব সত্যি শোনায়। মনে হওয়া আর সত্যি এক নয়।',
          ev: [],
          cue: { view: 'wide', ease: 6, stage: { thoughts: ['কেউ চাইবে না'] } },
        },
        {
          text: 'সম্পর্ক ভাঙা বেশির ভাগ সময় কারও একার দোষ নয়।',
          ev: ['kidshelpline-breakup'],
          cue: { view: 'face', stage: { thoughts: [], mood: 0.25, pale: 0.2 } },
        },
      ],
    },
    {
      id: 'br-pull',
      title: 'ফোনটা কেন টানে',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'urban',
      state: start('hall', 'hand', { ...alone, poses: { hero: 'phone' }, glow: ['old'], mood: 0.25 }, { physiology: pulled }),
      segments: [
        { text: 'ফোনটা রাখে। আবার তোলে।', ev: [] },
        { text: 'মনে হয়, একবার দেখলেই হালকা লাগবে।', ev: [], ...inner, cue: { view: 'cards' } },
        {
          text: 'কিন্তু দেখার পর টানটা আরও শক্ত লাগে।',
          ev: [],
          cue: { view: 'chest', stage: { glow: ['old', 'seen', 'hot-chest'], mood: 0.35 } },
        },
        {
          text: '৪৬৪ জনের এক গবেষণায়, যাঁরা আগের মানুষটার পাতা বেশি দেখতেন, তাঁদের কষ্টও বেশি ছিল।',
          ev: ['marshall-2012'],
          cue: { view: 'wide', ease: 7, stage: { glow: ['old', 'seen'] } },
        },
        {
          text: 'তাই পাতাটা কিছুদিন চোখের আড়ালে রাখা রাগ নয়। নিজের যত্ন।',
          ev: ['ccf-breakup', 'brook-breakup'],
          cue: { view: 'face', stage: { glow: [], mood: 0.2 } },
        },
      ],
      note: 'গবেষণাটি একবারের মাপ। দেখার জন্য কষ্ট বাড়ে, নাকি কষ্ট বেশি বলে দেখা হয়, তা এতে বোঝা যায় না।',
      interaction: {
        type: 'recognise',
        prompt: 'আপনার কোনটা চেনা লাগে?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'বারবার তার পাতা দেখি',
            cue: { view: 'cards', stage: { glow: ['old', 'seen'], poses: { hero: 'phone' } } },
            reply: 'অনেকেরই হয়। কিছুদিন লুকিয়ে রাখলে টানটা কমতে পারে।',
            evidence: ['ccf-breakup', 'marshall-2012'],
          },
          {
            text: 'বুক চেপে থাকে, ঘুম নেই',
            cue: { view: 'chest', overlay: 'emergency', stage: { glow: ['hot-chest'], poses: { hero: 'hold' } } },
            reply: 'কষ্ট শরীরেও লাগে। তবে ব্যথা তীব্র হলে বা না কমলে এখনই ৯৯৯।',
            evidence: ['apa-stress', 'nhs-chest-pain', 'bd-999'],
          },
          {
            text: 'নিজেকেই দোষ দিই',
            cue: { view: 'face', stage: { glow: [], poses: { hero: 'tired' } } },
            reply: 'সম্পর্ক দুজনের। ভাঙাটা সাধারণত একজনের দোষে হয় না।',
            evidence: ['kidshelpline-breakup'],
          },
          {
            text: 'কোনোটাই না',
            cue: { view: 'wide', stage: { glow: [], poses: { hero: 'sit' } } },
            reply: 'সেটাও ঠিক আছে। একেকজনের কষ্ট একেক রকম, সময়ও একেক রকম।',
            evidence: ['brook-breakup'],
          },
        ],
      },
    },
    {
      id: 'br-cards',
      title: 'তিনটা কার্ড',
      beat: 'urge',
      lens: 'inside',
      setting: 'urban',
      state: start('hall', 'cards', { ...alone, poses: { hero: 'phone' }, glow: ['old'], mood: 0.3, pale: 0.2 }, { physiology: pulled }),
      segments: [
        { text: 'তিনটা জিনিস ওকে বারবার ডাকে। পুরোনো ছবি।', ev: [], cue: { ease: 3 } },
        { text: 'ও শেষ কখন এসেছিল।', ev: [], cue: { stage: { glow: ['old', 'seen'], mood: 0.38 } } },
        { text: 'আর একটা লেখা, যেটা পাঠানো হয়নি।', ev: [], cue: { stage: { glow: ['old', 'seen', 'draft'], mood: 0.45 } } },
        { text: 'এখনই পাঠিয়ে দিই?', ev: [], ...inner, cue: { view: 'wide', physiology: { ...pulled, heartRate: 98 } } },
      ],
      interaction: {
        type: 'touch',
        prompt: 'কার্ড তিনটা একটা একটা স্পর্শ করে নামিয়ে রাখুন।',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        done: 'টান আলগা হলো। জানালায় ভোরের আলো।',
        cue: { view: 'cards', stage: { ...alone, poses: { hero: 'phone' }, glow: [] } },
        from: { stretch: 0.9, mood: 0.45, pale: 0.3 },
        spots: [
          {
            mark: 'old',
            name: 'পুরোনো ছবি',
            reply: 'চোখের সামনে থেকে সরিয়ে রাখুন। মুছবেন কি না, সেটা দিনে ভাববেন।',
            evidence: ['ccf-breakup', 'brook-breakup'],
            cue: { view: 'cards', stage: { glow: ['dawn'] } },
          },
          {
            mark: 'seen',
            name: 'শেষ কখন এসেছিল',
            reply: 'তার পাতা কিছুদিন লুকিয়ে রাখুন। না দেখাটাও একটা বিশ্রাম।',
            evidence: ['ccf-breakup'],
            cue: { view: 'cards', stage: { glow: ['dawn'] } },
          },
          {
            mark: 'draft',
            name: 'না পাঠানো লেখা',
            reply: 'রাতে পাঠাবেন না। পাঠাতে ইচ্ছে হলে আগে ভরসার একজনকে ফোন করুন।',
            evidence: ['ccf-breakup'],
            cue: { view: 'wide', stage: { glow: ['dawn'], poses: { hero: 'sit' } } },
          },
        ],
      },
    },
    {
      id: 'br-outside',
      title: 'বাইরে থেকে যেমন দেখায়',
      beat: 'aftermath',
      lens: 'outside',
      setting: 'urban',
      state: start('campus', 'wide', { poses: { hero: 'absent', near: 'toRight', beside: 'toRight' } }, { physiology: heavy }),
      segments: [
        { text: 'বাইরে থেকে মনে হয়, ছেলেটা অলস হয়ে গেছে। ক্লাসে নেই, ফোন ধরে না।', ev: [] },
        { text: 'আরে, একটা গেলে আরেকটা আসবে!', ev: [], ...tareq, cue: { view: 'pair' } },
        {
          text: 'সবাই হাসে। শাওনও হাসে। ভেতরে আরও একা লাগে।',
          ev: [],
          cue: { view: 'face', ease: 6, stage: { pale: 0.45, poses: { hero: 'absent' } } },
        },
        { text: 'বাড়িতে বলে, পড়ায় মন নেই, তাই এই দশা। আসলে মনটাই ভালো নেই।', ev: [], cue: { view: 'group' } },
        {
          text: 'খুলনায় চিকিৎসা নিতে আসা আটজন শিক্ষার্থীর দুজন কষ্টের শুরুতে সম্পর্ক ভাঙার কথা বলেছেন।',
          ev: ['bd-life-events-2023'],
          cue: { view: 'wide', stage: { pale: 0.2 } },
        },
        {
          text: 'তাই ঠাট্টা নয়। জিজ্ঞেস করুন, “আজ খেয়েছিস?” তারপর শুনুন।',
          ev: ['nhs-helping-others'],
          cue: { view: 'near', stage: { pale: 0, poses: { hero: 'absent', near: 'toRight' } } },
        },
      ],
      note: 'খুলনার গবেষণাটি খুব ছোট। কত মানুষের এমন হয়, তা এটা থেকে বলা যায় না।',
    },
    {
      id: 'br-belief',
      title: 'লোকে যা বলে',
      beat: 'belief',
      lens: 'outside',
      setting: 'urban',
      state: start('hall', 'pair', { poses: { hero: 'tired', near: 'toRight' }, mood: 0.1 }, { physiology: heavy }),
      segments: [
        { text: 'ছেলেরা এসব নিয়ে কাঁদে নাকি?', ev: [], ...tareq },
        {
          text: 'কষ্ট ছেলে-মেয়ে দেখে আসে না। কান্না চেপে রাখতে হবে, এমনও নয়।',
          ev: ['ccf-breakup', 'rcpsych-depression', 'cruse-men'],
          cue: { view: 'face' },
        },
        { text: 'লেগে থাক। বারবার ফোন দে, ঠিক ফিরবে।', ev: [], ...tareq, cue: { view: 'friend', stage: { glow: ['draft'] } } },
        { text: 'না। কেউ সরে যেতে চাইলে তার পিছু নেওয়া বা ভয় দেখানো ভালোবাসা নয়।', ev: [], cue: { view: 'pair', stage: { glow: [] } } },
        { text: 'মদে ভুলতে গেলে পরে মন আরও খারাপ হয়।', ev: ['rcpsych-depression'], cue: { view: 'plate' } },
        { text: 'কত দিনে ঠিক হবে? তার বাঁধা কোনো হিসাব নেই।', ev: ['brook-breakup', 'ccf-breakup'], cue: { view: 'window', ease: 7 } },
      ],
    },
    {
      id: 'br-friend',
      title: 'এবার পাশে বসা',
      beat: 'companion',
      lens: 'inside',
      setting: 'urban',
      state: start('hall', 'wide', { poses: { hero: 'phone', near: 'toRight' }, glow: ['old'], mood: 0.3 }, { physiology: pulled }),
      segments: [
        { text: 'আবার রাত। তারেকের ঘুম ভেঙে যায়। এবার সে হাসে না।', ev: [] },
        { text: 'দিনে হেসেছিলাম। ঠিক হয়নি।', ev: [], ...tareq, cue: { view: 'friend' } },
        {
          text: 'শাওন কিছু বলে না। ফোনটা উল্টে রাখে।',
          ev: [],
          cue: { view: 'pair', stage: { glow: [], poses: { hero: 'tired', near: 'toRight' } } },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'আপনি তারেকের জায়গায় হলে কী বলতেন?',
        options: [
          {
            text: 'ঘুম আসছে না? আমি আছি।',
            fits: true,
            cue: { view: 'pair', stage: { glow: [], mood: 0, pale: 0, poses: { hero: 'toLeft', near: 'toRight' } } },
            reply: 'ছোট কথা, কোনো উপদেশ নেই। শোনার একজন থাকলে রাতটা একা কাটে না।',
            evidence: ['nhs-helping-others', 'kidshelpline-breakup'],
          },
          {
            text: 'ভুলে যা, আরও ভালো পাবি।',
            fits: false,
            cue: { view: 'face', stage: { mood: 0.4, pale: 0.4, poses: { hero: 'absent', near: 'sit' } } },
            reply: 'ভালো চেয়েই বলা। তবু কষ্টটা তখন ছোট হয়ে যায়। আগে শোনা।',
            evidence: ['nhs-helping-others'],
          },
          {
            text: 'সকালে একসঙ্গে খাব, একটু হাঁটব।',
            fits: true,
            cue: { view: 'pair', stage: { glow: [], mood: 0.05, pale: 0, poses: { hero: 'toLeft', near: 'offerRight' } } },
            reply: 'ঘুম, খাওয়া, হাঁটা। রোজকার ছোট নিয়মগুলো ফিরলে ভর পাওয়া যায়।',
            evidence: ['ccf-breakup', 'brook-breakup'],
          },
          {
            text: 'দে ফোনটা, ওকে দেখে নিচ্ছি।',
            fits: false,
            cue: { view: 'friend', stage: { glow: ['draft'], mood: 0.45, pale: 0.3, poses: { hero: 'startle', near: 'sit' } } },
            reply: 'বদলা কষ্ট কমায় না, আরেকজনের ক্ষতি করে। তার নামে কোথাও কিছু লিখবেনও না।',
            evidence: ['brook-breakup'],
          },
        ],
      },
    },
    {
      id: 'br-help',
      title: 'কখন ডাক্তার',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'toRight', doctor: 'listen' } }),
      segments: [
        { text: 'প্রথম দিকে মন ভারী থাকাই স্বাভাবিক। সময়ের সঙ্গে হালকা হয়।', ev: ['kidshelpline-breakup', 'brook-breakup'] },
        {
          text: 'কিন্তু প্রায় রোজ, দিনের বেশির ভাগ সময়, দুই সপ্তাহ ধরে মন ভার? তখন দেখাতে হয়।',
          ev: ['who-depression', 'nhs-low-mood'],
          ...doctor,
          cue: { view: 'doctor' },
        },
        {
          text: 'পড়া, খাওয়া, ঘুম থেমে গেলে দুই সপ্তাহও বসে থাকবেন না।',
          ev: ['ccf-breakup', 'nhs-depression-symptoms'],
          ...doctor,
          cue: { view: 'talk' },
        },
        { id: 'br-help-3b', text: 'মন ভার থেকে গেলে পড়া আর বন্ধুত্বেও টান পড়ে।', ev: ['who-depression'], cue: { view: 'pair' } },
        {
          text: 'কথা বলার চিকিৎসা আছে। বিষণ্নতা দুর্বলতা নয়।',
          ev: ['who-depression', 'rcpsych-depression'],
          cue: { view: 'pair', stage: { poses: { near: 'offerRight', hero: 'toLeft' } } },
        },
        {
          text: 'বুকে তীব্র চাপ, শ্বাসকষ্ট বা জ্ঞান হারানোর ভাব হলে এখনই হাসপাতাল। দরকারে ৯৯৯।',
          ev: ['nhs-chest-pain', 'bd-999'],
          cue: { view: 'door', overlay: 'emergency', stage: { glow: ['door'] } },
        },
        {
          text: 'কথা বলার মানুষ না পেলে কান পেতে রই, বেলা ৩টা থেকে রাত ৩টা। ০৯৬১২-১১৯৯১১।',
          ev: ['kaan-pete-roi'],
          cue: { view: 'pair', stage: { glow: [] } },
        },
        { text: 'কোথায় যাবেন বুঝতে না পারলে স্বাস্থ্য বাতায়ন, ১৬২৬৩।', ev: ['bd-16263'], cue: { view: 'wide' } },
        {
          text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts'],
          cue: { view: 'talk', overlay: 'alone' },
        },
      ],
    },
    {
      id: 'br-morning',
      title: 'এক মাস পর',
      beat: 'hope',
      lens: 'inside',
      setting: 'urban',
      state: start(
        'campus',
        'tree',
        { poses: { hero: 'absent', near: 'toRight', beside: 'toRight' }, mood: 0.1, pale: 0.12 },
        { physiology: calm },
      ),
      segments: [
        { text: 'এক মাস পর। শীতের সকাল।', ev: [], cue: { ease: 5 } },
        { text: 'কষ্টটা পুরো যায়নি। তবে আজ ফোনটা পকেটেই আছে।', ev: [], cue: { view: 'face', ease: 7, stage: { poses: { hero: 'gaze' } } } },
        {
          text: 'নাশতা করেছিস?',
          ev: [],
          ...tareq,
          cue: { view: 'pair', stage: { mood: 0, pale: 0, poses: { hero: 'toLeft', near: 'toRight' } } },
        },
        { text: 'করিনি। চল, একসঙ্গে করি।', ev: [], ...shaon, cue: { view: 'face' } },
        { text: 'মনে পড়া মানে পিছিয়ে যাওয়া নয়। যে গেছে, তারও ভালো হোক।', ev: [], cue: { view: 'group', ease: 7 } },
        { text: 'একেক দিন একেক রকম যাবে। এক দিন করে এগোলেই চলে।', ev: ['kidshelpline-breakup'], cue: { view: 'wide', ease: 9 } },
      ],
    },
  ],
  casting: { chamber: { hero: 'rakib', near: 'tanvir' }, campus: day },
  keyTerms: [
    {
      term: 'সম্পর্ক ভাঙার শোক',
      en: 'Breakup grief',
      meaning: 'কাছের মানুষ বেঁচে আছে, তবু সম্পর্কটা নেই। সেই হারানোর কষ্ট। এটা রোগ নয়।',
      evidence: ['nhs-grief', 'kidshelpline-breakup'],
    },
    {
      term: 'ইনসুলা ও সিঙ্গুলেট',
      en: 'Insula and cingulate',
      meaning: 'মস্তিষ্কের দুটো জায়গা। শরীরের ব্যথায় জাগে, একটা ছোট গবেষণায় সম্পর্ক ভাঙার কষ্টেও জেগেছে।',
      evidence: ['kross-2011'],
    },
    {
      term: 'বিষণ্নতা',
      en: 'Depression',
      meaning: 'প্রায় রোজ, দিনের বেশির ভাগ সময়, অন্তত দুই সপ্তাহ মন ভার বা কিছুই ভালো না লাগা। এর চিকিৎসা আছে।',
      evidence: ['who-depression'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'রাতে মেসেজ পাঠাতে খুব ইচ্ছে হলে আগে কী?',
      options: ['এখনই পাঠাব', 'ভরসার একজনকে ফোন করব', 'তার বন্ধুকে জিজ্ঞেস করব'],
      answer: 1,
      explain: 'টানটা একসময় নামে। তার আগে একজন পাশে থাকলে সহজ হয়।',
      scene: 'br-cards',
      evidence: ['ccf-breakup'],
    },
    {
      id: 'q2',
      question: 'কখন ডাক্তার দেখাবেন?',
      options: ['এক দিন মন খারাপ হলে', 'দুই সপ্তাহ ধরে প্রায় রোজ মন ভার থাকলে', 'কখনোই না'],
      answer: 1,
      explain: 'পড়া, খাওয়া, ঘুম থেমে গেলে তারও আগে।',
      scene: 'br-help',
      evidence: ['who-depression', 'nhs-low-mood'],
    },
  ],
  today: 1,
  summary: [
    { text: 'এই কষ্ট সত্যি। শরীরেও লাগে।', still: 'br-body-2' },
    { text: 'পাতাটা কিছুদিন চোখের আড়ালে।', still: 'br-cards-3' },
    { text: 'বন্ধু হলে হাসি নয়, পাশে বসা।', still: 'br-friend-3' },
    { text: 'দুই সপ্তাহ মন ভার থাকলে ডাক্তার।', still: 'br-help-2' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়। যে চলে গেছে, তার মুখ বা নাম নেই, তাকে দোষও দেওয়া হয় না।',
    'বদলা, পিছু নেওয়া, ভয় দেখানো বা ছবি ছড়ানোর কোনো পথ দেখানো হয় না। এমন কথা কেউ বললে গল্পেই তার উত্তর আছে।',
    'মানুষটা ফিরে আসবে, বা এত দিনে সব ঠিক হবে, এমন আশ্বাস নেই।',
    'যাঁর বাঁচতে ইচ্ছে করে না, তাঁর জন্য সাহায্যের পাতা এক চাপে খোলে। কোনো উপায়ের কথা কোথাও নেই।',
    'দুই সপ্তাহের কথা আর মস্তিষ্কের ব্যাখ্যাটা একজন মনোরোগ বিশেষজ্ঞের দেখা বাকি।',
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
      note: 'শাওন ও তারেকের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি, দৃশ্যগুলো এখনো চালিয়ে দেখা হয়নি।',
    },
    { version: '0.2.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: br-help-3b। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
  ],
};
