/**
 * The picture cards under the home screen. A new part of the app is added here with one line and appears by itself.
 * Still to come from another branch: more of the body (`feature/body`).
 */
export interface Way { href: string; still: string; title: string; line: string }
export const WAYS: Way[] = [
  { href: '#/topics', still: 'cover', title: 'সব বিষয়', line: 'গল্পে গল্পে' },
  { href: '#/explore', still: 'heart-1', title: 'নিজে ঘুরে দেখুন', line: 'মস্তিষ্ক, হৃৎপিণ্ড, শ্বাস' },
  { href: '#/family', still: 'in-companion-4', title: 'কাছের মানুষকে দেখান', line: 'মুখে বলা কঠিন হলে' },
  { href: '#/topics/care', still: 'fv-room-5', title: 'সাহায্য ও সেরে ওঠা', line: 'কে, কোথায়, কীভাবে' },
  { href: '#/practice', still: 'pc-breath-1', title: 'নিজে করার চর্চা', line: 'একটু একটু, রোজ' },
];
export const picture = (id: string) => `${import.meta.env.BASE_URL}fallback/${id}.webp`;
