import { dependencies, devDependencies } from '../../package.json'
import { logo } from './skills'

const version = (name) => (dependencies[name] ?? devDependencies[name])?.replace(/^\D+/, '')

/** What this site is built with, and what each part does here. Versions come from package.json. */
export const stack = [
  {
    name: 'React',
    logo: logo('react'),
    kind: 'Interface framework',
    version: version('react'),
    use: 'Every section you scroll past is a React component, from the hero to the beat maker further down.',
  },
  {
    name: 'Tailwind CSS',
    logo: logo('tailwind'),
    kind: 'Styling framework',
    version: version('tailwindcss'),
    use: 'Sets the spacing, type, and color. Dark mode, light mode, and each project’s own palette change one small set of color values.',
  },
  {
    name: 'GSAP',
    logo: logo('gsap'),
    kind: 'Animation library',
    version: version('gsap'),
    use: 'Runs the monitor zoom, the headings that rise line by line, and the KASA letters that stretch.',
  },
  {
    name: 'React Router',
    logo: logo('react-router'),
    kind: 'Page routing',
    version: version('react-router'),
    use: 'Opens the case studies without reloading the site, and puts you back where you were when you return.',
  },
  {
    name: 'Vite',
    logo: logo('vite'),
    kind: 'Build tool',
    version: version('vite'),
    use: 'Bundles the site for release. The case study code is split off, so it only loads when you open one.',
  },
  {
    name: 'Lenis',
    kind: 'Smooth scrolling',
    version: version('lenis'),
    use: 'Evens out mouse wheel scrolling. It stays off when your system asks for less motion.',
  },
  {
    name: 'Web Audio',
    kind: 'Built into the browser',
    version: null,
    use: 'Makes every sound in the beat maker below from scratch. There are no audio files on this site.',
  },
  {
    name: 'Playwright',
    logo: logo('playwright'),
    kind: 'Automated tests',
    version: version('@playwright/test'),
    use: 'Opens every page on a phone and a desktop size, in dark and light, and checks that nothing broke.',
  },
]
