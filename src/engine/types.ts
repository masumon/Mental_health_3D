/** Data contract between lesson content and the 3D engine. No lesson-specific logic lives here. */
import type { StageState } from '../stage/state';

export type PartMode = 'solid' | 'ghost' | 'hidden';
/** `layers` holds the whole skin, the limbs and the rest of the organs. It is fetched only when somebody looks at the body layer by layer. */
export type AssetId = 'brain' | 'body' | 'layers';
export type Tier = 'high' | 'lite';
/** Organs drawn in code (forms.ts) until a model file holds them. */
export type FormId =
  | 'thyroid'
  | 'vessel-wall'
  | 'red-cells'
  | 'blood-messengers'
  | 'skin-top'
  | 'skin-deep'
  | 'skin-fat'
  | 'sweat-gland'
  | 'sweat-drops'
  | 'skin-hair'
  | 'skin-muscle'
  | 'skin-vessels'
  | 'nerve-end'
  | 'nerve-next'
  | 'nerve-doors'
  | 'nerve-pockets'
  | 'nerve-messengers'
  | 'night-water'
  | 'night-floor'
  | 'night-dreams';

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
  /** A hormone rides in the blood: a soft vessel with round drops, slow to come and slow to go. A nerve is a thin line with quick sparks. */
  blood?: boolean;
}

export interface PartSpec {
  id: string;
  asset: AssetId;
  color: string;
  roughness: number;
  /** Which built-in deformation the part follows. */
  motion?:
    | 'ventricle'
    | 'atrium'
    | 'vessel'
    | 'ribs'
    | 'diaphragm'
    | 'airway'
    | 'skin'
    | 'muscle'
    | 'lung'
    | 'gut'
    | 'flow'
    | 'cross'
    | 'drop'
    | 'hair'
    | 'fill';
  /** How wet the surface looks, from 0 (dry) to 1. */
  wet?: number;
  /** Drawn in code while the model files hold no node with this part's name. */
  form?: FormId;
  /** Can be sliced by the cutaway plane. */
  cuttable?: boolean;
  texture?: 'cortex' | 'muscle' | 'organ' | 'bone' | 'lung' | 'none';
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
