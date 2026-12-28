import { projects } from './projects'
import { vinyltab } from './vinyltab'

/** What search engines show for each page. The build also writes these into its HTML. */
export const homeMeta = {
  title: 'Satria Fitra (KASA), frontend developer and UI/UX designer',
  description:
    'Portfolio of Satria Fitra Alamsyah, known as KASA: a frontend developer and UI/UX designer in Cianjur, Indonesia, with work in React, Flutter, Go, Java, and Laravel.',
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
}

/** The projects that have a page of their own, in the order of the sitemap. */
export const projectPages = [...projects, vinyltab]
