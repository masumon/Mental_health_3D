const P: Record<string, string> = {
  play: 'M8 5.5v13l11-6.5z',
  pause: 'M8 5.5v13M16 5.5v13',
  next: 'M6 6l8 6-8 6zM18 6v12',
  prev: 'M18 6l-8 6 8 6zM6 6v12',
  replay: 'M5 12a7 7 0 1 0 2.2-5.1M5 4v4h4',
  volume: 'M4 10v4h3l5 4V6L7 10zM15.5 9.5a3.6 3.6 0 0 1 0 5M18 7a7 7 0 0 1 0 10',
  mute: 'M4 10v4h3l5 4V6L7 10zM16 10l4.5 4.5M20.5 10L16 14.5',
  layers: 'M12 4l8 4.2-8 4.3-8-4.3zM4.5 12.2l7.5 4 7.5-4M4.5 16l7.5 4 7.5-4',
  reset: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5M12 10.5v3M10.5 12h3',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  close: 'M6 6l12 12M18 6L6 18',
  back: 'M14.5 5.5L8 12l6.5 6.5',
  settings: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.8v4.4M9 14.8v4.4',
  captions: 'M4 6h16v12H4zM7.5 14.5h4M14 14.5h2.5M7.5 11h2M12 11h4.5',
  emergency: 'M12 4l8.5 15.5h-17zM12 10v4.5M12 17v.4',
  phone: 'M6 4h3l1.6 4.3-2 1.5a12 12 0 0 0 5.6 5.6l1.5-2L20 15v3a2 2 0 0 1-2.2 2A15.8 15.8 0 0 1 4 6.2 2 2 0 0 1 6 4z',
  eye: 'M3 12s3.4-6 9-6 9 6 9 6-3.4 6-9 6-9-6-9-6zM12 14.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2z',
  calendar: 'M4.5 6h15v13.5h-15zM4.5 10h15M8.5 3.8v4M15.5 3.8v4',
  leaf: 'M5 19C5 10 10 5 19 5c0 9-5 14-14 14zM5 19l7.5-7.5',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  talk: 'M4 5.5h16v10.5h-9L7 19.5V16H4zM8 9.5h8M8 12.5h5',
  doctor: 'M4.5 19.5v-9L12 5l7.5 5.5v9zM12 10.5v5M9.5 13h5',
  together: 'M8.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16.5 11.5a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8zM3 19c0-3.4 2.4-5.4 5.5-5.4S14 15.600 14 19M15.500 14c2.900-.3 5.500 1.500 5.500 4.500',
  sound: 'M9 18V6l10-2v11M9 18a2.600 2.600 0 1 1-5.200 0A2.600 2.600 0 0 1 9 18zM19 15a2.600 2.600 0 1 1-5.200 0 2.600 2.600 0 0 1 5.200 0z',
  nosound: 'M9 18V6l10-2v11M9 18a2.600 2.600 0 1 1-5.200 0A2.600 2.600 0 0 1 9 18zM4 4l16 16',
  check: 'M5 12.5l4.5 4.5L19 7.5',
};
export type IconName = keyof typeof P;
export const Icon = ({ name, fill = false }: { name: string; fill?: boolean }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={P[name]} />
  </svg>
);
