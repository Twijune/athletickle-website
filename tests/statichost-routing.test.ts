import { describe, expect, test } from 'vitest'
import { pagePathsFromFiles, routingRules } from '../scripts/statichost-routing'

describe('pagePathsFromFiles', () => {
  test('maps nested index.html files to slash-free page paths, sorted', () => {
    const files = ['fr/blog/deload-week/index.html', 'about/index.html', 'assets/index-abc.js', '404.html']
    expect(pagePathsFromFiles(files)).toEqual(['/about', '/fr/blog/deload-week'])
  })

  test('leaves out the root page, which needs no rule', () => {
    expect(pagePathsFromFiles(['index.html', 'about/index.html'])).toEqual(['/about'])
  })
})

describe('routingRules', () => {
  test('redirects the trailing-slash URL and rewrites the clean URL to its file', () => {
    expect(routingRules(['/about'])).toEqual(['/about/ /about 308!', '/about /about/index.html 200!'])
  })
})
