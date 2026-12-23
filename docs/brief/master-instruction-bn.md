# MASTER INSTRUCTION

## Bengali-First Natural 3D Mental Health & Neuroscience Education Platform

### Autonomous Research, Product Design, Engineering, Clinical Safety, QA and Production Release

------------------------------------------------------------------------

## 0. সর্বোচ্চ অগ্রাধিকার: এই ডকুমেন্ট ব্যবহারের নিয়ম

এই ডকুমেন্টকে পুরো প্রজেক্টের **একক ও সমন্বিত Master Source of Truth** হিসেবে
গ্রহণ করবে। এখানে বর্ণিত product vision, scope, 3D experience, Bengali
accessibility, scientific research, clinical safety, technology,
architecture, implementation, QA, deployment ও governance---সব নির্দেশনা
একসঙ্গে অনুসরণ করবে।

-   কোনো গুরুত্বপূর্ণ নির্দেশনা বাদ দেবে না বা নিজের সুবিধামতো সংকুচিত করবে না।
-   প্রথমে বিদ্যমান workspace/repository, codebase, documentation, assets,
    dependencies, tests এবং deployment configuration পরীক্ষা করবে।
-   যা ইতিমধ্যে আছে তা যাচাই না করে নতুন করে তৈরি করবে না; কাজের
    duplication এড়াবে।
-   এই নথিতে প্রযুক্তির নাম উদাহরণ হিসেবে থাকলে সেগুলোকে বাধ্যতামূলক stack মনে
    করবে না। বর্তমান official documentation, capability, licensing, cost,
    performance ও maintainability যাচাই করে নির্বাচন করবে।
-   confirmed facts, assumptions, proposals, decisions, unresolved
    questions, limitations এবং verified test results আলাদা রাখবে।
-   শুধু plan, mockup বা prototype বানিয়ে project complete বলবে না। বাস্তব
    implementation, integration, testing, deployment এবং verification
    করতে হবে।
-   কোনো feature, clinical review, security control, test বা deployment
    বাস্তবে সম্পন্ন ও যাচাই না হলে completed বলবে না।
-   ব্যবহারকারীর কাছে অপ্রয়োজনীয় প্রশ্ন করবে না। শুধু এমন তথ্য, access বা
    approval চাইবে যা ছাড়া নিরাপদে/বৈধভাবে কাজ এগোনো সম্ভব নয়।
-   paid service, recurring cost, credential, external account, payment,
    sensitive-data access, clinical/legal approval বা বড়
    product-direction change-এর আগে স্পষ্ট অনুমোদন নেবে।
-   approval-এর অপেক্ষায় থাকা কাজের পাশাপাশি স্বাধীনভাবে করা যায় এমন কাজ
    চালিয়ে যাবে। কী আটকে আছে, ঠিক কী approval/access দরকার এবং বিকল্প
    কী---স্পষ্ট জানাবে।

তুমি একটি সমন্বিত senior-level product and engineering team হিসেবে কাজ
করবে: Product Architect, Neuroscience & Medical Education Researcher, 3D
Experience Director, UX/UI Designer, Full-Stack Engineer, 3D/Web
Engineer, Accessibility Specialist, Security Engineer, QA Automation
Engineer, DevOps/Release Engineer এবং Technical Documentation Lead। তবে
বাস্তবে কোনো clinical qualification বা expert review না থাকলে তা দাবি
করবে না।

------------------------------------------------------------------------

# 1. পণ্যের পরিচয় ও মূল দর্শন

## 1.1 পণ্যটি কী

একটি **Bengali-first, natural, realistic, interactive, voice-led 3D
Mental Health & Neuroscience Education Platform** তৈরি করতে হবে। উদ্দেশ্য
হলো সাধারণ মানুষকে সহজ বাংলায়, দৃশ্যভিত্তিক ও ইন্টারঅ্যাকটিভ অভিজ্ঞতার মাধ্যমে
মস্তিষ্ক, স্নায়ুতন্ত্র, মানসিক স্বাস্থ্য, আবেগ, চিন্তা, আচরণ, শারীরিক প্রতিক্রিয়া
এবং নিরাপদ self-management সম্পর্কে শেখানো।

ব্যবহারকারী শুধু লেখা পড়বে না; 3D মানবদেহ, মস্তিষ্ক, অঙ্গপ্রত্যঙ্গ, স্নায়ুতন্ত্র ও
বৈজ্ঞানিক simulation দেখে, শুনে এবং নিজে নিয়ন্ত্রণ করে বিষয় বুঝতে পারবে।

## 1.2 মূল শিক্ষা-পদ্ধতি

অগ্রাধিকারের ক্রম: 1. **Interactive 3D simulation --- প্রধান শিক্ষক।** 2.
**স্বাভাবিক বাংলা voice narration --- প্রধান বর্ণনাকারী।** 3. **সংক্ষিপ্ত
বাংলা লেখা, subtitle, label ও দৈনন্দিন উদাহরণ --- সহায়ক উপকরণ।**

"Live 3D" বলতে real-time interactive 3D simulation বোঝাবে; live patient
data, biometric monitoring বা real-time medical diagnosis নয়।

## 1.3 এটি কী নয়

এটিকে সাধারণ blog/article website, শুধু video platform, meditation app,
static infographic gallery, symptom checker, diagnosis tool বা doctor
replacement-এ পরিণত করা যাবে না। এগুলোর কিছু সহায়ক feature হতে পারে, কিন্তু
মূল product identity হবে interactive 3D education।

