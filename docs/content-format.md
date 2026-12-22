# Lesson and content format

Schema: `src/lesson/schema.ts`, version 1.1.0. Sources: `tools/content/*.source.mjs`. `npm run content` writes `src/content/lessons/*.json`; edit the source, not the JSON.

```
lesson
  ages, adultOnly, sensitive      who may see it, and whether it hides itself
  casting                         who plays which part in a place
  scenes[]
    beat                          onset, body, thoughts, companion, steps, belief, aftermath, help, ...
    lens                          inside or outside
    state                         camera, visible anatomy, heartbeat and breath, place and people
    segments[]                    one spoken line: id, text, start, end, evidence[], voice, who, cue
    interaction                   find, compare, recognise, say or settle
  keyTerms, checks, summary       the last page
  review                          clinical, script, visual, language: status, reviewer, date
```

`cue` changes only what is named; the rest carries over from the line before.

## Adding a topic

1. Take the story from the research topics file and write `tools/content/<id>.source.mjs`.
2. Read every figure again at its original page and add the page to `src/content/evidence.json` with what it supports and its limits.
3. Add a place in `src/stage/places` or a person in `tools/people/people.mjs` only if the story needs one.
4. `npm run content && npm test && npm run stills`.
5. List it in `src/content/topics.json`, status `REVIEW REQUIRED`.
6. Rebuild the review file: `python3 tools/review/build.py`.

Tests refuse a line without evidence unless it is listed as story or advice, an unknown source, a long thought, and an adult topic shown beside teenage ones.

## Other languages

All lesson, calm, body and help words are data with stable ids, and voices are packs by id. Interface labels are still inside the components and must be moved out before a second language.

## Other content files

| File | Holds |
|---|---|
| `body.json` | "কোথায় কষ্ট?" spots and lines |
| `calm.json` | calm steps |
| `help.json` | words of the help page |
| `config/emergency.json` | numbers, hours, warning signs, date checked |
| `voice-pack.json` | recordings by line id |
