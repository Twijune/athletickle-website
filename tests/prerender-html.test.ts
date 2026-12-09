import { describe, expect, test } from 'vitest'
import { fillTemplate, hoistResourceHints } from '../scripts/prerender-html'

const template = `<!doctype html>
<html lang="en">
  <head>
    <title>Placeholder</title>
    <meta name="description" content="Placeholder" />
    <!--app-head-->
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
`

describe('hoistResourceHints', () => {
  test('moves <link> tags out of the app markup', () => {
    const { html, hints } = hoistResourceHints('<link rel="preload" href="/a.png" as="image"/><main><a href="/x">x</a></main>')
    expect(html).toBe('<main><a href="/x">x</a></main>')
    expect(hints).toEqual(['<link rel="preload" href="/a.png" as="image"/>'])
  })
})

describe('fillTemplate', () => {
  const page = { htmlLang: 'fr', head: '<title>Page</title>', hints: ['<link rel="preload" href="/a.png"/>'], appHtml: '<main>Hi</main>', rootAttrs: '' }

  test('sets <html lang>, swaps the placeholder title and description for the page head', () => {
    const html = fillTemplate(template, page)
    expect(html).toContain('<html lang="fr">')
    expect(html).not.toContain('Placeholder')
    expect(html).toContain('<title>Page</title>\n    <link rel="preload" href="/a.png"/>')
    expect(html).not.toContain('<!--app-head-->')
  })

  test('puts the app markup and root attributes inside #root', () => {
    const html = fillTemplate(template, { ...page, rootAttrs: ' data-fallback="404"' })
    expect(html).toContain('<div id="root" data-fallback="404"><main>Hi</main></div>')
  })

  test('keeps $-sequences in page content literally', () => {
    const html = fillTemplate(template, { ...page, head: "<title>$& $' $`</title>", appHtml: "<p>$& costs $'1</p>" })
    expect(html).toContain("<title>$& $' $`</title>")
    expect(html).toContain("<div id=\"root\"><p>$& costs $'1</p></div>")
  })
})
