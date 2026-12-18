// Prints scripts/cv/cv.html to public/Adarsh_Thapa_CV.pdf with Google Chrome.
// Run with `npm run cv`. Set CHROME_PATH if Chrome lives somewhere else.
import { pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'

const chrome = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const source = new URL('./cv.html', import.meta.url)
const out = new URL('../../public/Adarsh_Thapa_CV.pdf', import.meta.url)

const browser = await puppeteer.launch({ executablePath: chrome, headless: true })
const page = await browser.newPage()
await page.goto(pathToFileURL(source.pathname).href, { waitUntil: 'networkidle0' })
await page.evaluate(() => document.fonts.ready)
await page.pdf({ path: out.pathname, format: 'A4', printBackground: true, preferCSSPageSize: true })
await browser.close()
console.log(`cv: wrote ${out.pathname}`)
