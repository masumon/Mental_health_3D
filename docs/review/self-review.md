# Content review, 23 December 2026

**This was done by an AI agent, not by a psychiatrist, psychologist or doctor. It approves nothing.** It read the six stories, the help, calm and body pages with a clinician's questions in mind, against the primary sources, and listed what a careful reviewer should not have to find first. Every lesson stays `REVIEW REQUIRED`.

Six stories: panic (two parts), tension, unreality, sleep paralysis, nightmares. Result: 5 must fix, 17 should fix, 9 to consider.

## Findings and what was done

| # | Finding | Status |
|---|---|---|
| M1 | The suicide line is spoken with nothing to press | changed |
| M2 | "Chest pain that does not go away" is missing from every warning, beside "it passes in 5 to 20 minutes" | changed |
| M3 | The sleeping-pill warning can make a daily user stop suddenly | changed |
| M4 | Sleep paralysis: the person beside is never told when "not answering" is an emergency | changed |
| M5 | Body page: the belly is the only spot with no urgent path | changed |
| S1 | "আর বাঁচতে ইচ্ছে করছে না" page: nothing for a child at night, nothing for the person beside | changed |
| S2 | Unreality: hearing or seeing what is not there is called "different", and then nothing to do | changed |
| S3 | Breathing lines say "slow" but not "light" | changed |
| S4 | Sudden severe headache and a first seizure are not in the danger list or under "মাথা" | changed |
| S5 | Palpitations that do not stop | changed |
| S6 | Nightmares: the trauma caution is only in small print, after the voice has taught the method | changed |
| S7 | "Do not make big decisions from a dream" has no source and touches faith | changed |
| S8 | "Asleep, both switches are off" is wrong as said | changed |
| S9 | "There is a solution too" sounds like a cure | changed |
| S10 | Four lines are firmer than their source | changed |
| S11 | "Your head is not spoiled", and no word on a shadow that stays | changed |
| S12 | Sleep hours are for adults, but the story is open to teenagers | changed |
| S13 | No story names the body's own causes of a racing heart | changed |
| S14 | Two number cards | changed |
| S15 | How the voice says ৯৯৯ | changed |
| S16 | Bengali corrections | changed |
| S17 | Words the picture already says, or that repeat | changed |
| C1 | Rakib's first time or not? | changed |
| C2 | Reassurance | changed |
| C3 | Tanvir instructs the breath | changed |
| C4 | How one returns to the bus | changed |
| C5 | Body page always opens the panic story | changed |
| C6 | Cataplexy | left for the expert |
| C7 | Order in the last nightmares scene | changed |
| C8 | Two small phrases | changed |
| C9 | English in Latin letters | changed |

"Changed" means the words or the button were changed and the tests pass. The exact lines are in the commit "Apply the content review". The sources behind the changes were opened again on 22 and 23 December 2026: NHS (chest pain, palpitations, heart attack, stomach ache, psychosis, diazepam, seizures), NHS 111 Wales (headache), Cleveland Clinic (sleep paralysis), WHO (suicide), CDC (sleep), and the Prothom Alo report on 16263.

## What a reviewer should know

- Sources are mostly British and international. Only the symptom is taken from them; the numbers to call are Bangladesh's.
- The NHS psychosis page was past its own review date (5 September 2026) when read.
- 16263 was out of service from 12 November and back on 10 December 2026, by a newspaper report. The government page and the newspaper differ on the cost of the call, so the app says that it may cost something.

## Not checked
- Papers and textbook pages not opened in this review: Kyriakoulis, Feinstein, Fanselow, Khalsa, Ohst, Carter, McCorry, OpenStax, Hewitt, Selim, APA, NINDS, NHS high blood pressure, NHS sleep apnoea, NHS antidepressants, NHS inform grounding, both Mind "friends" pages, AASM for children. The lines resting on them were read only against the notes in `evidence.json`.
- Olunu, Medford, Meuret, Richards, Wahid, Yang, Goldstein and Sharon were read in part. Hunter 2004, Denis and the sleep-loss study in abstract only.
- No voice was heard, no browser was run, and no number was called. Sixteen existing still pictures were looked at; none exist for nightmares.

## Questions only a human expert can settle

These, and those in `tools/review/questions.json`, go to the reviewer.
1. Is one sentence enough to separate unreality from psychosis (`un-know-4`), and is it safe for someone who already hears voices?
2. Can "changing the dream" be offered to teenagers without supervision at all?
3. After how many episodes, or how much distress, should sleep paralysis or nightmares be seen, and by whom in an upazila?
4. How long should a partner try to wake someone before calling 999?
5. Is paced breathing right on the calm page for people with panic disorder, or does it become a safety behaviour? Should it be off by default?
6. What should the suicide page say between 3 am and 3 pm, does 999 respond well to such calls, and should it speak about removing means? Attempted suicide is still an offence in Bangladesh (Penal Code section 309, still on the government law site: https://bdlaws.minlaw.gov.bd/act-11/section-3140.html ; any newer change was not checked). Does fear of that keep people from calling, and what can be said truthfully?
7. When a nightmare or numbness comes from abuse at home, what should a child be told on that screen, and is 1098 the right first call?
8. Is "first episode: see a doctor soon" the right strength for a village where the nearest ECG is hours away?
