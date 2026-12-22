import { bus } from './bus';
import { chamber } from './chamber';
import { aal } from './aal';
import { mess } from './mess';
import { stall, tong } from './stall';
import { raat, uthan } from './uthan';
import type { PlaceId } from './ids';
import type { PlaceMaker } from './types';

export const PLACES: Record<PlaceId, PlaceMaker> = { mess, tong, stall, chamber, bus, uthan, raat, aal };
