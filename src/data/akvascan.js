import { projectImage } from '@/lib/images'

const DESKTOP = [2560, 1440]

/** The second slide behind "Show more projects", with a page of its own. */
export const akvascan = {
  id: 'akvascan',
  slug: 'akvascan',
  name: 'AkvaScan',
  summary: 'Student attendance, taken by scanning a QR code.',
  made: 'Mobile app in Expo, web app in React',
  image: projectImage('akvascan/cover.png', {
    alt: 'AkvaScan on two screens: the admin dashboard with 69% of students present, and the student app with today’s check-in at 06.40',
    size: DESKTOP,
  }),
  role: 'Frontend developer', // TODO(kasa): say if you did more, such as the interface design.
  year: '2026',
  stack: ['Expo', 'React Native', 'React', 'TypeScript', 'Tailwind CSS', 'Three.js'],
  url: 'https://akvascan.vercel.app/',
  urlNote: 'Demo accounts on the sign-in page',
  surface: '#F5C46B',
  ink: '#0A2220',
  tone: 'light',
  shape: 'A',
  images: {
    desktop: projectImage('akvascan/desktop.png', {
      alt: 'The AkvaScan sign-in page: a teacher points at a QR code in a 3D classroom full of students, beside the form',
      size: DESKTOP,
    }),
    mobile: projectImage('akvascan/mobile.png', {
      alt: 'The student app: a greeting over the classroom, today’s check-in at 06.40, and the student card with 121 points',
      caption: 'The student app, right after checking in',
      size: [1170, 2532],
    }),
    details: [
      projectImage('akvascan/detail-dashboard.png', {
        alt: 'The admin dashboard: 69% of students present, the sun on its way along the school day, and attendance per major',
        caption: 'The dashboard, where the sun follows the school day',
        size: DESKTOP,
      }),
      projectImage('akvascan/detail-phones.png', {
        alt: 'Four screens of the student app: a check-in on time, the ranking, badges with a streak of 21 days, and a calendar of attendance',
        caption: 'Check-in, ranking, badges, and history on a phone',
        size: DESKTOP,
      }),
      projectImage('akvascan/detail-qr.png', {
        alt: 'The teacher’s QR page: a large code for class XI RPL 1 with a countdown and a backup code',
        caption: 'The code on the teacher’s screen, good for ten minutes',
        size: DESKTOP,
      }),
    ],
  },
  overview:
    'AkvaScan replaces the paper attendance sheet at a vocational high school. The teacher shows a QR code, students scan it with their phones, and the school sees who is there. Its logo is a QR code made of water drops, with a check mark in the last corner.',
  highlightsTitle: 'For the student',
  highlights: [
    {
      title: 'Three scans a day',
      body: 'Arrival, break, and going home. The home screen shows which ones are done and which one comes next.',
    },
    {
      title: 'A reason to be on time',
      body: 'Points, streaks, badges, and a ranking for the class, the major, and the whole school.',
    },
    {
      title: 'Late has a next step',
      body: 'A late arrival costs points and comes with a task to make up for it, which the teacher marks as done.',
    },
    {
      title: 'Leave from the phone',
      body: 'A form for permission or sick days, with a photo of the letter.',
    },
  ],
  chapters: [
    {
      title: 'For the school',
      points: [
        {
          title: 'No code without approval',
          body: 'The teacher asks for a code and the admin approves it. It works for one class and one session, and expires after ten minutes.',
        },
        {
          title: 'A way in without a camera',
          body: 'Each code comes with eight characters to type, for a phone that can’t scan.',
        },
        {
          title: 'Who is missing, first',
          body: 'The dashboard starts with who hasn’t checked in yet, by major and by class.',
        },
        {
          title: 'Two roles, two views',
          body: 'The admin manages students, teachers, classes, and rules. The teacher sees their own classes.',
        },
      ],
      image: projectImage('akvascan/detail-approval.png', {
        alt: 'The approval page: a request from a teacher for class XI RPL 1, with buttons to decline or approve it',
        caption: 'A teacher’s request, waiting for the admin',
        size: DESKTOP,
      }),
    },
    {
      title: 'A classroom, not a form',
      points: [
        {
          title: 'One scene for both apps',
          body: 'The teacher and students were modeled in Three.js and rendered ahead of time into a looping video, so a phone only has to play it.',
        },
        {
          title: 'It can stand still',
          body: 'The scene has a pause button, and stays a picture for anyone who asks their device for less motion.',
        },
      ],
      image: projectImage('akvascan/detail-log.png', {
        alt: 'The attendance log: students with their arrival times, minutes late, and status, below a character holding a calendar',
        caption: 'The same characters stand at the top of each page, such as the log',
        size: DESKTOP,
      }),
    },
  ],
  problem: null, // TODO(kasa): why did you make AkvaScan?
  decisions: [], // TODO(kasa)
  note: 'AkvaScan is a demo with made-up names and data. The web and mobile apps each keep their own data and have no server yet, so a scan on a phone does not show up on the web. The interface is in Indonesian.',
}
