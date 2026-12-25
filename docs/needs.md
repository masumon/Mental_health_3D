# যা যা লাগবে: program, tool, skill

প্রতি কাজে কী লাগে, কেন, কত খরচ, কীভাবে বসে, আর agent কীভাবে বুঝবে আছে কি না। কাজগুলো [কাজের তালিকা](pc-agent-work-list.md)-র ক্রমে। প্রতিটা tool-এর নিজের পাতা ২৩ ডিসেম্বর ২০২৬-এ দেখা। Version ও licence বদলায়: বসানোর দিন মূল পাতা আবার পড়ুন।

## নিয়ম

1. **আগে দেখুন:** `npm run doctor`। যা আছে তা চাইবেন না।
2. **নিজে করতে পারেন:** repo-র ভেতরের `npm ci`, এই repo-র script, পাতা পড়া।
3. **বসাতে পারেন (মালিকের কথা, ২৫ ডিসেম্বর ২০২৬):** চলতি ধাপে যে বিনা খরচের program লাগে আর PC-তে নেই। থাকলে সেটাই ব্যবহার করবেন। মালিক বলেছেন Blender আর FFmpeg বসানো আছে। **মালিককে বলবেন:** নতুন VS Code extension, MCP server, account, কোনো শর্তে "Agree", টাকা, phone-এর setting।
4. **একবারে সব চাইবেন,** যে কাজ ধরেছেন শুধু তার জন্য। পরের কাজের জিনিস আগে নয়।
5. **অপেক্ষায় বসে থাকবেন না।** যেটুকু ওটা ছাড়া চলে, সেটুকু করতে থাকুন।
6. **শূন্য খরচ।** টাকা লাগে এমন কিছু প্রস্তাব করবেন না। "বিনামূল্যের trial" মানেও খরচ।

**মালিককে বলার এক ছাঁচ, সব সময় এটাই**

```text
একটা জিনিস লাগবে: <নাম>
কেন: <এক লাইন>
খরচ: <শূন্য / কত>
যা করবেন: ১. … ২. … ৩. …
না থাকলে: <কোন কাজ তবু চলবে, কোনটা আটকে থাকবে>
```

উদাহরণ:

```text
একটা জিনিস লাগবে: Blender 4.5 LTS
কেন: মানুষের মুখে ভাব বসানোর আকারগুলো এটা দিয়েই বের করতে হয়
খরচ: শূন্য
যা করবেন: ১. terminal-এ লিখুন: winget install --id BlenderFoundation.Blender.LTS.4.5 ২. শেষ হলে VS Code বন্ধ করে খুলুন ৩. আমাকে বলুন "হয়েছে"
না থাকলে: ভ্রু আর চোখের পাতার নড়া code দিয়ে চলবে, পুরো মুখের ভাব আটকে থাকবে
```

## মূল জিনিস, প্রায় সব কাজে

