# kasa-real-portofolio

Portfolio of Satria Fitra (KASA). React, Vite, and Tailwind CSS; no backend.

## Run

Needs Node 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

`npm run build` writes the production site to `dist/`, `npm run preview` serves it, and `npm run lint` checks the code.

`npm test` builds the site and runs the Playwright smoke tests on a phone and a desktop size, in both themes. The first time, run `npx playwright install chromium`.

## Add a project

1. Put the screenshots in `src/assets/projects/<slug>/`: `desktop.png` (at least 2560×1440), `mobile.png` (at least 1170×2532), and any `detail-*.png`.
2. Add an object to `projects` in `src/data/projects.js`.

AVIF and WebP versions are made automatically before `dev` and `build`. If you add a screenshot while the dev server is running, run `npm run images`. Only `desktop.png` is required: without it a placeholder shows the file name, while other missing screenshots and fields left as `null` or `[]` are hidden.

The tools in "What this site runs on" are in `src/data/stack.js`; their versions come from `package.json`. The languages and frameworks in About are in `src/data/skills.js`; to add one, save its logo as `src/assets/logos/<id>.svg` and add a line. The logos come from [Devicon](https://github.com/devicons/devicon) (MIT) and [Simple Icons](https://github.com/simple-icons/simple-icons) (CC0); each belongs to its owner.

Personal details are in `src/data/profile.js`. The hero photo is `src/assets/profile/portrait.png`, a cutout with a transparent background; replace the file to change it, and update its `size` in the profile. The CV behind the "Get CV" button is `public/cv-satria-fitra.pdf`; replace the file to update it, or delete it to hide the button. Anyone can download it, so leave out private details such as a phone number. Search for `TODO(kasa)` to see what is still missing.

## Design

[DESIGN.md](DESIGN.md) records why the site looks the way it does. Colors are in `src/styles/tokens.css`, looping and hover motion in `src/styles/motion.css`.

## Deploy

Import the repository in Vercel; the Vite preset works as is, and the build writes an HTML file for each page. The site is live at [kasatria.my.id](https://kasatria.my.id) (also at `bykasa.vercel.app`), and every push to `main` updates it. That address is set in `vite.config.js` for social previews; change it there, or set `SITE_URL` in Vercel, when moving to another domain.

## Search engines

`scripts/pages.mjs` gives every page its own title, description, structured data, and text, and writes `sitemap.xml`, `robots.txt`, and `404.html`. The titles and descriptions are in `src/data/seo.js`; a new project with its own page needs an entry there.
