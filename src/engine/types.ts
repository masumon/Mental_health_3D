/** Data contract between lesson content and the 3D engine. No lesson-specific logic lives here. */
import type { StageState } from '../stage/state';

export type PartMode = 'solid' | 'ghost' | 'hidden';
export type AssetId = 'brain' | 'body';
export type Tier = 'high' | 'lite';

export interface ViewSpec {
  /** Look-at point in metres. Y up, +Z is the person's front, +X the person's left. */
  target: [number, number, number];
  /** Direction from the target towards the camera; does not need to be normalised. */
  dir: [number, number, number];
  /** Radius in metres that must stay in frame on any aspect ratio. */
  radius: number;
}

export interface Physiology {
  heartRate: number;
  breathRate: number;
  /** 0..1 */
  breathDepth: number;
  /** 0..1 */
  tension: number;
}

export interface PathSpec {
  id: string;
  color: string;
  /** Each branch is a list of points in metres. Flow runs from first to last point. */
  branches: [number, number, number][][];
  /** Pulses per metre and flow speed in metres per second at speed 1. */
  density: number;
  speed: number;
  width: number;
}

export interface PartSpec {
  id: string;
  asset: AssetId;
  color: string;
  roughness: number;
  /** Which built-in deformation the part follows. */
  motion?: 'ventricle' | 'atrium' | 'vessel' | 'ribs' | 'diaphragm' | 'airway' | 'skin' | 'muscle';
  /** Can be sliced by the cutaway plane. */
  cuttable?: boolean;
  texture?: 'cortex' | 'muscle' | 'organ' | 'bone' | 'none';
  /** One or more label anchor candidates; the one closest to the camera is used. */
  anchors: [number, number, number][];
}

export interface SceneState {
  view: string;
  parts: Record<string, PartMode>;
  highlight: string[];
  labels: string[];
  paths: string[];
  physiology: Physiology;
  /** 0 = whole, 1 = the person's left half of cuttable parts is removed. */
  cut: number;
  /** Seconds a physiology change takes. */
  ease?: number;
  /** People in a place. Left out when only the anatomy is shown. */
  stage?: StageState | null;
}

export interface EngineStats {
  tier: Tier;
  triangles: number;
  calls: number;
  geometries: number;
  textures: number;
  fps: number;
  pixelRatio: number;
}
