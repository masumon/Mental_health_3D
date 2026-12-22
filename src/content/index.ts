import anatomy from './anatomy.json';
import scenes from './scenes.json';
import evidence from './evidence.json';
import topics from './topics.json';
import type { PartSpec, PathSpec, ViewSpec } from '../engine/types';

export interface AnatomyPart extends PartSpec {
  name: string;
  term: string;
  info: string;
  evidence: string[];
  group: string;
}
export interface EvidenceSource {
  id: string; org: string; title: string; year: string; kind: string; url: string;
  doi?: string; reviewed?: string; supports: string; limits: string;
}

export const PARTS = anatomy.parts as unknown as AnatomyPart[];
export const PART = new Map(PARTS.map((p) => [p.id, p]));
export const LAYERS = anatomy.layers;
export const VIEWS = scenes.views as unknown as Record<string, ViewSpec>;
export const PATHS = scenes.paths as unknown as (PathSpec & { name: string })[];
export const SOURCES = evidence.sources as EvidenceSource[];
export const SOURCE = new Map(SOURCES.map((s) => [s.id, s]));
export interface Topic {
  id: string; title: string; line: string; area: string; status: string;
  /** The first story people are led to, its picture, and the scene for someone who wants to help. */
  main?: boolean; still?: string; beside?: string;
  /** Never listed next to material for teenagers. */
  adultOnly?: boolean;
}
export const TOPICS = topics as Topic[];
export const partName = (id: string) => PART.get(id)?.name ?? id;

const loaders = import.meta.glob('./lessons/*.json');
/** Lessons are separate chunks, so adding one does not slow the first screen. */
export async function loadLesson(id: string) {
  const load = loaders[`./lessons/${id}.json`];
  if (!load) throw new Error(`Unknown lesson: ${id}`);
  const raw = ((await load()) as { default: unknown }).default;
  const { lessonSchema } = await import('../lesson/schema');
  const { applyPack } = await import('../narration/pack');
  return applyPack(lessonSchema.parse(raw));
}
