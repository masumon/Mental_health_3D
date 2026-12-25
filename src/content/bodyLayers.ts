import type { PartMode, SceneState } from '../engine/types';

const BRAIN = ['prefrontal', 'motor-sensory', 'parietal', 'temporal', 'occipital', 'cerebellum', 'brainstem'];
const HEART = ['heart-ventricles', 'heart-atria', 'coronary-arteries', 'great-arteries', 'pulmonary-arteries', 'great-veins'];
const EYES = ['eyes', 'irises'];
/** The whole outline of the person. The cloth always comes with the skin: under it the model holds no skin at all. */
export const OUTSIDE = ['skin-whole', 'lungi'];

export interface Stop {
  id: string;
  name: string;
  say: string;
  solid: string[];
  /** Drawn like glass. */
  ghost: string[];
  paths: string[];
}

/** The living body from the outside in. The names of the parts, their words and sources are in anatomy.json. */
export const STOPS: Stop[] = [
  { id: 'skin', name: 'চামড়া', say: 'বাইরে থেকে যেমন দেখায়।', solid: [...OUTSIDE, ...EYES], ghost: [], paths: [] },
  {
    id: 'muscle',
    name: 'পেশি',
    say: 'নড়ায়, ধরে রাখে, চাপে শক্ত হয়।',
    solid: [
      'neck-shoulder-muscles',
      'muscles-back',
      'muscles-chest',
      'muscles-belly',
      'muscles-upper-arm',
      'muscles-forearm-hand',
      'muscles-hip',
      'muscles-thigh',
      'muscles-calf-foot',
      ...EYES,
    ],
    ghost: ['skull', ...OUTSIDE],
    paths: [],
  },
  {
    id: 'vessel',
    name: 'রক্ত ও স্নায়ু',
    say: 'হরমোন যায় রক্তে, খবর যায় স্নায়ুতে।',
    solid: [...HEART, 'arteries-limbs', 'veins-limbs', ...BRAIN],
    ghost: OUTSIDE,
    paths: ['nerves'],
  },
  {
    id: 'organ',
    name: 'অঙ্গ',
    say: 'হৃৎপিণ্ড, ফুসফুস, লিভার, পেট, কিডনি।',
    solid: [
      ...HEART,
      'lungs',
      'liver',
      'gallbladder',
      'stomach',
      'pancreas',
      'spleen',
      'bowel',
      'kidneys',
      'adrenals',
      'ureters',
      'bladder',
      'thyroid',
      'thymus',
      'airways',
      'gullet',
      ...BRAIN,
    ],
    ghost: OUTSIDE,
    paths: [],
  },
  {
    id: 'bone',
    name: 'হাড়',
    say: 'শরীরকে ধরে রাখে, আগলে রাখে।',
    solid: ['skull', 'spine', 'ribcage', 'shoulder-girdle', 'pelvis', 'arm-bones', 'hand-bones', 'leg-bones', 'foot-bones'],
    ghost: OUTSIDE,
    paths: [],
  },
];

/** What is solid, what is glass. Only the grown man's figure is drawn with skin; everyone else stays glass, never bare skin. */
export function stopParts(stop: Stop, bareAllowed: boolean): Record<string, PartMode> {
  const solid = stop.id === 'skin' && !bareAllowed ? [] : stop.solid,
    ghost = stop.id === 'skin' && !bareAllowed ? OUTSIDE : stop.ghost;
  return Object.fromEntries([...ghost.map((id) => [id, 'ghost'] as const), ...solid.map((id) => [id, 'solid'] as const)]);
}

/** What the `layers` file adds to a moment of the living body, once it has come. Without it the moment is complete as it was. */
export const MORE: Record<string, { view?: string; lit: string[]; ghost?: string[]; whole?: boolean; far?: string; evidence: string[] }> = {
  'nerve-rush': { view: 'full', whole: true, lit: ['muscles-thigh', 'arteries-limbs'], evidence: ['openstax-ans'] },
  adrenaline: {
    view: 'full',
    whole: true,
    lit: ['liver', 'arteries-limbs'],
    far: 'adrenaline-far',
    evidence: ['openstax-adrenal', 'openstax-vessels'],
  },
  cortisol: {
    view: 'full',
    whole: true,
    lit: ['liver', 'arteries-limbs'],
    far: 'cortisol-far',
    evidence: ['openstax-adrenal', 'openstax-vessels'],
  },
  'anger-rises': { view: 'arms-down', whole: true, lit: ['muscles-forearm-hand'], evidence: ['openstax-arm-muscles'] },
  'gut-wakes': { lit: ['gullet', 'pancreas'], evidence: ['openstax-ans', 'openstax-mouth'] },
  'pain-comes': { lit: [], ghost: ['muscles-back'], evidence: ['openstax-back-muscles'] },
};
export function withLayers(id: string, s: SceneState): SceneState {
  const m = MORE[id];
  if (!m) return s;
  const parts = { ...s.parts };
  for (const p of m.lit) parts[p] = 'solid';
  for (const p of [...(m.ghost ?? []), ...(m.whole ? OUTSIDE : [])]) parts[p] = 'ghost';
  if (m.whole) parts.skin = 'hidden';
  return { ...s, parts, view: m.view ?? s.view, highlight: [...s.highlight, ...m.lit], paths: m.far ? [...s.paths, m.far] : s.paths };
}
