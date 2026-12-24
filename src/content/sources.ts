import evidence from './evidence.json';

export interface EvidenceSource {
  id: string;
  org: string;
  title: string;
  year: string;
  kind: string;
  url: string;
  doi?: string;
  reviewed?: string;
  supports: string;
  limits: string;
}

export const SOURCES = evidence.sources as EvidenceSource[];
export const SOURCE = new Map(SOURCES.map((s) => [s.id, s]));