| জিনিস | কেন | খরচ, licence | কীভাবে বসে (Windows) | আছে কি না |
|---|---|---|---|---|
| [Node.js](https://nodejs.org) ২২ বা বেশি, ভালো হয় ২৪ বা ২৬ LTS | app চালানো ও বানানো | শূন্য, MIT | site থেকে LTS installer, বা `winget install --id OpenJS.NodeJS.LTS` | `node -v` |
| [Git](https://git-scm.com/downloads) | code আনা, জমা রাখা | শূন্য, GPL-2.0 | site থেকে, বা `winget install --id Git.Git` | `git --version` |
| [VS Code](https://code.visualstudio.com) | লেখার জায়গা, agent এখানেই | শূন্য, Microsoft-এর শর্ত | site থেকে | `code --version` |
| Chrome বা Edge | 3D দেখা, পরীক্ষা, স্থির ছবি | শূন্য | Windows-এ Edge আগেই থাকে | doctor বলবে |

`winget`-এর নাম মেলে কি না আগে দেখে নিন: `winget search <নাম>`।

## কাজ ধরে

### কাজ ১: সব চালু করা

ওপরের চারটাই যথেষ্ট। প্রথমে `npm ci`, তারপর `npm run check`। স্থির ছবি অনেক বাকি (৩,১২৯টা), তাই প্রথমবার অনেক সময় লাগতে পারে। আগে শুধু ভুল দেখতে চাইলে `npm run typecheck`, `npm test`।

Skill: [fix-checks](../.agents/skills/fix-checks/SKILL.md)

### কাজ ২: আসল পর্দায় প্রথম দেখা

একটা Android ফোন, PC-র সঙ্গে একই Wi-Fi-তে। Windows firewall অনুমতি চাইলে মালিক "Private network" বেছে নেবেন।

| ইচ্ছা হলে | কেন | খরচ, licence | কীভাবে |
|---|---|---|---|
| [scrcpy](https://github.com/Genymobile/scrcpy) | ফোনের পর্দা PC-তে দেখা, ছবি তোলা | শূন্য, Apache-2.0 | `winget install --id Genymobile.scrcpy`, ফোনে USB debugging |
| browser-এর MCP | agent নিজে পাতা খুলে ছবি দেখে | শূন্য | [নিচে](#mcp-server-ইচ্ছা-হলে) |

Skill: [test-on-phone](../.agents/skills/test-on-phone/SKILL.md)

### কাজ ৩: আসল শিশু ও কিশোরের শরীর

| জিনিস | কেন | খরচ, licence | কীভাবে | আছে কি না |
|---|---|---|---|---|
| MakeHuman-এর মূল আকার | `tools/people/build.mjs` এগুলো পড়ে শরীর বানায় | শূন্য, CC0 (শুধু data; program-এর code আলাদা licence-এ) | GitHub-এর `makehumancommunity/makehuman` থেকে। কোন ফাইল কোথায়: [3D প্রযুক্তি, ১](3d-technology.md#ধাপ) | `base.obj`, `default.mhskel`, `default_weights.mhw`, `t/*.target` এক ফোল্ডারে, **repo-র বাইরে** |
| Blender | চোখে মেলানো | শূন্য | [কাজ ৪](#কাজ-৪-মুখের-ভাব-তারপর-ঠোঁট) | না থাকলেও কাজ চলে |

Skill: [make-person](../.agents/skills/make-person/SKILL.md)

### কাজ ৪: মুখের ভাব, তারপর ঠোঁট

| জিনিস | কেন | খরচ, licence | কীভাবে | আছে কি না |
|---|---|---|---|---|
| [Blender](https://www.blender.org/download/lts/) ৪.৫ LTS (৪.২ বা বেশি) | মুখের আকার দেখা ও বের করা | শূন্য, GPL | `winget install --id BlenderFoundation.Blender.LTS.4.5` | doctor বলবে |
| [MPFB](https://extensions.blender.org/add-ons/mpfb/) | Blender-এর ভেতরে MakeHuman মানুষ | শূন্য, GPL-3.0 | Blender → Edit → Preferences → Get Extensions → "MPFB" | Blender-এর পাশের সারিতে MPFB লেখা |
| [Faceunits 01, Visemes 01, 02](https://static.makehumancommunity.org/assets/assetpacks.html) | ভ্রু, গাল, চোয়াল, ঠোঁটের আকার | শূন্য, CC0 | zip নামিয়ে MPFB-তে "Load pack from zip" | MPFB-র তালিকায় |
| Rhubarb Lip Sync | রেকর্ড করা কণ্ঠের সঙ্গে ঠোঁট | শূন্য, licence নামানোর দিন পড়ুন | শুধু রেকর্ড করা কণ্ঠ অনুমোদন পেলে | এখন লাগবে না |

যেসব pack-এ CC-BY (Hair, Dress, Shirts, Pants, Shoes-এর ০২ ও ০৩), সেগুলো নিলে নাম দিতে হয়। CC0-টা থাকলে সেটাই নিন।

### কাজ ৫: মানবদেহ

নতুন program লাগে না। উৎস পড়তে internet। আরও ভালো anatomy মডেল ও তার licence: [মানবদেহ, ১৪](body-guide.md#১৪-আরও-ভালো-মডেল-বিনা-খরচে)।

Skill: [body](../.agents/skills/body/SKILL.md)

### কাজ ৬: প্রতি গল্প একবার করে পালিশ

নতুন program লাগে না। আগে-পরে ছবির জন্য `npm run stills -- <লাইনের id>`।

Skill: [polish-scene](../.agents/skills/polish-scene/SKILL.md), নতুন জায়গা লাগলে [make-place](../.agents/skills/make-place/SKILL.md)

### কাজ ৭: ত্বক, হাত, কাপড়, চুল, আলো

| জিনিস | কেন | খরচ, licence | কীভাবে |
|---|---|---|---|
| [Poly Haven](https://polyhaven.com), [ambientCG](https://ambientcg.com) | মাটি, দেয়াল, কাপড়, আকাশের আলো | শূন্য, CC0 | site থেকে নামিয়ে ৫১২ বা ১০২৪ px-এ ছোট করে `public/`-এ, নাম [assets](assets-and-licences.md)-এ |
| MakeHuman Skins 01 থেকে 03, Hair 01 | ত্বক ও চুল | শূন্য, CC0 | কাজ ৪-এর মতো |
| [Quaternius Universal Animation Library](https://quaternius.com) | হাঁটা, বসা | শূন্য, CC0 (বিনামূল্যের অংশ) | site থেকে |
| Blender | চুলের গোছা, কাপড় চোখে মেলানো | শূন্য | কাজ ৪-এর মতো |
| [Freesound](https://freesound.org) | আসল শব্দ, যদি লাগে | শূন্য, **শুধু CC0 বাছবেন** | account লাগে, তাই মালিককে বলুন |

### কাজ ৮: সস্তা ফোনে গতি

| জিনিস | কেন | খরচ, licence | কীভাবে | আছে কি না |
|---|---|---|---|---|
| [Android Studio](https://developer.android.com/studio) | APK বানানো, ফোনে বসানো | শূন্য, Google-এর শর্ত **মালিক মানবেন** | `winget install --id Google.AndroidStudio`, খুলে SDK Platform 36 আর Build Tools 36 | doctor বলবে |
| JDK ১৭ বা বেশি | Gradle চালায় | Android Studio-র সঙ্গেই আসে (`jbr`) | আলাদা বসাতে হয় না | doctor বলবে |
| USB তার, ৩ GB বা কম memory-র ফোন | আসল গতি মাপা | হাতে যা আছে | ফোনে USB debugging | `adb devices` |

মাপা হয় PC-র Chrome-এর `chrome://inspect` দিয়ে। Skill: [test-on-phone](../.agents/skills/test-on-phone/SKILL.md)

### কাজ ৯: সবার জন্য সহজ

ফোনের নিজের TalkBack, বড় অক্ষর, আর পাঁচজন চেনা বড় মানুষ (দুজন কম পড়তে পারেন, একজন ষাটের ওপরে, একজন গ্রামের)। PC-তে পর্দা পড়ার জন্য চাইলে [NVDA](https://www.nvaccess.org/download/) (শূন্য খরচ, GPL)।

### কাজ ৯খ: মানুষের মতো কণ্ঠ বানানো

| জিনিস | কেন | খরচ | কীভাবে | আছে কি না |
|---|---|---|---|---|
| [Python](https://www.python.org/downloads/) ৩.১০ বা বেশি | কণ্ঠ বানানোর script চলে | শূন্য | site থেকে, "Add to PATH" টিক দিয়ে | `python --version` |
| `tools/voice/requirements.txt`-এর সাতটা package | কণ্ঠ, পরিষ্কার করা, ছেলেশিশুর গলা (`praat-parselmouth`) | শূন্য | `.venv-voice` বানিয়ে তার ভেতরে `pip install -r tools/voice/requirements.txt` | `python -c "import onnxruntime, parselmouth"` |
| Libra-TTS model, প্রায় ১.৭ GB | কণ্ঠ এটাই | শূন্য, account লাগে না | `python tools/voice/make.py get` | `voice-build/model` folder |

Graphics card লাগে না। ৮ GB memory। ধাপ, নিয়ম আর কেন এখনো অ্যাপে বসানো যাবে না: [voice-making](voice-making.md)।

### কাজ ১০: যা এখনো বাদ আছে

শুধু internet আর উৎস খুলে পড়া। Skill: [make-story](../.agents/skills/make-story/SKILL.md), নতুন জায়গায় [make-place](../.agents/skills/make-place/SKILL.md), নতুন মানুষে [make-person](../.agents/skills/make-person/SKILL.md)

### কাজ ১১: বিশেষজ্ঞের হাতে দেওয়ার প্রস্তুতি

| জিনিস | কেন | খরচ | কীভাবে | আছে কি না |
|---|---|---|---|---|
| [Python](https://www.python.org/downloads/) ৩.১০ বা বেশি | পর্যালোচনার Word ফাইল | শূন্য | site থেকে, "Add to PATH" টিক দিয়ে | `python --version` |
| `python-docx`, `pillow` | ঐ ফাইল লেখে | শূন্য | `python -m pip install python-docx pillow` | `python -c "import docx, PIL"` |

## VS Code extension

সব ইচ্ছাধীন, সব বিনা খরচের। VS Code নিজেই `.vscode/extensions.json` দেখে প্রস্তাব করবে।

| Extension | কেন |
|---|---|
| Prettier (`esbenp.prettier-vscode`) | save করলেই এক নিয়মে সাজানো। "Format on save" চালু করুন [কাজ ১গ](pc-agent-work-list.md#১গ-পুরো-project-এক-নিয়মে-সাজানো) শেষ হওয়ার পর |
| EditorConfig (`editorconfig.editorconfig`) | সব editor-এ একই ফাঁক |
| Vitest (`vitest.explorer`) | test এক চাপে |

## MCP server, ইচ্ছা হলে

**কোনোটা ছাড়াই সব কাজ চলে।** আছে শুধু সুবিধার জন্য, তাই repo-তে নিজে থেকে চালু হওয়ার কিছু রাখা হয়নি। মালিকের হ্যাঁ ছাড়া বসাবেন না।

**১. Playwright MCP** ([পাতা](https://playwright.dev/mcp)): agent নিজে browser খুলে পাতা দেখে, চাপ দেয়, ছবি তোলে। কাজ ২, ৬, ৯-এ সবচেয়ে কাজে লাগে। শূন্য খরচ, Node ১৮ বা বেশি।

VS Code-এ `.vscode/mcp.json` নামে ফাইল করে:

```json
{ "servers": { "playwright": { "type": "stdio", "command": "npx", "args": ["-y", "@playwright/mcp@latest", "--isolated", "--browser", "msedge"] } } }
```

Claude Code, Cursor বা অন্য agent-এ একই `command` আর `args`, তবে ফাইলের নাম আর বাইরের শব্দ (`mcpServers`) তাদের নিজেদের পাতা অনুযায়ী।

**২. Chrome DevTools MCP** ([পাতা](https://github.com/ChromeDevTools/chrome-devtools-mcp)): গতি মাপে, console-এর ভুল পড়ে। কাজ ৮-এ। `npx -y chrome-devtools-mcp@latest --no-usage-statistics`। খোলা browser-এর সব কিছু agent দেখতে পায়, তাই তখন ব্যাংক বা mail খোলা রাখবেন না।

**৩. Blender-এর MCP:** agent Blender-এ নিজে code চালায়, কোনো বাধা ছাড়া। **সাধারণত লাগবে না,** আমাদের `tools/people`-এর script-ই যথেষ্ট। মালিক তবু চাইলে আগে Blender-এর ফাইল আলাদা রেখে, আর Blender Lab-এর [নিজের সতর্কতা](https://www.blender.org/lab/) পড়ে।

## Skill

Repo-র ভেতরেই আছে, কিছু বসাতে হয় না: `.agents/skills/`। Claude Code একই ফাইল পড়ে `.claude/skills/` থেকে। Copilot, Codex, Gemini CLI নিজে খুঁজে পায়। যে agent পায় না, সে [AGENTS.md](../AGENTS.md#skills)-এর তালিকা থেকে ফাইলটা খুলে পড়বে। বাইরের কারও বানানো skill বা plugin বসানোর আগে মালিককে বলুন।
