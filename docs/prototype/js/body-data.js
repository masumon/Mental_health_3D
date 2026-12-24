// What the prototype adds to the app's own 3D body: the rest of the muscles, organs, vessels and leg bones,
// the five layer stops, and which organs and which message belong to which feeling.
// Shapes: BodyParts3D (CC BY 4.0). Nerve and hormone routes are drawn by hand, to explain, not measured.

const M = '#8f4038';
const part = (id, name, color, info, anchor, more = {}) => ({
  id, asset: 'layers', name, color, info, roughness: 0.6, texture: color === M ? 'muscle' : 'none', anchors: [anchor], ...more,
});

export const MORE_PARTS = [
  part('lungi', 'লুঙ্গি', '#3d6a78', 'পরনের কাপড়।', [0, 0.7, 0.1], { roughness: 0.95 }),
  part('leg-bones', 'পায়ের হাড়', '#e6dcc6', 'উরুর হাড় শরীরের সবচেয়ে লম্বা হাড়। দাঁড়ানো আর হাঁটার ভার এরা নেয়।', [0.1, 0.55, 0]),
  part('foot-bones', 'পায়ের পাতার হাড়', '#e6dcc6', 'ছোট ছোট অনেক হাড় মিলে পায়ের পাতা। মাটিতে চাপ দিলে এখান থেকেই মাটির খবর যায়।', [0.11, 0.05, 0.05]),
  part('muscles-hip', 'কোমরের পেশি', M, 'বসা, ওঠা আর সোজা থাকার কাজে লাগে।', [0.1, 0.9, 0]),
  part('muscles-thigh', 'উরুর পেশি', M, 'ভয়ে শরীর দৌড়ের জন্য তৈরি হলে এখানে রক্ত বেশি যায়।', [0.1, 0.65, 0.03]),
  part('muscles-calf-foot', 'পায়ের গোছার পেশি', M, 'হাঁটা আর দৌড়ের ধাক্কা দেয়।', [0.11, 0.3, -0.02]),
  part('muscles-forearm-hand', 'হাতের পেশি', M, 'টানটান হলে মুঠো শক্ত হয়, হাত কাঁপতে পারে।', [0.27, 0.98, 0.02]),
  part('muscles-upper-arm', 'বাহুর পেশি', M, 'তোলা, টানা, ধরা।', [0.2, 1.25, 0]),
  part('muscles-back', 'পিঠের পেশি', M, 'অনেকক্ষণ দুশ্চিন্তায় পিঠ আর ঘাড় শক্ত হয়ে থাকে।', [0.08, 1.25, -0.1]),
  part('muscles-chest', 'বুকের পেশি', M, 'শ্বাস নিতে সাহায্য করে। টান ধরলে বুকে চাপ লাগতে পারে।', [0.08, 1.33, 0.08]),
  part('muscles-belly', 'পেটের পেশি', M, 'ভয়ে শক্ত হয়ে যায়।', [0.05, 1.05, 0.09]),
  part('liver', 'লিভার', '#8a4a3c', 'জমানো চিনি রক্তে ছাড়ে, যাতে শরীর কাজের শক্তি পায়।', [-0.05, 1.2, 0.06]),
  part('gallbladder', 'পিত্তথলি', '#7f9a57', 'চর্বি হজমের রস জমা রাখে।', [-0.045, 1.13, 0.06]),
  part('pancreas', 'অগ্ন্যাশয়', '#d9ab7c', 'রক্তের চিনি সামলায়, হজমের রস দেয়।', [0, 1.12, 0.03]),
  part('spleen', 'প্লীহা', '#8b4b5f', 'রক্ত ছাঁকে, রোগের সঙ্গে লড়ে।', [0.09, 1.17, 0]),
  part('thymus', 'থাইমাস', '#d9a59a', 'ছোটবেলায় রোগ ঠেকানোর কোষ তৈরি হয় এখানে।', [0, 1.38, 0.05]),
  part('gullet', 'খাবারের নালি', '#cf8f85', 'গলা থেকে পাকস্থলীতে খাবার নামায়। ভয়ে গলায় দলা লাগতে পারে।', [0, 1.36, 0]),
  part('tongue', 'জিভ', '#cf7f7a', 'কথা, স্বাদ আর গেলা।', [0, 1.54, 0.06]),
  part('salivary-glands', 'লালার গ্রন্থি', '#dcae9a', 'ভয়ে লালা কমে, তাই মুখ শুকিয়ে যায়।', [0.025, 1.53, 0.04]),
  part('ears', 'কান', '#c9a08c', 'শব্দ ধরে। কানের ভেতরেই ভারসাম্যের যন্ত্র।', [0.075, 1.59, -0.01]),
  part('ureters', 'কিডনির নালি', '#d8b98f', 'কিডনি থেকে মূত্রথলিতে প্রস্রাব নামায়।', [0.04, 1, 0]),
  part('male-organs', 'পুরুষের প্রজনন অঙ্গ', '#c99384', 'নিজে থেকে দেখানো হয় না।', [0, 0.85, 0.08]),
  part('arteries-limbs', 'হাত-পায়ের ধমনি', '#c4473f', 'হৃৎপিণ্ড থেকে রক্ত বয়ে নেয়। হরমোনও এই পথে সারা শরীরে পৌঁছায়।', [0.24, 1.1, 0], { roughness: 0.45 }),
  part('veins-limbs', 'হাত-পায়ের শিরা', '#5a7396', 'রক্ত ফিরিয়ে আনে হৃৎপিণ্ডে।', [-0.24, 1.1, 0], { roughness: 0.45 }),
];

