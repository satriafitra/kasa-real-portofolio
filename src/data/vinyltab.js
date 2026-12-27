import { projectImage } from '@/lib/images'

const DESKTOP = [2560, 1440]

/** The first slide behind "Show more projects". Its `slug` gives it a page of its own. */
export const vinyltab = {
  id: 'vinyltab',
  slug: 'vinyltab',
  name: 'VinylTab: Music',
  summary: 'A cashier app and online shop for music gear stores.',
  made: 'Web app in React',
  image: projectImage('vinyltab/cover.png', {
    alt: 'The VinylTab landing page: its headline, four guitars with price tags on a green wall, and a sample receipt',
    size: DESKTOP,
  }),
  role: 'Frontend developer', // TODO(kasa): say if you did more, such as the interface design.
  year: '2026',
  stack: ['React', 'Tailwind CSS', 'Zustand', 'Motion'],
  url: null, // TODO(kasa): add the address once it is online.
  surface: '#13341E',
  ink: '#FFF4E0',
  tone: 'dark',
  shape: 'A',
  images: {
    desktop: projectImage('vinyltab/desktop.png', {
      alt: 'The VinylTab landing page: four guitars hang on a green wall with their prices, beside a sample receipt',
      size: DESKTOP,
    }),
    mobile: projectImage('vinyltab/mobile.png', {
      alt: 'The shop on a phone: filters above two guitars with their discount, price, and rating',
      caption: 'The shop on a phone, with the menu within reach of a thumb',
      size: [1170, 2532],
    }),
    details: [
      projectImage('vinyltab/detail-shop.png', {
        alt: 'The first page a buyer sees: a greeting, two shortcuts to guitars, and four vouchers',
        caption: 'The buyer’s first page, with vouchers ready to copy',
        size: DESKTOP,
      }),
      projectImage('vinyltab/detail-catalog.png', {
        alt: 'The catalog: guitars in a grid with discount stickers, prices, ratings, and color choices',
        caption: 'The catalog, filtered by category, brand, price, and stock',
        size: DESKTOP,
      }),
      projectImage('vinyltab/detail-product.png', {
        alt: 'A Stratocaster with its price, three colors, two fretboards, and buttons to buy it or add it to the cart',
        caption: 'One guitar, with the colors and versions in stock',
        size: DESKTOP,
      }),
      projectImage('vinyltab/detail-order.png', {
        alt: 'An order on its way: its progress runs along a guitar neck from packed to shipped to arrived',
        caption: 'Tracking an order along the neck of a guitar',
        size: DESKTOP,
      }),
    ],
  },
  overview:
    'VinylTab covers both sides of a music store. Buyers browse and order online, and the cashier sells at the counter. Both work from the same stock, so a guitar sold in the store is gone from the shop too.',
  highlightsTitle: 'For the buyer',
  highlights: [
    {
      title: 'Find it, then pick the right one',
      body: 'Search or filter the catalog, then choose a color and a version. Each combination has its own stock.',
    },
    {
      title: 'See the real price early',
      body: 'Discounts show on the card, and the order page adds up tax, shipping, and a voucher before anything is placed.',
    },
    {
      title: 'Follow the order',
      body: 'Packed, shipped, arrived. A buyer can cancel until the package leaves, and the stock goes back by itself.',
    },
    { title: 'Leave a review', body: 'Stars and a review open up once the order has arrived.' },
  ],
  chapters: [
    {
      title: 'For the store',
      points: [
        {
          title: 'A counter built for instruments',
          body: 'The cashier finds an item by name, SKU, or serial number, and the receipt records which guitar was sold. Trade-ins, split payments, and down payments go on the same receipt.',
        },
        {
          title: 'Online orders at the counter',
          body: 'New orders show up on the cashier’s screen, who checks the payment, packs, and fills in the tracking number.',
        },
        {
          title: 'A bench for repairs',
          body: 'Instruments move through four stages, from received to ready, and the bill goes to the cashier.',
        },
        {
          title: 'Three roles, three views',
          body: 'The owner sees the dashboard, promos, and reports. The cashier sees the counter without cost prices. The buyer sees the shop.',
        },
      ],
      image: projectImage('vinyltab/detail-cashier.png', {
        alt: 'The cashier screen: categories and guitars on the left, a receipt with three items and the total on the right',
        caption: 'The cashier, with three items on the receipt',
        size: DESKTOP,
      }),
    },
  ],
  problem: null, // TODO(kasa): why did you make VinylTab?
  decisions: [], // TODO(kasa)
  note: 'VinylTab is a template with sample data. It keeps everything in the browser, has no server yet, and moves no real money. The interface is in Indonesian.',
  credit: {
    label: 'Photo credits and licenses',
    url: 'https://github.com/satriafitra/project-pos-music/blob/main/src/data/photos.js',
  },
}
