// Gives every page its own HTML file with a title, description, structured data, and its
// text, so search engines and link previews can read it without running the app.
// Also writes 404.html, sitemap.xml, and robots.txt.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { runnerImport } from 'vite'

const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }
const esc = (text) => text.replace(/[&<>"]/g, (character) => escapes[character])
const p = (text) => (text ? `<p>${esc(text)}</p>` : '')
const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`
const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`
const points = (title, items) => `<h2>${esc(title)}</h2>${list(items.map((item) => esc(`${item.title}. ${item.body}`)))}`
const timeline = (title, items) => points(title, items.map((item) => ({ title: item.title, body: `${item.when}. ${item.body}` })))

function head({ title, description, url, data }, siteUrl) {
  if (!url) return `<title>${esc(title)}</title>\n    <meta name="description" content="" />\n    <meta name="robots" content="noindex" />`
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${siteUrl}/og-image.png" />`,
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replaceAll('<', '\\u003c')}</script>`,
  ].join('\n    ')
}

function describePages({ profile, about, career, skills, homeMeta, aboutMeta, projectMeta, projectPages }, siteUrl) {
  const home = `${siteUrl}/`
  const person = { '@id': `${home}#person` }
  const contact = p(`Contact: ${profile.email}`) + list(profile.social.map(({ url, label }) => link(url, label)))

  const personData = {
    '@type': 'Person',
    ...person,
    name: profile.name,
    alternateName: [profile.fullName, profile.brand, profile.channel],
    url: home,
    mainEntityOfPage: `${siteUrl}/about`,
    image: `${siteUrl}/og-image.png`,
    jobTitle: profile.role,
    description: homeMeta.description,
    email: `mailto:${profile.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Cianjur', addressRegion: 'West Java', addressCountry: 'ID' },
    knowsAbout: [...skills.map(({ name }) => name), ...about.services],
    knowsLanguage: ['id', 'su', 'en'],
    sameAs: profile.social.map(({ url }) => url),
  }

  const homePage = {
    ...homeMeta,
    file: 'index.html',
    url: home,
    data: [
      { '@type': 'WebSite', '@id': `${home}#website`, url: home, name: profile.brand, alternateName: `${profile.name} (${profile.brand})`, publisher: person },
      { '@type': 'ProfilePage', '@id': `${home}#page`, url: home, name: homeMeta.title, mainEntity: person },
      personData,
    ],
    body: [
      `<h1>${esc(`${profile.fullName} (${profile.brand}), ${profile.role}`)}</h1>`,
      p(profile.intro),
      '<h2>Projects</h2>',
      list(projectPages.map(({ slug, name, summary }) => `${link(`/work/${slug}`, name)}: ${esc(summary)}`)),
      '<h2>About</h2>',
      ...about.paragraphs.map(p),
      p(`${about.services.join(', ')}.`),
      p(`Works with ${skills.map(({ name }) => name).join(', ')}.`),
      `<p>${link('/about', 'Read my full profile')}</p>`,
      contact,
    ],
  }

  const aboutPage = {
    ...aboutMeta,
    file: 'about.html',
    url: `${siteUrl}/about`,
    data: [
      {
        '@type': 'AboutPage',
        url: `${siteUrl}/about`,
        name: aboutMeta.title,
        description: aboutMeta.description,
        isPartOf: { '@id': `${home}#website` },
        mainEntity: person,
      },
      personData,
    ],
    body: [
      `<h1>${esc(profile.fullName)}</h1>`,
      p(career.intro),
      list(career.facts.map(({ label, value }) => esc(`${label}: ${value}`))),
      timeline('Work', career.work),
      '<h2>Projects</h2>',
      list(career.projects.map(({ name, role, summary, to }) => `${link(to, name)}: ${esc(`${summary} ${role}.`)}`)),
      points('Skills', career.skills),
      timeline('Education', career.education),
      contact,
    ],
  }

  const projects = projectPages.map((project) => {
    const url = `${siteUrl}/work/${project.slug}`
    const meta = projectMeta[project.slug]
    if (!meta) throw new Error(`Add "${project.slug}" to projectMeta in src/data/seo.js`)
    return {
      ...meta,
      file: `work/${project.slug}.html`,
      url,
      data: [
        {
          '@type': 'WebPage',
          url,
          name: meta.title,
          description: meta.description,
          isPartOf: { '@id': `${home}#website` },
          author: { '@type': 'Person', ...person, name: profile.name, url: home },
          about: { '@type': 'CreativeWork', name: project.name, description: project.summary, ...(project.url && { url: project.url }) },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: profile.name, item: home },
            { '@type': 'ListItem', position: 2, name: project.name, item: url },
          ],
        },
      ],
      body: [
        `<h1>${esc(project.name)}</h1>`,
        p(project.summary),
        p(`${project.role}. ${project.stack.join(', ')}.`),
        p(project.overview),
        points(project.highlightsTitle ?? 'What it does', project.highlights),
        ...(project.chapters ?? []).map(({ title, points: items }) => points(title, items)),
        p(project.note),
        project.url ? `<p>${link(project.url, `Open ${project.name}`)}</p>` : '',
        `<p>${link('/', `More work by ${profile.name}`)}</p>`,
      ],
    }
  })

  const missing = { title: `Page not found | ${profile.brand}`, file: '404.html', body: ['<h1>There’s no page at this address.</h1>', `<p>${link('/', 'Go to the home page')}</p>`] }
  return [homePage, aboutPage, ...projects, missing]
}

const fill = (template, page, siteUrl) =>
  template
    .replace('<!-- page-head -->', () => head(page, siteUrl))
    .replace('<!-- page-text -->', () => page.body.filter(Boolean).join('\n      '))

export function staticPages({ siteUrl, alias, define }) {
  const load = async () => {
    const inline = { configFile: false, logLevel: 'error', resolve: { alias }, define }
    const files = ['profile', 'career', 'skills', 'seo'].map((name) => runnerImport(`/src/data/${name}.js`, inline))
    const data = Object.assign({}, ...(await Promise.all(files)).map(({ module }) => module))
    return describePages(data, siteUrl)
  }

  return {
    name: 'static-pages',
    // The dev server has one HTML file. The build fills in the template below.
    transformIndexHtml: async (html, { server }) => (server ? fill(html, (await load())[0], siteUrl) : html),
    async writeBundle({ dir }) {
      const pages = await load()
      const template = await readFile(path.join(dir, 'index.html'), 'utf8')
      await mkdir(path.join(dir, 'work'), { recursive: true })
      const urls = pages.flatMap(({ url }) => (url ? `  <url><loc>${url}</loc></url>` : []))
      await Promise.all([
        ...pages.map((page) => writeFile(path.join(dir, page.file), fill(template, page, siteUrl))),
        writeFile(
          path.join(dir, 'sitemap.xml'),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
        ),
        writeFile(path.join(dir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`),
      ])
    },
  }
}
