# Do the stories keep the five promises?

Checked line by line on 23 December 2026 by an AI agent, against the [core goal](../../AGENTS.md#the-core-goal). Not a clinical review. **yes** = in the story. **part** = there, but weak. **no** = missing.

| Story | 1 Entry by feeling | 2 Calm first | 3 Seen outside and inside | 4 Not mad, not alone, there is help | 5 Now, family, when, where |
|---|---|---|---|---|---|
| `panic-inside` | part | part | yes | part | now yes, family yes, when yes, where part |
| `panic-attack` | no | part | part | yes | now yes, family no, when yes, where part |
| `tension` | part | part | yes | yes | now yes, family part, when yes, where yes |
| `unreality` | no | part | yes | yes | now yes, family yes, when yes, where no |
| `sleep-paralysis` | no | part | yes | yes | now yes, family yes, when yes, where no |
| `nightmares` | no | part | yes | part | now yes, family yes, when yes, where no |
| `before-marriage` | yes | part | yes | yes | now yes, family yes, when yes, where yes |
| `memory` | yes (`feels`) | part | yes | yes | now yes, family yes, when yes, where yes |
| `before-marriage` | part | part | yes | part | now yes, family yes, when yes, where part |
| `control-at-home` | part | part | yes | yes | now yes, family yes (the neighbour), when yes, where part |
| `low-mood` | part | part | yes | yes | now yes, family yes, when yes, where part |
| `ocd` | yes (`feels`) | part | yes | yes | now yes, family yes, when yes, where yes |
| `after-trauma` | yes (`feels`)|part|yes|yes|now yes, family yes, when yes, where yes |
| `children-away` | yes | part | yes | yes | now yes, family yes, when yes, where yes |
| `childless` | yes (`feels`) | part | yes | yes | now yes, family yes, when yes, where yes |
| `after-flood` | yes (`feels`) | part | yes | yes | now yes, family yes, when yes, where yes |
| `pregnancy` | part | part | yes | yes | now yes, family yes, when yes, where part |
| `postpartum` | yes (`feels`) | part | yes | yes | now yes, family yes, when yes, where part |
| `child-fear` | yes, by `feels` | yes, a blow at a flame inside the story | yes; the body is shown by a bird, a cloud, an ember and a guard, not opened | yes | now yes, family yes, when yes, where yes |
| `bipolar` | yes, by `feels` | yes, nothing sudden; the high side is wind, not noise | yes; inside: person, amygdala, prefrontal | yes: not character, not possession; it does not vanish, and it can be steadied | now yes, family yes, when yes, where yes |
| `body-pain` | yes, by `feels` | yes, nothing sudden; the radio is rings and picture, not a loud sound | yes; inside: person, brain, heart, insula | yes: not an excuse, not made up; a normal report shows only what was looked for | now yes, family yes, when yes, where yes |

## Gaps

**In every story, for the entry screen and the frame around the stories (design branch)**

- **A. Entry.** The home page lists stories by the name of the condition. Only "কোথায় কষ্ট?" begins with a feeling, and it leads only to panic and tension. The words to begin with are now in `src/content/topics.json` as `feels`; the screen still has to use them.
- **B. Calm first.** A small leaf on every picture opens the calm page, and pausing offers it, but no story asks "is it happening to you now?" before it shows someone in distress.
- **C. Where.** At the end, "সাহায্য নিই" opens the general help page. It should open the doctor page, which says where to go, with the talk line and 999 beside it.

**In the stories themselves**

| # | Story | Missing | What to add |
|---|---|---|---|
| D | `panic-inside` | The fear of losing one's mind, common in panic, is never spoken or answered | one thought of Rakib's, and one line that answers it |
| E | `panic-inside` | That it happens to many is only shown, by Mitu's one sentence | one line, with its source |
| F | `panic-attack` | No person, no family, no belief: it is a lesson on the body | keep it as "আরও গভীরে", always reached from Rakib's story and leading back to it |
| G | `tension` | What not to say is only in the choice, not in the voice | one line after the family scene |
| H | `unreality`, `sleep-paralysis`, `nightmares` | "Doctor" is named, but not which one or where | the sentence that `tension` uses: a psychiatrist, a psychologist, or begin with the nearest hospital's doctor |
| I | `nightmares` | Nobody says that many people have them | one line, with its source |

D to I change spoken words, so they are made together, with new pictures for the new lines, and then shown to the reviewer.
