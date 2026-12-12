// Delebillede (Open Graph) 1200x630 til alle sider: tre rigtige Palmy-fotos og
// weekendens laveste pakkepris. Kør igen, når en pakkepris ændres:
//   node scripts/make-og-pakker.mjs
//
// Prisen læses fra src/data/pakker.ts (laveste pakkepris), aldrig skrevet i
// hånden. HTML-skabelonen er scripts/og/pakker.html. Billedet fotograferes med
// Playwright, som ikke er en afhængighed i projektet: har du den installeret
// et andet sted, så peg på den med PLAYWRIGHT_PATH=<sti til playwright-mappen>.
// Resultatet pakkes med sharp (som er en afhængighed) til en JPEG under 200 KB.
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createServer } from 'vite'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const MAX_BYTES = 200 * 1024
const require = createRequire(import.meta.url)

let chromium
try {
  ;({ chromium } = require(process.env.PLAYWRIGHT_PATH ?? 'playwright'))
} catch {
  console.error('Playwright blev ikke fundet. Sæt PLAYWRIGHT_PATH til en eksisterende Playwright-installation.')
  process.exit(1)
}

// Laveste pakkepris fra datafilen (som kontrolleres mod menukortet ved build).
const vite = await createServer({ root, appType: 'custom', server: { middlewareMode: true }, logLevel: 'error' })
const pris = (await vite.ssrLoadModule('/src/data/pakker.ts')).laveste()
await vite.close()

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
await page.goto(pathToFileURL(join(root, 'scripts/og/pakker.html')).href)
await page.locator('[data-pris]').evaluate((el, kr) => {
  el.textContent = String(kr)
}, pris)
await page.waitForFunction('document.fonts.status === "loaded"')
const png = await page.screenshot({ type: 'png' })
await browser.close()

let kvalitet = 88
let jpeg
do {
  jpeg = await sharp(png).jpeg({ quality: kvalitet, mozjpeg: true }).toBuffer()
  kvalitet -= 4
} while (jpeg.length > MAX_BYTES && kvalitet > 40)
await sharp(jpeg).toFile(join(root, 'public/images/palmy-og-pakker.jpg'))
const meta = await sharp(jpeg).metadata()
console.log(`public/images/palmy-og-pakker.jpg: ${meta.width}x${meta.height}, ${(jpeg.length / 1024).toFixed(0)} KB, fra ${pris} kr.`)
