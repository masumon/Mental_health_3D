// The small drawn body that always says where we are. Also the stand-in when a phone cannot show 3D.
const SPOTS = {
  brain: '<path d="M39 17c0-8 6-12 12-12s11 5 11 12-4 10-10 11c-7 1-13-3-13-11z"/>',
  face: '<path d="M42 27c0 8 4 12 8 12s8-4 8-12z"/>',
  throat: '<rect x="46" y="38" width="8" height="12" rx="4"/>',
  lungs: '<path d="M47 56c-9 0-13 10-13 24 0 6 11 4 13-2zM53 56c9 0 13 10 13 24 0 6-11 4-13-2z"/>',
  heart: '<path d="M54 82c-6-4-10-8-10-12 0-6 7-7 9-3 2-4 10-3 10 3 0 5-4 8-9 12z"/>',
  adrenal: '<path d="M39 92c4-3 7-2 8 3-3 2-6 2-8-3zM61 92c-4-3-7-2-8 3 3 2 6 2 8-3z"/>',
  belly: '<path d="M39 97h22c3 8 3 17-2 22H41c-5-5-5-14-2-22z"/>',
  shoulders: '<path d="M29 53c8-5 14-6 21-6s13 1 21 6l-4 9c-10-5-24-5-34 0z"/>',
  hands: '<ellipse cx="17" cy="116" rx="6" ry="9"/><ellipse cx="83" cy="116" rx="6" ry="9"/>',
  legs: '<path d="M37 128h11l-2 62h-7zM63 128H52l2 62h7z"/>',
};
const OUT = 'M50 3c-8 0-13 6-13 15 0 8 4 14 7 17v7c-3 4-15 5-20 9-5 4-6 13-8 27-2 13-6 24-7 34-1 7 1 14 6 14 4 0 6-5 7-12 2-12 5-22 7-33l3-13c1 14 1 28-1 40-2 16 1 32 3 48 1 14 0 27 1 38 0 4 11 4 11 0l3-60h2l3 60c0 4 11 4 11 0 1-11 0-24 1-38 2-16 5-32 3-48-2-12-2-26-1-40l3 13c2 11 5 21 7 33 1 7 3 12 7 12 5 0 7-7 6-14-1-10-5-21-7-34-2-14-3-23-8-27-5-4-17-5-20-9v-7c3-3 7-9 7-17 0-9-5-15-13-15z';
const NAMES = { brain: 'মস্তিষ্ক', face: 'মুখ', throat: 'গলা', lungs: 'ফুসফুস', heart: 'হৃৎপিণ্ড', adrenal: 'অ্যাড্রিনাল', belly: 'পেট', shoulders: 'কাঁধ', hands: 'হাত', legs: 'পা' };

export function figure(active = []) {
  return `<svg class="fig" viewBox="0 0 100 206" role="img" aria-label="শরীরের কোথায়: ${active.map((a) => NAMES[a]).join(', ')}">
    <path d="${OUT}" fill="#7d968f" opacity=".5" stroke="#dfe8e0" stroke-width="1.4"/>
    ${Object.entries(SPOTS).map(([k, d]) => `<g class="${active.includes(k) ? 'on' : ''}" fill="${active.includes(k) ? '#f0cf96' : '#f2f4ec'}" opacity="${active.includes(k) ? 1 : 0.16}">${d}</g>`).join('')}</svg>`;
}
const BY_PART = [
  [/prefrontal|motor-sensory|parietal|temporal|occipital|amygdala|hippocampus|thalam|hypothal|pituitary|cingulate|insula|brainstem|striatum|callosum|cerebell|pineal/, 'brain'],
  [/^heart|coronary|great-/, 'heart'], [/lung|diaphragm|airways|bronch/, 'lungs'], [/adrenal/, 'adrenal'], [/stomach|bowel|liver|bladder|womb|pancrea|kidney|spleen|colon/, 'belly'],
  [/shoulder|muscles-(neck|chest|back)/, 'shoulders'], [/hand|arm/, 'hands'], [/thyroid|larynx|throat/, 'throat'], [/eye|iris|tear|nose|lid/, 'face'], [/leg|foot|thigh|calf/, 'legs'],
];
const BY_VIEW = {
  brain: 'brain', head: 'brain', network: 'brain', reward: 'brain', heart: 'heart', breathing: 'lungs', lungs: 'lungs', adrenal: 'adrenal', belly: 'belly', pelvis: 'belly', shoulders: 'shoulders', neck: 'shoulders', back: 'shoulders',
  arms: 'hands', hands: 'hands', throat: 'throat', 'gland-neck': 'throat', face: 'face', eyes: 'face', nose: 'face',
};
/** Which parts of the small figure light up for a picture of the inside. */
export function regions({ view, highlight = [], labels = [] }) {
  const found = new Set();
  for (const id of [...highlight, ...labels]) for (const [re, r] of BY_PART) if (re.test(id)) {
    found.add(r);
    break;
  }
  if (BY_VIEW[view]) found.add(BY_VIEW[view]);
  return found.size ? [...found].slice(0, 4) : ['brain', 'heart', 'lungs'];
}