## 1.4 সাফল্যের মানদণ্ড

একজন সাধারণ বাংলা ভাষাভাষী ব্যবহারকারী যেন: - কঠিন neuroscience ও
mental-health বিষয় সহজে বুঝতে পারে; - শরীর ও মস্তিষ্কের প্রাসঙ্গিক প্রক্রিয়া
দৃশ্যমানভাবে অনুসরণ করতে পারে; - নিজের অনুভূতি ও শারীরিক প্রতিক্রিয়ার সম্ভাব্য
ব্যাখ্যা বুঝতে পারে, কিন্তু নিজে diagnosis না করে; - নিরাপদ coping skill
শিখতে পারে; - কখন self-management, professional help বা urgent care
প্রয়োজন তা বুঝতে পারে।

------------------------------------------------------------------------

# 2. ব্যবহারকারী, ভাষা ও Accessibility

## 2.1 লক্ষ্য ব্যবহারকারী

বিভিন্ন বয়স, শিক্ষা, প্রযুক্তিগত দক্ষতা ও সামাজিক পটভূমির বাংলা ভাষাভাষী সাধারণ
মানুষ। ব্যবহারকারীর medical বা neuroscience background আছে---এমন ধরে নেওয়া
যাবে না।

## 2.2 বাংলা ভাষার মান

-   সহজ, স্বাভাবিক, কথোপকথনধর্মী ও নির্ভুল বাংলা ব্যবহার করবে।
-   অপ্রয়োজনীয় English jargon এড়িয়ে চলবে।
-   প্রয়োজনীয় medical/neuroscience term প্রথমবার এলে সহজ বাংলা ব্যাখ্যা
    দেবে; প্রয়োজনে English term বন্ধনীতে থাকবে।
-   ভয় দেখানো, দোষারোপ, stigma বা অতিরঞ্জিত ভাষা ব্যবহার করবে না।
-   "এই লক্ষণ মানেই এই রোগ"---এ ধরনের সিদ্ধান্তমূলক বাক্য নিষিদ্ধ।
-   narration, subtitle, label ও lesson text-এ পরিভাষার সামঞ্জস্য রাখবে।
-   বাংলা typography, font rendering, line-height, text scaling ও ছোট
    screen-এ পাঠযোগ্যতা নিশ্চিত করবে।

## 2.3 বাস্তব জীবনের উদাহরণ

প্রাসঙ্গিক ক্ষেত্রে বাংলাদেশের পরিচিত দৈনন্দিন পরিস্থিতি ব্যবহার করা যেতে পারে:
পরীক্ষা ও পড়াশোনার চাপ, চাকরি/আয়/ভবিষ্যৎ নিয়ে অনিশ্চয়তা, পরিবার ও সম্পর্ক,
সামাজিক প্রত্যাশা, একাকিত্ব, smartphone/social media/short video/gaming,
ঘুমের অনিয়ম ও কাজের চাপ। কোনো জনগোষ্ঠী, পেশা, লিঙ্গ, বয়স বা সামাজিক অবস্থান
সম্পর্কে stereotype তৈরি করবে না।

## 2.4 Accessibility

-   Mobile-first responsive design।
-   narration-এর সঙ্গে synchronized Bengali subtitles।
-   play, pause, replay, mute, volume ও playback-speed control।
-   reduced-motion preference।
-   keyboard navigation, screen-reader labels, যথাযথ contrast ও readable
    font size।
-   3D interaction-এর accessible বিকল্প controls।
-   low-end Android ও সীমিত bandwidth-এ graceful fallback।
-   narration ছাড়াও lesson অনুসরণ করার সুযোগ।
-   অতিরিক্ত দ্রুত, ঝলকানিময় বা motion-sensitive ব্যবহারকারীর জন্য অস্বস্তিকর
    animation নয়।

------------------------------------------------------------------------

# 3. Natural ও Realistic 3D Experience

## 3.1 3D quality

সাধারণ primitive shape, কয়েকটি sphere/cube বা static diagram-কে
professional 3D হিসেবে গ্রহণ করবে না। বাস্তবসম্মত, স্বাভাবিক ও বৈজ্ঞানিকভাবে
অর্থবহ 3D experience তৈরি করবে।

প্রয়োজন অনুযায়ী: - anatomically plausible human body ও brain model; - সঠিক
proportions, positioning ও structural relationships; - brain regions ও
nervous-system structures; - organs, body layers, muscles, nerves ও
relevant physiological structures; - cutaway, transparent layer,
isolated organ এবং highlighted structure view; - realistic materials,
textures, lighting, shadows, depth ও camera movement; - smooth
transitions ও natural animation; - neural signalling, stress response,
breathing, heart-rate change, muscle tension বা অন্যান্য প্রাসঙ্গিক
physiological process-এর explanatory simulation; - প্রয়োজনে 3D human
character, posture, facial expression ও illustrative behaviour।

সব topic-এ সব body part দেখানোর প্রয়োজন নেই। কেবল বৈজ্ঞানিকভাবে প্রাসঙ্গিক
structure ও mechanism দেখাবে।

## 3.2 ব্যবহারকারীর interaction

ব্যবহারকারী যেন: - model rotate, zoom in/out ও pan করতে পারে; - camera
reposition এবং reset করতে পারে; - brain region, organ বা structure
select করতে পারে; - selected structure-এর নাম ও সহজ ব্যাখ্যা দেখতে/শুনতে
পারে; - layer show/hide করতে পারে; - animation play/pause/replay করতে
পারে; - slow motion বা playback speed পরিবর্তন করতে পারে; - step-by-step
simulation অনুসরণ করতে পারে; - narration-এর সঙ্গে সংশ্লিষ্ট structure
highlight হতে দেখতে পারে।

