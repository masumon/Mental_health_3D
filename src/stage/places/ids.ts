/** Kept apart from the places themselves, so checking a lesson does not load any 3D code. */
export const PLACE_IDS = ['mess', 'tong', 'stall', 'chamber', 'bus'] as const;
export type PlaceId = (typeof PLACE_IDS)[number];
export const WHO = ['mitu', 'rafi', 'khala', 'chacha', 'daktar', 'rakib', 'tanvir'] as const;
export type Who = (typeof WHO)[number];
