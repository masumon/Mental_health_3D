import type { EvidenceSource } from './sources';

/** Who stands behind a source, in words a reader here knows. The first that fits is said; the name in its own letters stays on `#/sources`. */
const KNOWN: [RegExp, string][] = [
  [/^Sahih al-Bukhari/, 'সহিহ বুখারি'],
  [/NIMH, Bangladesh/, 'জাতীয় মানসিক স্বাস্থ্য ইনস্টিটিউট, ঢাকা'],
  [/Bangladesh Bureau of Statistics/, 'বাংলাদেশ পরিসংখ্যান ব্যুরো ও জাতিসংঘের জনসংখ্যা তহবিল'],
  [/Government of Bangladesh/, 'বাংলাদেশ সরকার'],
  [/^The Daily Star/, 'দ্য ডেইলি স্টার পত্রিকা'],
  [/Prothom Alo/, 'প্রথম আলো পত্রিকা'],
  [/bdnews24/, 'বিডিনিউজ টোয়েন্টিফোর'],
  [/^UNB$/, 'ইউএনবি, সংবাদ সংস্থা'],
  [/Business Standard/, 'দ্য বিজনেস স্ট্যান্ডার্ড পত্রিকা'],
  [/Dhaka Tribune/, 'আঁচল ফাউন্ডেশন, ঢাকা ট্রিবিউন পত্রিকায়'],
  [/^WHO\b|^World Health Organization/, 'বিশ্ব স্বাস্থ্য সংস্থা'],
  [/WHO-hosted/, 'শিশুদের শারীরিক শাস্তি বন্ধের আন্তর্জাতিক উদ্যোগ'],
  [/^UNICEF/, 'ইউনিসেফ'],
  [/^UN Women/, 'জাতিসংঘের নারী সংস্থা'],
  [/^United Nations/, 'জাতিসংঘ'],
  [/^NICE\b|\(NICE\)/, 'যুক্তরাজ্যের চিকিৎসা নির্দেশিকা সংস্থা'],
  [/\bNHS\b/, 'যুক্তরাজ্যের সরকারি স্বাস্থ্যসেবা'],
  [/^GOV\.UK/, 'যুক্তরাজ্য সরকার'],
  [/^Scottish Government/, 'স্কটল্যান্ড সরকার'],
  [/^Public Health Wales/, 'ওয়েলসের জনস্বাস্থ্য সংস্থা'],
  [/^nidirect/, 'উত্তর আয়ারল্যান্ড সরকার'],
  [/^HSE\b/, 'আয়ারল্যান্ডের সরকারি স্বাস্থ্যসেবা'],
  [/^HPRA/, 'আয়ারল্যান্ডের ওষুধ নিয়ন্ত্রণ সংস্থা'],
  [/^Health and Safety Executive/, 'যুক্তরাজ্যের কর্মস্থল নিরাপত্তা সংস্থা'],
  [/National Crime Agency/, 'যুক্তরাজ্যের জাতীয় অপরাধ দমন সংস্থা'],
  [/Royal College of Psychiatrists/, 'যুক্তরাজ্যের মনোরোগ বিশেষজ্ঞদের কলেজ'],
  [/British Association for Counselling/, 'যুক্তরাজ্যের কাউন্সেলরদের সমিতি'],
  [/^Mind( \(UK\))?$/, 'মাইন্ড, যুক্তরাজ্যের মানসিক স্বাস্থ্যের সংস্থা'],
  [/^Alzheimer's Society/, 'যুক্তরাজ্যের আলঝেইমার্স সোসাইটি'],
  [/^Cruse/, 'ক্রুজ, যুক্তরাজ্যে শোকের সময় পাশে থাকার সংস্থা'],
  [/^(YoungMinds)/, 'ইয়াং মাইন্ডস, যুক্তরাজ্যে কিশোরদের মানসিক স্বাস্থ্যের সংস্থা'],
  [/^Childline|^NSPCC/, 'যুক্তরাজ্যের শিশু সুরক্ষা সংস্থা'],
  [/^Diabetes UK/, 'যুক্তরাজ্যের ডায়াবেটিস সংস্থা'],
  [/^British Heart Foundation/, 'ব্রিটিশ হার্ট ফাউন্ডেশন'],
  [/^Epilepsy (Society|Action)/, 'যুক্তরাজ্যের মৃগীরোগের সংস্থা'],
  [/^National Autistic Society|^Autistica/, 'যুক্তরাজ্যের অটিজম সংস্থা'],
  [/Refuge|^Women's Aid|^Men's Advice Line/, 'যুক্তরাজ্যে পারিবারিক নির্যাতনে সাহায্যের সংস্থা'],
  [/University of Oxford/, 'অক্সফোর্ড বিশ্ববিদ্যালয়'],
  [/^University of Cambridge/, 'কেমব্রিজ বিশ্ববিদ্যালয়'],
  [/^King's College London/, 'কিংস কলেজ লন্ডন'],
  [/^(U\.?S\.? )?(CDC|Centers for Disease Control)/, 'যুক্তরাষ্ট্রের রোগ নিয়ন্ত্রণ সংস্থা'],
  [/^(US )?National Institute of Mental Health|^NIMH/, 'যুক্তরাষ্ট্রের জাতীয় মানসিক স্বাস্থ্য ইনস্টিটিউট'],
  [/^NIDA/, 'যুক্তরাষ্ট্রের জাতীয় মাদক গবেষণা ইনস্টিটিউট'],
  [/^NIA$|^National Institute on Aging/, 'যুক্তরাষ্ট্রের জাতীয় বার্ধক্য ইনস্টিটিউট'],
  [/^(NINDS|NHLBI|NIDDK|NCCIH|US NCCIH|NIH|National Institutes of Health)\b/, 'যুক্তরাষ্ট্রের জাতীয় স্বাস্থ্য গবেষণা ইনস্টিটিউট'],
  [/^MedlinePlus/, 'যুক্তরাষ্ট্রের জাতীয় চিকিৎসা গ্রন্থাগার'],
  [/^US Food and Drug/, 'যুক্তরাষ্ট্রের খাদ্য ও ওষুধ সংস্থা'],
  [/Office on Women's Health/, 'যুক্তরাষ্ট্রের নারীস্বাস্থ্য দপ্তর'],
  [/^US Department of Veterans/, 'যুক্তরাষ্ট্রের সাবেক সেনাদের স্বাস্থ্যসেবা'],
  [/^US Surgeon General|^StopBullying/, 'যুক্তরাষ্ট্রের স্বাস্থ্য বিভাগ'],
  [/^NASA/, 'নাসা, যুক্তরাষ্ট্র'],
  [/^American Psychological Association/, 'যুক্তরাষ্ট্রের মনোবিজ্ঞানীদের সমিতি'],
  [/^American Psychiatric Association/, 'যুক্তরাষ্ট্রের মনোরোগ বিশেষজ্ঞদের সমিতি'],
  [/^American Academy of Pediatrics/, 'যুক্তরাষ্ট্রের শিশু বিশেষজ্ঞদের সমিতি'],
  [/^American Academy of Child/, 'যুক্তরাষ্ট্রের শিশু মনোরোগ বিশেষজ্ঞদের সমিতি'],
  [/^American Academy of Sleep/, 'যুক্তরাষ্ট্রের ঘুম বিশেষজ্ঞদের সমিতি'],
  [/^American Academy of Ophthalmology/, 'যুক্তরাষ্ট্রের চোখের ডাক্তারদের সমিতি'],
  [/^Cleveland Clinic/, 'ক্লিভল্যান্ড ক্লিনিক, যুক্তরাষ্ট্র'],
  [/^Mayo Clinic/, 'মেয়ো ক্লিনিক, যুক্তরাষ্ট্র'],
  [/^Harvard Health/, 'হার্ভার্ড মেডিকেল স্কুল, যুক্তরাষ্ট্র'],
  [/^Child Mind Institute/, 'চাইল্ড মাইন্ড ইনস্টিটিউট, যুক্তরাষ্ট্র'],
  [/^OpenStax/, 'ওপেনস্ট্যাক্স, রাইস বিশ্ববিদ্যালয়ের পাঠ্যবই'],
  [/^MSD Manual/, 'এমএসডি ম্যানুয়াল, চিকিৎসার বই'],
  [/^StatPearls/, 'স্ট্যাটপার্লস, চিকিৎসার বই'],
  [/^Cochrane/, 'কক্রেন, গবেষণা যাচাইয়ের সংস্থা'],
  [/^Human Rights Watch/, 'হিউম্যান রাইটস ওয়াচ'],
  [/^Raising Children Network|^Kids Helpline|^Gambling Help Online|^headspace|^eSafety/, 'অস্ট্রেলিয়ার সহায়তা সেবা'],
  [/^healthdirect|^Better Health Channel|^Queensland Government|^Centre for Clinical Interventions/i, 'অস্ট্রেলিয়ার সরকারি স্বাস্থ্যসেবা'],
  [/^FRANK/, 'যুক্তরাজ্যের মাদক বিষয়ক পরামর্শসেবা'],
  [/^Rethink|^MindWell/, 'যুক্তরাজ্যের মানসিক স্বাস্থ্যের সংস্থা'],
  [/^Marie Curie|^Sue Ryder/, 'যুক্তরাজ্যে জীবনের শেষ সময়ে পাশে থাকার সংস্থা'],
  [/^Brook/, 'যুক্তরাজ্যে তরুণদের স্বাস্থ্যসেবার সংস্থা'],
  [/^Relate/, 'যুক্তরাজ্যে সম্পর্ক নিয়ে পরামর্শের সংস্থা'],
  [/^(Utah State|Ohio State|Oregon State) University|^University of Michigan/, 'যুক্তরাষ্ট্রের বিশ্ববিদ্যালয়'],
  [/^Take It Down|^StopNCII/, 'ইন্টারনেট থেকে ছবি সরানোর সেবা'],
  [/^The Tech Interactive|^Understood/, 'যুক্তরাষ্ট্রের শেখার ওয়েবসাইট'],
  [/^RANZCP/, 'অস্ট্রেলিয়া ও নিউজিল্যান্ডের মনোরোগ বিশেষজ্ঞদের কলেজ'],
];
const PAPER = /study|review|analysis|গবেষণা|experiment|trial|peer/;
const digits = (text: string) => text.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]!);

/** Letters of this language only: a mixed name is looked up or said by its kind. */
const ours = (text: string) => /[ঀ-৿]/.test(text) && !/[A-Za-z]/.test(text);

export function orgOf({ org: name, kind }: Pick<EvidenceSource, 'org' | 'kind'>): string {
  const org = name.replace(' (bdlaws)', '').replace(', National Newborn Health Program', '');
  if (ours(org)) return org;
  const known = KNOWN.find(([of]) => of.test(org));
  if (known && !(PAPER.test(kind) && /\d{4}|et al/.test(org))) return known[1];
  if (PAPER.test(kind) || /^PLOS/.test(org)) return 'গবেষণাপত্র';
  if (kind === 'commentary') return 'গবেষকদের লেখা';
  if (kind === 'textbook' || kind === 'reference' || kind === 'clinical reference') return 'তথ্যের বই বা পাতা';
  return kind === 'charity' ? 'সেবামূলক সংস্থা' : 'বিদেশি প্রতিষ্ঠানের প্রকাশনা';
}
/** The year as it is said here; nothing when the page itself has none. */
export const yearOf = ({ year }: Pick<EvidenceSource, 'year'>) =>
  digits(
    year.replace(
      /, (updated|reviewed|data) (\d+)/,
      (_, w: string, y: string) => `, ${{ updated: 'হালনাগাদ', reviewed: 'আবার দেখা', data: 'তথ্য' }[w]} ${y}`,
    ),
  );
