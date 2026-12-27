# kasa-real-portofolio

Portfolio of Satria Fitra (KASA). React, Vite, and Tailwind CSS; no backend.

## Run

Needs Node 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

`npm run build` writes the production site to `dist/`, `npm run preview` serves it, and `npm run lint` checks the code.

## Add a project

1. Put the screenshots in `src/assets/projects/<slug>/`: `desktop.png` (at least 2560×1440), `mobile.png` (at least 1170×2532), and any `detail-*.png`.
2. Add an object to `projects` in `src/data/projects.js`.

AVIF and WebP versions are made automatically before `dev` and `build`. If you add a screenshot while the dev server is running, run `npm run images`. A missing screenshot shows up as a placeholder with its file name, and fields left as `null` or `[]` are hidden.

Personal details are in `src/data/profile.js`. To add a CV, save it as `public/cv-satria-fitra.pdf`. Search for `TODO(kasa)` to see what is still missing.

## Deploy

Import the repository in Vercel; the Vite preset works as is, and `vercel.json` handles direct links such as `/work/kasatune`. Set `SITE_URL` (for example `https://example.com`) when using a custom domain, so social previews point to the right address.
