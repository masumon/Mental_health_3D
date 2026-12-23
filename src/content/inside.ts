import type { AgeId } from '../body/picture.mjs';

/** What the row of steps is about. The names people read are in `kinds` of inside.json. */
export type StepKind = 'off' | 'brain' | 'messenger' | 'organ' | 'feel' | 'shows' | 'passes' | 'now' | 'body' | 'time';
export interface InsideStep { kind: StepKind; text: string; moment: string; evidence: string[] }
export interface Doctor { first: string; alarms: string[]; evidence: string[] }
/** One thing a person feels (a sign), or one way through the body (a journey). */
export interface Inside {
  id: string; name: string; words: string[]; group: string; steps: InsideStep[];
  /** Read the warning signs before anything else: this can also be an illness that cannot wait. */
  check?: boolean;
  /** Whose body is drawn. Left out where the viewer may choose. */
  age?: AgeId;
  /** One calm sentence to say to oneself. It never promises that nothing can happen. */
  say?: string;
  family?: { sees: string; says: string; better: string; evidence: string[] };
  doctor?: Doctor;
  known: { sure: string; unsure: string };
}
export interface Cause { id: string; name: string; feels: string; why: string; asks: string; signs: string[]; moment: string; evidence: string[]; alarms?: string[] }
export interface InsideData {
  version: string; note: string; lead: string;
  kinds: Record<StepKind, string>;
  groups: { id: string; name: string }[]; paths: { id: string; name: string }[];
  /** An existing picture for each moment, for phones where 3D cannot run. */
  stills: Record<string, string>;
  alarms: Record<string, { text: string; evidence: string[] }>;
  signs: Inside[]; journeys: Inside[]; causes: Cause[];
  sooner: { title: string; lines: string[]; evidence: string[] };
}

let kept: Promise<InsideData> | null = null;
/** Loaded only when someone asks what is happening inside, so the first screen stays light. */
export const loadInside = () => (kept ??= import('./inside.json').then((m) => m.default as unknown as InsideData).catch((e) => { kept = null; throw e; }));
