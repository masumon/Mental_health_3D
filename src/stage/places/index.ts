import { bus } from './bus';
import { chamber } from './chamber';
import { mess } from './mess';
import { stall, tong } from './stall';
import type { PlaceId } from './ids';
import type { PlaceMaker } from './types';

export const PLACES: Record<PlaceId, PlaceMaker> = { mess, tong, stall, chamber, bus };
