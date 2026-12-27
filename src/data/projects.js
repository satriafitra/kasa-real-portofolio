import { projectImage } from '@/lib/images'

const DESKTOP = [2560, 1440]
const MOBILE = [1170, 2532]

/**
 * Add a project by adding an object here. Screenshots go in
 * src/assets/projects/<slug>/. Fields left as null or [] are not shown.
 *
 * tone:   'dark' or 'light', whichever matches `surface`
 * layout: 'portrait' puts the phone screenshot beside the highlights on the home
 *         page, 'wide' puts the first detail image above them
 * shape:  'K', 'A', or 'S', the letter behind the monitor
 */
export const projects = [
  {
    slug: 'kasatune',
    name: 'Kasatune',
    summary: 'A web music player with synced lyrics, playlists, and charts from Indonesia and the rest of the world.',
    role: null, // TODO(kasa)
    year: null, // TODO(kasa)
    stack: [], // TODO(kasa)
    url: 'https://kasatune.vercel.app/',
    urlNote: 'Sign-in required',
    surface: '#0A0A0B',
    ink: '#FFF4EA',
    tone: 'dark',
    layout: 'portrait',
    shape: 'K',
    images: {
      desktop: projectImage('kasatune/desktop.png', {
        alt: 'The Kasatune start page: a row of album covers beside the form to log in',
        size: DESKTOP,
      }),
      mobile: projectImage('kasatune/mobile.png', {
        alt: 'Kasatune on a phone: recent songs, the number one in Indonesia, charts, and the player bar',
        caption: 'Home on a phone, with the player bar above the menu',
        size: MOBILE,
      }),
      // TODO(kasa): add detail-lyrics.png and detail-charts.png. They stay hidden until then.
      details: [
        projectImage('kasatune/detail-lyrics.png', {
          alt: 'Synced lyrics in Kasatune',
          caption: 'Synced lyrics',
          size: DESKTOP,
        }),
        projectImage('kasatune/detail-charts.png', {
          alt: 'Charts in Kasatune',
          caption: 'Charts for Indonesia and the world',
          size: DESKTOP,
        }),
      ],
    },
    highlights: [
      { title: 'Lyrics in time with the song', body: 'Synced lyrics move along with whatever is playing.' },
      {
        title: 'A player that stays put',
        body: 'The player bar floats above the page, so the current song is within reach while you browse.',
      },
      {
        title: 'A library of your own',
        body: 'Liked songs, playlists, artists, and a queue, plus stats on how much you listen.',
      },
      { title: 'Charts at home and abroad', body: 'One chart for Indonesia, one for the world.' },
    ],
    features: ['Synced lyrics', 'Queue', 'Liked songs', 'Playlists', 'Artists', 'Listening stats', 'Charts', 'Live Sync', 'Search'],
    problem: null, // TODO(kasa): what problem does Kasatune solve?
    decisions: [], // TODO(kasa): [{ title, body }], including the hardest part you built
    note: null,
  },
  {
    slug: 'qrsar',
    name: 'QRSAR',
    summary:
      "Quick Response Search and Rescue, the operations information system of Basarnas, Indonesia’s search and rescue agency.",
    role: null, // TODO(kasa): the exact part you worked on
    year: null, // TODO(kasa)
    stack: [], // TODO(kasa)
    url: 'https://qrsar.basarnas.go.id/',
    urlNote: null,
    surface: '#FFFFFF',
    ink: '#0B2A45',
    tone: 'light',
    layout: 'wide',
    shape: 'S',
    images: {
      // Blur or crop out anything that identifies people in an incident.
      desktop: projectImage('qrsar/desktop.png', {
        alt: 'The QRSAR map page: search and rescue operations across Indonesia, with a button for map layers',
        size: DESKTOP,
      }),
      // TODO(kasa): add mobile.png and detail-layers.png. They stay hidden until then.
      mobile: projectImage('qrsar/mobile.png', { alt: 'QRSAR on a phone', caption: 'On a phone', size: MOBILE }),
      details: [
        projectImage('qrsar/detail-map.png', {
          alt: 'Close-up of the QRSAR map, with markers grouped by area across Indonesia',
          caption: 'Operations map, drawn with Leaflet on OpenStreetMap data',
          size: DESKTOP,
        }),
        projectImage('qrsar/detail-layers.png', {
          alt: 'Data layers in QRSAR',
          caption: 'Data layers from other agencies',
          size: DESKTOP,
        }),
      ],
    },
    highlights: [
      {
        title: 'One map for the whole country',
        body: 'Search and rescue operations across Indonesia sit on a single map, with filters to narrow them down.',
      },
      {
        title: 'Official data in the same view',
        body: "Distress alerts share the map with layers from Indonesia’s weather, disaster, and geospatial agencies: BMKG, BNPB, and BIG.",
      },
      {
        title: 'Public access and an internal portal',
        body: 'Anyone can open the public side. Staff have a portal of their own.',
      },
      { title: 'A direct line to 115', body: "An emergency button for 115, the agency’s emergency number." },
    ],
    features: ['Operations map', 'Distress alerts', 'BMKG, BNPB, and BIG layers', 'Filters', 'Public access', 'Internal portal', '115 emergency button'],
    problem: null, // TODO(kasa)
    decisions: [], // TODO(kasa)
    note: 'QRSAR belongs to Basarnas. This page is part of a personal portfolio and does not speak for the agency.',
  },
]

/**
 * Smaller projects, listed by name on the home page. The section is hidden while
 * this is empty.
 *
 * { name, url, role, year, summary, image: projectImage('<slug>/cover.png', { alt, size: [2560, 1440] }) }
 */
export const moreWork = [] // TODO(kasa)

export const findProject = (slug) => projects.find((project) => project.slug === slug)

export const nextProject = (slug) => {
  const index = projects.findIndex((project) => project.slug === slug)
  return projects[(index + 1) % projects.length]
}
