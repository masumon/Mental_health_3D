/** The three times of day. Each one also sets the colours of the whole interface (see styles.css). */
export type WorldName = 'dawn' | 'dusk' | 'night';
export interface Palette {
  top: string;
  mid: string;
  horizon: string;
  sun: string;
  cloud: string;
  hills: [string, string, string];
  mist: string;
  deep: string;
  petal: string;
  petalTip: string;
  leaf: string;
  reed: string;
  mote: string;
  sunDir: [number, number, number];
  sunPower: number;
  light: number;
  stars: number;
}
export const PALETTES: Record<WorldName, Palette> = {
  dawn: {
    top: '#8fb4bb',
    mid: '#bcd0cb',
    horizon: '#f3dfc6',
    sun: '#ffdfae',
    cloud: '#fbeede',
    hills: ['#a9bfbd', '#86a5a1', '#5f8781'],
    mist: '#ecdfcd',
    deep: '#5d8b88',
    petal: '#f3d9dc',
    petalTip: '#dd9fae',
    leaf: '#5d8a63',
    reed: '#6c8a66',
    mote: '#fff3d8',
    sunDir: [0.12, 0.17, -1],
    sunPower: 1,
    light: 1,
    stars: 0,
  },
  dusk: {
    top: '#46527a',
    mid: '#8b7592',
    horizon: '#eab58d',
    sun: '#ffc78f',
    cloud: '#e7b3a0',
    hills: ['#8f7f96', '#6b6a86', '#474f6b'],
    mist: '#d9a68c',
    deep: '#3f4d68',
    petal: '#f2cfd0',
    petalTip: '#cf8899',
    leaf: '#4c6f5f',
    reed: '#4e5a58',
    mote: '#ffe0b0',
    sunDir: [0.1, 0.135, -1],
    sunPower: 0.9,
    light: 0.8,
    stars: 0,
  },
  night: {
    top: '#142433',
    mid: '#1e3a48',
    horizon: '#446a72',
    sun: '#e6eee6',
    cloud: '#4a6b74',
    hills: ['#35565f', '#28454e', '#1b323a'],
    mist: '#4a7078',
    deep: '#142c36',
    petal: '#dfe3ea',
    petalTip: '#a9a6c9',
    leaf: '#335a4e',
    reed: '#1f3a3a',
    mote: '#dcefb0',
    sunDir: [0.13, 0.125, -1],
    sunPower: 0.7,
    light: 0.55,
    stars: 1,
  },
};
