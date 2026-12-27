const files = import.meta.glob('@/assets/logos/*.svg', { eager: true, query: '?url', import: 'default' })
const logos = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.match(/([^/]+)\.svg$/)[1], url]))

/** The address of src/assets/logos/<id>.svg. The logos come from Devicon and Simple Icons. */
export const logo = (id) => logos[id]

/** The languages and frameworks Satria works with, shown in About. */
export const skills = [
  { name: 'React', kind: 'Library', logo: logo('react') },
  { name: 'TypeScript', kind: 'Language', logo: logo('typescript') },
  { name: 'JavaScript', kind: 'Language', logo: logo('javascript') },
  { name: 'Java', kind: 'Language', logo: logo('java') },
  { name: 'Go', kind: 'Language', logo: logo('go') },
  { name: 'Flutter', kind: 'Framework', logo: logo('flutter') },
  { name: 'PHP', kind: 'Language', logo: logo('php') },
  { name: 'Laravel', kind: 'Framework', logo: logo('laravel') },
]
