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
  // TODO(kasa): add your dates and projects at Asqi, and check that these paragraphs describe how you really work.
  paragraphs: [
    'I’m Satria Fitra Alamsyah, a UI/UX designer and frontend developer from Cianjur, West Java. I like handling both halves of a product: how a screen looks, and how it behaves once someone starts clicking.',
    'KASA is the name I work under. Kasatoons is me too: it’s the channel where I post my animations.',
    'I have worked for a year as a fullstack developer at PT Asqi Digital Innovation, a software company, and I lean toward the frontend. I have also taken fullstack projects from the screen to the server, with React in front and Go, Java, or Laravel behind it.',
    'I think in design systems. Type, color, spacing, and components get their rules first, so the tenth screen is as consistent as the first one.',
  ],
  services: [
    { title: 'UI/UX design', body: 'Layouts, flows, and the states in between: empty, loading, and gone wrong.' },
    { title: 'Web and mobile apps', body: 'Interfaces built in React and Flutter that follow the design on a phone and on a wide screen.' },
    { title: 'Design systems', body: 'One set of colors, type, and components that a whole product can share.' },
    { title: 'Logo design', body: 'Marks drawn as vectors in Adobe Illustrator.' },
    { title: 'Motion content', body: 'Animations made with Remotion and AI, for product marketing and social media.' },
  ],
}
