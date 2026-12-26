import type { WorldName } from '../world/palettes';

/** How dark the shade on pictures and the 3D view is, 0 to 0.5, for one choice of brightness. */
export const shadeOf = (light: number) => (1 - light) * 1.1;

/** The ground may follow, but never so far that words on it become hard to read: 8% in daylight, up to 30% in the dark. */
export const groundOf = (light: number, world: WorldName) => 1 - ((1 - light) / 0.45) * (world === 'dawn' ? 0.08 : 0.3);

export const darker = (hex: string, by: number) =>
  `#${[1, 3, 5]
    .map((i) =>
      Math.round(parseInt(hex.slice(i, i + 2), 16) * by)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;

/** The plain grounds that words stand on. The colours of help and of the buttons are not among them. */
export const GROUNDS = ['--bg', '--surface', '--surface-2'] as const;