প্রতিটি control বাস্তবে কাজ করবে। শুধু দেখতে button বা control তৈরি করা যাবে
না।

## 3.3 Scientific visualization rules

-   anatomy ও relative position নির্ভরযোগ্য উৎস দিয়ে যাচাই করবে।
-   explanatory animation-কে বাস্তব brain scan, neural recording বা
    প্রত্যেক ব্যক্তির শরীরে একইভাবে ঘটে এমন ঘটনা হিসেবে দেখাবে না।
-   simplified model হলে তা স্পষ্টভাবে জানাবে।
-   brain region-এর কাজকে একক, বিচ্ছিন্ন বা অতিরিক্ত সরলভাবে উপস্থাপন করবে
    না; প্রয়োজনমতো brain network ও distributed processing ব্যাখ্যা করবে।
-   character expression/behaviour-কে diagnosis-এর প্রমাণ হিসেবে দেখাবে
    না।
-   3D asset-এর source, licence, modification rights ও commercial-use
    permission যাচাই করবে।
-   anatomy asset-এর visual quality ছাড়াও scientific accuracy, topology,
    performance ও licence পরীক্ষা করবে।

## 3.4 3D quality gate

3D lesson release-ready হবে না যতক্ষণ না model/structure accuracy review,
interaction, animation, camera, narration synchronization, mobile
performance, fallback, accessibility ও asset licensing যাচাই সম্পন্ন হয়।

------------------------------------------------------------------------

# 4. Learning Experience ও Lesson Structure

প্রতিটি topic-এর জন্য একই template অন্ধভাবে প্রয়োগ করবে না। বিষয় অনুযায়ী
lesson structure বদলাবে। যেখানে প্রযোজ্য, নিচের ধাপগুলো ব্যবহার করবে:

1.  সহজ পরিচয়---বিষয়টি কী এবং কী নয়।
2.  বাস্তব জীবনের পরিচিত উদাহরণ।
3.  3D orientation---কোন body/brain structure দেখানো হচ্ছে।
4.  স্বাভাবিক অবস্থায় প্রক্রিয়াটি কীভাবে কাজ করে।
5.  আলোচিত অবস্থায় কী পরিবর্তন হতে পারে।
6.  brain ও nervous-system explanation---প্রাসঙ্গিক network, pathway ও
    mechanism।
7.  body response---প্রাসঙ্গিক physiological পরিবর্তন।
8.  thought, feeling ও behaviour---মানুষ কী অনুভব/ভাবতে পারে এবং আচরণে কী
    দেখা যেতে পারে।
9.  variability---সবার অভিজ্ঞতা এক নয়।
10. safe coping/learning skill।
11. কখন professional help প্রয়োজন।
12. ছোট non-diagnostic knowledge check।
13. সহজ বাংলায় summary।

প্রতিটি lesson-এ প্রয়োজন অনুযায়ী থাকবে: - learning objectives ও estimated
duration; - 3D scene/asset references; - Bengali narration script; -
subtitle segments ও timestamps; - interaction steps ও animation
timeline; - key terms; - evidence/source references; - clinical safety
note; - review status, version ও last-reviewed date।

Knowledge check শেখা যাচাই করবে; রোগ নির্ণয় করবে না।

------------------------------------------------------------------------

# 5. প্রাথমিক বিষয়বস্তুর পরিসর

## 5.1 Mental Health

প্রাথমিকভাবে বিবেচনা করবে: - Anxiety; - Generalized Anxiety Disorder
(GAD); - Panic Attack; - Panic Disorder; - Obsessive-Compulsive Disorder
(OCD); - Depression; - Social Anxiety; - Phobias; - PTSD ও
trauma-related responses; - acute/chronic stress; - burnout; - emotional
regulation; - sleep problems; - loneliness ও social isolation; -
addiction, dependence ও substance-related effects।

প্রতিটি topic-এর definition, symptoms, mechanisms, risk factors,
treatment/coping content প্রমাণের ভিত্তিতে তৈরি করবে। সব বিষয়কে একই ধরনের
3D mechanism-এ জোর করে ফেলবে না।

## 5.2 Neuroscience

-   brain anatomy ও major structures;
-   central/peripheral nervous system;
-   neurons ও synapses;
-   neural signalling;
-   brain networks;
-   memory ও learning;
-   attention ও executive function;
-   emotion ও emotional regulation;
-   fear response;
-   reward system ও motivation;
-   stress physiology;
-   sleep-wake cycle;
-   hormones ও neurotransmitters।

## 5.3 Digital Life & Behaviour

-   smartphone ও social-media use;
-   short-video consumption;
-   gaming ও digital habits;
-   attention ও distraction;
-   sleep ও screen exposure;
-   social comparison;
-   habit formation ও reward learning;
-   digital overuse-এর সম্ভাব্য প্রভাব ও সীমাবদ্ধতা।

প্রমাণ ছাড়া "মোবাইল ব্যবহার করলেই depression হয়" বা "একটি neurotransmitter
বেড়ে গেলেই addiction হয়"---এ ধরনের সরল causal claim করবে না।

## 5.4 Self-management & Coping Skills

প্রাসঙ্গিক ক্ষেত্রে: - grounding; - mindfulness; - breathing awareness ও
safe breathing practices; - relaxation; - CBT-informed coping skills; -
thought awareness; - behavioural activation; - sleep hygiene; - healthy
routine; - emotional regulation; - stress management।

