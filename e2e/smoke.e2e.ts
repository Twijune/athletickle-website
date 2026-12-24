import { expect, revealAll, test } from './fixtures'

// One page per layout and route type. Each loads, hydrates and shows its
// heading without a browser error (the fixture fails the test on any).
const PAGES = [
  '/',
  '/parkour',
  '/strength',
  '/about',
  '/contact',
  '/terms',
  '/fi/privacy',
  '/blog',
  '/fr/blog',
  '/blog/deload-week',
  '/de/blog/progressive-overload-guide',
  '/exercises/1-5-back-squat',
]

for (const path of PAGES) {
  test(`${path} loads and hydrates`, async ({ page }) => {
    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    await page.waitForLoadState('networkidle')
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('h1')).toBeVisible()
  })
}

test.describe('unknown URL', () => {
  // Chrome logs the document's own 404 status as a console error
  test.use({ expectedErrors: [/^console\.error: Failed to load resource: .*404/] })

  test('gets a 404 status and the not-found page', async ({ page }) => {
    const response = await page.goto('/no-such-page')
    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { name: 'PAGE NOT FOUND' })).toBeVisible()
  })
})

test('a trailing slash redirects to the slash-free URL', async ({ page }) => {
  await page.goto('/about/')
  expect(new URL(page.url()).pathname).toBe('/about')
})

// The address is kept out of the static HTML (check-marketing.mjs) and
// written in after hydration, so visitors still get a working link.
for (const path of ['/contact', '/terms', '/fi/privacy']) {
  test(`${path} shows the contact email once hydrated`, async ({ page }) => {
    await page.goto(path)
    const email = page.getByRole('link', { name: 'info@athletickle.com' }).first()
    await expect(email).toHaveAttribute('href', 'mailto:info@athletickle.com')
  })
}

test.describe('language switcher', () => {
  test.skip(({ isMobile }) => isMobile, 'desktop header; the mobile menu has its own buttons')

  test('moves a translated post to the same post in the new language', async ({ page }) => {
    await page.goto('/blog/progressive-overload-guide')
    await page.getByRole('button', { name: 'Language: English' }).click()
    await page.getByRole('button', { name: 'Français' }).click()
    await expect(page).toHaveURL('/fr/blog/progressive-overload-guide')
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  })

  test('falls back to the blog index when the post has no translation', async ({ page }) => {
    await page.goto('/blog/deload-week')
    await page.getByRole('button', { name: 'Language: English' }).click()
    await page.getByRole('button', { name: 'Deutsch' }).click()
    await expect(page).toHaveURL('/de/blog')
  })

  test('remembers the choice on pages without a language in the URL', async ({ page }) => {
    await page.goto('/blog')
    await page.getByRole('button', { name: 'Language: English' }).click()
    await page.getByRole('button', { name: 'Español' }).click()
    await expect(page).toHaveURL('/es/blog')
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('lang', 'es')
  })
})

test.describe('mobile menu', () => {
  test.skip(({ isMobile }) => !isMobile, 'only shown below the lg breakpoint')

  test('opens, locks page scroll, and closes on Escape with focus returned', async ({ page }) => {
    await page.goto('/')
    const trigger = page.getByRole('button', { name: 'MENU' })
    await trigger.click()
    const menu = page.getByRole('dialog', { name: 'MENU' })
    await expect(menu).toBeVisible()
    await expect(page.locator('body')).toHaveCSS('overflow', 'hidden')
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await expect(trigger).toBeFocused()
    await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')
  })

  test('navigates and closes when a link is tapped', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'MENU' }).click()
    await page.getByRole('dialog', { name: 'MENU' }).getByRole('link', { name: 'Strength' }).click()
    await expect(page).toHaveURL('/strength')
    await expect(page.getByRole('dialog')).toBeHidden()
  })
})

// Not assertions: full-page captures a reviewer can look at instead of the
// diff. CI uploads them with the report.
const SCREENSHOTS = ['/', '/parkour', '/strength', '/blog/progressive-overload-guide', '/exercises/1-5-back-squat']

for (const path of SCREENSHOTS) {
  test(`screenshot ${path}`, async ({ page }, testInfo) => {
    await page.goto(path)
    await page.waitForLoadState('networkidle')
    await revealAll(page)
    const name = path === '/' ? 'home' : path.slice(1).replaceAll('/', '_')
    await page.screenshot({ path: testInfo.outputPath(`${name}.png`), fullPage: true })
  })
}
