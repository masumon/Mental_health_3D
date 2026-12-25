// Authoring source: Tithi, an interview on the ninth floor, and a lift her foot will not step into.
// Script outline: research topic T36. People and lines are composed examples, and the app says so.
import { leave, moment, sourcesOf } from './body.mjs';
import { calm, high, inner, rising, start } from './shared.mjs';

const nabila = { voice: 'companion', who: 'near' };
const guard = { voice: 'companion', who: 'by' };
const rider = { voice: 'other', who: 'two' };
/** Before the lift: `crowd` with people inside it, `quiet` with only her friend and the guard, `alone` with nobody. `stretch` is how small the lift looks to her; `shut` closes its door. */
const crowd = { place: 'lift', away: [], glow: [], stretch: 0, mood: 0, thoughts: [] };
const quiet = { ...crowd, away: ['two', 'one'] };
const alone = { ...crowd, away: ['near', 'by', 'two', 'one'] };
/** Inside the lift: `dark` is a power cut, `open` the ninth floor. */
const ride = { place: 'cabin', away: ['near'], glow: [], stretch: 0, mood: 0, thoughts: [] };
const at = (view, stage, rest = {}) => {
  const { place, ...s } = stage;
  return start(place, view, s, rest);
};
/** The same stage without its place, for a cue in the middle of a scene. */
const stay = ({ place, ...s }) => s;