const both = (points) => [points, points.map(([x, y, z]) => [-x, y, z])];
const ARM = [[0.004, 1.5, -0.034], [0.05, 1.44, -0.045], [0.16, 1.4, -0.028], [0.2, 1.27, -0.03], [0.238, 1.1, -0.02], [0.26, 0.92, 0.01], [0.29, 0.8, 0.04]];
const LEG = [[0.004, 1.12, -0.05], [0.03, 1.0, -0.06], [0.07, 0.88, -0.05], [0.1, 0.7, -0.03], [0.1, 0.5, -0.03], [0.105, 0.3, -0.03], [0.11, 0.1, -0.03], [0.12, 0.04, 0.07]];
const SPINE = [[0.002, 1.6, -0.02], [0, 1.5, -0.035], [0, 1.36, -0.06], [0, 1.2, -0.07], [0, 1.05, -0.05]];
const VESSEL_LEG = [[0.003, 1.06, -0.014], [0.04, 0.96, -0.005], [0.08, 0.86, 0.02], [0.09, 0.6, 0.005], [0.09, 0.42, -0.035], [0.1, 0.2, -0.03], [0.11, 0.06, 0.02]];
const VESSEL_ARM = [[0.02, 1.386, 0], [0.09, 1.41, -0.005], [0.17, 1.37, -0.01], [0.21, 1.2, -0.005], [0.235, 1.07, 0.015], [0.27, 0.9, 0.03]];
export const MORE_PATHS = [
  { id: 'nerves', name: 'সারা শরীরের স্নায়ু', color: '#ffdf9a', density: 9, speed: 0.34, width: 0.0022, branches: [SPINE, ...both(ARM), ...both(LEG)] },
  { id: 'adrenaline-far', name: 'হাত-পায়ে অ্যাড্রিনালিন', color: '#ffd66b', density: 16, speed: 0.16, width: 0.0028, branches: [...both(VESSEL_ARM), ...both(VESSEL_LEG)] },
  { id: 'cortisol-far', name: 'হাত-পায়ে কর্টিসল', color: '#f2a98c', density: 14, speed: 0.07, width: 0.003, branches: [...both(VESSEL_ARM), ...both(VESSEL_LEG)] },
];
/** A hormone that rides the blood reaches the arms and legs too. */
export const FAR_OF = { adrenaline: 'adrenaline-far', cortisol: 'cortisol-far' };

export const MORE_VIEWS = {
  full: { target: [0, 0.9, 0], dir: [0.3, 0.05, 1], radius: 1.02 },
  upperhalf: { target: [0, 1.28, 0], dir: [0.32, 0.05, 1], radius: 0.5 },
};

const BRAIN = ['prefrontal', 'motor-sensory', 'parietal', 'temporal', 'occipital', 'cerebellum', 'brainstem'];
const HEART = ['heart-ventricles', 'heart-atria', 'coronary-arteries', 'great-arteries', 'pulmonary-arteries', 'great-veins'];
const MUSCLES = ['neck-shoulder-muscles', 'muscles-hip', 'muscles-thigh', 'muscles-calf-foot', 'muscles-forearm-hand', 'muscles-upper-arm', 'muscles-back', 'muscles-chest', 'muscles-belly'];
const BONES = ['skull', 'spine', 'ribcage', 'shoulder-girdle', 'pelvis', 'arm-bones', 'hand-bones', 'leg-bones', 'foot-bones'];
const ORGANS = [...HEART, 'lungs', 'liver', 'gallbladder', 'stomach', 'pancreas', 'spleen', 'bowel', 'kidneys', 'adrenals', 'ureters', 'bladder', 'thyroid', 'airways', 'gullet'];
const LIMBS = ['arteries-limbs', 'veins-limbs'];

/** Five stops, from the outside in. `ghost` is drawn like glass. */
export const STOPS = [
  { id: 'skin', name: 'চামড়া', say: 'বাইরে থেকে যেমন দেখায়।', solid: ['skin', 'lungi', 'eyes', 'irises'], ghost: [], paths: [] },
  { id: 'muscle', name: 'পেশি', say: 'যা টানটান হয়, কাঁপে, শক্ত হয়ে থাকে।', solid: [...MUSCLES, 'eyes', 'irises'], ghost: ['skin', 'skull'], paths: [] },
  { id: 'vessel', name: 'রক্ত ও স্নায়ু', say: 'হরমোন যায় রক্তে, খবর যায় স্নায়ুতে।', solid: [...HEART, ...LIMBS, ...BRAIN], ghost: ['skin'], paths: ['nerves'] },
  { id: 'organ', name: 'অঙ্গ', say: 'হৃৎপিণ্ড, ফুসফুস, লিভার, পেট, কিডনি।', solid: [...ORGANS, ...BRAIN], ghost: ['skin'], paths: [] },
  { id: 'bone', name: 'হাড়', say: 'যা সব ধরে রাখে, আর আগলে রাখে।', solid: BONES, ghost: ['skin'], paths: [] },
];

/** Never shown unless a story needs them. */
export const HIDDEN_UNLESS = ['male-organs', 'womb'];
export const GROUPS_OF = { BRAIN, HEART, MUSCLES, BONES, ORGANS, LIMBS };
