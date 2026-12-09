import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // theme.ts: unused colour reference, outside every tsconfig
  globalIgnores(['dist', 'theme.ts']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommendedTypeChecked,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    // server-only prerender entry — never hot-reloaded, so mixed exports are fine
    files: ['src/entry-server.tsx'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  {
    // One Discord invite for the site; copies drift when it is rotated
    files: ['**/*.{ts,tsx,js,mjs}'],
    ignores: ['src/data/marketing.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        ...['Literal[value=/discord\\.gg/]', 'Literal[regex.pattern=/discord\\.gg/]', 'TemplateElement[value.raw=/discord\\.gg/]'].map((selector) => ({
          selector,
          message: 'Import DISCORD_URL from src/data/marketing.ts instead of repeating the invite URL.',
        })),
      ],
    },
  },
])
