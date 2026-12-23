/** Kept apart from the places themselves, so checking a lesson does not load any 3D code. */
export const PLACE_IDS = ['mess', 'tong', 'stall', 'chamber', 'bus', 'uthan', 'raat', 'aal', 'campus', 'ghor', 'bela', 'shopno', 'khat', 'khata', 'kone', 'bhara', 'ghupchi', 'rodela', 'kol', 'mor', 'baranda', 'nishi', 'tuni'] as const;
export type PlaceId = (typeof PLACE_IDS)[number];
export const WHO = ['mitu', 'rafi', 'khala', 'chacha', 'daktar', 'rakib', 'tanvir', 'rahima', 'shiuli', 'karim', 'pahara', 'nabila', 'tithi', 'sohel', 'moyna', 'dadi', 'tuli', 'jamila', 'imran', 'tania', 'arif', 'salma', 'shashuri', 'mim',
  // Younger people, for now in the figures of grown ones: see young.ts.
  'tuni', 'tutul', 'meem', 'raju', 'arko', 'nusrat', 'shihab', 'nayeem', 'labib', 'jui', 'sakib'] as const;
export type Who = (typeof WHO)[number];
