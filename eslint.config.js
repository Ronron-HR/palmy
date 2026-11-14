import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Build-output, SSR-bundle samt lokale, uversionerede mapper (handoff,
  // skærmtests, gamle kopier og agent-værktøjer) som ikke er projektets kode.
  globalIgnores([
    'dist',
    'dist-ssr',
    '**/dist/**',
    'palmy',
    'design_handoff_palmy',
    'mobile-check',
    'palmy-hero-pakke',
    '.agents',
    '.claude',
  ]),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
    // SSR-indgang: eksporterer render() + konstanter, ikke komponenter.
    files: ['src/entry-server.jsx'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  {
    files: ['scripts/**/*.{js,mjs}'],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
])
