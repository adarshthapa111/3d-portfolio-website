// Renders every page to HTML after the client and SSR builds, so search engines, link
// previews and readers without JavaScript get the real content. The home page keeps the
// head in index.html; other pages get their own title, description, canonical URL and
// structured data, set below.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const SITE = 'https://adarshthapa.com.np'
const root = new URL('../', import.meta.url)
const { render, paths } = await import(new URL('dist-ssr/entry-server.js', root).href)

const HEADS = {
  '/careerkyt': {
    title: 'CareerKyt case study — Adarsh Thapa',
    description:
      'How Adarsh Thapa built and runs CareerKyt, a free career and paperwork platform for Nepal: a tour of its screens, 28-day traffic from Google Analytics and Search Console, what’s inside and how it’s built.',
    url: `${SITE}/careerkyt`,
    type: 'article',
    image: `${SITE}/og-careerkyt.png`,
    imageAlt:
      'CareerKyt case study by Adarsh Thapa: 9,137 clicks from Google and 10,769 visitors in 28 days, beside the CareerKyt home screen.',
    jsonld: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE}/careerkyt#page`,
          url: `${SITE}/careerkyt`,
          name: 'CareerKyt case study — Adarsh Thapa',
          inLanguage: 'en',
          isPartOf: { '@id': `${SITE}/#website` },
          about: { '@id': 'https://careerkyt.com/#organization' },
          author: { '@id': `${SITE}/#person` },
          breadcrumb: { '@id': `${SITE}/careerkyt#breadcrumb` },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${SITE}/careerkyt#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Adarsh Thapa', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: 'CareerKyt case study', item: `${SITE}/careerkyt` },
          ],
        },
        { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Adarsh Thapa' },
        {
          '@type': 'Person',
          '@id': `${SITE}/#person`,
          name: 'Adarsh Thapa',
          url: `${SITE}/`,
          sameAs: ['https://github.com/adarshthapa111', 'https://www.linkedin.com/in/adarshthapa/'],
        },
        {
          '@type': 'Organization',
          '@id': 'https://careerkyt.com/#organization',
          name: 'CareerKyt',
          url: 'https://careerkyt.com',
          description:
            'A free platform for work and paperwork in Nepal: CV builder, documents, jobs, Lok Sewa, Nepali calendar and calculators.',
          founder: { '@id': `${SITE}/#person` },
        },
      ],
    },
  },
}

/** Replace exactly one match, or fail the build: a silent miss would ship the wrong head. */
function swap(html, pattern, replacement, what) {
  if (!pattern.test(html)) throw new Error(`prerender: could not find ${what} in index.html`)
  return html.replace(pattern, replacement)
}

const attr = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

function withHead(html, head) {
  const meta = (key, name) => new RegExp(`<meta\\s+${key}="${name}"\\s+content="[^"]*"\\s*/>`)
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${head.title}</title>`, '<title>')
  html = swap(
    html,
    meta('name', 'description'),
    `<meta name="description" content="${attr(head.description)}" />`,
    'description',
  )
  html = swap(
    html,
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${head.url}" />`,
    'canonical',
  )
  html = swap(html, meta('property', 'og:type'), `<meta property="og:type" content="${head.type}" />`, 'og:type')
  html = swap(
    html,
    meta('property', 'og:title'),
    `<meta property="og:title" content="${attr(head.title)}" />`,
    'og:title',
  )
  html = swap(
    html,
    meta('property', 'og:description'),
    `<meta property="og:description" content="${attr(head.description)}" />`,
    'og:description',
  )
  html = swap(html, meta('property', 'og:url'), `<meta property="og:url" content="${head.url}" />`, 'og:url')
  html = swap(
    html,
    meta('name', 'twitter:title'),
    `<meta name="twitter:title" content="${attr(head.title)}" />`,
    'twitter:title',
  )
  html = swap(
    html,
    meta('name', 'twitter:description'),
    `<meta name="twitter:description" content="${attr(head.description)}" />`,
    'twitter:description',
  )
  if (head.image) {
    html = swap(html, meta('property', 'og:image'), `<meta property="og:image" content="${head.image}" />`, 'og:image')
    html = swap(
      html,
      meta('name', 'twitter:image'),
      `<meta name="twitter:image" content="${head.image}" />`,
      'twitter:image',
    )
    for (const [key, name] of [
      ['property', 'og:image:alt'],
      ['name', 'twitter:image:alt'],
    ]) {
      html = swap(html, meta(key, name), `<meta ${key}="${name}" content="${attr(head.imageAlt)}" />`, name)
    }
  }
  html = swap(
    html,
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${JSON.stringify(head.jsonld)}</script>`,
    'JSON-LD',
  )
  return html
}

const template = await readFile(new URL('dist/index.html', root), 'utf8')
const marker = '<div id="root"></div>'
if (!template.includes(marker)) throw new Error('prerender: <div id="root"></div> not found in dist/index.html')

for (const path of paths) {
  const head = HEADS[path]
  if (path !== '/' && !head) throw new Error(`prerender: no head (title, description…) set for ${path}`)
  const app = render(path)
  const html = (head ? withHead(template, head) : template).replace(
    marker,
    `<div id="root" data-page="${path}">${app}</div>`,
  )
  const out = new URL(path === '/' ? 'dist/index.html' : `dist${path}/index.html`, root)
  await mkdir(new URL('./', out), { recursive: true })
  await writeFile(out, html)
  console.log(`prerender: ${path} → ${out.pathname.split('/dist/')[1]} (${(app.length / 1024).toFixed(1)} KB of HTML)`)
}

await rm(new URL('dist-ssr', root), { recursive: true, force: true })
