// Turns every screenshot in src/assets/projects into AVIF and WebP at several
// widths, plus a manifest with the original dimensions. Runs before dev and build.
import { mkdir, readdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SOURCE = 'src/assets/projects'
const OUTPUT = 'src/assets/generated'
const WIDTHS = [480, 800, 1200, 1800, 2560]

const modified = (file) => stat(file).then((s) => s.mtimeMs, () => 0)

async function convert(file) {
  const input = path.join(SOURCE, file)
  const { width, height } = await sharp(input).metadata()
  const widths = WIDTHS.filter((w) => w < width)
  if (width <= WIDTHS.at(-1)) widths.push(width)

  const { dir, name } = path.parse(file)
  await mkdir(path.join(OUTPUT, dir), { recursive: true })
  const changed = await modified(input)

  for (const w of widths) {
    const target = path.join(OUTPUT, dir, `${name}-${w}`)
    if ((await modified(`${target}.webp`)) > changed) continue
    const resized = sharp(input).resize(w)
    await resized.clone().avif({ quality: 60 }).toFile(`${target}.avif`)
    await resized.clone().webp({ quality: 82 }).toFile(`${target}.webp`)
  }
  return [file.replaceAll('\\', '/'), { width, height, widths }]
}

await mkdir(OUTPUT, { recursive: true })
const files = (await readdir(SOURCE, { recursive: true })).filter((f) => /\.(png|jpe?g)$/i.test(f))
const manifest = []
for (const file of files) manifest.push(await convert(file))
await writeFile(path.join(OUTPUT, 'manifest.json'), JSON.stringify(Object.fromEntries(manifest)))
console.log(`images: ${files.length} screenshot(s) ready`)
