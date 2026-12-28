import { projectPages } from './seo'

/** The full profile at /about. The home page only shows a short version. */
export const career = {
  intro:
    'I’m a frontend developer and UI/UX designer from Cianjur, West Java. I take web and mobile apps from the first screen design to working code. KASA is the name I work under, and Kasatoons is my channel for animations.',
  facts: [
    { label: 'Also known as', value: 'KASA, Kasatoons' },
    { label: 'Based in', value: 'Cianjur, West Java, Indonesia' },
    { label: 'Languages', value: 'Indonesian, Sundanese, and English' },
  ],
  // TODO(kasa): add the start and end months at Asqi, and what you built there.
  work: [
    {
      title: 'Fullstack developer, PT Asqi Digital Innovation',
      when: '1 year, mostly on the frontend',
      body: 'A software company that develops information systems for banking, local government, and education.',
    },
    {
      title: 'Frontend developer (internship), PT Aeratek Global Solution',
      when: 'June to September 2025, Cianjur',
      body: 'I designed and built an online clothing order platform, with payment screens connected to a payment gateway. I also designed the company’s logo.',
    },
  ],
  projects: projectPages.map(({ slug, name, role, summary }) => ({ name, role, summary, to: `/work/${slug}` })),
  skills: [
    { title: 'Code', body: 'JavaScript, TypeScript, Java, Go, PHP, and Dart, with React, Flutter, Laravel, and Tailwind CSS.' },
    { title: 'Design', body: 'Figma and Adobe Illustrator, for interfaces, design systems, and logos.' },
    { title: 'Animation', body: 'Remotion and AI, for product marketing and social media.' },
  ],
  education: [
    {
      title: 'SMK Negeri 1 Cianjur (SMKN 1 Cianjur)',
      when: 'Started June 2023', // TODO(kasa): add the year you graduated.
      body: 'Software Engineering at a vocational high school, with a vocational competency certificate (Ujikom) in the same field.',
    },
  ],
}
