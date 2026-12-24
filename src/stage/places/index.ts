import { aal } from './aal';
import { adha } from './adha';
import { akika } from './akika';
import { atur } from './atur';
import { badh } from './badh';
import { baranda } from './baranda';
import { bazar } from './bazar';
import { bela } from './ghor';
import { bencho } from './bencho';
import { bhara } from './bhara';
import { bhor } from './atur';
import { bidesh } from './bidesh';
import { bikel } from './ranna';
import { biye } from './biye';
import { boighor } from './boighor';
import { bojha } from './bottola';
import { brishti } from './tinghor';
import { bus } from './bus';
import { cabin } from './cabin';
import { campus } from './campus';
import { chamber } from './chamber';
import { chhauni } from './chhauni';
import { chokro } from './chokro';
import { chorki } from './chorki';
import { chula } from './chula';
import { chulo } from './chulo';
import { chup } from './chup';
import { dawa } from './dawa';
import { dokan } from './dokan';
import { bansh } from './bansh';
import { duighor } from './duighor';
import { dupur } from './moshari';
import { gada } from './kash';
import { bottola } from './bottola';
import { ghor } from './ghor';
import { ghupchi } from './ghupchi';
import { ghur } from './ghur';
import { golpoghor } from './golpoghor';
import { hall } from './hall';
import { heshel } from './heshel';
import { hostel } from './meje';
import { janala } from './janala';
import { jhor } from './jhor';
import { karkhana } from './karkhana';
import { kash } from './kash';
import { khabar } from './khabar';
import { khat } from './khat';
import { khata } from './khat';
import { khela } from './kotha';
import { khola } from './dokan';
import { klas } from './klas';
import { kol } from './kol';
import { kone } from './kone';
import { korridor } from './poth';
import { kotha } from './kotha';
import { lift } from './lift';
import { maaghor } from './chula';
import { maath } from './maath';
import { matirghor } from './matirghor';
import { meje } from './meje';
import { meramat } from './bazar';
import { mess } from './mess';
import { mor } from './mor';
import { moshari } from './moshari';
import { mukho } from './mukho';
import { nishi } from './baranda';
import { nishut } from './heshel';
import { phatok } from './karkhana';
import { porar } from './porar';
import { poth } from './poth';
import { pukur } from './pukur';
import { raat } from './uthan';
import { ranna } from './ranna';
import { rodela } from './ghupchi';
import { sanjh } from './akika';
import { shekal } from './dawa';
import { shopno } from './shopno';
import { shreni } from './shreni';
import { sokal } from './tinghor';
import { sondhya } from './sondhya';
import { stall } from './stall';
import { thala } from './thala';
import { tiffin } from './tiffin';
import { tong } from './stall';
import { tul } from './tul';
import { tuni } from './tuni';
import { uthan } from './uthan';
import { sebaghor, sebaraat } from './sebaghor';
import { ward } from './ward';
import { dorji, dorjiraat } from './dorji';
import { dialysis } from './dialysis';
import { ayna, bichana } from './ayna';
import { chador } from './chador';
import { iskul } from './iskul';
import { nouka } from './nouka';
import { dughori, nirjhum } from './dughori';
import { outdoor } from './outdoor';
import { bosti } from './bosti';
import { flat } from './flat';
import type { PlaceId } from './ids';
import type { PlaceMaker } from './types';

/** Every place and what builds it. A new place is one import line, one line here, one in ids.ts and one in sound.ts. */
export const PLACES: Record<PlaceId, PlaceMaker> = {
  mess,
  tong,
  stall,
  chamber,
  bus,
  uthan,
  raat,
  aal,
  campus,
  ghor,
  bela,
  shopno,
  khat,
  khata,
  kone,
  bhara,
  ghupchi,
  rodela,
  kol,
  mor,
  baranda,
  nishi,
  akika,
  sanjh,
  ranna,
  bikel,
  boighor,
  badh,
  brishti,
  sokal,
  atur,
  bhor,
  tuni,
  dawa,
  shekal,
  chhauni,
  heshel,
  nishut,
  bidesh,
  bojha,
  bottola,
  sondhya,
  porar,
  maath,
  dokan,
  khola,
  khabar,
  pukur,
  kotha,
  khela,
  bansh,
  karkhana,
  phatok,
  chulo,
  chorki,
  hall,
  chula,
  maaghor,
  bazar,
  meramat,
  tiffin,
  mukho,
  chokro,
  tul,
  kash,
  gada,
  chup,
  ghur,
  shreni,
  thala,
  meje,
  hostel,
  korridor,
  poth,
  lift,
  cabin,
  klas,
  biye,
  janala,
  matirghor,
  jhor,
  adha,
  sebaghor,
  sebaraat,
  ward,
  bencho,
  golpoghor,
  duighor,
  moshari,
  dupur,
  dorji,
  dorjiraat,
  dialysis,
  ayna,
  iskul,
  chador,
  bichana,
  nouka,
  dughori,
  nirjhum,
  outdoor,
  bosti,
  flat,
};
