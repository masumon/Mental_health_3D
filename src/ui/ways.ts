/**
 * The picture cards under the home screen, by what they are for. A new part of the app is added here with one line and appears by itself.
 */
export interface Way {
  href: string;
  still: string;
  title: string;
  line: string;
}
export const WAYS: Record<'today' | 'look' | 'show', Way[]> = {
  today: [{ href: '#/practice', still: 'pc-breath-1', title: 'নিজে করার চর্চা', line: 'একটু একটু, রোজ' }],
  look: [
    { href: '#/topics', still: 'cover', title: 'সব বিষয়', line: 'গল্পে গল্পে' },
    { href: '#/explore', still: 'heart-1', title: 'নিজে ঘুরে দেখুন', line: 'মস্তিষ্ক, হৃৎপিণ্ড, শ্বাস' },
    { href: '#/topics/care', still: 'fv-room-5', title: 'সাহায্য ও সেরে ওঠা', line: 'কে, কোথায়, কীভাবে' },
  ],
  show: [{ href: '#/family', still: 'in-companion-4', title: 'কাছের মানুষকে দেখান', line: 'মুখে বলা কঠিন হলে' }],
};
export const picture = (id: string) => `${import.meta.env.BASE_URL}fallback/${id}.webp`;
