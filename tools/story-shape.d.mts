import type { Lesson } from '../src/lesson/schema';
export const INSIDE: number;
export const FAMILIES: Record<string, RegExp>;
export function shapeOf(lesson: Lesson): { id: string; order: number[]; share: number; like: string[]; examples: string[]; wrong: string[] };
export function LESSONS(): Lesson[];
