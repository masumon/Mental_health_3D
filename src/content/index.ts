import anatomy from './anatomy.json';
import scenes from './scenes.json';
import evidence from './evidence.json';
import topics from './topics.json';
import bodyScenes from './body-scenes.json';
import { picture, type AgeId, type BodyScenes, type ShapeId } from '../body/picture.mjs';
import { bendOf, warp } from '../engine/shape';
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

const EVERY = anatomy.parts as unknown as AnatomyPart[];
/** The list the 3D view reads when it starts. The app takes the enlarged parts off it (see `enlarged`). */
export const PARTS = [...EVERY];
export const PART = new Map(EVERY.map((p) => [p.id, p]));
export const LAYERS = [...anatomy.layers];
/** What is drawn many times enlarged (a blood vessel, skin, a nerve gap) is on these lists only while an inside page is open, so the others stay light. A prop of SceneView would be plainer; asked for in docs/now.md. */
export const enlarged = {
  on: () => { PARTS.splice(0, PARTS.length, ...EVERY); LAYERS.splice(0, LAYERS.length, ...anatomy.layers); },
  off: () => { PARTS.splice(0, PARTS.length, ...EVERY.filter((p) => p.group !== 'small')); LAYERS.splice(0, LAYERS.length, ...anatomy.layers.filter((l) => l.id !== 'small')); },
};
/** The living body: looks, moments, ages and messengers. docs/body-scene.md */
export const BODY = bodyScenes as unknown as BodyScenes;
export const moment = (id: string, age: AgeId = 'adult') => picture(BODY, PARTS.map((p) => p.id), id, age);
export const VIEWS = scenes.views as unknown as Record<string, ViewSpec>;
/** The same view of another body: the camera goes where that body holds the thing, as near as it is small. Its name is new, so that the camera moves. */
export function viewOf(id: string, shape?: ShapeId): string {
  const v = VIEWS[id], name = `${id}@${shape}`;
  if (!shape || !v || PART_VIEWS.has(id)) return id;
  if (!VIEWS[name]) {
    const bend = bendOf(BODY.shapes[shape]), [x, y, z] = v.target, mid = warp([x, y, z], bend), top = warp([x, Math.min(y + v.radius, 1.75), z], bend)[1], low = warp([x, y - v.radius, z], bend)[1];
    VIEWS[name] = { target: [mid[0], (top + low) / 2, mid[2]], dir: v.dir, radius: Math.max((top - low) / 2, v.radius * mid[3]) };
  }
  return name;
}
/** Views of things drawn many times enlarged. They are the same in every body. */
const PART_VIEWS = new Set(['inside-blood', 'skin-slice', 'synapse', 'night-pool']);
export const PATHS = scenes.paths as unknown as (PathSpec & { name: string })[];
export const SOURCES = evidence.sources as EvidenceSource[];
export const SOURCE = new Map(SOURCES.map((s) => [s.id, s]));
export interface Topic {
  id: string; title: string; line: string; area: string; status: string; group: string;
  /** The first story people are led to, its picture, and the scene for someone who wants to help. */
  main?: boolean; still?: string; beside?: string;
  /** What it feels like, in people's own words, for those who do not know its name. */
  feels?: string[];
  /** Never listed next to material for teenagers. */
  adultOnly?: boolean;
  /** Where the last page leads on to: the same thing from the other side, or the real body for the grown-up beside a child. */
  more?: { to: string; say: string; icon: 'body' | 'show' };
}
export const TOPICS = topics as Topic[];
/** The order people meet the topics in. The adult group is never named on a page teenagers can open. */
export const GROUPS = [
  { id: 'mind', name: 'মন ও ঘুম' },
  { id: 'home', name: 'ঘর, বিয়ে ও মা হওয়া' },
  { id: 'mistaken', name: 'যা বুঝতে ভুল হয়' },
  { id: 'work', name: 'কাজ, টাকা ও সম্পর্ক' },
  { id: 'young', name: 'ছোটরা ও কৈশোর' },
  { id: 'habit', name: 'ফোন, নেশা ও জুয়া' },
  { id: 'loss', name: 'আঘাত, শোক ও বয়স' },
  { id: 'care', name: 'সাহায্য ও সেরে ওঠা' },
];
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
