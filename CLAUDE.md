# Athletickle website

The README covers the stack, scripts, deployment and where content lives. Read it before changing routes, legal text, exercise data or marketing copy.

## Before calling a change done

Run `bun run verify` and paste its result. It runs lint, unit tests, the build, the dist checks and the browser smoke tests: the same steps as CI. The first time, install the browser with `bunx playwright install chromium`.

For UI changes, also look at the screenshots the browser tests save in `test-results/*screenshot*/`.

## When a mistake gets corrected

Add a check that fails on that mistake, not a line in this file:

- a lint rule in `eslint.config.js` (example: the `discord.gg` rule),
- a unit test in `tests/` (example: `tests/routes.test.ts`),
- a browser test in `e2e/`,
- or an assertion on the built HTML in `scripts/check-marketing.mjs`, with a message that says how to fix it.

Show the new check failing on the broken code before fixing it. Only judgment calls, such as wording or tone, belong here.
