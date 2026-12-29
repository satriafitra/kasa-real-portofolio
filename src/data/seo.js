import { akvascan } from './akvascan'
import { projects } from './projects'
import { toonpath } from './toonpath'
import { vinyltab } from './vinyltab'

/** What search engines show for each page. The build also writes these into its HTML. */
export const homeMeta = {
  title: 'Satria Fitra Alamsyah (KASA), frontend developer and UI/UX designer',
  description:
    'Portfolio of Satria Fitra Alamsyah, known as KASA: a frontend developer and UI/UX designer in Indonesia who also makes animations as Kasatoons.',
}

export const aboutMeta = {
  title: 'About Satria Fitra Alamsyah (KASA), developer and designer',
  description:
    'Satria Fitra Alamsyah, known as KASA, is a frontend developer and UI/UX designer from Indonesia. Work at PT Asqi Digital Innovation, projects, skills, and education.',
}

export const projectMeta = {
  kasatune: {
    title: 'Kasatune, a web music player by Satria Fitra',
    description:
      'Kasatune is a web music player with synced lyrics, playlists, and charts from Indonesia and the world. Fullstack work by Satria Fitra in React, TypeScript, and Go.',
  },
  qrsar: {
    title: 'QRSAR public landing page | Satria Fitra',
    description:
      'Satria Fitra worked as a fullstack developer on the public landing page of QRSAR, the search and rescue operations information system of Basarnas in Indonesia.',
  },
  vinyltab: {
    title: 'VinylTab, a music store cashier app | Satria Fitra',
    description:
      'VinylTab is a cashier app and online shop for music gear stores, made with React and Tailwind CSS. See the shop, the order page, and the cashier screen.',
  },
  akvascan: {
    title: 'AkvaScan, QR attendance for schools | Satria Fitra',
    description:
      'AkvaScan is a school attendance app: students scan a QR code in an Expo app, and teachers and admins follow along on the web in React. See both apps.',
  },
  toonpath: {
    title: 'Toonpath, a quiz app design | Satria Fitra',
    description:
      'Toonpath is a UI/UX design by Satria Fitra for a mobile quiz app, with paths of levels, duels, group games, and an egg that hatches as students learn.',
  },
}

/** The projects that have a page of their own, in the order of the sitemap. */
export const projectPages = [...projects, vinyltab, akvascan, toonpath]
