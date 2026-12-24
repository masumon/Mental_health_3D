import { describe, expect, it } from 'vitest';
import raw from '../../../src/content/lessons/storm-inside.json';
import { lessonSchema } from '../../../src/lesson/schema';

const story = lessonSchema.parse(raw);

type Pick = { text: string; reply: string; fits?: boolean };
type Ask = { interaction?: { options?: Pick[]; spots?: { name: string; reply: string }[] } };
const lines = story.scenes.flatMap((s) => s.segments),
  said = lines.map((g) => g.text).join(' ');
const asks = story.scenes.map((s) => (s as Ask).interaction),
  answers = asks.flatMap((a) => a?.options ?? []),
  spots = asks.flatMap((a) => a?.spots ?? []);
const shown = JSON.stringify([
  story.title,
  story.subtitle,
  story.audience,
  story.contentNote,
  story.scenes,
  story.keyTerms,
  story.checks,
  story.summary,
]);

describe('the storm in Sabbir', () => {
  it('names no disorder and tells nobody that they have one', () => {
    for (const w of ['বর্ডারলাইন', 'ব্যক্তিত্ব', 'পার্সোনালিটি', 'বাইপোলার', 'আপনার রোগ']) expect(shown).not.toContain(w);
    expect(story.disclaimer).toContain('মানেই কোনো রোগ, তা নয়');
  });
  it('gives no hint of someone hurting themselves', () => {
    for (const w of ['কাটা', 'ব্লেড', 'হাতা', 'ক্ষত', 'নিজেকে আঘাত', 'নদী', 'পুকুর']) expect(shown).not.toContain(w);
  });
  it('lets the viewer hold the hand, not the feeling: name it, step away, do not send now', () => {
    expect(said).toContain('ঝড়কে হুকুম দেওয়া যায় না। হাতকে দেওয়া যায়।');
    expect(spots.map((s) => s.name)).toEqual(['নাম দিন: "আমি ভয় পেয়েছি"', 'সরে গিয়ে পানি খান', 'এখন পাঠাব না']);
  });
  it('takes the pain as real and still does not excuse the shouting', () => {
    expect(lines.find((g) => g.text.includes('দুটোই সত্যি'))).toMatchObject({ who: 'near' });
    expect(said).toContain('সব সহ্য করা নয়');
    expect(answers.find((o) => o.text === 'নাটক বন্ধ কর।')).toMatchObject({ fits: false });
    expect(answers.find((o) => o.text.includes('কোনোদিন আসব না'))).toMatchObject({ fits: false });
  });
  it('looks at the body first, and speaks of no medicine', () => {
    expect(lines.find((g) => g.text.includes('থাইরয়েড'))!.evidence).toEqual(['nhs-thyroid-over']);
    for (const w of ['ওষুধ', 'ট্যাবলেট', 'সেরে যাবে', 'আর হবে না']) expect(said).not.toContain(w);
  });
  it('says at the end that it will come again', () => {
    expect(lines.at(-1)!.text).toContain('মেঘ আবার আসবে');
  });
  it('sends danger to hospital, and opens the way for someone who does not want to live', () => {
    expect(lines.find((g) => g.text.includes('৯৯৯'))!.cue).toMatchObject({ overlay: 'emergency' });
    expect(lines.find((g) => g.text.includes('বাঁচতে ইচ্ছে'))).toMatchObject({
      text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
      cue: { overlay: 'alone' },
      evidence: ['nhs-suicidal-thoughts'],
    });
  });
});
