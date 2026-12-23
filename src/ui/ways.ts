/**
 * The picture cards under the home screen. A new part of the app is added here with one line and appears by itself.
 * Still to come from other branches: help and recovery (`feature/care`), more of the body (`feature/body`).
 */
export interface Way { href: string; still: string; title: string; line: string }
export const WAYS: Way[] = [
  { href: '#/topics', still: 'cover', title: 'সব বিষয়', line: 'গল্পে গল্পে' },
  { href: '#/explore', still: 'heart-1', title: 'নিজে ঘুরে দেখুন', line: 'মস্তিষ্ক, হৃৎপিণ্ড, শ্বাস' },
  { href: '#/family', still: 'in-companion-4', title: 'কাছের মানুষকে দেখান', line: 'মুখে বলা কঠিন হলে' },
];
export const picture = (id: string) => `${import.meta.env.BASE_URL}fallback/${id}.webp`;
