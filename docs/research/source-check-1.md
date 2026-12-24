# Source check, first half: records 1 to 343

Done 2026-12-24. Every one of the first 343 records of [`src/content/evidence.json`](../../src/content/evidence.json), in file order: does the page open, and does it say what the lines that cite it say? The rest is in `source-check-2.md`.

**Nothing here is a clinical review.** An agent compared words with words. The pages were read with a tool that fetches a page and answers questions about it; the danger items were opened twice. "Matches" verdicts were not all read a second time.

| Result | Records |
|---|---|
| Matches | 261 |
| Partly: the page is real, but at least one line said more than it, or something else | 81 |
| Says the opposite | 0 |
| Not checked, the page would not open | 1 |

## An expert should look first at

1. **When to call 999:** chest pain, fainting, no normal breathing, overdose: `breakup`, `gambling`, `grief`, `attraction`, `first-minutes`, `coming-back`, `when-to-go`, the chest sign in `inside.json`. "Push on the chest if there is no breathing" is new in `coming-back`.
2. **Talk of suicide:** ask straight, stay, never alone (`gambling`, `voices`, `first-minutes`, `when-to-go`).
3. **After a birth:** mother and baby are never left alone in an emergency. The source is written for hospital staff (`when-to-go`, `postpartum`).
4. **Medicines:** how long an OCD medicine takes (`ocd`), never stopping alone.
5. **Shaking that is not epilepsy** (`jinn-or-fit`): what the family does before a doctor has said which it is.
6. **`body-pain`:** another doctor's opinion is allowed, but not one test after another.

**A lawyer:** the Domestic Violence Act 2010 stands on the law site, but a new ordinance was approved on 2026-01-29 and is not in its lists; an amendment of the Child Marriage Act 2017 was being drafted in June 2026; the gambling law is now Act 98 of 2026; the legal aid page does not name dower, maintenance or custody.

## Already corrected, because someone could be hurt

| Where | What it says now | Commit |
|---|---|---|
| `breakup` br-body-6 and one option, `gambling` gm-body-5, `attraction` tn-ting-7, `grief` gr-body-6, chest sign in `inside.json` | Chest pain that does not stop is 999 at once, not "a doctor first" | `0afad3f` |
| `first-minutes` fm-faint-2 | On the side only while breathing is normal | `0afad3f` |
| `coming-back` cb-again-6 | No breathing: push on the chest; never alone | `0afad3f` |
| `body-pain` scene 9 | Papers in one file; another doctor's opinion is allowed | `0afad3f` |

## To fix

139 corrections, each a few words or a better source, are listed in `tools/review/source-fixes.json`. Already in, 2026-12-24: `after-flood`, `body-pain`, `gambling`, `grief`, `hurt-at-home`, `online-threat`, `storm-inside`, `two-mirrors`, `voices`, `when-to-go`, `wife-left-home`, `practice.json`. **Whoever holds a file puts them in with one command:**

```sh
node tools/review/source-fixes.mjs                 # what is still open
node tools/review/source-fixes.mjs ocd grief       # these stories; also inside.json, anatomy.json, body-scenes.json, problems.mjs
npm run content && npm run specs && npm run sheets && npm run register && node tools/content/problems.mjs
```

It changes words and source ids, never a cue, and is safe to run twice. A line reworded since is printed, not touched: correct it by hand from the table. The whole set was tried at once on a copy of `89ff853`: typecheck, 1097 tests and build green. When nothing is open, delete the script and its list.

"+" is a source added; where no new wording is given the words stay.


**after-divorce**

| Line | Now | New |
|---|---|---|
| `tl-help-4` | দেনমোহর, ভরণপোষণ বা সন্তানের কাগজ নিয়ে প্রশ্ন? | +`bd-legal-aid-2000` |
| `after-divorce` | দেনমোহর, ভরণপোষণ বা সন্তানের বিষয়ে সরকারি পরামর্শের ফোন, ১৬৬৯৯। | +`bd-legal-aid-2000` |

**after-flood**

| Line | Now | New |
|---|---|---|
| `after-flood` | বিপদে হৃৎপিণ্ড ও শ্বাস দ্রুত করে। | বিপদে হৃৎপিণ্ড দ্রুত করে, শ্বাসনালি খুলে দেয়।  |
| `af-help-3` | না দেখালে বছরের পর বছর থাকে। | না দেখালে বছরের পর বছর থাকতে পারে।  |
| `af-body` | উপকূলের অনেকে এমন বলেছেন | উপকূলের কেউ কেউ এমন বলেছেন  |
| `af-belief-4` | লজ্জায় অনেকে কষ্টের কথা বলেন না। | লজ্জায় কেউ কেউ কষ্টের কথা বলেন না।  |
| `af-bag-2` | আগে একটা ধীর শ্বাস। ছাড়ুন লম্বা করে। | +`cntw-panic-2020` |

**after-trauma**

| Line | Now | New |
|---|---|---|
| `at-now-4` | এখনকার একটা জিনিস ধরলেই তখনটা একটু সরে। | এখনকার একটা জিনিস ধরলে তখনটা একটু সরতে পারে।  |

**all-eyes**

| Line | Now | New |
|---|---|---|
| `ae-brain-3` | জানা লাইনও হারিয়ে যায়। | জানা লাইনও মনে না আসতে পারে। +`shields-2017` |

**anger**

| Line | Now | New |
|---|---|---|
| `an-home-3` | সে শুধু চিৎকারটা শোনে। | +`nspcc-emotional` |
| `q2` | সে দিনের গল্প জানে না। তাই পরে বলা দরকার | +`nspcc-emotional` |

**before-marriage**

| Line | Now | New |
|---|---|---|
| `bm-young-3` | শরীর আর মনের কষ্ট বাড়ে। | শরীর আর মনের কষ্টের ঝুঁকিও বাড়ে।  |

**bipolar**

| Line | Now | New |
|---|---|---|
| `bi-body-2` | খাওয়ার কথা মনে থাকে না। | ঘুমের কথা মনে থাকে না।  |
| `bi-beside` | কম আলো, কম কথা, পাশে একজন। এটাই তখন বড় সাহায্য। | তর্ক নয়, পাশে একজন, ঘুম আর খাওয়ায় একটু সাহায্য।  |
| `bi-belief-5` | দোয়া মনে জোর দিতে পারে। | দোয়া চলতে পারে।  |

**body-pain**

| Line | Now | New |
|---|---|---|
| `bp-inside-2` | ভেতরের তার সব ঠিক। শুধু আওয়াজের চাবিটা ওপরে আটকে গেছে। | পরীক্ষায় বড় কিছু মেলেনি। আওয়াজের চাবিটা যেন ওপরে আটকে গেছে।  |
| `bp-beside` | বারবার আশ্বাসের চেয়ে এটা টেকে বেশি। | বারবার আশ্বাসের স্বস্তি বেশিক্ষণ টেকে না।  |

**carer**

| Line | Now | New |
|---|---|---|
| `cg-snap-3` | রাগে বুক, ঘাড়, মুখ গরম হয়ে ওঠে। | +`nhs-anger` |

**child-away**

| Line | Now | New |
|---|---|---|
| `cw-things lamp` | অন্ধকারের ভয় এ বয়সে অনেকের হয়। একটু আলো থাকলে দোষ নেই। | অন্ধকারের ভয় অনেক শিশুর হয়। একটু আলো রাখা যায়।  |
| `cw-outside` | ভয় দেখালে শিশু চুপ হয়ে যায়। তখন সত্যি বিপদ হলেও বলে না। | ভয় দেখালে শিশু চুপ হয়ে যেতে পারে। তখন সত্যি বিপদ হলেও না-ও বলতে পারে। +`nspcc-emotional` |
| `cw-safe-4` | একজন না শুনলে আরেকজনকে। | +`childline-bullying-help` |

**child-bride**

| Line | Now | New |
|---|---|---|
| `sf-thoughts-6` | কম বয়সে বিয়ে হওয়া অনেক মেয়েই এমন একা হয়ে যায়। | কম বয়সে বিয়ে হলে কোনো কোনো মেয়ে এমন একা হয়ে যেতে পারে।  |

**child-fear**

| Line | Now | New |
|---|---|---|
| `cf-onset-5` | এই বয়সে অনেক শিশুই অন্ধকারে ভয় পায়। | অনেক শিশুই অন্ধকারে ভয় পায়।  |
| `cf-bed doll` | চেনা জিনিসে আরাম লাগে। | টুনির এতে আরাম লাগে।  |
| `cf-doctor-4` | কথা, খেলা আর ছোট ছোট ধাপে চিকিৎসা হয়। বাবা-মাও শেখেন। | কথা বলে আর ছোট ছোট ধাপে চিকিৎসা হয়। বাবা-মাও সঙ্গে থাকেন। +`cdc-child-anxiety` |
| `cf-belief` | লজ্জা দিলে শিশু পরে আর বলে না। | লজ্জা দিলে শিশু পরে আর না-ও বলতে পারে।  |

**children-away**

| Line | Now | New |
|---|---|---|
| `ca-night-3` | ঘুম কম হলে মন সামান্য কথাতেও বেশি নড়ে ওঠে। | ঘুম কম হলে মন অল্পেই বেশি নড়ে উঠতে পারে। +`motomura-2013` |
| `ca-help-5` | ৪৫ বছরের আগে মাসিক বন্ধ হলেও ডাক্তারকে জানান। | +`nhs-early-menopause` |

**coming-back**

| Line | Now | New |
|---|---|---|
| `cb-brain-6` | চিকিৎসা আর সময়ে নতুন অভ্যাস তৈরি হয়। ডাকটা ফিকে হতে থাকে। | চিকিৎসা আর সময়ে নতুন অভ্যাস তৈরি হতে পারে। মস্তিষ্কও কিছুটা সামলে উঠতে পারে।  |
| `cb-steps again` | মাসের পর মাস যোগাযোগ রাখুন। | +`nida-principles-2018` |
| `cb-steps work` | দিনের কাজ, খেলা, ঘুমের সময়। ফাঁকা সময়টা ভরে ওঠে। | +`nida-principles-2018` |
| `cb-help-4` | যত আগে, তত ভালো। শরীর, কাজ, সম্পর্ক বাঁচানোর সুযোগ থাকে। | +`nida-principles-2018` |
| `cb-mother-2` | লজ্জায় সে আরও লুকায়। সাহায্য চাইতে দেরি হয়। | +`nida-stigma` |
| `cb-body` | শুধু এটুকু দেখে নিশ্চিত হওয়া যায় না। | +`frank-child` |
| `cb-belief-3` | মারধর চিকিৎসা নয়, অপরাধ হতে পারে। | +`bd-penal-hurt` +`dailystar-rehab-2020` |
| `cb-belief-6` | গায়ে হাত তুললে, সেখানে রাখবেন না। | গায়ে হাত তুললে, বেঁধে রাখলে, সেখানে রাখবেন না।  |

**exam-bullying**

| Line | Now | New |
|---|---|---|
| `eb-help-3` | কথা বলার চিকিৎসায় ভয়কে ছোট ছোট ভাগে সামলানো শেখা যায়। | +`cdc-child-anxiety` |
| `eb-night-1` | পড়া ছোট ছোট ভাগে। মাঝে একটু বিরতি। | +`nhs-exam-prep` |
| `eb-recall-5` | শ্বাসটা লম্বা করে ছাড়ো। | +`cntw-panic-2020` |
| `exam-bullying` | কাউকে বারবার অপমান করা, নাম বিকৃত করে ডাকা | +`childline-bullying-about` |

**gambling**

| Line | Now | New |
|---|---|---|
| `gm-help-7` | কেউ এমন বললে পাশে থাকুন, সরাসরি জিজ্ঞেস করুন | +`who-suicide` |
| `gm-steps-2` | টান ঢেউয়ের মতো। ওঠে, আবার নামে। | +`gho-urges` |
| `gm-belief-5` | তওবা, নামাজ, প্রার্থনা মনকে জোর দেয়। | তওবা, নামাজ, প্রার্থনায় অনেকে জোর পান।  |
| `gm-steps debts` | নতুন ধার দিয়ে পুরনো ধার নয়। | নতুন ধার নেওয়ার আগে কারও পরামর্শ নিন। +`moneyhelper-gambling` |
| `gm-wife` | আগে তালিকা, তারপর সরাসরি পাওনাদারকে। | আগে তালিকা, তারপর একসঙ্গে শোধের পরিকল্পনা।  |

**grief**

| Line | Now | New |
|---|---|---|
| `grief` | দুঃখ, রাগ, অসাড় লাগা, হাসি, সবই | দুঃখ, রাগ, অসাড় লাগা, ক্লান্তি, সবই  |

**hurt-at-home**

| Line | Now | New |
|---|---|---|
| `hm-belief` | হাসিতে যোগ দেবেন না। পরে একা বলুন, "ওটা ঠিক হয়নি।" | এটা ঠাট্টা নয়, নির্যাতনের চিহ্ন হতে পারে। পরে একা পেলে বলুন, "আপনার দোষ নয়। আমি শুনছি।"  |

**jinn-or-fit**

| Line | Now | New |
|---|---|---|
| `jf-aid jug` | শক্ত জিনিস সরে গেল। | +`cdc-seizure-aid` |
| `jf-belief` | সাড়া না দিলেও কথাটা কানে যেতে পারে। | +`ilae-pnes-voices` |
| `jf-doctor-1` | দরকারে মস্তিষ্কের তরঙ্গের পরীক্ষা হবে। | +`ninds-fnd` |
| `jf-close-3` | তবু অনেকের ধীরে ধীরে কমে। | তবু চিকিৎসা নিলে অনেকের কমে। +`ilae-pnes-voices` |
| `jf-belief-3` | দোয়া মনে শক্তি দেয়। চিকিৎসা পাশে পাশে চলুক। | দোয়া মনে শক্তি দেয় অনেককে। চিকিৎসাও পাশে পাশে চলুক।  |
| `jf-outside-6` | একবার এক স্কুলে একসঙ্গে অনেক মেয়ের হয়েছিল। ভিড় আর ভয়ে তা বেড়েছিল। | একবার এক স্কুলে একসঙ্গে অনেক মেয়ে অসুস্থ হয়েছিল, কেউ কেউ কাঁপছিল। ভিড় আর গুজবে তা বেড়েছিল।  |
| `jf-body` | আরও অনেকে এমনটাই বলেন। | আরও কেউ কেউ এমনটা বলেছেন।  |

**memory**

| Line | Now | New |
|---|---|---|
| `me-steps-2` | কম ঘুমে নতুন কথা মনে বসে না। | না ঘুমালে নতুন কথা মনে রাখা কঠিন হয়।  |
| `me-steps-1` | একটা লম্বা শ্বাস ছাড়ুন। | +`cntw-panic-2020` |

**men**

| Line | Now | New |
|---|---|---|
| `mn-sack-3` | চোয়াল শক্ত হয়ে থাকে। | +`nhs-tmd` |
| `mn-brain-1` | বুক দ্রুত চলে, পেশি শক্ত হয়। | +`apa-stress` |
| `mn-doctor-5` | চুপ থাকলে কষ্ট লুকায়, কমে না। তাই দেরি নয়। | চুপ থাকলে কষ্ট আড়ালে থাকে, সাহায্য আসতেও দেরি হয়। তাই দেরি নয়।  |

**nightmares**

| Line | Now | New |
|---|---|---|
| `dr-night-2` | নিজেকে বলুন, এটা স্বপ্ন ছিল। | +`forthvalley-nightmares` |
| `dr-night-1` | আগে আলো জ্বালান। | +`forthvalley-nightmares` |
| `dr-night-3` | আরও আস্তে ছাড়ুন। | +`cntw-panic-2020` |
| `dr-night-4` | রোজ একই সময়ে শোয়া, আর তার আগে একটু শান্ত সময়। | রোজ একই সময়ে ওঠা, আর শোয়ার আগে একটু শান্ত সময়।  |

**ocd**

| Line | Now | New |
|---|---|---|
| `oc-doctor-4` | কাজ করতে কয়েক সপ্তাহ লাগে, নিজে বন্ধ করবেন না। | কাজ বুঝতে ১২ সপ্তাহও লাগতে পারে, নিজে বন্ধ করবেন না।  |
| `oc-belief-5` | চাইলে বিশ্বস্ত আলেমের সঙ্গেও কথা বলুন। | আলেমের সঙ্গে কথা বলা যায়, তবে একই প্রশ্ন বারবার নয়।  |

**old-age**

| Line | Now | New |
|---|---|---|
| `oa-outside` | পরীক্ষা নিলে মানুষ লজ্জা পান, গুটিয়ে যান। | পরীক্ষার মতো লাগলে মানুষ অস্থির হতে পারেন, কষ্টও পেতে পারেন।  |

**online-threat**

| Line | Now | New |
|---|---|---|
| `ot-help-1` | বিপদ কমলেও ভয়টা শরীরে কিছুদিন থেকে যেতে পারে। | +`nimh-ptsd` |
| `ot-outside-7` | পেটব্যথা, রাগ, কান্না দিয়ে বোঝায়। | +`nhs-child-anxiety-disorders` |

