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
      mobile: projectImage('qrsar/mobile.png', { alt: 'QRSAR on a phone: the operations map, with an introduction to the service below it', caption: 'On a phone', size: MOBILE }),
      details: [
        projectImage('qrsar/detail-home.png', {
          alt: 'The public home page of QRSAR, with a photo of a rescue team on a boat and an introduction to the service',
          caption: 'The public home page',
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
 * shows a letter in its own colors. Set `url` where the project can be opened.
 *
 * made: how it was made, shown under the summary.
 * surface, ink, tone: the colors of the slide. shape: the letter in its background.
 */
export const moreWork = [
  {
    id: 'vinyltab',
    name: 'VinylTab: Music',
    summary: 'A point of sale for shops that sell music gear.',
    made: 'Web app in React',
    surface: '#FF5722',
    ink: '#212121',
    tone: 'light',
    shape: 'K',
  },
  {
    id: 'akvascan',
    name: 'AkvaScan',
    summary: 'Student attendance, taken by scanning a QR code.',
    made: 'Mobile and web app in Flutter and Laravel',
    surface: '#FFCC80',
    ink: '#212121',
    tone: 'light',
    shape: 'A',
  },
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
    id: 'toonpath',
    name: 'Toonpath',
    summary: 'A learning app that turns general knowledge into a game.',
    made: 'UI/UX design for mobile',
    surface: '#FF9800',
    ink: '#212121',
    tone: 'light',
    shape: 'A',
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

export const findProject = (slug) => projects.find((project) => project.slug === slug)

export const nextProject = (slug) => {
  const index = projects.findIndex((project) => project.slug === slug)
  return projects[(index + 1) % projects.length]
}
