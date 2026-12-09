/**
 * React 19's renderToString emits resource-hint <link> tags inline at the
 * start of the markup; hydration then fails (#418) on the unexpected node.
 * Pull them out so they can go into <head>, where they belong anyway.
 */
export function hoistResourceHints(appHtml: string): { html: string; hints: string[] } {
  const hints: string[] = []
  const html = appHtml.replace(/<link\b[^>]*\/?>/g, (tag) => {
    hints.push(tag)
    return ''
  })
  return { html, hints }
}

export interface PageHtml {
  htmlLang: string
  head: string
  hints: string[]
  appHtml: string
  rootAttrs: string
}

export function fillTemplate(template: string, page: PageHtml): string {
  // function replacers: rendered HTML may contain $-sequences ($&, $', $`)
  // that String.replace would otherwise interpret as substitution patterns
  return template
    .replace(/<html lang="[^"]*"/, `<html lang="${page.htmlLang}"`)
    // page-specific title/description come from the injected head
    .replace(/[ \t]*<title>[\s\S]*?<\/title>\s*?\n/, '')
    .replace(/[ \t]*<meta name="description"[^>]*>\s*?\n/, '')
    .replace('<!--app-head-->', () => [page.head, ...page.hints].join('\n    '))
    .replace('<div id="root"></div>', () => `<div id="root"${page.rootAttrs}>${page.appHtml}</div>`)
}
