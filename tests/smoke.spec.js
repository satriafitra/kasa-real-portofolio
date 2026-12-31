import { expect, test } from '@playwright/test'
import { projects } from './projects.js'

const pages = ['/', '/about', ...projects.map((slug) => `/work/${slug}`), '/work/vinyltab', '/work/akvascan', '/work/toonpath', '/no-such-page']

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

test('every page tells search engines what it is before any script runs', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(await (await request.get('/robots.txt')).text()).toContain('/sitemap.xml')

  const titles = new Set()
  for (const path of pages.filter((page) => page !== '/no-such-page')) {
    const html = await (await request.get(path)).text()
    const [, canonical] = html.match(/<link rel="canonical" href="([^"]+)"/)
    expect(new URL(canonical).pathname).toBe(path)
    expect(sitemap).toContain(`<loc>${canonical}</loc>`)
    expect(html.match(/<h1>/g)).toHaveLength(1)
    const [, data] = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)
    expect(JSON.parse(data)['@graph'].length).toBeGreaterThan(1)
    titles.add(html.match(/<title>(.+?)<\/title>/)[1])
  }
  expect(titles.size).toBe(pages.length - 1)
})

for (const slug of projects) {
  test(`the ${slug} device turns to face the reader and fills the viewport at the end of its zoom`, async ({ page }) => {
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
    // A turned element has a 3D matrix; facing forward, it is flat again.
    const turned = () => screen.evaluate((element) => Math.abs(new DOMMatrix(getComputedStyle(element).transform).m13) > 0.1)
    await expect.poll(turned).toBe(true)

    await scrollToEdge('end')
    // The page scrolls in whole pixels, so an edge can be off by less than one.
    await expect
      .poll(async () => {
        const box = await screen.boundingBox()
        return Math.max(Math.abs(box.x), Math.abs(box.y), Math.abs(box.width - width), Math.abs(box.height - height))
      })
      .toBeLessThan(1)
    await expect.poll(turned).toBe(false)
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

test('the beat maker plays, changes, and stops', async ({ page }) => {
  await page.goto('/')
  const maker = page.getByRole('region', { name: /Make it a beat/ })
  await maker.scrollIntoViewIfNeeded()

  const step = maker.getByRole('button', { name: 'Kick, step 2' })
  await expect(step).toHaveAttribute('aria-pressed', 'false')
  await step.click()
  await expect(step).toHaveAttribute('aria-pressed', 'true')
  await step.press('ArrowRight')
  await expect(maker.getByRole('button', { name: 'Kick, step 3' })).toBeFocused()

  await maker.getByRole('button', { name: 'Play the beat' }).click()
  await expect(maker.getByRole('button', { name: 'Stop' })).toBeVisible()
  // The current step is highlighted only once the audio clock reaches it.
  await expect(maker.locator('[aria-pressed="true"] .bg-accent-soft').first()).toBeVisible()

  await maker.getByRole('button', { name: 'Clear' }).click()
  await expect(maker.locator('[aria-pressed="true"]')).toHaveCount(0)
  await maker.getByRole('button', { name: 'Surprise me' }).click()
  await expect(maker.locator('[aria-pressed="true"]')).not.toHaveCount(0)

  // Leaving the section stops the sound, because the Stop button is gone too.
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await expect(maker.getByRole('button', { name: 'Play the beat' })).toBeAttached()
})

test('the cat climbs the A, sleeps, wakes, gets angry, and can be carried', async ({ page }) => {
  await page.goto('/')
  const asleep = page.getByRole('button', { name: 'Wake the cat' })
  const awake = page.getByRole('button', { name: 'Annoy the cat' })
  await expect(awake).toBeAttached()
  await expect(asleep).toBeAttached({ timeout: 18_000 })
  await asleep.click()
  await expect(awake).toBeAttached()
  await awake.click()
  await expect(page.locator('.cat[data-pose="angry"]')).toBeAttached()
  await expect(page.locator('.cat[data-pose="awake"]')).toBeAttached()

  const { x, y } = await awake.boundingBox()
  await page.mouse.move(x + 20, y + 20)
  await page.mouse.down()
  // Down past the top of the A, so the cat misses it and has to climb again.
  await page.mouse.move(x - 60, y + 200, { steps: 5 })
  await expect(page.locator('body > .cat')).toBeVisible()
  await page.mouse.up()
  await expect(page.locator('body > .cat')).toHaveCount(0)
  await expect(page.locator('.cat[data-pose="walk"]')).toBeAttached()
})

test('more projects open as slides that move with the arrows and by themselves', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Show more projects' }).click()
  const slider = page.getByRole('region', { name: 'More projects', exact: true })
  const current = slider.locator('li:not([inert]) h3')
  await expect(slider.locator('li')).toHaveCount(6)
  await expect(current).toHaveText('VinylTab: Music')
  await slider.getByRole('button', { name: 'Next project' }).click()
  await expect(current).toHaveText('AkvaScan')
  await slider.getByRole('button', { name: 'Previous project' }).click()
  await expect(current).toHaveText('VinylTab: Music')

  // Away from the slider, it goes on alone.
  await page.evaluate(() => document.activeElement.blur())
  await page.mouse.move(1, 1)
  await expect(current).not.toHaveText('VinylTab: Music', { timeout: 9000 })
  await page.getByRole('button', { name: 'Show fewer projects' }).click()
  await expect(page.locator('#more-projects')).toHaveAttribute('inert', '')
})

test('a click on the VinylTab slide opens its page, a swipe does not', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Show more projects' }).click()
  const slider = page.getByRole('region', { name: 'More projects', exact: true })
  const current = slider.locator('li:not([inert])')
  await current.scrollIntoViewIfNeeded()
  await slider.getByRole('button', { name: 'Pause the slides' }).click()
  await page.waitForTimeout(900)

  const { x, y, width, height } = await current.boundingBox()
  await page.mouse.move(x + width * 0.7, y + height / 2)
  await page.mouse.down()
  await page.mouse.move(x + width * 0.3, y + height / 2, { steps: 5 })
  await page.mouse.up()
  await expect(current.locator('h3')).toHaveText('AkvaScan')
  await expect(page).toHaveURL('/')

  await slider.getByRole('button', { name: 'Previous project' }).click()
  await expect(current.locator('h3')).toHaveText('VinylTab: Music')
  await page.waitForTimeout(900)
  await page.mouse.click(x + width / 2, y + height / 2)
  await expect(page).toHaveURL('/work/vinyltab')
  await expect(page).toHaveTitle(/^VinylTab, a music store cashier app/)
  await expect(page.getByRole('heading', { name: 'For the buyer' })).toBeAttached()

  await page.goBack()
  await expect(page.getByRole('button', { name: 'Show fewer projects' })).toBeAttached()
})

test('the header offers the CV as a PDF, on every page', async ({ page }) => {
  for (const path of ['/', '/work/kasatune']) {
    await page.goto(path)
    const button = page.getByRole('banner').getByRole('link', { name: 'Get CV (PDF)' })
    await expect(button).toBeVisible()
    const [download] = await Promise.all([page.waitForEvent('download'), button.click()])
    expect(download.suggestedFilename()).toBe('CV-Satria-Fitra-Alamsyah.pdf')
  }
})

test('Home in the menu goes back to the top', async ({ page }) => {
  await page.goto('/#about')
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(500)
  const menu = page.getByRole('button', { name: 'Open menu' })
  if (await menu.isVisible()) await menu.click()
  await page.getByRole('link', { name: 'Home', exact: true }).locator('visible=true').first().click()
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
})

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })

  test('nothing is pinned, moving, or hidden', async ({ page }) => {
    await page.goto('/')
    await scrollThrough(page)
    const state = await page.evaluate(() => ({
      pinned: getComputedStyle(document.querySelector('.mz-stage')).position === 'sticky',
      // Transitions are cut to 0.01 ms, which is a change of state and not a movement.
      moving: document.getAnimations().filter((a) => a.effect.getComputedTiming().duration > 1).length,
      // Slides that are not the current one are inert and hidden on purpose.
      hidden: [...document.querySelectorAll('main :is(h2, h3, p):not([inert] *)')].filter(
        (e) => !e.checkVisibility({ opacityProperty: true }),
      ).length,
    }))
    expect(state).toEqual({ pinned: false, moving: 0, hidden: 0 })
  })
})

