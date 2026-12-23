import type { FigureLook } from './Figure';
import type { Who } from './places/ids';

/**
 * Children and teenagers who have no figure of their own yet. Each wears the figure of a grown person, made smaller, with a larger head
 * for the body and a slimmer trunk, in other colours. When `tools/people` has built a real one, delete the line: the file with that name is used.
 */
export const BORROWED: Partial<Record<Who, { from: Who; look: FigureLook }>> = {
  // Seven years old. About 1.18 m tall; the head of a child is nearly as large as that of a grown person.
  tuni: { from: 'tuli', look: { young: { size: 0.74, head: 1.22, slim: 0.84 }, tint: { cloth: '#ffb9a4', scarf: '#ffd9b0' } } },
  // Eight, in a school shirt.
  tutul: { from: 'rafi', look: { young: { size: 0.75, head: 1.2, slim: 0.82 }, tint: { cloth: '#ffffff', pants: '#7e8fb8' } } },
  // Thirteen to seventeen.
  meem: { from: 'shiuli', look: { young: { size: 0.93, head: 1.05, slim: 0.92 }, tint: { cloth: '#b9d8ff', scarf: '#ffffff' } } },
  raju: { from: 'imran', look: { young: { size: 0.92, head: 1.05, slim: 0.9 }, tint: { cloth: '#ffe0a8' } } },
  arko: { from: 'rafi', look: { young: { size: 0.96, head: 1.03, slim: 0.93 }, tint: { cloth: '#fff4e2', pants: '#8f9cc0' } } },
  nusrat: { from: 'mitu', look: { young: { size: 0.97, head: 1.03, slim: 0.95 }, tint: { cloth: '#a9c8ff', scarf: '#f4f4ff' } } },
  // Boys and girls of the same class.
  shihab: { from: 'rakib', look: { young: { size: 0.97, head: 1.03, slim: 0.95 }, tint: { cloth: '#e8ecff' } } },
  nayeem: { from: 'sohel', look: { young: { size: 0.95, head: 1.04, slim: 0.93 }, tint: { cloth: '#fff1d6' } } },
  labib: { from: 'imran', look: { young: { size: 0.94, head: 1.04, slim: 0.92 }, tint: { cloth: '#e4ffe9', hair: '#d8c8b8' } } },
  jui: { from: 'nabila', look: { young: { size: 0.95, head: 1.04, slim: 0.94 }, tint: { cloth: '#a9c8ff', scarf: '#f4f4ff' } } },
  // The friend who comes and stands beside him.
  himel: { from: 'tanvir', look: { young: { size: 0.95, head: 1.04, slim: 0.93 }, tint: { cloth: '#dcecff' } } },
  // Thirteen, in the white shirt of a village school; and a girl of his class.
  sajib: { from: 'rafi', look: { young: { size: 0.92, head: 1.06, slim: 0.88 }, tint: { cloth: '#ffffff', pants: '#5f6f9c' } } },
  moni: { from: 'mitu', look: { young: { size: 0.92, head: 1.05, slim: 0.92 }, tint: { cloth: '#9fc3ee', scarf: '#ffffff' } } },
  // Seven, and learns slowly; the same boy at three; and his sister of ten, who saw first how he learns.
  roton: { from: 'rafi', look: { young: { size: 0.74, head: 1.22, slim: 0.83 }, tint: { cloth: '#ffe08a', pants: '#8a7a6a' } } },
  chotoroton: { from: 'rafi', look: { young: { size: 0.6, head: 1.36, slim: 0.86 }, tint: { cloth: '#ffc9a0', pants: '#7e9ab0' } } },
  jhumur: { from: 'tuli', look: { young: { size: 0.83, head: 1.14, slim: 0.86 }, tint: { cloth: '#a8dcd0', scarf: '#f7e3b8' } } },
  // Seven, talks all day at home and cannot at school; and a boy of eight whose words stick.
  toya: { from: 'tuli', look: { young: { size: 0.74, head: 1.22, slim: 0.83 }, tint: { cloth: '#a9c8f2', scarf: '#ffffff' } } },
  samir: { from: 'rafi', look: { young: { size: 0.76, head: 1.2, slim: 0.84 }, tint: { cloth: '#f7f7ff', pants: '#5f7fa8' } } },
  // Nineteen: grown, only thinner.
  sakib: { from: 'imran', look: { young: { size: 1, head: 1, slim: 0.95 }, tint: { cloth: '#b8c4d8', pants: '#a8b0b8' } } },
  // Fifteen, in a plain cotton kameez.
  shefali: { from: 'shiuli', look: { young: { size: 0.94, head: 1.045, slim: 0.92 }, tint: { cloth: '#ffd2a0', scarf: '#fff0d8' } } },
  // Twelve, and nine: the two children far from home. He wears a grown man's figure made small, in white.
  parul: { from: 'moyna', look: { young: { size: 0.88, head: 1.1, slim: 0.87 }, tint: { cloth: '#ffd9c0', scarf: '#ffe9d0' } } },
  yusuf: { from: 'sohel', look: { young: { size: 0.79, head: 1.18, slim: 0.83 }, tint: { cloth: '#fffbe8' } } },
  // Grown, but not built yet: the teacher who walks the row at night.
  hujur: { from: 'imam', look: { tint: { cloth: '#dfeaf4' } } },
  // Eight, a girl whose parents now live in two houses.
  titli: { from: 'tuli', look: { young: { size: 0.76, head: 1.2, slim: 0.85 }, tint: { cloth: '#a9d8ff', scarf: '#dff0ff' } } },
  // One yard, two doors: the two wives and the husband wear figures of grown people in other colours; the girl is ten, her brother six.
  sajeda: { from: 'jamila', look: { tint: { cloth: '#ffd9b8', scarf: '#ffd9b8' } } },
  // Tuni's mother.
  tunirma: { from: 'laboni', look: { tint: { cloth: '#ffd3a8', scarf: '#ffe9c9' } } },
  kajol: { from: 'laboni', look: { tint: { cloth: '#ffc2d2', scarf: '#ffe2c4' } } },
  motin: { from: 'karim', look: { tint: { cloth: '#dbe6f4' } } },
  jhuma: { from: 'moyna', look: { young: { size: 0.82, head: 1.15, slim: 0.85 }, tint: { cloth: '#ffe3a0', scarf: '#fff0d0' } } },
  shanto: { from: 'rakib', look: { young: { size: 0.68, head: 1.26, slim: 0.82 }, tint: { cloth: '#c9f0d0' } } },
  // Thirty-two and thirty, grown and unmarried: cousins at the same wedding.
  masud: { from: 'arif', look: { tint: { cloth: '#e9dcc0' } } },
  keya: { from: 'salma', look: { tint: { cloth: '#bfe0d2', scarf: '#ffe6b8' } } },
  // Nineteen, Sakib's old friend.
  emon: { from: 'tanvir', look: { young: { size: 1, head: 1, slim: 0.95 }, tint: { cloth: '#cfe3b4', pants: '#8c8a86' } } },
  // About fifty, a tailor who lost his right leg below the knee.
  hashem: { from: 'pahara', look: { lost: 'R', tint: { cloth: '#cfe0ff', pants: '#b9b4c4' } } },
  // Twenty-nine, her husband has worked abroad for four years; he, their girl of five, and a neighbour who has been through it.
  asma: { from: 'salma', look: { tint: { cloth: '#ffd0b4', scarf: '#ffe7c2' } } },
  jasim: { from: 'badol', look: { tint: { cloth: '#a9c4e4' } } },
  pakhi: { from: 'tuli', look: { young: { size: 0.66, head: 1.28, slim: 0.85 }, tint: { cloth: '#ffd27a', scarf: '#ffe8b8' } } },
  bilkis: { from: 'jamila', look: { tint: { cloth: '#c4e0c0' } } },
};
