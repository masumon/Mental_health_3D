import type { ResolvedState } from '../lesson/resolve';

/** The parts of the small drawn body, with the words a screen reader hears. */
export const REGIONS = {
  brain: 'মাথা',
  face: 'মুখ',
  throat: 'গলা',
  lungs: 'ফুসফুস',
  heart: 'হৃৎপিণ্ড',
  adrenal: 'অ্যাড্রিনাল গ্রন্থি',
  belly: 'পেট',
  shoulders: 'কাঁধ',
  hands: 'হাত',
  legs: 'পা',
} as const;
export type Region = keyof typeof REGIONS;

const BY_PART: [RegExp, Region][] = [
  [/prefrontal|cortex|amygdala|hippocamp|thalam|pituitary|cingulate|insula|brain|striatum|cerebell|pineal/, 'brain'],
  [/^heart|coronary|great-/, 'heart'],
  [/lung|diaphragm|airway|bronch/, 'lungs'],
  [/adrenal/, 'adrenal'],
  [/stomach|bowel|liver|bladder|womb|pancrea|kidney|spleen|colon/, 'belly'],
  [/shoulder|muscles-(neck|chest|back)/, 'shoulders'],
  [/hand|arm/, 'hands'],
  [/thyroid|larynx|throat/, 'throat'],
  [/eye|iris|tear|nose|lid/, 'face'],
  [/leg|foot|thigh|calf/, 'legs'],
];
const BY_VIEW: Record<string, Region> = {
  brain: 'brain',
  head: 'brain',
  network: 'brain',
  reward: 'brain',
  heart: 'heart',
  breathing: 'lungs',
  lungs: 'lungs',
  adrenal: 'adrenal',
  belly: 'belly',
  pelvis: 'belly',
  shoulders: 'shoulders',
  arms: 'hands',
  hands: 'hands',
  throat: 'throat',
  face: 'face',
  eyes: 'face',
  nose: 'face',
};
/** A story lights a place on the person with a mark such as `hot-chest`. */
const BY_GLOW: Record<string, Region[]> = {
  'hot-head': ['brain'],
  'hot-face': ['face'],
  'hot-throat': ['throat'],
  'hot-neck': ['shoulders'],
  'hot-chest': ['heart', 'lungs'],
  'hot-belly': ['belly'],
  belly: ['belly'],
  'hot-hands': ['hands'],
  'hot-palms': ['hands'],
  'hot-knee': ['legs'],
};

/**
 * Where the body is busy in this picture. Only what the story itself says: the organs it names, the place it lights,
 * and a heart, breath or muscle that it has turned up. Nothing is guessed, so a calm picture lights nothing.
 */
export function regionsOf({ view, highlight, labels, physiology, stage }: ResolvedState): Region[] {
  const found = new Set<Region>();
  for (const id of [...highlight, ...labels]) {
    const hit = BY_PART.find(([re]) => re.test(id));
    if (hit) found.add(hit[1]);
  }
  const seen = BY_VIEW[view];
  if (seen) found.add(seen);
  for (const mark of stage?.glow ?? []) for (const r of BY_GLOW[mark] ?? []) found.add(r);
  if (physiology.heartRate >= 95) found.add('heart');
  if (physiology.breathRate >= 18) found.add('lungs');
  if (physiology.tension >= 0.5) found.add('shoulders');
  return [...found];
}
