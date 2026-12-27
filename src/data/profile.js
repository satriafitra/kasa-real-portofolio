/* global __HAS_CV__ */

export const profile = {
  name: 'Satria Fitra',
  brand: 'KASA',
  intro:
    "I’m a frontend developer. I build web interfaces under the name KASA, from a music player to a search and rescue map.",
  location: 'Cianjur, West Java, Indonesia',
  email: 'herduthaza@gmail.com',
  cv: __HAS_CV__ ? '/cv-satria-fitra.pdf' : null, // TODO(kasa): add public/cv-satria-fitra.pdf
  social: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/satriafitra' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/satria-fitra-alamsyah/' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/satriafitra_/' },
  ],
}

export const about = {
  title: 'I design the screen, then I build it.',
  // TODO(kasa): check that these paragraphs describe how you really work.
  paragraphs: [
    "I’m Satria, a UI/UX designer and frontend developer from Cianjur, West Java. I work on web and mobile apps, and I like handling both halves: how a screen looks and how it behaves in the browser.",
    'I think in design systems. Type, color, spacing, and components get their rules first, so the tenth screen is as consistent as the first one.',
    'I also draw logos in Adobe Illustrator. The KASA name on this site is where the design work and the code meet.',
  ],
  // TODO(kasa): complete the list of tools.
  lists: [
    { title: 'What I do', items: ['UI/UX design', 'Web and mobile apps', 'Design systems', 'Logo design'] },
    { title: 'What I use', items: ['React', 'Vite', 'Adobe Illustrator'] },
  ],
  photo: null, // TODO(kasa): optional portrait
}
