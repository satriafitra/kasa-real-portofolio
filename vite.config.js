import { existsSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'
import { staticPages } from './scripts/pages.mjs'

// Search engines and link previews need absolute URLs. The site has more than one address, so the
// main one is named here; SITE_URL overrides it.
const siteUrl = (process.env.SITE_URL ?? 'https://kasatria.my.id').replace(/\/$/, '')

const alias = { '@': fileURLToPath(new URL('./src', import.meta.url)) }
const define = {
  // The CV link shows up on its own once the file is added to public/.
  __HAS_CV__: JSON.stringify(existsSync('public/cv-satria-fitra.pdf')),
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Screenshots are already converted by scripts/images.mjs; this covers public/.
    ViteImageOptimizer({ test: /\.(png|jpe?g|svg)$/i, logStats: false }),
    staticPages({ siteUrl, alias, define }),
  ],
  resolve: { alias },
  define,
})