test('the footer leads to the projects, the sections, and back to the top', async ({ page }) => {
  await page.goto('/')
  const footer = page.locator('footer')
  await footer.getByRole('link', { name: 'KASA beat maker' }).click()
  await expect(page.locator('#play')).toBeInViewport()
  await footer.getByRole('link', { name: 'Kasatune' }).click()
  await expect(page).toHaveURL(/\/work\/kasatune$/)
  await footer.scrollIntoViewIfNeeded()
  await footer.getByRole('link', { name: 'Back to top' }).click()
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(100)
})

test('the large KASA becomes the logo in the header, and turns back', async ({ page }) => {
  await page.goto('/')
  const wordmark = page.locator('[data-hero-wordmark] > span')
  const logo = page.locator('[data-brand]')
  const home = page.getByRole('banner').getByRole('link', { name: 'KASA, home' })
  await expect(logo).toHaveCSS('opacity', '0')
  await expect(home).toBeHidden()

  await page.evaluate(() => scrollTo({ top: innerHeight / 2, behavior: 'instant' }))
  await expect(home).toBeVisible()
  await expect(logo).toHaveCSS('opacity', '1')

  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await expect(logo).toHaveCSS('opacity', '0')
  await expect(wordmark).toHaveCSS('opacity', '1')

  // Other pages have the finished logo from the start.
  await page.goto('/about')
  await expect(home).toBeVisible()
  await expect(logo).toHaveCSS('opacity', '1')
})