**panic-attack**

| Line | Now | New |
|---|---|---|
| `settle-3` | পরে ক্লান্তও লাগতে পারে। | +`hse-panic` |
| `adrenaline-3` | একই মানুষেরও একেক সময় একেক রকম হতে পারে। | চাপের ধরন আলাদা হলে সাড়াও আলাদা হতে পারে।  |
| `loop-5` | তাতে শরীরের অনুভূতি আরও জোরালো হয়, আর চক্রটি ঘুরতে থাকে। | +`cntw-panic-2020` |
| `loop-4` | এই চিন্তায় ভয় আরও বাড়ে। | +`cntw-panic-2020` |

**panic-inside**

| Line | Now | New |
|---|---|---|
| `in-thoughts-5` | সেই ভয় আবার ধড়ফড় বাড়ায়। | +`cntw-panic-2020` |

**phobia**

| Line | Now | New |
|---|---|---|
| `ph-needle-3` | আগেই বলেছেন, ভালো করেছেন। আপনি শুয়ে নিন। | +`bhf-needles` |
| `ph-needle-4` | তাহলে পড়ে গিয়ে চোট লাগে না। | তাহলে পড়ে গিয়ে চোট লাগার ভয় কমে। +`bhf-needles` |

**postpartum**

| Line | Now | New |
|---|---|---|
| `pp-why-2` | এই হঠাৎ বদল কারও কারও মনেও বড় ঢেউ তোলে। | এই হঠাৎ বদল কারও কারও মনেও বড় ঢেউ তুলতে পারে।  |

**practice**

| Line | Now | New |
|---|---|---|
| `pc-breath-3` | তার চেয়ে ধীরে ছাড়ুন। | +`cntw-panic-2020` |
| `pc-careful-4` | বুকে ব্যথা বা হঠাৎ শ্বাসকষ্টে চর্চা নয়, এখনই চিকিৎসা। | +`nhs-chest-pain` |
| `pc-worry-3` | কাল বিকেলে দশ-পনেরো মিনিট | কাল একটা সময়ে দশ-পনেরো মিনিট  |
| `pc-sleep-2` | সন্ধ্যার পরে চা, কফি, সিগারেট নয়। | বিকেলের পরে চা, কফি, সিগারেট নয়।  |
| `pc-walk-1` | মন ভালো হলে হাঁটব, এই অপেক্ষা লম্বা হয়। | +`elft-ba` |
| `pc-walk-2` | উল্টোটা করুন। আগে একটু হাঁটা, মন পরে আসে। | +`elft-ba` |

**pregnancy**

| Line | Now | New |
|---|---|---|
| `pr-say-4` | ভয়টা মুখে আনলে মনের ভার একটু নামে। | ভয়টা মুখে আনলে মনের ভার একটু নামতে পারে।  |
| `pr-outside` | পাশে থাকা কাজে দেয়। গ্রামের মায়েদের গবেষণাতেও তা-ই দেখা গেছে। | পাশে থাকলে ভরসা মেলে। গ্রামের গবেষণায়, ঘরের কাজে সাহায্য পাওয়া মায়েদের উদ্বেগ কম দেখা গেছে।  |
| `pregnancy` | শরীরের সঙ্গে মনেরও। | +`nhs-preg-mind` |
| `pr-brain-5` | মস্তিষ্ক খারাপটাই আগে আঁচ করে। | মস্তিষ্কের ভয়ের জায়গা বেশি সাড়া দেয়। +`motomura-2013` |

**voices**

| Line | Now | New |
|---|---|---|
| `vo-body-5` | মস্তিষ্ক খারাপটাই আগে আঁচ করে। | মস্তিষ্কের ভয়ের জায়গা বেশি সাড়া দেয়। +`motomura-2013` |

**quiet-child**

| Line | Now | New |
|---|---|---|
| `qc-why-3` | কথা বলতে মস্তিষ্কের কয়েকটা জায়গা একসঙ্গে কাজ করে। | কথা বলতে মস্তিষ্কের আলাদা জায়গা আছে। বাকি অংশও সঙ্গে কাজ করে।  |

**recovery**

| Line | Now | New |
|---|---|---|
| `rc-marriage-2` | মনের অসুখ থাকা বেশির ভাগ মানুষেরই বিয়ে হয়। পাশের দেশের গবেষণা এটাই বলে। | অসুখ খুব গুরুতর না হলে, মনের অসুখ থাকা বেশির ভাগ মানুষেরই বিয়ে হয়। পাশের দেশের একটা লেখা এটাই বলে।  |

**storm-inside**

| Line | Now | New |
|---|---|---|
| `ji-body-4` | তখনই গুছিয়ে ভাবা সবচেয়ে কঠিন। | তখন গুছিয়ে ভাবা কঠিন হয়।  |

**therapies**

| Line | Now | New |
|---|---|---|
| `th-small-3` | উল্টোটা করে দেখা হয়। আগে ছোট কাজ, মন আসে পরে। | +`elft-ba` |
| `th-small-5` | না পারলে ধাপটা আরও ছোট করুন। আপনার দোষ নয়। | +`elft-ba` |

**two-homes**

| Line | Now | New |
|---|---|---|
| `tw-body` | না গেলে বা গিলতে ব্যথা হলে ডাক্তার দেখান। | +`nhs-indigestion` |

**two-mirrors**

| Line | Now | New |
|---|---|---|
| `kb-mother-6` | ভালো করেছিস, দোষ তোর নয়। | +`childline-bullying-about` |
| `kb-help-5` | কারও ছোঁয়া বা কথায় খারাপ লাগলে, সেটা তোমার দোষ নয়। | +`childline-sexual-abuse` |

**when-to-go**

| Line | Now | New |
|---|---|---|
| `wg-now-5` | গাড়ি আগে পেলে তাতেই যান। | গাড়ি আগে পেলে কাউকে সঙ্গে নিয়ে তাতেই যান। নিজে চালাবেন না। +`nhs-heart-attack` |
| `wg-mother-6` | মা আর বাচ্চার সঙ্গে একজন থাকুন, সারাক্ষণ। | +`gmmh-perinatal-emergency` |

**wife-left-home**

| Line | Now | New |
|---|---|---|
| `wl-night-5` | ঘুম না হলে মগজ সামনের বিপদকে বড় করে দেখে। | ঘুম না হলে মগজের ভয়ের জায়গা বেশি সাড়া দেয়।  |
| `wife-left-home` | আর এটা রোগের নাম নয়। | আর প্রায় সবারই কখনো না কখনো হয়।  |
| `wl-steps-3` | আগে একটা লম্বা শ্বাস। জোর করে নয়, আরাম করে। | +`cntw-panic-2020` |

**inside.json**

| Line | Now | New |
|---|---|---|
| `inside.json` | আস্তে ছাড়ুন, যত লম্বা আরাম লাগে। | +`cntw-panic-2020` |
| `inside.json` | জোরে টানবেন না। ঠোঁট গোল করে আস্তে ছাড়ুন। | জোরে টানবেন না। মুখ দিয়ে আস্তে ছাড়ুন।  |
| `inside.json` | পেটে হাত রেখে আস্তে শ্বাস ছাড়ুন। অল্প অল্প খান। | পেটে হাত রেখে আস্তে শ্বাস ছাড়ুন।  |
| `inside.json` | মস্তিষ্ক সতর্ক। ব্যথার খবর বড় হয়ে লাগে। | মস্তিষ্ক সতর্ক। শরীরের দিকে মন বেশি যায়।  |
| `inside.json` | মনে হয় এই শেষ। শরীরের খবরই ভয় বাড়ায়। | +`cntw-panic-2020` |
| `inside.json` | শরীর শেখে: ধড়ফড় মানেই বিপদ নয়। | +`khalsa-2018` |
| `inside.json` | ক্লান্ত লাগে। কখনো একটু কান্না আসে। | কমে এলে ক্লান্ত লাগতে পারে। +`hse-panic` |
| `inside.json` | চিন্তাটা আবার দেখুন: প্রমাণ কী? আর কী হতে পারে? | +`nhs-reframing` |
| `inside.json` | রোজ ব্যথার ওষুধ খেলেও মাথা ধরে। | বেশি ব্যথার ওষুধ খেলেও মাথা ধরতে পারে।  |
| `inside.json` | মাথায় পানি ঢালেন, তেল দেন, কথায় রেগে যান। | একা থাকতে চান, কথায় রেগে যান।  |
| `inside.json` | তুমি আমার সঙ্গে আছ। এই গ্লাসটা ধরো, ঠান্ডা না? | +`childmind-dissociation` |
| `inside.json` | চুপ করে তাকিয়ে থাকেন, হাত দেখেন, আয়না দেখেন। | চুপ হয়ে যান, ডাকলে সাড়া কম দেন, নিজের মতো লাগে না। +`childmind-dissociation` |
| `inside.json` | বুকের ভেতর ধুপধাপ। কানেও শোনা যায়। | বুকের ভেতর ধুপধাপ। গলায় বা ঘাড়েও টের পাওয়া যায়।  |
| `inside.json` | একা থাকলে একটু আরাম। পরে আরও ফাঁকা। | একা থাকলে মনে হয় বাঁচলাম। পরে আরও ফাঁকা।  |
| `inside.json` | ভালো লাগার অপেক্ষা নয়। ছোট একটা কাজ আগে। | +`elft-ba` |
| `inside.json` | কী লাগছে, নাম জানে না। পেট ব্যথা বলে। | +`nhs-child-anxiety-disorders` |
| `inside.json` | পেটটা সত্যি ব্যথা করছে। কিছু নিয়ে ভয় লাগছে? | +`nhs-child-anxiety-disorders` |
| `inside.json` | অ্যাড্রিনালিন কমলে কাঁপুনিও কমে। | বিপদ কেটে গেলে শরীর আস্তে আগের মতো হয়।  |
| `inside.json` | চাপ চলতে থাকলে কর্টিসলও বাড়ে। | চাপ চলতে থাকলে কর্টিসলও বাড়তে পারে।  |
| `inside.json` | কেউ বিচার না করে পাশে থাকলে ঢেউ ছোট হয়। | কেউ বিচার না করলে ঢেউ ছোট থাকে।  |
| `inside.json` | পেট ধীর, খিদের খবর এলোমেলো। | +`apa-stress` |
| `inside.json` | ছাড়ার সময় হৃৎপিণ্ড একটু ধীর হয়। | +`russo-2017` |
| `inside.json` | হৃৎপিণ্ড জোরে চলে, চোয়াল আর মুঠো শক্ত। | হৃৎপিণ্ড জোরে চলে, পেশি আর মুঠো শক্ত। +`nhs-anger` |
| `inside.json` | হৃৎস্পন্দন কম বাড়ে, রক্তচাপ বেশি বাড়তে পারে। | +`grotle-2023` |
| `inside.json` | বসে পড়ুন। আস্তে শ্বাস ছাড়ুন, জোরে টানবেন না। | বসুন বা শুয়ে পড়ুন, উঠুন আস্তে। আস্তে শ্বাস ছাড়ুন, জোরে টানবেন না।  |
| `inside.json` | ডাক্তার কান, চোখের নড়া আর হাঁটা দেখেন। | ডাক্তার কান দেখেন, শোনার পরীক্ষাও করতে পারেন।  |
| `inside.json` | অল্প অল্প পানি চুমুক দিন। খালি ঢোক কম গিলুন। | অল্প অল্প পানি চুমুক দিন। গলা খাঁকারির বদলে ঢোক গিলুন।  |
| `inside.json` | না কমলে, গিলতে কষ্ট বা ব্যথা হলে ডাক্তার দেখান। | +`nhs-indigestion` |
| `inside.json` | কারণ মিললে আর ঘুম ফিরলে শক্তিও ফেরে। | কারণ মিললে তার চিকিৎসা হয়। ঘুম ফিরলে অনেকের শক্তিও ফেরে।  |
| `inside.json` | আলো জ্বেলে ঘর দেখলে মস্তিষ্ক আবার যাচাই করে। | আলো জ্বেলে চারপাশ দেখলে বোঝা সহজ হয়, আমি কোথায় আছি। +`forthvalley-nightmares` |

**anatomy.json**

| Line | Now | New |
|---|---|---|
| `anatomy.json` | নড়াচড়ার সমন্বয় ও শরীরের ভারসাম্য রাখতে সাহায্য করে। | +`openstax-cns` |
| `anatomy.json` | শরীর নড়ানোর নির্দেশ দেয় এবং স্পর্শ, ব্যথা ও তাপমাত্রার খবর গ্রহণ করে। | +`openstax-cns` |

**body-scenes.json**

