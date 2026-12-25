// Authoring source: Toya talks all day at home and cannot at school; Samir's words stick. The pictures carry the story and the voice explains.
// Script outline: research topic T51. People and lines are composed examples, and the app says so.
// These are two different troubles and the voice says so. A stammer is told by a paper bird and never acted: nobody reads a broken word aloud.
// Nobody is cured here. One word is whispered, and tomorrow may be silent again.
import { all, brain, calm, into, rising, start } from './shared.mjs';
import { leave, moment, sourcesOf } from './body.mjs';

const child = { voice: 'other', who: 'hero' };
const inner = { voice: 'inner', who: 'hero' };
const mother = { voice: 'companion', who: 'by' };
const nani = { voice: 'other', who: 'near' };
const teacher = { voice: 'companion', who: 'teacher' };
const mate = { voice: 'other', who: 'mate' };
const boy = { voice: 'companion', who: 'near' };
const father = { voice: 'companion', who: 'near' };
const therapist = { voice: 'other', who: 'doctor' };
/** Everyone in the classroom who is not in the picture just now. Toya and Samir are each in it twice and never stand beside themselves. */
const without = (...here) => ['hero', 'near', 'up', 'mate', 'teacher', 'came', 'ma'].filter((id) => !here.includes(id));

export default {
  schemaVersion: '1.1.0',
  id: 'quiet-child',
  version: '0.3.0',
  title: 'কথা থেমে যায়, কথা আটকায়',
  subtitle: 'তোয়া, সামির ও কাগজের পাখি',
  audience: 'যে শিশু ঘরে কথা বলে, স্কুলে পারে না। যে শিশু তোতলায়। আর তাদের মা-বাবা, নানি, শিক্ষক ও বন্ধু',
  ages: ['child', 'adult', 'older'],
  contentNote: 'দুই শিশুকে ভুল বোঝা হয়। তোতলানো অভিনয় করে শোনানো হয় না। কেউ বকে না, মারে না। চরিত্রগুলো বানানো।',
  objectives: ['চুপ থাকা কেন জেদ নয়', 'তোতলানো কেন কারও দোষ নয়', 'কীভাবে শুনবেন, কখন দেখাবেন'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটি শিশুর রোগ নির্ণয় করে না। পরীক্ষা ও সিদ্ধান্ত বিশেষজ্ঞের সঙ্গে।',
  scenes: [
    {
      id: 'qc-onset',
      title: 'সারা ঘরে পাখি',
      beat: 'onset',
      lens: 'inside',
      setting: 'urban',
      state: start('golpoghor', 'wide', { stretch: 0.3, poses: { hero: 'tellLeft', near: 'toRight', by: 'standing' } }),
      segments: [
        { text: 'বিকেল। তোয়া নানিকে স্কুলের গল্প বলছে।', ev: [], cue: { ease: 4 } },
        { text: 'তারপর সামির সব রং ঢেলে দিল! নানি, তুমি হাসবে না!', ev: [], ...child, cue: { view: 'pair' } },
        { text: 'তোয়ার কথা কাগজের পাখির মতো। সারা ঘরে ওড়ে।', ev: [], cue: { view: 'room', ease: 4 } },
        { text: 'কাল আপাকে এই গল্পটা বলবি?', ev: [], ...mother, cue: { view: 'by' } },
        {
          text: 'সব পাখি নেমে চুপ করে বসল।',
          ev: [],
          cue: { view: 'table', stage: { glow: ['hush'], poses: { hero: 'hold', near: 'toRight' } } },
        },
        {
          text: 'স্কুলে গেলে আমার গলা খোলে না।',
          ev: ['nhs-selective-mutism'],
          ...inner,
          cue: { view: 'face', stage: { thoughts: ['স্কুলে পারি না'] } },
        },
      ],
    },
    {
      id: 'qc-door',
      title: 'ক্লাসের দরজা',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'urban',
      state: start(
        'bencho',
        'door',
        { away: without('came', 'ma', 'mate', 'teacher'), stretch: 1, poses: { came: 'rooted', ma: 'standing', mate: 'toRight' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'পাখিগুলো গলার কাছে জড়ো হলো।', ev: [], cue: { ease: 4 } },
        { text: 'তোয়া, নামটা বলো তো।', ev: [], ...teacher, cue: { view: 'teacher' } },
        {
          text: 'বলতে চাই। গলা খুলছে না।',
          ev: ['nhs-selective-mutism'],
          voice: 'inner',
          who: 'came',
          cue: { view: 'came', stage: { thoughts: ['বলতে চাই'] } },
        },
        { text: 'ও তো কথাই বলতে পারে না।', ev: [], ...mate, cue: { view: 'mate', stage: { thoughts: [] } } },
        { text: 'পারে। এখানে পারছে না।', ev: ['nhs-selective-mutism'], cue: { view: 'came' } },
        { text: 'ভয়ে কোনো কোনো জায়গায় কথা বন্ধ হয়ে যায়। নাম সিলেক্টিভ মিউটিজম।', ev: ['nhs-selective-mutism'], cue: { view: 'door' } },
      ],
    },
    {
      id: 'qc-freeze',
      title: 'জেদ নয়, জমে যাওয়া',
      beat: 'body',
      lens: 'inside',
      setting: 'urban',
      state: start(
        'bencho',
        'body',
        { away: without('hero', 'near'), stretch: 1, poses: { hero: 'tense', near: 'toRight' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'দেখে মনে হয় জেদ। আসলে শরীরটা জমে গেছে।', ev: ['nhs-selective-mutism'] },
        { text: 'মুখ স্থির, চোখ স্থির।', ev: ['nhs-selective-mutism'], cue: { view: 'face' } },
        {
          text: 'ভয়ে গলায় চাপ লাগে।',
          ev: sourcesOf('throat-tight'),
          cue: moment('throat-tight', { age: 'child', stage: { away: without('hero', 'near', 'came') } }),
        }, // her birds wait at the door, or they would cross the throat
        {
          text: 'মস্তিষ্ক ভাবছে, এখানে কথা বলা বিপদ।',
          ev: ['nhs-selective-mutism', ...sourcesOf('alarm-brain')],
          cue: moment('alarm-brain', { age: 'child', stage: { away: without('hero', 'near') } }),
        },
        {
          text: 'এই সাড়া নিজে থেকে আসে। তোয়া বেছে নেয়নি।',
          ev: ['nhs-selective-mutism'],
          cue: {
            ...into('brain', { ...brain, ...all(['temporal'], 'ghost'), amygdala: 'solid' }),
            highlight: ['amygdala'],
            labels: ['amygdala'],
            paths: [],
          },
        },
      ],
      interaction: {
        type: 'find',
        target: 'amygdala',
        prompt: 'বিপদের সাড়ায় কোন অংশ থাকে? খুঁজে স্পর্শ করুন।',
        success: 'ঠিক। এটা অ্যামিগডালা। একা নয়, আরও অনেক অংশের সঙ্গে কাজ করে।',
      },
      note: 'সরল করা ছবি। অ্যামিগডালা “ভয়ের সুইচ” নয়। কোন শিশুর কেন এমন হয়, ছবিটা তা বলে না।',
    },
    {
      id: 'qc-boy',
      title: 'পাশের বেঞ্চে সামির',
      beat: 'onset',
      lens: 'outside',
      setting: 'urban',
      state: start('bencho', 'near', {
        away: without('hero', 'near', 'mate'),
        stretch: 0.8,
        poses: { hero: 'sit', near: 'tellLeft', mate: 'toRight' },
      }),
      segments: [
        { text: 'সামিরের কথাও আটকায়। তবে অন্যভাবে।', ev: ['nhs-stammering'] },
        { text: 'কখনো একই শব্দ বারবার আসে।', ev: ['nhs-stammering'], cue: { view: 'stand', stage: { glow: ['again'] } } },
        { text: 'কখনো শব্দটা লম্বা হয়ে যায়।', ev: ['nhs-stammering'], cue: { view: 'row', stage: { glow: ['long'] } } },
        {
          text: 'কখনো শব্দ বেরোতেই চায় না।',
          ev: ['nhs-stammering'],
          cue: { view: 'stand', stage: { glow: ['block'], poses: { near: 'ashamed' } } },
        },
        { text: 'তাড়াতাড়ি বল না!', ev: [], ...mate, cue: { view: 'mate' } },
        {
          text: 'কী বলব, আমি জানি। শব্দটা শুধু আটকে আছে।',
          ev: [],
          voice: 'inner',
          who: 'near',
          cue: { view: 'near', stage: { thoughts: [] } },
        },
        {
          text: 'দুটো আলাদা জিনিস। তোয়ার কথা ভয়ে থামে। সামিরেরটা বলার পথে আটকায়।',
          ev: ['nhs-selective-mutism', 'nhs-stammering'],
          cue: { view: 'pair', ease: 4 },
        },
      ],
    },
    {
      id: 'qc-why',
      title: 'কারও দোষ নয়',
      beat: 'clear-thinking',
      lens: 'outside',
      setting: 'urban',
      state: start('chamber', 'wide', { poses: { hero: 'sit', near: 'toRight', doctor: 'listen' } }),
      segments: [
        { text: 'আমরা কি কোনো ভুল করেছি?', ev: [], ...father, cue: { view: 'pair' } },
        { text: 'না। মা-বাবার কোনো কাজে তোতলামি হয় না।', ev: ['nhs-stammering'], ...therapist, cue: { view: 'doctor' } },
        {
          text: 'কথা বলতে মস্তিষ্কের আলাদা জায়গা আছে। বাকি অংশও সঙ্গে কাজ করে।',
          ev: ['ninds-brain'],
          cue: { ...into('brain', brain), highlight: ['motor-sensory', 'temporal'], labels: ['motor-sensory', 'temporal'], paths: [] },
        },
        { text: 'তোতলালে সেই কাজে ছোট তফাত থাকতে পারে।', ev: ['nhs-stammering'], cue: { labels: [] } },
        {
          text: 'যুক্তরাজ্যের হিসাবে ছোটদের ১২ জনে প্রায় ১ জন কোনো সময় তোতলায়।',
          ev: ['nhs-stammering'],
          cue: { ...leave('wide', {}, { age: 'child' }) },
        },
        {
          text: 'তিনজনে প্রায় দুজন পরে সাবলীল হয়। কার কবে হবে, আগে বলা কঠিন।',
          ev: ['nhs-stammering', 'nhs111w-stammering'],
          ...therapist,
          cue: { view: 'talk' },
        },
        { text: 'তাই তোতলানো দেখলে স্পিচ থেরাপিস্টকে দেখান।', ev: ['evelina-speech', 'nhs-stammering'], cue: { view: 'pair' } },
      ],
      note: 'বড়দেরও প্রায় ৫০ জনে ১ জন তোতলান, যুক্তরাজ্যের হিসাবে। দেশের হিসাব জানা নেই।',
    },
    {
      id: 'qc-belief',
      title: 'চকলেট দেব',
      beat: 'belief',
      lens: 'outside',
      setting: 'urban',
      state: start('golpoghor', 'three', { stretch: 0.8, glow: ['hush'], poses: { hero: 'hold', near: 'toRight', by: 'standing' } }),
      segments: [
        { text: 'লাজুক মেয়ে। বড় হলে ঠিক হয়ে যাবে।', ev: [], ...nani, cue: { view: 'near' } },
        { text: 'এটা শুধু লজ্জা নয়। বসে থাকলে নিজে থেকে না-ও কাটতে পারে।', ev: ['nhs-selective-mutism'], cue: { view: 'three' } },
        { text: 'কাল কথা বললে চকলেট পাবি।', ev: [], ...mother, cue: { view: 'by' } },
        {
          text: 'চকলেট চাই। গলা তবু খোলে না।',
          ev: ['nhs-selective-mutism'],
          ...inner,
          cue: { view: 'face', stage: { thoughts: ['গলা খোলে না'] } },
        },
        {
          text: 'লোভ নয়, চাপও নয়। আগে বোঝান, ভয়টা আপনি বুঝেছেন।',
          ev: ['nhs-selective-mutism'],
          cue: { view: 'body', stage: { thoughts: [] } },
        },
      ],
      interaction: {
        type: 'say',
        prompt: 'তোয়াকে কী বললে ভালো হয়?',
        cue: { view: 'three' },
        options: [
          {
            text: 'আজ স্কুলে একটা কথা বলতেই হবে!',
            fits: false,
            cue: { view: 'body', stage: { stretch: 1, glow: ['hush'] } },
            reply: 'চাপ বাড়ল। একটা পাখিও নড়ল না।',
            evidence: ['nhs-selective-mutism'],
          },
          {
            text: 'জানি, ওখানে বলতে ভয় লাগে। সময় নে।',
            fits: true,
            cue: { view: 'pair', stage: { stretch: 0.3, glow: [], poses: { hero: 'toLeft' } } },
            reply: 'কেউ বুঝেছে। একটা একটা করে পাখি উঠল।',
            evidence: ['nhs-selective-mutism'],
          },
          {
            text: 'মাথা নাড়লেও চলবে, হাত তুললেও।',
            fits: true,
            cue: { view: 'pair', stage: { stretch: 0.3, glow: [], poses: { hero: 'toLeft' } } },
            reply: 'মুখে না বলেও বোঝানো যায়। সেটাও উত্তর।',
            evidence: ['nhs-selective-mutism'],
          },
          {
            text: 'সবাই শোনো, তোয়া আজ কথা বলেছে!',
            fits: false,
            cue: { view: 'face', stage: { stretch: 1, glow: ['hush'] } },
            reply: 'সবার সামনে নয়। পরে একা পেলে আস্তে বলুন।',
            evidence: ['nhs-selective-mutism'],
          },
        ],
      },
    },
    {
      id: 'qc-wait',
      title: 'আমরা শুনছি',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start(
        'bencho',
        'class',
        {
          away: without('hero', 'up', 'mate', 'teacher'),
          stretch: 0.8,
          glow: ['again'],
          poses: { hero: 'sit', up: 'rooted', mate: 'toRight', teacher: 'standing' },
        },
        { physiology: rising },
      ),
      segments: [
        { text: 'সামির, তোমার গল্পটা বলো।', ev: [], ...teacher, cue: { view: 'teacher' } },
        { text: 'সামির দাঁড়াল। প্রথম শব্দটাই আটকে গেল।', ev: [], cue: { view: 'stand', stage: { glow: ['block'], poses: { up: 'rooted' } } } },
        { text: 'আমি বলে দিই?', ev: [], ...mate, cue: { view: 'mate' } },
        { text: 'না। সামিরই বলবে। আমরা শুনছি।', ev: ['nhs111w-stammering'], ...teacher, cue: { view: 'teacher' } },
        {
          text: 'আপা তাড়া দিলেন না। কথা শেষও করে দিলেন না।',
          ev: ['nhs111w-stammering'],
          cue: { view: 'up', physiology: calm, stage: { poses: { up: 'stand' } } },
        },
        { text: 'শব্দগুলো এল। সব কটা, নিজের মতো।', ev: [], cue: { view: 'class', ease: 4, stage: { glow: ['go'], stretch: 0.2 } } },
        { text: 'দেশের একজন বলেছেন, ক্লাসে আটকে গেলে শিক্ষক বলতেন, কিছুই বোঝা যায়নি।', ev: ['ds-speech'], cue: { view: 'up' } },
        {
          text: 'নকল করা বা হাসা মজার ব্যাপার নয়। কেউ করলে শিক্ষককে বলুন।',
          ev: ['stopbullying-kids', 'childline-bullying'],
          cue: { view: 'class' },
        },
      ],
      interaction: {
        type: 'compare',
        prompt: 'শব্দ আটকালে কে কী করে, ভেতরে কেমন লাগে মিলিয়ে দেখুন।',
        a: { label: 'চুপ করে শোনে', physiology: calm },
        b: { label: 'তাড়া দেয়', physiology: rising },
        cue: { view: 'up' },
      },
      note: 'মিনিটের স্পন্দনগুলো শুধু বোঝানোর জন্য নেওয়া উদাহরণ।',
    },
    {
      id: 'qc-steps',
      title: 'ছোট ছোট ধাপ',
      beat: 'steps',
      lens: 'outside',
      setting: 'urban',
      state: start('bencho', 'pair', { away: without('hero', 'near'), stretch: 0.8, poses: { hero: 'hold', near: 'toRight' } }),
      segments: [
        { text: 'এবার তোয়া। বলতেই হবে, এমন কোনো ধাপ নেই।', ev: ['nhs-selective-mutism'] },
        { text: 'ভয় যেখানে কম, সেখান থেকে শুরু। তারপর একটু একটু।', ev: ['nhs-selective-mutism'], cue: { view: 'body' } },
      ],
      interaction: {
        type: 'touch',
        prompt: 'কোন ধাপে কোন পাখি নামে? একে একে স্পর্শ করুন।',
        note: 'ধাপগুলো উদাহরণ। আপনার শিশুর ধাপ বিশেষজ্ঞের সঙ্গে ঠিক করুন।',
        done: 'কেউ তাড়া দেয়নি। পাখিগুলো একটা একটা করে নামল।',
        cue: { view: 'touch', stage: { stretch: 0, poses: { hero: 'toLeft', near: 'toRight' } } },
        from: { stretch: 0.8 },
        spots: [
          {
            mark: 'card',
            name: 'পানির কার্ড',
            reply: 'কার্ড তুললেই আপা বোঝেন, পানি চাই।',
            evidence: ['nhs-selective-mutism'],
            cue: { view: 'desk' },
          },
          {
            mark: 'nod',
            name: 'মাথা নাড়া',
            reply: 'হ্যাঁ বা না। গলা না খুললেও উত্তর হয়।',
            evidence: ['nhs-selective-mutism'],
            cue: { view: 'body' },
          },
          {
            mark: 'whisper',
            name: 'বন্ধুর কানে',
            reply: 'শুধু সামিরের কানে, ছোট একটা শব্দ।',
            evidence: ['nhs-selective-mutism'],
            cue: { view: 'pair' },
          },
          {
            mark: 'alone',
            name: 'ফাঁকা ক্লাস',
            reply: 'ছুটির পর মায়ের সঙ্গে, এই বেঞ্চেই গল্প।',
            evidence: ['nhs-selective-mutism'],
            cue: { view: 'touch' },
          },
        ],
      },
    },
    {
      id: 'qc-when',
      title: 'কখন দেখাবেন',
      beat: 'help',
      lens: 'outside',
      setting: 'urban',
      state: start('golpoghor', 'three', { stretch: 0.4, poses: { hero: 'toLeft', near: 'toRight', by: 'standing' } }),
      segments: [
        { text: 'স্কুলে এক মাসের বেশি চুপ? নতুন স্কুলে দুই মাস? ডাক্তারকে বলুন।', ev: ['nhs-selective-mutism'] },
        { text: 'তোতলালে, যে বয়সেই হোক, স্পিচ থেরাপিস্ট দেখান।', ev: ['evelina-speech'], cue: { view: 'near' } },
        {
          id: 'qc-when-2b',
          text: 'বড়রাও তোতলান। আটকে গেলে কথাটা তাঁকেই শেষ করতে দিন।',
          ev: ['nhs-stammering', 'nhs-stammering-care', 'nhs111w-stammering'],
          cue: { view: 'three' },
        },
        { text: 'আগে কথা বলত, এখন সব জায়গায় কমে গেছে? দেরি করবেন না।', ev: ['cdc-lost-skills'], cue: { view: 'body' } },
        { text: 'হঠাৎ কথা জড়ালে বা মুখ বেঁকে গেলে এখনই ৯৯৯।', ev: ['nhs-stroke', 'bd-999'], cue: { view: 'three', overlay: 'emergency' } },
        { text: 'স্পিচ থেরাপি দেশের সব জায়গায় নেই। কোথায় যাবেন, জানতে ১৬২৬৩।', ev: ['ds-speech', 'bd-16263'], cue: { view: 'by' } },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'আপনার চেনা কোনো শিশুর কি এমন হয়?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'বাড়িতে কলকল, স্কুলে একদম চুপ',
            cue: { view: 'room' },
            reply: 'জোর নয়। শিক্ষককে জানান, ডাক্তার দেখান। কারও কারও সঙ্গে অটিজমও থাকে।',
            evidence: ['nhs-selective-mutism'],
          },
          {
            text: 'কথা বলতে বললে মুখ স্থির হয়ে যায়',
            cue: { view: 'face' },
            reply: 'এটা বেয়াদবি নয়। চোখ সরিয়ে একটু সময় দিন।',
            evidence: ['nhs-selective-mutism'],
          },
          {
            text: 'শব্দের শুরুতে আটকায়',
            cue: { view: 'pair' },
            reply: 'শেষ করে দেবেন না। নিজে ধীরে কথা বলুন।',
            evidence: ['nhs111w-stammering'],
          },
          {
            text: 'কথা বলার সময় চোখ পিটপিট করে, ঠোঁট কাঁপে',
            cue: { view: 'near' },
            reply: 'তোতলানোর সঙ্গে এমন হতে পারে। স্পিচ থেরাপিস্টকে বলুন।',
            evidence: ['nhs111w-stammering'],
          },
        ],
      },
    },
    {
      id: 'qc-close',
      title: 'একটা পাখি',
      beat: 'hope',
      lens: 'outside',
      setting: 'urban',
      state: start('bencho', 'pair', {
        away: without('hero', 'near'),
        stretch: 0.3,
        glow: ['one'],
        poses: { hero: 'toLeft', near: 'toRight' },
      }),
      segments: [
        { text: 'কয়েক মাস পরে। একটা পাখি নিজে থেকেই নামল।', ev: [], cue: { ease: 4 } },
        {
          text: 'তোয়া সেটা সামিরের সামনে রাখল।',
          ev: [],
          cue: { view: 'touch', stage: { glow: ['gift'], poses: { hero: 'toLeft', near: 'toRight' } } },
        },
        { text: 'তোর জন্য।', ev: [], ...child, cue: { view: 'face', stage: { poses: { hero: 'tellLeft' } } } },
        { text: 'তুই বল। আমি শুনছি।', ev: [], ...boy, cue: { view: 'near' } },
        { text: 'কাল হয়তো আবার চুপ থাকবে। তাতেও ক্ষতি নেই।', ev: ['nhs-selective-mutism'], cue: { view: 'pair' } },
        {
          text: 'দুজনের কথা দুভাবে থামে। দুজনেরই চাই একজন, যে অপেক্ষা করে।',
          ev: ['nhs-selective-mutism', 'nhs111w-stammering'],
          cue: { view: 'wide', ease: 5 },
        },
      ],
    },
  ],
  casting: { chamber: { hero: 'samir', near: 'karim' } },
  keyTerms: [
    {
      term: 'সিলেক্টিভ মিউটিজম',
      en: 'Selective mutism',
      meaning: 'শিশু এক জায়গায় সহজে কথা বলে, আরেক জায়গায় ভয়ে একদম পারে না। এটা উদ্বেগের একটা অবস্থা, জেদ নয়।',
      evidence: ['nhs-selective-mutism'],
    },
    {
      term: 'তোতলানো',
      en: 'Stammering',
      meaning: 'শব্দ বারবার আসে, লম্বা হয় বা আটকে যায়। মা-বাবার কোনো কাজে হয় না।',
      evidence: ['nhs-stammering'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'তোয়া স্কুলে কথা বলে না। কোনটা ঠিক?',
      options: ['সে জেদ করছে', 'ভয়ে গলা খুলছে না', 'সে কথা বলতে জানে না'],
      answer: 1,
      explain: 'বাড়িতে সে কলকল করে। স্কুলে ভয়ে শরীর জমে যায়, ইচ্ছে করে নয়।',
      scene: 'qc-freeze',
      evidence: ['nhs-selective-mutism'],
    },
    {
      id: 'q2',
      question: 'সামিরের শব্দ আটকে গেছে। আপনি কী করবেন?',
      options: ['কথাটা শেষ করে দেব', 'বলব, আস্তে বল', 'চুপ করে শুনব'],
      answer: 2,
      explain: 'শেষ করে দেওয়া বা “আস্তে বল” বলা সাহায্য করে না। সময় দিন।',
      scene: 'qc-wait',
      evidence: ['nhs111w-stammering'],
    },
  ],
  today: 2,
  summary: [
    { text: 'স্কুলে চুপ থাকা জেদ নয়, ভয়ে জমে যাওয়া।', still: 'qc-door-3' },
    { text: 'তোতলানো কারও দোষ নয়।', still: 'qc-boy-2' },
    { text: 'কথা শেষ করে দেবেন না। শুনুন।', still: 'qc-wait-5' },
    { text: 'লোভ বা চাপ নয়, ছোট ছোট ধাপ।', still: 'qc-steps-1' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়। শিক্ষকের উত্তর না শোনার কথাটা দেশের এক সংবাদপত্রের লেখা থেকে।',
    'তোতলানো কোনো কণ্ঠে অভিনয় করা হয় না, লেখাতেও ভাঙা শব্দ নেই। কাগজের পাখি তা দেখায়।',
    'সিলেক্টিভ মিউটিজম আর তোতলানো দুটো আলাদা জিনিস। গল্প তা মুখে বলে।',
    'শেষে তোয়া সেরে যায় না। একটা কথা বলে, আর বলা হয় কাল আবার চুপ থাকতে পারে।',
    'সংখ্যাগুলো যুক্তরাজ্যের। বাংলাদেশের হিসাব পাওয়া যায়নি, গল্প তা বলে।',
    'শিশু মনোরোগ বিশেষজ্ঞ ও স্পিচ থেরাপিস্টের দেখা বাকি।',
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
      note: 'তোয়া ও সামিরের গল্পের প্রথম খসড়া। চালিয়ে দেখা হয়নি। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।',
    },
    { version: '0.2.0', date: '2026-12-23', note: 'বড়দের তোতলানো নিয়ে এক লাইন যোগ। চালিয়ে দেখা হয়নি।' },
    {
      version: '0.3.0',
      date: '2026-12-24',
      note: 'কথা বদলায়নি। দুর্বল তিন দৃশ্য পালিশ: জমে যাওয়ার দৃশ্যে তোয়াকে দেখাই যেত না, এখন সে বেঞ্চে শক্ত হয়ে বসে; সামিরের মাথা আর কাটা নেই; দাঁড়ানো সামিরের হাত দেখা যায়। ভাষা ও চিকিৎসার দিক বিশেষজ্ঞ দেখেননি।',
    },
  ],
};
