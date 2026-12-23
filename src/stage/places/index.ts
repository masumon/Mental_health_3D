import { atur, bhor } from './atur';
import { bhara } from './bhara';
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
import { raat, uthan } from './uthan';
import type { PlaceId } from './ids';
import type { PlaceMaker } from './types';

export const PLACES: Record<PlaceId, PlaceMaker> = { mess, tong, stall, chamber, bus, uthan, raat, aal, campus, ghor, bela, shopno, khat, khata, kone, bhara, ghupchi, rodela, atur, bhor, kol };
