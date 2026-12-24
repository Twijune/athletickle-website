// Run after prerendering: bun scripts/generate-statichost-routing.ts
import { readdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pagePathsFromFiles, routingRules } from './statichost-routing'

const dist = resolve(import.meta.dirname, '../dist')
const files = await readdir(dist, { recursive: true })
if (!files.includes('index.html')) {
  throw new Error('Build the site before generating Statichost routing rules.')
}

const pages = pagePathsFromFiles(files)
const rules = routingRules(pages)
await writeFile(resolve(dist, '_redirects'), `${rules.join('\n')}\n`)
console.log(`Generated ${rules.length} Statichost routing rules for ${pages.length} pages.`)
