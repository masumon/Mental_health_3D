import { z } from 'zod';

const status = z.enum(['NOT STARTED', 'IN PROGRESS', 'BLOCKED', 'REVIEW REQUIRED', 'PASSED', 'FAILED']);
const physiology = z.strictObject({
  heartRate: z.number().min(40).max(160),
  breathRate: z.number().min(4).max(40),
  breathDepth: z.number().min(0).max(1),
  tension: z.number().min(0).max(1),
});
const parts = z.record(z.string(), z.enum(['solid', 'ghost', 'hidden']));
const state = z.strictObject({
  view: z.string(), parts, highlight: z.array(z.string()), labels: z.array(z.string()).max(5),
  paths: z.array(z.string()), physiology, cut: z.number().min(0).max(1),
});
const cue = state.partial().extend({
  loop: z.number().int().min(1).max(4).optional(),
  overlay: z.enum(['emergency']).optional(),
}).strict();
const segment = z.strictObject({
  id: z.string(), text: z.string().min(1), start: z.number().min(0), end: z.number().positive(),
  evidence: z.array(z.string()), cue: cue.optional(),
  /** Path of a recorded, approved narration file. Null until one exists. */
  audio: z.string().nullable(),
});
const interaction = z.discriminatedUnion('type', [
  z.strictObject({ type: z.literal('find'), target: z.string(), prompt: z.string(), success: z.string() }),
  z.strictObject({
    type: z.literal('compare'), prompt: z.string(),
    a: z.strictObject({ label: z.string(), physiology }), b: z.strictObject({ label: z.string(), physiology }),
  }),
]);
const scene = z.strictObject({
  id: z.string().regex(/^[a-z-]+$/), title: z.string(), state, segments: z.array(segment).min(1),
  duration: z.number().positive(), interaction: interaction.optional(), note: z.string().optional(),
});

export const lessonSchema = z.strictObject({
  schemaVersion: z.literal('1.0.0'),
  id: z.string().regex(/^[a-z-]+$/), version: z.string().regex(/^\d+\.\d+\.\d+$/),
  title: z.string(), subtitle: z.string(), audience: z.string(), contentNote: z.string(),
  objectives: z.array(z.string()).min(1), disclaimer: z.string(), duration: z.number().positive(),
  scenes: z.array(scene).min(1),
  keyTerms: z.array(z.strictObject({ term: z.string(), en: z.string(), meaning: z.string(), evidence: z.array(z.string()).min(1) })),
  checks: z.array(z.strictObject({
    id: z.string(), question: z.string(), options: z.array(z.string()).min(2), answer: z.number().int().min(0),
    explain: z.string(), scene: z.string(), evidence: z.array(z.string()).min(1),
  })),
  summary: z.array(z.string()).min(1), safetyNotes: z.array(z.string()).min(1),
  review: z.strictObject({
    clinical: status, script: status, visual: status, language: status,
    reviewer: z.string().nullable(), reviewedAt: z.string().nullable(),
  }),
  publishStatus: z.enum(['DRAFT', 'PROTOTYPE', 'PUBLISHED']),
  revisions: z.array(z.strictObject({ version: z.string(), date: z.string(), note: z.string() })).min(1),
}).superRefine((l, ctx) => {
  // Content may only be called reviewed or published when a named person reviewed it.
  if (l.review.clinical === 'PASSED' && !(l.review.reviewer && l.review.reviewedAt)) ctx.addIssue({ code: 'custom', message: 'clinical PASSED needs a named reviewer and date' });
  if (l.publishStatus === 'PUBLISHED' && l.review.clinical !== 'PASSED') ctx.addIssue({ code: 'custom', message: 'cannot be PUBLISHED before clinical review' });
  for (const s of l.scenes) {
    s.segments.forEach((g, i) => {
      if (g.end <= g.start) ctx.addIssue({ code: 'custom', message: `${g.id}: end before start` });
      if (i && g.start !== s.segments[i - 1]!.end) ctx.addIssue({ code: 'custom', message: `${g.id}: gap in subtitles` });
    });
    if (s.segments.at(-1)!.end !== s.duration) ctx.addIssue({ code: 'custom', message: `${s.id}: duration mismatch` });
  }
  for (const c of l.checks) {
    if (c.answer >= c.options.length) ctx.addIssue({ code: 'custom', message: `${c.id}: answer out of range` });
    if (!l.scenes.some((s) => s.id === c.scene)) ctx.addIssue({ code: 'custom', message: `${c.id}: unknown scene` });
  }
});

export type Lesson = z.infer<typeof lessonSchema>;
export type LessonScene = Lesson['scenes'][number];
export type Segment = LessonScene['segments'][number];
export type Cue = NonNullable<Segment['cue']>;
export type Interaction = NonNullable<LessonScene['interaction']>;
