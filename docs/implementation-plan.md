# বাস্তবায়ন পরিকল্পনা: Antigravity-র জন্য

**লেখা:** ২৪ ডিসেম্বর ২০২৬, ক্লাউড এজেন্ট। **ভিত্তি:** `feature/work` commit `2f33c18` আর [অডিট প্রতিবেদন](review/cloud-audit-report.md)।
**এটা পরিকল্পনা।** এই ফাইল লেখার সময় অ্যাপের কোনো code, গল্প বা ছবি বদলানো হয়নি।

প্রতিটা কথার পাশে দরকার হলে চিহ্ন আছে:

- **[মাপা]** এই repo-তে চালিয়ে মাপা।
- **[পরীক্ষিত]** repo-র বাইরে আলাদা করে বানিয়ে চালানো, অ্যাপে বসানো হয়নি।
- **[আনুমানিক]** হিসাব করা, মাপা নয়।
- **[আমাদের যোগ]** মালিক সরাসরি বলেননি; তাঁর নিয়ম ৫১ ও ৫২ ধরে যোগ করা।

---

> **আরও ভালো পথ পেলে সেটাই নিন (মালিকের কথা, ২৫ ডিসেম্বর ২০২৬)।** এই পরিকল্পনা শুরু, সীমা নয়। এজেন্ট জিজ্ঞেস না করেই আরও উন্নত প্রযুক্তি বা পরিকল্পনা নিতে পারে, যেকোনো জায়গায় ফাঁক ঠিক করতে ও উন্নত করতে পারে, যতক্ষণ মূল উদ্দেশ্য (১ নম্বর) ঠিক থাকে।
>
> - কেন ভালো, এক-দুই লাইনে বলুন; আগে-পরে ছবি, সংখ্যা বা পরীক্ষায় দেখান। ভালো না হলে পুরনোটাই থাকবে।
> - নতুন পথ এই ফাইলে আর [work-log.md](work-log.md)-এ লিখুন, যাতে পরের chat সেটাই ধরে। এক chat-এ না ধরলে "অগ্রগতি" ছকে ঠিক জায়গায় নতুন সারি দিন।
> - চেহারা ও আচরণ [docs/prototype](prototype/README.md)-এর ভেতরে থেকে উন্নত করুন। navigation বা পুরো চেহারা বদলালে মালিককে আগে-পরের ছবি দেখান।
> - বদলায় না: AGENTS.md-এর Never, শূন্য খরচ, আর যা মালিকের হাতে (টাকা, account, শর্ত, release key, প্রকাশ, নতুন কণ্ঠ)।

> **২৫ ডিসেম্বর ২০২৬ থেকে কাজের ক্রম [plan.md](plan.md)-এ। এই ফাইল শুধু বিস্তারিত আর code-এর নমুনার জন্য।**

## ০. Antigravity, এভাবে শুরু করুন

> **Claude Code হলে:** শুধু `/next-step` লিখুন। নিয়মটা [next-step](../.agents/skills/next-step/SKILL.md) skill-এ।

মালিক প্রতিবার শুধু এটুকু লিখবেন:

```text
docs/implementation-plan.md পড়ুন। "অগ্রগতি" ছকে প্রথম যে ধাপে ☐ আছে, শুধু সেটা করুন।
শেষে ধাপের "পাস হবে যখন" অংশের প্রতিটা লাইন নিজে চালিয়ে দেখান, ছকে টিক দিন, feature/work-এ push করুন, তারপর থামুন।
```

তারপর এজেন্ট এই ক্রমে চলবে:

1. `git switch feature/work && git pull`, তারপর `npm ci` আর `npm run doctor`।
2. পড়ুন [AGENTS.md](../AGENTS.md) (বিশেষ করে **Never**), [now.md](now.md), তারপর এই ফাইলের নিজের ধাপ। বাকি পাতা শুধু ধাপে নাম থাকলে।
3. [now.md](now.md)-এর "Who is doing what" ছকে নিজের সারি লিখুন।
4. **এক কথোপকথনে এক ধাপ, এক ছোট কাজে এক commit।** `main`-এ যাবে শুধু সব পরীক্ষা সবুজ হলে, আগের নিয়মে।
5. কোনো ধাপে "মালিকের হ্যাঁ" লেখা থাকলে সেখানে থামুন, [needs.md](needs.md)-এর ছাঁচে এক বারে সব চান।
6. যা চালাননি, তা "হয়েছে" লিখবেন না। না পারলে কোথায় আটকাল, তা [work-log.md](work-log.md)-এ লিখুন।

**কোনটা আগে মানবেন:** AGENTS.md-এর Never ও সুরক্ষার নিয়ম → মালিকের সবচেয়ে নতুন কথা → এই পরিকল্পনা → [pc-agent-work-list.md](pc-agent-work-list.md) → পুরনো বাকি পাতা। কাজের **ক্রম** নিয়ে মতভেদ হলে এই ফাইলের ক্রম চলবে। "কীভাবে" নিয়ে পুরনো পাতার বিস্তারিত নিয়ম এখনো কাজে লাগবে।

### অগ্রগতি

| ধাপ | কাজ | আকার | আগে লাগবে | পুরনো তালিকার কাজ | টিক |
|---|---|---|---|---|---|
| ০ | ফোনে শুরুর মাপ | ছোট | কিছু না | ২, ৮ | ◐ ২০২৬-১২-২৫ (ইমুলেটর) |
| ১ | নিরাপত্তা আর ফোনের গতি | মাঝারি | ০ | ৮ | ◐ ২০২৬-১২-২৫ (ইমুলেটর) |
| ২ | কণ্ঠ ও শব্দ স্পষ্ট করা | ছোট | কিছু না | ৯খ | ◐ ২০২৬-১২-২৫ (ইমুলেটর) |
| ৩ | UI/UX: পাতা ধরে ধরে | বড় | ১ | ৯ | ◐ ২০২৬-১২-২৫ (ইমুলেটর) |
| ৪ | পুরো শরীর, স্তরে স্তরে | বড় | ১ | ৫ | plan.md-এ |
| ৫ | সব গল্পে এক কাঠামো | মাঝারি | ৪ | ৬ | plan.md-এ |
| ৬ | মানুষ 3D, পরিবেশ আগে আঁকা: রাকিবের গল্পে পরীক্ষা | বড় | ১ | নতুন | plan.md-এ |
| ৭ | মানুষকে বাস্তব করা: চোখ, মুখ, চুল, কাপড় | বড় | ৬ | ৩, ৪, ৭ | plan.md-এ |
| ৮ | ৬২ গল্পে ছড়ানো | খুব বড় | ৫, ৬, ৭ | ৬, ১০ | plan.md-এ |
| ৯ | আসল মানুষ ও বিশেষজ্ঞের যাচাই | মালিকের হাতে | ৮ | ১১ | plan.md-এ |
| → | এখন থেকে docs/plan.md ধরে, সাত ভাগে | | | | ☐ |

**ধাপ ৩ থেকে যা পরে যাবে:** গল্পের আট ধাপের দাগ ধাপ ৫-এর পরে; (`e2e phobia` ঠিক হয়েছে ২৫ ডিসেম্বর।) তিনজন মানুষের পরীক্ষা মালিকের, not-tested-এ জমা।

**ফোন কাছে নেই, কাজ চলবে ইমুলেটরে (মালিকের কথা, ২৫ ডিসেম্বর ২০২৬)।**

