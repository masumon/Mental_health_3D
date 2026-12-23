/** Kept apart from the places themselves, so checking a lesson does not load any 3D code. */
export const PLACE_IDS = ['mess', 'tong', 'stall', 'chamber', 'bus', 'uthan', 'raat', 'aal', 'campus', 'ghor', 'bela', 'shopno', 'khat', 'khata', 'kone', 'bhara', 'ghupchi', 'rodela', 'kol', 'mor', 'baranda', 'nishi', 'brishti', 'sokal', 'bazar', 'dokan'] as const;
export type PlaceId = (typeof PLACE_IDS)[number];
export const WHO = ['mitu', 'rafi', 'khala', 'chacha', 'daktar', 'rakib', 'tanvir', 'rahima', 'shiuli', 'karim', 'pahara', 'nabila', 'tithi', 'sohel', 'moyna', 'dadi', 'tuli', 'jamila', 'imran', 'tania', 'arif', 'salma', 'shashuri', 'mim', 'nazma', 'selim', 'kamal', 'runa', 'imam'] as const;
export type Who = (typeof WHO)[number];
