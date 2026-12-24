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
    // One copy of each community and profile URL; copies drift when they change
    files: ['**/*.{ts,tsx,js,mjs}'],
    ignores: ['src/data/marketing.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        ...[['discord\\.gg', 'DISCORD_URL'], ['instagram\\.com', 'INSTAGRAM_URL'], ['\\/x\\.com', 'X_URL']].flatMap(([pattern, name]) =>
          [`Literal[value=/${pattern}/]`, `Literal[regex.pattern=/${pattern}/]`, `TemplateElement[value.raw=/${pattern}/]`].map((selector) => ({
            selector,
            message: `Import ${name} from src/data/marketing.ts instead of repeating the URL.`,
          })),
        ),
      ],
    },
  },
])
