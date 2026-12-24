import { describe, expect, it } from 'vitest';
import raw from '../../../src/content/lessons/online-threat.json';
import { lessonSchema } from '../../../src/lesson/schema';

const story = lessonSchema.parse(raw);

type Pick = { text: string; reply: string; fits?: boolean };
type Ask = { interaction?: { options?: Pick[]; spots?: { name: string; reply: string }[] } };
const lines = story.scenes.flatMap((s) => s.segments),
  said = lines.map((g) => g.text).join(' ');
const asks = story.scenes.map((s) => (s as Ask).interaction),
  answers = asks.flatMap((a) => a?.options ?? []),
  spots = asks.flatMap((a) => a?.spots ?? []);

describe('Lina is threatened with a picture', () => {
  it('gives the first person told the words that it is not her fault', () => {
    expect(lines.find((g) => g.text === 'তোর দোষ না।')).toMatchObject({ who: 'near' });
    expect(answers.find((o) => o.text.includes('ছবি দিতে গেলে কেন'))).toMatchObject({ fits: false });
  });
  it('answers every demand: pay nothing, keep the proof, tell one person', () => {
    expect(spots.find((s) => s.name.includes('টাকা'))!.reply).toContain('দেবেন না');
    expect(spots.find((s) => s.name.includes('মুছে'))!.reply).toContain('আগে রাখুন');
    expect(spots.find((s) => s.name.includes('বললে শেষ'))!.reply).toContain('একজনকে বলুন');
  });
  it('is not remembered on the phone, and never says what the picture was', () => {
    expect(story.sensitive).toBe(true);
    for (const w of ['নগ্ন', 'অশ্লীল', 'কাপড়', 'যৌন']) expect(JSON.stringify(story.scenes)).not.toContain(w);
  });
  it('speaks of the law and the police only from their own pages', () => {
    for (const g of lines.filter((l) => l.text.includes('আইন') || l.text.includes('অপরাধ')))
      expect(g.evidence, g.text).toContain('cyber-act-2026-25');
    expect(lines.find((g) => g.text.includes('পুলিশের আলাদা'))!.evidence).toEqual(['police-pcsw']);
  });
  it('promises neither that it will stop nor that the picture is gone', () => {
    for (const w of ['ছড়াবে না', 'মুছে যাবে।', 'ভয় নেই']) expect(said).not.toContain(w);
  });
  it('sends danger to hospital, and opens the way for someone who does not want to live', () => {
    expect(lines.find((g) => g.text.includes('৯৯৯'))!.cue).toMatchObject({ overlay: 'emergency' });
    expect(lines.find((g) => g.text.includes('বাঁচতে ইচ্ছে'))).toMatchObject({
      text: 'আর বাঁচতে ইচ্ছে না করলে এখনই কাউকে বলুন। একা থাকবেন না।',
      cue: { overlay: 'alone' },
      evidence: ['nhs-suicidal-thoughts'],
    });
  });
  it('says only numbers that are in the help list, in the law, or in a study it names', () => {
    for (const n of said.match(/[০-৯]{3,}/g)!) expect(['৯৯৯', '১০৯৮', '০৯৬১২', '১১৯৯১১', '৪৯১', '২০২৬'], n).toContain(n);
  });
});
