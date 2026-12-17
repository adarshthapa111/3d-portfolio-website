// Puts the fully rendered page into dist/index.html, so search engines, link previews and
// readers without JavaScript get the real content. Runs after the client and SSR builds.
import { readFile, rm, writeFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const { render } = await import(new URL('dist-ssr/entry-server.js', root).href)

const file = new URL('dist/index.html', root)
const html = await readFile(file, 'utf8')
const marker = '<div id="root"></div>'
if (!html.includes(marker)) throw new Error('prerender: <div id="root"></div> not found in dist/index.html')

const app = render()
await writeFile(file, html.replace(marker, `<div id="root">${app}</div>`))
await rm(new URL('dist-ssr', root), { recursive: true, force: true })
console.log(`prerender: wrote ${(app.length / 1024).toFixed(1)} KB of HTML into dist/index.html`)
