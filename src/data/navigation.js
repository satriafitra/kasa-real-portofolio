import { moreWork, projects } from './projects'

// `section` is the id of the matching section on the home page.
export const navigation = [
  { label: 'Home', to: '/', section: 'home' },
  { label: 'Work', to: '/#work', section: 'work' },
  { label: 'About', to: '/#about', section: 'about' },
  { label: 'Contact', to: '/#contact', section: 'contact' },
]

export const footer = {
  lead: 'Frontend developer and UI/UX designer in Cianjur, West Java.',
  body: 'I work on web and mobile apps, design systems, and logos.',
  pages: [
    ...navigation.map(({ label, to }) => ({ label, to })),
    { label: 'Tools behind this site', to: '/#stack' },
    { label: 'KASA beat maker', to: '/#play' },
  ],
  projects: [
    ...projects.map(({ name, slug }) => ({ label: name, to: `/work/${slug}` })),
    ...(moreWork.length ? [{ label: 'More projects', to: '/#more' }] : []),
  ],
  colophon: 'Built with React, Tailwind CSS, and GSAP. Set in Archivo and Playfair Display.',
}