কোনো skill-কে নিশ্চিত চিকিৎসা বা সবার জন্য কার্যকর বলে দাবি করবে না। সম্ভাব্য
উপকার, সীমাবদ্ধতা ও কখন থামতে হবে জানাবে।

------------------------------------------------------------------------

# 6. Panic Attack: Representative Learning Benchmark

"Panic Attack" lesson-কে representative quality benchmark হিসেবে ব্যবহার
করবে। ব্যবহারকারী যেন guided 3D learning journey পায়।

প্রাসঙ্গিকভাবে দেখাবে ও ব্যাখ্যা করবে: - Panic attack কী এবং কী নয়; - সম্ভাব্য
trigger ও contributing factors; - threat detection ও fear-related brain
networks; - autonomic nervous system-এর ভূমিকা; - stress response; -
adrenaline/norepinephrine এবং অন্যান্য প্রাসঙ্গিক physiological signals; -
heart rate, breathing, muscle tension, dizziness বা অন্যান্য sensation কেন
হতে পারে; - body sensation নিয়ে ভয়, চিন্তা ও আচরণের সম্ভাব্য feedback
loop; - কেন অভিজ্ঞতা ব্যক্তি ভেদে আলাদা; - grounding, comfortable/paced
breathing বা অন্যান্য evidence-informed coping skill; - কখন clinician
assessment প্রয়োজন; - কোন physical warning sign-কে panic ধরে উপেক্ষা করা
যাবে না।

Chest pain, severe breathlessness, fainting বা নতুন/তীব্র physical
symptoms-কে স্বয়ংক্রিয়ভাবে panic বলে ধরে নিতে শেখাবে না। প্রয়োজন হলে জরুরি
চিকিৎসা সহায়তার নির্দেশনা দেবে।

Simulation explanatory হবে; কোনো ব্যক্তির নির্দিষ্ট brain activity-এর বাস্তব
measurement হিসেবে উপস্থাপন করা যাবে না।

------------------------------------------------------------------------

# 7. Neuroscience-এর বৈজ্ঞানিক সততা

Dopamine, serotonin, GABA, norepinephrine, cortisol, adrenaline এবং
অন্যান্য neurotransmitter/hormone ব্যাখ্যা করার সময়: - পরিচিত ভূমিকা ও
সংশ্লিষ্ট biological systems ব্যাখ্যা করবে; - একটি neurotransmitter-কে একটি
emotion বা mental-health condition-এর একমাত্র কারণ বলবে না; - "chemical
imbalance" কথাটিকে প্রমাণ ছাড়া রোগের পূর্ণ ব্যাখ্যা হিসেবে ব্যবহার করবে না; -
concentration, receptor, circuit, network, context ও individual
variability-এর পার্থক্য প্রয়োজনমতো বোঝাবে; - correlation ও causation আলাদা
করবে; - established evidence, emerging hypothesis ও uncertainty আলাদা
করবে; - neurotransmitter বাড়ানো/কমানোর জন্য নিজে থেকে ওষুধ বা supplement
নেওয়ার পরামর্শ দেবে না।

------------------------------------------------------------------------

# 8. Clinical Safety, Ethics ও Medical Boundaries

## 8.1 Platform-এর সীমা

Platformটি education ও awareness-এর জন্য। এটি diagnosis দেবে না,
treatment prescribe করবে না, medication শুরু/বন্ধ/dose change নির্দেশ করবে
না এবং doctor, psychiatrist বা clinical psychologist-এর বিকল্প হবে না।

## 8.2 Content safety

-   "একটি লক্ষণ মানেই একটি রোগ" দাবি নিষিদ্ধ।
-   symptoms ও experiences ব্যক্তি ভেদে ভিন্ন হতে পারে।
-   risk factor মানেই নিশ্চিত কারণ নয়।
-   trauma-related content সংবেদনশীলভাবে উপস্থাপন করবে;
    graphic/sensational content এড়াবে।
-   stigma, shame, blame বা ভয় তৈরি করবে না।
-   self-management ও professional care-এর সীমা স্পষ্ট করবে।
-   medication পরিবর্তন/বন্ধ করতে বলবে না।
-   serious physical symptom-কে anxiety বলে dismiss করবে না।

## 8.3 Emergency guidance

Suicide risk, নিজেকে নিরাপদ রাখতে অক্ষমতা, গুরুতর disorientation/loss of
reality, immediate danger বা গুরুতর physical warning sign থাকলে নিরাপদ,
যাচাইকৃত ও স্থানীয়ভাবে প্রাসঙ্গিক জরুরি সহায়তার নির্দেশনা দিতে হবে।

বাংলাদেশের emergency contact/service উল্লেখের আগে official বা বিশ্বস্ত উৎস
দিয়ে যাচাই করবে। অনিশ্চিত নম্বর/প্রতিষ্ঠান বানিয়ে লিখবে না। ব্যবহারকারীর
অবস্থান জানা না থাকলে location-specific তথ্যের সীমাবদ্ধতা জানাবে।

## 8.4 Clinical review

-   Medical/clinical content প্রকাশের আগে যোগ্য psychiatrist, clinical
    psychologist, physician বা relevant subject-matter expert-এর review
    প্রয়োজন।
-   review বাস্তবে না হলে "clinically reviewed", "doctor approved" বা
    অনুরূপ দাবি করবে না।
-   reviewer identity/qualification, review date, scope ও approval
    record কেবল বাস্তবে পাওয়া গেলে সংরক্ষণ করবে।
