// Authoring source: Hashem, a tailor, lost his right leg below the knee two years ago. Everybody asks about the leg and the sugar. The shutter of his shop comes down as he closes himself off, and goes up a little each time somebody is let in.
// Script outline: research topic T49. People and lines are composed examples, and the app says so.
// The camera stays at his own eye level and nobody praises him for living. He is no burden and no hero: he is a tailor with work to finish.
// The illness of the body is left to its own doctor. The feeling in a foot that is gone is told as it is known, from a very small study of lost arms, and the voice says so.
// No scissors, tape, hanging cloth or blood is shown. Nothing is cured at the end: the shutter is up today.
import { start, brain, into } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const tailor = { voice: 'other', who: 'hero' };
const inner = { voice: 'inner', who: 'hero' };
const wife = { voice: 'other', who: 'near' };
const wifes = { voice: 'inner', who: 'near' };
const customer = { voice: 'other', who: 'customer' };
const standing = { voice: 'inner', who: 'up' };
const friend = { voice: 'companion', who: 'by' };
const patient = { voice: 'other', who: 'patient' };
const patients = { voice: 'inner', who: 'patient' };
const nurse = { voice: 'companion', who: 'nurse' };
const doctor = { voice: 'other', who: 'doctor' };
/** Whoever is not in the shop. He is either on his stool (`hero`) or up on his crutches (`up`), never both. */
const without = (...here) => ['hero', 'up', 'customer', 'by', 'near'].filter((id) => !here.includes(id));

