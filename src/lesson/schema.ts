import { z } from 'zod';
import { PLACE_IDS, WHO } from '../stage/places/ids';
import { POSE_IDS, type PoseId } from '../stage/poses';

const status = z.enum(['NOT STARTED', 'IN PROGRESS', 'BLOCKED', 'REVIEW REQUIRED', 'PASSED', 'FAILED']);
const physiology = z.strictObject({
  heartRate: z.number().min(40).max(160),
  breathRate: z.number().min(4).max(40),
  breathDepth: z.number().min(0).max(1),
  tension: z.number().min(0).max(1),
});
const parts = z.record(z.string(), z.enum(['solid', 'ghost', 'hidden']));
const level = z.number().min(0).max(1);
/** People in a place. What is left out keeps its value from the sentence before. */
const stageCue = z.strictObject({
  /** Another place in the middle of a scene, as in waking from a dream. Nobody and nothing of the old place comes along. */
  place: z.enum(PLACE_IDS).optional(),
  inside: level.optional(),
  stare: level.optional(),
  stretch: level.optional(),
  mood: level.optional(),
  pale: level.optional(),
  poses: z.record(z.string(), z.enum(POSE_IDS as [PoseId, ...PoseId[]])).optional(),
  glow: z.array(z.string()).optional(),
  touch: z.array(z.string()).optional(),
  /** The lights come one after another, the way a person names things. */
  inTurn: z.boolean().optional(),
  /** A few words each; this is the only writing inside the scene. */
  thoughts: z.array(z.string().max(18)).max(4).optional(),
  away: z.array(z.string()).optional(),
});
const state = z.strictObject({
  view: z.string(),
  parts,
  highlight: z.array(z.string()),
  labels: z.array(z.string()).max(5),
  paths: z.array(z.string()),
  physiology,
  cut: z.number().min(0).max(1),
  /** Seconds a heartbeat or breath change takes to arrive. Short when left out. */
  ease: z.number().min(1).max(90).optional(),
  /** How far attention has narrowed, 0..1: the edges of the picture fall away. */
  narrow: z.number().min(0).max(1).optional(),
  stage: stageCue.extend({ place: z.enum(PLACE_IDS) }).optional(),
});
const cue = state
  .partial()
  .extend({
    stage: stageCue.optional(),
    loop: z.number().int().min(1).max(4).optional(),
    overlay: z.enum(['emergency', 'alone']).optional(),
  })
  .strict();
const segment = z.strictObject({
  id: z.string(),
  text: z.string().min(1),
  start: z.number().min(0),
  end: z.number().positive(),
  evidence: z.array(z.string()),
  cue: cue.optional(),
  /** Path of a recorded, approved narration file. Null until one exists. */
  audio: z.string().nullable(),
  /** Who speaks. Inner lines are composed examples of a thought, never a quotation from a real person. */
  voice: z.enum(['narrator', 'inner', 'companion', 'other']).optional(),
  /** Cast id of the person in the scene who says it. */
  who: z.string().optional(),
  /** A familiar thing beside what happens inside: its id in src/content/examples.json. The line says it, the picture shows it. */
  example: z.string().optional(),
});
/** The picture while the learner is asked something, on top of the last sentence's picture. */
const shown = { cue: cue.optional() };
const pick = z.strictObject({
  text: z.string(),
  reply: z.string(),
  evidence: z.array(z.string()).min(1),
  fits: z.boolean().optional(),
  ...shown,
});
const interaction = z.discriminatedUnion('type', [
  z.strictObject({ ...shown, type: z.literal('find'), target: z.string(), prompt: z.string(), success: z.string() }),
  z.strictObject({
    ...shown,
    type: z.literal('compare'),
    prompt: z.string(),
    a: z.strictObject({ label: z.string(), physiology }),
    b: z.strictObject({ label: z.string(), physiology }),
  }),
  /** Thoughts a person may know from their own life. Never counted, scored or sent anywhere. */
  z.strictObject({ ...shown, type: z.literal('recognise'), prompt: z.string(), note: z.string(), options: z.array(pick).min(2) }),
  /** Words to say or not to say. `fits` tells which. */
  z.strictObject({ ...shown, type: z.literal('say'), prompt: z.string(), options: z.array(pick.required({ fits: true })).min(2) }),
  /** The learner's own taps bring the drawn heartbeat down, one step a tap. */
  z.strictObject({
    ...shown,
    type: z.literal('settle'),
    prompt: z.string(),
    done: z.string(),
    note: z.string(),
    rates: z.array(z.number().min(40).max(160)).min(3),
  }),
  /**
   * Things in the scene itself are touched, in any order, and each touch brings something back:
   * the levels in `from` fall to nothing in equal shares.
   */
  z.strictObject({
    ...shown,
    type: z.literal('touch'),
    prompt: z.string(),
    done: z.string(),
    note: z.string(),
    from: z.strictObject({ pale: level.optional(), mood: level.optional(), stretch: level.optional() }),
    spots: z
      .array(z.strictObject({ mark: z.string(), name: z.string(), reply: z.string(), evidence: z.array(z.string()).min(1), ...shown }))
      .min(2)
      .max(6),
  }),
]);
/** The parts of an experience told from inside. Any topic can use them, in any order. */
const beat = z.enum([
  'onset',
  'body',
  'help',
  'thoughts',
  'urge',
  'clear-thinking',
  'hope',
  'steps',
  'companion',
  'aftermath',
  'belief',
  'prepare',
]);
const scene = z.strictObject({
  id: z.string().regex(/^[a-z-]+$/),
  title: z.string(),
  state,
  segments: z.array(segment).min(1),
  duration: z.number().positive(),
  interaction: interaction.optional(),
  note: z.string().optional(),
  beat: beat.optional(),
  /** Seen by the person it happens to, or by the people around. */
  lens: z.enum(['inside', 'outside']).optional(),
  setting: z.enum(['rural', 'urban', 'any']).optional(),
});