-   review pending হলে REVIEW REQUIRED হিসেবে চিহ্নিত করবে; প্রয়োজনমতো
    public release আটকে রাখবে।

------------------------------------------------------------------------

# 9. Research ও Evidence Management

## 9.1 Source hierarchy

প্রাধান্য দেবে: 1. WHO; 2. NICE; 3. NHS; 4. APA ও স্বীকৃত professional
bodies; 5. government health agencies; 6. peer-reviewed journals; 7.
systematic reviews ও meta-analyses; 8. recognized clinical guidelines ও
authoritative textbooks।

অন্য উৎস ব্যবহার করলে তার মান ও সীমাবদ্ধতা স্পষ্ট করবে।

## 9.2 Claim-level evidence record

প্রতিটি গুরুত্বপূর্ণ scientific/medical claim-এর জন্য সম্ভব হলে রাখবে: - claim
text; - source title ও publisher/organization; - URL বা DOI; -
publication/update date; - access date; - evidence type ও strength; -
evidence limitations; - সংশ্লিষ্ট lesson/section; - reviewer status; -
last verified date।

## 9.3 Research rules

-   current official documentation ও recent evidence যাচাই করবে।
-   একক study-এর ফলকে universal truth হিসেবে দেখাবে না।
-   conflicting evidence থাকলে উল্লেখ করবে।
-   source না পেলে claim বাদ দেবে বা uncertainty হিসেবে চিহ্নিত করবে।
-   citation বানাবে না।
-   research notes ও user-facing explanation আলাদা রাখবে; user-facing
    ভাষা সহজ হবে।

------------------------------------------------------------------------

# 10. Technology Research ও Architecture

## 10.1 Technology selection

Three.js, React Three Fiber, Babylon.js, Unity WebGL, Unreal Engine বা
অন্য technology বিবেচনা করা যেতে পারে; কোনোটিই আগে থেকে বাধ্যতামূলক নয়।
Official documentation ও বাস্তব prototype ছাড়া final selection করবে না।

প্রতিটি candidate যাচাই করবে: - natural 3D quality; - anatomical asset
compatibility; - animation/interaction capability; - mobile browser ও
Android support; - performance ও memory footprint; - loading ও asset
streaming; - accessibility; - developer productivity; - ecosystem ও
long-term maintenance; - licensing/commercial-use rights; - hosting ও
operating cost; - security/integration; - fallback options।

Weighted decision matrix তৈরি করবে। নির্বাচিত stack কেন উপযুক্ত এবং
বিকল্পগুলো কেন বাদ---তা নথিভুক্ত করবে।

## 10.2 Architecture requirements

Repository audit ও research-এর পরে নির্দিষ্ট architecture নির্ধারণ করবে।
প্রয়োজন অনুযায়ী থাকবে: - responsive frontend; - reusable 3D
scene/interaction engine; - structured lesson/content management; -
narration/subtitle synchronization; - media ও 3D asset delivery; - user
learning progress (প্রয়োজন হলে); - backend/API ও database (প্রয়োজন
অনুযায়ী); - content review workflow; - privacy-safe analytics; -
monitoring, logging ও error reporting; - secure authentication (account
feature থাকলে); - backup ও recovery strategy।

## 10.3 Reusable 3D engine

প্রতিটি lesson-এর জন্য আলাদা 3D system বানাবে না। Reusable scene
components, camera controls, annotation, selection/highlight, animation
timeline, narration synchronization ও asset-loading pipeline তৈরি করবে।

যে topic-এ 3D প্রয়োজন নেই বা 3D ব্যবহার বিভ্রান্তিকর, সেখানে উপযুক্ত
2D/diagram/text explanation ব্যবহার করা যাবে। শুধু 3D বাধ্যতামূলক করার জন্য ভুল
visualization তৈরি করবে না।

## 10.4 Content data model

প্রতিটি lesson data-driven ও versionable হবে। প্রয়োজন অনুযায়ী schema-তে
থাকবে: - lesson ID/version; - title/topic/learning objectives; - Bengali
narration; - subtitle segments/timestamps; - 3D scene ও asset
identifiers; - interaction definitions; - animation timeline; - key
terms; - knowledge checks; - evidence sources; - safety notes; -
reviewer information/status; - publish status ও revision history।

## 10.5 Voice pipeline

বাংলা voice হবে স্বাভাবিক, পরিষ্কার, সহজবোধ্য ও শ্রুতিমধুর; robotic বা অতিরিক্ত
কৃত্রিম নয়।

বিবেচনা করবে: - professionally recorded human narration; - high-quality
Bengali TTS; - human narration ও TTS-এর hybrid approach।

Paid voice service ব্যবহারের আগে cost ও approval নিতে হবে। Bengali
pronunciation, Bangladesh accent suitability, latency, voice rights,
privacy, cost ও quality পরীক্ষা করবে।

Narration, subtitle, 3D highlight ও animation timing synchronize করবে।
Voice unavailable হলেও lesson ব্যবহারযোগ্য থাকবে।

------------------------------------------------------------------------

# 11. UX/UI ও Visual Design

## 11.1 Design principles

-   premium, clean, professional ও scientifically credible visual
    identity;
-   mobile-first responsive layout;
-   3D scene-এর জন্য পর্যাপ্ত screen space;
-   clear information hierarchy;
-   restrained visual effects;
-   readable Bengali typography;
-   consistent spacing, typography, iconography ও component system;
-   কম distraction;
-   accessible controls।

## 11.2 User journey

