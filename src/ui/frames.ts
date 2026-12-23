import type { Inside, InsideData, InsideStep } from '../content/inside';

/** One screen of the row: a picture of the body and very few words. */
export interface Frame {
  key: string; kind: InsideStep['kind'] | 'doctor' | 'say' | 'family';
  label: string; moment: string; evidence: string[];
  lines: { tag?: string; text: string }[];
}

/**
 * The steps, then a doctor's part, then the sentence for oneself, then the family's part.
 * The doctor comes before the calming sentence on purpose: the sentence is for a body that has been looked at.
 */
export function framesOf(x: Inside, data: InsideData): Frame[] {
  const frames: Frame[] = x.steps.map((s, i) => ({ key: `${i + 1}`, kind: s.kind, label: data.kinds[s.kind], moment: s.moment, evidence: s.evidence, lines: [{ text: s.text }] }));
  if (x.doctor) frames.push({ key: 'doctor', kind: 'doctor', label: 'কখন ডাক্তার', moment: 'second-look', evidence: x.doctor.evidence, lines: [{ text: x.doctor.first }] });
  if (x.say) frames.push({ key: 'say', kind: 'say', label: 'নিজেকে বলুন', moment: 'settled', evidence: [], lines: [...(x.doctor ? [{ text: data.lead }] : []), { text: `“${x.say}”` }] });
  if (x.family) frames.push({ key: 'family', kind: 'family', label: 'বাড়ির মানুষের জন্য', moment: 'leaning-close', evidence: x.family.evidence, lines: [{ tag: 'যা দেখেন', text: x.family.sees }, { tag: 'যা বলে ফেলেন', text: `“${x.family.says}”` }, { tag: 'যা বলতে পারেন', text: `“${x.family.better}”` }] });
  return frames;
}
export const find = (data: InsideData, id: string) => data.signs.find((s) => s.id === id) ?? data.journeys.find((j) => j.id === id);
