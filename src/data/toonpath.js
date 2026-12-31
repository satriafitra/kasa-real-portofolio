import { projectImage } from '@/lib/images'

const DESKTOP = [2560, 1440]

/** The third slide behind "Show more projects", with a page of its own. */
export const toonpath = {
  id: 'toonpath',
  slug: 'toonpath',
  name: 'Toonpath',
  summary: 'A quiz app that turns studying into a game.',
  made: 'UI/UX design for mobile',
  image: projectImage('toonpath/cover.png', {
    alt: 'Three Toonpath screens on phones: a collection of birds, the home screen with the next level, and the weekly ranking',
    size: DESKTOP,
  }),
  role: 'UI/UX designer',
  year: '2026',
  stack: ['Figma'],
  url: null, // TODO(kasa): add the link to the Figma prototype, open to anyone with the link.
  surface: '#C3DCCD',
  ink: '#123B36',
  tone: 'light',
  shape: 'K',
  images: {
    desktop: projectImage('toonpath/desktop.png', {
      alt: 'Four Toonpath screens in a row: an introduction to duels, the home screen, the start of a science quiz, and a finished level',
      size: DESKTOP,
    }),
    mobile: projectImage('toonpath/mobile.png', {
      alt: 'The Toonpath home screen: level 3 of the science quiz, a streak of eight days, three ways to play, and the subjects',
      caption: 'The next level is always at the top',
      size: [1170, 2532],
    }),
    details: [
      projectImage('toonpath/detail-level.png', {
        alt: 'A path of levels with stars, a question with a wrong answer and its explanation, and the review of a whole quiz',
        caption: 'Play a level, miss one, find out why',
        size: DESKTOP,
      }),
      projectImage('toonpath/detail-modes.png', {
        alt: 'A waiting room with five players and a group code, the result of a duel, and the weekly ranking',
        caption: 'Gather in a room, win a duel, climb the ranking',
        size: DESKTOP,
      }),
    ],
  },
  overview:
    'Toonpath is a design for a quiz app for students. Every subject is a path of levels, played alone, against one opponent, or with a group. The design covers 61 screens, from signing up to paying for a plan, each in light and dark.',
  problem:
    'Many learning apps only go one way: read, answer, repeat. Students get bored, lose the habit, and stop. Toonpath looks for reasons to come back tomorrow that still lead to studying.',
  highlightsTitle: 'How it plays',
  highlights: [
    {
      title: 'A path for each subject',
      body: 'Finishing a level opens the next one. Up to three stars show how well it went.',
    },
    {
      title: 'Alone, in a duel, or in a group',
      body: 'The same quizzes work in all three. Friends join a group with a code of six characters.',
    },
    {
      title: 'Every answer explained',
      body: 'A wrong answer comes with a short reason right away, and the whole quiz can be reviewed at the end.',
    },
    {
      title: 'Short lessons too',
      body: 'Courses are split into modules of a few minutes, with a quick question to check what stuck.',
    },
  ],
  decisions: [
    {
      title: 'The bird waits for you',
      body: 'When a student stops playing, the egg or bird stops growing until they return. The aim is a habit, without pressure.',
    },
    {
      title: 'The assistant explains, it doesn’t answer',
      body: 'It goes through the idea behind a question, such as heat in a pan of water. The number of questions is limited, so students try on their own first.',
    },
    {
      title: 'Three ways past a locked level',
      body: 'Coins earned by playing, an ad, or a paid plan. Nobody has to pay to go on.',
    },
  ],
  chapters: [
    {
      title: 'StoryNest',
      points: [
        {
          title: 'An egg to look after',
          body: 'Quests such as finishing five levels bring it closer to hatching.',
        },
        {
          title: 'Birds to collect',
          body: 'Each one that hatches joins the collection, and some are rare.',
        },
      ],
      image: projectImage('toonpath/detail-nest.png', {
        alt: 'StoryNest: an egg with daily rewards, a list of daily quests, and a collection with four birds and two locked eggs',
        caption: 'Do the quests, hatch the egg, collect the bird',
        size: DESKTOP,
      }),
    },
    {
      title: 'The same app at night',
      points: [
        {
          title: 'Its own dark colors',
          body: 'Cards stay lighter than the background, and the main button turns from dark green to mint, so it still stands out.',
        },
        {
          title: 'One switch away',
          body: 'Dark mode is the first switch in the settings.',
        },
      ],
      image: projectImage('toonpath/detail-dark.png', {
        alt: 'Three screens in dark mode: the home screen, StoryNest, and a chat with the assistant about how heat moves',
        caption: 'Home, StoryNest, and the assistant after dark',
        size: DESKTOP,
      }),
    },
  ],
  note: 'Toonpath is a design concept and has not been built as an app. The names, points, and prices on the screens are examples. The interface is in Indonesian.',
}
