// Run after the production build: bun scripts/check-marketing.mjs
// (Bun, because it imports the site's own TypeScript data modules)
import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { resolve } from 'node:path'
import { CONTACT_EMAIL } from '../src/data/company.ts'
import { DISCORD_URL, INSTAGRAM_URL, PARKOUR_PLAY_URL, STRENGTH_PLAY_URL, X_URL } from '../src/data/marketing.ts'
const root = resolve(import.meta.dirname, '..')
const sitemap = await readFile(resolve(root, 'dist/sitemap.xml'), 'utf8')
const pages = ['', 'parkour', 'strength', 'about']
for (const path of pages) {
  const html = await readFile(resolve(root, 'dist', path, 'index.html'), 'utf8')
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${path}: one H1`)
  assert.ok(html.includes(`href="${DISCORD_URL}"`), `${path}: Discord CTA`)
  for (const url of [INSTAGRAM_URL, X_URL]) assert.ok(html.includes(`href="${url}"`), `${path}: footer link to ${url} (src/components/SiteFooter.tsx)`)
  assert.match(html, /rel="canonical"/, `${path}: canonical`)
  assert.match(html, /property="og:image" content="[^\"]+\/social\//, `${path}: dedicated preview`)
  assert.ok(sitemap.includes(`/${path}</loc>`), `${path}: sitemap entry`)
  assert.doesNotMatch(html, /createprog_snip|previewofprogram|Join thousands|COMING LATER|no more plateaus/i)
  // Every public local image referenced in the rendered page exists.
  for (const [, src] of html.matchAll(/<img[^>]+src="(\/[^\"]+)"/g)) {
    assert.ok((await stat(resolve(root, 'dist', src.slice(1)))).isFile(), src)
  }
  const preview = html.match(/property="og:image" content="https?:\/\/[^/]+([^\"]+)"/)[1]
  const bytes = await readFile(resolve(root, 'dist', preview.slice(1)))
  assert.equal(bytes.subarray(1,4).toString(), 'PNG')
  assert.equal(bytes.readUInt32BE(16), 1200)
  assert.equal(bytes.readUInt32BE(20), 630)
}
// Legal pages: English and Finnish versions of the apps' own documents
// (src/data/legal), paired by hreflang, without the email in the static HTML.
for (const [path, lang] of [['terms', 'en'], ['privacy', 'en'], ['fi/terms', 'fi'], ['fi/privacy', 'fi']]) {
  const html = await readFile(resolve(root, 'dist', path, 'index.html'), 'utf8')
  const id = path.replace('fi/', '')
  assert.match(html, new RegExp(`<html lang="${lang}"`), `${path}: html lang`)
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${path}: one H1`)
  assert.ok(html.includes(`hreflang="en" href="https://athletickle.com/${id}"`), `${path}: hreflang en`)
  assert.ok(html.includes(`hreflang="fi" href="https://athletickle.com/fi/${id}"`), `${path}: hreflang fi`)
  assert.ok(sitemap.includes(`/${path}</loc>`), `${path}: sitemap entry`)
  assert.ok(!html.includes(CONTACT_EMAIL), `${path}: email stays out of the static HTML`)
  assert.doesNotMatch(html, /English version governs|englanninkielinen versio/i, `${path}: no "English governs"`)
  assert.match(html, lang === 'fi' ? /edullisempaa tulkintaa/ : /more favourable to you applies/, `${path}: language clause`)
}
const contact = await readFile(resolve(root, 'dist/contact/index.html'), 'utf8')
assert.ok(!contact.includes(CONTACT_EMAIL), 'contact: email stays out of the static HTML')
for (const [path, union] of [['terms', /parkour, climbing, snowboarding and surfing/], ['fi/terms', /ballistinen hyppyharjoittelu/]]) {
  const html = await readFile(resolve(root, 'dist', path, 'index.html'), 'utf8')
  assert.match(html, union, `${path}: §4 covers both editions`)
  assert.match(html, /safety pins|turvatankoja/, `${path}: STR heavy-load bullet`)
}
// Structured data: the brand's profiles, each app page's own listing, and the
// blog's author and dates.
const jsonLd = (html, type) =>
  [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .map(([, json]) => JSON.parse(json))
    .find((entry) => entry['@type'] === type)
const organization = jsonLd(await readFile(resolve(root, 'dist/index.html'), 'utf8'), 'Organization')
for (const url of [PARKOUR_PLAY_URL, STRENGTH_PLAY_URL, INSTAGRAM_URL, X_URL]) {
  assert.ok(organization?.sameAs?.includes(url), `landing: Organization sameAs must list ${url} (src/seo/meta.ts)`)
}
for (const [path, listing] of [['parkour', PARKOUR_PLAY_URL], ['strength', STRENGTH_PLAY_URL]]) {
  const html = await readFile(resolve(root, 'dist', path, 'index.html'), 'utf8')
  const app = jsonLd(html, 'SoftwareApplication')
  assert.equal(app?.installUrl, listing, `${path}: SoftwareApplication must link its own Play listing`)
  assert.ok(html.includes(`href="${listing}"`), `${path}: visible Play link`)
  assert.equal(app.offers, undefined, `${path}: no price in the app data; Google Play decides price and trial eligibility`)
}
const rirPost = await readFile(resolve(root, 'dist/blog/rir-autoregulation/index.html'), 'utf8')
const posting = jsonLd(rirPost, 'BlogPosting')
assert.equal(posting?.author?.['@type'], 'Organization', 'blog: posts are by Athletickle, with no personal byline')
assert.ok(posting.dateModified > posting.datePublished, 'blog: `updated` in the frontmatter sets dateModified')
assert.ok(rirPost.includes(`property="article:modified_time" content="${posting.dateModified}T00:00:00Z"`), 'blog: article:modified_time')
const strength = await readFile(resolve(root, 'dist/strength/index.html'), 'utf8')
const parkour = await readFile(resolve(root, 'dist/parkour/index.html'), 'utf8')
for (const [path, html] of [['strength', strength], ['parkour', parkour]]) {
  assert.match(html, /one-month free trial on Google Play/i, path)
  assert.match(html, /renews automatically/i, path)
  assert.doesNotMatch(html, /first (four-week )?block (is )?free/i, path)
}
// Product facts the edition pages must keep stating (copy: src/data/marketing.ts).
// If a rewording is intentional, update the pattern here in the same PR.
const fact = (html, pattern, page, why) =>
  assert.match(html, pattern, `${page}: must still say ${pattern} (${why}). Reworded on purpose? Update scripts/check-marketing.mjs.`)
fact(strength, /two full-body sessions/i, 'strength', 'the two-day option')
fact(parkour, /currently only in Athletickle Strength/, 'parkour', 'load cues are a Strength-only feature')
fact(strength, /21-day/, 'strength', 'the pacing gate before the next block')
fact(parkour, /21-day/, 'parkour', 'the pacing gate before the next block')
// Exercise demo pages are unlisted: every one is prerendered with its clip,
// carries noindex and no canonical, stays out of the sitemap, and nothing
// lists them. The browser bundle must not ship the full list.
const exercises = JSON.parse(await readFile(resolve(root, 'src/data/exercises.json'), 'utf8'))
assert.ok(exercises.length > 250, 'exercise pages generated')
for (const exercise of exercises) {
  const path = `exercises/${exercise.slug}`
  const html = await readFile(resolve(root, 'dist', path, 'index.html'), 'utf8')
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${path}: one H1`)
  assert.match(html, /<meta name="robots" content="noindex" \/>/, `${path}: noindex`)
  assert.doesNotMatch(html, /rel="canonical"/, `${path}: no canonical next to noindex`)
  assert.ok(html.includes(`src="${exercise.video}"`), `${path}: plays its clip`)
  assert.ok(html.includes(`property="og:image" content="${exercise.poster}"`), `${path}: poster preview`)
  assert.ok(html.includes('id="exercise-data"'), `${path}: embedded entry for hydration`)
  assert.ok(!sitemap.includes(`/${path}<`), `${path}: not in the sitemap`)
}
await assert.rejects(stat(resolve(root, 'dist/exercises/index.html')), 'no /exercises listing')
const { readdir } = await import('node:fs/promises')
for (const file of await readdir(resolve(root, 'dist/assets'))) {
  if (!file.endsWith('.js')) continue
  const js = await readFile(resolve(root, 'dist/assets', file), 'utf8')
  assert.ok(!js.includes('b-cdn.net/'), `${file}: ships clip URLs (the exercise list leaked into the bundle)`)
}
// Statichost serves headers from dist/_headers (copied from public/_headers):
// a path line, then its headers indented beneath it.
const headerRules = new Map()
let headerPath = null
for (const line of (await readFile(resolve(root, 'dist/_headers'), 'utf8')).split('\n')) {
  if (!line.trim()) continue
  if (/^\s/.test(line)) headerRules.get(headerPath)?.push(line.trim())
  else headerRules.set((headerPath = line.trim()), [])
}
assert.ok(
  headerRules.get('/exercises/*')?.includes('X-Robots-Tag: noindex'),
  'dist/_headers: /exercises/* must send "X-Robots-Tag: noindex"',
)

const siteHeaders = headerRules.get('*') ?? []
for (const name of ['X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy', 'Content-Security-Policy']) {
  assert.ok(siteHeaders.some((header) => header.startsWith(`${name}: `)), `dist/_headers: * must send ${name}`)
}

console.log(`Marketing smoke checks passed: 4 routes, metadata, sitemap, CTAs, images, edition boundaries; ${exercises.length} unlisted exercise pages.`)
