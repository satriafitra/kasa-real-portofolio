import { existsSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

// Crawlers need absolute URLs for Open Graph. The site has more than one address on
// Vercel, so the main one is named here; SITE_URL overrides it.
const siteUrl = (process.env.SITE_URL ?? 'https://bykasa.vercel.app').replace(/\/$/, '')

const htmlSiteUrl = {
  name: 'html-site-url',
  transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Screenshots are already converted by scripts/images.mjs; this covers public/.
    ViteImageOptimizer({ test: /\.(png|jpe?g|svg)$/i, logStats: false }),
    htmlSiteUrl,
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  define: {
    // The CV link shows up on its own once the file is added to public/.
    __HAS_CV__: JSON.stringify(existsSync('public/cv-satria-fitra.pdf')),
  },
})
