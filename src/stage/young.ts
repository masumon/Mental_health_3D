import type { FigureLook } from './Figure';
import type { Who } from './places/ids';

/**
 * People who have no figure of their own yet. Each wears the figure of somebody else in other colours; `young` makes it smaller, with a
 * larger head for the body and a slimmer trunk. When `tools/people` has built a real one, delete the line: the file with that name is used.
 * Every child and teenager under eighteen has a body of their own; those left here are grown.
 */
export const BORROWED: Partial<Record<Who, { from: Who; look: FigureLook }>> = {
  // Nineteen: grown, only thinner.
  sakib: { from: 'imran', look: { young: { size: 1, head: 1, slim: 0.95 }, tint: { cloth: '#b8c4d8', pants: '#a8b0b8' } } },
  // Grown, but not built yet: the teacher who walks the row at night.
  hujur: { from: 'imam', look: { tint: { cloth: '#dfeaf4' } } },
  // One yard, two doors: the two wives and the husband.
  sajeda: { from: 'jamila', look: { tint: { cloth: '#ffd9b8', scarf: '#ffd9b8' } } },
  // Tuni's mother.
  tunirma: { from: 'laboni', look: { tint: { cloth: '#ffd3a8', scarf: '#ffe9c9' } } },
  kajol: { from: 'laboni', look: { tint: { cloth: '#ffc2d2', scarf: '#ffe2c4' } } },
  motin: { from: 'karim', look: { tint: { cloth: '#dbe6f4' } } },
  // Thirty-two and thirty, grown and unmarried: cousins at the same wedding.
  masud: { from: 'arif', look: { tint: { cloth: '#e9dcc0' } } },
  keya: { from: 'salma', look: { tint: { cloth: '#bfe0d2', scarf: '#ffe6b8' } } },
  // Nineteen, Sakib's old friend.
  emon: { from: 'tanvir', look: { young: { size: 1, head: 1, slim: 0.95 }, tint: { cloth: '#cfe3b4', pants: '#8c8a86' } } },
  // About fifty, a tailor who lost his right leg below the knee.
  hashem: { from: 'pahara', look: { lost: 'R', tint: { cloth: '#cfe0ff', pants: '#b9b4c4' } } },
  // Twenty-nine, her husband has worked abroad for four years; he, and a neighbour who has been through it.
  asma: { from: 'salma', look: { tint: { cloth: '#ffd0b4', scarf: '#ffe7c2' } } },
  jasim: { from: 'badol', look: { tint: { cloth: '#a9c4e4' } } },
  bilkis: { from: 'jamila', look: { tint: { cloth: '#c4e0c0' } } },
};
