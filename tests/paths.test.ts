import { describe, expect, test } from 'vitest'
import {
  blogAlternates,
  blogPath,
  blogSlugFromPath,
  contentLangFromPath,
  localeFromPath,
  resolveRouteLang,
  swapLocaleInPath,
} from '../src/blog/paths'

describe('blogPath', () => {
  test('English is unprefixed, other locales are prefixed', () => {
    expect(blogPath('en')).toBe('/blog')
    expect(blogPath('en', 'deload-week')).toBe('/blog/deload-week')
    expect(blogPath('fr')).toBe('/fr/blog')
    expect(blogPath('de', 'deload-week')).toBe('/de/blog/deload-week')
  })
})

describe('blogAlternates', () => {
  test('lists only the given locales, plus x-default pointing at English', () => {
    expect(blogAlternates('deload-week', ['en', 'es'])).toEqual([
      { hreflang: 'en', path: '/blog/deload-week' },
      { hreflang: 'es', path: '/es/blog/deload-week' },
      { hreflang: 'x-default', path: '/blog/deload-week' },
    ])
  })

  test('a blog index advertises every locale', () => {
    expect(blogAlternates().map((alt) => alt.hreflang)).toEqual(['en', 'fr', 'de', 'es', 'x-default'])
  })
})

describe('localeFromPath', () => {
  test('blog URLs pin their locale', () => {
    expect(localeFromPath('/blog')).toBe('en')
    expect(localeFromPath('/blog/deload-week')).toBe('en')
    expect(localeFromPath('/fr/blog')).toBe('fr')
    expect(localeFromPath('/es/blog/deload-week')).toBe('es')
  })

  test('other pages leave the locale to the visitor', () => {
    expect(localeFromPath('/')).toBeNull()
    expect(localeFromPath('/parkour')).toBeNull()
    expect(localeFromPath('/fi/terms')).toBeNull()
  })

  test('a prefix must be a whole path segment', () => {
    expect(localeFromPath('/blogroll')).toBeNull()
    expect(localeFromPath('/fr/blogroll')).toBeNull()
  })
})

describe('blogSlugFromPath', () => {
  test('returns the slug of a post URL in any locale', () => {
    expect(blogSlugFromPath('/blog/deload-week')).toBe('deload-week')
    expect(blogSlugFromPath('/de/blog/deload-week')).toBe('deload-week')
  })

  test('returns null for blog indexes and non-blog pages', () => {
    expect(blogSlugFromPath('/blog')).toBeNull()
    expect(blogSlugFromPath('/blog/')).toBeNull()
    expect(blogSlugFromPath('/fr/blog')).toBeNull()
    expect(blogSlugFromPath('/about')).toBeNull()
  })
})

describe('swapLocaleInPath', () => {
  test('moves a blog URL between locales', () => {
    expect(swapLocaleInPath('/blog/deload-week', 'fr')).toBe('/fr/blog/deload-week')
    expect(swapLocaleInPath('/fr/blog/deload-week', 'en')).toBe('/blog/deload-week')
    expect(swapLocaleInPath('/fr/blog', 'de')).toBe('/de/blog')
  })

  test('leaves non-blog URLs unchanged', () => {
    expect(swapLocaleInPath('/parkour', 'fr')).toBe('/parkour')
  })
})

describe('resolveRouteLang', () => {
  test('no :lang param means English', () => {
    expect(resolveRouteLang(undefined)).toBe('en')
  })

  test('accepts the prefixed locales', () => {
    expect(resolveRouteLang('fr')).toBe('fr')
  })

  test('rejects /en/blog (duplicate of /blog) and unknown languages', () => {
    expect(resolveRouteLang('en')).toBeNull()
    expect(resolveRouteLang('xx')).toBeNull()
  })
})

describe('contentLangFromPath', () => {
  test('only the /fi/ legal pages are Finnish', () => {
    expect(contentLangFromPath('/fi/terms')).toBe('fi')
    expect(contentLangFromPath('/terms')).toBeNull()
    expect(contentLangFromPath('/fr/blog')).toBeNull()
  })
})