export default {
  schemaVersion: '1.1.0',
  id: 'long-illness',
  version: '0.2.0',
  title: 'শরীরের খবর সবাই নেয়',
  subtitle: 'দর্জি হাশেমের দোকানের শাটার',
  audience: 'যিনি বহুদিনের অসুখ বা প্রতিবন্ধিতা নিয়ে বাঁচেন, আর তাঁর ঘরের মানুষ, বন্ধু, প্রতিবেশী ও খদ্দের',
  ages: ['teen', 'adult', 'older'],
  contentNote: 'ডায়াবেটিসে পা হারানো, ডায়ালাইসিস আর মন ভেঙে পড়ার কথা আছে। রক্ত বা অপারেশন দেখানো হয় না। চরিত্রগুলো বানানো।',
  objectives: ['বহুদিনের অসুখে মন কেন ভাঙে', 'মন আর শরীর কীভাবে একে অন্যকে টানে', 'কাছের মানুষ কীভাবে জিজ্ঞেস করবেন'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি রোগ ধরে না, ওষুধও বলে না। চিকিৎসার সিদ্ধান্ত ডাক্তারের সঙ্গে।',
  scenes: [
    {
      id: 'lg-onset',
      title: 'আধখোলা শাটার',
      beat: 'onset',
      lens: 'inside',
      setting: 'urban',
      state: start('dorji', 'wide', { away: without('hero'), stretch: 0.45, poses: { hero: 'stir' } }),
      segments: [
        { text: 'হাশেমের সেলাইয়ের দোকান। শাটার আজ আধখোলা।', ev: [], cue: { ease: 4 } },
        {
          text: 'দুই বছর আগে পায়ে ছোট একটা ঘা হয়েছিল।',
          ev: ['niddk-foot'],
          cue: { view: 'legs', stage: { away: without('hero'), stretch: 0.45, poses: { hero: 'sit' } } },
        },
        {
          id: 'lg-onset-2b',
          text: 'ডায়াবেটিসে পায়ের বোধ কম ছিল, টের পাননি।',
          ev: ['niddk-foot'],
          cue: { view: 'face', ease: 5, stage: { poses: { hero: 'absent' } } },
        },
        {
          text: 'সেই ঘা আর সারেনি। হাঁটুর নিচ থেকে ডান পা কেটে ফেলতে হয়।',
          ev: ['niddk-foot'],
          cue: { view: 'legs', ease: 5, stage: { poses: { hero: 'sit' } } },
        },
        {
          text: 'হাশেম ভাই, পা কেমন? সুগার কত আজ?',
          ev: [],
          ...customer,
          cue: { view: 'pair', stage: { away: without('hero', 'customer'), stretch: 0.45, poses: { hero: 'toLeft' } } },
        },
        { text: 'ভালো। সব ভালো।', ev: [], ...tailor },
        {
          text: 'পায়ের খবর নেয়। সুগারের খবর নেয়। আর আমার?',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { away: without('hero'), stretch: 0.55, thoughts: ['আর আমার খবর?'], poses: { hero: 'low' } } },
        },
        {
          text: 'মন যত গুটিয়ে যায়, শাটার তত নামে।',
          ev: [],
          cue: { view: 'wide', ease: 4, stage: { away: without('hero'), stretch: 0.8, thoughts: [] } },
        },
      ],
    },
    {
      id: 'lg-foot',
      title: 'যে পা নেই, সেটাও চুলকায়',
      beat: 'body',
      lens: 'inside',
      setting: 'any',
      state: start('dorji', 'legs', { away: without('hero'), stretch: 0.7, glow: ['gone'], poses: { hero: 'sit' } }),
      segments: [
        { text: 'হাশেমের ডান পায়ের পাতা চুলকায়। যে পা আর নেই, সেই পা।', ev: ['nhs-amputation', 'cam-phantom'], cue: { ease: 4 } },
        {
          text: 'ওখানে তো কিছু নেই! মাথাটা ঠিক আছে তো?',
          ev: [],
          ...wife,
          cue: { view: 'near', stage: { away: without('hero', 'near'), stretch: 0.7, glow: ['gone'], poses: { hero: 'toLeft' } } },
        },
        {
          text: 'মাথা ঠিকই আছে। পা বা হাত হারানো বেশির ভাগ মানুষেরই এমন হয়।',
          ev: ['cam-phantom', 'nhs-amputation'],
          cue: { view: 'face', stage: { away: without('hero'), stretch: 0.7, glow: ['gone'], poses: { hero: 'sit' } } },
        },
        {
          text: 'মস্তিষ্কে সারা শরীরের একটা মানচিত্র আছে।',
          ev: ['nih-phantom'],
          cue: {
            ...into('brain', { ...brain }, { away: without('hero'), stretch: 0.7 }),
            highlight: ['motor-sensory'],
            labels: ['motor-sensory'],
            ease: 4,
          },
        },
        { text: 'তিনজনের এক গবেষণায়, হাত হারানোর পরও মানচিত্রে হাতের জায়গাটা রয়ে গিয়েছিল।', ev: ['nih-phantom'] },
        {
          text: 'কাটা স্নায়ু থেকেও এলোমেলো খবর যেতে পারে। তখন ব্যথাও লাগে।',
          ev: ['cam-phantom'],
          cue: { ...leave('legs', { away: without('hero'), stretch: 0.7, glow: ['gone'], poses: { hero: 'sit' } }) },
        },
        {
          text: 'ব্যথাটা সত্যি। ডাক্তারকে বলুন, এরও চিকিৎসা আছে।',
          ev: ['nhs-amputation'],
          cue: { view: 'pair', stage: { away: without('hero', 'near'), stretch: 0.6, poses: { hero: 'toLeft' } } },
        },
      ],
      interaction: {
        type: 'find',
        target: 'motor-sensory',
        prompt: 'শরীরের মানচিত্রটা মস্তিষ্কের কোথায়? খুঁজে স্পর্শ করুন।',
        success: 'ঠিক। ছোঁয়া আর নড়াচড়ার জায়গা। শরীরের প্রতিটা অংশের এখানে আলাদা জায়গা আছে।',
      },
      note: 'গবেষণাটা তিনজনের, হাত নিয়ে। পায়ের বেলায়ও একই হয় কি না, এতে দেখা হয়নি।',
    },
    {
      id: 'lg-thoughts',
      title: '“ভালো আছি”',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'urban',
      state: start('dorjiraat', 'wide', { away: ['near'], stretch: 0.9, poses: { hero: 'awake' } }),
      segments: [
        { text: 'রাত। দোকান বন্ধ, তবু হাশেম বাড়ি যান না।', ev: [], cue: { ease: 4 } },
        {
          text: 'আগে হেঁটে নদীর ঘাটে যেতাম। এখন আমি একটা বোঝা।',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { away: ['near'], stretch: 0.9, thoughts: ['আগের আমি', 'আমি বোঝা'], poses: { hero: 'absent' } } },
        },
        {
          text: 'শুধু পা যায়নি। আগের জীবনটার জন্য শোক, অনেক দিন পরেও আসে।',
          ev: ['glos-limb-loss', 'nhs-amputation'],
          cue: { view: 'body', stage: { away: ['near'], stretch: 0.9, thoughts: [], poses: { hero: 'sit' } } },
        },
        { text: 'মন নেমে গেলে ভালো লাগার জিনিসও আর টানে না।', ev: sourcesOf('little-pull'), cue: moment('little-pull') },
        {
          text: 'মুখটা এমন কেন? কী হয়েছে?',
          ev: [],
          ...wife,
          cue: { ...leave('pair', { away: [], stretch: 0.9, poses: { hero: 'toLeft', near: 'standing' } }) },
        },
        { text: 'কিছু না। ভালো আছি।', ev: [], ...tailor },
        {
          text: 'বললে ও কষ্ট পাবে।',
          ev: [],
          ...inner,
          cue: { view: 'face', stage: { away: [], stretch: 0.9, thoughts: ['বলব না'], poses: { hero: 'absent' } } },
        },
        {
          text: 'কিছু লুকাচ্ছে। আমি কি কোনো ভুল করলাম?',
          ev: [],
          ...wifes,
          cue: { view: 'near', stage: { away: [], stretch: 0.9, thoughts: [], poses: { hero: 'absent' } } },
        },
        { text: 'দুজনেই চুপ, যাতে অন্যজন কষ্ট না পায়। তাই দুজনেই একা।', ev: ['rcpsych-physical'], cue: { view: 'pair', ease: 4 } },
      ],
    },
    {
      id: 'lg-loop',
      title: 'খাতার ফাঁকা ঘর',
      beat: 'urge',
      lens: 'inside',
      setting: 'any',
      state: start('dorji', 'book', { away: without('hero'), stretch: 0.8, poses: { hero: 'sit' } }),
      segments: [
        { text: 'সুগারের খাতা। চার দিন দাগ আছে, তারপর ফাঁকা।', ev: [], cue: { ease: 4 } },
        {
          text: 'মেপে আর কী হবে!',
          ev: [],
          ...tailor,
          cue: { view: 'face', stage: { away: without('hero'), stretch: 0.85, poses: { hero: 'low' } } },
        },
        {
          text: 'রোজ নিয়ম মানতে মানতে হাঁপিয়ে ওঠা। এর নাম ডায়াবেটিস বার্নআউট।',
          ev: ['duk-burnout'],
          cue: { view: 'body', stage: { away: without('hero'), stretch: 0.85, poses: { hero: 'sit' } } },
        },
        { text: 'মন ভেঙে পড়লে শরীরও চলতে চায় না।', ev: [...sourcesOf('low-energy')], cue: moment('low-energy') },
        {
          text: 'ডাক্তারের তারিখ বাদ যায়। শরীর খারাপ হয়, মন আরও নামে।',
          ev: ['nice-cg91-public', 'rcpsych-physical', ...sourcesOf('little-pull')],
          cue: moment('little-pull'),
        },
        {
          text: 'উল্টোটাও হয়। মনের চিকিৎসায় শরীরেরও উপকার হতে পারে।',
          ev: ['nice-cg91-public'],
          cue: { ...leave('wide', { away: without('hero'), stretch: 0.75, poses: { hero: 'sit' } }) },
        },
        { text: 'দেশের এক জরিপে ডায়াবেটিস রোগীর চারজনে একজনের মন ভাঙার লক্ষণ ছিল।', ev: ['bmc-bd-diabetes-2023'], cue: { view: 'book' } },
      ],
      note: 'জরিপটা ২০২২ সালের, ৩৯০ জনের। ছোট প্রশ্নমালায় লক্ষণ দেখা হয়েছে, রোগ ধরা হয়নি। সবার মন ভাঙে না।',
    },
    {
      id: 'lg-street',
      title: 'আমি তো এখানেই',
      beat: 'belief',
      lens: 'outside',
      setting: 'urban',
      state: start('dorji', 'door', {
        away: without('up', 'near', 'customer'),
        stretch: 0.5,
        poses: { up: 'stand', near: 'standing', customer: 'standing' },
      }),
      segments: [
        { text: 'আহা, বেচারা! ভাবি, উনি শার্টটা কবে দিতে পারবেন?', ev: [], ...customer, cue: { view: 'customer' } },
        {
          text: 'আমি তো এখানেই। কথাটা আমাকেই বলো।',
          ev: [],
          ...standing,
          cue: {
            view: 'stand',
            stage: { away: without('up', 'near', 'customer'), stretch: 0.65, thoughts: ['আমি এখানেই'], poses: { up: 'stand' } },
          },
        },
        {
          text: 'সরাসরি তাঁর সঙ্গে কথা বলুন। না বলে তাঁর হাত বা ক্রাচ ধরবেন না।',
          ev: ['ny-disability'],
          cue: { view: 'door', stage: { away: without('up', 'near', 'customer'), stretch: 0.65, thoughts: [] } },
        },
        { text: 'কারও প্রতিবন্ধিতা জন্ম থেকে। সিঁড়ি, বাস আর চাহনি রোজ আটকায়।', ev: ['saba-bd-2024'], cue: { view: 'step' } },
        { text: 'কাজ আর বাসের আসন দয়া নয়, অধিকার। ২০১৩ সালের আইনে আছে।', ev: ['bd-disability-act'], cue: { view: 'door' } },
      ],
      interaction: {
        type: 'say',
        prompt: 'দোকানে ঢুকে হাশেমকে কী বলবেন?',
        cue: { view: 'door' },
        options: [
          {
            text: 'আহা, বেচারা!',
            fits: false,
            cue: { view: 'shutter', stage: { stretch: 0.85 } },
            reply: 'করুণা মানুষটাকে ছোট করে। শাটার আরও নামল।',
            evidence: ['rcpsych-physical', 'saba-bd-2024'],
          },
          {
            text: 'পা নেই, তবু কাজ করেন! অসাধারণ!',
            fits: false,
            cue: { view: 'shutter', stage: { stretch: 0.8 } },
            reply: 'শুধু প্রতিবন্ধিতার জন্য কাউকে নায়ক বানাবেন না। তিনি তাঁর কাজ করছেন।',
            evidence: ['cdc-disability'],
          },
          {
            text: 'সাহায্য লাগবে? কীভাবে করব?',
            fits: true,
            cue: { view: 'shutter', stage: { stretch: 0.4 } },
            reply: 'আগে জিজ্ঞেস, তারপর তিনি যেভাবে বলেন। “না” বললেও ঠিক আছে।',
            evidence: ['ny-disability'],
          },
          {
            text: 'শার্টটা কবে পাব, ভাই?',
            fits: true,
            cue: { view: 'shutter', stage: { stretch: 0.35 } },
            reply: 'তাঁর সঙ্গেই কথা, তাঁর কাজ নিয়েই। শাটার উঠল।',
            evidence: ['ny-disability', 'cdc-disability'],
          },
        ],
      },
      note: 'আইনের কথাগুলো ছোট করে বলা। নিজের বেলায় কী পাবেন, সমাজসেবা অফিসে জেনে নিন।',
    },
    {
      id: 'lg-dialysis',
      title: 'যে নম্বরটা কেউ দেখে না',
      beat: 'clear-thinking',
      lens: 'inside',
      setting: 'urban',
      state: start('dialysis', 'wide', { away: ['nurse'], stretch: 0.1, poses: { patient: 'gaze' } }),
      segments: [
        { text: 'পারভীনের কিডনির কাজ করে যন্ত্র।', ev: ['nhs-dialysis'], cue: { ease: 4 } },
        { id: 'lg-dialysis-1b', text: 'সপ্তাহে তিন দিন, প্রতিবার প্রায় চার ঘণ্টা।', ev: ['nhs-dialysis'], cue: { view: 'clock', ease: 4 } },
        {
          text: 'যন্ত্রের সব নম্বর সবাই দেখে।',
          ev: [],
          ...patients,
          cue: { view: 'screen', stage: { away: ['nurse'], stretch: 0.3, glow: ['screen'] } },
        },
        {
          text: 'আমার মনের নম্বরটা কোথায়?',
          ev: [],
          ...patients,
          cue: { view: 'face', stage: { away: ['nurse'], stretch: 0.4, thoughts: ['আমারটা কোথায়?'], poses: { patient: 'low' } } },
        },
        {
          text: 'ক্লান্তি আসে, মাথা ঘোরে, পায়ে টান ধরে।',
          ev: ['nhs-dialysis', 'kcuk-haemodialysis', ...sourcesOf('low-energy')],
          cue: moment('low-energy'),
        },
        {
          id: 'lg-dialysis-4b',
          text: 'পানিও মেপে খেতে হয়।',
          ev: ['nhs-dialysis', 'kcuk-haemodialysis'],
          cue: leave('body', { away: ['nurse'], stretch: 0.75, poses: { patient: 'tired' } }, { body: 'low' }),
        },
        {
          text: 'রাগ, দুঃখ, আশা হারানো। এমন হতে পারে।',
          ev: ['kcuk-haemodialysis'],
          cue: { view: 'face', ease: 5, stage: { away: ['nurse'], stretch: 0.85, poses: { patient: 'low' } } },
        },
        {
          text: 'আপা, যন্ত্র ঠিক আছে। আপনার মনটা কেমন?',
          ev: [],
          ...nurse,
          cue: { view: 'pair', stage: { away: [], stretch: 0.9, poses: { patient: 'toLeft', nurse: 'standing' } } },
        },
        {
          text: 'আজ ভালো না। কাউকে বলিনি।',
          ev: [],
          ...patient,
          cue: { view: 'face', stage: { poses: { patient: 'low', nurse: 'standing' } } },
        },
        { text: 'কিডনির ডাক্তার বা নার্সকেও মনের কথা বলা যায়।', ev: ['kcuk-haemodialysis', 'rcpsych-physical'], cue: { view: 'pair' } },
      ],
    },
    {
      id: 'lg-ask',
      title: 'দুই কাপ চা',
      beat: 'companion',
      lens: 'outside',
      setting: 'urban',
      state: start('dorji', 'pair', { away: without('hero', 'by'), stretch: 0.8, glow: ['tea'], poses: { hero: 'absent', by: 'toRight' } }),
      segments: [
        { text: 'সামনের চায়ের দোকানের ইদ্রিস দুই কাপ চা নিয়ে এলেন। পাশে বসলেন।', ev: [], cue: { ease: 4 } },
        { text: 'তোর পায়ের খবর তো রোজ নিই। তুই কেমন আছিস?', ev: [], ...friend, cue: { view: 'by' } },
        {
          text: 'ভালো নেই, ভাই। দুই বছর ধরে ভালো নেই।',
          ev: [],
          ...tailor,
          cue: { view: 'face', stage: { away: without('hero', 'by'), stretch: 0.6, glow: ['tea'], poses: { hero: 'low', by: 'toRight' } } },
        },
        {
          text: 'বল। আমার তাড়া নেই।',
          ev: [],
          ...friend,
          cue: {
            view: 'pair',
            stage: { away: without('hero', 'by'), stretch: 0.5, glow: ['tea'], poses: { hero: 'toLeft', by: 'toRight' } },
          },
        },
        { text: 'উপদেশ নয়, জোর নয়। পাশে বসে শোনা।', ev: ['nhs-helping-others', 'rcpsych-physical'], cue: { view: 'tea', ease: 4 } },
        { text: 'তোর জন্য দোয়া করি। কাল ডাক্তারের কাছেও যাব, চল।', ev: [], ...friend, cue: { view: 'by' } },
        {
          text: 'অসুখ নিয়ে বড় হওয়া শিশুরও মন খারাপ হতে পারে। তাকেও আলাদা করে জিজ্ঞেস করুন।',
          ev: ['jones-youth-2017'],
          cue: { view: 'wide', ease: 4 },
        },
      ],
    },
    {
      id: 'lg-doctor',
      title: 'পা দেখলাম, এবার মন',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'toRight', doctor: 'listen' } }),
      segments: [
        { text: 'পা আর সুগার দেখলাম। এবার বলুন, মনটা কেমন?', ev: ['rcpsych-physical'], ...doctor, cue: { view: 'doctor' } },
        { text: 'সব জানি। তবু কিছু করতে ইচ্ছে করে না।', ev: [], ...tailor, cue: { view: 'face', stage: { poses: { hero: 'low' } } } },
        { text: 'ও রাতে ঘুমায় না, ডাক্তার আপা।', ev: [], ...wife, cue: { view: 'pair' } },
        { text: 'ঘুম না হওয়া, ক্লান্তি শরীর থেকেও হয়, মন থেকেও। দুটোই দেখব।', ev: ['rcpsych-physical'], ...doctor, cue: { view: 'talk' } },
        {
          text: 'মনের চিকিৎসাও আছে। কোনো ওষুধ নিজে থেকে বন্ধ করবেন না।',
          ev: ['nice-cg91-public', 'rcpsych-physical'],
          ...doctor,
          cue: { view: 'doctor' },
        },
        {
          text: 'অন্য পায়ে নতুন ঘা, ফোলা, রং বদল বা দুর্গন্ধ? এক দিনের মধ্যে ডাক্তার। সঙ্গে জ্বর বা এলোমেলো কথা? এখনই ৯৯৯।',
          ev: ['duk-foot-urgent', 'niddk-foot'],
          cue: { view: 'wide' },
        },
        { text: 'নিজের ক্ষতি করে ফেলার ভয় হলে এখনই ৯৯৯।', ev: ['bd-999', 'nhs-suicidal-thoughts'], cue: { overlay: 'emergency' } },
        { text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।', ev: ['nhs-suicidal-thoughts'], cue: { overlay: 'alone' } },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনার বা চেনা কারও বহুদিনের অসুখ আছে? কোনটা মেলে?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'সবাইকে বলি, “ভালো আছি”',
            cue: { view: 'face' },
            reply: 'কষ্ট না দিতে অনেকেই লুকান। আজ একজনকে সত্যিটা বলুন।',
            evidence: ['rcpsych-physical'],
          },
          {
            text: 'নিয়ম মানতে আর ভালো লাগে না',
            cue: { view: 'talk' },
            reply: 'হাঁপিয়ে ওঠা দোষ নয়। পরের বার ডাক্তারকে এটাও বলুন।',
            evidence: ['duk-burnout', 'rcpsych-physical'],
          },
          {
            text: 'দুই সপ্তাহ ধরে কিছুই ভালো লাগে না',
            cue: { view: 'doctor' },
            reply: 'এটা ডাক্তারকে জানানোর সময়। অসুখ আছে বলে মন খারাপ থাকবেই, তা নয়।',
            evidence: ['nhs-low-mood', 'nice-cg91-public', 'who-depression'],
          },
          {
            text: 'আমার নয়, চেনা কারও',
            cue: { view: 'pair' },
            reply: 'শরীরের কথার পরে থামুন। জিজ্ঞেস করুন, “আর তুমি কেমন আছ?”',
            evidence: ['nhs-helping-others', 'rcpsych-physical'],
          },
        ],
      },
    },
    {
      id: 'lg-steps',
      title: 'শাটার একটু একটু ওঠে',
      beat: 'steps',
      lens: 'outside',
      setting: 'urban',
      state: start('dorji', 'wide', { away: without('hero', 'near'), stretch: 0.6, poses: { hero: 'toLeft', near: 'standing' } }),
      segments: [
        { text: 'সকালে দুই ঘণ্টা দোকান। তারপর জিরাব।', ev: [], ...tailor, cue: { view: 'pair' } },
        {
          text: 'একবারে সব নয়। ছোট কাজ, মাঝে বিশ্রাম।',
          ev: ['nhs-health-issues'],
          cue: { view: 'sew', stage: { away: without('hero', 'near'), stretch: 0.6, poses: { hero: 'stir' } } },
        },
        {
          text: 'কোনটা তুমি করবে, কোনটা আমি? তুমিই বলো।',
          ev: ['glos-limb-loss'],
          ...wife,
          cue: { view: 'near', stage: { away: without('hero', 'near'), stretch: 0.6, poses: { hero: 'toLeft' } } },
        },
        {
          text: 'প্রতিবন্ধী সেবা ও সাহায্য কেন্দ্রে থেরাপি, কাউন্সেলিং দেওয়ার কথা। ক্রাচের খোঁজও সেখানে নিন।',
          ev: ['crpd-bgd-2020'],
          cue: { view: 'door' },
        },
        { text: 'পরিচয়পত্রের জন্য উপজেলা বা শহর সমাজসেবা অফিসে খোঁজ নিন।', ev: ['bd-disability-act'] },
      ],
      interaction: {
        type: 'touch',
        prompt: 'কোন ছোট জিনিসটা শাটার একটু তোলে? একে একে স্পর্শ করুন।',
        note: 'এটা একটা উদাহরণ। আপনার ছোট জিনিস আলাদা হতে পারে।',
        done: 'চারটা ছোট জিনিস। শাটার উঠে আলো ঢুকল।',
        cue: { view: 'touch', stage: { away: without('hero'), stretch: 0.1, glow: ['lifted'], poses: { hero: 'sit' } } },
        from: { stretch: 0.8 },
        spots: [
          {
            mark: 'book',
            name: 'সুগারের খাতা',
            reply: 'সুগারের পাশে আরেকটা ঘর: আজ মনটা কেমন।',
            evidence: ['rcpsych-physical'],
            cue: { view: 'touch' },
          },
          {
            mark: 'phone',
            name: 'ফোন',
            reply: 'পা হারানো আরেকজনের সঙ্গে কথা। তিনি বোঝেন।',
            evidence: ['glos-limb-loss'],
            cue: { view: 'touch' },
          },
          {
            mark: 'stool',
            name: 'খালি মোড়া',
            reply: 'যে এসে বসে, আগে মনের খবর নেয়। পায়ের খবর পরে।',
            evidence: ['nhs-helping-others', 'rcpsych-physical'],
            cue: { view: 'touch' },
          },
          {
            mark: 'plank',
            name: 'দোকানের ধাপ',
            reply: 'ধাপের ওপর একটা তক্তা। ক্রাচ বা হুইলচেয়ারেও ঢোকা যায়।',
            evidence: ['saba-bd-2024'],
            cue: { view: 'touch' },
          },
        ],
      },
      note: 'সেবা কেন্দ্রের কথা সরকারের ২০২০ সালের হিসাব থেকে। যাওয়ার আগে জেনে নিন, এখন কী পাওয়া যায়।',
    },
    {
      id: 'lg-close',
      title: 'আজ শাটার খোলা',
      beat: 'hope',
      lens: 'outside',
      setting: 'urban',
      state: start('dorji', 'wide', {
        away: without('hero', 'customer'),
        stretch: 0.08,
        glow: ['lifted'],
        poses: { hero: 'stir', customer: 'standing' },
      }),
      segments: [
        { text: 'পা ফেরেনি। ডায়াবেটিসও আছে। খারাপ দিন এখনো আসে।', ev: [], cue: { ease: 4 } },
        { text: 'হাশেম ভাই, জামাটা কবে পাব?', ev: [], ...customer, cue: { view: 'customer' } },
        {
          text: 'কাল বিকেলে। চা খাবে?',
          ev: [],
          ...tailor,
          cue: { view: 'pair', stage: { away: without('hero', 'customer'), stretch: 0.08, glow: ['lifted'], poses: { hero: 'toLeft' } } },
        },
        {
          text: 'আজ শাটার খোলা।',
          ev: [],
          cue: { view: 'shutter', ease: 4, stage: { away: without('hero'), stretch: 0.02, glow: ['lifted'], poses: { hero: 'stir' } } },
        },
        { text: 'কোথায় যাবেন না জানলে স্বাস্থ্য বাতায়ন, ১৬২৬৩।', ev: ['bd-16263'], cue: { view: 'tea' } },
        { text: 'কারও শরীরের খবর নিলে মনের খবরটাও নিন।', ev: ['nhs-helping-others', 'rcpsych-physical'], cue: { view: 'wide', ease: 5 } },
      ],
    },
  ],
  keyTerms: [
    {
      term: 'ফ্যান্টম অনুভূতি',
      en: 'Phantom limb sensation',
      meaning: 'যে হাত বা পা আর নেই, সেখানে চুলকানি, ছোঁয়া বা ব্যথা টের পাওয়া। এটা কল্পনা নয়।',
      evidence: ['nhs-amputation', 'cam-phantom'],
    },
    {
      term: 'ডায়াবেটিস বার্নআউট',
      en: 'Diabetes burnout',
      meaning:
        'রোজকার নিয়ম মানতে মানতে হাঁপিয়ে ওঠা। তখন নিজের যত্ন ছুটে যেতে পারে। বিষণ্নতার সঙ্গে এক নয়, তবে অনেক দিন চললে বিষণ্নতাও আসতে পারে। ডাক্তারকে জানান।',
      evidence: ['duk-burnout'],
    },
    {
      term: 'ডায়ালাইসিস',
      en: 'Dialysis',
      meaning: 'কিডনি না পারলে যন্ত্র দিয়ে রক্ত পরিষ্কার করা। সাধারণত সপ্তাহে তিন দিন, প্রতিবার প্রায় চার ঘণ্টা।',
      evidence: ['nhs-dialysis'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'যে পা নেই, সেখানে চুলকায়। এর মানে কী?',
      options: ['মাথা খারাপ হয়েছে', 'এটা সত্যিকারের অনুভূতি, অনেকেরই হয়', 'বানিয়ে বলছে'],
      answer: 1,
      explain: 'মস্তিষ্ক আর স্নায়ু থেকে এমন অনুভূতি আসে। ব্যথা হলে ডাক্তারকে বলুন।',
      scene: 'lg-foot',
      evidence: ['nhs-amputation', 'cam-phantom'],
    },
    {
      id: 'q2',
      question: 'বহুদিনের অসুখে মন খারাপ হলে কী করবেন?',
      options: ['ধরে নেবেন, এমনই হওয়ার কথা', 'মনের কথাটাও ডাক্তারকে বলবেন', 'ওষুধ নিজে বন্ধ করবেন'],
      answer: 1,
      explain: 'মন আর শরীর একে অন্যকে টানে। তাই ডাক্তারের দুটোই জানা দরকার।',
      scene: 'lg-loop',
      evidence: ['nice-cg91-public', 'rcpsych-physical'],
    },
    {
      id: 'q3',
      question: 'ক্রাচে ভর দেওয়া কাউকে সাহায্য করতে চান। আগে কী করবেন?',
      options: ['হাতটা ধরে টেনে তুলবেন', 'সঙ্গের মানুষকে জিজ্ঞেস করবেন', 'তাঁকেই জিজ্ঞেস করবেন, লাগবে কি না, কীভাবে'],
      answer: 2,
      explain: 'তাঁর শরীর, তাঁর ক্রাচ। তিনি যেভাবে বলেন, সেভাবে।',
      scene: 'lg-street',
      evidence: ['ny-disability'],
    },
  ],
  today: 2,
  summary: [
    { text: 'মন যত গুটিয়ে যায়, শাটার তত নামে।', still: 'lg-onset-7' },
    { text: 'মন আর শরীর একে অন্যকে টানে, দুই দিকেই।', still: 'lg-loop-6' },
    { text: 'আগে জিজ্ঞেস করুন, তারপর সাহায্য।', still: 'lg-street-3' },
    { text: 'শরীরের খবর নিলে মনের খবরটাও নিন।', still: 'lg-ask-4' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'রক্ত, অপারেশন, কাঁচি বা ঝোলানো কাপড় দেখানো হয় না।',
    'প্রতিবন্ধী মানুষকে করুণার বা অনুপ্রেরণার বস্তু বানানো হয় না।',
    'ডায়াবেটিস, কিডনি বা কাটা পায়ের চিকিৎসা নিয়ে কোনো পরামর্শ নেই। ওটা তাঁর ডাক্তারের কাজ।',
    'গবেষণা ও জরিপের সীমা দৃশ্যের নিচে বলা আছে।',
  ],
  casting: { chamber: { hero: 'hashem', near: 'khala' } },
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
    { version: '0.1.0', date: '2026-12-23', note: 'প্রথম খসড়া: বহুদিনের অসুখ ও প্রতিবন্ধিতা, যে মনের খবর কেউ নেয় না।' },
    {
      version: '0.2.0',
      date: '2026-12-24',
      note: 'ছবি পালিশ: ডায়ালাইসিসের ক্লান্তি আর মনের নিচে নামা শরীরের ভেতরে, দুঃখ মুখে, লম্বা লাইন ভাগ। তথ্যে নতুন কিছু নেই।',
    },
  ],
};