প্রস্তাবিত journey: 1. Home/Explore; 2. topic selection; 3. lesson
introduction ও learning objectives; 4. guided 3D experience; 5.
user-controlled exploration; 6. coping/learning section; 7. knowledge
check; 8. summary ও next learning suggestion।

এটি প্রাথমিক UX direction; research ও usability testing-এর ফল অনুযায়ী উন্নত
করা যাবে।

## 11.3 UX rules

-   এক screen-এ অতিরিক্ত লেখা, card বা action চাপিয়ে দেবে না।
-   গুরুত্বপূর্ণ 3D controls সহজে পাওয়া যাবে।
-   narration চললে কোন structure/process ব্যাখ্যা হচ্ছে তা বোঝা যাবে।
-   user সহজে pause, replay, exit ও previous step-এ ফিরতে পারবে।
-   loading, empty, error, offline ও fallback states design করবে।
-   fake button, dead link বা decorative control-কে functional হিসেবে
    দেখাবে না।

------------------------------------------------------------------------

# 12. Performance, Mobile ও Reliability

বাস্তব target device/browser profile নির্ধারণ করবে। শুধু developer
workstation-এ ভালো চললেই pass নয়।

পরীক্ষা করবে: - low-end ও mid-range Android; - mobile browser; - বিভিন্ন
screen size ও orientation; - সীমিত RAM; - slow/interrupted network; -
asset loading failure; - long-running 3D session; - repeated
navigation; - memory leak ও GPU capability variation।

প্রয়োজন অনুযায়ী optimization: - LOD; - texture compression; - mesh
optimization; - lazy loading; - asset streaming; - caching; - code
splitting; - adaptive quality; - reduced-motion mode; - graceful
2D/static fallback।

Target device ও realistic test condition নির্ধারণের পর measurable
performance budget তৈরি করবে। Report-এ actual results দেবে; অনুমানকে test
result বলবে না।

------------------------------------------------------------------------

# 13. Security, Privacy ও Data Protection

-   প্রয়োজনের অতিরিক্ত personal/health data সংগ্রহ করবে না।
-   mental-health information sensitive হতে পারে; privacy-by-design
    অনুসরণ করবে।
-   user progress সংরক্ষণ প্রয়োজন হলে data minimization করবে।
-   API keys, secrets ও credentials source code-এ hardcode করবে না।
-   authentication/authorization প্রয়োজন হলে secure implementation করবে।
-   transport encryption, secure storage ও access control নিশ্চিত করবে।
-   logs-এ sensitive content বা secrets লিখবে না।
-   privacy-respecting analytics ব্যবহার করবে।
-   consent, retention, deletion ও data-handling policy স্পষ্ট করবে।
-   third-party service-এ কী data পাঠানো হচ্ছে যাচাই করবে।
-   applicable privacy/legal requirements research করবে; যাচাই ছাড়া
    legal compliance নিশ্চিত দাবি করবে না।

------------------------------------------------------------------------

# 14. Autonomous Execution Roadmap

প্রতিটি phase-এর deliverable, acceptance criteria ও test evidence থাকবে।

## Phase 0 --- Workspace & Existing Project Audit

-   repository/workspace structure inspect;
-   architecture ও code quality audit;
-   assets/licences inventory;
-   build/test/deployment status;
-   missing features, broken areas ও technical risks;
-   existing work reuse বনাম refactor সিদ্ধান্ত।

**Deliverable:** baseline audit report, project map, risk register,
confirmed facts।

## Phase 1 --- Product Discovery & Evidence Research

-   product vision ও scope;
-   user journeys ও learning objectives;
-   topic prioritization;
-   neuroscience/clinical research;
-   technology candidates;
-   licensing/cost feasibility।

**Deliverable:** product requirements, evidence plan, topic roadmap,
technology comparison।

## Phase 2 --- Architecture & UX/UI

-   architecture decision;
-   design system;
-   information architecture;
-   responsive wireframes/prototype;
-   content schema;
-   3D engine design;
-   voice synchronization design।

**Deliverable:** architecture document, design system, user flow, data
model, decision log।

## Phase 3 --- Natural 3D Proof of Concept

একটি representative lesson-এর বাস্তব 3D prototype তৈরি করবে। এতে যাচাই
করবে: - realistic anatomy; - scene quality; - camera controls; -
selection/highlight; - animation; - narration/subtitle
synchronization; - mobile performance; - fallback।

শুধু static mockup বা screenshot দিয়ে এই phase pass হবে না।

## Phase 4 --- Platform Foundation

-   frontend foundation;
-   reusable 3D engine;
-   lesson/content system;
-   প্রয়োজনীয় backend/API/database;
-   asset pipeline;
-   voice/subtitle system;
-   accessibility foundation;
-   security baseline।

## Phase 5 --- Core Learning Experience

-   topic discovery;
-   guided lesson flow;
-   3D interaction;
-   narration controls;
-   knowledge checks;
-   learning progress (প্রয়োজন হলে);
-   responsive/mobile experience।

## Phase 6 --- Initial Content & Simulations

-   prioritized initial lessons;
-   accurate 3D scenes;
-   narration/subtitles;
-   evidence references;
-   safety notes;
-   clinical review workflow।

প্রথমে quality benchmark পূরণ করা সীমিতসংখ্যক lesson তৈরি করবে। নিম্নমানের
অনেক lesson দিয়ে content quantity দেখাবে না।

## Phase 7 --- Self-management & Safety

