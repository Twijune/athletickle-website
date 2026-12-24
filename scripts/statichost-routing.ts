/** Page paths for every nested `<path>/index.html` in dist, sorted. The root page needs no rule. */
export function pagePathsFromFiles(files: readonly string[]): string[] {
  return files
    .filter((file) => file.endsWith('/index.html'))
    .sort()
    .map((file) => `/${file.slice(0, -'/index.html'.length)}`)
}

/**
 * Statichost `_redirects` rules. Both are forced (`!`) ahead of static-file
 * handling so directory URLs do not acquire trailing slashes; blog language
 * switching expects slash-free URLs. Only prerendered pages match, so unknown
 * paths keep the host's real 404.
 */
export function routingRules(pagePaths: readonly string[]): string[] {
  return pagePaths.flatMap((path) => [`${path}/ ${path} 308!`, `${path} ${path}/index.html 200!`])
}
