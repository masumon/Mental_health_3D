# Where everything sits, and why

> **From 26 December 2026 the look, layout and sizes are in [new-look.md](new-look.md); what it does not say is in [ui-plan.md](ui-plan.md).** Where sizes, places or words differ, those pages are right, in that order; the reasons and sources here still hold.

The decision guide for every screen of the website and the Android app. Read it before you add or move a button, a card, a grid, a sheet or a page. How things look (colours, type, sizes) is in the [design system](design-system.md). What changes for someone who cannot read, a child, an older person or a helper is in [one app for everyone](design-for-everyone.md). This page is about what a thing is for, where it goes, and which finding it rests on.

**সংক্ষেপে।** মানুষ রোগের নাম দিয়ে নয়, যা লাগছে তা দিয়ে ঢোকে। খুব অস্থির থাকলে এক ছোঁয়ায় শান্ত কণ্ঠ পায়, আগে কিছু বাছতে হয় না। তারপর 3D-তে নিজের মতো একজনকে দেখে, শরীর ও মস্তিষ্কের ভেতরটা দেখে, আর শেষে জানে কী করা যায়, কাকে দেখানো যায়, কোথায় সাহায্য। যে পড়তে পারে না, সে ছবি, কণ্ঠ আর ছোঁয়ায় পথ চেনে।

Nothing here has been tried with real users, and no clinician has approved it. The findings are about people in general, or about other apps. Treat each rule as a good starting point that a test with five people in Bangladesh may overturn.

## 1. The journey

The owner's wish: nobody should suffer silently and alone, and anyone should be able to use this, also someone who hardly reads. Every screen serves one of five steps, in this order.

| Step | What the person thinks | Screen |
|---|---|---|
| 1. Enter by what one feels, or by what one sees in someone else | "বুক ধড়ফড় করে", not "panic disorder"; "সে আর কথা বলে না" | `#/feel`, `#/body`, `#/near` |
| 2. If it is happening now, calm first | "এখনই থামাও" | `#/calm`, one touch from the home screen |
| 3. See someone like oneself, then inside body and brain | "এটা তো আমার কথা" | `#/lesson/…` |
| 4. Leave knowing: not alone, and there is help | never a promise of a cure | the end page of a story |
| 5. What to do now | a doctor, a line to talk to, something to show the family | `#/help`, `#/family` |

A new screen that serves none of the five does not belong in the app.

## 2. What the research says, and how sure it is

**Strong**: many studies agree. **Fair**: some studies, small or indirect. **Weak**: few people, one setting, or low certainty. **Guidance**: experts agree, not a measured effect. Each page was opened and read on 23 December 2026.