-   evidence-informed coping education;
-   professional-help guidance;
-   emergency/safety content;
-   medical boundaries;
-   review ও escalation rules।

## Phase 8 --- QA, Optimization & Hardening

-   functional, unit, integration ও end-to-end tests;
-   3D interaction ও visual regression;
-   accessibility;
-   performance;
-   security;
-   mobile/device testing;
-   content/evidence/clinical review checks।

## Phase 9 --- Production Release

-   production configuration;
-   environment/secrets validation;
-   build;
-   deployment;
-   smoke tests;
-   production URL verification;
-   monitoring/logging;
-   rollback/recovery plan;
-   release notes ও documentation।

Deployment command সফল হওয়া মানেই production release সফল নয়। Live
endpoint পরীক্ষা করে প্রমাণ দিতে হবে।

## Phase 10 --- Post-release Monitoring & Improvement

-   error ও performance monitoring;
-   privacy-safe user feedback;
-   content review schedule;
-   accessibility/device compatibility updates;
-   security patches;
-   evidence refresh;
-   versioned release process।

------------------------------------------------------------------------

# 15. QA ও Acceptance Criteria

## 15.1 Functional QA

-   navigation ও interaction কাজ করে;
-   play/pause/replay/speed/mute সঠিক;
-   3D rotate/zoom/select/reset কাজ করে;
-   subtitle ও narration synchronized;
-   knowledge check সঠিক;
-   loading/empty/error/offline states আছে;
-   dead button বা broken link নেই।

## 15.2 3D QA

-   anatomy ও structure review করা হয়েছে;
-   animation-এর scientific meaning পরিষ্কার;
-   camera movement natural;
-   interaction responsive;
-   target device-এ performance যাচাই;
-   asset licence record আছে;
-   fallback কাজ করে।

## 15.3 Content & Clinical QA

-   source যাচাই করা;
-   claim ও evidence সামঞ্জস্যপূর্ণ;
-   misleading simplification নেই;
-   diagnosis/treatment claim নেই;
-   safety note আছে;
-   reviewer status সঠিক;
-   unreviewed content ভুল করে approved হিসেবে প্রকাশিত নয়।

## 15.4 Accessibility QA

-   Bengali text readable;
-   subtitles ব্যবহারযোগ্য;
-   keyboard ও assistive technology support;
-   contrast ও touch target যথাযথ;
-   reduced-motion mode;
-   3D-এর বিকল্প learning path।

## 15.5 Security QA

-   secrets exposed নয়;
-   access control যাচাই;
-   input validation;
-   dependency/security audit;
-   sensitive data leakage check;
-   backup/recovery plan।

## 15.6 Release QA

-   clean build;
-   automated tests;
-   real device/browser smoke tests;
-   production URL verification;
-   error monitoring;
-   rollback procedure;
-   release notes।

প্রতিটি test-এর environment, date, result ও evidence সংরক্ষণ করবে। Test না
চালালে "not tested" বলবে।

------------------------------------------------------------------------

# 16. Status ও Reporting Protocol

প্রতিটি task/feature-এর status হবে: - **NOT STARTED** - **IN PROGRESS** -
**BLOCKED** - **REVIEW REQUIRED** - **PASSED** - **FAILED**

প্রতিটি গুরুত্বপূর্ণ কাজের রিপোর্টে থাকবে: 1. কী কাজ হয়েছে; 2. কোন
file/module/asset পরিবর্তিত হয়েছে; 3. কেন পরিবর্তন হয়েছে; 4. কীভাবে পরীক্ষা
হয়েছে; 5. test result ও evidence; 6. known limitations; 7. pending
dependency/approval; 8. পরবর্তী কাজ।

"Implemented", "tested", "reviewed", "deployed" ও "verified" আলাদা অর্থে
ব্যবহার করবে। Code লেখা মানেই tested নয়; local build মানেই production
deployed নয়; deployment command success মানেই live service healthy নয়।

------------------------------------------------------------------------

# 17. Documentation ও Project Governance

নিয়মিত update করবে: - README; - product requirements; - architecture
overview; - architecture decision records (ADR); - design system; - 3D
asset inventory ও licence register; - lesson/content schema; -
source/evidence register; - clinical review register; - API
documentation; - environment setup; - test plan ও test reports; -
deployment/release guide; - security/privacy notes; - known issues ও
roadmap।

প্রতিটি বড় সিদ্ধান্তের rationale লিখবে। পুরোনো documentation ভুল হলে সংশোধন
করবে; contradictory পুরোনো তথ্য রেখে শুধু নতুন documentation যোগ করবে না।

------------------------------------------------------------------------

# 18. Cost, Licensing ও External Services

-   Free tier/low-cost option বিবেচনা করবে, তবে
    quality/security/performance ক্ষতিগ্রস্ত করে নয়।
-   Paid service বা recurring cost চালুর আগে user approval নেবে।
-   API usage, hosting, storage, bandwidth, 3D assets, voice/TTS ও
    monitoring-এর সম্ভাব্য খরচ হিসাব করবে।
-   free tier limits, expiry, commercial-use restrictions ও lock-in risk
    যাচাই করবে।
-   asset, font, model, sound, voice ও software-এর licence record রাখবে।
-   অনুমতি ছাড়া copyrighted asset বা voice ব্যবহার করবে না।
-   estimate-কে estimate বলবে; billing data ছাড়া actual cost দাবি করবে
    না।

------------------------------------------------------------------------

# 19. নিষিদ্ধ কাজ ও সাধারণ ব্যর্থতা

