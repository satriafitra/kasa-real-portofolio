import { defineConfig } from '@playwright/test'

const sizes = { phone: { width: 390, height: 844 }, desktop: { width: 1440, height: 900 } }

/** Runs the smoke tests against the production build, at two sizes and in both themes. */
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  workers: 4,
  use: { baseURL: 'http://localhost:4174', screenshot: 'only-on-failure' },
  projects: Object.entries(sizes).flatMap(([size, viewport]) =>
    ['dark', 'light'].map((colorScheme) => ({ name: `${size} ${colorScheme}`, use: { viewport, colorScheme } })),
  ),
  webServer: {
    command: 'npm run build && npm run preview -- --port 4174 --strictPort',
    url: 'http://localhost:4174',
  },
})
