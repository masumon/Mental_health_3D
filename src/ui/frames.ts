import type { Inside, InsideData, InsideStep, Problem, ProblemSign } from '../content/inside';
import type { Shot as Shot3 } from '../stage/places/types';
import type { PoseId } from '../stage/poses';

export type Spot = ProblemSign['spot'];

/** One screen of the row: a picture of the body and very few words. */
export interface Frame {
  key: string;
  kind: InsideStep['kind'] | 'doctor' | 'say' | 'family';
  label: string;
  moment: string;
  evidence: string[];
  lines: { tag?: string; text: string }[];
}

/**
 * The steps, then a doctor's part, then the sentence for oneself, then the family's part.
 * The doctor comes before the calming sentence on purpose: the sentence is for a body that has been looked at.
 */
export function framesOf(x: Inside, data: InsideData): Frame[] {
  const frames: Frame[] = x.steps.map((s, i) => ({
    key: `${i + 1}`,
    kind: s.kind,
    label: data.kinds[s.kind],
    moment: s.moment,
    evidence: s.evidence,
    lines: [{ text: s.text }],
  }));
  if (x.doctor)
    frames.push({
      key: 'doctor',
      kind: 'doctor',
      label: 'কখন ডাক্তার',
      moment: 'second-look',
      evidence: x.doctor.evidence,
      lines: [{ text: x.doctor.first }],
    });
  if (x.say)
    frames.push({
      key: 'say',
      kind: 'say',
      label: 'নিজেকে বলুন',
      moment: 'settled',
      evidence: [],
      lines: [...(x.doctor ? [{ text: data.lead }] : []), { text: `“${x.say}”` }],
    });
  if (x.family)
    frames.push({
      key: 'family',
      kind: 'family',
      label: 'বাড়ির মানুষের জন্য',
      moment: 'leaning-close',
      evidence: x.family.evidence,
      lines: [
        { tag: 'যা দেখেন', text: x.family.sees },
        { tag: 'যা বলে ফেলেন', text: `“${x.family.says}”` },
        { tag: 'যা বলতে পারেন', text: `“${x.family.better}”` },
      ],
    });
  return frames;
}
export const find = (data: InsideData, id: string) => data.signs.find((s) => s.id === id) ?? data.journeys.find((j) => j.id === id);

/** One picture of a problem's walk: from outside or from inside, with very few words. */
export interface Shot {
  key: string;
  label: string;
  text: string;
  moment: string;
  spot?: Spot;
  inside: 0 | 1;
  pose?: PoseId;
  evidence: string[];
}
export interface Stop {
  id: string;
  name: string;
  shots: Shot[];
}

/** The stops of the walk: the whole person and the head first, then each sign from outside, from inside and in the mind. */
export function stopsOf(p: Problem, data: InsideData): Stop[] {
  const first: Stop = {
    id: 'start',
    name: 'মাথায়',
    shots: [
      { key: 'brain', label: 'মস্তিষ্কে', text: p.brain.text, moment: p.brain.moment, inside: 1, evidence: p.brain.evidence },
      ...(p.hormone
        ? [
            {
              key: 'hormone',
              label: 'স্নায়ু ও হরমোনে',
              text: p.hormone.text,
              moment: p.hormone.moment,
              inside: 1 as const,
              evidence: p.hormone.evidence,
            },
          ]
        : []),
    ],
  };
  const signs = p.signs.flatMap((s): Stop[] => {
    const x = data.signs.find((y) => y.id === s.id);
    if (!x) return [];
    const of = (k: InsideStep['kind']) => x.steps.find((y) => y.kind === k)!;
    const out = of('shows'),
      organ = of('organ'),
      feel = of('feel');
    return [
      {
        id: s.id,
        name: x.name,
        shots: [
          {
            key: 'out',
            label: 'বাইরে থেকে',
            text: out.text,
            moment: organ.moment,
            spot: s.spot,
            inside: 0,
            pose: s.pose,
            evidence: [...s.evidence, ...out.evidence],
          },
          {
            key: 'in',
            label: 'একই জায়গার ভেতরে',
            text: organ.text,
            moment: organ.moment,
            inside: 1,
            pose: s.pose,
            evidence: organ.evidence,
          },
          { key: 'feel', label: 'মনে যা হয়', text: feel.text, moment: feel.moment, inside: 1, pose: s.pose, evidence: feel.evidence },
          ...(x.doctor
            ? [
                {
                  key: 'doctor',
                  label: 'কখন ডাক্তার',
                  text: x.doctor.first,
                  moment: 'at-rest',
                  spot: 'whole' as const,
                  inside: 0 as const,
                  pose: s.pose,
                  evidence: x.doctor.evidence,
                },
              ]
            : []),
        ],
      },
    ];
  });
  return [...signs.slice(0, 1), first, ...signs.slice(1)];
}

/**
 * Where to stand to see each spot of a person from outside, in the room's own measures, worked out from its close picture of the face.
 * They become pictures of the room, so the engine widens the lens before it steps back: there is a wall behind.
 */
export function around(face: Pick<Shot3, 'target' | 'dir'>): Record<Spot, Shot3> {
  const [x, y, z] = face.target,
    sx = face.dir[0] / Math.max(Math.abs(face.dir[2]), 0.5);
  const view = (dy: number, dz: number, dir: [number, number, number], radius: number): Shot3 => ({
    target: [x, y + dy, z + dz],
    dir,
    radius,
    fov: 34,
  });
  return {
    head: view(-0.02, 0, [sx, 0.02, 1], 0.21),
    face: view(0, 0, [sx, 0.02, 1], 0.16),
    neck: view(-0.13, 0, [sx, 0.02, 1], 0.21),
    chest: view(-0.2, 0, [sx, 0.04, 1], 0.31),
    belly: view(-0.39, 0.04, [sx, 0.12, 1], 0.38),
    hands: view(-0.37, 0.1, [sx, 0.2, 1], 0.38),
    back: view(-0.15, -0.04, [Math.sign(sx) || 1, 0.08, 0.72], 0.34),
    whole: view(-0.36, 0.05, [sx, 0.08, 1], 0.54),
  };
}
/** In a bed, or on the floor, the room's own pictures show it best. */
export const LAID: Record<Spot, string> = {
  head: 'face',
  face: 'face',
  neck: 'face',
  chest: 'chest',
  belly: 'chest',
  hands: 'chest',
  back: 'chest',
  whole: 'face',
};
