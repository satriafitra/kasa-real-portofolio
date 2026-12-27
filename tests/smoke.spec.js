import { expect, test } from '@playwright/test'
import { projects } from './projects.js'

const pages = ['/', ...projects.map((slug) => `/work/${slug}`), '/no-such-page']

/** Scrolls like a visitor would, so everything that reacts to scrolling gets to run. */
async function scrollThrough(page) {
  const step = page.viewportSize().height * 0.8
  let previous = -1
  for (;;) {
    const y = await page.evaluate((by) => {
      scrollTo({ top: scrollY + by, behavior: 'instant' })
      return scrollY
    }, step)
    if (y === previous) return
    previous = y
    await page.waitForTimeout(60)
  }
}

for (const path of pages) {
  test(`${path} opens cleanly and never scrolls sideways`, async ({ page }) => {
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))

    await page.goto(path)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('h1')).toBeVisible()
    await scrollThrough(page)

    const sideways = await page.evaluate(() => {
      const { scrollWidth, clientWidth } = document.documentElement
      return scrollWidth - clientWidth
    })
    expect(sideways).toBe(0)
    expect(errors).toEqual([])
  })
}

for (const slug of projects) {
  test(`the ${slug} monitor fills the viewport at the end of its zoom`, async ({ page }) => {
    await page.goto('/')
    const zoom = page.locator(`[data-zoom="${slug}"]`)
    const screen = zoom.locator('.mz-screen')
    const { width, height } = page.viewportSize()

    const scrollToEdge = (edge) =>
      zoom.evaluate((element, side) => {
        const rect = element.getBoundingClientRect()
        const top = side === 'start' ? rect.top : rect.bottom - innerHeight
        scrollTo({ top: scrollY + top, behavior: 'instant' })
      }, edge)

    await scrollToEdge('start')
    await expect.poll(async () => (await screen.boundingBox()).width).toBeLessThan(width * 0.75)

    await scrollToEdge('end')
    // The page scrolls in whole pixels, so an edge can be off by less than one.
    await expect
      .poll(async () => {
        const box = await screen.boundingBox()
        return Math.max(Math.abs(box.x), Math.abs(box.y), Math.abs(box.width - width), Math.abs(box.height - height))
      })
      .toBeLessThan(1)
  })
}

test('the chosen theme survives a reload', async ({ page, colorScheme }) => {
  const other = colorScheme === 'dark' ? 'light' : 'dark'
  const theme = () => page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)

  await page.goto('/')
  expect(await theme()).toBe(colorScheme)
  const toggle = page.getByRole('banner').getByRole('button', { name: /theme/i })
  for (let clicks = 0; clicks < 3 && (await theme()) !== other; clicks++) await toggle.click()
  expect(await theme()).toBe(other)

  await page.reload()
  expect(await theme()).toBe(other)
})

test('an unknown address leads back home', async ({ page }) => {
  await page.goto('/no-such-page')
  await expect(page.locator('h1')).toContainText('There’s no page at this address.')
  await page.getByRole('link', { name: 'Go to the home page' }).click()
  await expect(page).toHaveURL('/')
  await expect(page.locator('h1')).toContainText('KASA')
})

test('background motion can be paused', async ({ page }) => {
  await page.goto('/')
  const running = () =>
    page.evaluate(
      () => document.getAnimations().filter((a) => a.animationName?.startsWith('flow-') && a.playState === 'running').length,
    )
  await expect.poll(running).toBeGreaterThan(0)
  await page.getByRole('button', { name: 'Pause background motion' }).click()
  await expect.poll(running).toBe(0)
})

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })

  test('nothing is pinned, moving, or hidden', async ({ page }) => {
    await page.goto('/')
    await scrollThrough(page)
    const state = await page.evaluate(() => ({
      pinned: getComputedStyle(document.querySelector('.mz-stage')).position === 'sticky',
      moving: document.getAnimations().filter((a) => a.playState === 'running').length,
      hidden: [...document.querySelectorAll('main h2, main h3, main p')].filter((e) => !e.checkVisibility({ opacityProperty: true })).length,
    }))
    expect(state).toEqual({ pinned: false, moving: 0, hidden: 0 })
  })
})
