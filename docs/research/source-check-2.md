# Sources against what the stories say: second half

Records 344 to 686 of [`evidence.json`](../../src/content/evidence.json) in file order, then our own [additions](additions.md). First half: `source-check-1.md`. Every page was opened on 2026-12-24 and read against the lines that cite it. **Nothing here is clinically reviewed; that comes before release.**

> **সংক্ষেপে:** ৩৪৩টা উৎসের ২৪৫টা পুরো মেলে, ৯৬টা আংশিক, ২টা দেখা যায়নি। কোনো উৎস গল্পের উল্টো কথা বলে না। যা মানুষের ক্ষতি করতে পারত, তা ঠিক করা হয়েছে। ছোট ৮৭টা লাইন নিচে "To fix"-এ আছে: যাঁর হাতে গল্প, তিনি পালিশ করার সময় ঠিক করে নিন।

| Matches | Partly | Does not | Not checked |
|---|---|---|---|
| 245 | 96 | 0 | 2 |

"Partly" means the page is right and says most of it, but a line goes a little further, or our title, year or summary in the register was off.

## For the expert first

1. **Stopping alcohol suddenly** (body cards, `withdrawal`): the card now says 999 for strong shaking, seeing things, or any seizure. The card also speaks of other drugs, and the page is only about alcohol.
2. **Low blood sugar** (`low-sugar`): sweet at once, measure again after 15 minutes, nothing by mouth when unconscious.
3. **Confidentiality.** Section 9 of the Mental Health Act 2018 protects patient records during a government inspection. It does not say in general that a doctor may not repeat what was said. `first-visit`, `who-helps` and `recovery` no longer claim that. A lawyer should read these three lines and the Act.
4. **Tensing muscles** (`practice`): with back trouble, muscle spasm or a serious injury the line now says leave it out. The page says "not recommended"; a doctor may still allow it.
5. **Blood poisoning from a foot wound** (`long-illness`): fever, confusion or fast breathing with a wound is 999 on the page. The story now adds fever and confused speech to its "within a day". Fast breathing is still not said.
6. **Medicine for children** (`therapies`, th-child-4): our line holds, but the WHO page it links only lists titles; the words are on its sub-pages.
7. **What we only read in summary:** `pesticide-depression-2023`, `meltdown-2023` (350), `dhaka-help-2026` (380, probably only 33 people) and `nahar-2020` (585).

## Changed at once (2026-12-24)

| Where | Before | Now | Source |
|---|---|---|---|
| body cards: withdrawal | doctor first, no danger signs | strong shaking, seeing things, any seizure: 999 or hospital | `nhs-alcohol-disorder` |
| body cards: low-sugar | something sweet | and again after 15 minutes; unconscious: nothing by mouth, on the side, 999 | `nhs-low-sugar` |
| body cards: caffeine | no danger signs | breathlessness, confusion, seizure: hospital | `cleveland-caffeine` |
| body cards: jaw | doctor if it stays | losing sight or seeing double, sore scalp, locked jaw: today | `nhs-tmd` |
| first-minutes: fm-drunk-5 | cannot be woken, or breath stops and starts | and a seizure | `nhs-alcohol-poisoning` |
| online-threat: reply to "I need not see the picture" | the messages are enough | do not delete anything | `nca-sextortion` |
| practice: pc-careful-3 | ask a doctor first | leave this exercise out | `va-pmr` |
| wife-left-home: wl-windows-4 | most wives heard insults | about four in ten wives of men abroad say people judge them | `rmmru-2020` |
| first-visit, who-helps, recovery: confidentiality | the law forbids telling anyone | records may not be made public without consent; ask at the start who will know | `bd-mha-2018`, `mind-in-therapy` |
| long-illness: foot wound | a doctor within a day | and with fever or confused speech: 999 | `duk-foot-urgent` |
| body cards: ringing ears, tears, burning head, winter light, a mother's worry, urine | went a little further than the page | the page's own meaning | their own |
| register | 36 titles, years or summaries off | corrected in `evidence.json` | |

**The line about insults.** The newspaper of 27 February 2019 gives 89%, and does not say of whom. RMMRU's own book on the same survey ([Social Cost of Migration](https://www.rmmru.org/newsite/wp-content/uploads/2020/03/Social-Cost-of-Migration.pdf), chapter 5, table 5.1.1, 1,094 wives) does not have that figure. Among wives of men abroad 40.4% speak of being judged by in-laws and neighbours, 69.6% of loneliness, 66.9% of too much work. Do not use 89%.

## Not checked

| Source | Why |
|---|---|
| `gilovich-2000` (508) | PubMed asked for a robot check, and it has no summary there. Left alone |
| `savitsky-2003` (509) | The publisher's page refused the reader. No copy was used |

Also not read: DNC's list of private treatment centres (a separate file), and the seven records added after 686 on the same day, which their own agent opened.

## Our own additions

[additions.md](additions.md), the lines marked [read], opened again:

| Line | Result |
|---|---|
| A1 bodily causes, "ask a doctor sooner" | matches Cleveland Clinic |
| A2 lump in the throat | matches the East Kent leaflet. "Trouble swallowing goes to a doctor" is **not** on it: use `hey-globus` or another page for that half |
| A2 the words of young men in a Dhaka slum | matches (60 interviews, Bhashantek, men of 18 to 29) |
| A4 change of life, 7 to 9 years | matches NHS, reviewed 19 May 2026 |
| A6 low mood is not simply low serotonin | matches the 2022 review. It says nothing against antidepressants working; never let the line sound like "medicine is useless". The replies to it were not read |
| B8 legal aid line | the number changed to 16699 in November 2025 (BSS); the app already has it |

The lines marked LEAD are ideas, not claims. Those that became stories or body cards were checked there, as records of the register.

## To fix

87 small lines. We judged none of them dangerous. **Whoever holds the story: do these while you polish it, then strike the row.** "Add source" with an address means: open it, then add it to `evidence.json`.

### adhd

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| check item, also near.json adhd | জিনিস হারাই, কথা ভুলে যাই | Page has forgetting everyday tasks, not losing things. NIMH lists losing things. | add source nimh-adhd | `nhs-adhd-young` |
| ad-doctor-8 | দেরি হলে বকা আর হারের ভার জমে। তখন মন খারাপ বা দুশ্চিন্তাও চেপে বসতে পারে। | Page only says anxiety or depression may be more likely with ADHD; it does not say delay or scolding causes it. | ADHD থাকলে মন খারাপ বা দুশ্চিন্তাও বেশি হতে পারে। তাই সেটাও দেখানো দরকার। | `nhs-adhd-young` |
| ad-strength-3 | যা ভালো লাগে, তাতে তার মন ঘণ্টার পর ঘণ্টা থাকতে পারে। | Page says some can hyper-focus on what interests them; no duration. | যা ভালো লাগে, তাতে তার মন গভীরে ডুবে যেতে পারে। | `rcpsych-adhd` |
| glossary Hyperfocus | ভালো লাগা কাজে এত ডুবে যাওয়া যে সময় বা ডাক টের পাওয়া যায় না। | Not noticing time or calls is not on the page. | ভালো লাগা কাজে মন খুব গভীরে ডুবে যাওয়া। তখন কাজ অনেক এগোতে পারে। | `rcpsych-adhd` |
| ad-doctor-7 | মেডিকেল কলেজের মানসিক রোগ বিভাগ বা শিশু বিকাশ কেন্দ্র। ঢাকায় জাতীয় মানসিক স্বাস্থ্য ইনস্টিটিউট। | Page does not name hospitals or say where to go; ds-bikash and nimh-contact must carry this. | drop source adhd-dhaka from this line | `adhd-dhaka` |
| ad-blame-3 | অলস। ফাঁকিবাজ। শুনতে শুনতে সে নিজেও তা-ই ভাবে। | "Lazy" is not on this page. RCPsych speaks of being labelled lazy and of low self-esteem. | replace source with rcpsych-adhd | `understood-adhd` |
| choice | "জুঁই পারে, তুমি পারো না কেন?" | No comparison by others on this page. | drop source understood-adhd; add a source on comparison and shame if who-corporal lacks it | `understood-adhd` |
| ad-body-3 | চুপ করে বসে থাকতেই তার সব শক্তি খরচ হয়ে যায়। | Neither cited page says sitting still uses all energy. CDC: paying attention takes extra effort and can be very tiring. | মন ধরে রাখতে তার বাড়তি শক্তি লাগে। তাই সে ক্লান্ত হয়ে পড়ে। | `understood-adhd` |
| ad-body-3 | চুপ করে বসে থাকতেই তার সব শক্তি খরচ হয়ে যায়। | Page: paying attention takes extra effort and can be very tiring. | মন ধরে রাখতে তার বাড়তি শক্তি লাগে। তাই সে ক্লান্ত হয়ে পড়ে। | `cdc-adhd-class` |

