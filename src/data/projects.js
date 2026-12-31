import { projectImage } from '@/lib/images'
import { akvascan } from './akvascan'
import { toonpath } from './toonpath'
import { vinyltab } from './vinyltab'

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
    role: 'Fullstack developer',
    year: null, // TODO(kasa)
    stack: ['React', 'TypeScript', 'Go'],
    url: 'https://kasatune.vercel.app/',
    urlNote: 'Sign-in required',
    surface: '#0A0A0B',
    ink: '#FFF4EA',
    tone: 'dark',
    layout: 'portrait',
    shape: 'K',
    images: {
      desktop: projectImage('kasatune/desktop.png', {
        alt: 'The Kasatune home page: a turntable playing Dracula by Tame Impala in a pale blue panel, beside the number one song in Indonesia',
        size: DESKTOP,
      }),
      mobile: projectImage('kasatune/mobile.png', {
        alt: 'The Kasatune player on a phone: a record on a turntable, the song Teh Hijau by Tulus, and the covers of the next six songs',
        caption: 'Pick a cover, and the whole phone changes color',
        size: MOBILE,
      }),
      details: [
        projectImage('kasatune/detail-album.png', {
          alt: 'The album In Rainbows by Radiohead in Kasatune, shown as a record coming out of its sleeve, above its songs',
          caption: 'An album comes out of its sleeve like a record',
          size: DESKTOP,
        }),
        projectImage('kasatune/detail-artist.png', {
          alt: 'The page of Tame Impala in Kasatune, with the most played songs and a red player',
          caption: 'A red cover makes a red player',
          size: DESKTOP,
        }),
        projectImage('kasatune/detail-genres.png', {
          alt: 'The search page of Kasatune: a large search line, and a list of genres from pop to metal',
          caption: 'For when no song comes to mind',
          size: DESKTOP,
        }),
      ],
    },
    overview:
      'Kasatune is a music player for the browser, built around a turntable. The cover becomes the record, the arm follows the song, and the player takes its color from the artwork.',
    highlights: [
      {
        title: 'A turntable that works',
        body: 'The record turns while the song plays. Drag the arm to move through it.',
      },
      {
        title: 'A color for every song',
        body: 'The player picks its color from the cover, and keeps the text easy to read on it.',
      },
      {
        title: 'Music that keeps going',
        body: 'When the queue runs out, similar songs follow by themselves.',
      },
      { title: 'Listening along with a friend', body: 'Live Sync follows what a friend plays on Spotify, and plays it along with them.' },
    ],
    chapters: [
      {
        title: 'Lyrics in time with the song',
        points: [
          { title: 'Room to sing along', body: 'The lyrics can fill the page. The line being sung stands out, and the others step back.' },
          { title: 'Every line is a button', body: 'Click a line, and the song continues from there.' },
        ],
        image: projectImage('kasatune/detail-lyrics.png', {
          alt: 'Full-screen lyrics of Amazing Grace in Kasatune: one line in white, the lines around it faded, on the brown of the cover',
          caption: 'The line being sung is the one in focus',
          size: DESKTOP,
        }),
      },
      {
        title: 'Charts at home and abroad',
        points: [
          { title: 'Indonesia first', body: 'The chart opens with the most played songs in Indonesia, and number one also greets you on the home page.' },
          { title: 'Then everywhere else', body: 'One tab over is the global chart. After that come pop, rock, R&B, and the other genres.' },
        ],
        image: projectImage('kasatune/detail-charts.png', {
          alt: 'The Indonesian chart in Kasatune, with Teh Hijau by Tulus at number five, beside a green player with the same song',
          caption: 'Number five on the chart, number one on the turntable',
          size: DESKTOP,
        }),
      },
    ],
    features: ['Synced lyrics', 'Queue', 'Liked songs', 'Playlists', 'Artists', 'Listening stats', 'Charts', 'Live Sync', 'Search'],
    problem: null, // TODO(kasa): what problem does Kasatune solve?
    decisions: [], // TODO(kasa): [{ title, body }], including the hardest part you built
    note: 'The album covers and the photos of artists in the screenshots belong to their owners.',
  },
  {
    slug: 'qrsar',
    name: 'QRSAR',
    summary:
      "Quick Response Search and Rescue, the operations information system of Basarnas, Indonesia’s search and rescue agency.",
    role: 'Fullstack developer, public landing page',
    year: null, // TODO(kasa)
    stack: ['React', 'Java'],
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
      // TODO(kasa): add detail-layers.png. It stays hidden until then.
      mobile: projectImage('qrsar/mobile.png', { alt: 'QRSAR on a phone: the operations map, with an introduction to the service below it', caption: 'The same map, in a pocket', size: MOBILE }),
      details: [
        projectImage('qrsar/detail-home.png', {
          alt: 'The public home page of QRSAR, with a photo of a rescue team on a boat and an introduction to the service',
          caption: 'The public side of QRSAR, with the crews up front',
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
 * The slides behind "Show more projects" on the home page. Delete a slide, or empty the
 * list, to hide it.
 *
 * TODO(kasa): add a 16:9 screenshot to each one with
 * image: projectImage('<id>/cover.png', { alt, size: [1920, 1080] }). Until then a slide
 * shows a letter in its own colors. Set `url` where the project can be opened. To give a
 * slide a page of its own, fill it in like vinyltab.js; the slide then links to that page.
 *
 * made: how it was made, shown under the summary.
 * surface, ink, tone: the colors of the slide. shape: the letter in its background.
 */
export const moreWork = [
  vinyltab,
  akvascan,
  toonpath,
  {
    id: 'bjb-iris',
    name: 'BJB IRIS',
    summary: 'Monitors and manages every role at BJB, including its subsidiaries.',
    made: 'Internal company system',
    surface: '#33271F',
    ink: '#FFF4EA',
    tone: 'dark',
    shape: 'S',
  },
  {
    id: 'logos',
    name: 'Logo design',
    summary: 'Marks for brands, drawn as vectors.',
    made: 'Adobe Illustrator',
    surface: '#BDBDBD',
    ink: '#212121',
    tone: 'light',
    shape: 'K',
  },
  {
    id: 'motion',
    name: 'Motion for social media',
    summary: 'Animations for product marketing, followed by 27,000+ people on TikTok and 7,000 on Instagram.',
    made: 'Remotion and AI',
    surface: '#FFF4EA',
    ink: '#212121',
    tone: 'light',
    shape: 'S',
  },
]

/** Every project with a page of its own. */
export const findProject = (slug) => [...projects, ...moreWork].find((project) => slug && project.slug === slug)

export const nextProject = (slug) => {
  const index = projects.findIndex((project) => project.slug === slug)
  return projects[(index + 1) % projects.length]
}
