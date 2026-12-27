// Turns the images in src/assets/projects and src/assets/profile into AVIF and WebP at
// several widths, plus a manifest with the original dimensions. Runs before dev and build.
import { mkdir, readdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

// Folder -> prefix used in projectImage('<prefix><file>').
const SOURCES = { 'src/assets/projects': '', 'src/assets/profile': 'profile/' }
const OUTPUT = 'src/assets/generated'
const WIDTHS = [480, 800, 1200, 1800, 2560]

const modified = (file) => stat(file).then((s) => s.mtimeMs, () => 0)

async function convert(input, name) {
  const { width, height } = await sharp(input).metadata()
  const widths = WIDTHS.filter((w) => w < width)
  if (width <= WIDTHS.at(-1)) widths.push(width)

  const base = path.join(OUTPUT, name.replace(/\.\w+$/, ''))
  await mkdir(path.dirname(base), { recursive: true })
  const changed = await modified(input)

  for (const w of widths) {
    if ((await modified(`${base}-${w}.webp`)) > changed) continue
    const resized = sharp(input).resize(w)
    // The default effort takes about seven times as long for nearly the same size, on every deploy.
    await resized.clone().avif({ quality: 60, effort: 2 }).toFile(`${base}-${w}.avif`)
    await resized.clone().webp({ quality: 82 }).toFile(`${base}-${w}.webp`)
  }
  return [name, { width, height, widths }]
}

await mkdir(OUTPUT, { recursive: true })
const manifest = {}
for (const [folder, prefix] of Object.entries(SOURCES)) {
  const files = await readdir(folder, { recursive: true }).catch(() => [])
  for (const file of files.filter((f) => /\.(png|jpe?g)$/i.test(f))) {
    const [name, entry] = await convert(path.join(folder, file), prefix + file.replaceAll('\\', '/'))
    manifest[name] = entry
  }
}
await writeFile(path.join(OUTPUT, 'manifest.json'), JSON.stringify(manifest))
console.log(`images: ${Object.keys(manifest).length} image(s) ready`)
