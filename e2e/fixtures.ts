import { test as base, expect, type Page } from '@playwright/test'

// Google Fonts load for real so screenshots show the actual typography; a
// font that fails to load is not a site bug.
const FONTS = 'fonts.gstatic.com'

/**
 * Every test fails on a browser console error or uncaught page error, which
 * includes React hydration mismatches. Requests to other hosts get an empty
 * response, so runs don't depend on the network and never reach analytics
 * or the video CDN.
 */
export const test = base.extend<{ expectedErrors: RegExp[]; browserErrors: string[] }>({
  // Errors a test expects, e.g. the browser logging a page's own 404 status
  expectedErrors: [[], { option: true }],
  browserErrors: [
    async ({ page, expectedErrors }, use) => {
      const errors: string[] = []
      await page.route(
        (url) => url.hostname !== 'localhost' && url.hostname !== FONTS,
        (route) => route.fulfill({ status: 200, body: '' }),
      )
      page.on('console', (message) => {
        if (message.type() === 'error' && !message.location().url.includes(FONTS)) {
          errors.push(`console.error: ${message.text()}`)
        }
      })
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`))
      await use(errors)
      const unexpected = errors.filter((error) => !expectedErrors.some((pattern) => pattern.test(error)))
      expect(unexpected, 'browser errors').toEqual([])
    },
    { auto: true },
  ],
})

export { expect }

/** Scroll to the bottom and back so scroll-triggered animations have run. */
export async function revealAll(page: Page): Promise<void> {
  const height = await page.evaluate(() => document.body.scrollHeight)
  for (let y = 0; y < height; y += 600) {
    await page.evaluate((top) => window.scrollTo(0, top), y)
    await page.waitForTimeout(50)
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(300)
}
