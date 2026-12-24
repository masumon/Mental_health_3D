// Bodies, views and moves that every story uses.
export const calm = { heartRate: 72, breathRate: 13, breathDepth: 0.45, tension: 0 };
export const rising = { heartRate: 98, breathRate: 19, breathDepth: 0.55, tension: 0.3 };
export const high = { heartRate: 114, breathRate: 24, breathDepth: 0.65, tension: 0.6 };
export const all = (ids, m) => Object.fromEntries(ids.map((id) => [id, m]));
export const CORTEX = ['prefrontal', 'motor-sensory', 'parietal', 'temporal', 'occipital'];
export const DEEP = ['corpus-callosum', 'thalamus', 'hippocampus', 'amygdala', 'hypothalamus', 'pituitary', 'cingulate'];
export const HEART = ['heart-ventricles', 'heart-atria', 'coronary-arteries', 'great-arteries', 'pulmonary-arteries', 'great-veins'];
/** Parts that only some pictures use. They have to be put away again too, or they stay for the next look inside. */
const RARE = ['white-matter', 'skull', 'shoulder-girdle', 'neck-shoulder-muscles', 'kidneys', 'lungs', 'bowel', 'striatum', 'arm-bones'];
/** As others see him: the body keeps its inside to itself. */
export const outside = {
  ...all(
    [
      ...CORTEX,
      ...DEEP,
      ...HEART,
      ...RARE,
      'insula',
      'brainstem',
      'cerebellum',
      'airways',
      'diaphragm',
      'spine',
      'adrenals',
      'stomach',
      'skin',
      'ribcage',
    ],
    'hidden',
  ),
};
export const person = {
  ...outside,
  ...all([...CORTEX, ...HEART], 'solid'),
  brainstem: 'solid',
  cerebellum: 'solid',
  airways: 'solid',
  diaphragm: 'ghost',
  spine: 'ghost',
};
export const chest = { ...outside, ...all(HEART, 'solid'), airways: 'ghost', diaphragm: 'ghost' };
export const lungs = { ...outside, ...all(HEART, 'ghost'), airways: 'solid', diaphragm: 'solid' };
export const brain = { ...outside, ...all([...CORTEX, ...DEEP], 'solid'), insula: 'ghost', brainstem: 'solid', cerebellum: 'solid' };
export const through = { ...person, ...all(CORTEX, 'ghost'), insula: 'solid', thalamus: 'solid', amygdala: 'solid' };

export const into = (view, parts, stage = {}) => ({ view, parts, stage: { inside: 1, thoughts: [], ...stage } });
export const back = (view, stage = {}) => ({ view, parts: outside, highlight: [], paths: [], cut: 0, stage: { inside: 0, ...stage } });
export const start = (place, view, stage = {}, rest = {}) => ({
  view,
  parts: outside,
  highlight: [],
  labels: [],
  paths: [],
  physiology: calm,
  cut: 0,
  ...rest,
  stage: { place, ...stage },
});
export const inner = { voice: 'inner' };