### after-divorce

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| tl-help-2 | দুই সপ্তাহ ধরে রোজ মন খারাপ, বা রোজকার কাজ আটকে গেলে দেখান। যত আগে, তত ভালো। | Daily tasks affected and "seek help early" are here; "two weeks" is not on the page, and this is the only source | add source: WHO, Depressive disorder fact sheet (https://www.who.int/news-room/fact-sheets/detail/depression): nearly every day for at least two weeks | `healthdirect-divorce` |
| tl-help-1 | বেশির ভাগ মানুষ ধীরে সামলে ওঠেন। একশো জনে ১০ থেকে ১৫ জনের কষ্ট অনেক দিন থাকে। | Page says how hard these 10-15% struggle, not how long | বেশির ভাগ মানুষ ধীরে সামলে ওঠেন। একশো জনে ১০ থেকে ১৫ জনের কষ্ট অনেক বেশি হয়। | `sbarra-2015` |

### attraction

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| tn-steps-2 | বারবার না দেখে, দেখার একটা সময় ঠিক করুন। | Setting a time is not in the readable part. Headspace advises muting or unfollowing when posts hurt. | বারবার না দেখে, কিছুদিন মিউট করে রাখুন। (source headspace-breakup) | `harvard-dopamine` |

### autism

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| au-brain-4 | টিকা থেকে হয় না। মায়ের ভুল থেকেও নয়। | Vaccine half is here; 'not the mother's fault' is on neither cited page (346, 347). True, but unsourced. Same for q2 'মায়ের কাজ' and the glossary 'কারও দোষও নয়'. | keep line; add source https://www.autistica.org.uk/what-is-autism/autism-myths-and-causes (says parenting is not to blame) | `nhs-autism` |
| q2 | টিকা বা মায়ের কাজ থেকে অটিজম হয় না। ঠিক কারণ এখনো পুরো জানা যায়নি। | WHO says nothing on parenting; it does list some pregnancy factors as linked (older parents, maternal diabetes, valproate), so 'মায়ের কাজ' is broader than any cited page | টিকা থেকে অটিজম হয় না, মায়ের লালনপালনের দোষেও নয়। ঠিক কারণ এখনো পুরো জানা যায়নি। (add source https://www.autistica.org.uk/what-is-autism/autism-myths-and-causes (says parenting is not to blame)) | `who-autism` |
| au-calm-1 | এই সময় বোঝানো, বকা বা প্রশ্ন কাজে আসে না। | This page tells you to ask if they are OK and wait for the reply; 'avoid questions' is on the Leicestershire page (359), which this line does not cite | add source leics-meltdown | `nas-meltdown` |
| au-body-4 | কারও উল্টো হয়। ব্যথা, গরম বা শব্দ কম টের পান। | Only 'less aware of sound' is on this page; less aware of pain or heat is not | add source https://raisingchildren.net.au/autism/behaviour/understanding-behaviour/sensory-sensitivities-asd (less aware of pain, warm clothes in summer) | `nas-sensory` |
| au-brain-2 | দরকারি খবরটা বেছে নেওয়ার কাজ সবার মস্তিষ্ক একভাবে করে না। | Filtering out what matters is not described; page speaks of taking in too much and being unable to process more. NHS (346) says only that attention can differ | সব খবর একসঙ্গে এলে সবার মস্তিষ্ক একভাবে সামলায় না। | `nas-sensory` |
| au-school-5 | মেয়েদের আর বড়দের অটিজম অনেক সময় চোখে পড়ে না। তাঁরা লুকিয়ে ক্লান্ত হয়ে যান। | Abstract does not mention missed autism, women, masking or tiredness (full text not read) | drop source here; add source https://www.nhs.uk/conditions/autism/signs-in-adults (masking, harder to see in women, exhausting) | `meltdown-2023` |
| au-doctor-1 | নাম ধরে ডাকলে ফেরে না, আঙুল দিয়ে দেখায় না, কথা আসতে দেরি: দেখিয়ে নিন। | Name and late speech are here; pointing is not, only 'fewer gestures' | add source https://www.cdc.gov/autism/signs-symptoms/index.html (no response to name by 9 months, no pointing by 18 months) | `nhs-autism-signs` |
| au-onset-4 | মা ডাকলে সে সব সময় ফেরে না। তবে শোনে। | Not responding when called is not on this page | add source nhs-autism-signs | `leics-differences` |
| au-school-5 | মেয়েদের আর বড়দের অটিজম অনেক সময় চোখে পড়ে না। তাঁরা লুকিয়ে ক্লান্ত হয়ে যান। | Only women and girls being less recognised is here; adults, hiding and tiredness are not | add source https://www.nhs.uk/conditions/autism/signs-in-adults | `leics-differences` |
| মানুষের ইশারা বা ঠাট্টা ধরতে পারি না | মানুষের ইশারা বা ঠাট্টা ধরতে পারি না | Gesture is here; jokes are not | add source nhs-autism-signs (not understanding sarcasm, taking things literally) | `leics-differences` |

### body cards (`inside.json`)

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| withdrawal (name) | মদ বা নেশা হঠাৎ ছাড়া | Page is about alcohol only | add a source for other drugs, or name: মদ হঠাৎ ছাড়া | `nhs-alcohol-disorder` |
| bowel (now) | পানি খান। কখন হয়, কী খেলেন, লিখে রাখুন। | Not on the symptoms page; it is on NHS's own IBS diet page | add source https://www.nhs.uk/conditions/irritable-bowel-syndrome-ibs/diet-lifestyle-and-medicines/ | `nhs-ibs` |
| bowel (shows) | বাইরে যাওয়ার আগে টয়লেট খোঁজেন, দাওয়াত এড়ান। | Behaviour not described on the page | drop source, or add one on living with IBS | `nhs-ibs` |
| blush (shows) | মুখ ঢাকেন, চোখ নামান, সরে যান। | Behaviour not on this page; same for 'চোখ নামান, কথা ছোট করেন, সরে যান।' in judged | drop source here; add one on social anxiety behaviour | `nhs-blushing` |
|  | গা গরম, ঝাপসা, কান বন্ধ, তারপর অন্ধকার। | signs before a faint are not on this page (hot, fading vision, ringing ears are on the Sheffield Children's NHS page) | add source https://library.sheffieldchildrens.nhs.uk/faints/ | `leicspart-needles` |
|  | মাথা চেপে ধরা, ভারী, চোখের পেছনে টান। | only "headaches"; tightness and pull behind the eyes not listed | মাথা ব্যথা, ভারী ভাব, কাঁধ আর পেশিতে টান। | `mind-anxiety-symptoms` |
|  | কম ঘুম, নতুন চাপ, পুরোনো জায়গা। | stress and context are here, sleep is not | add source https://pmc.ncbi.nlm.nih.gov/articles/PMC5526630/ (71 adults: 36 hours without sleep before the new learning weakened its recall) | `anderson-floresco-2022` |
|  | ভয় মুছে যায়নি। নতুন শেখাও আছে, একটু চাপা। | this model stresses inhibition and does not plainly say old fear stays beside new learning | add source https://pmc.ncbi.nlm.nih.gov/articles/PMC13397500/ (2026 review: old fear memory competes with a new one) | `anderson-floresco-2022` |
| talk therapy (time) | সাধারণত ৮ থেকে ১৬ বার। শুরুর দিকে কষ্ট বাড়তেও পারে। | The number is on the page; feeling worse at first is not | look on the page of `mind-in-therapy`, or drop the second half | `nhs-depression-treatment` |

### breakup

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| br-belief-2 | কষ্ট ছেলে মেয়ে দেখে আসে না। কান্না চেপে রাখতে হবে, এমনও নয়। | Not holding feelings back is here; that it hits men and women alike is not, crying is not named | add a source on men and heartbreak or grief for the first half (see cruse-men in the register) | `ccf-breakup` |

### food-and-body

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| fb-body-5 | অন্য অসুখেও এমন হয়। তাই আগে ডাক্তার। | Page never says other illnesses give the same signs; it only says a GP checks overall health and weight. Advice itself is safe. | শরীরটাও দেখে নেওয়া দরকার। তাই আগে ডাক্তার। | `nhs-eating` |
| fb-outside-3 | এ দেশে অনেকে ভাবেন, এমন কষ্ট শুধু বিদেশে হয়। | Page says many refuse to acknowledge these disorders exist and that people in Bangladesh get them too; not that they think it happens only abroad. | এ দেশে অনেকে মানতেই চান না, এমন কষ্টও হয়। | `ds-eating` |

### grief

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| gr-belief-6 | দোয়া ও প্রার্থনা মনকে ভর দেয়। ইমাম বা ভরসার মানুষের সঙ্গে কথাও বলুন। | talking to a faith leader is here; that prayer supports the mind is not | দোয়া ও প্রার্থনায় অনেকে ভরসা পান। ইমাম বা ভরসার মানুষের সঙ্গে কথাও বলুন। | `cruse-sensing-bn` |
| gr-people-4 | কী রাখবেন, কী সরাবেন, কবে, সেটা তিনিই ঠিক করবেন। | not on this page; Cruse says exactly this ("it's your choice and only you can know when it's the right time") | add source https://www.cruse.org.uk/sorting-through-belongings-after-a-death/ | `mariecurie-support` |
| gr-people-5 | শোকের সময় জমি বা টাকার কাগজে তাড়াহুড়ো নয়। বিধবার প্রাপ্য তাঁরই। | her right to property is here (as a recommendation); "do not rush land or money papers" is our own advice, not in the abstract | শোকের সময় না বুঝে জমি বা টাকার কাগজে সই নয়। বিধবার প্রাপ্য তাঁরই। (note in register: first sentence is our own advice) | `widows-bd-2026` |

### hurt-at-home

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| hm-steps-3 | নিরাপদ মনে হলে লিখে রাখুন কবে কী হয়েছে। লেখাটা ঘরে রাখবেন না। | the record part is here; "do not keep it at home" is our own addition (cautious, not harmful) | নিরাপদ মনে হলে লিখে রাখুন কবে কী হয়েছে। লেখাটা নিরাপদ জায়গায় রাখুন। | `mensadviceline` |

### long-illness

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| symptom item | দুই সপ্তাহ ধরে কিছুই ভালো লাগে না | The page gives no two-week limit. NIMH's Depression page does: most of the day, nearly every day, at least 2 weeks. | add source NIMH Depression https://www.nimh.nih.gov/health/publications/depression | `nice-cg91-public` |
| glossary Diabetes burnout, and register | বিষণ্নতা আর এটা এক জিনিস নয়। | The page says this of diabetes distress, not burnout, and adds that it can turn into depression if it does not go away. | বিষণ্নতার সঙ্গে এক নয়, তবে অনেক দিন চললে বিষণ্নতাও আসতে পারে। ডাক্তারকে জানান। | `duk-burnout` |
| lg-steps-4, and register | প্রতিবন্ধী সেবা ও সাহায্য কেন্দ্রে থেরাপি, কাউন্সেলিং, ক্রাচ দেওয়ার কথা। | Therapy and counselling are at the centres. Crutches are listed separately under the foundation; a 2018 news report shows one centre (Gaibandha) giving crutches. | প্রতিবন্ধী সেবা ও সাহায্য কেন্দ্রে থেরাপি, কাউন্সেলিং দেওয়ার কথা। ক্রাচের খোঁজও সেখানে নিন। | `crpd-bgd-2020` |

### marriage-health

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| mh-brain-2 | "আজ পারতেই হবে।" এই চাপটাকে মাথা বিপদের মতো ধরে। | worry about being able is here; that the brain takes the pressure as danger is not | "আজ পারতেই হবে।" এই চাপে দুশ্চিন্তা বাড়ে, শরীর সাড়া দিতে চায় না। | `ouh-anxiety-sex` |
| mh-sign-3 | আগে ভয় দেখানো হয়। তারপর বোতল। | both cited pages say sellers profit from men's fear, not that they first scare them | ভয়টা আগে থেকেই থাকে। সেটাকেই পুঁজি করে বোতল। | `tbs-street-cure-2022` |

### memory

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| me-belief-4b | ভরসার পড়শি আর দোকানিকে জানিয়ে রাখুন। একা পথে দেখলে তাঁরা যেন ফোন করেন। | Leaves out the page's condition: get the person's consent first if they can give it (our register lists it too). | আগে তাঁর মত নিন। তারপর ভরসার পড়শি আর দোকানিকে বলুন, একা দেখলে যেন ফোন করেন। | `alz-walking` |

### men

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| mn-belief-4c | আপনার ছেলে কাঁদলে থামতে বলবেন না। পাশে বসুন। | The APA page has no advice to parents. Child Mind Institute's page does: let boys cry, no shame, be open about feelings. | add source Child Mind https://childmind.org/article/how-to-build-boys-self-confidence/ | `apa-boys-2019` |

### nightmares

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| dr-help-1b | ফেলে রাখলে দিনে ঝিমুনি আসে, পড়া আর মেজাজ নষ্ট হয়, শুতেও ভয় লাগে। | Stated as certain for any nightmare; page says may, and only for the disorder of frequent nightmares. | ঘন ঘন হলে দিনে ঝিমুনি আসতে পারে, পড়া আর মেজাজে টান পড়তে পারে, শুতেও ভয় লাগতে পারে। | `mayo-nightmare` |

### one-more

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| om-why-3 | মন খারাপ, চাপ বা একা লাগা ভুলতে অনেকে গেমে ডুবে যায়। | page names stress, anxiety, sadness, boredom, anger; not loneliness; only source on this line | মন খারাপ, চাপ বা একঘেয়েমি ভুলতে অনেকে গেমে ডুবে যায়। | `raisingchildren-gaming` |

### online-threat

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| choice "বার্তা মুছে ফেলেছি" | তবু সাহায্য চাওয়া যায়। নাম, সময়, যেটুকু মনে আছে, লিখে রাখুন। | Page has nothing on already deleted messages or writing down what you remember. Advice is harmless. | add a source for this advice | `nca-sextortion` |
| glossary Take It Down, and register | আঠারোর আগে তোলা ছবি কিছু অ্যাপে আটকানোর বিনা খরচের সেবা। ছবিটা নিজের ফোনেই থাকে। | "Free" is not on the FAQ page; unicef-sextortion says it is free and anonymous. | add source unicef-sextortion | `takeitdown-faq` |
| ot-help-4 | চেপে রাখলে ভয়, ঘুমহীনতা, মন খারাপ জমতে থাকে। তাই দেরি নয়। | Study did not measure keeping it secret, and cannot show cause. | এমন হলে ভয়, ঘুমহীনতা, মন খারাপ আসতে পারে। তাই দেরি নয়, কাউকে বলুন। | `rahman-2023` |

### phobia

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| glossary Phobia | একটা জিনিস, জায়গা বা অবস্থার এমন তীব্র ভয়, যা আসল বিপদের চেয়ে অনেক বড় আর জীবনে বাধা দেয়। | "Bigger than the real danger" is not on this page; NHS 111 Wales says exaggerated or unrealistic sense of danger. | add source nhs111w-phobias | `nhs-phobias` |
| ph-mock-5 | ভয়টা বিপদের চেয়ে অনেক বড়। তবু কষ্টটা সত্যি। | Same gap. | add source nhs111w-phobias, drop nhs-phobias | `nhs-phobias` |
| ph-needle-6 | ভয়ে টিকা বা চিকিৎসা বাদ দেবেন না। | Page says nothing on needles, vaccines or skipping care. Advice is safe. | drop source nhs-phobias, add a source on needle fear and vaccines | `nhs-phobias` |
| ph-ladder-3 | একটা ধাপে থাকে, যতক্ষণ ভয়টা না নামে। তারপর পরেরটা। | Page and dailystar-lift-2025 only say time is increased gradually; neither says stay until fear drops. | একটা ধাপে একটু একটু করে সময় বাড়ায়। সহজ লাগলে তারপর পরেরটা। | `nhs111w-phobias` |
| glossary Graded exposure | ভয়ের জিনিসটার কাছে ছোট ছোট ধাপে যাওয়া। এক ধাপে ভয় নামলে তারপর পরের ধাপ। | Same: the second sentence is not on the page. | ভয়ের জিনিসটার কাছে ছোট ছোট ধাপে যাওয়া। সময় বাড়ে একটু একটু করে। | `nhs111w-phobias` |
| ph-avoid-2, q1 | মস্তিষ্ক তখন একটা ভুল শেখে: পালিয়েই বেঁচেছি। | Page says avoidance makes things worse, but not that the brain learns this. Mechanism needs its own source. | add a source on avoidance learning | `nhs111w-phobias` |
| ph-ladder-3 | একটা ধাপে থাকে, যতক্ষণ ভয়টা না নামে। তারপর পরেরটা। | Article: stay a short time, then lengthen it gradually; nothing on waiting for fear to fall. | একটা ধাপে একটু একটু করে সময় বাড়ায়। সহজ লাগলে তারপর পরেরটা। | `dailystar-lift-2025` |

### practice

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| pc-stop-1 | মাথা ঘুরলে, ব্যথা হলে, ভয় বাড়লে থামুন। | Pain/cramp is here; dizziness and rising fear are not (nor dizziness in nccih-meditation). Safe advice, only unsourced | keep the line; mark dizziness as our own advice or add a source | `va-pmr` |
| pc-careful-2 | চোখ বুজে চুপ করে বসলে কারও কারও অস্থিরতা বাড়ে। তাঁরা চোখ খোলা রাখুন। | More anxiety in some people is supported; closed eyes as the trigger and keeping eyes open are not on the page | add source: VA Seated Meditation handout (https://www.va.gov/wholehealth/veteran-handouts/docs/SeatedMeditation_Final508_07-25-2019.pdf), eyes may stay open | `nccih-meditation` |

### quiet-child

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| qc-why-6 | তিনজনে প্রায় দুজন পরে সাবলীল হয়। কে হবে, আগে বলা কঠিন। | page says it is hard to predict when this will happen in a particular child, not who | তিনজনে প্রায় দুজন পরে সাবলীল হয়। কার কবে হবে, আগে বলা কঠিন। | `nhs-stammering` |
| qc-when-2b | বড়রাও তোতলান। আটকে গেলে কথাটা তাঁকেই শেষ করতে দিন। | adults 1 in 50 is here; "let them finish" is not on this page | add source nhs111w-stammering (589), which says to avoid finishing their sentences | `nhs-stammering` |
| qc-why-6 | তিনজনে প্রায় দুজন পরে সাবলীল হয়। কে হবে, আগে বলা কঠিন। | page says it is hard to predict when this will happen in a particular child | তিনজনে প্রায় দুজন পরে সাবলীল হয়। কার কবে হবে, আগে বলা কঠিন। | `nhs111w-stammering` |
| qc-wait-7 | দেশের একজন বলেছেন, ক্লাসে আটকে গেলে শিক্ষক তাঁর উত্তর শোনেননি। | he said the teacher put him down by saying they had not understood anything he said; not that they did not listen | দেশের একজন বলেছেন, ক্লাসে আটকে গেলে শিক্ষক বলতেন, কিছুই বোঝা যায়নি। | `ds-speech` |
| qc-when-5 | স্পিচ থেরাপি দেশের সব জায়গায় নেই। কোথায় যাবেন, জানতে ১৬২৬৩। | therapy part is here; the 16263 number is not on this page and no other source is on this line | add the source used elsewhere in the register for 16263 | `ds-speech` |

### recovery

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| rc-plan-1 | খারাপ দিনে কী করবেন, ভালো দিনে লিখে রাখি। | Leaflet has only a written list of signs; making a plan while well is not on it, and this is the only source | add source: Mind, Planning for a mental health crisis (https://www.mind.org.uk/information-support/guides-to-support-and-services/crisis-services/planning-for-a-crisis/) | `nhsborders-relapse` |
| rc-child-1 | শিশু সব কথায় বলে না। খেলায়, ছবিতে বলে। | Page says nothing about children expressing feelings through play or drawing; only source on this line | add source: UNICEF, Why play matters in emergencies (https://www.unicef.org/parenting/emergencies/play-in-emergencies) | `nimh-children` |
| rc-rights-4 | নিজের ইচ্ছায় ভর্তি হলে ছুটিও চাওয়া যায়। | True under section 14, but not once the stay has become an involuntary one | নিজের ইচ্ছায় ভর্তি হলে সাধারণত ছুটিও চাওয়া যায়। | `bd-mha-2018` |

### shame-cycle

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| sc-brain-8 | একটু থেমে ভাবলে সামনের মস্তিষ্ক সাহায্য করে। "এটা টান, হুকুম নয়।" | the only cited page does not mention the front of the brain | একটু থামলে টানটা নেমে যাওয়ার সময় পায়। "এটা টান, হুকুম নয়।" | `gho-urges` |

### slow-learning

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| lt-school-5 | মারলে শেখা হয় না। দেশে স্কুলে মারা আইনে নিষেধ। | Ban rests on a court judgment and ministry rules; the page says no law passed by Parliament confirms it | মারলে শেখা হয় না। দেশে স্কুলে মারা আদালতের রায়ে নিষেধ। | `endcp-bd` |
| symptom label | চোখে কম তাকায়, একা একা খেলে | Page has "prefers to play alone", but nothing on poor eye contact as a sign | add source nhs-autism-signs (its page lists less eye contact) | `aap-language-delay` |
| lt-belief-2 | কারও দেরি সত্যিই কেটে যায়। কার কাটবে, আগে বোঝা যায় না। | First half is on the page; that nobody can tell beforehand is not stated | কারও দেরি সত্যিই কেটে যায়। কার কাটবে, জানতে দেখিয়ে নেওয়া ভালো। | `aap-language-delay` |
| lt-school-5c | আগে চোখ আর কান দেখান। তারপর শিক্ষকের সঙ্গে বসুন। | Order is reversed: page (and our own register) puts talking to the school first, then hearing and eyes. | আগে শিক্ষকের সঙ্গে বসুন। চোখ আর কানও দেখান। | `nhs-dyslexia` |

### storm-inside

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| ji-help-4 | বন্ধুত্ব, পড়া বা কাজ বারবার ভাঙলে, বা রাগে কেউ আঘাত পেলে, দেরি নয়। | Page mentions break-ups but not study, work or this threshold for seeking help; safe advice, only unsourced here | keep the line; add a source on when to seek help | `nhs-mood-swings-empty` |

### tension

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| te-belief-4b | জর্দা, গুল বা সিগারেটে একটু আরাম লাগে। নেশাটা নামলেই অস্থিরতা ফিরে আসে। | relief and withdrawal are only in 629, which is about cigarettes; for smokeless tobacco neither page says it | add source MedlinePlus nicotine and tobacco, https://medlineplus.gov/ency/article/000953.htm (covers smokeless tobacco; withdrawal: anxiety, tense, restless); wording can stay | `cdc-smokeless` |

### therapies

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| th-onset-1 | ভাবনা, মন, শরীর, কাজ। একটা টানলে আরেকটা শক্ত হয়। | Page only says CBT changes how you think and act; the thought-feeling-body-action link is not on it, and this is the line's only source | add source: South London and Maudsley NHS, CBT page (https://slam.nhs.uk/cognitive-behavioural-therapy), which says all four are interconnected | `nhs-talking-types` |
| th-cbt-5 | ভাবনাটা বদলালে মন, শরীর আর কাজও একটু বদলায়। | Same gap: body not on this page | add the same South London and Maudsley CBT source | `nhs-talking-types` |
| th-close-2 | বেশির ভাগ মানুষ কোনো না কোনো পথে আগের চেয়ে ভালো থাকেন। | Page says treatment works but not that most people improve. The other source (nhs-ptsd-treatment) says it for PTSD only, so the general claim has no source | drop source here; add American Psychiatric Association, What is Psychotherapy? (https://www.psychiatry.org/patients-families/psychotherapy/: about 75% show some benefit), and write: কথার চিকিৎসায় বেশির ভাগ মানুষ কিছু না কিছু উপকার পান। | `who-mental-disorders` |
| th-child-4 | শিশুর ওষুধ লাগলে ঠিক করেন শুধু বিশেষজ্ঞ। | Not readable on the linked page; the sub-page on antidepressants (2023 update) carries it for depression, another for anxiety | keep the line; change URL to https://www.who.int/teams/mental-health-and-substance-use/treatment-care/mental-health-gap-action-programme/evidence-centre/child-and-adolescent-mental-disorders/antidepressants-tca | `who-mhgap-child` |

### two-homes

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| tw-first-4 | পাকিস্তানের কয়েকজন স্ত্রী গবেষকদের বলেছেন, তাঁরা কাঁদতেন একা একা। | only one first wife says "I used to cry in isolation"; others say lonely and distressed | পাকিস্তানের এক প্রথম স্ত্রী গবেষকদের বলেছেন, তিনি কাঁদতেন একা একা। | `naseer-2021` |
| tw-second-6 | সেই গবেষণায় দ্বিতীয় স্ত্রীরাও বলেছেন একা লাগা, ভয় আর খোঁটার কথা। | second wives tell of loneliness, being ignored and criticism; "afraid" and "uncertain" are a first wife's words | সেই গবেষণায় দ্বিতীয় স্ত্রীরাও বলেছেন একা লাগা, অবহেলা আর খোঁটার কথা। | `naseer-2021` |

### two-mirrors

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| symptom chip | একটুতেই রাগ বা কান্না | moods are not described on this page and it is the only source on the line | add source raisingchildren.net.au "Moods: helping pre-teens and teens manage emotional ups and downs" (2024), https://raisingchildren.net.au/pre-teens/mental-health-physical-health/about-mental-health/ups-downs (says ups and downs come more often and stronger; does not mention crying) | `raisingchildren-puberty` |
| kb-steps-2 | মাসিকের কদিন আগে মন খারাপ বা রাগ হয়? দুই মাস তারিখ লিখে দেখো। | page says keep a diary but gives no number of cycles | add source nhs-pmdd (619): at least 2 menstrual cycles; or see what nhs-pms (400) says | `nhsinform-pms` |

### voices

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| vo-belief-8 | দোয়া আর ডাক্তার, দুটোই একসঙ্গে চলতে পারে। | Survey has no finding on both together; it is the app's own advice. Line is safe, the source only half fits. | keep line, drop source or add one that says prayer can go along with treatment | `arafat-imams-2025` |
| vo-belief-3 | কড়াইলের রোগীদের এক গবেষণায় প্রায় অর্ধেক আগে কবিরাজ বা ধর্মীয় চিকিৎসকের কাছে গিয়েছিলেন। | 46% fits, but the group appears to be only 33 people; the line and limits do not say so | কড়াইলের অল্প কয়েকজন রোগীর এক গবেষণায় প্রায় অর্ধেক আগে কবিরাজ বা ধর্মীয় চিকিৎসকের কাছে গিয়েছিলেন। (limits: মাত্র ৩৩ জন; পুরো লেখায় মিলিয়ে নিতে হবে) | `dhaka-help-2026` |

### who-helps

| Line | It says now | What the page says | New wording or source | Source |
|---|---|---|---|---|
| wh-harm-2 | বেঁধে রাখলে শরীর শুকায়, ঘা হয়, নতুন আঘাত জমে। | Page says infections, nerve damage, muscle wasting; sores are not mentioned, nor found in the part of the full report read | বেঁধে রাখলে শরীর শুকায়, সংক্রমণ হয়, মনে নতুন আঘাত জমে। | `hrw-chains-2020` |
| wh-harm-3 | মার, ছ্যাঁকা, না খাইয়ে রাখা। এগুলো চিকিৎসা নয়, নির্যাতন। | Beating and forced fasting are here; burning is not, and the other source is the 2018 Act | add a source on burning by healers, or: মার, শিকল, না খাইয়ে রাখা। এগুলো চিকিৎসা নয়, নির্যাতন। | `hrw-chains-2020` |
| wh-teacher-2 | সবার সামনে নয়, একা জিজ্ঞেস করা। | Page is written for the pupil and does not say a teacher should ask in private; only source on this line | keep as our own advice, or add a source for teachers | `youngminds-school` |

## Every record

| No. | Source | Cited in | Claim in a few words | Result |
|---|---|---|---|---|
| 344 | [ssd12-bd-2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11760037/) | body-pain | pain most common in the Bangladeshi sample; belly pain in children | partly |
| 345 | [nimh-somatic-2021](https://banglajol.info/index.php/bjpsy/article/view/71928) | not cited | 40.7% of somatic patients at NIMH Dhaka had seen non-doctors before | partly |
| 346 | [nhs-autism](https://www.nhs.uk/conditions/autism/what-is-autism/) | autism | brain develops differently, from birth, not illness, not from vaccines or parenting, no cure | partly |
| 347 | [who-autism](https://www.who.int/news-room/fact-sheets/detail/autism-spectrum-disorders) | autism | 1 in 127; varied needs; vaccines no; early support helps; families need support | partly |
| 348 | [nas-meltdown](https://www.autism.org.uk/advice-and-guidance/behaviour/meltdowns/all-audiences) | autism, body cards | meltdown = temporary loss of control, not naughtiness; what bystanders do | partly |
| 349 | [nas-sensory](https://www.autism.org.uk/advice-and-guidance/about-autism/sensory-processing) | autism, body cards | over/under-sensitivity, ear defenders, warn ahead, few words, don't stop stimming | partly |
| 350 | [meltdown-2023](https://pubmed.ncbi.nlm.nih.gov/36632658/) | autism | 32 adults: overwhelmed by senses, information, emotion; want to be alone | partly |
| 351 | [sylhet-autism](https://link.springer.com/article/10.1186/s41257-023-00089-w) | autism, slow-learning | 22 Sylhet parents: evil eye, jinn, fate; amulet then doctor; mothers blamed and carry most care | partly |
| 352 | [ds-autism-2024](https://www.thedailystar.net/node/3579956) | autism | IPNA in Dhaka; basic care in district hospitals; little outside cities | matches |
| 353 | [ds-bikash](https://tds-images.thedailystar.net/news/bangladesh/news/shishu-bikash-centres-govt-cuts-specialist-care-children-special-needs-3985071) | adhd, autism, slow-learning | Shishu Bikash centres in public hospitals since 2008; cuts | matches |
| 354 | [pa-autism](https://www.prothomalo.com/opinion/column/cl7cywqjjx) | autism | autism is hidden; mothers are blamed | partly |
| 355 | [nhs-autism-signs](https://www.nhs.uk/conditions/autism/signs-in-children/) | autism | no response to name, late speech, fewer gestures, sensory discomfort, girls harder to spot | partly |
| 356 | [nice-cg128](https://www.nice.org.uk/guidance/CG128/chapter/1-Guidance) | autism | refer when language or social skills are lost; hearing and vision results; take parents' worry seriously | matches |
| 357 | [cdc-autism-screening](https://www.cdc.gov/autism/diagnosis/index.html) | autism | no blood test; history and behaviour | matches |
| 358 | [leics-sensory](https://www.leicspart.nhs.uk/autism-space/health-and-lifestyle/sensory-processing/) | autism | hand flapping, rocking, watching the same thing calms | partly |
| 359 | [leics-meltdown](https://www.leicspart.nhs.uk/autism-space/health-and-lifestyle/meltdowns-and-shutdowns) | autism | same overload: some burst out, some go quiet | matches |
| 360 | [leics-differences](https://leicspart.nhs.uk/autism-space/all-about-autism/autistic-differences-and-difficulties) | autism | routine, deep interest, different communication; girls missed more | partly |
| 361 | [endcp-bd](https://endcorporalpunishment.org/reports-on-every-state-and-territory/bangladesh/) | adhd, autism, slow-learning | school beating ruled unlawful by High Court 2011; 2010 circular | partly |
| 362 | [openstax-senses](https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing) | autism, body cards | sound, sight, touch pass the thalamus to temporal, occipital and touch cortex | matches |
| 363 | [ccf-breakup](https://health.clevelandclinic.org/how-to-get-over-a-breakup) | body cards, breakup | feel the feelings, sleep and routine, don't text or look, call a friend, no fixed time, when to get help | partly |
| 364 | [kidshelpline-breakup](https://kidshelpline.com.au/node/1947) | breakup | usually no one to blame; many feelings; one day at a time; talk; gets easier | matches |
| 365 | [brook-breakup](https://www.brook.org.uk/your-life/how-to-get-over-a-breakup/) | body cards, breakup | block contact, no public anger, trusted friends, no fixed time, exercise, writing, counsellor for anger | partly |
| 366 | [marshall-2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3472530/) | breakup | 464 people: more looking at ex's page, more distress and longing, less growth | matches |
| 367 | [kross-2011](https://pmc.ncbi.nlm.nih.gov/articles/PMC3076808/) | body cards, breakup, two-homes | 40 people, unwanted breakup within 6 months; photo of ex wakes some pain areas | matches |
| 368 | [bd-life-events-2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9910653/) | breakup | Khulna: 2 of 8 student patients linked distress to a breakup | matches |
| 369 | [rahman-2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12247659) | child-bride | 2,408 married girls 15-19: 14.6% over depression cutoff; closeness lower, pregnancy and violence higher | matches |
| 370 | [who-adolescent-pregnancy](https://www.who.int/en/news-room/fact-sheets/detail/adolescent-pregnancy) | child-bride, pregnancy | girls of 10 to 19 have higher risk in pregnancy and birth | matches |
| 371 | [nimh-psychosis](https://www.nimh.nih.gov/health/publications/understanding-psychosis) | body cards, voices | onset age, many causes, over a year before care, early treatment better, patient shares decisions | matches |
| 372 | [nimh-schizophrenia](https://www.nimh.nih.gov/health/publications/schizophrenia) | voices | feels real; most not violent; don't stop medicine without doctor | matches |
| 373 | [who-schizophrenia](https://www.who.int/news-room/fact-sheets/detail/schizophrenia) | voices | one third full remission; stigma; treatments; onset late teens to twenties, men earlier | matches |
| 374 | [mind-voices](https://www.mind.org.uk/information-support/types-of-mental-health-problems/hearing-voices/helping-someone-who-hears-voices/) | voices | accept it is real to them; same person; ask how it feels; distract; help seek support; care for self | matches |
| 375 | [mhfa-psychosis](https://www.mentalhealthcommission.ca/wp-content/uploads/drupal/KEC_MHFAPsychosisGuidelines_ENG_0_1.pdf) | voices | don't argue, laugh, dismiss; honest; short sentences; no touch without permission; choices; emergency | matches |
| 376 | [jardri-voices](https://ajp.psychiatryonline.org/doi/full/10.1176/appi.ajp.2010.09101522) | body cards, voices | 10 studies, 68 patients: speech, hearing and memory areas active | matches |
| 377 | [moseley-2013](https://pmc.ncbi.nlm.nih.gov/articles/PMC3870271) | voices | theory: own inner speech not recognised as own | matches |
| 378 | [howes-2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4780291) | voices | hypothesis: dopamine change gives ordinary things extra weight | matches |
| 379 | [arafat-imams-2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12528799) | voices | 358 imams: 87% say it is an illness, 85% say treatment helps | partly |
| 380 | [dhaka-help-2026](https://pubmed.ncbi.nlm.nih.gov/41174073/) | voices | about half of Korail patients at NIMH had first seen a healer | partly |
| 381 | [dhaka-caregivers-2023](https://www.medrxiv.org/content/10.1101/2023.06.01.23290855v1) | voices | 175 Dhaka caregivers: average burden moderate to severe | matches |
| 382 | [cdc-seizure-aid](https://www.cdc.gov/epilepsy/first-aid-for-seizures/index.html) | epilepsy, first-minutes, when-to-go | what to do and not do in a seizure | matches |
| 383 | [who-epilepsy](https://www.who.int/news-room/fact-sheets/detail/epilepsy) | body cards, epilepsy, first-minutes | epilepsy facts, treatment works for most | matches |
| 384 | [ctg-seizure-attendants](https://www.banglajol.info/index.php/JCMCTA/article/view/83877/54652) | epilepsy | 390 attendants: 40.5% jinn, 59.6% leather, 11.6% spoon, 6.7% correct aid | matches |
| 385 | [epilepsy-action](https://www.epilepsy.org.uk/info/seizures) | body cards, epilepsy | sudden burst of electricity, mostly short, warning feeling, no memory, after-effects, other causes | matches |
| 386 | [nidirect-epilepsy](https://www.nidirect.gov.uk/conditions/epilepsy) | body cards, epilepsy | signs and when to call | matches |
| 387 | [cdc-epilepsy-treatment](https://www.cdc.gov/epilepsy/treatment/index.html) | epilepsy | treatment and not stopping alone | matches |
| 388 | [cdc-epilepsy-safety](https://www.cdc.gov/epilepsy/health-safety-concerns/index.html) | epilepsy | water, fire, heights | matches |
| 389 | [nhs-overactive-thyroid](https://www.nhs.uk/conditions/overactive-thyroid-hyperthyroidism/) | body cards | signs of a fast thyroid | matches |
| 390 | [nhsw-underactive-thyroid](https://111.wales.nhs.uk/encyclopaedia/t/article/thyroid,underactive) | body cards, wife-left-home | signs of a slow thyroid | matches |
| 391 | [nhs-iron-anaemia](https://www.nhs.uk/conditions/iron-deficiency-anaemia/) | body cards, wife-left-home | tired, breathless, palpitations, pale, headache; periods, pregnancy, bleeding; blood test | matches |
| 392 | [nhs-low-sugar](https://www.nhs.uk/conditions/low-blood-sugar-hypoglycaemia/) | body cards | sugar at once when low | partly |
| 393 | [cleveland-hidden-anxiety](https://health.clevelandclinic.org/is-a-hidden-medical-condition-causing-your-anxiety/) | body cards | bodily causes behind anxiety | matches |
| 394 | [nhs-alcohol-disorder](https://www.nhs.uk/conditions/alcohol-use-disorder/) | body cards | sudden stop: symptoms within 6-12 h, can be dangerous, get help first | partly |
| 395 | [cleveland-caffeine](https://my.clevelandclinic.org/health/diseases/caffeine-overdose) | body cards | caffeine symptoms; 400 mg adults; emergency signs | partly |
| 396 | [pesticide-depression-2023](https://pubmed.ncbi.nlm.nih.gov/37217130/) | body cards | insecticide and low mood | matches |
| 397 | [nhs-head-injury](https://www.nhs.uk/conditions/head-injury-and-concussion/) | after-trauma, body cards | danger signs after a blow | matches |
| 398 | [nhs-epilepsy-symptoms](https://www.nhs.uk/conditions/epilepsy/symptoms/) | body cards | kinds of fits, when 999 | matches |
| 399 | [nhs-ibs](https://www.nhs.uk/conditions/irritable-bowel-syndrome-ibs/symptoms/) | body cards | cramps, bloating, loose or hard stool; worse with stress; warning signs; four weeks | partly |
| 400 | [nhs-pms](https://www.nhs.uk/conditions/pre-menstrual-syndrome/) | body cards, two-mirrors | mood, anxiety, tiredness before period; cause not fully known; two-cycle diary; doctor | partly |
| 401 | [nhs-menopause-symptoms](https://www.nhs.uk/conditions/menopause-and-perimenopause/symptoms/) | body cards | mood, fog, palpitations, flushes, sleep; 7-9 years; see doctor | matches |
| 402 | [nhs-confusion](https://www.nhs.uk/symptoms/confusion/) | body cards, memory, when-to-go | sudden confusion is an emergency | matches |
| 403 | [nhs-blushing](https://www.nhs.uk/symptoms/blushing/) | body cards | blushing from embarrassment, heat, anxiety; rosacea, menopause, thyroid, medicines; doctor | partly |
| 404 | [nhs-tmd](https://www.nhs.uk/conditions/temporomandibular-disorder-tmd/) | body cards | jaw, ear, temple pain; grinding, stress; soft food, massage; urgent signs | partly |
| 405 | [nhs-tinnitus](https://www.nhs.uk/conditions/tinnitus/) | body cards | cause often unclear; linked conditions; stress worsens; emergency signs; pulse-beat urgent | partly |
| 406 | [nhs-hyperacusis](https://www.nhs.uk/conditions/hyperacusis/) | body cards | everyday sound too loud; unclear cause; talking therapy, relaxation; doctor | partly |
| 407 | [leicspart-needles](https://www.leicspart.nhs.uk/wp-content/uploads/2021/08/overcoming-your-fear-of-needlesv1.pdf) | body cards | pulse/BP rise then drop; applied tension timing; signs before a faint | partly |
| 408 | [nhs-unexplained-symptoms](https://www.nhs.uk/conditions/medically-unexplained-symptoms/) | body cards | symptoms real; GP rules out causes; talking therapy, activity, rest; often improves | matches |
| 409 | [nhs-depression-treatment](https://www.nhs.uk/mental-health/conditions/depression-in-adults/treatment/) | body cards | about 4 weeks, 4 to 6 months, 8 to 16 sessions | matches |
| 410 | [crying-review-2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6201288) | body cards | nerve route of tears, brain areas, triggers, relief depends on others, body signs | partly |
| 411 | [mind-anxiety-symptoms](https://www.mind.org.uk/information-support/types-of-mental-health-problems/anxiety-and-panic-attacks/symptoms/) | body cards | body signs of anxiety; toilet more often; reassurance seeking | partly |
| 412 | [nhs-arrhythmia](https://www.nhs.uk/conditions/arrhythmia/) | body cards | heart rhythm signs | matches |
| 413 | [nhs-asthma-symptoms](https://www.nhs.uk/conditions/asthma/symptoms/) | body cards | asthma signs and emergency | matches |
| 414 | [nhs-exercise-depression](https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/exercise-for-depression/) | body cards | regular exercise lifts mood, more useful in milder depression, 10-minute walk | matches |
| 415 | [cochrane-exercise-2026](https://www.cochrane.org/about-us/news/exercise-treat-depression-yields-similar-results-therapy) | body cards | 73 trials, about 5,000 people, moderate benefit, similar to therapy | matches |
| 416 | [anderson-floresco-2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC8616908) | body cards | fear learning, brain areas, repeated stopping, fear can return and why | partly |
| 417 | [dantzer-2006](https://pmc.ncbi.nlm.nih.gov/articles/PMC2909644) | body cards | immune signals reach brain by blood and vagus; tiredness, low appetite, withdrawal | matches |
| 418 | [nhs-diabetes](https://www.nhs.uk/conditions/diabetes/) | body cards | thirst, more urine, tiredness, weight loss; see doctor soon | matches |
| 419 | [nhs-uti](https://www.nhs.uk/conditions/urinary-tract-infections-utis/) | body cards | older people may be confused | matches |
| 420 | [nhs-sad-treatment](https://www.nhs.uk/mental-health/conditions/seasonal-affective-disorder-sad/treatment) | body cards | daylight outdoors daily; light box evidence; time of day | partly |
| 421 | [rees-2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6510846) | body cards | 14 studies; prenatal anxiety linked to child emotional problems; size | partly |
| 422 | [bd-men-worry-2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9426265/) | body cards, marriage-health | 48.6% of 311 men with a concern; 63.4% untrained first; street sellers | partly |
| 423 | [strong-dhat-2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9680840/) | marriage-health | fear that semen loss harms for good; real symptoms; rule out causes; treatable | matches |
| 424 | [nhs-norfolk-body](https://www.fyinorfolk.nhs.uk/friendships-relationships/masturbation/) | marriage-health, shame-cycle | no health risk, no permanent change; get help if it disrupts life | matches |
| 425 | [nhs-erection](https://www.nhs.uk/conditions/erection-problems-erectile-dysfunction/) | body cards, marriage-health | common, see a doctor | matches |
| 426 | [nhs-vaginismus](https://www.nhs.uk/conditions/vaginismus) | marriage-health | involuntary tightening, causes, other causes of pain, treatable, see doctor | matches |
| 427 | [ouh-anxiety-sex](https://www.ouh.nhs.uk/media/wiengchw/92098anxiety.pdf) | marriage-health | anxiety lowers desire and arousal; worries about performance and partner; brain reads pressure as danger | partly |
| 428 | [phw-psychosexual](https://phw.nhs.wales/knowledge-article/sexual-health-information/psychosexual-help) | body cards, marriage-health | anyone can be affected, common; therapy alone or together; doctor first | matches |
| 429 | [healthy-respect-consent](https://www.healthyrespect.co.uk/something-else-is-on-my-mind/consent-explained/) | marriage-health, shame-cycle | consent every time, in relationships, absence of no, changing mind | matches |
| 430 | [unwomen-vaw-faq](https://www.unwomen.org/en/articles/faqs/faqs-types-of-violence-against-women-and-girls) | marriage-health | forced sex within marriage is violence | matches |
| 431 | [tbs-street-cure-2022](https://www.tbsnews.net/features/panorama/how-cash-sexual-insecurities-men-505142) | marriage-health, shame-cycle | sellers' one-cure claims, use of fear, unknown contents, organ harm, lead | partly |
| 432 | [nhs-bleeding-after](https://www.nhs.uk/symptoms/vaginal-bleeding-between-periods-or-after-sex/) | marriage-health | missed period with bleeding and pain | matches |
| 433 | [nm-pornography-2026](https://nm.org/healthbeat/healthy-tips/emotional-health/when-pornography-becomes-a-problem) | body cards, shame-cycle | use to cope with stress, sadness, boredom; cycle; triggers; therapies; couples | matches |
| 434 | [bd-students-porn-2022](https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2022.1046813/pdf) | shame-cycle | 646 students, online, June-July 2022, 75.9% in past two months | matches |
| 435 | [gola-2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC9295236/) | shame-cycle | loss of control plus harm; moral distress alone not enough | matches |
| 436 | [cardoso-2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10903672/) | shame-cycle | loneliness link, most use not problematic, moral burden and shame | partly |
| 437 | [phw-pornography](https://phw.nhs.wales/knowledge-article/sexual-health-information/pornography) | shame-cycle | false expectations; physical act not loving relationship; no pressure | matches |
| 438 | [relate-porn](https://relate.org.uk/get-help/porn-addiction) | shame-cycle | counselling alone or with partner; partner's pain | partly |
| 439 | [gho-urges](https://www.gamblinghelponline.org.au/support-yourself-or-others/maintaining-change/understanding-urges) | shame-cycle | urge as wave; delay, distract; practice; front of brain helps | partly |
| 440 | [harvard-detox](https://www.health.harvard.edu/brain-health/do-you-need-a-dopamine-detox) | shame-cycle | dopamine cannot be removed; change habits and surroundings | matches |
| 441 | [bd-cyber-2026](https://bdlaws.minlaw.gov.bd/act-1710/section-57966.html) | attraction, shame-cycle | the 2026 cyber law and its punishments | matches |
| 442 | [esafety-sextortion](https://www.esafety.gov.au/key-issues/image-based-abuse/take-action/deal-with-sextortion) | online-threat, shame-cycle | do not pay or send; keep evidence; block; tell someone; police; bank; not your fault | matches |
| 443 | [coker-2002](https://uknowledge.uky.edu/crvaw_facpub/211) | hurt-at-home | 6,790 women, 7,122 men; link with poor health and depression in both | matches |
| 444 | [huntley-2019](https://core.ac.uk/download/195284995.pdf) | body cards, hurt-at-home | 12 studies; why men stay silent; what helps | matches |
| 445 | [mensadviceline](https://mensadviceline.org.uk/male-victims/support-for-male-victims/) | not cited | abuse not only physical; no retaliation; dated record; papers, cash, phone, injuries | partly |
| 446 | [karim-2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8133476/) | hurt-at-home | 24 villages; 9.7% of men, 95.6% of women report emotional abuse | matches |
| 447 | [bd-legal-aid-2000](https://bdlaws.minlaw.gov.bd/act-details-834.html) | hurt-at-home | free legal help for those who cannot pay | matches |
| 448 | [kaan-pete-roi-about](https://kaanpeteroi.org/who-we-are/) | hurt-at-home | number, hours, no name needed | matches |
| 449 | [cruse-sensing](https://www.cruse.org.uk/what-does-it-mean-to-sense-someone-whos-died/) | grief | hearing, seeing, sensing the dead is common and mostly not illness | matches |
| 450 | [cruse-sensing-bn](https://www.cruse.org.uk/wp-content/uploads/2022/05/Sensing-someone-who-has-died-Bengali.pdf) | grief | normal part of grief; rest; talk to friend, relative, faith leader; prayer | partly |
| 451 | [cruse-growing](https://www.cruse.org.uk/get-help/growing-around-grief) | grief | grief stays, life grows around it; no fixed time | matches |
| 452 | [cruse-children](https://www.cruse.org.uk/understanding-grief/grief-experiences/children-young-people/supporting-children-and-young-people-after-someone-dies/) | grief | children move in and out of grief; play; clear words; self-blame | matches |
| 453 | [cruse-say](https://www.cruse.org.uk/understanding-grief/how-to-help-someone-with-grief/what-to-say-when-someone-is-grieving/) | grief | avoid "time heals", "I know how you feel"; listen | matches |
| 454 | [cruse-men](https://www.cruse.org.uk/?p=2255) | grief | men pressed to be strong and silent, talk less | matches |
| 455 | [cruse-suicide](https://cruse.org.uk/wp-content/uploads/2023/09/Death-by-suicide.pdf) | grief | less support, felt blame, stigma, silence; many causes | matches |
| 456 | [mind-suicide-loss](https://www.mind.org.uk/information-support/guides-to-support-and-services/bereavement/bereavement-by-suicide/) | grief | guilt and shame common; nobody to blame; own suicidal thoughts | matches |
| 457 | [mind-bereaved-friends](https://www.mind.org.uk/information-support/guides-to-support-and-services/bereavement/for-friends-and-family/) | grief | say the name, share memories, listen, be there, do not ask how | matches |
| 458 | [mariecurie-support](https://www.mariecurie.org.uk/information/grief/supporting-grieving-family-friend) | grief | practical help, listening, remembering, special days; belongings | partly |
| 459 | [sueryder-guilt](https://www.sueryder.org/grief-support/about-bereavement-and-grief/feeling-guilty-for-being-okay-after-someone-dies/) | grief | guilt after laughter; grief ebbs and flows; not forgetting | matches |
| 460 | [oconnor-2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8858332) | grief | brain expects the loved one; learning absence takes time | matches |
| 461 | [eisma-2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10291380/) | grief | ICD-11 six months, culture, impairment; uncommon; treatable | matches |
| 462 | [komischke-2024](https://pubmed.ncbi.nlm.nih.gov/38573714/) | grief | 22 trials, 2,602 people, grief symptoms fall on average | matches |
| 463 | [bukhari-1303](https://sunnah.com/bukhari:1303) | grief | Prophet wept for son Ibrahim; tears are mercy; words | matches |
| 464 | [widows-bd-2026](https://scholars.uky.edu/es/publications/psychosocial-challenges-faced-by-older-widows-in-bangladesh-a-qua/) | grief | poverty, exclusion, mistreatment; property rights; do not rush papers | partly |
| 465 | [jbcps-rta-2022](https://www.banglajol.info/index.php/JBCPS/article/view/61888) | after-trauma | 202 crash inpatients in one Dhaka hospital, 41.1% above PCL-S cutoff | matches |
| 466 | [nhs-adhd-young](https://www.nhs.uk/conditions/adhd-children-teenagers/) | adhd, body cards | symptoms, girls missed, under 5s, look-alikes, 15 to 20 minute slots, medicine by specialist, mood and suicide risk | partly |
| 467 | [nhsw-adhd](https://111.wales.nhs.uk/encyclopaedia/a/article/adhdinchildrenandyoungpeople) | adhd | brain works differently, starts in childhood | matches |
| 468 | [nimh-adhd](https://www.nimh.nih.gov/health/publications/attention-deficit-hyperactivity-disorder-what-you-need-to-know) | adhd | six months, two settings, impairment, look-alikes, genes, adults, praise | matches |
| 469 | [nimh-adhd-brain](https://www.nimh.nih.gov/news/science-updates/2024/nih-researchers-identify-brain-connections-associated-with-adhd-in-youth) | adhd, body cards | deep region to frontal connections differ in over 8,000 youth; frontal areas and attention | matches |
| 470 | [rcpsych-adhd](https://www.rcpsych.ac.uk/mental-health/mental-illnesses-and-mental-health-problems/adhd-in-adults) | adhd | adult change, hyperfocus, strengths, relief, keys, family | partly |
| 471 | [adhd-dhaka](https://www.banglajol.info/index.php/bjpsy/article/view/93181) | adhd | 50 children, mean age 9.3, 76% boys; where to go for help | partly |
| 472 | [cdc-adhd-about](https://www.cdc.gov/adhd/about/index.html) | adhd | cause unknown, genes matter, limit screen time | matches |
| 473 | [understood-adhd](https://www.understood.org/en/articles/what-adhd-feels-like-to-me) | adhd | inside feelings: lost words, noise, restlessness, constant effort, feels lazy, compared | partly |
| 474 | [cdc-adhd-class](https://www.cdc.gov/adhd/treatment/classroom.html) | adhd, body cards | extra effort, breaks, movement, fewer distractions, short tasks, clear directions, praise | partly |
| 475 | [adhd-history](https://pubmed.ncbi.nlm.nih.gov/26740929/) | adhd | descriptions from late 18th century textbooks | matches |
| 476 | [cdc-adhd-diagnosis](https://www.cdc.gov/adhd/diagnosis/index.html) | adhd | hearing and vision tests, look-alikes | matches |
| 477 | [nhs-eating](https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/eating-disorders/overview/) | body cards, food-and-body, two-mirrors | coping through food, who, cold, tired, dizzy, periods, criticism, GP, most recover | partly |
| 478 | [nhs-eating-parents](https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/eating-disorders/advice-for-parents/) | food-and-body | no blame, I statements, anger hides fear, no looks talk, table talk, activity after meal, praise, keep trying | matches |
| 479 | [nimh-eating](https://www.nimh.nih.gov/health/publications/eating-disorders) | food-and-body | not a choice, any body and sex, mixed causes, bones, slow pulse, suicide risk, family treatment, early help | matches |
| 480 | [oxford-eating](https://oxfordhealth.nhs.uk/camhs/carers/ed/) | food-and-body | understand feelings, no force feeding, shared activities, enjoyable meals | matches |
| 481 | [oxford-eating-help](https://oxfordhealth.nhs.uk/camhs/carers/ed/when-to-get-help) | food-and-body | early help, signs needing a medical check | matches |
| 482 | [lothian-eating](https://apps.nhslothian.scot/files/sites/2/Worsening-symptom-advice-for-eating-disorders-CAMHS-v1.1-PIL.pdf) | food-and-body | help for eating trouble | matches |
| 483 | [cci-starvation](https://www.cci.health.wa.gov.au/~/media/CCI/Mental-Health-Professionals/Eating-Disorders/Eating-Disorders---Information-Sheets/Eating-Disorders-Information-Sheet---What-is-Starvation-Syndrome.pdf) | body cards, food-and-body | what little food does to body and mind | matches |
| 484 | [eating-bd-2023](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10665554/) | food-and-body | 700 students, two universities, 30.6% at risk | matches |
| 485 | [ds-eating](https://www.thedailystar.net/shout/news/living-eating-disorder-3069501) | food-and-body | relatives remarks, sibling comparison, shame, avoiding dawat, disbelief | partly |
| 486 | [hhs-social-2023](https://www.hhs.gov/sites/default/files/sg-youth-mental-health-social-media-summary.pdf) | food-and-body | comparison, body dissatisfaction, disordered eating, girls | matches |
| 487 | [anchal-2022](https://en.prothomalo.com/bangladesh/70-per-cent-girls-face-body-shaming-and-other-harassment) | food-and-body, two-mirrors | relatives 37%, friends 22%, weight, skin colour, 1,014 women | matches |
| 488 | [thi-2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8744913) | body cards, child-away | 17 studies, emotional violence most common, on-call exhaustion, isolation | matches |
| 489 | [madrasa-qol-2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11297253) | child-away | 373 Mirpur students 8 to 18, feeling safe linked with better life quality, no boarding difference | matches |
| 490 | [aboutkidshealth-homesick](https://aboutkidshealth.ca/homesickness) | body cards, child-away | normal at any age, signs, familiar item, calls or letters, trusted person, no teasing | matches |
| 491 | [umich-dopamine](https://prod.lsa.umich.edu/psych/news-events/all-news/faculty-news/dopamine--explained.html) | attraction | dopamine not directly pleasure, more about wanting | partly |
| 492 | [harvard-dopamine](https://www.health.harvard.edu/brain-health/do-you-need-a-dopamine-detox) | attraction | cannot detox, brain needs dopamine, change habits and surroundings, set a time to look | partly |
| 493 | [blumenthal-2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10295201/) | attraction | many regions and signals in love; thoughts return when apart; fMRI limits | matches |
| 494 | [headspace-breakup](https://www.headspace.org.au/young-people/dealing-with-relationship-breakups/) | attraction | mixed feelings, space, mute, food, rest, movement, people, no contact when upset | matches |
| 495 | [owh-dating-abuse](https://womenshealth.gov/relationships-and-safety/other-types/dating-violence-and-abuse) | attraction | checking phone, passwords, pressure for pictures are abuse signs | matches |
| 496 | [brook-consent](https://www.brook.org.uk/your-life/how-to-give-and-get-consent/) | attraction | free, absence of no is not yes, change mind, respect at once | matches |
| 497 | [nca-sextortion](https://nationalcrimeagency.gov.uk/what-we-do/crime-threats/kidnap-and-extortion/sextortion) | attraction, online-threat | do not pay, stop contact, block, keep evidence, report, never to blame, any age | partly |
| 498 | [nhs-phobias](https://www.nhs.uk/mental-health/conditions/phobias/overview/) | body cards, phobia | intense fear signs, CBT, see a doctor when life is affected | partly |
| 499 | [nhs111w-phobias](https://111.wales.nhs.uk/encyclopaedia/p/article/phobias/) | phobia | causes, avoidance worsens fear, gradual exposure, most treated well | partly |
| 500 | [mind-phobia-friends](https://www.mind.org.uk/information-support/types-of-mental-health-problems/phobias/for-friends-family/) | phobia | take seriously, own pace, no pressure, no surprises, ask what helps, go along | matches |
| 501 | [fife-phobias](https://www.nhsfife.org/services/all-services/child-and-adolescent-mental-health-service-camhs/a-to-z/phobias) | phobia | fears normal at stages, copied from adults, accept as real, small targets, quiet place | matches |
| 502 | [bii-tension](https://pmc.ncbi.nlm.nih.gov/articles/PMC4346072/) | phobia | people often faint, muscle tensing raises pressure | matches |
| 503 | [hauner-2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3384187/) | phobia | amygdala response lower after therapy and at six months, 12 adults, spiders | matches |
| 504 | [dailystar-lift-2025](https://bangla.thedailystar.net/life-living/wellness/news-702896) | phobia | lift fear is claustrophobia, past trapping, air and rescue, longer stays, CBT | partly |
| 505 | [who-rabies](https://www.who.int/news-room/fact-sheets/detail/rabies) | phobia | wash 15 minutes, then vaccine at once | matches |
| 506 | [nhs-social-anxiety](https://www.nhs.uk/mental-health/conditions/social-anxiety/) | all-eyes, body cards | long overwhelming fear, common, teens, embarrassment, body signs, more than shyness, smaller parts, CBT | matches |
| 507 | [nice-cg159-young](https://www.nice.org.uk/guidance/cg159/ifp/chapter/Treatment-for-children-and-young-people) | all-eyes | CBT alone or in group, practise feared situations, parents, medicine not usual | matches |
| 508 | [gilovich-2000](https://www.kellogg.northwestern.edu/academics-research/research/detail/2000/the-spotlight-effect-in-social-judgment-an-egocentric-bias/?p=1) | all-eyes | people overestimate how many notice an embarrassing T-shirt | **not checked** |
| 509 | [savitsky-2003](https://doi.org/10.1016/s0022-1031(03)00056-8) | all-eyes | speakers look less nervous than they feel; knowing it helps | **not checked** |
| 510 | [police-pcsw](https://www.police.gov.bd/en/police_cyber_support_for_women) | online-threat | police cyber support for women | matches |
| 511 | [cyber-act-2026-25](https://bdlaws.minlaw.gov.bd/act-1710/section-57966.html) | online-threat | section 25: AI and edited images, threats; stricter under 18 and for women | matches |
| 512 | [ceop-blackmail](https://www.ceopeducation.co.uk/11_18/lets-talk-about/sexual-abuse/online-blackmail/) | online-threat | never your fault, send nothing, block, tell a trusted adult, fake images too | matches |
| 513 | [unicef-sextortion](https://www.unicef.org/parenting/child-care/digital-parenting/what-is-sextortion) | online-threat | do not hide it, do not give in, block, parents calm, no blame, together, police or child helpline | partly |
| 514 | [takeitdown-faq](https://takeitdown.ncmec.org/faq/) | online-threat | under 18 when taken, free, worldwide, image stays on device, participating apps can remove | partly |
| 515 | [stopncii-faq](https://stopncii.org/faq/) | online-threat | 18 or over in the image, hash only, participating platforms, edited copies, encrypted | matches |
| 516 | [rahman-2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10629170/) | body cards, online-threat | 491 students, more cyber-victimisation goes with more depression and anxiety | partly |
| 517 | [rcpsych-slow-learning](https://www.rcpsych.ac.uk/mental-health/parents-and-young-people/information-for-parents-and-carers/the-child-with-general-learning-disability-for-parents-and-carers) | slow-learning | learns more slowly, not mental illness, cause often unknown, comparison hurts, recognise early | matches |
| 518 | [nhs-learning-disability](https://www.nhs.uk/conditions/learning-disabilities/) | slow-learning | lifelong effect on learning, cause not always known, work and relationships, varied support | matches |
| 519 | [aap-language-delay](https://healthychildren.org/English/ages-stages/toddler/Pages/Language-Delay.aspx) | slow-learning | Speech delay can be temporary; hearing test, speech therapist; early help; lost skills | partly |
| 520 | [evelina-speech](https://www.evelinalondon.nhs.uk/our-services/community/community-speech-and-language-therapy/when-to-be-concerned.aspx) | quiet-child, slow-learning | Age signs at 1, 2, 3 years; stammer referral at any age | matches |
| 521 | [nhs-learn-to-talk](https://www.nhs.uk/baby/babys-development/play-and-learning/help-your-baby-learn-to-talk/) | slow-learning | Naming, rhymes, repetition, no scolding, time to answer, speech therapy | matches |
| 522 | [nhs-build-sentences](https://www.nhs.uk/best-start-in-life/toddler/learning-to-talk/chatting-and-building-sentences-2-to-3-years/) | slow-learning | Turn one word into a short full sentence; do not correct | matches |
| 523 | [rcn-small-steps](https://raisingchildren.net.au/disability/school-play-work/learning-behaviour/teaching-skills-to-children-with-disability) | slow-learning | Small steps, one at a time, showing, repeated practice, praise | matches |
| 524 | [bd-ndd-caregivers](https://pmc.ncbi.nlm.nih.gov/articles/PMC11451428/) | slow-learning | 906 caregivers, 78.8% moderate stress, 77.6% spouse support | matches |
| 525 | [nhs-talking-types](https://www.nhs.uk/mental-health/talking-therapies-medicine-treatments/talking-therapies-and-counselling/types-of-talking-therapies/) | first-visit, therapies | CBT changes thinking and acting with practice; counselling; EMDR | partly |
| 526 | [rcpsych-psychiatrist](https://www.rcpsych.ac.uk/mental-health/treatments-and-wellbeing/what-to-expect-of-your-psychiatrist-in-the-uk) | first-visit | Psychiatrist is a doctor; asks about problem, life, thoughts, feelings, body | matches |
| 527 | [mind-in-therapy](https://www.mind.org.uk/information-support/drugs-and-treatments/talking-therapy-and-counselling/what-happens-in-therapy/) | first-visit, therapies, who-helps | First session trust, questions OK, no need to tell all, confidentiality exceptions, can change therapist | matches |
| 528 | [nhsinform-pmr](https://www.nhsinform.scot/healthy-living/mental-wellbeing/breathing-and-relaxation-exercises/progressive-muscle-relaxation) | body cards, practice | Tense while breathing in, release while breathing out; skip painful areas | matches |
| 529 | [va-pmr](https://www.va.gov/WHOLEHEALTHLIBRARY/tools/progressive-muscle-relaxation.asp) | practice | 5 seconds gentle tension; stop on cramp; who should avoid it; no breath holding | partly |
| 530 | [pmr-review-2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10844009/) | practice | 46 publications, 16 countries, over 3,400 adults; less stress | matches |
| 531 | [nhs-facing-fears](https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/facing-your-fears) | therapies | Fear list 0-100, start lowest, stay until halved, avoidance feeds fear | matches |
| 532 | [nimh-psychotherapies](https://www.nimh.nih.gov/health/topics/psychotherapies) | first-visit, therapies, when-to-go, who-helps | Physical cause first, CBT, exposure, questions, tell therapist if not better | matches |
| 533 | [rethink-recovery](https://rethink.org/advice-and-information/living-with-mental-illness/treatment-and-support/recovery-and-mental-illness/) | practice, recovery | Recovery is personal; setbacks normal; routine, sleep, movement, friends, diary, goals | matches |
| 534 | [nhsborders-relapse](https://rightdecisions.scot.nhs.uk/patient-information-leaflets/mental-health/relapse-prevention) | recovery | Write own early signs; change is not always relapse; who can help | partly |
| 535 | [nice-ng222-context](https://www.nice.org.uk/guidance/ng222/chapter/Context) | recovery | About half have depression again after first episode, more after later ones | matches |
| 536 | [nccih-meditation](https://www.nccih.nih.gov/health/meditation) | practice | 83 studies, about 8% negative effects; not instead of treatment | partly |
| 537 | [who-dwm-2020](https://www.who.int/PUBLICATIONS/I/ITEM/9789240003927) | practice | Illustrated stress guide, few minutes a day, for anyone | matches |
| 538 | [who-mental-disorders](https://www.who.int/news-room/fact-sheets/detail/mental-disorders) | first-visit, therapies, when-to-go, who-helps | 1 in 7; effective treatment exists, most lack it; one third depression care; 9 years | partly |
| 539 | [who-msd-2017](https://www.who.int/publications/i/item/WHO-MSD-MER-17.7) | when-to-go | Severe mental illness: death 10-20 years earlier, mostly preventable physical disease | matches |
| 540 | [nhs-ptsd-treatment](https://www.nhs.uk/mental-health/conditions/post-traumatic-stress-disorder-ptsd/treatment/) | therapies | Trauma-focused CBT, EMDR, medicine; most get better; do not stop medicine alone | matches |
| 541 | [nice-qs80-family](https://www.nice.org.uk/guidance/QS80/chapter/quality-statement-3-family-intervention) | therapies, who-helps | At least 10 sessions, 3 months to 1 year; coping and relapse | matches |
| 542 | [pharoah-2010-family](https://www.cochrane.org/de/CD000088) | therapies, who-helps | Family work may lower relapse, 53 studies | matches |
| 543 | [bd-mha-2018](https://bdlaws.minlaw.gov.bd/act-details-1273.html) | first-visit, recovery, therapies, who-helps | rights under the Act of 2018 | partly |
| 544 | [bd-mha-commentary](https://pmc.ncbi.nlm.nih.gov/articles/PMC8554921) | not cited | the Act leaves confidentiality without detail | matches |
| 545 | [bd-services-2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8554893) | first-visit, when-to-go, who-helps | 260 psychiatrists for 162 million | matches |
| 546 | [imams-bd-2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12528799/) | who-helps | 358 imams: about 87% disease, 95% professional help for self-harm, 85% treatment helps | matches |
| 547 | [lancet-stigma-2022](https://www.kcl.ac.uk/news/the-lancet-commission-on-ending-stigma-and-discrimination-in-mental-health) | panic-inside, tension, who-helps | Stigma worse than illness; blocks help and work; contact works best | matches |
| 548 | [apa-professionals](https://www.apa.org/ptsd-guideline/patients-and-families/psychotherapy-professionals) | first-visit | Psychiatrists prescribe, psychologists usually do not | matches |
| 549 | [ranzcp-first-visit](https://www.yourhealthinmind.org/psychiatry-explained/a-first-appointment) | first-visit | What is asked, blood pressure or tests, several visits, papers, companion, joint plan | matches |
| 550 | [ranzcp-whos-who](https://www.yourhealthinmind.org/psychiatry-explained/mental-health-professionals) | first-visit | Who does what; ask counsellor training; GP first | matches |
| 551 | [du-decp-service](https://du.ac.bd/reFDetails/dept/51/157) | help list | All ages; individual, group, family, couple; 4th floor Arts Building; Sat-Thu 9-5 | matches |
| 552 | [nimh-children](https://www.nimh.nih.gov/health/publications/children-and-mental-health) | first-visit, recovery, therapies, when-to-go | Weeks or longer, interference, immediate help for self-harm talk, parents part of care | partly |
| 553 | [who-mhgap-child](https://www.who.int/teams/mental-health-and-substance-use/treatment-care/mental-health-gap-action-programme/evidence-centre/child-and-adolescent-mental-disorders) | first-visit, therapies | Child care: talk and practice, parent training, medicine only by specialist | partly |
| 554 | [nhs-mh-services](https://www.nhs.uk/nhs-services/mental-health-services/) | not cited | Danger: emergency number or emergency department | matches |
| 555 | [rcpsych-antidepressants](https://www.rcpsych.ac.uk/mental-health/treatments-and-wellbeing/antidepressants) | first-visit, therapies | 1 to 2 weeks to start, up to 6 for full effect; do not stop alone | matches |
| 556 | [mind-psychosis-help](https://www.mind.org.uk/information-support/types-of-mental-health-problems/psychosis/helping-someone-whos-experiencing-psychosis/) | first-minutes | helping someone who hears or sees things | matches |
| 557 | [rethink-behaviour](https://www.rethink.org/advice-and-information/carers-hub/advice-for-loved-ones-and-carers/responding-to-unusual-behaviour-linked-to-mental-illness/) | first-minutes | when behaviour is frightening | matches |
| 558 | [nhs-alcohol-poisoning](https://www.nhs.uk/conditions/alcohol-poisoning/) | first-minutes, when-to-go | never leave alone, on the side, 999 | partly |
| 559 | [who-pfa-2014](https://www.afro.who.int/sites/default/files/2017-06/9789241548847_eng.pdf) | first-minutes | psychological first aid | matches |
| 560 | [hrw-chains-2020](https://www.hrw.org/news/2020/10/06/people-mental-health-conditions-living-chains) | who-helps | Chaining in about 60 countries; stigma and lack of services; bodily harm | partly |
| 561 | [mind-before-medicine](https://www.mind.org.uk/information-support/drugs-and-treatments/medication/before-taking-medication/) | first-visit, therapies | questions before a medicine | matches |
| 562 | [mind-carers](https://www.mind.org.uk/information-support/helping-someone-else/carers-friends-family-coping-support/looking-after-yourself/) | carer, first-minutes, who-helps | Carers need support, breaks, doctor; not selfish | matches |
| 563 | [mind-return-work](https://www.mind.org.uk/information-support/tips-for-everyday-living/how-to-be-mentally-healthy-at-work/returning-to-work/) | recovery | Phased return, someone with you first day, plan for first weeks | matches |
| 564 | [nimh-outdoor](https://nimh.gov.bd/english/?p=680) | first-visit | outdoor hours and place | matches |
| 565 | [pabna-outdoor](https://mentalhospital.pabna.gov.bd/pages/static-pages/697ff42335ce18e1c06dca58) | help list, when-to-go | outdoor of Pabna hospital | matches |
| 566 | [pabna-contact](https://mentalhospital.pabna.gov.bd/pages/static-pages/697f6df335ce18e1c06b2fa5) | help list | its telephone numbers | matches |
| 567 | [dnc-centres](https://dnc.gov.bd/pages/static-pages/6922db9d933eb65569e0b50d) | help list, when-to-go, who-helps | government centres for drug treatment | matches |
| 568 | [hpra-medicines](https://www.hpra.ie/safety-information/how-we-monitor-safety/medicines/taking-medicines-safely) | therapies | medicines and driving, side effects | matches |
| 569 | [evelina-school](https://www.evelinalondon.nhs.uk/resources/patient-information/Back-to-school-after-illness.pdf) | recovery, who-helps | Gradual return, a few lines for classmates, talk to school | matches |
| 570 | [youngminds-school](https://www.youngminds.org.uk/young-person/coping-with-life/problems-at-school/) | recovery, who-helps | Tell teacher; gradual return, fewer classes, breaks; need not explain | partly |
| 571 | [who-simh-bd-2020](https://www.who.int/docs/default-source/mental-health/special-initiative/who-special-initiative-country-report---bangladesh---2020.pdf) | when-to-go, who-helps | 56 hospitals, 92.3% without treatment | matches |
| 572 | [nhs-mood-swings-empty](https://www.nhs.uk/mental-health/conditions/borderline-personality-disorder/symptoms/) | body cards, storm-inside | Short mood swings, long emptiness, fear of abandonment and anger, all good or all bad | partly |
| 573 | [nhs-mood-causes](https://www.nhs.uk/mental-health/conditions/borderline-personality-disorder/causes/) | storm-inside | No single cause: genes, family, long childhood fear or distress | partly |
| 574 | [camhs-regulation](https://mft.nhs.uk/camhs/advice/emotional-regulation) | storm-inside | 0 to 100 in seconds; name it, check facts, notice urge, breathe, opposite action, review | matches |
| 575 | [mind-managing-anger](https://www.mind.org.uk/information-support/types-of-mental-health-problems/anger/managing-anger/) | storm-inside | Delay reaction, breathe, leave, log off, come back later | partly |
| 576 | [mind-friends-limits](https://mind.org.uk/information-support/types-of-mental-health-problems/borderline-personality-disorder-bpd/for-friends-and-family/) | storm-inside | No argument in heat, step away and return, clear limits, triggers, own care | partly |
| 577 | [burklund-2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC3970015/) | storm-inside | Naming feeling: less distress, less amygdala, more frontal; 39 people 55-75 | matches |
| 578 | [miller-2020-empty](https://pmc.ncbi.nlm.nih.gov/articles/PMC7329066/) | storm-inside | 99 studies; disconnection from self and others; hard to measure | matches |
| 579 | [nice-talk-team](https://www.nice.org.uk/guidance/cg78/ifp/chapter/What-treatment-should-I-be-offered-for-borderline-personality-disorder) | storm-inside | Talking treatment with a team, about a year or longer | matches |
| 580 | [nhs-thyroid-over](https://www.nhs.uk/conditions/overactive-thyroid-hyperthyroidism/symptoms/) | storm-inside | signs of a fast thyroid | matches |
| 581 | [healthdirect-divorce](https://www.healthdirect.gov.au/coping-with-divorce-or-breakup) | after-divorce, body cards | Strong body and mind response, sleep, control, help early, children not to blame | partly |
| 582 | [better-health-children](https://www.betterhealth.vic.gov.au/health/HealthyLiving/family-breakups-supporting-children) | after-divorce | Not their fault, repeat it, no spying, routine, signs of distress | partly |
| 583 | [sbarra-2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4397145/) | after-divorce | Most cope; 10-15% struggle a lot; sleep trouble past 10 weeks matters | partly |
| 584 | [oliffe-2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9411703/) | after-divorce | 47 men; 39 told friends; hiding distress; fear of judgement | matches |
| 585 | [nahar-2020](https://journals.sagepub.com/doi/10.1177/0020764020920671) | after-divorce | 156 single mothers in Dhaka, 48.8% with depressive or anxiety disorder | matches |
| 586 | [daily-star-single-mothers](https://www.thedailystar.net/opinion/views/news/the-hidden-struggles-single-mothers-dhaka-3972751) | after-divorce | 9 single mothers; relatives question them; neighbours keep children away | matches |
| 587 | [nhs-selective-mutism](https://www.nhs.uk/mental-health/conditions/selective-mutism/) | body cards, quiet-child | anxiety, not choice; freeze response; 1 month / 2 months; no pressure, bribes or public praise | matches |
| 588 | [nhs-stammering](https://www.nhs.uk/conditions/stammering/) | quiet-child | 1 in 12 children, 2 in 3 recover, 1 in 50 adults; parents not the cause; let them finish | partly |
| 589 | [nhs111w-stammering](https://111.wales.nhs.uk/Stammering/) | quiet-child | do not finish sentences, rush or say slow down; blinking, lip tremor; predicting recovery | partly |
| 590 | [ds-speech](https://tds-images.thedailystar.net/rising-stars/news/growing-and-navigating-life-speech-disorders-3683766) | quiet-child | no exact figures in Bangladesh; therapy not everywhere; teacher did not listen when stuck | partly |
| 591 | [bahari-2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8667458/) | two-homes | 24 studies; depression OR 2.25 (1.20 to 4.20); anxiety no clear difference; children in 2 studies | matches |
| 592 | [naseer-2021](https://www.aseanjournalofpsychiatry.org/articles/causes-and-consequences-of-polygamy-an-understanding-of-coping-strategies-by-cowives-in-polygamous-marriage-79225.html) | body cards, two-homes | 11 wives in Punjab; first wives cried alone; second wives lonely, afraid, criticised | partly |
| 593 | [mflo-1961](https://bdlaws.minlaw.gov.bd/act-print-305.html) | two-homes | section 6 permission, dower, up to 1 year or 10,000 taka; section 9 application to Chairman | matches |
| 594 | [youngminds-separation](https://www.youngminds.org.uk/parent/a-z-guide/divorce/) | two-homes | children blame themselves; say not their fault; do not criticise other parent; okay to love both | matches |
| 595 | [aacap-divorce](https://www.aacap.org/AACAP/Families_and_Youth/Facts_for_Families/FFF-Guide/Children-and-Divorce-1.aspx) | two-homes | child thinks they caused conflict; choosing sides harmful; leaning on child adds stress | matches |
| 596 | [who-gaming](https://www.who.int/standards/classifications/frequently-asked-questions/gaming-disorder) | one-more | loss of control, priority, continuing despite harm; 12 months; small proportion | matches |
| 597 | [lebourgeois-2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5658795) | body cards, one-more | screen light lowers melatonin; later bed and less sleep; devices out of bedroom | matches |
| 598 | [youngminds-gaming](https://www.youngminds.org.uk/parent/a-z-guide/gaming) | one-more | gaming can relax, connect, build confidence; ask what they like; agree limits; hard to stop, lost sleep | matches |
| 599 | [raisingchildren-gaming](https://raisingchildren.net.au/teens/entertainment-technology/gaming-gambling/video-gaming-problems-addiction-pre-teens-teenagers) | one-more | gaming to cope with stress, sadness, boredom; signs; calm talk; family screen-free time; who to see | partly |
| 600 | [cleveland-eye-strain](https://my.clevelandclinic.org/health/diseases/24802-computer-vision-syndrome) | body cards, one-more | less blinking, dry, blurred, headache; stiff neck and shoulders; 20-20-20; no permanent damage | matches |
| 601 | [apa-youth-social-2024](https://www.apa.org/topics/social-media-internet/youth-social-media-2024) | one-more | infinite scroll riskier for youth; notifications; no night limit cuts sleep | matches |
| 602 | [owh-caregiver](https://www.womenshealth.gov/a-z-topics/caregiver-stress) | body cards, carer | signs of caregiver stress; depression, anxiety, illness; most are women; tell the doctor | matches |
| 603 | [medline-caregiver](https://medlineplus.gov/caregiverhealth.html) | carer | stress signs and risks; let helpers choose from a list; own sleep and doctor; year 2026 | partly |
| 604 | [nidirect-carer](https://nidirect.gov.uk/articles/looking-after-yourself-carer) | carer | time for yourself; tell the doctor you are a carer; night cover for full sleep | matches |
| 605 | [mind-carers-mind](https://www.mind.org.uk/information-support/helping-someone-else/carers-friends-family-coping-support/your-mental-health/) | carer | guilt about breaks; anger at the person cared for; sleep problems | matches |
| 606 | [mind-carers-support](https://www.mind.org.uk/information-support/helping-someone-else/carers-friends-family-coping-support/support-for-you/) | carer | own time is not selfish; take a break; talk to other carers | matches |
| 607 | [alz-carers](https://www.alzheimers.org.uk/get-support/help-dementia-care/caring-for-person-dementia) | carer | guilt, anger, frustration common; tell others what to do; regular breaks; page title | partly |
| 608 | [alz-behaviour](https://www.alzheimers.org.uk/behaviour-challenges-looking-after-yourself) | carer | try not to feel guilty after losing temper; step away; talk to someone | matches |
| 609 | [fca-frustration](https://www.caregiver.org/node/239) | body cards, carer | leave before losing control; deep breaths, friend, prayer; ask for and accept help | matches |
| 610 | [korail-carers-2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9081719) | carer | 9 carers mostly wives, daughters, in-laws, sisters; anger, irritation, guilt; no time for self | matches |
| 611 | [bd-carers-2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12056365/) | carer | 75 carers; 50.6% moderate to severe burden; two thirds women; 40/36/24% | matches |
| 612 | [bmjopen-hcw-2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10921535/) | carer | June to Aug 2021, 2,705 doctors and nurses, four hospitals; anxiety 52 to 68%, depression 39 to 54% | matches |
| 613 | [raisingchildren-puberty](https://raisingchildren.net.au/pre-teens/development/puberty-sexual-development/physical-changes-in-puberty) | body cards, two-mirrors | brain and hormones start it; 8-13 girls, 9-14 boys; sweat, acne, voice, sleep; mood; parents share | partly |
| 614 | [nhs-puberty](https://www.nhs.uk/conditions/early-or-delayed-puberty/) | two-mirrors | starts 8 to 14; see doctor if before 8 or not by 15 | matches |
| 615 | [nhs-heavy-periods](https://www.nhs.uk/conditions/heavy-periods/) | two-mirrors | pad every 1 to 2 hours, over 7 days, large clots, leaking, tired; severe pain: doctor | matches |
| 616 | [nhs-wales-periods](https://111.wales.nhs.uk/periods/) | two-mirrors | starts around 12; lasts 2 to 7 days; pain common; exercise may help | matches |
| 617 | [unicef-bd-periods-2022](https://www.unicef.org/bangladesh/en/stories/school-girls-bangladesh-learn-periods-are-nothing-be-ashamed) | two-mirrors | periods normal; one third miss school; half had heard before; cloth and infection | matches |
| 618 | [unicef-bd-afhs-2021](https://www.unicef.org/stories/pursuit-of-adolescent-friendly-mental-health-bangladesh) | two-mirrors | government health facilities, ages 10 to 19, adolescent-friendly services and counselling | matches |
| 619 | [nhs-pmdd](https://www.nhs.uk/conditions/pmdd-premenstrual-dysphoric-disorder/) | body cards, two-mirrors | severe low mood 1 to 2 weeks before period, eases a few days after start; 2-cycle diary | matches |
| 620 | [nhsinform-pms](https://www.nhsinform.scot/healthy-living/womens-health/girls-and-young-women-puberty-to-around-25/periods-and-menstrual-health/premenstrual-syndrome-pms/) | two-mirrors | mood swings, low, irritable before period; better once it starts; diary for two months; doctor | partly |
| 621 | [youngminds-body-image](https://www.youngminds.org.uk/young-person/coping-with-life/body-image/) | two-mirrors | comments even as jokes stick; images edited or posed; tell friend, adult or health worker | matches |
| 622 | [unicef-body-image](https://www.unicef.org/parenting/mental-health/teens-body-image) | two-mirrors | online images not natural or fair; adult comments make it worse; focus on who they are | matches |
| 623 | [aachol-transport-2022](https://www.dhakatribune.com/amp/bangladesh/289151/study-nearly-47%25-of-women-on-public-transport) | two-mirrors | Dhaka, 805 aged 13 to 35; 63.4% harassed; 29.4% fear; 20.4% stopped | partly |
| 624 | [nhs-hair-pulling](https://www.nhs.uk/mental-health/conditions/trichotillomania/) | ocd | urge, tension then relief; starts 10 to 13; shame; habit reversal; hairballs | matches |
| 625 | [nhs-skin-picking](https://www.nhs.uk/mental-health/conditions/skin-picking-disorder/) | ocd | cannot stop; may not notice; stress; cuts not healing in days; talking therapy with habit reversal | matches |
| 626 | [nhs-hoarding](https://www.nhs.uk/mental-health/conditions/hoarding-disorder/) | ocd | so much collected, very hard to discard; cause unclear; talking therapy, takes time | matches |
| 627 | [nhs-hallucinations](https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/hallucinations-hearing-voices/) | voices | high temperature or sleep loss can cause it; urgent doctor; emergency signs | matches |
| 628 | [cdc-child-behaviour](https://www.cdc.gov/children-mental-health/about/about-behavior-or-conduct-problems-in-children.html) | anger | anger, defiance, breaking things; violence or neglect raises risk; treat early; talk to health worker | matches |
| 629 | [nhs-smoking-stress](https://www.nhs.uk/better-health/quit-smoking/why-quit-smoking/the-truth-about-smoking-stress-and-mental-health/) | tension | short relief from smoking; nicotine leaving brings irritability and anxiety | matches |
| 630 | [cdc-smokeless](https://www.cdc.gov/tobacco/other-tobacco-products/smokeless-tobacco-health-effects.html) | tension | smokeless tobacco has addictive nicotine; brief relief then restlessness | partly |
| 631 | [nhs-stopping-smoking](https://www.nhs.uk/live-well/quit-smoking/stopping-smoking-mental-health-benefits/) | tension | stopping lowers anxiety, depression, stress; on mental health medicine tell doctor first | matches |
| 632 | [nhs-agoraphobia](https://www.nhs.uk/mental-health/conditions/agoraphobia/) | phobia | fear of open or crowded places, transport, shops; some cannot go out; therapy, medicine | matches |
| 633 | [nhs-bedwetting](https://www.nhs.uk/symptoms/bedwetting/) | child-fear | causes, no punishment, water by day, toilet before bed, night light, mostly outgrown, doctor if not better or restarts after 6 dry months | matches |
| 634 | [raisingchildren-separation](https://raisingchildren.net.au/school-age/health-daily-care/school-age-mental-health-concerns/separation-anxiety) | child-fear, wife-left-home | say when leaving and returning, short happy goodbye, tell carers, start short, help if severe and long | matches |
| 635 | [raisingchildren-lies](https://raisingchildren.net.au/preschoolers/behaviour/common-concerns/lies) | child-fear | children lie from fear of punishment, keep safe if truthful, stealing/fires/hurting animals means get help | matches |
| 636 | [childline-unreal](https://www.childline.org.uk/info-advice/your-feelings/mental-health/depersonalisation-derealisation/) | unreality | young people feel behind glass; mostly fades; GP after a few weeks | matches |
| 637 | [childmind-dissociation](https://childmind.org/article/dissociation-signs-and-causes-in-children/) | unreality | from outside looks like inattention or daydreaming; linked to stress, trauma, panic | matches |
| 638 | [cdc-child-anxiety](https://www.cdc.gov/children-mental-health/about/about-anxiety-and-depression-in-children.html) | body cards, panic-inside | children get sudden fear with pounding heart, dizziness, trouble breathing | matches |
| 639 | [nimh-gad](https://www.nimh.nih.gov/health/publications/generalized-anxiety-disorder-gad) | tension | worry lasts months or years; manageable with right help | matches |
| 640 | [who-perinatal](https://www.who.int/teams/mental-health-and-substance-use/promotion-prevention/perinatal-mental-health) | postpartum, pregnancy | mothers and low mood | matches |
| 641 | [alz-benefits](https://www.alzheimers.org.uk/about-dementia/symptoms-and-diagnosis/dementia-diagnosis/benefits-of-getting-dementia-diagnosis) | memory | early diagnosis gives planning time; many wished to know sooner | matches |
| 642 | [nhsinform-anger](https://www.nhsinform.scot/illnesses-and-conditions/mental-health/mental-health-self-help-guides/problems-with-anger-self-help-guide/) | anger | anger problems affect relationships, work and mind | matches |
| 643 | [nice-cg91-public](https://www.nice.org.uk/guidance/cg91/ifp/chapter/Depression-and-long-term-physical-health-problems) | long-illness | long illness can lead to depression, each worsens the other, treatment helps both; two weeks | partly |
| 644 | [nhs-amputation](https://www.nhs.uk/tests-and-treatments/amputation/) | long-illness | phantom sensation real, pain treatable, grief common | matches |
| 645 | [glos-limb-loss](https://www.gloshospitals.nhs.uk/your-visit/patient-information-leaflets/emotional-support-following-limb-amputation/) | long-illness | grief may come years later; be clear what you can do and how others help | matches |
| 646 | [nih-phantom](https://www.nih.gov/news-events/news-releases/phantom-limb-study-rewires-our-understanding-brain) | long-illness | three people; brain map of lost hand stayed | matches |
| 647 | [cam-phantom](https://www.cam.ac.uk/research/news/gone-but-not-forgotten-brains-map-of-the-body-remains-unchanged-after-amputation) | body cards, long-illness | most amputees feel phantom sensations; cut nerves send noisy signals | matches |
| 648 | [niddk-foot](https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/foot-problems) | long-illness | feet and diabetes | matches |
| 649 | [rcpsych-physical](https://www.rcpsych.ac.uk/mental-health/mental-illnesses-and-mental-health-problems/physical-illness-and-mental-health) | body cards, long-illness | depression likelier, hiding feelings, missed appointments, overlap of symptoms, ask medical team, do not stop medicine alone | matches |
| 650 | [nhs-health-issues](https://www.nhs.uk/every-mind-matters/lifes-challenges/health-issues/) | long-illness | small tasks with rest between | matches |
| 651 | [bmc-bd-diabetes-2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10214671/) | long-illness | one in four diabetes patients in a Bangladesh survey had depressive signs | matches |
| 652 | [duk-burnout](https://www.diabetes.org.uk/living-with-diabetes/emotional-wellbeing/diabetes-burnout) | long-illness | worn out by daily routine, self-care dropped, not same as depression | partly |
| 653 | [duk-foot-urgent](https://diabetes.org.uk/guide-to-diabetes/complications/feet/serious-foot-problem) | long-illness | foot signs that cannot wait | matches |
| 654 | [saba-bd-2024](https://ueaeprints.uea.ac.uk/98069/1/Saba_etal_2024_ActaPsychologica.pdf) | long-illness | disability: stairs, buses, stigma, silence, cost in Bangladesh | matches |
| 655 | [cdc-disability](https://www.cdc.gov/disability-and-health/articles-documents/communicating-with-and-about-people-with-disabilities.html) | long-illness | person first; not inspirational just for disability | matches |
| 656 | [ny-disability](https://www.ny.gov/office-chief-disability-officer/disability-etiquette) | long-illness | speak to the person, ask before helping, do not touch crutches | matches |
| 657 | [crpd-bgd-2020](https://digitallibrary.un.org/record/3903918/files/CRPD_C_BGD_RQ_1-EN.pdf) | long-illness | disability service centres give therapy, counselling, crutches free | partly |
| 658 | [bd-disability-act](https://social.desa.un.org/sites/default/files/migrated/15/2019/11/Bangladesh_Rights-and-Protection-of-Persons-with-Disabilities-Act-2013.pdf) | long-illness | work and 5% transport seats are rights; ID card via upazila or town social services | matches |
| 659 | [nhs-dialysis](https://www.nhs.uk/conditions/dialysis/what-happens/) | body cards, long-illness | dialysis and how it feels | matches |
| 660 | [kcuk-haemodialysis](https://kidneycareuk.org/kidney-disease-information/treatments/haemodialysis/patient-info-your-health-and-wellbeing-on-haemodialysis/) | body cards, long-illness | dialysis at a centre | matches |
| 661 | [jones-youth-2017](https://www.rand.org/pubs/external_publications/EP67104.html) | long-illness | children growing up ill may feel low | matches |
| 662 | [cuh-febrile](https://www.cuh.nhs.uk/patient-information/febrile-convulsions/) | epilepsy | fits with fever in small children | matches |
| 663 | [royalfree-epilepsy-pregnancy](https://www.royalfree.nhs.uk/patients-and-visitors/patient-information-leaflets/pregnancy-birth-and-postnatal-advice-for-women-with-epilepsy) | epilepsy | epilepsy medicine in pregnancy only through the doctor | matches |
| 664 | [nhs-dyslexia](https://www.nhs.uk/conditions/dyslexia/) | body cards, slow-learning | reading difficulty, intelligence not affected, first steps | partly |
| 665 | [nhs-stammering-care](https://www.nhs.uk/conditions/stammering/treatment/) | quiet-child | adults stammer too; let them finish | matches |
| 666 | [nhs-young-carers](https://www.nhs.uk/social-care-and-support/support-and-benefits-for-carers/help-for-young-carers/) | carer | child carers may lose school and play; tell a teacher | matches |
| 667 | [mariecurie-after-caring](https://www.mariecurie.org.uk/information/end-of-life/life-after-caring) | carer | after caring: grief, emptiness, relief, no blame | matches |
| 668 | [rmmru-2019](https://www.thedailystar.net/city/news/sufferings-migrants-spouses-go-unnoticed-1708375) | not cited | most left-behind wives heard insults | partly |
| 669 | [arokkiaraj-2021](https://ideas.repec.org/a/sae/indgen/v28y2021i2p228-247.html) | wife-left-home | Indian wives of migrants: loneliness and extra duties | matches |
| 670 | [uddin-2022](https://academicjournals.org/journal/IJSA/article-full-text/9460A9168498) | wife-left-home | wives manage market, bank, house building; grow confident | matches |
| 671 | [islam-2025](https://www.sciencedirect.com/science/article/pii/S2590291125001524) | wife-left-home | many wives grow stronger, alongside strain | matches |
| 672 | [west-2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7440486) | wife-left-home | migration not tied to depression; fewer missed treatments | matches |
| 673 | [aryal-2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7068335/) | wife-left-home | daily talk with husband linked to more resilience | matches |
| 674 | [sigdel-2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12798458/) | wife-left-home | less family support, more depressive signs in Nepal | matches |
| 675 | [apa-boys-2019](https://www.apa.org/news/apa/2019/boys-men-look) | men | boys taught not to cry, seek help less; what to do when son cries | partly |
| 676 | [rcn-conflict](https://raisingchildren.net.au/grown-ups/looking-after-yourself/communication-conflict/conflict-management-for-parents) | caught-between | quarrels affect children; not in front of them; tell them it is not about them | matches |
| 677 | [mayo-nightmare](https://www.mayoclinic.org/diseases-conditions/nightmare-disorder/symptoms-causes/syc-20353515) | nightmares | untreated nightmares: sleepiness, school, mood, bed fear; start 3 to 6 | partly |
| 678 | [cleveland-child-nightmares](https://health.clevelandclinic.org/nightmares-in-children) | nightmares | stay with child; by day say dreams are not real | matches |
| 679 | [patientinfo-dpdr](https://patient.info/mental-health/depersonalisation) | unreality | hard to explain, fear of being called mad; may last long | matches |
| 680 | [epa-teen-parents-2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11306122) | postpartum | teen mothers more postpartum depression; support protects | matches |
| 681 | [qld-recovery](https://www.qld.gov.au/community/getting-support-health-social-issue/support-victims-abuse/need-to-know/how-can-i-stay-safe/recovery-and-healing/help-to-recover-and-heal-after-domestic-and-family-violence) | control-at-home | recovery not a straight line; good and bad days; people help | matches |
| 682 | [alz-walking](https://www.alzheimers.org.uk/about-dementia/stages-and-symptoms/dementia-symptoms/supporting-person-dementia-who-walks-about) | memory | tell trusted neighbours and shopkeepers, ask them to call | partly |
| 683 | [stopbullying-effects](https://www.stopbullying.gov/bullying/effects) | exam-bullying | bullying harms study and mind, can last to adulthood | matches |
| 684 | [who-adolescent-2025](https://www.who.int/news-room/fact-sheets/detail/adolescent-mental-health) | two-mirrors | unaddressed teen distress can last into adulthood | matches |
| 685 | [nida-teen-brain](https://nida.nih.gov/research-topics/adolescent-brain-substance-use) | coming-back | teen brain still developing; early use, more addiction risk | matches |
| 686 | [gho-families](https://www.gamblinghelponline.org.au/support-yourself-or-others/understanding-gambling/support-young-people-gambling-families) | gambling | child withdraws, blames self; say not responsible | matches |
