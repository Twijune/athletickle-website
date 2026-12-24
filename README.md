# Athletickle website

React + TypeScript + Vite marketing site for Athletickle Parkour and Athletickle Strength.

## Local development

Install dependencies using the existing `bun.lock`, then run `bun run dev`.

- `bun run build`: type-check, client build, server build and prerendering.
- `bun run lint`: ESLint.
- `bun run test`: unit tests in `tests/` (Vitest): routes, blog paths, prerender HTML and Statichost routing rules.
- `bun run check:dist`: check the built pages, CTAs, metadata, sitemap, social images and response headers.
- `bun run check`: lint, tests, build, routing and `check:dist` in one go. CI runs this on every pull request and push to `main`; run it before opening a PR.
- `bun run e2e`: browser smoke tests in `e2e/` (Playwright, desktop and mobile Chromium) against the built `dist`, served with Statichost's routing by `e2e/serve-dist.ts`. Run after `bun run check`; the first time, install the browser with `bunx playwright install chromium`. Any console error or hydration mismatch fails a test, and requests to other hosts (analytics, video CDN) get empty responses. CI uploads the report and full-page screenshots as the `playwright-report` artifact.
- `bun run verify`: `check` then `e2e`, the same steps as CI. Run it before calling a change done (see [CLAUDE.md](CLAUDE.md)).
- `bun run preview`: inspect the production build locally.
- `bun run check:paths`: fail if any tracked file contains an absolute home-directory path. The repo is public, so these must not be committed. `bun install` enables a pre-commit hook (`.githooks/pre-commit`) that runs the same check on staged files, and a GitHub Actions workflow repeats it on every pull request.

The build requires Bun for `scripts/prerender.ts`. That script can also run directly with a Node version supporting TypeScript stripping (tested with Node 26), after the client and SSR builds.

## Statichost deployment

[`statichost.yml`](statichost.yml) defines the production build: Node 24, Bun 1.3.14, dependencies from `bun.lock`, and output in `dist`. Statichost reads this configuration from the repository instead of relying on the dashboard's build command. The build ends with `bun run check:dist`, so a page that fails the checks is not deployed.

After prerendering, [`scripts/generate-statichost-routing.ts`](scripts/generate-statichost-routing.ts) generates `dist/_redirects` from the built pages. It preserves slash-free URLs with forced 308 redirects and 200 rewrites, including nested translated blog routes. Unknown URLs still use `404.html` with a 404 status. The current trailing-slash redirects drop query strings on Statichost.

Production remains indexable: this configuration does not add the test site's `X-Robots-Tag: noindex, nofollow` header. Custom domains are managed in Statichost's domain settings, separately from the build configuration.

[`public/_headers`](public/_headers), copied to `dist/_headers`, holds the response headers. It sends `X-Robots-Tag: noindex` on `/exercises/*`, and security headers with every response: no framing by other sites, a strict referrer policy, no access to device features, and a Content-Security-Policy. The policy lists every outside origin the site loads from (Glyphex analytics, Google Fonts files and the exercise-video CDN). A new third-party script, font, image or video host must be added there, or browsers will block it. Rules for the same page are combined. The file has no comments, because the documented format shows none.

## Marketing surfaces

- `/`: localized EN/FR/DE/ES homepage.
- `/parkour`, `/strength`, `/about`: English product and founder pages.
- `/blog`, `/fr/blog`, `/de/blog`, `/es/blog`: existing training content.
- `/contact`, `/privacy`, `/terms`: company/legal pages. `/fi/terms` and `/fi/privacy` are the Finnish legal pages.
  The legal text is the apps' own: `node scripts/sync-legal.mjs` copies Athletickle PK's `legal.ts`, `legal.fi.ts` and
  `company.ts` into `src/data/` (Terms §4 adds STR's risk text in `src/data/legal/site.ts`). Edit the apps, never the copies.
- `/exercises/<slug>`: one unlisted demo page per filmed exercise (noindex, no sitemap entry, no index page, not linked from the site). Data comes from both apps' `exercises.json` through `node scripts/sync-exercises.ts` (or Bun); re-run it when either app's exercise list changes and commit `src/data/exercises.json`. Each page embeds only its own entry, so the full list never ships to the browser; `check-marketing.mjs` enforces all of this.

Shared product facts and the Discord invitation live in `src/data/marketing.ts`. Homepage copy lives in `src/i18n/marketingCopy.ts`; shared navigation/blog labels remain in `src/i18n/translations.ts`. Routes live in `src/routes.tsx`; each one also needs prerendered pages in `getStaticRoutes()` (`src/entry-server.tsx`) so direct links, crawlers and the sitemap stay aligned. `tests/routes.test.ts` fails if the two disagree.

Generate social preview cards with `python3 scripts/social-cards.py` (Pillow and Liberation Sans required). They are deterministic typography, not AI-generated app screens.

## Launch kit

Start with [docs/marketing/README.md](docs/marketing/README.md). It includes source-backed claims, Discord copy, creator briefs, store copy, content drafts, measurement sheets and release checks.

Athletickle Parkour and Athletickle Strength are available on Android via Google Play. Strength’s public listing was verified on 13 November 2026 for Finland and the US. The website uses labelled roadmap illustrations pending real release-build captures. Deployment, Discord setup and external outreach are separate operational steps.