| Line | Now | New |
|---|---|---|
| `body-scenes.json` | "moment": "little-pull" | +`cleveland-serotonin` +`jauhar-2023` |
| `body-scenes.json` | বয়সে হৃৎস্পন্দন কম বাড়ে, রক্তচাপ বেশি বাড়তে পারে। | +`grotle-2023` |
| `body-scenes.json` | "fear-loop": { | +`cntw-panic-2020` |

**problems.mjs**

| Line | Now | New |
|---|---|---|
| `see script` | 'ঘুম কম হলে খারাপটাই আগে আঁচ করে।', 'goldstein-2013' | 'ঘুম কম হলে ভয়ের জায়গা বেশি সাড়া দেয়।', 'goldstein-2013 motomura-2013'  |
| `see script` | signs: { jaw: 'apa-stress', 'chest-tight': 'nhs-stress nimh-men' | signs: { jaw: 'apa-stress nhs-tmd', 'chest-tight': 'nhs-stress nimh-men'  |

**practice.json**

| Line | Now | New |
|---|---|---|
| `practice.json` | আগে ছোট একটা কাজ, মন পরে আসে। | +`elft-ba` |
| `practice.json` | না পারলে দোষ নেই। আরও ছোট একটা বাছুন। | +`elft-ba` |

## The list of sources itself

- Addresses that had moved: `mind-ptsd-self`, `mind-ptsd-friends`, `nhsw-confusion`, `cdc-lost-skills`, `openstax-memory`.
- Dates that were wrong: `nhs-panic-disorder` and `nhs-indigestion` (2023), `mind-bipolar-friends` (2026).
- What a record is good for, said more narrowly: `nimh-pathway-2025` (the 46% is probably of 33 patients in Korail), `nhsscot-fds` (no first aid on it), `prothomalo-dnc-2025` (the paper calls all 83 lakh "addicted", the app does not), `asianews-gambling-2026`, `sharma-2015`, `nhs-child-anxiety`, `dickerson-kemeny-2004`.
- 21 sources added at the end of the list, `nhs-early-menopause` to `gmmh-perinatal-emergency`; all were opened. Until the corrections are in, the register lists them as unused.

## Not checked, and the limits of this check

- **Not checked:** `dickerson-kemeny-2004` (PubMed asked for a human check, the publisher refused). A paper that cites it confirms 208 studies and the larger response under judgement, not the peak at 21 to 40 minutes.
- **Read only in part:** `carter-goldstein-2015`, `khalsa-2018`, `meuret-ritz-2010`, `kyriakoulis-2025`, `yang-2018`, `shephard-2021`, `shields-2017`, `newbury-2021`, `sharon-2024`, `goldstein-2013`, `medford-2016`, `who-lives-2014`, `burgess-2022`, `kohler-2015`, `kaiser-2015`, `rangdin-food`, `bd-pnd-review-2025`, `witkowska-2024`.
- **Summary only:** `hunter-2003`, `hunter-2004`, `sleep-dissociation-2015`, `denis-2018`, `aasm-nightmare-2018`, `hossain-2025`.
- Read at another official address: `statpearls-melatonin`, `dreher-2022`.
- **Past their own review date**, so open them again before release: `nhs-chest-pain` first, then `nhs-psychosis`, `nhs-dissociative`, `nhs-panic-disorder`, `nhs-depression`, `nhs-child-depression`, `nhs-infertility`, `nhs-infertility-tests`, `nhs-memory-loss`, `cntw-panic-2020`, `nhs-dementia-talk`, `nhs-child-anger`, `nhs-drug-help`, `nhs-drug-families`, `nhs-dizziness`, `nhs-tremor`, `nhs-tiredness`, `nhs-exam-stress`, `nhs-gambling`, `nhs-health-anxiety`, `nhs-b12`.

## Every record

All checked 2026-12-24. The claim is in our own few words, not the page's.

| # | Source | Cited by | Claim | Result | What did not match |
|---|---|---|---|---|---|
| 1 | [`nhs-anxiety-fear-panic`](https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anxiety-fear-panic/) | jinn-or-fit, panic-inside, panic-attack, after-trauma, all-eyes, after-flood, autism, before-marriage, inside, problems, body | Pounding heart, fast breath, light head, sweat, tingling, shaking, sickness; do not avoid situations; get help if not coping | matches |  |
| 2 | [`nhs-wales-panic`](https://111.wales.nhs.uk/Encyclopaedia/p/article/panicdisorder?locale=en) | panic-inside, panic-attack, calm, inside, problems | What an attack is, 5 to 20 minutes, no clear cause, one attack is not the disorder, a month of worry, stay put, treatment aims | **partly** | Tiredness afterwards is on neither of its two sources (this and carter-goldstein-2015) |
| 3 | [`nice-cg113-public`](https://www.nice.org.uk/guidance/cg113/ifp/chapter/panic-disorder) | tension, panic-inside, panic-attack, inside, body | People go to hospital thinking it is a heart attack; physical causes ruled out first; then see GP | matches |  |
| 4 | [`nhs-breathing`](https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/) | nightmares, exam-bullying, unreality, memory, panic-inside, panic-attack, gambling, online-threat, two-mirrors, anger, coming-back, pregnancy, all-eyes, after-flood, storm-inside, wife-left-home, practice, child-fear, calm, inside, body-scenes, problems, body | Gentle unforced breath in through nose, slowly out, counting optional, daily practice | **partly** | Longer or slower out-breath than in-breath is not on this page, the only source on these lines; Pursed lips is in neither source (this and meuret-ritz-2010); Eating small amounts is not on this breathing page, the only source |
| 5 | [`nhsinform-grounding`](https://www.nhsinform.scot/healthy-living/mental-wellbeing/breathing-and-relaxation-exercises/grounding-exercises) | nightmares, unreality, panic-inside, panic-attack, after-trauma, practice, calm, inside | 5 things to see, 4 to feel, 3 to hear; attention back to surroundings | **partly** | Turning on the light, telling oneself it was a dream, and the brain checking again are not on this page, the only source |
| 6 | [`nhs-heart-attack`](https://www.nhs.uk/conditions/heart-attack/) | body-pain, phobia, panic-inside, panic-attack, men, when-to-go, anger, sleep-paralysis, first-minutes, anatomy, inside, help, body, emergency | Chest pressure, spread to arm/neck/jaw, breathlessness, sweat, sickness: emergency; passed out and not responding: 999; blocked heart artery | matches |  |
| 7 | [`nhs-chest-pain`](https://www.nhs.uk/symptoms/chest-pain/) | two-homes, breakup, panic-inside, panic-attack, after-divorce, when-to-go, children-away, gambling, attraction, online-threat, grief, after-flood, storm-inside, caught-between, first-minutes, inside, help, problems, body, emergency | Which chest pain needs 999 at once and which can wait for a doctor; do not assume it is stress | **partly** | Pain that does not go away is a 999 sign, not a doctor visit; Same: severe or lasting chest pain is sent to a doctor instead of 999; Chest pain with breathlessness is a 999 sign; no other line in this story sends chest pain to 999; Chest pain with light-headedness is a 999 sign; this story gives 999 only for "danger"; New chest pain that lasts or comes with breathlessness is a 999 sign; Chest pressure that does not go away is 999, first time or not. The family line "প্রথমবার? তাহলে আগে ডাক্তার। আমি যাচ্ছি সঙ্গে।" has the same gap (it cites mind-panic-help and mindwell-helper, which do not cover chest pain). The alarm list on the page helps but asks for spread or sweat |
| 8 | [`msd-hyperventilation`](https://www.msdmanuals.com/professional/pulmonary-disorders/symptoms-of-pulmonary-disorders/hyperventilation-syndrome) | panic-inside, panic-attack, inside, body-scenes, problems, body | Over-breathing lowers blood carbon dioxide: light head, tingling fingers and lips, air hunger; rule out other causes | matches |  |
| 9 | [`apa-stress`](https://www.apa.org/topics/stress/body) | two-homes, exam-bullying, child-bride, tension, food-and-body, breakup, memory, panic-attack, after-divorce, men, first-year, online-threat, after-trauma, after-flood, childless, before-marriage, control-at-home, hurt-at-home, wife-left-home, caught-between, carer, one-more, anatomy, inside, body-scenes, near, problems, body | Stress tightens muscles, neck/shoulder/head pain, cortisol pathway, appetite up or down, stomach upset, tiredness, faster heart, panic after fast breathing | **partly** | Jaw is not mentioned on this page and it is the only source; Fear, broken sleep and pounding lingering after danger is over is not what this page says |
| 10 | [`mccorry-2007`](https://pmc.ncbi.nlm.nih.gov/articles/PMC1959222) | two-homes, phobia, child-bride, panic-inside, panic-attack, child-away, attraction, online-threat, before-marriage, anatomy, inside, body-scenes, problems, body | Sympathetic speeds heart, blood to muscle, digestion slows; vagus slows heart; adrenal medulla; acetylcholine at sweat glands | matches |  |
| 11 | [`carter-goldstein-2015`](https://pmc.ncbi.nlm.nih.gov/articles/PMC5280073) | unreality, panic-attack, online-threat, body-scenes, problems | Stress response of nerves and adrenaline differs between people and situations | **partly** | "Same person differs from time to time" is not shown; it differs by type of stress |
| 12 | [`kyriakoulis-2025`](https://pmc.ncbi.nlm.nih.gov/articles/PMC11916057) | two-homes, phobia, unreality, panic-inside, panic-attack, child-away, online-threat, all-eyes, quiet-child, storm-inside, hurt-at-home, anatomy, inside, body-scenes, problems | Panic involves amygdala, hippocampus, thalamus, prefrontal, insula, cingulate, brainstem; not one centre; cause not fully known | matches |  |
| 13 | [`feinstein-2013`](https://pmc.ncbi.nlm.nih.gov/articles/PMC3739474) | two-homes, phobia, unreality, panic-attack, child-away, online-threat, all-eyes, quiet-child, storm-inside, anatomy, inside, body-scenes | Three people with amygdala damage on both sides all panicked in a lab CO2 test; amygdala not required | matches |  |
| 14 | [`fanselow-2018`](https://pmc.ncbi.nlm.nih.gov/articles/PMC5794606) | two-homes, phobia, unreality, panic-attack, child-away, online-threat, all-eyes, after-flood, quiet-child, storm-inside, child-fear, anatomy, inside, body-scenes | Amygdala is a major but not sole part of the response to danger; experts disagree about felt fear | matches |  |
| 15 | [`khalsa-2018`](https://pmc.ncbi.nlm.nih.gov/articles/PMC6054486) | body-pain, unreality, panic-inside, panic-attack, all-eyes, anatomy, inside, body-scenes, problems | Insula and other areas read body signals, brain compares them with its expectations; matters in panic | **partly** | Pain being amplified by an alert brain is not in this review, the only source |
| 16 | [`ohst-2018`](https://pmc.ncbi.nlm.nih.gov/articles/PMC5860765) | panic-inside, panic-attack, all-eyes, inside, body-scenes, problems | People with panic disorder read body sensations as catastrophe; fear and sensations feed each other in a loop | **partly** | Loop is right but not on this page, nor on khalsa-2018 which sits beside some of these lines; Learning this through practice is not a finding of this meta-analysis |
| 17 | [`meuret-ritz-2010`](https://pmc.ncbi.nlm.nih.gov/articles/PMC2937087) | panic-inside, panic-attack, practice, calm, inside, problems, body | Over-breathing causes dizziness, tingling, breathlessness; telling people to breathe deeply can make it worse; evidence mixed | matches |  |
| 18 | [`ninds-brain`](https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-know-your-brain) | shame-cycle, exam-bullying, memory, panic-inside, epilepsy, men, slow-learning, anger, quiet-child, anatomy, body-scenes | Everyday jobs of the main brain parts | **partly** | Balance is not on this page, the only source; Pain is not on this page; Page does not say speaking uses several areas together |
| 19 | [`openstax-cns`](https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system) | gambling, after-trauma, after-flood, anatomy | Corpus callosum joins the two sides, white matter tracts, amygdala for emotion, hippocampus for memory | matches |  |
| 20 | [`openstax-ans`](https://openstax.org/books/anatomy-and-physiology-2e/pages/15-1-divisions-of-the-autonomic-nervous-system) | two-homes, phobia, exam-bullying, child-bride, marriage-health, tension, voices, ocd, food-and-body, jinn-or-fit, memory, panic-inside, panic-attack, men, gambling, attraction, online-threat, anger, coming-back, after-trauma, all-eyes, after-flood, autism, before-marriage, control-at-home, hurt-at-home, child-fear, anatomy, inside, body-scenes, problems, body | Danger signal raises heart and breathing rate, sweat, adrenaline; digestion slows; calm system reverses it | **partly** | Muscles tightening is not on this page, the only source here |
| 21 | [`openstax-adrenal`](https://openstax.org/books/anatomy-and-physiology-2e/pages/17-6-the-adrenal-glands) | exam-bullying, marriage-health, breakup, unreality, memory, panic-attack, first-year, online-threat, anger, after-flood, childless, caught-between, child-fear, anatomy, inside, body-scenes, problems | Adrenals sit on the kidneys; adrenaline speeds heart, sends blood to muscle; cortisol by a separate, longer-term route, gives fuel | **partly** | Faster breathing from adrenaline is not on this page, the only source |
| 22 | [`openstax-heart`](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-chapter-review) | panic-inside, panic-attack, anatomy | Atria contract first, then ventricles; right side to lungs, left to body; heart starts its own beat | matches |  |
| 23 | [`openstax-breathing`](https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing) | panic-attack, anatomy, inside, body-scenes | Diaphragm goes down, ribs up and out, lungs fill; fight-or-flight speeds breathing | matches |  |
| 24 | [`bodyparts3d`](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html) | anatomy | Source and licence of the 3D anatomy models | matches |  |
| 25 | [`bd-999`](https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e89) | body-pain, two-homes, phobia, exam-bullying, child-bride, tension, voices, food-and-body, low-mood, breakup, unreality, jinn-or-fit, memory, postpartum, panic-inside, panic-attack, long-illness, child-away, epilepsy, after-divorce, men, when-to-go, children-away, gambling, attraction, first-year, online-threat, two-mirrors, anger, grief, sleep-paralysis, coming-back, pregnancy, after-trauma, all-eyes, after-flood, childless, before-marriage, quiet-child, control-at-home, storm-inside, hurt-at-home, old-age, wife-left-home, caught-between, carer, practice, first-minutes, bipolar, one-more, help, body, emergency | 999: police, fire, ambulance; 24 hours; free. Same page also lists 1098 (24h, free) and 109 | **partly** | Advice is right, but the 999 page has no medical content; the line names no number either; Second sentence is not on this page; could be heard as driving oneself. NHS heart attack page (https://www.nhs.uk/conditions/heart-attack/) says do not drive yourself |
| 26 | [`bd-16263`](https://dghs.gov.bd/pages/news/6922dc3e933eb65569e0f3c2) | breakup, long-illness, epilepsy, after-divorce, slow-learning, childless, quiet-child, storm-inside, first-visit, carer, emergency | 16263: doctor advice and hospital information, 24 hours, calls may cost | matches |  |
| 27 | [`kaan-pete-roi`](https://kaanpeteroi.org/helpline-service/) | breakup, after-divorce, online-threat, storm-inside, hurt-at-home, emergency | Emotional support line 09612-119911, every day 3 PM to 3 AM, not 24 hours | matches |  |
| 28 | [`baker-2022`](https://link.springer.com/article/10.1186/s40359-022-00849-x) | panic-inside, inside, near, problems | 8 teenagers: thought they would die, could not breathe, felt unreal, wanted to run, hid it; questions and breathing advice sometimes made it worse | matches |  |
| 29 | [`hewitt-2021`](https://informahealthcare.com/doi/full/10.1080/13632752.2021.1948742) | panic-inside, inside | 9 teenagers: out of control, cannot think clearly, not believed, ashamed, withdrew, knew it had passed before | matches |  |
| 30 | [`yang-2018`](https://pmc.ncbi.nlm.nih.gov/articles/PMC6300490) | panic-inside, slow-learning, online-threat, all-eyes, storm-inside, hurt-at-home, caught-between, one-more, inside, body-scenes, problems, body | Under threat, planned goal-keeping thinking gets worse; danger takes attention | **partly** | "Hardest of all" is stronger than the finding |
| 31 | [`mindwell-helper`](https://www.mindwell-leeds.org.uk/myself/exploring-your-mental-health/panic/helping-someone-during-a-panic-attack/) | nightmares, unreality, panic-inside, child-away, sleep-paralysis, first-minutes, family, calm, inside, body-scenes, near | Stay, short calm words, few questions, ask before touching, do not say calm down, quieter place, it will pass | matches |  |
| 32 | [`mind-panic-help`](https://www.mind.org.uk/information-support/types-of-mental-health-problems/anxiety-and-panic-attacks/for-friends-family/) | panic-inside, child-away, first-minutes, family, calm, inside, body-scenes, problems | Stay calm beside them, do not pressure, ask what they need, feet on the ground, help them reach care | matches |  |
| 33 | [`nhs-panic-disorder`](https://www.nhs.uk/conditions/panic-disorder/) | panic-inside, child-away, before-marriage, inside, body-scenes | Most attacks 5 to 20 minutes, some up to an hour; avoidance; talking therapy and medicine help | **partly** | Neither tiredness nor crying after an attack is on this page, the only source |
| 34 | [`who-anxiety`](https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders) | tension, panic-inside, before-marriage, problems | Stomach upset, sleep, irritability; talking treatment, sometimes medicine; short walks, regular sleep and meals; benzodiazepine dependence | matches |  |
| 35 | [`bd-109`](https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e89) | two-homes, child-bride, marriage-health, recovery, after-divorce, attraction, first-year, after-trauma, before-marriage, control-at-home, hurt-at-home, wife-left-home, inside, emergency | 109 national helpline for violence against women and children; hours not stated | matches |  |
| 36 | [`bd-1098`](https://dss.gov.bd/pages/static-pages/6922deb1933eb65569e1cab0) | shame-cycle, exam-bullying, child-bride, recovery, child-away, first-year, online-threat, two-mirrors, after-trauma, all-eyes, before-marriage, child-fear, one-more, emergency | 1098 child helpline: abuse, exploitation, child marriage; 24 hours including holidays; free; anyone may call | matches |  |
| 37 | [`nimh-contact`](https://nimh.gov.bd/contact.php) | food-and-body, adhd, first-visit, emergency | NIMH address: Sher-e-Bangla Nagar, Dhaka, beside Shyamoli Shishu Park; no opening hours on page | matches |  |
| 38 | [`nhs-stroke`](https://www.nhs.uk/conditions/stroke/symptoms/) | body-pain, tension, voices, unreality, memory, when-to-go, sleep-paralysis, quiet-child, old-age, inside, problems, body, emergency | Stroke signs: face droop, arm weakness, slurred speech, one-sided numbness, confusion, sudden severe headache; call emergency at once | matches |  |
| 39 | [`nhs-gad`](https://www.nhs.uk/mental-health/conditions/generalised-anxiety-disorder/) | tension, first-year, pregnancy, before-marriage, inside, near, problems | GAD: worry hard to control, over 6 months; sleep, stomach, tension, dizziness; exercise, sleep, less caffeine; talking therapy and medicine | matches |  |
| 40 | [`nice-gad-assess`](https://www.nice.org.uk/guidance/cg113/chapter/Appendix-Assessing-generalised-anxiety-disorder) | tension, inside, problems | GAD: worry most days for at least 6 months, hard to control; muscle tension, tired, irritable, poor sleep | matches |  |
| 41 | [`nhs-worries`](https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/tackling-your-worries/) | tension, practice, inside | Worry tree: can I do something, plan or let go; 10 to 15 minutes worry time; write it down | **partly** | Page places the worry time before bed, not in the afternoon.; Checking the evidence for a thought is not explained on this page; it only links to another NHS page. |
| 42 | [`nhs-helping-others`](https://www.nhs.uk/every-mind-matters/supporting-others/helping-others/) | body-pain, shame-cycle, two-homes, nightmares, phobia, child-bride, marriage-health, tension, ocd, low-mood, breakup, unreality, who-helps, postpartum, long-illness, child-away, epilepsy, after-divorce, men, children-away, gambling, attraction, slow-learning, first-year, two-mirrors, anger, grief, pregnancy, all-eyes, childless, before-marriage, hurt-at-home, wife-left-home, caught-between, carer, first-minutes, bipolar, family, inside, near | Helping someone: listen without judgement, small practical help, go to appointments together, do not force | **partly** | Suicide advice rests only on this page, which has none of it. The advice itself is right; the source is wrong. |
| 43 | [`nhs-high-bp`](https://www.nhs.uk/conditions/high-blood-pressure/) | tension, carer | High blood pressure usually has no symptoms; only measuring shows it | matches |  |
| 44 | [`nhs-wales-headache`](https://111.wales.nhs.uk/encyclopaedia/h/article/headache/) | body-pain, tension, wife-left-home, one-more, inside, body-scenes, body, emergency | Headache causes, too many painkillers, see GP if regular; emergency if sudden very severe, numbness, speech trouble, seizure | **partly** | Daily use of painkillers causing headache is not on this page (only source on the line), and it is stated as certain. |
| 45 | [`hossain-2025`](https://banglajol.info/index.php/JMOMC/article/view/84868) | body-pain, tension, inside, problems | 228 GAD patients, Manikganj: hot head 84.65%, headache 69.73%, poor appetite 35.96%, gas 26.32% | matches |  |
| 46 | [`wahid-2021`](https://pmc.ncbi.nlm.nih.gov/articles/PMC9034992/) | body-pain, tension, men, anger, inside, problems | 60 slum men in Dhaka: "tension", money, poor sleep, pressure and heat in head, anger falling on family | **partly** | Pouring water or putting oil on the head is not in this paper, the only source on the line. (selim-2010 does not have it either.) |
| 47 | [`selim-2010`](https://pmc.ncbi.nlm.nih.gov/articles/PMC2975851/) | body-pain, tension, low-mood, wife-left-home, inside, problems | Matlab villages: "chinta rog", aches and pains, sleeplessness, poverty and loans, relatives first | matches |  |
| 48 | [`richards-2020`](https://pmc.ncbi.nlm.nih.gov/articles/PMC6879567/) | two-homes, tension, child-away, after-divorce, carer, inside, body-scenes, problems | Hyperarousal during sleep in anxiety disorders; night worry; poor sleep and anxiety feed each other | matches |  |
| 49 | [`goldstein-2013`](https://pmc.ncbi.nlm.nih.gov/articles/PMC3693050/) | two-homes, tension, voices, child-away, after-divorce, children-away, pregnancy, wife-left-home, carer, inside, body-scenes, problems | One night without sleep: amygdala and right insula respond more while waiting for pictures | **partly** | Study: one whole night without sleep, 18 people. The amygdala rise was the same for negative, neutral and unclear cues, so "senses the worst first" and "short sleep" both go beyond it.; Seeing danger as bigger was not shown; the brain's alarm area reacted more to all cues.; Short sleep and stronger reaction to small remarks were not tested here. |
| 50 | [`nhs-dissociative`](https://www.nhs.uk/mental-health/conditions/dissociative-disorders/) | unreality, jinn-or-fit, inside, near, problems | Watching yourself from outside, world unreal; moments to years; normal defence under stress; talking therapy; many recover | matches |  |
| 51 | [`cleveland-dpdr`](https://my.clevelandclinic.org/health/diseases/9791-depersonalization-derealization-disorder) | unreality | Common briefly; foggy glass, dream-like; knows it is not real; stress, trauma, drugs, seizure disorder; long-exhale breathing; talk therapy | matches |  |
| 52 | [`msd-dpdr`](https://www.msdmanuals.com/professional/psychiatric-disorders/dissociative-disorders/depersonalization-derealization-disorder) | unreality, inside, body-scenes, problems | Brief episodes common; person knows it is not real, unlike psychosis; cannabis; rule out seizures; psychotherapy; recovery possible for many | matches |  |
| 53 | [`mind-dissociation-self`](https://www.mind.org.uk/information-support/types-of-mental-health-problems/dissociation-and-dissociative-disorders/self-care/) | unreality, inside | Grounding: slow counted breathing, cold ice or water, touch textured things, feel the ground | matches |  |
| 54 | [`mind-dissociation-friends`](https://mind.org.uk/information-support/types-of-mental-health-problems/dissociation-and-dissociative-disorders/for-friends-and-family/) | unreality, inside, near | Be calm and safe, listen, help with grounding, ask what touch is okay | **partly** | Answering late and staring are not on this page, the only source on the line.; Staring, looking at hands and mirror are not on this page, the only source on the line. |
| 55 | [`medford-2016`](https://pmc.ncbi.nlm.nih.gov/articles/PMC4890597) | unreality, inside, body-scenes, problems | 14 patients, 25 healthy: insula responds less, a prefrontal part more; authors suggest top-down damping of emotion; small study | matches |  |
| 56 | [`nhs-psychosis`](https://www.nhs.uk/mental-health/conditions/psychosis/overview/) | voices, unreality, first-minutes, near, problems | Psychosis: hearing/seeing what is not there, fixed beliefs; see doctor at once; medicine, talking and family therapy; do not stop medicine suddenly | matches |  |
| 57 | [`hunter-2004`](https://pubmed.ncbi.nlm.nih.gov/15022041/) | unreality | Lifetime transient depersonalisation in general population 26 to 74%; also seen in panic disorder | matches |  |
| 58 | [`hunter-2003`](https://www.psychologytools.com/resource/cognitive-behavioral-model-of-depersonalization-hunter-phillips-chalder-sierra-david-2003) | unreality | Reading it as madness and constant self-checking raise anxiety and keep the feeling going | matches |  |
| 59 | [`sleep-dissociation-2015`](https://cris.maastrichtuniversity.nl/en/publications/sleep-loss-increases-dissociation-and-affects-memory-for-emotiona/) | voices, unreality, inside, problems | 56 students, 36 hours awake: dissociative feelings rose | matches |  |
| 60 | [`nhs-seizure`](https://www.nhs.uk/symptoms/what-to-do-if-someone-has-a-seizure-fit/) | unreality, jinn-or-fit, epilepsy, when-to-go, inside, emergency | Seizure first aid: cushion head, nothing in mouth, turn on side, time it, no drink; 999 if first, over 5 min, repeated, not waking | matches |  |
| 61 | [`nhs-sleep-paralysis`](https://www.nhs.uk/conditions/sleep-paralysis/) | sleep-paralysis, inside, problems | Awake but cannot move, someone in room, pressed down, minutes, harmless; shift work, anxiety, PTSD; regular sleep, not on back; when GP | matches |  |
| 62 | [`cleveland-sleep-paralysis`](https://my.clevelandclinic.org/health/diseases/21974-sleep-paralysis) | sleep-paralysis, near, problems | REM relaxes limbs; eyes move, breathing continues; touch or voice may end it; move a finger; about 30% once in life | matches |  |
| 63 | [`olunu-2018`](https://pmc.ncbi.nlm.nih.gov/articles/PMC6082011) | sleep-paralysis, problems | Breathing and eyes keep working; chest muscles less active; amygdala may explain the intruder; about 30% lifetime; no lasting harm | matches |  |
| 64 | [`nhs-narcolepsy`](https://www.nhs.uk/conditions/narcolepsy/) | sleep-paralysis | Tired all the time or suddenly falling asleep in the day: see GP; sleep paralysis is a symptom | matches |  |
| 65 | [`nhs-sleep-apnoea`](https://www.nhs.uk/conditions/sleep-apnoea) | sleep-paralysis, inside | Breathing stops and starts, gasping, loud snoring, day tiredness: see GP; take someone along; sleep test | matches |  |
| 66 | [`denis-2018`](https://research.gold.ac.uk/id/eprint/20520) | sleep-paralysis | 42 studies: sleep quality, stress, trauma, PTSD, panic linked to sleep paralysis | matches |  |
| 67 | [`nhs-insomnia`](https://www.nhs.uk/conditions/insomnia/) | two-homes, nightmares, low-mood, gambling, attraction, therapies, sleep-paralysis, hurt-at-home, practice, inside, problems | Dark quiet room, no phone before bed, no tea/coffee/smoking 6 hours before, not driving sleepy, sleeping pill risks, GP after months | **partly** | Weaker than the page and than the app's own practice:do-sleep-3 (after afternoon, 6 hours before). After sunset is often under 6 hours before bed.; Page fixes the waking time, not bedtime. nhs-nightmares (other source) gives only a relaxing bedtime routine. |
| 68 | [`hse-shift`](https://www.hse.gov.uk/humanfactors/topics/shift-workers.htm) | sleep-paralysis | Day sleep: blackout curtains, phone off, same routine, no caffeine for hours; do not drive sleepy | matches |  |
| 69 | [`sharon-2024`](https://pmc.ncbi.nlm.nih.gov/articles/PMC11230563/) | nightmares, sleep-paralysis, inside, body-scenes, problems | REM: muscles still, eyes move, vivid dreams; visual and emotional areas more active, prefrontal less; purpose of dreams unknown | matches |  |
| 70 | [`nhs-nightmares`](https://www.nhs.uk/conditions/night-terrors/) | nightmares, child-fear, inside, near, problems | Nightmares wake you and are remembered; stress, some medicines; calm routine; GP if regular, frequent in child or after trauma; talking therapy | matches |  |
| 71 | [`cleveland-nightmare`](https://my.clevelandclinic.org/health/diseases/24464-nightmare-disorder) | nightmares, near, problems | Sweat, fast heart and breath; some medicines; rehearse a new ending daily; provider if frequent | matches |  |
| 72 | [`cleveland-rbd`](https://my.clevelandclinic.org/health/diseases/24465-rem-sleep-behavior-disorder-rbd) | nightmares | Muscles normally paralysed in REM; if not, dream enactment injures self or partner; see provider | matches |  |
| 73 | [`aasm-nightmare-2018`](https://pubmed.ncbi.nlm.nih.gov/29852917/) | nightmares, inside | Image rehearsal therapy recommended for nightmare disorder in adults | matches |  |
| 74 | [`aasm-irt-children`](https://sleepeducation.org/treating-nightmares-children-imagery-rehearsal-therapy/) | nightmares | Repeated nightmares: a daytime exercise can help | matches |  |
| 75 | [`nhs-antidepressant-stop`](https://www.nhs.uk/mental-health/talking-therapies-medicine-treatments/medicines-and-psychiatry/stopping-or-coming-off-antidepressants/) | nightmares, low-mood, recovery, who-helps, postpartum, therapies, inside, body-scenes | Never stop suddenly or without doctor; continue months after feeling better; withdrawal effects; tell doctor if worse at start | matches |  |
| 76 | [`nhs-suicidal-thoughts`](https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/help-for-suicidal-thoughts/) | body-pain, shame-cycle, two-homes, nightmares, exam-bullying, child-bride, marriage-health, tension, voices, ocd, food-and-body, low-mood, breakup, jinn-or-fit, postpartum, long-illness, child-away, epilepsy, after-divorce, men, when-to-go, children-away, gambling, attraction, slow-learning, first-year, online-threat, two-mirrors, anger, grief, therapies, coming-back, pregnancy, after-trauma, all-eyes, after-flood, childless, before-marriage, control-at-home, storm-inside, hurt-at-home, old-age, wife-left-home, caught-between, adhd, first-visit, carer, first-minutes, bipolar, one-more, family, inside, help | Tell someone now; be with others; get through today; 999 if in danger; do not leave the person alone | matches |  |
| 77 | [`nhs-stress`](https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/stress/) | men, gambling, first-year, before-marriage, hurt-at-home, caught-between, inside, near, problems | Stress causes headache, stomach upset, tense muscles, fast heartbeat, sleep change; wedding planning can cause stress; see GP if not coping | matches |  |
| 78 | [`nhs-dry-mouth`](https://www.nhs.uk/symptoms/dry-mouth) | before-marriage, inside, problems | Anxiety can cause dry mouth; also diabetes, medicines; sip water; doctor if it persists | matches |  |
| 79 | [`gov-forced-marriage`](https://www.gov.uk/guidance/forced-marriage) | before-marriage, near | Forced marriage: no consent plus pressure; emotional pressure (shame on family) counts, not only violence | matches |  |
| 80 | [`bd-dowry-2018`](https://bdlaws.minlaw.gov.bd/act-details-1256.html) | before-marriage | Asking, giving or taking dowry is a punishable offence; dower (mohrana) is not dowry | matches |  |
| 81 | [`bd-child-marriage-2017`](https://bdlaws.minlaw.gov.bd/act-details-1207.html?lang=en) | child-bride, first-year, two-mirrors, before-marriage | Under 18 girl / under 21 boy is underage; listed officials must act; special provision needs court order | matches |  |
| 82 | [`sharma-2013`](https://pmc.ncbi.nlm.nih.gov/articles/PMC3705690) | recovery, who-helps, before-marriage | Belief that marriage cures is common; marriage does not treat illness and can trigger or worsen it | matches |  |
| 83 | [`sharma-2015`](https://pmc.ncbi.nlm.nih.gov/articles/PMC4539877) | recovery, before-marriage | Most people with mental illness marry (India); concealment later breaks trust; many do well with treatment | **partly** | The page makes an exception for severe illness; the line drops it. It is a concluding statement of a review, with no figure. |
| 84 | [`unicef-bd-child-marriage`](https://www.unicef.org/bangladesh/en/child-protection) | child-bride, before-marriage | Child marriage: girls leave school, health harm, higher childbirth death and home violence risk | matches |  |
| 85 | [`hossain-2020`](https://pmc.ncbi.nlm.nih.gov/articles/PMC7035777) | before-marriage | Thalassaemia carriers are common in Bangladesh; both partners testing before marriage is useful | matches |  |
| 86 | [`relate-telling`](https://www.relate.org.uk/get-help/how-tell-your-partner-about-your-mental-health-problems) | before-marriage | Tell partner calmly and simply what is hard and what helps, when ready | matches |  |
| 87 | [`aifs-2016`](https://aifs.gov.au/publications/family-matters/issue-97/marriage-and-relationship-education) | before-marriage | Talking before marriage; shared expectations matter to relationship | matches |  |
| 88 | [`usu-before-marriage`](https://extension.usu.edu/strongermarriage/blog/6-questions-to-talk-about-before-getting-married) | first-year, before-marriage | Talk before marriage about housework, money, debt, wanting children | matches |  |
| 89 | [`burgess-2022`](https://pmc.ncbi.nlm.nih.gov/articles/PMC10021205/) | child-bride, before-marriage, near | Child marriage linked with depression, distress, isolation | **partly** | "Many" is stronger than the evidence; this is the only source on the line.; Stated as certain cause; the studies show a link and higher risk only. |
| 90 | [`nhs-diazepam`](https://www.nhs.uk/medicines/diazepam/common-questions-about-diazepam/) | tension, panic-inside, therapies, sleep-paralysis, coming-back, after-flood, inside | Sleeping/anxiety medicine can be habit-forming; stopping suddenly can cause fits/confusion; reduce slowly with doctor | matches |  |
| 91 | [`nhs-stomach-ache`](https://www.nhs.uk/symptoms/stomach-ache/) | body-pain, two-homes, child-bride, child-away, inside, body | Sudden severe pain: hospital now; pregnancy with pain: urgent; blood in vomit or stool; recurring pain: doctor | matches |  |
| 92 | [`nhs-palpitations`](https://www.nhs.uk/symptoms/heart-palpitations/) | body-pain, child-bride, panic-inside, child-fear, inside, problems, body | Causes: anaemia, thyroid, stress, medicines, drugs; faint or not stopping = emergency; recurring = doctor | **partly** | Hearing the heartbeat in the ears is not on the page, and it is the only source on this line. |
| 93 | [`who-suicide`](https://www.who.int/news-room/questions-and-answers/item/suicide) | men, when-to-go, first-minutes, family, help | Asking directly does not raise risk; do not leave alone in immediate danger; keep means out of reach; emergency services | matches |  |
| 94 | [`cdc-sleep`](https://www.cdc.gov/healthy-schools/sleep/index.html) | exam-bullying, child-bride, two-mirrors, sleep-paralysis, one-more, inside, problems | Ages 13 to 18 need 8 to 10 hours sleep | matches |  |
| 95 | [`who-lives-2014`](https://www.philippines.unfpa.org/sites/default/files/pub-pdf/WHO_RHR_14.26_eng_1.pdf) | two-homes, child-bride, first-year, control-at-home, hurt-at-home | Talk alone; listen, no pressure or blame; she decides; safety plan; no couple counselling; health effects; follow-up care | matches |  |
| 96 | [`who-vaw`](https://www.who.int/news-room/fact-sheets/detail/violence-against-women) | marriage-health, anger, childless, control-at-home, hurt-at-home, problems | Forced sex and controlling behaviour are partner violence; depression, sleep, headache links; children affected; male privilege norms raise risk | matches |  |
| 97 | [`nhs-abuse`](https://www.nhs.uk/live-well/getting-help-for-domestic-violence/) | two-homes, marriage-health, child-away, attraction, first-year, anger, control-at-home, hurt-at-home, caught-between, inside, near | Controlling money, reading messages, isolating, controlling movement are abuse; anyone incl. men; victim decides about leaving | matches |  |
| 98 | [`govuk-abuse`](https://www.gov.uk/guidance/domestic-abuse-how-to-get-help) | control-at-home, hurt-at-home, wife-left-home, near | Withdrawn/isolated, money controlled, not allowed out, phone/internet monitored are signs; anyone can be a victim | matches |  |
| 99 | [`ndah-plan`](https://www.nationaldahelpline.org.uk/?p=805) | control-at-home, hurt-at-home | Leaving can be dangerous; papers and cash with trusted person; abuser may see phone, use a friend's phone | matches |  |
| 100 | [`ndah-supporter`](https://www.nationaldahelpline.org.uk/Supporting-a-survivor) | control-at-home, hurt-at-home | Leaving is the most dangerous time; stepping in directly endangers both; believe her; speak in private | matches |  |
| 101 | [`refuge-supporter`](https://refuge.org.uk/what-is-domestic-abuse/support-someone-i-know-who-is-being-abused/) | control-at-home, hurt-at-home | Believe; not their fault; do not push to leave; offer to keep papers | **partly** | Neither this page nor mayo-men-abuse (the other source) gives advice on public humiliation or not laughing along. |
| 102 | [`womensaid-talk`](https://www.womensaid.org.uk/?p=6913) | control-at-home, hurt-at-home | Say I believe you; confronting the abuser may escalate the abuse | matches |  |
| 103 | [`cleveland-hypervigilance`](https://health.clevelandclinic.org/hypervigilance) | control-at-home, hurt-at-home, inside, problems | Constant scanning for danger is brain protecting itself; startle, tense muscles, shallow breath, poor sleep, irritability | matches |  |
| 104 | [`mayo-men-abuse`](https://www.mayoclinic.org/health/domestic-violence-against-men/MY00557) | control-at-home, hurt-at-home, near | Men can be victims; insults, money control, isolation; fear of not being believed; children affected; papers, money, phone ready | matches |  |
| 105 | [`bbs-vaw-2024`](https://bangladesh.unfpa.org/sites/default/files/report_documents/2025-03/VAW_KEYFINDINGS_2024_Publsihed%2027FEB2025.pdf) | control-at-home | 64 of 100 abused wives told no one | matches |  |
| 106 | [`bd-dv-act-2010`](https://bdlaws.minlaw.gov.bd/act-details-1063.html) | two-homes, first-year, childless, control-at-home, wife-left-home | Law counts physical, mental, sexual, economic abuse; insult, blocking movement/contact, withholding money; protects women and children | matches |  |
| 107 | [`bd-16699`](https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e89) | two-homes, recovery, after-divorce, control-at-home, hurt-at-home, emergency | 16699 is government legal aid helpline, toll-free; covers dower, maintenance, child custody questions | **partly** | Subjects (dower, maintenance, child) are not on this page; it is the only source on both lines. |
| 108 | [`mowca-109`](https://mowca.portal.gov.bd//sites/default/files/files/mowca.portal.gov.bd/publications/2232e974_c9d5_437c_bb2c_4b558af52020/English_MoWCA_Presentation_March_23.pdf) | marriage-health, control-at-home, hurt-at-home | 109 is the national toll-free helpline for violence against women and children, since 2012 | matches |  |
| 109 | [`who-depression`](https://www.who.int/news-room/fact-sheets/detail/depression) | shame-cycle, two-homes, marriage-health, low-mood, breakup, when-to-go, children-away, first-year, childless, old-age, wife-left-home, caught-between, practice, inside, near, problems | Two weeks, most of day, nearly every day; causes and risk events; talking therapy first; no medicine for mild; alcohol/drugs worsen; self-care; stigma | matches |  |
| 110 | [`nhs-low-mood`](https://www.nhs.uk/every-mind-matters/mental-health-issues/low-mood/) | two-homes, low-mood, breakup, who-helps, long-illness, after-divorce, men, when-to-go, attraction, slow-learning, first-year, online-threat, two-mirrors, storm-inside, wife-left-home, carer, practice, inside, near, problems | Low mood passes in days; over 2 weeks see doctor; start with easier activity; talk to someone; rule out physical causes | matches |  |
| 111 | [`nhs-depression-symptoms`](https://www.nhs.uk/mental-health/conditions/depression-in-adults/symptoms/) | low-mood, breakup, long-illness, after-divorce, online-threat, old-age, carer, inside, body-scenes, problems | Slowed movement, low energy, appetite down or up, unexplained aches, early waking, guilt, lost interest, avoiding friends | matches |  |
| 112 | [`who-mhgap-dep`](https://cdn.who.int/media/docs/default-source/brain-health/mhgap-training-manuals/dep_module.pdf?sfvrsn=d16555c6_5) | child-bride, low-mood, postpartum, first-year | Not fault, laziness or weakness; dropping activities worsens mood; return slowly; at least 10% of mothers after birth | matches |  |
| 113 | [`rcpsych-depression`](https://www.rcpsych.ac.uk/mental-health/mental-illnesses-and-mental-health-problems/depression) | low-mood, breakup, postpartum, men, first-year, family, inside, near, problems | Not weakness or laziness; listen, spend time, no unasked advice; alcohol lifts for hours then worsens | matches |  |
| 114 | [`southwark-ba`](https://talkingtherapiessouthwark.nhs.uk/wp-content/uploads/2021/06/1.-Introduction-to-BA-for-depression-revised-2021.pdf) | low-mood, therapies, practice, inside | Low mood makes people withdraw, which lowers mood more; start with a small act, mood follows | **partly** | Acting first and mood following is only implied; this is the only source on these lines.; Making the step smaller is not in this booklet.; Short relief from being alone is not stated in this booklet or in the ELFT one. |
| 115 | [`kaiser-2015`](https://pmc.ncbi.nlm.nih.gov/articles/PMC4456260/) | low-mood, old-age, inside, problems | Depression: group differences in connections between several brain networks, not one place | matches |  |
| 116 | [`kohler-2015`](https://pmc.ncbi.nlm.nih.gov/articles/PMC4561987/) | low-mood, inside, problems | In depression painful memories come sooner and more often | matches |  |
| 117 | [`nhs-ocd-symptoms`](https://www.nhs.uk/mental-health/conditions/obsessive-compulsive-disorder-ocd/symptoms/) | ocd, near, problems | Obsession, anxiety, compulsion, short relief cycle; almost everyone has unwanted thoughts; thoughts do not mean acting | matches |  |
| 118 | [`nhs-ocd-treatment`](https://www.nhs.uk/mental-health/conditions/obsessive-compulsive-disorder-ocd/treatment/) | ocd | CBT with ERP, least feared first, with therapist; medicine takes time; do not stop alone | **partly** | "A few weeks" understates the wait; someone may think the medicine has failed and give up too early. |
| 119 | [`nhs-wales-ocd`](https://111.wales.nhs.uk/encyclopaedia/o/article/obsessivecompulsivedisorder/) | ocd | Cause unclear; unlikely to improve without treatment; obsession and compulsion definitions; get help if life affected | matches |  |
| 120 | [`mind-ocd-friends`](https://www.mind.org.uk/information-support/types-of-mental-health-problems/obsessive-compulsive-disorder-ocd/for-friends-and-family/) | ocd, near | Reassurance helps briefly, then feeds cycle; agree approach together; listen without judging; shame | matches |  |
| 121 | [`cntw-ocd`](https://selfhelp.cntw.nhs.uk/self-help-guides/obsessions-and-compulsions/print/555) | ocd | Compulsions strengthen the cycle; anxiety gradually falls if not acted on | matches |  |
| 122 | [`iocdf-islam`](https://iocdf.org/faith-ocd/living-with-ocd-religious-traditions/islam-and-ocd/) | ocd, who-helps | Religious OCD is not weak faith; treatment and practice together; talk with trusted scholar | **partly** | Page does not advise the person to go to a scholar; it says the clinician can consult one, and that asking scholars for reassurance is itself a compulsion to stop. The line could feed the cycle. |
| 123 | [`shephard-2021`](https://pmc.ncbi.nlm.nih.gov/articles/PMC8260628/) | ocd, problems | Safety signal may be weak in OCD (researchers think) | matches |  |
| 124 | [`chowdhury-2016`](https://pmc.ncbi.nlm.nih.gov/articles/PMC5192332/) | ocd | OCD with religious obsessions is seen in children in Bangladesh; others have it too | matches |  |
| 125 | [`nhs-wales-dermatitis`](https://111.wales.nhs.uk/contactdermatitis/) | ocd | Soap and frequent water dry, crack and sting skin | matches |  |
| 126 | [`nhs-ptsd`](https://www.nhs.uk/mental-health/conditions/post-traumatic-stress-disorder-ptsd/overview/) | after-trauma, after-flood, hurt-at-home, inside, body-scenes, near, problems | Flashbacks, nightmares, avoidance, on guard, irritability, poor sleep; therapy and medicine; most improve | matches |  |
| 127 | [`nhs111w-ptsd`](https://111.wales.nhs.uk/Encyclopaedia/p/article/posttraumaticstressdisorder%28ptsd%29) | after-trauma, after-flood, problems | See doctor after about 4 weeks or sooner; sweating, trembling; hippocampus; treatable years later; gradual return | **partly** | "Stays for years if untreated" is too certain; many improve without treatment. Could frighten. |
| 128 | [`who-ptsd`](https://www.who.int/news-room/fact-sheets/detail/post-traumatic-stress-disorder) | after-trauma, after-flood, problems | About 3.9% lifetime; avoidance, on guard; therapy first; routine; alcohol/drugs worsen; talk only when ready | matches |  |
| 129 | [`mind-ptsd-friends`](https://www.mind.org.uk/information-support/types-of-mental-health-problems/post-traumatic-stress-disorder-ptsd/how-to-help-someone-with-ptsd/) | after-trauma, after-flood, first-minutes, inside, near | Flashback: stay calm, no sudden moves, slow breathing, describe surroundings; do not press, startle or minimise | matches |  |
| 130 | [`mind-ptsd-self`](https://www.mind.org.uk/information-support/types-of-mental-health-problems/post-traumatic-stress-disorder-ptsd/self-care-for-ptsd/) | after-trauma, inside | Tell yourself it is over; touch an object; name surroundings; sounds and places trigger | **partly** | "As soon as you touch it, it recedes" is more certain than the page. |
| 131 | [`nice-ptsd`](https://www.nice.org.uk/guidance/ng116/chapter/Recommendations) | therapies, after-trauma, inside | Trauma-focused therapy for symptoms after one month; trained practitioner; usually 8-12 sessions | matches |  |
| 132 | [`brewin-2018`](https://pmc.ncbi.nlm.nih.gov/articles/PMC6132786) | after-trauma, after-flood, inside, body-scenes, problems | Intrusive memories feel present, fragmented; amygdala threat response; hippocampal context weaker under extreme stress | matches |  |
| 133 | [`nhsw-menopause`](https://111.wales.nhs.uk/Encyclopaedia/m/article/menopauseandperimenopause) | children-away, inside, near, problems | 45-55; 12 months without period; hot flushes, sweats, palpitations, memory; self-care; bleeding after a year; before 45 tell doctor | **partly** | The page says early menopause can happen before 45 but gives no instruction to tell a doctor for that reason (asked twice). Advice itself is sound. |
| 134 | [`who-menopause`](https://www.who.int/news-room/fact-sheets/detail/menopause) | children-away, inside | Natural, not disease; 45-55; some few symptoms; hormonal and non-hormonal options; bone and heart risk; shame | matches |  |
| 135 | [`nhs-postmeno-bleeding`](https://www.nhs.uk/symptoms/post-menopausal-bleeding/) | children-away | Any bleeding a year after periods stop, even once: see doctor; usually not serious | matches |  |
| 136 | [`openstax-heat`](https://openstax.org/books/anatomy-and-physiology-2e/pages/24-6-energy-and-heat-balance) | children-away | Hypothalamus controls body temperature | matches |  |
| 137 | [`nhs-loneliness`](https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/feeling-lonely/) | two-homes, child-bride, after-divorce, children-away, first-year, wife-left-home, inside, near, problems | Most feel lonely sometimes, even among family; talk, phone, groups, enjoyable activity; GP after 2 weeks low mood | **partly** | "Not the name of an illness" is not said on this page (only source). |
| 138 | [`nhs-depression`](https://www.nhs.uk/mental-health/conditions/depression-in-adults/overview/) | two-homes, men, children-away, hurt-at-home, wife-left-home, caught-between, inside | Persistent low mood for weeks/months; not weakness; do not delay; talking therapy, medicine; most fully recover | **partly** | "Does not lessen" if you stay silent is stated as fact; the page says nothing about hiding feelings or untreated course, only not to delay. Only source on this line. |
| 139 | [`cntw-panic-2020`](https://web.cntw.nhs.uk/selfhelp/leaflets/Panic.pdf) | panic-inside | Panic does not cause going mad; panic is common | matches |  |
| 140 | [`nhs-child-anxiety`](https://www.nhs.uk/mental-health/children-and-young-adults/advice-for-parents/anxiety-in-children/) | tension, panic-inside, child-away, after-divorce, online-threat, wife-left-home, child-fear, inside, body-scenes, near, problems | Children: clingy, tearful, night waking, bedwetting; fear of dark; worry box, routine; doctor if lasting and disrupting; tummy ache | **partly** | Tummy ache is not on this page (asked twice); it is the only source here. The line itself is true.; Tummy ache is not on this page; only source on the line.; Real tummy pain from fear is not on this page.; Tuni is 7; the page ties fear of the dark to early childhood and preschool age.; "This age" (children here are up to 9) is narrower on the page (early childhood/preschool), and a night light is not mentioned.; Comfort from a familiar object is not stated on this page, its only source. |
| 141 | [`nhs-child-depression`](https://www.nhs.uk/mental-health/children-and-young-adults/advice-for-parents/children-depressed-signs/) | child-bride, low-mood, two-mirrors, near, problems | Children: irritable all the time, tired, withdrawn, eating less; see GP; tell a trusted adult | matches |  |
| 142 | [`nhs-ptsd-children`](https://www.nhs.uk/mental-health/conditions/post-traumatic-stress-disorder-ptsd/symptoms/) | child-away, after-trauma | Children re-enact event in play, wet bed, refuse to sleep alone, tummy aches | matches |  |
| 143 | [`nimh-ocd-2023`](https://www.nimh.nih.gov/health/publications/obsessive-compulsive-disorder-when-unwanted-thoughts-or-repetitive-behaviors-take-over) | ocd | Starts late childhood to young adulthood; children may not realise; adults notice | matches |  |
| 144 | [`who-infertility`](https://www.who.int/news-room/fact-sheets/detail/infertility) | childless | 12 months definition; about 1 in 6; male, female or unexplained causes; low self-esteem | matches |  |
| 145 | [`nhs-infertility`](https://www.nhs.uk/conditions/infertility/) | childless | GP after a year; sooner at 36+ or known problem; cause sometimes not found; no guarantee | matches |  |
| 146 | [`nhs-infertility-tests`](https://www.nhs.uk/conditions/infertility/diagnosis/) | childless | GP after one year, both partners together; blood tests for women, semen analysis for men | matches |  |
| 147 | [`nhs-grief`](https://nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/grief-bereavement-loss) | two-homes, breakup, after-divorce, grief, childless, inside, near, problems | Many kinds of loss; numbness, anger, guilt; no right way; doctor if low mood over 2 weeks | **partly** | Laughter as part of grief is not on this page (only source). |
| 148 | [`mariecurie-grief`](https://mariecurie.org.uk/information/grief/physical-symptoms) | grief, childless, problems | Grief: chest/throat tightness, hollow stomach, poor sleep, tiredness; have worrying symptoms checked | matches |  |
| 149 | [`hse-miscarriage`](https://www.hse.ie/conditions/miscarriage/recovery/) | childless | Heavy bleeding, severe pain, fever above 38 need urgent care; partner often overlooked | matches |  |
| 150 | [`govscot-miscarriage`](https://www.gov.scot/publications/miscarriage/pages/1/) | childless | Heavy or long bleeding, pain, temperature: contact hospital straight away | matches |  |
| 151 | [`govscot-partners`](https://www.gov.scot/publications/miscarriage-dads-partners/pages/1/) | childless | Miscarriage rarely caused by anything done; people ask about her, not partner; decide together who to tell | matches |  |
| 152 | [`hexi-men`](https://hexi.ox.ac.uk/infertility/men-and-coping-with-infertility) | childless | Men hid distress to stay strong for partner | matches |  |
| 153 | [`hexi-counselling`](https://hexi.ox.ac.uk/infertility/counselling-for-fertility-issues) | childless | Counselling helped some; made talking between partners easier for some | matches |  |
| 154 | [`bacp-infertility`](https://www.bacp.co.uk/bacp-journals/private-practice/2016/winter/relationships-and-infertility) | childless | Invisible grief of childlessness; men hide distress; partners can drift apart; talking helps understanding | matches |  |
| 155 | [`hasan-2023`](https://pmc.ncbi.nlm.nih.gov/articles/PMC10712886/) | childless | 300 women, one Dhaka centre, more than half with depressive symptoms | matches |  |
| 156 | [`nahar-2014`](https://ufdcimages.uflib.ufl.edu/IR/00/00/43/65/00001/Nahar%20and%20van%20der%20Geest%202014.pdf) | childless, near | Rural childless women kept away from ceremonies | matches |  |
| 157 | [`cdc-lead-2012`](https://www.cdc.gov/mmwr/preview/mmwrhtml/mm6133a1.htm) | childless | Lead found in some ayurvedic pills taken for fertility or pregnancy | matches |  |
| 158 | [`fda-ayurvedic-2025`](https://www.fda.gov/drugs/fraudulent-products/fda-warns-about-heavy-metal-poisoning-associated-certain-unapproved-ayurvedic-drug-products) | marriage-health, childless | Lead, mercury, arsenic in unapproved ayurvedic product | matches |  |
| 159 | [`nhs-memory-loss`](https://www.nhs.uk/symptoms/memory-loss-amnesia/) | memory, inside, near | Stress, anxiety, depression, poor sleep cause forgetting; often not serious; GP if daily life affected; bring someone | matches |  |
| 160 | [`shields-2017`](https://pmc.ncbi.nlm.nih.gov/articles/PMC5436944) | exam-bullying, memory, problems | Stress just before or during recall impairs memory retrieval | matches |  |
| 161 | [`greene-2021`](https://pmc.ncbi.nlm.nih.gov/articles/PMC8216590) | memory | Divided attention at encoding weakens new memory | matches |  |
| 162 | [`newbury-2021`](https://pmc.ncbi.nlm.nih.gov/articles/PMC8893218/) | memory | Sleep loss before or after learning weakens memory | **partly** | Too absolute, and the study covers only a full night without sleep, not short sleep. |
| 163 | [`nia-memory`](https://www.nia.nih.gov/health/memory-loss-and-forgetfulness/memory-problems-forgetfulness-and-aging) | memory, inside | Occasional misplacing normal; repeated questions, getting lost need doctor; thyroid, B12, sleep, medicines; ask before supplements | matches |  |
| 164 | [`nia-memory-guide`](https://order.nia.nih.gov/sites/default/files/2024-08/understanding-memory-loss.pdf) | memory | Lists, calendar, one place for keys; repeated questions, getting lost, recipes, bills need doctor | matches |  |
| 165 | [`nia-forgetfulness`](https://order.nia.nih.gov/sites/default/files/2021-01/forgetfulness-when-to-ask-for-help.pdf) | memory, inside | Forgetting from stress, anxiety, depression usually temporary; some causes treatable | matches |  |
| 166 | [`nhs-alzheimers-symptoms`](https://www.nhs.uk/conditions/alzheimers-disease/symptoms/) | memory | Repeated questions, misplacing, forgetting recent events; slowly gets worse | matches |  |
| 167 | [`nccih-dementia`](https://nccih.nih.gov/health/tips/alzheimers) | memory | No direct evidence supplements prevent dementia; ask doctor, do not delay visit | matches |  |
| 168 | [`nhs-wales-confusion`](https://111.wales.nhs.uk/Confusion%28delirium%29/) | voices, memory, when-to-go, inside | Sudden confusion is an emergency; infection, stroke, low sugar, head injury, medicines | matches |  |
| 169 | [`alzheimers-society-say`](https://www.alzheimers.org.uk/blog/language-dementia-what-not-to-say) | memory | Answer again calmly; saying I just told you does not help; person cannot help repeating | matches |  |
| 170 | [`who-emergencies`](https://www.who.int/news-room/fact-sheets/detail/mental-health-in-emergencies) | after-flood | Almost everyone distressed after emergencies, usually improves; community support; care in general health facilities | matches |  |
| 171 | [`koyra-2020`](https://pmc.ncbi.nlm.nih.gov/articles/PMC7059662/) | tension, after-flood, problems | Long-lasting grief, nightmares, survivor guilt; sirens, loudspeakers, thunder trigger fear; stigma, cost, not knowing care exists | **partly** | "Many on the coast" overstates: article ties the warning-sound fear to two respondents.; "Many" overstates: one respondent called it shameful, two did not know treatment exists.; Says untreated fear always lasts for years; study says some cases. Co-source nhs111w-ptsd was not read by me. |
| 172 | [`cdc-coping`](https://www.cdc.gov/disability-emergency-preparedness/communication-resources/coping-easy-read.html) | after-flood | Sleep, eat well, breaks from news, talk to people, avoid alcohol, drugs and unprescribed medicine | matches |  |
| 173 | [`cdc-children-disaster`](https://www.cdc.gov/children-and-school-preparedness/before-during-after/helping-children-cope.html) | after-flood | Young children cling and wet the bed; teens spend less time with friends | matches |  |
| 174 | [`unb-cyclone-2021`](https://unb.com.bd/category/bangladesh/tropical-storm-or-cyclone-preparedness-checklist-2021/70703) | after-flood | Choose shelter and cattle place early; papers in polythene; dry food, water, medicines, torch; follow forecasts | matches |  |
| 175 | [`bdrcs-cpp`](https://bdrcs.org/cyclone-preparedness-programm-cpp/) | after-flood | CPP volunteers spread official cyclone warnings to communities | matches |  |
| 176 | [`nhs-preg-mind`](https://www.nhs.uk/pregnancy/keeping-well/mental-health/) | pregnancy, inside, near, problems | Depression/anxiety can start in pregnancy; talk to someone; talking therapy; doctor picks medicine; do not stop medicine alone | **partly** | Benefit stated as certain; page only advises talking about feelings. |
| 177 | [`nhs-preg-tired`](https://www.nhs.uk/pregnancy/common-symptoms/tiredness/) | pregnancy, inside, near, problems | Hormones cause tiredness, nausea, emotional feelings; strange dreams; sleep on side, pillow under bump; hopelessness plus sleeplessness may be depression | matches |  |
| 178 | [`nhs-preg-vomit`](https://www.nhs.uk/pregnancy/common-symptoms/vomiting-and-morning-sickness/) | pregnancy, problems | Usually eases by 16 to 20 weeks; call if no fluids kept down 24 hours or dizzy on standing | matches |  |
| 179 | [`nhs-baby-moves`](https://www.nhs.uk/pregnancy/keeping-well/your-babys-movements/) | pregnancy | Movements slow, stop or change: call at once, do not wait until next day | matches |  |
| 180 | [`leeds-fetal-heart`](https://www.leedsth.nhs.uk/patients/resources/listening-to-your-babys-heart-rate/) | pregnancy | Baby heart rate 110 to 160 per minute | matches |  |
| 181 | [`oregon-pregnancy`](https://open.oregonstate.education/anatomy2e/chapter/maternal-changes-pregnancy-labor-birth/) | pregnancy | Placenta makes estrogen, progesterone, hCG; pituitary enlarges; blood volume up about 30%; pulse rises | matches |  |
| 182 | [`nhsinform-weeks`](https://www.nhsinform.scot/ready-steady-baby/pregnancy/your-baby-s-development/how-your-baby-develops-week-to-week/) | pregnancy | Weeks 23 to 24 baby hears mother's heartbeat | matches |  |
| 183 | [`who-maternal-mind`](https://www.who.int/teams/mental-health-and-substance-use/promotion-prevention/maternal-mental-health) | pregnancy | Common in pregnancy, treatable; severe distress can raise suicide risk | matches |  |
| 184 | [`mind-perinatal`](https://www.mind.org.uk/information-support/types-of-mental-health-problems/postnatal-depression-and-perinatal-mental-health/causes/) | pregnancy | Often a combination of factors; hormones unlikely the only cause | matches |  |
| 185 | [`nasreen-2011`](https://pmc.ncbi.nlm.nih.gov/articles/PMC3117808/) | pregnancy | Rural Mymensingh, 720 women; 18.3% depressive, 29.4% anxiety symptoms; practical help linked to lower anxiety | **partly** | Village study is used to prove that accompanying to a check-up works. It measured help with household chores and found only an association with lower anxiety. |
| 186 | [`nasa-eclipse`](https://science.gsfc.nasa.gov/attic/eclipse2017.gsfc.nasa.gov/eclipse-misconceptions.html) | pregnancy | Eclipse does not harm unborn baby; looking at the sun can damage eyes | matches |  |
| 187 | [`rangdin-food`](https://www.cambridge.org/core/product/2566DFB24271C0773044A529C5DD31F8/core-reader) | pregnancy | Some eat less for fear of a large baby, but rare (0.9% early, 3.7% late); most say eat more | matches |  |
| 188 | [`who-preg-food`](https://www.who.int/tools/elena/interventions/nutrition-counselling-pregnancy) | pregnancy | Enough energy and protein needed; in undernourished populations eating more lowers low-birth-weight risk | matches |  |
| 189 | [`thetech-sex`](https://www.thetech.org/ask-a-geneticist/which-parent-decides-whether-baby-will-be-boy-or-girl) | pregnancy | Neither parent chooses the sex; chance | matches |  |
| 190 | [`who-anc-2016`](https://www.who.int/news/item/07-11-2016-new-guidelines-on-antenatal-care-for-a-positive-pregnancy-experience) | pregnancy | Eight contacts, first within 12 weeks; nutrition counselling | **partly** | Neither cited page (this one or dghs-danger) says a check-up covers mental health. |
| 191 | [`who-birth-plan`](https://www.who.int/tools/your-life-your-health/life-phase/pregnancy--birth-and-after-childbirth/making-plans-for-childbirth-when-pregnant) | pregnancy | Plan place, transport, cost, companion, contacts, clean cloths to dry and wrap baby | matches |  |
| 192 | [`who-companion`](https://www.who.int/publications/i/item/WHO-SRH-20.13) | pregnancy | Companion of choice in labour is effective and improves outcomes | matches |  |
| 193 | [`dghs-danger`](https://nnhp.dghs.gov.bd/?page_id=49766) | pregnancy | Danger signs: bleeding, swelling, severe headache, blurred vision, fever, fits; at least 4 check-ups; plan transport, money, companion | matches |  |
| 194 | [`cdc-maternal`](https://www.cdc.gov/hearher/maternal-warning-signs/index.html) | pregnancy | Urgent signs: headache, vision, fever, swelling, breathlessness, chest pain, belly pain, bleeding, fluid, less movement | matches |  |
| 195 | [`nhs-postnatal-depression`](https://www.nhs.uk/mental-health/conditions/postnatal-depression/) | postpartum, inside, near, problems | Baby blues ease within 2 weeks; onset up to a year; sleep, bonding, guilt; fathers too; treatment; tell doctor if breastfeeding; recovery takes months | matches |  |
| 196 | [`nhs-postpartum-psychosis`](https://www.nhs.uk/mental-health/conditions/post-partum-psychosis/) | postpartum, when-to-go, inside | About 1 in 1,000; sudden, usually within 2 weeks; hallucinations, confusion; worsens fast; emergency same day; may not realise; most recover fully | matches |  |
| 197 | [`rcpsych-pp`](https://www.rcpsych.ac.uk/mental-health/mental-illnesses-and-mental-health-problems/postpartum-psychosis) | postpartum | Psychiatric emergency, seek help as fast as possible; not your fault | matches |  |
| 198 | [`rcpsych-pp-carers`](https://www.rcpsych.ac.uk/mental-health/mental-illnesses-and-mental-health-problems/postpartum-psychosis-for-carers) | postpartum, when-to-go | Very unwell within days; no need for sleep, voices, suspicion, thoughts of harm; illness not true feelings; urgent assessment | matches |  |
| 199 | [`app-pp-partners`](https://justonenorfolk.nhs.uk/media/lnkpb4dc/postpartum-psychosis-a-guide-for-partners.pdf) | postpartum, when-to-go | Always an emergency; mother will probably need help to look after baby safely | **partly** | Only source on the line, and it does not say never leave them alone. Keep the line, change the source. |
| 200 | [`rcpsych-pnd-carers`](https://www.rcpsych.ac.uk/mental-health/problems-disorders/postnatal-depression-for-carers) | postpartum | At least 1 in 10 mothers; an illness, not her fault; treatments work; partners at higher risk | matches |  |
| 201 | [`mind-perinatal-partners`](https://www.mind.org.uk/information-support/types-of-mental-health-problems/postnatal-depression-and-perinatal-mental-health/partners/) | postpartum | Partners can also develop mental health problems; lack of sleep, money, extra responsibility | matches |  |
| 202 | [`womenshealth-ppd`](https://www.womenshealth.gov/mental-health/mental-health-conditions/postpartum-depression) | postpartum, inside, problems | Hormones drop within 24 hours of birth, may lead to depression; rest, food, help; some antidepressants possible while breastfeeding | **partly** | Effect on mood stated as fact; page says researchers think it may. |
| 203 | [`bd-pnd-review-2025`](https://pmc.ncbi.nlm.nih.gov/articles/PMC11787471/) | postpartum | Violence, strained relations and preference for sons linked to postnatal depression | matches |  |
| 204 | [`witkowska-2024`](https://pmc.ncbi.nlm.nih.gov/articles/PMC10918694/) | postpartum, problems | Poor self-rated sleep linked with more depressive symptoms after birth | matches |  |
| 205 | [`eappen-2018`](https://pmc.ncbi.nlm.nih.gov/articles/PMC6315282/) | postpartum | Trained community health workers give talking therapy in homes | matches |  |
| 206 | [`edhborg-2015`](https://pmc.ncbi.nlm.nih.gov/articles/PMC4297274/) | postpartum | 21 rural mothers; constant worry, fear for baby's health | matches |  |
| 207 | [`nhs-sore-nipples`](https://www.nhs.uk/baby/breastfeeding-and-bottle-feeding/breastfeeding-problems/sore-nipples/) | postpartum | Pain common in first days; get help if pain at every feed or cracked | matches |  |
| 208 | [`syb-bonding`](https://sybhealthiertogether.nhs.uk/pregnant-women/maternal-mental-health/i-dont-feel-way-i-thought-i-would-about-my-baby) | postpartum | Bond may not come at once; grows over the first year; nothing to be ashamed of | matches |  |
| 209 | [`icon-crying`](https://www.cambspborochildrenshealth.nhs.uk/behaviour-emotions-and-mental-health/caring-for-your-crying-baby-icon/) | postpartum | Crying is normal; put baby down safely, few minutes, check often; never shake | matches |  |
| 210 | [`nhs-best-start-crying`](https://www.nhs.uk/best-start-in-life/baby/baby-basics/bonding-with-your-baby/understanding-your-baby/) | postpartum, problems | Put baby in a safe place, walk away, return after a few minutes | matches |  |
| 211 | [`cdc-hear-her`](https://cdc.gov/hearher/maternal-warning-signs/index.html) | postpartum | Thoughts of harming self or baby: seek care immediately | matches |  |
| 212 | [`nhs-child-anxiety-disorders`](https://www.nhs.uk/mental-health/children-and-young-adults/advice-for-parents/anxiety-disorders-in-children/) | body-pain, exam-bullying, all-eyes, child-fear, problems | Tummy aches; help when school, family or friends are affected; counselling and CBT; children pick up anxiety | **partly** | Only source on the line, but page has no play, no small steps, no parent training.; Handling fear in small parts is not on this page. |
| 213 | [`rch-anxiety`](https://rch.org.au/kidsinfo/anxiety/) | body-pain, child-away, all-eyes, child-fear, near, problems | Tummy ache and headache; doctor when daily life is affected; small steps; avoidance hard to break; do not dismiss; some keep struggling without help | **partly** | Only source on the line; page says nothing about threats making a child silent or hiding real danger. Stated as certain.; Stated as certain that a shamed child stops telling. RCH says only not to dismiss worries; WHO lists shame as an effect but not silence. |
| 214 | [`nhs-child-anger`](https://www.nhs.uk/mental-health/children-and-young-adults/advice-for-parents/help-your-child-with-anger-issues/) | storm-inside, child-fear, inside, problems | Anger from stress, anxiety, fear, bullying; name and draw it; slow breathing; walk away | matches |  |
| 215 | [`who-corporal`](https://www.who.int/news-room/fact-sheets/detail/corporal-punishment-and-health) | anger, adhd, child-fear | Hitting has no good outcome; threatening, scaring, humiliating, ridiculing are also harmful; shame, fear | **partly** | Only source on these lines; page does not mention shouting or how a child understands it.; Stated as certain that a shamed child stops telling. RCH says only not to dismiss worries; WHO lists shame as an effect but not silence. |
| 216 | [`cdc-lost-skills`](https://www.cdc.gov/act-early/milestones/18-months.html) | slow-learning, quiet-child, child-fear | Lost skills: talk to the doctor, do not wait | matches |  |
| 217 | [`cdc-act-early`](https://www.cdc.gov/act-early/families/concerned.html) | slow-learning, child-fear | Acting early can make a real difference; ask for specialist referral; do not wait | matches |  |
| 218 | [`nhs-memory`](https://www.nhs.uk/symptoms/memory-loss-amnesia/) | old-age, problems | Stress, anxiety, depression, poor sleep cause treatable memory loss; do not self-diagnose; bring someone | matches |  |
| 219 | [`nia-depression`](https://www.nia.nih.gov/health/mental-and-emotional-health/depression-and-older-adults) | old-age, near, problems | Not normal ageing; may show as irritability or aches; most improve; over two weeks see doctor; untreated can kill | matches |  |
| 220 | [`who-older`](https://www.who.int/news-room/fact-sheets/detail/mental-health-of-older-adults) | old-age | Loneliness and isolation affect about a quarter of older people; social activity can improve mental health | matches |  |
| 221 | [`nhsw-confusion`](https://111.wales.nhs.uk/Confusion%28delirium%29/) | old-age | Sudden confusion is an emergency, get help at once; causes infection, stroke, low sugar, head injury, medicines | matches |  |
| 222 | [`nia-connect`](https://www.nia.nih.gov/health/loneliness-and-social-isolation/loneliness-and-social-isolation-tips-staying-connected) | old-age, near | Lonely even among people; hearing loss leads to withdrawal, see doctor; daily contact; helping gives purpose; walk with others | matches |  |
| 223 | [`nia-forget`](https://www.nia.nih.gov/health/memory-loss-and-forgetfulness/memory-problems-forgetfulness-and-aging) | old-age | Repeating questions, getting lost, recipes, poor eating: see doctor; thyroid, B12, medicines treatable | matches |  |
| 224 | [`nia-signs`](https://www.nia.nih.gov/health/memory-loss-and-forgetfulness/age-related-forgetfulness-or-signs-dementia) | old-age | Repeated trouble with bills and decisions versus occasional slips | matches |  |
| 225 | [`alz-memory`](https://www.alzheimers.org.uk/about-dementia/stages-and-symptoms/dementia-symptoms/memory-loss) | old-age | Often retold memories are firmer than new ones; feelings may remain | matches |  |
| 226 | [`alz-talk`](https://www.alzheimers.org.uk/blog/language-dementia-what-not-to-say) | old-age | Test-like questions distress; "I just told you" does not help; answer calmly | **partly** | Shame and withdrawal stated as certain; page speaks of guilt, anxiety, stress, and does not mention "what day is it". |
| 227 | [`nhs-dementia-talk`](https://www.nhs.uk/conditions/dementia/living-with-dementia/communication/) | old-age, near | Slow, short sentences, time to reply; include in conversation; let them speak for themselves | matches |  |
| 228 | [`nia-care`](https://www.nia.nih.gov/health/caregiving/taking-care-yourself-tips-caregivers) | slow-learning, old-age, carer | Caregiver needs breaks; relatives share tasks; ask for help | matches |  |
| 229 | [`openstax-memory`](https://openstax.org/books/psychology-2e/pages/8-2-parts-of-the-brain-involved-with-memory) | slow-learning, old-age | Hippocampus is needed for new memories; old ones can survive its loss | matches |  |
| 230 | [`nhsinform-falls`](https://www.nhsinform.scot/healthy-living/preventing-falls/home-safety/prevent-falls-by-identifying-hazards-at-home/) | old-age | Clear floors, no wet floors, good light | matches |  |
| 231 | [`nida-treatment`](https://nida.nih.gov/publications/drugs-brains-behavior-science-addiction/treatment-recovery) | coming-back, near, problems | Treatable, managed not cured; relapse is not failure, change treatment; old dose after a break can kill; detox alone not enough | **partly** | Fading of cravings stated as certain; page does not say it.; First half matches (detox not enough); "month after month" is not on this page.; Routine, play and filling free time are not on this page. |
| 232 | [`nida-brain`](https://nida.nih.gov/publications/drugs-brains-behavior-science-addiction/drugs-brain) | coming-back | Reward and habit circuit changes, other pleasures fade; stress circuit; weaker prefrontal control | matches |  |
| 233 | [`nida-misuse`](https://nida.nih.gov/publications/drugs-brains-behavior-science-addiction/drug-misuse-addiction) | coming-back, near | Why people start; first choice voluntary, later control impaired; treatable | **partly** | Only source for this line; asked twice, the page says nothing about earlier treatment working better (only that earlier USE is riskier).; Only source for this line; the page does not mention shame or delayed help. |
| 234 | [`nhs-drug-help`](https://www.nhs.uk/live-well/addiction-support/drug-addiction-getting-help/) | coming-back | GP is a good start; talking therapy, medicine, detox, sometimes in hospital | matches |  |
| 235 | [`nhs-drug-families`](https://www.nhs.uk/live-well/healthy-body/advice-for-the-families-of-drug-users/) | coming-back | Family often plays an important role; relatives need support too | **partly** | Only source for this line; the page has nothing on signs, missing money, or how to ask. |
| 236 | [`adfam-enabling`](https://adfam.org.uk/help-for-families/you-and-your-loved-one/avoiding-enabling) | coming-back | Giving money can keep the use going; boundaries are hard | matches |  |
| 237 | [`nhs-alcohol-2026`](https://www.nhs.uk/conditions/alcohol-misuse/) | coming-back, problems | Stopping suddenly when dependent is very dangerous; shaking, sweating, fast heart, poor sleep, seizures; medical help first | matches |  |
| 238 | [`frank-emergency`](https://www.talktofrank.com/get-help/what-to-do-in-an-emergency) | coming-back | Unresponsive, breathing trouble, fit, blue lips: emergency number; recovery position; stay; tell crew the truth | matches |  |
| 239 | [`who-compulsory-2020`](https://www.who.int/news/item/01-06-2020-compulsory-drug-detention-and-rehabilitation-centres) | coming-back | No evidence that compulsory detention centres help; voluntary community care | **partly** | Only source for this line; the page does not mention beating or say it is a crime. The statement itself is right in Bangladeshi law.; Refusing family visits as a warning sign is on neither cited page (Daily Star says only that attendants are not allowed in centres). Reasonable safety advice, but unsourced. |
| 240 | [`maehira-2013`](https://pmc.ncbi.nlm.nih.gov/articles/PMC3846454) | coming-back | Dhaka: over half relapsed within two months; living alone raised risk; family problems a common reason | matches |  |
| 241 | [`dailystar-rehab-2020`](https://www.thedailystar.net/frontpage/news/rehabs-need-revamps-1998365) | coming-back | Many centres unlicensed, beatings alleged; licence needs psychiatrist and counsellors | matches |  |
| 242 | [`prothomalo-dnc-2025`](https://www.prothomalo.com/bangladesh/wvgkkx2ghe) | coming-back | Narcotics department survey: about 83 lakh people | matches |  |
| 243 | [`walter-2025`](https://pmc.ncbi.nlm.nih.gov/articles/PMC12627062/) | first-year | BDHS 2022: 20.4% of ever-married women had anxiety or depression symptoms; 79.5% of them sought no help | matches |  |
| 244 | [`gopalakrishnan-2023-mil`](https://doaj.org/article/bb119df0a55841dc81ec279f6757a431) | first-year | 200 newly married Nepali women: better ties with husband and mother-in-law, fewer depressive symptoms | matches |  |
| 245 | [`gopalakrishnan-2023-eating`](https://pmc.ncbi.nlm.nih.gov/articles/PMC10262909) | first-year | Newly married Nepali women always eating last had more depressive symptoms | matches |  |
| 246 | [`hruschka-2022`](https://pmc.ncbi.nlm.nih.gov/articles/PMC9703222/) | first-year | Women who move at marriage start with few close kin and build ties later | matches |  |
| 247 | [`van-raalten-2008`](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2556384/) | first-year | Practice lowers activity in some brain regions compared with a new task | matches |  |
| 248 | [`egner-2023`](https://pmc.ncbi.nlm.nih.gov/articles/PMC11409542) | first-year, near, problems | Switching and holding focus cost time, errors and effort | matches |  |
| 249 | [`nimh-men`](https://www.nimh.nih.gov/health/topics/men-and-mental-health) | men, hurt-at-home, caught-between, near, problems | Men: anger, irritability, sleep, headaches, digestive trouble; less treatment; earlier treatment works better | matches |  |
| 250 | [`nhs-money`](https://www.nhs.uk/every-mind-matters/lifes-challenges/money-worries-mental-health/) | men | Money worry and low mood feed each other; tell someone, write it down, activity, sleep routine | matches |  |
| 251 | [`mind-partners`](https://www.mind.org.uk/information-support/types-of-mental-health-problems/postnatal-depression-and-perinatal-mental-health/partners/) | men | Partners can get mental health problems around birth; sleep loss, money, extra duties | matches |  |
| 252 | [`james-hawkins-2018`](https://pmc.ncbi.nlm.nih.gov/articles/PMC6456076/) | men | Bangladeshi married men: money strain and male-dominance beliefs go with depressive symptoms | matches |  |
| 253 | [`kuhn-2020`](https://pmc.ncbi.nlm.nih.gov/articles/PMC7108692/) | men, wife-left-home | Matlab migrant men had more depressive symptoms than average, mostly negative feelings | matches |  |
| 254 | [`nhsscot-fds`](https://www.rightdecisions.scot.nhs.uk/dissociative-seizures/what-are-dissociative-seizures/?topic=neurology) | jinn-or-fit, problems | Blank spells, shaking, falling; all ages and cultures; no brain damage; can coexist with epilepsy | **partly** | Moving objects away is on neither cited page (nhsscot-fds, epsoc-fds). Advice itself is right; the source is missing.; That the person may hear is on neither cited page (nhsscot-fds, epsoc-fds). |
| 255 | [`epsoc-fds`](https://epilepsysociety.org.uk/node/3084) | jinn-or-fit, epilepsy, near | Not electrical, not put on; cause not always found; cannot tell by symptoms; psychotherapy; cushion head, do not restrain, stay | **partly** | Brain-wave test (EEG) is on neither cited page (epsoc-fds, ds-conversion-2025). |
| 256 | [`ninds-fnd`](https://www.ninds.nih.gov/functional-neurologic-disorder) | jinn-or-fit, problems | Brain working changes, not structure; symptoms genuine; adults and children; psychotherapy; relapses | **partly** | "In many it slowly lessens" is on neither cited page; this page says relapse is common despite treatment and gives no such figure. |
| 257 | [`sheffield-fds`](https://www.sth.nhs.uk/neurosciences/neurology/our-services/neurology-psychotherapy-service/what-are-functional-seizures-non-epileptic-seizures) | jinn-or-fit | Not consciously produced; witness description and video help the doctor | matches |  |
| 258 | [`epilepsy-bd-2020`](https://pmc.ncbi.nlm.nih.gov/articles/PMC7733657) | jinn-or-fit, epilepsy | About 6 in 10 with active epilepsy got no treatment; some went to kobiraj | matches |  |
| 259 | [`korail-2024`](https://pmc.ncbi.nlm.nih.gov/articles/PMC11738708/) | jinn-or-fit, epilepsy | Healers see sudden onset, fits, odd speech as jinn; few refer to hospital; authors want joint work | **partly** | Only source for this line; it says nothing about prayer giving mental strength. |
| 260 | [`gopalganj-2016`](https://pmc.ncbi.nlm.nih.gov/articles/PMC4884863) | jinn-or-fit | 2013 girls' school, 93 ill, no poison found, crowd and media made it spread | **partly** | In a story about fits, the line reads as if many girls had fits. Mostly stomach pain and headache; 7 of 93 had pseudo-seizures. Page blames crowd, media and rumour rather than fear. |
| 261 | [`nimh-bd-2019`](https://nimh.gov.bd/english/wp-content/uploads/2021/11/Mental-Health-Survey-Report.pdf) | jinn-or-fit, adhd | Age 7 to 17: ADHD 1.1%, conversion 0.4%, neurodevelopmental 5.1% | matches |  |
| 262 | [`ds-conversion-2025`](https://bangla.thedailystar.net/life-living/wellness/news-726696) | jinn-or-fit | Symptoms are real, not acting; check for epilepsy; no scolding, frightening or jharphuk; psychiatrist, counselling | matches |  |
| 263 | [`ilae-pnes-voices`](https://www.ilae.org/journals/epigraph/epigraph-vol-21-issue-2-spring-2019/inside-the-world-of-psychogenic-seizures-diagnosis-treatment-and-stigma) | jinn-or-fit, near | One patient hears all but cannot move; being called fake hurts; being believed helps | **partly** | "Many others say exactly this" is stronger than the page: one patient says it. The other cited page (nhsscot-fds) does not mention it. |
| 264 | [`nimh-pathway-2025`](https://pubmed.ncbi.nlm.nih.gov/41174073/) | jinn-or-fit | 46% had earlier seen a faith or traditional healer | matches |  |
| 265 | [`hrw-shackling`](https://www.hrw.org/report/2020/10/06/living-chains/shackling-people-psychosocial-disabilities-worldwide) | voices, jinn-or-fit | Chaining causes infection, nerve damage, muscle wasting, trauma; beatings and forced fasting described | matches |  |
| 266 | [`nhs-bipolar`](https://www.nhs.uk/mental-health/conditions/bipolar-disorder/) | bipolar, near, problems | High/low moods for days to weeks, less sleep, spending, irritability; cause unknown; do not stop medicine | matches |  |
| 267 | [`nhs-bipolar-living`](https://www.nhs.uk/mental-health/conditions/bipolar-disorder/living-with/) | bipolar | No cure but manageable with medicine and talking therapy; regular routine, plenty of sleep, avoid shift work | matches |  |
| 268 | [`rcpsych-bipolar`](https://www.rcpsych.ac.uk/mental-health/mental-illnesses-and-mental-health-problems/bipolar-disorder) | bipolar, near, problems | Starts at 15 to 25; friends notice first; no sleep; odd decisions; urgent help if not eating or at risk; mood diary | **partly** | Only source for this line; the page does not link high mood with forgetting to eat. |
| 269 | [`mind-bipolar-friends`](https://www.mind.org.uk/information-support/types-of-mental-health-problems/bipolar-disorder/for-friends-family/) | bipolar | Plan while well; signs vary by person; second opinion on big plans; meals, sleep, money help | **partly** | Dim light and few words called "the big help" is on neither cited page (mind-bipolar-friends, star-bipolar-2023); company, patience and help with sleep are. |
| 270 | [`nimh-bipolar`](https://www.nimh.nih.gov/health/publications/bipolar-disorder) | bipolar | Starts late teens or early adulthood; highs go unnoticed; antidepressant alone can trigger mania | matches |  |
| 271 | [`phillips-2014`](https://pmc.ncbi.nlm.nih.gov/articles/PMC4119497/) | bipolar | Emotion regions often respond more in mania; prefrontal control regions less | matches |  |
| 272 | [`star-bipolar-2023`](https://bangla.thedailystar.net/life-living/news-507531) | bipolar | Do not scold or argue; keep company; regular food and sleep; medicine only by doctor | **partly** | Only source for this line; the article does not mention prayer or religion. |
| 273 | [`shohel-2022`](https://pmc.ncbi.nlm.nih.gov/articles/PMC9662765/) | bipolar | Khulna, 13 interviews: stigma and family reputation keep people from help | matches |  |
| 274 | [`nimh-pathways-2018`](https://pmc.ncbi.nlm.nih.gov/articles/PMC6052552/) | bipolar | 40 people at the national institute: median one year to reach psychiatric care; 30% first saw a non-medical healer | matches |  |
| 275 | [`statpearls-stress`](https://www.ncbi.nlm.nih.gov/books/NBK541120/) | phobia, child-bride, child-away, after-divorce, slow-learning, two-mirrors, grief, all-eyes, storm-inside, hurt-at-home, carer, anatomy, inside, body-scenes, problems | Fast nerve/adrenaline path, slow hormone path; heart up, digestion down, muscles ready; returns to baseline | **partly** | Only source for this line; trembling is not on the page. |
| 276 | [`dickerson-kemeny-2004`](https://pubmed.ncbi.nlm.nih.gov/15122924/) | shame-cycle, child-bride, food-and-body, attraction, hurt-at-home, wife-left-home, caught-between, carer, inside, body-scenes, problems | Cortisol biggest when judged and not in control; peaks 21 to 40 minutes; not every stress raises it | **not checked** | Repeated in 24 places as always true, while the evidence note and body-scenes:/moments/cortisol say not every stress raises cortisol. |
| 277 | [`dickerson-2008`](https://sanlab.psych.ucla.edu/wp-content/uploads/sites/31/2016/03/Dickerson_2008_HealthPsych.pdf) | inside, problems | 89 students: cortisol rose only before judging audience, not with mere presence or alone | **partly** | Company was not tested as a help: with a non-judging person present cortisol stayed flat, the same as being alone. So absence of judgement matters, not the company. |
| 278 | [`mcewen-2019`](https://pmc.ncbi.nlm.nih.gov/articles/PMC6788742) | shame-cycle, child-bride, attraction, hurt-at-home, carer, inside, body-scenes, problems | Cortisol is not bad, helps adapt; high in morning, low in evening; one measurement says little | matches |  |
| 279 | [`statpearls-cortisol`](https://www.ncbi.nlm.nih.gov/books/NBK538239/) | child-bride, attraction, two-mirrors, hurt-at-home, wife-left-home, carer, inside, body-scenes, problems | Made in adrenal cortex, driven by ACTH, morning peak, self-limiting feedback, raises blood sugar | matches |  |
| 280 | [`konturek-2011`](https://pubmed.ncbi.nlm.nih.gov/22314561/) | child-bride, child-away, after-divorce, slow-learning, grief, anatomy, inside, body-scenes, problems | Stress alters gut movement, pain sense, secretion, microbes | **partly** | Appetite change is on neither cited page (konturek-2011, statpearls-stress). |
| 281 | [`berridge-robinson-2016`](https://pmc.ncbi.nlm.nih.gov/articles/PMC5171207) | shame-cycle, attraction, one-more, anatomy, inside, body-scenes, near, problems | Dopamine drives wanting more than liking; cues and imagery trigger it | matches |  |
| 282 | [`arnsten-2009`](https://pmc.ncbi.nlm.nih.gov/articles/PMC2907136/) | slow-learning, online-threat, all-eyes, storm-inside, hurt-at-home, one-more, inside, body-scenes, problems | Uncontrollable stress quickly weakens flexible thinking and self-control | **partly** | Losing known lines is about memory recall, which the page does not cover; it says well-rehearsed tasks can even be spared. |
| 283 | [`buhle-2014`](https://pmc.ncbi.nlm.nih.gov/articles/PMC4193464) | shame-cycle, attraction, two-mirrors, one-more, inside, body-scenes, problems | 48 studies: rethinking raises prefrontal/parietal activity, lowers both amygdalae | matches |  |
| 284 | [`laborde-2022`](https://pure.solent.ac.uk/en/publications/effects-of-voluntary-slow-breathing-on-heart-rate-and-heart-rate-/) | online-threat, two-mirrors, inside, body-scenes | 223 studies: slow breathing raises vagal heart-rate variability during and just after | **partly** | Only source for this line; the abstract does not mention the out-breath or heart rate slowing. The fact is right. |
| 285 | [`shimbo-2024`](https://www.nih.gov/news-events/nih-research-matters/anger-may-harm-heart-blood-vessel-health) | two-mirrors, storm-inside, carer, inside, body-scenes, problems | 280 adults: 8 minutes of recalled anger cut vessel widening for up to 40 minutes | **partly** | Heat in anger is on neither cited page (shimbo-2024, statpearls-stress).; Clenched jaw and fists are on neither cited page; nhs-anger has fists and tense muscles, not jaw. |
| 286 | [`stetler-miller-2011`](https://pubmed.ncbi.nlm.nih.gov/21257974/) | old-age, inside, problems | 361 studies: cortisol higher on average in depression, about half that in better studies, more in older inpatients | matches |  |
| 287 | [`moncrieff-2022`](https://www.ucl.ac.uk/news/2022/jul/no-evidence-depression-caused-low-serotonin-levels-finds-comprehensive-review) | long-illness, inside, body-scenes | No consistent evidence that low serotonin causes depression; do not stop medicine alone | **partly** | Role in sleep, appetite, mood, and the gut/brainstem location are on neither cited page; "researchers disagree" is also not on this page. |
| 288 | [`acevedo-2012`](https://pmc.ncbi.nlm.nih.gov/articles/PMC3277362) | attraction, inside, body-scenes, problems | Partner photos activated reward areas in 17 people; fMRI, no hormones measured | matches |  |
| 289 | [`nave-2015`](https://pubmed.ncbi.nlm.nih.gov/26581735/) | body-scenes | No robust evidence that oxytocin raises human trust | matches |  |
| 290 | [`msd-endocrine`](https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/principles-of-endocrinology/overview-of-the-endocrine-system) | two-mirrors, body-scenes | Hypothalamus, pituitary, stress axis, oxytocin in labour and milk release | matches |  |
| 291 | [`statpearls-melatonin`](https://www.ncbi.nlm.nih.gov/books/NBK534823/) | one-more, inside, body-scenes, problems | Pineal melatonin; light reaches clock through eyes; higher in darkness | matches |  |
| 292 | [`nir-tononi-2010`](https://pmc.ncbi.nlm.nih.gov/articles/PMC2814941) | inside, body-scenes, problems | REM: visual and emotion areas active, lateral prefrontal less; function of dreams unknown | matches |  |
| 293 | [`nimh-teen-brain`](https://www.nimh.nih.gov/health/publications/the-teen-brain-7-things-to-know) | child-bride, two-mirrors, one-more, inside, body-scenes, near, problems | Prefrontal cortex matures among the last; teen stress differs; sleep loss weakens impulse control | matches |  |
| 294 | [`fleming-2011`](https://pmc.ncbi.nlm.nih.gov/articles/PMC3789232) | inside, body-scenes | Young children's heart and breathing rates are faster and fall with age | matches |  |
| 295 | [`msd-ageing-heart`](https://www.msdmanuals.com/home/heart-and-blood-vessel-disorders/biology-of-the-heart-and-blood-vessels/effects-of-aging-on-the-heart-and-blood-vessels) | inside, body-scenes | With age exercise heart rate rises less; blood pressure rises more | **partly** | Page does not say blood pressure rises more on exertion in older people; only that stiff arteries raise systolic pressure. The claim itself is right but needs another source. |
| 296 | [`nimh-ptsd`](https://www.nimh.nih.gov/health/publications/post-traumatic-stress-disorder-ptsd) | inside, body-scenes, problems | Flashbacks relive trauma with racing heart, sweating; triggers; on guard | matches |  |
| 297 | [`openstax-ans-control`](https://openstax.org/books/anatomy-and-physiology-2e/pages/15-2-autonomic-reflexes-and-homeostasis) | phobia, child-away, online-threat, all-eyes, inside, body-scenes | Sympathetic nerves drive sweat via acetylcholine; parasympathetic slows resting heart; vagus carries signals to brain | matches |  |
| 298 | [`nhs-dizziness`](https://www.nhs.uk/symptoms/dizziness/) | inside, body-scenes | Dizziness causes, what to do, when to see GP | **partly** | Page says lie down and then rise slowly, not just sit; lying is safer if a faint is coming.; 'Doctor looks at eye movement and walking' is on neither nhs-dizziness nor nhs-tinnitus. Rest is fine. |
| 299 | [`nhs-pins-needles`](https://www.nhs.uk/symptoms/pins-and-needles/) | inside, body-scenes | Tingling: hyperventilation, diabetes; GP if recurring or long-lasting | matches |  |
| 300 | [`nhs-breathless`](https://www.nhs.uk/symptoms/shortness-of-breath/) | inside | 999: cannot get words out, blue lips; GP if worse lying down or swollen ankles | matches |  |
| 301 | [`nhs-tremor`](https://www.nhs.uk/conditions/tremor-or-shaking-hands/) | phobia, online-threat, all-eyes, inside, body-scenes, problems | Tremor worse with stress, tiredness, anxiety, anger, caffeine; GP if worsening | matches |  |
| 302 | [`hey-globus`](https://www.hey.nhs.uk/patient-leaflet/globus-sensation/) | two-homes, child-away, grief, all-eyes, quiet-child, inside, body-scenes, problems | Throat lump: very common, emotion, stress, muscle tension; sip water; doctor if it persists | **partly** | Second half contradicts the page: it recommends hard swallows, on saliva too, in place of throat clearing. Nothing says to cut dry swallowing.; Safe advice, keep it; but this only source does not name difficulty or pain on swallowing as a reason to see a doctor. |
| 303 | [`nhs-fainting`](https://www.nhs.uk/conditions/fainting/) | phobia, when-to-go, first-minutes, inside, problems | Fainting first aid: response, breathing, on back, legs up, pregnant on side, 999 after 1 minute; needle fainting | **partly** | Page requires NORMAL breathing before laying flat with legs up; gasping after a cardiac arrest could be taken as 'breathing'.; Advice is sound, but this is the only source on these lines and it says nothing on needles, injections, lying down beforehand or telling staff. |
| 304 | [`nhs-tiredness`](https://www.nhs.uk/symptoms/tiredness-and-fatigue/) | child-bride, long-illness, after-divorce, carer, inside, body-scenes, problems | Causes of tiredness; see GP after a few weeks; blood tests for anaemia, thyroid, diabetes | **partly** | States as certain that energy returns; page does not say so, only that treatment depends on the cause. |
| 305 | [`nhs-exam-stress`](https://www.nhs.uk/mental-health/children-and-young-adults/advice-for-parents/help-your-child-beat-exam-stress/) | exam-bullying, near, problems | Exam nerves normal; stomach/head pain; 8-10 hours sleep; no all-night cramming; pressure from family | **partly** | Only source on the line; page does not mention small chunks or breaks. |
| 306 | [`childline-exams`](https://www.childline.org.uk/info-advice/school-college-and-work/school-college/preparing-exams/) | exam-bullying | Start with questions you can answer; move on if stuck; pack things; sleep; breathe | matches |  |
| 307 | [`stopbullying-kids`](https://www.stopbullying.gov/kids/what-you-can-do) | exam-bullying, two-mirrors, quiet-child, near | Don't fight back, walk away, tell adult, sit with the bullied child | **partly** | Right message, keep it; but the page never says whose fault it is, gives no definition with name-calling/exclusion, and does not cover harassment or touch. |
| 308 | [`childline-bullying`](https://childline.org.uk/bullying) | exam-bullying, child-away, quiet-child | Keep a diary and screenshots; school must support; don't reply to messages | **partly** | Right and important message, keep it; but this only source says neither 'not your fault' nor 'tell another if one does not listen'. |
| 309 | [`hasan-2026`](https://pmc.ncbi.nlm.nih.gov/articles/PMC12918254/) | exam-bullying | Bullied students in three countries including Bangladesh report more loneliness | matches |  |
| 310 | [`bdnews24-ssc-2026`](https://bdnews24.com/education/e81d570bcef3) | exam-bullying | 690,608 did not pass SSC and equivalent in 2026 | matches |  |
| 311 | [`prothomalo-reexam-2026`](https://en.prothomalo.com/youth/education/qr5ikvqnr2) | exam-bullying | Failed SSC candidates now sit again next year | matches |  |
| 312 | [`dailystar-ragging-2019`](https://www.thedailystar.net/backpage/news/ragging-took-heavy-toll-buet-students-1833673) | exam-bullying | Hall ragging left many students depressed and hurt studies | matches |  |
| 313 | [`rcpsych-gambling`](https://www.rcpsych.ac.uk/mental-health/mental-illnesses-and-mental-health-problems/gambling-disorder) | gambling, near, problems | Chasing losses, false beliefs, borrowing, sleep, appetite, shame, CBT, family groups | matches |  |
| 314 | [`nhs-gambling`](https://www.nhs.uk/live-well/addiction-support/gambling-addiction/) | gambling | Gambling help: debts, blocking, trusted person, therapy | **partly** | Only source on the line; page has nothing about urges or waves.; Page says nothing on religion or prayer; it cannot support the first sentence. 'Get treatment too' is fine.; 'No new loan to pay an old one' is on neither cited page (nhs-gambling, emghs-family). |
| 315 | [`emghs-family`](https://www.eastmidlandsgambling.nhs.uk/help-and-support/advice-friends-and-family) | gambling | Family advice: signs, no blame, take over money for now, relapse after debts paid | **partly** | 'No new loan to pay an old one' is not on the page (it only lists multiple loans as a warning sign).; 'Straight to the creditor' is not advised on the page; it says help list bills and plan repayment. GamCare also warns that paying debts for someone is no long-term fix. |
| 316 | [`who-gambling`](https://www.who.int/news-room/fact-sheets/detail/gambling) | gambling, near | 1.2% of adults have gambling disorder; about six others affected; treatable | matches |  |
| 317 | [`brevers-2013`](https://pmc.ncbi.nlm.nih.gov/articles/PMC3960021) | gambling, one-more | Intermittent reward resists extinction; near misses; cues; weak inhibition; wins recalled more | matches |  |
| 318 | [`campbell-2008`](https://pubmed.ncbi.nlm.nih.gov/17662257/) | gambling | Loss-chasing is central to pathological gambling; reward-expectation areas active | matches |  |
| 319 | [`amit-debt-2020`](https://pmc.ncbi.nlm.nih.gov/articles/PMC7381269) | gambling | Nine Asian studies link debt with depression, anxiety, stress, suicidal thoughts | matches |  |
| 320 | [`asianews-gambling-2026`](https://asianews.network/bangladesh-parliament-passes-anti-gambling-law/) | gambling | Bangladesh 2026 law: taking part in online gambling is punishable | matches |  |
| 321 | [`mayo-male-depression`](https://www.mayoclinic.org/diseases-conditions/depression/in-depth/male-depression/art-20046216) | hurt-at-home, caught-between, near | Male depression: anger, escapism, headaches, digestion; not talking; seeking help is strength | matches |  |
| 322 | [`gram-2018`](https://pmc.ncbi.nlm.nih.gov/articles/PMC6167740/) | caught-between | Nepali husbands caught between wife and parents; mothers-in-law fear losing control | matches |  |
| 323 | [`repetti-2017`](https://www.psych.ucla.edu/wp-content/uploads/Repetti-Wang-Current-Opinion-2017.pdf) | caught-between, near | After stressful work days some withdraw, some are irritable at home | matches |  |
| 324 | [`nhs-anger`](https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anger/) | anger, storm-inside, hurt-at-home, caught-between, near, problems | Anger body signs, causes, breathing, avoid alcohol/drugs, counselling, GP if violent | matches |  |
| 325 | [`relate-family`](https://relate.org.uk/get-help/not-getting-your-partners-family) | caught-between | Calm time, 'I' statements, say what support you want, clear respectful boundaries | matches |  |
| 326 | [`usu-inlaws`](https://extension.usu.edu/relationships/faq/the-art-of-in-law-relations-strategies-for-success) | caught-between | Couple sets boundaries jointly, respectfully; united front; avoid blame | matches |  |
| 327 | [`mind-anger`](https://www.mind.org.uk/information-support/types-of-mental-health-problems/anger/anger-management/) | anger, near | Buy time, breathe, cold water, name feeling, 'I' statements, avoid drugs, help if violent | matches |  |
| 328 | [`mind-anger-causes`](https://mind.org.uk/information-support/types-of-mental-health-problems/anger/causes-of-anger) | anger | Childhood experience shapes how adults handle anger | matches |  |
| 329 | [`osu-anger`](https://news.osu.edu/breathe-dont-vent-turning-down-the-heat-is-key-to-managing-anger/) | anger | 154 studies, 10,189 people: calming the body lowers anger, venting does not | matches |  |
| 330 | [`fincham-2023`](https://pmc.ncbi.nlm.nih.gov/articles/PMC9828383/) | anger | 12 trials, 785 adults: breathwork lowered stress somewhat (g -0.35) | matches |  |
| 331 | [`who-burnout`](https://www.who.int/standards/classifications/frequently-asked-questions/burn-out-an-occupational-phenomenon) | anger, carer | Burn-out from unmanaged work stress; not a medical condition | matches |  |
| 332 | [`dreher-2022`](https://link.springer.com/article/10.1186/s12889-022-14173-x) | anger | 1,118 Mirpur garment workers: supervisor support linked to less poor health | matches |  |
| 333 | [`who-work`](https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work) | anger, carer | Work risks: job insecurity, low pay, harassment, overload; employers should change conditions | matches |  |
| 334 | [`nhs-mus`](https://www.nhs.uk/conditions/medically-unexplained-symptoms/) | body-pain, near, problems | 1 in 4 GP patients have unexplained symptoms; real; exercise, CBT, good outlook | **partly** | Tells the person to ask only the same doctor if something may have been missed. Neither cited source (nhs-mus, lowe-2024) recommends one doctor/one file; NHS says you can ask for a second opinion. Could keep someone with a missed illness from asking elsewhere. |
| 335 | [`rcpsych-mus`](https://www.rcpsych.ac.uk/mental-health/mental-illnesses-and-mental-health-problems/medically-unexplained-symptoms) | body-pain, problems | Two-way brain-body signals; stress worsens pain; reassurance fades; tests can add worry; build up gradually | matches |  |
| 336 | [`lowe-2024`](https://eprints.whiterose.ac.uk/id/eprint/213570/1/PIIS0140673624006238.pdf) | body-pain, near | Persistent symptoms: brain predictions vs signals; real; CBT small-to-moderate | **partly** | Tells the person to ask only the same doctor if something may have been missed. Neither cited source (nhs-mus, lowe-2024) recommends one doctor/one file; NHS says you can ask for a second opinion. Could keep someone with a missed illness from asking elsewhere.; 'All the wiring inside is fine' is certain; the paper calls the mechanism a working model and its definition includes people who do have a disease. |
| 337 | [`nhs-health-anxiety`](https://www.nhs.uk/mental-health/conditions/health-anxiety/) | body-pain | Health anxiety: checking, reassurance, internet; diary and reduce gradually; walk or call a friend | **partly** | Claims walking alongside 'lasts longer' than reassurance; no comparison on this page or cntw. |
| 338 | [`cntw-health-anxiety`](https://selfhelp.cntw.nhs.uk/self-help-guides/health-anxiety/print/659) | body-pain | Focus makes sensations noticeable; pressing hurts; reassurance fades; searching adds worry | **partly** | Claims companionship 'lasts longer' than reassurance; page makes no such comparison. |
| 339 | [`nhs-indigestion`](https://www.nhs.uk/conditions/indigestion/) | body-pain | Indigestion; GP for swallowing difficulty, blood, weight loss; stress worsens it | matches |  |
| 340 | [`nhs-iron`](https://www.nhs.uk/conditions/iron-deficiency-anaemia/) | body-pain | Anaemia: tiredness, palpitations; blood test | matches |  |
| 341 | [`nhs-b12`](https://www.nhs.uk/conditions/vitamin-b12-or-folate-deficiency-anaemia/symptoms/) | body-pain, inside | B12 lack: tingling, memory, low mood, tiredness, pounding heart; blood test; delay can leave damage | matches |  |
| 342 | [`cleveland-hidden`](https://health.clevelandclinic.org/is-a-hidden-medical-condition-causing-your-anxiety/) | body-pain | Thyroid, B12, caffeine, medicines, insecticides can cause anxiety; sudden onset, disorientation | matches |  |
| 343 | [`ekhuft-globus`](https://leaflets.ekhuft.nhs.uk/globus-sensation/html) | body-pain, problems | Globus: tears held back, stress, reflux; sips, yawn, jaw; swallowing normal | matches |  |