- ☐ বাকি, ☑ সব শেষ, **◐ শুধু আসল ফোনের লাইনগুলো বাকি, আর সব চালিয়ে পাস।** ◐ ধাপ পরের ধাপের জন্য শেষ ধরা হবে, তাই তার জন্য থামবেন না।
- ফোনের জায়গায় PC-তে থাকা Android ইমুলেটর ব্যবহার করুন ([test-on-phone](../.agents/skills/test-on-phone/SKILL.md))। সেখানে debug APK বানানো ও বসানোর অনুমতি মালিক দিয়েছেন।
- ইমুলেটরের সংখ্যার পাশে "ইমুলেটর" লিখবেন। তা শুধু আগে-পরে তুলনার জন্য, ফোনে ৩০ fps-এর প্রমাণ নয়।
- আসল ফোনের লাইনগুলো এক জায়গায় জমা: [not-tested.md, "ফোন হাতে এলে"](not-tested.md#ফোন-হাতে-এলে)। সেগুলো পাস হলে তবেই ◐ থেকে ☑।

### কিছু বাদ না দিয়ে শেষ করার নিয়ম

1. ক্রম এই ছক: প্রথম ☐ থেকে, এক ধাপ (বড় হলে এক অংশ) এক chat-এ, তারপর `/clear`।
2. ধাপের প্রতিটা "পাস হবে যখন" লাইন হয় চালিয়ে পাস, নয় [not-tested.md](not-tested.md)-এ লেখা। তৃতীয় কিছু নেই।
3. মাঝপথে থামলে ছকের নিচে "চলছে" লাইন, আর [work-log.md](work-log.md)-এ কী বাকি।
4. পথে নতুন ফাঁক পেলে ছোট হলে তখনই ঠিক, বড় হলে ছকে নতুন ☐ সারি।
5. ফোন, কান, চোখ, টাকা, account, release, বিশেষজ্ঞ: মালিকের। জমিয়ে রাখা, কাজ না থামানো।
6. final build একবার, সব ধাপের পরে, মালিকের অনুমতি নিয়ে।

ধাপ ২ যেকোনো সময় আলাদা করে করা যায়। ধাপ ৪ আর ৬ আলাদা ফাইলে, তবু একসঙ্গে নয়: দুটোই `AnatomyEngine.ts` ছোঁয়।

---

## ১. লক্ষ্য

মালিকের কথা থেকে, এক বাক্যে: **মানুষ, তার মস্তিষ্ক, হাত-পা, প্রতিটা অঙ্গ আর হরমোনের পথ জীবন্ত 3D-তে, স্তরে স্তরে; বাকি পরিবেশ ভিডিও বা আঁকা ছবি হলেও চলবে; আর প্রতিটা গল্পে পরিষ্কার বোঝা যাবে সে কী করছে, কী চায়, কী ভাবছে, মস্তিষ্ক কী করছে, শরীরে তার ফল কী।**

তিনি যে সমস্যাগুলো বলেছেন, আর কোন ধাপে মিটবে:

| মালিকের কথা | ধাপ |
|---|---|
| মোবাইলে স্লো | ১, ৬ |
| 3D উন্নত মানের নয় | ৬, ৭ |
| সাইকোলজিক্যালভাবে গুছানো নয় | ৩, ৫ |
| সাউন্ড স্পষ্ট নয়, রোবোটিক | ২ |
| শুধু মানুষ 3D, বাকিটা ভিডিও | ৬, ৮ |
| পুরো শরীর, প্রতিটা অঙ্গ, হরমোন, বিভিন্ন লেয়ারে | ৪ |
| প্রত্যেক গল্পে চাওয়া, চিন্তা, মস্তিষ্ক, শরীর | ৫ |

## ২. জানা তথ্য

| বিষয় | এখন | |
|---|---|---|
| গল্প | ৬২টাই চলে; শেষ করা ১টা; রেকর্ড করা কণ্ঠ ১টায়; বিশেষজ্ঞ দেখেছেন ০টা | [মাপা] |
| পরীক্ষা | unit ১,১৯১টা পাস; ব্রাউজারের ১৮টা চালিয়ে ১৬টা পাস, ২টা ফেল; ৫০-এর বেশি চালানো হয়নি | [মাপা] |
| এক দৃশ্যের ভার | মাঝামাঝি ২.৭৫ লাখ ত্রিভুজ; বাসে ৯.১৯ লাখ, কারখানায় ৮.৪৪ লাখ (`high`) | [মাপা] |
| ফোনের মান | `pickTier` বেশির ভাগ নতুন ফোনকেই `high` দেয়, মাপে না | [মাপা] |
| শরীরের ভেতরে গল্পের সময় | ৩০৩ মিনিটের ৩৪ মিনিট, মানে ১১% | [মাপা] |
| সংকেতের পথ | ৩০টা আছে, গল্পে ব্যবহার হয় ১৫টা | [মাপা] |
| পরিবেশ | ১০১টা জায়গা, ৯৩৫টা আলাদা দৃশ্যকোণ, ৩,৫৬০ লাইন | [মাপা] |
| সবচেয়ে বেশি ব্যবহার | ডাক্তারের ঘর `chamber`: ৬২-র ৫৮টা গল্পে, মাত্র ৬টা কোণ | [মাপা] |
| APK | ১৬৬ MB, এর ১২২ MB বিকল্প স্থির ছবি | [মাপা] |

## ৩. সীমা

1. **শূন্য খরচ।** trial, credit, paid API কিছুই নয়।
2. নিজে নিজে বসানো যাবে না: PC-তে program, extension, MCP server, ফোনের setting। account খোলা আর শর্তে "Agree" করা মালিকের কাজ।
3. নতুন npm package নয়, যদি ২০ লাইনে কাজ হয় ([quality-bar.md](quality-bar.md))।
4. বানানো ফাইল হাতে বদলাবেন না: `src/content/lessons/*.json`, `docs/topics/T*.md`, `docs/voice/*`, `docs/evidence-register.md`, `tools/voice/speakers.json`।
5. চিকিৎসার প্রতিটা নতুন কথার উৎস সেদিন খুলে পড়তে হবে, তারপর `evidence` id। সুস্থ হওয়ার প্রতিশ্রুতি নয়।
6. অ্যাপ ইন্টারনেট ছাড়াই চলবে। কোনো ছবি, ভিডিও, font বা script বাইরের server থেকে আসবে না।
7. repo সবাই দেখতে পারে। কারও নাম, ফোন, email, key বা সম্মতির কাগজ এতে যাবে না।

## ৪. Information required

| কী | কেন | কে দেবে |
|---|---|---|
| PC-র GPU ও RAM | Blender-এ EEVEE না Cycles, কত সময় লাগবে | এজেন্ট `npm run doctor` আর `wmic`/`Get-CimInstance` দিয়ে দেখবে |
| ফোনে আসল fps ও গরম হওয়া | ধাপ ১ ও ৬-এর পাস-ফেল এর ওপর | ধাপ ০ |
| Libra কণ্ঠ কার, তিনি রাজি কি না | নতুন কণ্ঠ বানানো এর ওপর আটকে | মালিক |
| কোন বিশেষজ্ঞ গল্প দেখবেন | ধাপ ৯ | মালিক |
| repo-র code licence | ফাইল আছে, শর্ত ঠিক হয়নি | মালিক |

---

## ৫. মূল সিদ্ধান্ত: তিন রকম ছবি

| ধরন | কোথায় | কী জীবন্ত 3D | কী আগে আঁকা |
|---|---|---|---|
| **প্লেট** (সাধারণ নিয়ম) | গল্পের বাইরের দৃশ্য | মানুষ, তার হাতের জিনিস, নড়া পর্দা বা পাখার মতো দু-একটা ছোট জিনিস | ঘর বা রাস্তার রঙিন ছবি আর গভীরতার ছবি |
| **লুপ** | বৃষ্টি, নদী, রাস্তা, ভিড় | মানুষ | ৪ থেকে ৮ সেকেন্ডের নীরব ভিডিও, জোড়া বোঝা যায় না |
| **ভেতর** | মস্তিষ্ক, অঙ্গ, হরমোন | সবটাই | কিছু না |

কেন পুরোটা ভিডিও নয়: মুখের ভাব, ঠোঁট, "ভেতরে দেখুন", ছোঁয়া, বয়স বদল সব হারাবে, আর ৬২ গল্পের পুরো ভিডিও আনুমানিক ০.৭ থেকে ১.৪ GB।

**প্রমাণ, আসল অ্যাপের `lite` মানে, রাকিব ও মিতুর গল্পে [পরীক্ষিত]:**

| দৃশ্য | পুরো 3D | প্লেট + জীবন্ত মানুষ | draw call |
|---|---|---|---|
| মেস, পুরো শরীর (`in-onset-1`) | ৬১,৩১০ ত্রিভুজ | ৮,২৭৩ | ২৩ → ৮ |
| বাস, মুখ (`in-avoid-2`) | ২,৪৬,২০৬ | ৪৫,৭৪০ | ৩৬ → ৮ |
| বাস, প্রধান মানুষ নেই (`in-avoid-3`) | ১,৫৯,২৭৩ | ২ | ৩০ → ১ |

পাশাপাশি রাখলে ছবি প্রায় একই। একটাই চোখে পড়া তফাত: পায়ের নিচে আর বিছানায় মানুষের ছায়া থাকে না; ধাপ ৬-এ তার সমাধান আছে। এটা computer-এর software renderer-এ দেখা; **ফোনের fps মাপা হয়নি**, তাই ধাপ ৬ আগে এক গল্পে।

---

## ৬. ধাপ ০: ফোনে শুরুর মাপ

> ফোন কাছে নেই: এখন ইমুলেটরে মাপুন, নিয়ম [অগ্রগতি](#অগ্রগতি) ছকের নিচে। ৪ নম্বর (ব্যাটারি, গরম) ফোনের জন্য থাকবে।

**কেন:** এখন পর্যন্ত কোনো ফোনের fps লেখা নেই। মাপ ছাড়া "দ্রুত হয়েছে" বলা যাবে না।

1. `.agents/skills/test-on-phone` মেনে debug APK ফোনে চালান (`cd android; .\gradlew.bat assembleDebug`)। ইমুলেটরে বানানো ও বসানোর হ্যাঁ মালিক দিয়েছেন (২৫ ডিসেম্বর); তাঁর নিজের ফোনে বসানোর আগে জিজ্ঞেস করুন।
2. `chrome://inspect` দিয়ে WebView খুলে Console-এ লিখুন `__engine.stats()`; `fps`, `triangles`, `calls`, `pixelRatio` দেখায়।
3. ছয়টা দৃশ্য, প্রতিটা ৬০ সেকেন্ড, দুই মানে (`lite`, `high`): `panic-inside`-এর `in-onset-1`, `in-avoid-3`; `anger`-এর `an-line-1` (কারখানা); `first-visit`-এর একটা `chamber` লাইন; `#/body`; `#/body/pounding`।
4. ১৫ মিনিট টানা গল্প চালিয়ে ব্যাটারি কত কমল, ফোন গরম হলো কি না লিখুন।
5. ফল [scene-measure.md](scene-measure.md)-এ: ফোনের ধরন (RAM, চিপ), মান, fps, প্রথম ছবি আসতে কত সেকেন্ড।

**পাস হবে যখন:** ১২টা সংখ্যা লেখা আছে, একটাও আন্দাজ নয়।

---

## ৭. ধাপ ১: নিরাপত্তা আর ফোনের গতি

> ফোন কাছে নেই: আগে-পরে ইমুলেটরে মাপুন, নিয়ম [অগ্রগতি](#অগ্রগতি) ছকের নিচে। ৩০ fps-এর লাইন ফোনের জন্য থাকবে।

### ১.১ দৃশ্যের নিরাপত্তা, সবার আগে

- `src/stage/places/baranda.ts`: ২৭ লাইনে `FAN: P3 = [0.3, 2.12, 0.42]`, আঁকা ৫১০ থেকে ৫৩৩, কোণ ৭৮৩, ছোঁয়ার দাগ ৭৯৯, ঘোরা ৮১৬। এই সিলিং ফ্যান সরিয়ে `src/stage/places/ghor.ts`-এর টেবিল ফ্যান (১৯৩ থেকে ২০৭, ৪৫৩ থেকে ৪৮৮ লাইনের `fanHead`) বসান, পাশের টেবিলে। `fan` নামটা একই রাখুন, নইলে `glow` ও `touch` ভাঙবে। এই জায়গা `children-away` আর `men` দুই গল্পে।
- `src/stage/places/ghupchi.ts` ৩৯২ থেকে ৪০৩ লাইন: `low-mood`-এর ঘরে তারে ঝোলা বাল্ব। দেয়ালের বাতি বা টেবিল ল্যাম্প করুন।
- যে জায়গায় মন খারাপের দৃশ্য হয়, সব ঘর AGENTS.md-এর Never তালিকা ধরে লম্বা ফোনের ফ্রেমে দেখুন। অন্য সিলিং ফ্যান: `klas.ts:266`, `shreni.ts:414`।
- `npm run stills -- <line id>` দিয়ে বদলানো লাইনগুলোর ছবি আবার আঁকুন।

### ১.২ ফোন হালকা মানে শুরু করবে

`src/ui/settings.ts`-এর `pickTier` (১৩৭ লাইন):

```ts
export function pickTier(s: Settings): 'high' | 'lite' {
  if (s.quality === 'high' || s.quality === 'lite') return s.quality; // the person's own choice always wins
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return 'lite';
  // A phone starts light and earns more: see src/engine/governor.ts.
  if (matchMedia('(pointer: coarse)').matches) return savedSpeed().at >= STEPS.length - 1 ? 'high' : 'lite';
  return (nav.deviceMemory ?? 4) >= 4 && navigator.hardwareConcurrency >= 6 ? 'high' : 'lite';
}
```

`savedSpeed()` পড়ে `localStorage['mind3d.speed.v1']` (`{at, ceiling}`), ভাঙা বা না থাকলে `{at: 1, ceiling: 4}`। "চিহ্ন মুছুন" (clear traces) এটাও মুছবে।

### ১.৩ ফোন নিজে নিজের মান খুঁজে নেবে

নতুন ফাইল `src/engine/governor.ts` **[পরীক্ষিত: পাঁচ রকম কাল্পনিক ফোনে, বারবার ওঠানামা করে না]**:

```ts
/** Finds the best picture this phone can keep up with, and remembers it. Pure: no DOM, no three.js. */
export interface Step { ratio: number; shadowEvery: number; lens: boolean }
/** From lightest to richest. `shadowEvery` 0: shadows are drawn once a shot and then left standing. */
export const STEPS: readonly Step[] = [
  { ratio: 0.8, shadowEvery: 0, lens: false },
  { ratio: 1, shadowEvery: 0, lens: false },
  { ratio: 1, shadowEvery: 4, lens: false },
  { ratio: 1.25, shadowEvery: 2, lens: false },
  { ratio: 1.5, shadowEvery: 2, lens: true },
];
const SKIP = 30, WINDOW = 45, SLOW = 36, FAST = 20;

export class Governor {
  private times: number[] = [];
  private skip = SKIP;
  private slow = 0;
  private good = 0;
  at: number;
  private ceiling: number;
  constructor(at = 1, ceiling = STEPS.length - 1) {
    this.ceiling = ceiling;
    this.at = Math.min(Math.max(0, at), ceiling);
  }
  /** Call after a new shot, a loaded file or a return to the app: those pauses say nothing about the phone. */
  settle() { this.times = []; this.skip = SKIP; }
  /** One frame's time in ms. True when the step has changed and should be applied and saved. */
  frame(ms: number): boolean {
    if (this.skip > 0) { this.skip--; return false; }
    this.times.push(ms);
    if (this.times.length < WINDOW) return false;
    const p75 = this.times.sort((a, b) => a - b)[Math.floor(WINDOW * 0.75)]!;
    this.times = [];
    this.slow = p75 > SLOW ? this.slow + 1 : 0;
    this.good = p75 <= FAST ? this.good + 1 : 0;
    if (this.slow >= 2 && this.at > 0) {
      this.ceiling = this.at - 1; // this step was tried and failed; do not try it again today
      return this.go(-1);
    }
    if (this.good >= 4 && this.at < this.ceiling) return this.go(1);
    return false;
  }
  private go(by: number) { this.at += by; this.slow = this.good = 0; this.settle(); return true; }
  save() { return { at: this.at, ceiling: this.ceiling }; }
}
```

`src/engine/AnatomyEngine.ts`-এ বসানো:

1. `measure()` (৭৪৩ লাইন) সরিয়ে প্রতি আঁকা frame-এ `if (this.governor.frame(ms)) this.applyStep()`। `ms` হলো পরপর দুই আঁকা frame-এর ফাঁক। আগের frame-এ আঁকা না হয়ে থাকলে মাপবেন না।
2. `applyStep()`: `pixelRatio = Math.min(devicePixelRatio, step.ratio)`, `resize()`, `localStorage`-এ `save()`।
3. ছায়া: `draw()`-এ (৭১৪ লাইন) `this.odd`-এর জায়গায় frame গুনুন। `shadow.needsUpdate = still || (step.shadowEvery > 0 && n % step.shadowEvery === 0) || newShot`। `shadowMap.enabled` চলার সময় বদলাবেন না: তাতে সব shader আবার compile হয়, ফোন আটকায়।
4. নতুন দৃশ্য, ফাইল নামা, আর app-এ ফেরার পরে `governor.settle()`।
5. `lite` থেকে `high` মডেল বদলাবে শুধু **পরের গল্প খোলার সময়**, মাঝখানে কখনো নয়।
6. `tests/unit/governor.test.ts`: দ্রুত ফোন ওপরে ওঠে, ধীর ফোন নামে, সীমার কাছে দুলতে থাকে না।

### ১.৪ না দেখা জিনিস আঁকবেন না

- ফ্রেমের বাইরের মানুষ: `Stage.ts`-এ `figure.root`-এর চারপাশের box ক্যামেরার ফ্রেমে না থাকলে `visible = false`, পোজ হিসাবও বন্ধ। ঘরে তিনজন মানুষই প্রায় ৭৮ হাজার ত্রিভুজ [মাপা]।
- দূরের মানুষ `src/stage/lod.ts` দিয়ে হালকা; মুখের কোণে শুধু যার মুখ, তার পুরো মান।
- `renderer.compileAsync` দিয়ে পরের দৃশ্যের shader আগে তৈরি, যাতে দৃশ্য বদলে আটকে না যায়।
- একই চেয়ার, জানালা, ইট একাধিক থাকলে `InstancedMesh`।

**পাস হবে যখন:** ধাপ ০-এর একই ফোনে একই ছয় দৃশ্যে অন্তত ৩০ fps (বা কোন দৃশ্য পারেনি আর কেন); দৃশ্য খোলার পরে ২০০ ms-এর বেশি আটকানো নেই; `npm run check` সবুজ; `npm run e2e -- children-away`, `men`, `low-mood`, `panic-inside` পাস।

---

## ৮. ধাপ ২: কণ্ঠ ও শব্দ

### ২.১ ফোনের সবচেয়ে ভালো বাংলা কণ্ঠ বেছে নেওয়া

এখন `Voice.java`-র `choose()` (৩৯ লাইন) শুধু ভাষা ঠিক করে, কোন কণ্ঠ তা দেখে না। `setLanguage` সফল হওয়ার পরে যোগ করুন (`import android.speech.tts.Voice` এই class-এর নামের সঙ্গে মিলে যায়, তাই পুরো নাম):

```java
  /** The best voice already on the phone: installed, works offline, from Bangladesh if there is one, then by quality. */
  private void best() {
    android.speech.tts.Voice pick = null;
    int top = Integer.MIN_VALUE;
    java.util.Set<android.speech.tts.Voice> all;
    try { all = tts.getVoices(); } catch (RuntimeException e) { return; } // some engines throw here
    if (all == null) return;
    for (android.speech.tts.Voice v : all) {
      if (v == null || !v.getLocale().getLanguage().matches("bn|ben")) continue;
      if (v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
      int score = v.getQuality() + (v.getLocale().getCountry().matches("BD|BGD") ? 1000 : 0) - (v.isNetworkConnectionRequired() ? 5000 : 0);
      if (score > top) { top = score; pick = v; }
    }
    if (pick != null) tts.setVoice(pick);
  }
```

এই Java অংশ compile বা ফোনে চালানো হয়নি। কোনো কোনো engine ভাষা লেখে `ben`/`BGD`, তাই দুটোই ধরা আছে; ফোনে কী আসে log করে মিলিয়ে নিন।

### ২.২ কম রোবোটিক শোনানো

- মালিকের পছন্দের শান্ত গতি (মিনিটে প্রায় ৭০ শব্দ) বদলাবেন না। যন্ত্রের কণ্ঠ খুব ধীর করলে ভেঙে শোনায়; তাই `src/narration/pace.ts`-এ **যন্ত্রের কণ্ঠের জন্য** সর্বনিম্ন গতি ০.৫৮ থেকে ০.৮-এর দিকে তুলে বাকি ধীরতা দিন **বাক্যের মাঝের নীরবতায়**। তিনটা নমুনা কানে শুনে মালিক বাছবেন।
- এক লাইনে এক ভাব, ৮ থেকে ১২ শব্দ। লম্বা লাইন ভাঙবেন `tools/content/*.source.mjs`-এ।
- কথার সময় পেছনের আওয়াজ কমবে (ducking), হৃৎস্পন্দনের শব্দ কথার ওপর উঠবে না।
- উচ্চারণ ভুল হলে `tools/voice/say_as.json`-এ।

### ২.৩ রেকর্ড করা কণ্ঠ

**নতুন Libra লাইন বানিয়ে অ্যাপে দেবেন না**, যতক্ষণ না ঠিক হয় কণ্ঠ কার আর তিনি রাজি কি না। [assets-and-licences.md](assets-and-licences.md)-এ একই পাতায় একবার লেখা "BLOCKED", একবার "মালিকের অনুমতি আছে"; মালিকের অনুমতি আর **বক্তার** অনুমতি এক জিনিস নয়। পরিষ্কার শূন্য খরচের পথ: একজন নারী ও একজন পুরুষ স্বেচ্ছাসেবক, লিখিত সম্মতি (কাগজ repo-তে নয়), ফোনের recorder, শান্ত ঘর। আগে শুধু রাকিবের গল্প আর শান্ত হওয়ার পাতা।

**পাস হবে যখন:** ফোনে কোন কণ্ঠ বাছা হলো তা log-এ দেখা যায়; `npm test -- pace voices` সবুজ; মালিক কানে শুনে তিনটার একটা বেছেছেন।

---

## ৯. ধাপ ৩: UI/UX, পাতা ধরে ধরে

### ৩.০ নিয়ম

কষ্টে থাকা মানুষ কম মনে রাখতে পারেন, কম পড়েন, কম বাছেন। তাই [S1][S2]:

1. এক পাতায় **একটা** বড় কাজ, আর সর্বোচ্চ চারটা স্পষ্ট পথ।
2. সাহায্যের বোতাম সব পাতায় একই কোণে, এক ছোঁয়ায়।
3. ছবি আগে, কথা পরে; এক card-এ সর্বোচ্চ ৬ শব্দ।
4. প্রতিটা gesture-এর পাশে দেখা যায় এমন বোতাম (টেনে ঘোরানো → "ঘোরান" বোতামও)।
5. ছোঁয়ার জায়গা কমপক্ষে `--tap` ৪৮ px, "বড় ও সহজ"-এ ৬৪।
6. লেখার contrast ৪.৫:১ বা বেশি। রং শুধু `--bg`, `--surface`, `--accent`-এর মতো token থেকে; নতুন hex component-এ নয়। লাল নয়।
7. হঠাৎ নড়া, ঝলকানি, streak, লাল dot, "আপনি আজ আসেননি" নয়।
8. reduced motion, ১৫০% লেখা, TalkBack, শোয়ানো ফোন, ৩৬০ px চওড়া ফোন: পাঁচটাতেই দেখুন।

### এখনকার মাপ আর লক্ষ্য (৩৯০×৮৪৪ ফোন)

| পাতা | উচ্চতা এখন | বোতাম | শব্দ | ৪৮ px-এর ছোট | লক্ষ্য |
|---|---|---|---|---|---|
| শুরু `#/` | ২,২২৯ px | ২৩ | ১২২ | ৮ | ≤ ১,৩০০ px, ≤ ১০ বোতাম |
| কেমন লাগছে `#/feel` | ৯,৩২৫ | ৮৪ | ৯২৭ | ৪ | প্রথমে ৮টা ছবির ঘর, ≤ ১,৭০০ |
| সব বিষয় `#/topics` | ৬,৩৮০ | ৮০ | ৪৯৬ | ৫ | একই, ≤ ১,৭০০ |
| ভেতরে `#/inside` | ৭,৯৭৫ | ১৪৫ | ৬৩১ | ৪ | শরীর ছুঁয়ে বাছা, ≤ ১,৭০০ |
| শরীর `#/body` | ৮৪৪ | ৭৬ | ৩৫ | ১২ | একবারে ≤ ৮ বোতাম দেখা যাবে |
| গল্প | ৮৪৪ | ৫৭ | ৫৪ | ৩ | একবারে ≤ ৬ বোতাম |
| সাহায্য | ৮৪৪ | ১১ | ২৮ | ৪ | এমনই থাকুক, ছোট বোতাম বড় |
| শান্ত হই | ৮৪৪ | ১৬ | ৩১ | ৬ | একটা বড় বোতামে শুরু |

**শেষ মাপ, ২০২৬-১২-২৫** (ব্রাউজার ৩৯০×৮৪৪, `node tools/measure-pages.mjs`)। "নিজের বোতাম": প্রথম পর্দায়, ওপরের আর নিচের bar বাদে।

| পাতা | উচ্চতা | নিজের বোতাম | ৪৮ px-এর ছোট | লক্ষ্য |
|---|---|---|---|---|
| শুরু | ১,২০৮ | ৭ | ০ | মিলেছে |
| কেমন লাগছে | ১,৬৮০ | ১১ | ০ | মিলেছে |
| সব বিষয় | ৯৭৮ | ১২ | ০ | মিলেছে |
| ভেতরে | ৮,০০৭ → ১,৬৬৬ | ১৪ | ০ | মিলেছে: ছয়টা করে, বাকি ভাঁজে |
| শরীর | ৮৪৪ | ১৩ | ৫ → ০ | **মেলেনি (≤ ৮):** ঘোরানোর ৪ বোতাম রাখা হলো, নিয়ম ৪ |
| গল্প | ৮৪৪ | ৩, আর ধাপের দাগ, ছোট শরীর | ১২ → ১১ | **মেলেনি (≤ ৬):** ওপরের bar-সহ ৭ বা ৮। দাগ ৩০×২৬ → ৩০×৪৮ px; ১১ ধাপ বলে চওড়ায় ৪৮ হয় না, ধাপ ৫-এ আট ধাপ হলে প্রায় ৪৫ |
| সাহায্য | ৮৪৪ | ৬ | ০ | মিলেছে |
| শান্ত হই | ৮৪৪ | ১২ (৮টা দাগ) | ০ | একটা বড় বোতাম: মিলেছে |

### ৩.১ নিচের bar **[আমাদের যোগ]**

`src/ui/App.tsx`-এর `TABS`: এখন শুরু · কেমন লাগছে · সব বিষয় · শান্ত হই। "কেমন লাগছে" আর "সব বিষয়" একই ৬২ গল্পের দুই তালিকা, অথচ মালিকের মূল ফোকাস শরীরের জায়গা নেই। নতুন:

| tab | route | কী |
|---|---|---|
| শুরু | `#/` | এখন কী দরকার |
| শরীর | `#/body` | পুরো শরীর, স্তর, অনুভূতি, হরমোনের পথ |
| গল্প | `#/feel` | অনুভূতি ধরে গল্প; ভেতরে ছোট বোতাম "সব বিষয়" |
| শান্ত হই | `#/calm` | এখনই |

পুরনো route সব চলবে, কোনো link ভাঙবে না। `tests/e2e`-এ tab-এর নাম থাকলে সঙ্গে বদলান, পরীক্ষা বাদ দেবেন না।

### ৩.২ শুরু (`Home.tsx`)

```text
┌──────────────────────────┐
│ (শান্ত আকাশ, জীবন্ত নয়, আঁকা ছবি) │
│ এখন কেমন আছেন?            │
│ ┌──────────────────────┐ │
│ │ এখনই শান্ত হতে চাই      │ │  ← ৭২ px, একমাত্র ভরা রঙের বোতাম
│ └──────────────────────┘ │
│ [শরীরে কী হচ্ছে] [আমার মতো কেউ] │  ← ছবি + ৩ শব্দ
│ [পাশের মানুষের জন্য]         │
│ আগের গল্পটা চালিয়ে যান →     │  ← শুধু অর্ধেক দেখা থাকলে
└──────────────────────────┘
  শুরু · শরীর · গল্প · শান্ত হই        (সাহায্য সব সময় ওপরের কোণে)
```

নিচের বাকি সব link "আরও" নামের এক বন্ধ ভাঁজে।

### ৩.৩ গল্প বাছাই (`TopicsPage.tsx`, `FeelPage.tsx`, `lists.tsx`)

২০২৬-১২-২৫: demo-র বিন্যাস ধরা হলো (demo-র সঙ্গে না মিললে demo জেতে)।

- **গল্প tab `#/topics`:** খোঁজার ঘর, তারপর ৮টা বড় ছবির ঘর (দুই কলাম)। একটায় ছুঁলে `#/topics/<দল>`, সেখানে ছয়টা করে card, "আরও দেখি"। নিচে "কোনটা জানি না" (`#/feel`) আর "বড়দের কথা"। মরার কথা লিখলে গল্পের আগে সাহায্য।
- **কেমন লাগছে `#/feel`:** শরীরের পাঁচ জায়গার বোতাম, তারপর ছয়টা করে অনুভূতি: ছবি, নিজের মুখের এক কথা, কত মিনিট। রোগের নাম নেই।
- দলের card-এ নাম, এক কথা, কত মিনিট, শরীরের জায়গা।
- `#/near` একই component; সেটাও ছয়টা করে।
- ফিরে এলে আগের জায়গা আর যতটা খোলা ছিল, তাই থাকে।
- `topics.json`-এর `min` পাঠের সময়ের সঙ্গে মেলে কি না, unit test দেখে।

### ৩.৪ শরীরের পাতা (`BodyPage.tsx`, `InsidePage.tsx`, `InsideList.tsx`)

```text
┌──────────────────────────┐
│        পুরো শরীর 3D         │  ← এক আঙুলে ঘোরে, দুই আঙুলে বড়
│   (ছোঁয়া অঙ্গ আলো হয়ে ওঠে)     │
│  চামড়া ─●──────────── হাড়  │  ← স্তরের slider, পাঁচ থাম
├──────────────────────────┤
│ [স্তর]  [অনুভূতি]  [পথ]       │  ← নিচের sheet, তিন ভাগ
│ অনুভূতি: বুক ধড়ফড় · দম আটকায় · … │
└──────────────────────────┘
```

- **স্তর:** ধাপ ৪-এর পাঁচ থাম; ধাপ ৪ শেষ না হওয়া পর্যন্ত slider লুকানো থাকবে। slider-এর দুই পাশে − আর + বোতাম।
- **অনুভূতি:** শরীরের জায়গা ছুঁলে সেখানকার লক্ষণ। `inside.json`-এর ৪৬টা sign এখন লুকিয়ে আছে।
- **পথ:** ২৪টা journey: "একটা চিন্তা শরীরে কীভাবে যায়", "কোন বয়সে কেমন", "ফেরার পথে কী বদলায়"।
- `check: true` লক্ষণে (বুকে চাপ, শ্বাসকষ্ট) প্রথম card সব সময় **আগে ডাক্তার**। এটা সরাবেন না।

### ৩.৫ গল্পের পাতা (`LessonPage.tsx`)

```text
┌──────────────────────────┐
│ ‹            ⋯      সাহায্য │
│                          │
│      মানুষ (জীবন্ত 3D)        │
│   আঁকা চিন্তার মেঘ, ≤ ১৮ অক্ষর  │
│                    ┌────┐│
│                    │শরীর ││  ← ছোট আঁকা শরীর: এখন যে অঙ্গে কাজ,
│                    └────┘│     সেটা জ্বলে। ছুঁলে ভেতরে যায়
│ এক লাইন কথা                │
│ ●━━●━━●━━○━━○━━○━━○━━○     │  ← আট ধাপ, নিচে নাম
│   ⏮    ▶    ⏭            │
└──────────────────────────┘
```

(ছবির মেঘটা অ্যাপের নিজের আঁকা icon, emoji নয়।)

- **আট ধাপের দাগ** সব গল্পে একই, ধাপ ৫-এর ক্রমে। যেকোনো ধাপে ছুঁলে সেখানে যায়।
- **ছোট শরীর** একটা SVG। `state.parts` আর `highlight` থেকে কোন অঙ্গ জ্বলবে ঠিক হয়। GPU লাগে না। এতে বাইরের দৃশ্যেও বোঝা যায় ভেতরে কী হচ্ছে।
- **"ভেতরে দেখুন"**: একই লাইনে মানুষ থেকে শরীরের ভেতরে, আবার ছুঁলে ফেরত।
- প্রতি ধাপের শেষে নিজে থেকে থামা যায় (settings: "ধাপে ধাপে থামুন")। ছোট ভাগে শেখা ভালো হয়, এর গবেষণা আছে [S3]।

### ৩.৬ শান্ত হই, সাহায্য

- `CalmPage.tsx`: ঢুকলেই একটা বোতাম "শুরু", তাতে শ্বাসের বৃত্ত। বাকি উপায় পরে। কোনো তালিকা আগে নয়।
- `HelpPage.tsx`: ক্রম বদলাবেন না। শুধু ৪৮ px-এর ছোট চারটা বোতাম বড়।

**নকশার tool:** নকশার উৎস code নিজেই: `styles.css`-এর token আর [design-system.md](design-system.md)। আলাদা Figma ফাইল লাগবে না; দুই জায়গায় সত্য রাখলে আলাদা হয়ে যায়। কাগজে বা ওপরের মতো আঁকা wireframe, তারপর সরাসরি code, তারপর আগের-পরের screenshot।

**পাস হবে যখন:** ওপরের ছকের প্রতিটা লক্ষ্য মাপা ও লেখা; `npm test -- design` সবুজ; TalkBack দিয়ে শুরু থেকে গল্প চালানো যায়; অন্তত তিনজন (একজন বয়স্ক, একজন কম পড়তে পারেন) না বলে দিলে ৩০ সেকেন্ডে "শান্ত হই" আর একটা গল্প খুঁজে পান। শেষেরটা মালিক করাবেন।

---

## ১০. ধাপ ৪: পুরো শরীর, স্তরে স্তরে

**কেন:** অডিটে লেখা ছিল পায়ের হাড়, হাত-পায়ের পেশি, লিভার, অগ্ন্যাশয় "নেই"। ঠিক কথা হলো: **অ্যাপে নেই, কিন্তু যে বিনা খরচের উৎস আগে থেকেই ব্যবহার হচ্ছে (BodyParts3D, CC BY 4.0), তাতে আছে।** সেখানে ২,২৩৪টা অংশ, অ্যাপ নিয়েছে ৩৯৯টা [মাপা]।

**[পরীক্ষিত]** repo-র নিজের tool দিয়ে ২৩টা নতুন অংশ বানানো হয়েছে: `layers.glb` ৫৪৫ KB, ৮৮,৭৩৬ ত্রিভুজ; `layers.lite.glb` ২৪১ KB, ৩৩,৪৮৮ ত্রিভুজ। হাড়, সামনে-পেছনের পেশি, রক্তনালি আর অঙ্গ ঠিক জায়গায় বসে।

### ৪.১ বানানো

1. পরিশিষ্ট ক-এর ২৩টা দল `tools/assets/groups.json`-এর `assets`-এর ভেতরে `"layers": [ … ]` নামে বসান। এই ফাইল হাতেই লেখা হয়, generated নয়।
2. ```bash
   node tools/assets/build-assets.mjs <atlas.json আর body-*.bin-এর folder> <HuBMAP folder> layers
   ```
   **দুটো folder-ই দিতে হবে**, `layers`-এর জন্য দ্বিতীয়টা খালি হলেও চলে। একটা দিলে সে ভুল বুঝে মস্তিষ্ক আর শরীর আবার বানাতে যায়।
3. ফল `public/models/`-এ। উৎস আর attribution [assets-and-licences.md](assets-and-licences.md)-এ যোগ করুন।

**যেভাবে করা হলো (আগেরটার চেয়ে ভালো, ২৫ ডিসেম্বর ২০২৬), এটাই ধরুন:**

- উৎসের folder: `git clone --depth 1 https://github.com/ashemag/human-atlas`, তার `public/models`। PC-তে রাখা নেই।
- উৎসের চামড়ায় কোমরের নিচের গঠন খোলাখুলি আঁকা। তাই `skin-whole`-এ কাপড়ের নিচের চামড়া **ফাইলেই নেই**, আর `lungi` ([cloth.mjs](../tools/assets/cloth.mjs)) সব থামে সঙ্গে থাকে। কোনো বোতামে খোলা শরীর বেরোয় না।
- `male-organs` ফাইলে রাখা হয়নি: কোনো গল্প চায় না। দরকার হলে পরিশিষ্ট ক থেকে যোগ করুন।
- `layers` ফাইল পাতা খুললে নয়, **"স্তর" ছুঁলে** নামে (`engine.add('layers')`): lite ২৭৬ KB, পুরো ৬৩১ KB।
- শুধু বড় পুরুষের শরীর চামড়াসহ; নারী, কিশোর, শিশু কাচের মতো, demo-র নিয়মে।
- চোখে দেখার এক পাতা: build-এর পরে `node tools/layer-sheet.mjs front` বা `back`।

### ৪.২ অ্যাপে বসানো

| ফাইল | বদল |
|---|---|
| `src/engine/types.ts` | `AssetId = 'brain' \| 'body' \| 'layers'` |
| `src/content/anatomy.json` | প্রতি অংশের সারি: `id, asset: "layers", name, term, color, roughness, texture, cuttable, group, anchors, info, evidence`; নতুন layer দলও |
| `src/ui/SceneView.tsx` | `engine.load([...])`-এ `layers` **শুধু** `#/body`, `#/inside`, আর যে গল্পের ভেতরের দৃশ্যে লাগে। শুরুতে সবার জন্য নয় |
| `src/engine/AnatomyEngine.ts` (~২২৭) | ফাইলের নামের নিয়ম আগেরটাই চলে: `models/layers.lite.glb` |
| `tools/assets/groups.json:103` | `clipBelow: 0.86` চামড়া কোমরের নিচে কাটে; পুরো শরীরের জন্য পুরো চামড়ার আরেকটা অংশ |

`src/engine/shape.ts` শিশু, কিশোর, নারীর শরীরে অংশগুলো বাঁকায়। নতুন অংশ একই material নেয়, তবু **চারটা বয়সেই চোখে দেখুন**: পেশি হাড় ফুঁড়ে বেরোয় কি না।

### ৪.৩ পাঁচ থাম

| থাম | কী দেখা যায় | চামড়া |
|---|---|---|
| ১ চামড়া | মানুষের বাইরের রূপ | ১০০% |
| ২ পেশি | সব `muscles-*` | স্বচ্ছ কিনারা |
| ৩ রক্তনালি ও স্নায়ু | `arteries-limbs`, `veins-limbs`, `great-arteries`, `great-veins`, আঁকা স্নায়ু | ১৫% |
| ৪ অঙ্গ | হৃৎপিণ্ড, ফুসফুস, `liver`, পাকস্থলী, `pancreas`, `spleen`, অন্ত্র, কিডনি, অ্যাড্রিনাল, মূত্রথলি | ১০% |
| ৫ হাড় | `skull`, `spine`, `ribcage`, `pelvis`, `arm-bones`, `leg-bones`, `foot-bones` | ৫% |

মস্তিষ্ক সব থামেই খোলা যায়। `male-organs` ডিফল্টে লুকানো; শুধু যে গল্পে দরকার, আর শিশুর শরীরে কখনো নয়।

**এই উৎসে যা নেই, তাই দেখাবেন না যেন আছে:** মুখের ভাবের আলাদা পেশি, পেটের সোজা পেশি, মেরুদণ্ডের ভেতরের স্নায়ুরজ্জু, হাত-পায়ের স্নায়ু, ভেতরের কান। স্নায়ু আঁকবেন `src/engine/paths.ts`-এর `FlowPath` দিয়ে, আর info-তে লেখা থাকবে **"আঁকা পথ, বোঝানোর জন্য"**। Z-Anatomy-তে এগুলো বেশি আছে, কিন্তু licence CC BY-SA; নিলে শর্ত ছড়ায়, তাই মালিকের সিদ্ধান্ত ছাড়া নয়।

### ৪.৪ কোন অনুভূতিতে কী জ্বলবে

নতুন চিকিৎসার দাবি নয়: নিচের সব id repo-তে আছে, আর কথা ও উৎস `src/content/inside.json`-এর ওই sign বা journey থেকেই নিতে হবে। নতুন অঙ্গ (শেষ কলাম) যোগ করতে হলে আগে উৎস খুলে পড়ে `evidence` দিন।

| অনুভূতি | sign / journey | পথ | অঙ্গ | নতুন অংশ যোগ হতে পারে |
|---|---|---|---|---|
| ভয়, আতঙ্ক | `pounding`, `breath`, `shaking`, `sweat`, `dizzy` | `threat-network`, `sympathetic`, `adrenaline`, `breath-nerve`, `sweat` | `amygdala`, `hypothalamus`, `adrenals`, হৃৎপিণ্ড, `lungs`, `diaphragm` | `muscles-thigh`, `arteries-limbs` |
| রাগ | `anger`, `jaw`, `hot-head` | `threat-network`, `sympathetic`, `motor`, `top-down` | `amygdala`, `prefrontal`, `neck-shoulder-muscles` | `muscles-forearm-hand` (মুঠি) |
| লেগে থাকা চিন্তা | `worry`, `worry-loop`, `tight-head` | `hpa`, `cortisol`, `cortisol-brake` | `hypothalamus`, `pituitary`, `adrenals` | `liver` |
| মন খারাপ | `low`, `flat`, `tired`, `appetite` | `reward`, `cortisol` | `striatum`, `prefrontal`, `hippocampus` | `muscles-back` (ভারী শরীর) |
| কান্না | `tears` | `tear-call`, `tears` | `tear-glands`, `eyes`, `voice-box` | |
| টান, নেশা | `craving` | `reward`, `top-down` | `striatum`, `prefrontal` | |
| পেটের অস্বস্তি | `belly`, `bowel`, `constipation` | `gut-brain`, `rest-digest` | `stomach`, `bowel` | `gullet`, `pancreas` |
| ব্যথা | `pain`, `aches` | `pain-call`, `pain-loud`, `pain-soft`, `pain-brake` | `spine`, `thalamus`, `insula` | `muscles-back`, `leg-bones` |
| ঘুম না হওয়া | `sleepless`, `back-sleep`, `back-light` | `day-light`, `night` | `pineal`, `hypothalamus`, `eyes` | |
| শান্ত হওয়া | `settle`, `back-breath` | `vagus`, `breath-nerve`, `rest-digest` | হৃৎপিণ্ড, `diaphragm`, `brainstem` | |

গল্পে আজও একবারও না আসা ১৫টা পথ: `hpa`, `rest-digest`, `hand-feel`, `tears`, `tear-call`, `air`, `smell`, `night`, `pain-call`, `pain-loud`, `pain-soft`, `pain-brake`, `cycle-call`, `bladder-call`, `lid-call`। ধাপ ৫-এ যে গল্পে মানায় সেখানে বসান।

### ৪.৫ হরমোন যেন চোখে বোঝা যায়

- **স্নায়ুর ডাক:** সরু, দ্রুত আলোর বিন্দু, প্রায় সঙ্গে সঙ্গে।
- **হরমোন:** রক্তনালির ভেতরে নরম কণা, রক্তের গতিতে, পুরো শরীরে ছড়ায়। কর্টিসল আসে দেরিতে, থাকে বেশিক্ষণ; পাশে ছোট ঘড়ি।
- একসঙ্গে সর্বোচ্চ **দুইটা** পথ আর তিনটা নাম। বাকি শরীর মলিন।
- রং দিয়েই শুধু আলাদা নয়: আকার আর গতিও আলাদা, যাতে রং-অন্ধ মানুষ বোঝেন।
- ক্রম: উৎস জ্বলে → পথ চলে → অঙ্গ বদলায় (হৃৎস্পন্দন, শ্বাস) → বাইরের মানুষে তার ছাপ।

**পাস হবে যখন:** `#/body`-তে পাঁচ থাম চলে, চার বয়সে চোখে দেখা; `lite` ফোনে পেশির থামে ৩০ fps; শুরুর পাতা `layers` ফাইল নামায় না (Network-এ দেখুন); `tests/unit`-এ নতুন অংশের নাম, উৎস, anchor-এর পরীক্ষা; `npm run e2e -- body inside` পাস।

---

## ১১. ধাপ ৫: সব গল্পে এক কাঠামো

মনস্তাত্ত্বিকভাবে এলোমেলো লাগার কারণ: ক্রম গল্পে গল্পে আলাদা, উপমা বেশি, "সে কী চায়" শুধু মুখে বলা। সব গল্প এই আট ধাপে:

| # | দর্শক যা বোঝে | ছবি | কোন beat | সময়ের ভাগ |
|---|---|---|---|---|
| ১ | এ কে, কোথায় | মানুষ ও পরিবেশ | `onset` | ১০% |
| ২ | সে কী চায় | একটা icon + ≤ ৩ শব্দ, কাজ দিয়ে দেখানো | `onset` | ৫% |
| ৩ | কী হলো, কেমন লাগল, কী ভাবল | মুখ, শরীরের ভঙ্গি, চিন্তার মেঘ | `thoughts`, `urge` | ১৭% |
| ৪ | মস্তিষ্ক কী করল | **ভেতর** | `body` | ১২% |
| ৫ | বার্তা কীভাবে গেল | **ভেতর**: স্নায়ু, হরমোন | `body` | ১০% |
| ৬ | শরীরে কী হলো, বাইরে কী দেখা গেল | **ভেতর**, তারপর একই ভঙ্গিতে বাইরে | `body`, `aftermath` | ১৬% |
| ৭ | আশপাশ কী বলে, কোনটা কাজে লাগে | মানুষ 3D, এক ভুল কথা, এক ভালো কথা | `belief`, `companion`, `steps` | ১৮% |
| ৮ | কোথায় সাহায্য, এরপর কী | ডাক্তারের ঘর, আশা | `help`, `hope`, `prepare` | ১২% |

নিয়ম:

1. শরীরের ভেতরে মোট সময় **≥ ৩০%** (এখন ১১%)। ধাপ ৪ থেকে ৬ মিলে প্রায় ৩৫%।
2. এক গল্পে **একটা** উপমা। ঘুড়ি, সুতা, পুকুর একসঙ্গে নয়।
3. **একই ভঙ্গি, দুই দিক:** ভেতরে যাওয়ার আগে ও ফেরার পরে মানুষ একই ভঙ্গিতে, তাহলেই চোখ বোঝে "এটা ওরই ভেতর"।
4. এক লাইনে এক ভাব; এক ধাপ ২০ থেকে ৪০ সেকেন্ড।
5. "want-to-die" কখনো গল্প নয়; সিদ্ধান্ত ১২ থাকবে।
6. `clear-thinking` থাকলে ধাপ ৭-এর ভেতরে।

**কীভাবে:** কথা ও ক্রম বদলাবে শুধু `tools/content/<গল্প>.source.mjs`-এ, তারপর `npm run content`। নিয়ম ধরে রাখতে `tests/unit/structure.test.ts`: প্রতি গল্পে আট ধাপের ক্রম, ভেতরের সময় ≥ ৩০%, উপমা ≤ ১। যেসব গল্প এখনো পারে না, তাদের নাম এক `KNOWN` তালিকায়; তালিকা **শুধু ছোট হবে**, নতুন নাম ঢুকলে পরীক্ষা ফেল (`seats.test.ts`-এর মতো)।

**ক্রম:** আগে `panic-inside`, `low-mood`, `anger`, `tension`; তারপর [topics/README.md](topics/README.md)-এর ক্রমে।

**পাস হবে যখন:** প্রথম চার গল্প `KNOWN`-এ নেই; `npm run check` সবুজ; মালিক একটা গল্প দেখে শব্দ বন্ধ রেখেও বলতে পারেন সে কী চায় আর শরীরে কী হলো।

---

## ১২. ধাপ ৬: মানুষ 3D, পরিবেশ আগে আঁকা

**আগে শুধু রাকিবের গল্প (`panic-inside`) আর ডাক্তারের ঘর (`chamber`)।** `chamber` ৫৮টা গল্পে আসে, তাই ওটার ৬টা ছবি একবার ভালো হলে প্রায় পুরো অ্যাপে লাগে।

### ৬.১ প্লেট আঁকা: `tools/plates.mjs`

`tools/stills.mjs`-এর মতো করে (`engine.freeze(state, 2)`, তারপর ছবি):

1. মানুষ লুকান: `stage.current.people`-এর সব `figure.root.visible = false`। যারা পেছনের ভিড়, নড়ে না, তারা ঘরের সঙ্গেই আঁকা থাকবে।
2. **রঙিন প্লেট:** `room.<place>.<view>.webp`।
3. **গভীরতার প্লেট:** ঘরের সব mesh নিচের material দিয়ে, স্বচ্ছ জিনিস, sprite ও points বাদ।
4. ক্যামেরার মান (`position`, `target`, `fov`, `near`, `far`, inset) এক JSON-এ।

**[পরীক্ষিত] গভীরতা, ৮ bit-এ রাখা উল্টো দূরত্ব** (`near` = ক্যামেরা থেকে লক্ষ্যের দূরত্বের ০.৩৫ গুণ, `far` = ২.২ গুণ):

```glsl
// depth plate, vertex: the usual three.js chunks (morphtarget, skinning), then
z = -v.z;                       // v = modelViewMatrix * position (instanceMatrix first, if there is one)
// fragment
float d = clamp((1./n - 1./z) / (1./n - 1./f), 0., 1.);
gl_FragColor = vec4(vec3(d), 1.);
```

background সাদা, `toneMapped: false`, ছবি lossless (PNG বা lossless WebP), texture `NoColorSpace`, `NearestFilter`, mipmap ছাড়া।

### ৬.২ অ্যাপে আঁকা

- রঙিন প্লেট থাকে canvas-এর **পেছনে** `<img>` বা `<video>` হয়ে; engine-এর canvas আগে থেকেই স্বচ্ছ (`setClearColor(0, 0)`)।
- canvas-এ প্রথমে একটা অদৃশ্য পর্দা আঁকা হয়, যেটা শুধু গভীরতা লেখে। তাই টেবিল মানুষের **সামনে** থাকলে ঢেকে দেয়:

```ts
const veil = new THREE.Mesh(
  new THREE.PlaneGeometry(2, 2),
  new THREE.ShaderMaterial({
    colorWrite: false,
    depthTest: false,
    uniforms: { t: { value: depthTexture }, n: { value: near }, f: { value: far }, a: { value: 0 }, b: { value: 0 } },
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `varying vec2 u; uniform sampler2D t; uniform float n, f, a, b;
      void main(){
        float d = texture2D(t, u).r;
        float z = 1. / (1./n - d * (1./n - 1./f));
        gl_FragDepth = d > .996 ? 1. : clamp((a * -z + b) / z * .5 + .5, 0., 1.);
        gl_FragColor = vec4(0.);
      }`,
  }),
);
veil.frustumCulled = false;
veil.renderOrder = -1e4;
// every time the camera changes:
veil.material.uniforms.a.value = camera.projectionMatrix.elements[10];
veil.material.uniforms.b.value = camera.projectionMatrix.elements[14];
```

- **ছায়া:** `ShadowMaterial` (opacity প্রায় ০.৩) মেঝেতে, আর বিছানা বা চেয়ার থাকলে তার ওপরে এক সমতল। এটা না থাকলে মানুষ ভেসে থাকা মনে হয়।
- **পর্দার আকার:** প্লেট আঁকুন সব দিকে ১৫% বেশি, `object-fit: cover`, মাঝখান কেন্দ্রে। চওড়া পর্দায় `fov = 2·atan(tan(V/2) / aspect)`। `AnatomyEngine.ts`-এর `offsetView()` (৪৪৪ থেকে ৪৫৭) ছবি ওপরে সরায়; প্লেটকেও ঠিক ততটা `translateY`।
- **ক্যামেরা:** প্লেটের দৃশ্যে আঙুলে ঘোরানো বন্ধ। দৃশ্য বদলালে ক্যামেরা না উড়ে ০.৬ সেকেন্ডে ছবি মিলিয়ে যায়। ভেতরের দৃশ্যে ঘোরানো আগের মতোই।
- **মেজাজ:** ঘরের আলো কমা-বাড়া (`mood`, `pale`) প্লেটে CSS filter বা একই দৃশ্যের দ্বিতীয় প্লেট মিলিয়ে।
- **schema:** `src/lesson/schema.ts` কড়া (`strictObject`)। `state`-এ নতুন ঐচ্ছিক field: `picture: z.enum(['live', 'plate', 'loop']).optional()`, না থাকলে `live`। তাই এক এক গল্প করে বদলানো যায়, আর প্লেট না পেলে আগের পথেই চলে।

**যেখানে প্লেট নয়, `live` থাকবে:** ঘর টানা-বাঁকা হয়ে যাওয়া (`stretch`), ঘরের জিনিসে ছোঁয়ার কাজ, ক্যামেরা হেঁটে চলা দৃশ্য।

### ৬.৩ পরিবেশকে সত্যিকারের মতো করা

প্রথম প্লেট অ্যাপের নিজের engine থেকেই আসবে, তাতে গতির প্রমাণ দ্রুত মেলে। সেটা পাস করলে:

1. জায়গার mesh `GLTFExporter` দিয়ে বের করুন (vertex colour থাকে, নিজেদের shader থাকে না)।
2. Blender-এ নিন। ক্যামেরা একই: three-এর (x, y, z) → Blender-এর (x, −z, y), `camera.data.sensor_fit = 'VERTICAL'`, `angle` = fov।
3. material: Poly Haven বা ambientCG-র CC0 texture: চুনকাম খসা দেয়াল, ময়লা মেঝে, টিন, কাঠ, ভেজা মাটি।
4. আলো: একটা জানালার আলো, একটা ভেতরের বাতি, বাংলাদেশের দুপুর, মাগরিব, লোডশেডিং। ধুলা, দাগ, ব্যবহারের ছাপ: পুরনো calendar, চার্জার, ওষুধের পাতা নয় (Never তালিকা)।
5. EEVEE-তে আঁকুন; GPU ভালো হলে Cycles + denoise। **একই ক্যামেরা থেকে গভীরতাও**।
6. মানুষের আলো ঘরের আলোর সঙ্গে মেলান: একই দিক, একই রং।

### ৬.৪ লুপ ভিডিও

**[পরীক্ষিত]** ৭ সেকেন্ডের ছবি থেকে জোড়াহীন ৬ সেকেন্ড:

```bash
ffmpeg -framerate 24 -i %03d.png -filter_complex "[0:v]split[a][b];[a]trim=1:7,setpts=PTS-STARTPTS[m];[b]trim=0:1,setpts=PTS-STARTPTS[h];[m][h]xfade=transition=fade:duration=1:offset=5,format=yuv420p[v]" -map "[v]" -an -c:v libx264 -profile:v main -preset slow -crf 26 -g 48 -movflags +faststart -y loop.mp4
```

`<video muted loop playsinline preload="auto" poster="…">`। একসঙ্গে একটাই video চলবে। reduced motion-এ শুধু poster।

**Android-এর একটা ফাঁদ:** `MainActivity.java`-র `shouldInterceptRequest` (১৪২ লাইন) পুরো ফাইল ফেরত দেয়, `Range` মানে না। WebView-এর video তাতে আটকাতে বা loop না করতে পারে; অন্য অ্যাপে একই সমস্যা পাওয়া গেছে [S8]। তাই:

1. `android/app/build.gradle:39`-এর `noCompress`-এ `'mp4', 'webm'` যোগ।
2. `type()`-এ `case "mp4": return "video/mp4"; case "webm": return "video/webm";`
3. নতুন দুই class **[পরীক্ষিত: সাধারণ Java-তে, ৫টা ঠিক range byte ধরে মিলেছে, ৮টা ভাঙা header পুরো ফাইলে ফিরেছে; ফোনে চালানো হয়নি]**:

```java
/** One byte range of a file: "bytes=a-b", "bytes=a-" or "bytes=-n". */
final class ByteRange {
  final long from, to; // both included

  private ByteRange(long from, long to) { this.from = from; this.to = to; }

  long length() { return to - from + 1; }

  /** Null when the header is missing, broken, or outside the file: the caller then sends the whole file. */
  static ByteRange of(String header, long size) {
    if (header == null || size <= 0 || !header.startsWith("bytes=") || header.indexOf(',') >= 0) return null;
    String s = header.substring(6).trim();
    int dash = s.indexOf('-');
    if (dash < 0) return null;
    try {
      long from, to;
      if (dash == 0) { from = Math.max(0, size - Long.parseLong(s.substring(1))); to = size - 1; }
      else {
        from = Long.parseLong(s.substring(0, dash));
        to = dash == s.length() - 1 ? size - 1 : Math.min(size - 1, Long.parseLong(s.substring(dash + 1)));
      }
      return from > to || from < 0 ? null : new ByteRange(from, to);
    } catch (NumberFormatException e) { return null; }
  }
}
```

```java
import java.io.FilterInputStream;
import java.io.IOException;
import java.io.InputStream;

/** Gives exactly `left` bytes and then says the file has ended. */
final class Part extends FilterInputStream {
  private long left;

  Part(InputStream in, long skip, long left) throws IOException {
    super(in);
    this.left = left;
    while (skip > 0) {
      long n = in.skip(skip);
      if (n <= 0) { if (in.read() < 0) break; n = 1; }
      skip -= n;
    }
  }
  @Override public int read() throws IOException {
    if (left <= 0) return -1;
    int b = in.read();
    if (b >= 0) left--;
    return b;
  }
  @Override public int read(byte[] b, int off, int len) throws IOException {
    if (left <= 0) return -1;
    int n = in.read(b, off, (int) Math.min(len, left));
    if (n > 0) left -= n;
    return n;
  }
  @Override public int available() throws IOException { return (int) Math.min(in.available(), left); }
}
```

4. `shouldInterceptRequest`-এ video হলে:

```java
if (type(path).startsWith("video/")) {
  AssetFileDescriptor fd = getAssets().openFd("www" + path);
  long size = fd.getLength();
  ByteRange r = ByteRange.of(request.getRequestHeaders().get("Range"), size);
  Map<String, String> h = new HashMap<>();
  h.put("Accept-Ranges", "bytes");
  h.put("Cache-Control", "no-cache");
  h.put("Content-Length", String.valueOf(r == null ? size : r.length()));
  if (r == null) return new WebResourceResponse(type(path), null, 200, "OK", h, fd.createInputStream());
  h.put("Content-Range", "bytes " + r.from + "-" + r.to + "/" + size);
  return new WebResourceResponse(type(path), null, 206, "Partial Content", h, new Part(fd.createInputStream(), r.from, r.length()));
}
```

5. ওয়েবে `public/sw.js`-এর শুরুতে `if (e.request.headers.has('range')) return;`, যাতে service worker video-র টুকরো চাওয়ায় পুরো ফাইল না দেয়।

`Range` header বড়-ছোট হাতের অক্ষরে আলাদা আসতে পারে; না পেলে সব key ঘুরে মেলান। `HOST` আর `..` যাচাই আগের মতোই আগে থাকবে।

### ৬.৫ আকারের বাজেট

| জিনিস | বাজেট |
|---|---|
| রঙিন প্লেট, ৭২০ × ১,৫৬০ | গড়ে ≤ ৯০ KB |
| গভীরতা, অর্ধেক মাপে | গড়ে ≤ ৪০ KB; সামনে জিনিস থাকলে পুরো মাপ |
| লুপ, ৬ সেকেন্ড | ≤ ১ MB |
| সব মিলিয়ে নতুন | ≤ ১২০ MB, আর ১২২ MB-র বিকল্প ছবির বড় অংশ বাদ যাবে |

[আনুমানিক] প্রথম ১০টা আসল প্লেট মেপে সংখ্যাগুলো ঠিক করুন। এক জায়গায় ৬টার বেশি কোণ থাকলে কমান।

### ৬.৬ চলবে কি চলবে না

| পরীক্ষা | চলবে | চলবে না |
|---|---|---|
| ধাপ ০-এর ফোনে `panic-inside` | টানা ≥ ৩০ fps | < ৩০ হলে আগে মানুষ হালকা করুন, তারপর আবার |
| ১৫ মিনিট পরে | গরমের কারণে fps পড়ে না | পড়লে `ratio` কমান |
| পাশাপাশি ছবি | মালিক না বললে তফাত ধরতে পারেন না, বা নতুনটা বেশি ভালো লাগে | মানুষ কাটা-লাগানো মনে হলে ছায়া ও আলোর রং ঠিক করুন |
| মাপ | গল্প প্রতি ≤ ৩ MB নতুন | কোণ কমান |

তিনবার চেষ্টাতেও না হলে থামুন, কারণ লিখুন, পুরনো `live` পথ থাকুক। **মালিকের হ্যাঁ ছাড়া ধাপ ৮-এ যাবেন না।**

---

## ১৩. ধাপ ৭: মানুষকে বাস্তব করা

ফোনে পুরো photoreal মানুষ শূন্য খরচে সম্ভব নয়, আর প্রায়-আসল পুরো শরীর নড়লে অস্বস্তি লাগতে পারে; গবেষণা এখনো একমত নয় [S4]। তাই লক্ষ্য **বিশ্বাসযোগ্য**: চোখ, মুখ, ভঙ্গি সত্যি, ক্যামেরা কাছে। শক্তি খরচ এই ক্রমে:

| ক্রম | কী | কোথায় | কীভাবে |
|---|---|---|---|
| ১ | **চোখ** | `tools/people/face.mjs`, চোখের material | ওপরের পাতা iris-এর একটু ঢাকে; সাদা অংশ পুরো সাদা নয়, কোণে হালকা গোলাপি; ভেজা কিনারা; একটাই আলোর বিন্দু; ৩ থেকে ৬ সেকেন্ডে পলক; দৃষ্টি আগে যায়, মাথা পরে |
| ২ | **মুখের ভাব** | `src/stage/face.ts` | পাঁচটা ভাব থেকে বারোটা: চাপা কান্না, লজ্জা, ভান করা হাসি, অবশ, স্বস্তি, দ্বিধা, ঘেন্না। দুই পাশ একটু অসমান। ভাব আসে ০.৩ থেকে ০.৮ সেকেন্ডে, হঠাৎ নয় |
| ৩ | **হাত ও ওজন** | `src/stage/poses.ts` | আঙুল জিনিস ছোঁয়, শরীরের ভর এক পায়ে, শ্বাসে কাঁধ ওঠে |
| ৪ | **চুল** | `tools/people/mesh.mjs` | টুপির মতো চুল নয়: কপালের কিনারে আলগা চুল, স্তরে স্তরে alpha card, কপাল থেকে নরম শুরু |
| ৫ | **কাপড়** | `tools/people/drape.mjs`, `tailor.mjs` | শাড়ি, লুঙ্গি, পাঞ্জাবি, কামিজ, ওড়না, হিজাব MakeHuman-এ নেই; Blender cloth দিয়ে সেই ভঙ্গিতে ভাঁজ ফেলে bake। ছেঁড়া বা ফুঁড়ে বেরোনো কাপড় আগে (`yusuf`, `meem`-এর বসা) |
| ৬ | **ত্বক** | `src/stage/surface.ts` | বাংলাদেশি নানা রং; নাক, কান, গালে একটু লাল; ছিদ্র, দাগ; বয়স্কের সূক্ষ্ম রেখা; চকচকে প্লাস্টিক নয় |
| ৭ | **আলাদা মানুষ** | `tools/people/people.mjs` | একই শরীর অনেক চরিত্রে; উচ্চতা, ওজন, বয়স, মুখের গড়ন আলাদা। `sakib`, `emon`-এর নিজের শরীর |

- ঠোঁট: repo-র নিজের ব্যবস্থাই চলবে। রেকর্ড করা কণ্ঠ এলে Rhubarb (MIT) সময় বের করতে পারে; ওটা বাংলার জন্য বানানো নয়, তাই ধ্বনি দেখে মেলানোর mode, আর চোখে যাচাই।
- ৮৬টা লম্বা ফ্রেমের ৬টায় মানুষ জিনিসের আড়ালে পড়ে [মাপা, অডিটে তালিকা]। ক্যামেরা বা জিনিস সরান।
- মানুষপ্রতি `lite` ≤ ১২ হাজার, `high` ≤ ৩০ হাজার ত্রিভুজ।
- আসল কোনো মানুষের মুখ নকল করবেন না। ভাব মেলানোর জন্য একাধিক অনলাইন উৎস দেখুন, ছবি repo-তে রাখবেন না।
- MetaHuman, Character Creator, Sketchfab-এর মডেল নয়: শর্ত, ওজন বা খরচের ঝামেলা। MetaHuman নিতে চাইলে আগে মালিক licence পড়ে সিদ্ধান্ত নেবেন।

**ক্রম:** রাকিব, মিতু, ডাক্তার, তারপর যে মানুষ সবচেয়ে বেশি গল্পে।

**পাস হবে যখন:** প্রতি মানুষে মুখের তিনটা কাছের ছবি আগে ও পরে; `npm test -- people figure seats` সবুজ; মালিক না জেনে পরেরটা বাছেন।

---

## ১৪. ধাপ ৮: ৬২ গল্পে ছড়ানো

গল্প ধরে নয়, **জায়গা ধরে** এগোন, একই কাজ বারবার করতে হয় না:

1. `chamber`: ৫৮ গল্প।
2. `tong` ১২, `mess` ৮, `uthan` ৭, `pukur`, `campus`, `bela`, `aal` ৫ করে, `raat` ৪।
3. বাকি ৭৯টা জায়গা এক গল্পের জন্য; ওই গল্প পালিশের দিনেই।

প্রতি গল্পে, এক কথোপকথনে এক গল্প:

- [ ] আট ধাপের কাঠামো, `KNOWN` থেকে নাম কাটা
- [ ] ভেতরের সময় ≥ ৩০%, অন্তত একটা স্নায়ু বা হরমোনের পথ
- [ ] পরিবেশ `plate` বা `loop`, না পারলে কারণ
- [ ] মানুষের চোখ, ভাব, হাত, কাপড় (skill `polish-scene`)
- [ ] ৩৬০ ও ৩৯০ px লম্বা ফ্রেমে মানুষ ঢাকা পড়ে না
- [ ] Never তালিকা আর "আগে ডাক্তার"
- [ ] `npm run content`, `npm run check -- quick`, `npm run e2e -- <গল্প>`, বদলানো ছবি
- [ ] [now.md](now.md) আর [work-log.md](work-log.md)

১০ গল্প পরপর একটা APK, ফোনে মাপ, মালিককে দেখানো।

---

## ১৫. ধাপ ৯: আসল মানুষ ও বিশেষজ্ঞ

1. [review/experts.md](review/experts.md)-এর ক্রমে গল্প যাবে মনোরোগ বা মনোবিজ্ঞানের পেশাজীবীর কাছে। শিশুর গল্প শিশু বিশেষজ্ঞ, `epilepsy` স্নায়ু বিশেষজ্ঞ।
2. ৫ থেকে ৮ জন সাধারণ মানুষ: গ্রাম ও শহর, তরুণ ও বয়স্ক, কম পড়া। তিন প্রশ্ন: কী বুঝলেন? কোথায় অস্বস্তি লাগল? কার কাছে যাবেন? কারও নাম বা ভিডিও রাখবেন না।
3. জরুরি নম্বর সেদিন ফোন করে বা সরকারি পাতায় মিলিয়ে তারিখ।
4. `clinical: PASSED` লিখতে পারবেন শুধু সেই বিশেষজ্ঞের নাম ও তারিখ পেলে। এজেন্ট নিজে কখনো নয়।
5. **মালিকের শেষ হ্যাঁ ছাড়া প্রকাশ নয়।**

---

## ১৬. Tool, প্রযুক্তি, খরচ

সবই শূন্য টাকা। "আছে" মানে repo-তে বা [needs.md](needs.md)-এ আগে থেকেই লেখা।

| কাজ | Tool | Licence | কোথায় লাগে | অবস্থা |
|---|---|---|---|---|
| অ্যাপ | React 19, Vite 8, TypeScript 7, Three.js 0.188 | MIT / Apache-2.0 | সব | আছে |
| ব্রাউজার পরীক্ষা | Playwright, Vitest | Apache-2.0 / MIT | সব ধাপ | আছে |
| মানুষ | MakeHuman আর Blender-এর MPFB | output CC0 | ৭ | আছে; skin pack ০১, ০২ ও hair ০১ CC0; hair ০২, ০৩ CC BY, নাম দিতে হবে [S5] |
| আঁকা, কাপড়, আলো | Blender LTS (needs.md-এ ৪.৫; নতুন LTS ৫.২ [S6]) | GPL, ছবি আপনার | ৬, ৭ | মালিক বলেছেন বসানো আছে (২৫ ডিসেম্বর) |
| শরীর | BodyParts3D (human-atlas-এর সাজানো ফাইল) | CC BY 4.0, নাম দিতে হবে [S7] | ৪ | আছে |
| নারী অঙ্গ, ফুসফুস | HuBMAP / HRA | assets-and-licences.md দেখুন | ৪ | আছে |
| texture, আকাশের আলো | Poly Haven, ambientCG | CC0 | ৬ | নামানোর আগে ফাইলের পাতায় licence মিলিয়ে নিন |
| ভিডিও | FFmpeg | LGPL/GPL, অ্যাপে ঢোকে না | ৬ | মালিক বলেছেন বসানো আছে (২৫ ডিসেম্বর) |
| ঠোঁট | Rhubarb Lip Sync, Blender add-on | MIT | ৭ | ঐচ্ছিক |
| ফোনে মাপ | adb, `chrome://inspect` | বিনামূল্যে | ০, ১, ৬ | skill `test-on-phone` |
| অনেক ছবি আঁকা | SheepIt render farm | নিজের PC দিয়ে point জমিয়ে | ৮ | account লাগে, তাই মালিকের সিদ্ধান্ত; ফাইল অন্যের PC-তে যায় |

**নেবেন না:** ElevenLabs (free plan-এর audio অ্যাপে চলে না, লিখিত অনুমতি নেই), Bengali TTS model যার বক্তা অজানা বা licence NonCommercial, paid asset store, game engine বদল।

## ১৭. Skill

আগে থেকে আছে, ধাপে ব্যবহার করুন: `body` (৪), `make-person` (৭), `make-place` (৬), `make-story` (৫), `polish-scene` (৭, ৮), `fix-checks` (সব), `test-on-phone` (০, ১, ৬)।

তিনটা নতুন, ২৫ ডিসেম্বর বানানো হয়েছে, আবার বানাতে হবে না। Antigravity `.agents/skills/<নাম>/SKILL.md` নিজে পড়ে; বানানোর পর `/skills reload` [S9]।

`.agents/skills/phone-speed/SKILL.md`

```markdown
---
name: phone-speed
description: Measures and fixes slow 3D on a phone. Use when a scene is slow, hot, or freezes, or after adding anything to a scene.
---

# Phone speed

Plan: [step 1](../../../docs/implementation-plan.md).

1. Measure first: same phone, same line, 60 seconds, both qualities. Write it in docs/scene-measure.md.
2. Look for the cause in this order: resolution, triangles in frame, draw calls, shadows, new shaders compiled mid-scene.
3. Change one thing. Measure again. No gain, put it back.
4. Never switch `shadowMap.enabled` or the model files while a scene plays.

**Done when** the same line runs at 30 frames a second or more, and the number is written down.
```

`.agents/skills/plate-scene/SKILL.md`

```markdown
---
name: plate-scene
description: Turns the room of a story scene into a drawn picture with depth, with the people still live 3D over it. Use for step 6 and 8 of the implementation plan, or when a place is too heavy for a phone.
---

# Plate scene

Plan: [step 6](../../../docs/implementation-plan.md).

1. `node tools/plates.mjs <place>` draws colour and depth for every view the stories use.
2. Set `picture: 'plate'` in tools/content/<story>.source.mjs, then `npm run content`.
3. Put live and plate side by side, tall phone frame. Check: feet touch the floor, a table in front hides the legs, light comes from the same side.
4. Keep `live` when the room bends, is touched, or the camera walks.

**Done when** the owner cannot tell which is which, or likes the plate better.
```

`.agents/skills/body-layers/SKILL.md`

```markdown
---
name: body-layers
description: Adds or changes a layer, organ, muscle, bone, vessel or hormone path in the 3D body. Use for step 4 of the implementation plan or when a feeling needs an organ the app does not show.
---

# Body layers

Plan: [step 4](../../../docs/implementation-plan.md). Facts: [body guide](../../../docs/body-guide.md).

1. Is it in BodyParts3D? Add its ids to a group in tools/assets/groups.json, asset `layers`, and build.
2. If it is not there, draw a path with `FlowPath` and say in its info that it is drawn.
3. Name, term, info and a source opened today go in src/content/anatomy.json.
4. Look at it in all four body ages, front and back, light quality.

**Done when** the part sits right in four ages, has a source, and the home page still does not load the file.
```

**একটা ছোট rule**, `.agents/rules/final-plan.md`। `trigger` লাইন না থাকলে Antigravity ফাইলটা চুপচাপ বাদ দেয় [S9]:

```markdown
---
trigger: always_on
---
The order of work is in docs/implementation-plan.md. Do one step at a time, in that order. Never tick a step whose "পাস হবে যখন" lines you did not run yourself.
```

AGENTS.md এখনই ২১,৪০০ byte, আর এক rule ফাইলের সীমা ২৪,০০০ [S9]। তাই লম্বা নিয়ম ওখানে নয়, skill বা এই ফাইলে।

## ১৮. কী কী অসম্পূর্ণ

| কী | কোথায় মিটবে |
|---|---|
| ফোনের একটা fps-ও লেখা নেই | ০ |
| `children-away` ও `men`-এর ঘরে সিলিং ফ্যান, `low-mood`-এ ঝোলা বাল্ব | ১.১ |
| ফোন মাপ ছাড়াই ভারী মান নেয় | ১.২, ১.৩ |
| ৬১ গল্পে শুধু যন্ত্রের কণ্ঠ; সেরা কণ্ঠ বাছা হয় না | ২ |
| লম্বা তালিকার পাতা, ৪৬ অনুভূতি ও ২৪ পথ লুকানো | ৩ |
| পা, হাত-পায়ের পেশি, লিভার, অগ্ন্যাশয়, প্লীহা, হাত-পায়ের রক্তনালি নেই | ৪ |
| ১৫টা পথ কোনো গল্পে নেই; ভেতরে সময় ১১% | ৪, ৫ |
| পাশাপাশি শান্ত ও ভীত শরীর (দ্বিতীয় `BodyShell`) | ৪-এর শেষে, ফোনে ৩০ fps থাকলে |
| গল্পের ক্রম এলোমেলো, উপমা বেশি | ৫ |
| পরিবেশ ভারী আর খেলনার মতো | ৬, ৮ |
| ৫টা ভাব, টুপির মতো চুল, ছেঁড়া কাপড়, একই শরীর | ৭ |
| ব্রাউজারের ৫০-এর বেশি পরীক্ষা চালানো হয়নি; গল্পের পাতা ও প্রথম খোলার ২টা ফেল | ধাপ ১-এর শুরুতে চালিয়ে কারণ বের করুন |
| GitHub-এর CI একবার চলে ফেল | ধাপ ১-এর পরে; account-এর billing হলে মালিক |
| হিন্দু, বৌদ্ধ, খ্রিস্টান ঘর, পাহাড়, হাওর, চা-বাগান, হিজড়া, রোহিঙ্গা জীবন | সেই জীবনের একজন পাঠক পেলে |
| বিশেষজ্ঞের যাচাই ০ / ৬২ | ৯ |

### পাতাগুলোর অমিল, কোনটা মানবেন

| অমিল | মানবেন |
|---|---|
| `now.md`: ৫৪ মুখ শেষ; অন্য পাতা: আগে রাকিব | মুখের ফাইল আছে, কিন্তু মান বাকি: ধাপ ৭ |
| কণ্ঠ "BLOCKED" বনাম "অনুমতি আছে" | নতুন কণ্ঠ বন্ধ: ধাপ ২.৩ |
| সিদ্ধান্ত ৩ "film নয়" বনাম মালিকের নতুন কথা "বাকিটা ভিডিও হলে চলবে" | নতুন কথা, ধাপ ৬-এর সীমায়। ধাপ ৬ পাস করলে [decisions.md](decisions.md)-এ নতুন সিদ্ধান্ত লিখুন |
| পুরনো থামা এজেন্টের সারি `now.md`-এ | আর কেউ ধরে নেই; পরের এজেন্ট মুছতে পারে |
| `requirements.md` পুরনো | প্রতি ধাপ শেষে তার সারি ঠিক করুন |

## ১৯. ঝুঁকি

| ঝুঁকি | চিহ্ন | কী করবেন |
|---|---|---|
| প্লেটে মানুষ আলগা লাগে | পা ভাসে, আলোর রং মেলে না | ছায়ার সমতল, ঘরের আলো থেকে মানুষের আলো |
| ৮ bit গভীরতায় কিনারা কাটা | টেবিলের ধারে দাঁত | ওই দৃশ্যে পুরো মাপের গভীরতা |
| video ফোনে আটকায় | কালো ছবি, loop-এ ঝাঁকি | ৬.৪-এর Range; না হলে স্থির প্লেট |
| পেশির স্তর দেখে কেউ ভয় পান | অস্বস্তি | নরম রং, প্রথম থাম চামড়া, "ঢেকে দিন" বোতাম |
| নতুন ভুল চিকিৎসার কথা | উৎস ছাড়া লাইন | `npm test` উৎস না থাকলে ফেল করায়; তবু উৎস খুলে পড়ুন |
| APK বড় হয় | > ১৮০ MB | কোণ কমান, পুরনো বিকল্প ছবি বাদ |
| সব একসঙ্গে বদলায় | কোনটা ভাঙল বোঝা যায় না | এক ধাপ, এক commit, `live` পথ থাকবে |

**নিরাপত্তা:** নতুন network অনুরোধ, permission, analytics কিছুই লাগে না। CSP `default-src 'self'` থাকবে; নিজের folder-এর video তাতেই চলে। Java-র নতুন অংশ শুধু অ্যাপের ভেতরের ফাইল পড়ে, `..` আটকানো আগের মতো। ফোনে নতুন করে জমা হয় শুধু গতির মান।
**গতি:** ধাপ ১ ও ৬ হালকা করে; ৪ ও ৭ ভার বাড়াতে পারে, তাই দুটোরই নিজের সীমা আছে।

## ২০. শুধু মালিক ঠিক করবেন

1. Libra কণ্ঠ থাকবে, নাকি স্বেচ্ছাসেবকের কণ্ঠ।
2. ফোনে debug APK।
3. নিচের bar-এর নতুন চার নাম (৩.১)।
4. ধাপ ৬-এর পরে সব গল্পে প্লেট, নাকি আগের মতো।
5. Z-Anatomy, SheepIt, MetaHuman: নেবেন কি না। না নিলে কিছু আটকায় না।
6. বিশেষজ্ঞ আর শেষ প্রকাশ।

## সুপারিশ

ওপরের ছকের ক্রমেই এগোন: ০ থেকে ৯। গতি (ধাপ ১) ঠিক হওয়ার আগে সুন্দর জিনিস যোগ করলে ফোন আরও ধীর হবে।

## ২১. উৎস

সব খোলা হয়েছে ২৪ ডিসেম্বর ২০২৬।

- **[S1]** কষ্টে থাকা মানুষের জন্য UI, Smashing Magazine, জুলাই ২০২৬ (লেখক নিজেই বলেন বেশির ভাগ যুক্তি, পরীক্ষা নয়): https://smashingmagazine.com/2026/07/designing-distressed-users-mental-health-apps-ui/
- **[S2]** মানসিক স্বাস্থ্য অ্যাপের সহমর্মী UX, Smashing Magazine, ফেব্রুয়ারি ২০২৬: https://smashingmagazine.com/2026/02/building-empathy-centred-ux-framework-mental-health-apps/
- **[S3]** ছোট ভাগে শেখা, Rey ও অন্যরা, ২০১৯, meta-analysis: https://www.doi.org/10.1007/S10648-018-9456-4
- **[S4]** uncanny valley, ২০২৫-এর review: https://www.frontiersin.org/articles/10.3389/fpsyg.2025.1625984/full ; বাস্তব মানুষ বানানোর শিল্পীদের পরামর্শ: https://blenderartists.org/t/critique-wanted-am-trying-to-work-towards-human-realism/1234735
- **[S5]** MakeHuman asset pack ও licence: https://static.makehumancommunity.org/assets/assetpacks.html
- **[S6]** Blender 5.2 LTS: https://www.blender.org/releases/5-2/ ; MPFB: https://extensions.blender.org/add-ons/mpfb/versions/ ; Rhubarb add-on: https://github.com/Premik/blender_rhubarb_lipsync_ng ; SheepIt: https://superrendersfarm.com/article/sheepit-render-farm-free-point-system-blender-users
- **[S7]** শরীরের মডেলের attribution: https://raw.githubusercontent.com/ashemag/human-atlas/master/public/ATTRIBUTION.md
- **[S8]** Android-এ Range-এর সমস্যা, অন্য অ্যাপের ফোরাম: https://forum.obsidian.md/t/bug-report-android-the-local-resource-server-ignores-the-end-of-a-range-request-and-its-own-headers-say-otherwise/117513 ; video আর Range: https://developer.chrome.com/docs/workbox/serving-cached-audio-and-video
- **[S9]** Antigravity কীভাবে rule ও skill পড়ে: https://antigravity.google/docs/customization-discovery/ ; https://portableagentcontext.com/docs/antigravity-rules/
- **[S10]** ফোনে three.js, ফোরাম: মান ওঠানো-নামানো https://discourse.threejs.org/t/adaptive-pixel-ratio-on-phones-step-up-only-what-the-device-sustains/96534 ; মোবাইলের অভ্যাস https://discourse.threejs.org/t/what-are-your-best-practices-for-keeping-three-js-scenes-performant-on-mobile-devices/95775
- **[S11]** ওয়েবে পুরো শরীরের atlas যাঁরা বানিয়েছেন (স্তর, অংশ মেলানো, দরকারে আঁকা): https://discourse.threejs.org/t/learnanatomy3d-interactive-human-anatomy-atlas-2-900-structures/95449 ; https://discourse.threejs.org/t/3d-anatomy-atlas-an-anatomy-atlas-as-a-web-component-from-svitylo/95045
- **[S12]** Android-এর কণ্ঠ বাছাই: https://developer.android.com/reference/android/speech/tts/Voice

## পরিশিষ্ট ক: শরীরের ২৩টা নতুন দল

`tools/assets/groups.json`-এর `assets`-এ `"layers"` নামে। `ids` হলো BodyParts3D-র অংশের নাম, `ratio` কতটা ত্রিভুজ থাকবে। **[পরীক্ষিত: এই তালিকা দিয়েই ওপরের দুই ফাইল বানানো]**

```json
"layers": [
  {"node": "leg-bones", "ids": ["FJ3259", "FJ3260", "FJ3275", "FJ3282", "FJ3365", "FJ3366", "FJ3381", "FJ3387"], "ratio": 0.94, "occ": "self"},
  {"node": "foot-bones", "ids": ["FJ3179", "FJ3180", "FJ3181", "FJ3182", "FJ3185", "FJ3189", "FJ3190", "FJ3191", "FJ3192", "FJ3195", "FJ3241", "FJ3244", "FJ3247", "FJ3250", "FJ3253", "FJ3256", "FJ3258", "FJ3264", "FJ3266", "FJ3267", "FJ3270", "FJ3271", "FJ3280", "FJ3293", "FJ3294", "FJ3295", "FJ3298", "FJ3300", "FJ3301", "FJ3302", "FJ3305", "FJ3307", "FJ3308", "FJ3310", "FJ3311", "FJ3312", "FJ3315", "FJ3319", "FJ3320", "FJ3321", "FJ3324", "FJ3328", "FJ3329", "FJ3351", "FJ3353", "FJ3355", "FJ3357", "FJ3359", "FJ3360", "FJ3364", "FJ3370", "FJ3372", "FJ3373", "FJ3376", "FJ3377", "FJ3385"], "ratio": 0.14, "occ": "self"},
  {"node": "muscles-hip", "ids": ["FJ1416", "FJ1416M", "FJ1417", "FJ1417M", "FJ1418", "FJ1418M", "FJ1419", "FJ1419M", "FJ1420", "FJ1420M", "FJ1422", "FJ1422M", "FJ1425", "FJ1425M", "FJ1426", "FJ1426M", "FJ1428", "FJ1428M", "FJ1431", "FJ1431M", "FJ1432", "FJ1432M", "FJ1438", "FJ1438M"], "ratio": 0.22, "occ": "self"},
  {"node": "muscles-thigh", "ids": ["FJ1395", "FJ1395M", "FJ1401", "FJ1401M", "FJ1402", "FJ1402M", "FJ1403", "FJ1403M", "FJ1404", "FJ1404M", "FJ1421", "FJ1421M", "FJ1427", "FJ1427M", "FJ1433", "FJ1433M", "FJ1434", "FJ1434M", "FJ1435", "FJ1435M", "FJ1436", "FJ1436M", "FJ1441", "FJ1441M", "FJ1442", "FJ1442M", "FJ1443", "FJ1443M", "FJ1444", "FJ1444M"], "ratio": 0.33, "occ": "self"},
  {"node": "muscles-calf-foot", "ids": ["FJ1383", "FJ1383M", "FJ1384", "FJ1384M", "FJ1385", "FJ1385M", "FJ1386", "FJ1386M", "FJ1387", "FJ1387M", "FJ1388", "FJ1388M", "FJ1389", "FJ1389M", "FJ1390", "FJ1390M", "FJ1391", "FJ1391M", "FJ1393", "FJ1393M", "FJ1394", "FJ1394M", "FJ1396", "FJ1396M", "FJ1397", "FJ1397M", "FJ1398", "FJ1398M", "FJ1399", "FJ1399M", "FJ1400", "FJ1400M", "FJ1405", "FJ1405M", "FJ1406", "FJ1406M", "FJ1407", "FJ1407M", "FJ1408", "FJ1408M", "FJ1409", "FJ1409M", "FJ1410", "FJ1410M", "FJ1411", "FJ1411M", "FJ1412", "FJ1412M", "FJ1413", "FJ1413M", "FJ1414", "FJ1414M", "FJ1415", "FJ1415M", "FJ1429", "FJ1429M", "FJ1430", "FJ1430M", "FJ1437", "FJ1437M", "FJ1439", "FJ1439M", "FJ1440", "FJ1440M", "FJ1445", "FJ1445M"], "ratio": 0.17, "occ": "self"},
  {"node": "muscles-forearm-hand", "ids": ["FJ1466", "FJ1466M", "FJ1469", "FJ1469M", "FJ1470", "FJ1470M", "FJ1472", "FJ1472M", "FJ1473", "FJ1473M", "FJ1474", "FJ1474M", "FJ1475", "FJ1475M", "FJ1481", "FJ1481M", "FJ1482", "FJ1482M", "FJ1483", "FJ1483M", "FJ1484", "FJ1484M", "FJ1485", "FJ1485M", "FJ1487", "FJ1487M", "FJ1489", "FJ1489M", "FJ1490", "FJ1490M", "FJ1491", "FJ1491M", "FJ1492", "FJ1492M", "FJ1493", "FJ1493M", "FJ1494", "FJ1494M", "FJ1495", "FJ1495M", "FJ1496", "FJ1496M", "FJ1497", "FJ1497M", "FJ1498", "FJ1498M", "FJ1499", "FJ1499M", "FJ1501", "FJ1501M", "FJ1502", "FJ1502M", "FJ1503", "FJ1503M", "FJ1505", "FJ1505M", "FJ1509", "FJ1509M", "FJ1510", "FJ1510M", "FJ1511", "FJ1511M", "FJ1514", "FJ1514M", "FJ1515", "FJ1515M", "FJ1516", "FJ1516M", "FJ1517", "FJ1517M", "FJ1518", "FJ1518M"], "ratio": 0.14, "occ": "self"},
  {"node": "muscles-upper-arm", "ids": ["FJ1467", "FJ1467M", "FJ1468", "FJ1468M", "FJ1477", "FJ1477M", "FJ1478", "FJ1478M", "FJ1479", "FJ1479M", "FJ1480", "FJ1480M", "FJ1486", "FJ1486M", "FJ1488", "FJ1488M", "FJ1512", "FJ1512M", "FJ1513", "FJ1513M"], "ratio": 0.41, "occ": "self"},
  {"node": "muscles-back", "ids": ["FJ1500", "FJ1500M", "FJ1506", "FJ1506M", "FJ1507", "FJ1507M", "FJ1508", "FJ1508M", "FJ1520", "FJ1520M", "FJ1521", "FJ1521M", "FJ1522", "FJ1522M", "FJ1524", "FJ1524M", "FJ1525", "FJ1525M", "FJ1526", "FJ1526M", "FJ1527", "FJ1527M", "FJ1528", "FJ1528M", "FJ1533", "FJ1533M", "FJ1534", "FJ1534M", "FJ1535", "FJ1535M", "FJ1536", "FJ1536M", "FJ1537", "FJ1537M", "FJ1538", "FJ1538M", "FJ1539", "FJ1539M", "FJ1540", "FJ1540M", "FJ1541", "FJ1541M", "FJ1542", "FJ1542M", "FJ1543", "FJ1543M", "FJ1544", "FJ1544M", "FJ1545", "FJ1545M", "FJ1546", "FJ1546M", "FJ1547", "FJ1547M", "FJ1548", "FJ1548M", "FJ1549", "FJ1549M", "FJ1550", "FJ1550M", "FJ1551", "FJ1551M", "FJ1552", "FJ1552M", "FJ1553", "FJ1553M", "FJ1554", "FJ1554M"], "ratio": 0.07, "occ": "self"},
  {"node": "muscles-chest", "ids": ["FJ1446", "FJ1446M", "FJ1447", "FJ1447M", "FJ1456", "FJ1456M", "FJ1459", "FJ1459M", "FJ1460", "FJ1460M", "FJ1464", "FJ1464M"], "ratio": 0.13, "occ": "self"},
  {"node": "muscles-belly", "ids": ["FJ1448", "FJ1452", "FJ1452M"], "ratio": 0.08, "occ": "self"},
  {"node": "liver", "ids": ["FJ1858", "FJ2409", "FJ2816", "FJ2818", "FJ2819", "FJ2820", "FJ2821", "FJ2822", "FJ2823", "FJ2824", "FJ3094"], "ratio": 0.11, "occ": "self"},
  {"node": "gallbladder", "ids": ["FJ2817", "FJ3079", "FJ3080"], "ratio": 0.68, "occ": "self"},
  {"node": "pancreas", "ids": ["FJ2629"], "ratio": 0.66, "occ": "self"},
  {"node": "spleen", "ids": ["FJ2561"], "ratio": 1, "occ": "self"},
  {"node": "thymus", "ids": ["FJ3150", "FJ3151"], "ratio": 0.94, "occ": "self"},
  {"node": "gullet", "ids": ["FJ2563"], "ratio": 1, "occ": "self"},
  {"node": "tongue", "ids": ["FJ2761"], "ratio": 1, "occ": "self"},
  {"node": "salivary-glands", "ids": ["FJ2765", "FJ2766", "FJ2767", "FJ2768"], "ratio": 1, "occ": "self"},
  {"node": "ears", "ids": ["FJ2811"], "ratio": 1, "occ": "self"},
  {"node": "ureters", "ids": ["FJ3144", "FJ3146", "FJ3148"], "ratio": 0.8, "occ": "self"},
  {"node": "male-organs", "ids": ["FJ3132", "FJ3133", "FJ3134", "FJ3135", "FJ3136", "FJ3137", "FJ3138", "FJ3139", "FJ3140", "FJ3141", "FJ3142", "FJ3143"], "ratio": 0.23, "occ": "self"},
  {"node": "arteries-limbs", "ids": ["FJ2055", "FJ2057", "FJ2063", "FJ2065", "FJ2073", "FJ2074", "FJ2078", "FJ2085", "FJ2086", "FJ2087", "FJ2091", "FJ2130", "FJ2143", "FJ2158", "FJ2169", "FJ2170", "FJ2172", "FJ2195", "FJ2216", "FJ2219", "FJ2225", "FJ2227", "FJ2242", "FJ2258", "FJ2268", "FJ2271", "FJ2277", "FJ2279", "FJ2294", "FJ2310", "FJ2314", "FJ2332", "FJ2342", "FJ2363", "FJ3464", "FJ3466", "FJ3468", "FJ3565", "FJ3567", "FJ3569"], "ratio": 0.17, "occ": "none"},
  {"node": "veins-limbs", "ids": ["FJ2097", "FJ2099", "FJ2102", "FJ2103", "FJ2117", "FJ2118", "FJ2121", "FJ2132", "FJ2135", "FJ2144", "FJ2145", "FJ2171", "FJ2173", "FJ2176", "FJ2183", "FJ2184", "FJ2187", "FJ2188", "FJ2189", "FJ2190", "FJ2193", "FJ2194", "FJ2200", "FJ2201", "FJ2202", "FJ2217", "FJ2218", "FJ2220", "FJ2234", "FJ2244", "FJ2260", "FJ2269", "FJ2270", "FJ2272", "FJ2286", "FJ2296", "FJ2312", "FJ2313", "FJ2341", "FJ3465", "FJ3469", "FJ3470", "FJ3471", "FJ3482", "FJ3484", "FJ3486", "FJ3522", "FJ3523", "FJ3524", "FJ3566", "FJ3568", "FJ3570", "FJ3571", "FJ3572", "FJ3583", "FJ3587", "FJ3607", "FJ3608", "FJ3609"], "ratio": 0.08, "occ": "none"}
]
```
