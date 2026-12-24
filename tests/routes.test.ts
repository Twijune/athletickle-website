import { describe, expect, test } from 'vitest'
import { matchRoutes } from 'react-router-dom'
import { routes } from '../src/routes'
import { getStaticRoutes, render } from '../src/entry-server'
import { translations } from '../src/i18n/translations'

// App's route table and the prerender list (entry-server) must agree: a page
// that is routed but not prerendered has no static HTML for crawlers and
// direct links, and a prerendered URL that renders the 404 page ships a
// broken page with a 200 status.

const staticRoutes = getStaticRoutes()
const pages = staticRoutes.filter((route) => route.path !== '/404')

const rendersNotFound = (path: string, locale: keyof typeof translations) =>
  render(path, locale).includes(translations[locale]['notfound.title'])

describe('route table and prerender list', () => {
  test('every routed pattern has at least one prerendered page', () => {
    const prerendered = new Set(
      pages.flatMap((page) => matchRoutes(routes, page.path)?.map((match) => match.route.path) ?? []),
    )
    const missing = routes.map((route) => route.path).filter((path) => path !== '*' && !prerendered.has(path))
    expect(missing, 'routed in src/routes.tsx but never prerendered in getStaticRoutes()').toEqual([])
  })

  test('/404 renders the not-found page', () => {
    expect(rendersNotFound('/404', 'en')).toBe(true)
  })

  test('no prerendered page renders the not-found page', () => {
    const broken = pages.filter((page) => rendersNotFound(page.path, page.locale)).map((page) => page.path)
    expect(broken, 'prerendered in getStaticRoutes() but render the 404 page').toEqual([])
  })
})