export default {
  schemaVersion: '1.1.0',
  id: 'phobia',
  version: '0.3.0',
  title: 'একটা জিনিসের তীব্র ভয়',
  subtitle: 'তিথি আর লিফট',
  audience: 'যাঁর লিফট, কুকুর, উচ্চতা, সুচ বা অন্য কিছুতে তীব্র ভয়, আর যিনি তাঁর পাশে থাকেন',
  ages: ['teen', 'adult', 'older'],
  contentNote:
    'এখানে লিফটে আটকে পড়ার স্মৃতি আর সুচের কথা আছে। সুচ বা রক্ত দেখানো হয় না। অস্বস্তি হলে থামুন, দৃশ্যটা বাদ দিন। তিথি, নাবিলা, তুলি, ফয়সাল বানানো চরিত্র।',
  objectives: ['জেনেও ভয় যায় না কেন', 'এড়িয়ে গেলে ভয় কীভাবে বড় হয়', 'জোর না করে পাশে থাকা', 'ছোট ধাপে এগোনো, আর কখন সাহায্য লাগে'],
  disclaimer: 'সরল করা ব্যাখ্যার দৃশ্য। এটা কোনো রোগ ধরার পরীক্ষা নয়, চিকিৎসার বদলেও নয়।',
  scenes: [
    {
      id: 'ph-onset',
      title: 'পা ওঠে না',
      beat: 'onset',
      lens: 'inside',
      setting: 'urban',
      state: at('wide', { ...crowd, poses: { hero: 'standing', near: 'stayRight', by: 'rail' } }, { physiology: calm }),
      segments: [
        { text: 'আজ তিথির চাকরির সাক্ষাৎকার। নয়তলায়।', ev: [], cue: { ease: 4 } },
        { text: 'লিফটের দরজা খোলে। সবাই উঠে যায়।', ev: [], cue: { view: 'front', ease: 4 } },
        { text: 'তিথির পা ওঠে না।', ev: [], cue: { view: 'feet', ease: 4, physiology: rising, stage: { poses: { hero: 'footing' } } } },
        { text: 'ভেতরটা যেন ছোট হয়ে আসছে।', ev: [], cue: { view: 'front', ease: 5, stage: { stretch: 1, poses: { hero: 'rooted' } } } },
        {
          text: 'আটকে গেলে? দম বন্ধ হলে?',
          ev: ['dailystar-lift-2025'],
          ...inner,
          cue: { view: 'face', physiology: high, stage: { thoughts: ['আটকে গেলে?', 'দম বন্ধ হলে?'] } },
        },
        {
          text: 'দরজা বন্ধ হয়। তিথি সরে আসে। আর তখনই স্বস্তি।',
          ev: ['nhs111w-phobias'],
          cue: { view: 'wide', ease: 6, physiology: calm, stage: { glow: ['shut'], stretch: 0, thoughts: [], poses: { hero: 'lost' } } },
        },
      ],
    },
    {
      id: 'ph-body',
      title: 'শরীরে কী হলো',
      beat: 'body',
      lens: 'inside',
      setting: 'any',
      state: at('face', { ...crowd, stretch: 0.8, poses: { hero: 'rooted', near: 'stayRight', by: 'rail' } }, { physiology: rising }),
      segments: [
        {
          text: 'লিফট দেখামাত্র মস্তিষ্ক ধরে নেয়, সামনে বিপদ।',
          ev: sourcesOf('alarm-brain'),
          cue: moment('alarm-brain', { stage: stay(crowd) }),
        },
        { text: 'স্নায়ু সারা শরীরে খবর পাঠায়: পালাও।', ev: sourcesOf('nerve-rush'), cue: moment('nerve-rush', { stage: stay(crowd) }) },
        { text: 'বুক ধড়ফড় করে।', ev: ['nhs-phobias', ...sourcesOf('heart-race')], cue: moment('heart-race', { stage: stay(crowd) }) },
        {
          text: 'হাত কাঁপে, মাথা ঘোরে, বমি বমি লাগে।',
          ev: ['nhs-phobias', ...sourcesOf('shaking')],
          cue: moment('shaking', { stage: stay(crowd) }),
        },
        {
          text: 'মনে হয়, এখনই পড়ে যাব। মরে যাব।',
          ev: ['nhs-phobias'],
          ...inner,
          cue: leave(
            'face',
            { ...stay(crowd), stretch: 0.8, poses: { hero: 'rooted' }, thoughts: ['পড়ে যাব', 'মরে যাব'] },
            { body: 'alarm' },
          ),
        },
        { text: 'তিথি জানে, লিফটটা নিরাপদ। শরীর তবু মানে না।', ev: [], cue: { view: 'front', ease: 4, stage: { thoughts: [] } } },
        {
          text: 'সরে আসার পরও বুকে চাপ থাকলে শুধু ভয় ভাববেন না। এখনই ৯৯৯।',
          ev: ['nhs-heart-attack', 'bd-999'],
          cue: { view: 'wide', overlay: 'emergency', stage: { stretch: 0, poses: { hero: 'lost' } } },
        },
      ],
    },
    {
      id: 'ph-memory',
      title: 'সেই অন্ধকার',
      beat: 'thoughts',
      lens: 'inside',
      setting: 'urban',
      state: at('wide', { ...ride, glow: ['f-1'], poses: { hero: 'standing' } }, { physiology: calm }),
      segments: [
        { text: 'তিন বছর আগে। তিথি একা লিফটে।', ev: [], cue: { ease: 4 } },
        {
          text: 'লোডশেডিং।',
          ev: [],
          cue: { view: 'face', physiology: high, stage: { glow: ['f-1', 'dark'], stretch: 0.8, mood: 0.35, poses: { hero: 'jolt' } } },
        },
        { text: 'কেউ আছেন?', ev: [], ...inner, cue: { view: 'wide', stage: { poses: { hero: 'rooted' }, thoughts: ['কেউ আছেন?'] } } },
        {
          text: 'কুড়ি মিনিট পর দরজা খুলেছিল। ভয়টা থেকে গেছে।',
          ev: ['nhs111w-phobias', 'dailystar-lift-2025'],
          cue: { view: 'window', ease: 5, physiology: rising, stage: { thoughts: [], stretch: 0.3, mood: 0.2, poses: { hero: 'lost' } } },
        },
        {
          text: 'সেই দিনটা এখন প্রতিটা লিফটে এসে দাঁড়ায়।',
          ev: [],
          cue: {
            view: 'front',
            ease: 5,
            stage: { ...quiet, stretch: 0.8, mood: 0.2, poses: { hero: 'rooted', near: 'stayRight', by: 'rail' } },
          },
        },
        {
          text: 'সবার এমন ঘটনা থাকে না। কেউ ছোটবেলায় বাড়ির কারও ভয় দেখে শেখে।',
          ev: ['nhs111w-phobias', 'fife-phobias'],
          cue: { view: 'face', ease: 4, stage: { mood: 0 } },
        },
        {
          text: 'লিফটে বাতাস চলে। আটকালে উদ্ধারের ব্যবস্থাও থাকে।',
          ev: ['dailystar-lift-2025'],
          cue: { view: 'buttons', ease: 4, physiology: calm, stage: { ...ride, poses: { hero: 'standing' } } },
        },
      ],
      note: 'লিফটে আটকালে ভেতরের বোতাম টিপে বা ফোনে জানান, উদ্ধারের জন্য অপেক্ষা করুন।',
    },
    {
      id: 'ph-avoid',
      title: 'সিঁড়ি দিয়ে পালানো',
      beat: 'urge',
      lens: 'inside',
      setting: 'urban',
      state: at('wide', { ...alone, glow: ['shut', 'stairs'], poses: { hero: 'free' } }, { physiology: calm }),
      segments: [
        { text: 'তিথি প্রতিবার সিঁড়ি ধরে। সঙ্গে সঙ্গে বুক হালকা।', ev: ['nhs111w-phobias'] },
        { text: 'মস্তিষ্ক তখন একটা ভুল শেখে: পালিয়েই বেঁচেছি।', ev: ['nhs111w-phobias'], cue: moment('alarm-brain', { stage: stay(alone) }) },
        {
          text: 'তাই পরের বার ভয়টা আরও বড়।',
          ev: ['nhs111w-phobias'],
          cue: leave('front', { ...stay(alone), stretch: 1, poses: { hero: 'rooted' } }, { body: 'alarm' }),
        },
        {
          text: 'বান্ধবীর বাসা বারোতলায়, ডাক্তার দশতলায়। যাওয়া হয় না।',
          ev: [],
          cue: { view: 'face', ease: 4, stage: { mood: 0.3, stretch: 0.5, poses: { hero: 'lost' } } },
        },
        {
          id: 'ph-avoid-4b',
          text: 'কারও ভয় বাস, বাজার বা ভিড়ে। শেষে ঘর থেকেই বের হওয়া হয় না। এরও চিকিৎসা আছে।',
          ev: ['nhs-agoraphobia'],
          cue: { view: 'stairs' },
        },
        {
          text: 'এড়াতে এড়াতে জীবনটাই ছোট হয়ে আসে।',
          ev: ['nhs111w-phobias', 'nhs-phobias'],
          cue: { view: 'wide', ease: 6, physiology: calm, stage: { glow: ['shut'], mood: 0.4 } },
        },
      ],
      interaction: {
        type: 'recognise',
        prompt: 'এমন ভয় আপনার কিসে?',
        note: 'এটা পরীক্ষা নয়। যা স্পর্শ করবেন, কোথাও রাখা হয় না।',
        options: [
          {
            text: 'কুকুর বা অন্য প্রাণী',
            cue: { view: 'face', stage: { ...alone, poses: { hero: 'jolt' }, thoughts: ['কামড়াবে?'] } },
            reply: 'ভয় কমানো যায়। তবে সত্যি কামড়ালে ১৫ মিনিট সাবান-পানিতে ধুয়ে তখনই হাসপাতাল।',
            evidence: ['nhs111w-phobias', 'who-rabies'],
          },
          {
            text: 'উঁচু জায়গা, লিফট, ভিড়',
            cue: { view: 'front', stage: { ...alone, stretch: 0.8, poses: { hero: 'rooted' }, thoughts: [] } },
            reply: 'এগুলো রোজকার পথে পড়ে। তাই এড়াতে এড়াতে অনেক কিছু বাদ পড়ে যায়।',
            evidence: ['nhs-phobias', 'nhs111w-phobias'],
          },
          {
            text: 'সুচ বা রক্ত',
            cue: { view: 'face', stage: { ...alone, poses: { hero: 'lost' }, thoughts: [] } },
            reply: 'এই ভয়ে কেউ কেউ অজ্ঞান হন। আগে জানালে শুয়ে নেওয়া যায়।',
            evidence: ['bii-tension', 'nhs-fainting'],
          },
          {
            text: 'এমন কিছু নেই',
            cue: { view: 'wide', stage: { ...quiet, poses: { hero: 'free', near: 'stayRight', by: 'rail' }, thoughts: [] } },
            reply: 'তবু পাশের কারও থাকতে পারে। জোর না করে জিজ্ঞেস করুন, কী করলে সুবিধা হয়।',
            evidence: ['mind-phobia-friends'],
          },
        ],
      },
    },
    {
      id: 'ph-mock',
      title: 'এত বড় মেয়ে!',
      beat: 'belief',
      lens: 'outside',
      setting: 'urban',
      state: at(
        'front',
        { ...crowd, stretch: 0.4, poses: { hero: 'rooted', near: 'stayRight', by: 'rail', two: 'standing' } },
        { physiology: rising },
      ),
      segments: [
        { text: 'এত বড় মেয়ে, লিফটে ভয়! ভিডিও কর, ভিডিও কর!', ev: [], ...rider, cue: { view: 'laugh', stage: { poses: { two: 'bye' } } } },
        { text: 'হাসিটা কানে লাগে।', ev: [], cue: { view: 'face', ease: 4, stage: { mood: 0.35, poses: { hero: 'lost' } } } },
        { id: 'ph-mock-2b', text: 'ভয়ের সঙ্গে জোটে লজ্জা।', ev: [], cue: moment('heart-race', { stage: { mood: 0.35 } }) },
        {
          text: 'ঠেলে ঢোকাও। একবার ঢুকলেই ভয় ভাঙবে।',
          ev: [],
          ...rider,
          cue: leave('wide', { stretch: 0.6, poses: { hero: 'rooted', two: 'heed' } }, { body: 'alarm' }),
        },
        {
          text: 'না। জোর করলে বা চমকে দিলে ভয় আরও বাড়তে পারে।',
          ev: ['mind-phobia-friends'],
          cue: { view: 'front', ease: 4, physiology: high, stage: { stretch: 1, poses: { hero: 'jolt' } } },
        },
        {
          text: 'ভয়টা বিপদের চেয়ে অনেক বড়। তবু কষ্টটা সত্যি।',
          ev: ['nhs-phobias', 'fife-phobias', 'nhs111w-phobias'],
          cue: {
            view: 'pair',
            ease: 5,
            physiology: rising,
            stage: { away: ['two', 'one'], stretch: 0.4, mood: 0.2, poses: { hero: 'heed' } },
          },
        },
      ],
    },
    {
      id: 'ph-child',
      title: 'তুলির অন্ধকার',
      beat: 'aftermath',
      lens: 'outside',
      setting: 'any',
      state: at('face', { place: 'khata', stretch: 0, glow: [], poses: { hero: 'startle', near: 'toRight', by: 'standing' } }),
      segments: [
        { text: 'তুলির ভয় অন্ধকারে। বড় হওয়ার পথে অনেক ভয় আসে, এটা স্বাভাবিক।', ev: ['fife-phobias'] },
        { text: 'চুপ কর, নইলে ভূতে ধরবে!', ev: [], voice: 'other', who: 'by', cue: { view: 'three' } },
        { text: 'তুলি চুপ করে। ভয়টা চুপ করে না।', ev: [], cue: { view: 'face', ease: 4, stage: { poses: { hero: 'blank' } } } },
        {
          text: 'ভয় লাগছে বুঝি? আমি পাশে বসি।',
          ev: ['fife-phobias'],
          voice: 'companion',
          who: 'near',
          cue: { view: 'pair', stage: { away: ['by'], poses: { hero: 'toLeft', near: 'offerRight' } } },
        },
        { text: 'আজ দরজা পর্যন্ত, কাল সুইচ পর্যন্ত। ছোট ছোট ধাপ।', ev: ['fife-phobias'], cue: { view: 'near', ease: 4 } },
        { text: 'শিশু কেঁদে ভয় জানায়। বড়রা লজ্জায় লুকায়।', ev: [], cue: { view: 'face', ease: 4, stage: { poses: { hero: 'toLeft' } } } },
      ],
    },
    {
      id: 'ph-needle',
      title: 'সুচের আগে একটা কথা',
      beat: 'prepare',
      lens: 'outside',
      setting: 'any',
      state: at('wide', { place: 'chamber', stretch: 0, glow: [], poses: { hero: 'brace', doctor: 'listen' } }, { physiology: rising }),
      segments: [
        { text: 'ফয়সাল সুচ দেখলেই মাথা ঘুরে পড়ে যায়।', ev: ['bii-tension', 'nhs-fainting'], cue: { view: 'face' } },
        {
          text: 'এই ভয়টা একটু আলাদা। এতে রক্তচাপ হঠাৎ নেমে যেতে পারে।',
          ev: ['bii-tension'],
          cue: moment('heart-race', { physiology: { ...calm, heartRate: 46, breathRate: 12 }, stage: { poses: { hero: 'tired' } } }),
        },
        {
          text: 'আগেই বলেছেন, ভালো করেছেন। আপনি শুয়ে নিন।',
          ev: ['nhs-fainting', 'bhf-needles'],
          voice: 'other',
          who: 'doctor',
          cue: leave('doctor', { poses: { hero: 'brace' } }),
        },
        {
          text: 'টিকা বা রক্ত দেওয়ার আগেই জানান। তাহলে পড়ে গিয়ে চোট লাগার ভয় কমে।',
          ev: ['nhs-fainting', 'bhf-needles'],
          cue: { view: 'face', ease: 4, physiology: calm, stage: { poses: { hero: 'listen' } } },
        },
        {
          text: 'শরীর শক্ত করে রক্তচাপ ধরে রাখার একটা কৌশলও আছে। সেটা শিখিয়ে দেন প্রশিক্ষিত কেউ।',
          ev: ['bii-tension'],
          cue: { view: 'pair', ease: 4, stage: { poses: { hero: 'tense' } } },
        },
        {
          text: 'ভয়ে টিকা বা চিকিৎসা বাদ দেবেন না।',
          ev: ['nhs-phobias'],
          cue: { view: 'face', ease: 4, stage: { poses: { hero: 'loosen' } } },
        },
      ],
      note: 'কৌশলটা নিয়ে যে গবেষণা এখানে ধরা হয়েছে, তা মাত্র একজনকে নিয়ে। অজ্ঞান হওয়ার অন্য কারণও থাকে, তাই একবার ডাক্তার দেখান।',
    },
    {
      id: 'ph-beside',
      title: 'আপনি যখন চান',
      beat: 'companion',
      lens: 'outside',
      setting: 'urban',
      state: at('wide', { ...quiet, stretch: 0.6, poses: { hero: 'rooted', near: 'stayRight', by: 'rail' } }, { physiology: rising }),
      segments: [
        { text: 'পাহারাদার সব দেখেছেন। তিনি হাসেননি।', ev: [], cue: { view: 'wide', ease: 4 } },
        { text: 'দরজাটা আমি ধরে রাখছি। আপনি যখন চান, তখন।', ev: ['mind-phobia-friends'], ...guard, cue: { view: 'guard' } },
        {
          text: 'আজ না উঠলেও চলবে। আমি সিঁড়িতেই সঙ্গে যাব।',
          ev: ['mind-phobia-friends'],
          ...nabila,
          cue: { view: 'pair', ease: 5, stage: { stretch: 0.3, poses: { hero: 'heed' } } },
        },
        { text: 'কেউ টানছে না। শ্বাসটা একটু লম্বা হয়।', ev: [], cue: { view: 'face', ease: 8, physiology: calm, stage: { stretch: 0.2 } } },
      ],
      interaction: {
        type: 'say',
        prompt: 'বন্ধু বলল, “আমি লিফটে উঠতে পারি না।” আপনি কী বলবেন?',
        options: [
          {
            text: 'কী করলে তোমার সুবিধা হয়?',
            fits: true,
            cue: { view: 'pair', stage: { ...quiet, stretch: 0.1, poses: { hero: 'heed', near: 'stayRight', by: 'rail' } } },
            reply: 'সে-ই জানে কী লাগবে। জিজ্ঞেস করাটাই সম্মান।',
            evidence: ['mind-phobia-friends'],
          },
          {
            text: 'আরে ধুর, লিফটে আবার ভয় কিসের!',
            fits: false,
            cue: { view: 'face', stage: { ...quiet, stretch: 0.6, mood: 0.3, poses: { hero: 'lost', near: 'stayRight', by: 'rail' } } },
            reply: 'এতে ভয় কমে না। পরের বার সে শুধু লুকাবে।',
            evidence: ['mind-phobia-friends', 'fife-phobias'],
          },
          {
            text: 'চোখ বন্ধ কর, আমি টেনে তুলছি।',
            fits: false,
            cue: { view: 'front', stage: { ...quiet, stretch: 1, mood: 0.2, poses: { hero: 'jolt', near: 'stayRight', by: 'rail' } } },
            reply: 'হঠাৎ জোর করলে ভয় বাড়তে পারে, বিশ্বাসও ভাঙে।',
            evidence: ['mind-phobia-friends'],
          },
          {
            text: 'চাইলে ডাক্তারের কাছে আমিও যাব।',
            fits: true,
            cue: { view: 'near', stage: { ...quiet, stretch: 0.1, poses: { hero: 'heed', near: 'stayRight', by: 'rail' } } },
            reply: 'প্রথম দিনটায় পাশে কেউ থাকলে যাওয়া সহজ হয়।',
            evidence: ['mind-phobia-friends', 'nhs-helping-others'],
          },
        ],
      },
    },
    {
      id: 'ph-ladder',
      title: 'ভয়ের সিঁড়ি',
      beat: 'steps',
      lens: 'inside',
      setting: 'urban',
      state: at(
        'stairs',
        { ...quiet, glow: ['shut', 'stairs'], poses: { hero: 'heed', near: 'stayRight', by: 'rail' } },
        { physiology: calm },
      ),
      segments: [
        { text: 'সেদিন তিথি হেঁটে নয়তলায় উঠেছিল। চাকরিটা হয়েছে।', ev: [] },
        {
          text: 'এখন সে থেরাপিস্টের কাছে যায়। লিফটটাকে ভাগ করে নেয় ছোট ছোট ধাপে।',
          ev: ['nhs-phobias', 'nhs111w-phobias', 'dailystar-lift-2025'],
          cue: { view: 'front', ease: 5, stage: { ...quiet, stretch: 0.8, poses: { hero: 'standing' } } },
        },
        {
          text: 'একটা ধাপে একটু একটু করে সময় বাড়ায়। সহজ লাগলে তারপর পরেরটা।',
          ev: ['nhs111w-phobias', 'dailystar-lift-2025'],
          cue: { view: 'face', ease: 8, physiology: rising },
        },
        {
          text: 'থাকতে থাকতে মস্তিষ্ক নতুন করে শেখে: এখানে বিপদ নেই।',
          ev: ['hauner-2012'],
          cue: moment('second-look', { stage: stay(quiet) }),
        },
        {
          text: 'এক দিনে নয়। এক সপ্তাহ শুধু বোতাম টেপা, সেটাও এগোনো।',
          ev: ['nhs111w-phobias'],
          cue: leave('front', { ...stay(quiet), stretch: 0.8, poses: { hero: 'standing', near: 'stayRight', by: 'rail' } }),
        },
      ],
      note: 'মস্তিষ্কের কথাটা এসেছে মাকড়সাকে ভয় পান, এমন মাত্র ১২ জনের গবেষণা থেকে। ছয় মাস পরও সেখানে ভয়ের সাড়া কম ছিল। লিফটের ভয়ে এমন মাপা হয়নি।',
      interaction: {
        type: 'touch',
        prompt: 'তিথির সঙ্গে ধাপে ধাপে এগোন। পাঁচটা জায়গা স্পর্শ করুন।',
        note: 'ভয় খুব বেশি হলে একা নয়, প্রশিক্ষিত কারও সঙ্গে করুন।',
        done: 'লিফটটা আগের মাপেই ছিল। এখন তিথির চোখেও।',
        cue: { view: 'front', stage: { ...quiet, away: ['near', 'two', 'one'], poses: { hero: 'standing', by: 'rail' } } },
        from: { stretch: 1 },
        spots: [
          {
            mark: 'car',
            name: 'দূর থেকে দেখা',
            reply: 'শুধু তাকিয়ে থাকা। বুক কাঁপে, তারপর নামে।',
            evidence: ['nhs111w-phobias', 'dailystar-lift-2025'],
            cue: { view: 'front' },
          },
          {
            mark: 'button',
            name: 'বোতাম টেপা',
            reply: 'দরজা খোলে। ওঠা লাগবে না, আজ এটুকুই।',
            evidence: ['nhs111w-phobias'],
            cue: { view: 'front' },
          },
          {
            mark: 'sill',
            name: 'খোলা দরজায় দাঁড়ানো',
            reply: 'পাহারাদার দরজা ধরে আছেন। যেকোনো সময় ফেরা যায়।',
            evidence: ['nhs111w-phobias', 'mind-phobia-friends'],
            cue: { view: 'front' },
          },
          {
            mark: 'f-1',
            name: 'এক তলা',
            reply: 'এক তলা উঠে নেমে আসা। পরদিন আবার।',
            evidence: ['dailystar-lift-2025', 'nhs111w-phobias'],
            cue: { view: 'front', stage: { glow: ['f-1'] } },
          },
          {
            mark: 'f-9',
            name: 'নয়তলা',
            reply: 'অনেক ছোট ধাপের পরে, একটা বড় ধাপ।',
            evidence: ['dailystar-lift-2025', 'nhs111w-phobias'],
            cue: { view: 'front', stage: { glow: ['f-9'] } },
          },
        ],
      },
    },
    {
      id: 'ph-close',
      title: 'নয়তলার জানালা',
      beat: 'hope',
      lens: 'inside',
      setting: 'urban',
      state: at('wide', { ...ride, glow: ['f-9'], stretch: 0.4, poses: { hero: 'rooted' } }, { physiology: rising }),
      segments: [
        { text: 'দরজা বন্ধ হয়। বুক ধড়ফড় করে। তিথি থাকে।', ev: [], cue: { ease: 5 } },
        { text: 'তিন। চার। পাঁচ।', ev: [], ...inner, cue: { view: 'row', ease: 5 } },
        {
          text: 'ভয়টা ওঠে। তারপর একটু একটু করে নামে।',
          ev: ['nhs111w-phobias'],
          cue: { view: 'face', ease: 10, physiology: calm, stage: { stretch: 0, poses: { hero: 'standing' } } },
        },
        { text: 'দরজা খোলে। নিচে পুরো শহর।', ev: [], cue: { view: 'window', ease: 5, stage: { glow: ['open'], poses: { hero: 'free' } } } },
        { text: 'ভয়টা সঙ্গে ছিল। তবু আমি উঠেছি।', ev: [], ...inner, cue: { view: 'face', ease: 5 } },
        {
          text: 'ভয়ে পড়া, কাজ বা চিকিৎসা আটকে গেলে ডাক্তার বা থেরাপিস্ট দেখান।',
          ev: ['nhs-phobias', 'nhs111w-phobias'],
          cue: { view: 'window', ease: 5 },
        },
        { text: 'এই ভয়ের ভালো চিকিৎসা আছে।', ev: ['nhs111w-phobias', 'nhs-phobias'], cue: { view: 'out', ease: 7 } },
      ],
    },
  ],
  casting: {
    lift: { hero: 'tithi', near: 'nabila', by: 'pahara' },
    cabin: { hero: 'tithi', near: 'nabila' },
    chamber: { hero: 'imran', near: null },
  },
  keyTerms: [
    {
      term: 'ফোবিয়া',
      en: 'Phobia',
      meaning: 'একটা জিনিস, জায়গা বা অবস্থার তীব্র ভয়। আসল বিপদের চেয়ে অনেক বড়, আর জীবনে বাধা দেয়।',
      evidence: ['nhs-phobias', 'nhs111w-phobias'],
    },
    {
      term: 'ভয়ের সিঁড়ি',
      en: 'Graded exposure',
      meaning: 'ভয়ের জিনিসটার কাছে ছোট ছোট ধাপে যাওয়া। সময় বাড়ে একটু একটু করে।',
      evidence: ['nhs111w-phobias', 'dailystar-lift-2025'],
    },
  ],
  checks: [
    {
      id: 'q1',
      question: 'ভয়ের জিনিসটা বারবার এড়িয়ে গেলে কী হয়?',
      options: ['ভয় নিজে নিজে চলে যায়', 'তখন স্বস্তি লাগে, পরে ভয় বড় হয়', 'কিছুই বদলায় না'],
      answer: 1,
      explain: 'মস্তিষ্ক শেখে, পালিয়েই বেঁচেছি। তাই পরের বার ভয়টা আরও বড় হয়।',
      scene: 'ph-avoid',
      evidence: ['nhs111w-phobias'],
    },
    {
      id: 'q2',
      question: 'বন্ধু লিফটে উঠতে ভয় পাচ্ছে। কোনটা ভালো?',
      options: ['ঠেলে ঢোকানো', 'হেসে উড়িয়ে দেওয়া', 'তার গতিতে পাশে থাকা'],
      answer: 2,
      explain: 'জোর করলে বা চমকে দিলে ভয় বাড়তে পারে।',
      scene: 'ph-beside',
      evidence: ['mind-phobia-friends'],
    },
  ],
  today: 3,
  summary: [
    { text: 'ভয়টা বিপদের চেয়ে বড়, কষ্টটা তবু সত্যি।', still: 'ph-mock-5' },
    { text: 'এড়ালে তখন স্বস্তি, পরে ভয় বাড়ে।', still: 'ph-avoid-3' },
    { text: 'জোর নয়। তার গতিতে, তার পাশে।', still: 'ph-beside-2' },
    { text: 'ছোট ছোট ধাপে এগোনো যায়।', still: 'ph-close-4' },
  ],
  safetyNotes: [
    'চরিত্র ও সংলাপ সাজানো, কোনো আসল মানুষের উদ্ধৃতি নয়।',
    'সুচ, রক্ত বা প্রাণী ছবিতে দেখানো হয় না, যাতে যাঁর এই ভয় আছে তিনিও দেখতে পারেন।',
    'রক্তচাপ ধরে রাখার কৌশলটা আছে, শুধু এটুকু বলা হয়েছে; কীভাবে করতে হয় শেখানো হয়নি।',
    'কুকুরের কামড় আর বুকের চাপকে ভয় বলে উড়িয়ে দেওয়া হয়নি।',
    'বিশেষজ্ঞ আগে দেখবেন: ভয়ের সিঁড়ি একা কতদূর নিরাপদ, আর সুচের ভয়ের দৃশ্যটা ঠিক আছে কি না।',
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
    { version: '0.1.0', date: '2026-12-23', note: 'তিথি ও লিফটের গল্প, নতুন দুটি জায়গাসহ (লিফটের সামনে, লিফটের ভেতরে)। চালিয়ে দেখা হয়নি।' },
    { version: '0.2.0', date: '2026-12-23', note: 'ঘর থেকে বের হওয়ার ভয়ের কথা যোগ। চালিয়ে দেখা হয়নি, বিশেষজ্ঞ দেখেননি।' },
    {
      version: '0.3.0',
      date: '2026-12-24',
      note: 'লিফট, এড়িয়ে চলা আর সুইয়ের দৃশ্যে শরীরের ভেতরটা দেখা যায়, তারপর আবার মুখে ফেরা। ছবি রোগীদের কথা ও মাপা গবেষণার সঙ্গে মেলানো। কোনো বিশেষজ্ঞ দেখেননি।',
    },
  ],
};