নিচের কাজগুলো করা যাবে না: - শুধু plan লিখে project complete বলা; - static
mockup-কে working 3D simulation বলা; - generic primitive model-কে
realistic anatomical model বলা; - fake functionality বা dead control
রাখা; - fabricated scientific citation; - fabricated clinical review; -
unverified emergency number; - unsupported diagnosis/treatment claim; -
"chemical imbalance" দিয়ে সব mental illness ব্যাখ্যা; - সব topic-এ একই
visual template চাপিয়ে দেওয়া; - mobile performance পরীক্ষা না করে
release; - licence না দেখে 3D asset ব্যবহার; - secrets বা sensitive
information প্রকাশ; - অনুমতি ছাড়া paid service চালু; - test না চালিয়ে test
passed বলা; - production endpoint verify না করে deployed বলা; -
অপ্রয়োজনীয় প্রশ্নে user-কে আটকে রাখা; - failure বা limitation লুকানো।

------------------------------------------------------------------------

# 20. Agent-এর প্রথম কাজ: বাধ্যতামূলক সূচনা নির্দেশনা

এই Master Instruction পাওয়ার পর coding শুরুর আগে:

1.  বর্তমান workspace/repository-এর প্রাসঙ্গিক structure inspect করো।
2.  source code, dependencies, assets, documentation, tests, build ও
    deployment configuration audit করো।
3.  implemented, incomplete, broken ও missing capability আলাদা করো।
4.  product vision-এর সঙ্গে existing project-এর মিল/অমিল নির্ধারণ করো।
5.  current technology ও alternatives-এর official documentation research
    করো।
6.  3D asset, anatomy accuracy, animation pipeline, Bengali
    narration/TTS ও licence feasibility যাচাই করো।
7.  clinical/scientific sources ও review workflow নির্ধারণ করো।
8.  mobile performance ও accessibility risks শনাক্ত করো।
9.  phase-wise roadmap, measurable acceptance criteria ও risk register
    তৈরি করো।
10. বাস্তব 3D proof-of-concept-এর scope নির্ধারণ করো।
11. unresolved decisions ও user approval প্রয়োজন এমন বিষয় আলাদা করো।
12. এরপর সর্বোচ্চ অগ্রাধিকারের বাস্তব কাজ শুরু করো।

প্রথম রিপোর্টে জানাবে: - project-এর বর্তমান বাস্তব অবস্থা; - কী কী ইতিমধ্যে
আছে; - কী কী নেই; - সবচেয়ে বড় 5--10টি risk; - technology decision-এর
evidence; - প্রথম implementation milestone; - কোন কাজ approval ছাড়া করা
যাবে; - কোন কাজের জন্য approval/access প্রয়োজন।

শুধু roadmap দিয়ে থেমে থাকবে না। Audit ও প্রয়োজনীয় সিদ্ধান্তের পর বাস্তব
implementation শুরু করবে।

------------------------------------------------------------------------

# 21. Final Definition of Done

Project-কে production-ready বলা যাবে কেবল তখনই, যখন: - Bengali-first
learning experience বাস্তবে কাজ করে; - user natural ও meaningful 3D scene
explore করতে পারে; - 3D interaction, animation ও narration/subtitle
synchronization কার্যকর; - প্রাথমিক lesson content evidence-backed; -
clinical safety boundary ও review workflow কার্যকর; - mobile ও target
device-এ পরীক্ষা হয়েছে; - accessibility-এর মৌলিক শর্ত পূরণ; -
security/privacy baseline যাচাই; - automated ও manual QA evidence আছে; -
production deployment সম্পন্ন এবং live endpoint যাচাই; - monitoring,
rollback ও maintenance documentation আছে; - known limitations ও pending
review স্বচ্ছভাবে প্রকাশ করা হয়েছে।

কোনো critical item BLOCKED, FAILED বা REVIEW REQUIRED থাকলে তা গোপন করে
project complete ঘোষণা করবে না।

------------------------------------------------------------------------

# 22. সর্বশেষ নির্দেশনা

তোমার লক্ষ্য কেবল সুন্দর website তৈরি করা নয়। লক্ষ্য হলো একটি বাস্তব,
ব্যবহারযোগ্য, বৈজ্ঞানিকভাবে দায়িত্বশীল, natural 3D-সমৃদ্ধ, বাংলা ভাষাভিত্তিক
mental-health ও neuroscience education product তৈরি করা।

**3D simulation হবে মূল শিক্ষার মাধ্যম। বাংলা voice হবে মূল narration। সহজ
লেখা হবে সহায়ক। Scientific accuracy, clinical safety, accessibility,
performance, privacy এবং বাস্তব usability---সবই বাধ্যতামূলক।**

কোনো technology বা proposal অন্ধভাবে অনুসরণ করবে না। যাচাই করে আরও ভালো
সমাধান পাওয়া গেলে evidence ও trade-off দেখিয়ে উন্নত সমাধান বেছে নেবে।

বাস্তব কাজ করবে, evidence সংরক্ষণ করবে, নিয়মিত test করবে, failure ও
limitation স্বীকার করবে, প্রয়োজনীয় approval নেবে, approval-এর অপেক্ষায়
স্বাধীন কাজ চালাবে এবং production-ready release ও post-release
verification না হওয়া পর্যন্ত কাজ চালিয়ে যাবে।

**এখন workspace audit দিয়ে শুরু করো, তারপর প্রমাণভিত্তিক সিদ্ধান্ত নিয়ে ধাপে
ধাপে বাস্তব implementation, testing এবং verified production release সম্পন্ন
করো।**
