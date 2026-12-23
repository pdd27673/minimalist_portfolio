// Usage: npm i --prefix /tmp/shots playwright-core && NODE_PATH=/tmp/shots/node_modules node scripts/capture-projects.mjs [name ...]
//
// Refreshes the homepage project screenshots in public/projects. It uses the
// installed Google Chrome; set CHROMIUM to the path of another build to use that.
// Pages are only viewed: requests other than GET and HEAD are blocked.
import { mkdir, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const { chromium } = createRequire(import.meta.url)('playwright-core')
const outDir = fileURLToPath(new URL('../public/projects/', import.meta.url))

// Every shot is 4:3. A narrower page gives larger text in the card, which shows
// roughly the left two thirds and the top three fifths of the image.
const SHOTS = {
  'time-for-tennis': {
    url: 'https://timefor10s.com/dashboard?guest=true',
    width: 800,
    ready: (page) => page.getByText('Availability', { exact: true }),
    async prepare(page) {
      await page.getByRole('button', { name: 'Bethnal Green Gardens', exact: true }).click()
      await page.getByText('St Johns Park', { exact: true }).click()
      await page.getByText('Victoria Park', { exact: true }).click()
      await page.keyboard.press('Escape')
      await page.mouse.click(790, 20)
      await page.waitForTimeout(3000)
      await scrollTo(page, page.getByText('Availability', { exact: true }), 78)
    },
  },
  // The flagship panel is larger and shows nearly the whole image on a desktop.
  // A few seconds after loading, the demo kills its own leader: that is the shot.
  unkillable: {
    url: 'https://unkillable-tau.vercel.app/',
    width: 1100,
    ready: (page) => page.getByText('Server 1 is asking you to approve the booking.').first(),
    prepare: (page) => page.getByText('Server 1 died while asking the club for the court.').first().waitFor(),
  },
  // The finish of a recorded race. Watching one sends nothing but GET requests.
  'wikiroute-arena': {
    url: 'https://wikiroute-production.up.railway.app/?arena',
    width: 880,
    ready: (page) => page.getByRole('button', { name: /Ketchup.*Black hole.*Watch/s }),
    async prepare(page) {
      await page.getByRole('button', { name: /Ketchup.*Black hole.*Watch/s }).click()
      await page.getByRole('button', { name: 'Skip to the finish' }).click()
      await page.getByText('Proven shortest').first().waitFor()
      await page.waitForTimeout(4000)
      await scrollTo(page, page.getByText('Proven shortest'), 50)
    },
  },
  systemap: {
    url: 'https://0xfauzi.github.io/systemap/map/',
    width: 960,
    ready: (page) => page.getByText('Which actors connect to the system?').first(),
    // Drag the map to the left, zoom in, then point at a card to light its flows.
    async prepare(page) {
      await page.mouse.move(900, 600)
      await page.mouse.down()
      await page.mouse.move(790, 580, { steps: 8 })
      await page.mouse.up()
      await page.mouse.move(80, 160)
      await page.mouse.wheel(0, -200)
      await page.waitForTimeout(1500)
      await page.mouse.move(400, 243)
    },
  },
  'wada-palette-archive': {
    url: 'https://adocc.pages.dev/#archive',
    width: 880,
    ready: (page) => page.getByText('No. 001').first(),
  },
}

async function scrollTo(page, locator, top) {
  await locator.first().evaluate((el, y) => scrollBy({ top: el.getBoundingClientRect().top - y, behavior: 'instant' }), top)
}

async function capture(browser, name) {
  const { url, width, ready, prepare } = SHOTS[name]
  const page = await browser.newPage({ viewport: { width, height: (width * 3) / 4 }, deviceScaleFactor: 2, reducedMotion: 'reduce' })
  await page.route('**/*', (route) => (['GET', 'HEAD'].includes(route.request().method()) ? route.continue() : route.abort()))
  const response = await page.goto(url)
  if (!response?.ok()) throw new Error(`${name}: ${url} answered ${response?.status()}`)
  await ready(page).waitFor()
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(3000)
  await prepare?.(page)
  await page.waitForTimeout(1000)
  const cdp = await page.context().newCDPSession(page)
  const { x, y } = await page.evaluate(() => ({ x: scrollX, y: scrollY }))
  const clip = { x, y, width, height: (width * 3) / 4, scale: 2 }
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'webp', quality: 82, clip })
  const image = Buffer.from(data, 'base64')
  await writeFile(`${outDir}${name}.webp`, image)
  console.log(`${name}.webp ${Math.round(image.length / 1024)} KB`)
  await page.close()
}

const names = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(SHOTS)
await mkdir(outDir, { recursive: true })
const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : { channel: 'chrome' })
try {
  for (const name of names) await capture(browser, name)
} finally {
  await browser.close()
}