| # | Finding | Strength | What we do with it |
|---|---|---|---|
| F1 | Acute stress makes working memory a little worse, more so when there is much to hold in mind, and makes switching harder. [Shields 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC5003767), 34 studies, 1,353 people | Strong evidence, small effect. About stress in a laboratory, not about a panic attack | On calm and help screens: one thing at a time, nothing to remember, no choice before the first relief |
| F2 | "Too many choices" is not a general law: the average effect over 50 experiments is close to zero. [Scheibehenne 2010](https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf) | Strong | All topics may be shown, if they are grouped. Do not hide topics "to be simple". Few choices only where F1 applies |
| F3 | People who believed they could control a panic-like sensation were less distressed by it. Sanderson, Rapee and Barlow 1989, as cited by [Telch 1996](https://labs.la.utexas.edu/telch/files/2015/02/Effects-of-Anxiety-Sensitivity-and.pdf) | Weak: small, old, and read second hand | Stop, leave and "enough for today" are always in sight. Nothing moves on by force |
| F4 | Safety, choice, trust and collaboration are the principles of trauma-informed care. [SAMHSA](https://ncsacw.acf.hhs.gov/userfiles/files/SAMHSA%5FTrauma.pdf), [Scott 2023](https://ar5iv.labs.arxiv.org/html/2302.05312) | Guidance | Say what comes next, ask before showing distress, never surprise with sound |
| F5 | Content warnings do not lower distress, and raise unease beforehand. [Bridgland 2023](https://researchnow.flinders.edu.au/en/publications/a-meta-analysis-of-the-efficacy-of-trigger-warnings-content-warni/), a meta-analysis | Strong | The note before a story is short and plain, and comes with a real choice (calm first, or go back). No red box, no exclamation mark |
| F6 | Users of mental health apps felt streaks, targets and prompts as pressure, blamed themselves, and wanted a clear way to crisis help. [Woodnewton for MHRA 2025](https://assets.publishing.service.gov.uk/media/691efef8f8eba3d0e866f0c1/Digital_mental_health_technology_-_user_and_public_perspectives_on_identifying_and_reporting_harms.pdf), 131 adults and 39 teenagers in groups | Fair: qualitative, United Kingdom | No streak, score, badge, countdown, percentage or reminder. Help on every screen |
| F7 | Low mood and tiredness, technical trouble, cost, poor cultural fit and worry about privacy keep people from using such tools; control, fit and trust help. [Borghouts 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8074985), 208 articles | Fair | Works offline and on cheap phones, free, no account, faces and rooms from Bangladesh |
| F8 | People in 64 countries link light colours with pleasant and dark ones with unpleasant feelings, red with high arousal, and blue, green and white with calm ones. [Jonauskaite 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12325498/), 132 articles. But a link is not an effect: nobody has shown that a screen colour changes how one feels, and the field itself warns against practical claims, [Elliot 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4383146) | Strong for the link, **unproven** for the effect | Muted green-blue as a sign of quiet, never red for help. We do not say that a colour heals or calms. The person can change it |
| F9 | Virtual nature raised calm a little and lowered anxiety, with wide uncertainty and no change in the body. [28 studies](https://pmc.ncbi.nlm.nih.gov/articles/PMC9869155) | Weak: low certainty, mostly students | The haor behind the calm pages, because it is pleasant and known, not as a treatment |
| F10 | Slow breathing exercises lower stress and anxiety a little. [Fincham 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9828383/) | Fair: small effect, risk of bias | Offered, never required. "Skip this step" is as easy as starting |
| F11 | Whether evening screen light or blue filters change sleep is uncertain. [Cajochen 2022](https://journals.sagepub.com/doi/10.1177/14771535221078765), [review 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10127364/) | Weak | The night look is for comfort. Never say that it helps sleep |
| F12 | People like curved shapes somewhat more than angular ones. [Chuquichambi 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC10091794), 61 studies | Fair: about liking | Round corners. It is taste, not therapy |
| F13 | Fewer touches miss as buttons grow, up to about 20 mm; the gap between them mattered less. [Chen 2013](https://pmc.ncbi.nlm.nih.gov/articles/PMC3572909), 53 adults | Fair | 48 px at least, 56 to 72 px for main, calm and help buttons |
| F14 | Older people do better with plain navigation, larger text and targets, voice, and forgiving errors. [Amouzadeh 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12350549/), 132 studies | Fair | Text to 150%, everything undoable, no gesture without a button |
| F15 | People in Bangalore who read little completed 0% of tasks with a text screen, 72% by voice and 100% with pictures and voice. Drawn pictures were understood best; nested menus, scrolling and typing were barriers. [Medhi 2011](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/ToCHI2711_Medhi.pdf), 58 people | Fair: small, but the closest to our users | Every way in has a picture, a "শুনুন" button reads the page and lights up each choice, nothing needs typing, no menu inside a menu |
| F16 | For people who find thinking hard: familiar layout, icons with words, important things visible without scrolling, short paths, easy to go back, human help. [W3C COGA](https://www.w3.org/TR/coga-usable/design_guide.html) | Guidance | Icons carry a word, the main act is above the fold, at most three touches to any story |
| F17 | Movement on screen can make some people ill. [WCAG](https://w3c.github.io/wcag/understanding/animation-from-interactions) | Guidance | Reduced motion is followed and can be chosen |
| F18 | Children must not be nudged, for example towards an older age. [ICO](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/13-nudge-techniques/) | Guidance | The two answers of the age question look the same and neither is chosen beforehand |
| F19 | A quick exit works when it was explained, stays in one place and is not covered. It does not clear the browser history. [GOV.UK](https://design-system.service.gov.uk/patterns/exit-a-page-quickly), [Turk 2023](https://www.repository.cam.ac.uk/items/54697c87-951e-4e11-af7c-653c2fda396e) | Guidance, plus a survey of 727 sites | The calendar button never moves, is explained once at first opening, and we say what it does not do |
| F20 | Women in South Asia often share phones and hide what they do on them. [Sambasivan 2018](https://research.google/pubs/privacy-is-not-for-me-its-for-those-rich-women-performative-privacy-practices-on-mobile-phones-by-women-in-south-asia/) | Fair | "ছাপ মুছুন" clears everything, sensitive stories store nothing |
| F21 | In Dhaka's Korail, 45% had their own smartphone and 92% one in the house, mostly cheap Androids, and doctors met in person were trusted, [38 people](https://pmc.ncbi.nlm.nih.gov/articles/PMC12633837/). Stigma, no privacy at home and poor internet stand in the way, [Koly 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9125629) | Weak: small, but local | Phone first, light 3D, offline, and the way out always leads to a person, not to more app |
| F22 | Young people want simple, honest, not childish; long text puts them off, missions discourage. [Garrido 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6915797), 23 people, Sydney | Weak | One tone for all ages. No cartoon mode |
| F23 | Care cards work when the heading is one clear act, and there are few of them. [NHS](https://service-manual.nhs.uk/design-system/components/care-cards) | Guidance | Help doors are named by the act: "এখনই ফোন করুন", not "জরুরি তথ্য" |

**Two things that pull against each other.** Pictures help people who read little (F15), and the owner wants few words. But an icon alone is guessed wrongly (F16). So a control has a picture and one or two words, and the voice says the rest.

### What we never claim

That a colour, a sound, a light or a shape heals. That the night look helps sleep. That breathing will stop an attack. That the app has been tested, or approved by a clinician.

## 3. Rules for every screen

1. **One screen, one question.** If you cannot say the question in a short sentence, split the screen.
2. **The scene is first.** On `world` and `stage` screens the 3D fills the whole window. Words and buttons sit in the lower third, where the thumb is.
3. **The biggest button is for whoever feels worst.** Never give that place to something we would like people to open.
4. **Four things in the top bar, always in the same order:** back or name at the left; hide, comfort, help at the right. Help is the last one, in clay colour with a phone and the word.
5. **At most three touches** from the home screen to any story. At most one to calm, one to help, two to a number that can be rung.
6. **Nothing starts by surprise.** Sound waits for a touch. A story begins when its button is pressed.
7. **Every word can be heard.** A page with choices has "শুনুন" as its first control.
8. **Nothing needs typing.** A search field may help, but there is always a way without it.
9. **Everything can be left.** Back, hide, close, "আজ এটুকুই". Leaving is never answered with "are you sure".
10. **No illness names where people enter.** Names come after the story has shown what they mean.

## 4. Screen by screen

Sizes are CSS pixels at normal text size. "Fold" is the bottom edge of a 390 × 844 phone.

### First opening (`Welcome.tsx`)

Shown once, only on `#/`, only when nothing is stored yet.

| Where | What | Why |
|---|---|---|
| Behind everything | the haor at the present time of day | the app shows itself before it explains itself |
| Lower third, first | **এখন অস্থির লাগছে**, 64 px, full width | someone may open the app for the first time in the middle of an attack (F1). It must not cost a single answer |
| Under it, side by side | **কণ্ঠসহ দেখি** and **চুপচাপ দেখি**, equal tiles | sound is asked about before there is any, because others may be in the room (F20). Choosing silence turns voice and background off |
| Step 2 | "সাধারণ" or "বড় ও সহজ", then the light, each changing the screen at once | choice and control from the start (F3, F4, F14, F15). "বড় ও সহজ" makes letters and buttons larger and every page read itself aloud |
| Step 3 | how the hide button works, with its picture, and what it does not do | an exit nobody was told about does not work (F19) |
| Every step | "বাদ দিই" | never a gate (F6) |

No account, name, age, or question about how one is. No page dots that say how much is left: the button says what comes next.

### Home (`Home.tsx`)

| Place | Part | Size | Why |
|---|---|---|---|
| Upper third | "এখানে কোনো তাড়া নেই", one line under it, and "শুনুন" | heading 31 to 43 px | lowers demand first (F1); voice for those who do not read (F15) |
| Lower third, first | **এখন অস্থির লাগছে** · আস্তে শ্বাস, নরম কণ্ঠ | 72 px, full width, the only filled button | rule 3 |
| Under it, side by side | **কোথায় কষ্ট?** (`#/body`, touch the body) and **কেমন লাগছে?** (`#/feel`), as pictures | 2 picture tiles, equal | the main focus (item 49): see what is happening inside and why, without knowing a name for it. Touching the place where it feels wrong, or a picture and a voice, needs no reading |
| Under them | **আমি পাশে আছি** (`#/near`) | one line, 48 px or more | whoever is well and wants to understand someone has a way in without looking for it |
| Under them, if there is one | "যেখানে থেমেছিলেন" | 48 px, quiet | nothing to remember (F1). Never for a sensitive story |
| Last above the fold | the signs that cannot wait lead to `#/help/danger` | one line | a sign of the body may be an illness of the body. A doctor comes first |
| Below the fold, last | that no clinician has checked this | small | honest, but not the loudest thing. The full note is in every story and in "পরিচিতি" |
| Below the fold | "আজ কেমন আছেন?" and ways to look around, as pictures | 2 columns, 3 from 720 px | for the curious, and for whoever comes back. It leads somewhere and is never stored or counted. Whoever is in distress never needs to scroll (F16) |

The long list of topics is not here. It was: seven groups in one scroll, with the way to calm beside it as an equal.

### By feeling (`FeelPage.tsx`, `#/feel`)

- Top: one filled row "এখনই হচ্ছে? আগে শান্ত হই" to `#/calm`, and under it a line to `#/help/danger` for warning signs. Step 2 of the journey comes before step 3.
- Then the feelings, one card a story: a picture on the left and two or three things people say, in quotation marks, on the right. No title, no illness name (rule 10). One touch opens the story's first page.
- One column on a phone, two from 720 px. A single column keeps the picture and its words together when read by eye or by voice; a grid of small tiles would cut the sentences.
- Group buttons above the list (মন ও ঘুম, ঘর, কাজ …) narrow it. "সব" is on at first. A group with no ready story is not shown.
- Bottom: "কোনোটাই মেলে না" leads to the body, to a voice line, and to all topics. Nobody ends in a dead end.
- Topics for adults never appear here, not even as a hint.

### For someone who is well (`FeelPage.tsx` with `near`, `#/near`)

The same page with the other question: "তার মধ্যে কী দেখছেন?". A helper knows what they see, not what it feels like, and not its name.

- Top: "এখনই তার খুব খারাপ লাগছে" leads to the scene that shows what to do beside someone; under it the warning signs.
- Then cards with what others notice ("বারবার হাত ধোয়", "কারও সঙ্গে কথা বলে না"). The words are in `src/content/near.json`, by story. One touch opens the same story: seeing it from inside is the point.
- Bottom: "কেউ অসুস্থ নয়, শুধু জানতে চাই" leads to all topics and to the body.

### All topics (`TopicsPage.tsx`, `#/topics`)

- Room for 40 and more. Grouping is what makes that work, not fewer topics (F2).
- Group buttons first, search second, small. The search forgives spelling (ন and ণ, ই-কার and ঈ-কার) and knows common words such as "ডিপ্রেশন".
- Ready stories are picture cards, two columns, three from 720 px. Those not ready are one quiet line each with "আসছে", under them, so that nobody touches a card that does not open.
- At the very end, "বড়দের জন্য আলাদা জায়গা", without naming a topic.

### The adults' door (`Adults.tsx`, `#/adults`)

- Two buttons of the same size, colour and height: "১৮ বা তার বেশি" and "১৮-র কম" (F18). Nothing is chosen beforehand.
- The names of the topics come only after the answer. A direct link to such a story meets the same question.
- The answer is kept until the app is closed, and nowhere stored. It is what the person says, not a proof, and the page says so.
- "১৮-র কম" does not scold. It leads to the stories for the young and to 1098.

### Story (`LessonPage.tsx`)

**First page.** Scene behind; name of the story, one or two sentences of what will be seen, then **শুরু করি** (64 px). Under it "এখন এমন হচ্ছে? আগে শান্ত হই" (F5: a note helps only together with a real choice), and how long it takes.

**While it runs.** Nothing but the scene, the words if they are wanted, the thin line of steps and the dock. The dock from left to right: শান্ত · আগের · **থামান** · পরের · আরও. Pause is in the middle, 64 px, the only filled one: it is the button that gives control (F3). Calm is at the outer left, away from "next", so it is not hit by mistake. Each has its word under it (F16). While something is asked, the words go and the picture gets the room.

**Paused.** "থেমে থাকাও ঠিক আছে", with calm and "আজ এটুকুই". Stopping is an answer, not a failure (F6).

**"আরও".** Voice, words and repeat first, because they are needed while looking. Then speed and loudness. Then the picture. Sources last. Do not add a row here before asking whether anybody needs it in the middle of a story.

**While it loads.** The story's own still picture and "দৃশ্য আসছে". No percentage: a number asks to be watched (F6). After eight seconds "ছবি দিয়ে দেখুন" appears for slow phones (F7).

**End.** In this order: "আজ এটুকুই যথেষ্ট"; "আপনি একা নন। সাহায্য আছে।"; what was seen, as pictures; **what now**: doctor, someone to talk to, something to show the family, calm. Below, the line for someone who does not want to live. Only then the questions, words and sources. No score, no "next story" that starts by itself.

After a sensitive story (`"sensitive": true`) the family card is not offered: the family may be the danger. "এখনই বিপদ হলে" takes its place.

### Body (`BodyPage.tsx`, `#/body`)

For whoever cannot name it: point to where it hurts. The body in the middle, the five places also as buttons, because a finger on 3D is not possible for everyone. 999 stands beside chest, breath, head and arm.

### Calm (`CalmPage.tsx`, `#/calm`)

- Starts by itself, speaks by itself, asks nothing (F1). One sentence a step.
- "পরেরটা" is large and always in the same place, so it can be found without looking.
- The breathing step has one button, "ছন্দ চালান". The pace can be changed once it runs: a choice before the first breath is a burden, a choice during it is control.
- "এই ধাপ বাদ" beside it, as large. Attention to breath makes some people worse.
- The line to emergency help is on the first step, because chest pain is not always panic.
- The last step leads to a person, and says that it is nobody's fault if it did not help.

### Practice (`PracticePage.tsx`, `#/practice`)

- For a good day, so it begins with a choice, unlike calm. Breath is the first door and leads to calm.
- The flower closes while a muscle is held and opens as it is let go. It never starts by itself.
- What to do when it feels worse is on the first step of each, above the button: stop. "থামা মানে ব্যর্থ হওয়া নয়।"
- Nothing is counted, saved or praised: a missed day must not feel like a failure (F6).

### Help (`HelpPage.tsx`, `#/help`)

| Order | Door | Why there |
|---|---|---|
| 1 | এখনই বিপদ | clay colour, warning triangle, first. The only coloured one, and the colour is never the only sign |
| 2 | আর বাঁচতে ইচ্ছে করছে না | second, as large as the rest. It used to be a quiet button under the others |
| 3 | কারও সঙ্গে কথা বলতে চাই | |
| 4 | ডাক্তার দেখাতে চাই | |
| 5 | কাছের মানুষকে দেখাতে চাই | leads to the family card |

Behind each door the first thing is a number to touch, at least 68 px high, with its hours. Then what to do. Then where the number comes from. Only numbers from `src/config/emergency.json`.

### Something to show the family (`FamilyPage.tsx`, `#/family`)

Saying it aloud is often the hardest part. First the person touches the sentences that fit, then "এবার দেখান" turns the phone into one calm page in large letters that begins "আমি মুখে বলতে পারছি না, তাই এটা দেখাচ্ছি", with what the person feels and four small things the other one can do. "শুনুন" reads it, for a mother or father who does not read. Nothing is kept. It says that it is no diagnosis, and to show it only to someone trusted.

The card is not offered from the sensitive stories (`never` in `src/content/family.json`): there, the person at home may be the danger.

### A page to print (`PosterPage.tsx`, `#/poster`)

Four pictures with four short lines on how to stand by someone, and the numbers from `emergency.json`. For a school wall, a clinic or a union office. It is reached from "পরিচিতি", and says that no clinician has checked it yet. Nobody should put it up before one has.

### Comfort settings

Four tabs: **দেখা** (large and simple, time of day, brightness, text size, movement), **শোনা** (sounds, tune, words), **গোপনীয়তা** (hide, clear traces, what is kept), **ফোন** (3D quality). It was one long sheet with twelve groups. The first tab holds what most people come for. Every change shows at once behind the sheet; there is no "save".

**ছাপ মুছুন** removes settings, the last place and stored story files, after a second touch in the same spot. It says plainly that the browser's own history has to be cleared in the browser (F19, F20).

### Calendar

What the hide button shows. An ordinary calendar with no name, colour or word of the app. Do not decorate it, do not add a hint to it.

### When something is missing

| State | What is said | What can be done |
|---|---|---|
| Offline | "এখন ইন্টারনেট নেই। আগে খোলা অংশগুলো চলবে।" One line under the top bar | nothing is blocked |
| 3D did not load | what happened, in one sentence | try again, or go on with pictures |
| 3D cannot run | the still pictures, with the voice as before | the story is complete without 3D |
| No Bengali voice | words appear by themselves | how to add a voice, in "শোনা" |
| Page not found | "পাতাটি নেই" | home, and help in the bar as always |
| No match in search | "এই নামে কিছু পাওয়া গেল না" | by feeling, or by body |

An error never says that the person did something wrong, and never shows a code.

## 5. Part by part

| Part | For | Size and place | States | Do not |
|---|---|---|---|---|
| Main button `.btn.big` | the one act of the screen | 64 px, full width up to 25 rem, lower third | filled, focus ring, pressed | two on one screen |
| Button `.btn` | an act | 48 px or more, verb first, one to three words | | "OK", "Submit", a question as a label |
| Quiet button `.btn.quiet`, `.btn.glass` | the other way | same height as its neighbour | `aria-pressed` when it stays on | make "no" or "skip" smaller or paler than "yes" |
| Call card `.call-card` | ringing a number | 68 px, number large, name under it | open or closed in words | a number that is not in `emergency.json` |
| Tile `.tile` | one of the few main ways | 84 px, icon above or beside, title, one line | | more than two beside each other on a phone |
| Picture card `.ways` | a story or a place to look | square, two columns, words at the bottom on a dark shade | not shown when it cannot open | a picture that shows distress at its worst |
| Feeling card `.feels` | way in by feeling | full width, picture 96 px, two or three quotes | lit while it is read aloud | the name of a condition |
| Group buttons `.groups` | narrowing a long list | 48 px, wrap onto lines, icon and word | `aria-pressed` | sideways scrolling that hides groups |
| Listen `Listen` | hearing the page | first control after the heading | reading, stopped, no voice | start by itself, except on calm and help |
| Bottom bar `.tabs-bar` | the four main places | 60 px, phones: bottom; wide: under the top bar | `aria-current` | on home, calm, help, stories: there it only distracts |
| Dock `.dock` | playing a story | five controls, 48 and 64 px, a word under each | | a sixth |
| Sheet `Sheet` | choices without leaving the scene | from the bottom, up to 82% of the height; in the middle when wide | closes by ×, Escape, touch outside, and the phone's back button | a sheet over a sheet, a sheet that opens itself |
| Range | an amount | 44 px high, full width | | as the only way to switch off |
| Switch `.toggle` | on or off | 48 px, words left, switch right | | for a choice of two different things |
| Choice `.seg` | one of a few | 44 px, wraps | | more than six |
| Help button `.sos` | always there | top right, clay, phone and word | | hide it, move it, or colour it red |
| Hide button | leaving at once | left of the others at the top right | | cover it, or let it ask |
| Caption | words when the voice cannot be heard | above the dock, at most three lines | the inner voice is lilac, the companion's honey, and both are also named | more than one sentence |

**Icons** are drawn on a 24-unit grid with one line width, and always stand beside a word, except hide, comfort and × whose words are read by screen readers and explained at first opening. One picture has one meaning: the phone is help, the two people are "beside you", the leaf is calm.

**Grids.** 18 px at the sides, 12 px between cards, 14 px between parts of one thing, 30 px between groups. Closeness shows what belongs together; lines and boxes are used only when that is not enough.

## 6. Words on controls

- Say the act: "শান্ত হই", "দেখি", "ফোন করুন". The person's own acts are in "আমি/আমরা" form, advice is in "আপনি" form.
- A button says what will happen, not what we would like: "ছবি দিয়ে দেখুন", not "বিকল্প".
- One idea a line. No line longer than about 60 letters on a card.
- No "অভিনন্দন", "দারুণ করেছেন", "মিস করবেন না", "আর মাত্র". Praise and countdowns are pressure too.
- Never "পাগল" about a person, "মানিয়ে নিন", "সেরে যাবে", "ভয়ের কিছু নেই".
- Bengali numerals for people, ordinary digits only in `tel:`.

## 7. Phones, tablets, computers, Android

| | Phone (under 720) | Tablet (720 to 899) | Wide (900 and more) |
|---|---|---|---|
| Home | buttons in the lower third | three in a row | the same, scene larger |
| Lists | feelings 1, stories 2 columns | feelings 2, stories 3 | feelings 2, stories 4, at most 64 rem |
| Sheets | from the bottom | from the bottom | in the middle |
| Bottom bar | at the bottom | at the bottom | under the top bar |

**Lying phone** (under 520 px high): words beside the picture, smaller spaces, all buttons still there.

**Android.** The splash screen has the colour of the night look and the mark in the middle, so that nothing flashes white in a dark room. The system bars take the colour of the look that was chosen. The back button closes an open sheet first, then goes back a page. The list of recent apps shows no picture. Text zoom of the system is replaced by our own setting, up to 150%.

## 8. Make a new screen

1. Write the one question the screen answers, and which of the five steps it serves.
2. Choose the kind of place: `world` (landscape behind), `stage` (3D fills it) or `page` (plain background). Set it in `placeOf` in `src/ui/App.tsx`.
3. Copy the frame below into `src/ui/<Name>Page.tsx`, and add its route in `App.tsx`.
4. Put the act for whoever feels worst first. Then at most four other things above the fold.
5. Give each choice a picture and one or two words. Put `Listen` under the heading.
6. If people should find it from the home screen, add one entry to `WAYS` in `src/ui/ways.ts`. Nothing else has to change.
7. Add its address to the list in the `access` suite of `tests/e2e/run.mjs`. That checks contrast, names, touch sizes and sideways scrolling at 320 px and 150% text.
8. Look at it at 320, 390, 768 and 1280 px, lying down, in all three lights, with reduced motion, and with the voice of a screen reader.

```tsx
export function NamePage() {
  const [now, setNow] = useState(-1);
  return (
    <main className="page" tabIndex={-1}>
      <h1>একটা প্রশ্ন</h1>
      <Listen lines={LINES} onLine={setNow} />
      <ul className="feels">{LINES.map((l, i) => <li key={l.id}><a href="#/…" data-now={now === i}>…</a></li>)}</ul>
    </main>
  );
}
```

**Before it is merged, ask:** Would it make sense to someone who cannot read it? To someone whose hands shake? With the sound off, in a room with others? What does it say to someone who fails at it?

### Where the later parts were put

| Part | Where it goes |
|---|---|
| The 3D body: thought, brain, hormone, organ | an entry in `WAYS`, a `stage` place. Reached from `#/body` ("ভেতরে দেখি") and from the end of a story. The chain is shown as places to touch in the picture, one lit at a time, never as four panels at once |
| Help and recovery: therapies, exercises, the family's, doctor's and society's part | an entry in `WAYS` and a door on the help page, after the numbers. Three questions at the top (আমার জন্য · কাছের কারও জন্য · ডাক্তারের কাছে গেলে), then picture cards. Emergency stays on `#/help` and is linked, not copied |
| Topics T34 to T55, and any later | `topics.json`: with `feels` and `still` they appear by feeling, in the list and in the search. One line in `near.json` makes them appear for helpers, one in `search-words.json` makes them found by other names |

## 9. What the design needs from others

| From | What | Why |
|---|---|---|
| Engine | a first picture within two seconds on a cheap phone, for example the still picture until the first frame | loading is when tired people leave (F7) |
| Engine | release memory when a story is left | cheap phones |
| Stories | `feels` for every ready topic: two or three things people say, without the name | without it the story cannot be found by feeling |
| Stories | a `still` that shows the place and the person, not the worst moment | it is the way in for whoever does not read |
| Stories | `sensitive: true` whenever someone at home may be the danger | nothing is stored and no family card is offered |
| Voice | the lines of `Listen` have ids that begin with `ui-` | so that recordings can replace the phone's voice |

## 10. Not known yet

None of the screens has been run or looked at: they were written and read through, not started. Whether people understand the pictures. Whether "কেমন লাগছে?" is the question people in a village would ask. Whether the phone sign reads as help. Whether the family card helps or makes a scene worse in some homes. Whether the text is large enough for older eyes on a cheap screen. These need people, not more reading: see [not tested](not-tested.md).
