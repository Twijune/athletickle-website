// Serves the built site the way Statichost does, for the browser tests:
// dist/_redirects rules first, then static files, then 404.html with a 404.
// Run after `bun run build && bun run routing`: bun e2e/serve-dist.ts
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, resolve, sep } from 'node:path'

const dist = resolve(import.meta.dirname, '../dist')
const port = Number(process.env.PORT ?? 4173)

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
}

// "<from> <to> <status>[!]" per line
const rules = new Map<string, { to: string; status: number }>()
for (const line of readFileSync(resolve(dist, '_redirects'), 'utf8').split('\n')) {
  const [from, to, status] = line.trim().split(/\s+/)
  if (from && to && status) rules.set(from, { to, status: Number.parseInt(status, 10) })
}

function fileFor(urlPath: string): string | null {
  const file = resolve(dist, `.${urlPath.endsWith('/') ? `${urlPath}index.html` : urlPath}`)
  if (file !== dist && !file.startsWith(dist + sep)) return null
  return existsSync(file) && statSync(file).isFile() ? file : null
}

createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost')
  const path = decodeURIComponent(url.pathname)
  const rule = rules.get(path)
  if (rule && rule.status >= 300 && rule.status < 400) {
    res.writeHead(rule.status, { Location: rule.to + url.search }).end()
    return
  }
  const file = fileFor(rule?.status === 200 ? rule.to : path)
  const status = file ? 200 : 404
  const body = file ?? resolve(dist, '404.html')
  res.writeHead(status, { 'Content-Type': TYPES[extname(body)] ?? 'application/octet-stream' })
  createReadStream(body).pipe(res)
}).listen(port, () => console.log(`Serving dist on http://localhost:${port}`))
