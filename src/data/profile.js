/* global __HAS_CV__ */
import { projectImage } from '@/lib/images'

export const profile = {
  name: 'Satria Fitra',
  fullName: 'Satria Fitra Alamsyah',
  brand: 'KASA',
  channel: 'Kasatoons', // TODO(kasa): add its TikTok, Instagram, or YouTube address to `social`.
  role: 'Frontend developer and UI/UX designer',
  intro:
    'I design the screens and write the code behind them, for web and mobile. My recent work goes from a music player to a search and rescue map.',
  facts: [
    { label: 'Based in', value: 'Cianjur, West Java' },
    { label: 'Works on', value: 'Web and mobile apps' },
    { label: 'Also makes', value: 'Design systems and logos' },
  ],
  portrait: projectImage('profile/portrait.png', { alt: 'Satria Fitra', size: [513, 716] }),
  location: 'Cianjur, West Java, Indonesia',
  timeZone: { id: 'Asia/Jakarta', label: 'UTC+7' },
  email: 'herduthaza@gmail.com',
  cv: __HAS_CV__ ? '/cv-satria-fitra.pdf' : null,
  social: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/satriafitra' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/satria-fitra-alamsyah/' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/satriafitra_/' },
  ],
}

export const about = {
  title: 'I design the screen,',
  titleVoice: 'then I build it.',
  // Short on purpose. The full profile is in career.js.
  paragraphs: [
    'I’m Satria Fitra Alamsyah, a frontend developer and UI/UX designer from Cianjur, West Java. I work as KASA, and I post animations as Kasatoons.',
    'For a year I’ve been a fullstack developer at PT Asqi Digital Innovation, mostly on the frontend.',
  ],
  services: ['UI/UX design', 'Web and mobile apps', 'Design systems', 'Logo design', 'Motion content'],
}
