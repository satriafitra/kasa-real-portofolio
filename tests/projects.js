import { readFileSync } from 'node:fs'

// The data file uses Vite-only imports, so the slugs are read from its text.
const source = readFileSync(new URL('../src/data/projects.js', import.meta.url), 'utf8')

export const projects = [...source.matchAll(/^ {4}slug: '([^']+)'/gm)].map(([, slug]) => slug)
