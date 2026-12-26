# One app for everyone: age, reading, seeing, hearing, touching

> **From 26 December 2026 the look, layout and sizes are in [new-look.md](new-look.md); what it does not say is in [ui-plan.md](ui-plan.md).** Where sizes, places or words differ, those pages are right, in that order; the reasons and sources here still hold.

How the screens fit each kind of person, with exact values, the reason, how sure the reason is, and how to check it. Write new screens to this page and to [where everything sits](ux-psychology.md). The numbers F1 to F23 point to its table of findings. The look of tokens is in the [design system](design-system.md). What the finished app should be, and how pictures and 3D should look, is in `docs/vision.md`, `docs/final-result.md` and `docs/visual-direction.md`.

**সংক্ষেপে।** সবার জন্য একটাই অ্যাপ, সাতটা আলাদা অ্যাপ নয়। যে পড়তে পারে না, যার চোখে কম দেখে, যার হাত কাঁপে, তাদের জন্য যা দরকার তা শুরু থেকেই সবার জন্য আছে। বাকিটা এক ছোঁয়ায় বদলানো যায়: "বড় ও সহজ"।

## 1. The principle

**One design, made for the person with the hardest time, and a few settings.** We do not ask age, schooling or illness, and we do not guess them. Three reasons. A wrong guess hurts ("the app thinks I am old"). Phones are shared in families (F20). And what helps one group nearly always helps the others: large buttons help an old hand, a child's hand, and a hand that shakes in a panic.

What is not the same for all is chosen by the person, in at most two touches:

| Setting | Values in code (`src/ui/settings.ts`) | Default |
|---|---|---|
| **বড় ও সহজ** `easy` | off, on. On: text at least 130%, buttons at least 64 px, second lines hidden, every page reads itself aloud | off, offered at the first opening |
| Text size `textScale` | 1, 1.15, 1.3, 1.5 | 1 (18 px) |
| Look `world` | by the clock, dawn (light), dusk, night (dark) | by the clock |
| Brightness `light` | 1, 0.85, 0.7, 0.55 | 1 |
| Movement `motion` | like the phone, full, less | like the phone |
| Words `captions` | when there is no voice, always, never | when there is no voice |
| Voice speed `speed` | 0.75, 1, 1.25, 1.5 | 1, about 70 words a minute, which the owner chose |
| Felt breathing `buzz` | off, on: the phone hums once when breathing in begins, twice shortly when breathing out begins | off. Shown only on a phone that can |
| Remember where I stopped `keep` | on, off. Off for a phone that others also open | on |
| Voice `muted` | on, silent | asked at the first opening, before there is any sound |

## 2. The base that everyone gets