export const lessonSchema = z
  .strictObject({
    schemaVersion: z.literal('1.1.0'),
    id: z.string().regex(/^[a-z-]+$/),
    version: z.string().regex(/^\d+\.\d+\.\d+$/),
    title: z.string(),
    subtitle: z.string(),
    audience: z.string(),
    contentNote: z.string(),
    /** Who it is written for. Adult-only lessons are listed apart from the ones for teenagers. */
    ages: z.array(z.enum(['child', 'teen', 'adult', 'older'])).min(1),
    adultOnly: z.boolean().optional(),
    /** Shows a discreet way out, for people who share a phone or are not safe at home. */
    sensitive: z.boolean().optional(),
    objectives: z.array(z.string()).min(1),
    /** What the person wants, in three words at most, with a sign: shown while the line `at` is said. */
    want: z.strictObject({ text: z.string().max(24), icon: z.string(), at: z.string() }).optional(),
    /** The one thing to do after the story: which line of `summary`. */
    today: z.number().int().min(1),
    disclaimer: z.string(),
    duration: z.number().positive(),
    /** Who plays which part in a place, when it is not the person who usually does. */
    casting: z.partialRecord(z.enum(PLACE_IDS), z.record(z.string(), z.enum(WHO).nullable())).optional(),
    scenes: z.array(scene).min(1),
    keyTerms: z.array(z.strictObject({ term: z.string(), en: z.string(), meaning: z.string(), evidence: z.array(z.string()).min(1) })),
    checks: z.array(
      z.strictObject({
        id: z.string(),
        question: z.string(),
        options: z.array(z.string()).min(2),
        answer: z.number().int().min(0),
        explain: z.string(),
        scene: z.string(),
        evidence: z.array(z.string()).min(1),
      }),
    ),
    /** What stays: a picture from the lesson and a few words. */
    summary: z.array(z.strictObject({ text: z.string().max(60), still: z.string() })).min(1),
    safetyNotes: z.array(z.string()).min(1),
    review: z.strictObject({
      clinical: status,
      script: status,
      visual: status,
      language: status,
      reviewer: z.string().nullable(),
      reviewedAt: z.string().nullable(),
    }),
    publishStatus: z.enum(['DRAFT', 'PROTOTYPE', 'PUBLISHED']),
    revisions: z.array(z.strictObject({ version: z.string(), date: z.string(), note: z.string() })).min(1),
  })
  .superRefine((l, ctx) => {
    // Content may only be called reviewed or published when a named person reviewed it.
    if (l.review.clinical === 'PASSED' && !(l.review.reviewer && l.review.reviewedAt))
      ctx.addIssue({ code: 'custom', message: 'clinical PASSED needs a named reviewer and date' });
    if (l.publishStatus === 'PUBLISHED' && l.review.clinical !== 'PASSED')
      ctx.addIssue({ code: 'custom', message: 'cannot be PUBLISHED before clinical review' });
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
