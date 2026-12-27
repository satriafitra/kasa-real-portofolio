const urls = import.meta.glob('../assets/generated/**/*.{avif,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const manifests = import.meta.glob('../assets/generated/manifest.json', { eager: true, import: 'default' })
const manifest = Object.values(manifests)[0] ?? {}

/**
 * Describes a screenshot in src/assets/projects. `size` is the expected size: it
 * reserves the right space until the file exists. A missing file gets `src: null`
 * and is shown as a placeholder with its name.
 */
export function projectImage(file, { alt, caption, size }) {
  const entry = manifest[file]
  if (!entry) return { file, alt, caption, src: null, width: size[0], height: size[1] }

  const base = `../assets/generated/${file.replace(/\.\w+$/, '')}`
  const srcSet = (type) => entry.widths.map((w) => `${urls[`${base}-${w}.${type}`]} ${w}w`).join(', ')
  return {
    file,
    alt,
    caption,
    width: entry.width,
    height: entry.height,
    src: urls[`${base}-${entry.widths.at(-1)}.webp`],
    avif: srcSet('avif'),
    webp: srcSet('webp'),
  }
}
