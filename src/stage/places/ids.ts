/** Kept apart from the places themselves, so checking a lesson does not load any 3D code. */
export const PLACE_IDS = ['mess', 'tong', 'stall', 'chamber', 'bus', 'uthan', 'raat', 'aal', 'campus', 'ghor', 'bela', 'shopno', 'khat', 'khata', 'kone', 'bhara', 'ghupchi', 'rodela', 'kol', 'mor', 'baranda', 'nishi', 'akika', 'sanjh', 'ranna', 'bikel', 'boighor', 'badh', 'brishti', 'sokal', 'atur', 'bhor', 'tuni', 'dawa', 'shekal', 'chhauni', 'heshel', 'nishut', 'bidesh', 'bojha', 'ghat', 'sondhya', 'porar', 'maath'] as const;
export type PlaceId = (typeof PLACE_IDS)[number];
export const WHO = ['mitu', 'rafi', 'khala', 'chacha', 'daktar', 'rakib', 'tanvir', 'rahima', 'shiuli', 'karim', 'pahara', 'nabila', 'tithi', 'sohel', 'moyna', 'dadi', 'tuli', 'jamila', 'imran', 'tania', 'arif', 'salma', 'shashuri', 'mim', 'nazma', 'selim', 'tuni', 'tutul', 'meem', 'raju', 'arko', 'nusrat', 'shihab', 'nayeem', 'labib', 'jui', 'sakib', 'himel'] as const;
export type Who = (typeof WHO)[number];
