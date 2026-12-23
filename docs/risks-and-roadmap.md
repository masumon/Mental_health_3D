# Risks, known issues and roadmap

## Starting point

The repository was empty on 2026-12-22, so there was no earlier code, data or behaviour to keep. Everything here was built new, as asked.

## Risks

| # | Risk | Chance | Harm | What we do | Owner |
|---|---|---|---|---|---|
| 1 | A real emergency is taken for panic | low | very high | warning signs spoken early and late, 999 one tap away, first episode means see a doctor | clinician |
| 2 | The story itself brings on panic | medium | high | content note, stop at any time, straight way to the calm page, reviewer's question 8 | clinician |
| 3 | A clinical line is wrong | medium | high | sources per line, tests, review before release | clinician |
| 4 | A helpline changes or closes | medium | high | one file with the date checked; recheck before each release. 16263 was reported closed from November to 10 December 2026 | owner |
| 5 | The voice sounds foreign or flat | high | medium | phone voice for now; voice packs swap in later | owner |
| 6 | Slow or hot on cheap phones | medium | medium | light models, falling resolution, stills; **not measured on a phone** | engineering |
| 7 | People expect a cure | medium | high | never promised, tested in the words | all |
| 8 | Seen by family on a shared phone | medium | high | hide button, no notifications | all |
| 9 | Breathing makes someone dizzy | medium | medium | slow and optional, "stop if dizzy" | clinician |
| 10 | Anatomy looks unpleasant | low | medium | softened colours, gentle light | design |

## Known issues

- Never run on a real phone or an emulator. The debug APK builds and is signed; installing it is the next check.
- The Gradle build and GitHub Actions have never run, see [testing](testing.md#github-actions).
- Sound levels were measured, not heard by a person. Whether the phone's voice sounds natural is unknown.
- The Bengali has not been read by an editor or by speakers of regional dialects.
- Frame rate, heat and battery are unmeasured.
- Interface labels are still inside components; a second language needs them moved out.
- "আরও গভীরে" is more spoken explanation than story and carries more words than the rule wants. It is second on purpose and should be re-staged after the review.
- Safari and Firefox are untested.

## Roadmap

Order from the research. A group starts only when the one before it meets the quality bar. Every story follows the same path: script, sources read again, 3D staging, tests, clinical review.

| Group | Topics | Status |
|---|---|---|
| 0 | সবার জন্য ভিত্তি | works, REVIEW REQUIRED |
| 1 | প্যানিক অ্যাটাক | works, REVIEW REQUIRED |
| 2 | টেনশন ও দুশ্চিন্তা | works, REVIEW REQUIRED |
| 2 | সব অবাস্তব লাগা (তৈরি, REVIEW REQUIRED); ঘুম ও বোবায় ধরা (তৈরি, REVIEW REQUIRED); স্বপ্ন ও দুঃস্বপ্ন; মন খারাপ থেকে বিষণ্নতা | IN PROGRESS |
| 3 | ঘরে নির্যাতন ও নিয়ন্ত্রণ; বিয়ের আগে; বিয়ের পরের প্রথম বছর; গর্ভাবস্থা; সন্তান জন্মের পর; সন্তান না হওয়া, বা হারানো | NOT STARTED |
| 4 | যাঁদের "পাগল" বলা হয়; খচখচে চিন্তা ও বারবার করা (OCD); ভুলে যাওয়া ও স্মৃতি | NOT STARTED |
| 5 | পুরুষের চাপ: বেকারত্ব, দেনা, প্রবাস, নতুন বাবা; কাজের চাপ ও রাগ; দাম্পত্য ও যৌন স্বাস্থ্য (১৮+); আকর্ষণ, ডোপামিন, কর্টিসল | NOT STARTED |
| 6 | ছোটদের ভয় ও রাগ; কৈশোর: শরীর, মন, পরিচয়; পরীক্ষা ও বুলিং; লোকের সামনে ভয় | NOT STARTED |
| 7 | মোবাইল ও গেম; পর্নোগ্রাফি নিয়ে লজ্জা ও চক্র (১৮+); মাদক থেকে ফেরা; অনলাইন জুয়া | NOT STARTED |
| 8 | বন্যা ও ঘূর্ণিঝড়ের পর; ট্রমার পর; প্রিয়জন হারানো; সন্তান দূরে, মাসিক বন্ধ; বার্ধক্য ও একা লাগা | NOT STARTED |

"Thoughts of wanting to die" stays a help page and is never made into a story.

**Later.** A recorded Bangladeshi voice, other languages, VR on headsets that open web pages, testing with people who read little.

**Left out, with reasons.** Claims that alpha, beta or gamma sounds change mood or memory (evidence too weak). "Automatic recovery" from using the app (cannot be promised). Self-tests and scores (would read as diagnosis).

## Running costs

| Item | Cost | Note |
|---|---|---|
| Hosting | can be free | about 8 MB of static files; any static host. Choosing one is the owner's decision |
| Server, database, monitoring | none | there are none |
| Voice | none to a one-time fee | see [voice options](assets-and-licences.md#voice) |
| Clinical review | the reviewer's fee | not estimated |
| Play Store | Google's registration fee | the owner's account; check the current price |

## Waiting for the owner

1. A qualified clinical reviewer. 2. The voice. 3. A licence for the code. 4. The final app id (`io.github.masumon.mentalhealth3d` now; it cannot change after a store release). 5. Where the website will live. 6. The release key. 7. The final yes.
