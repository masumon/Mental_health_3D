import { akika, sanjh } from './akika';
import { bhara } from './bhara';
import { baranda, nishi } from './baranda';
import { bus } from './bus';
import { campus } from './campus';
import { chamber } from './chamber';
import { aal } from './aal';
import { bela, ghor } from './ghor';
import { ghupchi, rodela } from './ghupchi';
import { khat, khata } from './khat';
import { kone } from './kone';
import { kol } from './kol';
import { mess } from './mess';
import { stall, tong } from './stall';
import { shopno } from './shopno';
import { bikel, ranna } from './ranna';
import { boighor } from './boighor';
import { raat, uthan } from './uthan';
import { mor } from './mor';
import type { PlaceId } from './ids';
import type { PlaceMaker } from './types';

export const PLACES: Record<PlaceId, PlaceMaker> = { mess, tong, stall, chamber, bus, uthan, raat, aal, campus, ghor, bela, shopno, khat, khata, kone, bhara, ghupchi, rodela, kol, mor, baranda, nishi, akika, sanjh, ranna, bikel, boighor };
import { badh } from './badh';

export const PLACES: Record<PlaceId, PlaceMaker> = { mess, tong, stall, chamber, bus, uthan, raat, aal, campus, ghor, bela, shopno, khat, khata, kone, bhara, ghupchi, rodela, kol, badh };