| What | Value | Why | How sure |
|---|---|---|---|
| Text | 18 px, line height 1.85, never below 15 px | Bengali has marks above and below the line, so lines need air. For older readers a review of 12 studies found useful sizes from about 8 to 18 pt depending on script, and that bigger is not always better. [Review 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9376262) | Weak: few studies, none in Bengali. Our values are a choice, so the person can change them |
| Headings | Baloo Da 2, 600, 31 to 43 px, line height 1.35 | round, friendly letters that still have clear matra and juktakkhor | Taste. No study of Bengali letters on phones that we could read gave a usable rule |
| Reading text | Noto Sans Bengali, 400 and 600 only | complete juktakkhor, even strokes, free licence | Choice |
| Never | italics, letter spacing, all-bold paragraphs, justified text, text on a busy picture without a shade | the headline line (matra) breaks when letters are spread | Script rule |
| Line length | at most 36 em, about 60 letters | | Common practice |
| Contrast | 4.5 to 1 for text, 3 to 1 for icons and edges of controls | 4.5 to 1 makes up for sight of 20/40, which is usual at about 80 years. [WCAG](https://w3.org/WAI/WCAG21/Understanding/contrast-minimum.html) | Standard |
| Touch | 48 px or more, 56 to 72 px for the main act, 8 px or more between | F13. Edges of the screen are missed more often, by children and adults both: buttons keep 12 px or more from the edge. [Anthony 2019](https://init.cise.ufl.edu/wp-content/uploads/sites/378/2019/03/anthony-et-al-IJHCS2019-MTAGIC-final-preprint.pdf), 116 children and 60 adults | Fair |
| Shapes | cards 22 to 28 px round, buttons fully round, no sharp corner | F12, liking only | Fair |
| Colour | muted green, clay for help, honey for what is spoken of | F8: a sign of quiet, not a treatment | Link strong, effect unproven |
| Colour is never alone | each state also has a word, a shape or an icon | many men see red and green less apart than others do | Standard |
| Movement | 0.2 to 1.6 s, eased, nothing flashes | F17 | Standard |
| Words | spoken Bengali, one idea a line, at most 12 words on a card | F1, F15, F16 | Fair |
| Voice | every page with a choice has "শুনুন" | F15 | Fair, closest to our users |

**1 cm on a phone** is about 63 CSS pixels: a phone counts 160 of them to an inch. So 48 px is 7.6 mm, 64 px is 10 mm, 72 px is 11.4 mm.

## 3. Person by person

Each part says what is different from the base, not what is the same.

### People who do not use technology easily

*Knows calls and perhaps YouTube. Afraid of pressing something wrong.*

| | Value | Why |
|---|---|---|
| Layout | one screen, one question; at most five things to press before scrolling; nothing hidden behind ⋮, a swipe or a long press | F16 |
| Way back | "back" always top left, and the phone's back button does the same thing | F14: forgiving errors |
| Words | the act itself: "ফোন করুন", "শুরু করি". Not "স্টার্ট", "মেনু", "সেটিংস সেভ" | F16 |
| Icons | always with a word; only pictures of things everybody has seen: phone, leaf, two people, calendar, eye | in Ethiopia people without icon experience did not use icons easily, and photos worked better. [Brunel](https://bura.brunel.ac.uk/bitstream/2438/9938/1/Fulltext.pdf) |
| Fear | nothing can be broken, bought or sent. The welcome says so: "কিছু ভুল হবে না" | F3 |
| Errors | say what to do, never a code | |

Strength: guidance, plus small studies. **Check:** give the phone to such a person, say only "ধরো তোমার বুক ধড়ফড় করছে", and watch in silence. Pass: calm page within 10 seconds, and back home without help.

### People who cannot read, or read with difficulty

The most important group for this design: a design they can use serves everyone.

| | Value | Why |
|---|---|---|
| Voice | "শুনুন" is the first control after the heading. It reads each choice in turn and the choice lights up: a 3 px ring and the soft background. Touching the lit one opens it | F15: 0% with text, 72% by voice, 100% with pictures and voice |
| By itself | with "বড় ও সহজ" on, every page reads itself when it opens | nobody has to find the button |
| Pictures | every way in has a picture of a **person in a place**, 96 px or more, not a symbol of a feeling | photos and drawings are understood better than abstract signs (F15, Brunel) |
| Numbers | large, 24 px or more; a phone card can be used without reading: phone sign, number, clay or green | numbers were readable to most in India (F15) but not in Ethiopia: so the voice says them too |
| Menus | flat: all choices on one page, at most one step deeper. No sideways scrolling | F15: nested menus and scrolling were barriers |
| Typing | never needed | F15 |
| Steps in a story | the voice carries the story; captions are extra | |
| Language | Bengali with everyday words. A Bangladeshi app made with 40 people who could not read used native language, voice and pictures, with as little text as possible, and they could use it. [Chakuri Bazaar](https://dspace.mist.ac.bd/xmlui/handle/123456789/386) | Weak: one app, the authors' own test, but our country |

**Check:** cover the words on the screen with paper or set `document.body.style.webkitTextSecurity='disc'` in the browser console, so that letters become dots. Can you still find calm, a story and 999? Then with a person who does not read. Pass: three of three without help.

### Educated people

*Want to know whether it is true, and dislike being talked down to.*

| | Value | Why |
|---|---|---|
| Sources | in every story under "আরও", and one page with all of them | credibility helps people stay (F7, F22) |
| Depth | "আরও গভীরে", "নিজে ঘুরে দেখুন", "শব্দের মানে" with English terms | |
| Tone | the same plain Bengali. Plain is not childish | F22 |
| Honesty | what is not certain is said so; nobody has checked this yet is said so | trust |
| Speed | 1.25 and 1.5, keys: space, n, p, m | |

These things sit one touch deeper, so that they are not in the way of the others. **Check:** find the source of one sentence in a story within three touches.

### Children

Under 13 with a grown-up beside them; there is no separate children's app and no question about age, except at the adults' door.

| | Under 9 | 9 to 12 | 13 to 17 |
|---|---|---|---|
| Touch | 96 to 126 px (1.5 to 2 cm) for things in a story made for them. 2 cm is a usability firm's advice from its tests with children of 3 to 12. [NN/g](https://www.nngroup.com/articles/children-ux-physical-development/) | 64 px | 48 px |
| Gestures | tap, only. Dragging always has a tap instead | tap, drag | all |
| Double touches | a second touch on the same button within 0.4 s is ignored where it would skip something: children's touches repeat by accident in 3 to 10% of cases (Anthony 2019) | same | |
| Words | 5 to 7 words a sentence, all spoken | 10 | as grown-ups |
| Length | 2 to 4 minutes | 4 to 6 | up to 8 |
| Feelings | shown in the body and face, never by frightening pictures | same | shown honestly |
| Reward | none. No stars, no confetti, no "next one starts in 5" | | F18, F22 |
| Help | "বিশ্বাস করো এমন একজন বড় মানুষকে বলো" and 1098 | same | 1098 and the talk line |

Colours are not made brighter for children: we found nothing that says they need it, and bright means aroused (F8). Strength: fair for touch, weak for the rest. **Check:** a child under 9 finishes one interaction with a thumb, on a 6-inch phone held in one hand.

### Middle-aged people, about 40 to 60

*Near sight begins to go; the phone is held further away; many look after both children and parents.*

| | Value | Why |
|---|---|---|
| Text | "বড়" (115%, 20.7 px) offered at first opening with a live example | Reading glasses are often not at hand. Reasoned from how eyes age, not measured here |
| Contrast | no pale grey text: `--dim` also keeps 4.5 to 1 | WCAG |
| Light | brightness and the night look in the first tab | comfort only, F11 |
| Content | stories of work, debt, marriage, parents. Not "youth" pictures | F7: fit |
| Time | a story can be left and continued | they are interrupted |

**Check:** read a caption at 50 cm without glasses.

### Older people, 60 and over

| | Value | Why |
|---|---|---|
| Mode | "বড় ও সহজ" | F14 |
| Text | 130% (23.4 px) to 150% (27 px). At 150% nothing is cut off and nothing scrolls sideways at 320 px | F14, review 2022 |
| Buttons | 64 px or more, 12 px between | F13, F14 |
| Colours | dawn look by day: dark letters on light. The night look keeps 4.5 to 1. Never blue on black, and never two states told apart by blue against green | lenses yellow with age, which dulls blue. General knowledge, not one of our 23 sources |
| Voice | speed 0.75 to 1, volume in the first screen of "আরও". The lower voice of the companion helps: high tones go first | General knowledge |
| Time | nothing disappears by itself, except the chapter name | F14 |
| Movement | fingers that tremble: no double touch is needed anywhere, except to come back from the calendar, and that is explained | |
| Company | "কাছের মানুষকে দেখান" for the son or daughter who helps | |

Strength: fair. **Check:** settings at 150%, then every address in the list in part 5.

### People who are unwell right now

The screens `#/calm` and `#/help` are for them. One sentence, one button at the same place, voice by itself, no choice first (F1, F3). Buttons 56 to 72 px, since hands shake. Nothing red, nothing blinking. **Check:** from a closed app to the calm voice in two touches, one hand, dim light.

### People who are well and want to understand someone

*A wife, a brother, a teacher, a friend, a neighbour. Or simply curious. Item 46 of the owner's list: the app is for them too.*

| | Value | Why |
|---|---|---|
| Way in | the home tile **আমি পাশে আছি** opens `#/near`: "তার কী হচ্ছে, বুঝতে চাই" | they do not feel it themselves, so "কেমন লাগছে?" is the wrong question for them |
| First thing there | "এখনই তার খুব খারাপ লাগছে": what to do beside someone, at once | step 2 of the journey also for helpers |
| Then | the same stories, chosen by **what you see in the other person**: he washes his hands again and again, she no longer talks | they know what they see, not a name |
| In a story | nothing different: seeing it from inside is the point | |
| After | "কী বলবেন, কী বলবেন না" on the end page of the story (from the help and recovery part) | |
| Tone | no blame for not having understood | |
| Also | "আমার কিছু হয়নি, শুধু জানতে চাই" leads to all topics and to the 3D body | no one has to be ill to be here |

Strength: reasoned from the owner's wish and from guidance for families ([NHS Every Mind Matters](https://www.nhs.uk/every-mind-matters/supporting-others/helping-others/)); no study of such a screen was found. **Check:** ask a relative "তোমার ভাই সারাদিন ঘর থেকে বের হয় না, দেখো তো" and watch.

### People with a disability

| | What is done | Check |
|---|---|---|
| Blind, or low sight | every control has a name; the story is told by voice; headings in order; focus goes to the new page; zoom is not blocked; `prefers-contrast: more` makes lines and dim text stronger | TalkBack on Android: swipe right through the home page, every stop must make sense |
| Deaf, hard of hearing | captions "সব সময়"; who speaks is written, not only coloured; no meaning in sound alone; next to numbers to call stands a place to go | mute the phone, watch a story |
| Hands: tremor, one hand, switch | everything works by one touch; keyboard and switch reach all in order; focus ring 3 px | Tab through each page |
| Thinking, remembering, concentrating | one step at a time, same places, "যেখানে থেমেছিলেন" | |
| Colour | see base | Chrome DevTools, Rendering, "Emulate vision deficiencies": all four |
| Movement makes ill | "কম": the camera stands, no parallax | same panel, `prefers-reduced-motion` |
| Epilepsy | nothing flashes more than three times a second, anywhere, also in the 3D | look at each story once in the dark |

## 4. The same button for seven people

"এখন অস্থির লাগছে" on the home screen, to show how it comes together:

| Need | How the one button meets it |
|---|---|
| cannot read | leaf picture, read first by "শুনুন", lights up |
| new to phones | first, largest, only filled one; does one thing |
| child | 72 px high, whole width |
| older | 1.3 rem letters, 7 to 1 contrast wanted, 4.5 to 1 required |
| shaking hands | lower third, 12 px from the edge |
| blind | reads "এখন অস্থির লাগছে। আস্তে শ্বাস, নরম কণ্ঠ, link" |
| educated | says what happens, promises nothing |

## 5. How to check, step by step

**On the PC** (`npm run dev`, then Chrome):

1. F12, then the phone-and-tablet button. Sizes: 320 × 640, 390 × 844, 844 × 390 (lying), 768 × 1024, 1280 × 800.
2. Open each: `#/`, `#/feel`, `#/near`, `#/topics`, `#/adults`, `#/family`, `#/calm`, `#/help`, `#/help/danger`, `#/help/talk`, `#/help/doctor`, `#/help/alone`, `#/body`, `#/lesson/panic-inside`, `#/about`.
3. In "আরামের সেটিংস": text 150%, then "বড় ও সহজ", then dawn, dusk and night. Nothing cut, nothing sideways.
4. DevTools, Rendering: reduced motion, more contrast, the four kinds of colour sight.
5. Tab key from the top of each page: the order makes sense and the ring is always seen.
6. Lighthouse, Accessibility, on `#/`, `#/feel`, `#/help`. Look at each finding; a score of 100 proves little.
7. `npm run e2e -- access worlds` checks names, contrast, 44 px and sideways scrolling by itself.

**On the phone:** the cheapest one you can find, Android 8 or so. Bright sun, then a dark room. One hand. TalkBack on. System letters at the largest. Flight mode. A Bengali voice installed, and none installed.

**With people:** five are enough to find the worst faults: one who does not read, one over 60, one of 13 to 17, one who fears technology, one who has lived with it. Ask nothing about their own health. Give the task, stay silent, write down where the finger stops. Three tasks: calm yourself; find what is wrong with someone who washes the hands again and again; ring for help (stop before the call). Write the result in [not tested](not-tested.md).

## 6. If something must give way

In this order: 1. safety and help, 2. can be left at any time, 3. understood without reading, 4. works on a cheap phone, 5. beautiful. A more beautiful screen that a person who does not read cannot use is a worse screen.

## 7. What we added, and what is left of it

The owner asked that whatever belongs to a wish and was not said be found and added (items 51 and 52). These are therefore **our additions, not his words**: part C of [additions](research/additions.md) and what we met on the way. "In the code" means written and read, **not run**.

| | In the code | Left, for the agent on the PC |
|---|---|---|
| C1 **Cannot see** | every page can be read aloud; names on all controls; the breath can be felt | done 2026-12-24: every touch in the 3D is also a button, the seven "find it" questions too (`src/ui/choices.ts`, `tests/unit/choices.test.ts`); the focus follows each change of page and each question; the words are announced where the app itself is silent; start, end and the lists can be heard. Left: one story with TalkBack and the screen covered, by a person ([not-tested](not-tested.md)) |
| C1 **Cannot hear** | words always on, who speaks is written, the breath seen and felt | someone who is deaf chooses "চুপচাপ" or "কথার লেখা: সব সময়". Sign language needs a signer from Bangladesh and written consent; do not draw signs by guessing |
| C1 **Shaking hands, one hand** | 64 px when large and simple; clearing the traces needs two separate touches | done 2026-12-24: a second touch on "next" or "previous" within 0.4 s is ignored on `#/practice`, `#/calm` and in a lesson, by button or key (`src/ui/twice.ts`, `tests/unit/twice.test.ts`) |
| C1 **Colours look alike, light hurts** | every state has a sign or a word; nothing flashes; the brightness goes down to 55% | looked at 2026-12-24 through the four kinds of colour sight in Chromium: `#/help`, `#/feel`, `#/help/danger`. Every state still has a sign, a word or an edge. A story with something to touch: [not-tested](not-tested.md) |
| C2 **Old phone, no internet, low battery** | "হালকা" and "3D ছাড়া"; after 8 seconds of loading the pictures are offered; stories once opened stay | measure on a phone with 2 GB: size of the first download, seconds until the first voice, warmth after 10 minutes. If the first visit needs more than about 5 MB, load less before the first touch. On a low battery offer "হালকা"; never change it unasked |
| C3 **Other ways of speaking** | everyday words also find a story ("মাথা গরম", "জিন") | regional speech and other languages wait for a speaker of each. Lessons are data, one file each; the words of the screens are still inside `src/ui` and would first move into one file |
| C4 **Different lives** | the pages speak to nobody's faith, job or house in particular | the list is [in the work list](pc-agent-work-list.md), under places, faith and people. Who never appears (Hindu, Buddhist and Christian homes, hills, haor, tea garden, hijra people, Rohingya people) waits for a reader from that life |
| C5 **Privacy** | said aloud at the first opening; calendar button; remembering can be switched off; traces can be taken away | code done 2026-12-24: on Android 13 and later the system keeps no picture; before that the window is marked secure while the app is left (`MainActivity.java`). To see on a phone: open the app, press the button of recent apps, the picture there is empty |
| C6 **Coming back** | "যেখানে থেমেছিলেন"; "আজ কেমন আছেন?" with three faces, which opens a door and is never kept | nothing. **Never add** streaks, scores, reminders or "you have not been here for a while" |
| C7 **Choice before a hard scene** | what is coming is said before; "আগে শান্ত হই" before the start; pictures, leaving and calm at any moment; a soft end | counted 2026-12-24: all fourteen sensitive stories end on a hopeful scene of 15 to 36 seconds (`before-marriage` is shortest), and in most of them one to four scenes of help stand before it. Whether that is enough is felt, not counted: a person and an expert |
| C8 **Showing it to someone** | family card; "গল্পটা একসঙ্গে দেখি"; a page to print | printed to an A4 PDF in grey 2026-12-24: one page, readable from two steps away (`src/ui/poster.css`). On real paper: [not-tested](not-tested.md). A guide for a teacher or a health worker is not written: one page, after an expert has read the stories |
| C9 **Trust** | who made it, what no expert has checked, how to report a mistake, that the report page is public | when an expert has checked something, put name and date into [the register](clinical-review-register.md) first, then change the sentence on the page |
| C10 **Under 18** | adult topics stand in no list and no search, only behind `#/adults`; someone younger is shown what is open and 1098 | checked 2026-12-24: `#/lesson/marriage-health` typed by hand shows "আপনার বয়স কত?" first, and nothing of the story is read aloud |

Not ours to change here, or needing a phone in the hand:

- **The body page**: a small link "কোনোটাই মেলে না" leading to `#/feel`, for whoever finds no fitting place on the body.
- **Android bars**: written 2026-12-24 (`Shell.java`, called from `applyToDocument` in `settings.ts`): the phone's own bars take the colour of the look. Compiled against the Android classes, not yet seen on a phone.
- **The pictures of the ways in**: `#/feel`, `#/near` and `#/topics` show a still from each story. Until `npm run stills -- --missing` has been run, a newer story shows the placeholder.
- **New stories** need a line in two files to be found: [making a story](making-a-story.md).