test('the phone of Kasatune plays songs, and stops when it is put away', async ({ page }) => {
  await page.goto('/work/kasatune')
  const phone = page.locator('.device-place[data-kind="phone"]')
  const rig = phone.locator('.device-rig')
  await phone.getByRole('button', { name: 'Play Hingga Ujung Waktu' }).click()
  await expect(rig).toHaveAttribute('data-awake', 'true')
  await expect(phone).toContainText('Playing: Hingga Ujung Waktu')
  await phone.getByRole('button', { name: 'Next song' }).click()
  await expect(phone).toContainText('Playing: Satu-Satunya')
  await phone.getByRole('button', { name: 'Pause' }).click()
  await expect(phone).toContainText('Paused: Satu-Satunya')
  await page.keyboard.press('Escape')
  await expect(rig).toHaveAttribute('data-awake', 'false')
  await expect(phone).toContainText('Press play, or pick a cover')
})

test('the phone of QRSAR opens a map that can be dragged and zoomed', async ({ page }) => {
  await page.goto('/work/qrsar')
  const phone = page.locator('.device-place[data-kind="phone"]')
  await phone.getByRole('button', { name: 'Open the map' }).click()
  const map = phone.locator('.map-window')
  await expect(map).toHaveCSS('opacity', '1')
  const position = () => phone.locator('.map-layer').evaluate((layer) => layer.style.transform)

  const start = await position()
  await page.waitForTimeout(800) // the phone is still turning
  const { x, y, width, height } = await map.boundingBox()
  await page.mouse.move(x + width * 0.6, y + height * 0.75)
  await page.mouse.down()
  await page.mouse.move(x + width * 0.4, y + height * 0.6, { steps: 4 })
  await page.mouse.up()
  const dragged = await position()
  expect(dragged).not.toBe(start)
  expect(dragged).toContain('scale(1)')

  await phone.getByRole('button', { name: 'Zoom in' }).click()
  await expect.poll(position).toContain('scale(1.7)')
  await phone.getByRole('button', { name: 'Show the whole country' }).click()
  await expect.poll(position).toBe(start)
})

test('links within the page scroll there instead of jumping', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  const bottom = await page.evaluate(() => scrollY)
  await page.getByRole('link', { name: 'Back to top' }).click()
  await expect.poll(() => page.evaluate(() => scrollY), { intervals: [50] }).toBeLessThan(bottom - 50)
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0)
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
})

test('only the country is shown, on the pages and in their data', async ({ request }) => {
  for (const address of ['/', '/about']) {
    const html = await (await request.get(address)).text()
    expect(html).toContain('Indonesia')
    expect(html).not.toMatch(/Cianjur|West Java|Jawa Barat/i)
  }
})

test('the icon comes in formats that Google Search reads', async ({ request }) => {
  const html = await (await request.get('/')).text()
  for (const file of ['/favicon.ico', '/favicon-192.png']) {
    expect(html).toContain(`href="${file}"`)
    const response = await request.get(file)
    expect(response.headers()['content-type']).toMatch(/^image\/(x-icon|vnd.microsoft.icon|png)/)
  }
})
