// Authoring source: one rented room by the garment factories, three weeks after a birth. Rozina, Rafiq, his mother, and a lamp that shines only on the baby.
// Script outline: research topic T08. People and lines are composed examples, and the app says so.
import { back, calm, inner, into, person, start, through } from './shared.mjs';

const sasuri = { voice: 'other', who: 'by' };
const rafiq = { voice: 'companion', who: 'near' };
const doctor = { voice: 'other', who: 'doctor' };
/** Three in the night, as each scene finds them. The baby lies with whoever has a `cradle` pose, or on its little mattress. */
const alone = { place: 'atur', away: ['near', 'by', 'bed', 'far'], poses: { hero: 'cradleAway' }, stretch: 1 };
const crowd = { place: 'atur', away: ['near', 'bed', 'far'], poses: { hero: 'absent', by: 'cradleStand' }, stretch: 1 };
const father = { place: 'atur', away: ['near', 'by', 'bed'], poses: { hero: 'cradleAway', far: 'huddle' }, stretch: 1 };
const two = { place: 'atur', away: ['by', 'bed', 'far'], poses: { hero: 'toLeft', near: 'cradle' }, stretch: 0.6 };
const slept = { place: 'atur', away: ['hero', 'by', 'far'], poses: { near: 'cradle' }, stretch: 0.7 };
const all = { place: 'atur', away: ['bed', 'far'], poses: { hero: 'absent', near: 'toRight', by: 'cradleStand' }, stretch: 0.3 };
const tired = { heartRate: 74, breathRate: 13, breathDepth: 0.35, tension: 0.2 };
const at = (view, stage, rest = {}) => {
  const { place, ...s } = stage;
  return start(place, view, s, { physiology: tired, ...rest });
};

export default {
  schemaVersion: '1.1.0',
  id: 'postpartum',
  version: '0.4.0',
  title: 'সন্তান জন্মের পর',
  subtitle: 'যে আলো শুধু বাচ্চার গায়ে পড়ে',
  audience: 'নতুন মা ও বাবা, আর যাঁরা তাঁদের ঘরে থাকেন',
  ages: ['teen', 'adult', 'older'],
  contentNote:
    'এখানে সন্তান জন্মের পরের কষ্টের কথা আছে। শেষের দিকে মরে যাওয়ার চিন্তা আর বাচ্চার ক্ষতির ভয়ের কথাও একবার করে আসে। কিছুই দেখানো হয় না। ভার লাগলে থামুন। রোজিনা ও রফিক বানানো চরিত্র।',
  objectives: [
    'সন্তান জন্মের পর শরীর আর মনে কী হয়',
    'কেন এটা মায়ের দোষ নয়',
    'ঘরের মানুষ আজ রাতেই কী করতে পারেন',
    'কখন ডাক্তার, আর কখন এক রাতও দেরি নয়',
  ],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি কারও রোগ নির্ণয় করে না।',
  scenes: [
    {
      id: 'pp-onset',
      title: 'রাত তিনটা',
      beat: 'onset',
      lens: 'inside',
      setting: 'urban',
      state: at('wide', { ...alone, glow: ['kanna'], mood: 0.1 }),
      segments: [
        { text: 'রাত তিনটা। রোজিনার বাচ্চার বয়স আজ একুশ দিন।', ev: [], cue: { ease: 4 } },
        { text: 'বাচ্চা আবার কাঁদছে।', ev: [], cue: { view: 'baby', ease: 4 } },
        { text: 'দিনভর সবাই বাচ্চাকে দেখে। কোলে নেয়, নাম রাখে।', ev: [], cue: { view: 'three', ease: 5, stage: { ...crowd, glow: [] } } },
        { text: 'ঘরের আলোটাও বাচ্চার গায়ে। মা থাকে ছায়ায়।', ev: [], cue: { view: 'room', ease: 6 } },
        {
          text: 'আমি কেমন আছি, কেউ জিজ্ঞেস করে না।',
          ev: [],
          ...inner,
          cue: { view: 'face', ease: 5, stage: { ...alone, mood: 0.3, thoughts: ['কেউ দেখে না'] } },
        },
      ],
    },
    {
      id: 'pp-body',
      title: 'শরীরের ওপর যে ধকল',
      beat: 'body',
      lens: 'inside',
      setting: 'urban',
      state: at('lap', { ...alone, mood: 0.25 }),
      segments: [
        { text: 'কত রাত টানা ঘুম নেই।', ev: [], cue: { view: 'room', ease: 5, stage: { poses: { hero: 'low' } } } },
        {
          id: 'pp-body-1b',
          text: 'চোখ জ্বলে, শরীর যেন ভেজা কাঁথা।',
          ev: [],
          cue: {
            ...into(
              'whole',
              { ...person, 'neck-shoulder-muscles': 'solid', 'shoulder-girdle': 'ghost', 'arm-bones': 'ghost' },
              { poses: { hero: 'absent' } },
            ),
            highlight: ['neck-shoulder-muscles'],
            ease: 5,
          },
        },
        {
          text: 'বুকের দুধ দিতে গেলে ব্যথা। প্রথম কদিন অনেক মায়ের হয়।',
          ev: ['nhs-sore-nipples'],
          cue: back('lap', { poses: { hero: 'cradleWeep' } }),
        },
        {
          text: 'প্রতিবার ব্যথা হলে বা ফেটে গেলে সহ্য করে যাবেন না। সাহায্য নিন।',
          ev: ['nhs-sore-nipples'],
          cue: { view: 'face', ease: 5, stage: { poses: { hero: 'cradleAway' } } },
        },
        { text: 'এবার বাচ্চা ঘুমাল।', ev: [], cue: { view: 'wide', ease: 6, stage: { poses: { hero: 'absent' }, mood: 0.35 } } },
        {
          id: 'pp-body-4b',
          text: 'রোজিনার চোখে তবু ঘুম আসে না।',
          ev: ['nhs-postnatal-depression'],
          cue: { view: 'face', ease: 5, stage: { poses: { hero: 'awake' } } },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনার, বা আপনার ঘরের কারও কি এমন হয়?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'কান্না পায়, কারণ খুঁজে পাই না',
            cue: { view: 'face', stage: { ...alone, poses: { hero: 'cradleWeep' }, mood: 0.3 } },
            reply: 'প্রথম কদিন এটা খুব চেনা। দুই সপ্তাহেও না কমলে, বা বাড়লে, ডাক্তার দেখান।',
            evidence: ['nhs-postnatal-depression'],
          },
          {
            text: 'বাচ্চার জন্য কিছু টের পাই না',
            cue: { view: 'lap', stage: { ...alone, mood: 0.35 } },
            reply: 'টানটা সবার সঙ্গে সঙ্গে আসে না। সময় নিয়ে গড়ে ওঠে। এতে লজ্জার কিছু নেই।',
            evidence: ['syb-bonding', 'womenshealth-ppd'],
          },
          {
            text: 'সারাক্ষণ ভয়, ওর কিছু হয়ে যাবে',
            cue: { view: 'baby', stage: { ...alone, poses: { hero: 'cradle' } } },
            reply: 'ভয় আর দুশ্চিন্তাও এই কষ্টের একটা চেহারা। একা চেপে রাখবেন না, কাউকে বলুন।',
            evidence: ['nhs-postnatal-depression', 'edhborg-2015'],
          },
          {
            text: 'আমি বাবা। আমারও আর পারি না মনে হয়',
            cue: { view: 'alone', stage: { ...father, mood: 0.35 } },
            reply: 'বাবারও এমন হয়। সামনে রফিকের রাতটা দেখুন।',
            evidence: ['nhs-postnatal-depression', 'mind-perinatal-partners'],
          },
        ],
      },
    },
    {
      id: 'pp-thoughts',
      title: 'মাথার ভেতরের কথা',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'any',
      state: at('face', { ...alone, mood: 0.4 }),
      segments: [
        { text: 'আমি ভালো মা না।', ev: [], ...inner, cue: { ease: 5, stage: { thoughts: ['ভালো মা না'] } } },
        {
          text: 'নিজের বাচ্চা। তবু কিছুই টের পাচ্ছি না কেন?',
          ev: [],
          ...inner,
          cue: { view: 'lap', stage: { thoughts: ['ভালো মা না', 'কিছু টের পাই না'] } },
        },
        { text: 'সবাই বলে, মা হলে নাকি শুধু আনন্দ।', ev: [], cue: { view: 'three', stage: { ...crowd, mood: 0.35, thoughts: [] } } },
        {
          text: 'অনেকেরই প্রথমে সেই টান আসে না। এক বছর ধরেও একটু একটু করে গড়ে ওঠে।',
          ev: ['syb-bonding'],
          cue: { view: 'baby', ease: 5, stage: { ...alone, poses: { hero: 'cradle' }, mood: 0.2 } },
        },
        {
          text: '“আমি খারাপ মা”: কথাটা এই কষ্টের একটা চিহ্ন। রোজিনার পরিচয় নয়।',
          ev: ['nhs-postnatal-depression', 'rcpsych-pnd-carers'],
          cue: { view: 'face', ease: 5 },
        },
      ],
    },
    {
      id: 'pp-why',
      title: 'এত বড় বদল, এত কম ঘুম',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'any',
      state: at('lap', { ...alone, mood: 0.25 }),
      segments: [
        {
          text: 'জন্মের পর প্রথম এক দিনেই কিছু হরমোন খুব দ্রুত নেমে আসে।',
          ev: ['womenshealth-ppd'],
          cue: {
            ...into(
              'person',
              { ...person, hypothalamus: 'solid', pituitary: 'solid' },
              { ...alone, poses: { hero: 'absent' }, mood: 0.15 },
            ),
            ease: 5,
          },
        },
        {
          text: 'এই হঠাৎ বদল কারও কারও মনেও বড় ঢেউ তুলতে পারে।',
          ev: ['womenshealth-ppd'],
          cue: {
            ...into('network', { ...through, hypothalamus: 'solid', pituitary: 'solid', cingulate: 'solid' }),
            highlight: ['hypothalamus', 'amygdala', 'prefrontal'],
            labels: ['hypothalamus', 'amygdala', 'prefrontal'],
            ease: 5,
          },
        },
        {
          text: 'তার ওপর ভাঙা ভাঙা ঘুম। যাঁর ঘুম খারাপ, তাঁর মন খারাপও বেশি দেখা যায়।',
          ev: ['witkowska-2024'],
          cue: { ...back('wide', { ...alone, poses: { hero: 'cradleAway' }, glow: ['kanna'], mood: 0.35 }), labels: [], ease: 5 },
        },
        {
          text: 'ঘরে অশান্তি বা নির্যাতন থাকলে, বা মেয়ে হলো বলে কথা শুনতে হলে ঝুঁকি আরও বাড়ে।',
          ev: ['bd-pnd-review-2025'],
          cue: { view: 'three', stage: { ...crowd, glow: [], mood: 0.4 } },
        },
        {
          text: 'দশজন মায়ের অন্তত একজনের এমন হয়। রোজিনা একা নয়।',
          ev: ['who-mhgap-dep', 'rcpsych-pnd-carers'],
          cue: { view: 'room', ease: 5, stage: { ...alone, mood: 0.25 } },
        },
        {
          text: 'একটা নয়, অনেক কিছু মিলে এমন হতে পারে। দোষ মায়ের নয়।',
          ev: ['nhs-postnatal-depression', 'rcpsych-pnd-carers'],
          cue: { view: 'face', ease: 5, stage: { poses: { hero: 'cradle' }, mood: 0.15 } },
        },
      ],
      note: 'মস্তিষ্কের আলোগুলো বোঝানোর জন্য। কোনো একটা জায়গা বা একটা হরমোনকে একমাত্র কারণ বলা যায় না।',
    },
    {
      id: 'pp-belief',
      title: 'যা শুনতে হয়',
      beat: 'belief',
      lens: 'outside',
      setting: 'any',
      state: at('three', { ...crowd, mood: 0.2 }),
      segments: [
        { text: 'আমরাও তো বাচ্চা মানুষ করেছি। এত কান্না কিসের?', ev: [], ...sasuri, cue: { view: 'by', ease: 4 } },
        { text: 'পাশের ঘর থেকে হাসি ভেসে আসে। “ঢং!”', ev: [], cue: { view: 'three', stage: { mood: 0.35 } } },
        {
          text: 'রোজিনা আরও চুপ হয়ে যায়। এবার সে কাঁদে লুকিয়ে।',
          ev: [],
          cue: { view: 'face', ease: 5, stage: { ...alone, poses: { hero: 'cradleWeep' }, mood: 0.45 } },
        },
        { text: 'আঁতুড়ঘরে বাতাস লেগেছে মনে হয়।', ev: [], ...sasuri, cue: { view: 'by', stage: { ...crowd, mood: 0.25 } } },
        {
          text: 'দোয়া করুন, আর সঙ্গে ডাক্তারও দেখান।',
          ev: ['nhs-postnatal-depression'],
          cue: { view: 'three', ease: 5, stage: { mood: 0.2 } },
        },
        {
          text: 'এটা শাস্তি নয়, নাটকও নয়। এটা একটা অসুখ, আর এর চিকিৎসা আছে।',
          ev: ['rcpsych-pnd-carers'],
          cue: { view: 'face', ease: 5, stage: { ...alone, poses: { hero: 'cradle' }, mood: 0.15 } },
        },
        {
          id: 'pp-belief-7',
          text: 'হাসি নয়, খোঁটা নয়। ঘরের কাজে হাত লাগান। তাঁকে একটু ঘুমাতে দিন।',
          ev: ['nhs-postnatal-depression'],
          cue: { view: 'room', ease: 5, stage: { ...slept, mood: 0.05 } },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'রাতে উঠে দেখলেন, রোজিনা কাঁদছে। কী বলবেন?',
        options: [
          {
            text: 'সবাই তো মা হয়। তোমার এত কী?',
            fits: false,
            cue: { view: 'face', stage: { ...alone, poses: { hero: 'cradleWeep' }, mood: 0.5 } },
            reply: 'এটা ইচ্ছা করে হয় না। শুনলে মনে হয়, দোষটা আমার।',
            evidence: ['rcpsych-pnd-carers', 'nhs-postnatal-depression'],
          },
          {
            text: 'তুমি কেমন আছ? আজ তোমার কথা শুনি।',
            fits: true,
            cue: { view: 'three', stage: { ...all, mood: 0.1 } },
            reply: 'একুশ দিনে এই প্রথম কেউ মায়ের কথা জিজ্ঞেস করল।',
            evidence: ['nhs-helping-others', 'nhs-postnatal-depression'],
          },
          {
            text: 'শুকরিয়া করো, কত মানুষের সন্তান হয় না!',
            fits: false,
            cue: { view: 'face', stage: { ...alone, mood: 0.5 } },
            reply: 'সন্তানের জন্য শুকরিয়া আর নিজের কষ্ট, দুটোই একসঙ্গে থাকতে পারে। এমন কথায় অপরাধবোধ বাড়তে পারে।',
            evidence: ['nhs-postnatal-depression', 'rcpsych-depression'],
          },
          {
            text: 'ওকে আমার কাছে দাও। তুমি একটু শোও।',
            fits: true,
            cue: { view: 'three', stage: { ...all, mood: 0.1, poses: { hero: 'toRight', near: 'toRight', by: 'cradleStand' } } },
            reply: 'কথার চেয়েও বড় সাহায্য। মায়ের ঘুমটা সত্যিই দরকার।',
            evidence: ['nhs-postnatal-depression', 'womenshealth-ppd'],
          },
        ],
      },
    },
    {
      id: 'pp-father',
      title: 'রফিকের রাত',
      beat: 'urge',
      lens: 'inside',
      setting: 'urban',
      state: at('room', { ...father, mood: 0.3 }),
      segments: [
        {
          text: 'ঘরের কোণে আরেকজন জেগে। রফিক।',
          ev: [],
          cue: { view: 'alone', ease: 6, stage: { poses: { hero: 'cradleAway', far: 'tired' } } },
        },
        {
          text: 'ভোরে কাজ, মাথায় দেনার চিন্তা, ঘুম নেই। বাবার মনেও এসবের চাপ পড়ে।',
          ev: ['mind-perinatal-partners'],
          cue: { view: 'room', ease: 5, stage: { mood: 0.4, poses: { hero: 'cradleAway', far: 'ground' } } },
        },
        {
          text: 'আমি পুরুষ মানুষ। আমার ভেঙে পড়লে চলে?',
          ev: [],
          voice: 'inner',
          who: 'near',
          cue: {
            view: 'near',
            stage: { thoughts: ['কাকে বলব?'], away: ['far', 'by', 'bed'], poses: { hero: 'cradleAway', near: 'ashamed' } },
          },
        },
        {
          text: 'সন্তান জন্মের পর বাবারও বিষণ্নতা হতে পারে। তাঁরও সাহায্য লাগে।',
          ev: ['nhs-postnatal-depression', 'mind-perinatal-partners'],
          cue: { view: 'room', ease: 5, stage: { thoughts: [] } },
        },
        {
          text: 'কান্না থামে না। রাগ উঠে আসে, বেরিয়ে যেতে ইচ্ছে করে।',
          ev: ['nhs-best-start-crying'],
          cue: {
            view: 'near',
            physiology: { heartRate: 96, breathRate: 18, breathDepth: 0.5, tension: 0.45 },
            stage: { glow: ['kanna'], poses: { hero: 'cradleAway', near: 'tense' } },
          },
        },
        {
          text: 'তখন বাচ্চাকে নিরাপদ জায়গায় শুইয়ে কয়েক মিনিট সরে যান। শ্বাস নিন, আর দেখে যান।',
          ev: ['icon-crying', 'nhs-best-start-crying'],
          cue: {
            view: 'bed',
            physiology: calm,
            ease: 7,
            stage: { away: ['near', 'by', 'bed'], poses: { hero: 'absent', far: 'huddleLook' }, mood: 0.25 },
          },
        },
        {
          text: 'বাচ্চাকে কখনো ঝাঁকাবেন না। ছোট বাচ্চা কাঁদেই, এটা আপনার ব্যর্থতা নয়।',
          ev: ['icon-crying'],
          cue: { view: 'bed', ease: 5, stage: { glow: [] } },
        },
      ],
    },
    {
      id: 'pp-lamp',
      title: 'দুই ঘণ্টা আমি আছি',
      beat: 'steps',
      lens: 'outside',
      setting: 'any',
      state: at('pair', { ...two, poses: { hero: 'cradleWeep', near: 'toRight' }, stretch: 0.9, mood: 0.25 }),
      segments: [
        { text: 'দাও, ওকে আমি ধরি।', ev: [], ...rafiq, cue: { view: 'pair', ease: 4 } },
        {
          text: 'তুমি ঘুমাও। দুই ঘণ্টা আমি আছি।',
          ev: [],
          ...rafiq,
          cue: { view: 'held', physiology: calm, ease: 6, stage: { ...two, mood: 0.15 } },
        },
        { text: 'রোজিনা শুয়ে পড়ে। কত দিন পর, কান খাড়া না রেখে।', ev: [], cue: { view: 'sleep', ease: 7, stage: { ...slept, mood: 0.1 } } },
        {
          text: 'সব কাজ একা মায়ের নয়। হাত লাগাতে বলা যায়, নিজে থেকেও লাগানো যায়।',
          ev: ['nhs-postnatal-depression', 'womenshealth-ppd'],
          cue: { view: 'room', ease: 5 },
        },
      ],
      interaction: {
        type: 'touch',
        prompt: 'আলোটা শুধু বাচ্চার গায়ে। একটা একটা স্পর্শ করে মায়ের দিকেও আনুন।',
        note: 'এগুলো কষ্ট হালকা করতে সাহায্য করে, চিকিৎসার বিকল্প নয়। দুই সপ্তাহেও না কমলে ডাক্তার দেখান।',
        done: 'আলো এবার মায়ের গায়েও।',
        cue: { view: 'touch', stage: { ...alone, poses: { hero: 'cradle' } } },
        from: { stretch: 0.95, mood: 0.35 },
        spots: [
          {
            mark: 'ghum',
            name: 'ঘুম',
            reply: 'রাতটা ভাগ করুন। একজন বাচ্চা দেখবেন, মা তখন টানা ঘুমাবেন।',
            evidence: ['nhs-postnatal-depression', 'womenshealth-ppd'],
            cue: { view: 'touch' },
          },
          {
            mark: 'khabar',
            name: 'খাবার',
            reply: 'গরম ভাতটা আগে মায়ের সামনে। তাঁর শরীরও সেরে উঠছে।',
            evidence: ['womenshealth-ppd'],
            cue: { view: 'touch' },
          },
          {
            mark: 'kaj',
            name: 'কাজ',
            reply: 'কাঁথা ধোয়া, রান্না, বাজার। আজ এর একটা অন্য কেউ করুক।',
            evidence: ['nhs-postnatal-depression'],
            cue: { view: 'touch' },
          },
          {
            mark: 'kotha',
            name: 'কথা',
            reply: 'মোড়া টেনে পাশে বসুন। শুনুন, উপদেশ পরে।',
            evidence: ['nhs-postnatal-depression', 'nhs-helping-others'],
            cue: { view: 'touch' },
          },
        ],
      },
    },
    {
      id: 'pp-help',
      title: 'ডাক্তারের ঘরে',
      beat: 'help',
      lens: 'outside',
      setting: 'any',
      state: at('wide', { place: 'chamber', poses: { hero: 'tired', near: 'toRight', doctor: 'listen' } }, { physiology: calm }),
      segments: [
        { text: 'প্রথম কদিন কান্না, মন খারাপ খুব চেনা। সাধারণত দুই সপ্তাহের মধ্যে কমে আসে।', ev: ['nhs-postnatal-depression'] },
        {
          text: 'না কমলে, বা বাড়তে থাকলে, ডাক্তার দেখান। এক বছরের মধ্যে যেকোনো সময় শুরু হতে পারে।',
          ev: ['nhs-postnatal-depression'],
          cue: { view: 'face' },
        },
        {
          id: 'pp-help-2b',
          text: 'কষ্টটা তীব্র হলে আর ফেলে রাখলে মায়ের বিপদ হতে পারে। এটা মায়ের দোষ নয়, একটা অসুখ।',
          ev: ['who-perinatal', 'rcpsych-pnd-carers'],
          cue: { view: 'pair' },
        },
        {
          id: 'pp-help-2c',
          text: 'কিশোরী মায়েদের এটা আরও বেশি দেখা যায়। ভরসার মানুষ পাশে থাকাটাই বড় সুরক্ষা।',
          ev: ['epa-teen-parents-2024'],
          cue: { view: 'face' },
        },
        {
          text: 'কথা বলে করার চিকিৎসা আছে। কোথাও কোথাও প্রশিক্ষণ পাওয়া স্বাস্থ্যকর্মী ঘরে এসেও করেন।',
          ev: ['nhs-postnatal-depression', 'eappen-2018'],
          cue: { view: 'talk' },
        },
        {
          text: 'ওষুধ লাগলে বলব। বুকের দুধ খাওয়ালে সেটা জানাবেন। নিজে শুরু বা বন্ধ করবেন না।',
          ev: ['nhs-postnatal-depression', 'womenshealth-ppd', 'nhs-antidepressant-stop'],
          ...doctor,
          cue: { view: 'doctor' },
        },
        {
          text: 'আমি ভাবতাম, ও শুধু ক্লান্ত। আমিও ভালো ছিলাম না।',
          ev: [],
          ...rafiq,
          cue: { view: 'pair', stage: { poses: { hero: 'toLeft', near: 'offerRight', doctor: 'listen' } } },
        },
        {
          text: 'ঠিক সাহায্য পেলে বেশির ভাগ মা আবার ভালো বোধ করেন। কয়েক মাস লাগতে পারে।',
          ev: ['nhs-postnatal-depression'],
          cue: { view: 'talk' },
        },
        {
          text: 'মরে যাওয়ার কথা মাথায় এলে আজই কাউকে বলুন। একা থাকবেন না।',
          ev: ['nhs-suicidal-thoughts', 'nhs-postnatal-depression'],
          cue: { view: 'pair', overlay: 'alone', ease: 5 },
        },
      ],
    },
    {
      id: 'pp-urgent',
      title: 'যখন এক রাতও দেরি নয়',
      beat: 'prepare',
      lens: 'outside',
      setting: 'any',
      state: at('three', { ...all, stretch: 0.5, mood: 0.2 }),
      segments: [
        {
          text: 'খুব কম মায়ের, হাজারে একজনের মতো, হঠাৎ অন্য কিছু হয়। বেশির ভাগ প্রথম দুই সপ্তাহে।',
          ev: ['nhs-postpartum-psychosis'],
          cue: { ease: 5 },
        },
        {
          text: 'হঠাৎ এলোমেলো কথা। এমন কিছু দেখা বা শোনা, যা আর কেউ পায় না।',
          ev: ['nhs-postpartum-psychosis', 'rcpsych-pp-carers'],
          cue: { view: 'face', ease: 5 },
        },
        {
          text: 'খুব গুলিয়ে যাওয়া। একদম না ঘুমানো। নিজের বা বাচ্চার ক্ষতির চিন্তা।',
          ev: ['rcpsych-pp-carers', 'cdc-hear-her'],
          cue: { view: 'pair' },
        },
        {
          text: 'এটা মায়ের দোষ নয়, তাঁর মনের আসল কথাও নয়। এটা অসুখের লক্ষণ।',
          ev: ['rcpsych-pp', 'rcpsych-pp-carers'],
          cue: { view: 'three', ease: 5 },
        },
        {
          text: 'একজন মা আর বাচ্চার সঙ্গে থাকুন। আরেকজন এখনই হাসপাতালে নেওয়ার ব্যবস্থা করুন।',
          ev: ['app-pp-partners', 'rcpsych-pp-carers', 'cdc-hear-her'],
          cue: { view: 'three', stage: { stretch: 0 } },
        },
        {
          text: 'বকাঝকা নয়, ঝাড়ফুঁকের অপেক্ষাও নয়। আজই। দরকারে ৯৯৯।',
          ev: ['nhs-postpartum-psychosis', 'bd-999'],
          cue: { view: 'room', overlay: 'emergency', ease: 5 },
        },
      ],
      note: 'এই অংশের প্রতিটি কথা মনোরোগ বিশেষজ্ঞ দেখবেন। এখানে কোনো ওষুধের পরামর্শ নেই।',
    },
    {
      id: 'pp-close',
      title: 'সকালের আলো',
      beat: 'hope',
      lens: 'inside',
      setting: 'any',
      state: at('wide', { place: 'bhor', away: ['hero', 'near'], poses: { by: 'cradleStand' }, mood: 0.12 }, { physiology: calm }),
      segments: [
        { text: 'সকাল। দুই ঘণ্টা রফিক, দুই ঘণ্টা শাশুড়ি। রোজিনা একটানা ঘুমিয়েছে।', ev: [], cue: { ease: 5 } },
        {
          text: 'আগে তুমি খাও, মা। বাচ্চা আমার কাছে।',
          ev: [],
          voice: 'companion',
          who: 'by',
          cue: {
            view: 'three',
            stage: { place: 'bhor', away: ['bed'], poses: { hero: 'toRight', near: 'toRight', by: 'cradleStand' }, mood: 0.08 },
          },
        },
        {
          text: 'তারপর রোজিনা নিজেই হাত বাড়ায়।',
          ev: [],
          cue: { view: 'lap', ease: 5, stage: { poses: { hero: 'cradle', near: 'toRight', by: 'free' }, mood: 0.05 } },
        },
        { text: 'টানটা আসছে। একটু একটু করে।', ev: [], cue: { view: 'baby', ease: 6 } },
        { text: 'আজ রাতও ভারী হতে পারে। তবে আজ তিনজন জানে।', ev: [], cue: { view: 'pair', ease: 5 } },
        {
          text: 'বাচ্চাকে যেমন দেখি, মাকেও দেখি। আপনি একা নন, সাহায্য আছে।',
          ev: ['nhs-postnatal-depression', 'syb-bonding'],
          cue: { view: 'wide', ease: 7, stage: { mood: 0 } },
        },
      ],
    },
  ],
  casting: { chamber: { hero: 'shiuli', near: 'sohel' } },
  keyTerms: [
    {
      term: 'প্রথম কদিনের কান্না',
      en: 'Baby blues',
      meaning: 'সন্তান জন্মের কয়েক দিন পরের কান্না ও মন খারাপ। খুব চেনা, সাধারণত দুই সপ্তাহের মধ্যে কমে আসে।',
      evidence: ['nhs-postnatal-depression'],
    },
    {
      term: 'সন্তান জন্মের পরের বিষণ্নতা',
      en: 'Postnatal depression',
      meaning: 'মন খারাপ, আনন্দ না পাওয়া, অপরাধবোধ যখন কমে না বা বাড়ে। গর্ভাবস্থায় বা জন্মের পর এক বছরের মধ্যে শুরু হতে পারে, বাবারও হতে পারে।',
      evidence: ['nhs-postnatal-depression', 'rcpsych-pnd-carers'],
    },
    {
      term: 'জন্মের পরের হঠাৎ জরুরি অবস্থা',
      en: 'Postpartum psychosis',
      meaning: 'বিরল, হঠাৎ শুরু হয়। এলোমেলো কথা, অন্যরা পায় না এমন কিছু দেখা বা শোনা, খুব গুলিয়ে যাওয়া। এখনই হাসপাতাল।',
      evidence: ['nhs-postpartum-psychosis', 'rcpsych-pp'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'সন্তান জন্মের পর মায়ের কান্না কত দিনে কমে আসার কথা?',
      options: ['সাধারণত দুই সপ্তাহে', 'বাচ্চা হাঁটা শিখলে', 'কখনো না'],
      answer: 0,
      explain: 'দুই সপ্তাহেও না কমলে, বা বাড়লে, ডাক্তার দেখান।',
      scene: 'pp-help',
      evidence: ['nhs-postnatal-depression'],
    },
    {
      id: 'q2',
      question: 'মা হঠাৎ এলোমেলো কথা বলছেন, এমন কিছু শুনছেন যা কেউ শোনে না। কী করবেন?',
      options: ['সকাল পর্যন্ত দেখবেন', 'একা ঘরে বিশ্রাম দেবেন', 'সঙ্গে থেকে এখনই হাসপাতালে নেবেন'],
      answer: 2,
      explain: 'এটা জরুরি অবস্থা। মা আর বাচ্চার সঙ্গে একজন থাকুন, এখনই হাসপাতাল।',
      scene: 'pp-urgent',
      evidence: ['nhs-postpartum-psychosis', 'rcpsych-pp-carers'],
    },
    {
      id: 'q3',
      question: 'বাচ্চার কান্নায় মাথা গরম হয়ে গেলে?',
      options: ['ঝাঁকিয়ে থামাবেন', 'নিরাপদে শুইয়ে কয়েক মিনিট সরে যাবেন', 'ধমক দেবেন'],
      answer: 1,
      explain: 'নিরাপদ জায়গায় শুইয়ে একটু সরে যাওয়া ঠিক আছে। কয়েক মিনিট পরপর দেখে যান। কখনো ঝাঁকাবেন না।',
      scene: 'pp-father',
      evidence: ['icon-crying'],
    },
  ],
  today: 1,
  summary: [
    { text: 'দোষ মায়ের নয়।', still: 'pp-why-6' },
    { text: 'আজ রাতে দুই ঘণ্টা আপনি বাচ্চা দেখুন।', still: 'pp-lamp-2' },
    { text: 'দুই সপ্তাহেও না কমলে ডাক্তার।', still: 'pp-help-2' },
    { text: 'হঠাৎ এলোমেলো হলে এখনই হাসপাতাল।', still: 'pp-urgent-5' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'মরে যাওয়ার চিন্তা আর বাচ্চার ক্ষতির চিন্তার কথা একবার করে আসে। কোনো উপায় বলা বা দেখানো হয়নি, সঙ্গে সঙ্গেই কী করতে হবে তা বলা আছে।',
    'প্রথম কদিনের কান্নাকে রোগ বলা হয়নি।',
    'জরুরি অংশ, ওষুধের লাইন আর “দোয়া করুন, আর সঙ্গে ডাক্তারও দেখান” বিশেষজ্ঞ আগে দেখবেন।',
    'ঘুম কম আর মন খারাপের সম্পর্ক গবেষণায় একসঙ্গে দেখা গেছে, একটাকে আরেকটার একমাত্র কারণ বলা হয়নি।',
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
      note: 'রোজিনা ও রফিকের গল্পের প্রথম খসড়া। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি, দৃশ্যগুলো এখনো চোখে দেখা হয়নি।',
    },
    { version: '0.2.0', date: '2026-12-23', note: 'ফেলে রাখলে কী হতে পারে, তা যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
    { version: '0.3.0', date: '2026-12-23', note: 'দুর্বল জায়গায় নতুন কথা যোগ: pp-help-2c, pp-belief-7। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
    {
      version: '0.4.0',
      date: '2026-12-24',
      note: 'দুর্বল দৃশ্য পালিশ: ক্লান্ত পেশি ভেতর থেকে, ঘুম না আসা চোখ আলাদা করে, হরমোনের ছবিতে কেন্দ্রদুটো আলোয়, আর রফিকের রাত চার রকম ছবিতে। কথা একই। বিশেষজ্ঞ দেখেননি।',
    },
  ],
};
